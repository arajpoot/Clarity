/*! companion-phase-b-noise-diet-v1 · Phase B
 * Collapse duplicate Cloudflare beacon tags · freeze known dual-stack noise.
 * Companion room only. Does not delete tab body HTML.
 */
(function (w, d) {
  "use strict";
  if (w.__CLARITY_PHASE_B_NOISE__) return;
  w.__CLARITY_PHASE_B_NOISE__ = true;
  function roomOk() {
    try {
      var p = (w.location && w.location.pathname) || "";
      if (p.indexOf("/campus") === 0 || p.indexOf("/amana") === 0 || p.indexOf("/daily") === 0) return false;
      return p.indexOf("/companion") === 0 || d.documentElement.getAttribute("data-clarity-room") === "companion";
    } catch (e) { return false; }
  }
  if (!roomOk()) return;

  function collapseBeacons() {
    var nodes = d.querySelectorAll('script[src*="cloudflareinsights.com/beacon"]');
    if (nodes.length <= 1) return { removed: 0, kept: nodes.length };
    var removed = 0;
    for (var i = 1; i < nodes.length; i++) {
      try { nodes[i].remove(); removed++; } catch (e) {}
    }
    return { removed: removed, kept: 1 };
  }

  /* Mark dual-stack inline paths as blocked (do not load if later injected) */
  var BLOCK = [
    "/assets/companion-inline/inline-bundle-meme-v1.js",
    "/assets/companion-inline/inline-clarity_callig_pad_boot.js",
    "/assets/companion-inline/inline-clarity_tab_persist.js",
    "/assets/companion-inline/inline-clarity-shell-v3.js"
  ];
  BLOCK.forEach(function (path) {
    if (!d.querySelector('script[data-legacy-blocked="' + path + '"]')) {
      var m = d.createElement("script");
      m.type = "text/plain";
      m.setAttribute("data-legacy-blocked", path);
      (d.head || d.documentElement).appendChild(m);
    }
  });
  w.__CLARITY_MEME_OWNER__ = w.__CLARITY_MEME_OWNER__ || "room";
  w.__CLARITY_CALLIG_OWNER__ = w.__CLARITY_CALLIG_OWNER__ || "room";

  function boot() {
    var r = collapseBeacons();
    w.__CLARITY_PHASE_B_RESULT__ = { beaconsRemoved: r.removed, beaconsKept: r.kept, blocked: BLOCK.slice() };
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  w.addEventListener("load", function () { setTimeout(collapseBeacons, 50); });
})(window, document);
