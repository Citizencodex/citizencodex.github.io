// Account adapter: the only code that reads or writes authentication and saved user data.
// Supports two modes via window.SC_CONFIG.mode:
//   - "preview": localStorage-only mock (zero network calls; used for local QA)
//   - "live":    production Supabase Auth, RPCs, RLS tables, and Realtime
(function () {
  "use strict";
  const KEY = "sc-account-v2";
  const CFG = (typeof window !== "undefined" && window.SC_CONFIG) ? window.SC_CONFIG : { mode: "preview", emailAuth: false, siteUrl: "https://citizencodex.github.io/", supabaseUrl: "", supabasePublishableKey: "", authRedirectTo: (typeof window !== "undefined" && window.location && window.location.origin !== "null") ? (window.location.origin + window.location.pathname) : "https://citizencodex.github.io/" };
  const IS_PREVIEW = CFG.mode !== "live";
  const ERKUL_HOST_RE = /^https:\/\/(www\.)?erkul\.games\//i;
  function resolveShipSlug(idOrSlug) {
    const raw = String(idOrSlug || "").trim();
    if (!raw) return "";
    const ships = (typeof window !== "undefined" && window.SHIPS_DATA && window.SHIPS_DATA.ships) || [];
    if (!ships.length) return raw;
    if (ships.some(s => s.id === raw)) return raw;
    const norm = s => String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, "");
    const target = norm(raw);
    const hit = ships.find(s => norm(s.id) === target || norm(s.full) === target || norm(s.name) === target);
    return hit ? hit.id : raw;
  }
  function highEntropyCode() {
    const alpha = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const bytes = new Uint8Array(12);
    crypto.getRandomValues(bytes);
    let out = "";
    for (let i = 0; i < 12; i++) {
      if (i > 0 && i % 4 === 0) out += "-";
      out += alpha[bytes[i] % alpha.length];
    }
    return out; // 12 random chars (60 bits entropy), 14 chars with hyphens
  }
  const clone = x => x == null ? x : JSON.parse(JSON.stringify(x));
  const USER = { id: "mock-user-citizen", discordId: "mock-discord-0001", name: "Citizen", avatarUrl: null };

  function defaults() {
    return {
      fleet: { ships: [], notes: {} },
      myList: { items: [], trackCounts: true, highlights: [], bpHighlights: [] },
      erkulBuilds: [],
      plannerQueue: [],
      bpProgress: {},
      bpChecks: {},
      goalChecks: {},
      wikeloGoals: [],
      wikeloStars: [],
      wikeloProgress: {},
      profile: {
        displayName: "",
        homeBase: "",
        mainSystem: "",
        loops: [],
        privacy: "private",
        rsiHandle: null,
        rsiOrgName: null,
        rsiOrgSid: null,
        rsiAvatarUrl: null,
        rsiVerifiedAt: null
      },
      settings: { defaultSystem: "All", density: "comfortable", units: "metric" },
      revision: 1
    };
  }

  function token(length) {
    const abc = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const a = new Uint8Array(length);
    crypto.getRandomValues(a);
    return Array.from(a, n => abc[n % abc.length]).join("");
  }
  function exampleMembers() {
    return [
      { id: "example-member-2", name: "Member 2", example: true, avatarUrl: null, privacy: "group", ships: ["drak_vulture", "drak_cutlass_black"] },
      { id: "example-member-3", name: "Member 3", example: true, avatarUrl: null, privacy: "group", ships: ["misc_prospector", "misc_freelancer"] }
    ];
  }

  let memory = null;
  function legacy(key) {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : null; } catch { return null; }
  }
  function wikCleanName(v) {
    if (typeof v !== "string") return "";
    let s = Array.from(v, c => (c.charCodeAt(0) < 32 || c.charCodeAt(0) === 127) ? " " : c).join("").trim();
    if (s.length > 40) {
      const last = s.charCodeAt(39);
      s = s.slice(0, last >= 0xD800 && last <= 0xDBFF ? 39 : 40);
    }
    return s.trim();
  }
  function wikCleanNames(...maps) {
    const entries = new Map();
    for (const m of maps) {
      if (!m || typeof m !== "object" || Array.isArray(m)) continue;
      for (const [id, v] of Object.entries(m)) {
        if (id === "__proto__" || id === "constructor" || id === "prototype") continue;
        const name = wikCleanName(v);
        if (name) entries.set(id, name);
      }
    }
    return Object.fromEntries(entries);
  }

  function ensureShape(d) {
    const base = defaults();
    const out = Object.assign(base, d || {});
    out.fleet = Object.assign(base.fleet, out.fleet || {});
    if (!Array.isArray(out.fleet.ships)) out.fleet.ships = [];
    if (!out.fleet.notes || typeof out.fleet.notes !== "object") out.fleet.notes = {};
    out.myList = Object.assign(base.myList, out.myList || {});
    if (!Array.isArray(out.myList.items)) out.myList.items = [];
    if (!Array.isArray(out.myList.highlights)) out.myList.highlights = [];
    if (!Array.isArray(out.myList.bpHighlights)) out.myList.bpHighlights = [];
    if (!Array.isArray(out.erkulBuilds)) out.erkulBuilds = [];
    if (!Array.isArray(out.plannerQueue)) out.plannerQueue = [];
    if (!out.bpProgress || typeof out.bpProgress !== "object") out.bpProgress = {};
    if (!out.bpChecks || typeof out.bpChecks !== "object") out.bpChecks = {};
    if (!out.goalChecks || typeof out.goalChecks !== "object") out.goalChecks = {};
    if (!Array.isArray(out.wikeloGoals)) out.wikeloGoals = [];
    if (!Array.isArray(out.wikeloStars)) out.wikeloStars = [];
    if (!out.wikeloProgress || typeof out.wikeloProgress !== "object") out.wikeloProgress = {};
    // Optional additive key: absent in older data, which keeps guest-import tracking unchanged.
    if (Object.prototype.hasOwnProperty.call(out, "wikeloGroupNames")) out.wikeloGroupNames = wikCleanNames(out.wikeloGroupNames);
    out.profile = Object.assign(base.profile, out.profile || {});
    out.settings = Object.assign(base.settings, out.settings || {});
    if (!Number.isInteger(out.revision) || out.revision < 1) out.revision = 1;
    out.fleet.ships = out.fleet.ships.map(resolveShipSlug).filter(Boolean);
    return out;
  }

  function migrateLegacyInto(db) {
    db.guest = ensureShape(db.guest);
    db.legacyMigrated = db.legacyMigrated || {};
    const g = db.guest;
    let changed = false;

    // 1. Redesign v1 keys
    if (!db.legacyMigrated.redesignV1) {
      const oldFleet = legacy("sc-redesign-fleet-v1");
      const oldList = legacy("sc-redesign-mylist-v1");
      if (oldFleet && Array.isArray(oldFleet.ships)) {
        g.fleet.ships = union(g.fleet.ships, oldFleet.ships, x => String(x));
        g.fleet.notes = Object.assign({}, oldFleet.notes || {}, g.fleet.notes);
        changed = true;
      }
      if (oldList && Array.isArray(oldList.items)) {
        g.myList.items = union(g.myList.items, oldList.items, x => String(x.id || x.key || x.name));
        if (typeof oldList.trackCounts === "boolean") g.myList.trackCounts = oldList.trackCounts;
        if (Array.isArray(oldList.erkulBuilds)) g.erkulBuilds = union(g.erkulBuilds, oldList.erkulBuilds, x => String(x.id || x.url));
        changed = true;
      }
      if (oldFleet || oldList) db.legacyMigrated.redesignV1 = true;
    }

    // 2. Live site My List (sc-loot-cheatsheet-mylist-v1, schema v4) — leave original intact
    const liveListRaw = legacy("sc-loot-cheatsheet-mylist-v1");
    if (liveListRaw && typeof liveListRaw === "object") {
      const sig = JSON.stringify(liveListRaw);
      if (db.legacyMigrated.liveMyList !== sig) {
        if (Array.isArray(liveListRaw.items)) {
          const mapped = liveListRaw.items.filter(Boolean).map(it => {
            if (typeof it === "string") return { id: it, name: it.includes(":") ? it.split(":").slice(1).join(":") : it, category: "Loot", have: 0, need: 1 };
            const id = String(it.id || it.key || it.name || "");
            const name = String(it.name || (id.includes(":") ? id.split(":").slice(1).join(":") : id));
            return { id, name, category: String(it.category || it.tab || "Loot"), have: Number(it.have) || 0, need: Math.max(1, Number(it.need) || 1) };
          }).filter(x => x.id);
          g.myList.items = union(g.myList.items, mapped, x => String(x.id));
        }
        if (Array.isArray(liveListRaw.goals)) {
          const goalIds = liveListRaw.goals.map(x => typeof x === "string" ? x : (x && x.id ? String(x.id) : "")).filter(Boolean);
          g.wikeloGoals = union(g.wikeloGoals, goalIds, x => String(x));
          g.wikeloStars = union(g.wikeloStars, goalIds, x => String(x));
        }
        if (Array.isArray(liveListRaw.highlights)) {
          g.myList.highlights = union(g.myList.highlights, liveListRaw.highlights.map(String), x => x);
        }
        if (Array.isArray(liveListRaw.bpGoals)) {
          const bps = liveListRaw.bpGoals.filter(Boolean).map(b => typeof b === "string" ? { id: b, qty: 1 } : (b && b.id ? { id: String(b.id), qty: Math.max(1, Number(b.mult || b.qty || 1)) } : null)).filter(Boolean);
          g.plannerQueue = union(g.plannerQueue, bps, x => String(x.id));
        }
        if (Array.isArray(liveListRaw.bpHighlights)) {
          g.myList.bpHighlights = union(g.myList.bpHighlights, liveListRaw.bpHighlights.map(String), x => x);
        }
        if (liveListRaw.bpProgress && typeof liveListRaw.bpProgress === "object") {
          for (const [bpId, prog] of Object.entries(liveListRaw.bpProgress)) {
            if (prog && typeof prog === "object") g.bpProgress[bpId] = Object.assign({}, prog, g.bpProgress[bpId] || {});
          }
        }
        if (liveListRaw.bpChecks && typeof liveListRaw.bpChecks === "object") {
          g.bpChecks = Object.assign({}, liveListRaw.bpChecks, g.bpChecks);
        }
        if (liveListRaw.goalChecks && typeof liveListRaw.goalChecks === "object") {
          g.goalChecks = Object.assign({}, liveListRaw.goalChecks, g.goalChecks);
        }
        if (Array.isArray(liveListRaw.erkulBuilds)) {
          const builds = liveListRaw.erkulBuilds.filter(b => b && b.url && ERKUL_HOST_RE.test(String(b.url))).map(b => ({
            id: String(b.id || ("eb-" + token(6).toLowerCase())),
            name: String(b.name || "Saved Erkul Build").slice(0, 80),
            shipId: String(b.shipId || ""),
            url: String(b.url),
            note: String(b.note || "").slice(0, 160),
            addedAt: String(b.addedAt || "")
          }));
          g.erkulBuilds = union(g.erkulBuilds, builds, x => String(x.id || x.url));
        }
        if (typeof liveListRaw.trackCounts === "boolean") g.myList.trackCounts = liveListRaw.trackCounts;
        db.legacyMigrated.liveMyList = sig;
        changed = true;
      }
    }

    // 3. Live site Wikelo rewards (wikelo-all-rewards-5.0-v1) — leave original intact
    const liveWikRaw = legacy("wikelo-all-rewards-5.0-v1");
    if (liveWikRaw && typeof liveWikRaw === "object") {
      const sig = JSON.stringify(liveWikRaw);
      if (db.legacyMigrated.liveWikelo !== sig) {
        if (Array.isArray(liveWikRaw.stars)) {
          const stars = liveWikRaw.stars.map(String).filter(Boolean);
          g.wikeloStars = union(g.wikeloStars, stars, x => x);
          g.wikeloGoals = union(g.wikeloGoals, stars, x => x);
        }
        if (liveWikRaw.progress && typeof liveWikRaw.progress === "object") {
          for (const [tid, prog] of Object.entries(liveWikRaw.progress)) {
            if (prog && typeof prog === "object") g.wikeloProgress[tid] = Object.assign({}, prog, g.wikeloProgress[tid] || {});
          }
        }
        db.legacyMigrated.liveWikelo = sig;
        changed = true;
      }
    }
    return changed;
  }

  function read() {
    let db = null;
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) db = JSON.parse(raw);
    } catch { if (memory) db = clone(memory); }
    if (!db && memory) db = clone(memory);
    if (!db) {
      db = {
        version: 2, session: null, guest: defaults(), accounts: {}, shares: {}, guestShareResolved: null, joinAttempts: {},
        legacyMigrated: {},
        groups: {
          "CREW-2956": { code: "CREW-2956", name: "Example Group", ownerId: "example-member-2", members: exampleMembers() }
        }
      };
    }
    if (migrateLegacyInto(db)) {
      try { localStorage.setItem(KEY, JSON.stringify(db)); } catch { memory = clone(db); }
    }
    return db;
  }
  function write(db) {
    cleanProjectGroups(db);
    try {
      localStorage.setItem(KEY, JSON.stringify(db));
      memory = null;
    } catch (e) {
      throw new Error("Could not save data in this browser.");
    }
  }
  function change(fn) {
    const db = read();
    const result = fn(db);
    write(db);
    return clone(result);
  }
  function current(db) {
    if (db.session && db.accounts[db.session]) return db.accounts[db.session].data;
    return db.guest;
  }
  function requireUser(db) {
    const a = db.session && db.accounts[db.session];
    if (!a) throw new Error("Sign in first.");
    return a;
  }
  function groupOf(db, id) {
    return Object.values(db.groups).find(g => g.members.some(m => m.id === id)) || null;
  }
  function leave(db, id) {
    const g = groupOf(db, id);
    if (!g) return;
    g.members = g.members.filter(m => m.id !== id);
    const real = g.members.filter(m => !m.example);
    if (!real.length) {
      if (g.code === "CREW-2956") db.groups[g.code] = g;
      else delete db.groups[g.code];
      return;
    }
    if (g.ownerId === id) g.ownerId = real[0].id;
  }
  function hasPendingGuestImport(db) {
    if (!db.session) return false;
    const g = ensureShape(db.guest);
    if (db.guestShareResolved === JSON.stringify(g)) return false;
    return !!(g.fleet.ships.length || g.myList.items.length || g.erkulBuilds.length || g.plannerQueue.length || g.wikeloGoals.length || (g.wikeloStars && g.wikeloStars.length) || JSON.stringify(g) !== JSON.stringify(defaults()));
  }
  function snapshot(db) {
    const a = db.session ? db.accounts[db.session] : null;
    const d = ensureShape(current(db));
    return {
      user: a ? Object.assign(clone(a.user), { identities: clone(previewIdentities(a)), pendingEmail: a.pendingEmail || null, lastSignIn: a.lastSignIn || (a.user.discordId ? "discord" : "email") }) : null,
      data: clone(d),
      revision: d.revision || 1,
      preview: IS_PREVIEW,
      status: a ? (IS_PREVIEW ? "preview" : "synced") : "local",
      offerImport: hasPendingGuestImport(db)
    };
  }
  function union(a, b, key) {
    const out = clone(a || []), seen = new Set(out.map(key));
    for (const x of b || []) {
      const k = key(x);
      if (!seen.has(k)) { out.push(clone(x)); seen.add(k); }
    }
    return out;
  }
  function revoked(db, owner) {
    for (const [k, s] of Object.entries(db.shares)) if (s.ownerId === owner) delete db.shares[k];
  }


  // TODO(Supabase): replace these mock group-project operations with group_projects,
  // project_items, contributions, project_claims and project_activity queries.
  function projectContext(db) {
    const a=requireUser(db),g=groupOf(db,a.user.id);
    if(!g)throw new Error("Create or join a group first.");
    db.projects=db.projects||[];
    return {a,g};
  }
  function memberName(db,id) {
    if(id==="example-member-2")return "Member 2";
    if(id==="example-member-3")return "Member 3";
    const a=db.accounts[id];
    return a?(a.data.profile.displayName||a.user.name):"Former member";
  }
  function amountText(n,unit,name) {
    return Number(n).toLocaleString("en-US")+(unit==="SCU"?" SCU ":" × ")+name;
  }
  function projectLog(db,p,actor,text,at) {
    p.activity.unshift({id:"a-"+token(10),actorId:actor,text,at:at||new Date().toISOString()});
    p.activity=p.activity.slice(0,200);
  }
  function newProject(db,g,actor,def,example=false) {
    if(!def||!["wikelo","crafting","custom","list"].includes(def.type))throw new Error("Invalid project type.");
    if(!Array.isArray(def.items)||!def.items.length||def.items.length>500)throw new Error("A project needs between 1 and 500 items.");
    const seen=new Set();
    const items=def.items.map((i,n)=>{
      const id=String(i.id||""),required=Number(i.required);
      if(!/^i[0-9]+$/.test(id)||seen.has(id))throw new Error("Invalid project item.");
      if(i.parentId&&!seen.has(String(i.parentId)))throw new Error("Invalid project item hierarchy.");
      if(!i.name||!Number.isFinite(required)||required<=0||required>1000000000)throw new Error("Invalid required quantity.");
      seen.add(id);
      return {id,parentId:i.parentId||null,name:String(i.name).slice(0,160),required,unit:i.unit==="SCU"?"SCU":"×",minQuality:Number(i.minQuality)||0,note:String(i.note||"").slice(0,200),position:n,claims:[]};
    });
    const p={id:"p-"+token(12),groupCode:g.code,name:String(def.name||"Group project").trim().slice(0,100)||"Group project",type:def.type,sourceId:def.sourceId||null,quantity:Number(def.quantity)||1,example,createdBy:actor,createdAt:new Date().toISOString(),items,contributions:[],activity:[]};
    db.projects.push(p);
    return p;
  }
  function seedProject(db,g) {
    if(!window.SCProjectData||!window.WDATA)return;
    db.projects=db.projects||[];
    const t=window.WDATA.trades.find(t=>/Idris-P Wikelo/i.test(t.name))||window.WDATA.trades.find(t=>/Idris/i.test(t.name));
    if(!t)return;
    const p=newProject(db,g,"example-member-2",window.SCProjectData.build({type:"wikelo",sourceId:t.id}),true);
    const base=Date.now();
    p.createdAt=new Date(base-6*3600000).toISOString();
    projectLog(db,p,"example-member-2","Member 2 started the example project",p.createdAt);
    const samples=[
      ["Carinite","example-member-2",50],
      ["Quantainium","example-member-2",24],
      ["Quantainium","example-member-3",48],
      ["Polaris Bit","example-member-3",3],
      ["Wikelo Favor","example-member-2",8],
      ["Carinite (Pure)","example-member-3",12],
      ["RCMBNT-PWL-1","example-member-3",5]
    ];
    samples.forEach(([name,member,amount],i)=>{
      const candidates=p.items.filter(x=>x.name===name);
      const item=name==="Quantainium"?candidates.find(x=>p.items.some(y=>y.id===x.parentId&&y.name==="Polaris Bit")):candidates[0];
      if(!item)return;
      const at=new Date(base-(samples.length-i)*37*60000).toISOString();
      p.contributions.push({id:"c-"+token(10),itemId:item.id,memberId:member,amount,updatedAt:at});
      projectLog(db,p,member,memberName(db,member)+" added "+amountText(amount,item.unit,item.name),at);
    });
    for(const [name,member] of [["Polaris Bit","example-member-3"],["Quantainium","example-member-2"],["Carinite (Pure)","example-member-3"]]) {
      const item=p.items.find(i=>i.name===name);if(item)item.claims.push(member);
    }
  }
  function findProject(db,c,id) {
    const p=db.projects.find(p=>p.id===id&&p.groupCode===c.g.code);
    if(!p)throw new Error("Project not found or you are not a member of its group.");
    return p;
  }
  function cleanProjectGroups(db) {
    if(!db.projects)return;
    db.projects=db.projects.filter(p=>Object.prototype.hasOwnProperty.call(db.groups,p.groupCode));
    for(const p of db.projects) {
      const g=db.groups[p.groupCode];
      const members=new Set(g.members.map(m=>m.id));
      for(const i of p.items)i.claims=i.claims.filter(id=>members.has(id));
    }
  }
  const previewProjectAPI={
    async getProjects() {
      let db=read();
      if(!db.session)return [];
      const g=groupOf(db,db.session);if(!g)return [];
      if(!db.projects||!g.projectsInitialized) {
        db=read();
        const currentGroup=groupOf(db,db.session);
        db.projects=db.projects||[];
        if(!currentGroup.projectsInitialized){seedProject(db,currentGroup);currentGroup.projectsInitialized=true;}
        write(db);
      }
      return clone(db.projects.filter(p=>p.groupCode===g.code).map(p=>{
        const former=new Set();
        const members=new Set(g.members.map(m=>m.id));
        p.contributions.forEach(c=>{if(!members.has(c.memberId))former.add(c.memberId);});
        const names={};
        for(const id of former)names[id]="Former member";
        return {...p,formerMembers:names};
      }));
    },
    async getExampleProject() {
      // Isolated read-only preview; never returns another group's stored project.
      const temp={projects:[],accounts:{}};
      seedProject(temp,{code:"PREVIEW"});
      return clone(temp.projects[0]||null);
    },
    async createProject(def) {
      return change(db=>{
        const c=projectContext(db);
        const p=newProject(db,c.g,c.a.user.id,def,false);
        projectLog(db,p,c.a.user.id,memberName(db,c.a.user.id)+" started "+p.name);
        return {id:p.id};
      });
    },
    async addProjectItems(projectId,items) {
      return change(db=>{
        const c=projectContext(db),p=findProject(db,c,projectId);
        if(!Array.isArray(items)||!items.length)throw new Error("Add at least one item.");
        if(p.items.length+items.length>500)throw new Error("This project has too many items (maximum 500).");
        let seq=Math.max(0,...p.items.map(i=>Number(String(i.id).slice(1))||0));
        const mapping=new Map();
        for(const i of items) {
          const required=Number(i.required);
          if(!i.name||!Number.isFinite(required)||required<=0||required>1000000000)throw new Error("Invalid required quantity.");
          let parentId=i.parentId?mapping.get(i.parentId):null;
          if(i.parentId&&!parentId)throw new Error("Invalid project item hierarchy.");
          const id="i"+(++seq);mapping.set(i.id,id);
          p.items.push({id,parentId:parentId||null,name:String(i.name).slice(0,160),required,unit:i.unit==="SCU"?"SCU":"×",minQuality:Number(i.minQuality)||0,note:String(i.note||"").slice(0,200),position:p.items.length,claims:[]});
        }
        projectLog(db,p,c.a.user.id,memberName(db,c.a.user.id)+" added "+items.filter(i=>!i.parentId).length+" item(s) to the project");
        return {id:p.id};
      });
    },
    async setProjectContribution(projectId,itemId,amount,memberId) {
      return change(db=>{
        const c=projectContext(db),p=findProject(db,c,projectId);
        const item=p.items.find(i=>i.id===itemId);if(!item)throw new Error("Project item not found.");
        const actor=memberId||c.a.user.id;
        const m=c.g.members.find(m=>m.id===actor);
        if(!m||(actor!==c.a.user.id&&!m.example))throw new Error("You can only change your own contribution.");
        const n=Number(amount);
        if(amount===""||amount==null||!Number.isFinite(n)||n<0||n>1000000000)throw new Error("Enter a contribution of 0 or more.");
        if(item.unit!=="SCU"&&!Number.isInteger(n))throw new Error("Enter a whole number for this item.");
        const value=Math.round(n*1000)/1000;
        let con=p.contributions.find(x=>x.itemId===itemId&&x.memberId===actor);
        const before=con?con.amount:0;
        if(before===value)return {id:p.id};
        const at=new Date().toISOString();
        if(con){con.amount=value;con.updatedAt=at;}
        else p.contributions.push({id:"c-"+token(10),itemId,memberId:actor,amount:value,updatedAt:at});
        p.contributions=p.contributions.filter(x=>x.amount>0);
        const delta=Math.round((value-before)*1000)/1000;
        projectLog(db,p,actor,memberName(db,actor)+(delta>0?" added ":" removed ")+amountText(Math.abs(delta),item.unit,item.name),at);
        return {id:p.id};
      });
    },
    async toggleProjectClaim(projectId,itemId,memberId) {
      return change(db=>{
        const c=projectContext(db),p=findProject(db,c,projectId);
        const item=p.items.find(i=>i.id===itemId);if(!item)throw new Error("Project item not found.");
        const actor=memberId||c.a.user.id,m=c.g.members.find(m=>m.id===actor);
        if(!m||(actor!==c.a.user.id&&!m.example))throw new Error("You can only claim items for yourself.");
        const i=item.claims.indexOf(actor);
        if(i>=0)item.claims.splice(i,1);else item.claims.push(actor);
        projectLog(db,p,actor,memberName(db,actor)+(i>=0?" stopped working on ":" started working on ")+item.name);
        return {id:p.id};
      });
    },
    async deleteProject(projectId) {
      return change(db=>{
        const c=projectContext(db),p=findProject(db,c,projectId);
        if(p.createdBy!==c.a.user.id&&c.g.ownerId!==c.a.user.id&&!p.example)throw new Error("Only the project creator or group owner can delete this project.");
        db.projects=db.projects.filter(x=>x.id!==p.id);
        return null;
      });
    },
    async removeProjectItem(projectId, itemId) {
      return change(db => {
        const c = projectContext(db), p = findProject(db, c, projectId);
        if (p.createdBy !== c.a.user.id && c.g.ownerId !== c.a.user.id && !p.example) {
          throw new Error("Only the project creator or group owner can remove items.");
        }
        const target = p.items.find(x => x.id === itemId);
        if (!target) throw new Error("Item not found.");
        const dropIds = new Set([itemId]);
        let added = true;
        while (added) {
          added = false;
          for (const it of p.items) {
            if (it.parentItemId && dropIds.has(it.parentItemId) && !dropIds.has(it.id)) {
              dropIds.add(it.id); added = true;
            }
          }
        }
        p.items = p.items.filter(x => !dropIds.has(x.id));
        p.contributions = p.contributions.filter(x => !dropIds.has(x.itemId));
        p.activity.unshift({ id: "act-" + token(8), actorId: c.a.user.id, actorName: memberName(db, c.a.user.id), text: "removed " + target.name, at: new Date().toISOString() });
        p.activity = p.activity.slice(0, 40);
        return clone(p);
      });
    },
    // TODO(Supabase): subscribe to Realtime postgres_changes for the current group project.
    subscribeProjects(callback) {
      const handler=e=>{if(e.key===KEY||e.key===null)callback();};
      window.addEventListener("storage",handler);
      return ()=>window.removeEventListener("storage",handler);
    }
  };

  // ── Supabase Live Client, Auth, RPCs & Realtime ────────────────────────────
  let liveClient = null;
  let liveLibPromise = null;
  let liveUser = null;
  let liveRevision = 1;
  let liveAuthSub = null;
  let liveRealtimeChannel = null;
  let liveProjectCallbacks = new Set();
  let cachedGroupCode = null;
  const REALTIME_TABLES = ["group_projects", "project_items", "project_contributions", "project_claims", "project_activity"];

  function redirectUrl() {
    if (!IS_PREVIEW) {
      // Live mode: always use the exact canonical root URL (never /index.html)
      return CFG.siteUrl || "https://citizencodex.github.io/";
    }
    if (CFG.authRedirectTo) return CFG.authRedirectTo;
    try {
      const l = window.location;
      if (l && l.origin && l.origin !== "null" && /^https?:$/.test(l.protocol)) return l.origin + l.pathname;
    } catch (e) {}
    return CFG.siteUrl || "https://citizencodex.github.io/";
  }

  function resolveVendoredSupabaseUrl() {
    try {
      if (typeof document !== "undefined") {
        const el = document.getElementById("sc-lazy-manifest");
        if (el && el.textContent) {
          const m = JSON.parse(el.textContent);
          if (m && m.supabase) return m.supabase;
        }
      }
    } catch (e) {}
    return "./vendor/supabase.umd.js";
  }

  function ensureSupabaseLib() {
    if (IS_PREVIEW) return Promise.resolve(null);
    if (window.SC_SUPABASE && window.SC_SUPABASE.auth) return Promise.resolve(window.SC_SUPABASE);
    if (window.supabase && typeof window.supabase.createClient === "function") return Promise.resolve(window.supabase);
    if (liveLibPromise) return liveLibPromise;
    liveLibPromise = new Promise((resolve, reject) => {
      if (typeof document === "undefined") return reject(authError("unavailable", "Sign-in service is unavailable."));
      const s = document.createElement("script");
      s.src = resolveVendoredSupabaseUrl();
      s.async = true;
      s.onload = () => {
        if (window.supabase && typeof window.supabase.createClient === "function") resolve(window.supabase);
        else reject(authError("unavailable", "Sign-in client failed to initialize."));
      };
      s.onerror = () => reject(authError("unavailable", "Could not load sign-in client."));
      document.head.appendChild(s);
    });
    return liveLibPromise;
  }

  async function ensureLiveClient() {
    if (IS_PREVIEW) return previewSupabase;
    if (liveClient) return liveClient;
    if (window.SC_SUPABASE && window.SC_SUPABASE.auth) {
      liveClient = window.SC_SUPABASE;
      return liveClient;
    }
    await ensureSupabaseLib();
    if (window.SC_SUPABASE && window.SC_SUPABASE.auth) {
      liveClient = window.SC_SUPABASE;
    } else if (window.supabase && typeof window.supabase.createClient === "function") {
      liveClient = window.supabase.createClient(CFG.supabaseUrl, CFG.supabasePublishableKey, {
        auth: { flowType: "pkce", detectSessionInUrl: true, persistSession: true, autoRefreshToken: true }
      });
    }
    if (!liveClient) throw authError("unavailable", "Sign-in service is unavailable.");
    return liveClient;
  }

  function authError(code, message) {
    const e = new Error(message);
    e.code = code;
    return e;
  }
  function friendlyAuthError(err) {
    const code = String((err && (err.code || err.error_code)) || "");
    const msg = String((err && (err.message || err.error_description)) || err || "");
    const status = err && err.status;
    if (code === "email_exists" || code === "user_already_exists" || /email.*(already|exists|taken|registered)|already.*(registered|been registered).*email|email address.*another user/i.test(msg))
      return authError("email_exists", "This email is already used by another account. Sign in with that email, or use a different email address. Neither account was changed.");
    if (code === "identity_already_exists" || /identity.*(already|another user)|already linked/i.test(msg))
      return authError("identity_already_exists", "This Discord account is already linked to another profile. Sign in with that account, or link a different Discord account. Neither account was changed.");
    if (code === "over_email_send_rate_limit" || code === "over_request_rate_limit" || status === 429 || /rate limit|too many/i.test(msg))
      return authError("rate_limited", "Too many emails or attempts. Wait a few minutes and try again.");
    if (code === "otp_expired" || /expired|invalid.*(link|token)/i.test(msg) && code !== "invalid_email")
      return authError("otp_expired", "This link has expired or is no longer valid. Request a new link.");
    if (code === "manual_linking_disabled")
      return authError(code, "Linking sign-in methods is not enabled yet. Try again later.");
    if (code === "email_address_not_authorized")
      return authError(code, "Email delivery is not available for this address yet. Try signing in with Discord.");
    if (code === "invalid_email" || code === "email_address_invalid" || code === "validation_failed")
      return authError("invalid_email", "Enter a valid email address, for example pilot@example.com.");
    if (code && ["same_email", "already_linked", "wrong_session", "auth_required"].includes(code)) return authError(code, msg);
    if (code === "access_denied") return authError(code, "Sign-in or linking was cancelled. Your account was not changed.");
    return authError(code || "auth_error", "Could not complete the request. Check your connection and try again.");
  }
  function normalizeEmail(value) {
    const email = String(value || "").trim().toLowerCase();
    const at = email.lastIndexOf("@");
    if (email.length > 254 || at < 1 || at > 64 || !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email) || /[\x00-\x1f\x7f]/.test(email))
      throw authError("invalid_email", "Enter a valid email address, for example pilot@example.com.");
    return email;
  }
  // Preview-only helper (live mode NEVER derives display names from email addresses)
  function emailDisplayName(email) {
    return String(email || "").split("@")[0].trim().slice(0, 32) || "Citizen";
  }
  function previewIdentities(a) {
    if (!a) return [];
    if (Array.isArray(a.identities)) return a.identities;
    if (a.user && a.user.discordId) return [{ provider: "discord", email: null, verified: true }];
    return [];
  }
  function findPreviewEmail(db, email) {
    return Object.values(db.accounts || {}).find(a => previewIdentities(a).some(i => i.provider === "email" && String(i.email || "").toLowerCase() === email)) || null;
  }
  function findPreviewDiscord(db) {
    return Object.values(db.accounts || {}).find(a => previewIdentities(a).some(i => i.provider === "discord")) || null;
  }

  // Local simulation of the Supabase Auth surface. Preview mode never creates a network client.
  const previewSupabase = {
    auth: {
      async signInWithOtp(opts) {
        if (opts.email.split("@")[0].split("+").includes("fail") || /@fail\.test$/.test(opts.email))
          return { data: null, error: { code: "over_email_send_rate_limit", message: "Email rate limit exceeded", status: 429 } };
        change(db => {
          db.previewEmailFlow = { type: "signin", email: opts.email, emailRedirectTo: opts.options.emailRedirectTo, createdAt: Date.now() };
          return null;
        });
        return { data: { user: null, session: null }, error: null };
      },
      async updateUser(attrs, opts) {
        const db = read(), a = requireUser(db);
        const owner = findPreviewEmail(db, attrs.email);
        if (owner && owner.user.id !== a.user.id) return { data: null, error: { code: "email_exists", message: "Email address already registered" } };
        change(d => {
          const target = requireUser(d);
          target.pendingEmail = attrs.email;
          d.previewEmailFlow = { type: "link", email: attrs.email, userId: target.user.id, emailRedirectTo: opts.emailRedirectTo, createdAt: Date.now() };
          return null;
        });
        return { data: {}, error: null };
      },
      async linkIdentity(opts) {
        const db = read(), a = requireUser(db);
        const owner = findPreviewDiscord(db);
        if (owner && owner.user.id !== a.user.id)
          return { data: null, error: { code: "identity_already_exists", message: "Identity is already linked to another user" } };
        change(d => {
          const target = requireUser(d);
          const ids = previewIdentities(target).slice();
          if (!ids.some(i => i.provider === opts.provider)) ids.push({ provider: "discord", email: null, verified: true });
          target.identities = ids;
          target.user.discordId = USER.discordId;
          return null;
        });
        return { data: {}, error: null };
      },
      async getUserIdentities() {
        const a = requireUser(read());
        return { data: { identities: clone(previewIdentities(a)) }, error: null };
      }
    }
  };

  let callbackAuthError = null;
  function captureAuthCallbackError() {
    try {
      const l = window.location;
      const query = new URLSearchParams(l.search || "");
      const hash = new URLSearchParams(String(l.hash || "").replace(/^#/, ""));
      const src = (query.get("error") || query.get("error_code")) ? query : ((hash.get("error") || hash.get("error_code")) ? hash : null);
      if (!src) return;
      const code = src.get("error_code") || src.get("error") || "";
      const description = (src.get("error_description") || "").replace(/\+/g, " ");
      const e = friendlyAuthError({ code: code, message: description });
      let linking = false;
      try { linking = sessionStorage.getItem("sc-auth-linking") === "1"; sessionStorage.removeItem("sc-auth-linking"); } catch (x) {}
      callbackAuthError = { code: e.code, message: e.message, linking: linking };
      ["error", "error_code", "error_description"].forEach(k => query.delete(k));
      const qs = query.toString();
      window.history.replaceState(window.history.state, "", l.pathname + (qs ? "?" + qs : "") + (src === hash ? "" : l.hash));
    } catch (e) {}
  }

  // Strip PKCE ?code= and implicit #access_token= auth callback parameters from the address bar
  function cleanAuthCallbackUrl() {
    try {
      const l = window.location;
      const query = new URLSearchParams(l.search || "");
      const rawHash = String(l.hash || "").replace(/^#/, "");
      const authKeys = ["code", "access_token", "refresh_token", "token_type", "expires_in", "expires_at", "provider_token", "provider_refresh_token", "type"];
      let changed = false;
      for (const k of authKeys) {
        if (query.has(k)) { query.delete(k); changed = true; }
      }
      let nextHash = l.hash || "";
      if (rawHash && /(?:^|&)(?:access_token|refresh_token|provider_token|token_type|expires_in)=/.test(rawHash)) {
        const hp = new URLSearchParams(rawHash);
        for (const k of authKeys) {
          if (hp.has(k)) { hp.delete(k); changed = true; }
        }
        const rem = hp.toString();
        nextHash = rem ? "#" + rem : "";
      }
      if (changed && window.history && typeof window.history.replaceState === "function") {
        const qs = query.toString();
        window.history.replaceState(window.history.state, "", (l.pathname || "/") + (qs ? "?" + qs : "") + nextHash);
      }
    } catch (e) {}
  }

  function liveIdentities(user) {
    const ids = (user && user.identities) || [];
    const out = [];
    const disc = ids.find(i => i.provider === "discord");
    if (disc) out.push({ provider: "discord", email: null, verified: true });
    const em = ids.find(i => i.provider === "email");
    if (em && user.email) out.push({ provider: "email", email: (em.identity_data && em.identity_data.email) || user.email, verified: !!user.email_confirmed_at });
    return out;
  }

  // Never derive a display name from an email address in live mode
  function liveDisplayName(user) {
    const ids = (user && user.identities) || [];
    const hasDiscord = ids.some(i => i.provider === "discord") || (user && user.app_metadata && user.app_metadata.provider === "discord");
    if (hasDiscord && user && user.user_metadata) {
      const m = user.user_metadata;
      const n = String(m.full_name || m.name || m.user_name || (m.custom_claims && m.custom_claims.global_name) || "").trim();
      if (n) return n.slice(0, 32);
    }
    return "Citizen";
  }

  function formatLiveUser(user) {
    if (!user) return null;
    const ids = liveIdentities(user);
    const disc = (user.identities || []).find(i => i.provider === "discord");
    const avatar = (user.user_metadata && typeof user.user_metadata.avatar_url === "string" && /^https:\/\/cdn\.discordapp\.com\//.test(user.user_metadata.avatar_url))
      ? user.user_metadata.avatar_url : null;
    return {
      id: user.id,
      discordId: disc ? (disc.id || disc.identity_id || "discord") : null,
      name: liveDisplayName(user),
      avatarUrl: avatar,
      identities: ids,
      pendingEmail: user.new_email || null,
      lastSignIn: (user.app_metadata && user.app_metadata.provider) || (disc ? "discord" : "email")
    };
  }

  async function runAuth(fn) {
    try {
      const client = await ensureLiveClient();
      const result = await fn(client);
      if (result && result.error) throw friendlyAuthError(result.error);
      return result;
    } catch (e) {
      if (e && e.code) throw e;
      throw friendlyAuthError(e);
    }
  }

  async function runRpc(name, params) {
    const client = await ensureLiveClient();
    const res = await client.rpc(name, params || {});
    if (res && res.error) throw new Error(res.error.message || ("Request failed: " + name));
    return res ? res.data : null;
  }

  function hasPendingGuestData(db) {
    const g = ensureShape(db.guest);
    if (db.guestShareResolved === JSON.stringify(g)) return false;
    return !!(g.fleet.ships.length || g.myList.items.length || g.erkulBuilds.length || g.plannerQueue.length || g.wikeloGoals.length || (g.wikeloStars && g.wikeloStars.length) || JSON.stringify(g) !== JSON.stringify(defaults()));
  }

  async function fetchLiveSnapshot(user) {
    const db = read();
    if (!user) {
      liveUser = null;
      liveRevision = 1;
      const g = ensureShape(db.guest);
      return { user: null, data: clone(g), revision: g.revision || 1, preview: false, status: "local", offerImport: false };
    }
    liveUser = user;
    const client = await ensureLiveClient();
    const [profRes, settRes] = await Promise.all([
      client.from("profiles").select("display_name, home_base, main_system, loops, privacy, revision, rsi_handle, rsi_org_name, rsi_org_sid, rsi_avatar_url, rsi_verified_at").eq("id", user.id).maybeSingle(),
      client.from("user_settings").select("default_system, density, units, state_json").eq("user_id", user.id).maybeSingle()
    ]);
    const prof = (profRes && profRes.data) || {};
    const sett = (settRes && settRes.data) || {};
    const rawState = (sett.state_json && typeof sett.state_json === "object") ? clone(sett.state_json) : {};
    const d = ensureShape(rawState);
    d.profile = {
      displayName: prof.display_name != null ? String(prof.display_name) : (d.profile.displayName || ""),
      homeBase: prof.home_base != null ? String(prof.home_base) : (d.profile.homeBase || ""),
      mainSystem: prof.main_system != null ? String(prof.main_system) : (d.profile.mainSystem || ""),
      loops: Array.isArray(prof.loops) ? prof.loops.slice() : d.profile.loops,
      privacy: prof.privacy || d.profile.privacy || "private",
      rsiHandle: prof.rsi_handle || null,
      rsiOrgName: prof.rsi_org_name || null,
      rsiOrgSid: prof.rsi_org_sid || null,
      rsiAvatarUrl: prof.rsi_avatar_url || null,
      rsiVerifiedAt: prof.rsi_verified_at || null
    };
    if (sett.default_system) d.settings.defaultSystem = sett.default_system;
    if (sett.density) d.settings.density = sett.density;
    if (sett.units) d.settings.units = sett.units;
    liveRevision = Number.isInteger(prof.revision) && prof.revision >= 1 ? prof.revision : 1;
    d.revision = liveRevision;
    return {
      user: formatLiveUser(user),
      data: clone(d),
      revision: liveRevision,
      preview: false,
      status: "synced",
      offerImport: hasPendingGuestData(db)
    };
  }

  function attachLiveRealtime(client) {
    if (!client || typeof client.channel !== "function" || liveRealtimeChannel) return;
    let ch = client.channel("sc-group-projects");
    for (const table of REALTIME_TABLES) {
      ch = ch.on("postgres_changes", { event: "*", schema: "public", table }, () => {
        for (const cb of liveProjectCallbacks) {
          try { cb(); } catch (e) {}
        }
      });
    }
    if (typeof ch.subscribe === "function") ch.subscribe();
    liveRealtimeChannel = ch;
  }

  function detachLiveRealtime() {
    if (liveRealtimeChannel && liveClient && typeof liveClient.removeChannel === "function") {
      try { liveClient.removeChannel(liveRealtimeChannel); } catch (e) {}
    }
    liveRealtimeChannel = null;
  }

  // ── Email Auth & Identity Linking API ──────────────────────────────────────
  const emailAuthAPI = {
    async signInWithEmail(emailInput, opts) {
      if (!CFG.emailAuth) return { disabled: true, sent: false };
      const email = normalizeEmail(emailInput);
      const emailRedirectTo = redirectUrl();
      const options = { emailRedirectTo: emailRedirectTo, shouldCreateUser: true };
      if (opts && opts.captchaToken) options.captchaToken = opts.captchaToken;
      await runAuth(client => client.auth.signInWithOtp({ email: email, options: options }));
      return { sent: true, email: email, emailRedirectTo: emailRedirectTo, preview: IS_PREVIEW };
    },

    // Preview only: simulates the user opening and confirming the emailed link.
    async completePreviewEmail() {
      if (!IS_PREVIEW) throw authError("preview_only", "Only available in preview mode.");
      const flow = read().previewEmailFlow;
      if (!flow) throw friendlyAuthError({ code: "otp_expired", message: "Expired" });
      if (flow.type === "link") {
        const db = read(), a = requireUser(db);
        if (a.user.id !== flow.userId) throw authError("wrong_session", "Sign in to the account that requested this link.");
        const owner = findPreviewEmail(db, flow.email);
        if (owner && owner.user.id !== a.user.id) {
          change(d => { delete d.previewEmailFlow; delete requireUser(d).pendingEmail; return null; });
          throw friendlyAuthError({ code: "email_exists", message: "Email address already registered" });
        }
      }
      return change(db => {
        let a;
        if (flow.type === "link") {
          a = requireUser(db);
          a.identities = previewIdentities(a).filter(i => i.provider !== "email");
          a.identities.push({ provider: "email", email: flow.email, verified: true });
          delete a.pendingEmail;
        } else {
          a = findPreviewEmail(db, flow.email);
          if (!a) {
            const id = "mock-user-email-" + token(12).toLowerCase();
            const name = emailDisplayName(flow.email);
            const data = defaults();
            data.profile.displayName = name;
            data.profile.privacy = "private";
            a = db.accounts[id] = {
              user: { id: id, discordId: null, name: name, avatarUrl: null },
              isNew: true,
              data: data,
              identities: [{ provider: "email", email: flow.email, verified: true }]
            };
          }
          a.lastSignIn = "email";
          db.session = a.user.id;
        }
        delete db.previewEmailFlow;
        return snapshot(db);
      });
    },

    async getIdentities() {
      if (IS_PREVIEW) {
        const db = read(), a = db.session ? db.accounts[db.session] : null;
        if (!a) return { identities: [], pendingEmail: null };
        return { identities: clone(previewIdentities(a)), pendingEmail: a.pendingEmail || null };
      }
      return runAuth(async client => {
        const result = await client.auth.getUser();
        if (result.error) return result;
        const user = result.data.user;
        return { data: { identities: liveIdentities(user), pendingEmail: (user && user.new_email) || null }, error: null };
      }).then(r => r.data);
    },

    async linkEmail(emailInput) {
      if (!CFG.emailAuth) return { disabled: true, sent: false };
      const email = normalizeEmail(emailInput);
      const currentIds = await emailAuthAPI.getIdentities();
      if (IS_PREVIEW) requireUser(read());
      if (currentIds.identities.some(i => i.provider === "email" && String(i.email || "").toLowerCase() === email))
        throw authError("same_email", "This email is already linked to your profile.");
      const emailRedirectTo = redirectUrl();
      await runAuth(client => client.auth.updateUser({ email: email }, { emailRedirectTo: emailRedirectTo }));
      return { sent: true, email: email, emailRedirectTo: emailRedirectTo, preview: IS_PREVIEW };
    },

    async linkDiscord() {
      const currentIds = await emailAuthAPI.getIdentities();
      if (IS_PREVIEW) requireUser(read());
      if (currentIds.identities.some(i => i.provider === "discord"))
        throw authError("already_linked", "Discord is already linked to your profile.");
      if (!IS_PREVIEW) { try { sessionStorage.setItem("sc-auth-linking", "1"); } catch (e) {} }
      await runAuth(client => client.auth.linkIdentity({
        provider: "discord",
        options: { scopes: "identify email", redirectTo: redirectUrl() }
      }));
      if (IS_PREVIEW) return { linked: true, snapshot: clone(snapshot(read())) };
      return { redirecting: true };
    },

    async cancelPreviewEmail() {
      if (!IS_PREVIEW) return null;
      return change(db => {
        if (db.previewEmailFlow && db.previewEmailFlow.type === "link") {
          const a = db.accounts[db.previewEmailFlow.userId];
          if (a) delete a.pendingEmail;
        }
        delete db.previewEmailFlow;
        return null;
      });
    },

    takeAuthCallbackError() {
      const e = callbackAuthError;
      callbackAuthError = null;
      return e;
    }
  };

  // ── Live + Preview Group Projects API ──────────────────────────────────────
  const liveProjectAPI = {
    async getProjects() {
      if (!liveUser) return [];
      const rows = (await runRpc("get_projects")) || [];
      return rows.map(p => {
        const members = new Set((p.members || []).map(m => m.id));
        const former = {};
        for (const c of p.contributions || []) {
          if (c.memberId && !members.has(c.memberId)) former[c.memberId] = "Former member";
        }
        return Object.assign({}, p, { formerMembers: former });
      });
    },
    async getExampleProject() {
      return previewProjectAPI.getExampleProject();
    },
    async createProject(def) {
      if (!liveUser) throw new Error("Sign in first.");
      if (!def || !["wikelo", "crafting", "custom", "list"].includes(def.type)) throw new Error("Invalid project type.");
      if (!Array.isArray(def.items) || !def.items.length || def.items.length > 500) throw new Error("A project needs between 1 and 500 items.");
      const g = await runRpc("get_group");
      if (!g || !g.id) throw new Error("Create or join a group first.");
      const client = await ensureLiveClient();
      const title = String(def.name || "Group project").trim().slice(0, 80) || "Group project";
      const gpRes = await client.from("group_projects").insert({
        group_id: g.id,
        title,
        source_type: def.type,
        source_id: def.sourceId || null,
        quantity: Number(def.quantity) || 1,
        created_by: liveUser.id
      }).select("id").single();
      if (gpRes.error) throw new Error(gpRes.error.message || "Could not create project.");
      const pid = gpRes.data.id;
      const idMap = new Map();
      for (let idx = 0; idx < def.items.length; idx++) {
        const it = def.items[idx];
        const req = Number(it.required);
        if (!it.name || !Number.isFinite(req) || req <= 0) throw new Error("Invalid required quantity.");
        const parentUuid = it.parentId ? (idMap.get(String(it.parentId)) || null) : null;
        const ins = await client.from("project_items").insert({
          project_id: pid,
          parent_item_id: parentUuid,
          name: String(it.name).slice(0, 160),
          unit: it.unit === "SCU" ? "SCU" : "×",
          required: req,
          min_quality: Number(it.minQuality) || 0,
          note: String(it.note || "").slice(0, 200),
          sort_order: idx
        }).select("id").single();
        if (ins.error) throw new Error(ins.error.message || "Could not add project item.");
        if (it.id) idMap.set(String(it.id), ins.data.id);
      }
      await client.from("project_activity").insert({
        project_id: pid,
        actor_id: liveUser.id,
        text: (liveDisplayName(liveUser) + " started " + title).slice(0, 240)
      });
      return { id: pid };
    },
    async addProjectItems(projectId, items) {
      if (!liveUser) throw new Error("Sign in first.");
      if (!Array.isArray(items) || !items.length) throw new Error("Add at least one item.");
      const client = await ensureLiveClient();
      const idMap = new Map();
      for (let idx = 0; idx < items.length; idx++) {
        const it = items[idx];
        const req = Number(it.required);
        if (!it.name || !Number.isFinite(req) || req <= 0) throw new Error("Invalid required quantity.");
        const parentUuid = it.parentId ? (idMap.get(String(it.parentId)) || null) : null;
        const ins = await client.from("project_items").insert({
          project_id: projectId,
          parent_item_id: parentUuid,
          name: String(it.name).slice(0, 160),
          unit: it.unit === "SCU" ? "SCU" : "×",
          required: req,
          min_quality: Number(it.minQuality) || 0,
          note: String(it.note || "").slice(0, 200),
          sort_order: idx
        }).select("id").single();
        if (ins.error) throw new Error(ins.error.message || "Could not add project item.");
        if (it.id) idMap.set(String(it.id), ins.data.id);
      }
      await client.from("project_activity").insert({
        project_id: projectId,
        actor_id: liveUser.id,
        text: (liveDisplayName(liveUser) + " added " + items.filter(i => !i.parentId).length + " item(s) to the project").slice(0, 240)
      });
      return { id: projectId };
    },
    async setProjectContribution(projectId, itemId, amount) {
      if (!liveUser) throw new Error("Sign in first.");
      const n = Number(amount);
      if (amount === "" || amount == null || !Number.isFinite(n) || n < 0 || n > 1000000000) throw new Error("Enter a contribution of 0 or more.");
      const value = Math.round(n * 1000) / 1000;
      const client = await ensureLiveClient();
      if (value === 0) {
        const del = await client.from("project_contributions").delete().eq("project_id", projectId).eq("item_id", itemId).eq("member_id", liveUser.id);
        if (del.error) throw new Error(del.error.message || "Could not update contribution.");
      } else {
        const up = await client.from("project_contributions").upsert({
          project_id: projectId,
          item_id: itemId,
          member_id: liveUser.id,
          amount: value,
          updated_at: new Date().toISOString()
        }, { onConflict: "item_id,member_id" });
        if (up.error) throw new Error(up.error.message || "Could not save contribution.");
      }
      await client.from("project_activity").insert({
        project_id: projectId,
        actor_id: liveUser.id,
        text: (liveDisplayName(liveUser) + " updated contribution to " + value).slice(0, 240)
      });
      return { id: projectId };
    },
    async toggleProjectClaim(projectId, itemId) {
      if (!liveUser) throw new Error("Sign in first.");
      const client = await ensureLiveClient();
      const ex = await client.from("project_claims").select("item_id").eq("item_id", itemId).eq("member_id", liveUser.id).maybeSingle();
      if (ex.error) throw new Error(ex.error.message || "Could not check claim.");
      if (ex.data) {
        const del = await client.from("project_claims").delete().eq("item_id", itemId).eq("member_id", liveUser.id);
        if (del.error) throw new Error(del.error.message || "Could not remove claim.");
      } else {
        const ins = await client.from("project_claims").insert({ item_id: itemId, member_id: liveUser.id });
        if (ins.error) throw new Error(ins.error.message || "Could not claim item.");
      }
      return { id: projectId };
    },
    async deleteProject(projectId) {
      if (!liveUser) throw new Error("Sign in first.");
      const client = await ensureLiveClient();
      const res = await client.from("group_projects").delete().eq("id", projectId);
      if (res.error) throw new Error(res.error.message || "Only the project creator or group owner can delete this project.");
      return null;
    },
    async removeProjectItem(projectId, itemId) {
      if (!liveUser) throw new Error("Sign in first.");
      const client = await ensureLiveClient();
      const res = await client.from("project_items").delete().eq("id", itemId).eq("project_id", projectId);
      if (res.error) throw new Error(res.error.message || "Only the project creator or group owner can remove items.");
      return { id: projectId };
    },
    subscribeProjects(callback) {
      if (typeof callback !== "function") return () => {};
      liveProjectCallbacks.add(callback);
      if (liveClient) attachLiveRealtime(liveClient);
      return () => {
        liveProjectCallbacks.delete(callback);
        if (!liveProjectCallbacks.size) detachLiveRealtime();
      };
    }
  };

  const projectAPI = IS_PREVIEW ? previewProjectAPI : liveProjectAPI;

  // ── Public Account Adapter Surface ─────────────────────────────────────────
  const Account = {
    ...emailAuthAPI,
    ...projectAPI,
    preview: IS_PREVIEW,
    config: CFG,
    authRedirectTo: redirectUrl(),
    erkulHostRegex: ERKUL_HOST_RE,

    async init() {
      captureAuthCallbackError();
      if (IS_PREVIEW) return clone(snapshot(read()));
      const client = await ensureLiveClient();
      if (client.auth && typeof client.auth.getSession === "function") {
        await client.auth.getSession();
      }
      const userRes = client.auth && typeof client.auth.getUser === "function" ? await client.auth.getUser() : { data: { user: null } };
      cleanAuthCallbackUrl();
      const user = (userRes && userRes.data && userRes.data.user) || null;
      if (client.auth && typeof client.auth.onAuthStateChange === "function" && !liveAuthSub) {
        const sub = client.auth.onAuthStateChange((_event, session) => {
          liveUser = (session && session.user) || null;
          if (liveUser && liveProjectCallbacks.size) attachLiveRealtime(client);
          else if (!liveUser) detachLiveRealtime();
        });
        liveAuthSub = sub && sub.data && sub.data.subscription ? sub.data.subscription : sub;
      }
      if (user && liveProjectCallbacks.size) attachLiveRealtime(client);
      return fetchLiveSnapshot(user);
    },

    async signInWithDiscord() {
      if (IS_PREVIEW) {
        return change(db => {
          let existing = findPreviewDiscord(db);
          if (!existing) {
            if (db.accounts[USER.id]) {
              existing = db.accounts[USER.id];
            } else {
              existing = db.accounts[USER.id] = { user: clone(USER), isNew: true, data: defaults(), identities: [{ provider: "discord", email: null, verified: true }] };
            }
          }
          existing.lastSignIn = "discord";
          db.session = existing.user.id;
          return { ...snapshot(db), offerImport: hasPendingGuestData(db) };
        });
      }
      await runAuth(client => client.auth.signInWithOAuth({
        provider: "discord",
        options: { scopes: "identify email", redirectTo: redirectUrl() }
      }));
      return { redirecting: true };
    },

    async getLocalData() { return clone(read().guest); },

    async resolveLocalImport(accept) {
      if (IS_PREVIEW) {
        return change(db => {
          const a = requireUser(db), g = db.guest, d = a.data;
          if (accept) {
            d.fleet.ships = union(d.fleet.ships, g.fleet.ships, x => x);
            d.fleet.notes = Object.assign({}, g.fleet.notes, d.fleet.notes);
            d.myList.items = union(d.myList.items, g.myList.items, x => String(x.id));
            d.erkulBuilds = union(d.erkulBuilds, g.erkulBuilds, x => String(x.id));
            d.plannerQueue = union(d.plannerQueue, g.plannerQueue, x => String(x.id));
            d.wikeloGoals = union(d.wikeloGoals || [], g.wikeloGoals || [], x => String(x));
            d.wikeloStars = union(d.wikeloStars || [], g.wikeloStars || [], x => String(x));
            d.wikeloProgress = Object.assign({}, g.wikeloProgress || {}, d.wikeloProgress || {});
            if (g.wikeloGroupNames && Object.keys(wikCleanNames(g.wikeloGroupNames)).length) d.wikeloGroupNames = wikCleanNames(g.wikeloGroupNames, d.wikeloGroupNames);
            d.bpProgress = Object.assign({}, g.bpProgress || {}, d.bpProgress || {});
            d.bpChecks = Object.assign({}, g.bpChecks || {}, d.bpChecks || {});
            d.goalChecks = Object.assign({}, g.goalChecks || {}, d.goalChecks || {});
            d.myList.highlights = union(d.myList.highlights || [], g.myList.highlights || [], x => String(x));
            d.myList.bpHighlights = union(d.myList.bpHighlights || [], g.myList.bpHighlights || [], x => String(x));
            if (a.isNew) {
              d.profile = Object.assign(clone(g.profile), { privacy: "private" });
              if (!d.profile.displayName && a.user.discordId === null) d.profile.displayName = a.user.name;
              d.settings = clone(g.settings);
              d.myList.trackCounts = g.myList.trackCounts;
            }
          }
          a.isNew = false;
          db.guestShareResolved = JSON.stringify(g);
          return snapshot(db);
        });
      }
      if (!liveUser) throw new Error("Sign in first.");
      const db = read();
      const guest = ensureShape(db.guest);
      let payload = guest;
      if (accept && Object.prototype.hasOwnProperty.call(guest, "wikeloGroupNames")) {
        payload = Object.assign({}, guest);
        delete payload.wikeloGroupNames;
        if (Object.keys(guest.wikeloGroupNames).length) {
          // The existing RPC merges only top-level keys. Merge names here; account names win.
          const uid = liveUser.id;
          const client = await ensureLiveClient();
          const res = await client.from("user_settings").select("state_json").eq("user_id", uid).maybeSingle();
          if (res && res.error) throw new Error(res.error.message || "Could not load account data for import.");
          if (!liveUser || liveUser.id !== uid) throw new Error("Account session changed. Reload to sync.");
          const remote = res && res.data && res.data.state_json;
          payload.wikeloGroupNames = wikCleanNames(guest.wikeloGroupNames, remote && remote.wikeloGroupNames);
        }
      }
      await runRpc("import_local_data", { p_local_data: accept ? payload : null, p_accept: !!accept });
      change(d => { d.guestShareResolved = JSON.stringify(guest); return null; });
      return fetchLiveSnapshot(liveUser);
    },

    async signOut() {
      if (IS_PREVIEW) {
        return change(db => { delete db.previewEmailFlow; db.session = null; return snapshot(db); });
      }
      const client = await ensureLiveClient();
      if (client.auth && typeof client.auth.signOut === "function") await client.auth.signOut();
      detachLiveRealtime();
      cachedGroupCode = null;
      liveUser = null;
      liveRevision = 1;
      return fetchLiveSnapshot(null);
    },

    async save(data, ownerId, expectedRevision) {
      if (IS_PREVIEW || !ownerId) {
        return change(db => {
          let target;
          if (ownerId) {
            if (!db.accounts[ownerId]) throw new Error("Account no longer exists.");
            target = ensureShape(db.accounts[ownerId].data);
          } else target = ensureShape(db.guest);
          const curRev = target.revision || 1;
          if (expectedRevision !== undefined && expectedRevision !== null && curRev !== expectedRevision) {
            throw new Error("Revision conflict (expected " + expectedRevision + ", found " + curRev + "). Reload to sync.");
          }
          const previous = target.profile.privacy;
          const next = ensureShape(clone(data));
          next.profile.rsiHandle = target.profile.rsiHandle || null;
          next.profile.rsiOrgName = target.profile.rsiOrgName || null;
          next.profile.rsiOrgSid = target.profile.rsiOrgSid || null;
          next.profile.rsiAvatarUrl = target.profile.rsiAvatarUrl || null;
          next.profile.rsiVerifiedAt = target.profile.rsiVerifiedAt || null;
          next.revision = curRev + 1;
          if (ownerId && previous !== next.profile.privacy) {
            if (next.profile.privacy === "private") revoked(db, ownerId);
          }
          if (ownerId) db.accounts[ownerId].data = next;
          else db.guest = next;
          return { status: ownerId ? "preview" : "local", revision: next.revision };
        });
      }
      if (!liveUser || liveUser.id !== ownerId) throw new Error("Account session changed. Reload to sync.");
      const next = ensureShape(clone(data));
      const exp = (expectedRevision !== undefined && expectedRevision !== null) ? expectedRevision : liveRevision;
      const res = await runRpc("save_user_state", { p_payload: next, p_expected_revision: exp });
      if (res && Number.isInteger(res.revision)) liveRevision = res.revision;
      return { status: "synced", revision: liveRevision };
    },

    async getGroup() {
      if (IS_PREVIEW) {
        const db = read();
        if (!db.session) return null;
        const g = groupOf(db, db.session);
        if (!g) return null;
        return clone({
          code: g.code, name: g.name, ownerId: g.ownerId,
          members: g.members.map(m => {
            if (m.example) return { id: m.id, name: m.name, example: true, avatarUrl: null, hidden: m.privacy === "private", ships: m.privacy === "private" ? [] : m.ships };
            const a = db.accounts[m.id];
            const hidden = a.data.profile.privacy === "private";
            const showRsi = !hidden || a.user.id === db.session;
            return {
              id: a.user.id, name: a.data.profile.displayName || a.user.name, example: false,
              avatarUrl: a.user.avatarUrl, hidden,
              ships: hidden ? [] : a.data.fleet.ships,
              rsiHandle: showRsi ? (a.data.profile.rsiHandle || null) : null,
              rsiOrgName: showRsi ? (a.data.profile.rsiOrgName || null) : null,
              rsiOrgSid: showRsi ? (a.data.profile.rsiOrgSid || null) : null
            };
          })
        });
      }
      if (!liveUser) return null;
      const g = await runRpc("get_group");
      if (!g) { cachedGroupCode = null; return null; }
      if (g.isOwner && cachedGroupCode && cachedGroupCode.groupId === g.id) {
        g.code = cachedGroupCode.code;
      }
      return g;
    },

    async createGroup(name) {
      if (IS_PREVIEW) {
        return change(db => {
          const a = requireUser(db);
          if (groupOf(db, a.user.id)) throw new Error("Leave your current group first.");
          let code;
          do { code = highEntropyCode(); } while (db.groups[code]);
          db.groups[code] = {
            code, name: String(name || "My Group").trim().slice(0, 48) || "My Group", ownerId: a.user.id,
            members: [{ id: a.user.id }].concat(exampleMembers())
          };
          return { code };
        });
      }
      const res = await runRpc("create_group", { p_name: String(name || "My Group").trim().slice(0, 48) || "My Group" });
      if (res && res.id && res.code) cachedGroupCode = { groupId: res.id, code: res.code };
      return res;
    },

    async regenerateGroupCode() {
      if (IS_PREVIEW) {
        return change(db => {
          const a = requireUser(db);
          const g = groupOf(db, a.user.id);
          if (!g || g.ownerId !== a.user.id) throw new Error("Only the group owner can regenerate the invite code.");
          let code;
          do { code = highEntropyCode(); } while (db.groups[code]);
          const oldCode = g.code;
          delete db.groups[oldCode];
          g.code = code;
          db.groups[code] = g;
          for (const p of db.projects || []) if (p.groupCode === oldCode) p.groupCode = code;
          return { code };
        });
      }
      const res = await runRpc("regenerate_invite_code");
      const g = await runRpc("get_group");
      if (g && g.id && res && res.code) cachedGroupCode = { groupId: g.id, code: res.code };
      return res;
    },

    async joinGroup(code) {
      if (IS_PREVIEW) {
        return change(db => {
          const a = requireUser(db);
          const now = Date.now();
          const winMs = 15 * 60 * 1000;
          db.joinAttempts = db.joinAttempts || {};
          const recent = (db.joinAttempts[a.user.id] || []).filter(ts => now - ts < winMs);
          if (recent.length >= 5) {
            db.joinAttempts[a.user.id] = recent;
            throw new Error("Too many failed join attempts (5 per 15 minutes). Please wait and try again.");
          }
          const c = String(code || "").trim().toUpperCase();
          if (!Object.prototype.hasOwnProperty.call(db.groups, c)) {
            recent.push(now);
            db.joinAttempts[a.user.id] = recent;
            write(db);
            throw new Error("Group code not found.");
          }
          if (groupOf(db, a.user.id)) throw new Error("Leave your current group first.");
          db.joinAttempts[a.user.id] = [];
          db.groups[c].members.push({ id: a.user.id });
          return { code: c };
        });
      }
      const res = await runRpc("join_group", { p_code: String(code || "").trim() });
      if (!res || res.ok === false) throw new Error((res && res.error) || "Group code not found or expired.");
      return { groupId: res.groupId, name: res.name };
    },

    async leaveGroup() {
      if (IS_PREVIEW) {
        return change(db => { const a = requireUser(db); leave(db, a.user.id); return null; });
      }
      await runRpc("leave_group");
      cachedGroupCode = null;
      return null;
    },

    async getShare(kind, opts) {
      if (IS_PREVIEW) {
        return change(db => {
          if (!db.session) return null;
          const a = requireUser(db);
          if (a.data.profile.privacy === "private") return null;
          kind = kind === "fleet" ? "fleet" : "profile";
          const regen = !!(opts && opts.regenerate);
          const existing = Object.keys(db.shares).find(k => db.shares[k].ownerId === a.user.id && db.shares[k].kind === kind);
          if (existing && !regen) {
            return { token: db.shares[existing].shown ? null : existing, hasToken: true, shown: !!db.shares[existing].shown, kind };
          }
          if (existing && regen) delete db.shares[existing];
          const t = token(24).toLowerCase();
          db.shares[t] = { ownerId: a.user.id, kind, shown: true };
          return { token: t, hasToken: true, justCreated: true, regenerated: regen, kind };
        });
      }
      if (!liveUser) return null;
      const cleanKind = kind === "fleet" ? "fleet" : "profile";
      return runRpc("create_share", { p_kind: cleanKind, p_regenerate: !!(opts && opts.regenerate), p_ttl_days: 30 });
    },

    async revokeShare(kind) {
      if (IS_PREVIEW) {
        return change(db => {
          const a = requireUser(db);
          for (const [k, s] of Object.entries(db.shares)) {
            if (s.ownerId === a.user.id && (!kind || s.kind === kind)) delete db.shares[k];
          }
          return { ok: true };
        });
      }
      return runRpc("revoke_share", { p_kind: kind || null });
    },

    async readShare(t) {
      if (IS_PREVIEW) {
        const db = read();
        if (!Object.prototype.hasOwnProperty.call(db.shares, t)) throw new Error("This shared link is unavailable or has been revoked.");
        const s = db.shares[t], a = db.accounts[s.ownerId];
        if (!a) throw new Error("This shared link is unavailable or has been revoked.");
        const d = a.data, p = d.profile;
        const owner = db.session === a.user.id;
        const g = groupOf(db, a.user.id);
        const sameGroup = !!(db.session && g && g.members.some(m => m.id === db.session));
        if (!owner && p.privacy !== "public" && !(p.privacy === "group" && sameGroup)) {
          throw new Error("This shared content is not available to you.");
        }
        const out = { kind: s.kind, privacy: p.privacy, name: p.displayName || a.user.name, ships: clone(d.fleet.ships) };
        if (s.kind === "profile") {
          const showRsi = owner || p.privacy !== "private";
          Object.assign(out, {
            avatarUrl: a.user.avatarUrl, homeBase: p.homeBase, mainSystem: p.mainSystem, loops: clone(p.loops),
            rsiHandle: showRsi ? (p.rsiHandle || null) : null,
            rsiOrgName: showRsi ? (p.rsiOrgName || null) : null,
            rsiOrgSid: showRsi ? (p.rsiOrgSid || null) : null,
            rsiVerifiedAt: showRsi ? (p.rsiVerifiedAt || null) : null
          });
        }
        return out;
      }
      return runRpc("get_share", { p_token: String(t || "").trim() });
    },

    async startRsiVerification(handle) {
      const clean = String(handle || "").trim();
      if (!/^[A-Za-z0-9_-]{3,60}$/.test(clean)) {
        throw new Error("Invalid RSI handle. Use 3–60 letters, numbers, underscores, or hyphens.");
      }
      if (IS_PREVIEW) {
        return change(db => {
          const a = requireUser(db);
          const now = Date.now();
          a.rsiEvents = (a.rsiEvents || []).filter(e => now - e.at < 3600000);
          if (a.rsiEvents.filter(e => e.action === "start").length >= 5) {
            throw new Error("Rate limit reached (5 verification codes per hour). Please wait and try again.");
          }
          a.rsiEvents.push({ action: "start", at: now });
          const code = "CODEX-" + token(8);
          const expiresAt = new Date(now + 30 * 60 * 1000).toISOString();
          a.rsiPending = { handle: clean, code, expiresAt, used: false };
          return {
            ok: true,
            preview: true,
            handle: clean,
            code,
            expiresAt,
            profileUrl: "https://robertsspaceindustries.com/citizens/" + encodeURIComponent(clean),
            editUrl: "https://robertsspaceindustries.com/account/profile"
          };
        });
      }
      if (!liveUser) throw new Error("Sign in first.");
      const client = await ensureLiveClient();
      const res = await client.functions.invoke("verify-rsi-handle", {
        body: { action: "start", handle: clean }
      });
      if (res.error) {
        let msg = res.error.message || "Could not start RSI verification.";
        try {
          if (res.error.context && typeof res.error.context.json === "function") {
            const j = await res.error.context.json();
            if (j && j.error) msg = j.error;
          }
        } catch {}
        throw new Error(msg);
      }
      if (!res.data || res.data.ok === false) {
        throw new Error((res.data && res.data.error) || "Could not start RSI verification.");
      }
      return res.data;
    },

    async checkRsiVerification(opts) {
      if (IS_PREVIEW) {
        return change(db => {
          const a = requireUser(db);
          const now = Date.now();
          a.rsiEvents = (a.rsiEvents || []).filter(e => now - e.at < 3600000);
          if (a.rsiEvents.filter(e => e.action === "check").length >= 10) {
            throw new Error("Rate limit reached (10 verification checks per hour). Please wait and try again.");
          }
          a.rsiEvents.push({ action: "check", at: now });
          const p = a.rsiPending;
          if (!p || p.used || new Date(p.expiresAt).getTime() <= now) {
            throw new Error("No active verification code found or your code has expired. Generate a new code and try again.");
          }
          if (opts && typeof opts.simulatedBio === "string") {
            if (!opts.simulatedBio.toUpperCase().includes(p.code.toUpperCase())) {
              return { ok: false, verified: false, preview: true, error: "Verification code not found in your RSI bio. Make sure you saved your RSI profile and try again." };
            }
          }
          p.used = true;
          a.rsiPending = null;
          for (const other of Object.values(db.accounts)) {
            if (other.user.id !== a.user.id && other.data.profile.rsiHandle && other.data.profile.rsiHandle.toLowerCase() === p.handle.toLowerCase()) {
              other.data.profile.rsiHandle = null;
              other.data.profile.rsiOrgName = null;
              other.data.profile.rsiOrgSid = null;
              other.data.profile.rsiAvatarUrl = null;
              other.data.profile.rsiVerifiedAt = null;
            }
          }
          const verifiedAt = new Date(now).toISOString();
          a.data.profile.rsiHandle = p.handle;
          a.data.profile.rsiOrgName = (opts && opts.orgName) || "Preview Org";
          a.data.profile.rsiOrgSid = (opts && opts.orgSid) || "PREV";
          a.data.profile.rsiAvatarUrl = null;
          a.data.profile.rsiVerifiedAt = verifiedAt;
          return {
            ok: true,
            verified: true,
            preview: true,
            rsi: {
              handle: a.data.profile.rsiHandle,
              orgName: a.data.profile.rsiOrgName,
              orgSid: a.data.profile.rsiOrgSid,
              avatarUrl: null,
              verifiedAt
            },
            snapshot: snapshot(db)
          };
        });
      }
      if (!liveUser) throw new Error("Sign in first.");
      const client = await ensureLiveClient();
      const res = await client.functions.invoke("verify-rsi-handle", {
        body: { action: "check" }
      });
      if (res.error) {
        let msg = res.error.message || "Could not verify RSI bio.";
        try {
          if (res.error.context && typeof res.error.context.json === "function") {
            const j = await res.error.context.json();
            if (j && j.error) msg = j.error;
          }
        } catch {}
        throw new Error(msg);
      }
      if (!res.data || !res.data.verified) {
        return { ok: false, verified: false, error: (res.data && res.data.error) || "Verification code not found in your RSI bio." };
      }
      const snap = await fetchLiveSnapshot(liveUser);
      return { ok: true, verified: true, rsi: res.data.rsi, snapshot: snap };
    },

    async unlinkRsiHandle() {
      if (IS_PREVIEW) {
        return change(db => {
          const a = requireUser(db);
          a.rsiPending = null;
          a.data.profile.rsiHandle = null;
          a.data.profile.rsiOrgName = null;
          a.data.profile.rsiOrgSid = null;
          a.data.profile.rsiAvatarUrl = null;
          a.data.profile.rsiVerifiedAt = null;
          return { ok: true, unlinked: true, snapshot: snapshot(db) };
        });
      }
      if (!liveUser) throw new Error("Sign in first.");
      const client = await ensureLiveClient();
      const res = await client.functions.invoke("verify-rsi-handle", {
        body: { action: "unlink" }
      });
      if (res.error) {
        let msg = res.error.message || "Could not unlink RSI handle.";
        try {
          if (res.error.context && typeof res.error.context.json === "function") {
            const j = await res.error.context.json();
            if (j && j.error) msg = j.error;
          }
        } catch {}
        throw new Error(msg);
      }
      const snap = await fetchLiveSnapshot(liveUser);
      return { ok: true, unlinked: true, snapshot: snap };
    },

    async exportData() {
      if (IS_PREVIEW || !liveUser) {
        return { format: "sc-guide-account", version: 2, exportedAt: new Date().toISOString(), data: clone(current(read())) };
      }
      const snap = await fetchLiveSnapshot(liveUser);
      return { format: "sc-guide-account", version: 2, exportedAt: new Date().toISOString(), data: clone(snap.data) };
    },

    async deleteAccount() {
      if (IS_PREVIEW) {
        return change(db => {
          const a = requireUser(db);
          leave(db, a.user.id);
          revoked(db, a.user.id);
          for (const p of db.projects || []) {
            p.contributions = p.contributions.filter(c => c.memberId !== a.user.id);
            for (const i of p.items) i.claims = i.claims.filter(id => id !== a.user.id);
            p.activity = p.activity.filter(e => e.actorId !== a.user.id);
            if (p.createdBy === a.user.id) p.createdBy = null;
          }
          delete db.accounts[a.user.id];
          delete db.previewEmailFlow;
          db.session = null;
          db.guestShareResolved = null;
          return snapshot(db);
        });
      }
      await runRpc("delete_account");
      const client = await ensureLiveClient();
      if (client.auth && typeof client.auth.signOut === "function") await client.auth.signOut();
      detachLiveRealtime();
      cachedGroupCode = null;
      liveUser = null;
      liveRevision = 1;
      change(db => { db.guestShareResolved = null; return null; });
      return fetchLiveSnapshot(null);
    }
  };
  window.Account = Object.freeze(Account);
})();
