/*! companion-tab-integrity-v1 · Phase 1 + STICKY2
 * Bottom nav ↔ panels when present. Does NOT override ClarityCompanionShell mount.
 * Educational only — not a fatwa · Companion only
 */
(function (w, d) {
  "use strict";
  if (w.__CLARITY_COMPANION_TAB_INTEGRITY_V1__) return;
  w.__CLARITY_COMPANION_TAB_INTEGRITY_V1__ = "20261208STICKY2";

  var VALID = { reminder: 1, reality: 1, reflection: 1, action: 1, notes: 1, about: 1 };
  var KEYS = ["clarity_companion_tab_v1", "clarity_active_tab", "cu_companion_tab_v1"];

  function roomOk() {
    try {
      var p = (w.location && w.location.pathname) || "";
      return p.indexOf("/companion") === 0;
    } catch (e) {
      return false;
    }
  }

  function shellOwns() {
    return !!(w.ClarityCompanionShell && typeof w.ClarityCompanionShell.mountTab === "function");
  }

  function writeAll(id) {
    id = String(id || "").toLowerCase();
    if (!VALID[id]) return;
    KEYS.forEach(function (k) {
      try {
        localStorage.setItem(k, id);
        sessionStorage.setItem(k, id);
      } catch (e) {}
    });
    try {
      d.body.setAttribute("data-active-tab", id);
    } catch (e2) {}
  }

  function readPreferred() {
    try {
      var u = new URL(w.location.href);
      var q = (u.searchParams.get("tab") || "").toLowerCase();
      if (VALID[q]) return q;
    } catch (e0) {}
    try {
      var h = (w.location.hash || "").replace(/^#/, "").toLowerCase();
      if (h.indexOf("/") >= 0) h = h.split("/").pop();
      if (VALID[h]) return h;
    } catch (e1) {}
    try {
      var b = (d.body && d.body.getAttribute("data-active-tab")) || "";
      if (VALID[b]) return b;
    } catch (e2) {}
    for (var i = 0; i < KEYS.length; i++) {
      try {
        var v = sessionStorage.getItem(KEYS[i]) || localStorage.getItem(KEYS[i]);
        if (v && VALID[v]) return v;
      } catch (e3) {}
    }
    return "";
  }

  function ensureSwitchTab() {
    if (typeof w.switchTab === "function" && w.switchTab.__fromCore) return;
    if (typeof w.switchTab === "function" && w.switchTab.__sticky2) return;
    var prev = typeof w.switchTab === "function" ? w.switchTab : null;
    w.switchTab = function (id) {
      id = String(id || "reminder").replace(/^tab-/, "").toLowerCase();
      if (!VALID[id]) id = "reminder";
      writeAll(id);
      d.querySelectorAll(".tab-panel").forEach(function (t) {
        var on = t.id === "tab-" + id || t.getAttribute("data-rrra-hub") === id;
        t.classList.toggle("active", on);
        t.style.display = on ? "block" : "none";
        t.setAttribute("aria-hidden", on ? "false" : "true");
      });
      d.querySelectorAll("[data-tab],[data-rrra-nav]").forEach(function (b) {
        var t = b.getAttribute("data-tab") || b.getAttribute("data-rrra-nav");
        b.classList.toggle("active", t === id);
      });
      /* Prefer modern shell when present — never only legacy panels */
      if (shellOwns()) {
        try {
          w.ClarityCompanionShell.mountTab(id);
          return;
        } catch (e) {}
      }
      if (prev && prev !== w.switchTab) {
        try {
          prev(id);
        } catch (e2) {}
      }
    };
    w.switchTab.__sticky2 = true;
  }

  function bindNav() {
    d.querySelectorAll(".bottom-nav a, .bottom-nav button, .rrra-bottom-nav a, .rrra-bottom-nav button, [data-tab], [data-rrra-nav]").forEach(function (el) {
      if (el.__tabBound) return;
      el.__tabBound = true;
      el.addEventListener("click", function (ev) {
        var id = el.getAttribute("data-tab") || el.getAttribute("data-rrra-nav");
        if (!id) {
          var href = el.getAttribute("href") || "";
          var m = href.match(/#?(reminder|reality|reflection|action|notes|about)/i);
          if (m) id = m[1].toLowerCase();
        }
        if (!id) return;
        ev.preventDefault();
        ensureSwitchTab();
        if (typeof w.switchTab === "function") w.switchTab(id);
      });
    });
  }

  function showDefault() {
    /* STICKY2: when shell owns routing, do not force reminder */
    if (shellOwns()) return;
    var id = readPreferred() || "reminder";
    ensureSwitchTab();
    if (typeof w.switchTab === "function") w.switchTab(id);
  }

  function boot() {
    if (!roomOk()) return;
    ensureSwitchTab();
    bindNav();
    showDefault();
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", function () { setTimeout(boot, 30); });
  else setTimeout(boot, 30);
  w.addEventListener("load", function () { setTimeout(boot, 200); });
  d.addEventListener("clarity-core-ready", function () { setTimeout(boot, 50); });
  d.addEventListener("clarity-a2-spine-ready", function () { setTimeout(boot, 50); });
})(window, document);
