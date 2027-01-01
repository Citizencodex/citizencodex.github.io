#!/usr/bin/env node
// Adds content-based ?v= versions to local scripts and stylesheets in index.html.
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

function versionTag(tag, attr) {
  const re = new RegExp("\\s" + attr + "\\s*=\\s*([\x22\x27])([^\x22\x27]+)\\1", "i");
  return tag.replace(re, (match, quote, url) => {
    if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(url)) return match;
    const [beforeHash, hash] = url.split("#");
    const file = beforeHash.split("?")[0];
    const local = file.replace(/^\.\//, "");
    if (pricesOnly && local !== "data-prices.js" && local !== "data-trade.js") return match;
    const content = fs.readFileSync(path.join(ROOT, local));
    const version = crypto.createHash("sha256").update(content).digest("hex").slice(0, 12);
    return " " + attr + "=" + quote + file + "?v=" + version + (hash !== undefined ? "#" + hash : "") + quote;
  });
}

const updated = original.replace(/<(script|link)\b[^>]*>/gi, (tag, name) => {
  if (name.toLowerCase() === "script") return versionTag(tag, "src");
  if (/\brel\s*=\s*[\x22\x27]stylesheet[\x22\x27]/i.test(tag)) return versionTag(tag, "href");
  return tag;
});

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
