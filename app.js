(function () {
  "use strict";

  // ── Flat Game-Style SVG Icons (no emoji, no glow) ──────────────────────────
  const ICONS = {
    home: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square"><path d="M3 9.5L10 3.5L17 9.5"/><path d="M5.5 8.5V16.5H14.5V8.5"/></svg>',
    back: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square"><path d="M12.5 4.5L7 10L12.5 15.5"/><path d="M7.5 10H16"/></svg>',
    search: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="9" cy="9" r="5.5"/><path d="M13.2 13.2L17 17" stroke-linecap="square"/></svg>',
    loot: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 6.5L10 3L17 6.5V13.5L10 17L3 13.5V6.5Z"/><path d="M3 6.5L10 10L17 6.5M10 10V17"/></svg>',
    ship: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M10 2.5L13 8.5L17.5 13L13 13.5L11.5 17H8.5L7 13.5L2.5 13L7 8.5L10 2.5Z"/></svg>',
    fleet: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M10 3L12.5 8.5L10 10.5L7.5 8.5L10 3Z"/><path d="M4.5 10.5L6.5 14.5L4.5 16L2.5 14.5L4.5 10.5Z"/><path d="M15.5 10.5L17.5 14.5L15.5 16L13.5 14.5L15.5 10.5Z"/></svg>',
    mining: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 16L11.5 8.5"/><path d="M8.5 4.5C11.5 4.5 14.5 6.5 16 9.5L13.5 11C12.5 8.5 10.5 7 8 6.5L8.5 4.5Z"/></svg>',
    craft: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12.5 4.5A3.5 3.5 0 0 0 8 9L4 13L7 16L11 12A3.5 3.5 0 0 0 15.5 7.5L13.2 9.8L10.2 6.8L12.5 4.5Z"/></svg>',
    wikelo: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><polygon points="10,2.5 12.4,7.3 17.5,8 13.7,11.7 14.6,17 10,14.5 5.4,17 6.3,11.7 2.5,8 7.6,7.3"/></svg>',
    guide: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 4.5H9.5C10.5 4.5 11 5 11 6V16C11 15 10.2 14.5 9.2 14.5H4V4.5Z"/><path d="M16 4.5H10.5C9.5 4.5 9 5 9 6V16C9 15 9.8 14.5 10.8 14.5H16V4.5Z"/></svg>',
    trade: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3.5 7H16.5M13.5 4L16.5 7L13.5 10"/><path d="M16.5 13H3.5M6.5 10L3.5 13L6.5 16"/></svg>',
    list: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 5.5H6M8.5 5.5H16.5M4 10H6M8.5 10H16.5M4 14.5H6M8.5 14.5H16.5"/></svg>',
    user: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="10" cy="7" r="3.2"/><path d="M4 16.5C4.8 13.2 7.2 12 10 12C12.8 12 15.2 13.2 16 16.5"/></svg>',
    share: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="14.5" cy="5" r="2"/><circle cx="5.5" cy="10" r="2"/><circle cx="14.5" cy="15" r="2"/><path d="M7.3 9L12.7 6M7.3 11L12.7 14"/></svg>',
    plus: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M10 4V16M4 10H16"/></svg>',
    check: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4.5 10.5L8.2 14.2L15.8 6"/></svg>',
    ext: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M11 4H16V9M16 4L9.5 10.5"/><path d="M14 11.5V16H4V6H8.5"/></svg>',
    chev: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M6.5 8L10 11.5L13.5 8"/></svg>',
    grid: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3.5" y="3.5" width="5" height="5"/><rect x="11.5" y="3.5" width="5" height="5"/><rect x="3.5" y="11.5" width="5" height="5"/><rect x="11.5" y="11.5" width="5" height="5"/></svg>',
    menu: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square"><path d="M3.5 5.5H16.5M3.5 10H16.5M3.5 14.5H16.5"/></svg>',
    sort: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square"><path d="M5 6L8 3L11 6"/><path d="M5 10L8 13L11 10"/></svg>',
    sortAsc: '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 3.5L12.5 10.5H3.5L8 3.5Z"/></svg>',
    sortDesc: '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 12.5L3.5 5.5H12.5L8 12.5Z"/></svg>',
    star: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><polygon points="10,2.5 12.4,7.3 17.5,8 13.7,11.7 14.6,17 10,14.5 5.4,17 6.3,11.7 2.5,8 7.6,7.3"/></svg>',
    starFill: '<svg viewBox="0 0 20 20" fill="currentColor" stroke="currentColor" stroke-width="1.2"><polygon points="10,2.5 12.4,7.3 17.5,8 13.7,11.7 14.6,17 10,14.5 5.4,17 6.3,11.7 2.5,8 7.6,7.3"/></svg>',
    rows: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3.5 5.5H16.5M3.5 10H16.5M3.5 14.5H16.5"/></svg>',
    close: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 5L15 15M15 5L5 15"/></svg>',
    weapon: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 9H15L17 7V11H12L10 14H7L8 11H3V9Z"/></svg>',
    armor: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M10 3L16 5.5V10.5C16 14 13.4 16.4 10 17.5C6.6 16.4 4 14 4 10.5V5.5L10 3Z"/></svg>',
    clothing: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M7 4L10 6L13 4L16.5 6.5L15 10L13.5 9V16.5H6.5V9L5 10L3.5 6.5L7 4Z"/></svg>',
    comp: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="5" y="5" width="10" height="10"/><path d="M8 2V5M12 2V5M8 15V18M12 15V18M2 8H5M2 12H5M15 8H18M15 12H18"/></svg>',
    ore: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><polygon points="10,2.5 16.5,7 14.5,16.5 5.5,16.5 3.5,7"/></svg>',
    consumable: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="6.5" y="4" width="7" height="13" rx="1"/><path d="M8 4V2.5H12V4M8 9.5H12M10 7.5V11.5"/></svg>'
  };

  function ico(name, cls) {
    return '<span class="ico ' + (cls || "") + '">' + (ICONS[name] || ICONS.loot) + "</span>";
  }

  function catIconName(cat) {
    const c = String(cat || "").toLowerCase();
    if (c.includes("weapon")) return "weapon";
    if (c.includes("armor")) return "armor";
    if (c.includes("cloth")) return "clothing";
    if (c.includes("ship") || c.includes("component")) return "comp";
    if (c.includes("material") || c.includes("ore") || c.includes("gem")) return "ore";
    if (c.includes("consum") || c.includes("contra")) return "consumable";
    if (c.includes("wikelo")) return "wikelo";
    return "loot";
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function norm(s) {
    return String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  }

  function fmtNum(n) {
    if (n == null || isNaN(n)) return "—";
    return Number(n).toLocaleString("en-US");
  }

  function fmtCrew(min, max) {
    const a = Number(min || 1), b = Number(max || a);
    const lo = Math.min(a, b), hi = Math.max(a, b);
    return lo === hi ? lo + " crew" : lo + "–" + hi + " crew";
  }

  function fmtAuec(n) {
    if (n == null || isNaN(n) || n <= 0) return "—";
    if (n >= 1e6) return (n / 1e6).toFixed(2).replace(/\.00$/, "") + "M aUEC";
    return fmtNum(Math.round(n)) + " aUEC";
  }

  function verdictClass(vc) {
    if (!vc) return "v-use";
    if (vc.includes("Wikelo")) return "v-wikelo";
    if (vc.includes("Crafting")) return "v-craft";
    if (vc === "Sell") return "v-sell";
    if (vc === "Trash") return "v-trash";
    return "v-use";
  }

  // ── Media & Image Helpers ──────────────────────────────────────────────────
  let MEDIA = window.MEDIA_DATA || { banners: {}, items: {} };
  function rawOreFor(name) {
    return (MEDIA.rawOres && MEDIA.rawOres[norm(name)]) || null;
  }
  function getItemImg(name) {
    const ore = rawOreFor(name);
    if (ore) return ore.url || null;
    const url = MEDIA.items[norm(name)] || null;
    if (url && /Cargo_-_(Metal|Minerals)/i.test(url)) return null;
    return url;
  }
  function oreRarityColor(ore) {
    return { trash:"#9aa3ad", common:"#cbd5e1", uncommon:"#3fb950", rare:"#5b9cf6", epic:"#b978fa", legendary:"#e08a1e" }[ore.rarity] || "#cbd5e1";
  }
  function oreTextOnly(name) {
    const ore = rawOreFor(name);
    return ore ? '<span class="ore-none" data-ore-none="' + esc(name) + '" hidden></span>' : "";
  }
  function decorateOreText(root) {
    if (!root) return;
    root.querySelectorAll("[data-ore-none]:not([data-done])").forEach(mark => {
      mark.setAttribute("data-done", "1");
      const name = mark.getAttribute("data-ore-none");
      const ore = rawOreFor(name);
      const parent = mark.parentElement;
      if (!ore || !parent) return;
      const color = oreRarityColor(ore);
      parent.classList.add("ore-no-thumb");
      const badge = document.createElement("span");
      badge.className = "ore-rarity";
      badge.style.color = color;
      badge.style.borderColor = color;
      badge.textContent = ore.rarity ? ore.rarity.charAt(0).toUpperCase() + ore.rarity.slice(1) : "Mineral";

      let target = null;
      if (parent.classList.contains("item-detail-layout")) {
        target = document.createElement("div");
        target.className = "ore-detail-name";
        target.textContent = name;
        mark.replaceWith(target);
      } else if (parent.classList.contains("trade-ore-image")) {
        target = parent.querySelector(":scope > span:not(.ore-none)");
      } else {
        target = parent.querySelector(".row-name,.mat-name,.mat-dd-hdr strong,.s-title,.plan-title strong");
      }
      if (!target) {
        target = document.createElement("span");
        target.className = "ore-detail-name";
        target.textContent = name;
        mark.replaceWith(target);
      }
      const walker = document.createTreeWalker(target, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        if (node.parentElement && node.parentElement.closest(".tag")) continue;
        if (norm(node.textContent) && node.textContent.trim().toLowerCase().includes(name.trim().toLowerCase())) {
          const span = document.createElement("span");
          span.className = "ore-name-color";
          span.style.color = color;
          span.textContent = node.textContent;
          node.replaceWith(span);
          break;
        }
      }
      badge.dataset.oreRarity = ore.name;
      if (target.parentElement && target.parentElement.classList.contains("mat-dd-hdr")) target.insertAdjacentElement("afterend", badge);
      else target.appendChild(badge);
      // Unknown rarities of additional trade minerals should not imply a known rarity.
      if (ore.unknownRarity) badge.remove();
    });
  }

  window.__scImgErr = function (imgEl) {
    const wrap = imgEl.parentElement;
    if (!wrap) return;
    const oreName = wrap.getAttribute("data-ore-name") || "";
    if (rawOreFor(oreName)) {
      const ore = rawOreFor(oreName);
      const pool = MEDIA.oreImagePool || [];
      if (pool.length && !imgEl.hasAttribute("data-generic-ore")) {
        let h = 2166136261;
        for (const c of ore.name) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
        const idx = (h >>> 0) % pool.length;
        imgEl.setAttribute("data-generic-ore", String(idx + 1));
        imgEl.setAttribute("title", "Representative mining scene");
        imgEl.src = pool[idx].url;
        return;
      }
      const parent = wrap.parentElement;
      wrap.outerHTML = oreTextOnly(oreName);
      decorateOreText(parent ? document.body : null);
      return;
    }
    const fb = wrap.getAttribute("data-fb") || "loot";
    const lbl = wrap.getAttribute("data-lbl") || "";
    wrap.classList.add("is-fallback");
    wrap.innerHTML = lbl ? '<span class="mfg-ph mono">' + esc(lbl) + "</span>" : ico(fb);
  };

  function thumbBox(url, alt, cls, fbIcon, fbLabel) {
    const ore = rawOreFor(alt);
    if (ore) {
      url = ore.url || null;
      if (!url) return oreTextOnly(alt);
    }
    if (url) {
      return '<div class="' + cls + (ore && ore.kind === "icon" ? " ore-game-icon" : "") + '" data-fb="' + esc(fbIcon || "loot") + '" data-lbl="' + esc(fbLabel || "") + '"' + (ore ? ' data-ore-name="' + esc(alt) + '"' : "") + '>' +
        '<img src="' + esc(url) + '" alt="' + esc(alt) + '" ' + (ore && ore.kind === "generic" ? 'title="Representative mining scene" data-generic-ore="' + (ore.poolIndex + 1) + '" ' : '') + 'loading="lazy" decoding="async" onerror="window.__scImgErr(this)">' +
      "</div>";
    }
    return '<div class="' + cls + ' is-fallback">' + (fbLabel ? '<span class="mfg-ph mono">' + esc(fbLabel) + "</span>" : ico(fbIcon || "loot")) + "</div>";
  }

  function secBanner(secKey, title, sub, actionsHtml) {
    const bg = (MEDIA.banners && MEDIA.banners[secKey]) || (secKey === "home" ? HOME_BANNER_FALLBACK : "");
    const style = bg ? ' style="background-image:url(' + esc(bg) + ')"' : "";
    return '<section class="sec-banner"' + style + ">" +
      '<div class="sec-banner-scrim">' +
        '<div class="sec-banner-txt"><h1>' + esc(title) + '</h1><p class="sec-sub">' + esc(sub) + "</p></div>" +
        (actionsHtml ? '<div class="sec-actions">' + actionsHtml + "</div>" : "") +
      "</div>" +
    "</section>";
  }

  const ERKUL_EXCLUDED_ITEMS = new Set([
    "mining modules",
    "cnou pioneer s4 cooler (unnamed in 5.0)",
    "aegs javelin s4 cooler (placeholder in 5.0)"
  ]);
  const ERKUL_EXCLUDED_BPS = new Set(["bp-3c10e4f9", "bp-d7f3ad24"]);

  function erkulItemUrl(name) {
    if (ERKUL_EXCLUDED_ITEMS.has(String(name || "").toLowerCase().trim())) return null;
    const map = (window.ERKUL_MAP && window.ERKUL_MAP.items) || {};
    const cls = map[String(name || "").toLowerCase()];
    return cls ? "https://www.erkul.games/finder?item=" + encodeURIComponent(cls.toLowerCase()) : null;
  }

  function erkulBpUrl(name) {
    if (ERKUL_EXCLUDED_BPS.has(String(name || "").toLowerCase().trim())) return null;
    const map = (window.ERKUL_MAP && window.ERKUL_MAP.bp) || {};
    const cls = map[String(name || "").toLowerCase()];
    return cls ? "https://www.erkul.games/finder?item=" + encodeURIComponent(cls.toLowerCase()) : null;
  }

  function erkulShipUrlForWikelo(trade) {
    if (!trade) return null;
    const sMap = (window.ERKUL_MAP && window.ERKUL_MAP.ships) || {};
    const idKey = String(trade.id || "");
    const nameKey = String(trade.name || "").toLowerCase().trim();
    const cls = sMap[idKey] || sMap[idKey.toLowerCase()] || sMap[nameKey];
    if (cls) return "https://www.erkul.games/ship/" + encodeURIComponent(String(cls).toLowerCase());
    if (SHIPS && SHIPS.length && nameKey) {
      const m = SHIPS.find(s => String(s.name || "").toLowerCase() === nameKey || String(s.full || "").toLowerCase() === nameKey);
      if (m && m.erkul) return m.erkul;
    }
    return null;
  }

  function erkulUrlForItem(name, rawId) {
    const idStr = String(rawId || "");
    const nm = String(name || "").trim();
    if (idStr.startsWith("ship:")) {
      const sh = SHIP_BY_ID[idStr.slice(5)];
      if (sh && sh.erkul) return sh.erkul;
    }
    if (idStr.startsWith("wikelo:")) {
      const tid = idStr.slice(7);
      const t = ((window.WDATA && window.WDATA.trades) || []).find(x => String(x.id) === tid);
      if (t) {
        const su = erkulShipUrlForWikelo(t);
        if (su) return su;
      }
    }
    if (idStr.startsWith("craft:")) {
      const bp = idStr.slice(6);
      const bu = erkulBpUrl(bp);
      if (bu) return bu;
    }
    const iu = erkulItemUrl(nm);
    if (iu) return iu;
    const bu2 = erkulBpUrl(nm);
    if (bu2) return bu2;
    const nl = nm.toLowerCase();
    if (SHIPS && SHIPS.length && nl) {
      const sh2 = SHIPS.find(s => String(s.name || "").toLowerCase() === nl || String(s.full || "").toLowerCase() === nl);
      if (sh2 && sh2.erkul) return sh2.erkul;
    }
    const wt = ((window.WDATA && window.WDATA.trades) || []).find(x => String(x.name || "").toLowerCase() === nl);
    if (wt) {
      const su2 = erkulShipUrlForWikelo(wt);
      if (su2) return su2;
    }
    return null;
  }

  // ── Lazy Data Loader & Dynamic Indexes (#9) ──────────────────────────────
  const STATIC_COUNTS = {
    ships: 307, lootTotal: 4594, craftingTotal: 1721, wikeloTrades: 90, miningOres: 38, tradeCommodities: 128,
    lootTabs: {
      "Materials": 73, "Valuables & Collectibles": 49, "Attachments & Gear": 107,
      "Consumables & Contraband": 141, "Wikelo & Mission": 62, "Weapons": 264,
      "Armor": 1997, "Clothing": 1332, "Ship Components": 569
    }
  };
  const HOME_BANNER_FALLBACK = "https://media.starcitizen.tools/thumb/b/bc/Levski_-_Above_complex.jpg/1280px-Levski_-_Above_complex.jpg.webp?qa5ke";
  const ALL_LOOT_TAB_NAMES = ["Materials", "Valuables & Collectibles", "Attachments & Gear", "Consumables & Contraband", "Wikelo & Mission", "Weapons", "Armor", "Clothing", "Ship Components"];
  const LOOT_TAB_FILE = {
    "Materials": "loot-core", "Valuables & Collectibles": "loot-core", "Attachments & Gear": "loot-core",
    "Consumables & Contraband": "loot-core", "Wikelo & Mission": "loot-core",
    "Weapons": "loot-weapons", "Armor": "loot-armor", "Clothing": "loot-clothing", "Ship Components": "loot-shipcomp"
  };

  function getLazyManifest() {
    if (window.__SC_LAZY_MANIFEST) return window.__SC_LAZY_MANIFEST;
    const el = document.getElementById("sc-lazy-manifest");
    if (el) {
      try { window.__SC_LAZY_MANIFEST = JSON.parse(el.textContent || "{}"); return window.__SC_LAZY_MANIFEST; } catch {}
    }
    return {};
  }

  function isDataLoaded(key) {
    if (key === "ships") return !!(window.SHIPS_DATA && window.SHIPS_DATA.ships);
    if (key === "media") return !!window.MEDIA_DATA;
    if (key === "crafting") return !!(window.CRAFTING_DATA && window.CRAFTING_DATA.recipes);
    if (key === "wikelo") return !!(window.WDATA && window.WDATA.trades);
    if (key === "mining") return !!(window.MINING_DATA && window.MINING_DATA.ores);
    if (key === "trade") return !!(window.TRADE_DATA && window.TRADE_DATA.commodities);
    if (key === "prices") return !!window.PRICE_DATA;
    if (key === "erkul") return !!window.ERKUL_MAP;
    if (key === "loot-core") return !!(window.LOOT_DATA && window.LOOT_DATA.tabs && window.LOOT_DATA.tabs["Materials"]);
    if (key === "loot-weapons") return !!(window.LOOT_DATA && window.LOOT_DATA.tabs && window.LOOT_DATA.tabs["Weapons"]);
    if (key === "loot-armor") return !!(window.LOOT_DATA && window.LOOT_DATA.tabs && window.LOOT_DATA.tabs["Armor"]);
    if (key === "loot-clothing") return !!(window.LOOT_DATA && window.LOOT_DATA.tabs && window.LOOT_DATA.tabs["Clothing"]);
    if (key === "loot-shipcomp") return !!(window.LOOT_DATA && window.LOOT_DATA.tabs && window.LOOT_DATA.tabs["Ship Components"]);
    return true;
  }

  const loadingPromises = {};
  function loadScriptKey(key) {
    if (isDataLoaded(key)) return Promise.resolve();
    if (loadingPromises[key]) return loadingPromises[key];
    const manifest = getLazyManifest();
    const url = manifest[key];
    if (!url) return Promise.resolve();
    const dep = (key.startsWith("loot-") && key !== "loot-core" && !isDataLoaded("loot-core")) ? loadScriptKey("loot-core") : Promise.resolve();
    loadingPromises[key] = dep.then(() => new Promise((resolve) => {
      const sc = document.createElement("script");
      sc.src = url;
      sc.async = true;
      sc.onload = () => { rebuildIndexes(); resolve(); };
      sc.onerror = () => { delete loadingPromises[key]; resolve(); };
      document.head.appendChild(sc);
    }));
    return loadingPromises[key];
  }

  function ensureData(keys) {
    const needed = keys.filter(k => !isDataLoaded(k));
    if (!needed.length) return Promise.resolve(false);
    return Promise.all(needed.map(loadScriptKey)).then(() => { rebuildIndexes(); return true; });
  }

  function viewDataKeys(view, opts) {
    const lt = (opts && opts.lootTab) || (typeof state !== "undefined" ? state.lootTab : "Weapons");
    if (view === "home") return (typeof state !== "undefined" && state.fleet && state.fleet.ships && state.fleet.ships.length) ? ["ships", "media"] : [];
    if (view === "ships") return ["ships", "media", "erkul"];
    if (view === "loot") return ["loot-core", LOOT_TAB_FILE[lt] || "loot-weapons", "media", "erkul", "crafting", "mining", "trade", "prices", "wikelo"];
    if (view === "crafting") return ["crafting", "media", "mining", "trade", "prices", "erkul", "wikelo", "loot-core"];
    if (view === "wikelo") return ["wikelo", "media", "mining", "trade", "prices", "erkul", "loot-core"];
    if (view === "mining") return ["mining", "media", "trade", "prices", "erkul", "wikelo", "loot-core"];
    if (view === "trade") return ["trade", "prices", "media", "mining", "ships"];
    if (view === "guide") return ["wikelo", "media", "erkul", "ships"];
    if (view === "mylist") return ["media", "ships", "erkul", "mining", "trade", "prices", "wikelo", "crafting", "loot-core", "loot-weapons", "loot-armor", "loot-clothing", "loot-shipcomp"];
    if (view === "profile" || view === "fleet" || view === "shared") return ["ships", "media", "wikelo", "crafting", "mining", "trade", "prices", "loot-core"];
    return [];
  }

  function ensureAllData() {
    return ensureData(["media", "ships", "erkul", "mining", "trade", "prices", "wikelo", "loot-core", "loot-weapons", "loot-armor", "loot-clothing", "loot-shipcomp", "crafting"]);
  }

  let LOOT_TABS = ALL_LOOT_TAB_NAMES.slice();
  let TOTAL_LOOT = STATIC_COUNTS.lootTotal;
  let SHIPS = [];
  let SHIP_BY_ID = {};
  let ROLE_COUNTS = {};
  let ALL_ROLES = [];
  const SIZE_ORDER = ["Snub", "Small", "Medium", "Large", "Capital", "Vehicle"];
  let ORE_BY_NORM = {};
  let LOOT_BY_NORM = {};
  let TRADE_BY_NORM = {};
  let WGUIDE_BY_NORM = {};
  let RECIPES_BY_ING = {};
  let RECIPE_BY_NORM = {};
  let WIKELO_BY_ITEM = {};
  let MARKET_INDEX = new Map();
  let MARKET_CACHE = new Map();

  function marketNorm(name) {
    return norm(name).replace(/\baluminium\b/g, "aluminum");
  }

  function rebuildIndexes() {
    // The scheduled price update replaces trade/price data without rebuilding mining data.
    if (window.MINING_DATA && window.MINING_DATA.ores && window.TRADE_DATA && window.TRADE_DATA.commodities) {
      const mNorm = s => String(s || "").toLowerCase().replace(/\braw\b|\brefined\b|\bore\b/g, "").replace(/aluminium/g, "aluminum").replace(/[^a-z0-9]+/g, "").trim();
      const ORE_ALIASES = { ice: "pressurizedice" };
      const max = new Map();
      for (const c of window.TRADE_DATA.commodities) {
        const rows = (c.s || []).map(r => Number(r[1]) || 0);
        const value = rows.length ? Math.max(...rows) : Number(c.bs && c.bs[1]) || 0;
        const k = mNorm(c.n);
        if (value > (max.get(k) || 0)) max.set(k, value);
      }
      const rawMax = new Map();
      for (const [key, rec] of Object.entries((window.PRICE_DATA && window.PRICE_DATA.items) || {})) {
        if (!rec || !Array.isArray(rec.rs) || !rec.rs.length) continue;
        const rv = Math.max(...rec.rs.map(r => Number(r[1]) || 0));
        if (rv <= 0) continue;
        for (const k of [mNorm(key), mNorm(rec.n)]) {
          if (k && rv > (rawMax.get(k) || 0)) rawMax.set(k, rv);
        }
      }
      for (const ore of window.MINING_DATA.ores) {
        const k = mNorm(ore.n);
        const ak = ORE_ALIASES[k] || k;
        const value = max.get(k) || max.get(ak) || 0;
        if (value > 0) {
          ore.maxSell = value;
          ore.val = Math.round(value).toLocaleString("en-US") + " aUEC/SCU (UEX max sell)";
        }
        if (ore.method === "Ship") {
          const rv = rawMax.get(k) || rawMax.get(ak) || 0;
          if (rv > 0) {
            ore.rawMaxSell = rv;
            ore.rawVal = Math.round(rv).toLocaleString("en-US") + " aUEC/SCU (UEX raw max)";
          }
        }
      }
    }
    MEDIA = window.MEDIA_DATA || { banners: {}, items: {} };
    const loadedTabs = Object.keys((window.LOOT_DATA && window.LOOT_DATA.tabs) || {});
    LOOT_TABS = ALL_LOOT_TAB_NAMES.slice();
    TOTAL_LOOT = loadedTabs.length === ALL_LOOT_TAB_NAMES.length
      ? loadedTabs.reduce((acc, k) => acc + window.LOOT_DATA.tabs[k].rows.length, 0)
      : STATIC_COUNTS.lootTotal;

    SHIPS = (window.SHIPS_DATA && window.SHIPS_DATA.ships) || [];
    SHIP_BY_ID = {};
    SHIPS.forEach(sh => { SHIP_BY_ID[sh.id] = sh; });

    ROLE_COUNTS = {};
    SHIPS.forEach(sh => {
      const r = (sh.role || "").trim() || "Unclassified";
      ROLE_COUNTS[r] = (ROLE_COUNTS[r] || 0) + 1;
    });
    ALL_ROLES = Object.keys(ROLE_COUNTS).sort((a, b) => ROLE_COUNTS[b] - ROLE_COUNTS[a] || a.localeCompare(b));

    ORE_BY_NORM = {};
    ((window.MINING_DATA && window.MINING_DATA.ores) || []).forEach(o => { ORE_BY_NORM[marketNorm(o.n)] = o; });

    LOOT_BY_NORM = {};
    loadedTabs.forEach(tab => {
      (window.LOOT_DATA.tabs[tab].rows || []).forEach(r => {
        const k = marketNorm(r.n);
        if (!LOOT_BY_NORM[k]) LOOT_BY_NORM[k] = { tab, row: r };
      });
    });

    TRADE_BY_NORM = {};
    ((window.TRADE_DATA && window.TRADE_DATA.commodities) || []).forEach(c => { TRADE_BY_NORM[marketNorm(c.n)] = c; });

    WGUIDE_BY_NORM = {};
    Object.entries((window.WDATA && window.WDATA.itemGuide) || {}).forEach(([k, v]) => { WGUIDE_BY_NORM[marketNorm(k)] = v; });

    RECIPES_BY_ING = {};
    RECIPE_BY_NORM = {};
    ((window.CRAFTING_DATA && window.CRAFTING_DATA.recipes) || []).forEach(r => {
      const rn = marketNorm(r.n);
      if (!RECIPE_BY_NORM[rn]) RECIPE_BY_NORM[rn] = r;
      const seen = new Set();
      (r.ings || []).forEach(ing => {
        const k = marketNorm(ing.n);
        if (seen.has(k)) return;
        seen.add(k);
        if (!RECIPES_BY_ING[k]) RECIPES_BY_ING[k] = [];
        RECIPES_BY_ING[k].push({ id: r.id, n: r.n, cat: r.cat });
      });
    });

    WIKELO_BY_ITEM = {};
    ((window.WDATA && window.WDATA.trades) || []).forEach(t => {
      const seen = new Set();
      (t.items || []).forEach(it => {
        const k = marketNorm(it.item);
        if (seen.has(k)) return;
        seen.add(k);
        if (!WIKELO_BY_ITEM[k]) WIKELO_BY_ITEM[k] = [];
        WIKELO_BY_ITEM[k].push({ id: t.id, name: t.name, cat: t.category });
      });
    });
    Object.entries((window.WDATA && window.WDATA.metamaterials) || {}).forEach(([mName, m]) => {
      const unlocks = Array.isArray(m.unlocks) ? m.unlocks : [];
      (m.ingredients || []).forEach(ing => {
        const k = marketNorm(ing.item);
        if (!WIKELO_BY_ITEM[k]) WIKELO_BY_ITEM[k] = [];
        const label = mName + (unlocks.length ? " -> " + unlocks.join(", ") : "");
        if (!WIKELO_BY_ITEM[k].some(x => x.name === label)) {
          WIKELO_BY_ITEM[k].push({ id: "meta:" + norm(mName), name: label, cat: "Metamaterial" });
        }
      });
    });

    MARKET_INDEX = new Map();
    MARKET_CACHE = new Map();
    [window.TRADE_DATA, window.PRICE_DATA].forEach((data, idx) => {
      if (!data) return;
      const records = idx === 0 ? (data.commodities || []) : Object.values(data.items || {});
      records.forEach(record => {
        const key = marketNorm(record.n);
        if (!MARKET_INDEX.has(key)) MARKET_INDEX.set(key, []);
        MARKET_INDEX.get(key).push({ record, data });
      });
    });
  }
  rebuildIndexes();

  function resolveMaterialInfo(name) {
    const k = marketNorm(name);
    const ore = ORE_BY_NORM[k] || null;
    const loot = LOOT_BY_NORM[k] || null;
    const trade = TRADE_BY_NORM[k] || null;
    const wguide = WGUIDE_BY_NORM[k] || null;
    const recipes = RECIPES_BY_ING[k] || [];
    const wikelo = WIKELO_BY_ITEM[k] || [];
    const img = getItemImg(name);

    const kinds = [];
    if (ore) kinds.push(ore.method === "Ship" ? "Ship Mining Ore" : ore.method + " Gem / Mineral");
    if (trade) kinds.push("Commodity (" + trade.kind + ")");
    if (loot) kinds.push("Loot (" + loot.tab + ")");
    if (!kinds.length && wguide) kinds.push(wguide.category || "Wikelo Item");
    if (!kinds.length) kinds.push("Material / Item");

    const terms = (window.TRADE_DATA && window.TRADE_DATA.terminals) || {};
    const buyTerminals = (trade && Array.isArray(trade.b) ? trade.b : [])
      .filter(x => x[1] > 0 && terms[x[0]])
      .sort((a, b) => a[1] - b[1])
      .slice(0, 4)
      .map(x => ({ short: terms[x[0]][0], full: terms[x[0]][1], sys: terms[x[0]][2], price: x[1] }));
    const sellTerminals = (trade && Array.isArray(trade.s) ? trade.s : [])
      .filter(x => x[1] > 0 && terms[x[0]])
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(x => ({ short: terms[x[0]][0], full: terms[x[0]][1], sys: terms[x[0]][2], price: x[1] }));

    const bestBuyPrice = buyTerminals[0] ? buyTerminals[0].price : null;
    return { name, k, ore, loot, trade, wguide, recipes, wikelo, img, kinds, buyTerminals, sellTerminals, bestBuyPrice };
  }

  function shortGetSummary(name) {
    const info = resolveMaterialInfo(name);
    const parts = [];
    if (info.buyTerminals.length) {
      parts.push("Buy: " + info.buyTerminals[0].short + " (" + fmtNum(info.buyTerminals[0].price) + " aUEC/SCU)");
    }
    if (info.ore) {
      parts.push(info.ore.method + " mine (Res " + (info.ore.apiRes ?? "—") + "%, Inst " + (info.ore.apiInst ?? "—") + ")");
    }
    if (!parts.length && info.loot && (info.loot.row.spot || info.loot.row.where)) {
      parts.push("Loot: " + (info.loot.row.spot || info.loot.row.where).slice(0, 48));
    }
    if (!parts.length && info.wguide && info.wguide.activity) {
      parts.push(info.wguide.activity);
    }
    return parts.join(" · ") || "Mine / Loot / Farm";
  }

  // Reusable nested inline material drop-down renderer (works everywhere: Crafting, Planner, Wikelo, My List!)
  // ── Complete commodity terminal tables ────────────────────────────────────
  function marketData(name) {
    const key = marketNorm(name);
    if (MARKET_CACHE.has(key)) return MARKET_CACHE.get(key);
    const result = { buy: [], sell: [], raw: [], unit: "SCU" };
    function add(target, entries, data) {
      for (const e of entries || []) {
        if (result[target].some(x => String(x.id) === String(e[0]))) continue;
        const t = (data.terminals && data.terminals[e[0]]) ||
          (window.TRADE_DATA && window.TRADE_DATA.terminals[e[0]]) ||
          (window.PRICE_DATA && window.PRICE_DATA.terminals[e[0]]) ||
          ["Terminal #" + e[0], "", "Unknown"];
        result[target].push({
          id:e[0], terminal:t[0] || "", location:t[1] || "", system:t[2] || "Unknown",
          price:e[1] == null ? null : e[1], qty:e[2] == null ? null : e[2], age:e[3] || null
        });
      }
    }
    for (const {record,data} of MARKET_INDEX.get(key) || []) {
      if (record.u) result.unit = record.u;
      add("buy",record.b,data); add("sell",record.s,data); add("raw",record.rs,data);
    }
    if (rawOreFor(name) && !/ ore$/.test(key)) {
      for (const {record,data} of MARKET_INDEX.get(key + " ore") || []) add("raw",record.rs,data);
    }
    result.buy.sort((a,b) => (a.price ?? Infinity) - (b.price ?? Infinity) || a.terminal.localeCompare(b.terminal));
    for (const side of ["sell","raw"]) result[side].sort((a,b) => (b.price ?? -Infinity) - (a.price ?? -Infinity) || a.terminal.localeCompare(b.terminal));
    MARKET_CACHE.set(key,result);
    return result;
  }

  const MARKET_UI = new Map();
  let marketOccurrences = new Map();
  function marketAge(ts) {
    if (!ts) return "—";
    const mins = Math.max(0,Math.floor((Date.now() - ts * 1000) / 60000));
    if (mins < 60) return mins + "m ago";
    if (mins < 1440) return Math.floor(mins / 60) + "h ago";
    return Math.floor(mins / 1440) + "d ago";
  }
  function marketDate(ts) {
    return new Date(ts * 1000).toLocaleString("en-US",{
      timeZone:"America/Anchorage",month:"short",day:"numeric",year:"numeric",
      hour:"numeric",minute:"2-digit",timeZoneName:"short"
    });
  }
  function marketTable(data,side,st) {
    const all=data[side], sort=st.sort[side];
    const filtered=all.filter(r=>st.sys==="All" || r.system===st.sys);
    filtered.sort((a,b)=>{
      const x=a[sort.col],y=b[sort.col];
      const xn=x==null || x==="",yn=y==null || y==="";
      if(xn || yn)return xn===yn ? a.terminal.localeCompare(b.terminal) : (xn ? 1 : -1);
      let c=typeof x==="number" && typeof y==="number" ? x-y : String(x).localeCompare(String(y),"en",{numeric:true});
      if(sort.col==="age")c=-c;
      return c*sort.dir || a.terminal.localeCompare(b.terminal);
    });
    const title=side==="buy" ? "Buy" : side==="sell" ? "Sell" : "Sell — Raw Ore";
    const cols=[
      ["terminal","Terminal"],["location","Location"],["system","System"],
      ["price",data.unit==="SCU" ? "Price per SCU" : "Price per item"],
      ["qty",side==="buy" ? "Stock" : "Demand"],["age","Data age"]
    ].filter(([c])=>(c!=="qty" || all.some(r=>r.qty!=null)) && (c!=="age" || all.some(r=>r.age!=null)));
    const count=st.sys==="All" ? all.length : filtered.length+" of "+all.length;
    let html='<section class="mk-section" data-market-side="'+side+'"><div class="mk-title"><strong>'+title+
      '</strong><span class="mono muted">'+count+' terminal'+(all.length===1?'':'s')+'</span></div>';
    if(!filtered.length)return html+'<div class="mk-empty muted">'+(all.length?"No terminals in "+esc(st.sys)+".":"No "+(side==="buy"?"buy":"sell")+" terminals listed.")+"</div></section>";
    html+='<div class="mk-scroll" tabindex="0" role="region" aria-label="'+esc(title+" terminals")+'"><table class="mk-table"><thead><tr>'+
      cols.map(([c,label])=>{
        const active=sort.col===c;
        return '<th scope="col" aria-sort="'+(active?(sort.dir===1?"ascending":"descending"):"none")+'">'+
          '<button type="button" class="mk-sort" data-action="marketSort" data-side="'+side+'" data-val="'+c+'">'+
          label+'<span class="mk-arrow">'+ico(active?(sort.dir===1?"sortAsc":"sortDesc"):"sort")+"</span></button></th>";
      }).join("")+"</tr></thead><tbody>"+
      filtered.map(r=>"<tr>"+cols.map(([c])=>{
        let v;
        if(c==="price")v=r.price==null?"—":fmtNum(r.price)+" aUEC";
        else if(c==="qty")v=r.qty==null?"—":fmtNum(r.qty)+(data.unit==="SCU"?" SCU":"");
        else if(c==="age")v=marketAge(r.age);
        else v=r[c]||"—";
        return '<td class="mk-'+c+'"'+(c==="age"&&r.age?' title="'+esc(marketDate(r.age))+'"':"")+">"+esc(v)+"</td>";
      }).join("")+"</tr>").join("")+"</tbody></table></div>";
    return html+"</section>";
  }
  function marketInner(st) {
    const data=marketData(st.name);
    const sides=st.only?[st.only]:["buy","sell"].concat(data.raw.length?["raw"]:[]);
    const n=st.only?data[st.only].length:0;
    let html="";
    if(st.only){
      html+='<button type="button" class="btn-sm mk-toggle" data-action="marketToggle" aria-expanded="'+st.open+'">'+
        (st.open?"Hide all locations":"Show all "+n+" location"+(n===1?"":"s"))+
        (st.only==="raw"?" (Raw Ore)":"")+"</button>";
      if(!st.open)return html;
    }
    const available=sides.flatMap(s=>data[s]);
    html+='<div class="mk-filters"><span class="dg-lbl">System</span>'+
      ["All","Stanton","Pyro","Nyx"].map(sys=>{
        const count=available.filter(r=>sys==="All"||r.system===sys).length;
        return '<button type="button" class="mk-chip '+(st.sys===sys?"active":"")+
          '" data-action="marketFilter" data-val="'+sys+'" aria-pressed="'+(st.sys===sys)+'">'+
          sys+' <span class="mono">'+count+"</span></button>";
      }).join("")+'<span class="mk-source muted">UEX</span></div>';
    return html+'<div class="mk-tables">'+sides.map(s=>marketTable(data,s,st)).join("")+"</div>";
  }
  function renderMarket(name,only) {
    const base=(only||"trade")+":"+marketNorm(name);
    const occurrence=marketOccurrences.get(base)||0;
    marketOccurrences.set(base,occurrence+1);
    const key=base+":"+occurrence;
    if(!MARKET_UI.has(key)){
      MARKET_UI.set(key,{
        name,only:only||null,sys:(state.settings&&state.settings.defaultSystem)||"All",open:false,
        sort:{buy:{col:"price",dir:1},sell:{col:"price",dir:-1},raw:{col:"price",dir:-1}}
      });
    }
    return '<div class="market '+(only?"market-material":"")+'" data-market="'+esc(key)+'">'+marketInner(MARKET_UI.get(key))+"</div>";
  }
  function handleMarket(el,act) {
    const panel=el.closest("[data-market]");
    if(!panel)return;
    const st=MARKET_UI.get(panel.getAttribute("data-market"));
    if(!st)return;
    const val=el.getAttribute("data-val"),side=el.getAttribute("data-side");
    if(act==="marketToggle")st.open=!st.open;
    if(act==="marketFilter")st.sys=val;
    if(act==="marketSort"){
      const s=st.sort[side];
      if(s.col===val)s.dir*=-1;
      else st.sort[side]={col:val,dir:val==="qty"?-1:1};
    }
    const scrolls={};
    panel.querySelectorAll("[data-market-side]").forEach(sec=>{
      const sc=sec.querySelector(".mk-scroll");
      if(sc)scrolls[sec.getAttribute("data-market-side")]={top:sc.scrollTop,left:sc.scrollLeft};
    });
    panel.innerHTML=marketInner(st);
    if(act==="marketSort"){
      panel.querySelectorAll("[data-market-side]").forEach(sec=>{
        const name=sec.getAttribute("data-market-side"),sc=sec.querySelector(".mk-scroll");
        if(sc&&scrolls[name]){
          sc.scrollTop=name===side?0:scrolls[name].top;
          sc.scrollLeft=scrolls[name].left;
        }
      });
    }
    const again=[...panel.querySelectorAll("[data-action]")].find(b=>
      b.getAttribute("data-action")===act && (act==="marketToggle"||b.getAttribute("data-val")===val) &&
      (b.getAttribute("data-side")||null)===(side||null));
    if(again)again.focus({preventScroll:true});
  }


  function renderMaterialDropdown(matName, minQuality) {
    const info = resolveMaterialInfo(matName);
    const fbIco = info.ore ? "ore" : (info.loot ? catIconName(info.loot.tab) : "ore");

    // Where to get blocks
    const getLines = [];
    if (info.ore) {
      getLines.push(
        '<div class="mat-src-line"><strong>Mining (' + esc(info.ore.method) + '):</strong> ' +
        esc(info.ore.spawns || "Check Mining tab") +
        ' <span class="mono tag">Res ' + (info.ore.apiRes ?? "—") + '% · Inst ' + (info.ore.apiInst ?? "—") + '</span></div>'
      );
    }
    const market = marketData(matName);
    const marketSummary = rows => rows.slice(0,4).map(t => esc(t.terminal) + " (" + esc(t.system) + ') <span class="mono">' + fmtNum(t.price) + " aUEC" + (market.unit === "SCU" ? "" : "/item") + "</span>").join(" · ");
    if (market.buy.length) {
      getLines.push('<div class="mat-src-line"><strong>Buy Terminals:</strong> ' + marketSummary(market.buy) + "</div>" + renderMarket(matName,"buy"));
    }
    if (info.loot && (info.loot.row.where || info.loot.row.spot)) {
      getLines.push('<div class="mat-src-line"><strong>Loot Spot:</strong> ' + esc(info.loot.row.where || info.loot.row.spot) + "</div>");
    }
    if (info.wguide && info.wguide.how) {
      getLines.push('<div class="mat-src-line"><strong>Acquisition:</strong> ' + esc(info.wguide.how.slice(0, 220)) + (info.wguide.how.length > 220 ? "…" : "") + "</div>");
    }
    if (!getLines.length) {
      getLines.push('<div class="mat-src-line muted">Not sold at standard NPC terminals — gather via gameplay or check Loot/Wikelo sources.</div>');
    }

    // Where to sell
    let sellHtml = "";
    if (market.sell.length) {
      sellHtml = marketSummary(market.sell);
    } else if (info.ore) {
      const ov = String(info.ore.val || "Refinery / TDD"), os = String(info.ore.sell || "NPC");
      sellHtml = esc(ov) + (ov.toLowerCase().includes(os.toLowerCase()) ? "" : " (" + esc(os) + ")");
    } else if (info.loot) {
      const lv = String(info.loot.row.val || "unverified"), ls = String(info.loot.row.sell || "NPC/UEX");
      sellHtml = esc(lv) + (lv.toLowerCase().includes(ls.toLowerCase()) ? "" : " · " + esc(ls));
    } else {
      sellHtml = "No verified sell terminal";
    }

    // Used in other recipes & Wikelo trades
    const recHtml = info.recipes.length
      ? '<span class="mono muted">' + info.recipes.length + ' recipes:</span> ' +
        info.recipes.slice(0, 5).map(r => '<button class="mat-ref-btn" data-action="jumpCraft" data-val="' + esc(r.n) + '">' + esc(r.n) + "</button>").join("") +
        (info.recipes.length > 5 ? ' <span class="muted mono">+' + (info.recipes.length - 5) + " more</span>" : "")
      : '<span class="muted">None</span>';

    const wikHtml = info.wikelo.length
      ? '<span class="mono muted">' + info.wikelo.length + ' trades:</span> ' +
        info.wikelo.slice(0, 4).map(w => '<button class="mat-ref-btn" data-action="jumpWikelo" data-val="' + esc(w.name) + '">' + esc(w.name) + "</button>").join("") +
        (info.wikelo.length > 4 ? ' <span class="muted mono">+' + (info.wikelo.length - 4) + " more</span>" : "")
      : '<span class="muted">None</span>';

    // Jump buttons (all use navTo so Back returns here!)
    const jumps = [];
    if (info.ore) jumps.push('<button class="btn-xs active" data-action="jumpMining" data-val="' + esc(info.ore.n) + '">' + ico("mining") + "View in Mining</button>");
    if (info.loot) jumps.push('<button class="btn-xs active" data-action="jumpLoot" data-tab="' + esc(info.loot.tab) + '" data-val="' + esc(info.loot.row.n) + '">' + ico("loot") + "View in Loot (" + esc(info.loot.tab) + ")</button>");
    if (info.trade) jumps.push('<button class="btn-xs" data-action="jumpTrade" data-val="' + esc(info.trade.n) + '">' + ico("trade") + "View in Trade</button>");
    const eJumpUrl = erkulUrlForItem(matName);
    if (eJumpUrl) jumps.push('<a class="btn-xs" href="' + esc(eJumpUrl) + '" target="_blank" rel="noopener">' + ico("ext") + "Open in Erkul</a>");

    return '<div class="mat-dropdown">' +
      '<div class="mat-dd-top">' +
        thumbBox(info.img, matName, "mat-dd-img", fbIco) +
        '<div class="mat-dd-body">' +
          '<div class="mat-dd-hdr">' +
            '<strong>' + esc(matName) + '</strong>' +
            '<span class="tag">' + esc(info.kinds.join(" · ")) + '</span>' +
            (minQuality && Number(minQuality) > 1 ? '<span class="tag tag-wikelo mono">Min Quality Q' + esc(minQuality) + '+</span>' : '') +
          '</div>' +
          '<div class="mat-dd-sec"><span class="dg-lbl">Where to Get It</span>' + getLines.join("") + '</div>' +
          '<div class="mat-dd-sec"><span class="dg-lbl">Where to Sell It</span><div class="mat-src-line">' + sellHtml + '</div>' + (market.sell.length ? renderMarket(matName,'sell') : '') + (market.raw.length ? renderMarket(matName,'raw') : '') + '</div>' +
          '<div class="mat-dd-sec"><span class="dg-lbl">Used in Crafting Recipes</span><div class="mat-refs">' + recHtml + '</div></div>' +
          '<div class="mat-dd-sec"><span class="dg-lbl">Used in Wikelo Trades</span><div class="mat-refs">' + wikHtml + '</div></div>' +
          (jumps.length ? '<div class="mat-dd-actions">' + jumps.join("") + '</div>' : '') +
        '</div>' +
      '</div>' +
    '</div>';
  }

  // ── Persistence (all calls go through window.Account) ──────────────────
  function loadList() { return { items: [], trackCounts: true }; }
  function saveList(d) { state.myList = d; return acPersist(); }
  function loadFleet() { return { ships: [], notes: {} }; }
  function saveFleet(d) { state.fleet = d; return acPersist().then(acRefreshRelations).then(() => { if (state.view === "profile") renderContent(); }); }

  // ── Global Search ──────────────────────────────────────────────────────────
  function runGlobalSearch(q) {
    const term = String(q || "").trim().toLowerCase().replace(/\s+/g, " ");
    const compact = term.replace(/\s+/g, "");
    if (!term) return [];
    const out = [];
    const match = (s) => {
      const l = String(s || "").toLowerCase();
      return l.includes(term) || (compact.length >= 3 && l.replace(/\s+/g, "").includes(compact));
    };
    for (const s of (SHIPS || [])) {
      if (match(s.full) || match(s.name) || match(s.mfg) || match(s.role)) {
        out.push({ kind: "Ships", title: s.full, sub: s.mfg + " · " + s.role + " · " + s.size, view: "ships", filter: s.name, rowId: "ship:" + s.id, img: s.img });
        if (out.length >= 10) break;
      }
    }
    const lootPriority = ["Ship Components", "Wikelo & Mission", "Materials", "Weapons", "Valuables & Collectibles", "Attachments & Gear", "Consumables & Contraband", "Armor", "Clothing"];
    let lootHits = 0;
    for (const tab of lootPriority) {
      const rows = ((window.LOOT_DATA && window.LOOT_DATA.tabs && window.LOOT_DATA.tabs[tab]) || {}).rows || [];
      for (const r of rows) {
        if (match(r.n) || match(r.cat)) {
          out.push({ kind: "Loot · " + tab, title: r.n, sub: (r.ver || r.vc || "") + (r.val ? " · " + r.val : ""), view: "loot", subTab: tab, filter: r.n, rowId: "loot:" + tab + ":" + r.n, img: getItemImg(r.n) });
          if (++lootHits >= 12) break;
        }
      }
      if (lootHits >= 12) break;
    }
    let craftHits = 0;
    for (const r of ((window.CRAFTING_DATA && window.CRAFTING_DATA.recipes) || [])) {
      if (match(r.n) || match(r.cat)) {
        out.push({ kind: "Crafting", title: r.n, sub: r.cat + " · " + (r.tl || ""), view: "crafting", filter: r.n, rowId: "craft:" + r.id, img: getItemImg(r.n) });
        if (++craftHits >= 8) break;
      }
    }
    for (const t of ((window.WDATA && window.WDATA.trades) || [])) {
      if (match(t.name) || match(t.contract)) {
        out.push({ kind: "Wikelo", title: t.name, sub: t.category + " · " + (t.contract || ""), view: "wikelo", filter: t.name, rowId: "wikelo:" + t.id, img: getItemImg(t.name) });
        if (out.length >= 34) break;
      }
    }
    for (const o of ((window.MINING_DATA && window.MINING_DATA.ores) || [])) {
      if (match(o.n)) out.push({ kind: "Mining", title: o.n, sub: o.method + " · " + (o.val || ""), view: "mining", filter: o.n, rowId: "ore:" + o.n, img: getItemImg(o.n) });
    }
    for (const c of ((window.TRADE_DATA && window.TRADE_DATA.commodities) || [])) {
      if (match(c.n) || match(c.code)) out.push({ kind: "Trade", title: c.n, sub: c.kind + " · +" + fmtNum(c.m) + "/SCU", view: "trade", filter: c.n, rowId: "trade:" + c.id });
    }
    return out.slice(0, 40);
  }

  // ── App State ──────────────────────────────────────────────────────────────
  const state = {
    view: "home",
    history: [],
    openRows: new Set(),
    pendingFocusRow: null,
    openMats: new Set(),        // nested clickable material drop-downs (multiple open at once!)
    collapsedPlans: new Set(),  // collapsed queued blueprint cards in Planner
    combinedOpen: false,        // Combined totals collapsed by default!
    activeGalImg: {},
    lootTab: "Weapons",
    lootQuery: "",
    lootVerdict: "ALL",
    lootSys: "ALL",
    lootScCat: "ALL",
    lootScSize: "ALL",
    lootScGrade: "ALL",
    lootScClass: "ALL",
    lootSort: "default",
    lootPage: 1,
    // Ships filters (60 real roles + Manufacturer, Size, Crew, Cargo)
    shipRole: "ALL",
    shipShowAllRoles: false,
    shipQuery: "",
    shipMfg: "ALL",
    shipSize: "ALL",
    shipCrew: "ALL",
    shipCargo: "ALL",
    shipSort: "cargo",
    shipViewMode: "list",
    shipOnlyWikelo: false,
    shipOnlyOwned: false,
    miningTab: "ores",
    miningQuery: "",
    miningMethod: "ALL",
    craftTab: "recipes",
    craftCat: "ALL",
    craftQuery: "",
    craftPage: 1,
    plannerQueue: [],
    bpProgress: {},
    bpChecks: {},
    goalChecks: {},
    wikeloCat: "ALL",
    wikeloQuery: "",
    wikeloOnlyStarred: false,
    wikeloStars: [],
    wikeloProgress: {},
    wikeloGroupNames: null,
    tradeTab: "commodities",
    tradeQuery: "",
    tradeKind: "ALL",
    routeShipId: "",
    routeBudget: 500000,
    gSearchOpen: false,
    gSearchQ: "",
    gSearchIdx: 0,
    mobDrawerOpen: false,
    acctModalOpen: false,
    myList: loadList(),
    fleet: loadFleet(),
    toast: ""
  };
  const PAGE_SIZE = 60;

  function showToast(msg) {
    state.toast = msg;
    const el = document.getElementById("sc-toast");
    if (el) { el.textContent = msg; el.classList.add("show"); }
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { state.toast = ""; if (el) el.classList.remove("show"); }, 2500);
  }

  const VALID_VIEWS = new Set(["home", "ships", "loot", "crafting", "mining", "trade", "wikelo", "guide", "mylist", "profile", "shared"]);
  let hashSyncSuppressed = false;
  function buildHashFor(view, opts) {
    if (view === "shared") return "";
    let h = "#" + view;
    if (opts && opts.hashId) h += "/" + encodeURIComponent(opts.hashId);
    else if (opts && opts.openRow) {
      const m = String(opts.openRow).match(/^(ship|craft|wikelo):(.+)$/);
      if (m) h += "/" + encodeURIComponent(m[2]);
    } else if (view === "loot" && state.lootTab) {
      h += "/" + encodeURIComponent(state.lootTab);
    }
    return h;
  }
  function updateLocationHash(view, opts) {
    if (hashSyncSuppressed || view === "shared") return;
    const h = buildHashFor(view, opts);
    if (!h || window.location.hash === h) return;
    try {
      hashSyncSuppressed = true;
      window.history.pushState({ scView: view }, "", h);
    } catch {
      try { window.location.hash = h; } catch {}
    } finally {
      setTimeout(() => { hashSyncSuppressed = false; }, 0);
    }
  }
  function applyHashRoute(hashStr, fromEvent) {
    const raw = String(hashStr || "").replace(/^#/, "").trim();
    if (!raw) return false;
    const parts = raw.split("/").map(p => { try { return decodeURIComponent(p); } catch { return p; } });
    let view = parts[0].toLowerCase();
    if (view === "fleet") view = "profile";
    if (view === "trades") view = "wikelo";
    if (!VALID_VIEWS.has(view) || view === "shared") return false;
    const sub = parts.slice(1).join("/");
    const opts = { skipHash: true };
    if (view === "ships" && sub) { opts.openRow = "ship:" + sub; opts.resetFilters = true; }
    else if (view === "crafting" && sub) { opts.craftTab = "recipes"; opts.craftCat = "ALL"; opts.openRow = "craft:" + sub; opts.resetFilters = true; }
    else if (view === "wikelo" && sub) { opts.openRow = "wikelo:" + sub; opts.resetFilters = true; }
    else if (view === "loot" && sub) {
      const tabPart = parts[1];
      const itemPart = parts.slice(2).join("/");
      if (ALL_LOOT_TAB_NAMES.includes(tabPart)) {
        opts.lootTab = tabPart;
        if (itemPart) { opts.openRow = "loot:" + tabPart + ":" + itemPart; opts.resetFilters = true; }
      }
    }
    if (fromEvent) opts.fromHash = true;
    navTo(view, opts);
    return true;
  }

  function navTo(view, opts) {
    ac.menu = false;
    state.mobDrawerOpen = false;
    if (view === "fleet") {
      navTo("profile", opts);
      requestAnimationFrame(() => { const e = document.getElementById("profile-fleet"); if (e) e.scrollIntoView({ block: "start", behavior: "instant" }); });
      return;
    }
    if (state.view !== view || (opts && opts.pushHistory)) {
      state.history.push({ view: state.view, lootTab: state.lootTab, miningTab: state.miningTab, craftTab: state.craftTab, tradeTab: state.tradeTab, shipRole: state.shipRole });
      if (state.history.length > 40) state.history.shift();
    }
    state.view = view;
    if (opts) {
      if (opts.lootTab) { state.lootTab = opts.lootTab; state.lootPage = 1; }
      if (opts.miningTab) state.miningTab = opts.miningTab;
      if (opts.craftTab) state.craftTab = opts.craftTab;
      if (opts.tradeTab) state.tradeTab = opts.tradeTab;
      if (opts.shipRole) state.shipRole = opts.shipRole;
      if (opts.craftCat) state.craftCat = opts.craftCat;
      if (opts.resetFilters) {
        if (view === "loot") { state.lootQuery = ""; state.lootVerdict = "ALL"; state.lootSys = "ALL"; state.lootScCat = "ALL"; state.lootScSize = "ALL"; state.lootScGrade = "ALL"; state.lootScClass = "ALL"; state.lootPage = 1; }
        if (view === "ships") { state.shipQuery = ""; state.shipRole = "ALL"; state.shipOnlyWikelo = false; state.shipOnlyOwned = false; }
        if (view === "crafting") { state.craftQuery = ""; state.craftCat = "ALL"; state.craftPage = 1; }
        if (view === "wikelo") { state.wikeloQuery = ""; state.wikeloCat = "ALL"; state.wikeloOnlyStarred = false; }
        if (view === "mining") { state.miningQuery = ""; }
        if (view === "trade") { state.tradeQuery = ""; }
      }
      if (opts.filter != null) {
        if (view === "loot") { state.lootQuery = opts.filter; state.lootPage = 1; }
        if (view === "ships") { state.shipQuery = opts.filter; }
        if (view === "crafting") { state.craftQuery = opts.filter; state.craftPage = 1; }
        if (view === "wikelo") state.wikeloQuery = opts.filter;
        if (view === "mining") state.miningQuery = opts.filter;
        if (view === "trade") state.tradeQuery = opts.filter;
      }
      if (opts.openRow) {
        state.openRows.add(opts.openRow);
        state.pendingFocusRow = opts.openRow;
      } else {
        state.pendingFocusRow = null;
      }
    } else {
      state.pendingFocusRow = null;
    }
    state.gSearchOpen = false; state.mobDrawerOpen = false;
    if (!opts || !opts.skipHash) updateLocationHash(view, opts);
    const keys = viewDataKeys(view, opts);
    const readyNow = keys.every(isDataLoaded);
    render();
    if (view === "profile") void acRefreshGroup(false);
    scrollToPendingRow();
    if (!readyNow) {
      ensureData(keys).then(loaded => {
        if (loaded && state.view === view) { render(); scrollToPendingRow(); }
      });
    }
    if (!state.pendingFocusRow) window.scrollTo({ top: 0, behavior: "instant" });
  }

  function scrollToPendingRow() {
    if (!state.pendingFocusRow) return;
    const key = state.pendingFocusRow;
    const selector = '[data-key="' + (typeof CSS !== "undefined" && CSS.escape ? CSS.escape(key) : key.replace(/["\\]/g, "\\$&")) + '"]';
    const el = document.querySelector(selector);
    if (!el) return;
    state.pendingFocusRow = null;
    requestAnimationFrame(() => {
      const target = el.closest(".item-row, .ship-card") || el;
      try { target.scrollIntoView({ block: "center", behavior: "instant" }); } catch { target.scrollIntoView(); }
    });
  }

  function goBack() {
    if (!state.history.length) {
      if (state.view !== "home") { state.view = "home"; updateLocationHash("home"); render(); }
      return;
    }
    const prev = state.history.pop();
    state.view = prev.view; state.lootTab = prev.lootTab; state.miningTab = prev.miningTab;
    state.craftTab = prev.craftTab; state.tradeTab = prev.tradeTab; state.shipRole = prev.shipRole || "ALL";
    updateLocationHash(state.view);
    const keys = viewDataKeys(state.view);
    render();
    if (state.view === "profile" || state.view === "fleet") void acRefreshGroup(false);
    if (!keys.every(isDataLoaded)) ensureData(keys).then(loaded => { if (loaded) render(); });
  }

  function goHome() { if (state.view !== "home") navTo("home"); }
  function toggleRow(key) { if (state.openRows.has(key)) state.openRows.delete(key); else state.openRows.add(key); renderContent(); }
  function toggleMat(key) { if (state.openMats.has(key)) state.openMats.delete(key); else state.openMats.add(key); renderContent(); }
  function isListed(id) { return state.myList.items.some(x => x.id === id); }
  function isOwned(id) { return state.fleet.ships.includes(id); }

  function toggleListItem(id, name, category) {
    const idx = state.myList.items.findIndex(x => x.id === id);
    if (idx >= 0) { state.myList.items.splice(idx, 1); showToast("Removed from My List: " + name); }
    else { state.myList.items.push({ id, name, category, have: 0, need: 1 }); showToast("Saved to My List: " + name); }
    saveList(state.myList); renderChrome(); renderContent();
  }

  function toggleFleetShip(shipId) {
    const idx = state.fleet.ships.indexOf(shipId);
    const ship = SHIP_BY_ID[shipId] || (removedShip(shipId) ? { full: removedShip(shipId).name } : null);
    if (idx < 0 && removedShip(shipId)) return;
    if (idx >= 0) { state.fleet.ships.splice(idx, 1); showToast("Removed from Fleet: " + (ship ? ship.full : shipId)); }
    else { state.fleet.ships.push(shipId); showToast("Added to Fleet: " + (ship ? ship.full : shipId)); }
    saveFleet(state.fleet); renderChrome(); renderContent();
  }

  // Removed catalog ships are retained only for displaying existing users' saved entries.
  function removedShip(v) {
    if (!window.SHIPS_DATA || !Array.isArray(window.SHIPS_DATA.removedShips) || v == null) return null;
    if (typeof v === "object") {
      const fields=["id","ship_id","shipId","cls","full","ship","model","name","title"];
      for(const k of fields)if(typeof v[k]==="string"){const hit=removedShip(v[k]);if(hit)return hit;}
      return null;
    }
    let key=String(v).trim().toLowerCase();
    if(key.startsWith("ship:"))key=key.slice(5);
    if(!key)return null;
    return window.SHIPS_DATA.removedShips.find(r=>!SHIP_BY_ID[r.id] &&
      [r.id,r.cls,r.name,...(r.aliases||[])].some(a=>String(a||"").toLowerCase()===key))||null;
  }
  function removedMyListShip(it) {
    const raw=typeof it==="string"?{id:it,name:it}:(it||{});
    const id=String(raw.id||raw.key||"");
    if(/^(ship:|loot:ships?:)/i.test(id))return removedShip(id.split(":").pop());
    if(id.includes(":"))return null;
    return removedShip(id)||removedShip(raw.name);
  }
  function removedFleetIds(ids) {
    return Array.isArray(ids)?ids.filter(id=>removedShip(id)):[];
  }
  function removedFleetHtml(ids,editable) {
    const list=removedFleetIds(ids);
    if(!list.length)return "";
    const rows=list.map(id=>{
      const r=removedShip(id),note=editable&&state.fleet.notes&&state.fleet.notes[id];
      return '<div class="ac-line removed-ship" data-removed-ship="'+esc(r.id)+'">'+
        '<div class="ac-grow"><strong>'+esc(r.name)+'</strong> <span class="tag">No longer on the site</span>'+
        (note?'<div class="muted ac-small">'+esc(note)+"</div>":"")+"</div>"+
        (editable?acBtn("toggleFleet",ico("close")+"Remove",null,"btn-xs",' data-id="'+esc(String(id))+'" aria-label="Remove '+esc(r.name)+'"'):"")+
        "</div>";
    }).join("");
    return '<div class="removed-ships" style="margin-top:10px">'+rows+"</div>";
  }

  function getFleetStats() {
    const list = state.fleet.ships.map(id => SHIP_BY_ID[id]).filter(Boolean);
    let cargo = 0, crewMin = 0, crewMax = 0, msrp = 0;
    const roles = {};
    list.forEach(s => {
      cargo += s.cargo || 0;
      crewMin += Math.min(s.crewMin || 1, s.crewMax || 1);
      crewMax += Math.max(s.crewMin || 1, s.crewMax || 1);
      msrp += s.msrp || 0;
      roles[s.role || "Unclassified"] = (roles[s.role || "Unclassified"] || 0) + 1;
    });
    return { ships: list, count: list.length, cargo, crewMin, crewMax, msrp, roles };
  }

  function getFleetShareUrl() {
    return location.href.split("?")[0].split("#")[0] + "?fleet=" + encodeURIComponent(state.fleet.ships.join(","));
  }

  // ── Section Renderers ──────────────────────────────────────────────────────
  function renderHome() {
    const fs = getFleetStats();
    const listCount = (state.myList && state.myList.items ? state.myList.items.length : 0);
    const shipCount = SHIPS.length || STATIC_COUNTS.ships;
    const craftCount = (window.CRAFTING_DATA && window.CRAFTING_DATA.total) || STATIC_COUNTS.craftingTotal;
    const wikCount = (window.WDATA && window.WDATA.trades && window.WDATA.trades.length) || STATIC_COUNTS.wikeloTrades;
    const oreCount = (window.MINING_DATA && window.MINING_DATA.ores && window.MINING_DATA.ores.length) || STATIC_COUNTS.miningOres;
    const tradeCount = (window.TRADE_DATA && window.TRADE_DATA.commodityCount) || STATIC_COUNTS.tradeCommodities;
    const modules = [
      { view: "ships", icon: "ship", title: "Ships & Vehicles", count: shipCount, desc: "All " + (SHIPS.length || STATIC_COUNTS.ships) + " flyable 5.0 hulls grouped by 60 in-game roles, photos, galleries & Erkul links" },
      { view: "loot", icon: "loot", title: "Loot Encyclopedia", count: fmtNum(TOTAL_LOOT), desc: "Every world-lootable item across Stanton, Pyro & Nyx with thumbnails & verdicts" },
      { view: "crafting", icon: "craft", title: "Crafting & Planner", count: fmtNum(craftCount), desc: "All 5.0 blueprints, per-blueprint planner cards & clickable material dropdowns" },
      { view: "wikelo", icon: "wikelo", title: "Wikelo Trades", count: wikCount, desc: "Active contracts, starred checklist, reward ship photos & clickable turn-in materials" },
      { view: "mining", icon: "mining", title: "Mining Reference", count: oreCount + " ores", desc: "Ship, ROC & hand ores with mineral photos & exact resistance/instability %" },
      { view: "trade", icon: "trade", title: "Trade & Routes", count: tradeCount + " comm.", desc: "Live UEX commodity buy/sell terminals & cargo route calculator" },
      { view: "guide", icon: "guide", title: "Wikelo Beginner Guide", count: "Step-by-step", desc: "Day-1 walkthrough, rep tiers, Favor conversions & 39 ship rewards" },
      { view: "mylist", icon: "list", title: "My List", count: listCount + " saved", desc: "Personal checklist, combined material totals & quick send to group projects" },
      { view: "profile", icon: "user", title: "Profile", count: (state.fleet.ships.length) + " ships", desc: "Owned ships, group projects, combined SCU/crew telemetry & shareable fleet link" }
    ];

    const fleetSection = state.fleet.ships.length
      ? (fs.ships.length
        ? '<div class="sec-kicker">Active Fleet Hangar (' + fs.count + " Hulls · " + fmtNum(fs.cargo) + " SCU Total · " + fs.crewMin + "–" + fs.crewMax + " Crew)</div>" +
          '<div class="c1-fleet-strip">' +
            fs.ships.map(sh =>
              '<div class="c1-ship-card" data-action="openShipFromHome" data-id="' + esc(sh.id) + '">' +
                '<div class="c1-ship-media">' +
                  thumbBox(sh.img, sh.full, "c1-ship-img", "ship", sh.mfgCode || "SC") +
                  '<span class="mfg-badge mono">' + esc(sh.mfgCode || "SC") + " · " + esc(sh.size) + "</span>" +
                "</div>" +
                '<div class="c1-ship-info">' +
                  '<div class="st-name">' + esc(sh.full) + "</div>" +
                  '<div class="st-meta mono">' + fmtNum(sh.cargo) + " SCU · " + fmtCrew(sh.crewMin, sh.crewMax) + " · " + esc(sh.role) + "</div>" +
                "</div>" +
              "</div>"
            ).join("") +
          "</div>" + removedFleetHtml(state.fleet.ships,false)
        : removedFleetHtml(state.fleet.ships,false) || '<div class="panel-box muted">Loading your fleet hangar...</div>')
      : '<div class="panel-box c1-empty-hangar"><div><strong>Active Fleet Hangar</strong><div class="muted" style="margin-top:2px">No ships saved yet. Add ships from Ships &amp; Vehicles or your Profile to track cargo capacity and crew seats.</div></div><div class="sec-actions"><button class="btn-sm active" data-action="nav" data-val="ships">' + ico("ship") + 'Browse Ships</button><button class="btn-sm" data-action="nav" data-val="profile">' + ico("user") + 'Open Profile</button></div></div>';

    return secBanner("home", "Alpha 5.0 Tactical Command Database",
      "Unified visual reference for ships, loot verdicts, crafting blueprints, mining modifiers, UEX trade & Wikelo contracts",
      '<button class="btn-sm active" data-action="nav" data-val="ships">' + ico("ship") + "Browse " + (SHIPS.length || STATIC_COUNTS.ships) + " Ships</button>" +
      '<button class="btn-sm" data-action="nav" data-val="mylist">' + ico("list") + "My List (" + listCount + ")</button>" +
      '<button class="btn-sm" data-action="nav" data-val="profile">' + ico("fleet") + "Profile (" + state.fleet.ships.length + (fs.cargo ? " · " + fmtNum(fs.cargo) + " SCU" : "") + ")</button>"
    ) +
    fleetSection +
    '<div class="sec-kicker">Database Modules</div>' +
    '<div class="c1-mod-grid">' +
      modules.map(m =>
        '<button class="c1-mod" data-action="nav" data-val="' + m.view + '">' +
          '<div class="c1-mod-top">' + ico(m.icon) + '<span class="mono" style="font-size:11px">' + esc(m.count) + "</span></div>" +
          '<div class="c1-mod-title">' + esc(m.title) + "</div>" +
          '<div class="c1-mod-desc">' + esc(m.desc) + "</div>" +
        "</button>"
      ).join("") +
    "</div>";
  }

  function normScCat(cat) {
    const c = String(cat || "").trim();
    if (!c) return "";
    if (/^E\s*M\s*P$/i.test(c)) return "EMP";
    return c;
  }
  function parseScGrade(g) {
    const m = String(g || "").match(/Grade\s+([A-D])\b/i);
    return m ? m[1].toUpperCase() : "";
  }
  function parseScClass(g) {
    const m = String(g || "").match(/\b(Civilian|Industrial|Military|Stealth|Competition)\b/i);
    return m ? m[1][0].toUpperCase() + m[1].slice(1).toLowerCase() : "";
  }
  function parseLootValue(val) {
    const t = String(val || "").replace(/,/g, "");
    const m = t.match(/(\d+(?:\.\d+)?)\s*([kKmM])?\s*aUEC/i);
    if (!m) return -1;
    let n = Number(m[1]) || 0;
    if (m[2] && m[2].toLowerCase() === "k") n *= 1e3;
    if (m[2] && m[2].toLowerCase() === "m") n *= 1e6;
    return n;
  }
  const RARITY_RANK = { legendary: 5, epic: 4, rare: 3, uncommon: 2, common: 1, trash: 0 };

  function renderLoot() {
    const tabFile = LOOT_TAB_FILE[state.lootTab] || "loot-core";
    const tabData = (window.LOOT_DATA && window.LOOT_DATA.tabs && window.LOOT_DATA.tabs[state.lootTab]) || null;
    const isSC = state.lootTab === "Ship Components";
    const fbIco = catIconName(state.lootTab);

    const subTabsHtml = '<div class="subtabs">' + LOOT_TABS.map(t => {
      const cnt = (window.LOOT_DATA && window.LOOT_DATA.tabs && window.LOOT_DATA.tabs[t]) ? window.LOOT_DATA.tabs[t].rows.length : (STATIC_COUNTS.lootTabs[t] || 0);
      return '<button class="subtab ' + (state.lootTab === t ? "active" : "") + '" data-action="lootTab" data-val="' + esc(t) + '">' + esc(t) + ' <span class="cnt">' + cnt + "</span></button>";
    }).join("") + "</div>";

    if (!tabData) {
      ensureData(["loot-core", tabFile, "media"]).then(loaded => { if (loaded && state.view === "loot") renderContent(); });
      return secBanner("loot", "Loot Encyclopedia", fmtNum(TOTAL_LOOT) + " world-lootable items across 9 categories · Thumbnails & inline multi-open details") +
        subTabsHtml + '<div class="empty">Loading ' + esc(state.lootTab) + " catalog...</div>";
    }

    const q = state.lootQuery.trim().toLowerCase();
    const qC = q.replace(/\s+/g, "");
    const allRows = tabData.rows;
    let rows = allRows.slice();
    if (state.lootVerdict !== "ALL") rows = rows.filter(r => r.vc === state.lootVerdict);
    if (state.lootSys !== "ALL") rows = rows.filter(r => Array.isArray(r.sys) && r.sys.includes(state.lootSys));
    if (isSC && state.lootScCat !== "ALL") rows = rows.filter(r => normScCat(r.cat) === state.lootScCat);
    if (isSC && state.lootScSize !== "ALL") rows = rows.filter(r => r.sz === state.lootScSize);
    if (isSC && state.lootScGrade !== "ALL") rows = rows.filter(r => parseScGrade(r.grade) === state.lootScGrade);
    if (isSC && state.lootScClass !== "ALL") rows = rows.filter(r => parseScClass(r.grade) === state.lootScClass);
    if (q) {
      rows = rows.filter(r => {
        const hay = (r.n + " " + normScCat(r.cat) + " " + (r.slot || "") + " " + (r.grade || "") + " " + (r.spot || "") + " " + (r.for || "")).toLowerCase();
        return hay.includes(q) || (qC.length >= 3 && hay.replace(/\s+/g, "").includes(qC));
      });
    }

    if (state.lootSort === "val-desc") rows.sort((a, b) => parseLootValue(b.val) - parseLootValue(a.val) || a.n.localeCompare(b.n));
    else if (state.lootSort === "val-asc") rows.sort((a, b) => {
      const av = parseLootValue(a.val), bv = parseLootValue(b.val);
      if (av < 0 && bv < 0) return a.n.localeCompare(b.n);
      if (av < 0) return 1;
      if (bv < 0) return -1;
      return av - bv || a.n.localeCompare(b.n);
    });
    else if (state.lootSort === "rar-desc") rows.sort((a, b) => (RARITY_RANK[b.r] || 0) - (RARITY_RANK[a.r] || 0) || a.n.localeCompare(b.n));
    else if (state.lootSort === "name-asc") rows.sort((a, b) => a.n.localeCompare(b.n));

    const totalPages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
    if (state.pendingFocusRow && state.pendingFocusRow.startsWith("loot:")) {
      const focusIdx = rows.findIndex(r => ("loot:" + state.lootTab + ":" + r.n) === state.pendingFocusRow);
      if (focusIdx >= 0) state.lootPage = Math.floor(focusIdx / PAGE_SIZE) + 1;
    }
    if (state.lootPage > totalPages) state.lootPage = 1;
    const slice = rows.slice((state.lootPage - 1) * PAGE_SIZE, state.lootPage * PAGE_SIZE);

    let scChipsHtml = "";
    const scSizes = isSC ? [...new Set(allRows.map(r => r.sz).filter(Boolean))].sort() : [];
    const scGrades = ["A", "B", "C", "D"];
    const scClasses = ["Civilian", "Industrial", "Military", "Stealth", "Competition"];
    if (isSC) {
      const catCounts = {};
      allRows.forEach(r => { const c = normScCat(r.cat); if (c) catCounts[c] = (catCounts[c] || 0) + 1; });
      const scCats = Object.keys(catCounts).sort();
      scChipsHtml = '<div class="role-strip" id="shipcomp-types">' +
        '<button class="chip-btn ' + (state.lootScCat === "ALL" ? "active" : "") + '" data-action="lootScCat" data-val="ALL">All Types <span class="mono muted">' + allRows.length + "</span></button>" +
        scCats.map(c => '<button class="chip-btn ' + (state.lootScCat === c ? "active" : "") + '" data-action="lootScCat" data-val="' + esc(c) + '">' + esc(c) + ' <span class="mono muted">' + catCounts[c] + "</span></button>").join("") +
      "</div>";
    }

    const hasActiveLootFilters = state.lootQuery || state.lootVerdict !== "ALL" || state.lootSys !== "ALL" || state.lootSort !== "default" || (isSC && (state.lootScCat !== "ALL" || state.lootScSize !== "ALL" || state.lootScGrade !== "ALL" || state.lootScClass !== "ALL"));

    const filterHtml = '<div class="filter-bar">' +
      '<div class="search-field">' + ico("search") + '<input type="text" data-bind="lootQuery" value="' + esc(state.lootQuery) + '" placeholder="Filter ' + esc(state.lootTab) + '..."></div>' +
      '<select data-bind="lootVerdict" aria-label="Verdict filter"><option value="ALL"' + (state.lootVerdict === "ALL" ? " selected" : "") + '>All Verdicts</option><option value="Keep-Wikelo"' + (state.lootVerdict === "Keep-Wikelo" ? " selected" : "") + '>Keep - Wikelo</option><option value="Keep-Crafting"' + (state.lootVerdict === "Keep-Crafting" ? " selected" : "") + '>Keep - Crafting</option><option value="Sell"' + (state.lootVerdict === "Sell" ? " selected" : "") + '>Sell</option><option value="Use"' + (state.lootVerdict === "Use" ? " selected" : "") + '>Use</option><option value="Trash"' + (state.lootVerdict === "Trash" ? " selected" : "") + '>Trash</option></select>' +
      '<select data-bind="lootSys" aria-label="System filter"><option value="ALL"' + (state.lootSys === "ALL" ? " selected" : "") + '>All Systems</option><option value="Stanton"' + (state.lootSys === "Stanton" ? " selected" : "") + '>Stanton</option><option value="Pyro"' + (state.lootSys === "Pyro" ? " selected" : "") + '>Pyro</option><option value="Nyx"' + (state.lootSys === "Nyx" ? " selected" : "") + '>Nyx</option></select>' +
      (isSC ? '<select data-bind="lootScSize" aria-label="Size filter"><option value="ALL">All Sizes</option>' + scSizes.map(sz => '<option value="' + esc(sz) + '"' + (state.lootScSize === sz ? " selected" : "") + ">" + esc(sz) + "</option>").join("") + "</select>" : "") +
      (isSC ? '<select data-bind="lootScGrade" aria-label="Grade filter"><option value="ALL">All Grades</option>' + scGrades.map(g => '<option value="' + g + '"' + (state.lootScGrade === g ? " selected" : "") + ">Grade " + g + "</option>").join("") + "</select>" : "") +
      (isSC ? '<select data-bind="lootScClass" aria-label="Class filter"><option value="ALL">All Classes</option>' + scClasses.map(cl => '<option value="' + cl + '"' + (state.lootScClass === cl ? " selected" : "") + ">" + cl + "</option>").join("") + "</select>" : "") +
      '<select data-bind="lootSort" aria-label="Sort loot">' +
        '<option value="default"' + (state.lootSort === "default" ? " selected" : "") + '>Sort: Default</option>' +
        '<option value="val-desc"' + (state.lootSort === "val-desc" ? " selected" : "") + '>Value: High -> Low</option>' +
        '<option value="val-asc"' + (state.lootSort === "val-asc" ? " selected" : "") + '>Value: Low -> High</option>' +
        '<option value="rar-desc"' + (state.lootSort === "rar-desc" ? " selected" : "") + '>Rarity: High -> Low</option>' +
        '<option value="name-asc"' + (state.lootSort === "name-asc" ? " selected" : "") + '>Name: A -> Z</option>' +
      "</select>" +
      (isSC || hasActiveLootFilters ? '<button class="btn-sm" data-action="resetLootFilters">Reset</button>' : "") +
      '<span class="result-meta">' + fmtNum(rows.length) + " items</span>" +
    "</div>";

    const rowsHtml = slice.map(r => {
      const key = "loot:" + state.lootTab + ":" + r.n;
      const open = state.openRows.has(key);
      const listed = isListed(key);
      const eUrl = erkulItemUrl(r.n);
      const imgUrl = getItemImg(r.n);
      const scCat = normScCat(r.cat);
      const matchedBp = r.craftBp || (RECIPE_BY_NORM[norm(r.n)] && RECIPE_BY_NORM[norm(r.n)].id) || null;
      const metaCols = isSC
        ? '<span class="col-meta">' + esc(scCat || "—") + '</span><span class="col-size mono">' + esc(r.sz || "—") + "</span>"
        : '<span class="col-meta">' + esc((r.sys && r.sys.length ? r.sys.join(", ") : "Any")) + '</span><span class="col-size mono">' + esc(r.val || "—") + "</span>";

      const detailHtml = open ? '<div class="row-detail">' +
        '<div class="item-detail-layout' + (imgUrl ? "" : " no-detail-img") + '">' +
          (imgUrl ? thumbBox(imgUrl, r.n, "item-detail-img", fbIco) : "") +
          '<div class="detail-grid">' +
            '<div class="dg-item"><span class="dg-lbl">Verdict & Reason</span><span class="dg-val">' + esc(r.vr || r.ver || "—") + "</span></div>" +
            '<div class="dg-item"><span class="dg-lbl">Value / Sell Channel</span><span class="dg-val mono">' + esc(r.val || "unverified") + " · " + esc(r.sell || "—") + "</span></div>" +
            (r.grade ? '<div class="dg-item"><span class="dg-lbl">Grade / Class</span><span class="dg-val">' + esc(r.grade) + (r.sz ? " · " + esc(r.sz) : "") + "</span></div>" : "") +
            (r.spot || r.where ? '<div class="dg-item"><span class="dg-lbl">Where to Find</span><span class="dg-val">' + esc(r.where || r.spot) + "</span></div>" : "") +
            '<div class="dg-item full"><span class="dg-lbl">Notes</span><span class="dg-val">' + esc(r.for || "No additional notes.") + "</span></div>" +
          "</div>" +
        "</div>" +
        '<div class="detail-actions">' +
          '<button class="btn-sm ' + (listed ? "active" : "") + '" data-action="toggleList" data-id="' + esc(key) + '" data-name="' + esc(r.n) + '" data-cat="Loot: ' + esc(state.lootTab) + '">' + ico(listed ? "check" : "plus") + (listed ? "In My List" : "Add to My List") + "</button>" +
          (matchedBp ? gpStartButton("crafting", matchedBp) : "") +
          (eUrl ? '<a class="btn-sm" href="' + esc(eUrl) + '" target="_blank" rel="noopener">' + ico("ext") + "Open in Erkul</a>" : "") +
          ((r.craftOnly || matchedBp) ? '<button class="btn-sm" data-action="jumpCraft" data-val="' + esc(r.n) + '">' + ico("craft") + "View Recipe</button>" : "") +
        "</div>" +
      "</div>" : "";

      return '<div class="item-row ' + (open ? "open" : "") + '">' +
        '<div class="row-head has-thumb loot-row-head" data-action="toggleRow" data-key="' + esc(key) + '">' +
          '<span class="row-chev">' + ico("chev") + "</span>" +
          thumbBox(imgUrl, r.n, "row-thumb", fbIco) +
          '<span class="row-name"><span class="rar-dot rar-' + esc(r.r || "common") + '"></span>' + esc(r.n) + (r.craftOnly ? ' <span class="tag tag-craft">Craft Only</span>' : "") + "</span>" +
          metaCols +
          '<span class="verdict ' + verdictClass(r.vc) + '">' + esc(r.ver || r.vc || "Use") + "</span>" +
        "</div>" +
        detailHtml +
      "</div>";
    }).join("");

    const pager = totalPages > 1 ? '<div class="pager">' +
      '<button class="btn-sm" data-action="lootPage" data-val="' + Math.max(1, state.lootPage - 1) + '"' + (state.lootPage === 1 ? " disabled" : "") + ">Prev</button>" +
      '<span class="mono">Page ' + state.lootPage + " / " + totalPages + "</span>" +
      '<button class="btn-sm" data-action="lootPage" data-val="' + Math.min(totalPages, state.lootPage + 1) + '"' + (state.lootPage === totalPages ? " disabled" : "") + ">Next</button>" +
    "</div>" : "";

    return secBanner("loot", "Loot Encyclopedia", fmtNum(TOTAL_LOOT) + " world-lootable items across 9 categories · Thumbnails & inline multi-open details") +
      subTabsHtml + scChipsHtml + filterHtml +
      '<div class="list-wrap">' + (rowsHtml || '<div class="empty">No items match the current filters.</div>') + "</div>" + pager;
  }

  function renderShips() {
    if (!SHIPS.length) {
      ensureData(["ships", "media", "erkul"]).then(loaded => { if (loaded && state.view === "ships") renderContent(); });
      return secBanner("ships", "Ships & Vehicles", "Loading " + STATIC_COUNTS.ships + " flyable 5.0 hulls...") + '<div class="empty">Loading ship catalog...</div>';
    }
    const q = state.shipQuery.trim().toLowerCase();
    // Apply non-role filters first so role chips reflect live filtered counts!
    let baseList = SHIPS;
    if (state.shipMfg !== "ALL") baseList = baseList.filter(s => s.mfg === state.shipMfg);
    if (state.shipSize !== "ALL") baseList = baseList.filter(s => s.size === state.shipSize);
    if (state.shipCrew === "1") baseList = baseList.filter(s => Math.min(s.crewMin||1, s.crewMax||1) === 1 && Math.max(s.crewMin||1, s.crewMax||1) === 1);
    else if (state.shipCrew === "2-4") baseList = baseList.filter(s => { const hi = Math.max(s.crewMin||1, s.crewMax||1); return hi >= 2 && hi <= 4; });
    else if (state.shipCrew === "5+") baseList = baseList.filter(s => Math.max(s.crewMin||1, s.crewMax||1) >= 5);
    if (state.shipCargo === "has") baseList = baseList.filter(s => (s.cargo || 0) > 0);
    else if (state.shipCargo === "50") baseList = baseList.filter(s => (s.cargo || 0) >= 50);
    else if (state.shipCargo === "200") baseList = baseList.filter(s => (s.cargo || 0) >= 200);
    else if (state.shipCargo === "500") baseList = baseList.filter(s => (s.cargo || 0) >= 500);
    if (state.shipOnlyWikelo) baseList = baseList.filter(s => s.wikelo && s.wikelo.length > 0);
    if (state.shipOnlyOwned) baseList = baseList.filter(s => isOwned(s.id));
    if (q) baseList = baseList.filter(s => (s.full + " " + s.mfg + " " + s.role + " " + s.career + " " + s.cls + " " + s.size).toLowerCase().includes(q));

    const liveRoleCounts = {};
    baseList.forEach(s => { const r = s.role || "Unclassified"; liveRoleCounts[r] = (liveRoleCounts[r] || 0) + 1; });

    let list = state.shipRole === "ALL" ? baseList : baseList.filter(s => (s.role || "Unclassified") === state.shipRole);
    list = list.slice().sort((a, b) => {
      if (state.shipSort === "cargo") return (b.cargo || 0) - (a.cargo || 0) || a.full.localeCompare(b.full);
      if (state.shipSort === "auec") return (b.auec || 0) - (a.auec || 0) || a.full.localeCompare(b.full);
      if (state.shipSort === "msrp") return (b.msrp || 0) - (a.msrp || 0) || a.full.localeCompare(b.full);
      if (state.shipSort === "crew") return Math.max(b.crewMin||1, b.crewMax||1) - Math.max(a.crewMin||1, a.crewMax||1);
      return a.full.localeCompare(b.full);
    });

    const mfgs = [...new Set(SHIPS.map(s => s.mfg))].sort();

    // Role chips row (exact 60 roles from data; show top 18 + expand toggle so it stays super clean on 1440px & 420px)
    const activeRoles = ALL_ROLES.filter(r => (liveRoleCounts[r] || 0) > 0 || r === state.shipRole);
    const visibleRoles = state.shipShowAllRoles ? activeRoles : activeRoles.slice(0, 18);
    const roleChipsHtml = '<div class="subtabs role-chips">' +
      '<button class="subtab ' + (state.shipRole === "ALL" ? "active" : "") + '" data-action="shipRole" data-val="ALL">All Classes <span class="cnt">' + baseList.length + "</span></button>" +
      visibleRoles.map(r =>
        '<button class="subtab ' + (state.shipRole === r ? "active" : "") + '" data-action="shipRole" data-val="' + esc(r) + '">' + esc(r) + ' <span class="cnt">' + (liveRoleCounts[r] || 0) + "</span></button>"
      ).join("") +
      (activeRoles.length > 18 ? '<button class="subtab role-more" data-action="toggleAllRoles">' + (state.shipShowAllRoles ? "Show fewer classes" : "+" + (activeRoles.length - 18) + " more classes") + "</button>" : "") +
    "</div>";

    const renderShipDetail = (s) => {
      const owned = isOwned(s.id);
      const gal = Array.isArray(s.gallery) && s.gallery.length > 1 ? s.gallery : [];
      const heroUrl = state.activeGalImg[s.id] || s.img;
      const slotEntries = Object.entries(s.slots || {});
      const slotsHtml = slotEntries.length
        ? '<div class="slot-chips">' + slotEntries.map(([k, arr]) =>
            '<div class="slot-chip"><span class="slot-k">' + esc(k) + '</span><span class="slot-v mono">' + arr.map(x => x.count + "x " + x.sz).join(", ") + "</span></div>"
          ).join("") + "</div>"
        : '<span class="muted">No editable hardpoint slots listed</span>';

      const wikeloHtml = s.wikelo && s.wikelo.length
        ? '<div class="wikelo-links">' + s.wikelo.map(w =>
            '<button class="btn-sm" data-action="jumpWikelo" data-val="' + esc(w.name) + '">' + ico("wikelo") + esc(w.name) + "</button>"
          ).join("") + "</div>"
        : '<span class="muted">No Wikelo trade rewards this hull</span>';

      const galleryStrip = gal.length
        ? '<div class="ship-gallery">' + gal.map((u, i) =>
            '<button class="gal-thumb ' + (heroUrl === u ? "active" : "") + '" data-action="pickGal" data-ship="' + esc(s.id) + '" data-url="' + esc(u) + '">' +
              '<img src="' + esc(u) + '" alt="' + esc(s.full) + " view " + (i + 1) + '" loading="lazy" decoding="async" onerror="this.parentElement.hidden=true">' +
            "</button>"
          ).join("") + "</div>"
        : "";

      return '<div class="row-detail ship-detail">' +
        '<div class="ship-hero">' +
          thumbBox(heroUrl, s.full, "ship-hero-img", "ship", s.mfgCode || "SC") +
          '<div class="ship-hero-overlay">' +
            '<span class="mfg-badge mono">' + esc(s.mfg) + " · " + esc(s.role) + " · " + esc(s.size) + "</span>" +
            "<h2>" + esc(s.full) + "</h2>" +
            '<p class="muted">' + esc(s.career) + (s.desc ? " — " + esc(s.desc.slice(0, 150)) + (s.desc.length > 150 ? "…" : "") : "") + "</p>" +
          "</div>" +
        "</div>" +
        galleryStrip +
        '<div class="detail-grid" style="margin-top:12px">' +
          '<div class="dg-item"><span class="dg-lbl">Crew / Cargo / Ore</span><span class="dg-val mono">' + fmtCrew(s.crewMin, s.crewMax) + " · " + fmtNum(s.cargo) + " SCU" + (s.ore ? " · " + fmtNum(s.ore) + " Ore" : "") + "</span></div>" +
          '<div class="dg-item"><span class="dg-lbl">Hull / Shield / Speed</span><span class="dg-val mono">' + fmtNum(s.hp) + " HP · " + fmtNum(s.shield) + " SHD · " + fmtNum(s.scm) + "/" + fmtNum(s.maxSpd) + " m/s</span></div>" +
          '<div class="dg-item"><span class="dg-lbl">Pledge / In-Game Price</span><span class="dg-val mono">' + (s.msrp ? "$" + fmtNum(s.msrp) + " USD" : "No MSRP") + " · " + (s.auec ? fmtAuec(s.auec) + (s.buyAt ? " (" + esc(s.buyAt) + ")" : "") : "Not sold in shops") + "</span></div>" +
          '<div class="dg-item"><span class="dg-lbl">Dimensions (L×B×H)</span><span class="dg-val mono">' + s.len + "m × " + s.beam + "m × " + s.height + "m</span></div>" +
        "</div>" +
        '<div class="ship-slots-sec"><span class="dg-lbl">Component & Hardpoint Slots</span>' + slotsHtml + "</div>" +
        '<div class="ship-slots-sec"><span class="dg-lbl">Wikelo Trades Rewarding This Ship</span>' + wikeloHtml + "</div>" +
        '<div class="detail-actions">' +
          '<button class="btn-sm ' + (owned ? "active" : "") + '" data-action="toggleFleet" data-id="' + esc(s.id) + '">' + ico(owned ? "check" : "plus") + (owned ? "In My Fleet" : "Add to My Fleet") + "</button>" +
          (s.erkul ? '<a class="btn-sm" href="' + esc(s.erkul) + '" target="_blank" rel="noopener">' + ico("ext") + "Open in Erkul</a>" : "") +
          (s.wiki ? '<a class="btn-sm" href="' + esc(s.wiki) + '" target="_blank" rel="noopener">' + ico("ext") + "SC Wiki</a>" : "") +
        "</div>" +
      "</div>";
    };

    const renderShipItem = (s) => {
      const key = "ship:" + s.id;
      const open = state.openRows.has(key);
      const owned = isOwned(s.id);
      if (state.shipViewMode === "grid") {
        return '<div class="ship-card ' + (open ? "open" : "") + (owned ? " owned" : "") + '">' +
          '<div class="ship-card-head" data-action="toggleRow" data-key="' + esc(key) + '">' +
            '<div class="ship-card-img">' +
              thumbBox(s.img, s.full, "ship-card-photo", "ship", s.mfgCode || "SC") +
              (owned ? '<span class="owned-pill">OWNED</span>' : "") +
              (s.wikelo.length ? '<span class="wikelo-pill">WIKELO</span>' : "") +
            "</div>" +
            '<div class="ship-card-body">' +
              '<div class="ship-card-mfg">' + esc(s.mfgCode || s.mfg) + " · " + esc(s.size) + "</div>" +
              '<div class="ship-card-name">' + esc(s.full) + "</div>" +
              '<div class="ship-card-role">' + esc(s.role) + "</div>" +
              '<div class="ship-card-stats mono"><span>' + fmtNum(s.cargo) + " SCU</span><span>" + fmtCrew(s.crewMin, s.crewMax) + "</span><span>" + (s.auec ? fmtAuec(s.auec) : ("Not sold in shops" + (s.msrp ? " / $" + s.msrp : ""))) + "</span></div>" +
            "</div>" +
          "</div>" +
          (open ? renderShipDetail(s) : "") +
        "</div>";
      }
      return '<div class="item-row ' + (open ? "open" : "") + (owned ? " owned" : "") + '">' +
        '<div class="row-head ship-row-head has-wide-thumb" data-action="toggleRow" data-key="' + esc(key) + '">' +
          '<span class="row-chev">' + ico("chev") + "</span>" +
          thumbBox(s.img, s.full, "row-thumb-wide", "ship", s.mfgCode || "SC") +
          '<span class="row-name">' + esc(s.full) +
            (owned ? ' <span class="tag tag-owned">Owned</span>' : "") +
            (s.wikelo.length ? ' <span class="tag tag-wikelo">Wikelo</span>' : "") +
          "</span>" +
          '<span class="col-meta">' + esc(s.mfgCode || s.mfg) + " · " + esc(s.size) + "</span>" +
          '<span class="col-size mono">' + fmtNum(s.cargo) + " SCU · " + fmtCrew(s.crewMin, s.crewMax) + "</span>" +
          '<span class="col-price mono">' + (s.auec ? fmtAuec(s.auec) : "Not sold in shops") + (s.msrp ? " / $" + s.msrp : "") + "</span>" +
        "</div>" +
        (open ? renderShipDetail(s) : "") +
      "</div>";
    };

    // When "All" is selected, group ships into per-role sections with headers!
    let bodyHtml = "";
    if (!list.length) {
      bodyHtml = '<div class="empty">No ships match the current filters.</div>';
    } else if (state.shipRole === "ALL") {
      const grouped = new Map();
      for (const r of ALL_ROLES) grouped.set(r, []);
      for (const s of list) {
        const r = s.role || "Unclassified";
        if (!grouped.has(r)) grouped.set(r, []);
        grouped.get(r).push(s);
      }
      const sections = [];
      for (const [role, arr] of grouped.entries()) {
        if (!arr.length) continue;
        sections.push(
          '<div class="role-section">' +
            '<div class="role-sec-hd"><span>' + esc(role) + '</span><span class="mono cnt">' + arr.length + (arr.length === 1 ? " hull" : " hulls") + "</span></div>" +
            '<div class="' + (state.shipViewMode === "grid" ? "ship-grid" : "list-wrap") + '">' + arr.map(renderShipItem).join("") + "</div>" +
          "</div>"
        );
      }
      bodyHtml = sections.join("");
    } else {
      bodyHtml = '<div class="role-section">' +
        '<div class="role-sec-hd"><span>' + esc(state.shipRole) + '</span><span class="mono cnt">' + list.length + (list.length === 1 ? " hull" : " hulls") + "</span></div>" +
        '<div class="' + (state.shipViewMode === "grid" ? "ship-grid" : "list-wrap") + '">' + list.map(renderShipItem).join("") + "</div>" +
      "</div>";
    }

    return secBanner("ships", "Ships & Vehicles",
      SHIPS.length + " flyable hulls in Alpha 5.0 · Grouped by " + ALL_ROLES.length + " in-game roles · Normalized RSI sizes (Snub–Capital + Vehicle)",
      '<button class="btn-sm ' + (state.shipViewMode === "list" ? "active" : "") + '" data-action="shipMode" data-val="list">' + ico("rows") + "List</button>" +
      '<button class="btn-sm ' + (state.shipViewMode === "grid" ? "active" : "") + '" data-action="shipMode" data-val="grid">' + ico("grid") + "Hangar Grid</button>" +
      '<button class="btn-sm" data-action="nav" data-val="fleet">' + ico("fleet") + "My Fleet (" + state.fleet.ships.length + ")</button>"
    ) +
    roleChipsHtml +
    '<div class="filter-bar">' +
      '<div class="search-field">' + ico("search") + '<input type="text" data-bind="shipQuery" value="' + esc(state.shipQuery) + '" placeholder="Search ships, roles, manufacturers..."></div>' +
      '<select data-bind="shipMfg"><option value="ALL">All Manufacturers</option>' + mfgs.map(m => '<option value="' + esc(m) + '"' + (state.shipMfg === m ? " selected" : "") + ">" + esc(m) + "</option>").join("") + "</select>" +
      '<select data-bind="shipSize"><option value="ALL">All Sizes</option>' + SIZE_ORDER.map(sz => '<option value="' + sz + '"' + (state.shipSize === sz ? " selected" : "") + ">" + sz + "</option>").join("") + "</select>" +
      '<select data-bind="shipCrew"><option value="ALL"' + (state.shipCrew === "ALL" ? " selected" : "") + '>Any Crew</option><option value="1"' + (state.shipCrew === "1" ? " selected" : "") + '>Solo (1)</option><option value="2-4"' + (state.shipCrew === "2-4" ? " selected" : "") + '>Small Crew (2–4)</option><option value="5+"' + (state.shipCrew === "5+" ? " selected" : "") + '>Multi-Crew (5+)</option></select>' +
      '<select data-bind="shipCargo"><option value="ALL"' + (state.shipCargo === "ALL" ? " selected" : "") + '>Any Cargo</option><option value="has"' + (state.shipCargo === "has" ? " selected" : "") + '>Has Cargo (&gt;0 SCU)</option><option value="50"' + (state.shipCargo === "50" ? " selected" : "") + '>50+ SCU</option><option value="200"' + (state.shipCargo === "200" ? " selected" : "") + '>200+ SCU</option><option value="500"' + (state.shipCargo === "500" ? " selected" : "") + '>500+ SCU</option></select>' +
      '<select data-bind="shipSort"><option value="cargo"' + (state.shipSort === "cargo" ? " selected" : "") + '>Sort: Cargo SCU</option><option value="name"' + (state.shipSort === "name" ? " selected" : "") + '>Sort: Name</option><option value="auec"' + (state.shipSort === "auec" ? " selected" : "") + '>Sort: aUEC Price</option><option value="msrp"' + (state.shipSort === "msrp" ? " selected" : "") + '>Sort: Pledge USD</option><option value="crew"' + (state.shipSort === "crew" ? " selected" : "") + '>Sort: Max Crew</option></select>' +
      '<button class="chip-btn ' + (state.shipOnlyWikelo ? "active" : "") + '" data-action="toggleShipWikelo">Wikelo</button>' +
      '<button class="chip-btn ' + (state.shipOnlyOwned ? "active" : "") + '" data-action="toggleShipOwned">Owned</button>' +
      '<span class="result-meta">' + fmtNum(list.length) + " hulls</span>" +
    "</div>" +
    bodyHtml + (state.shipOnlyOwned ? removedFleetHtml(state.fleet.ships,false) : "");
  }

  function renderMining() {
    if (!window.MINING_DATA) {
      ensureData(["mining", "media", "trade", "prices"]).then(loaded => { if (loaded && state.view === "mining") renderContent(); });
      return secBanner("mining", "Mining Reference", "Loading mining data...") + '<div class="empty">Loading mining reference...</div>';
    }
    const q = state.miningQuery.trim().toLowerCase();
    const subTabs = '<div class="subtabs">' +
      ["ores:Ores & Gems (" + window.MINING_DATA.ores.length + ")", "lasers:Lasers (" + window.MINING_DATA.lasers.length + ")", "modules:Modules (" + window.MINING_DATA.modules.length + ")", "gadgets:Gadgets (" + window.MINING_DATA.gadgets.length + ")"].map(s => {
        const [id, lbl] = s.split(":");
        return '<button class="subtab ' + (state.miningTab === id ? "active" : "") + '" data-action="miningTab" data-val="' + id + '">' + lbl + "</button>";
      }).join("") + "</div>";

    let rowsHtml = "";
    if (state.miningTab === "ores") {
      let ores = window.MINING_DATA.ores;
      if (state.miningMethod !== "ALL") ores = ores.filter(o => o.method === state.miningMethod);
      if (q) ores = ores.filter(o => (o.n + " " + o.spawns + " " + o.notes).toLowerCase().includes(q));
      rowsHtml = ores.map(o => {
        const key = "ore:" + o.n;
        const open = state.openRows.has(key);
        const imgUrl = getItemImg(o.n);
        return '<div class="item-row ' + (open ? "open" : "") + '">' +
          '<div class="row-head has-thumb mining-row-head" data-action="toggleRow" data-key="' + esc(key) + '">' +
            '<span class="row-chev">' + ico("chev") + "</span>" +
            thumbBox(imgUrl, o.n, "row-thumb", "ore") +
            '<span class="row-name"><span class="rar-dot rar-' + esc(o.r || "common") + '"></span>' + esc(o.n) + ' <span class="tag">' + esc(o.method) + "</span></span>" +
            '<span class="col-meta mono">Res ' + (o.apiRes != null ? o.apiRes + "%" : "—") + " · Inst " + (o.apiInst != null ? o.apiInst : "—") + "</span>" +
            '<span class="col-size mono">' + esc(o.val || "—") + "</span>" +
            '<span class="verdict ' + verdictClass(o.vc) + '">' + esc(o.ver || o.vc || "Sell") + "</span>" +
          "</div>" +
          (open ? '<div class="row-detail"><div class="item-detail-layout' + (imgUrl ? "" : " no-detail-img") + '">' +
            (imgUrl ? thumbBox(imgUrl, o.n, "item-detail-img", "ore") : "") +
            '<div class="detail-grid">' +
              '<div class="dg-item"><span class="dg-lbl">Spawns</span><span class="dg-val">' + esc(o.spawns || "—") + "</span></div>" +
              '<div class="dg-item"><span class="dg-lbl">Raw vs Refined</span><span class="dg-val mono">' + esc(o.rawVal || "—") + " -> " + esc(o.val || "—") + "</span></div>" +
              '<div class="dg-item"><span class="dg-lbl">Rock Types</span><span class="dg-val">' + esc(o.rocks || "—") + "</span></div>" +
              '<div class="dg-item"><span class="dg-lbl">Exact Stats</span><span class="dg-val mono">Resistance ' + (o.apiRes ?? "—") + "% · Instability " + (o.apiInst ?? "—") + " · Density " + (o.apiDens ?? "—") + (o.apiDecay ? " · Decay " + o.apiDecay + "/s" : "") + "</span></div>" +
              (o.notes ? '<div class="dg-item full"><span class="dg-lbl">Notes</span><span class="dg-val">' + esc(o.notes) + "</span></div>" : "") +
            "</div></div></div>" : "") +
        "</div>";
      }).join("");
    } else {
      const arr = window.MINING_DATA[state.miningTab] || [];
      const filtered = q ? arr.filter(x => (x.name + " " + (x.mfr || "") + " " + (x.shops || "")).toLowerCase().includes(q)) : arr;
      rowsHtml = filtered.map(x => {
        const key = "mgear:" + state.miningTab + ":" + x.name;
        const open = state.openRows.has(key);
        const imgUrl = getItemImg(x.name);
        const modsStr = Object.entries(x.mods || {}).map(([k, v]) => k.replace(/_/g, " ") + " " + (v > 0 ? "+" : "") + v + "%").join(" · ");
        const eUrl = erkulItemUrl(x.name);
        return '<div class="item-row ' + (open ? "open" : "") + '">' +
          '<div class="row-head has-thumb" data-action="toggleRow" data-key="' + esc(key) + '">' +
            '<span class="row-chev">' + ico("chev") + "</span>" +
            thumbBox(imgUrl, x.name, "row-thumb", "mining") +
            '<span class="row-name">' + esc(x.name) + (x.size ? ' <span class="tag">' + esc(x.size) + "</span>" : "") + (x.kind ? ' <span class="tag">' + esc(x.kind) + "</span>" : "") + "</span>" +
            '<span class="col-meta mono">' + esc(modsStr || "—") + "</span>" +
            '<span class="col-size mono">' + esc(x.price || (x.slots != null ? x.slots + " slots" : "—")) + "</span>" +
          "</div>" +
          (open ? '<div class="row-detail"><div class="item-detail-layout' + (imgUrl ? "" : " no-detail-img") + '">' +
            (imgUrl ? thumbBox(imgUrl, x.name, "item-detail-img", "mining") : "") +
            '<div class="detail-grid">' +
              '<div class="dg-item"><span class="dg-lbl">Manufacturer</span><span class="dg-val">' + esc(x.mfr || "—") + "</span></div>" +
              '<div class="dg-item"><span class="dg-lbl">Where to Buy / Get</span><span class="dg-val">' + esc(x.shops || "—") + "</span></div>" +
              '<div class="dg-item full"><span class="dg-lbl">Exact Percentage Modifiers</span><span class="dg-val mono">' + esc(modsStr || "None") + "</span></div>" +
            '</div></div><div class="detail-actions">' +
              (eUrl ? '<a class="btn-sm" href="' + esc(eUrl) + '" target="_blank" rel="noopener">' + ico("ext") + "Open in Erkul</a>" : "") +
            "</div></div>" : "") +
        "</div>";
      }).join("");
    }

    return secBanner("mining", "Mining Reference", "Mineral photos, exact resistance/instability percentages, ship/ROC/hand ores, lasers, modules & gadgets") +
      subTabs +
      '<div class="filter-bar">' +
        '<div class="search-field">' + ico("search") + '<input type="text" data-bind="miningQuery" value="' + esc(state.miningQuery) + '" placeholder="Filter mining data..."></div>' +
        (state.miningTab === "ores" ? '<select data-bind="miningMethod"><option value="ALL">All Methods</option><option value="Ship"' + (state.miningMethod === "Ship" ? " selected" : "") + '>Ship Mining</option><option value="ROC"' + (state.miningMethod === "ROC" ? " selected" : "") + '>ROC</option><option value="Hand"' + (state.miningMethod === "Hand" ? " selected" : "") + '>Hand</option></select>' : "") +
      "</div>" +
      '<div class="list-wrap">' + (rowsHtml || '<div class="empty">No matching mining entries.</div>') + "</div>";
  }

  function getBpHave(bpId, idx) {
    const p = state.bpProgress && state.bpProgress[bpId];
    return p ? Math.max(0, Number(p[idx]) || 0) : 0;
  }
  function getBpChecked(bpId, idx, need) {
    return Boolean(state.bpChecks && state.bpChecks[bpId + ":" + idx]) || getBpHave(bpId, idx) >= need;
  }
  function renderCrafting() {
    if (!window.CRAFTING_DATA) {
      ensureData(["crafting", "media", "mining", "trade", "prices", "erkul", "wikelo", "loot-core"]).then(loaded => { if (loaded && state.view === "crafting") renderContent(); });
      return secBanner("crafting", "Crafting Blueprints", "Loading Alpha 5.0 fabricator recipes...") + '<div class="empty">Loading crafting blueprints...</div>';
    }
    const subTabs = '<div class="subtabs">' +
      '<button class="subtab ' + (state.craftTab === "recipes" ? "active" : "") + '" data-action="craftTab" data-val="recipes">All Blueprints <span class="cnt">' + fmtNum(window.CRAFTING_DATA.total) + "</span></button>" +
      '<button class="subtab ' + (state.craftTab === "planner" ? "active" : "") + '" data-action="craftTab" data-val="planner">Crafting Planner <span class="cnt">' + state.plannerQueue.length + "</span></button>" +
    "</div>";

    if (state.craftTab === "planner") {
      // Per-blueprint collapsible cards (NOT merged!) + optional Combined Totals collapsed by default
      const grandTotals = {};
      let grandCost = 0;

      const cardsHtml = state.plannerQueue.map((entry, idx) => {
        const r = window.CRAFTING_DATA.recipes.find(x => x.id === entry.id);
        if (!r) return "";
        const qty = Math.max(1, Number(entry.qty || 1));
        const collapsed = state.collapsedPlans.has(r.id);
        const fbIco = catIconName(r.cat);

        // Aggregate identical ingredients within this single blueprint card
        const bpIngs = {};
        let bpCost = 0;
        (r.ings || []).forEach(ing => {
          const k = ing.n + "|" + (ing.u || "×") + "|" + (ing.mq || 0);
          const lineQty = Number(ing.q || 1) * qty;
          if (!bpIngs[k]) bpIngs[k] = { n: ing.n, q: 0, u: ing.u || "×", mq: ing.mq || 0 };
          bpIngs[k].q = Math.round((bpIngs[k].q + lineQty) * 100) / 100;

          // Accumulate into grand totals
          const gk = ing.n + "|" + (ing.u || "×");
          if (!grandTotals[gk]) grandTotals[gk] = { n: ing.n, q: 0, u: ing.u || "×", mq: 0 };
          grandTotals[gk].q = Math.round((grandTotals[gk].q + lineQty) * 100) / 100;
          if ((ing.mq || 0) > grandTotals[gk].mq) grandTotals[gk].mq = ing.mq;
        });

        const ingArr = Object.values(bpIngs);
        let readyCount = 0;
        const matRows = ingArr.map((it, ingIdx) => {
          const info = resolveMaterialInfo(it.n);
          const estCost = (info.bestBuyPrice && it.u === "SCU") ? Math.round(info.bestBuyPrice * it.q) : null;
          if (estCost) { bpCost += estCost; grandCost += estCost; }
          const mKey = "plan:" + r.id + ":" + it.n;
          const mOpen = state.openMats.has(mKey);
          const have = getBpHave(r.id, ingIdx);
          const checked = getBpChecked(r.id, ingIdx, it.q);
          if (checked) readyCount++;
          const stepDelta = it.u === "SCU" ? 0.5 : 1;
          return '<div class="mat-item ' + (mOpen ? "open" : "") + (checked ? " mat-done" : "") + '">' +
            '<div class="mat-row plan-mat-row" data-action="toggleMat" data-key="' + esc(mKey) + '">' +
              '<span class="row-chev">' + ico("chev") + "</span>" +
              thumbBox(info.img, it.n, "mat-thumb", info.ore ? "ore" : "loot") +
              '<span class="mat-name">' + esc(it.n) + (it.mq > 1 ? ' <span class="tag tag-wikelo mono">Q' + it.mq + "+</span>" : "") + "</span>" +
              '<span class="mat-qty mono">' + it.q + " " + esc(it.u) + "</span>" +
              '<span class="mat-where">' + esc(shortGetSummary(it.n)) + "</span>" +
              '<div class="plan-ing-ctrl mono">' +
                '<button class="btn-xs ' + (checked ? "active" : "") + '" data-action="toggleBpCheck" data-bp="' + esc(r.id) + '" data-idx="' + ingIdx + '" data-need="' + it.q + '" title="Mark ready" aria-label="Mark ' + esc(it.n) + ' ready">' + ico("check") + "</button>" +
                '<button class="btn-xs" data-action="bpStep" data-bp="' + esc(r.id) + '" data-idx="' + ingIdx + '" data-delta="' + (-stepDelta) + '" data-need="' + it.q + '">−</button>' +
                '<span>' + have + "/" + it.q + "</span>" +
                '<button class="btn-xs" data-action="bpStep" data-bp="' + esc(r.id) + '" data-idx="' + ingIdx + '" data-delta="' + stepDelta + '" data-need="' + it.q + '">+</button>' +
              "</div>" +
            "</div>" +
            (mOpen ? renderMaterialDropdown(it.n, it.mq) : "") +
          "</div>";
        }).join("");

        return '<div class="plan-card ' + (collapsed ? "collapsed" : "") + '">' +
          '<div class="plan-card-hd">' +
            '<button class="plan-toggle" data-action="togglePlanCard" data-id="' + esc(r.id) + '">' +
              '<span class="row-chev">' + ico("chev") + "</span>" +
              thumbBox(getItemImg(r.n), r.n, "row-thumb", fbIco) +
              '<div class="plan-title"><strong>' + esc(r.n) + '</strong><span class="muted">' + esc(r.cat) + " · " + esc(r.tl || "—") + " · " + readyCount + "/" + ingArr.length + " ready</span></div>" +
            "</button>" +
            '<div class="plan-controls">' +
              '<span class="plan-sub mono">' + (bpCost > 0 ? "Est. buy: " + fmtNum(bpCost) + " aUEC" : "Gather / Mine") + "</span>" +
              '<div class="qty-controls mono">' +
                '<button class="btn-xs" data-action="planQty" data-idx="' + idx + '" data-delta="-1">−</button>' +
                '<span>' + qty + "×</span>" +
                '<button class="btn-xs" data-action="planQty" data-idx="' + idx + '" data-delta="1">+</button>' +
              "</div>" +
              '<button class="btn-xs" data-action="removePlan" data-idx="' + idx + '" title="Remove">' + ico("close") + "</button>" +
            "</div>" +
          "</div>" +
          (collapsed ? "" : '<div class="plan-card-body">' + matRows + ((r.ings||[]).length ? '<div class="detail-actions">' + gpStartButton("crafting", r.id) + '</div>' : "") + "</div>") +
        "</div>";
      }).join("");

      const combinedRows = Object.values(grandTotals).map(it => {
        const info = resolveMaterialInfo(it.n);
        const estCost = info.bestBuyPrice ? Math.round(info.bestBuyPrice * it.q) : null;
        const mKey = "plancomb:" + it.n;
        const mOpen = state.openMats.has(mKey);
        return '<div class="mat-item ' + (mOpen ? "open" : "") + '">' +
          '<div class="mat-row" data-action="toggleMat" data-key="' + esc(mKey) + '">' +
            '<span class="row-chev">' + ico("chev") + "</span>" +
            thumbBox(info.img, it.n, "mat-thumb", info.ore ? "ore" : "loot") +
            '<span class="mat-name">' + esc(it.n) + (it.mq > 1 ? ' <span class="tag tag-wikelo mono">Q' + it.mq + "+</span>" : "") + "</span>" +
            '<span class="mat-qty mono">' + it.q + " " + esc(it.u) + "</span>" +
            '<span class="mat-where">' + esc(shortGetSummary(it.n)) + "</span>" +
            '<span class="mat-cost mono">' + (estCost ? fmtNum(estCost) + " aUEC" : "Gather") + "</span>" +
          "</div>" +
          (mOpen ? renderMaterialDropdown(it.n, it.mq) : "") +
        "</div>";
      }).join("");

      const combinedBox = state.plannerQueue.length ? '<div class="plan-card combined-card ' + (state.combinedOpen ? "" : "collapsed") + '">' +
        '<div class="plan-card-hd">' +
          '<button class="plan-toggle" data-action="toggleCombined">' +
            '<span class="row-chev">' + ico("chev") + "</span>" +
            '<div class="plan-title"><strong>Combined Totals (Optional)</strong><span class="muted">' + Object.keys(grandTotals).length + " unique materials across " + state.plannerQueue.length + " blueprints · Click to " + (state.combinedOpen ? "collapse" : "expand") + "</span></div>" +
          "</button>" +
          '<span class="plan-sub mono">' + (grandCost > 0 ? "Grand est. buy: " + fmtNum(grandCost) + " aUEC" : "Gather / Mine") + "</span>" +
        "</div>" +
        (state.combinedOpen ? '<div class="plan-card-body">' + combinedRows + "</div>" : "") +
      "</div>" : "";

      return secBanner("crafting", "Crafting Planner",
        "Each queued blueprint stays in its own card with quantity stepper, cost subtotal & clickable material dropdowns",
        '<button class="btn-sm active" data-action="craftTab" data-val="recipes">' + ico("plus") + "Add More Blueprints</button>"
      ) + subTabs +
      (state.plannerQueue.length ? '<div class="plan-stack">' + cardsHtml + combinedBox + "</div>" : '<div class="empty">No blueprints queued yet. Click "Add to Planner" on any recipe.</div>');
    }

    const q = state.craftQuery.trim().toLowerCase();
    let list = window.CRAFTING_DATA.recipes;
    if (state.craftCat !== "ALL") list = list.filter(r => r.cat === state.craftCat);
    if (q) list = list.filter(r => (r.n + " " + r.cat + " " + (r.sub || "")).toLowerCase().includes(q));
    const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
    if (state.pendingFocusRow && state.pendingFocusRow.startsWith("craft:")) {
      const focusIdx = list.findIndex(r => ("craft:" + r.id) === state.pendingFocusRow);
      if (focusIdx >= 0) state.craftPage = Math.floor(focusIdx / PAGE_SIZE) + 1;
    }
    if (state.craftPage > totalPages) state.craftPage = 1;
    const slice = list.slice((state.craftPage - 1) * PAGE_SIZE, state.craftPage * PAGE_SIZE);

    const rowsHtml = slice.map(r => {
      const key = "craft:" + r.id;
      const open = state.openRows.has(key);
      const inPlan = state.plannerQueue.some(x => x.id === r.id);
      const imgUrl = getItemImg(r.n);
      const fbIco = catIconName(r.cat);
      const eUrl = ERKUL_EXCLUDED_BPS.has(r.id) ? null : (erkulBpUrl(r.id) || erkulItemUrl(r.n));

      let ingListHtml = "";
      if (open) {
        ingListHtml = '<div class="mat-list">' + (r.ings || []).map((ing, idx) => {
          const mKey = "craft:" + r.id + ":" + idx + ":" + ing.n;
          const mOpen = state.openMats.has(mKey);
          const info = resolveMaterialInfo(ing.n);
          return '<div class="mat-item ' + (mOpen ? "open" : "") + '">' +
            '<div class="mat-row" data-action="toggleMat" data-key="' + esc(mKey) + '">' +
              '<span class="row-chev">' + ico("chev") + "</span>" +
              thumbBox(info.img, ing.n, "mat-thumb", info.ore ? "ore" : "loot") +
              '<span class="mat-name">' + esc(ing.n) + (ing.mq > 1 ? ' <span class="tag tag-wikelo mono">Q' + ing.mq + "+</span>" : "") + "</span>" +
              '<span class="mat-qty mono">' + ing.q + " " + esc(ing.u || "×") + "</span>" +
              '<span class="mat-where">' + esc(shortGetSummary(ing.n)) + "</span>" +
            "</div>" +
            (mOpen ? renderMaterialDropdown(ing.n, ing.mq) : "") +
          "</div>";
        }).join("") + "</div>";
      }

      return '<div class="item-row ' + (open ? "open" : "") + '">' +
        '<div class="row-head has-thumb craft-row-head" data-action="toggleRow" data-key="' + esc(key) + '">' +
          '<span class="row-chev">' + ico("chev") + "</span>" +
          thumbBox(imgUrl, r.n, "row-thumb", fbIco) +
          '<span class="row-name"><span class="rar-dot rar-' + esc(r.r || "common") + '"></span>' + esc(r.n) + "</span>" +
          '<span class="col-meta">' + esc(r.cat) + (r.sub ? " · " + esc(r.sub) : "") + "</span>" +
          '<span class="col-size mono">' + esc(r.tl || "—") + " · " + (r.ings ? r.ings.length : 0) + " ing.</span>" +
        "</div>" +
        (open ? '<div class="row-detail"><div class="item-detail-layout' + (imgUrl ? "" : " no-detail-img") + '">' +
          (imgUrl ? thumbBox(imgUrl, r.n, "item-detail-img", fbIco) : "") +
          '<div class="detail-grid">' +
            (r.srcN ? '<div class="dg-item full"><span class="dg-lbl">Blueprint Source</span><span class="dg-val">' + esc(r.srcN) + "</span></div>" : "") +
            '<div class="dg-item full"><span class="dg-lbl">Required Materials (Click Any Material for Full Sources & Stats)</span>' + ingListHtml + "</div>" +
          '</div></div><div class="detail-actions">' +
            '<button class="btn-sm ' + (inPlan ? "active" : "") + '" data-action="togglePlanner" data-id="' + esc(r.id) + '">' + ico(inPlan ? "check" : "plus") + (inPlan ? "In Planner" : "Add to Planner") + "</button>"  +
            ((r.ings||[]).length ? gpStartButton("crafting", r.id) : "") +
            (eUrl ? '<a class="btn-sm" href="' + esc(eUrl) + '" target="_blank" rel="noopener">' + ico("ext") + "Compare in Erkul</a>" : "") +
          "</div></div>" : "") +
      "</div>";
    }).join("");

    const pager = totalPages > 1 ? '<div class="pager">' +
      '<button class="btn-sm" data-action="craftPage" data-val="' + Math.max(1, state.craftPage - 1) + '"' + (state.craftPage === 1 ? " disabled" : "") + ">Prev</button>" +
      '<span class="mono">Page ' + state.craftPage + " / " + totalPages + "</span>" +
      '<button class="btn-sm" data-action="craftPage" data-val="' + Math.min(totalPages, state.craftPage + 1) + '"' + (state.craftPage === totalPages ? " disabled" : "") + ">Next</button>" +
    "</div>" : "";

    return secBanner("crafting", "Crafting Blueprints", fmtNum(window.CRAFTING_DATA.total) + " Alpha 5.0 fabricator recipes · Click any ingredient for inline mining, loot & buy sources") +
      subTabs +
      '<div class="filter-bar">' +
        '<div class="search-field">' + ico("search") + '<input type="text" data-bind="craftQuery" value="' + esc(state.craftQuery) + '" placeholder="Search blueprints (QuadraCell, FR-86, Metamaterial)..."></div>' +
        '<select data-bind="craftCat"><option value="ALL">All Categories</option>' + window.CRAFTING_DATA.categories.map(c => '<option value="' + esc(c) + '"' + (state.craftCat === c ? " selected" : "") + ">" + esc(c) + "</option>").join("") + "</select>" +
        '<span class="result-meta">' + fmtNum(list.length) + " recipes</span>" +
      "</div>" +
      '<div class="list-wrap">' + (rowsHtml || '<div class="empty">No matching blueprints.</div>') + "</div>" + pager;
  }

  function isWikeloStarred(id) {
    return Array.isArray(state.wikeloStars) && state.wikeloStars.includes(String(id));
  }
  function getWikHave(tradeId, idx) {
    const p = state.wikeloProgress && state.wikeloProgress[tradeId];
    return p ? Math.max(0, Number(p[idx]) || 0) : 0;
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

  function wikGroupTrade(id) {
    return window.WDATA ? window.WDATA.trades.find(t => String(t.id) === String(id)) : null;
  }
  function wikGroupName(id) {
    const m = state.wikeloGroupNames;
    return m && Object.prototype.hasOwnProperty.call(m, String(id)) ? m[String(id)] : "";
  }
  function wikGroupTitle(t) {
    const custom = wikGroupName(t.id);
    if (custom) return "<strong>" + esc(custom) + '</strong><span class="muted wik-grp-original">' + esc(t.name) + (t.category ? " · " + esc(t.category) : "") + "</span>";
    return "<strong>" + esc(t.name) + '</strong><span class="muted">' + esc(t.category || "") + "</span>";
  }
  let wikEdit = null;
  let wikRendering = false;
  function wikEditInput(t) {
    return '<input type="text" class="wik-grp-name-input" data-wik-name="' + esc(t.id) + '" maxlength="40" autocomplete="off" enterkeyhint="done" aria-label="Custom name for ' + esc(t.name) + '" placeholder="' + esc(t.name) + '" value="' + esc(wikEdit.draft) + '">';
  }
  function wikFindGroup(id) {
    return [...document.querySelectorAll(".wik-grp-main")].find(el => el.getAttribute("data-wik-id") === String(id)) || null;
  }
  function wikStartRename(id) {
    id = String(id);
    if (wikEdit && wikEdit.id === id) { wikFinishRename(true, true); return; }
    if (wikEdit) wikFinishRename(true, false);
    const t = wikGroupTrade(id), main = wikFindGroup(id);
    if (!t || !main) return;
    wikEdit = { id: id, draft: wikGroupName(id) || String(t.name), dirty: false };
    main.classList.add("editing");
    main.querySelector(".wik-grp-toggle").insertAdjacentHTML("afterend", wikEditInput(t));
    const input = main.querySelector(".wik-grp-name-input");
    input.focus({ preventScroll: true });
    input.select();
  }
  function wikCommitRename(save) {
    if (!wikEdit) return;
    const ed = wikEdit;
    wikEdit = null;
    const t = wikGroupTrade(ed.id);
    if (!save || !ed.dirty || !t) return;
    let name = wikCleanName(ed.draft);
    if (name === String(t.name)) name = "";
    if (name === wikGroupName(ed.id)) return;
    const entries = Object.entries(wikCleanNames(state.wikeloGroupNames)).filter(([id]) => id !== ed.id);
    if (name) entries.push([ed.id, name]);
    state.wikeloGroupNames = Object.fromEntries(entries);
    acPersist();
  }
  function wikFinishRename(save, restoreFocus) {
    if (!wikEdit) return;
    const id = wikEdit.id;
    const main = wikFindGroup(id);
    const input = main && main.querySelector(".wik-grp-name-input");
    if (input) wikEdit.draft = input.value;
    wikCommitRename(save);
    const t = wikGroupTrade(id);
    if (!main || !t) return;
    main.classList.remove("editing");
    main.querySelectorAll(".wik-grp-name-input").forEach(el => el.remove());
    const title = main.querySelector(".wik-grp-title");
    if (title) title.innerHTML = wikGroupTitle(t);
    if (restoreFocus) {
      const btn = main.querySelector(".wik-grp-rename");
      if (btn) btn.focus({ preventScroll: true });
    }
  }

  function renderWikelo() {
    if (!window.WDATA) {
      ensureData(["wikelo", "media", "mining", "trade", "prices", "erkul", "loot-core"]).then(loaded => { if (loaded && state.view === "wikelo") renderContent(); });
      return secBanner("wikelo", "Wikelo Trades", "Loading Wikelo contracts...") + '<div class="empty">Loading Wikelo trades...</div>';
    }
    const q = state.wikeloQuery.trim().toLowerCase();
    let list = window.WDATA.trades;
    if (state.wikeloOnlyStarred) list = list.filter(t => isWikeloStarred(t.id));
    if (state.wikeloCat !== "ALL") list = list.filter(t => t.category === state.wikeloCat);
    if (q) list = list.filter(t => (t.name + " " + (t.contract || "") + " " + (t.what || "")).toLowerCase().includes(q));

    const starredTrades = window.WDATA.trades.filter(t => isWikeloStarred(t.id));
    let overviewHtml = "";
    if (starredTrades.length) {
      // Starred checklist grouped by reward: one collapsible section per starred trade (ships first),
      // each with its own items, progress and +/- counters. Combined totals stay available, collapsed.
      const combined = new Map();
      const isShipTrade = t => /ship|vehicle/i.test(t.category || "");
      const ordered = starredTrades.slice().sort((a, b) => (isShipTrade(b) - isShipTrade(a)) || a.name.localeCompare(b.name));
      let allDone = 0, allItems = 0;
      const groups = ordered.map(t => {
        const items = t.items || [];
        let doneItems = 0;
        const rows = items.map((it, idx) => {
          const have = getWikHave(t.id, idx);
          const done = have >= it.qty;
          if (done) doneItems++;
          const k = norm(it.item) + "|" + (it.unit || "×");
          if (!combined.has(k)) combined.set(k, { item: it.item, unit: it.unit || "×", need: 0, have: 0 });
          const cur = combined.get(k);
          cur.need += Number(it.qty) || 0;
          cur.have += Math.min(Number(it.qty) || 0, have);
          const mKey = "wikov:" + t.id + ":" + idx + ":" + it.item;
          const mOpen = state.openMats.has(mKey);
          const info = resolveMaterialInfo(it.item);
          return '<div class="mat-item ' + (mOpen ? "open" : "") + (done ? " mat-done" : "") + '">' +
            '<div class="mat-row plan-mat-row" data-action="toggleMat" data-key="' + esc(mKey) + '">' +
              '<span class="row-chev">' + ico("chev") + "</span>" +
              thumbBox(info.img, it.item, "mat-thumb", info.ore ? "ore" : "wikelo") +
              '<span class="mat-name">' + esc(it.item) + "</span>" +
              '<span class="mat-where">' + esc(shortGetSummary(it.item)) + "</span>" +
              '<div class="plan-ing-ctrl mono">' +
                '<button class="btn-xs" data-action="wikStep" data-trade="' + esc(t.id) + '" data-idx="' + idx + '" data-delta="-1" data-need="' + it.qty + '" aria-label="One less ' + esc(it.item) + '">−</button>' +
                "<span>" + have + "/" + it.qty + (it.unit && it.unit !== "×" ? " " + esc(it.unit) : "") + "</span>" +
                '<button class="btn-xs" data-action="wikStep" data-trade="' + esc(t.id) + '" data-idx="' + idx + '" data-delta="1" data-need="' + it.qty + '" aria-label="One more ' + esc(it.item) + '">+</button>' +
              "</div>" +
            "</div>" +
            (mOpen ? renderMaterialDropdown(it.item, 0) : "") +
          "</div>";
        }).join("");
        allDone += doneItems; allItems += items.length;
        const gKey = "wikgrpc:" + t.id;
        const open = !state.openMats.has(gKey);
        const pct = items.length ? Math.round(doneItems / items.length * 100) : 0;
        const editing = !!wikEdit && wikEdit.id === String(t.id);
        return '<section class="wik-grp' + (open ? " open" : "") + (pct === 100 ? " wik-grp-done" : "") + '">' +
          '<div class="wik-grp-head">' +
            '<div class="wik-grp-main' + (editing ? " editing" : "") + '" data-wik-id="' + esc(t.id) + '">' +
            '<button type="button" class="wik-grp-toggle" data-action="toggleMat" data-key="' + esc(gKey) + '" aria-expanded="' + open + '">' +
              '<span class="row-chev">' + ico("chev") + "</span>" +
              thumbBox(getItemImg(t.name), t.name, "mat-thumb", isShipTrade(t) ? "ship" : "wikelo") +
              '<span class="wik-grp-title">' + wikGroupTitle(t) + "</span>" +
            "</button>" +
            (editing ? wikEditInput(t) : "") +
            '<button type="button" class="btn-xs wik-grp-rename" data-wik-rename="' + esc(t.id) + '" aria-label="Rename ' + esc(wikGroupName(t.id) || t.name) + '" title="Rename group"><span class="ico"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M13.5 3.5L16.5 6.5L7.5 15.5L3.5 16.5L4.5 12.5L13.5 3.5Z"/><path d="M11.5 5.5L14.5 8.5"/></svg></span></button>' +
            "</div>" +
            '<div class="wik-grp-prog"><span class="mono">' + doneItems + "/" + items.length + " items</span>" +
              '<span class="wik-grp-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '" aria-label="' + esc(t.name) + ' progress"><i style="width:' + pct + '%"></i></span></div>' +
            '<div class="wik-grp-actions">' +
              '<button type="button" class="btn-xs" data-action="wikOpenContract" data-val="' + esc(t.id) + '">Contract</button>' +
              '<button type="button" class="btn-xs" data-action="toggleWikeloStar" data-val="' + esc(t.id) + '" aria-label="Unstar ' + esc(t.name) + '" title="Unstar">' + ico("close") + "</button>" +
            "</div>" +
          "</div>" +
          (open ? '<div class="mat-list wik-grp-items">' + rows + "</div>" : "") +
        "</section>";
      }).join("");
      const cOpen = state.openMats.has("wikov-combined");
      const combRows = !cOpen ? "" : [...combined.values()].map(c => {
        const info = resolveMaterialInfo(c.item);
        const mKey = "wikovc:" + c.item;
        const mOpen = state.openMats.has(mKey);
        const rem = Math.max(0, c.need - c.have);
        return '<div class="mat-item ' + (mOpen ? "open" : "") + (rem === 0 ? " mat-done" : "") + '">' +
          '<div class="mat-row" data-action="toggleMat" data-key="' + esc(mKey) + '">' +
            '<span class="row-chev">' + ico("chev") + "</span>" +
            thumbBox(info.img, c.item, "mat-thumb", info.ore ? "ore" : "wikelo") +
            '<span class="mat-name">' + esc(c.item) + "</span>" +
            '<span class="mat-qty mono">' + c.have + " / " + c.need + " " + esc(c.unit) + "</span>" +
            '<span class="mat-where">' + esc(shortGetSummary(c.item)) + "</span>" +
            '<span class="mat-cost mono">' + (rem === 0 ? "Done" : rem + " left") + "</span>" +
          "</div>" +
          (mOpen ? renderMaterialDropdown(c.item, 0) : "") +
        "</div>";
      }).join("");
      overviewHtml = '<div class="panel-box wik-overview">' +
        '<div class="panel-head"><span>Starred Wikelo Checklist (' + starredTrades.length + ' starred)</span><span class="mono muted">' + allDone + "/" + allItems + " items done</span></div>" +
        '<div class="wik-grps">' + groups + "</div>" +
        '<div class="wik-combined">' +
          '<button type="button" class="btn-sm' + (cOpen ? " active" : "") + '" data-action="toggleMat" data-key="wikov-combined" aria-expanded="' + cOpen + '">' + ico("chev") + "Combined totals across all starred (" + combined.size + " unique items)</button>" +
          (cOpen ? '<div class="mat-list" style="margin-top:8px">' + combRows + "</div>" : "") +
        "</div>" +
      "</div>";
    }

    const metaCards = Object.entries(window.WDATA.metamaterials || {}).map(([name, m]) =>
      '<div class="meta-card"><div class="meta-name">' + esc(name) + ' <span class="mono muted">' + esc(m.craftTime) + "</span></div>" +
      '<div class="meta-ings-list">' + (m.ingredients || []).map((i, idx) => {
        const mKey = "meta:" + name + ":" + idx + ":" + i.item;
        const mOpen = state.openMats.has(mKey);
        return '<div class="meta-ing-wrap">' +
          '<button class="mat-ref-btn ' + (mOpen ? "active" : "") + '" data-action="toggleMat" data-key="' + esc(mKey) + '">' +
            esc(i.qty + " " + i.unit + " " + i.item + (i.minQuality ? " Q" + i.minQuality + "+" : "")) +
          "</button>" +
          (mOpen ? renderMaterialDropdown(i.item, i.minQuality) : "") +
        "</div>";
      }).join("") + "</div></div>"
    ).join("");

    const rowsHtml = list.map(t => {
      const key = "wikelo:" + t.id;
      const open = state.openRows.has(key);
      const listed = isListed(key);
      const starred = isWikeloStarred(t.id);
      const imgUrl = getItemImg(t.name);
      const isShipCat = /ship|vehicle/i.test(t.category || "");
      const wikErkulUrl = erkulShipUrlForWikelo(t) || erkulItemUrl(t.name);

      let turnInHtml = "";
      if (open) {
        turnInHtml = '<div class="mat-list">' + (t.items || []).map((it, idx) => {
          const mKey = "wik:" + t.id + ":" + idx + ":" + it.item;
          const mOpen = state.openMats.has(mKey);
          const info = resolveMaterialInfo(it.item);
          const have = getWikHave(t.id, idx);
          const done = have >= it.qty;
          return '<div class="mat-item ' + (mOpen ? "open" : "") + (done ? " mat-done" : "") + '">' +
            '<div class="mat-row plan-mat-row" data-action="toggleMat" data-key="' + esc(mKey) + '">' +
              '<span class="row-chev">' + ico("chev") + "</span>" +
              thumbBox(info.img, it.item, "mat-thumb", info.ore ? "ore" : "wikelo") +
              '<span class="mat-name">' + esc(it.item) + "</span>" +
              '<span class="mat-qty mono">' + it.qty + " " + esc(it.unit || "×") + "</span>" +
              '<span class="mat-where">' + esc(shortGetSummary(it.item)) + "</span>" +
              '<div class="plan-ing-ctrl mono">' +
                '<button class="btn-xs" data-action="wikStep" data-trade="' + esc(t.id) + '" data-idx="' + idx + '" data-delta="-1" data-need="' + it.qty + '">−</button>' +
                '<span>' + have + "/" + it.qty + "</span>" +
                '<button class="btn-xs" data-action="wikStep" data-trade="' + esc(t.id) + '" data-idx="' + idx + '" data-delta="1" data-need="' + it.qty + '">+</button>' +
              "</div>" +
            "</div>" +
            (mOpen ? renderMaterialDropdown(it.item, 0) : "") +
          "</div>";
        }).join("") + "</div>";
      }

      const detailLayoutCls = "item-detail-layout" + (!imgUrl ? " no-detail-img" : (isShipCat ? " has-wide" : ""));
      return '<div class="item-row ' + (open ? "open" : "") + '">' +
        '<div class="row-head has-wide-thumb wikelo-row-head" data-action="toggleRow" data-key="' + esc(key) + '">' +
          '<span class="row-chev">' + ico("chev") + "</span>" +
          thumbBox(imgUrl, t.name, "row-thumb-wide", isShipCat ? "ship" : "wikelo") +
          '<span class="row-name">' + esc(t.name) + (t.exclusive ? ' <span class="tag tag-wikelo">Exclusive</span>' : "") + "</span>" +
          '<span class="col-meta">' + esc(t.category) + " · " + esc(t.contract || "—") + "</span>" +
          '<span class="col-size mono">' + (t.items ? t.items.length : 0) + " items</span>" +
          '<button class="btn-xs wik-star-btn ' + (starred ? "active" : "") + '" data-action="toggleWikeloStar" data-val="' + esc(t.id) + '" aria-label="' + (starred ? "Unstar " : "Star ") + esc(t.name) + '" title="' + (starred ? "Remove from Starred Overview" : "Star for Overview Checklist") + '">' + ico(starred ? "starFill" : "star") + "</button>" +
        "</div>" +
        (open ? '<div class="row-detail"><div class="' + detailLayoutCls + '">' +
          (imgUrl ? thumbBox(imgUrl, t.name, isShipCat ? "item-detail-wide" : "item-detail-img", isShipCat ? "ship" : "wikelo") : "") +
          '<div class="detail-grid">' +
            '<div class="dg-item full"><span class="dg-lbl">Reward Summary</span><span class="dg-val">' + esc(t.what || "—") + "</span></div>" +
            '<div class="dg-item full"><span class="dg-lbl">Required Turn-In Items (Click Any Item for Sources)</span>' + turnInHtml + "</div>" +
          '</div></div><div class="detail-actions">' +
            '<button class="btn-sm ' + (starred ? "active" : "") + '" data-action="toggleWikeloStar" data-val="' + esc(t.id) + '">' + ico(starred ? "starFill" : "star") + (starred ? "Starred" : "Star Trade") + "</button>" +
            '<button class="btn-sm ' + (listed ? "active" : "") + '" data-action="toggleList" data-id="' + esc(key) + '" data-name="' + esc(t.name) + '" data-cat="Wikelo Trade">' + ico(listed ? "check" : "plus") + (listed ? "In My List" : "Track in My List") + "</button>" +
            gpStartButton("wikelo", t.id) +
            (wikErkulUrl ? '<a class="btn-sm" href="' + esc(wikErkulUrl) + '" target="_blank" rel="noopener">' + ico("ext") + "Open in Erkul</a>" : "") +
          "</div></div>" : "") +
      "</div>";
    }).join("");

    return secBanner("wikelo", "Wikelo Trades",
      window.WDATA.trades.length + " contracts · Verified for " + window.WDATA.version + " · Click any turn-in material for inline sources",
      '<button class="btn-sm" data-action="nav" data-val="guide">' + ico("guide") + "Beginner Guide</button>"
    ) +
      overviewHtml +
      '<div class="meta-strip">' + metaCards + "</div>" +
      '<div class="filter-bar">' +
        '<div class="search-field">' + ico("search") + '<input type="text" data-bind="wikeloQuery" value="' + esc(state.wikeloQuery) + '" placeholder="Search Wikelo rewards & contracts..."></div>' +
        '<select data-bind="wikeloCat"><option value="ALL">All Categories</option>' + window.WDATA.categories.map(c => '<option value="' + esc(c) + '"' + (state.wikeloCat === c ? " selected" : "") + ">" + esc(c) + "</option>").join("") + "</select>" +
        '<button class="chip-btn ' + (state.wikeloOnlyStarred ? "active" : "") + '" data-action="toggleWikeloStarFilter">' + ico("star") + "Starred (" + starredTrades.length + ")</button>" +
        '<span class="result-meta">' + list.length + " trades</span>" +
      "</div>" +
      '<div class="list-wrap">' + (rowsHtml || '<div class="empty">No matching Wikelo trades.</div>') + "</div>";
  }

  function renderGuide() {
    if (!window.WDATA) {
      ensureData(["wikelo", "media", "erkul", "ships"]).then(loaded => { if (loaded && state.view === "guide") renderContent(); });
      return secBanner("guide", "Wikelo Beginner Guide", "Loading guide...") + '<div class="empty">Loading Wikelo guide...</div>';
    }
    if (!isDataLoaded("erkul") || !isDataLoaded("ships")) {
      ensureData(["erkul", "ships"]).then(loaded => { if (loaded && state.view === "guide") renderContent(); });
    }
    const shipTrades = window.WDATA.trades.filter(t => t.category === "Ships");
    return secBanner("guide", "Wikelo Beginner Guide",
      "Step-by-step day-1 walkthrough — rep tiers, Favor conversions, Metamaterials, and all " + shipTrades.length + " ship rewards"
    ) +
      '<div class="guide-grid">' +
        '<div class="panel-box"><h3>1. Reputation Tiers</h3><p class="muted">Complete the intro contract "Wikelo Arrive to System" first. Reputation unlocks higher-tier ship & armor exchanges.</p>' +
          '<div class="kpi-mini mono"><div><span>New Customer</span><strong>0 rep</strong></div><div><span>Very Good Customer</span><strong>340 rep</strong></div><div><span>Very Best Customer</span><strong>999 rep</strong></div></div></div>' +
        '<div class="panel-box"><h3>2. Wikelo Favor Conversions</h3><p class="muted">1 Wikelo Favor can be traded using any of these four currencies:</p>' +
          '<ul class="clean-list mono"><li>50 × MG Scrip = 1 Favor</li><li>50 × Council Scrip = 1 Favor</li><li>50 × Carinite = 1 Favor</li><li>12 × Irradiated Valakkar Pearl (AA) = 1 Favor</li></ul></div>' +
        '<div class="panel-box"><h3>3. Polaris Bits & Quantainium</h3><p class="muted">1 Polaris Bit requires 24 SCU of <strong>refined</strong> Quantainium (Idris-P War Special needs 50 Bits = 1,200 SCU).</p>' +
          '<p class="muted">Raw Quantainium decays at 0.07/s in Alpha 5.0 game files — head straight to a refinery once extracted.</p></div>' +
        '<div class="panel-box"><h3>4. Wikelo Ship Rewards (' + shipTrades.length + ')</h3><p class="muted">Click any ship contract to inspect turn-in requirements in Wikelo Trades.</p>' +
          '<div class="tag-row guide-ship-list">' + shipTrades.slice(0, 18).map(t => {
            const eUrl = erkulShipUrlForWikelo(t);
            return '<span class="guide-ship-pill">' +
              '<button class="btn-sm" data-action="jumpWikelo" data-val="' + esc(t.name) + '">' + esc(t.name) + "</button>" +
              (eUrl ? '<a class="btn-xs guide-erkul-link" href="' + esc(eUrl) + '" target="_blank" rel="noopener" aria-label="Open ' + esc(t.name) + ' in Erkul" title="Open ' + esc(t.name) + ' in Erkul">' + ico("ext") + "Erkul</a>" : "") +
            "</span>";
          }).join("") + "</div></div>" +
      "</div>";
  }

  function renderTrade() {
    if (!window.TRADE_DATA) {
      ensureData(["trade", "prices", "media", "mining", "ships"]).then(loaded => { if (loaded && state.view === "trade") renderContent(); });
      return secBanner("trade", "Trade & Commodities", "Loading UEX terminals...") + '<div class="empty">Loading trade data...</div>';
    }
    const subTabs = '<div class="subtabs">' +
      '<button class="subtab ' + (state.tradeTab === "commodities" ? "active" : "") + '" data-action="tradeTab" data-val="commodities">Commodities <span class="cnt">' + window.TRADE_DATA.commodityCount + "</span></button>" +
      '<button class="subtab ' + (state.tradeTab === "routes" ? "active" : "") + '" data-action="tradeTab" data-val="routes">Route Finder</button>' +
    "</div>";

    if (state.tradeTab === "routes") {
      const ship = SHIP_BY_ID[state.routeShipId] || SHIPS.find(s => s.cargo >= 100) || SHIPS[0];
      const scu = Math.max(1, ship ? ship.cargo : 400);
      const budget = Math.max(10000, Number(state.routeBudget) || 500000);
      const routes = window.TRADE_DATA.commodities
        .filter(c => c.bb && c.bs && c.m > 0 && c.bb[1] > 0)
        .map(c => {
          const buyStock = (c.bb[2] != null && Number(c.bb[2]) > 0) ? Number(c.bb[2]) : null;
          const capByStock = buyStock !== null ? Math.min(scu, buyStock) : scu;
          const units = Math.min(capByStock, Math.floor(budget / c.bb[1]));
          const roiPct = Math.round((c.m / c.bb[1]) * 100);
          const singleTerm = ((c.b || []).length <= 1 || (c.s || []).length <= 1);
          const outlier = singleTerm && (roiPct > 150 || (buyStock !== null && buyStock < 5));
          return { c, units, buyStock, roiPct, outlier, profit: units * c.m, buyT: window.TRADE_DATA.terminals[c.bb[0]], sellT: window.TRADE_DATA.terminals[c.bs[0]] };
        })
        .filter(r => r.units > 0 && r.buyT && r.sellT)
        .sort((a, b) => (a.outlier === b.outlier ? b.profit - a.profit : (a.outlier ? 1 : -1)))
        .slice(0, 25);

      const cargoShips = SHIPS.filter(s => s.cargo > 0).sort((a, b) => b.cargo - a.cargo);
      return secBanner("trade", "Trade Route Finder", "Calculates top single-hop profit from live UEX terminal buy/sell data") +
        subTabs +
        '<div class="filter-bar">' +
          '<select data-bind="routeShipId">' + cargoShips.map(s => '<option value="' + esc(s.id) + '"' + (state.routeShipId === s.id ? " selected" : "") + ">" + esc(s.full) + " (" + s.cargo + " SCU)</option>").join("") + "</select>" +
          '<div class="search-field"><span class="mono muted" style="font-size:12px">Budget</span><input type="number" data-bind="routeBudget" value="' + esc(state.routeBudget) + '" step="50000"></div>' +
          (ship && ship.erkul ? '<a class="btn-sm" href="' + esc(ship.erkul) + '" target="_blank" rel="noopener">' + ico("ext") + esc(ship.name) + " in Erkul</a>" : "") +
        "</div>" +
        '<div class="list-wrap">' + routes.map(r =>
          '<div class="item-row"><div class="row-head trade-row-head">' +
            "<span></span>" +
            '<span class="row-name">' + esc(r.c.n) + ' <span class="tag">' + r.units + " SCU</span>" + (r.outlier ? ' <span class="tag tag-ill" title="Single-terminal spread: ROI ' + r.roiPct + '% / stock ' + (r.buyStock != null ? r.buyStock : "unknown") + '">Outlier · ' + (r.buyStock != null && r.buyStock < 5 ? "Stock " + r.buyStock : r.roiPct + "% ROI") + "</span>" : "") + "</span>" +
            '<span class="col-meta">' + esc(r.buyT[0]) + " -> " + esc(r.sellT[0]) + "</span>" +
            '<span class="col-size mono">+' + fmtNum(r.c.m) + "/SCU</span>" +
            '<span class="verdict v-craft mono">+' + fmtNum(r.profit) + " aUEC</span>" +
          "</div></div>"
        ).join("") + "</div>";
    }

    const q = state.tradeQuery.trim().toLowerCase();
    const kinds = [...new Set(window.TRADE_DATA.commodities.map(c => c.kind).filter(Boolean))].sort();
    let list = window.TRADE_DATA.commodities;
    if (state.tradeKind !== "ALL") list = list.filter(c => c.kind === state.tradeKind);
    if (q) list = list.filter(c => (c.n + " " + c.code + " " + c.kind).toLowerCase().includes(q));

    const rowsHtml = list.map(c => {
      const key = "trade:" + c.id;
      const open = state.openRows.has(key);
      const buyT = c.bb && window.TRADE_DATA.terminals[c.bb[0]];
      const sellT = c.bs && window.TRADE_DATA.terminals[c.bs[0]];
      return '<div class="item-row ' + (open ? "open" : "") + '">' +
        '<div class="row-head trade-row-head" data-action="toggleRow" data-key="' + esc(key) + '">' +
          '<span class="row-chev">' + ico("chev") + "</span>" +
          '<span class="row-name">' + esc(c.n) + ' <span class="tag mono">' + esc(c.code) + "</span>" + (c.ill ? ' <span class="tag tag-ill">Illegal</span>' : "") + "</span>" +
          '<span class="col-meta">' + esc(c.kind) + "</span>" +
          '<span class="col-size mono">Buy ' + (c.bb ? fmtNum(c.bb[1]) : "—") + " · Sell " + (c.bs ? fmtNum(c.bs[1]) : "—") + "</span>" +
          '<span class="verdict ' + (c.m > 0 ? "v-craft" : "v-use") + ' mono">+' + fmtNum(c.m) + "/SCU</span>" +
        "</div>" +
        (open ? '<div class="row-detail">' +
          (rawOreFor(c.n) ? '<div class="trade-ore-image">' + thumbBox(getItemImg(c.n), c.n, "mat-dd-img", "ore") + "<span>" + esc(c.n) + "</span></div>" : "") + '<div class="detail-grid">' +
          '<div class="dg-item"><span class="dg-lbl">Best Buy Terminal</span><span class="dg-val">' + (buyT ? esc(buyT[1]) + " (" + esc(buyT[2]) + ") — " + fmtNum(c.bb[1]) + " aUEC" : "Not buyable") + "</span></div>" +
          '<div class="dg-item"><span class="dg-lbl">Best Sell Terminal</span><span class="dg-val">' + (sellT ? esc(sellT[1]) + " (" + esc(sellT[2]) + ") — " + fmtNum(c.bs[1]) + " aUEC" : "—") + "</span></div>" +
        "</div>" + renderMarket(c.n) + "</div>" : "") +
      "</div>";
    }).join("");

    return secBanner("trade", "Trade & Commodities", window.TRADE_DATA.commodityCount + " commodities across " + Object.keys(window.TRADE_DATA.terminals).length + " terminals") +
      subTabs +
      '<div class="filter-bar">' +
        '<div class="search-field">' + ico("search") + '<input type="text" data-bind="tradeQuery" value="' + esc(state.tradeQuery) + '" placeholder="Search commodity or ticker..."></div>' +
        '<select data-bind="tradeKind"><option value="ALL">All Types</option>' + kinds.map(k => '<option value="' + esc(k) + '"' + (state.tradeKind === k ? " selected" : "") + ">" + esc(k) + "</option>").join("") + "</select>" +
        '<span class="result-meta">' + list.length + " commodities</span>" +
      "</div>" +
      '<div class="list-wrap">' + (rowsHtml || '<div class="empty">No matching commodities.</div>') + "</div>";
  }

  const LEGACY_TAB_MAP = {
    armor: "Armor",
    weapons: "Weapons",
    weapon: "Weapons",
    clothing: "Clothing",
    clothes: "Clothing",
    shipcomp: "Ship Components",
    "ship components": "Ship Components",
    components: "Ship Components",
    materials: "Materials",
    valuables: "Valuables & Collectibles",
    "valuables & collectibles": "Valuables & Collectibles",
    attachments: "Attachments & Gear",
    "attachments & gear": "Attachments & Gear",
    consumables: "Consumables & Contraband",
    "consumables & contraband": "Consumables & Contraband",
    "wikelo & mission": "Wikelo & Mission"
  };

  function resolveMyListItem(raw) {
    const removed = removedMyListShip(raw);
    if (removed) {
      const saved = typeof raw === "string" ? {id:raw,name:raw} : raw;
      return {raw:saved,rawId:String(saved.id||saved.key||saved.name||""),name:removed.name,category:"Ship",img:null,fbIco:"ship",erkulUrl:null,removed:true,have:Number(saved.have)||0,need:Math.max(1,Number(saved.need)||1)};
    }
    const it = typeof raw === "string" ? { id: raw, name: raw, category: "", have: 0, need: 1 } : (raw || {});
    const rawId = String(it.id || it.key || it.name || "");
    let prefix = "";
    let stripped = String(it.name || "").trim();
    if (rawId.includes(":")) {
      const parts = rawId.split(":");
      prefix = parts[0].toLowerCase().trim();
      const tail = parts[0].toLowerCase() === "loot" && parts.length >= 3 ? parts.slice(2).join(":") : parts.slice(1).join(":");
      if (!stripped || stripped === rawId) stripped = tail.trim();
      if (parts[0].toLowerCase() === "loot" && parts.length >= 3) prefix = parts[1].toLowerCase().trim();
    } else if (!stripped) {
      stripped = rawId.trim();
    }

    const preferredTab = LEGACY_TAB_MAP[prefix] || null;
    let lootHit = null;
    if (preferredTab && window.LOOT_DATA && window.LOOT_DATA.tabs && window.LOOT_DATA.tabs[preferredTab]) {
      const k = marketNorm(stripped);
      const found = (window.LOOT_DATA.tabs[preferredTab].rows || []).find(r => marketNorm(r.n) === k);
      if (found) lootHit = { tab: preferredTab, row: found };
    }

    let wikTrade = null;
    if (window.WDATA && window.WDATA.trades) {
      if (rawId.startsWith("wikelo:")) {
        const tid = rawId.slice(7);
        wikTrade = window.WDATA.trades.find(t => String(t.id) === tid) || null;
      }
      if (!wikTrade && stripped) {
        const sl = stripped.toLowerCase();
        wikTrade = window.WDATA.trades.find(t => String(t.name || "").toLowerCase() === sl) || null;
      }
    }

    let shipHit = null;
    if (rawId.startsWith("ship:")) shipHit = SHIP_BY_ID[rawId.slice(5)] || null;
    if (!shipHit && SHIPS && SHIPS.length && stripped) {
      const sl = stripped.toLowerCase();
      shipHit = SHIPS.find(s => String(s.name || "").toLowerCase() === sl || String(s.full || "").toLowerCase() === sl) || null;
    }

    let bpHit = null;
    if (rawId.startsWith("craft:") && window.CRAFTING_DATA && window.CRAFTING_DATA.recipes) {
      const cid = rawId.slice(6);
      bpHit = window.CRAFTING_DATA.recipes.find(r => String(r.id) === cid) || null;
    }
    if (!bpHit && stripped) bpHit = RECIPE_BY_NORM[norm(stripped)] || null;

    const displayName = (lootHit && lootHit.row.n) || (wikTrade && wikTrade.name) || (shipHit && shipHit.full) || (bpHit && bpHit.n) || stripped || rawId;
    const info = resolveMaterialInfo(displayName);
    const resolvedLoot = lootHit || info.loot;

    let category = String(it.category || "").trim();
    const isGenericCat = !category || /^loot$/i.test(category) || /^material\s*\/\s*item$/i.test(category);
    if (isGenericCat) {
      if (resolvedLoot) category = "Loot: " + resolvedLoot.tab;
      else if (wikTrade) category = "Wikelo Trade";
      else if (shipHit) category = "Ship";
      else if (info.ore) category = info.ore.method === "Ship" ? "Ship Mining Ore" : info.ore.method + " Gem / Mineral";
      else if (info.trade) category = "Commodity (" + info.trade.kind + ")";
      else if (bpHit) category = "Crafting: " + bpHit.cat;
      else if (preferredTab) category = "Loot: " + preferredTab;
      else category = "Material / Item";
    }

    const img = (shipHit && shipHit.img) || info.img || getItemImg(displayName);
    const fbIco = shipHit ? "ship" : (wikTrade ? "wikelo" : (info.ore ? "ore" : (resolvedLoot ? catIconName(resolvedLoot.tab) : "loot")));
    const erkulUrl = erkulUrlForItem(displayName, rawId);
    return { raw: it, rawId, name: displayName, category, img, fbIco, erkulUrl, have: Number(it.have) || 0, need: Math.max(1, Number(it.need) || 1) };
  }

  function renderMyList() {
    const mlKeys = viewDataKeys("mylist");
    if (!mlKeys.every(isDataLoaded)) {
      ensureData(mlKeys).then(loaded => { if (loaded && state.view === "mylist") renderContent(); });
    }
    const items = state.myList.items || [];
    const rowsHtml = items.map((it, idx) => {
      const r = resolveMyListItem(it);
      if (r.removed) {
        return '<div class="item-row removed-ship" data-removed-ship="' + esc(removedMyListShip(it).id) + '">' +
          '<div class="ac-line"><div class="ac-grow"><span class="mylist-item-title">' + esc(r.name) + '</span> <span class="tag">Ship</span> <span class="tag">No longer on the site</span></div>' +
          '<span class="mono muted">' + r.have + " / " + r.need + "</span>" +
          '<button class="btn-xs" data-action="removeList" data-idx="' + idx + '" aria-label="Remove ' + esc(r.name) + ' from My List">' + ico("close") + "</button></div></div>";
      }
      const mKey = "mylist:" + idx + ":" + r.name;
      const mOpen = state.openMats.has(mKey);
      return '<div class="item-row ' + (mOpen ? "open" : "") + '">' +
        '<div class="row-head has-thumb mylist-row-head" data-action="toggleMat" data-key="' + esc(mKey) + '">' +
          '<span class="row-chev">' + ico("chev") + "</span>" +
          thumbBox(r.img, r.name, "row-thumb", r.fbIco) +
          '<span class="row-name"><span class="mylist-item-title">' + esc(r.name) + '</span> <span class="tag">' + esc(r.category) + "</span></span>" +
          '<span class="col-meta">' + esc(shortGetSummary(r.name)) + "</span>" +
          '<div class="qty-controls mono">' +
            '<button class="btn-xs" data-action="listQty" data-idx="' + idx + '" data-delta="-1" aria-label="Decrease count for ' + esc(r.name) + '">−</button>' +
            '<span class="mylist-qty-val">' + r.have + " / " + r.need + "</span>" +
            '<button class="btn-xs" data-action="listQty" data-idx="' + idx + '" data-delta="1" aria-label="Increase count for ' + esc(r.name) + '">+</button>' +
            (r.erkulUrl ? '<a class="btn-xs mylist-erkul-link" href="' + esc(r.erkulUrl) + '" target="_blank" rel="noopener" aria-label="Open ' + esc(r.name) + ' in Erkul">' + ico("ext") + "Erkul</a>" : "") +
            '<button class="btn-xs" data-action="acGpSend" data-val="' + idx + '" aria-label="Send ' + esc(r.name) + ' to group project">Send to project</button>' +
            '<button class="btn-xs" data-action="removeList" data-idx="' + idx + '" aria-label="Remove ' + esc(r.name) + ' from My List">' + ico("close") + "</button>" +
          "</div>" +
        "</div>" +
        (mOpen ? '<div class="row-detail">' + renderMaterialDropdown(r.name, 0) + "</div>" : "") +
      "</div>";
    }).join("");

    let totalsHtml = "";
    if (items.length) {
      const combined = new Map();
      let estTotalBuy = 0;
      items.forEach(rawIt => {
        const r = resolveMyListItem(rawIt);
        if (r.removed) return;
        const it = { id: r.rawId, name: r.name, have: r.have, need: r.need };
        const needMult = Math.max(1, Number(it.need) || 1);
        const idStr = String(it.id || "");
        if (idStr.startsWith("wikelo:") && window.WDATA && window.WDATA.trades) {
          const tr = window.WDATA.trades.find(t => "wikelo:" + t.id === idStr);
          if (tr && Array.isArray(tr.items)) {
            tr.items.forEach((ti, tiIdx) => {
              const k = norm(ti.item) + "|" + (ti.unit || "×");
              if (!combined.has(k)) combined.set(k, { name: ti.item, unit: ti.unit || "×", need: 0, have: 0 });
              const c = combined.get(k);
              c.need += (Number(ti.qty) || 1) * needMult;
              c.have += Math.min((Number(ti.qty) || 1) * needMult, getWikHave(tr.id, tiIdx));
            });
            return;
          }
        }
        const k = norm(it.name) + "|×";
        if (!combined.has(k)) combined.set(k, { name: it.name, unit: "×", need: 0, have: 0 });
        const c = combined.get(k);
        c.need += needMult;
        c.have += Math.min(needMult, Number(it.have) || 0);
      });
      const combRows = [...combined.values()].map(c => {
        const info = resolveMaterialInfo(c.name);
        const rem = Math.max(0, c.need - c.have);
        const buyEst = info.bestBuyPrice ? Math.round(info.bestBuyPrice * rem) : 0;
        estTotalBuy += buyEst;
        const mKey = "mltot:" + c.name;
        const mOpen = state.openMats.has(mKey);
        return '<div class="mat-item ' + (mOpen ? "open" : "") + (rem === 0 ? " mat-done" : "") + '">' +
          '<div class="mat-row" data-action="toggleMat" data-key="' + esc(mKey) + '">' +
            '<span class="row-chev">' + ico("chev") + "</span>" +
            thumbBox(info.img, c.name, "mat-thumb", info.ore ? "ore" : "loot") +
            '<span class="mat-name">' + esc(c.name) + "</span>" +
            '<span class="mat-qty mono">' + c.have + " / " + c.need + (c.unit === "SCU" ? " SCU" : "") + "</span>" +
            '<span class="mat-where">' + esc(shortGetSummary(c.name)) + "</span>" +
            '<span class="mat-cost mono">' + (rem === 0 ? "Done" : (buyEst ? fmtNum(buyEst) + " aUEC" : rem + " left")) + "</span>" +
          "</div>" +
          (mOpen ? renderMaterialDropdown(c.name, 0) : "") +
        "</div>";
      }).join("");
      totalsHtml = '<div class="panel-box" style="margin-top:14px">' +
        '<div class="panel-head"><span>Combined Totals (' + combined.size + ' unique items)</span><span class="mono muted">' + (estTotalBuy > 0 ? "Est. remaining buy: " + fmtNum(estTotalBuy) + " aUEC" : "Gather / Loot") + "</span></div>" +
        '<div class="mat-list">' + combRows + "</div>" +
      "</div>";
    }

    return secBanner("mylist", "My List", "Personal checklist for loot targets, Wikelo turn-ins & crafting goals · Click any item for inline material info",
      '<div class="ac-actions"><button class="btn-sm active" data-action="acGpSend" data-val="all"' + (items.length ? "" : " disabled") + '>Send to group project</button><button class="btn-sm" data-action="clearList">Clear List</button></div>'
    ) + '<div class="list-wrap">' + (rowsHtml || '<div class="empty">Nothing saved yet. Click "Add to My List" inside any Loot item or Wikelo trade dropdown.</div>') + "</div>" + totalsHtml;
  }

  // ── Collaborative group projects ─────────────────────────────────────────
  const gp={projects:[],preview:null,open:new Set(),collapsed:new Set(),actor:"",draft:null,pending:null,target:"",deleteId:null,error:""};
  function gpNum(n){return Number(n||0).toLocaleString("en-US",{maximumFractionDigits:3});}
  function gpQty(n,u){return gpNum(n)+(u==="SCU"?" SCU":"");}
  function gpTime(at){
    return new Intl.DateTimeFormat("en-US",{timeZone:"America/Anchorage",month:"short",day:"numeric",hour:"numeric",minute:"2-digit",timeZoneName:"short"}).format(new Date(at));
  }
  async function gpRefresh(){
    gp.projects=ac.user&&ac.group?await window.Account.getProjects():[];
    if(!ac.group){if(!gp.preview)gp.preview=await window.Account.getExampleProject();}
    if(!ac.group||!ac.group.members.some(m=>m.id===gp.actor))gp.actor=ac.user?ac.user.id:"";
  }
  function gpMember(id,p){
    const m=ac.group&&ac.group.members.find(m=>m.id===id);
    if(m)return m;
    if(p&&p.groupCode==="PREVIEW"){
      if(id==="example-member-2")return {id,name:"Member 2",avatarUrl:null};
      if(id==="example-member-3")return {id,name:"Member 3",avatarUrl:null};
    }
    return {id,name:"Former member",avatarUrl:null};
  }
  function gpPerson(id,p,extra){
    const m=gpMember(id,p);
    return '<span class="gp-person">'+acAvatar(m.name,m.avatarUrl,"tiny")+"<span>"+esc(m.name)+(extra!=null?" <b>"+esc(extra)+"</b>":"")+"</span></span>";
  }
  function gpPrice(item){
    const m=marketData(item.name);
    if((m.unit==="SCU")!==(item.unit==="SCU"))return 0;
    const prices=m.buy.map(x=>Number(x.price)).filter(x=>x>0);
    if(prices.length)return Math.min(...prices);
    if(item.unit!=="SCU"){
      const loot=LOOT_BY_NORM[norm(item.name)];
      const shop=loot&&String(loot.row.val||"").match(/^Shop ([0-9,]+(?:[.][0-9]+)?) aUEC$/i);
      if(shop)return Number(shop[1].replace(/,/g,""))||0;
    }
    return 0;
  }
  function gpModel(p){
    const items=new Map(p.items.map(i=>[i.id,i])),children=new Map(),cons=new Map();
    p.items.forEach(i=>{const k=i.parentId||"";if(!children.has(k))children.set(k,[]);children.get(k).push(i);});
    p.contributions.forEach(c=>{if(!cons.has(c.itemId))cons.set(c.itemId,[]);cons.get(c.itemId).push(c);});
    const cache=new Map();
    function calc(i){
      if(cache.has(i.id))return cache.get(i.id);
      const direct=(cons.get(i.id)||[]).reduce((s,c)=>s+Number(c.amount),0);
      const kids=children.get(i.id)||[];
      const child=kids.length?kids.reduce((s,k)=>s+calc(k).progress,0)/kids.length:0;
      const progress=Math.min(1,direct/i.required+child);
      const price=gpPrice(i);
      let cost=0,remainingCost=0,priced=false;
      const weightedCost=kids.reduce((s,k)=>{const c=calc(k);return {full:s.full+c.cost,remaining:s.remaining+c.remainingCost,priced:s.priced||c.priced};},{full:0,remaining:0,priced:false});
      if(price){
        cost=price*i.required;
        remainingCost=price*i.required*(1-progress);
        priced=true;
      }else if(kids.length){
        cost=weightedCost.full;
        remainingCost=weightedCost.remaining*Math.max(0,1-direct/i.required);
        priced=weightedCost.priced;
      }
      const out={direct,progress,kids,price,cost,remainingCost,priced};cache.set(i.id,out);return out;
    }
    const roots=children.get("")||[];
    roots.forEach(calc);
    const progress=roots.length?roots.reduce((s,i)=>s+calc(i).progress,0)/roots.length:0;
    const done=roots.filter(i=>calc(i).progress>=1-1e-9).length;
    // Scale child requirements when finished parent items are already held.
    function scale(i){
      if(!i.parentId)return 1;
      const parent=items.get(i.parentId),pc=calc(parent);
      return scale(parent)*Math.max(0,1-pc.direct/parent.required);
    }
    return {items,children,cons,calc,roots,progress,done,scale};
  }
  function gpBar(progress,label){
    const n=Math.round(progress*1000)/10;
    return '<div class="gp-bar" role="progressbar" aria-label="'+esc(label)+'" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+n+'"><span style="width:'+n+'%"></span></div>';
  }
  function gpStartButton(type,id){
    return acBtn("acGpStart",ico("plus")+"Start group project",type+":"+id,"btn-sm");
  }
  function gpRenderItem(p,i,m,readonly){
    const c=m.calc(i),key=p.id+"|"+i.id,matKey="gpmat:"+key;
    const collapsed=gp.collapsed.has(key),open=state.openMats.has(matKey);
    const info=resolveMaterialInfo(i.name);
    const actor=gp.actor||(ac.user&&ac.user.id);
    const mine=(m.cons.get(i.id)||[]).find(x=>x.memberId===actor);
    const hold=mine?mine.amount:0;
    const parentScale=m.scale(i);
    let remaining=Math.max(0,i.required*(parentScale-c.progress));
    if(i.unit!=="SCU")remaining=Math.ceil(remaining-1e-8);
    else remaining=Math.round(remaining*1000)/1000;
    const pair=esc(key);
    const complete=remaining<=1e-9||parentScale<=1e-9;
    let h='<div class="gp-item '+(complete?"gp-complete":"")+'" data-gp-item="'+esc(i.id)+'" data-gp-name="'+esc(i.name)+'">'+
      '<div class="gp-item-top"><div class="gp-item-title">'+
      (c.kids.length?'<button type="button" class="gp-tree-toggle '+(collapsed?"collapsed":"")+'" data-action="acGpTree" data-val="'+pair+'" aria-expanded="'+(!collapsed)+'" aria-label="'+(collapsed?"Expand ":"Collapse ")+esc(i.name)+' materials">'+ico("chev")+"</button>":'<span class="gp-tree-spacer"></span>')+
      thumbBox(info.img,i.name,"gp-thumb",info.ore?"ore":"loot")+
      '<button type="button" class="gp-material" data-action="toggleMat" data-key="'+esc(matKey)+'" aria-expanded="'+open+'"><strong>'+esc(i.name)+"</strong>"+
      (i.minQuality>1?'<span class="tag tag-wikelo mono">Q'+esc(i.minQuality)+"+</span>":"")+"</button></div>"+
      '<div class="gp-numbers mono"><span>Required <b>'+gpQty(i.required,i.unit)+"</b></span><span>Group holds <b>"+gpQty(c.direct,i.unit)+'</b></span><span class="'+(complete?"gp-done":"gp-needed")+'">'+(complete?"Done":gpQty(remaining,i.unit)+" still needed")+"</span>"+
      (!readonly&&(p.createdBy===actor||(ac.group&&ac.group.ownerId===actor)||p.example)?'<button type="button" class="btn-xs gp-rm-item" data-action="acGpRemoveItem" data-val="'+pair+'" title="Remove item from project" aria-label="Remove '+esc(i.name)+' from project">'+ico("close")+"</button>":"")+
      "</div></div>"+
      gpBar(parentScale<=1e-9?1:Math.min(1,c.progress/parentScale),i.name+" progress")+
      '<div class="gp-item-bottom"><div class="gp-contributions">'+
      ((m.cons.get(i.id)||[]).length?(m.cons.get(i.id)||[]).map(x=>gpPerson(x.memberId,p,gpQty(x.amount,i.unit))).join(""):'<span class="muted ac-small">No contributions yet</span>')+
      (c.kids.length&&c.direct<i.required&&c.progress>c.direct/i.required?'<span class="muted ac-small">Item '+Math.round(c.progress*1000)/10+'% complete, counting finished items and materials</span>':"")+
      '</div>';
    if(!readonly){
      const actorName=esc(gpMember(actor,p).name);
      h+='<div class="gp-edit" aria-label="Contribution for '+actorName+'"><span class="muted ac-small">'+actorName+' holds</span>'+
        '<button type="button" class="btn-xs" data-action="acGpStep" data-val="'+pair+'" data-delta="-1" aria-label="Decrease '+esc(i.name)+'"'+(hold<=0?" disabled":"")+'>−</button>'+
        '<input type="number" min="0" max="1000000000" step="'+(i.unit==="SCU"?"any":"1")+'" value="'+hold+'" data-gp-input="'+pair+'" aria-label="'+actorName+" contribution of "+esc(i.name)+'">'+
        '<button type="button" class="btn-xs" data-action="acGpStep" data-val="'+pair+'" data-delta="1" aria-label="Increase '+esc(i.name)+'">+</button></div>';
    }
    h+='</div><div class="gp-item-foot"><div class="gp-workers"><span class="muted ac-small">Working on:</span>'+
      (i.claims.length?i.claims.map(id=>gpPerson(id,p)).join(""):'<span class="muted ac-small">Nobody yet</span>')+
      (!readonly?acBtn("acGpClaim",i.claims.includes(actor)?"Release":"Claim",key,"btn-xs"+(i.claims.includes(actor)?" active":"")): "")+
      '</div><button type="button" class="gp-source" data-action="toggleMat" data-key="'+esc(matKey)+'" aria-expanded="'+open+'">'+esc(shortGetSummary(i.name))+" · Where to get it</button></div>"+
      (open?'<div class="gp-dropdown">'+renderMaterialDropdown(i.name,i.minQuality)+"</div>":"");
    if(c.kids.length&&!collapsed)h+='<div class="gp-children">'+(i.note?'<div class="muted ac-small gp-note">'+esc(i.note)+"</div>":"")+c.kids.map(k=>gpRenderItem(p,k,m,readonly)).join("")+"</div>";
    return h+"</div>";
  }
  function gpRenderProject(p,readonly){
    const m=gpModel(p),pct=Math.round(m.progress*1000)/10;
    const cost=m.roots.reduce((s,i)=>s+m.calc(i).cost,0);
    const rem=m.roots.reduce((s,i)=>s+m.calc(i).remainingCost,0);
    const members=readonly?[gpMember("example-member-2",p),gpMember("example-member-3",p)]:ac.group.members.slice();
    Object.keys(p.formerMembers||{}).forEach(id=>members.push(gpMember(id,p)));
    // Former members share one display summary.
    const unique=new Map();members.forEach(x=>unique.set(x.id,x));
    const summary=[...unique.values()].map(mem=>{
      const cs=p.contributions.filter(c=>c.memberId===mem.id);
      let scu=0,units=0;
      cs.forEach(c=>{const i=m.items.get(c.itemId);if(i&&i.unit==="SCU")scu+=c.amount;else units+=c.amount;});
      const claims=p.items.filter(i=>i.claims.includes(mem.id)).length;
      return '<div class="gp-member-summary">'+acAvatar(mem.name,mem.avatarUrl,"small")+'<div><strong>'+esc(mem.name)+'</strong><div class="muted ac-small">'+gpNum(units)+" items · "+gpNum(scu)+" SCU · "+cs.length+" item types · "+claims+" claimed</div></div></div>";
    }).join("");
    const canDelete=!readonly&&ac.user&&(p.createdBy===ac.user.id||ac.group.ownerId===ac.user.id||p.example);
    let h='<div class="gp-detail" id="gp-'+esc(p.id)+'">';
    if(p.example)h+='<div class="gp-example" role="note"><strong>Example project</strong><span>The preloaded contributions and activity are sample data for Member 2 and Member 3.</span></div>';
    h+='<div class="gp-header"><div class="ac-between gp-wrap"><div><h3>'+esc(p.name)+'</h3><div class="muted ac-small">'+esc({wikelo:"Wikelo trade",crafting:"Crafting blueprint",custom:"Custom list",list:"My List"}[p.type]||"Project")+" · "+(Number(p.quantity||1)===1?"1 batch":gpNum(p.quantity||1)+" batches")+"</div></div>"+
      '<div class="ac-actions">'+acBtn("acGpTreeAll","Expand all",p.id+"|open","btn-xs")+acBtn("acGpTreeAll","Collapse all",p.id+"|close","btn-xs")+
      (canDelete?acBtn("acGpDeleteAsk","Delete project",p.id,"btn-xs"):"")+"</div></div>"+
      '<div class="gp-overall"><strong id="gp-percent-'+esc(p.id)+'">'+gpNum(pct)+'%</strong><div class="ac-grow">'+gpBar(m.progress,p.name+" progress")+"</div></div>"+
      '<div class="gp-stats"><div><b>'+m.roots.length+'</b><span>Items needed</span></div><div><b>'+m.done+'</b><span>Items done</span></div><div><b>'+(m.roots.length-m.done)+'</b><span>Items remaining</span></div><div><b>'+gpNum(Math.round(cost))+' aUEC</b><span>Estimated cost of buyable parts</span></div><div><b>'+gpNum(Math.round(rem))+' aUEC</b><span>Estimated remaining purchase cost</span></div></div>'+
      '<p class="muted ac-small gp-explain">Progress and item counts refer to the final required items. Held materials count toward the items they produce. '+(m.roots.some(i=>m.calc(i).priced)?"Costs use the lowest recorded buy price; items without a buy price are excluded.":"None of these items or their materials has a recorded buy price; they must be gathered or looted.")+'</p>'+
      '<div class="gp-members">'+summary+"</div></div>";
    if(!readonly&&ac.group.members.some(x=>x.example)){
      h+='<label class="gp-actor"><span>Log contributions as</span><select data-gp-actor aria-label="Log contributions as">'+
        acOptions(ac.group.members.filter(x=>x.id===ac.user.id||x.example).map(x=>[x.id,x.name+(x.example?" (simulated)":"")]),gp.actor)+
        '</select><span class="muted ac-small">Local preview: select an example member to simulate another user.</span></label>';
    }
    h+='<div class="gp-tree">'+m.roots.map(i=>gpRenderItem(p,i,m,readonly)).join("")+"</div>";
    if(!readonly)h+='<details class="gp-add"><summary>Add an item to this project</summary><div class="ac-form">'+gpEntryInputs("gp-add")+"</div>"+acBtn("acGpAddItem","Add item",p.id)+"</details>";
    h+='<h4 class="gp-feed-title">Activity</h4><ol class="gp-feed">'+p.activity.slice(0,30).map(a=>'<li>'+gpPerson(a.actorId,p)+'<span>'+esc(a.text)+'</span><time datetime="'+esc(a.at)+'">'+esc(gpTime(a.at))+"</time></li>").join("")+"</ol></div>";
    return h;
  }
  function gpEntryInputs(prefix){
    return '<input id="'+prefix+'-name" list="gp-material-options" maxlength="160" placeholder="Item or material" aria-label="Item or material">'+
      '<input id="'+prefix+'-qty" type="number" min="0.001" step="any" value="1" placeholder="Quantity" aria-label="Required quantity" class="gp-small-input">'+
      '<select id="'+prefix+'-unit" aria-label="Unit"><option value="auto">Auto unit</option><option value="×">Items</option><option value="SCU">SCU</option></select>';
  }
  function gpRenderProjects(){
    if(!ac.user||!ac.group){
      const p=gp.preview;
      return '<div class="gp-projects" id="profile-projects"><h3 class="ac-subhead">Group projects</h3>'+
        '<p class="muted ac-p">Sign in and create or join a group to work on a project together.</p>'+
        (p?'<div class="gp-project">'+gpProjectRow(p,true)+(gp.open.has(p.id)?gpRenderProject(p,true):"")+"</div>":"")+"</div>";
    }
    return '<div class="gp-projects" id="profile-projects"><div class="ac-between gp-wrap"><h3 class="ac-subhead">Group projects ('+gp.projects.length+')</h3>'+
      acBtn("acGpStart",ico("plus")+"New project","","btn-sm active")+"</div>"+
      (gp.projects.length?'<div class="gp-project-list">'+gp.projects.map(p=>'<div class="gp-project" data-gp-project="'+esc(p.id)+'">'+gpProjectRow(p,false)+(gp.open.has(p.id)?gpRenderProject(p,false):"")+"</div>").join("")+"</div>":'<p class="muted ac-p">No projects yet. Start one from a Wikelo trade, a blueprint, or a custom list.</p>')+gpDatalist()+"</div>";
  }
  function gpProjectRow(p,readonly){
    const m=gpModel(p),open=gp.open.has(p.id);
    return '<button type="button" class="gp-project-row" data-action="acGpOpen" data-val="'+esc(p.id)+'" aria-expanded="'+open+'"><span class="gp-tree-toggle '+(open?"":"collapsed")+'">'+ico("chev")+'</span><strong>'+esc(p.name)+"</strong>"+
      (p.example?'<span class="tag gp-example-tag">Example data</span>':"")+'<span class="muted ac-small gp-project-meta">'+m.done+" / "+m.roots.length+" items done · "+gpNum(Math.round(m.progress*1000)/10)+"%</span></button>";
  }
  function gpDatalist(){
    const names=new Set();
    (window.MINING_DATA&&window.MINING_DATA.ores||[]).forEach(o=>names.add(o.n));
    Object.keys((window.WDATA&&window.WDATA.itemGuide)||{}).forEach(n=>names.add(n));
    ((window.TRADE_DATA&&window.TRADE_DATA.commodities)||[]).forEach(c=>names.add(c.n));
    Object.keys((window.WDATA&&window.WDATA.metamaterials)||{}).forEach(n=>names.add(n));
    ((window.CRAFTING_DATA&&window.CRAFTING_DATA.recipes)||[]).forEach(r=>names.add(r.n));
    return '<datalist id="gp-material-options">'+[...names].map(n=>'<option value="'+esc(n)+'"></option>').join("")+"</datalist>";
  }
  function gpReadEntry(prefix,required=false){
    const name=acValue(prefix+"-name");
    if(!name){if(required)throw new Error("Enter an item or material.");return null;}
    const qty=Number(acValue(prefix+"-qty"));
    if(!Number.isFinite(qty)||qty<=0)throw new Error("Enter a quantity greater than 0.");
    const unit=acValue(prefix+"-unit");
    return {name,qty,unit:unit==="auto"||!unit?window.SCProjectData.inferUnit(name):unit,minQuality:0,kind:"item"};
  }
  function gpSaveDraft(){
    const d=gp.draft;if(!d)return;
    const fields={type:"gp-type",name:"gp-name",quantity:"gp-quantity",wikelo:"gp-wikelo",crafting:"gp-crafting",favor:"gp-favor"};
    for(const [k,id] of Object.entries(fields)){const e=document.getElementById(id);if(e)d[k]=e.value;}
  }
  function gpDraftOptions(){
    const d=gp.draft;let sourceId=d.wikelo;
    if(d.type==="crafting"){
      const r=window.CRAFTING_DATA.recipes.find(r=>norm(r.n)===norm(d.crafting)||String(r.id)===String(d.crafting));
      if(!r)throw new Error("Choose a crafting blueprint from the list.");
      sourceId=r.id;
    }
    return {type:d.type,sourceId,name:d.name.trim()||undefined,quantity:Number(d.quantity||1),entries:d.entries,favorRoute:d.favor};
  }
  function gpModalBody(){
    let title="",body="";
    if(ac.modal==="gpCreate"){
      const d=gp.draft;title="Start group project";
      if(!ac.user||!ac.group){
        body='<p class="ac-p">'+(d.label?'<strong>'+esc(d.label)+'</strong><br>':"")+(!ac.user?"Sign in with Discord, then create or join a group.":"Create or join a group before starting a project.")+"</p>";
        if(!ac.user)body+=acBtn("openAcct",DISCORD_MARK+"Sign in with Discord",null,"btn-sm ac-discord ac-full");
        else body+='<label class="ac-field"><span>New group name</span><input id="gp-new-group" maxlength="48" placeholder="My Group"></label>'+acBtn("acGpMakeGroup","Create group",null,"btn-sm active")+
          '<label class="ac-field"><span>Or join with a code</span><input id="gp-join-code" maxlength="20" placeholder="CREW-2956"></label>'+acBtn("acGpJoinGroup","Join group");
      }else{
        body='<p class="muted ac-p">Project for '+esc(ac.group.name)+'. Requirements come from the site data or your custom list.</p>'+
          '<label class="ac-field"><span>Project type</span><select id="gp-type" data-gp-draft>'+acOptions([["wikelo","Wikelo trade"],["crafting","Crafting blueprint"],["custom","Custom list"]],d.type)+"</select></label>";
        if(d.type==="wikelo")body+='<label class="ac-field"><span>Wikelo trade</span><select id="gp-wikelo" data-gp-draft>'+acOptions(window.WDATA.trades.filter(t=>!t.disabledInLive||String(t.id)===String(d.wikelo)).map(t=>[t.id,t.name]),d.wikelo)+"</select></label>";
        if(d.type==="crafting")body+='<label class="ac-field"><span>Crafting blueprint</span><input id="gp-crafting" list="gp-craft-options" value="'+esc(d.crafting)+'" placeholder="Type a blueprint name" data-gp-draft><datalist id="gp-craft-options">'+window.CRAFTING_DATA.recipes.map(r=>'<option value="'+esc(r.n)+'"></option>').join("")+"</datalist></label>";
        if(d.type==="custom"){
          body+='<div class="gp-custom-list">'+d.entries.map((e,i)=>'<div class="ac-line"><span class="ac-grow">'+esc(e.name)+'</span><span class="mono">'+gpQty(e.qty,e.unit)+"</span>"+acBtn("acGpCustomRemove",ico("close"),i,"btn-xs",' aria-label="Remove '+esc(e.name)+'"')+"</div>").join("")+"</div>"+
            '<div class="gp-custom-entry">'+gpEntryInputs("gp-custom")+acBtn("acGpCustomAdd","Add item")+"</div>";
        }
        body+='<div class="gp-modal-grid"><label class="ac-field"><span>Project name (optional)</span><input id="gp-name" maxlength="100" value="'+esc(d.name)+'" placeholder="Use the selected item name"></label>'+
          '<label class="ac-field"><span>Number of batches</span><input id="gp-quantity" type="number" min="1" max="1000" step="1" value="'+esc(d.quantity)+'" data-gp-draft></label></div>';
        const routes=window.SCProjectData.favorRoutes();
        let preview=null,err="";
        try{if(d.type!=="custom"||d.entries.length)preview=window.SCProjectData.build(gpDraftOptions());}catch(e){err=e.message;}
        if(preview&&preview.items.some(i=>norm(i.name)==="wikelo favor")&&routes.length)body+='<label class="ac-field"><span>How to earn Wikelo Favors (alternative options)</span><select id="gp-favor" data-gp-draft>'+acOptions(routes.map(t=>[t.id,t.items.map(i=>gpQty(i.qty,i.unit||"×")+(i.unit==="SCU"?" ":" × ")+i.item).join(", ")+" per Favor"]),d.favor||routes[0].id)+"</select></label>";
        if(preview)body+='<div class="gp-preview"><strong>'+preview.items.filter(i=>!i.parentId).length+' required items</strong><div class="muted ac-small">'+preview.items.filter(i=>!i.parentId).map(i=>esc(gpQty(i.required,i.unit)+(i.unit==="SCU"?" ":" × ")+i.name)).join(" · ")+"</div></div>";
        else if(err)body+='<p class="muted ac-small">'+esc(err)+"</p>";
        body+='<div class="ac-dialog-actions">'+acBtn("acCloseModal","Cancel")+acBtn("acGpCreate","Create project",null,"btn-sm active")+"</div>";
      }
    }else if(ac.modal==="gpSend"){
      title="Send to group project";
      const entries=window.SCProjectData.listEntries(gp.sendItems||[]);
      body='<p class="ac-p">Send the required quantities to a project. Your My List stays unchanged.</p><div class="gp-preview"><div class="ac-small">'+entries.map(i=>esc(gpQty(i.qty,i.unit)+(i.unit==="SCU"?" ":" × ")+i.name)).join(" · ")+"</div></div>";
      if(!ac.user||!ac.group){
        body+='<p class="ac-p">'+(!ac.user?"Sign in and create or join a group first.":"Create or join a group first.")+"</p>";
        if(!ac.user)body+=acBtn("openAcct",DISCORD_MARK+"Sign in with Discord",null,"btn-sm ac-discord");
        else body+=acBtn("acGpGotoGroup","Go to Group",null,"btn-sm active");
      }else{
        body+='<label class="ac-field"><span>Destination</span><select id="gp-send-target">'+acOptions(gp.projects.map(p=>[p.id,p.name+(p.example?" (example)":"")]).concat([["new","Create a new project"]]),gp.target)+"</select></label>"+
          '<div class="ac-dialog-actions">'+acBtn("acCloseModal","Cancel")+acBtn("acGpSendConfirm","Send",null,"btn-sm active")+"</div>";
      }
    }else if(ac.modal==="gpDelete"){
      title="Delete group project?";
      const p=gp.projects.find(p=>p.id===gp.deleteId);
      body='<p class="ac-p">Delete '+esc(p?p.name:"this project")+" and all of its contributions for every group member? This cannot be undone.</p>"+
        '<div class="ac-dialog-actions">'+acBtn("acCloseModal","Cancel")+acBtn("acGpDelete","Delete project",null,"btn-sm ac-danger")+"</div>";
    }
    if(!title)return "";
    if(ac.modal==="gpCreate"&&gp.draft&&gp.draft.type==="custom")body+=gpDatalist();
    if(ac.modal==="gpCreate"&&acGroupPromptVisible())body=acGroupSharePrompt()+body;
    if(gp.error)body+='<div class="ac-error" role="alert">'+esc(gp.error)+"</div>";
    return '<div class="modal-backdrop ac-modal-backdrop" data-action="acCloseModal"><div class="modal-box ac-modal gp-modal" role="dialog" aria-modal="true" aria-labelledby="ac-dialog-title" tabindex="-1"><div class="ac-modal-head"><h2 id="ac-dialog-title">'+title+"</h2>"+acBtn("acCloseModal",ico("close"),null,"btn-xs",' aria-label="Close"')+"</div>"+body+"</div></div>";
  }
  function gpRerender(){
    const y=window.scrollY,active=document.activeElement;
    let focus=null;
    if(active&&active!==document.body){
      if(active.hasAttribute("data-gp-input"))focus='[data-gp-input="'+CSS.escape(active.getAttribute("data-gp-input"))+'"]';
      else if(active.closest(".gp-projects")&&active.getAttribute("data-action"))focus='[data-action="'+CSS.escape(active.getAttribute("data-action"))+'"][data-val="'+CSS.escape(active.getAttribute("data-val")||"")+'"]'+(active.hasAttribute("data-delta")?'[data-delta="'+CSS.escape(active.getAttribute("data-delta"))+'"]':"");
    }
    renderContent();
    window.scrollTo({top:y,behavior:"instant"});
    if(focus){const e=document.querySelector(focus);if(e&&!e.disabled)e.focus({preventScroll:true});}
  }
  async function gpSaved(){
    await gpRefresh();
    gpRerender();
  }
  function gpShow(id){
    gp.open.clear();gp.open.add(id);ac.modal=null;ac.menu=false;
    navTo("profile");
    requestAnimationFrame(()=>{const e=document.getElementById("gp-"+id);const row=e&&e.parentElement;if(row)row.scrollIntoView({block:"start",behavior:"instant"});});
  }
  function gpDefaultCollapsed(p){
    if(!p)return;
    p.items.filter(i=>!i.parentId).forEach((i,n)=>{
      if(p.example&&i.name==="Polaris Bit")return;
      if(!p.example&&n<4)return;
      gp.collapsed.add(p.id+"|"+i.id);
    });
  }
  async function gpAction(act,val,el){
    gp.error="";
    if(act==="acGpRemoveItem"){
      const [pid,iid]=String(val||"").split("|");
      if(!pid||!iid)return;
      try{await window.Account.removeProjectItem(pid,iid);await gpRefresh();render();showToast("Item removed from project");}
      catch(e){showToast(e.message);}
      return;
    }
    if(act==="acGpStart"){
      const s=String(val||""),split=s.indexOf(":"),type=split<0?"wikelo":s.slice(0,split),id=split<0?"":s.slice(split+1);
      const firstWiki=window.WDATA.trades.find(t=>/Idris-P Wikelo/i.test(t.name))||window.WDATA.trades[0];
      const wiki=window.WDATA.trades.find(t=>String(t.id)===id);
      const craft=window.CRAFTING_DATA.recipes.find(r=>String(r.id)===id);
      const fr=window.CRAFTING_DATA.recipes.find(r=>r.n==="FR-86")||window.CRAFTING_DATA.recipes[0];
      gp.draft={type,wikelo:wiki?wiki.id:firstWiki.id,crafting:craft?craft.n:fr.n,name:"",quantity:1,entries:[],favor:(window.SCProjectData.favorRoutes()[0]||{}).id||"",label:wiki?wiki.name:craft?craft.n:""};
      gp.pending=!ac.user||!ac.group?"create":null;
      ac.modal="gpCreate";renderOverlays();return;
    }
    if(act==="acGpMakeGroup"||act==="acGpJoinGroup"){
      try{
        await acPersist();
        if(act==="acGpMakeGroup")await window.Account.createGroup(acValue("gp-new-group"));
        else await window.Account.joinGroup(acValue("gp-join-code"));
        ac.groupSharePrompt=state.profile.privacy==="private"&&ac.user?ac.user.id:null;
        await acRefreshRelations();gp.pending=null;render();return;
      }catch(e){gp.error=e.message;renderOverlays();return;}
    }
    if(act==="acGpCustomAdd"||act==="acGpCustomRemove"){
      const pending=gpReadEntry("gp-custom",act==="acGpCustomAdd");
      gpSaveDraft();
      if(act==="acGpCustomRemove")gp.draft.entries.splice(Number(val),1);
      if(pending)gp.draft.entries.push(pending);
      renderOverlays();return;
    }
    if(act==="acGpCreate"){
      try{
        gpSaveDraft();
        if(gp.draft.type==="custom"){const pending=gpReadEntry("gp-custom");if(pending)gp.draft.entries.push(pending);}
        const def=window.SCProjectData.build(gpDraftOptions());
        const result=await window.Account.createProject(def);
        await gpRefresh();gpDefaultCollapsed(gp.projects.find(p=>p.id===result.id));
        gp.draft=null;gp.pending=null;gpShow(result.id);showToast("Group project created");
      }catch(e){gp.error=e.message;renderOverlays();}
      return;
    }
    if(act==="acGpOpen"){
      const p=gp.projects.find(p=>p.id===val)||(gp.preview&&gp.preview.id===val?gp.preview:null);
      if(gp.open.has(val))gp.open.delete(val);
      else {
        gp.open.add(val);
        gp.initialized=gp.initialized||new Set();
        if(p&&!gp.initialized.has(val)){gpDefaultCollapsed(p);gp.initialized.add(val);}
      }
      gpRerender();return;
    }
    if(act==="acGpTree"){
      if(gp.collapsed.has(val))gp.collapsed.delete(val);else gp.collapsed.add(val);
      gpRerender();return;
    }
    if(act==="acGpTreeAll"){
      const [id,mode]=val.split("|"),p=gp.projects.find(p=>p.id===id)||gp.preview;
      if(p)p.items.forEach(i=>{const k=p.id+"|"+i.id;if(mode==="close")gp.collapsed.add(k);else gp.collapsed.delete(k);});
      gpRerender();return;
    }
    if(act==="acGpStep"||act==="acGpClaim"){
      const [id,itemId]=val.split("|");
      await gpRefresh();
      const p=gp.projects.find(p=>p.id===id);if(!p)throw new Error("Project not found.");
      const actor=gp.actor||ac.user.id;
      if(act==="acGpStep"){
        const c=p.contributions.find(c=>c.itemId===itemId&&c.memberId===actor);
        await window.Account.setProjectContribution(id,itemId,Math.max(0,(c?c.amount:0)+Number(el.getAttribute("data-delta"))),actor);
      }else await window.Account.toggleProjectClaim(id,itemId,actor);
      await gpSaved();return;
    }
    if(act==="acGpAddItem"){
      const entry=gpReadEntry("gp-add",true);
      await window.Account.addProjectItems(val,window.SCProjectData.expand([entry],{}));
      await gpSaved();showToast("Item added");return;
    }
    if(act==="acGpSend"){
      const list=val==="all"?state.myList.items.slice():state.myList.items.filter((x,i)=>String(i)===String(val));
      if(!list.length){showToast("My List is empty.");return;}
      gp.sendItems=acClone(list);
      gp.target=gp.projects.length?(gp.projects.find(p=>gp.open.has(p.id))||gp.projects.find(p=>!p.example)||gp.projects[0]).id:"new";
      gp.pending=!ac.user||!ac.group?"send":null;
      ac.modal="gpSend";renderOverlays();return;
    }
    if(act==="acGpSendConfirm"){
      const target=acValue("gp-send-target");
      try{
        const def=window.SCProjectData.build({type:"list",list:gp.sendItems});
        let id;
        if(target==="new"){const result=await window.Account.createProject(def);id=result.id;}
        else {await window.Account.addProjectItems(target,def.items);id=target;}
        await gpRefresh();gp.pending=null;
        const p=gp.projects.find(p=>p.id===id);
        if(p){gp.initialized=gp.initialized||new Set();if(!gp.initialized.has(id)){gpDefaultCollapsed(p);gp.initialized.add(id);}}
        gpShow(id);showToast("Sent to group project");
      }catch(e){gp.error=e.message;renderOverlays();}
      return;
    }
    if(act==="acGpGotoGroup"){ac.modal=null;gp.pending=null;acGo("group");renderOverlays();return;}
    if(act==="acGpDeleteAsk"){gp.deleteId=val;ac.modal="gpDelete";renderOverlays();return;}
    if(act==="acGpDelete"){
      await window.Account.deleteProject(gp.deleteId);gp.open.delete(gp.deleteId);
      ac.modal=null;gp.deleteId=null;await gpRefresh();render();showToast("Group project deleted");return;
    }
  }
  document.addEventListener("input",e=>{
    if(e.target.id==="ac-email-input")acEmailState().value=e.target.value;
    else if(e.target.id==="ac-link-email-input")acLinkState().value=e.target.value;
    else if(e.target.id==="ac-ship-q"){acShipQ=e.target.value;const r=document.getElementById("ac-ship-results");if(r)r.innerHTML=acShipResults(acShipQ);}
    else if(e.target.id==="ac-rsi-handle"){acRsiState().input=e.target.value;}
    else if(e.target.id==="ac-import-paste"){acImp.pasteText=e.target.value;}
  });
  document.addEventListener("keydown",e=>{
    if(e.key!=="Enter")return;
    if(e.target.id==="ac-email-input"){e.preventDefault();acDispatch("acEmailSend",null,e.target);}
    else if(e.target.id==="ac-link-email-input"){e.preventDefault();acDispatch("acLinkEmailSend",null,e.target);}
    else if(e.target.id==="ac-ship-q"){e.preventDefault();const m=acShipMatches(acShipQ);if(m.length===1)acDispatch("acAddShipId",m[0].id,e.target);else e.target.blur();}
    else if(e.target.id==="ac-rsi-handle"){e.preventDefault();acDispatch("acRsiStart",null,e.target);}
  });
  document.addEventListener("change",async e=>{
    const t=e.target;if(!t.getAttribute)return;
    try{
      if(t.hasAttribute("data-gp-input")){
        const [id,itemId]=t.getAttribute("data-gp-input").split("|");
        const raw=t.value;
        await window.Account.setProjectContribution(id,itemId,raw===""?"":Number(raw),gp.actor||(ac.user&&ac.user.id));
        await gpSaved();return;
      }
      if(t.hasAttribute("data-gp-actor")){gp.actor=t.value;gpRerender();return;}
      if(t.id==="ac-import-json-file"){
        const f=t.files&&t.files[0];
        if(f)await acHandleFleetJsonFile(f);
        t.value="";
        return;
      }
      if(t.hasAttribute("data-imp-ship")){
        const sid=t.getAttribute("data-imp-ship");
        if(t.checked)acImp.selected.add(sid);else acImp.selected.delete(sid);
        acRerenderFleetImport();
        return;
      }
      if(t.hasAttribute("data-gp-draft")){
        if(t.id==="gp-type"){
          // Type changes replace fields; retain values already entered.
          gpSaveDraft();
        }else gpSaveDraft();
        renderOverlays();
        const again=document.getElementById(t.id);if(again)again.focus({preventScroll:true});
      }
    }catch(err){showToast(err.message||"Could not save project");await gpSaved();}
  });

  // ── Profile and account UI ────────────────────────────────────────────────
  const AC_BASES = [
    ["","Not set",""], ["levski","Levski","Nyx"], ["area18","Area18","Stanton"], ["lorville","Lorville","Stanton"],
    ["new-babbage","New Babbage","Stanton"], ["orison","Orison","Stanton"],
    ["ruin-station","Ruin Station","Pyro"], ["checkmate","Checkmate Station","Pyro"],
    ["orbituary","Orbituary","Pyro"]
  ];
  const AC_LOOPS = ["Hauling","Salvage","Mining","Bounty","Crafting","Wikelo","Exploration"];
  const AC_SYSTEMS = ["","Stanton","Pyro","Nyx"];
  const DISCORD_MARK = '<span class="ico discord-mark"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.32 4.37a19.8 19.8 0 0 0-4.89-1.52l-.61 1.25a18.3 18.3 0 0 0-5.64 0l-.61-1.25a19.8 19.8 0 0 0-4.89 1.52C.92 8.9.1 13.3.52 17.65a19.9 19.9 0 0 0 5.99 3.03l1.23-1.99a12.8 12.8 0 0 1-1.87-.9l.37-.29a14.5 14.5 0 0 0 11.52 0l.37.29c-.59.35-1.22.65-1.87.9l1.23 1.99a19.9 19.9 0 0 0 5.99-3.03c.5-5.04-.85-9.42-3.16-13.28ZM8.02 15.33c-1.18 0-2.15-1.08-2.15-2.42s.95-2.42 2.15-2.42 2.17 1.09 2.15 2.42c0 1.34-.95 2.42-2.15 2.42Zm7.96 0c-1.18 0-2.15-1.08-2.15-2.42s.95-2.42 2.15-2.42 2.17 1.09 2.15 2.42c0 1.34-.95 2.42-2.15 2.42Z"/></svg></span>';

  let acReady = false;
  let acSaveChain = Promise.resolve();
  let acSavedSnapshot = "";
  let acSaveSequence = 0;
  const ac = {
    user:null, menu:false, modal:null, group:null, shares:{profile:null,fleet:null},
    shareKind:"profile", shared:null, sharedError:"", error:"", busy:false,
    importData:null, localSummary:null, status:"local"
  };
  const acClone = x => JSON.parse(JSON.stringify(x));

  function acData() {
    return acClone({
      fleet:{ships:state.fleet.ships,notes:state.fleet.notes || {}},
      myList:{items:state.myList.items,trackCounts:state.myList.trackCounts !== false,highlights:state.myList.highlights || [],bpHighlights:state.myList.bpHighlights || []},
      erkulBuilds:state.erkulBuilds || [],
      plannerQueue:state.plannerQueue,
      bpProgress:state.bpProgress || {},
      bpChecks:state.bpChecks || {},
      goalChecks:state.goalChecks || {},
      wikeloGoals:state.wikeloGoals || [],
      wikeloStars:state.wikeloStars || [],
      wikeloProgress:state.wikeloProgress || {},
      ...(state.wikeloGroupNames ? {wikeloGroupNames:wikCleanNames(state.wikeloGroupNames)} : {}),
      profile:state.profile,
      settings:state.settings
    });
  }
  function acPersist() {
    if (!acReady) return acSaveChain;
    const data=acData(), serialized=JSON.stringify(data);
    if (serialized===acSavedSnapshot) return acSaveChain;
    acSavedSnapshot=serialized;
    const owner=ac.user ? ac.user.id : null;
    const seq=++acSaveSequence;
    ac.status="saving";
    acSaveChain=acSaveChain.then(async()=>{
      try {
        const result=await window.Account.save(data,owner,ac.revision);
        if(result&&result.revision)ac.revision=result.revision;
        if(seq===acSaveSequence)ac.status=result.status;
      } catch(e) {
        acSavedSnapshot="";
        ac.status="error";
        showToast(e.message || "Could not save data");
      }
      acRenderTop();
    });
    acRenderTop();
    return acSaveChain;
  }
  function acApplyDefaults() {
    const d=state.settings.defaultSystem;
    state.lootSys=d==="All" ? "ALL" : d;
    MARKET_UI.forEach(s=>{s.sys=d;});
  }
  async function acRefreshRelations() {
    acGroupSeq++;
    try { ac.group=await window.Account.getGroup(); }
    finally { acGroupSeq++; }
    await gpRefresh();
    const prevShares = ac.shares || {profile:null,fleet:null};
    ac.shares={profile:null,fleet:null};
    if(ac.user && state.profile.privacy!=="private") {
      const pShare=await window.Account.getShare("profile");
      const fShare=await window.Account.getShare("fleet");
      ac.shares.profile=(pShare&&!pShare.token&&prevShares.profile&&prevShares.profile.token)?prevShares.profile:pShare;
      ac.shares.fleet=(fShare&&!fShare.token&&prevShares.fleet&&prevShares.fleet.token)?prevShares.fleet:fShare;
    }
  }
  async function acLoad(snap) {
    if((ac.user&&ac.user.id)!==(snap.user&&snap.user.id)){ac.groupSharePrompt=null;ac.group=null;}
    acGroupSeq++;
    ac.user=snap.user;
    void acCheckLocalFleet();
    const d=acClone(snap.data);
    state.fleet=d.fleet;
    state.myList=d.myList;
    state.erkulBuilds=d.erkulBuilds || [];
    state.plannerQueue=d.plannerQueue || [];
    state.bpProgress=d.bpProgress || {};
    state.bpChecks=d.bpChecks || {};
    state.goalChecks=d.goalChecks || {};
    state.wikeloGoals=d.wikeloGoals || [];
    state.wikeloStars=d.wikeloStars || [];
    state.wikeloProgress=d.wikeloProgress || {};
    state.wikeloGroupNames=d.wikeloGroupNames && typeof d.wikeloGroupNames === "object" && !Array.isArray(d.wikeloGroupNames) ? wikCleanNames(d.wikeloGroupNames) : null;
    wikEdit=null;
    state.profile=d.profile;
    state.settings=d.settings;
    ac.status=snap.status;
    ac.revision=snap.revision||(d&&d.revision)||1;
    acSavedSnapshot=JSON.stringify(acData());
    acApplyDefaults();
    await acRefreshRelations();
  }
  function acName() {
    return (state.profile && state.profile.displayName) || (ac.user ? ac.user.name : "Guest");
  }
  function acAvatar(name,url,cls) {
    if(url && /^https:\/\/cdn\.discordapp\.com\//.test(url)) {
      return '<span class="ac-avatar '+(cls||"")+'"><img src="'+esc(url)+'" alt="" loading="lazy"></span>';
    }
    return '<span class="ac-avatar '+(cls||"")+'" aria-hidden="true"><svg viewBox="0 0 40 40"><circle cx="20" cy="15" r="6.5" fill="currentColor"/><path d="M7 36c0-8 5.5-13 13-13s13 5 13 13H7Z" fill="currentColor"/></svg></span>';
  }
  function acBase(id) { return AC_BASES.find(b=>b[0]===id) || AC_BASES[0]; }
  function acBtn(action,label,val,cls,extra) {
    return '<button type="button" class="'+(cls||"btn-sm")+'" data-action="'+action+'"'+(val!=null?' data-val="'+esc(val)+'"':"")+(extra||"")+'>'+label+"</button>";
  }
  let acShipQ="";
  function acFold(t){return String(t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();}
  function acShipMatches(q){
    const terms=acFold(q).split(/\s+/).filter(Boolean);if(!terms.length)return [];
    const owned=new Set(state.fleet.ships);
    return SHIPS.filter(s=>!owned.has(s.id)).map(s=>{
      const name=acFold(s.full),hay=name+" "+acFold([s.mfg,s.mfgCode,s.role,s.career,s.size,s.type,(s.cargo>0?"cargo freight hauling":"")].join(" "));
      if(!terms.every(t=>hay.includes(t)))return null;
      const n=acFold(s.name),first=terms[0];
      const rank=n.startsWith(first)?0:name.split(/\s+/).some(w=>w.startsWith(first))?1:name.includes(first)?2:3;
      return {s,rank};
    }).filter(Boolean).sort((a,b)=>a.rank-b.rank||a.s.full.localeCompare(b.s.full)).map(x=>x.s);
  }
  function acShipResults(q){
    if(!String(q||"").trim())return "";
    const all=acShipMatches(q),list=all.slice(0,12);
    if(!list.length)return '<div class="ac-ship-none muted">No ships match "'+esc(q)+'".</div>';
    return list.map(s=>'<button type="button" role="listitem" class="ac-ship-hit" data-action="acAddShipId" data-val="'+esc(s.id)+'">'+ico("plus")+
      '<span class="ac-ship-hit-text"><strong>'+esc(s.full)+'</strong><span class="muted">'+esc([s.role,s.size,(s.cargo?fmtNum(s.cargo)+" SCU":"")].filter(Boolean).join(" · "))+"</span></span></button>").join("")+
      (all.length>list.length?'<div class="ac-ship-none muted">'+(all.length-list.length)+" more. Keep typing to narrow it down.</div>":"");
  }
  // ── RSI Account Verification State & UI ────────────────────────────────────
  function acRsiState(){
    const owner=ac.user?ac.user.id:null;
    if(!ac.rsi||ac.rsi.owner!==owner){
      ac.rsi={owner:owner,input:"",code:"",handle:"",expiresAt:"",profileUrl:"",editUrl:"https://robertsspaceindustries.com/account/profile",stage:"idle",error:"",message:""};
    }
    return ac.rsi;
  }
  function acRsiBadgeHtml(handle,orgName,orgSid){
    if(!handle)return "";
    const orgTxt=orgSid?" ["+esc(orgSid)+"]":(orgName?" · "+esc(orgName):"");
    return '<span class="ac-rsi-badge" title="Verified RSI handle">'+ico("check")+'<span>RSI: '+esc(handle)+orgTxt+'</span></span>';
  }
  function acRenderRsiSection(){
    const p=state.profile;
    if(!ac.user){
      return acSection("profile-rsi","RSI Account",
        '<p class="muted ac-p">Sign in to link your RSI handle and display a verified badge on your profile.</p>'+
        acBtn("openAcct",DISCORD_MARK+"Sign in with Discord",null,"btn-sm ac-discord"));
    }
    const r=acRsiState(),dis=ac.busy||r.stage==="checking"?" disabled":"";
    if(p.rsiHandle){
      const profileHref="https://robertsspaceindustries.com/citizens/"+encodeURIComponent(p.rsiHandle);
      let h='<div class="ac-rsi-verified" id="ac-rsi-verified">'+
        '<div class="ac-rsi-verified-head">'+acRsiBadgeHtml(p.rsiHandle,p.rsiOrgName,p.rsiOrgSid)+
        '<a class="btn-sm" href="'+esc(profileHref)+'" target="_blank" rel="noopener noreferrer">'+ico("ext")+'RSI profile</a></div>'+
        (p.rsiOrgName||p.rsiOrgSid?'<div class="muted ac-small ac-rsi-meta">Main organization: <strong>'+esc(p.rsiOrgName||p.rsiOrgSid)+'</strong>'+(p.rsiOrgSid?' <span class="mono">['+esc(p.rsiOrgSid)+']</span>':"")+'</div>':"")+
        '<div class="muted ac-small ac-rsi-meta">Visibility follows your Profile privacy setting ('+esc(acPrivacyLabel(p.privacy))+').</div>'+
        '<div class="ac-actions">'+acBtn("acRsiUnlink","Unlink RSI handle",null,"btn-sm ac-danger",dis)+'</div></div>';
      if(r.message)h+='<div class="ac-auth-status" role="status">'+esc(r.message)+'</div>';
      if(r.error)h+='<div class="ac-error" role="alert">'+esc(r.error)+'</div>';
      return acSection("profile-rsi","RSI Account",h,'<span class="tag">Verified</span>');
    }
    let h='<p class="muted ac-p">Prove you own an RSI handle by placing a short one-time code in your public RSI profile bio. You can remove the code right after verifying.</p>';
    h+='<div class="ac-form ac-rsi-form"><input id="ac-rsi-handle" type="text" maxlength="60" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Your RSI handle (e.g. Pilot_Name)" aria-label="RSI handle" value="'+esc(r.input)+'"'+dis+'>'+
      acBtn("acRsiStart",r.code?"New code":"Get verification code",null,"btn-sm active",dis)+'</div>';
    if(r.code){
      h+='<div class="ac-rsi-steps" id="ac-rsi-steps">'+
        '<div class="ac-rsi-step"><span class="ac-rsi-step-num mono">1</span><div class="ac-grow"><strong>Copy your one-time code</strong> (expires in 30 min):<div class="ac-rsi-code-row"><code class="mono ac-rsi-code" id="ac-rsi-code">'+esc(r.code)+'</code>'+acBtn("acRsiCopy",ico("share")+"Copy code",null,"btn-sm")+'</div></div></div>'+
        '<div class="ac-rsi-step"><span class="ac-rsi-step-num mono">2</span><div class="ac-grow"><strong>Paste it anywhere in your public RSI bio</strong> for <span class="mono">'+esc(r.handle)+'</span> and save your RSI profile.<div class="ac-actions" style="margin-top:6px"><a class="btn-sm" href="https://robertsspaceindustries.com/account/profile" target="_blank" rel="noopener noreferrer">'+ico("ext")+'Open RSI Profile Bio</a></div></div></div>'+
        '<div class="ac-rsi-step"><span class="ac-rsi-step-num mono">3</span><div class="ac-grow"><strong>Verify your bio</strong>, then you may delete the code from RSI.'+
        (window.Account.preview?'<div class="muted ac-small" style="margin-top:4px">Preview mode · local simulation (no live RSI fetch).</div>':"")+
        '<div class="ac-actions" style="margin-top:8px">'+acBtn("acRsiCheck",r.stage==="checking"?"Checking RSI profile…":"Verify bio",null,"btn-sm active",dis)+acBtn("acRsiCancel","Cancel",null,"btn-sm",dis)+'</div></div></div>'+
      '</div>';
    }
    if(r.message)h+='<div class="ac-auth-status" role="status">'+esc(r.message)+'</div>';
    if(r.error)h+='<div class="ac-error" id="ac-rsi-error" role="alert">'+esc(r.error)+'</div>';
    return acSection("profile-rsi","RSI Account",h);
  }
  function acRerenderRsi(){
    const el=document.getElementById("profile-rsi");
    if(!el){renderContent();return;}
    const wrap=document.createElement("div");wrap.innerHTML=acRenderRsiSection();
    if(wrap.firstElementChild)el.replaceWith(wrap.firstElementChild);
  }

  // ── Fleet Ship Import Engine (Paste & JSON only, 100% client-side) ─────────
  const AC_IMPORT_MAX_BYTES = 2 * 1024 * 1024;
  const acImp = { open:false, tab:"paste", pasteText:"", fileName:"", error:"", preview:null, selected:new Set() };
  let acShipPhraseIdx = null;
  function acNormShipText(s){
    return acFold(String(s||"")).replace(/['’`.]/g,"").replace(/[^a-z0-9]+/g," ").trim();
  }
  function acBuildShipPhraseIdx(){
    if(acShipPhraseIdx)return acShipPhraseIdx;
    const byPhrase=new Map();
    const scoreShip=s=>(s.id.includes("_temp_")?0:10)-(s.name.length*0.001);
    for(const s of SHIPS){
      const baseName=String(s.name||"").replace(/\([^)]*\)/g,"").replace(/\bMk\s+IV\b/gi,"").replace(/\s+/g," ").trim();
      const baseFull=String(s.full||"").replace(/\([^)]*\)/g,"").replace(/\bMk\s+IV\b/gi,"").replace(/\s+/g," ").trim();
      const candidates=[
        { p:acNormShipText(s.full), kind:"full" },
        { p:acNormShipText(s.mfg+" "+s.name), kind:"mfg" },
        { p:acNormShipText(s.mfgCode+" "+s.name), kind:"code" },
        { p:acNormShipText(s.name), kind:"name" }
      ];
      if(baseFull&&acNormShipText(baseFull)!==acNormShipText(s.full))candidates.push({ p:acNormShipText(baseFull), kind:"baseFull" });
      if(baseName&&acNormShipText(baseName)!==acNormShipText(s.name)){
        candidates.push({ p:acNormShipText(s.mfg+" "+baseName), kind:"baseMfg" });
        candidates.push({ p:acNormShipText(s.mfgCode+" "+baseName), kind:"baseCode" });
        candidates.push({ p:acNormShipText(baseName), kind:"baseName" });
      }
      for(const c of candidates){
        if(!c.p)continue;
        const prev=byPhrase.get(c.p);
        if(!prev||scoreShip(s)>scoreShip(prev.ship)){
          byPhrase.set(c.p,{ phrase:c.p, ship:s, kind:c.kind });
        }
      }
    }
    acShipPhraseIdx=[...byPhrase.values()].sort((a,b)=>b.phrase.length-a.phrase.length);
    return acShipPhraseIdx;
  }
  const AC_NON_SHIP_RE=/\b(paint|paints|livery|skin|skins|insurance|lti|hangar|poster|flair|takuetsu|plushie|trophy|monocle|top hat|armor|armour|helmet|undersuit|backpack|pistol|rifle|shotgun|smg|sniper|knife|multi tool|tractor beam|upgrade|ccu|ship upgrades|usd|eur|gbp|uec|auec|exchange|gift|reclaim|attributed|created|also contains|contains|starting money|star citizen digital download|squadron 42 digital download)\b/;
  function acMatchShipEntry(raw){
    const text=String(raw||"").trim();
    if(!text)return null;
    const norm=acNormShipText(text);
    if(!norm||norm.length<2)return null;
    if(AC_NON_SHIP_RE.test(norm))return null;
    const padded=" "+norm+" ";
    const words=norm.split(" ");
    const idx=acBuildShipPhraseIdx();
    for(const entry of idx){
      if(entry.phrase.length<=3){
        if(norm===entry.phrase||(words.length<=4&&padded.includes(" "+entry.phrase+" "))){
          return entry.ship;
        }
        continue;
      }
      if(padded.includes(" "+entry.phrase+" "))return entry.ship;
    }
    return null;
  }
  function acAggregateShipEntries(rawEntries){
    const matchedMap=new Map();
    const unmatchedMap=new Map();
    for(const raw of rawEntries){
      const clean=String(raw||"").trim();
      if(!clean)continue;
      const hit=acMatchShipEntry(clean);
      if(hit){
        const cur=matchedMap.get(hit.id);
        if(cur)cur.count++;
        else matchedMap.set(hit.id,{ ship:hit, count:1, alreadyOwned:state.fleet.ships.includes(hit.id) });
      }else{
        const key=clean.slice(0,200);
        const cur=unmatchedMap.get(key);
        if(cur)cur.count++;
        else unmatchedMap.set(key,{ raw:key, count:1 });
      }
    }
    const matched=[...matchedMap.values()].sort((a,b)=>a.ship.full.localeCompare(b.ship.full));
    const unmatched=[...unmatchedMap.values()];
    return { matched, unmatched };
  }
  function acParseFleetPaste(text){
    const lines=String(text||"").split(/\r?\n/).map(l=>l.trim()).filter(Boolean);
    return acAggregateShipEntries(lines);
  }
  function acCollectJsonCandidates(root){
    const entries=[];
    const SKIP_KEYS=new Set(["id","uuid","url","href","image","img","icon","date","created_at","updated_at","exportedat","exported_at","price","currency","status","pledge_id","serial","sku","source","version","note","notes","description","type","kind","category","insurance"]);
    const NAME_KEYS=["full","ship","shipname","ship_name","model","name","title","vehicle","vehiclename","vehicle_name","chassis","pledge_name","pledgename"];
    const MFG_KEYS=["manufacturer","mfg","maker","brand"];
    let nodes=0;
    function walk(val,depth){
      if(depth>20||nodes>20000||val==null)return;
      nodes++;
      if(typeof val==="string"){
        const s=val.trim();
        if(s.length>=2&&s.length<=240)entries.push(s);
        return;
      }
      if(Array.isArray(val)){
        for(const item of val)walk(item,depth+1);
        return;
      }
      if(typeof val==="object"){
        const keys=Object.keys(val);
        let nameVal=null,mfgVal=null,hasNestedArr=false;
        for(const k of keys){
          const kl=k.toLowerCase();
          const v=val[k];
          if(Array.isArray(v))hasNestedArr=true;
          if(typeof v==="string"&&v.trim()){
            if(!nameVal&&NAME_KEYS.includes(kl))nameVal=v.trim();
            else if(!mfgVal&&MFG_KEYS.includes(kl))mfgVal=v.trim();
          }
        }
        if(hasNestedArr){
          for(const k of keys){
            const v=val[k];
            if(Array.isArray(v)||(v&&typeof v==="object"))walk(v,depth+1);
          }
          return;
        }
        if(nameVal){
          const combined=(mfgVal&&!acNormShipText(nameVal).includes(acNormShipText(mfgVal)))?(mfgVal+" "+nameVal):nameVal;
          entries.push(combined);
          return;
        }
        for(const k of keys){
          if(SKIP_KEYS.has(k.toLowerCase()))continue;
          const v=val[k];
          if(typeof v==="object"&&v!==null)walk(v,depth+1);
        }
      }
    }
    walk(root,0);
    return entries;
  }
  function acParseFleetJson(jsonText){
    let parsed;
    try{parsed=JSON.parse(jsonText);}catch{throw new Error("Invalid JSON file. Choose a valid .json export.");}
    const candidates=acCollectJsonCandidates(parsed);
    return acAggregateShipEntries(candidates);
  }
  function acApplyImportPreview(preview){
    acImp.error="";
    acImp.preview=preview;
    acImp.selected=new Set(preview.matched.filter(m=>!m.alreadyOwned).map(m=>m.ship.id));
    acRerenderFleetImport();
  }
  async function acHandleFleetJsonFile(file){
    acImp.error="";acImp.preview=null;acImp.fileName=file.name||"";
    if(!/\.json$/i.test(file.name||"")&&file.type!=="application/json"){
      acImp.error="Only .json files are accepted. Use the Paste tab for plain text.";
      acRerenderFleetImport();return;
    }
    if(file.size>AC_IMPORT_MAX_BYTES){
      acImp.error="File is too large ("+(file.size/1048576).toFixed(1)+" MB). Maximum size is 2 MB.";
      acRerenderFleetImport();return;
    }
    try{
      const text=await file.text();
      if(text.length>AC_IMPORT_MAX_BYTES*2){
        acImp.error="File exceeds the 2 MB size cap.";
        acRerenderFleetImport();return;
      }
      acApplyImportPreview(acParseFleetJson(text));
    }catch(e){
      acImp.error=e.message||"Could not read JSON file.";
      acRerenderFleetImport();
    }
  }
  function acRenderFleetImport(){
    if(!acImp.open)return "";
    let h='<div class="ac-import-panel" id="ac-fleet-import">'+
      '<div class="ac-between"><strong class="ac-import-title">Import pledged ships</strong>'+acBtn("acFleetImportToggle",ico("close")+"Close",null,"btn-xs")+'</div>'+
      '<p class="muted ac-small ac-import-help">RSI My Hangar is private. Paste text from Account &gt; Pledges or upload a <code>.json</code> export from '+
      '<a href="https://chromewebstore.google.com/detail/hangar-sync/iehmaalkemjcgdknlpbkkeadjdejnopo" target="_blank" rel="noopener noreferrer">Hangar Sync</a> or '+
      '<a href="https://openhangar.space/extension" target="_blank" rel="noopener noreferrer">Open Hangar</a> (both read your hangar in your own browser without your password). Everything runs locally in your browser.</p>'+
      '<div class="ac-tabs" role="tablist">'+
        acBtn("acFleetImportTab","Paste text","paste","btn-xs "+(acImp.tab==="paste"?"active":""))+
        acBtn("acFleetImportTab","Upload .json file","file","btn-xs "+(acImp.tab==="file"?"active":""))+
      '</div>';
    if(acImp.tab==="paste"){
      h+='<div class="ac-import-body"><textarea id="ac-import-paste" class="ac-import-ta" rows="5" placeholder="Paste your RSI My Hangar page text or ship names (one per line)…" aria-label="Paste hangar text or ship list">'+esc(acImp.pasteText)+'</textarea>'+
        '<div class="ac-actions">'+acBtn("acFleetImportParsePaste","Preview matches",null,"btn-sm active")+(acImp.pasteText||acImp.preview?acBtn("acFleetImportClear","Clear",null,"btn-sm"):"")+'</div></div>';
    }else{
      h+='<div class="ac-import-body"><label class="ac-file-pick"><span class="btn-sm active">Choose .json file</span><input id="ac-import-json-file" type="file" accept=".json,application/json" aria-label="Choose JSON file"></label>'+
        '<span class="muted ac-small">'+(acImp.fileName?esc(acImp.fileName):"Accepts .json files only · max 2 MB")+'</span></div>';
    }
    if(acImp.error)h+='<div class="ac-error" id="ac-import-error" role="alert">'+esc(acImp.error)+'</div>';
    if(acImp.preview){
      const pr=acImp.preview;
      const newCount=pr.matched.filter(m=>!m.alreadyOwned).length;
      const selCount=[...acImp.selected].filter(id=>!state.fleet.ships.includes(id)).length;
      const hasDupes=pr.matched.some(m=>m.count>1);
      h+='<div class="ac-import-preview" id="ac-import-preview">';
      h+='<div class="ac-between"><strong>Matched ships ('+pr.matched.length+')</strong>'+
        (newCount>1?'<span class="ac-actions">'+acBtn("acFleetImportAll","Select all",null,"btn-xs")+acBtn("acFleetImportNone","Select none",null,"btn-xs")+'</span>':"")+'</div>';
      if(hasDupes)h+='<div class="muted ac-small">My Fleet stores unique ships; duplicate hangar entries are counted below.</div>';
      if(pr.matched.length){
        h+='<div class="ac-import-list">';
        for(const m of pr.matched){
          const checked=!m.alreadyOwned&&acImp.selected.has(m.ship.id);
          h+='<label class="ac-import-row'+(m.alreadyOwned?" owned":"")+'">'+
            '<input type="checkbox" data-imp-ship="'+esc(m.ship.id)+'"'+(checked?" checked":"")+(m.alreadyOwned?" disabled":"")+'>'+
            '<span class="ac-grow"><strong>'+esc(m.ship.full)+'</strong><span class="muted ac-small"> · '+esc(m.ship.role)+(m.ship.cargo?" · "+fmtNum(m.ship.cargo)+" SCU":"")+'</span></span>'+
            (m.count>1?'<span class="tag mono">×'+m.count+'</span>':"")+
            (m.alreadyOwned?'<span class="tag">Already in fleet</span>':"")+
          '</label>';
        }
        h+='</div>';
      }else{
        h+='<div class="muted ac-small" style="margin:6px 0">No matching ships found.</div>';
      }
      if(pr.unmatched.length){
        h+='<div class="ac-import-unmatched" id="ac-import-unmatched"><strong class="ac-small">Unmatched entries ('+pr.unmatched.length+')</strong><ul class="ac-unmatched-list">'+
          pr.unmatched.map(u=>'<li><span class="ac-unmatched-raw">'+esc(u.raw)+'</span>'+(u.count>1?' <span class="mono muted">×'+u.count+'</span>':"")+'</li>').join("")+
        '</ul></div>';
      }
      h+='<div class="ac-actions" style="margin-top:10px">'+
        acBtn("acFleetImportCommit","Add selected ("+selCount+")",null,"btn-sm active",selCount===0?" disabled":"")+
        acBtn("acFleetImportClear","Cancel",null,"btn-sm")+
      '</div></div>';
    }
    return h+'</div>';
  }
  function acRerenderFleetImport(){
    const el=document.getElementById("ac-fleet-import-slot");
    if(!el){renderContent();return;}
    el.innerHTML=acRenderFleetImport();
  }
  function acOptions(options,value) {
    return options.map(o=>{
      const v=Array.isArray(o)?o[0]:o, l=Array.isArray(o)?o[1]:o;
      return '<option value="'+esc(v)+'"'+(String(v)===String(value)?" selected":"")+">"+esc(l)+"</option>";
    }).join("");
  }
  function acSelect(field,options,value,label) {
    return '<label class="ac-field"><span>'+esc(label)+'</span><select data-ac-field="'+field+'">'+acOptions(options,value)+"</select></label>";
  }
  function acRenderTop() {
    const root=document.getElementById("sc-account-top");
    if(!root)return;
    const isPrev = !!(window.Account && window.Account.preview);
    const status = ac.status==="saving" ? "Saving…" : ac.status==="error" ? "Not saved" : (isPrev || ac.status==="preview") ? "Preview · local only" : ac.status==="synced" ? "Saved · synced" : "Saved locally";
    root.innerHTML='<span class="ac-sync '+esc(ac.status)+'" id="sc-sync" role="status" title="'+
      (isPrev ? "Preview mode — saved only in this browser" : (ac.user?"Synced to your account":"Saved in this browser"))+'"><span class="ac-sync-dot"></span><span>'+status+"</span></span>"+
      (ac.user
        ? acBtn("acMenu",acAvatar(acName(),ac.user.avatarUrl,"small")+'<span class="ac-username">'+esc(acName())+"</span>"+ico("chev"),null,"ac-userbtn",' aria-haspopup="menu" aria-expanded="'+ac.menu+'"')
        : acBtn("openAcct",DISCORD_MARK+'<span class="ac-signin-long">Sign in with Discord</span><span class="ac-signin-short">Sign in</span>',null,"btn-sm ac-discord"));
  }
  function acApplyStyle() {
    document.body.classList.toggle("ac-compact",!!(state.settings&&state.settings.density==="compact"));
  }
  function acLength(m) {
    if(!m)return "—";
    return state.settings.units==="imperial" ? (Number(m)*3.28084).toFixed(1)+" ft" : Number(m).toFixed(1)+" m";
  }
  function acTotals(ships) {
    return ships.reduce((t,s)=>{
      t.count++;t.cargo+=Number(s.cargo)||0;
      t.crewMin+=Math.min(Number(s.crewMin)||1,Number(s.crewMax)||1);
      t.crewMax+=Math.max(Number(s.crewMin)||1,Number(s.crewMax)||1);
      return t;
    },{count:0,cargo:0,crewMin:0,crewMax:0});
  }
  function acCrew(t) { return t.crewMin===t.crewMax ? fmtNum(t.crewMax) : fmtNum(t.crewMin)+"–"+fmtNum(t.crewMax); }
  function acGoals() {
    const ids=new Set(state.wikeloGoals.map(String));
    state.myList.items.forEach(i=>{if(String(i.id).startsWith("wikelo:"))ids.add(String(i.id).slice(7));});
    return window.WDATA.trades.filter(t=>ids.has(String(t.id)));
  }
  function acSection(id,title,body,actions) {
    return '<section class="panel-box ac-panel" id="'+id+'"><div class="panel-head ac-panel-head"><h2>'+title+"</h2>"+
      (actions?'<div class="ac-actions">'+actions+"</div>":"")+"</div>"+body+"</section>";
  }
  function acShipCard(s,editable) {
    if(!editable) {
      return '<article class="ac-ship">'+thumbBox(s.img,s.full,"ac-ship-photo","ship",s.mfgCode||"SC")+
        '<div class="ac-ship-body"><strong>'+esc(s.full)+'</strong><span class="muted">'+esc(s.role)+" · "+esc(s.size)+
        '</span><span class="mono ac-small">'+fmtNum(s.cargo)+" SCU · "+fmtCrew(s.crewMin,s.crewMax)+" · "+acLength(s.len)+"</span></div></article>";
    }
    const key="fleetship:"+s.id,open=state.openRows.has(key);
    const slots=["Shield","PowerPlant","Cooler","QuantumDrive"].map(k=>{
      const arr=s.slots&&s.slots[k];return arr?k+": "+arr.map(x=>x.count+"x"+x.sz).join("/"):null;
    }).filter(Boolean).join(" · ");
    return '<article class="ac-ship">'+
      '<div class="ac-ship-trigger" role="button" tabindex="0" aria-expanded="'+open+'" data-action="toggleRow" data-key="'+esc(key)+'">'+
        thumbBox(s.img,s.full,"ac-ship-photo","ship",s.mfgCode||"SC")+
        '<div class="ac-ship-body"><div class="ac-between"><strong>'+esc(s.full)+"</strong>"+ico("chev")+'</div><span class="muted">'+esc(s.role)+" · "+esc(s.size)+
        '</span><span class="mono ac-small">'+fmtNum(s.cargo)+" SCU · "+fmtCrew(s.crewMin,s.crewMax)+"</span></div></div>"+
      (open?'<div class="ac-ship-detail"><div>'+esc(slots||"See Erkul")+'</div><div class="muted">Length: '+acLength(s.len)+"</div>"+
        (state.fleet.notes&&state.fleet.notes[s.id]?'<div>'+esc(state.fleet.notes[s.id])+"</div>":"")+
        '<div class="ac-actions">'+acBtn("acOpenShip","View ship",s.id)+
        (s.erkul?'<a class="btn-sm" href="'+esc(s.erkul)+'" target="_blank" rel="noopener">'+ico("ext")+"Erkul</a>":"")+"</div></div>":"")+
      '<div class="ac-ship-foot">'+acBtn("toggleFleet",ico("close")+"Remove",null,"btn-xs",' data-id="'+esc(s.id)+'" aria-label="Remove '+esc(s.full)+'"')+"</div></article>";
  }
  function acShareUrl(kind) {
    const s=ac.shares[kind];
    if(!s||!s.token)return "";
    const base=(location.protocol==="file:"||location.origin==="null")
      ? ((window.SC_CONFIG&&window.SC_CONFIG.siteUrl)||"https://citizencodex.github.io/")
      : (location.origin+location.pathname);
    return base+"?fleet="+encodeURIComponent(s.token);
  }
  function acPrivacyLabel(p){return p==="public"?"Public link":p==="group"?"Group only":"Private";}

  function ccBrand() {
    return "<img class=\"brand-logo\" src=\"/icons/citizen-codex-icon-192.png\" srcset=\"/icons/citizen-codex-icon-192.png 1x, /icons/citizen-codex-icon-512.png 2x\" width=\"32\" height=\"32\" alt=\"\">";
  }
  function ccLoading(text) {
    return '<div class="loading-brand">'+ccBrand()+'<span>'+esc(text)+'</span></div>';
  }
  function renderProfile() {
    if(!acReady)return ccLoading('Loading profile…');
    const profileKeys=viewDataKeys("profile");
    if(!profileKeys.every(isDataLoaded)){
      ensureData(profileKeys).then(()=>{if((state.view==="profile"||state.view==="fleet")&&profileKeys.every(isDataLoaded))render();});
      return ccLoading('Loading profile…');
    }
    const p=state.profile,st=state.settings,fs=getFleetStats(),goals=acGoals();
    const stats=[
      ["Ships owned",fmtNum(fs.count)],["Total SCU",fmtNum(fs.cargo)],
      ["Crew seats",fs.count?acCrew(fs):"0"],["My List items",fmtNum(state.myList.items.length)],
      ["Queued blueprints",fmtNum(state.plannerQueue.length)],["Wikelo goals in progress",fmtNum(goals.length)]
    ];
    let h=secBanner("fleet","Profile","Your fleet, builds, group and preferences");
    h+='<section class="panel-box ac-header"><div class="ac-identity">'+acAvatar(acName(),ac.user&&ac.user.avatarUrl,"large")+
      '<div class="ac-identity-text"><h2>'+esc(acName())+'</h2><div class="muted">'+
      (ac.user?"Signed in with "+esc(acProviderLabel())+" · "+esc(ac.user.name):"Guest · Progress is saved in this browser")+" · "+esc(acPrivacyLabel(p.privacy))+"</div>"+
      (p.rsiHandle?'<div class="ac-identity-rsi">'+acRsiBadgeHtml(p.rsiHandle,p.rsiOrgName,p.rsiOrgSid)+'</div>':"")+"</div>"+
      (!ac.user?acBtn("openAcct",DISCORD_MARK+"Sign in with Discord",null,"btn-sm ac-discord"):"")+"</div>"+
      '<div class="ac-fields">'+
        '<label class="ac-field"><span>Display name</span><input type="text" maxlength="32" data-ac-field="profile.displayName" value="'+esc(p.displayName)+'" placeholder="'+(ac.user?esc(ac.user.name):"Guest")+'"></label>'+
        acSelect("profile.homeBase",AC_BASES.map(b=>[b[0],b[2]?b[1]+", "+b[2]:b[1]]),p.homeBase,"Home base")+
        acSelect("profile.mainSystem",AC_SYSTEMS,p.mainSystem,"Main system")+
      "</div>"+
      '<div class="ac-field"><span>Preferred play loops</span><div class="ac-chips">'+AC_LOOPS.map(l=>
        acBtn("acLoop",esc(l),l,"mk-chip "+(p.loops.includes(l)?"active":""),' aria-pressed="'+p.loops.includes(l)+'"')).join("")+"</div></div></section>";

    h+='<div class="ac-stats">'+stats.map(s=>'<div class="ac-stat"><span class="ac-stat-val mono">'+s[1]+'</span><span class="muted">'+s[0]+"</span></div>").join("")+"</div>";
    h+='<nav class="ac-section-nav" aria-label="Profile sections">'+[["fleet","My Fleet"],["rsi","RSI Account"],["builds","Erkul Builds"],["group","Group"],["sharing","Sharing"]].concat(ac.user?[["linked","Linked sign-ins"]]:[]).concat([["settings","Settings"]]).map(s=>acBtn("acGo",s[1],s[0])).join("")+"</nav>";

    const available=SHIPS.filter(s=>!state.fleet.ships.includes(s.id)).slice().sort((a,b)=>a.full.localeCompare(b.full));
    h+=acSection("profile-fleet","My Fleet",
      '<div class="ac-ship-search"><input id="ac-ship-q" type="search" enterkeyhint="done" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="60" placeholder="Search ships to add: name, maker, role" aria-label="Search ships to add" aria-controls="ac-ship-results" value="'+esc(acShipQ)+'">'+
      '<div id="ac-ship-results" class="ac-ship-results" role="list" aria-live="polite">'+acShipResults(acShipQ)+"</div></div>"+
      '<div id="ac-fleet-import-slot">'+acRenderFleetImport()+'</div>'+
      (fs.ships.length?'<div class="ac-ship-grid">'+fs.ships.map(s=>acShipCard(s,true)).join("")+"</div>":removedFleetIds(state.fleet.ships).length?"":'<div class="empty">Your fleet is empty. Choose a ship above to add one.</div>')+removedFleetHtml(state.fleet.ships,true),
      '<span class="ac-actions"><span class="muted mono">'+fs.count+" ships · "+fmtNum(fs.cargo)+" SCU</span>"+acBtn("acFleetImportToggle",ico("plus")+"Import ships",null,"btn-xs "+(acImp.open?"active":""))+'</span>');
    h+=acRenderRsiSection();

    const buildShips=SHIPS.slice().sort((a,b)=>{
      const x=state.fleet.ships.includes(a.id)?0:1,y=state.fleet.ships.includes(b.id)?0:1;
      return x-y||a.full.localeCompare(b.full);
    });
    const builds=state.erkulBuilds.map(b=>{
      const s=SHIP_BY_ID[b.shipId];
      return '<div class="ac-line">'+ (s?thumbBox(s.img,s.full,"ac-list-photo","ship",s.mfgCode||"SC"):"")+
        '<div class="ac-grow"><strong>'+esc(b.name)+'</strong><div class="muted ac-small">'+(s?esc(s.full):removedShip(b.shipId)?esc(removedShip(b.shipId).name)+' <span class="tag">No longer on the site</span>':"Ship")+"</div></div>"+
        '<a class="btn-sm" href="'+esc(b.url)+'" target="_blank" rel="noopener">'+ico("ext")+"Open in Erkul</a>"+
        acBtn("acRemoveBuild",ico("close"),b.id,"btn-xs",' aria-label="Remove '+esc(b.name)+'"')+"</div>";
    }).join("");
    h+=acSection("profile-builds","Saved Erkul Builds",
      (builds||'<p class="muted ac-p">No Erkul builds saved yet. Add a link to a build you want to keep.</p>')+
      '<div class="ac-form ac-build-form"><input id="ac-build-name" maxlength="60" placeholder="Build name" aria-label="Build name">'+
      '<select id="ac-build-ship" aria-label="Build ship">'+acOptions(buildShips.map(s=>[s.id,s.full]),fs.ships[0]?fs.ships[0].id:"")+"</select>"+
      '<input id="ac-build-url" type="url" placeholder="Erkul link (optional)" aria-label="Erkul link">'+
      acBtn("acAddBuild",ico("plus")+"Save build")+"</div>");

    h+=acSection("profile-goals","Wikelo Goals",
      (goals.length?'<div class="ac-chips">'+goals.map(t=>'<span class="ac-goal">'+acBtn("acOpenWikelo",esc(t.name),t.id,"btn-xs")+
        acBtn("acRemoveGoal",ico("close"),t.id,"btn-xs",' aria-label="Remove goal '+esc(t.name)+'"')+"</span>").join("")+"</div>":'<p class="muted ac-p">No Wikelo goals in progress.</p>')+
      '<div class="ac-form"><select id="ac-add-goal" aria-label="Wikelo goal to add"><option value="">Choose a Wikelo reward…</option>'+
      acOptions(window.WDATA.trades.filter(t=>!goals.some(g=>g.id===t.id)).map(t=>[t.id,t.name]),"")+"</select>"+acBtn("acAddGoal",ico("plus")+"Add goal")+"</div>");

    h+=acRenderGroup();

    let sharing="";
    if(!ac.user) sharing='<p class="muted ac-p">Sign in with Discord to share your profile or fleet.</p>'+acBtn("openAcct",DISCORD_MARK+"Sign in with Discord",null,"btn-sm ac-discord");
    else {
      sharing='<div class="ac-chips" role="group" aria-label="Privacy">'+[["private","Private"],["group","Group only"],["public","Public link"]].map(x=>
        acBtn("acPrivacy",x[1],x[0],"mk-chip "+(p.privacy===x[0]?"active":""),' aria-pressed="'+(p.privacy===x[0])+'"')).join("")+"</div>";
      sharing+='<p class="muted ac-p">'+(p.privacy==="private"?"Only you can see your profile and fleet.":p.privacy==="group"?"Only you and members of your group can see your profile and fleet.":"Anyone with a public link can see your profile or fleet. Your lists, builds and settings are never shared.")+"</p>";
      if(p.privacy!=="private") {
        const kind=ac.shareKind,url=acShareUrl(kind);
        sharing+='<div class="ac-form"><select data-ac-field="shareKind" aria-label="What to share">'+acOptions([["profile","Profile and fleet"],["fleet","Fleet only"]],kind)+"</select>"+
          '<input id="ac-share-url" class="mono" readonly aria-label="Share link" value="'+esc(url||"Link hidden (shown once when created — click Regenerate)")+'">'+
          (url?acBtn("copyFleetLink",ico("share")+"Copy link",null,"btn-sm active")+'<a class="btn-sm" id="ac-open-share" href="'+esc(url)+'" target="_blank" rel="noopener">'+ico("ext")+"Open</a>":"")+
          acBtn("acRegenShare","Regenerate",kind,"btn-sm")+"</div>";
      }
    }
    h+=acSection("profile-sharing","Sharing & Privacy",sharing);

    h+=acLinkedSignIns();
    h+=acSection("profile-settings","Settings",
      '<div class="ac-fields">'+
        acSelect("settings.defaultSystem",["All"].concat(AC_SYSTEMS),st.defaultSystem,"Default system filter")+
        acSelect("settings.density",[["comfortable","Comfortable"],["compact","Compact"]],st.density,"Density")+
        acSelect("settings.units",[["metric","Metric (m)"],["imperial","Imperial (ft)"]],st.units,"Units")+
      "</div>"+
      (ac.user?'<div class="ac-settings-row"><div><strong>Linked sign-ins</strong><div class="muted ac-small">Manage Discord and email sign-in for this profile.</div></div>'+acBtn("acGo","Manage sign-ins","linked")+"</div>":"")+
      '<div class="ac-settings-row"><div><strong>Your data</strong><div class="muted ac-small">Export or replace your current '+
      (ac.user?"account":"local")+' data with a JSON file. Exporting always creates a portable copy.</div></div>'+
      '<div class="ac-actions">'+acBtn("acExport","Export JSON")+acBtn("acImport","Import JSON")+'<input type="file" id="ac-import-file" accept="application/json,.json" hidden></div></div>'+
      (ac.user?'<div class="ac-settings-row"><div><strong>Delete account</strong><div class="muted ac-small">Permanently delete this account, its saved data, sharing links and group membership.</div></div>'+
        acBtn("acDeleteAsk","Delete account",null,"btn-sm ac-danger")+"</div>":""));
    return '<div class="ac-profile">'+h+"</div>";
  }

  let acGroupShipIndex = null, acGroupIndexedShips = null, acGroupIndexedCount = 0;
  function acGroupShipKey(v) {
    return String(v || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "");
  }
  function acGroupShip(id) {
    if (id && typeof id === "object") {
      for (const k of ["id","ship_id","shipId","cls","full","ship","model","name","title"]) {
        if (typeof id[k] === "string") {
          const found=acGroupShip(id[k]);
          if(found)return found;
        }
      }
      return null;
    }
    if (typeof id !== "string" || !id.trim()) return null;
    if (Object.prototype.hasOwnProperty.call(SHIP_BY_ID,id)) return SHIP_BY_ID[id];
    if (acGroupIndexedShips !== SHIPS || acGroupIndexedCount !== SHIPS.length || !acGroupShipIndex) {
      acGroupIndexedShips=SHIPS;acGroupIndexedCount=SHIPS.length;acGroupShipIndex=new Map();
      const clean=v=>String(v||"").replace(/\([^)]*\)/g,"").replace(/\bMk\s+IV\b/gi,"").trim();
      const tiers=[
        sh=>[sh.id,sh.cls],
        sh=>[sh.full],
        sh=>[sh.name,sh.mfg+" "+sh.name,sh.mfgCode+" "+sh.name],
        sh=>[clean(sh.full),clean(sh.name),sh.mfg+" "+clean(sh.name),sh.mfgCode+" "+clean(sh.name)]
      ];
      const score=sh=>(sh.id.includes("_temp_")?0:10)-String(sh.name||"").length*0.001;
      for(const tier of tiers) {
        const current=new Map();
        for(const sh of SHIPS)for(const alias of tier(sh)) {
          const k=acGroupShipKey(alias);
          if(!k||acGroupShipIndex.has(k))continue;
          const prev=current.get(k);
          if(!prev||score(sh)>score(prev))current.set(k,sh);
        }
        for(const [k,sh] of current)acGroupShipIndex.set(k,sh);
      }
    }
    return acGroupShipIndex.get(acGroupShipKey(id))||null;
  }
  function acGroupMemberShips(m) {
    if(m.hidden||!Array.isArray(m.ships))return [];
    return m.ships.map(acGroupShip).filter(Boolean);
  }
  function acGroupPromptVisible() {
    return !!(ac.user&&ac.group&&ac.groupSharePrompt===ac.user.id&&state.profile.privacy==="private");
  }
  function acGroupSharePrompt() {
    return '<div class="ac-notice ac-group-share-prompt" role="region" aria-label="Share your fleet"><div class="ac-grow"><strong>Share your fleet with '+esc(ac.group.name)+'?</strong>'+
      '<div>Your fleet is still private. Sharing lets members of this group see your profile and fleet. Your lists, builds and settings stay private. You can switch back to Private at any time.</div></div>'+
      '<div class="ac-actions">'+acBtn("acGroupShare","Share my fleet with this group",null,"btn-sm active")+acBtn("acGroupKeepPrivate","Keep private")+"</div></div>";
  }

  let acGroupSeq=0, acGroupFetching=false, acGroupDirty=false;
  async function acCheckLocalFleet() {
    const owner=ac.user&&ac.user.id;
    if(!owner){ac.localFleetShips=[];return;}
    try {
      const local=await window.Account.getLocalData();
      if(!ac.user||ac.user.id!==owner)return;
      ac.localFleetOwner=owner;
      ac.localFleetShips=local&&local.fleet&&Array.isArray(local.fleet.ships)?local.fleet.ships:[];
    }catch(e){ac.localFleetShips=[];}
  }
  function acMissingLocalFleet() {
    if(!ac.user||ac.localFleetOwner!==ac.user.id||!Array.isArray(ac.localFleetShips))return [];
    const owned=new Set(state.fleet.ships.map(id=>{const sh=acGroupShip(id);return sh?sh.id:id;}));
    return ac.localFleetShips.map(acGroupShip).filter(sh=>sh&&!owned.has(sh.id));
  }
  function acDrawGroupRefresh() {
    if(!acGroupDirty||!acReady||(state.view!=="profile"&&state.view!=="fleet"))return;
    if(ac.modal||ac.menu||state.gSearchOpen)return;
    const active=document.activeElement;
    if(active&&active.matches&&active.matches("input,textarea,select,[contenteditable='true']"))return;
    acGroupDirty=false;
    gpRerender();
  }
  async function acRefreshGroup(manual) {
    if(!acReady||!ac.user||(acGroupFetching&&!manual))return;
    const owner=ac.user.id,seq=acGroupSeq;
    acGroupFetching=true;
    try {
      if(manual)await acPersist();
      if(seq!==acGroupSeq)return;
      const g=await window.Account.getGroup();
      if(seq!==acGroupSeq||!ac.user||ac.user.id!==owner)return;
      if(JSON.stringify(ac.group)!==JSON.stringify(g)) {
        const membershipChanged=!!ac.group!==!!g;
        ac.group=g;
        if(membershipChanged)await gpRefresh();
        acGroupDirty=true;
      }
      if(manual&&ac.group)acGroupDirty=true;
      acDrawGroupRefresh();
      if(manual)showToast("Group fleet refreshed");
    }catch(e) {
      if(manual)showToast(e.message||"Could not refresh group fleet");
    }finally{acGroupFetching=false;}
  }
  window.addEventListener("focus",()=>{void acRefreshGroup(false);});
  document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")void acRefreshGroup(false);});
  window.addEventListener("storage",e=>{if(window.Account&&window.Account.preview&&e.key==="sc-account-v2")void acRefreshGroup(false);});
  setInterval(()=>{
    if(document.visibilityState!=="visible"||!acReady||!ac.user)return;
    if(state.view==="profile"||state.view==="fleet"){acDrawGroupRefresh();void acRefreshGroup(false);}
  },15000);

  function acRenderGroup() {
    if(!ac.user)return acSection("profile-group","Group",'<p class="muted ac-p">Sign in with Discord to create or join a group and combine fleets.</p>'+acBtn("openAcct",DISCORD_MARK+"Sign in with Discord",null,"btn-sm ac-discord")+gpRenderProjects());
    const g=ac.group;
    if(!g)return acSection("profile-group","Group",
      '<div class="ac-two"><div class="ac-sub"><h3>Create a group</h3><p class="muted ac-p">Create a group and send its code to people you play with.</p>'+
      '<div class="ac-form"><input id="ac-group-name" maxlength="48" placeholder="Group name" aria-label="Group name">'+acBtn("acCreateGroup",ico("plus")+"Create group",null,"btn-sm active")+"</div></div>"+
      '<div class="ac-sub"><h3>Join a group</h3><p class="muted ac-p">Enter a group code. Try the example group with <span class="mono">CREW-2956</span>.</p>'+
      '<div class="ac-form"><input id="ac-group-code" maxlength="20" placeholder="Group code" aria-label="Group code">'+acBtn("acJoinGroup","Join group")+"</div></div></div>"+
      (ac.error?'<div class="ac-error" role="alert">'+esc(ac.error)+"</div>":"")+gpRenderProjects());

    const entries=[];
    g.members.forEach(m=>acGroupMemberShips(m).forEach(ship=>entries.push({ship,owner:m})));
    const totals=acTotals(entries.map(e=>e.ship));
    const roles=new Map();
    entries.forEach(e=>{const r=e.ship.role||"Unclassified";if(!roles.has(r))roles.set(r,[]);roles.get(r).push(e);});
    const isGrpOwner=ac.user&&g.ownerId===ac.user.id;
    let h='<div class="ac-between ac-group-code"><div><span class="dg-lbl">Group code</span><div class="ac-code mono" id="ac-group-code-value">'+(g.code?esc(g.code):(isGrpOwner?"Shown once — regenerate to share":"Owner-only"))+'</div></div><div class="ac-actions">'+
      (g.code?acBtn("acCopyGroup",ico("share")+"Copy code"):"")+(isGrpOwner&&!window.Account.preview?acBtn("acRegenGroupCode","New code"):"")+acBtn("acLeaveGroup","Leave group")+"</div></div>";
    if(acGroupPromptVisible())h+=acGroupSharePrompt();
    h+='<div class="ac-members">'+g.members.map(m=>{
      const ships=acGroupMemberShips(m);
      const removed=m.hidden?[]:removedFleetIds(m.ships).map(id=>removedShip(id).name+" (No longer on the site)");
      const memberNames=ships.map(s=>s.full).concat(removed);
      return '<div class="ac-member">'+acAvatar(m.name,m.avatarUrl)+'<div class="ac-grow"><div class="ac-member-name"><strong>'+esc(m.name)+"</strong>"+
        (m.id===g.ownerId?'<span class="tag">Owner</span>':"")+(m.example?'<span class="tag">Example</span>':"")+(m.rsiHandle?acRsiBadgeHtml(m.rsiHandle,m.rsiOrgName,m.rsiOrgSid):"")+"</div>"+
        '<div class="muted ac-small">'+(m.hidden?"Fleet is private — ships are not shown to the group":memberNames.length?esc(memberNames.join(", ")):"No ships")+"</div></div>"+
        '<span class="mono ac-small">'+(m.hidden?"—":ships.length+" ships")+"</span></div>";
    }).join("")+"</div>";
    if(state.profile.privacy==="private")h+='<div class="ac-notice" id="ac-own-private">Your fleet is private and is not included in this group. <span>'+acBtn("acPrivacy","Share with group","group","btn-xs")+"</span></div>";
    const localMissing=acMissingLocalFleet();
    if(localMissing.length)h+='<div class="ac-notice" id="ac-group-local-fleet"><span>'+localMissing.length+" "+(localMissing.length===1?"ship is":"ships are")+' saved in this browser but not in your account, so this group cannot see '+(localMissing.length===1?"it":"them")+'.</span> '+acBtn("acGroupReviewLocal","Review local data")+"</div>";
    h+=gpRenderProjects();
    const privateCount=g.members.filter(m=>m.hidden).length;
    h+='<div class="ac-between ac-group-fleet-head"><h3 class="ac-subhead">Combined group fleet</h3>'+acBtn("acRefreshGroup","Refresh group")+"</div>";
    if(privateCount)h+='<p class="ac-p ac-group-private-count" id="ac-group-private-count"><strong>'+
      (privateCount===1?"1 member's fleet is private":privateCount+" members' fleets are private")+
      "</strong> and "+(privateCount===1?"is":"are")+" not included below. "+(privateCount===1?"That member can":"Each private member can")+" choose to share from Profile &gt; Group.</p>";
    const unknownCount=SHIPS.length?g.members.reduce((n,m)=>n+(!m.hidden&&Array.isArray(m.ships)?m.ships.filter(id=>!acGroupShip(id)&&!removedShip(id)).length:0),0):0;
    const removedGroup=[];
    if(SHIPS.length)g.members.forEach(m=>{if(!m.hidden)removedFleetIds(m.ships).forEach(id=>{if(!acGroupShip(id))removedGroup.push({ship:removedShip(id),owner:m});});});
    if(removedGroup.length)h+='<div class="ac-group-ships removed-ships" id="ac-group-removed">'+removedGroup.map(e=>
      '<div class="ac-group-ship removed-ship" data-removed-ship="'+esc(e.ship.id)+'"><div class="ac-grow"><strong>'+esc(e.ship.name)+'</strong> <span class="tag">No longer on the site</span><div class="ac-owner">'+acAvatar(e.owner.name,e.owner.avatarUrl,"tiny")+esc(e.owner.name)+"</div></div></div>").join("")+"</div>";
    if(unknownCount)h+='<p class="muted ac-p" id="ac-group-unknown">'+unknownCount+" saved "+(unknownCount===1?"ship was":"ships were")+" not recognized and "+(unknownCount===1?"is":"are")+" not shown.</p>";
    h+='<div class="ac-group-totals mono" id="ac-group-totals">'+
      totals.count+" ships · "+fmtNum(totals.cargo)+" SCU · "+acCrew(totals)+" crew seats · "+g.members.length+" members</div>";
    for(const [role,list] of [...roles.entries()].sort((a,b)=>a[0].localeCompare(b[0]))) {
      const t=acTotals(list.map(e=>e.ship));
      h+='<div class="ac-group-role"><div class="ac-group-role-head"><strong>'+esc(role)+'</strong><span class="mono muted">'+t.count+" "+(t.count===1?"ship":"ships")+" · "+fmtNum(t.cargo)+" SCU</span></div>"+
        '<div class="ac-group-ships">'+list.map(e=>'<div class="ac-group-ship">'+thumbBox(e.ship.img,e.ship.full,"ac-list-photo","ship",e.ship.mfgCode||"SC")+
        '<div class="ac-grow"><strong>'+esc(e.ship.full)+'</strong><div class="ac-owner">'+acAvatar(e.owner.name,e.owner.avatarUrl,"tiny")+esc(e.owner.name)+"</div></div>"+
        '<span class="mono muted ac-small">'+fmtNum(e.ship.cargo)+" SCU</span></div>").join("")+"</div></div>";
    }
    return acSection("profile-group",esc(g.name),h);
  }

  function renderShared() {
    const actions=acBtn("acGo","My Profile","",null);
    void actions;
    if(ac.sharedError)return secBanner("fleet","Shared link unavailable","This link cannot be opened")+
      '<div class="panel-box"><p class="ac-p">'+esc(ac.sharedError)+'</p><div class="ac-actions">'+
      (!ac.user?acBtn("openAcct",DISCORD_MARK+"Sign in with Discord",null,"btn-sm ac-discord"):"")+acBtn("home",ico("home")+"Home")+"</div></div>";
    const s=ac.shared;
    if(!s)return ccLoading('Loading shared link…');
    const ships=s.ships.map(id=>SHIP_BY_ID[id]).filter(Boolean),t=acTotals(ships);
    let h=secBanner("fleet",s.kind==="fleet"?s.name+" — Fleet":s.name,"Read-only shared "+(s.kind==="fleet"?"fleet":"profile")+" · "+acPrivacyLabel(s.privacy));
    if(s.kind==="profile") {
      const b=acBase(s.homeBase);
      h+='<section class="panel-box ac-identity">'+acAvatar(s.name,s.avatarUrl,"large")+'<div class="ac-grow"><h2>'+esc(s.name)+'</h2>'+(s.rsiHandle?'<div class="ac-identity-rsi">'+acRsiBadgeHtml(s.rsiHandle,s.rsiOrgName,s.rsiOrgSid)+'</div>':"")+'<div class="muted">Home base: '+esc(b[2]?b[1]+", "+b[2]:b[1])+" · Main system: "+esc(s.mainSystem)+'</div><div class="ac-chips">'+
        (s.loops||[]).map(l=>'<span class="tag">'+esc(l)+"</span>").join("")+"</div></div></section>";
    } else if(s.avatarUrl){}
    h+=acSection("shared-fleet","Shared Fleet",'<div class="ac-ship-grid">'+ships.map(x=>acShipCard(x,false)).join("")+"</div>"+removedFleetHtml(s.ships,false),
      '<span class="mono muted">'+t.count+" ships · "+fmtNum(t.cargo)+" SCU · "+acCrew(t)+" crew seats</span>");
    return h;
  }

  function acProviderLabel() {
    const ids=(ac.user&&ac.user.identities)||[];
    const names=[];
    if(ids.some(i=>i.provider==="discord"))names.push("Discord");
    if(ids.some(i=>i.provider==="email"))names.push("email");
    return names.length?names.join(" + "):"Discord";
  }
  function acEmailState(){
    if(!ac.emailAuth)ac.emailAuth={stage:"closed",value:"",error:""};
    return ac.emailAuth;
  }
  function acLinkState(){
    const owner=ac.user?ac.user.id:null;
    if(!ac.linkAuth||ac.linkAuth.owner!==owner)ac.linkAuth={owner:owner,emailOpen:false,value:"",error:"",message:""};
    return ac.linkAuth;
  }
  function acEmailEnabled(){return !!(window.SC_CONFIG&&window.SC_CONFIG.emailAuth);}
  function acEmailSignIn(){
    if(!acEmailEnabled())return "";
    const e=acEmailState(),dis=ac.busy?" disabled":"";
    let h='<div class="ac-email-signin" id="ac-email-signin">';
    if(e.stage==="closed"){
      h+=acBtn("acEmailOpen","Continue with email",null,"btn-sm ac-full",dis);
    }else if(e.stage==="sent"){
      h+='<div class="ac-auth-status" role="status" aria-live="polite"><strong>Check your inbox</strong><p>We sent a sign-in link to <b>'+esc(e.value)+'</b>. Open the link to confirm your email and sign in.</p>'+
        (window.Account.preview?'<p class="muted ac-small">Preview · local only. No email was sent.</p>':"")+"</div>"+
        (e.error?'<div class="ac-error ac-auth-error" role="alert">'+esc(e.error)+"</div>":"")+
        (window.Account.preview?acBtn("acEmailComplete","Simulate opening email link",null,"btn-sm active ac-full",dis):"")+
        '<div class="ac-auth-buttons">'+acBtn("acEmailResend",ac.busy?"Sending…":"Resend link",null,"btn-sm",dis)+acBtn("acEmailChange","Use a different email",null,"btn-sm",dis)+"</div>";
    }else{
      h+='<div class="ac-auth-divider"><span>Continue with email</span></div>'+
        '<label class="ac-field"><span>Email address</span><input id="ac-email-input" type="email" inputmode="email" autocomplete="email" maxlength="254" placeholder="you@example.com" value="'+esc(e.value)+'"'+(e.error?' aria-invalid="true" aria-describedby="ac-email-error"':"")+"></label>"+
        (e.error?'<div class="ac-error ac-auth-error" id="ac-email-error" role="alert">'+esc(e.error)+"</div>":"")+
        acBtn("acEmailSend",ac.busy?"Sending…":"Send magic link",null,"btn-sm active ac-full",dis)+
        '<p class="muted ac-small">No password needed. We will email you a one-time sign-in link.</p>';
    }
    return h+"</div>";
  }
  function acLinkedSignIns(){
    if(!ac.user)return "";
    const l=acLinkState(),ids=ac.user.identities||[];
    const discord=ids.find(i=>i.provider==="discord"),email=ids.find(i=>i.provider==="email");
    const pending=ac.user.pendingEmail,dis=ac.busy?" disabled":"";
    let h='<p class="muted ac-p">Link Discord and email to use either one to sign in to this same profile.</p>'+
      '<div class="ac-line ac-identity-row" data-provider="discord">'+DISCORD_MARK+'<div class="ac-grow"><strong>Discord</strong><div class="muted ac-small">'+(discord?"Linked":"Not linked")+"</div></div>"+
      (discord?'<span class="tag">Linked</span>':acBtn("acLinkDiscord","Link Discord",null,"btn-sm",dis))+"</div>"+
      '<div class="ac-line ac-identity-row" data-provider="email"><div class="ac-grow"><strong>Email magic link</strong><div class="muted ac-small">'+(email?esc(email.email)+" · Confirmed":"Not linked")+"</div></div>"+
      (acEmailEnabled()&&!l.emailOpen&&!pending?acBtn("acLinkEmailOpen",email?"Change email":"Link email",null,"btn-sm",dis):"")+"</div>";
    if(l.emailOpen&&!pending){
      h+='<div class="ac-link-form"><label class="ac-field"><span>Email address to link</span><input id="ac-link-email-input" type="email" inputmode="email" autocomplete="email" maxlength="254" placeholder="you@example.com" value="'+esc(l.value)+'"'+(l.error?' aria-invalid="true" aria-describedby="ac-link-error"':"")+"></label>"+
        '<div class="ac-auth-buttons">'+acBtn("acLinkEmailSend",ac.busy?"Sending…":"Send confirmation link",null,"btn-sm active",dis)+acBtn("acLinkEmailCancel","Cancel",null,"btn-sm",dis)+"</div></div>";
    }
    if(pending){
      h+='<div class="ac-auth-status" role="status" aria-live="polite"><strong>Check your inbox</strong><p>Open the confirmation link sent to <b>'+esc(pending)+'</b> to finish linking this email.</p>'+
        (window.Account.preview?'<p class="muted ac-small">Preview · local only. No email was sent.</p>':"")+"</div>"+
        (window.Account.preview?'<div class="ac-auth-buttons">'+acBtn("acLinkEmailComplete","Simulate confirming email",null,"btn-sm active",dis)+acBtn("acLinkEmailCancel","Cancel",null,"btn-sm",dis)+"</div>":"");
    }
    if(l.error)h+='<div class="ac-error ac-auth-error" id="ac-link-error" role="alert">'+esc(l.error)+"</div>";
    if(l.message)h+='<div class="ac-auth-status" role="status">'+esc(l.message)+"</div>";
    return acSection("profile-linked","Linked sign-ins",h);
  }
  async function acFinishSignIn(result){
    await acLoad(result);
    ac.busy=false;ac.emailAuth=null;
    if(result.offerImport){ac.localSummary=await window.Account.getLocalData();ac.modal="import";render();}
    else {ac.modal=null;if(gp.pending)ac.modal=gp.pending==="send"?"gpSend":"gpCreate";if(state.view==="shared")await acLoadShared();render();}
    showToast("Signed in as "+acName());
  }
  function acRerenderLinked(){
    const y=window.scrollY;
    render();
    window.scrollTo({top:y,behavior:"instant"});
  }

  function acOverlay() {
    let h="";
    if(ac.menu&&ac.user) {
      h+='<div class="ac-menu-backdrop" data-action="acCloseMenu"></div><div class="ac-menu" role="menu" aria-label="Account menu">'+
        '<div class="ac-menu-user">'+acAvatar(acName(),ac.user.avatarUrl)+'<div><strong>'+esc(acName())+'</strong><div class="muted ac-small">Signed in with '+esc(acProviderLabel())+'</div></div></div>'+
        acBtn("acGo",ico("user")+"Profile","","ac-menu-item",' role="menuitem"')+
        acBtn("acGo",ico("fleet")+"My Fleet","fleet","ac-menu-item",' role="menuitem"')+
        acBtn("nav",ico("list")+"My List","mylist","ac-menu-item",' role="menuitem"')+
        acBtn("acGo",ico("fleet")+"Group","group","ac-menu-item",' role="menuitem"')+
        acBtn("acGo",ico("comp")+"Settings","settings","ac-menu-item",' role="menuitem"')+
        acBtn("acSignOut","Sign out",null,"ac-menu-item ac-menu-signout",' role="menuitem"')+"</div>";
    }
    if(ac.modal) {
      let title="",body="";
      if(ac.modal==="signin") {
        title="Sign in";
        body='<div class="signin-brand">'+ccBrand()+'<span>Citizen Codex</span></div>'+'<p class="ac-p">Save your fleet, My List, Erkul builds and settings across devices. Your Planner queue and Wikelo goals are saved too.</p>'+
          '<div class="ac-modal-info"><strong>What we store</strong><p>'+(acEmailEnabled()?"Discord: your Discord ID, name and avatar. Email: your email address for passwordless sign-in. We never store or receive a password, and your email address is never shown on shared profiles.":"Discord: your Discord ID, name and avatar. We never store or receive a password.")+'</p>'+
          '<strong>Your profile starts private</strong><p>You choose whether to share it with your group or through a public link.</p></div>'+
          acBtn("acSignIn",DISCORD_MARK+(ac.busy&&acEmailState().stage==="closed"?"Signing in…":"Continue with Discord"),null,"btn-sm ac-discord ac-full",ac.busy?" disabled":"")+
          acEmailSignIn()+
          acBtn("acGuest","Continue without an account",null,"btn-sm ac-full")+
          '<p class="muted ac-small ac-modal-note">Without an account, your changes are still saved in this browser.</p>'+
          '<p class="muted ac-small ac-modal-note">Local design preview: sign-in is simulated and no email is sent.</p>';
      } else if(ac.modal==="import") {
        const d=ac.localSummary;
        title="Import data from this browser?";
        body='<div class="ac-identity ac-import-user">'+acAvatar(acName(),ac.user&&ac.user.avatarUrl)+'<div><strong>Signed in as '+esc(ac.user?ac.user.name:"")+'</strong><div class="muted">You have data saved locally in this browser.</div></div></div>'+
          '<div class="ac-import-counts"><span><b>'+d.fleet.ships.length+'</b> ships</span><span><b>'+d.myList.items.length+'</b> My List items</span><span><b>'+d.erkulBuilds.length+'</b> Erkul builds</span><span><b>'+d.plannerQueue.length+'</b> queued blueprints</span></div>'+
          '<p class="muted ac-p">Importing adds this data to your account without duplicating existing items. Your local copy stays in this browser.</p>'+
          acBtn("acImportLocal","Import local data",null,"btn-sm active ac-full")+
          acBtn("acSkipLocal","Keep account data only",null,"btn-sm ac-full");
      } else if(ac.modal==="delete") {
        title="Delete account?";
        body='<p class="ac-p">This permanently deletes your account, fleet, My List, Erkul builds, preferences and sharing links. This cannot be undone. Separate data saved while signed out remains in this browser.</p>'+
          '<div class="ac-dialog-actions">'+acBtn("acCloseModal","Cancel")+acBtn("acDelete","Delete account",null,"btn-sm ac-danger")+"</div>";
      } else if(ac.modal==="json") {
        const d=ac.importData;
        title="Replace current data?";
        body='<p class="ac-p">Import this file with '+d.fleet.ships.length+" ships, "+d.myList.items.length+" My List items and "+d.erkulBuilds.length+
          " Erkul builds? It will replace the data currently saved "+(ac.user?"in your account. Privacy will remain unchanged.":"in this browser.")+"</p>"+
          '<div class="ac-dialog-actions">'+acBtn("acCloseModal","Cancel")+acBtn("acConfirmJson","Replace data",null,"btn-sm active")+"</div>";
      }
      if(["signin","import","delete","json"].includes(ac.modal))h+='<div class="modal-backdrop ac-modal-backdrop" data-action="acCloseModal"><div class="modal-box ac-modal" role="dialog" aria-modal="true" aria-labelledby="ac-dialog-title" tabindex="-1">'+
        '<div class="ac-modal-head"><h2 id="ac-dialog-title">'+title+"</h2>"+
        (ac.modal!=="import"?acBtn("acCloseModal",ico("close"),null,"btn-xs",' aria-label="Close"'):"")+"</div>"+body+"</div></div>";
    }
    h+=gpModalBody();
    return h;
  }
  function acGo(section) {
    ac.menu=false;
    navTo("profile");
    if(section)requestAnimationFrame(()=>{const e=document.getElementById("profile-"+section);if(e)e.scrollIntoView({block:"start",behavior:"instant"});});
  }
  async function acCopy(text,message) {
    try {
      if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(text);
      else throw new Error("clipboard unavailable");
      showToast(message);
    } catch {
      const t=document.createElement("textarea");
      t.value=text;t.style.position="fixed";t.style.opacity="0";document.body.appendChild(t);t.select();
      let ok=false;try{ok=document.execCommand("copy");}catch{}
      t.remove();
      if(ok)showToast(message);
      else {const input=document.getElementById("ac-share-url");if(input){input.focus();input.select();}showToast("Copy failed. Select and copy the text manually.");}
    }
  }
  function acValue(id){const e=document.getElementById(id);return e?e.value.trim():"";}
  function acValidErkul(url) {
    if(!url)return null;
    try {
      const u=new URL(url);
      if(u.protocol==="https:" && ["erkul.games","www.erkul.games"].includes(u.hostname))return u.href;
    }catch{}
    return null;
  }
  function acValidateImport(file) {
    if(!file||file.format!=="sc-guide-account"||file.version!==2||!file.data)throw new Error("This is not a supported SC Guide export.");
    const d=file.data;
    for(const k of ["erkulBuilds","plannerQueue","wikeloGoals"])if(!Array.isArray(d[k]))throw new Error("Invalid import: "+k+" is missing.");
    if(!d.fleet||!Array.isArray(d.fleet.ships)||!d.myList||!Array.isArray(d.myList.items)||!d.profile||!d.settings)throw new Error("Invalid import: required data is missing.");
    const str=(v,n=200)=>String(v==null?"":v).slice(0,n);
    const num=(v,def)=>Number.isFinite(Number(v))?Math.max(0,Math.min(999999,Number(v))):def;
    const ships=[...new Set(d.fleet.ships.map(String))];
    if(ships.some(id=>!SHIP_BY_ID[id]&&!removedShip(id)))throw new Error("Invalid import: unknown ship.");
    const builds=d.erkulBuilds.map(b=>{
      const url=acValidErkul(b.url);
      const sid=b.shipId?str(b.shipId):"";
      if(!url||(sid&&!SHIP_BY_ID[sid]&&!removedShip(sid)))throw new Error("Invalid import: Erkul build.");
      return {id:str(b.id),name:str(b.name,60),shipId:sid,url};
    });
    const notes={};
    ships.forEach(id=>{if(d.fleet.notes&&typeof d.fleet.notes[id]==="string")notes[id]=str(d.fleet.notes[id],500);});
    const recipes=new Set(window.CRAFTING_DATA.recipes.map(r=>String(r.id)));
    const trades=new Set(window.WDATA.trades.map(t=>String(t.id)));
    const p=d.profile,s=d.settings;
    return {
      fleet:{ships,notes},
      myList:{items:d.myList.items.map(i=>({id:str(i.id),name:str(i.name),category:str(i.category),have:num(i.have,0),need:num(i.need,1)})),trackCounts:d.myList.trackCounts!==false},
      erkulBuilds:builds,
      plannerQueue:d.plannerQueue.filter(x=>recipes.has(String(x.id))).map(x=>({id:String(x.id),qty:Math.max(1,Math.floor(num(x.qty,1)))})),
      wikeloGoals:d.wikeloGoals.map(String).filter(id=>trades.has(id)),
      ...(d.wikeloGroupNames !== undefined ? {wikeloGroupNames:wikCleanNames(d.wikeloGroupNames)} : {}),
      profile:{
        displayName:str(p.displayName,32),homeBase:AC_BASES.some(b=>b[0]===p.homeBase)?p.homeBase:"",
        mainSystem:AC_SYSTEMS.includes(p.mainSystem)?p.mainSystem:"",
        loops:Array.isArray(p.loops)?p.loops.filter(l=>AC_LOOPS.includes(l)):[],
        privacy:state.profile.privacy
      },
      settings:{
        defaultSystem:["All"].concat(AC_SYSTEMS).includes(s.defaultSystem)?s.defaultSystem:"All",
        density:s.density==="compact"?"compact":"comfortable",units:s.units==="imperial"?"imperial":"metric"
      }
    };
  }
  async function acLoadShared() {
    const q=new URLSearchParams(location.search).get("fleet");
    if(q==null)return false;
    try{ac.shared=await window.Account.readShare(q);ac.sharedError="";}
    catch(e){ac.shared=null;ac.sharedError=e.message;}
    return true;
  }
  async function acAction(act,val,el) {
    if(act.startsWith("acGp")){await gpAction(act,val,el);return;}
    if(act==="openAcct"){ac.error="";ac.emailAuth=null;ac.modal="signin";renderOverlays();return;}
    if(/^acEmail/.test(act)){
      const e=acEmailState();
      if(ac.busy)return;
      if(!acEmailEnabled()&&/^ac(Email|LinkEmail)(Open|Send|Resend)$/.test(act))return;
      if(act==="acEmailOpen"){ac.emailAuth={stage:"form",value:e.value||"",error:""};renderOverlays();const i=document.getElementById("ac-email-input");if(i)i.focus();return;}
      if(act==="acEmailChange"){ac.emailAuth={stage:"form",value:"",error:""};if(window.Account.preview)await window.Account.cancelPreviewEmail();renderOverlays();const i=document.getElementById("ac-email-input");if(i)i.focus();return;}
      if(act==="acEmailSend"||act==="acEmailResend"){
        if(act==="acEmailSend")e.value=acValue("ac-email-input");
        e.error="";ac.busy=true;renderOverlays();
        try{const r=await window.Account.signInWithEmail(e.value);e.value=r.email;e.stage="sent";}
        catch(err){e.error=err.message||"Could not send the sign-in link. Try again.";}
        finally{ac.busy=false;renderOverlays();}
        return;
      }
      if(act==="acEmailComplete"){
        ac.busy=true;
        try{await acPersist();const result=await window.Account.completePreviewEmail();await acFinishSignIn(result);}
        catch(err){ac.busy=false;e.error=err.message||"Could not complete sign-in.";renderOverlays();}
        return;
      }
    }
    if(/^acLink/.test(act)){
      if(!ac.user||ac.busy)return;
      if(!acEmailEnabled()&&/^acLinkEmail/.test(act))return;
      const l=acLinkState();
      l.error="";l.message="";
      if(act==="acLinkEmailOpen"){l.emailOpen=true;l.value="";acRerenderLinked();const i=document.getElementById("ac-link-email-input");if(i)i.focus();return;}
      if(act==="acLinkEmailCancel"){
        if(window.Account.preview)await window.Account.cancelPreviewEmail();
        l.emailOpen=false;l.value="";
        const fresh=await window.Account.getIdentities();
        ac.user=Object.assign({},ac.user,{identities:fresh.identities,pendingEmail:fresh.pendingEmail});
        acRerenderLinked();return;
      }
      if(act==="acLinkEmailSend")l.value=acValue("ac-link-email-input");
      try{
        await acPersist();
        ac.busy=true;
        if(act==="acLinkDiscord"){
          const r=await window.Account.linkDiscord();
          if(r.snapshot){await acLoad(r.snapshot);l.message="Discord is now linked to this profile.";}
        }else if(act==="acLinkEmailSend"){
          await window.Account.linkEmail(l.value);
          const fresh=await window.Account.getIdentities();
          ac.user=Object.assign({},ac.user,{identities:fresh.identities,pendingEmail:fresh.pendingEmail});
          l.emailOpen=false;
        }else if(act==="acLinkEmailComplete"){
          const r=await window.Account.completePreviewEmail();
          await acLoad(r);
          l.message="Email is now linked to this profile.";
        }
      }catch(err){
        l.error=err.message||"Could not link this sign-in method.";
        try{
          const fresh=await window.Account.getIdentities();
          ac.user=Object.assign({},ac.user,{identities:fresh.identities,pendingEmail:fresh.pendingEmail});
          if(act==="acLinkEmailComplete"&&!fresh.pendingEmail)l.emailOpen=true;
        }catch(x){}
      }finally{ac.busy=false;acRerenderLinked();}
      return;
    }
    if(act==="acMenu"){ac.menu=!ac.menu;renderChrome();renderOverlays();return;}
    if(act==="acCloseMenu"){ac.menu=false;renderChrome();renderOverlays();return;}
    if(act==="acGo"){acGo(val);return;}
    if(act==="acCloseModal"){
      if(ac.modal==="import"){await acAction("acSkipLocal");return;}
      if(ac.busy)return;
      ac.modal=null;ac.importData=null;ac.acct=null;state.acctModalOpen=false;renderOverlays();return;
    }
    if(act==="acGuest"){ac.modal=null;state.acctModalOpen=false;render();showToast("Continuing without an account. Changes save locally.");return;}
    if(act==="acSignIn"){
      if(ac.busy)return;
      ac.busy=true;await acPersist();
      try{
        const result=await window.Account.signInWithDiscord();
        if(result&&result.redirecting)return;
        await acFinishSignIn(result);
      }catch(err){
        ac.busy=false;ac.error=(err&&err.message)||"Could not sign in with Discord.";renderOverlays();
      }
      return;
    }
    if(act==="acImportLocal"||act==="acSkipLocal"){
      await acPersist();
      const result=await window.Account.resolveLocalImport(act==="acImportLocal");
      await acLoad(result);ac.modal=null;ac.localSummary=null;
      if(gp.pending){ac.modal=gp.pending==="send"?"gpSend":"gpCreate";render();}else if(state.view==="shared"){await acLoadShared();render();}else navTo("profile");
      showToast(act==="acImportLocal"?"Local data imported into your account":"Using account data");
      return;
    }
    if(act==="acRegenShare"){
      const kind=val==="fleet"?"fleet":"profile";
      ac.shares[kind]=await window.Account.getShare(kind,{regenerate:true});
      render();showToast("New share link generated — copy it now (shown once).");return;
    }
    if(act==="acSignOut"){
      ac.linkAuth=null;ac.emailAuth=null;
      await acPersist();ac.menu=false;
      await acLoad(await window.Account.signOut());
      ac.modal=null;
      if(state.view==="shared")await acLoadShared();
      render();showToast("Signed out");return;
    }
    if(act==="acLoop"){
      const a=state.profile.loops,i=a.indexOf(val);if(i>=0)a.splice(i,1);else a.push(val);
      acPersist();renderContent();renderChrome();return;
    }
    if(act==="acOpenShip"){const s=SHIP_BY_ID[val];navTo("ships",{shipRole:s.role,filter:s.name,openRow:"ship:"+s.id});return;}
    if(act==="acOpenWikelo"){const t=window.WDATA.trades.find(t=>String(t.id)===String(val));if(t)navTo("wikelo",{filter:t.name,openRow:"wikelo:"+t.id});return;}
    if(act==="acAddShipId"){
      if(SHIP_BY_ID[val]&&!state.fleet.ships.includes(val))toggleFleetShip(val);return;
    }
    if(act==="acFleetImportToggle"){
      acImp.open=!acImp.open;acImp.error="";
      renderContent();return;
    }
    if(act==="acFleetImportTab"){
      acImp.tab=val==="file"?"file":"paste";acImp.error="";
      acRerenderFleetImport();return;
    }
    if(act==="acFleetImportParsePaste"){
      const txt=acValue("ac-import-paste")||acImp.pasteText;
      acImp.pasteText=txt;
      if(!txt.trim()){acImp.error="Paste your hangar text or ship list first.";acImp.preview=null;acRerenderFleetImport();return;}
      acApplyImportPreview(acParseFleetPaste(txt));return;
    }
    if(act==="acFleetImportAll"){
      if(acImp.preview)acImp.selected=new Set(acImp.preview.matched.filter(m=>!m.alreadyOwned).map(m=>m.ship.id));
      acRerenderFleetImport();return;
    }
    if(act==="acFleetImportNone"){
      acImp.selected=new Set();
      acRerenderFleetImport();return;
    }
    if(act==="acFleetImportClear"){
      acImp.preview=null;acImp.error="";acImp.pasteText="";acImp.fileName="";acImp.selected=new Set();
      acRerenderFleetImport();return;
    }
    if(act==="acFleetImportCommit"){
      const toAdd=[...acImp.selected].filter(id=>SHIP_BY_ID[id]&&!state.fleet.ships.includes(id));
      if(!toAdd.length){showToast("No new ships selected.");return;}
      for(const id of toAdd)state.fleet.ships.push(id);
      acImp.preview=null;acImp.pasteText="";acImp.fileName="";acImp.selected=new Set();acImp.open=false;
      acPersist().then(()=>acRefreshGroup(false));render();showToast("Added "+toAdd.length+" "+(toAdd.length===1?"ship":"ships")+" to My Fleet");return;
    }
    if(act==="acRsiStart"){
      const r=acRsiState();
      const handle=(acValue("ac-rsi-handle")||r.input||"").trim();
      r.input=handle;r.error="";r.message="";
      if(!/^[A-Za-z0-9_-]{3,60}$/.test(handle)){
        r.error="Invalid RSI handle. Use 3–60 letters, numbers, underscores, or hyphens.";
        acRerenderRsi();return;
      }
      ac.busy=true;acRerenderRsi();
      try{
        const res=await window.Account.startRsiVerification(handle);
        r.handle=res.handle;r.code=res.code;r.expiresAt=res.expiresAt;r.profileUrl=res.profileUrl;r.stage="pending";
      }catch(e){r.error=e.message||"Could not generate code.";}
      ac.busy=false;acRerenderRsi();return;
    }
    if(act==="acRsiCopy"){
      const r=acRsiState();
      if(r.code)await acCopy(r.code,"Verification code copied");return;
    }
    if(act==="acRsiCancel"){
      const r=acRsiState();
      r.code="";r.handle="";r.expiresAt="";r.stage="idle";r.error="";r.message="";
      acRerenderRsi();return;
    }
    if(act==="acRsiCheck"){
      const r=acRsiState();
      r.error="";r.message="";r.stage="checking";ac.busy=true;acRerenderRsi();
      try{
        const res=await window.Account.checkRsiVerification();
        if(res&&res.verified){
          if(res.snapshot)await acLoad(res.snapshot);
          r.code="";r.stage="verified";r.message="RSI handle verified. You can remove the code from your RSI bio now.";
          ac.busy=false;render();showToast("RSI handle verified");return;
        }
        r.stage="pending";r.error=(res&&res.error)||"Verification code not found in your RSI bio.";
      }catch(e){r.stage="pending";r.error=e.message||"Could not verify RSI bio.";}
      ac.busy=false;acRerenderRsi();return;
    }
    if(act==="acRsiUnlink"){
      const r=acRsiState();
      r.error="";r.message="";ac.busy=true;acRerenderRsi();
      try{
        const res=await window.Account.unlinkRsiHandle();
        if(res&&res.snapshot)await acLoad(res.snapshot);
        r.code="";r.handle="";r.stage="idle";r.message="RSI handle unlinked.";
        ac.busy=false;render();showToast("RSI handle unlinked");return;
      }catch(e){r.error=e.message||"Could not unlink RSI handle.";}
      ac.busy=false;acRerenderRsi();return;
    }
    if(act==="acAddBuild"){
      const ship=SHIP_BY_ID[acValue("ac-build-ship")];if(!ship)return;
      const raw=acValue("ac-build-url"),url=acValidErkul(raw||ship.erkul);
      if(!url){showToast("Enter a valid https://www.erkul.games link.");return;}
      state.erkulBuilds.push({id:"build-"+Date.now()+"-"+Math.random().toString(36).slice(2,7),name:acValue("ac-build-name")||ship.name+" build",shipId:ship.id,url});
      acPersist();renderContent();showToast("Erkul build saved");return;
    }
    if(act==="acRemoveBuild"){state.erkulBuilds=state.erkulBuilds.filter(b=>b.id!==val);acPersist();renderContent();return;}
    if(act==="acAddGoal"){
      const id=acValue("ac-add-goal");if(!id){showToast("Choose a Wikelo reward.");return;}
      state.wikeloGoals.push(id);acPersist();renderContent();return;
    }
    if(act==="acRemoveGoal"){
      state.wikeloGoals=state.wikeloGoals.filter(id=>String(id)!==String(val));
      state.myList.items=state.myList.items.filter(i=>String(i.id)!=="wikelo:"+val);
      acPersist();render();return;
    }
    if(act==="acRegenGroupCode"){
      ac.error="";
      try{await window.Account.regenerateGroupCode();await acRefreshRelations();renderContent();showToast("New invite code generated — copy it now (expires in 7 days).");}
      catch(e){ac.error=e.message;showToast(e.message);}
      return;
    }
    if(act==="acCreateGroup"||act==="acJoinGroup"||act==="acLeaveGroup"){
      ac.error="";
      await acPersist();
      let joined=false;
      try{
        if(act==="acCreateGroup")await window.Account.createGroup(acValue("ac-group-name"));
        else if(act==="acJoinGroup")await window.Account.joinGroup(acValue("ac-group-code"));
        else await window.Account.leaveGroup();
        joined=true;
      }catch(e){ac.error=e.message;showToast(e.message);}
      if(joined)ac.groupSharePrompt=act!=="acLeaveGroup"&&state.profile.privacy==="private"&&ac.user?ac.user.id:null;
      await acRefreshRelations();renderContent();
      if(acGroupPromptVisible()){const prompt=document.querySelector("#profile-group .ac-group-share-prompt");if(prompt)prompt.scrollIntoView({block:"center",behavior:"instant"});}
      return;
    }
    if(act==="acRefreshGroup"){await acRefreshGroup(true);acDrawGroupRefresh();return;}
    if(act==="acGroupReviewLocal"){
      ac.localSummary=await window.Account.getLocalData();ac.modal="import";renderOverlays();return;
    }
    if(act==="acGroupKeepPrivate"){
      ac.groupSharePrompt=null;
      document.querySelectorAll(".ac-group-share-prompt").forEach(e=>e.remove());
      if(ac.modal==="gpCreate"&&typeof gp!=="undefined"&&gp.draft)gpSaveDraft();
      if(ac.modal)renderContent();else render();
      return;
    }
    if(act==="acGroupShare"||act==="acPrivacy"){
      if(!ac.user||ac.groupSharing)return;
      const target=act==="acGroupShare"?"group":val;
      if(!["private","group","public"].includes(target))return;
      const inProject=ac.modal==="gpCreate"&&gp.draft;
      if(inProject)gpSaveDraft();
      const previous=state.profile.privacy;
      ac.groupSharing=true;
      try {
        state.profile.privacy=target;
        acPersist();await acPersist();
        if(ac.status==="error"){
          state.profile.privacy=previous;
          acSavedSnapshot="";
          render();return;
        }
        ac.groupSharePrompt=null;
        await acRefreshRelations();ac.previousPrivacy=previous;render();
      }finally{ac.groupSharing=false;}
      return;
    }
     if(act==="copyFleetLink"){
      const url=acShareUrl(ac.shareKind);
      if(url)await acCopy(url,"Share link copied");return;
    }
    if(act==="acCopyGroup"){if(ac.group)await acCopy(ac.group.code,"Group code copied");return;}
    if(act==="acExport"){
      await acPersist();
      const data=await window.Account.exportData();
      const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});
      const url=URL.createObjectURL(blob),a=document.createElement("a");
      a.href=url;a.download="sc-guide-data.json";document.body.appendChild(a);a.click();a.remove();
      setTimeout(()=>URL.revokeObjectURL(url),1000);return;
    }
    if(act==="acImport"){document.getElementById("ac-import-file").click();return;}
    if(act==="acConfirmJson"){
      await acPersist();
      const d=ac.importData;
      await acLoad({user:ac.user,data:d,status:ac.user?"synced":"local"});
      acSavedSnapshot="";acPersist();await acPersist();
      ac.modal=null;ac.importData=null;render();showToast("Data imported");return;
    }
    if(act==="acDeleteAsk"){ac.modal="delete";renderOverlays();return;}
    if(act==="acDelete"){
      await acPersist();
      await acLoad(await window.Account.deleteAccount());
      ac.modal=null;ac.menu=false;render();showToast("Account deleted");return;
    }
  }

  function acDispatch(act,val,el) {
    acAction(act,val,el).catch(e=>{ac.busy=false;showToast(e.message||"Something went wrong");render();});
  }

  document.addEventListener("change",async e=>{
    const field=e.target.getAttribute&&e.target.getAttribute("data-ac-field");
    if(field) {
      const v=e.target.value;
      if(field==="shareKind"){ac.shareKind=v;renderContent();return;}
      const [group,key]=field.split(".");
      if(group==="profile") {
        state.profile[key]=key==="displayName"?v.trim().slice(0,32):v;
        if(key==="homeBase")state.profile.mainSystem=acBase(v)[2];
      } else if(group==="settings") {
        state.settings[key]=v;
        if(key==="defaultSystem")acApplyDefaults();
      }
      acPersist();await acPersist();
      await acRefreshRelations();
      render();
      return;
    }
    if(e.target.id==="ac-import-file") {
      const file=e.target.files&&e.target.files[0];
      if(!file)return;
      try{
        if(file.size>2*1024*1024)throw new Error("Import file is too large.");
        ac.importData=acValidateImport(JSON.parse(await file.text()));
        ac.modal="json";renderOverlays();
      }catch(err){showToast(err instanceof SyntaxError?"Could not read this JSON file.":err.message);}
    }
  });
  document.addEventListener("keydown",e=>{
    if(e.key==="Escape"&&(ac.menu||ac.modal)){e.preventDefault();acDispatch(ac.menu?"acCloseMenu":"acCloseModal");}
    if((e.key==="Enter"||e.key===" ")&&e.target.matches&&e.target.matches(".ac-ship-trigger")){e.preventDefault();e.target.click();}
    if(e.key==="Tab"&&ac.modal) {
      const box=document.querySelector(".ac-modal");if(!box)return;
      const f=[...box.querySelectorAll("button:not([disabled]),a[href],input:not([hidden]),select")].filter(x=>x.offsetParent!==null);
      if(!f.length)return;
      if(e.shiftKey&&(document.activeElement===f[0]||!box.contains(document.activeElement))){e.preventDefault();f[f.length-1].focus();}
      else if(!e.shiftKey&&(document.activeElement===f[f.length-1]||!box.contains(document.activeElement))){e.preventDefault();f[0].focus();}
    }
  });
  async function acInit() {
    window.Account.subscribeProjects(async()=>{
      if(!acReady)return;
      await acRefreshRelations();
      if(state.view==="profile"){const active=document.activeElement;if(!active||!active.matches||!active.matches("input,textarea,select"))gpRerender();}
    });
    const initSnap = await window.Account.init();
    await acLoad(initSnap);
    const authCallbackError = window.Account.takeAuthCallbackError();
    if (authCallbackError) {
      if (initSnap.user) {
        acLinkState().error = authCallbackError.message;
      } else {
        ac.emailAuth = { stage: "form", value: "", error: authCallbackError.message };
        ac.modal = "signin";
      }
    }
    if (initSnap && initSnap.offerImport) {
      ac.localSummary = await window.Account.getLocalData();
      ac.modal = "import";
    }
    acReady=true;
    if(await acLoadShared()) { state.view="shared"; await ensureData(viewDataKeys("shared")); render(); }
    else if (window.location.hash && applyHashRoute(window.location.hash, false)) { /* handled */ }
    else {
      render();
      const homeKeys = viewDataKeys("home");
      if (homeKeys.length) ensureData(homeKeys).then(loaded => { if (loaded && state.view === "home") renderContent(); });
    }
  }

  function renderOverlays() {
    const root = document.getElementById("sc-overlays");
    if (!root) return;
    let html = "";
    if (state.gSearchOpen) {
      const hits = runGlobalSearch(state.gSearchQ);
      html += '<div class="modal-backdrop search-backdrop" data-action="closeOverlays">' +
        '<div class="modal-box search-modal" role="dialog" aria-label="Global search">' +
          '<div class="search-modal-head">' + ico("search") +
            '<input id="gsearch-input" type="text" data-bind="gSearchQ" value="' + esc(state.gSearchQ) + '" placeholder="Search everything: QuadraCell, Liberator, Savrilium, Wikelo, FR-86..." autofocus>' +
            '<button class="btn-xs search-close-btn" data-action="closeOverlays" aria-label="Close search">' + ico("close") + "</button>" +
          "</div>" +
          '<div class="search-results">' +
            (state.gSearchQ.trim()
              ? (hits.length ? hits.map((h, i) =>
                  '<button class="s-hit' + (i === state.gSearchIdx ? " selected" : "") + '" data-action="pickHit" data-idx="' + i + '">' +
                    thumbBox(h.img, h.title, "s-hit-thumb", "loot") +
                    '<span class="s-kind">' + esc(h.kind) + '</span>' +
                    '<span class="s-title">' + esc(h.title) + '</span>' +
                    '<span class="s-sub">' + esc(h.sub) + "</span>" +
                  "</button>"
                ).join("") : '<div class="empty">No results for "' + esc(state.gSearchQ) + '"</div>')
              : '<div class="empty">Type any ship, component, ore, blueprint, commodity, or Wikelo trade. Shortcuts: Ctrl+K or /</div>') +
          "</div>" +
        "</div>" +
      "</div>";
      window.__SC_HITS = hits;
    }
    if (state.mobDrawerOpen) {
      const mobItems = [
        ["home", "home", "Home"], ["ships", "ship", "Ships & Vehicles"], ["profile", "user", "Profile & Group"],
        ["loot", "loot", "Loot Encyclopedia"], ["crafting", "craft", "Crafting & Planner"], ["mining", "mining", "Mining Reference"],
        ["trade", "trade", "Trade & Routes"], ["wikelo", "wikelo", "Wikelo Trades"], ["guide", "guide", "Beginner Guide"],
        ["mylist", "list", "My List (" + (state.myList.items ? state.myList.items.length : 0) + ")"]
      ];
      html += '<div class="modal-backdrop mob-drawer-backdrop" data-action="closeMobDrawer">' +
        '<div class="mob-drawer" role="dialog" aria-label="All sections">' +
          '<div class="mob-drawer-hd"><div class="brand-mark">'+ccBrand()+'<strong>Citizen Codex</strong></div><button class="btn-xs" data-action="closeMobDrawer" aria-label="Close menu">' + ico("close") + '</button></div>' +
          '<div class="mob-drawer-grid">' + mobItems.map(([v, ic, lbl]) =>
            '<button class="mob-drawer-btn ' + (state.view === v ? "active" : "") + '" data-nav="' + v + '">' + ico(ic) + '<span>' + esc(lbl) + '</span></button>'
          ).join("") + '</div>' +
        '</div></div>';
    }
    html += acOverlay();
    root.innerHTML = html;
    decorateOreText(root);
    if (state.gSearchOpen) {
      const inp = document.getElementById("gsearch-input");
      if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
    }
  }

  function renderContent() {
    if (acReady) { acPersist(); acApplyStyle(); }
    const main = document.getElementById("sc-main");
    if (!main) return;
    const views = { home: renderHome, loot: renderLoot, ships: renderShips, fleet: renderProfile, profile: renderProfile, shared: renderShared, mining: renderMining, crafting: renderCrafting, wikelo: renderWikelo, guide: renderGuide, trade: renderTrade, mylist: renderMyList };
    marketOccurrences = new Map();
    const prevEdit = wikEdit ? main.querySelector(".wik-grp-name-input") : null;
    let restoreEdit = null;
    if (wikEdit) {
      if (prevEdit) wikEdit.draft = prevEdit.value;
      if (state.view !== "wikelo") wikCommitRename(true);
      else if (prevEdit && document.activeElement === prevEdit) restoreEdit = [prevEdit.selectionStart, prevEdit.selectionEnd];
    }
    const nextHtml = (views[state.view] || renderHome)();
    wikRendering = true;
    try { main.innerHTML = nextHtml; } finally { wikRendering = false; }
    decorateOreText(main);
    if (restoreEdit) {
      const nextEdit = main.querySelector(".wik-grp-name-input");
      if (nextEdit) { nextEdit.focus({ preventScroll: true }); nextEdit.setSelectionRange(restoreEdit[0], restoreEdit[1]); }
    }
  }

  function renderChrome() {
    document.querySelectorAll("[data-nav]").forEach(el => el.classList.toggle("active", el.getAttribute("data-nav") === state.view)); acRenderTop();
    const lb = document.getElementById("sc-list-cnt"); if (lb) lb.textContent = String(state.myList.items.length);
    const fb = document.getElementById("sc-fleet-cnt"); if (fb) fb.textContent = String(state.fleet.ships.length);
    const bb = document.getElementById("sc-back-btn"); if (bb) bb.disabled = state.history.length === 0 && state.view === "home";
  }

  function render() { renderChrome(); renderContent(); renderOverlays(); }

  const iconMap = {
    "i-home":"home","i-home2":"home","mi-home":"home","i-back":"back","i-search":"search",
    "i-profile":"user","mi-profile":"user","i-ship":"ship","mi-ship":"ship","i-fleet":"fleet","i-fleet2":"fleet","mi-fleet":"fleet",
    "i-loot":"loot","mi-loot":"loot","i-craft":"craft","i-mining":"mining","i-trade":"trade",
    "i-wikelo":"wikelo","mi-wikelo":"wikelo","i-guide":"guide","i-list":"list","i-user":"user","i-user2":"user","mi-more":"menu"
  };
  for (const [id, ic] of Object.entries(iconMap)) { const el = document.getElementById(id); if (el) el.innerHTML = ico(ic); }

  document.addEventListener("click", e => {
    if (!(e.target instanceof Element)) return;
    if (e.target.closest(".wik-grp-name-input")) { e.stopPropagation(); return; }
    const btn = e.target.closest(".wik-grp-rename");
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    wikStartRename(btn.getAttribute("data-wik-rename"));
  }, true);
  document.addEventListener("mousedown", e => {
    // Keep the editor focused when its own pencil is pressed; the click then saves it.
    if (!(e.target instanceof Element) || !wikEdit) return;
    const btn = e.target.closest(".wik-grp-rename");
    if (btn && btn.getAttribute("data-wik-rename") === wikEdit.id) e.preventDefault();
  }, true);
  document.addEventListener("input", e => {
    const el = e.target;
    if (wikEdit && !wikRendering && el instanceof Element && el.matches(".wik-grp-name-input") && el.isConnected && el.getAttribute("data-wik-name") === wikEdit.id) {
      wikEdit.draft = el.value;
      wikEdit.dirty = true;
    }
  }, true);
  document.addEventListener("focusout", e => {
    const el = e.target;
    if (!wikEdit || wikRendering || !(el instanceof Element) || !el.matches(".wik-grp-name-input")) return;
    if (!el.isConnected || el.getAttribute("data-wik-name") !== wikEdit.id) return;
    wikFinishRename(true, false);
  }, true);
  document.addEventListener("keydown", e => {
    const el = e.target;
    if (!wikEdit || !(el instanceof Element) || !el.matches(".wik-grp-name-input")) return;
    if (e.key !== "Enter" && e.key !== "Escape") return;
    if (e.isComposing) return;
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    wikFinishRename(e.key === "Enter", true);
  }, true);
  let accountPointerDown = null;
  document.addEventListener("pointerdown", (e) => {
    accountPointerDown = e.target instanceof Element ? e.target : null;
  }, true);

  document.addEventListener("click", (e) => {
    const navEl = e.target.closest("[data-nav]");
    if (navEl) { e.preventDefault(); navTo(navEl.getAttribute("data-nav")); return; }
    const actEl = e.target.closest("[data-action]");
    if (!actEl) return;
    const act = actEl.getAttribute("data-action");
    const val = actEl.getAttribute("data-val");

    // Dismiss only when both the press and the click are on the backdrop itself.
    // Clicks and taps on fields, labels and buttons inside the overlay must leave it open.
    if (["acCloseModal", "acCloseMenu", "closeOverlays", "closeMobDrawer"].includes(act) &&
        (actEl.classList.contains("modal-backdrop") || actEl.classList.contains("ac-menu-backdrop"))) {
      if (e.target !== actEl) return;
      if (e.detail > 0 && accountPointerDown && !actEl.isSameNode(accountPointerDown)) {
        // An async render may replace the same backdrop while it is being pressed.
        const start = accountPointerDown;
        const rerendered = !start.isConnected && start.className === actEl.className &&
          start.getAttribute("data-action") === act;
        if (!rerendered) return;
      }
    }

    if (act.startsWith("ac") && /^ac[A-Z]/.test(act) || act === "openAcct" || act === "copyFleetLink") acDispatch(act, val, actEl);
    else if (act === "marketSort" || act === "marketFilter" || act === "marketToggle") handleMarket(actEl, act);
    else if (act === "home") goHome();
    else if (act === "back") goBack();
    else if (act === "nav") navTo(val);
    else if (act === "openShipFromHome") {
      const id = actEl.getAttribute("data-id");
      const s = SHIP_BY_ID[id];
      navTo("ships", { shipRole: s ? s.role : "ALL", filter: s ? s.name : "", openRow: "ship:" + id });
    }
    else if (act === "pickGal") { state.activeGalImg[actEl.getAttribute("data-ship")] = actEl.getAttribute("data-url"); renderContent(); }
    else if (act === "openSearch") { state.gSearchOpen = true; state.gSearchIdx = 0; renderOverlays(); ensureAllData().then(loaded => { if (loaded && state.gSearchOpen) renderOverlays(); }); }
    else if (act === "toggleMobDrawer") { state.mobDrawerOpen = !state.mobDrawerOpen; renderOverlays(); }
    else if (act === "closeMobDrawer") { if (actEl.classList.contains("mob-drawer-backdrop") && e.target !== actEl) return; state.mobDrawerOpen = false; renderOverlays(); }
    else if (act === "closeOverlays") { if (actEl.classList.contains("modal-backdrop") && e.target !== actEl) return; state.gSearchOpen = false; state.mobDrawerOpen = false; state.acctModalOpen = false; renderOverlays(); }
    else if (act === "toggleRow") toggleRow(actEl.getAttribute("data-key"));
    else if (act === "toggleMat") toggleMat(actEl.getAttribute("data-key"));
    else if (act === "lootTab") { state.lootTab = val; state.lootPage = 1; state.lootScCat = "ALL"; state.lootScSize = "ALL"; state.lootScGrade = "ALL"; state.lootScClass = "ALL"; updateLocationHash("loot"); const f = LOOT_TAB_FILE[val] || "loot-core"; renderContent(); ensureData(["loot-core", f, "media"]).then(loaded => { if (loaded && state.view === "loot") renderContent(); }); }
    else if (act === "lootScCat") { state.lootScCat = val; state.lootPage = 1; renderContent(); }
    else if (act === "resetLootFilters") { state.lootQuery = ""; state.lootVerdict = "ALL"; state.lootSys = "ALL"; state.lootScCat = "ALL"; state.lootScSize = "ALL"; state.lootScGrade = "ALL"; state.lootScClass = "ALL"; state.lootSort = "default"; state.lootPage = 1; renderContent(); }
    else if (act === "lootPage") { state.lootPage = Number(val); renderContent(); window.scrollTo({ top: 0, behavior: "instant" }); }
    else if (act === "shipRole") { state.shipRole = val; renderContent(); }
    else if (act === "toggleAllRoles") { state.shipShowAllRoles = !state.shipShowAllRoles; renderContent(); }
    else if (act === "shipMode") { state.shipViewMode = val; renderContent(); }
    else if (act === "toggleShipWikelo") { state.shipOnlyWikelo = !state.shipOnlyWikelo; renderContent(); }
    else if (act === "toggleShipOwned") { state.shipOnlyOwned = !state.shipOnlyOwned; renderContent(); }
    else if (act === "toggleFleet") toggleFleetShip(actEl.getAttribute("data-id"));
    else if (act === "miningTab") { state.miningTab = val; renderContent(); }
    else if (act === "craftTab") { state.craftTab = val; renderContent(); }
    else if (act === "craftPage") { state.craftPage = Number(val); renderContent(); window.scrollTo({ top: 0, behavior: "instant" }); }
    else if (act === "togglePlanner") {
      const id = actEl.getAttribute("data-id");
      const i = state.plannerQueue.findIndex(x => x.id === id);
      if (i >= 0) state.plannerQueue.splice(i, 1); else state.plannerQueue.push({ id, qty: 1 });
      renderContent();
    }
    else if (act === "togglePlanCard") {
      const id = actEl.getAttribute("data-id");
      if (state.collapsedPlans.has(id)) state.collapsedPlans.delete(id); else state.collapsedPlans.add(id);
      renderContent();
    }
    else if (act === "planQty") {
      const entry = state.plannerQueue[Number(actEl.getAttribute("data-idx"))];
      if (entry) { entry.qty = Math.max(1, (entry.qty || 1) + Number(actEl.getAttribute("data-delta"))); renderContent(); }
    }
    else if (act === "removePlan") { state.plannerQueue.splice(Number(actEl.getAttribute("data-idx")), 1); renderContent(); }
    else if (act === "toggleCombined") { state.combinedOpen = !state.combinedOpen; renderContent(); }
    else if (act === "tradeTab") { state.tradeTab = val; renderContent(); }
    else if (act === "toggleList") toggleListItem(actEl.getAttribute("data-id"), actEl.getAttribute("data-name"), actEl.getAttribute("data-cat"));
    else if (act === "listQty") {
      const i = Number(actEl.getAttribute("data-idx"));
      let it = state.myList.items[i];
      if (typeof it === "string") {
        const r = resolveMyListItem(it);
        it = { id: r.rawId, name: r.name, category: r.category, have: r.have, need: r.need };
        state.myList.items[i] = it;
      }
      if (it) { it.have = Math.max(0, (it.have || 0) + Number(actEl.getAttribute("data-delta"))); saveList(state.myList); renderContent(); }
    }
    else if (act === "removeList") { state.myList.items.splice(Number(actEl.getAttribute("data-idx")), 1); saveList(state.myList); renderChrome(); renderContent(); }
    else if (act === "clearList") { state.myList.items = []; saveList(state.myList); renderChrome(); renderContent(); showToast("My List cleared"); }
    else if (act === "toggleWikeloStar") {
      e.stopPropagation();
      const id = String(val || "");
      state.wikeloStars = state.wikeloStars || [];
      const i = state.wikeloStars.indexOf(id);
      if (i >= 0) state.wikeloStars.splice(i, 1); else state.wikeloStars.push(id);
      acPersist(); renderContent();
    }
    else if (act === "toggleWikeloStarFilter") { state.wikeloOnlyStarred = !state.wikeloOnlyStarred; renderContent(); }
    else if (act === "wikOpenContract") {
      // Clear anything that could hide the contract, open it, then scroll to its row in the list.
      state.wikeloQuery = ""; state.wikeloCat = "ALL"; state.wikeloOnlyStarred = false;
      const key = "wikelo:" + val;
      state.openRows.add(key);
      state.pendingFocusRow = key;
      renderContent();
      scrollToPendingRow();
    }
    else if (act === "wikStep") {
      e.stopPropagation();
      const tid = actEl.getAttribute("data-trade"), idx = actEl.getAttribute("data-idx");
      const delta = Number(actEl.getAttribute("data-delta")), need = Number(actEl.getAttribute("data-need")) || 999999;
      state.wikeloProgress = state.wikeloProgress || {};
      state.wikeloProgress[tid] = state.wikeloProgress[tid] || {};
      const cur = Number(state.wikeloProgress[tid][idx]) || 0;
      state.wikeloProgress[tid][idx] = Math.max(0, Math.min(need, cur + delta));
      acPersist(); renderContent();
    }
    else if (act === "toggleBpCheck") {
      e.stopPropagation();
      const bp = actEl.getAttribute("data-bp"), idx = actEl.getAttribute("data-idx"), need = Number(actEl.getAttribute("data-need")) || 1;
      state.bpChecks = state.bpChecks || {};
      const k = bp + ":" + idx;
      const now = !getBpChecked(bp, idx, need);
      state.bpChecks[k] = now;
      if (!now && getBpHave(bp, idx) >= need) { state.bpProgress = state.bpProgress || {}; state.bpProgress[bp] = state.bpProgress[bp] || {}; state.bpProgress[bp][idx] = 0; }
      acPersist(); renderContent();
    }
    else if (act === "bpStep") {
      e.stopPropagation();
      const bp = actEl.getAttribute("data-bp"), idx = actEl.getAttribute("data-idx");
      const delta = Number(actEl.getAttribute("data-delta")), need = Number(actEl.getAttribute("data-need")) || 999999;
      state.bpProgress = state.bpProgress || {};
      state.bpProgress[bp] = state.bpProgress[bp] || {};
      const cur = Number(state.bpProgress[bp][idx]) || 0;
      const next = Math.max(0, Math.min(need, Math.round((cur + delta) * 100) / 100));
      state.bpProgress[bp][idx] = next;
      state.bpChecks = state.bpChecks || {};
      state.bpChecks[bp + ":" + idx] = next >= need;
      acPersist(); renderContent();
    }
    else if (act === "jumpCraft") {
      const openRecipe = () => {
        const rec = RECIPE_BY_NORM[norm(val)] || ((window.CRAFTING_DATA && window.CRAFTING_DATA.recipes) || []).find(r => r.n.toLowerCase().includes(String(val || "").toLowerCase()));
        navTo("crafting", { craftTab: "recipes", craftCat: "ALL", filter: val, openRow: rec ? "craft:" + rec.id : undefined, pushHistory: true });
      };
      if (isDataLoaded("crafting")) openRecipe();
      else { navTo("crafting", { craftTab: "recipes", craftCat: "ALL", filter: val, pushHistory: true }); ensureData(["crafting"]).then(() => openRecipe()); }
    }
    else if (act === "jumpWikelo") navTo("wikelo", { filter: val, pushHistory: true });
    else if (act === "jumpMining") navTo("mining", { miningTab: "ores", filter: val, openRow: "ore:" + val, pushHistory: true });
    else if (act === "jumpLoot") navTo("loot", { lootTab: actEl.getAttribute("data-tab") || "Materials", filter: val, openRow: "loot:" + (actEl.getAttribute("data-tab") || "Materials") + ":" + val, pushHistory: true });
    else if (act === "jumpTrade") navTo("trade", { tradeTab: "commodities", filter: val, pushHistory: true });
    else if (act === "pickHit") {
      const hit = (window.__SC_HITS || [])[Number(actEl.getAttribute("data-idx"))];
      if (hit) navTo(hit.view, {
        lootTab: hit.subTab,
        craftTab: hit.view === "crafting" ? "recipes" : undefined,
        miningTab: hit.view === "mining" ? "ores" : undefined,
        tradeTab: hit.view === "trade" ? "commodities" : undefined,
        resetFilters: true,
        filter: hit.filter,
        openRow: hit.rowId
      });
    }
  });

  document.addEventListener("input", (e) => {
    const bind = e.target.getAttribute("data-bind");
    if (!bind) return;
    state[bind] = e.target.value;
    if (bind === "gSearchQ") { state.gSearchIdx = 0; renderOverlays(); return; }
    if (bind === "lootQuery") state.lootPage = 1;
    if (bind === "craftQuery") state.craftPage = 1;
    const pos = e.target.selectionStart;
    renderContent();
    const ref = document.querySelector('[data-bind="' + bind + '"]');
    if (ref && typeof pos === "number") { ref.focus(); try { ref.setSelectionRange(pos, pos); } catch {} }
  });

  document.addEventListener("change", (e) => {
    const bind = e.target.getAttribute("data-bind");
    if (!bind) return;
    state[bind] = e.target.value;
    if (bind.startsWith("loot")) state.lootPage = 1;
    if (bind.startsWith("craft")) state.craftPage = 1;
    renderContent();
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault(); state.gSearchOpen = true; state.gSearchIdx = 0; renderOverlays();
      ensureAllData().then(loaded => { if (loaded && state.gSearchOpen) renderOverlays(); });
    }
    else if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) {
      e.preventDefault(); state.gSearchOpen = true; state.gSearchIdx = 0; renderOverlays();
      ensureAllData().then(loaded => { if (loaded && state.gSearchOpen) renderOverlays(); });
    }
    else if (e.key === "Escape" && (state.gSearchOpen || state.acctModalOpen || state.mobDrawerOpen)) {
      state.gSearchOpen = false; state.mobDrawerOpen = false; state.acctModalOpen = false; state.mobDrawerOpen = false; renderOverlays();
    }
    else if (state.gSearchOpen && (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter")) {
      const hits = window.__SC_HITS || [];
      if (!hits.length) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        state.gSearchIdx = (state.gSearchIdx + 1) % hits.length;
        const els = document.querySelectorAll(".search-results .s-hit");
        els.forEach((el, idx) => el.classList.toggle("selected", idx === state.gSearchIdx));
        if (els[state.gSearchIdx]) els[state.gSearchIdx].scrollIntoView({ block: "nearest" });
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        state.gSearchIdx = (state.gSearchIdx - 1 + hits.length) % hits.length;
        const els = document.querySelectorAll(".search-results .s-hit");
        els.forEach((el, idx) => el.classList.toggle("selected", idx === state.gSearchIdx));
        if (els[state.gSearchIdx]) els[state.gSearchIdx].scrollIntoView({ block: "nearest" });
      } else if (e.key === "Enter") {
        e.preventDefault();
        const hit = hits[state.gSearchIdx] || hits[0];
        if (hit) navTo(hit.view, {
          lootTab: hit.subTab,
          craftTab: hit.view === "crafting" ? "recipes" : undefined,
          miningTab: hit.view === "mining" ? "ores" : undefined,
          tradeTab: hit.view === "trade" ? "commodities" : undefined,
          resetFilters: true,
          filter: hit.filter,
          openRow: hit.rowId
        });
      }
    }
  });

  window.addEventListener("hashchange", () => {
    if (!hashSyncSuppressed && window.location.hash) applyHashRoute(window.location.hash, true);
  });

  window.__SC_APP = { state, navTo, toggleRow, toggleMat, goBack, goHome, ensureData, ensureAllData, resolveMaterialInfo };
  window.__SC_APP.ready = acInit().catch(e => { console.error(e); });
})();
