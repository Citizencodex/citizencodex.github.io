"use strict";
(() => {
const WDATA = window.WDATA;
const MDATA = window.MINING_DATA;
const LDATA = window.LOOT_DATA;
const CDATA = window.CRAFTING_DATA || { recipes: [], categories: [], catCounts: {}, srcCounts: {} };
const PDATA = window.PRICE_DATA || { fetchedAt: "", terminals: {}, items: {} };
const TDATA = window.TRADE_DATA || { fetchedAt: "", terminals: {}, commodities: [] };
const EDATA = window.ERKUL_MAP || { items: {}, bp: {}, ships: {} };

const CRAFT_ICONS = {"component": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"currentColor\" role=\"img\" aria-label=\"Ship component\"><title>Ship component</title><path d=\"M19.83 17.8c-.11 0-.22-.04-.29-.11a.543.543 0 0 1-.15-.77c.99-1.46 1.5-3.18 1.5-4.97s-.51-3.51-1.5-4.97c-.18-.26-.11-.58.15-.77s.58-.11.77.15c1.1 1.64 1.68 3.54 1.68 5.55s-.58 3.94-1.68 5.55c-.15.26-.29.33-.47.33Zm-15.7 0c-.18 0-.33-.07-.44-.22-1.1-1.61-1.68-3.54-1.68-5.55s.58-3.94 1.68-5.55c.18-.26.51-.29.77-.15.26.18.33.51.15.77-1.02 1.42-1.53 3.1-1.53 4.93s.51 3.51 1.5 4.97c.18.26.11.58-.15.77-.07 0-.18.04-.29.04ZM17.24 4.69c-.11 0-.22-.04-.29-.11-2.88-1.97-7.01-1.97-9.9 0-.26.18-.58.11-.77-.15s-.11-.58.15-.77c3.25-2.23 7.85-2.23 11.1 0 .26.18.33.51.15.77-.11.18-.26.26-.44.26M11.98 22c-2.01 0-3.94-.58-5.55-1.68a.543.543 0 0 1-.15-.77c.18-.26.51-.33.77-.15 2.88 1.97 7.01 1.97 9.9 0 .26-.18.58-.11.77.15s.11.58-.15.77c-1.64 1.1-3.58 1.68-5.59 1.68m2.92-10.81-4.45 6.94h-.48l1.35-5.4H9.06l1.1-6.28h3.98l-1.9 4.74z\"/></svg>", "mining": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"2 1 20 20\" fill=\"currentColor\" role=\"img\" aria-label=\"Mining gear\"><title>Mining gear</title><path d=\"M12 8.47c.92 0 1.68.75 1.68 1.68 0 .62-.34 1.17-.85 1.46v10.4h-1.65v-10.4a1.67 1.67 0 0 1-.85-1.46c0-.93.75-1.68 1.67-1.68\"/><path d=\"M12.68 4.83c.97.12 1.86.51 2.59 1.08l2.01-2.01.96.96-2.01 2.01c.57.73.96 1.62 1.08 2.59h2.87v1.36H16v-.68c0-2.2-1.8-4-4-4s-3.99 1.8-3.99 4v.68H3.82V9.46h2.87c.12-.97.51-1.86 1.08-2.59L5.76 4.86l.96-.96 2.01 2.01c.73-.57 1.62-.96 2.59-1.08V2h1.36zm2.138 9.102.961-.961 2.454 2.453-.962.962zm-9.057 1.496 2.454-2.454.962.962-2.454 2.453z\"/></svg>", "fps": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"currentColor\" role=\"img\" aria-label=\"FPS weapon\"><title>FPS weapon</title><g transform=\"translate(12 12) rotate(-35) scale(.44) translate(-25 -25)\"><path d=\"M50 20.4h-1.6l-1.1-2.2h-1.2l-.1.2h-1.6l-.1-.2h-.6l-.1.2H42v-.1h-.6l-.1.2h-1.6l-.1-.2H39v.1h-1.6l-.1-.2h-.6l-.1.2H35v-.1h-.6l-.1.2h-1.6l-.1-.2H32v.1h-1.6l-.1-.2h-.6l-.1.2H28v-.1h-.6l-.1.2h-1.6l-.1-.2h-.5L22 17.1l-1.6.7H5.9l-.3.3H2l-1.6 1s-.5.3-.4.9l.6 3.6.2 3.9s-.2.5.5.6 2.3.4 2.3.4l.2.5 2 1.2 1.3-.6 14.7 3.3s.9.2 1.8-.2c.9-.3 5-1.4 5-1.4L27.4 25l.1-.2 1-1.2.3-.6.3.5h15l.7-.4h1.7l.6-.8.2-.1.2-.2H50zM3.3 26.3s-.6.7-.8.7-.4-.6-.4-.6-.3-1-.3-1.2.1-.3.1-.3 1.4-1.1 1.5-1.3c.1-.1.3-.1.3-.1H5c.2 0 .1.3.1.3zm10.8.2c-.4.6-1.5 2.6-1.5 2.6-4.9-.2-7-1.4-7.6-1.7s-.4-.8-.4-.8l1.6-2.1-.1-.2.4-.3h.2s3.1-.9 3.5-1 .4-.4.4-.4l-.1-.6h1.6l.1.7 1 .7h.9s1.2-.1 1.2.7c.1 1-.7 1.7-1.2 2.4m4.3-2.1h.3l-.1.3v.8l.5.4h.5l-.4-.6v-.5l.6-.5h.7c.6.1.6.7.6.7s-.4.8-.6 1.1-.4.3-.4.3h-1.4l-.7-.6v-1.1zm2.8 7.6-4.6-1.1v-.4l-.2-.2s.4-1.2.5-1.4c0-.2.3-.5.6-.6.4-.1 0-.5 0-.8s.2-.6.2-.6h.7l.3-.1h1.7l1.9 1.5s.2.6.5 2.4c.3 1.9-1.6 1.3-1.6 1.3\"/></g></svg>", "vehicle": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"2 2 20 20\" fill=\"currentColor\" role=\"img\" aria-label=\"Vehicle weapon\"><title>Vehicle weapon</title><path d=\"M13.97 19.63h2.67v.53H5.8v-.8l3.63-.77-.87-2.7-2.5.63c-.8-.47-1.23-.73-2.03-1.2l-.53-2.07 8.07-2.1.27 1.07 8.07-2.1.4 1.53-8.07 2.1.27 1.07-2.17.63 1 3.17 2.27.3.37.7ZM12.57 7.5l.27 1.07-6.43 1.67c-.8-.47-1.23-.73-2.03-1.2l-.53-2.07 8.07-2.1.27 1.03 7.93-2.07.4 1.53-7.93 2.07v.07Z\"/></svg>", "armor": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" role=\"img\" aria-label=\"Armor\"><title>Armor (custom icon)</title><path d=\"M8.5 3.5 12 6l3.5-2.5 3 1.5 1.5 4-3.5 1.5V21h-9V10.5L5 9l1.5-4z\"/><path d=\"M5 9 2.5 7.5 6 4l2.5-.5M19 9l2.5-1.5L18 4l-2.5-.5\"/><path d=\"M7.5 14.5 12 16l4.5-1.5M9 21v-3.5h6V21\"/></svg>"};

const WBADGE = '<span class="W" title="Needed for Wikelo — click to jump to trade">W</span>';
const LOOT_TABS = ["Materials", "Valuables & Collectibles", "Weapons", "Armor", "Clothing", "Attachments & Gear", "Consumables & Contraband", "Ship Components", "Wikelo & Mission", "Loot Spots"];
const MAIN_TABS = ["loot", "mining", "crafting", "trade", "trades", "guide", "mylist"];
const LISTKEY = "sc-loot-cheatsheet-mylist-v1";
const WKEY = "wikelo-all-rewards-5.0-v1";

const $ = id => document.getElementById(id);
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const slug = s => String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const normName = s => String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

// Build unified item index across Loot tabs + Mining Ores
const ALL_ITEMS = [];
const BY_KEY = new Map();
const BY_NAME = new Map();

for (const tabName of Object.keys(LDATA.tabs)) {
  const rows = LDATA.tabs[tabName].rows;
  rows.forEach((r, idx) => {
    const baseKey = "loot-" + slug(r.n);
    const key = BY_KEY.has(baseKey) ? ("loot-" + slug(tabName) + "-" + slug(r.n)) : baseKey;
    const _hay = (r.n + " " + (r.for || "") + " " + (r.cat || "") + " " + (r.kind || "") + " " + (r.where || "") + " " + (r.ver || "") + " " + (r.vr || "") + " " + (r.dmg || "") + " " + (r.lvl || "") + " " + (r.slot || "") + " " + (r.grade || "") + " " + (r.sz || "") + " " + (r.base || "") + " " + (r.spot || "") + " " + tabName + " " + (r.sys || []).join(" ")).toLowerCase();
    const entry = { key, source: "loot", tab: tabName, idx, r, _hay };
    ALL_ITEMS.push(entry);
    BY_KEY.set(key, entry);
    if (!BY_NAME.has(r.n.toLowerCase())) BY_NAME.set(r.n.toLowerCase(), entry);
  });
}
MDATA.ores.forEach((r, idx) => {
  const key = "ore-" + slug(r.n);
  const entry = { key, source: "mining", tab: "Ores & Gems", idx, r };
  ALL_ITEMS.push(entry);
  BY_KEY.set(key, entry);
  BY_NAME.set(r.n.toLowerCase(), entry);
});

// Map Wikelo ingredient names -> Loot/Mining item entry (supports exact + family matches like RCMBNT, Armor pieces, Ores)
function resolveItemByWikeloName(wName) {
  if (!wName) return null;
  const low = wName.toLowerCase().trim();
  if (BY_NAME.has(low)) return BY_NAME.get(low);
  // Strip "(Ore)" or "(Raw)"
  const stripped = low.replace(/\s*\((ore|raw)\)$/i, "");
  if (BY_NAME.has(stripped)) return BY_NAME.get(stripped);
  // RCMBNT vials
  if (/^rcmbnt-pwl-/i.test(low)) return BY_NAME.get("rcmbnt-pwl-1 / 2 / 3") || null;
  if (/^rcmbnt-rgl-/i.test(low)) return BY_NAME.get("rcmbnt-rgl-1 / 2 / 3") || null;
  if (/^rcmbnt-xtl-/i.test(low)) return BY_NAME.get("rcmbnt-xtl-1 / 2 / 3") || null;
  // Armor piece -> Armor set
  const armorPrefixes = [
    ["bul-h4", "bul-h4 armor"],
    ["monolith", "monolith armor"],
    ["palatino", "palatino armor"],
    ["geist", "geist armor (asd edition)"],
    ["corbel", "corbel armor (mire)"],
    ["antium", "antium armor"],
    ["monde", "monde armor"],
    ["testudo", "testudo armor (turfwar)"],
    ["strata", "strata armor"],
    ["adp-mk4", "adp-mk4 armor (woodland)"],
    ["novikov", "novikov exploration suit"],
    ["venture", "venture armor"],
    ["tailwind", "tailwind flight suit"],
    ["xanthule", "xanthule flight suit"]
  ];
  for (const [pref, target] of armorPrefixes) {
    if (low.startsWith(pref) && BY_NAME.has(target)) return BY_NAME.get(target);
  }
  return null;
}

// Build reverse index: item.key -> [{ trade, qty, unit, rawName }]
const W_BY_ID = new Map(WDATA.trades.map(t => [t.id, t]));
const USED_IN = new Map();
for (const tr of WDATA.trades) {
  for (const it of tr.items || []) {
    const entry = resolveItemByWikeloName(it.item);
    if (entry) {
      if (!USED_IN.has(entry.key)) USED_IN.set(entry.key, []);
      USED_IN.get(entry.key).push({ trade: tr, qty: it.qty, unit: it.unit, rawName: it.item });
    }
  }
}
// Also link Metamaterial ingredients (Stileron, Ouratite, Titanium, Riccite, Yormandi Eye, Savrilium, WiDoW, Pouchweed, Carinite Pure, Elespo, Valakkar Fang Apex)
const META_USED_IN = new Map();
for (const [mName, mObj] of Object.entries(WDATA.metamaterials || {})) {
  for (const ing of mObj.ingredients || []) {
    const entry = resolveItemByWikeloName(ing.item);
    if (entry) {
      if (!META_USED_IN.has(entry.key)) META_USED_IN.set(entry.key, []);
      META_USED_IN.get(entry.key).push({ metaName: mName, qty: ing.qty, unit: ing.unit, minQuality: ing.minQuality });
    }
  }
}

// ==================== CRAFTING BLUEPRINT INDEX ====================
function resolveItemByCraftingName(cName) {
  if (!cName) return null;
  const low = cName.toLowerCase().trim();
  if (BY_NAME.has(low)) return BY_NAME.get(low);
  if (low === "aluminum" && BY_NAME.has("aluminium")) return BY_NAME.get("aluminium");
  if (low === "pressurized ice" && BY_NAME.has("ice")) return BY_NAME.get("ice");
  const stripped = low.replace(/\s*\((ore|raw)\)$/i, "");
  if (BY_NAME.has(stripped)) return BY_NAME.get(stripped);
  return resolveItemByWikeloName(cName);
}
const BP_BY_ID = new Map();
const BP_BY_NAME = new Map();
const CRAFT_USED_IN = new Map();
for (const bp of CDATA.recipes || []) {
  bp._hay = (
    bp.n + " " + bp.cat + " " + (bp.sub || "") + " " + (bp.sz || "") + " " + (bp.gr ? "grade " + bp.gr : "") + " " + (bp.cls || "") + " " +
    (bp.ings || []).map(i => i.n).join(" ") + " " +
    (bp.m || []).map(m => m.t).join(" ") + " " + (bp.comm || "")
  ).toLowerCase();
  BP_BY_ID.set(bp.id, bp);
  BP_BY_NAME.set(bp.n.toLowerCase(), bp);
  for (const ing of bp.ings || []) {
    const entry = resolveItemByCraftingName(ing.n);
    if (entry) {
      if (!CRAFT_USED_IN.has(entry.key)) CRAFT_USED_IN.set(entry.key, []);
      CRAFT_USED_IN.get(entry.key).push({ bp, q: ing.q, u: ing.u, mq: ing.mq, g: ing.g });
    }
  }
}

// ==================== STORAGE (My List + Wikelo) ====================
function emptyMyList() {
  return { version: 4, items: [], goals: [], highlights: [], bpGoals: [], bpHighlights: [], bpProgress: {}, bpChecks: {}, erkulBuilds: [], trackCounts: true, goalChecks: {} };
}
function normalizeMyList(raw) {
  const out = emptyMyList();
  if (!raw) return out;
  // Schema migration: handle legacy array of item keys or v1 keys without "loot-"/"ore-" prefix
  const migrateKey = k => {
    if (BY_KEY.has(k)) return k;
    if (BY_KEY.has("loot-" + k)) return "loot-" + k;
    if (BY_KEY.has("ore-" + k)) return "ore-" + k;
    return null;
  };
  if (Array.isArray(raw)) {
    out.items = [...new Set(raw.map(migrateKey).filter(Boolean))];
    return out;
  }
  if (typeof raw === "object") {
    if (Array.isArray(raw.items)) out.items = [...new Set(raw.items.map(migrateKey).filter(Boolean))];
    if (Array.isArray(raw.goals)) out.goals = [...new Set(raw.goals.filter(id => W_BY_ID.has(id)))];
    if (Array.isArray(raw.highlights)) out.highlights = [...new Set(raw.highlights.filter(id => W_BY_ID.has(id)))];
    if (typeof raw.trackCounts === "boolean") out.trackCounts = raw.trackCounts;
    if (raw.goalChecks && typeof raw.goalChecks === "object") out.goalChecks = { ...raw.goalChecks };
    if (Array.isArray(raw.bpGoals)) {
      const seen = new Set();
      for (const g of raw.bpGoals) {
        const id = typeof g === "string" ? g : g?.id;
        if (!id || seen.has(id) || !BP_BY_ID.has(id)) continue;
        seen.add(id);
        const mult = Math.max(1, Math.min(999, Math.floor(Number(typeof g === "object" ? g.mult : 1) || 1)));
        out.bpGoals.push({ id, mult });
      }
    }
    if (Array.isArray(raw.bpHighlights)) out.bpHighlights = [...new Set(raw.bpHighlights.filter(id => BP_BY_ID.has(id)))];
    if (raw.bpProgress && typeof raw.bpProgress === "object") out.bpProgress = { ...raw.bpProgress };
    if (raw.bpChecks && typeof raw.bpChecks === "object") out.bpChecks = { ...raw.bpChecks };
    if (Array.isArray(raw.erkulBuilds)) {
      const seenB = new Set();
      for (const b of raw.erkulBuilds) {
        if (!b || typeof b !== "object") continue;
        const cleanUrl = validateErkulUrl(b.url);
        if (!cleanUrl) continue;
        const id = String(b.id || ("eb-" + Math.random().toString(36).slice(2, 9)));
        if (seenB.has(id)) continue;
        seenB.add(id);
        out.erkulBuilds.push({
          id,
          name: String(b.name || "Saved Erkul Build").slice(0, 80),
          url: cleanUrl,
          note: String(b.note || "").slice(0, 160),
          addedAt: String(b.addedAt || "")
        });
      }
    }
  }
  return out;
}
let ML = emptyMyList();
function loadMyList() {
  try {
    const raw = localStorage.getItem(LISTKEY);
    if (raw) ML = normalizeMyList(JSON.parse(raw));
  } catch (e) {
    $("storageWarning").hidden = false;
  }
}
function saveMyList() {
  try { localStorage.setItem(LISTKEY, JSON.stringify(ML)); }
  catch (e) { $("storageWarning").hidden = false; }
}

function emptyWikelo() { return { version: 1, intro: false, stars: [], progress: {} }; }
function normalizeWikelo(obj) {
  const out = emptyWikelo();
  if (!obj || typeof obj !== "object") return out;
  out.intro = Boolean(obj.intro);
  if (Array.isArray(obj.stars)) out.stars = [...new Set(obj.stars.filter(id => W_BY_ID.has(id)))];
  if (obj.progress && typeof obj.progress === "object") out.progress = { ...obj.progress };
  return out;
}
let WS = emptyWikelo();
function loadWikelo() {
  try {
    const raw = localStorage.getItem(WKEY);
    if (raw) WS = normalizeWikelo(JSON.parse(raw));
  } catch (e) {
    $("storageWarning").hidden = false;
  }
}
function saveWikelo() {
  try { localStorage.setItem(WKEY, JSON.stringify(WS)); }
  catch (e) { $("storageWarning").hidden = false; }
}

function getHave(tr, idx) {
  const p = WS.progress[tr.id];
  if (!p) return 0;
  const v = p[idx];
  return typeof v === "number" ? v : (v === true ? tr.items[idx].qty : 0);
}
function setHave(tr, idx, val) {
  const max = tr.items[idx].qty;
  const clamped = Math.max(0, Math.min(max, Math.floor(Number(val) || 0)));
  if (!WS.progress[tr.id]) WS.progress[tr.id] = {};
  WS.progress[tr.id][idx] = clamped;
  saveWikelo();
}
function getGoalCheck(tr, idx) {
  return Boolean(ML.goalChecks[tr.id + ":" + idx]) || getHave(tr, idx) >= tr.items[idx].qty;
}
function setGoalCheck(tr, idx, checked) {
  ML.goalChecks[tr.id + ":" + idx] = Boolean(checked);
  saveMyList();
  setHave(tr, idx, checked ? tr.items[idx].qty : 0);
}

function getBpGoal(bpId) { return ML.bpGoals.find(g => g.id === bpId) || null; }
function fmtQty(n) { return Number.isInteger(n) ? String(n) : String(Math.round(n * 100) / 100); }
function getBpHave(bp, idx) {
  const p = ML.bpProgress[bp.id];
  if (!p) return 0;
  const v = Number(p[idx] || 0);
  return isNaN(v) ? 0 : Math.max(0, v);
}
function setBpHave(bp, idx, val, maxNeed) {
  const num = Number(val);
  const clamped = Math.max(0, Math.min(maxNeed, isNaN(num) ? 0 : Math.round(num * 100) / 100));
  if (!ML.bpProgress[bp.id]) ML.bpProgress[bp.id] = {};
  ML.bpProgress[bp.id][idx] = clamped;
  saveMyList();
}
function getBpCheck(bp, idx, maxNeed) { return Boolean(ML.bpChecks[bp.id + ':' + idx]) || getBpHave(bp, idx) >= maxNeed; }
function setBpCheck(bp, idx, checked, maxNeed) {
  ML.bpChecks[bp.id + ':' + idx] = Boolean(checked);
  setBpHave(bp, idx, checked ? maxNeed : 0, maxNeed);
}
function setBpMult(bpId, mult) {
  const g = getBpGoal(bpId);
  if (!g) return;
  g.mult = Math.max(1, Math.min(999, Math.floor(Number(mult) || 1)));
  saveMyList();
}

// ==================== HIGHLIGHT LOGIC (across Loot + Mining) ====================
function getHighlightNeeds() {
  const needs = new Map();
  for (const tid of ML.highlights) {
    const tr = W_BY_ID.get(tid);
    if (!tr) continue;
    for (const it of tr.items || []) {
      const entry = resolveItemByWikeloName(it.item);
      if (entry) {
        if (!needs.has(entry.key)) needs.set(entry.key, { total: 0, unit: it.unit, trades: [] });
        const rec = needs.get(entry.key);
        rec.total += it.qty;
        rec.trades.push({ id: tr.id, name: tr.name, qty: it.qty, unit: it.unit });
      }
      const metaBp = BP_BY_NAME.get((it.item || "").toLowerCase());
      if (metaBp && metaBp.cat === "Metamaterials") {
        for (const ing of metaBp.ings || []) {
          const mEntry = resolveItemByCraftingName(ing.n);
          if (!mEntry) continue;
          const addQty = Math.round(ing.q * it.qty * 100) / 100;
          if (!needs.has(mEntry.key)) needs.set(mEntry.key, { total: 0, unit: ing.u, trades: [] });
          const rec = needs.get(mEntry.key);
          rec.total = Math.round((rec.total + addQty) * 100) / 100;
          rec.trades.push({ id: tr.id, name: tr.name + " (via " + metaBp.n + ")", qty: addQty, unit: ing.u });
        }
      }
    }
  }
  for (const bpId of ML.bpHighlights) {
    const bp = BP_BY_ID.get(bpId);
    if (!bp) continue;
    const goal = getBpGoal(bpId);
    const mult = goal ? goal.mult : 1;
    for (const ing of bp.ings || []) {
      const entry = resolveItemByCraftingName(ing.n);
      if (!entry) continue;
      const addQty = Math.round(ing.q * mult * 100) / 100;
      if (!needs.has(entry.key)) needs.set(entry.key, { total: 0, unit: ing.u, trades: [] });
      const rec = needs.get(entry.key);
      rec.total = Math.round((rec.total + addQty) * 100) / 100;
      rec.trades.push({ id: bp.id, name: bp.n + (mult > 1 ? " ×" + mult : ""), qty: addQty, unit: ing.u });
    }
  }
  return needs;
}

function renderHighlightBars() {
  const bars = [$("hl-bar-loot"), $("hl-bar-mining"), $("hl-bar-crafting"), $("hl-bar-trades")];
  const totalHl = ML.highlights.length + ML.bpHighlights.length;
  if (!totalHl) {
    bars.forEach(b => { if (b) { b.hidden = true; b.innerHTML = ""; } });
    return;
  }
  const wPills = ML.highlights.map(tid => {
    const tr = W_BY_ID.get(tid);
    if (!tr) return "";
    return `<span class="hl-pill"><span>★ ${esc(tr.name)}</span> <button type="button" data-unhl="${esc(tid)}" title="Remove highlight">×</button></span>`;
  }).join("");
  const bpPills = ML.bpHighlights.map(bpId => {
    const bp = BP_BY_ID.get(bpId);
    if (!bp) return "";
    const g = getBpGoal(bpId);
    const mLbl = g && g.mult > 1 ? " ×" + g.mult : "";
    return `<span class="hl-pill" style="border-color:#58a6ff;color:#79c0ff"><span>⚒ ${esc(bp.n)}${mLbl}</span> <button type="button" data-unhl-bp="${esc(bpId)}" title="Remove highlight">×</button></span>`;
  }).join("");
  const html = `<b>Highlighted (${totalHl}):</b> ${wPills}${bpPills} <button type="button" class="btn" id="clearAllHlBtn" data-clear-hl="1" style="margin-left:auto;padding:3px 8px;font-size:12px">Clear all</button>`;
  bars.forEach(b => { if (b) { b.hidden = false; b.innerHTML = html; } });
}

// ==================== STATE & NAVIGATION (NO dropdown history!) ====================
let curMain = "loot";
let curLootTab = "Materials";
let curMiningTab = "ores";
let curCraftingTab = "blueprints";
let curTradeTab = "commodities";
let curLocFilter = "";
let openDropKeys = new Set();
let expandedUexKeys = new Set(); // open inline dropdowns in current view

const SF = { type: "all", sz: "", gr: "", cls: "" };
const LF = { q: "", sys: new Set(), only: false, w: false, hl: false, rar: new Set(), ver: new Set(), hideTrash: false };
let lootPageLimit = 150;
let openVarGroups = new Set();
const MF = { q: "", method: new Set(), sys: new Set(), only: false, w: false, hl: false, rar: new Set() };
const GF = { q: "", sec: "all" };
const CF = { q: "", cat: "all", sub: "", sz: "", gr: "", cls: "", src: "" };
const PF = { sys: "all", minStops: false, custom: null };
const TF = { q: "", sys: "all", legal: "all", sort: "margin" };
const RF = { scu: 400, budget: "", sys: "all", cross: true, legal: "all" };
let craftPageLimit = 150;

// Internal navigation history stack (Back steps only between views/pages; dropdowns NEVER push)
let navStack = [];
let navIdx = -1;
let gsReady = false;
let gsPendingPrevious = null;
let gsLastTracked = false;

function snapshotView() {
  return {
    main: curMain,
    lTab: curLootTab,
    mTab: curMiningTab,
    cTab: curCraftingTab,
    tTab: curTradeTab,
    locFilter: curLocFilter,
    openItems: [...openDropKeys],
    sf: { ...SF },
    scrollY: window.scrollY || 0
  };
}
function syncCurrentSnapshot() {
  if (navIdx >= 0 && navStack[navIdx]) {
    navStack[navIdx].sf = { ...SF };
    navStack[navIdx].openItems = [...openDropKeys];
    navStack[navIdx].scrollY = window.scrollY || 0;
    if (gsReady) navStack[navIdx].filters = gsCapture();
    try { history.replaceState({ idx: navIdx }, "", "#" + curMain); } catch (e) {}
  }
}
function updateBackBtn() {
  const btn = $("nav-back");
  if (btn) btn.disabled = navIdx <= 0;
}

function pushView(next) {
  syncCurrentSnapshot();
  if (gsPendingPrevious && navStack[navIdx]) {
    navStack[navIdx].filters = gsPendingPrevious;
    gsPendingPrevious = null;
  }
  if (next.previousFilters && navStack[navIdx]) {
    navStack[navIdx].filters = next.previousFilters;
    delete next.previousFilters;
  }
  navStack = navStack.slice(0, navIdx + 1);
  if (!next.sf) next.sf = { ...SF };
  if (navStack[navIdx]?.gsTrack) next.gsTrack = true;
  navStack.push(next);
  navIdx = navStack.length - 1;
  try { history.pushState({ idx: navIdx }, "", "#" + next.main); } catch (e) {}
  applyView(next, false);
  if (gsReady && next.gsTrack) next.filters = gsCapture();
}

function travel(delta) {
  const targetIdx = navIdx + delta;
  if (targetIdx < 0 || targetIdx >= navStack.length) return;
  syncCurrentSnapshot();
  navIdx = targetIdx;
  applyView(navStack[navIdx], true);
}

function applyView(snap, restoreScrollPos) {
  if (restoreScrollPos && gsReady && (snap.gsTrack || gsLastTracked)) gsRestore(snap.filters);
  if (gsReady) gsLastTracked = Boolean(snap.gsTrack);
  curMain = snap.main || "loot";
  curLootTab = snap.lTab || "Materials";
  curMiningTab = snap.mTab || "ores";
  curCraftingTab = snap.cTab || "blueprints";
  curTradeTab = snap.tTab || "commodities";
  curLocFilter = snap.locFilter || "";
  Object.assign(SF, { type: "all", sz: "", gr: "", cls: "" }, snap.sf || {});
  openDropKeys = new Set(snap.openItems || []);

  // Update top nav active state
  MAIN_TABS.forEach(m => {
    const page = $("page-" + m);
    if (page) page.hidden = (m !== curMain);
  });
  document.querySelectorAll(".navbar .navbtn[data-main]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.main === curMain);
  });

  renderHighlightBars();
  updateCounts();
  updateBackBtn();

  if (curMain === "loot") renderLoot();
  else if (curMain === "mining") renderMining();
  else if (curMain === "crafting") renderCrafting();
  else if (curMain === "trade") renderTrade();
  else if (curMain === "trades") { renderStarred(); renderRewards(); }
  else if (curMain === "guide") { renderGuideShips(); renderItemGuide(); renderConflicts(); }
  else if (curMain === "mylist") renderMyList();

  if (restoreScrollPos && typeof snap.scrollY === "number") {
    requestAnimationFrame(() => window.scrollTo(0, snap.scrollY));
  } else if (!restoreScrollPos && !snap.targetSelector) {
    window.scrollTo(0, 0);
  }
  if (snap.targetSelector) {
    requestAnimationFrame(() => {
      const el = document.querySelector(snap.targetSelector);
      if (el) {
        el.scrollIntoView({ behavior: "instant", block: "center" });
        flashEl(el);
      }
    });
  }
}

function flashEl(el) {
  if (!el) return;
  el.classList.remove("flash-hi");
  void el.offsetWidth;
  el.classList.add("flash-hi");
}

function updateCounts() {
  const cnt = ML.items.length + ML.goals.length + ML.bpGoals.length + (ML.erkulBuilds ? ML.erkulBuilds.length : 0);
  const el = $("list-count");
  if (el) el.textContent = String(cnt);
}

// ==================== ERKUL DEEP-LINK HELPERS ====================
const ERKUL_CAT_MAP = {
  "shield": ["shields", "Shields"],
  "power plant": ["powerplants", "Power Plants"],
  "cooler": ["coolers", "Coolers"],
  "quantum drive": ["quantumdrives", "Quantum Drives"],
  "jump drive": ["jumpdrives", "Jump Drives"],
  "radar": ["radars", "Radars"],
  "weapon gun": ["weapons", "Weapons"],
  "vehicle weapons": ["weapons", "Weapons"],
  "missile": ["missiles", "Missiles"],
  "bomb": ["bombs", "Bombs"],
  "missile rack": ["missileracks", "Missile Racks"],
  "flight controller": ["blades", "Flight Blades"],
  "flight blade": ["blades", "Flight Blades"],
  "e m p": ["emps", "EMPs"],
  "emp": ["emps", "EMPs"],
  "quantum interdiction generator": ["qeds", "QEDs"],
  "qed": ["qeds", "QEDs"],
  "weapon mining": ["mininglasers", "Mining Lasers"],
  "mining laser": ["mininglasers", "Mining Lasers"],
  "mining modifier": ["miningmodules", "Mining Modules"],
  "mining module": ["miningmodules", "Mining Modules"],
  "tractor beam": ["tractorbeams", "Tractor Beams"],
  "salvage head": ["salvageheads", "Salvage Heads"],
  "salvage modifier": ["salvagemodules", "Salvage Modules"],
  "salvage module": ["salvagemodules", "Salvage Modules"],
  "ships": ["ships", "Ships"],
  "ground vehicles": ["groundvehicles", "Ground Vehicles"]
};

function validateErkulUrl(raw) {
  if (!raw || typeof raw !== "string") return null;
  let s = raw.trim();
  if (!s) return null;
  if (!/^https?:\/\//i.test(s)) s = "https://" + s;
  try {
    const u = new URL(s);
    if (u.protocol !== "https:" && u.protocol !== "http:") return null;
    const h = u.hostname.toLowerCase();
    if (h !== "erkul.games" && h !== "www.erkul.games") return null;
    return "https://" + h + u.pathname + u.search + u.hash;
  } catch {
    return null;
  }
}

function getErkulCatEntry(cat) {
  if (!cat) return null;
  const low = String(cat).toLowerCase().trim();
  if (ERKUL_CAT_MAP[low]) return ERKUL_CAT_MAP[low];
  for (const [k, v] of Object.entries(ERKUL_CAT_MAP)) {
    if (low.includes(k)) return v;
  }
  return null;
}

function getErkulComponentLink(name, cat, bpId) {
  const cn = (bpId && EDATA.bp && EDATA.bp[bpId]) || (name && EDATA.items && EDATA.items[String(name).toLowerCase().trim()]) || null;
  if (cn) {
    return {
      url: "https://erkul.games/finder?item=" + encodeURIComponent(cn),
      tooltip: "Open " + name + " in Erkul Component Finder (exact item stats & shops)",
      exact: true
    };
  }
  const catInfo = /tractor beam/i.test(String(name || "")) ? ERKUL_CAT_MAP["tractor beam"] : getErkulCatEntry(cat);
  if (catInfo) {
    return {
      url: "https://erkul.games/data?cat=" + encodeURIComponent(catInfo[0]),
      tooltip: "Open " + catInfo[1] + " comparison table in Erkul",
      exact: false
    };
  }
  return {
    url: "https://erkul.games/finder",
    tooltip: "Open Erkul Component Finder",
    exact: false
  };
}

function getErkulShipLink(tradeId, shipName, category) {
  const cn = tradeId && EDATA.ships && EDATA.ships[tradeId];
  if (cn) {
    return {
      url: "https://erkul.games/ship/" + encodeURIComponent(cn),
      tooltip: "Load " + shipName + " in Erkul DPS Calculator",
      exact: true
    };
  }
  const isGround = String(category || "").toLowerCase().includes("ground");
  return {
    url: "https://erkul.games/data?cat=" + (isGround ? "groundvehicles" : "ships"),
    tooltip: "Open " + (isGround ? "Ground Vehicles" : "Ships") + " table in Erkul (exo-suit not in Erkul calculator)",
    exact: false
  };
}

function isErkulCraftingBp(bp) {
  if (!bp) return false;
  if (bp.cat === "Other" && ["Salvage Module", "Salvage Head", "Tractor Beam"].includes(bp.sub)) return true;
  if (!["Ship Components", "Vehicle Weapons", "Mining Gear"].includes(bp.cat)) return false;
  if (bp.sub === "Mining Gadget") return false;
  return true;
}

function getErkulCompareLink(bp) {
  let catInfo = getErkulCatEntry(bp.sub || bp.cat);
  if (bp.cat === "Vehicle Weapons") catInfo = ERKUL_CAT_MAP["vehicle weapons"];
  else if (/tractor beam/i.test(String(bp.n || ""))) catInfo = ERKUL_CAT_MAP["tractor beam"];
  if (catInfo) {
    return {
      url: "https://erkul.games/data?cat=" + encodeURIComponent(catInfo[0]),
      tooltip: "Compare " + catInfo[1] + " in Erkul",
      exact: false
    };
  }
  return getErkulComponentLink(bp.n, bp.sub || bp.cat, bp.id);
}

function renderErkulBtn(linkObj, label, small) {
  if (!linkObj) return "";
  return '<a class="btn erkul-btn' + (small ? " erkul-btn-sm" : "") + '" href="' + esc(linkObj.url) + '" target="_blank" rel="noopener" title="' + esc(linkObj.tooltip) + '" onclick="event.stopPropagation()">' + esc(label || "Open in Erkul ↗") + "</a>";
}

// ==================== SHARED RENDER HELPERS ====================
function renderSysTags(sys) {
  return (sys || []).map(s => `<span class="sys ${esc(s)}">${esc(s)}</span>`).join("");
}
function renderCraftIcons(cr) {
  if (!cr || !cr.length) return '<span class="muted">—</span>';
  return cr.map(([kind, tier]) => `<span class="icon r-${esc(tier)}" title="${esc(kind)} (${esc(tier)})">${CRAFT_ICONS[kind] || ""}</span>`).join(" ");
}
function renderSaveBtn(key, small) {
  const saved = ML.items.includes(key);
  return `<button type="button" class="starbtn${saved ? " on" : ""}" data-save-item="${esc(key)}" title="${saved ? "Remove from My List" : "Add to My List"}" aria-label="${saved ? "Remove from My List" : "Add to My List"}">${saved ? "★" : "☆"}${small ? "" : (saved ? " Saved" : " Save")}</button>`;
}
function renderNeedBadge(key, hlNeeds) {
  const rec = hlNeeds.get(key);
  if (!rec) return "";
  return ` <span class="need-badge" title="Total needed across highlighted Wikelo trades & crafting recipes">Need ${fmtQty(rec.total)}${rec.unit === "SCU" ? " SCU" : ""}</span>`;
}
function renderUsedInCraftingHtml(key) {
  const list = CRAFT_USED_IN.get(key) || [];
  if (!list.length) return "";
  const sorted = [...list].sort((a, b) => {
    if ((b.bp.prom || 0) !== (a.bp.prom || 0)) return (b.bp.prom || 0) - (a.bp.prom || 0);
    if ((b.bp.gr === "A" ? 1 : 0) !== (a.bp.gr === "A" ? 1 : 0)) return (b.bp.gr === "A" ? 1 : 0) - (a.bp.gr === "A" ? 1 : 0);
    return a.bp.n.localeCompare(b.bp.n);
  });
  const entry = BY_KEY.get(key);
  const ingName = entry ? entry.r.n : "";
  let html = `<div style="margin-top:8px"><b>Used in crafting (${list.length} blueprint${list.length === 1 ? "" : "s"}):</b><ul style="margin:4px 0 0 18px;padding:0;font-size:12.5px">`;
  for (const u of sorted.slice(0, 12)) {
    const qLbl = u.mq ? ` <span class="q-pill">Q${u.mq}+</span>` : "";
    html += `<li><button type="button" class="item-link-btn" data-jump-bp="${esc(u.bp.id)}">${esc(u.bp.n)}</button> <span class="muted">(${fmtQty(u.q)} ${esc(u.u)}${u.g ? " · " + esc(u.g) : ""})</span>${qLbl}</li>`;
  }
  if (list.length > 12) {
    html += `<li><button type="button" class="item-link-btn" data-filter-craft-ing="${esc(ingName)}">Show all ${list.length} recipes using ${esc(ingName)} →</button></li>`;
  }
  html += "</ul></div>";
  return html;
}
function renderUsedInWikeloHtml(key) {
  const list = USED_IN.get(key) || [];
  const metas = META_USED_IN.get(key) || [];
  if (!list.length && !metas.length) return "";
  let html = '<div style="margin-top:8px"><b>Used in Wikelo:</b><ul style="margin:4px 0 0 18px;padding:0;font-size:12.5px">';
  for (const m of metas) {
    const mBp = BP_BY_NAME.get(m.metaName.toLowerCase());
    const mLbl = mBp ? `<button type="button" class="item-link-btn" data-jump-bp="${esc(mBp.id)}"><b>${esc(m.metaName)}</b></button>` : `<b>${esc(m.metaName)}</b>`;
    html += `<li>${mLbl} — ${m.qty} ${esc(m.unit)}${m.minQuality ? ` <span class="q-pill">Q${m.minQuality}+</span>` : ""}</li>`;
  }
  const activeUses = list.filter(x => !x.trade.disabledInLive);
  const disUses = list.filter(x => x.trade.disabledInLive);
  for (const u of activeUses.slice(0, 12)) {
    html += `<li><button type="button" class="item-link-btn" data-jump-trade="${esc(u.trade.id)}">${esc(u.trade.name)}</button> <span class="muted">(${u.qty}${esc(u.unit)} ${esc(u.rawName)})</span></li>`;
  }
  if (activeUses.length > 12) html += `<li class="muted">+ ${activeUses.length - 12} more active trades</li>`;
  if (disUses.length) html += `<li class="muted">+ ${disUses.length} disabled-in-5.0-LIVE trade(s)</li>`;
  html += "</ul></div>";
  return html;
}

// ==================== UEX PRICE HELPERS (Where to Get & Where to Sell) ====================
function fmtAuec(n) {
  if (n == null || !isFinite(n)) return "—";
  return Math.round(n).toLocaleString() + " aUEC";
}
function fmtUexAge(unixSec) {
  if (!unixSec || unixSec <= 0) return "—";
  const d = new Date(unixSec * 1000);
  const diffSec = Math.max(0, Math.floor((Date.now() - d.getTime()) / 1000));
  if (diffSec < 3600) return Math.max(1, Math.floor(diffSec / 60)) + "m ago";
  if (diffSec < 86400) return Math.floor(diffSec / 3600) + "h ago";
  if (diffSec < 86400 * 30) return Math.floor(diffSec / 86400) + "d ago";
  return d.toISOString().slice(0, 10);
}
function fmtSnapshotTimestamp(isoStr) {
  if (!isoStr) return "Timestamp unavailable";
  try {
    const d = new Date(isoStr);
    return d.toLocaleString("en-US", {
      timeZone: "America/Anchorage",
      month: "short", day: "numeric", year: "numeric",
      hour: "numeric", minute: "2-digit", hour12: true
    }) + " AKST";
  } catch (e) {
    return isoStr;
  }
}
function getPriceRecord(itemName) {
  if (!PDATA || !PDATA.items) return null;
  const k = normName(itemName);
  if (PDATA.items[k]) return PDATA.items[k];
  const noOre = k.replace(/ ore$/, "").trim();
  if (PDATA.items[noOre]) return PDATA.items[noOre];
  const noPar = k.replace(/\s*\([^)]*\)/g, "").trim();
  if (PDATA.items[noPar]) return PDATA.items[noPar];
  return null;
}
function getTerminalInfo(tid, srcObj) {
  const map = (srcObj && srcObj.terminals) || PDATA.terminals || TDATA.terminals || {};
  return map[tid] || ["Terminal #" + tid, "", "Unknown"];
}
function renderTerminalTableRows(rows, mode, unit, showAll, expandKey) {
  const limit = showAll ? rows.length : 5;
  const shown = rows.slice(0, limit);
  const qtyColLabel = mode === "buy" ? "Stock" : "Demand";
  const trHtml = shown.map(row => {
    const [tid, price, qty, dm] = row;
    const [tName, tLoc, tSys] = getTerminalInfo(tid);
    const locSub = tLoc && tLoc.toLowerCase() !== tName.toLowerCase() ? ' <span class="muted">· ' + esc(tLoc) + '</span>' : "";
    const qtyStr = qty != null && qty > 0 ? (qty.toLocaleString() + (unit === "SCU" ? " SCU" : "")) : '<span class="muted">—</span>';
    const sysHtml = tSys && tSys !== "Unknown" ? '<span class="sys ' + esc(tSys) + '">' + esc(tSys) + '</span>' : '<span class="muted">—</span>';
    return "<tr><td><b>" + esc(tName) + "</b>" + locSub + "</td><td>" + sysHtml + "</td><td style=\"white-space:nowrap\"><b>" + price.toLocaleString() + "</b> <span class=\"muted\">aUEC" + (unit === "SCU" ? "/SCU" : "") + "</span></td><td style=\"white-space:nowrap\">" + qtyStr + "</td><td class=\"muted\" style=\"white-space:nowrap\">" + fmtUexAge(dm) + "</td></tr>";
  }).join("");
  const moreBtn = rows.length > 5 ? '<div style="margin-top:5px"><button type="button" class="btn" data-uex-expand="' + esc(expandKey) + '" style="padding:2px 8px;font-size:11.5px">' + (showAll ? "Show top 5" : "Show all (" + rows.length + ")") + '</button></div>' : "";
  return '<div class="table-scroll"><table class="uex-tbl"><thead><tr><th>Terminal / Location</th><th>System</th><th>' + (mode === "buy" ? "Buy Price" : "Sell Price") + '</th><th>' + qtyColLabel + '</th><th>Updated</th></tr></thead><tbody>' + trHtml + '</tbody></table></div>' + moreBtn;
}
function renderWhereToGetHtml(itemName, opts) {
  opts = opts || {};
  const rec = getPriceRecord(itemName);
  const buys = (rec && rec.b) ? rec.b : [];
  const expKey = "buy:" + (opts.scope || "item") + ":" + normName(itemName);
  const showAll = expandedUexKeys.has(expKey);
  const linked = opts.showLink ? resolveItemByCraftingName(itemName) : null;
  const mineLinkHtml = linked ? '<span class="muted" style="font-size:12px">Mine/Loot: <button type="button" class="item-link-btn" data-jump-item="' + esc(linked.key) + '">' + esc(linked.source === "mining" ? "Mining — " + linked.r.n : "Loot (" + linked.tab + ") — " + linked.r.n) + '</button></span>' : "";
  if (!buys.length) {
    return '<div class="uex-box"><div class="uex-head"><span><b>Where to get (Buy):</b> <span class="uex-none">Not sold — mine/loot only</span></span>' + mineLinkHtml + '</div></div>';
  }
  const caveat = (rec.u === "SCU" || opts.minQ) ? '<div class="uex-caveat">⚠ UEX does not track ore quality — Q600+/Q700+ cannot be guaranteed when buying from terminals.</div>' : "";
  return '<div class="uex-box"><div class="uex-head"><span><b>Where to get (Buy — cheapest first, ' + buys.length + ' terminal' + (buys.length === 1 ? "" : "s") + '):</b></span>' + mineLinkHtml + '</div>' + renderTerminalTableRows(buys, "buy", rec.u, showAll, expKey) + caveat + '</div>';
}
function renderWhereToSellHtml(itemName, opts) {
  opts = opts || {};
  const rec = opts && opts.itemOnly ? (PDATA.items?.[normName(itemName)]?.src === "item" ? PDATA.items[normName(itemName)] : null) : getPriceRecord(itemName);
  const sells = (rec && rec.s) ? rec.s : [];
  const rawSells = (rec && rec.rs) ? rec.rs : [];
  if (!sells.length && !rawSells.length) return "";
  let out = "";
  if (sells.length) {
    const expKey = "sell:" + (opts.scope || "item") + ":" + normName(itemName);
    const showAll = expandedUexKeys.has(expKey);
    const lbl = rawSells.length ? "Where to sell (Refined — highest first" : "Where to sell (UEX live — highest first";
    out += '<div class="uex-box"><div class="uex-head"><span><b>' + lbl + ', ' + sells.length + ' terminal' + (sells.length === 1 ? "" : "s") + '):</b></span><span class="muted" style="font-size:11px">UEX · ' + fmtSnapshotTimestamp(PDATA.fetchedAt) + '</span></div>' + renderTerminalTableRows(sells, "sell", rec.u, showAll, expKey) + '</div>';
  }
  if (rawSells.length) {
    const expKeyRaw = "rawsell:" + (opts.scope || "item") + ":" + normName(itemName);
    const showAllRaw = expandedUexKeys.has(expKeyRaw);
    out += '<div class="uex-box"><div class="uex-head"><span><b>Where to sell (Raw Ore — highest first, ' + rawSells.length + ' terminal' + (rawSells.length === 1 ? "" : "s") + '):</b></span></div>' + renderTerminalTableRows(rawSells, "sell", "SCU", showAllRaw, expKeyRaw) + '</div>';
  }
  return out;
}

// ==================== LOOT TAB ====================
function renderVerdictBadge(r) {
  const vc = r.vc || "Trash";
  const fmt = v => v === "Keep-Wikelo" ? "Keep – Wikelo" : v === "Keep-Crafting" ? "Keep – Crafting" : v;
  const b1 = `<span class="vbadge v-${esc(vc)}">${esc(fmt(vc))}</span>`;
  if (r.vc2) {
    const b2 = `<span class="vbadge v-${esc(r.vc2)}">${esc(fmt(r.vc2))}</span>`;
    return `<span class="vbadge-pair">${b1}${b2}</span>`;
  }
  return b1;
}

function renderLootTabs() {
  const el = $("loot-tabs");
  if (!el) return;
  el.innerHTML = LOOT_TABS.map(t => {
    const cnt = t === "Loot Spots" ? Object.keys(LDATA.spots).length : (LDATA.tabs[t]?.rows?.length || 0);
    return `<button type="button" class="tab${t === curLootTab ? " active" : ""}" data-ltab="${esc(t)}">${esc(t)} <span class="muted">(${cnt.toLocaleString()})</span></button>`;
  }).join("");
  const sel = $("loot-tab-select");
  if (sel) {
    sel.innerHTML = LOOT_TABS.map(t => {
      const cnt = t === "Loot Spots" ? Object.keys(LDATA.spots).length : (LDATA.tabs[t]?.rows?.length || 0);
      return `<option value="${esc(t)}"${t === curLootTab ? " selected" : ""}>${esc(t)} (${cnt.toLocaleString()})</option>`;
    }).join("");
  }
}

function renderLocBar() {
  const bar = $("loc-bar-loot");
  if (!bar) return;
  if (!curLocFilter) { bar.hidden = true; bar.innerHTML = ""; return; }
  bar.hidden = false;
  bar.innerHTML = `<span>📍 Filtered to location: <b>${esc(curLocFilter)}</b></span> <button type="button" class="btn" data-clear-loc="1" style="margin-left:auto;padding:2px 8px;font-size:12px">Show all locations</button>`;
}

function lootMatches(entry, hlNeeds) {
  const r = entry.r;
  if (curLocFilter && r.spot !== curLocFilter) return false;
  if (LF.hideTrash && r.vc === "Trash") return false;
  if (GS_SCOPE.loot) {
    if (!GS_SCOPE.loot.keys.has(entry.key)) return false;
  } else if (LF.q && !entry._hay.includes(LF.q)) return false;
  if (LF.sys.size && !(r.sys || []).some(s => LF.sys.has(s))) return false;
  if (LF.only && (r.sys || []).length !== 1) return false;
  if (LF.w && !r.w) return false;
  if (LF.hl && !hlNeeds.has(entry.key)) return false;
  if (LF.rar.size && !LF.rar.has(r.r)) return false;
  if (LF.ver.size && !LF.ver.has(r.vc) && !(r.vc2 && LF.ver.has(r.vc2))) return false;
  return true;
}

function renderLootDetailRow(entry, colSpan) {
  const r = entry.r;
  const spotObj = r.spot ? LDATA.spots[r.spot] : null;
  const thumb = r.img ? `<img class="detail-thumb" src="${esc(r.img)}" alt="${esc(r.n)}" loading="lazy">` : "";
  const spotHtml = spotObj ? `
    <div style="margin-top:6px;font-size:12.5px">
      <b>Location:</b> <button type="button" class="item-link-btn" data-filter-loc="${esc(r.spot)}">${esc(r.spot)}</button><br>
      <b>Hazards:</b> <span class="muted">${esc(spotObj.hazards)}</span><br>
      <b>Also found here:</b> <span class="muted">${esc(spotObj.also)}</span>
    </div>` : "";
  const vrHtml = r.vr ? `<div style="margin-bottom:5px">${renderVerdictBadge(r)} <span style="margin-left:4px">${esc(r.vr)}</span></div>` : "";
  const forHtml = r.for ? `<div style="margin-bottom:4px"><b>What it's for:</b> ${esc(r.for)}</div>` : "";
  const extraParts = [];
  if (r.craftOnly && r.cat) extraParts.push('<b>Type:</b> ' + esc(r.cat));
  if (r.scu) extraParts.push(`<b>Size:</b> ${esc(r.scu)}`);
  if (r.sz) extraParts.push(`<b>Size:</b> ${esc(r.sz)}`);
  if (r.grade) extraParts.push(`<b>Grade/Class:</b> ${esc(r.grade)}`);
  if (r.slot) extraParts.push(`<b>Slot:</b> ${esc(r.slot)}`);
  const extraHtml = extraParts.length ? `<div style="margin-top:4px;font-size:12.5px">${extraParts.join(" · ")}</div>` : "";
  const body = `<div class="detail-body">
    ${vrHtml}
    ${forHtml}
    <div><b>Where to find:</b> ${esc(r.where || (r.sys?.length ? "World loot / shops in " + r.sys.join(", ") : "World loot containers / NPCs / salvage (exact spawn table unverified)"))}</div>
    ${extraHtml}
    ${spotHtml}
    ${r.craftOnly ? renderCraftOnlyDetail(r) : ""}
    ${!r.craftOnly && CRAFT_USED_IN.has(entry.key) ? renderWhereToGetHtml(r.n, { scope: "loot" }) : ""}
    ${r.craftOnly ? (renderWhereToSellHtml(r.n, { scope: "loot", itemOnly: true }) || '<div style="margin-top:6px"><b>Sell at:</b> —</div>') : renderWhereToSellHtml(r.n, { scope: "loot" })}
    ${renderUsedInWikeloHtml(entry.key)}
    ${renderUsedInCraftingHtml(entry.key)}
    <div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap;align-items:center">
      ${renderSaveBtn(entry.key, false)}
      ${entry.tab === "Ship Components" ? renderErkulBtn(getErkulComponentLink(r.n, r.cat, r.craftOnly ? r.craftBp : null), "Open in Erkul ↗", false) : ""}
    </div>
  </div>`;
  return `<tr class="detail-row" data-detail-for="${esc(entry.key)}"><td colspan="${colSpan}"><div class="detail-box"><div class="detail-flex">${thumb}${body}</div></div></td></tr>`;
}

function renderLootSpots() {
  const view = $("loot-view");
  const filterBar = $("loot-filter-bar");
  const vBar = $("loot-verdict-bar");
  if (filterBar) filterBar.hidden = true;
  if (vBar) vBar.hidden = true;
  const cards = Object.entries(LDATA.spots).map(([name, info], spotIndex) => {
    if (GS_SCOPE.spots && !GS_SCOPE.spots.keys.has(String(spotIndex))) return "";
    const count = ALL_ITEMS.filter(x => x.source === "loot" && x.r.spot === name).length;
    return `<div class="spot-card" data-spot-index="${spotIndex}">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
        <h3>${esc(name)}</h3>
        <div>${renderSysTags(info.sys)}</div>
      </div>
      <p><b>Notable loot:</b> ${esc(info.also)}</p>
      <p class="muted"><b>Hazards:</b> ${esc(info.hazards)}</p>
      <div class="spot-act">
        <button type="button" class="btn primary" data-filter-loc="${esc(name)}">Filter Loot (${count} items) →</button>
      </div>
    </div>`;
  }).join("");
  view.innerHTML = `<div class="spots-grid">${cards}</div>`;
}

const TAB_COLS = {
  "Materials": ["Item", "Systems", "Crafts", "Approx. Value", "Sell At", "Size", "Verdict"],
  "Valuables & Collectibles": ["Item", "Type", "Systems", "Approx. Value", "Sell At", "Size", "Verdict"],
  "Weapons": ["Weapon", "Damage", "Systems", "Approx. Value", "Sell At", "Verdict"],
  "Armor": ["Armor Piece", "Level", "Systems", "Approx. Value", "Sell At", "Verdict"],
  "Clothing": ["Clothing Item", "Slot", "Systems", "Approx. Value", "Sell At", "Verdict"],
  "Attachments & Gear": ["Item", "Type", "Systems", "Approx. Value", "Sell At", "Verdict"],
  "Consumables & Contraband": ["Item", "Type", "Systems", "Approx. Value", "Sell At", "Size", "Verdict"],
  "Ship Components": ["Component / Weapon", "Type & Size", "Systems", "Approx. Value", "Sell At", "Verdict"],
  "Wikelo & Mission": ["Item", "Type", "Systems", "Approx. Value", "Sell At", "Verdict"],
};

function renderLootRowHtml(entry, isCrossTab, hlNeeds, colSpan, opts = {}) {
  const r = entry.r;
  const isOpen = openDropKeys.has(entry.key);
  const isHl = hlNeeds.has(entry.key);
  const firstTrade = (USED_IN.get(entry.key) || []).find(u => !u.trade.disabledInLive) || (USED_IN.get(entry.key) || [])[0];
  const wHtml = r.w ? (firstTrade ? ` <button type="button" class="w-jump" data-jump-trade="${esc(firstTrade.trade.id)}" title="Jump to Wikelo trade">${WBADGE}</button>` : " " + WBADGE) : "";
  const varBtnHtml = opts.varCount ? `<button type="button" class="var-btn${opts.varOpen ? " open" : ""}" data-toggle-group="${esc(opts.groupId)}">Variants (${opts.varCount}) ${opts.varOpen ? "▴" : "▾"}</button>` : "";
  const varPill = opts.isVariant ? '<span class="var-pill">Variant</span>' : "";
  const nameHtml = `<span class="chev">${isOpen ? "▾" : "▸"}</span><span class="r-${esc(r.r)}"><b>${esc(r.n)}</b></span>${r.craftOnly ? ' <span class="craft-only-badge">Craft only</span>' : ''}${varPill}${wHtml}${renderNeedBadge(entry.key, hlNeeds)}${varBtnHtml}`;
  const vBadge = renderVerdictBadge(r);

  let cells = "";
  if (isCrossTab) {
    const catBadge = `<span class="tab-pill">${esc(entry.tab)}</span>`;
    cells = `<td>${nameHtml}</td><td>${catBadge}</td><td>${renderSysTags(r.sys)}</td><td>${renderLootValueCell(r, true)}</td><td>${renderLootSellCell(r)}</td><td>${vBadge}</td>`;
  } else if (curLootTab === "Materials") {
    cells = `<td>${nameHtml}</td><td>${renderSysTags(r.sys)}</td><td>${renderCraftIcons(r.cr)}</td><td>${esc(r.val)}</td><td>${renderLootSellCell(r)}</td><td class="muted">${esc(r.scu || "—")}</td><td>${vBadge}</td>`;
  } else if (curLootTab === "Valuables & Collectibles") {
    cells = `<td>${nameHtml}</td><td class="muted">${esc(r.cat || "—")}</td><td>${renderSysTags(r.sys)}</td><td>${esc(r.val)}</td><td>${renderLootSellCell(r)}</td><td class="muted">${esc(r.scu || "—")}</td><td>${vBadge}</td>`;
  } else if (curLootTab === "Weapons") {
    cells = `<td>${nameHtml}</td><td><b>${esc(r.dmg || "—")}</b></td><td>${renderSysTags(r.sys)}</td><td>${esc(r.val)}</td><td>${renderLootSellCell(r)}</td><td>${vBadge}</td>`;
  } else if (curLootTab === "Armor") {
    cells = `<td>${nameHtml}</td><td><b>${esc(r.lvl || "—")}</b></td><td>${renderSysTags(r.sys)}</td><td>${esc(r.val)}</td><td>${renderLootSellCell(r)}</td><td>${vBadge}</td>`;
  } else if (curLootTab === "Clothing") {
    cells = `<td>${nameHtml}</td><td class="muted">${esc(r.slot || "—")}</td><td>${renderSysTags(r.sys)}</td><td>${esc(r.val)}</td><td>${renderLootSellCell(r)}</td><td>${vBadge}</td>`;
  } else if (curLootTab === "Attachments & Gear") {
    cells = `<td>${nameHtml}</td><td class="muted">${esc(r.cat || r.kind || "—")}${r.sz ? " · " + esc(r.sz) : ""}</td><td>${renderSysTags(r.sys)}</td><td>${esc(r.val)}</td><td>${renderLootSellCell(r)}</td><td>${vBadge}</td>`;
  } else if (curLootTab === "Consumables & Contraband") {
    cells = `<td>${nameHtml}</td><td class="muted">${esc(r.cat || "—")}</td><td>${renderSysTags(r.sys)}</td><td>${esc(r.val)}</td><td>${renderLootSellCell(r)}</td><td class="muted">${esc(r.scu || "—")}</td><td>${vBadge}</td>`;
  } else if (curLootTab === "Ship Components") {
    const typeSz = [r.cat || "", r.sz || "", r.grade || ""].filter(Boolean).join(" · ");
    cells = `<td>${nameHtml}</td><td class="muted">${esc(typeSz || "—")}</td><td>${renderSysTags(r.sys)}</td><td>${renderLootValueCell(r, false)}</td><td>${renderLootSellCell(r)}</td><td>${vBadge}</td>`;
  } else {
    cells = `<td>${nameHtml}</td><td class="muted">${esc(r.kind || r.cat || "Mission")}</td><td>${renderSysTags(r.sys)}</td><td>${esc(r.val)}</td><td>${renderLootSellCell(r)}</td><td>${vBadge}</td>`;
  }

  let html = `<tr class="item-row${opts.isVariant ? " var-row" : ""}${isOpen ? " open" : ""}${isHl ? " hl-row" : ""}" data-item-key="${esc(entry.key)}">${cells}<td style="text-align:center">${renderSaveBtn(entry.key, true)}</td></tr>`;
  if (isOpen) html += renderLootDetailRow(entry, colSpan);
  return html;
}

// ==================== SHIP COMPONENT TYPES & FILTERS ====================
const SHIP_TYPES = [
  "Shields", "Power Plants", "Coolers", "Quantum Drives", "Jump Drives", "Radars",
  "Ship Weapons", "Missiles", "Missile Racks", "Bombs", "Mining Lasers/Modules",
  "Salvage Heads/Modules", "Tractor Beams", "EMP/QED", "Flight Blades", "Docking Collars", "Other"
];
const SHIP_CAT_TYPES = {
  "shield": "Shields", "power plant": "Power Plants", "cooler": "Coolers",
  "quantum drive": "Quantum Drives", "jump drive": "Jump Drives", "radar": "Radars",
  "weapon gun": "Ship Weapons", "missile": "Missiles", "missile rack": "Missile Racks",
  "bomb": "Bombs", "weapon mining": "Mining Lasers/Modules", "mining modifier": "Mining Lasers/Modules",
  "salvage head": "Salvage Heads/Modules", "salvage modifier": "Salvage Heads/Modules",
  "tractor beam": "Tractor Beams", "e m p": "EMP/QED", "emp": "EMP/QED",
  "quantum interdiction generator": "EMP/QED", "flight controller": "Flight Blades", "docking collar": "Docking Collars"
};
const SHIP_PREFIX_TYPES = {
  shld: "Shields", powr: "Power Plants", cool: "Coolers", qdrv: "Quantum Drives",
  jdrv: "Jump Drives", radr: "Radars", misl: "Missiles", gmisl: "Missiles",
  mrck: "Missile Racks", bomb: "Bombs", mining: "Mining Lasers/Modules",
  salvage: "Salvage Heads/Modules", qdmp: "EMP/QED", qed: "EMP/QED",
  emp: "EMP/QED", controller: "Flight Blades"
};
const SHIP_CLASSES = ["Civilian", "Industrial", "Military", "Stealth", "Competition"];
const SHIP_GRADES = ["A", "B", "C", "D"];

function classifyShipComponent(r) {
  const cn = String(r.className || r.class_name || EDATA.items[String(r.n || "").toLowerCase().trim()] || "");
  // The 5.0 data files the S3 SureGrip tractor beams as salvage heads; keep all SureGrip beams together.
  if (/WEP_TractorBeam_|GRIN_TractorBeam_/i.test(cn)) return "Tractor Beams";
  for (const value of [r.cat, r.type, r.sub_type]) {
    if (!value) continue;
    const k = String(value).replace(/([a-z])([A-Z])/g, "$1 $2").replace(/_/g, " ").toLowerCase().trim();
    if (SHIP_CAT_TYPES[k]) return SHIP_CAT_TYPES[k];
  }
  return SHIP_PREFIX_TYPES[cn.split("_")[0].toLowerCase()] || "Other";
}
function shipGrade(r) {
  const m = String(r.grade || "").match(/\bGrade\s+([A-D])\b/i);
  return m ? m[1].toUpperCase() : "";
}
function shipClass(r) {
  return SHIP_CLASSES.find(c => String(r.grade || "").split(/\s+/).includes(c)) || "";
}
function shipSizeNum(r) {
  const m = String(r.sz || "").match(/^S(\d+)$/);
  return m ? Number(m[1]) : 99;
}
const SHIP_SORT = new Intl.Collator("en", { numeric: true, sensitivity: "base" });
function compareShipComponents(a, b) {
  return (SHIP_TYPES.indexOf(a._shipType) - SHIP_TYPES.indexOf(b._shipType))
    || (shipSizeNum(a.r) - shipSizeNum(b.r))
    || ((shipGrade(a.r) || "Z").localeCompare(shipGrade(b.r) || "Z"))
    || SHIP_SORT.compare(a.r.n, b.r.n);
}
const SHIP_ITEMS = ALL_ITEMS.filter(x => x.source === "loot" && x.tab === "Ship Components");
for (const x of SHIP_ITEMS) x._shipType = classifyShipComponent(x.r);
const SHIP_TOTALS = {};
for (const x of SHIP_ITEMS) SHIP_TOTALS[x._shipType] = (SHIP_TOTALS[x._shipType] || 0) + 1;

function shipFiltersActive() {
  return curLootTab === "Ship Components" && Boolean(SF.type !== "all" || SF.sz || SF.gr || SF.cls);
}
function shipFilterMatch(x, ignoreType) {
  if (x.tab !== "Ship Components") return false;
  if (!ignoreType && SF.type !== "all" && x._shipType !== SF.type) return false;
  if (SF.sz && x.r.sz !== SF.sz) return false;
  if (SF.gr && shipGrade(x.r) !== SF.gr) return false;
  if (SF.cls && shipClass(x.r) !== SF.cls) return false;
  return true;
}
// Create the filter controls if an older cached index.html does not contain them.
function ensureShipFilters() {
  let box = $("shipcomp-filters");
  const required = ["shipcomp-types", "shipcomp-refine", "shipcomp-size", "shipcomp-grade", "shipcomp-class", "shipcomp-reset"];
  if (box && required.every(id => $(id) && box.contains($(id)))) return box;
  const view = $("loot-view");
  if (!view) return null;
  if (box) box.remove();
  box = document.createElement("div");
  box.id = "shipcomp-filters";
  box.hidden = true;
  box.innerHTML = "    <div class=\"shipcomp-types\" id=\"shipcomp-types\" role=\"group\" aria-label=\"Ship component types\"></div>\n    <div class=\"bp-sub-bar shipcomp-refine\" id=\"shipcomp-refine\">\n      <span class=\"muted\" style=\"font-weight:700\">Refine:</span>\n      <select id=\"shipcomp-size\" aria-label=\"Filter ship components by size\"></select>\n      <select id=\"shipcomp-grade\" aria-label=\"Filter ship components by grade\"></select>\n      <select id=\"shipcomp-class\" aria-label=\"Filter ship components by class\"></select>\n      <button type=\"button\" class=\"btn\" id=\"shipcomp-reset\" style=\"padding:3px 9px;font-size:12px\" hidden>Reset component filters</button>\n    </div>";
  view.parentNode.insertBefore(box, view);
  if (!$("shipcomp-fallback-style")) {
    const style = document.createElement("style");
    style.id = "shipcomp-fallback-style";
    style.textContent = ".shipcomp-types{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px;padding:8px 10px;background:#161b22;border:1px solid #30363d;border-radius:8px}\n.shipcomp-types .chip{font-family:inherit;color:#c9d1d9;transition:none;box-shadow:none;max-width:100%}\n.shipcomp-types .chip:hover{border-color:#58a6ff;color:#f0f6fc}\n.shipcomp-types .chip.on{background:#1c2d44;border-color:#58a6ff;color:#f0f6fc;outline:none;font-weight:700}\n.shipcomp-types .chip:focus-visible{outline:2px solid #e6edf3;outline-offset:2px}\n.shipcomp-types .ship-count{color:#9da7b3;font-weight:400}\n@media(max-width:480px){\n  .shipcomp-types{gap:5px;padding:6px}\n  .shipcomp-types .chip{padding:4px 7px;font-size:12px}\n  .shipcomp-refine{gap:6px;padding:6px;align-items:stretch}\n  .shipcomp-refine > .muted{display:none}\n  .shipcomp-refine select{flex:1 1 30%;width:auto;min-width:0;padding:6px 3px;font-size:13px}\n  .shipcomp-refine #shipcomp-reset{width:100%;justify-content:center}";
    document.head.appendChild(style);
  }
  if (shipFilterEventsReady) bindShipFilterEvents();
  return box;
}

let shipFilterEventsReady = false;
function bindShipFilterEvents() {
  shipFilterEventsReady = true;
  const box = $("shipcomp-filters");
  if (!box || box.dataset.bound === "1") return;
  box.dataset.bound = "1";
  $("shipcomp-types")?.addEventListener("click", e => {
    const btn = e.target.closest("[data-ship-type]");
    if (!btn) return;
    const nextType = btn.dataset.shipType;
    if (nextType === SF.type) return;
    clearTimeout(lootSearchTimer);
    if ($("q")) LF.q = $("q").value.trim().toLowerCase();
    lootPageLimit = 150;
    pushView({ ...snapshotView(), main: "loot", lTab: "Ship Components", openItems: [], scrollY: 0, sf: { ...SF, type: nextType } });
    const current = document.querySelector("#shipcomp-types [aria-pressed='true']");
    if (current) current.focus({ preventScroll: true });
  });
  [["shipcomp-size","sz"],["shipcomp-grade","gr"],["shipcomp-class","cls"]].forEach(([id, key]) => {
    $(id)?.addEventListener("change", e => {
      SF[key] = e.target.value;
      lootPageLimit = 150;
      syncCurrentSnapshot();
      renderLoot();
    });
  });
  $("shipcomp-reset")?.addEventListener("click", () => {
    const hadType = SF.type !== "all";
    lootPageLimit = 150;
    const cleared = { type: "all", sz: "", gr: "", cls: "" };
    if (hadType) {
      pushView({ ...snapshotView(), main: "loot", lTab: "Ship Components", openItems: [], scrollY: 0, sf: cleared });
    } else {
      Object.assign(SF, cleared);
      syncCurrentSnapshot();
      renderLoot();
    }
  });
}

function renderShipFilters(hlNeeds) {
  if (curLootTab !== "Ship Components") {
    const existing = $("shipcomp-filters");
    if (existing) existing.hidden = true;
    return;
  }
  const box = ensureShipFilters();
  if (!box) return;
  box.hidden = false;
  if (shipFilterEventsReady) bindShipFilterEvents();
  const base = SHIP_ITEMS.filter(x => lootMatches(x, hlNeeds) && shipFilterMatch(x, true));
  const counts = {};
  for (const x of base) counts[x._shipType] = (counts[x._shipType] || 0) + 1;
  const chip = (v, label, count) => '<button type="button" class="chip' + (SF.type === v ? " on" : "") +
    '" data-ship-type="' + esc(v) + '" aria-pressed="' + (SF.type === v) + '">' + esc(label) +
    ' <span class="ship-count">(' + count.toLocaleString() + ')</span></button>';
  let chips = chip("all", "All", base.length);
  for (const t of SHIP_TYPES) if (SHIP_TOTALS[t]) chips += chip(t, t, counts[t] || 0);
  const chipsEl = $("shipcomp-types");
  if (chipsEl.dataset.html !== chips || !chipsEl.querySelector("[data-ship-type]")) { chipsEl.innerHTML = chips; chipsEl.dataset.html = chips; }

  const typed = SHIP_ITEMS.filter(x => SF.type === "all" || x._shipType === SF.type);
  const sizes = [...new Set(typed.map(x => x.r.sz).filter(s => /^S\d+$/.test(s || "")))]
    .sort((a,b) => Number(a.slice(1)) - Number(b.slice(1)));
  const grades = SHIP_GRADES.filter(g => typed.some(x => shipGrade(x.r) === g));
  const classes = SHIP_CLASSES.filter(c => typed.some(x => shipClass(x.r) === c));
  const specs = [
    ["shipcomp-size", "All sizes", sizes, SF.sz],
    ["shipcomp-grade", "All grades", grades, SF.gr],
    ["shipcomp-class", "All classes", classes, SF.cls]
  ];
  for (const [id, allLabel, values, selected] of specs) {
    const el = $(id);
    const opts = [...values];
    if (selected && !opts.includes(selected)) opts.push(selected);
    const content = '<option value="">' + esc(allLabel) + '</option>' + opts.map(v =>
      '<option value="' + esc(v) + '"' + (v === selected ? " selected" : "") + '>' +
      esc(id === "shipcomp-grade" ? "Grade " + v : v) + '</option>').join("");
    if (el.dataset.html !== content) { el.innerHTML = content; el.dataset.html = content; }
    el.value = selected;
    el.hidden = opts.length === 0;
  }
  const filters = $("shipcomp-refine");
  filters.hidden = ![...filters.querySelectorAll("select")].some(el => !el.hidden) && !shipFiltersActive();
  $("shipcomp-reset").hidden = !shipFiltersActive();
}

function renderLoot() {
  renderLootTabs();
  renderShipFilters(curLootTab === "Ship Components" ? getHighlightNeeds() : null);
  renderLocBar();
  renderCrateGuide();
  const filterBar = $("loot-filter-bar");
  const vBar = $("loot-verdict-bar");
  if (curLootTab === "Loot Spots") {
    if ($("shipcomp-filters")) $("shipcomp-filters").hidden = true;
    renderLootSpots(); return;
  }
  if (filterBar) filterBar.hidden = false;
  if (vBar) vBar.hidden = false;

  const hlNeeds = getHighlightNeeds();
  const shipScoped = shipFiltersActive();
  const isCrossTab = !GS_SCOPE.loot && Boolean(LF.q || curLocFilter) && !shipScoped;
  renderShipFilters(hlNeeds);
  const entries = ALL_ITEMS.filter(x => x.source === "loot" && (isCrossTab || x.tab === curLootTab) && lootMatches(x, hlNeeds) && (!shipScoped || shipFilterMatch(x)));
  if (curLootTab === "Ship Components" && !isCrossTab) entries.sort(compareShipComponents);
  const shipBanner = shipScoped ? '<div class="cross-banner">Showing <b>' + entries.length.toLocaleString() + '</b> ship component' + (entries.length === 1 ? "" : "s") + (SF.type !== "all" ? " in <b>" + esc(SF.type) + "</b>" : "") + ((LF.q || curLocFilter) ? ' · Select All and reset component filters to search all Loot categories.' : '') + '</div>' : "";

  const view = $("loot-view");
  if (!entries.length) {
    view.innerHTML = shipBanner + '<div class="empty">No items match your current filters.</div>';
    return;
  }

  const cols = isCrossTab
    ? ["Item", "Category", "Systems", "Approx. Value", "Sell At", "Verdict"]
    : (TAB_COLS[curLootTab] || ["Item", "Systems", "Approx. Value", "Sell At", "Verdict"]);
  const colSpan = cols.length + 1;
  const thead = "<tr>" + cols.map(c => `<th>${esc(c)}</th>`).join("") + '<th style="width:42px;text-align:center">List</th></tr>';

  // Variant grouping on Weapons / Armor / Clothing when browsing the tab (not cross-tab search)
  const useGrouping = !isCrossTab && (curLootTab === "Weapons" || curLootTab === "Armor" || curLootTab === "Clothing");
  let tbody = "";
  let totalUnits = 0;
  let shownUnits = 0;

  if (useGrouping) {
    const groups = [];
    const byBase = new Map();
    for (const entry of entries) {
      const gName = entry.r.base || entry.r.n;
      let g = byBase.get(gName);
      if (!g) { g = { id: curLootTab + "|" + gName, base: gName, items: [] }; byBase.set(gName, g); groups.push(g); }
      g.items.push(entry);
    }
    totalUnits = groups.length;
    const slice = groups.slice(0, lootPageLimit);
    shownUnits = slice.length;
    for (const g of slice) {
      // Pick the shortest/exact-match item as representative base row
      let headIdx = g.items.findIndex(x => x.r.n.toLowerCase() === g.base.toLowerCase());
      if (headIdx === -1) headIdx = 0;
      const head = g.items[headIdx];
      const rest = g.items.filter((_, i) => i !== headIdx);
      const isVarOpen = openVarGroups.has(g.id) || rest.some(v => openDropKeys.has(v.key));
      tbody += renderLootRowHtml(head, false, hlNeeds, colSpan, {
        varCount: rest.length,
        varOpen: isVarOpen,
        groupId: g.id
      });
      if (isVarOpen) {
        for (const v of rest) {
          tbody += renderLootRowHtml(v, false, hlNeeds, colSpan, { isVariant: true });
        }
      }
    }
  } else {
    totalUnits = entries.length;
    const slice = entries.slice(0, lootPageLimit);
    shownUnits = slice.length;
    for (const entry of slice) {
      tbody += renderLootRowHtml(entry, isCrossTab, hlNeeds, colSpan);
    }
  }

  const remaining = totalUnits - shownUnits;
  const pagerHtml = remaining > 0
    ? `<div class="pager-bar"><span>Showing <b>${shownUnits.toLocaleString()}</b> of <b>${totalUnits.toLocaleString()}</b> ${useGrouping ? "base models (" + entries.length.toLocaleString() + " total items)" : "items"}</span><button type="button" class="btn primary" data-show-more="200">Show 200 more (${remaining.toLocaleString()} left)</button><button type="button" class="btn" data-show-more="all">Show all</button></div>`
    : (useGrouping ? `<div class="muted" style="font-size:12px;margin-top:6px">Showing all ${totalUnits.toLocaleString()} base models (${entries.length.toLocaleString()} items including variants). Use Search to jump directly to any variant.</div>` : "");

  const shipNote = (!isCrossTab && curLootTab === "Ship Components")
    ? '<div class="note" style="margin-bottom:8px;font-size:12.5px"><b>Salvage &amp; Derelict Ship Components:</b> Includes craftable components marked <b>Craft only</b>, along with physicalized, tractor-beamable Size 0–3 ship components, Size 1–5 ship weapons/missiles/bombs, mining &amp; salvage gear, and 30 lootable Flight Blades. (The 5.0 API only flags 74 ship items as FPS-crate loot and lacks derelict salvage tables, so salvageable components are included directly.)</div>'
    : "";

  const crossBanner = isCrossTab ? `<div class="cross-banner">Showing <b>${entries.length.toLocaleString()}</b> match${entries.length === 1 ? "" : "es"} across all Loot categories${LF.hideTrash ? " (Trash hidden)" : ""}</div>` : "";
  view.innerHTML = `${shipNote}${shipBanner}${crossBanner}<div class="table-scroll"><table><thead>${thead}</thead><tbody>${tbody}</tbody></table></div>${pagerHtml}`;
}

function renderCrateGuide() {
  const tb = $("crate-tbody");
  if (!tb || tb.dataset.done) return;
  tb.innerHTML = LDATA.crates.map(c => `<tr><td><b>${esc(c.name)}</b></td><td>${esc(c.where)}</td><td>${esc(c.inside)}</td></tr>`).join("");
  tb.dataset.done = "1";
}

// ==================== MINING TAB (Ores & Gems + Mining Gear) ====================
function oreMatches(entry, hlNeeds) {
  const r = entry.r;
  if (GS_SCOPE.mining) {
    if (!GS_SCOPE.mining.keys.has(entry.key)) return false;
  } else if (MF.q) {
    const hay = (r.n + " " + r.method + " " + r.spawns + " " + r.rocks + " " + r.notes + " " + (r.sys || []).join(" ")).toLowerCase();
    if (!hay.includes(MF.q)) return false;
  }
  if (MF.method.size) {
    const mParts = r.method.split("/");
    if (!mParts.some(p => MF.method.has(p))) return false;
  }
  if (MF.sys.size && !(r.sys || []).some(s => MF.sys.has(s))) return false;
  if (MF.only && (r.sys || []).length !== 1) return false;
  if (MF.w && !r.w) return false;
  if (MF.hl && !hlNeeds.has(entry.key)) return false;
  if (MF.rar.size && !MF.rar.has(r.r)) return false;
  return true;
}

function renderOreDetailRow(entry, colSpan) {
  const r = entry.r;
  const thumb = r.img ? `<img class="detail-thumb" src="${esc(r.img)}" alt="${esc(r.n)}" loading="lazy">` : "";
  const pills = [];
  if (r.apiRes !== null) {
    const cls = r.apiRes > 30 ? "neg" : (r.apiRes < 0 ? "pos" : "");
    pills.push(`<span class="stat-pill ${cls}"><b>Resistance mod:</b> ${r.apiRes > 0 ? "+" : ""}${r.apiRes}%</span>`);
  }
  if (r.apiInst !== null) {
    const cls = r.apiInst >= 700 ? "neg" : (r.apiInst === 0 ? "pos" : "");
    pills.push(`<span class="stat-pill ${cls}"><b>Instability:</b> ${r.apiInst}</span>`);
  }
  if (r.apiDens !== null) pills.push(`<span class="stat-pill"><b>Density:</b> ${r.apiDens} g/cc</span>`);
  if (r.apiSig !== null) pills.push(`<span class="stat-pill"><b>Radar Sig (1×):</b> ${r.apiSig} RS</span>`);
  if (r.apiVol) pills.push(`<span class="stat-pill warn"><b>Volatile:</b> ${r.apiDecay || 0.07}/s decay (~15 min community est., unverified for 5.0)</span>`);

  return `<tr class="detail-row" data-detail-for="${esc(entry.key)}"><td colspan="${colSpan}"><div class="detail-box"><div class="detail-flex">
    ${thumb}
    <div class="detail-body">
      <div class="stat-row">${pills.join("")}</div>
      <div><b>Where it spawns:</b> ${esc(r.spawns)}</div>
      <div style="margin-top:4px"><b>Deposits / Rock types:</b> ${esc(r.rocks)}</div>
      <div style="margin-top:4px"><b>Raw vs Refined value:</b> ${esc(r.rawVal)} → ${esc(r.val)} (${esc(r.sell)})</div>
      <div style="margin-top:4px"><b>Notes &amp; Crafting:</b> ${esc(r.notes)}</div>
      ${renderWhereToGetHtml(r.n, { scope: "ore" })}
      ${renderWhereToSellHtml(r.n, { scope: "ore" })}
      ${renderUsedInWikeloHtml(entry.key)}
      ${renderUsedInCraftingHtml(entry.key)}
      <div style="margin-top:8px">${renderSaveBtn(entry.key, false)}</div>
    </div>
  </div></div></td></tr>`;
}

function fmtModMap(mm) {
  const labels = {
    resistance: "Resistance",
    laser_instability: "Instability",
    optimal_charge_window_size: "Green Zone",
    optimal_charge_rate: "Opt. Charge Rate",
    all_charge_rates: "All Charge Rates",
    inert_materials: "Inert Materials",
    overcharge_rate: "Overcharge Rate",
    shatter_damage: "Shatter Damage",
    cluster_factor: "Cluster Factor"
  };
  const parts = [];
  for (const [k, v] of Object.entries(mm || {})) {
    if (v === 0 || v == null) continue;
    const lbl = labels[k] || k;
    const sign = v > 0 ? "+" : "";
    // Good vs bad coloring
    const goodNeg = ["resistance", "laser_instability", "inert_materials", "overcharge_rate", "shatter_damage"].includes(k);
    const isGood = goodNeg ? v < 0 : v > 0;
    parts.push(`<span class="${isGood ? "mod-pos" : "mod-neg"}">${lbl} ${sign}${v}%</span>`);
  }
  return parts.length ? parts.join(" · ") : '<span class="muted">None</span>';
}

function renderMiningGear() {
  renderMiningGearRows();
  document.querySelectorAll("#mining-gear-view tr[data-gs-gear]").forEach(row => {
    const [sec, idx] = row.dataset.gsGear.split("-");
    const detail = gsGearDetail(sec, Number(idx), row.children.length);
    if (detail) row.insertAdjacentHTML("afterend", detail);
  });
}
function renderMiningGearRows() {
  const view = $("mining-gear-view");
  const q = GF.q;
  const sec = GF.sec;
  let html = "";

  if (sec === "all" || sec === "lasers") {
    const list = MDATA.lasers.filter((x, idx) => GS_SCOPE.gear ? GS_SCOPE.gear.keys.has("lasers-" + idx) : !q || (x.name + " " + x.size + " " + x.mfr + " " + x.shops).toLowerCase().includes(q));
    html += `<h2 style="margin:10px 0 6px">Mining Laser Heads (${list.length})</h2>
    <div class="table-scroll"><table>
      <thead><tr><th>Laser Head</th><th>Size</th><th>Power (W)</th><th>Extract</th><th>Range (Opt/Max)</th><th>Slots</th><th>Modifiers (5.0 LIVE)</th><th>Price &amp; Where to Buy / Craft</th></tr></thead>
      <tbody>${list.map(l => `<tr data-gs-gear="lasers-${MDATA.lasers.indexOf(l)}">
        <td><b>${esc(l.name)}</b>${l.craft ? ' <span class="badge b-easy">Craftable</span>' : ""} ${renderErkulBtn(getErkulComponentLink(l.name, "Mining Laser", null), "Erkul ↗", true)}</td>
        <td><b>${esc(l.size)}</b></td>
        <td>${l.pwrMin != null ? `${l.pwrMin}–<b>${l.pwrMax}</b>` : (l.pwrMax != null ? `<b>${l.pwrMax}</b>` : "—")}</td>
        <td>${l.extract != null ? l.extract : "—"}</td>
        <td>${l.optRange != null ? `${l.optRange}m / ${l.maxRange}m` : "—"}</td>
        <td style="text-align:center">${l.slots}</td>
        <td style="font-size:12px">${fmtModMap(l.mods)}</td>
        <td style="font-size:12px"><b>${esc(l.price)}</b><br><span class="muted">${esc(l.shops)}</span></td>
      </tr>`).join("")}</tbody>
    </table></div>`;
  }

  if (sec === "all" || sec === "modules") {
    const list = MDATA.modules.filter((x, idx) => GS_SCOPE.gear ? GS_SCOPE.gear.keys.has("modules-" + idx) : !q || (x.name + " " + x.kind + " " + x.mfr + " " + x.shops).toLowerCase().includes(q));
    html += `<h2 style="margin:18px 0 6px">Mining Modules — Active &amp; Passive (${list.length})</h2>
    <div class="table-scroll"><table>
      <thead><tr><th>Module</th><th>Type</th><th>Uses / Dur</th><th>Power Mod</th><th>Modifiers (5.0 LIVE)</th><th>Source / Shops</th></tr></thead>
      <tbody>${list.map(m => `<tr data-gs-gear="modules-${MDATA.modules.indexOf(m)}">
        <td><b>${esc(m.name)}</b>${m.craft ? ' <span class="badge b-easy">Craft</span>' : ""}${m.loot ? ' <span class="badge b-med">Loot</span>' : ""} ${renderErkulBtn(getErkulComponentLink(m.name, "Mining Module", null), "Erkul ↗", true)}</td>
        <td>${esc(m.kind)}</td>
        <td>${m.kind === "Active" ? `${m.uses || "—"} uses / ${m.dur || "—"}s` : "Permanent"}</td>
        <td>${m.pwrPct != null ? `<span class="${m.pwrPct > 0 ? "mod-pos" : "mod-neg"}">${m.pwrPct > 0 ? "+" : ""}${m.pwrPct}%</span>` : '<span class="muted">—</span>'}</td>
        <td style="font-size:12px">${fmtModMap(m.mods)}</td>
        <td style="font-size:12px" class="muted">${esc(m.shops)}</td>
      </tr>`).join("")}</tbody>
    </table></div>`;
  }

  if (sec === "all" || sec === "gadgets") {
    const list = MDATA.gadgets.filter((x, idx) => GS_SCOPE.gear ? GS_SCOPE.gear.keys.has("gadgets-" + idx) : !q || (x.name + " " + x.mfr + " " + x.shops).toLowerCase().includes(q));
    html += `<h2 style="margin:18px 0 6px">Handheld EVA Mining Gadgets (${list.length})</h2>
    <p class="muted" style="margin:0 0 8px;font-size:12.5px">Attach 1 gadget per rock on EVA (using more than 1 gadget on a single deposit causes catastrophic explosion).</p>
    <div class="table-scroll"><table>
      <thead><tr><th>Gadget</th><th>Manufacturer</th><th>Modifiers (5.0 LIVE)</th><th>Shops &amp; Crafting</th></tr></thead>
      <tbody>${list.map(g => `<tr data-gs-gear="gadgets-${MDATA.gadgets.indexOf(g)}">
        <td><b>${esc(g.name)}</b>${g.craft ? ' <span class="badge b-easy">Craft</span>' : ""}${g.loot ? ' <span class="badge b-med">Loot</span>' : ""}</td>
        <td>${esc(g.mfr)}</td>
        <td style="font-size:12px">${fmtModMap(g.mods)}</td>
        <td style="font-size:12px" class="muted">${esc(g.shops)}</td>
      </tr>`).join("")}</tbody>
    </table></div>`;
  }

  view.innerHTML = html || '<div class="empty">No mining gear matches your search.</div>';
}

function renderMining() {
  document.querySelectorAll("#mining-tabs .tab").forEach(b => b.classList.toggle("active", b.dataset.mtab === curMiningTab));
  $("mining-ores-wrap").hidden = (curMiningTab !== "ores");
  $("mining-gear-wrap").hidden = (curMiningTab !== "gear");

  if (curMiningTab === "gear") { renderMiningGear(); return; }

  const hlNeeds = getHighlightNeeds();
  const entries = ALL_ITEMS.filter(x => x.source === "mining" && oreMatches(x, hlNeeds));
  const view = $("mining-ores-view");
  if (!entries.length) {
    view.innerHTML = '<div class="empty">No ores or gems match your current filters.</div>';
    return;
  }

  const colSpan = 8;
  const thead = '<tr><th>Ore / Gem</th><th>Systems</th><th>Crafting</th><th>Value (Refined / Unit)</th><th>Keep Q+</th><th>Rock Mods</th><th>Verdict</th><th style="width:42px;text-align:center">List</th></tr>';
  let tbody = "";
  for (const entry of entries) {
    const r = entry.r;
    const isOpen = openDropKeys.has(entry.key);
    const isHl = hlNeeds.has(entry.key);
    const firstTrade = (USED_IN.get(entry.key) || []).find(u => !u.trade.disabledInLive) || (USED_IN.get(entry.key) || [])[0];
    const wHtml = r.w ? (firstTrade ? ` <button type="button" class="w-jump" data-jump-trade="${esc(firstTrade.trade.id)}" title="Jump to Wikelo trade">${WBADGE}</button>` : " " + WBADGE) : "";
    const mCls = "method-" + r.method.replace("/", "-");
    const modShort = (r.apiRes !== null || r.apiInst !== null)
      ? `<span class="muted" style="font-size:11.5px">Res ${r.apiRes != null ? (r.apiRes > 0 ? "+" : "") + r.apiRes + "%" : "—"} · Inst ${r.apiInst != null ? r.apiInst : "—"}</span>`
      : '<span class="muted">—</span>';

    tbody += `<tr class="item-row${isOpen ? " open" : ""}${isHl ? " hl-row" : ""}" data-item-key="${esc(entry.key)}">
      <td><span class="chev">${isOpen ? "▾" : "▸"}</span><span class="r-${esc(r.r)}"><b>${esc(r.n)}</b></span><span class="method-tag ${mCls}">${esc(r.method)}</span>${wHtml}${renderNeedBadge(entry.key, hlNeeds)}</td>
      <td>${renderSysTags(r.sys)}</td>
      <td>${renderCraftIcons(r.cr)}</td>
      <td style="font-size:12.5px">${esc(r.val)}</td>
      <td>${r.q && r.q !== "Any" ? `<b style="color:#f0883e">${esc(r.q)}</b>` : '<span class="muted">Any</span>'}</td>
      <td>${modShort}</td>
      <td style="font-size:12.5px">${renderVerdictBadge(r)}</td>
      <td style="text-align:center">${renderSaveBtn(entry.key, true)}</td>
    </tr>`;
    if (isOpen) tbody += renderOreDetailRow(entry, colSpan);
  }
  view.innerHTML = `<div class="table-scroll"><table><thead>${thead}</thead><tbody>${tbody}</tbody></table></div>`;
}

// ==================== CRAFTING TAB (All 1,721 5.0 LIVE blueprints) ====================
function renderMetaQuickBar() {
  const bar = $("meta-quick-bar");
  if (!bar || bar.dataset.built) return;
  const prom = (CDATA.recipes || []).filter(bp => bp.prom);
  bar.innerHTML = prom.map(bp => {
    const ingTxt = (bp.ings || []).map(i => `${fmtQty(i.q)}${i.u === "SCU" ? " SCU" : "×"} ${esc(i.n)}${i.mq ? " Q" + i.mq + "+" : ""}`).join(" + ");
    const subHtml = bp.n === "Metamaterial Test #188"
      ? '<div class="mc-sub" style="color:#f0883e">⚠ Uses NON-irradiated Valakkar Fang (Apex)</div>'
      : `<div class="mc-sub">Unlocks via ${(bp.m || []).length} Wikelo contract(s)</div>`;
    return `<button type="button" class="meta-card" data-jump-bp="${esc(bp.id)}"><div class="mc-title"><span>${esc(bp.n)}</span><span class="muted" style="font-size:11px">${esc(bp.tl)}</span></div><div class="mc-ing">${ingTxt}</div>${subHtml}</button>`;
  }).join("");
  bar.dataset.built = "1";
}
function bpMatches(bp) {
  if (CF.cat !== "all" && bp.cat !== CF.cat) return false;
  if (CF.sub && bp.sub !== CF.sub) return false;
  if (CF.sz && bp.sz !== CF.sz) return false;
  if (CF.gr && bp.gr !== CF.gr) return false;
  if (CF.cls && bp.cls !== CF.cls) return false;
  if (CF.src && bp.st !== CF.src) return false;
  if (GS_SCOPE.crafting) {
    if (!GS_SCOPE.crafting.keys.has(bp.id)) return false;
  } else if (CF.q && !bp._hay.includes(CF.q)) return false;
  return true;
}
function renderSrcBadge(bp) {
  if (bp.st === "default") return '<span class="src-tag src-default">Default</span>';
  if (bp.st === "game") return `<span class="src-tag src-game">Mission (${(bp.m || []).length})</span>`;
  if (bp.st === "community") return '<span class="src-tag src-community">Community</span>';
  return '<span class="src-tag src-unverified">Unverified</span>';
}
function renderCraftingDetailRow(bp, colSpan) {
  const isHl = ML.bpHighlights.includes(bp.id);
  const goal = getBpGoal(bp.id);
  const ingRows = (bp.ings || []).map(ing => {
    const linked = resolveItemByCraftingName(ing.n);
    const nameHtml = linked ? `<button type="button" class="item-link-btn" data-jump-item="${esc(linked.key)}">${esc(ing.n)}</button>` : esc(ing.n);
    const qPill = ing.mq ? `<span class="q-pill">Q${ing.mq}+</span>` : "";
    const chPill = ing.ch ? ' <span class="var-pill">Choice option</span>' : "";
    const grpHtml = ing.g ? `<span class="muted" style="font-size:11.5px">[${esc(ing.g)}]</span> ` : "";
    const uexGet = renderWhereToGetHtml(ing.n, { scope: "bp-" + bp.id, showLink: true, minQ: ing.mq });
    return `<li style="margin-bottom:6px"><b>${fmtQty(ing.q)}${ing.u === "SCU" ? " SCU" : "×"}</b> ${nameHtml}${qPill}${chPill} ${grpHtml}${uexGet}</li>`;
  }).join("");
  let srcHtml = "";
  if (bp.def) srcHtml += '<div><span class="src-tag src-default">Default</span> Available by default in Alpha 5.0 LIVE (no unlock required).</div>';
  if (bp.m && bp.m.length) {
    srcHtml += '<div style="margin-top:4px"><b>5.0 LIVE Unlocking Missions (game data):</b><ul style="margin:3px 0 0 18px;padding:0;font-size:12.5px">' +
      bp.m.map(m => {
        const cnt = m.c > 1 ? ` <span class="muted">(${m.c} contract variants)</span>` : "";
        const link = m.u ? `<a href="${esc(m.u)}" target="_blank" rel="noopener">${esc(m.t)}</a>` : esc(m.t);
        return `<li>${link}${cnt}</li>`;
      }).join("") + "</ul></div>";
  }
  if (bp.comm) srcHtml += `<div style="margin-top:4px;font-size:12.5px"><span class="src-tag src-community">Community-sourced</span> ${esc(bp.comm)}</div>`;
  if (!bp.def && !(bp.m && bp.m.length) && !bp.comm) {
    srcHtml = '<div><span class="src-tag src-unverified">Source: unverified</span> No unlocking mission or verified community source in 5.0.0-LIVE.13486822 data.</div>';
  }
  const metaParts = [
    `<b>Craft time:</b> ${esc(bp.tl)} (${bp.t}s)`,
    "<b>Station:</b> Item Fabricator (5.0 DataCore does not list per-recipe station tiers)"
  ];
  if (bp.dism) metaParts.push(`<b>Dismantle returns:</b> ${esc(bp.dism)}`);
  const noteHtml = bp.note ? `<div style="margin-top:6px;padding:5px 8px;background:rgba(240,136,62,.12);border:1px solid #f0883e55;border-radius:5px;font-size:12px;color:#f0b429">⚠ ${esc(bp.note)}</div>` : "";
  return `<tr class="detail-row" data-detail-for="${esc(bp.id)}"><td colspan="${colSpan}"><div class="detail-box"><div class="detail-body">
    <div><b>Ingredients (${(bp.ings || []).length}):</b><ul style="margin:4px 0 0 18px;padding:0;font-size:13px;line-height:1.55">${ingRows}</ul></div>
    <div style="margin-top:6px;font-size:12.5px">${metaParts.join(" · ")}</div>
    ${noteHtml}
    <div style="margin-top:8px"><b>How to get blueprint:</b>${srcHtml}</div>
    <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;align-items:center">
      <button type="button" class="btn${isHl ? " hl-on" : ""}" data-toggle-bp-hl="${esc(bp.id)}">${isHl ? "★ Highlighted" : "☆ Highlight ingredients"}</button>
      <button type="button" class="btn${goal ? " primary" : ""}" data-toggle-bp-goal="${esc(bp.id)}">${goal ? "✓ In My List (×" + goal.mult + ")" : "+ Add recipe to My List"}</button>
      ${isErkulCraftingBp(bp) ? renderErkulBtn(getErkulComponentLink(bp.n, bp.sub || bp.cat, bp.id), "Open in Erkul ↗", false) : ""}
      ${bp.u ? `<a class="btn" href="${esc(bp.u)}" target="_blank" rel="noopener" style="text-decoration:none">Game data ↗</a>` : ""}
    </div></div></div></td></tr>`;
}
function getPlannerRecipes() {
  if (PF.custom !== null) return PF.custom;
  return (ML.bpGoals || []).map(g => ({ id: g.id, mult: g.mult || 1, fromMyList: true }));
}
function ensureCustomPlanner() {
  if (PF.custom === null) {
    PF.custom = (ML.bpGoals || []).map(g => ({ id: g.id, mult: g.mult || 1, fromMyList: true }));
  }
}
function renderCraftingPlanner() {
  const tsEl = $("planner-price-ts");
  if (tsEl) tsEl.textContent = "Prices as of " + fmtSnapshotTimestamp(PDATA.fetchedAt) + " (UEX live snapshot)";
  const recipes = getPlannerRecipes();
  const selEl = $("planner-selected");
  if (selEl) {
    if (!recipes.length) {
      selEl.innerHTML = '<div class="empty" style="padding:10px">No recipes selected yet. Add any blueprint below, or add recipe goals to <b>My List</b> and click <b>Load from My List</b>.</div>';
    } else {
      const modeNote = PF.custom === null
        ? '<div class="muted" style="font-size:11.5px;margin-bottom:6px">Synced with <b>My List</b> recipe goals (your tracked <i>have</i> counts are subtracted automatically).</div>'
        : '<div class="muted" style="font-size:11.5px;margin-bottom:6px">Custom planner selection (My List <i>have</i> counts still subtracted for matching goals).</div>';
      selEl.innerHTML = modeNote + recipes.map((item, idx) => {
        const bp = BP_BY_ID.get(item.id);
        if (!bp) return "";
        const erkCompare = isErkulCraftingBp(bp) ? " " + renderErkulBtn(getErkulCompareLink(bp), "Compare in Erkul ↗", true) : "";
        return '<div class="goal-ing"><div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap"><button type="button" class="item-link-btn r-' + esc(bp.r) + '" data-jump-bp="' + esc(bp.id) + '"><b>' + esc(bp.n) + '</b></button> <span class="muted" style="font-size:11.5px">' + esc(bp.cat) + '</span>' + erkCompare + '</div><div class="cnt-ctrl"><button type="button" class="btn" data-pl-mult="' + idx + ':-1">−</button><input type="number" class="num-inp" min="1" max="999" value="' + item.mult + '" data-pl-mult-inp="' + idx + '" aria-label="Multiplier"><button type="button" class="btn" data-pl-mult="' + idx + ':1">+</button><button type="button" class="btn" data-pl-rem="' + idx + '" title="Remove">✕</button></div></div>';
      }).join("");
    }
  }
  const resEl = $("planner-results");
  if (!resEl) return;
  if (!recipes.length) { resEl.innerHTML = ""; return; }
  const agg = new Map();
  for (const item of recipes) {
    const bp = BP_BY_ID.get(item.id);
    if (!bp) continue;
    const mult = Math.max(1, Number(item.mult) || 1);
    const inMl = getBpGoal(bp.id);
    (bp.ings || []).forEach((ing, idx) => {
      const need = ing.q * mult;
      const have = inMl ? Math.min(need, getBpHave(bp, idx)) : 0;
      const rem = Math.max(0, Math.round((need - have) * 100) / 100);
      const key = normName(ing.n);
      if (!agg.has(key)) agg.set(key, { n: ing.n, u: ing.u, need: 0, have: 0, rem: 0, maxMq: 0 });
      const row = agg.get(key);
      row.need = Math.round((row.need + need) * 100) / 100;
      row.have = Math.round((row.have + have) * 100) / 100;
      row.rem = Math.round((row.rem + rem) * 100) / 100;
      if (ing.mq && ing.mq > row.maxMq) row.maxMq = ing.mq;
    });
  }
  const buyable = [], unbuyable = [];
  for (const row of agg.values()) {
    if (row.rem <= 0) continue;
    const rec = getPriceRecord(row.n);
    const allBuys = (rec && rec.b) ? rec.b : [];
    const filtBuys = PF.sys === "all" ? allBuys : allBuys.filter(b => getTerminalInfo(b[0])[2] === PF.sys);
    if (filtBuys.length > 0) buyable.push({ ...row, buys: filtBuys, cheapest: filtBuys[0], unit: rec.u });
    else unbuyable.push({ ...row, soldElsewhere: allBuys.length > 0 });
  }
  let cheapestTotal = 0;
  const cheapestStops = new Set();
  for (const b of buyable) { cheapestTotal += Math.round(b.cheapest[1] * b.rem); cheapestStops.add(b.cheapest[0]); }
  let chosenAssignments = buyable.map(b => ({ ...b, chosen: b.cheapest }));
  let groupedStops = [];
  let activeTotal = cheapestTotal;
  let activeStopCount = cheapestStops.size;
  if (PF.minStops && buyable.length > 0) {
    const uncovered = new Set(buyable.map((_, i) => i));
    const termCovers = new Map();
    buyable.forEach((b, i) => {
      for (const offer of b.buys) {
        const tid = offer[0];
        if (!termCovers.has(tid)) termCovers.set(tid, new Map());
        const m = termCovers.get(tid);
        if (!m.has(i) || offer[1] < m.get(i)[1]) m.set(i, offer);
      }
    });
    const assigned = new Map();
    while (uncovered.size > 0) {
      let bestTid = null, bestCov = 0, bestCost = Infinity;
      for (const [tid, itemMap] of termCovers.entries()) {
        let cov = 0, cost = 0;
        for (const i of uncovered) {
          if (itemMap.has(i)) { cov++; cost += itemMap.get(i)[1] * buyable[i].rem; }
        }
        if (cov > bestCov || (cov === bestCov && cost < bestCost)) { bestTid = tid; bestCov = cov; bestCost = cost; }
      }
      if (bestTid == null) break;
      const itemMap = termCovers.get(bestTid);
      const stopItems = [];
      for (const i of [...uncovered]) {
        if (itemMap.has(i)) { const offer = itemMap.get(i); assigned.set(i, offer); stopItems.push({ ...buyable[i], chosen: offer }); uncovered.delete(i); }
      }
      groupedStops.push({ tid: bestTid, items: stopItems });
    }
    chosenAssignments = buyable.map((b, i) => ({ ...b, chosen: assigned.get(i) || b.cheapest }));
    activeTotal = chosenAssignments.reduce((s, x) => s + Math.round(x.chosen[1] * x.rem), 0);
    activeStopCount = groupedStops.length;
  }
  const diffNote = PF.minStops && activeTotal > cheapestTotal ? "+" + (activeTotal - cheapestTotal).toLocaleString() + " aUEC vs cheapest (" + cheapestStops.size + " stops)" : (PF.minStops ? "Same cost as cheapest!" : "Cheapest per ingredient");
  let html = '<div class="planner-summary"><div class="stat-card"><div class="sc-lbl">Est. Buy Total</div><div class="sc-val" style="color:#56d364">' + fmtAuec(activeTotal) + '</div><div class="sc-sub">' + diffNote + '</div></div><div class="stat-card"><div class="sc-lbl">Terminal Stops</div><div class="sc-val">' + activeStopCount + '</div><div class="sc-sub">' + (PF.sys === "all" ? "All systems" : PF.sys + " only") + '</div></div><div class="stat-card"><div class="sc-lbl">Buyable Parts</div><div class="sc-val">' + buyable.length + '</div><div class="sc-sub">Remaining qty &gt; 0</div></div><div class="stat-card"><div class="sc-lbl">Mine / Loot Only</div><div class="sc-val" style="color:#f0b429">' + unbuyable.length + '</div><div class="sc-sub">Excluded from cost</div></div></div>';
  if (buyable.length) {
    if (PF.minStops) {
      html += '<h3 style="margin:12px 0 6px;font-size:15px">Grouped Shopping Stops (' + groupedStops.length + ')</h3>';
      html += groupedStops.map((st, idx) => {
        const [tName, tLoc, tSys] = getTerminalInfo(st.tid);
        const subTotal = st.items.reduce((s, x) => s + Math.round(x.chosen[1] * x.rem), 0);
        const rowsHtml = st.items.map(it => {
          const linked = resolveItemByCraftingName(it.n);
          const nHtml = linked ? '<button type="button" class="item-link-btn" data-jump-item="' + esc(linked.key) + '">' + esc(it.n) + '</button>' : esc(it.n);
          const qPill = it.maxMq ? ' <span class="q-pill">Q' + it.maxMq + '+</span>' : "";
          const lineTot = Math.round(it.chosen[1] * it.rem);
          const stk = it.chosen[2] ? it.chosen[2].toLocaleString() + " SCU" : "—";
          return "<tr><td>" + nHtml + qPill + "</td><td><b>" + fmtQty(it.rem) + " " + esc(it.u) + "</b></td><td>" + it.chosen[1].toLocaleString() + " aUEC</td><td><b>" + lineTot.toLocaleString() + " aUEC</b></td><td class=\"muted\">" + stk + "</td><td class=\"muted\">" + fmtUexAge(it.chosen[3]) + "</td></tr>";
        }).join("");
        return '<div class="stop-card"><div class="stop-head"><div><b>Stop ' + (idx + 1) + ': ' + esc(tName) + '</b>' + (tLoc ? ' <span class="muted">· ' + esc(tLoc) + '</span>' : "") + ' <span class="sys ' + esc(tSys) + '">' + esc(tSys) + '</span></div><div style="font-weight:700;color:#56d364">' + fmtAuec(subTotal) + '</div></div><div class="table-scroll"><table class="uex-tbl"><thead><tr><th>Ingredient</th><th>Qty Needed</th><th>Unit Price</th><th>Subtotal</th><th>Stock</th><th>Updated</th></tr></thead><tbody>' + rowsHtml + '</tbody></table></div></div>';
      }).join("");
    } else {
      html += '<h3 style="margin:12px 0 6px;font-size:15px">Buyable Ingredients — Cheapest Terminal</h3>';
      const rowsHtml = chosenAssignments.map(it => {
        const [tName, tLoc, tSys] = getTerminalInfo(it.chosen[0]);
        const linked = resolveItemByCraftingName(it.n);
        const nHtml = linked ? '<button type="button" class="item-link-btn" data-jump-item="' + esc(linked.key) + '">' + esc(it.n) + '</button>' : esc(it.n);
        const qPill = it.maxMq ? ' <span class="q-pill">Q' + it.maxMq + '+</span>' : "";
        const lineTot = Math.round(it.chosen[1] * it.rem);
        const stk = it.chosen[2] ? it.chosen[2].toLocaleString() + " SCU · " : "";
        return "<tr><td>" + nHtml + qPill + "</td><td style=\"white-space:nowrap\"><b>" + fmtQty(it.rem) + " " + esc(it.u) + "</b>" + (it.have > 0 ? ' <span class="muted">(have ' + fmtQty(it.have) + ')</span>' : "") + "</td><td><b>" + esc(tName) + "</b>" + (tLoc ? ' <span class="muted">· ' + esc(tLoc) + '</span>' : "") + "</td><td><span class=\"sys " + esc(tSys) + "\">" + esc(tSys) + "</span></td><td style=\"white-space:nowrap\">" + it.chosen[1].toLocaleString() + " aUEC</td><td style=\"white-space:nowrap\"><b>" + lineTot.toLocaleString() + " aUEC</b></td><td class=\"muted\" style=\"white-space:nowrap\">" + stk + fmtUexAge(it.chosen[3]) + "</td></tr>";
      }).join("");
      html += '<div class="table-scroll"><table><thead><tr><th>Ingredient</th><th>Need (Rem.)</th><th>Cheapest Terminal</th><th>System</th><th>Unit Price</th><th>Est. Cost</th><th>Stock · Updated</th></tr></thead><tbody>' + rowsHtml + '</tbody></table></div>';
    }
  } else {
    html += '<div class="empty" style="margin-top:8px">No remaining ingredients are buyable in the selected system filter.</div>';
  }
  if (unbuyable.length) {
    html += '<h3 style="margin:16px 0 6px;font-size:15px;color:#f0b429">Not Sold — Mine / Loot Only (Excluded from aUEC Total)</h3>';
    const uRows = unbuyable.map(it => {
      const linked = resolveItemByCraftingName(it.n);
      const nHtml = linked ? '<button type="button" class="item-link-btn" data-jump-item="' + esc(linked.key) + '">' + esc(it.n) + '</button>' : esc(it.n);
      const qPill = it.maxMq ? ' <span class="q-pill">Q' + it.maxMq + '+</span>' : "";
      const srcHtml = linked ? (linked.source === "mining" ? '<span class="method-tag method-' + esc(linked.r.method) + '">' + esc(linked.r.method) + '</span> ' + esc(linked.r.spawns || "Mining") : "Loot (" + esc(linked.tab) + ") — " + esc(linked.r.where || linked.r.spot || "World loot")) : "Mine / Loot";
      const noteTxt = it.soldElsewhere ? "Not sold in " + PF.sys + " (sold in another system)" : "Not sold at terminals";
      return "<tr><td>" + nHtml + qPill + "</td><td style=\"white-space:nowrap\"><b>" + fmtQty(it.rem) + " " + esc(it.u) + "</b></td><td style=\"font-size:12.5px\">" + srcHtml + "</td><td class=\"muted\" style=\"font-size:12px\">" + noteTxt + "</td></tr>";
    }).join("");
    html += '<div class="table-scroll"><table><thead><tr><th>Ingredient</th><th>Need (Rem.)</th><th>Where to Get</th><th>Note</th></tr></thead><tbody>' + uRows + '</tbody></table></div>';
  }
  resEl.innerHTML = html;
}
// ==================== TRADE TAB (Commodity Table + Route Finder) ====================
function renderTrade() {
  const tsEl = $("trade-price-ts");
  if (tsEl) tsEl.textContent = "Prices as of " + fmtSnapshotTimestamp(TDATA.fetchedAt) + " (UEX live snapshot)";
  document.querySelectorAll("#trade-tabs .tab").forEach(btn => { btn.classList.toggle("active", btn.dataset.ttab === curTradeTab); });
  const commWrap = $("trade-commodities-wrap");
  const routeWrap = $("trade-routes-wrap");
  if (commWrap) commWrap.hidden = curTradeTab !== "commodities";
  if (routeWrap) routeWrap.hidden = curTradeTab !== "routes";
  if (curTradeTab === "commodities") renderTradeCommodities();
  else renderTradeRoutes();
}
function renderTradeCommodities() {
  const comms = TDATA.commodities || [];
  const q = TF.q.toLowerCase();
  const list = comms.filter(c => {
    if (GS_SCOPE.trade) return GS_SCOPE.trade.keys.has("tcomm:" + c.id);
    if (TF.legal === "legal" && c.ill) return false;
    if (TF.legal === "illegal" && !c.ill) return false;
    if (TF.sys !== "all") {
      const hasSys = c.b.some(x => getTerminalInfo(x[0], TDATA)[2] === TF.sys) || c.s.some(x => getTerminalInfo(x[0], TDATA)[2] === TF.sys);
      if (!hasSys) return false;
    }
    if (q) {
      if (c.n.toLowerCase().includes(q) || (c.code || "").toLowerCase().includes(q) || (c.kind || "").toLowerCase().includes(q)) return true;
      const inTerm = c.b.some(x => getTerminalInfo(x[0], TDATA)[0].toLowerCase().includes(q)) || c.s.some(x => getTerminalInfo(x[0], TDATA)[0].toLowerCase().includes(q));
      if (!inTerm) return false;
    }
    return true;
  });
  const enriched = list.map(c => {
    const buys = TF.sys === "all" ? c.b : c.b.filter(x => getTerminalInfo(x[0], TDATA)[2] === TF.sys);
    const sells = TF.sys === "all" ? c.s : c.s.filter(x => getTerminalInfo(x[0], TDATA)[2] === TF.sys);
    const bb = buys.length ? buys[0] : null;
    const bs = sells.length ? sells[0] : null;
    const margin = bb && bs ? bs[1] - bb[1] : null;
    return { c, buys, sells, bb, bs, margin };
  });
  if (TF.sort === "name") enriched.sort((a, b) => a.c.n.localeCompare(b.c.n));
  else if (TF.sort === "sell") enriched.sort((a, b) => (b.bs ? b.bs[1] : -1) - (a.bs ? a.bs[1] : -1));
  else if (TF.sort === "buy") enriched.sort((a, b) => (a.bb ? a.bb[1] : 1e12) - (b.bb ? b.bb[1] : 1e12));
  else enriched.sort((a, b) => (b.margin != null ? b.margin : -1e12) - (a.margin != null ? a.margin : -1e12));
  const stEl = $("trade-comm-status");
  if (stEl) stEl.textContent = "Showing " + enriched.length + " of " + comms.length + " UEX commodities · Click any row to view all buy & sell terminals";
  const view = $("trade-comm-view");
  if (!view) return;
  if (!enriched.length) { view.innerHTML = '<div class="empty">No commodities match your filters.</div>'; return; }
  let tbody = "";
  for (const row of enriched) {
    const { c, buys, sells, bb, bs, margin } = row;
    const dKey = "tcomm:" + c.id;
    const isOpen = openDropKeys.has(dKey);
    let bbHtml = '<span class="muted">Not sold</span>';
    if (bb) { const t = getTerminalInfo(bb[0], TDATA); bbHtml = "<b>" + bb[1].toLocaleString() + "</b> <span class=\"muted\">aUEC</span><div style=\"font-size:11.5px\">" + esc(t[0]) + ' <span class="sys ' + esc(t[2]) + '">' + esc(t[2]) + "</span></div>"; }
    let bsHtml = '<span class="muted">No buyers</span>';
    if (bs) { const t = getTerminalInfo(bs[0], TDATA); bsHtml = "<b>" + bs[1].toLocaleString() + "</b> <span class=\"muted\">aUEC</span><div style=\"font-size:11.5px\">" + esc(t[0]) + ' <span class="sys ' + esc(t[2]) + '">' + esc(t[2]) + "</span></div>"; }
    const mHtml = margin != null ? '<b style="color:' + (margin > 0 ? "#56d364" : "#ff7b72") + '">' + (margin > 0 ? "+" : "") + margin.toLocaleString() + '</b> <span class="muted">/SCU</span>' : '<span class="muted">—</span>';
    const legHtml = c.ill ? '<span class="ill-tag">Illegal</span>' : '<span class="leg-tag">Legal</span>';
    tbody += '<tr class="item-row' + (isOpen ? " open" : "") + '" data-tcomm-key="' + esc(dKey) + '"><td><span class="chev">' + (isOpen ? "▾" : "▸") + "</span><b>" + esc(c.n) + '</b> <span class="muted" style="font-size:11.5px">' + esc(c.kind) + "</span></td><td>" + legHtml + "</td><td>" + bbHtml + "</td><td>" + bsHtml + '</td><td style="white-space:nowrap">' + mHtml + "</td></tr>";
    if (isOpen) {
      const allBuysHtml = buys.length ? renderTerminalTableRows(buys, "buy", "SCU", true, "tcomm-b-" + c.id) : '<div class="uex-none">No terminals sell this commodity in the current filter.</div>';
      const allSellsHtml = sells.length ? renderTerminalTableRows(sells, "sell", "SCU", true, "tcomm-s-" + c.id) : '<div class="uex-none">No terminals buy this commodity in the current filter.</div>';
      tbody += '<tr class="detail-row" data-detail-for="' + esc(dKey) + '"><td colspan="5"><div class="detail-box"><div class="uex-box" style="margin-top:0"><div class="uex-head"><b>Buy Terminals (' + buys.length + ', cheapest first)</b></div>' + allBuysHtml + '</div><div class="uex-box"><div class="uex-head"><b>Sell Terminals (' + sells.length + ', highest first)</b></div>' + allSellsHtml + '</div></div></td></tr>';
    }
  }
  view.innerHTML = '<div class="table-scroll"><table><thead><tr><th>Commodity</th><th>Status</th><th>Best Buy (Cheapest)</th><th>Best Sell (Highest)</th><th>Margin / SCU</th></tr></thead><tbody>' + tbody + '</tbody></table></div>';
}
function renderTradeRoutes() {
  const scu = Math.max(1, Number(RF.scu) || 400);
  const budget = RF.budget !== "" && Number(RF.budget) > 0 ? Number(RF.budget) : Infinity;
  const comms = TDATA.commodities || [];
  const routes = [];
  for (const c of comms) {
    if (RF.legal === "legal" && c.ill) continue;
    if (RF.legal === "illegal" && !c.ill) continue;
    if (!c.b.length || !c.s.length) continue;
    for (const b of c.b) {
      const [bName, bLoc, bSys] = getTerminalInfo(b[0], TDATA);
      if (RF.sys !== "all" && !RF.cross && bSys !== RF.sys) continue;
      for (const s of c.s) {
        if (b[0] === s[0]) continue;
        const pps = s[1] - b[1];
        if (pps <= 0) continue;
        const [sName, sLoc, sSys] = getTerminalInfo(s[0], TDATA);
        if (!RF.cross && bSys !== sSys) continue;
        if (RF.sys !== "all") {
          if (!RF.cross && sSys !== RF.sys) continue;
          if (RF.cross && bSys !== RF.sys && sSys !== RF.sys) continue;
        }
        let load = scu;
        const capReasons = [];
        if (isFinite(budget)) {
          const maxByBudget = Math.floor(budget / b[1]);
          if (maxByBudget < load) { load = maxByBudget; capReasons.push("budget"); }
        }
        if (b[2] != null && b[2] > 0 && b[2] < load) { load = b[2]; capReasons.push("buy stock " + b[2] + " SCU"); }
        if (s[2] != null && s[2] > 0 && s[2] < load) { load = s[2]; capReasons.push("sell demand " + s[2] + " SCU"); }
        if (load <= 0) continue;
        const invest = b[1] * load;
        const totalProfit = pps * load;
        const roi = invest > 0 ? (totalProfit / invest) * 100 : 0;
        routes.push({ key: "rt:" + c.id + ":" + b[0] + ":" + s[0], c, b, s, bName, bLoc, bSys, sName, sLoc, sSys, pps, load, invest, totalProfit, roi, capReasons });
      }
    }
  }
  routes.sort((a, b) => b.totalProfit - a.totalProfit || b.pps - a.pps);
  const top = routes.slice(0, 60);
  const stEl = $("trade-routes-status");
  if (stEl) {
    const budTxt = isFinite(budget) ? ("Budget " + fmtAuec(budget)) : "No budget cap";
    stEl.textContent = "Showing top " + top.length + " of " + routes.length.toLocaleString() + " profitable routes for " + scu.toLocaleString() + " SCU (" + budTxt + ", " + (RF.sys === "all" ? "All systems" : RF.sys) + ", " + (RF.cross ? "cross-system allowed" : "same-system only") + ")";
  }
  const view = $("trade-routes-view");
  if (!view) return;
  if (!top.length) { view.innerHTML = '<div class="empty">No profitable routes match your current cargo, budget, and system filters.</div>'; return; }
  let tbody = "";
  for (const rt of top) {
    const isOpen = openDropKeys.has(rt.key);
    const illBadge = rt.c.ill ? ' <span class="ill-tag">Illegal</span>' : "";
    const capSub = rt.capReasons.length ? '<div class="muted" style="font-size:11px">capped: ' + esc(rt.capReasons.join(", ")) + '</div>' : "";
    tbody += '<tr class="item-row' + (isOpen ? " open" : "") + '" data-troute-key="' + esc(rt.key) + '"><td><span class="chev">' + (isOpen ? "▾" : "▸") + "</span><b>" + esc(rt.c.n) + "</b>" + illBadge + "</td><td><b>" + esc(rt.bName) + '</b> <span class="sys ' + esc(rt.bSys) + '">' + esc(rt.bSys) + '</span><div class="muted" style="font-size:11.5px">' + rt.b[1].toLocaleString() + " aUEC/SCU</div></td><td><b>" + esc(rt.sName) + '</b> <span class="sys ' + esc(rt.sSys) + '">' + esc(rt.sSys) + '</span><div class="muted" style="font-size:11.5px">' + rt.s[1].toLocaleString() + ' aUEC/SCU</div></td><td style="white-space:nowrap"><b>' + rt.load.toLocaleString() + " SCU</b>" + capSub + '</td><td style="white-space:nowrap;color:#56d364"><b>+' + rt.pps.toLocaleString() + '</b></td><td style="white-space:nowrap;color:#56d364"><b>+' + rt.totalProfit.toLocaleString() + ' aUEC</b><div class="muted" style="font-size:11px">ROI ' + rt.roi.toFixed(1) + "%</div></td></tr>";
    if (isOpen) {
      tbody += '<tr class="detail-row" data-detail-for="' + esc(rt.key) + '"><td colspan="6"><div class="detail-box"><div style="font-size:12.5px;line-height:1.6"><b>Buy:</b> ' + esc(rt.bName) + (rt.bLoc ? " (" + esc(rt.bLoc) + ")" : "") + " [" + esc(rt.bSys) + "] @ " + rt.b[1].toLocaleString() + " aUEC/SCU · Stock: " + (rt.b[2] ? rt.b[2].toLocaleString() + " SCU" : "unreported") + " · Updated " + fmtUexAge(rt.b[3]) + "<br><b>Sell:</b> " + esc(rt.sName) + (rt.sLoc ? " (" + esc(rt.sLoc) + ")" : "") + " [" + esc(rt.sSys) + "] @ " + rt.s[1].toLocaleString() + " aUEC/SCU · Demand: " + (rt.s[2] ? rt.s[2].toLocaleString() + " SCU" : "unreported") + " · Updated " + fmtUexAge(rt.s[3]) + "<br><b>Upfront cost:</b> " + fmtAuec(rt.invest) + " · <b>Gross sale:</b> " + fmtAuec(rt.s[1] * rt.load) + ' · <b>Net profit:</b> <span style="color:#56d364;font-weight:700">+' + fmtAuec(rt.totalProfit) + "</span> (" + rt.roi.toFixed(1) + '% ROI)</div><div class="uex-caveat">⚠ Remember: terminal payouts drop as inventory fills. Check Total ÷ SCU at the sell kiosk before confirming.</div></div></td></tr>';
    }
  }
  view.innerHTML = '<div class="table-scroll"><table><thead><tr><th>Commodity</th><th>Buy Terminal</th><th>Sell Terminal</th><th>Load</th><th>Profit / SCU</th><th>Total Profit</th></tr></thead><tbody>' + tbody + '</tbody></table></div>';
}

function renderCrafting() {
  document.querySelectorAll("#crafting-tabs .tab").forEach(btn => { btn.classList.toggle("active", btn.dataset.ctab === curCraftingTab); });
  const bpWrap = $("crafting-blueprints-wrap");
  const plWrap = $("crafting-planner-wrap");
  if (bpWrap) bpWrap.hidden = curCraftingTab !== "blueprints";
  if (plWrap) plWrap.hidden = curCraftingTab !== "planner";
  if (curCraftingTab === "planner") { renderCraftingPlanner(); return; }
  renderMetaQuickBar();
  const list = (CDATA.recipes || []).filter(bpMatches);
  const stEl = $("crafting-status");
  if (stEl) stEl.textContent = `Showing ${Math.min(list.length, craftPageLimit)} of ${list.length} matching blueprints (${CDATA.total || 0} total in 5.0 LIVE).`;
  const view = $("crafting-view");
  if (!view) return;
  if (!list.length) {
    view.innerHTML = '<div class="empty">No crafting blueprints match your current filters.</div>';
    return;
  }
  const colSpan = 6;
  const thead = '<tr><th>Output Item</th><th>Category / Type</th><th>Size · Grade · Class</th><th>Craft Time</th><th>Blueprint Source</th><th style="width:155px;text-align:right">Actions</th></tr>';
  const shown = list.slice(0, craftPageLimit);
  let tbody = "";
  for (const bp of shown) {
    const isOpen = openDropKeys.has(bp.id);
    const isHl = ML.bpHighlights.includes(bp.id);
    const goal = getBpGoal(bp.id);
    const iconHtml = bp.ic && CRAFT_ICONS[bp.ic] ? `<span class="icon r-${esc(bp.r)}" style="margin-right:4px;vertical-align:middle">${CRAFT_ICONS[bp.ic]}</span>` : "";
    const specParts = [bp.sz, bp.gr ? "Grade " + bp.gr : "", bp.cls].filter(Boolean);
    const specHtml = specParts.length ? esc(specParts.join(" · ")) : '<span class="muted">—</span>';
    const promTag = bp.prom ? ' <span class="W" title="Wikelo Metamaterial">W</span>' : "";
    tbody += `<tr class="item-row${isOpen ? " open" : ""}${isHl ? " hl-row" : ""}" data-bp-id="${esc(bp.id)}">
      <td><span class="chev">${isOpen ? "▾" : "▸"}</span>${iconHtml}<span class="r-${esc(bp.r)}"><b>${esc(bp.n)}</b></span>${promTag}</td>
      <td style="font-size:12.5px">${esc(bp.cat)}${bp.sub && bp.sub !== bp.cat ? ` <span class="muted">· ${esc(bp.sub)}</span>` : ""}${isErkulCraftingBp(bp) ? '<div class="erkul-recipe-compare">' + renderErkulBtn(getErkulCompareLink(bp), "Compare in Erkul ↗", true) + '</div>' : ""}</td>
      <td style="font-size:12.5px">${specHtml}</td>
      <td style="font-size:12.5px;white-space:nowrap">${esc(bp.tl)}</td>
      <td>${renderSrcBadge(bp)}</td>
      <td style="text-align:right;white-space:nowrap">
        <button type="button" class="btn${isHl ? " hl-on" : ""}" data-toggle-bp-hl="${esc(bp.id)}" style="padding:2px 6px;font-size:11.5px" title="Highlight ingredients in Loot & Mining">${isHl ? "★" : "☆"}</button>
        <button type="button" class="btn${goal ? " primary" : ""}" data-toggle-bp-goal="${esc(bp.id)}" style="padding:2px 7px;font-size:11.5px">${goal ? "✓ ×" + goal.mult : "+ List"}</button>
      </td></tr>`;
    if (isOpen) tbody += renderCraftingDetailRow(bp, colSpan);
  }
  let pager = "";
  if (list.length > craftPageLimit) {
    const rem = list.length - craftPageLimit;
    pager = `<div class="pager-bar"><span>Showing ${shown.length} of ${list.length} blueprints</span><button type="button" class="btn" data-craft-more="200">Show 200 more</button><button type="button" class="btn" data-craft-more="all">Show all (${rem} more)</button></div>`;
  }
  view.innerHTML = `<div class="table-scroll"><table><thead>${thead}</thead><tbody>${tbody}</tbody></table></div>${pager}`;
}

// ==================== WIKELO TRADES TAB (All 90 trades) ====================
function effortBadge(tier) {
  const cls = { Easy: "b-easy", Medium: "b-med", Hard: "b-hard", Endgame: "b-end" }[tier] || "b-med";
  return `<span class="badge ${cls}">${esc(tier)}</span>`;
}

function populateCatFilter() {
  const sel = $("catFilter");
  if (!sel || sel.dataset.done) return;
  sel.innerHTML = `<option value="">All categories (${WDATA.trades.length})</option>` +
    (WDATA.categories || []).map(c => `<option value="${esc(c)}">${esc(c)} (${WDATA.catCounts?.[c] || 0})</option>`).join("");
  sel.dataset.done = "1";
}

function renderStarred() {
  const sum = $("starredSummary");
  const tbl = $("starredTable");
  if (!sum || !tbl) return;
  if (!WS.stars.length) {
    sum.textContent = "Star any reward below (☆) to add up every item you still need across all your goals.";
    tbl.innerHTML = "";
    return;
  }
  const totals = new Map();
  for (const tid of WS.stars) {
    const tr = W_BY_ID.get(tid);
    if (!tr) continue;
    tr.items.forEach((it, idx) => {
      const have = getHave(tr, idx);
      const rem = Math.max(0, it.qty - have);
      const key = it.item + "|" + it.unit;
      if (!totals.has(key)) totals.set(key, { item: it.item, unit: it.unit, need: 0, have: 0, rem: 0 });
      const rec = totals.get(key);
      rec.need += it.qty;
      rec.have += have;
      rec.rem += rem;
    });
  }
  const rows = [...totals.values()].sort((a, b) => b.rem - a.rem || a.item.localeCompare(b.item));
  sum.innerHTML = `<b>${WS.stars.length} starred goal(s)</b> — ${rows.filter(r => r.rem > 0).length} item(s) still needed:`;
  tbl.innerHTML = `<table><thead><tr><th>Item</th><th>Still Needed</th><th>Have / Total</th></tr></thead><tbody>${
    rows.map(r => {
      const linked = resolveItemByWikeloName(r.item);
      const lbl = linked
        ? `<button type="button" class="item-link-btn" data-jump-item="${esc(linked.key)}">${esc(r.item)}</button>`
        : esc(r.item);
      return `<tr><td>${lbl}</td><td><b>${r.rem} ${esc(r.unit)}</b></td><td class="muted">${r.have} / ${r.need}</td></tr>`;
    }).join("")
  }</tbody></table>`;
}

function renderWikeloMetaBreakdown(tr) {
  const rawTotals = new Map();
  const metaSummary = [];
  for (const it of tr.items || []) {
    const bp = BP_BY_NAME.get((it.item || "").toLowerCase());
    if (!bp || bp.cat !== "Metamaterials") continue;
    metaSummary.push(it.qty + "× " + bp.n.replace("Metamaterial Test ", ""));
    for (const ing of bp.ings || []) {
      const k = ing.n + "|" + ing.u + "|" + (ing.mq || 0);
      if (!rawTotals.has(k)) rawTotals.set(k, { n: ing.n, u: ing.u, mq: ing.mq || 0, q: 0, nonIrrad: bp.n === "Metamaterial Test #188" && ing.n === "Valakkar Fang (Apex)" });
      const rec = rawTotals.get(k);
      rec.q = Math.round((rec.q + ing.q * it.qty) * 100) / 100;
    }
  }
  if (!rawTotals.size) return "";
  const itemsHtml = [...rawTotals.values()].map(r => {
    const linked = resolveItemByCraftingName(r.n);
    const lbl = linked ? `<button type="button" class="item-link-btn" data-jump-item="${esc(linked.key)}">${esc(r.n)}</button>` : esc(r.n);
    const qTag = r.mq ? ` <span class="q-pill">Q${r.mq}+</span>` : "";
    const note = r.nonIrrad ? ' <span style="color:#f0883e;font-size:11px">(non-irradiated)</span>' : "";
    return `<span><b>${fmtQty(r.q)}${r.u === "SCU" ? " SCU" : "×"}</b> ${lbl}${qTag}${note}</span>`;
  }).join("");
  return `<div class="meta-raw-box"><div class="mr-head">⚒ Raw-Material Breakdown (${esc(metaSummary.join(" + "))}):</div><div class="meta-raw-grid">${itemsHtml}</div></div>`;
}

function renderRewards() {
  populateCatFilter();
  const root = $("rewardsRoot");
  if (!root) return;

  const q = ($("wq")?.value || "").trim().toLowerCase();
  const cat = $("catFilter")?.value || "";
  const eff = $("effortFilter")?.value || "";
  const status = $("statusFilter")?.value || "active";
  const showDis = Boolean($("showDisabledChk")?.checked);

  const list = WDATA.trades.filter(tr => {
    if (GS_SCOPE.trades) return GS_SCOPE.trades.keys.has(String(tr.id));
    if (status === "active" && tr.disabledInLive && !showDis) return false;
    if (status === "starred" && !WS.stars.includes(tr.id)) return false;
    if (status === "flagged" && !tr.disabledInLive && !tr.conflictNote) return false;
    if (cat && tr.category !== cat) return false;
    if (eff && tr.effort?.tier !== eff) return false;
    if (q) {
      const hay = (tr.name + " " + tr.contract + " " + tr.what + " " + tr.category + " " + tr.items.map(i => i.item).join(" ")).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const stEl = $("tradeStatus");
  if (stEl) stEl.textContent = `Showing ${list.length} of ${WDATA.trades.length} Wikelo trades (${WDATA.trades.filter(t => !t.disabledInLive).length} active in 5.0 LIVE, ${WDATA.trades.filter(t => t.disabledInLive).length} disabled).`;

  if (!list.length) {
    root.innerHTML = '<div class="empty">No Wikelo trades match your current filters.</div>';
    return;
  }

  root.innerHTML = list.map(tr => {
    const isStarred = WS.stars.includes(tr.id);
    const isHl = ML.highlights.includes(tr.id);
    const isGoal = ML.goals.includes(tr.id);
    const doneItems = tr.items.filter((it, idx) => getHave(tr, idx) >= it.qty).length;
    const pct = tr.items.length ? Math.round((doneItems / tr.items.length) * 100) : 0;

    const ingHtml = tr.items.map((it, idx) => {
      const have = getHave(tr, idx);
      const checked = have >= it.qty;
      const metaBp = BP_BY_NAME.get((it.item || "").toLowerCase());
      const linked = resolveItemByWikeloName(it.item);
      const nameHtml = (metaBp && metaBp.cat === "Metamaterials")
        ? `<button type="button" class="item-link-btn r-legendary" data-jump-bp="${esc(metaBp.id)}" title="Open Crafting recipe"><b>${esc(it.item)}</b> (recipe →)</button>`
        : (linked
          ? `<button type="button" class="item-link-btn" data-jump-item="${esc(linked.key)}">${esc(it.item)}</button>`
          : `<button type="button" class="item-link-btn" data-jump-guide-item="${esc(it.item)}">${esc(it.item)}</button>`);
      return `<div class="ing-row${checked ? " done" : ""}">
        <input type="checkbox" data-wchk="${esc(tr.id)}:${idx}"${checked ? " checked" : ""}>
        <span style="min-width:68px"><b>${it.qty}${esc(it.unit)}</b></span>
        <span style="flex:1">${nameHtml}</span>
      </div>`;
    }).join("");

    return `<article class="card${tr.disabledInLive ? " disabled-card" : ""}${isHl ? " hl-card" : ""}" id="trade-${esc(tr.id)}" data-trade-id="${esc(tr.id)}">
      <div class="card-head">
        <div style="flex:1;min-width:200px">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
            <h3 style="margin:0;font-size:15.5px">${esc(tr.name)}</h3>
            ${effortBadge(tr.effort?.tier || "Medium")}
            <span class="badge">${esc(tr.category)}</span>
            ${tr.disabledInLive ? '<span class="badge b-dis">Disabled in 5.0 LIVE</span>' : ""}
          </div>
          <div class="muted" style="font-size:12px;margin-top:2px">Contract: <b>${esc(tr.contract)}</b> · Rep req: <b>${tr.repRequired}</b> (${esc(tr.repRankName)}) · Rep gain: +${tr.repGained}</div>
          <div style="font-size:12.5px;color:#c9d1d9;margin-top:4px">${esc(tr.what)}</div>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
          ${(tr.category === "Ships" || tr.category === "Ground vehicles") ? renderErkulBtn(getErkulShipLink(tr.id, tr.name, tr.category), "Open in Erkul ↗", false) : ""}
          <button type="button" class="btn${isHl ? " hl-on" : ""}" data-toggle-hl="${esc(tr.id)}" title="Highlight required items in Loot & Mining">${isHl ? "★ Highlighted" : "☆ Highlight"}</button>
          <button type="button" class="btn${isGoal ? " primary" : ""}" data-toggle-goal="${esc(tr.id)}">${isGoal ? "✓ In My List" : "+ My List"}</button>
          <button type="button" class="starbtn${isStarred ? " on" : ""}" data-wstar="${esc(tr.id)}" title="Star in Wikelo shopping list">${isStarred ? "★" : "☆"}</button>
        </div>
      </div>
      ${tr.conflictNote ? `<div class="warn-inline" style="margin-top:6px;font-size:12px;color:#e3b341">⚠ ${esc(tr.conflictNote)}</div>` : ""}
      <div class="prog-bar" style="margin:8px 0"><div class="prog-fill" style="width:${pct}%"></div></div>
      <div class="ing-list">${ingHtml}</div>
      ${renderWikeloMetaBreakdown(tr)}
    </article>`;
  }).join("");
}

// ==================== WIKELO BEGINNER GUIDE (Item Guide + Conflicts) ====================
function isErkulReward(tr) {
  return Boolean(tr && (tr.category === "Ships" || tr.category === "Ground vehicles"));
}

function renderGuideShips() {
  const root = $("guide-ship-rewards");
  if (!root || root.dataset.done) return;
  const ships = WDATA.trades.filter(tr => tr.category === "Ships");
  const ground = WDATA.trades.filter(tr => tr.category === "Ground vehicles");
  const card = tr => '<div class="guide-ship-reward" data-guide-ship="' + esc(tr.id) + '">' +
    '<button type="button" class="item-link-btn" data-jump-trade="' + esc(tr.id) + '" style="text-align:left;overflow-wrap:anywhere"><b>' + esc(tr.name) + '</b></button>' +
    (tr.disabledInLive ? '<span class="badge b-dis">Disabled in 5.0 LIVE</span>' : '') +
    '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:auto">' +
    renderErkulBtn(getErkulShipLink(tr.id, tr.name, tr.category), "Open in Erkul ↗", true) +
    '</div></div>';
  root.innerHTML =
    '<h4 id="guide-ships">Wikelo Ship Rewards (' + ships.length + ')</h4>' +
    '<p class="muted" style="font-size:13px;margin:4px 0 10px">Click a reward name to see the items Wikelo asks for. Click <b>Open in Erkul ↗</b> to view the ship on Erkul, an external ship loadout and comparison site. For rewards not listed individually on Erkul, the button opens that category instead.</p>' +
    '<div class="guide-ship-grid">' + ships.map(card).join("") + '</div>' +
    '<h4>Ground Vehicle Rewards (' + ground.length + ')</h4>' +
    '<div class="guide-ship-grid">' + ground.map(card).join("") + '</div>';
  root.dataset.done = "1";
}

function renderItemGuide() {
  const root = $("itemGuideRoot");
  if (!root) return;
  const q = ($("itemSearch")?.value || "").trim().toLowerCase();
  const entries = Object.entries(WDATA.itemGuide || {}).sort((a, b) => a[0].localeCompare(b[0]));
  const filtered = entries.filter(([name, info]) => {
    if (!q) return true;
    return (name + " " + info.category + " " + info.activity + " " + info.how + " " + info.buy).toLowerCase().includes(q);
  });
  root.innerHTML = filtered.map(([name, info]) => {
    const linked = resolveItemByWikeloName(name);
    return `<div class="box" id="${esc(info.id)}" style="margin-bottom:8px;padding:10px 12px">
      <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:center">
        <div><b>${esc(name)}</b> <span class="badge">${esc(info.category)}</span> <span class="muted" style="font-size:12px">${esc(info.activity)}</span></div>
        ${linked ? `<button type="button" class="btn" data-jump-item="${esc(linked.key)}" style="padding:2px 8px;font-size:11.5px">View in ${linked.source === "mining" ? "Mining" : "Loot"} →</button>` : ""}
      </div>
      <div style="font-size:12.5px;margin-top:5px"><b>How to get:</b> ${esc(info.how)}</div>
      <div style="font-size:12px;margin-top:3px" class="muted"><b>Buyable?</b> ${esc(info.buy)}</div>
    </div>`;
  }).join("") || '<div class="empty">No matching items in Item Guide.</div>';
}

function renderConflicts() {
  const root = $("conflictsRoot");
  if (!root || root.dataset.done) return;
  root.innerHTML = (WDATA.conflicts || []).map(c => `<div style="padding:8px 0;border-bottom:1px solid #30363d;font-size:12.5px">
    <b>${esc(c.reward)}</b> (${esc(c.contract)}) — <span class="badge b-med">${esc(c.type)}</span>${(() => { const tr = WDATA.trades.find(t => isErkulReward(t) && t.name === c.reward && t.contract === c.contract); return tr ? " " + renderErkulBtn(getErkulShipLink(tr.id, tr.name, tr.category), "Open in Erkul ↗", true) : ""; })()}<br>
    <span class="muted">${esc(c.detail)}</span>
  </div>`).join("");
  root.dataset.done = "1";
}

// ==================== MY LIST TAB ====================
function renderMyList() {
  const toggle = $("trackCountsToggle");
  if (toggle) toggle.checked = Boolean(ML.trackCounts);
  const goalsRoot = $("mylist-goals");
  const bpGoalsRoot = $("mylist-bp-goals");
  const totalsWrap = $("mylist-totals-wrap");
  const totalsRoot = $("mylist-totals");
  const combined = new Map();

  if (!ML.goals.length) {
    goalsRoot.innerHTML = '<div class="empty">No Wikelo trade goals yet. Go to <b>Wikelo Trades</b> and click <b>+ My List</b> on any trade.</div>';
  } else {
    goalsRoot.innerHTML = ML.goals.map(tid => {
      const tr = W_BY_ID.get(tid);
      if (!tr) return "";
      let totalNeed = 0, totalHave = 0, doneRows = 0;
      const rowsHtml = tr.items.map((it, idx) => {
        const have = getHave(tr, idx);
        const checked = getGoalCheck(tr, idx);
        totalNeed += it.qty;
        totalHave += Math.min(it.qty, have);
        if (checked) doneRows++;
        const cKey = it.item.toLowerCase() + "|" + it.unit;
        if (!combined.has(cKey)) combined.set(cKey, { item: it.item, unit: it.unit, need: 0, have: 0, mq: 0 });
        const cRec = combined.get(cKey);
        cRec.need = Math.round((cRec.need + it.qty) * 100) / 100;
        cRec.have = Math.round((cRec.have + Math.min(it.qty, have)) * 100) / 100;
        const metaBp = BP_BY_NAME.get((it.item || "").toLowerCase());
        const linked = resolveItemByWikeloName(it.item);
        const lbl = (metaBp && metaBp.cat === "Metamaterials")
          ? `<button type="button" class="item-link-btn r-legendary" data-jump-bp="${esc(metaBp.id)}">${esc(it.item)}</button>`
          : (linked ? `<button type="button" class="item-link-btn" data-jump-item="${esc(linked.key)}">${esc(it.item)}</button>` : esc(it.item));
        if (ML.trackCounts) {
          return `<div class="goal-ing${have >= it.qty ? " done" : ""}"><span style="flex:1">${lbl}</span><div class="cnt-ctrl"><button type="button" class="btn" data-step="${esc(tid)}:${idx}:-1">−</button><input type="number" class="num-inp" min="0" max="${it.qty}" value="${have}" data-num="${esc(tid)}:${idx}"><button type="button" class="btn" data-step="${esc(tid)}:${idx}:1">+</button><span class="muted" style="min-width:58px">/ ${it.qty}${it.unit === "SCU" ? " SCU" : ""}</span></div></div>`;
        } else {
          return `<div class="goal-ing${checked ? " done" : ""}"><input type="checkbox" data-gchk="${esc(tid)}:${idx}"${checked ? " checked" : ""}><span style="min-width:68px"><b>${it.qty}${esc(it.unit)}</b></span><span style="flex:1">${lbl}</span></div>`;
        }
      }).join("");
      const pct = ML.trackCounts ? (totalNeed ? Math.round((totalHave / totalNeed) * 100) : 0) : (tr.items.length ? Math.round((doneRows / tr.items.length) * 100) : 0);
      return `<div class="card" style="margin-bottom:10px"><div class="card-head"><div><h3 style="margin:0;font-size:15.5px"><button type="button" class="item-link-btn" data-jump-trade="${esc(tid)}">${esc(tr.name)}</button></h3><div class="muted" style="font-size:12px">${pct}% complete · ${esc(tr.contract)}</div></div><div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">${isErkulReward(tr) ? renderErkulBtn(getErkulShipLink(tr.id, tr.name, tr.category), "Open in Erkul ↗", true) : ""}<button type="button" class="btn" data-toggle-goal="${esc(tid)}">Remove</button></div></div><div class="prog-bar" style="margin:8px 0"><div class="prog-fill" style="width:${pct}%"></div></div><div>${rowsHtml}</div></div>`;
    }).join("");
  }

  if (bpGoalsRoot) {
    if (!ML.bpGoals.length) {
      bpGoalsRoot.innerHTML = '<div class="empty">No crafting recipe goals yet. Go to <b>Crafting</b> and click <b>+ List</b> on any blueprint.</div>';
    } else {
      bpGoalsRoot.innerHTML = ML.bpGoals.map(g => {
        const bp = BP_BY_ID.get(g.id);
        if (!bp) return "";
        const mult = g.mult || 1;
        let totalNeed = 0, totalHave = 0, doneRows = 0;
        const rowsHtml = (bp.ings || []).map((ing, idx) => {
          const need = Math.round(ing.q * mult * 100) / 100;
          const have = Math.min(need, getBpHave(bp, idx));
          const checked = getBpCheck(bp, idx, need);
          totalNeed += need;
          totalHave += have;
          if (checked) doneRows++;
          const cKey = ing.n.toLowerCase() + "|" + ing.u;
          if (!combined.has(cKey)) combined.set(cKey, { item: ing.n, unit: ing.u, need: 0, have: 0, mq: ing.mq || 0 });
          const cRec = combined.get(cKey);
          cRec.need = Math.round((cRec.need + need) * 100) / 100;
          cRec.have = Math.round((cRec.have + have) * 100) / 100;
          if (ing.mq && (!cRec.mq || ing.mq > cRec.mq)) cRec.mq = ing.mq;
          const linked = resolveItemByCraftingName(ing.n);
          const qPill = ing.mq ? ` <span class="q-pill">Q${ing.mq}+</span>` : "";
          const lbl = (linked ? `<button type="button" class="item-link-btn" data-jump-item="${esc(linked.key)}">${esc(ing.n)}</button>` : esc(ing.n)) + qPill;
          const stepAmt = ing.u === "SCU" && need < 2 ? 0.1 : 1;
          if (ML.trackCounts) {
            return `<div class="goal-ing${have >= need ? " done" : ""}"><span style="flex:1">${lbl}</span><div class="cnt-ctrl"><button type="button" class="btn" data-bp-step="${esc(bp.id)}:${idx}:-${stepAmt}:${need}">−</button><input type="number" class="num-inp" min="0" max="${need}" step="${stepAmt}" value="${fmtQty(have)}" data-bp-num="${esc(bp.id)}:${idx}:${need}"><button type="button" class="btn" data-bp-step="${esc(bp.id)}:${idx}:${stepAmt}:${need}">+</button><span class="muted" style="min-width:66px">/ ${fmtQty(need)}${ing.u === "SCU" ? " SCU" : ""}</span></div></div>`;
          } else {
            return `<div class="goal-ing${checked ? " done" : ""}"><input type="checkbox" data-bp-chk="${esc(bp.id)}:${idx}:${need}"${checked ? " checked" : ""}><span style="min-width:74px"><b>${fmtQty(need)}${ing.u === "SCU" ? " SCU" : "×"}</b></span><span style="flex:1">${lbl}</span></div>`;
          }
        }).join("");
        const pct = ML.trackCounts ? (totalNeed ? Math.round((totalHave / totalNeed) * 100) : 0) : (bp.ings.length ? Math.round((doneRows / bp.ings.length) * 100) : 0);
        return `<div class="card" style="margin-bottom:10px"><div class="card-head"><div><h3 style="margin:0;font-size:15.5px"><button type="button" class="item-link-btn r-${esc(bp.r)}" data-jump-bp="${esc(bp.id)}">⚒ ${esc(bp.n)}</button></h3><div class="muted" style="font-size:12px">${pct}% complete · ${esc(bp.cat)} · ${esc(bp.tl)} each</div></div><div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap"><div class="mult-ctrl" title="Craft quantity multiplier"><span class="muted">Craft ×</span><button type="button" class="btn" data-bp-mult-step="${esc(bp.id)}:-1">−</button><input type="number" min="1" max="999" value="${mult}" data-bp-mult="${esc(bp.id)}" aria-label="Craft multiplier"><button type="button" class="btn" data-bp-mult-step="${esc(bp.id)}:1">+</button></div><button type="button" class="btn" data-toggle-bp-goal="${esc(bp.id)}">Remove</button></div></div><div class="prog-bar" style="margin:8px 0"><div class="prog-fill" style="width:${pct}%"></div></div><div>${rowsHtml}</div></div>`;
      }).join("");
    }
  }

  const cRows = [...combined.values()].sort((a, b) => (b.need - b.have) - (a.need - a.have) || a.item.localeCompare(b.item));
  totalsWrap.hidden = cRows.length === 0;
  if (cRows.length) {
    totalsRoot.innerHTML = `<table><thead><tr><th>Item</th><th>Total Needed</th><th>Have</th><th>Remaining</th></tr></thead><tbody>${cRows.map(r => {
      const linked = resolveItemByCraftingName(r.item) || resolveItemByWikeloName(r.item);
      const qTag = r.mq ? ` <span class="q-pill">Q${r.mq}+</span>` : "";
      const lbl = (linked ? `<button type="button" class="item-link-btn" data-jump-item="${esc(linked.key)}">${esc(r.item)}</button>` : esc(r.item)) + qTag;
      const rem = Math.max(0, Math.round((r.need - r.have) * 100) / 100);
      return `<tr><td>${lbl}</td><td>${fmtQty(r.need)} ${esc(r.unit)}</td><td>${fmtQty(r.have)}</td><td><b>${fmtQty(rem)} ${esc(r.unit)}</b></td></tr>`;
    }).join("")}</tbody></table>`;
  }

  // 2. Saved Erkul Builds
  renderErkulBuilds();

  // 3. Saved Loot & Mining items grouped by tab
  const itemsRoot = $("mylist-items");
  if (!ML.items.length) {
    itemsRoot.innerHTML = '<div class="empty">No saved items yet. Click ☆ on any row in <b>Loot</b> or <b>Mining</b> to save it here.</div>';
  } else {
    const groups = new Map();
    for (const k of ML.items) {
      const entry = BY_KEY.get(k);
      if (!entry) continue;
      const gName = entry.source === "mining" ? "Mining — Ores & Gems" : ("Loot — " + entry.tab);
      if (!groups.has(gName)) groups.set(gName, []);
      groups.get(gName).push(entry);
    }
    itemsRoot.innerHTML = [...groups.entries()].map(([gName, list]) => `
      <h3 style="margin:12px 0 6px;font-size:14px;color:#8b949e">${esc(gName)} (${list.length})</h3>
      <div class="table-scroll"><table><tbody>${list.map(entry => `<tr>
        <td><button type="button" class="item-link-btn r-${esc(entry.r.r)}" data-jump-item="${esc(entry.key)}"><b>${esc(entry.r.n)}</b></button></td>
        <td>${renderSysTags(entry.r.sys)}</td>
        <td style="font-size:12.5px">${esc(entry.r.val || "—")}</td>
        <td style="font-size:12.5px">${esc(entry.r.ver || "—")}</td>
        <td style="width:80px;text-align:right"><button type="button" class="btn" data-save-item="${esc(entry.key)}" style="padding:2px 8px;font-size:12px">Remove</button></td>
      </tr>`).join("")}</tbody></table></div>
    `).join("");
  }
}

function renderErkulBuilds() {
  const root = $("mylist-erkul-builds");
  const cntEl = $("erkul-builds-count");
  const list = ML.erkulBuilds || [];
  if (cntEl) cntEl.textContent = list.length ? "(" + list.length + ")" : "";
  if (!root) return;
  if (!list.length) {
    root.innerHTML = '<div class="empty" style="padding:10px">No saved Erkul builds yet. Paste an <code>erkul.games</code> share link above to keep your loadouts here.</div>';
    return;
  }
  root.innerHTML = list.map(b => {
    const noteHtml = b.note ? ' <span class="muted" style="font-size:12.5px">— ' + esc(b.note) + "</span>" : "";
    return '<div class="erkul-build-card"><div class="erkul-build-meta"><div><b>' + esc(b.name) + "</b>" + noteHtml + '</div><div class="erkul-build-url">' + esc(b.url) + '</div></div><div class="erkul-build-actions"><a class="btn erkul-btn erkul-btn-sm" href="' + esc(b.url) + '" target="_blank" rel="noopener" title="Open saved build in Erkul">Open ↗</a><button type="button" class="btn erkul-btn-sm" data-eb-copy="' + esc(b.id) + '">Copy link</button><button type="button" class="btn erkul-btn-sm" data-eb-rem="' + esc(b.id) + '">Remove</button></div></div>';
  }).join("");
}

// ==================== ACTIONS & JUMPS ====================
function toggleInlineItem(key) {
  if (openDropKeys.has(key)) openDropKeys.delete(key);
  else openDropKeys.add(key);
  // NEVER push history for dropdown toggle — just update current snapshot in place!
  syncCurrentSnapshot();
  if (curMain === "loot") renderLoot();
  else if (curMain === "mining") renderMining();
  else if (curMain === "crafting") renderCrafting();
}
function jumpToBlueprint(bpId) {
  const bp = BP_BY_ID.get(bpId);
  if (!bp) return;
  if (gsReady) { syncCurrentSnapshot(); gsPendingPrevious = gsCapture(); }
  gsRelease("crafting");
  CF.q = ""; CF.cat = "all"; CF.sub = ""; CF.sz = ""; CF.gr = ""; CF.cls = ""; CF.src = "";
  if ($("cq")) $("cq").value = "";
  ["c-sub-filter", "c-size-filter", "c-grade-filter", "c-class-filter", "c-src-filter"].forEach(id => { if ($(id)) $(id).value = ""; });
  document.querySelectorAll("#crafting-filter-bar .chip").forEach(c => c.classList.toggle("active", c.dataset.v === "all"));
  const idx = (CDATA.recipes || []).indexOf(bp);
  if (idx >= craftPageLimit) craftPageLimit = idx + 50;
  pushView({
    main: "crafting", lTab: curLootTab, mTab: curMiningTab, cTab: "blueprints", tTab: curTradeTab, locFilter: curLocFilter,
    openItems: [bpId], scrollY: 0,
    targetSelector: `tr[data-bp-id="${bpId}"]`
  });
}
function filterCraftingByIngredient(ingName) {
  if (gsReady) { syncCurrentSnapshot(); gsPendingPrevious = gsCapture(); }
  gsRelease("crafting");
  CF.q = (ingName || "").toLowerCase();
  CF.cat = "all"; CF.sub = ""; CF.sz = ""; CF.gr = ""; CF.cls = ""; CF.src = "";
  craftPageLimit = 150;
  if ($("cq")) $("cq").value = ingName || "";
  ["c-sub-filter", "c-size-filter", "c-grade-filter", "c-class-filter", "c-src-filter"].forEach(id => { if ($(id)) $(id).value = ""; });
  document.querySelectorAll("#crafting-filter-bar .chip").forEach(c => c.classList.toggle("active", c.dataset.v === "all"));
  pushView({ main: "crafting", lTab: curLootTab, mTab: curMiningTab, cTab: "blueprints", tTab: curTradeTab, locFilter: curLocFilter, openItems: [], scrollY: 0 });
}

function jumpToItem(key) {
  const entry = BY_KEY.get(key);
  if (!entry) return;
  if (gsReady) { syncCurrentSnapshot(); gsPendingPrevious = gsCapture(); }
  gsRelease(entry.source === "mining" ? "mining" : "loot");
  if (entry.source !== "mining") GS_SCOPE.spots = null;
  if (entry.source === "mining") {
    pushView({
      main: "mining", lTab: curLootTab, mTab: "ores", locFilter: "",
      openItems: [key], scrollY: 0,
      targetSelector: `tr[data-item-key="${key}"]`
    });
  } else {
    let jumpSf = { ...SF };
    if (entry.tab === "Ship Components") {
      if (!shipFilterMatch(entry)) jumpSf = { type: "all", sz: "", gr: "", cls: "" };
      const idx = [...SHIP_ITEMS].sort(compareShipComponents).indexOf(entry);
      if (idx >= lootPageLimit) lootPageLimit = idx + 50;
    }
    pushView({
      main: "loot", lTab: entry.tab, sf: jumpSf, mTab: curMiningTab, locFilter: "",
      openItems: [key], scrollY: 0,
      targetSelector: `tr[data-item-key="${key}"]`
    });
  }
}

function jumpToTrade(tid) {
  const tr = W_BY_ID.get(tid);
  if (!tr) return;
  if (gsReady) { syncCurrentSnapshot(); gsPendingPrevious = gsCapture(); }
  gsRelease("trades");
  // If trade is disabled in LIVE, enable Show Disabled so it is visible
  if (tr.disabledInLive && $("showDisabledChk")) $("showDisabledChk").checked = true;
  if ($("wq")) $("wq").value = "";
  if ($("catFilter")) $("catFilter").value = "";
  if ($("effortFilter")) $("effortFilter").value = "";
  pushView({
    main: "trades", lTab: curLootTab, mTab: curMiningTab, locFilter: curLocFilter,
    openItems: [], scrollY: 0,
    targetSelector: `#trade-${tid}`
  });
}

function resetHome() {
  if (gsReady) syncCurrentSnapshot();
  gsPendingPrevious = gsReady ? gsCapture() : null;
  if (gsReady) gsReleaseAll();
  LF.q = ""; LF.sys.clear(); LF.only = false; LF.w = false; LF.hl = false; LF.rar.clear(); LF.ver.clear(); LF.hideTrash = false;
  lootPageLimit = 150;
  if ($("q")) $("q").value = "";
  document.querySelectorAll("#loot-filter-bar .chip, #loot-verdict-bar .chip").forEach(c => c.classList.remove("active"));
  if ($("hide-trash-btn")) { $("hide-trash-btn").classList.remove("active"); $("hide-trash-btn").setAttribute("aria-pressed", "false"); }
  pushView({ main: "loot", lTab: "Materials", mTab: "ores", cTab: "blueprints", tTab: "commodities", locFilter: "", openItems: [], scrollY: 0, sf: { type: "all", sz: "", gr: "", cls: "" } });
}

// ==================== EVENT WIRING ====================
$("nav-back")?.addEventListener("click", () => travel(-1));
$("nav-home")?.addEventListener("click", resetHome);

document.querySelectorAll(".navbar .navbtn[data-main]").forEach(btn => {
  btn.addEventListener("click", () => {
    const nextMain = btn.dataset.main;
    if (nextMain === curMain) return;
    pushView({ main: nextMain, lTab: curLootTab, mTab: curMiningTab, cTab: curCraftingTab, tTab: curTradeTab, locFilter: curLocFilter, openItems: [], scrollY: 0 });
  });
});

// Loot sub-tabs
$("loot-tabs")?.addEventListener("click", e => {
  const btn = e.target.closest("[data-ltab]");
  if (!btn) return;
  const nextTab = btn.dataset.ltab;
  if (nextTab === curLootTab) return;
  lootPageLimit = 150;
  pushView({ main: "loot", lTab: nextTab, mTab: curMiningTab, locFilter: curLocFilter, openItems: [], scrollY: 0 });
});
$("loot-tab-select")?.addEventListener("change", e => {
  const nextTab = e.target.value;
  if (nextTab === curLootTab) return;
  lootPageLimit = 150;
  pushView({ main: "loot", lTab: nextTab, mTab: curMiningTab, locFilter: curLocFilter, openItems: [], scrollY: 0 });
});

// Ship component type sections follow the same view history as Loot sub-tabs.
bindShipFilterEvents();

// Mining sub-tabs
$("mining-tabs")?.addEventListener("click", e => {
  const btn = e.target.closest("[data-mtab]");
  if (!btn) return;
  const nextTab = btn.dataset.mtab;
  if (nextTab === curMiningTab) return;
  pushView({ main: "mining", lTab: curLootTab, mTab: nextTab, locFilter: curLocFilter, openItems: [], scrollY: 0 });
});

// Loot search (60ms debounce) & filter chips
let lootSearchTimer = null;
$("q")?.addEventListener("input", e => {
  const val = e.target.value.trim().toLowerCase();
  clearTimeout(lootSearchTimer);
  lootSearchTimer = setTimeout(() => {
    LF.q = val;
    lootPageLimit = 150;
    renderLoot();
  }, 60);
});
$("loot-verdict-bar")?.addEventListener("click", e => {
  const chip = e.target.closest("[data-vf]");
  if (chip) {
    const v = chip.dataset.vf;
    if (LF.ver.has(v)) { LF.ver.delete(v); chip.classList.remove("active"); }
    else { LF.ver.add(v); chip.classList.add("active"); }
    lootPageLimit = 150;
    renderLoot();
    return;
  }
  const ht = e.target.closest("#hide-trash-btn");
  if (ht) {
    LF.hideTrash = !LF.hideTrash;
    ht.classList.toggle("active", LF.hideTrash);
    ht.setAttribute("aria-pressed", String(LF.hideTrash));
    lootPageLimit = 150;
    renderLoot();
  }
});
$("loot-filter-bar")?.addEventListener("click", e => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  const f = chip.dataset.f, v = chip.dataset.v;
  if (f === "sys" || f === "rar" || f === "ver") {
    if (LF[f].has(v)) { LF[f].delete(v); chip.classList.remove("active"); }
    else { LF[f].add(v); chip.classList.add("active"); }
  } else {
    LF[f] = !LF[f];
    chip.classList.toggle("active", LF[f]);
  }
  renderLoot();
});

// Mining search & filter chips
$("mq")?.addEventListener("input", e => { MF.q = e.target.value.trim().toLowerCase(); renderMining(); });
$("mining-filter-bar")?.addEventListener("click", e => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  const f = chip.dataset.mf, v = chip.dataset.v;
  if (f === "method" || f === "sys" || f === "rar") {
    if (MF[f].has(v)) { MF[f].delete(v); chip.classList.remove("active"); }
    else { MF[f].add(v); chip.classList.add("active"); }
  } else {
    MF[f] = !MF[f];
    chip.classList.toggle("active", MF[f]);
  }
  renderMining();
});

// Mining Gear search & section chips
$("gq")?.addEventListener("input", e => { GF.q = e.target.value.trim().toLowerCase(); renderMiningGear(); });
$("gear-filter-bar")?.addEventListener("click", e => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  GF.sec = chip.dataset.v;
  document.querySelectorAll("#gear-filter-bar .chip").forEach(c => c.classList.toggle("active", c === chip));
  renderMiningGear();
});

// Crafting search (60ms debounce) & filters
let craftSearchTimer = null;
$("cq")?.addEventListener("input", e => {
  const val = e.target.value.trim().toLowerCase();
  clearTimeout(craftSearchTimer);
  craftSearchTimer = setTimeout(() => { CF.q = val; craftPageLimit = 150; renderCrafting(); }, 60);
});
$("crafting-filter-bar")?.addEventListener("click", e => {
  const chip = e.target.closest(".chip[data-cf]");
  if (!chip) return;
  CF.cat = chip.dataset.v;
  craftPageLimit = 150;
  document.querySelectorAll("#crafting-filter-bar .chip").forEach(c => c.classList.toggle("active", c === chip));
  renderCrafting();
});
[["c-sub-filter","sub"],["c-size-filter","sz"],["c-grade-filter","gr"],["c-class-filter","cls"],["c-src-filter","src"]].forEach(([id, key]) => {
  $(id)?.addEventListener("change", e => { CF[key] = e.target.value; craftPageLimit = 150; renderCrafting(); });
});
$("c-reset-filters")?.addEventListener("click", () => {
  GS_SCOPE.crafting = null;
  CF.q = ""; CF.cat = "all"; CF.sub = ""; CF.sz = ""; CF.gr = ""; CF.cls = ""; CF.src = "";
  craftPageLimit = 150;
  if ($("cq")) $("cq").value = "";
  ["c-sub-filter","c-size-filter","c-grade-filter","c-class-filter","c-src-filter"].forEach(id => { if ($(id)) $(id).value = ""; });
  document.querySelectorAll("#crafting-filter-bar .chip").forEach(c => c.classList.toggle("active", c.dataset.v === "all"));
  renderCrafting();
});

// Wikelo Trades controls
["wq", "catFilter", "effortFilter", "statusFilter", "showDisabledChk"].forEach(id => {
  const el = $(id);
  if (el) el.addEventListener(el.tagName === "INPUT" && el.type === "search" ? "input" : "change", renderRewards);
});
$("itemSearch")?.addEventListener("input", renderItemGuide);

// My List count switch
$("trackCountsToggle")?.addEventListener("change", e => {
  ML.trackCounts = Boolean(e.target.checked);
  saveMyList();
  renderMyList();
});

// Export / Import / Reset modal
let modalMode = "export";
$("btnExport")?.addEventListener("click", () => {
  modalMode = "export";
  $("modalTitle").textContent = "Export Progress (Wikelo + My List)";
  $("modalText").value = JSON.stringify({ wikelo: WS, mylist: ML }, null, 2);
  $("modalAction").textContent = "Copy to Clipboard";
  $("modal").hidden = false;
});
$("btnImport")?.addEventListener("click", () => {
  modalMode = "import";
  $("modalTitle").textContent = "Import Progress JSON";
  $("modalText").value = "";
  $("modalAction").textContent = "Apply Import";
  $("modal").hidden = false;
});
$("btnReset")?.addEventListener("click", () => {
  if (!confirm("Reset all Wikelo checkboxes and starred goals?")) return;
  WS = emptyWikelo();
  saveWikelo();
  renderStarred();
  renderRewards();
});
$("modalClose")?.addEventListener("click", () => { $("modal").hidden = true; });
$("modalAction")?.addEventListener("click", () => {
  if (modalMode === "export") {
    navigator.clipboard?.writeText($("modalText").value).catch(() => {});
    $("modal").hidden = true;
  } else {
    try {
      const parsed = JSON.parse($("modalText").value);
      if (parsed.wikelo) { WS = normalizeWikelo(parsed.wikelo); saveWikelo(); }
      else if (parsed.progress || parsed.stars) { WS = normalizeWikelo(parsed); saveWikelo(); }
      if (parsed.mylist) { ML = normalizeMyList(parsed.mylist); saveMyList(); }
      $("modal").hidden = true;
      applyView(navStack[navIdx], false);
    } catch (e) {
      alert("Invalid JSON: " + e.message);
    }
  }
});

// Erkul Builds form submit
$("erkul-build-form")?.addEventListener("submit", e => {
  e.preventDefault();
  const urlInp = $("eb-url");
  const nameInp = $("eb-name");
  const noteInp = $("eb-note");
  const errEl = $("eb-err");
  const cleanUrl = validateErkulUrl(urlInp?.value || "");
  if (!cleanUrl) {
    if (errEl) {
      errEl.textContent = "Please enter a valid erkul.games URL (for example: https://erkul.games/s/abc123 or https://erkul.games/ship/anvl_liberator).";
      errEl.hidden = false;
    }
    urlInp?.focus();
    return;
  }
  if (errEl) { errEl.hidden = true; errEl.textContent = ""; }
  const rawName = (nameInp?.value || "").trim();
  const defaultName = cleanUrl.replace(/^https?:\/\/(www\.)?erkul\.games\/?/i, "") || "Erkul Build";
  if (!Array.isArray(ML.erkulBuilds)) ML.erkulBuilds = [];
  ML.erkulBuilds.unshift({
    id: "eb-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 6),
    name: (rawName || defaultName).slice(0, 80),
    url: cleanUrl,
    note: (noteInp?.value || "").trim().slice(0, 160),
    addedAt: new Date().toISOString()
  });
  saveMyList();
  updateCounts();
  renderErkulBuilds();
  if (urlInp) urlInp.value = "";
  if (nameInp) nameInp.value = "";
  if (noteInp) noteInp.value = "";
});

// Global delegated click & change handler
document.addEventListener("click", e => {
  const t = e.target;

  // Erkul Builds copy / remove
  const ebCopy = t.closest("[data-eb-copy]");
  if (ebCopy) {
    const b = (ML.erkulBuilds || []).find(x => x.id === ebCopy.dataset.ebCopy);
    if (b) {
      navigator.clipboard?.writeText(b.url).catch(() => {});
      const prev = ebCopy.textContent;
      ebCopy.textContent = "Copied!";
      setTimeout(() => { ebCopy.textContent = prev; }, 1400);
    }
    return;
  }
  const ebRem = t.closest("[data-eb-rem]");
  if (ebRem) {
    const id = ebRem.dataset.ebRem;
    ML.erkulBuilds = (ML.erkulBuilds || []).filter(x => x.id !== id);
    saveMyList();
    updateCounts();
    renderErkulBuilds();
    return;
  }

  // Clear all highlights
  if (t.closest("[data-clear-hl]")) {
    ML.highlights = [];
    ML.bpHighlights = [];
    saveMyList();
    renderHighlightBars();
    if (curMain === "loot") renderLoot();
    else if (curMain === "mining") renderMining();
    else if (curMain === "crafting") renderCrafting();
    else if (curMain === "trades") renderRewards();
    return;
  }
  const unhl = t.closest("[data-unhl]");
  if (unhl) {
    ML.highlights = ML.highlights.filter(id => id !== unhl.dataset.unhl);
    saveMyList();
    renderHighlightBars();
    if (curMain === "loot") renderLoot();
    else if (curMain === "mining") renderMining();
    else if (curMain === "crafting") renderCrafting();
    else if (curMain === "trades") renderRewards();
    return;
  }
  const unhlBp = t.closest("[data-unhl-bp]");
  if (unhlBp) {
    ML.bpHighlights = ML.bpHighlights.filter(id => id !== unhlBp.dataset.unhlBp);
    saveMyList();
    renderHighlightBars();
    if (curMain === "loot") renderLoot();
    else if (curMain === "mining") renderMining();
    else if (curMain === "crafting") renderCrafting();
    else if (curMain === "trades") renderRewards();
    return;
  }
  const jBp = t.closest("[data-jump-bp]");
  if (jBp) { e.stopPropagation(); jumpToBlueprint(jBp.dataset.jumpBp); return; }
  const fCI = t.closest("[data-filter-craft-ing]");
  if (fCI) { e.stopPropagation(); filterCraftingByIngredient(fCI.dataset.filterCraftIng); return; }
  const bpHlBtn = t.closest("[data-toggle-bp-hl]");
  if (bpHlBtn) {
    e.stopPropagation();
    const bpId = bpHlBtn.dataset.toggleBpHl;
    if (ML.bpHighlights.includes(bpId)) ML.bpHighlights = ML.bpHighlights.filter(x => x !== bpId);
    else ML.bpHighlights.push(bpId);
    saveMyList();
    renderHighlightBars();
    if (curMain === "crafting") renderCrafting();
    return;
  }
  const bpGoalBtn = t.closest("[data-toggle-bp-goal]");
  if (bpGoalBtn) {
    e.stopPropagation();
    const bpId = bpGoalBtn.dataset.toggleBpGoal;
    if (getBpGoal(bpId)) ML.bpGoals = ML.bpGoals.filter(g => g.id !== bpId);
    else ML.bpGoals.push({ id: bpId, mult: 1 });
    saveMyList();
    updateCounts();
    renderHighlightBars();
    if (curMain === "crafting") renderCrafting();
    else if (curMain === "mylist") renderMyList();
    return;
  }
  const bpMultStep = t.closest("[data-bp-mult-step]");
  if (bpMultStep) {
    const [bpId, dStr] = bpMultStep.dataset.bpMultStep.split(":");
    const g = getBpGoal(bpId);
    if (g) { setBpMult(bpId, g.mult + Number(dStr)); renderHighlightBars(); renderMyList(); }
    return;
  }
  const bpStep = t.closest("[data-bp-step]");
  if (bpStep) {
    const [bpId, idxStr, dStr, maxStr] = bpStep.dataset.bpStep.split(":");
    const bp = BP_BY_ID.get(bpId);
    if (bp) { const idx = Number(idxStr); setBpHave(bp, idx, getBpHave(bp, idx) + Number(dStr), Number(maxStr)); renderMyList(); }
    return;
  }
  const cMore = t.closest("[data-craft-more]");
  if (cMore) {
    const val = cMore.dataset.craftMore;
    craftPageLimit = val === "all" ? 100000 : craftPageLimit + Number(val);
    renderCrafting();
    return;
  }
  // Clear location filter
  if (t.closest("[data-clear-loc]")) {
    curLocFilter = "";
    syncCurrentSnapshot();
    renderLoot();
    return;
  }
  // Filter loot by location
  const fLoc = t.closest("[data-filter-loc]");
  if (fLoc) {
    gsRelease("loot");
    const loc = fLoc.dataset.filterLoc;
    const nextTab = curLootTab === "Loot Spots" ? "Materials" : curLootTab;
    pushView({ main: "loot", lTab: nextTab, mTab: curMiningTab, locFilter: loc, openItems: [], scrollY: 0 });
    return;
  }
  // Save / remove item in My List
  const saveBtn = t.closest("[data-save-item]");
  if (saveBtn) {
    e.stopPropagation();
    const key = saveBtn.dataset.saveItem;
    if (ML.items.includes(key)) ML.items = ML.items.filter(k => k !== key);
    else ML.items.push(key);
    saveMyList();
    updateCounts();
    if (curMain === "loot") renderLoot();
    else if (curMain === "mining") renderMining();
    else if (curMain === "mylist") renderMyList();
    return;
  }
  // Jump to Wikelo trade
  const jTrade = t.closest("[data-jump-trade]");
  if (jTrade) {
    e.stopPropagation();
    jumpToTrade(jTrade.dataset.jumpTrade);
    return;
  }
  // Jump to Loot/Mining item
  const jItem = t.closest("[data-jump-item]");
  if (jItem) {
    e.stopPropagation();
    jumpToItem(jItem.dataset.jumpItem);
    return;
  }
  // Jump to Wikelo Beginner Guide Item Guide entry
  const jGuide = t.closest("[data-jump-guide-item]");
  if (jGuide) {
    e.stopPropagation();
    const info = WDATA.itemGuide?.[jGuide.dataset.jumpGuideItem];
    if (info) {
      if ($("itemSearch")) $("itemSearch").value = "";
      pushView({ main: "guide", lTab: curLootTab, mTab: curMiningTab, locFilter: curLocFilter, openItems: [], scrollY: 0, targetSelector: "#" + info.id });
    }
    return;
  }
  // Toggle Highlight on trade
  const hlBtn = t.closest("[data-toggle-hl]");
  if (hlBtn) {
    const tid = hlBtn.dataset.toggleHl;
    if (ML.highlights.includes(tid)) ML.highlights = ML.highlights.filter(x => x !== tid);
    else ML.highlights.push(tid);
    saveMyList();
    renderHighlightBars();
    renderRewards();
    return;
  }
  // Toggle Goal in My List
  const goalBtn = t.closest("[data-toggle-goal]");
  if (goalBtn) {
    const tid = goalBtn.dataset.toggleGoal;
    if (ML.goals.includes(tid)) ML.goals = ML.goals.filter(x => x !== tid);
    else ML.goals.push(tid);
    saveMyList();
    updateCounts();
    if (curMain === "trades") renderRewards();
    else if (curMain === "mylist") renderMyList();
    return;
  }
  // Toggle Star in Wikelo Trades
  const wStar = t.closest("[data-wstar]");
  if (wStar) {
    const tid = wStar.dataset.wstar;
    if (WS.stars.includes(tid)) WS.stars = WS.stars.filter(x => x !== tid);
    else WS.stars.push(tid);
    saveWikelo();
    renderStarred();
    renderRewards();
    return;
  }
  // Stepper -/+ in My List
  const stepBtn = t.closest("[data-step]");
  if (stepBtn) {
    const [tid, idxStr, dStr] = stepBtn.dataset.step.split(":");
    const tr = W_BY_ID.get(tid);
    if (tr) {
      const idx = Number(idxStr);
      setHave(tr, idx, getHave(tr, idx) + Number(dStr));
      renderMyList();
    }
    return;
  }
  // Toggle variant group expander (NEVER pushes history)
  const varBtn = t.closest("[data-toggle-group]");
  if (varBtn) {
    e.stopPropagation();
    const gid = varBtn.dataset.toggleGroup;
    if (openVarGroups.has(gid)) openVarGroups.delete(gid);
    else openVarGroups.add(gid);
    renderLoot();
    return;
  }
  // Pagination: Show 200 more / Show all
  const moreBtn = t.closest("[data-show-more]");
  if (moreBtn) {
    const val = moreBtn.dataset.showMore;
    lootPageLimit = val === "all" ? 100000 : lootPageLimit + Number(val);
    renderLoot();
    return;
  }
  // Click on Crafting blueprint row -> toggle inline drop-down (NEVER pushes history)
  const bpRow = t.closest("tr.item-row[data-bp-id]");
  if (bpRow && !t.closest("button,a,input")) {
    toggleInlineItem(bpRow.dataset.bpId);
    return;
  }
  // Click on Loot or Mining item row -> toggle inline drop-down (NEVER pushes history)
  const itemRow = t.closest("tr.item-row[data-item-key]");
  if (itemRow && !t.closest("button,a,input")) {
    toggleInlineItem(itemRow.dataset.itemKey);
    return;
  }
});

document.addEventListener("change", e => {
  const t = e.target;
  if (t.dataset.wchk) {
    const [tid, idxStr] = t.dataset.wchk.split(":");
    const tr = W_BY_ID.get(tid);
    if (tr) {
      setHave(tr, Number(idxStr), t.checked ? tr.items[Number(idxStr)].qty : 0);
      renderStarred();
      renderRewards();
    }
  } else if (t.dataset.gchk) {
    const [tid, idxStr] = t.dataset.gchk.split(":");
    const tr = W_BY_ID.get(tid);
    if (tr) {
      setGoalCheck(tr, Number(idxStr), t.checked);
      renderMyList();
    }
  } else if (t.dataset.num) {
    const [tid, idxStr] = t.dataset.num.split(":");
    const tr = W_BY_ID.get(tid);
    if (tr) { setHave(tr, Number(idxStr), t.value); setTimeout(renderMyList, 0); }
  } else if (t.dataset.bpMult) {
    setBpMult(t.dataset.bpMult, t.value);
    renderHighlightBars();
    setTimeout(renderMyList, 0);
  } else if (t.dataset.bpNum) {
    const [bpId, idxStr, maxStr] = t.dataset.bpNum.split(":");
    const bp = BP_BY_ID.get(bpId);
    if (bp) { setBpHave(bp, Number(idxStr), t.value, Number(maxStr)); setTimeout(renderMyList, 0); }
  } else if (t.dataset.bpChk) {
    const [bpId, idxStr, maxStr] = t.dataset.bpChk.split(":");
    const bp = BP_BY_ID.get(bpId);
    if (bp) { setBpCheck(bp, Number(idxStr), t.checked, Number(maxStr)); renderMyList(); }
  }
});

// Browser/phone back & forward button sync
window.addEventListener("popstate", e => {
  if (e.state && typeof e.state.idx === "number" && navStack[e.state.idx]) {
    if (gsReady && navStack[navIdx]?.gsTrack) {
      navStack[navIdx].filters = gsCapture();
      navStack[navIdx].openItems = [...openDropKeys];
      navStack[navIdx].sf = { ...SF };
      navStack[navIdx].scrollY = window.scrollY || 0;
    }
    navIdx = e.state.idx;
    applyView(navStack[navIdx], true);
  }
});

(function populateVerdictCounts() {
  const counts = {};
  for (const entry of ALL_ITEMS) {
    if (entry.source !== "loot") continue;
    const r = entry.r;
    if (r.vc) counts[r.vc] = (counts[r.vc] || 0) + 1;
    if (r.vc2) counts[r.vc2] = (counts[r.vc2] || 0) + 1;
  }
  document.querySelectorAll("#loot-verdict-bar [data-vf]").forEach(chip => {
    const k = chip.dataset.vf;
    const badge = chip.querySelector(".vbadge");
    if (badge && counts[k] != null) {
      const base = badge.textContent.replace(/\s*\([\d,]+\)$/, "");
      badge.textContent = base + " (" + counts[k].toLocaleString() + ")";
    }
  });
})();

// ==================== CRAFTING PLANNER & TRADE EVENT WIRING ====================
const draftTsEl = $("draft-banner-ts");
if (draftTsEl && PDATA.fetchedAt) draftTsEl.textContent = "UEX snapshot: " + fmtSnapshotTimestamp(PDATA.fetchedAt);
$("crafting-tabs")?.addEventListener("click", e => {
  const btn = e.target.closest("[data-ctab]");
  if (!btn) return;
  const next = btn.dataset.ctab;
  if (next === curCraftingTab) return;
  pushView({ main: "crafting", lTab: curLootTab, mTab: curMiningTab, cTab: next, tTab: curTradeTab, locFilter: curLocFilter, openItems: [], scrollY: 0 });
});
$("btn-open-planner")?.addEventListener("click", () => {
  PF.custom = null;
  pushView({ main: "crafting", lTab: curLootTab, mTab: curMiningTab, cTab: "planner", tTab: curTradeTab, locFilter: curLocFilter, openItems: [], scrollY: 0 });
});
let plSearchTimer = null;
$("planner-add-q")?.addEventListener("input", e => {
  const q = e.target.value.trim().toLowerCase();
  clearTimeout(plSearchTimer);
  plSearchTimer = setTimeout(() => {
    const box = $("planner-picker-results");
    if (!box) return;
    if (!q) { box.hidden = true; box.innerHTML = ""; return; }
    const hits = (CDATA.recipes || []).filter(bp => bp._hay.includes(q)).slice(0, 20);
    if (!hits.length) { box.hidden = false; box.innerHTML = '<div class="picker-item muted">No matching blueprints.</div>'; return; }
    box.hidden = false;
    box.innerHTML = hits.map(bp => '<div class="picker-item"><span><b class="r-' + esc(bp.r) + '">' + esc(bp.n) + '</b> <span class="muted">' + esc(bp.cat) + '</span></span><button type="button" class="btn primary" data-pl-add="' + esc(bp.id) + '" style="padding:2px 8px;font-size:11.5px">+ Add</button></div>').join("");
  }, 60);
});
$("planner-sync-ml")?.addEventListener("click", () => { PF.custom = null; renderCraftingPlanner(); });
$("planner-clear")?.addEventListener("click", () => { PF.custom = []; renderCraftingPlanner(); });
$("planner-min-stops")?.addEventListener("change", e => { PF.minStops = e.target.checked; renderCraftingPlanner(); });
$("planner-filter-bar")?.addEventListener("click", e => {
  const chip = e.target.closest("[data-pf-sys]");
  if (!chip) return;
  PF.sys = chip.dataset.pfSys;
  document.querySelectorAll("#planner-filter-bar [data-pf-sys]").forEach(c => c.classList.toggle("active", c === chip));
  renderCraftingPlanner();
});
$("trade-tabs")?.addEventListener("click", e => {
  const btn = e.target.closest("[data-ttab]");
  if (!btn) return;
  const next = btn.dataset.ttab;
  if (next === curTradeTab) return;
  pushView({ main: "trade", lTab: curLootTab, mTab: curMiningTab, cTab: curCraftingTab, tTab: next, locFilter: curLocFilter, openItems: [], scrollY: 0 });
});
let tradeSearchTimer = null;
$("tq")?.addEventListener("input", e => {
  const val = e.target.value.trim();
  clearTimeout(tradeSearchTimer);
  tradeSearchTimer = setTimeout(() => { TF.q = val; renderTradeCommodities(); }, 60);
});
$("trade-filter-bar")?.addEventListener("click", e => {
  const chip = e.target.closest("[data-tf-sys]");
  if (!chip) return;
  TF.sys = chip.dataset.tfSys;
  document.querySelectorAll("#trade-filter-bar [data-tf-sys]").forEach(c => c.classList.toggle("active", c === chip));
  renderTradeCommodities();
});
$("t-legal-filter")?.addEventListener("change", e => { TF.legal = e.target.value; renderTradeCommodities(); });
$("t-sort")?.addEventListener("change", e => { TF.sort = e.target.value; renderTradeCommodities(); });
$("rf-scu")?.addEventListener("input", e => {
  RF.scu = Math.max(1, Number(e.target.value) || 1);
  document.querySelectorAll("[data-rf-preset]").forEach(b => b.classList.toggle("active", Number(b.dataset.rfPreset) === RF.scu));
  renderTradeRoutes();
});
$("rf-budget")?.addEventListener("input", e => { RF.budget = e.target.value.trim(); renderTradeRoutes(); });
$("rf-cross")?.addEventListener("change", e => { RF.cross = e.target.checked; renderTradeRoutes(); });
$("rf-legal")?.addEventListener("change", e => { RF.legal = e.target.value; renderTradeRoutes(); });
document.addEventListener("click", e => {
  const t = e.target;
  const uexExp = t.closest("[data-uex-expand]");
  if (uexExp) {
    e.stopPropagation();
    const k = uexExp.dataset.uexExpand;
    if (expandedUexKeys.has(k)) expandedUexKeys.delete(k); else expandedUexKeys.add(k);
    if (curMain === "loot") renderLoot();
    else if (curMain === "mining") renderMining();
    else if (curMain === "crafting") renderCrafting();
    else if (curMain === "trade") renderTrade();
    return;
  }
  const plAdd = t.closest("[data-pl-add]");
  if (plAdd) {
    ensureCustomPlanner();
    const bpId = plAdd.dataset.plAdd;
    const mult = Math.max(1, Number($("planner-add-mult")?.value) || 1);
    const existing = PF.custom.find(x => x.id === bpId);
    if (existing) existing.mult += mult; else PF.custom.push({ id: bpId, mult });
    if ($("planner-add-q")) $("planner-add-q").value = "";
    if ($("planner-picker-results")) { $("planner-picker-results").hidden = true; $("planner-picker-results").innerHTML = ""; }
    renderCraftingPlanner();
    return;
  }
  const plMult = t.closest("[data-pl-mult]");
  if (plMult) {
    ensureCustomPlanner();
    const [idxStr, dStr] = plMult.dataset.plMult.split(":");
    const idx = Number(idxStr);
    if (PF.custom[idx]) { PF.custom[idx].mult = Math.max(1, (Number(PF.custom[idx].mult) || 1) + Number(dStr)); renderCraftingPlanner(); }
    return;
  }
  const plRem = t.closest("[data-pl-rem]");
  if (plRem) { ensureCustomPlanner(); PF.custom.splice(Number(plRem.dataset.plRem), 1); renderCraftingPlanner(); return; }
  const rfPre = t.closest("[data-rf-preset]");
  if (rfPre) {
    RF.scu = Number(rfPre.dataset.rfPreset);
    if ($("rf-scu")) $("rf-scu").value = String(RF.scu);
    document.querySelectorAll("[data-rf-preset]").forEach(b => b.classList.toggle("active", b === rfPre));
    renderTradeRoutes();
    return;
  }
  const rfSys = t.closest("[data-rf-sys]");
  if (rfSys) {
    RF.sys = rfSys.dataset.rfSys;
    document.querySelectorAll("[data-rf-sys]").forEach(c => c.classList.toggle("active", c === rfSys));
    renderTradeRoutes();
    return;
  }
  const tcRow = t.closest("tr[data-tcomm-key]");
  if (tcRow && !t.closest("button, a, input")) {
    const k = tcRow.dataset.tcommKey;
    if (openDropKeys.has(k)) openDropKeys.delete(k); else openDropKeys.add(k);
    renderTradeCommodities();
    return;
  }
  const trRow = t.closest("tr[data-troute-key]");
  if (trRow && !t.closest("button, a, input")) {
    const k = trRow.dataset.trouteKey;
    if (openDropKeys.has(k)) openDropKeys.delete(k); else openDropKeys.add(k);
    renderTradeRoutes();
    return;
  }
});
document.addEventListener("change", e => {
  const t = e.target;
  if (t.dataset.plMultInp !== undefined) {
    ensureCustomPlanner();
    const idx = Number(t.dataset.plMultInp);
    if (PF.custom[idx]) { PF.custom[idx].mult = Math.max(1, Number(t.value) || 1); renderCraftingPlanner(); }
  }
});

window.addEventListener("pageshow", e => {
  if (e.persisted && curMain === "loot") {
    renderShipFilters(curLootTab === "Ship Components" ? getHighlightNeeds() : null);
  }
});


// ==================== GLOBAL SEARCH ====================
const gsNorm = s => String(s == null ? "" : s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\p{L}\p{N}]+/gu, "");
const GS_SCOPE = { loot: null, spots: null, mining: null, gear: null, crafting: null, trades: null, trade: null };
function gsCraftPrice(r) {
  const p = PDATA.items?.[normName(r.n)];
  return p && p.src === "item" ? p : null;
}
function gsBest(rows) {
  return rows && rows.length ? rows.reduce((a, b) => Number(b[1]) > Number(a[1]) ? b : a) : null;
}
function renderLootSellCell(r) {
  if (!r.craftOnly) return esc(r.sell || "—");
  const best = gsBest(gsCraftPrice(r)?.s);
  if (!best) return "—";
  return esc(getTerminalInfo(best[0])[0] + " · " + Number(best[1]).toLocaleString() + " aUEC");
}
function renderLootValueCell(r, cross) {
  if (!r.craftOnly) return esc(cross ? (r.val || "unverified") : r.val);
  const buys = gsCraftPrice(r)?.b || [];
  if (buys.length) {
    const low = buys.reduce((a, b) => Number(b[1]) < Number(a[1]) ? b : a);
    return esc("Shop " + Number(low[1]).toLocaleString() + " aUEC");
  }
  return "—";
}
function renderCraftOnlyDetail(r) {
  return (r.craftBps || [r.craftBp]).map(id => BP_BY_ID.get(id)).filter(Boolean).map((bp, i, all) => {
    const ings = (bp.ings || []).map(ing => {
      const linked = resolveItemByCraftingName(ing.n);
      const name = linked ? '<button type="button" class="item-link-btn" data-jump-item="' + esc(linked.key) + '">' + esc(ing.n) + '</button>' : esc(ing.n);
      return '<b>' + esc(fmtQty(ing.q)) + (ing.u === "SCU" ? " SCU" : "×") + '</b> ' + name + (ing.mq ? ' <span class="q-pill">Q' + esc(ing.mq) + '+</span>' : "");
    }).join(" + ");
    let source = "";
    if (bp.def) source = 'Available by default in Alpha 5.0 LIVE.';
    if (bp.m?.length) source += (source ? " " : "") + bp.m.map(m => m.u ? '<a href="' + esc(m.u) + '" target="_blank" rel="noopener">' + esc(m.t) + '</a>' : esc(m.t)).join(", ");
    if (bp.comm) source += (source ? "<br>" : "") + '<span class="src-tag src-community">Community-sourced</span> ' + esc(bp.comm);
    if (!source) source = '<span class="src-tag src-unverified">Source: unverified</span> No unlocking mission or verified community source in 5.0 data.';
    const variant = all.length > 1 ? ' <span class="muted">(recipe ' + (i + 1) + ' of ' + all.length + ')</span>' : "";
    return '<div class="craft-only-detail"><div><b>Crafted from:</b> <button type="button" class="item-link-btn" data-jump-bp="' + esc(bp.id) + '">' + esc(bp.n) + ' recipe →</button>' + variant + ' <span class="muted">· ' + esc(bp.tl || "") + '</span></div><div style="margin-top:4px">' + (ings || "—") + '</div><div style="margin-top:4px"><b>Blueprint source:</b> ' + source + '</div></div>';
  }).join("");
}

const GS_GROUPS = [
  { id: "loot:Ship Components", label: "Loot · Ship Components", tab: "Ship Components", kind: "loot", main: "loot" },
  ...LOOT_TABS.filter(t => t !== "Ship Components" && LDATA.tabs[t]).map(t => ({ id: "loot:" + t, label: "Loot · " + t, tab: t, kind: "loot", main: "loot" })),
  { id: "mining", label: "Mining · Ores & Gems", tab: "Mining", kind: "mining", main: "mining" },
  { id: "gear", label: "Mining · Gear", tab: "Mining Gear", kind: "gear", main: "mining" },
  { id: "crafting", label: "Crafting · Blueprints", tab: "Crafting", kind: "crafting", main: "crafting" },
  { id: "trades", label: "Wikelo Trades", tab: "Wikelo Trades", kind: "trades", main: "trades" },
  { id: "trade", label: "Trade · Commodities", tab: "Trade", kind: "trade", main: "trade" },
  { id: "spots", label: "Loot · Loot Spots", tab: "Loot Spots", kind: "spots", main: "loot" }
];
const GS_GROUP_BY_ID = new Map(GS_GROUPS.map(g => [g.id, g]));
const GS_INDEX = [];
function gsAdd(group, key, name, rarity, meta, extra) {
  GS_INDEX.push({ i: GS_INDEX.length, group, key: String(key), name: String(name || ""), rarity: rarity || "", meta: meta || "", nameKey: gsNorm(name), extraKey: gsNorm((extra || []).filter(v => v != null).join(" | ")) });
}
{
  const group = g => GS_GROUP_BY_ID.get(g);
  // Build one immutable search index from the loaded site data.
  for (const e of ALL_ITEMS) {
    const r = e.r;
    if (e.source === "mining") gsAdd("mining", e.key, r.n, r.r, r.method || "", [r.method]);
    else gsAdd("loot:" + e.tab, e.key, r.n, r.r,
      [r.craftOnly ? "Craft only" : "", e.tab === "Ship Components" ? r.cat : (r.lvl || r.dmg || ""), r.sz].filter(Boolean).join(" · "),
      [r.cat, r.kind, r.lvl, r.slot, r.dmg, r.grade, r.craftOnly ? "Craft only" : "", e._shipType]);
  }
  for (const sec of ["lasers", "modules", "gadgets"]) {
    (MDATA[sec] || []).forEach((g, idx) => {
      const linked = BY_NAME.get(String(g.name).toLowerCase());
      gsAdd("gear", sec + "-" + idx, g.name, linked?.r.r || BP_BY_NAME.get(String(g.name).toLowerCase())?.r || "",
        [sec === "lasers" ? "Laser" : sec === "modules" ? "Module" : "Gadget", g.size].filter(Boolean).join(" · "), [g.mfr, g.kind, g.size]);
    });
  }
  for (const bp of CDATA.recipes || []) {
    gsAdd("crafting", bp.id, bp.n, bp.r, [bp.sub || bp.cat, bp.sz].filter(Boolean).join(" · "),
      [bp.cat, bp.sub, ...(bp.ings || []).map(i => i.n)]);
  }
  for (const tr of WDATA.trades || []) {
    const linked = BY_NAME.get(String(tr.name || "").toLowerCase());
    const bp = BP_BY_NAME.get(String(tr.name || "").toLowerCase());
    const rarity = linked?.r.r || bp?.r || (tr.category === "Ships" || tr.category === "Ground vehicles" ? "legendary" : "");
    gsAdd("trades", tr.id, tr.name, rarity, [tr.category, tr.disabledInLive ? "Disabled" : ""].filter(Boolean).join(" · "),
      [tr.contract, tr.category, ...(tr.items || []).map(i => i.item)]);
  }
  for (const c of TDATA.commodities || []) {
    const linked = resolveItemByCraftingName(c.n);
    gsAdd("trade", "tcomm:" + c.id, c.n, linked?.r.r || "", c.kind || "", [c.code, c.kind]);
  }
  Object.entries(LDATA.spots || {}).forEach(([name, info], idx) => gsAdd("spots", String(idx), name, "", (info.sys || []).join(", "), [info.also]));
  void group;
}

function gsQuery(query) {
  const q = gsNorm(query);
  if (!q) return [];
  const tokens = String(query).trim().split(/\s+/).map(gsNorm).filter(Boolean);
  const buckets = new Map();
  for (const e of GS_INDEX) {
    let score = -1;
    if (e.nameKey === q) score = 0;
    else if (e.nameKey.startsWith(q)) score = 1;
    else if (e.nameKey.includes(q)) score = 2;
    else if (e.extraKey.includes(q)) score = 4;
    else if (tokens.length > 1 && tokens.every(t => e.nameKey.includes(t) || e.extraKey.includes(t))) score = 5;
    if (score < 0) continue;
    if (!buckets.has(e.group)) buckets.set(e.group, []);
    buckets.get(e.group).push({ e, score });
  }
  const out = [];
  GS_GROUPS.forEach((g, order) => {
    const hits = buckets.get(g.id);
    if (!hits) return;
    hits.sort((a, b) => a.score - b.score || a.e.name.length - b.e.name.length || a.e.i - b.e.i);
    out.push({ group: g, hits: hits.map(h => h.e), best: hits[0].score, order });
  });
  // Show exact-name groups first, while keeping nearby item and recipe groups together.
  out.sort((a, b) => Math.min(a.best, 3) - Math.min(b.best, 3) || a.order - b.order);
  return out;
}

function gsCloneFilters(obj) {
  const out = {};
  for (const [k, v] of Object.entries(obj)) out[k] = v instanceof Set ? new Set(v) : v;
  return out;
}
const GS_CONTROL_IDS = ["q", "mq", "gq", "cq", "tq", "wq", "c-sub-filter", "c-size-filter", "c-grade-filter", "c-class-filter", "c-src-filter", "catFilter", "effortFilter", "statusFilter", "t-legal-filter", "t-sort"];
const GS_CHIP_SELECTOR = "#loot-filter-bar .chip, #loot-verdict-bar .chip, #mining-filter-bar .chip, #gear-filter-bar .chip, #crafting-filter-bar .chip, #trade-filter-bar .chip, #hide-trash-btn";
function gsCapture() {
  return {
    LF: gsCloneFilters(LF), MF: gsCloneFilters(MF), GF: { ...GF }, CF: { ...CF }, TF: { ...TF },
    scopes: { ...GS_SCOPE },
    controls: Object.fromEntries(GS_CONTROL_IDS.filter(id => $(id)).map(id => [id, $(id).value])),
    disabled: Boolean($("showDisabledChk")?.checked),
    chips: [...document.querySelectorAll(GS_CHIP_SELECTOR)].map(el => [el.classList.contains("active"), el.getAttribute("aria-pressed")]),
    lootPageLimit, craftPageLimit
  };
}
function gsRestore(s) {
  if (!s) return;
  gsClearTimers();
  Object.assign(LF, gsCloneFilters(s.LF));
  Object.assign(MF, gsCloneFilters(s.MF));
  Object.assign(GF, s.GF);
  Object.assign(CF, s.CF);
  Object.assign(TF, s.TF);
  Object.assign(GS_SCOPE, { loot: null, spots: null, mining: null, gear: null, crafting: null, trades: null, trade: null }, s.scopes);
  for (const [id, value] of Object.entries(s.controls)) if ($(id)) $(id).value = value;
  if ($("showDisabledChk")) $("showDisabledChk").checked = s.disabled;
  [...document.querySelectorAll(GS_CHIP_SELECTOR)].forEach((el, i) => {
    const c = s.chips[i];
    if (!c) return;
    el.classList.toggle("active", c[0]);
    if (c[1] !== null) el.setAttribute("aria-pressed", c[1]);
  });
  lootPageLimit = s.lootPageLimit;
  craftPageLimit = s.craftPageLimit;
}
function gsClearTimers() {
  clearTimeout(lootSearchTimer);
  clearTimeout(craftSearchTimer);
  clearTimeout(tradeSearchTimer);
}
function gsSet(id, value) { if ($(id)) $(id).value = value; }
function gsClearChips(selector) {
  document.querySelectorAll(selector).forEach(c => c.classList.remove("active"));
}
function gsAttr(s) { return String(s).replace(/\\/g, "\\\\").replace(/"/g, '\\"'); }

function gsNavigate(group, entries, query, single) {
  gsClearTimers();
  syncCurrentSnapshot();
  const previousFilters = gsCapture();
  const text = single ? GS_INDEX.find(e => e.group === group.id && e.key === entries[0])?.name || query : query;
  const scope = { keys: new Set(entries), tab: group.kind === "loot" ? group.tab : "", single: Boolean(single) };
  const first = single ? GS_INDEX.find(e => e.group === group.id && e.key === entries[0]) : null;
  const next = {
    main: group.main, lTab: curLootTab, mTab: curMiningTab, cTab: curCraftingTab, tTab: curTradeTab,
    locFilter: "", openItems: [], scrollY: 0, sf: { ...SF }
  };
  if (group.kind === "loot" || group.kind === "spots") {
    LF.q = text.toLowerCase(); LF.sys.clear(); LF.only = false; LF.w = false; LF.hl = false; LF.rar.clear(); LF.ver.clear(); LF.hideTrash = false;
    gsSet("q", text);
    gsClearChips("#loot-filter-bar .chip, #loot-verdict-bar .chip, #hide-trash-btn");
    $("hide-trash-btn")?.setAttribute("aria-pressed", "false");
    lootPageLimit = Math.max(150, entries.length);
    if (group.kind === "loot") {
      GS_SCOPE.loot = scope;
      next.lTab = group.tab;
    } else {
      GS_SCOPE.loot = null;
      GS_SCOPE.spots = scope;
      next.lTab = "Loot Spots";
      const name = Object.keys(LDATA.spots)[Number(entries[0])] || "";
      if (single) next.targetSelector = '#loot-view [data-spot-index="' + gsAttr(entries[0]) + '"]';
      void name;
    }
    if (group.kind === "loot" || group.kind === "spots") {
      if (group.kind === "loot") GS_SCOPE.spots = null;
      next.sf = { type: "all", sz: "", gr: "", cls: "" };
    }
    if (single && group.kind === "loot") {
      next.openItems = [entries[0]];
      next.targetSelector = '#loot-view tr[data-item-key="' + gsAttr(entries[0]) + '"]';
    }
  } else if (group.kind === "mining") {
    MF.q = text.toLowerCase(); MF.method.clear(); MF.sys.clear(); MF.only = false; MF.w = false; MF.hl = false; MF.rar.clear();
    gsSet("mq", text);
    gsClearChips("#mining-filter-bar .chip");
    GS_SCOPE.mining = scope;
    next.mTab = "ores";
    if (single) {
      next.openItems = [entries[0]];
      next.targetSelector = '#mining-ores-view tr[data-item-key="' + gsAttr(entries[0]) + '"]';
    }
  } else if (group.kind === "gear") {
    GF.q = text.toLowerCase(); GF.sec = "all";
    gsSet("gq", text);
    document.querySelectorAll("#gear-filter-bar .chip").forEach(c => c.classList.toggle("active", c.dataset.v === "all"));
    GS_SCOPE.gear = scope;
    next.mTab = "gear";
    if (single) {
      next.openItems = ["gear:" + entries[0]];
      next.targetSelector = '#mining-gear-view tr[data-gs-gear="' + gsAttr(entries[0]) + '"]';
    }
  } else if (group.kind === "crafting") {
    Object.assign(CF, { q: text.toLowerCase(), cat: "all", sub: "", sz: "", gr: "", cls: "", src: "" });
    gsSet("cq", text);
    ["c-sub-filter", "c-size-filter", "c-grade-filter", "c-class-filter", "c-src-filter"].forEach(id => gsSet(id, ""));
    document.querySelectorAll("#crafting-filter-bar .chip").forEach(c => c.classList.toggle("active", c.dataset.v === "all"));
    GS_SCOPE.crafting = scope;
    craftPageLimit = Math.max(150, entries.length);
    next.cTab = "blueprints";
    if (single) {
      next.openItems = [entries[0]];
      next.targetSelector = '#crafting-view tr[data-bp-id="' + gsAttr(entries[0]) + '"]';
    }
  } else if (group.kind === "trades") {
    gsSet("wq", text); gsSet("catFilter", ""); gsSet("effortFilter", "");
    const disabled = (WDATA.trades || []).some(t => scope.keys.has(String(t.id)) && t.disabledInLive);
    gsSet("statusFilter", disabled ? "all" : "active");
    if ($("showDisabledChk")) $("showDisabledChk").checked = disabled;
    GS_SCOPE.trades = scope;
    if (single) next.targetSelector = '#rewardsRoot [data-trade-id="' + gsAttr(entries[0]) + '"]';
  } else if (group.kind === "trade") {
    TF.q = text; TF.sys = "all"; TF.legal = "all";
    gsSet("tq", text); gsSet("t-legal-filter", "all");
    document.querySelectorAll("#trade-filter-bar [data-tf-sys]").forEach(c => c.classList.toggle("active", c.dataset.tfSys === "all"));
    GS_SCOPE.trade = scope;
    next.tTab = "commodities";
    if (single) {
      next.openItems = [entries[0]];
      next.targetSelector = '#trade-comm-view tr[data-tcomm-key="' + gsAttr(entries[0]) + '"]';
    }
  }
  void first;
  if (navStack[navIdx]) navStack[navIdx].gsTrack = true;
  next.gsTrack = true;
  next.previousFilters = previousFilters;
  pushView(next);
  navStack[navIdx].filters = gsCapture();
}

function gsGearDetail(sec, idx, cols) {
  const g = MDATA[sec][idx];
  const key = "gear:" + sec + "-" + idx;
  if (!openDropKeys.has(key)) return "";
  const low = String(g.name).toLowerCase();
  const item = BY_NAME.get(low);
  const bp = BP_BY_NAME.get(low);
  const parts = [];
  if (g.mfr) parts.push("<b>Manufacturer:</b> " + esc(g.mfr));
  if (g.size) parts.push("<b>Size:</b> " + esc(g.size));
  if (g.shops) parts.push("<b>Source / Shops:</b> " + esc(g.shops));
  const links = [];
  if (item) links.push('<button type="button" class="btn" data-jump-item="' + esc(item.key) + '">Open item →</button>');
  if (bp) links.push('<button type="button" class="btn" data-jump-bp="' + esc(bp.id) + '">Open crafting recipe →</button>');
  return '<tr class="detail-row" data-detail-for="' + esc(key) + '"><td colspan="' + cols + '"><div class="detail-box"><div class="detail-body">' + parts.join(" · ") + (links.length ? '<div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap">' + links.join("") + '</div>' : "") + '</div></div></td></tr>';
}

// Clear a global-search filter as soon as the user edits that tab's own search or filters.
function gsReleaseEvent(e) {
  const t = e.target;
  if (!t || !t.closest || t.closest("#global-search")) return;
  const map = [
    ["loot", "#q, #loot-filter-bar, #loot-verdict-bar, #loot-tabs [data-ltab], #loot-tab-select"],
    ["mining", "#mq, #mining-filter-bar"],
    ["gear", "#gq, #gear-filter-bar"],
    ["crafting", "#cq, #crafting-filter-bar, #crafting-sub-bar, #c-reset-filters"],
    ["trades", "#wq"],
    ["trade", "#tq"]
  ];
  for (const [k, sel] of map) {
    const hit = t.closest(sel);
    if (!hit) continue;
    if (e.type === "click" && hit.matches("input, select")) continue;
    if (e.type === "click" && hit.matches("[data-ltab]") && hit.dataset.ltab === curLootTab) continue;
    if (GS_SCOPE[k]) GS_SCOPE[k] = null;
  }
  if (e.type === "input" && t.id === "q" && GS_SCOPE.spots) GS_SCOPE.spots = null;
}
document.addEventListener("input", gsReleaseEvent, true);
document.addEventListener("change", gsReleaseEvent, true);
document.addEventListener("click", gsReleaseEvent, true);

(() => {
  const nav = document.querySelector(".navbar");
  if (!nav) return;
  let root = $("global-search");
  if (!root) {
    root = document.createElement("div");
    root.id = "global-search";
    root.className = "gs";
    nav.appendChild(root);
  }
  root.innerHTML = '<button type="button" class="navbtn gs-toggle" id="gs-toggle" aria-label="Search all tabs" aria-expanded="false" aria-controls="gs-panel"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-4-4"></path></svg></button>' +
    '<div class="gs-field"><input id="gs-input" type="search" placeholder="Search all tabs…" aria-label="Search all tabs" autocomplete="off" spellcheck="false" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="gs-panel" aria-keyshortcuts="Control+K /"><kbd class="gs-kbd" aria-hidden="true">/</kbd></div>' +
    '<button type="button" class="navbtn gs-close" id="gs-close" aria-label="Close search">✕</button>' +
    '<div class="gs-panel" id="gs-panel" role="listbox" aria-label="Search results" hidden></div>';
  const input = $("gs-input"), panel = $("gs-panel"), toggle = $("gs-toggle"), closeBtn = $("gs-close");
  let results = [], active = -1;
  const mobile = window.matchMedia("(max-width: 700px)");

  function position() {
    if (panel.hidden) return;
    const nr = nav.getBoundingClientRect();
    const rr = root.getBoundingClientRect();
    const vw = document.documentElement.clientWidth;
    if (mobile.matches) {
      panel.style.left = "8px";
      panel.style.width = (vw - 16) + "px";
      panel.style.top = Math.max(8, nr.bottom + 4) + "px";
    } else {
      const width = Math.min(460, vw - 16);
      panel.style.width = width + "px";
      panel.style.left = Math.max(8, Math.min(rr.right - width, vw - width - 8)) + "px";
      panel.style.top = (rr.bottom + 6) + "px";
    }
    const top = parseFloat(panel.style.top) || 0;
    panel.style.maxHeight = Math.max(120, window.innerHeight - top - 12) + "px";
  }
  function setActive(i) {
    const buttons = [...panel.querySelectorAll("[data-gs-action]")];
    active = buttons.length ? i : -1;
    buttons.forEach((b, n) => {
      b.classList.toggle("gs-active", n === active);
      b.setAttribute("aria-selected", String(n === active));
    });
    if (active >= 0 && buttons[active]) {
      input.setAttribute("aria-activedescendant", buttons[active].id);
      buttons[active].scrollIntoView({ block: "nearest" });
    } else input.removeAttribute("aria-activedescendant");
  }
  function close(collapse = true) {
    panel.hidden = true;
    input.setAttribute("aria-expanded", "false");
    input.removeAttribute("aria-activedescendant");
    active = -1;
    if (collapse) {
      root.classList.remove("gs-expanded");
      toggle.setAttribute("aria-expanded", "false");
    }
  }
  function draw() {
    root.classList.toggle("gs-has-text", Boolean(input.value));
    const q = input.value.trim();
    if (!gsNorm(q)) {
      results = [];
      panel.innerHTML = "";
      close(false);
      return;
    }
    results = gsQuery(q);
    let html = "";
    let n = 0;
    for (let gi = 0; gi < results.length; gi++) {
      const res = results[gi], g = res.group;
      html += '<div class="gs-group" data-gs-group="' + esc(g.id) + '" role="group" aria-label="' + esc(g.label) + '"><div class="gs-group-label">' + esc(g.label) + ' <span class="muted">(' + res.hits.length.toLocaleString() + ')</span></div>';
      for (const e of res.hits.slice(0, 8)) {
        html += '<button type="button" tabindex="-1" class="gs-result" role="option" aria-selected="false" id="gs-option-' + (n++) + '" data-gs-action="item" data-gs-item="' + e.i + '"><span class="' + (e.rarity ? "r-" + esc(e.rarity) : "") + '"><b>' + esc(e.name) + '</b></span><span class="gs-meta">' + esc(e.meta) + '</span></button>';
      }
      html += '<button type="button" tabindex="-1" class="gs-all" role="option" aria-selected="false" id="gs-option-' + (n++) + '" data-gs-action="all" data-gs-all="' + gi + '">Show all in ' + esc(g.tab) + ' (' + res.hits.length.toLocaleString() + ') →</button></div>';
    }
    panel.innerHTML = html || '<div class="gs-empty">No results across the site for “' + esc(q) + '”.</div>';
    panel.hidden = false;
    input.setAttribute("aria-expanded", "true");
    active = -1;
    input.removeAttribute("aria-activedescendant");
    position();
  }
  function focus() {
    root.classList.add("gs-expanded");
    toggle.setAttribute("aria-expanded", "true");
    input.focus();
    input.select();
    draw();
  }
  function choose(button) {
    const q = input.value.trim();
    if (button.dataset.gsAction === "item") {
      const e = GS_INDEX[Number(button.dataset.gsItem)];
      if (!e) return;
      close(); input.blur();
      gsNavigate(GS_GROUP_BY_ID.get(e.group), [e.key], q, true);
    } else {
      const res = results[Number(button.dataset.gsAll)];
      if (!res) return;
      close(); input.blur();
      gsNavigate(res.group, res.hits.map(e => e.key), q, false);
    }
  }
  input.addEventListener("input", () => { root.classList.add("gs-expanded"); draw(); });
  input.addEventListener("focus", draw);
  input.addEventListener("click", () => { if (panel.hidden) draw(); });
  toggle.addEventListener("click", () => {
    if (root.classList.contains("gs-expanded")) { close(); input.blur(); }
    else focus();
  });
  closeBtn.addEventListener("click", () => { close(); toggle.focus(); });
  panel.addEventListener("mousedown", e => e.preventDefault());
  panel.addEventListener("click", e => {
    const b = e.target.closest("[data-gs-action]");
    if (b) choose(b);
  });
  root.addEventListener("keydown", e => {
    const buttons = [...panel.querySelectorAll("[data-gs-action]")];
    if (e.key === "Escape") {
      e.preventDefault(); e.stopPropagation();
      close(); input.blur();
    } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (panel.hidden) draw();
      const list = [...panel.querySelectorAll("[data-gs-action]")];
      if (!list.length) return;
      setActive(e.key === "ArrowDown" ? (active + 1) % list.length : (active <= 0 ? list.length - 1 : active - 1));
    } else if (e.key === "Enter" && e.target === input) {
      if (!panel.hidden && buttons.length && !e.isComposing) {
        e.preventDefault();
        choose(buttons[active >= 0 ? active : 0]);
      }
    }
  });
  document.addEventListener("keydown", e => {
    const t = e.target;
    const editable = t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName || ""));
    if ((e.ctrlKey || e.metaKey) && !e.altKey && String(e.key).toLowerCase() === "k") {
      e.preventDefault(); focus();
    } else if (e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey && !editable) {
      e.preventDefault(); focus();
    }
  });
  document.addEventListener("click", e => {
    if (!root.contains(e.target)) close();
  });
  root.addEventListener("focusout", e => {
    if (e.relatedTarget && !root.contains(e.relatedTarget)) close();
  });
  window.addEventListener("resize", position);
  window.addEventListener("scroll", position, { passive: true });
  window.addEventListener("popstate", () => close());
})();


function gsRelease(kind) {
  if (!GS_SCOPE[kind]) return;
  syncCurrentSnapshot();
  gsClearTimers();
  GS_SCOPE[kind] = null;
  if (kind === "loot") { LF.q = ""; gsSet("q", ""); }
  else if (kind === "mining") { MF.q = ""; gsSet("mq", ""); }
  else if (kind === "gear") { GF.q = ""; gsSet("gq", ""); }
  else if (kind === "crafting") { CF.q = ""; gsSet("cq", ""); }
  else if (kind === "trades") { gsSet("wq", ""); }
  else if (kind === "trade") { TF.q = ""; gsSet("tq", ""); }
}
function gsReleaseAll() {
  syncCurrentSnapshot();
  for (const k of Object.keys(GS_SCOPE)) gsRelease(k);
}

gsReady = true;
// Init
gsReady = true;
loadMyList();
loadWikelo();
const initHash = (location.hash || "").replace("#", "");
const initMain = MAIN_TABS.includes(initHash) ? initHash : "loot";
navStack = [{ main: initMain, lTab: "Materials", mTab: "ores", cTab: "blueprints", tTab: "commodities", locFilter: "", openItems: [], scrollY: 0 }];
navIdx = 0;
try { history.replaceState({ idx: 0 }, "", "#" + initMain); } catch (e) {}
applyView(navStack[0], false);
})();
