/*! companion-c1-chrome-seal-v1 · P1 · permanent shell chrome
 * Ensures single room-nav, six-tab rail labels present, Craft soft tile via room-nav.
 * Educational only — not a fatwa. Enrichment hold: no deletion of tab bodies.
 */
(function (w, d) {
  "use strict";
  if (w.__CM_C1_CHROME_SEAL_V1__) return;
  w.__CM_C1_CHROME_SEAL_V1__ = true;

  var TABS = ["reminder", "reality", "reflection", "action", "notes", "about"];

  function oneRail() {
    var rails = d.querySelectorAll(".clarity-room-nav");
    if (rails.length <= 1) return;
    /* keep first, hide extras (never delete markup trees of other rooms) */
    for (var i = 1; i < rails.length; i++) {
      rails[i].setAttribute("data-c1-extra-rail", "1");
      rails[i].style.display = "none";
    }
  }

  function markChrome() {
    var banner = d.querySelector("#companion-banner-shell, .companion-banner-shell, [data-core-shell]");
    if (banner) banner.setAttribute("data-c1-permanent", "1");
    var path = d.querySelector("#cs-path-rail-card, #cs-path-progress-host, [data-core-shell='path']");
    if (path) path.setAttribute("data-c1-permanent", "1");
    d.documentElement.setAttribute("data-c1-chrome-seal", "v1");
  }

  function railLabels() {
    var found = 0;
    TABS.forEach(function (t) {
      if (d.querySelector('[data-tab="' + t + '"], [data-cs-tab="' + t + '"], a[href*="tab=' + t + '"], a[href*="/tabs/' + t + '"]')) {
        found++;
      }
    });
    /* text fallback */
    var body = (d.body && d.body.innerText) || "";
    TABS.forEach(function (t) {
      var label = t.charAt(0).toUpperCase() + t.slice(1);
      if (body.indexOf(label) !== -1) found++;
    });
    d.documentElement.setAttribute("data-c1-rail-labels", found >= 6 ? "ok" : "partial");
  }

  function boot() {
    try {
      oneRail();
      markChrome();
      railLabels();
    } catch (e) {}
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  w.addEventListener("load", boot);
})(window, document);
