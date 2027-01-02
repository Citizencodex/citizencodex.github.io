#!/usr/bin/env node
/**
 * Refreshes data-prices.js and data-trade.js from the live UEX API v2 (no external deps).
 * Usage: node scripts/update-prices.mjs
 * Used by .github/workflows/update-data.yml every 2 hours.
 * On any fetch, parse or sanity-check failure, exits non-zero without touching the existing data files.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// Repo root (this file lives in scripts/). Writes data-prices.js and data-trade.js there.
const ROOT = path.resolve(__dirname, "..");

const UEX_BASE = "https://api.uexcorp.space/2.0";
const HEADERS = { "User-Agent": "citizen-codex-updater/1.0 (+https://citizencodex.github.io/)" };

function norm(s) {
  return String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

// Known name aliases between SC 5.0 DataCore / guide names and UEX commodity names
const ALIASES = {
  "aluminium": "aluminum",
  "ice": "pressurized ice",
  "saldynium ore": "saldynium (ore)",
};

async function fetchJson(endpoint) {
  const url = UEX_BASE + endpoint;
  const res = await fetch(url, { headers: HEADERS, signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`UEX ${endpoint} returned HTTP ${res.status}`);
  const json = await res.json();
  if (!json || !Array.isArray(json.data)) {
    throw new Error(`UEX ${endpoint} returned unexpected payload`);
  }
  return json.data;
}

function buildTerminalLabel(t) {
  const name = (t.nickname || t.name || t.displayname || ("Terminal #" + t.id)).trim();
  const locParts = [];
  const primary = t.space_station_name || t.city_name || t.outpost_name || t.displayname || "";
  if (primary && primary.toLowerCase() !== name.toLowerCase() && !name.toLowerCase().includes(primary.toLowerCase())) {
    locParts.push(primary);
  }
  const body = t.moon_name || t.planet_name || t.orbit_name || "";
  if (body && !name.toLowerCase().includes(body.toLowerCase()) && !primary.toLowerCase().includes(body.toLowerCase())) {
    locParts.push(body);
  }
  const loc = locParts.join(", ") || primary || body || "";
  const sys = t.star_system_name || "Unknown";
  return [name, loc, sys];
}

async function main() {
  console.log("Fetching UEX API v2 endpoints...");
  const [commodities, commPrices, rawPrices, terminals, itemPrices] = await Promise.all([
    fetchJson("/commodities"),
    fetchJson("/commodities_prices_all"),
    fetchJson("/commodities_raw_prices_all"),
    fetchJson("/terminals"),
    fetchJson("/items_prices_all"),
  ]);

  const fetchedAt = new Date().toISOString();

  // Build terminal lookup
  const termMap = new Map();
  for (const t of terminals) {
    termMap.set(t.id, buildTerminalLabel(t));
  }
  const usedTermIds = new Set();
  const ensureTerm = (id, fallbackName) => {
    if (!termMap.has(id)) {
      termMap.set(id, [fallbackName || ("Terminal #" + id), "", "Unknown"]);
    }
    usedTermIds.add(id);
    return id;
  };

  // Group commodity prices by id_commodity
  const cpByComm = new Map();
  for (const r of commPrices) {
    const cid = r.id_commodity;
    if (!cpByComm.has(cid)) cpByComm.set(cid, { buys: [], sells: [] });
    const entry = cpByComm.get(cid);
    const tid = ensureTerm(r.id_terminal, r.terminal_name);
    const dm = Number(r.date_modified) || Number(r.date_added) || 0;
    if (r.price_buy > 0) {
      const stock = r.scu_buy > 0 ? Number(r.scu_buy) : null;
      entry.buys.push([tid, Math.round(Number(r.price_buy)), stock, dm]);
    }
    if (r.price_sell > 0) {
      const demand = r.scu_sell > 0 ? Number(r.scu_sell) : null;
      entry.sells.push([tid, Math.round(Number(r.price_sell)), demand, dm]);
    }
  }

  // Group raw commodity sell prices by normalized base name
  const rawByNorm = new Map();
  for (const r of rawPrices) {
    if (!(r.price_sell > 0)) continue;
    const baseName = String(r.commodity_name || "").replace(/\s*\((raw|ore)\)\s*$/i, "").trim();
    const k = norm(baseName);
    if (!k) continue;
    if (!rawByNorm.has(k)) rawByNorm.set(k, []);
    const tid = ensureTerm(r.id_terminal, r.terminal_name);
    const dm = Number(r.date_modified) || Number(r.date_added) || 0;
    rawByNorm.get(k).push([tid, Math.round(Number(r.price_sell)), null, dm]);
  }
  for (const arr of rawByNorm.values()) arr.sort((a, b) => b[1] - a[1]);
  // Propagate known commodity aliases onto rawByNorm (e.g. Ice (Raw) <-> Pressurized Ice, Aluminium <-> Aluminum)
  for (const [alias, target] of Object.entries(ALIASES)) {
    const ak = norm(alias), tk = norm(target);
    if (rawByNorm.has(ak) && !rawByNorm.has(tk)) rawByNorm.set(tk, rawByNorm.get(ak));
    if (rawByNorm.has(tk) && !rawByNorm.has(ak)) rawByNorm.set(ak, rawByNorm.get(tk));
  }

  // Build TRADE_DATA commodities list and PRICE_DATA commodity items
  const tradeCommodities = [];
  const priceItems = {};

  for (const c of commodities) {
    if (c.is_visible === 0 && !cpByComm.has(c.id)) continue;
    const g = cpByComm.get(c.id) || { buys: [], sells: [] };
    g.buys.sort((a, b) => a[1] - b[1]);
    g.sells.sort((a, b) => b[1] - a[1]);

    // Include in trade table if it has at least one buy or sell terminal
    if (g.buys.length > 0 || g.sells.length > 0) {
      const bb = g.buys.length ? g.buys[0] : null;
      const bs = g.sells.length ? g.sells[0] : null;
      const margin = bb && bs ? bs[1] - bb[1] : null;
      tradeCommodities.push({
        id: c.id,
        n: c.name,
        code: c.code || "",
        kind: c.kind || "Other",
        ill: c.is_illegal ? 1 : 0,
        raw: c.is_raw ? 1 : 0,
        vol: c.is_volatile_qt ? 1 : 0,
        bb,
        bs,
        m: margin,
        b: g.buys,
        s: g.sells,
      });
    }

    const nk = norm(c.name);
    if (nk && (g.buys.length > 0 || g.sells.length > 0 || rawByNorm.has(nk))) {
      const rec = {
        n: c.name,
        u: "SCU",
        src: "commodity",
        b: g.buys,
        s: g.sells,
      };
      if (rawByNorm.has(nk)) rec.rs = rawByNorm.get(nk);
      priceItems[nk] = rec;
    }
  }

  // Add aliases for commodities (e.g. Aluminium -> Aluminum, Ice -> Pressurized Ice)
  for (const [alias, target] of Object.entries(ALIASES)) {
    const tk = norm(target);
    if (priceItems[tk] && !priceItems[alias]) {
      priceItems[alias] = priceItems[tk];
    }
  }

  // Add item sell prices from items_prices_all (all items with price_sell > 0)
  // Also preserve buy prices for those items if they exist
  const itemSellMap = new Map();
  for (const r of itemPrices) {
    if (!(r.price_sell > 0)) continue;
    const nk = norm(r.item_name);
    if (!nk || priceItems[nk]) continue; // don't overwrite commodity entry
    if (!itemSellMap.has(nk)) itemSellMap.set(nk, { n: r.item_name, b: [], s: [] });
    const tid = ensureTerm(r.id_terminal, r.terminal_name);
    const dm = Number(r.date_modified) || Number(r.date_added) || 0;
    const entry = itemSellMap.get(nk);
    entry.s.push([tid, Math.round(Number(r.price_sell)), null, dm]);
    if (r.price_buy > 0) {
      entry.b.push([tid, Math.round(Number(r.price_buy)), null, dm]);
    }
  }
  for (const [nk, rec] of itemSellMap.entries()) {
    rec.b.sort((a, b) => a[1] - b[1]);
    rec.s.sort((a, b) => b[1] - a[1]);
    priceItems[nk] = { n: rec.n, u: "ea", src: "item", b: rec.b, s: rec.s };
  }

  // Sort trade commodities by name
  tradeCommodities.sort((a, b) => a.n.localeCompare(b.n));

  // Build compact terminals object containing only referenced terminals
  const compactTerminals = {};
  for (const tid of usedTermIds) {
    compactTerminals[tid] = termMap.get(tid);
  }

  const pricePayload = {
    source: "UEX API v2 (https://api.uexcorp.space/2.0)",
    fetchedAt,
    terminalCount: Object.keys(compactTerminals).length,
    itemCount: Object.keys(priceItems).length,
    terminals: compactTerminals,
    items: priceItems,
  };

  const tradePayload = {
    source: "UEX API v2 (https://api.uexcorp.space/2.0)",
    fetchedAt,
    commodityCount: tradeCommodities.length,
    terminals: compactTerminals,
    commodities: tradeCommodities,
  };

  // Sanity check against the current files so a partial UEX response never replaces good data
  const previousCount = (file, varName, key) => {
    try {
      const txt = fs.readFileSync(path.join(ROOT, file), "utf8");
      const m = txt.match(new RegExp("window\\." + varName + "\\s*=\\s*([\\s\\S]*?);\\s*$"));
      const obj = m ? JSON.parse(m[1]) : null;
      const v = obj && obj[key];
      return Array.isArray(v) ? v.length : (v && typeof v === "object" ? Object.keys(v).length : 0);
    } catch (e) { return 0; }
  };
  const prevComm = previousCount("data-trade.js", "TRADE_DATA", "commodities");
  const prevItems = previousCount("data-prices.js", "PRICE_DATA", "items");
  if (tradeCommodities.length < 50 || tradeCommodities.length < Math.floor(prevComm * 0.9)) {
    throw new Error(`Incomplete commodity list (${tradeCommodities.length}, previously ${prevComm})`);
  }
  if (Object.keys(priceItems).length < Math.floor(prevItems * 0.9)) {
    throw new Error(`Incomplete price list (${Object.keys(priceItems).length}, previously ${prevItems})`);
  }
  const previousRawOreCount = () => {
    try {
      const txt = fs.readFileSync(path.join(ROOT, "data-prices.js"), "utf8");
      const m = txt.match(/window\.PRICE_DATA\s*=\s*(\{[\s\S]*\});?/);
      const obj = m ? JSON.parse(m[1]) : null;
      return Object.values((obj && obj.items) || {}).filter(it => Array.isArray(it && it.rs) && it.rs.length > 0).length;
    } catch (e) { return 0; }
  };
  const rawOreCount = Object.values(priceItems).filter(it => Array.isArray(it.rs) && it.rs.length > 0).length;
  const prevRawOres = previousRawOreCount();
  if (rawOreCount < 20 || (prevRawOres > 0 && rawOreCount < Math.floor(prevRawOres * 0.9))) {
    throw new Error(`Incomplete raw ore list (${rawOreCount}, previously ${prevRawOres})`);
  }

  // Write both to temp files, verify they parse, then swap in, so partial writes never corrupt existing data
  const render = (varName, obj) => `// Auto-generated from UEX API v2 on ${fetchedAt}\nwindow.${varName} = ${JSON.stringify(obj)};\n`;
  const outputs = [["data-prices.js", render("PRICE_DATA", pricePayload)], ["data-trade.js", render("TRADE_DATA", tradePayload)]];
  for (const [file, content] of outputs) {
    const tmp = path.join(ROOT, file + ".tmp");
    fs.writeFileSync(tmp, content, "utf8");
    JSON.parse(content.slice(content.indexOf("=") + 1).trim().replace(/;$/, ""));
  }
  for (const [file, content] of outputs) {
    fs.renameSync(path.join(ROOT, file + ".tmp"), path.join(ROOT, file));
    console.log(`Wrote ${file} (${(content.length / 1024).toFixed(1)} KB)`);
  }
  console.log(`Done! ${tradeCommodities.length} trade commodities, ${Object.keys(priceItems).length} priced items, ${usedTermIds.size} terminals.`);
}

main().catch(err => {
  for (const f of ["data-prices.js.tmp", "data-trade.js.tmp"]) { try { fs.rmSync(path.join(ROOT, f), { force: true }); } catch (e) {} }
  console.error("Update failed (existing data files untouched):", err);
  process.exit(1);
});
