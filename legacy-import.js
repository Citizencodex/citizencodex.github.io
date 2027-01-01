// One-time carry-over of saved data from the previous site address.
// The old address forwards here with the data in the URL fragment (#cc-import=...), which browsers
// never send to any server. This script clears the fragment immediately, validates the data,
// and asks before saving anything. The existing account migration then picks it up on reload.
(function () {
  "use strict";
  var KEYS = ["sc-loot-cheatsheet-mylist-v1", "wikelo-all-rewards-5.0-v1"];
  var MAX = 1500000;
  var h = location.hash || "";
  var pasteMode = h === "#cc-import-paste";
  var m = h.match(/^#cc-import=([A-Za-z0-9_-]+)(?:&h=(.*))?$/);
  if (!m && !pasteMode) return;

  var restoreHash = "";
  if (m && m[2]) { try { restoreHash = decodeURIComponent(m[2]); } catch (e) { restoreHash = ""; } }
  if (restoreHash && restoreHash.charAt(0) !== "#") restoreHash = "#" + restoreHash;
  if (/^#cc-import/.test(restoreHash)) restoreHash = "";
  try { history.replaceState(null, "", location.pathname + location.search + restoreHash); } catch (e) {}

  function decode(code) {
    code = String(code || "").trim();
    var mm = code.match(/cc-import=([A-Za-z0-9_-]+)/);
    if (mm) code = mm[1];
    if (!/^[A-Za-z0-9_-]+$/.test(code) || code.length > MAX) return null;
    try {
      var b64 = code.replace(/-/g, "+").replace(/_/g, "/");
      while (b64.length % 4) b64 += "=";
      var bin = atob(b64), bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      var obj = JSON.parse(new TextDecoder().decode(bytes));
      if (!obj || obj.v !== 1 || !obj.k || typeof obj.k !== "object") return null;
      var out = {};
      KEYS.forEach(function (k) {
        var raw = obj.k[k];
        if (typeof raw !== "string" || raw.length > MAX) return;
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) out[k] = { raw: raw, data: parsed };
      });
      return Object.keys(out).length ? out : null;
    } catch (e) { return null; }
  }

  function pending(found) {
    var res = {};
    Object.keys(found).forEach(function (k) {
      var cur = null;
      try { cur = localStorage.getItem(k); } catch (e) {}
      if (cur !== found[k].raw) res[k] = found[k];
    });
    return res;
  }

  function summary(found) {
    var parts = [];
    var l = found[KEYS[0]], w = found[KEYS[1]];
    if (l) {
      var n = Array.isArray(l.data.items) ? l.data.items.length : 0;
      var g = Array.isArray(l.data.goals) ? l.data.goals.length : 0;
      var b = Array.isArray(l.data.bpGoals) ? l.data.bpGoals.length : 0;
      parts.push("My List: " + n + " item" + (n === 1 ? "" : "s") + (g ? ", " + g + " Wikelo goal" + (g === 1 ? "" : "s") : "") + (b ? ", " + b + " blueprint goal" + (b === 1 ? "" : "s") : ""));
    }
    if (w) {
      var s = Array.isArray(w.data.stars) ? w.data.stars.length : 0;
      var p = w.data.progress && typeof w.data.progress === "object" ? Object.keys(w.data.progress).length : 0;
      parts.push("Wikelo: " + s + " starred, progress on " + p + " reward" + (p === 1 ? "" : "s"));
    }
    return parts;
  }

  function el(tag, attrs, text) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (a) { e.setAttribute(a, attrs[a]); });
    if (text != null) e.textContent = text;
    return e;
  }

  function show(found) {
    var back = el("div", { id: "cc-import", role: "dialog", "aria-modal": "true", "aria-labelledby": "cc-import-title",
      style: "position:fixed;inset:0;z-index:9999;background:rgba(5,7,10,.78);display:flex;align-items:center;justify-content:center;padding:16px" });
    var box = el("div", { style: "background:#121720;border:1px solid rgba(217,155,38,.42);color:#e8edf5;max-width:440px;width:100%;padding:20px;font:13px/1.5 system-ui,sans-serif" });
    box.appendChild(el("h2", { id: "cc-import-title", style: "margin:0 0 8px;font-size:16px;color:#d99b26;letter-spacing:.04em;text-transform:uppercase" }, "Bring over your saved data"));
    var body = el("div");
    box.appendChild(body);
    var actions = el("div", { style: "display:flex;gap:8px;justify-content:flex-end;margin-top:16px;flex-wrap:wrap" });
    var no = el("button", { type: "button", style: "min-height:40px;padding:0 14px;background:#19202c;color:#e8edf5;border:1px solid #2a3342;cursor:pointer" }, "Not now");
    var yes = el("button", { type: "button", style: "min-height:40px;padding:0 14px;background:#d99b26;color:#0b0e13;border:1px solid #d99b26;font-weight:600;cursor:pointer" }, "Import");
    actions.appendChild(no); actions.appendChild(yes); box.appendChild(actions);
    back.appendChild(box);
    var close = function () { if (back.parentNode) back.parentNode.removeChild(back); };
    no.addEventListener("click", close);

    var current = found;
    var textarea = null, msg = el("p", { role: "status", style: "margin:8px 0 0;color:#8a97ab" });

    function renderFound() {
      body.textContent = "";
      body.appendChild(el("p", { style: "margin:0 0 8px" }, "We found data you saved on the old site address:"));
      var ul = el("ul", { style: "margin:0 0 8px;padding-left:18px" });
      summary(current).forEach(function (t) { ul.appendChild(el("li", null, t)); });
      body.appendChild(ul);
      body.appendChild(el("p", { style: "margin:0;color:#8a97ab" }, "It's added to what's already saved here. Nothing on the old site is deleted. Sign in afterwards to save it to your account."));
    }

    if (current) renderFound();
    else {
      body.appendChild(el("p", { style: "margin:0 0 8px" }, "Paste the code you copied from the old site address."));
      textarea = el("textarea", { rows: "4", "aria-label": "Data code", spellcheck: "false",
        style: "width:100%;box-sizing:border-box;background:#0b0e13;color:#e8edf5;border:1px solid #2a3342;padding:8px;font:12px ui-monospace,monospace" });
      body.appendChild(textarea);
      body.appendChild(msg);
      yes.textContent = "Check code";
    }

    yes.addEventListener("click", function () {
      if (!current) {
        var dec = decode(textarea.value);
        if (!dec) { msg.textContent = "That code didn't work. Copy it again from the old site and paste the whole thing."; return; }
        current = pending(dec);
        if (!Object.keys(current).length) { body.textContent = ""; body.appendChild(el("p", { style: "margin:0" }, "This data is already here. Nothing to import.")); yes.style.display = "none"; no.textContent = "Close"; return; }
        yes.textContent = "Import";
        renderFound();
        return;
      }
      try {
        Object.keys(current).forEach(function (k) { localStorage.setItem(k, current[k].raw); });
      } catch (e) {
        body.textContent = ""; body.appendChild(el("p", { style: "margin:0" }, "Your browser wouldn't let the site save this data (storage may be full or blocked)."));
        yes.style.display = "none"; no.textContent = "Close"; return;
      }
      location.reload();
    });

    var mount = function () { document.body.appendChild(back); (textarea || yes).focus(); };
    if (document.body) mount(); else document.addEventListener("DOMContentLoaded", mount);
  }

  if (pasteMode) { show(null); return; }
  var found = decode(m[1]);
  if (!found) return;
  var todo = pending(found);
  if (Object.keys(todo).length) show(todo);
})();
