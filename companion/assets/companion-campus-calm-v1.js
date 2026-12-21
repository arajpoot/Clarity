/*! companion-campus-calm-v1 · Campus-parity foundation for Companion · educational only — not a fatwa
 * Gaps filled vs Campus: once-guard foundation, chrome dedupe, no MutationObserver, no setInterval.
 */
(function (w, d) {
  "use strict";
  if (w.__COMPANION_CAMPUS_CALM_V1__) return;
  w.__COMPANION_CAMPUS_CALM_V1__ = "20261221";

  function keepFirst(sel) {
    try {
      var nodes = d.querySelectorAll(sel);
      for (var i = 1; i < nodes.length; i++) {
        try { nodes[i].parentNode && nodes[i].parentNode.removeChild(nodes[i]); } catch (e) {}
      }
    } catch (e2) {}
  }

  function dedupeChrome() {
    keepFirst("header.cs-banner, header[data-c1-banner], .cs-top-chrome");
    keepFirst("nav.cs-door-rail, nav[data-c1-rail], .cs-bottom-nav");
    keepFirst("#cs-banner, [data-core-shell='banner']");
    keepFirst("[data-c1-permanent='1']");
  }

  function markShellCalm() {
    try {
      d.documentElement.setAttribute("data-clarity-shell", "1");
      d.documentElement.setAttribute("data-campus-calm", "1");
      d.body && d.body.setAttribute("data-campus-calm", "1");
    } catch (e) {}
  }

  function boot() {
    markShellCalm();
    dedupeChrome();
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", function () { setTimeout(boot, 0); });
  else setTimeout(boot, 0);
  d.addEventListener("clarity:tab-mounted", function () { setTimeout(dedupeChrome, 40); });
})(window, document);
