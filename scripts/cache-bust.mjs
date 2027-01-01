// Usage: node scripts/cache-bust.mjs [--prices-only | --check]
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const indexPath = path.join(ROOT, "index.html");
const args = new Set(process.argv.slice(2));
for (const arg of args) {
  if (arg !== "--prices-only" && arg !== "--check") throw new Error("Unknown argument: " + arg);
}
const pricesOnly = args.has("--prices-only");
const check = args.has("--check");

const original = fs.readFileSync(indexPath, "utf8");

function hashUrl(url) {
  if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(url)) return url;
  const [beforeHash, hash] = url.split("#");
  const file = beforeHash.split("?")[0];
  const local = file.replace(/^\.\//, "");
  if (pricesOnly && local !== "data-prices.js" && local !== "data-trade.js") return url;
  const content = fs.readFileSync(path.join(ROOT, local));
  const version = crypto.createHash("sha256").update(content).digest("hex").slice(0, 12);
  return file + "?v=" + version + (hash !== undefined ? "#" + hash : "");
}

function versionTag(tag, attr) {
  const re = new RegExp("\\s" + attr + "\\s*=\\s*([\"'])([^\"']+)\\1", "i");
  return tag.replace(re, (match, quote, url) => " " + attr + "=" + quote + hashUrl(url) + quote);
}

let updated = original.replace(/<(script|link)\b[^>]*>/gi, (tag, name) => {
  if (name.toLowerCase() === "script") return versionTag(tag, "src");
  if (/\brel\s*=\s*["']stylesheet["']/i.test(tag)) return versionTag(tag, "href");
  return tag;
});

updated = updated.replace(
  /(<script\s+type=["']application\/json["']\s+id=["']sc-lazy-manifest["']>)([\s\S]*?)(<\/script>)/i,
  (m, open, jsonText, close) => {
    const obj = JSON.parse(jsonText);
    for (const k of Object.keys(obj)) obj[k] = hashUrl(obj[k]);
    return open + JSON.stringify(obj) + close;
  }
);

if (updated !== original) {
  if (check) {
    console.error("index.html has stale asset versions. Run: node scripts/cache-bust.mjs");
    process.exit(1);
  }
  fs.writeFileSync(indexPath, updated);
  console.log("Updated asset versions in index.html.");
} else {
  console.log("Asset versions are up to date.");
}
