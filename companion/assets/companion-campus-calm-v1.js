/*! companion-campus-calm-v1 · chrome dedupe only · NO MO patch · educational only — not a fatwa
 * 20261224: MO guard caused blank Reminder until refresh (path-vis + shell reattach never fired).
 */
(function (w, d) {
  "use strict";
  if (w.__COMPANION_CAMPUS_CALM_V1__ === "20261224") return;
  w.__COMPANION_CAMPUS_CALM_V1__ = "20261224";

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
  }

  function mark() {
    try {
      d.documentElement.setAttribute("data-clarity-shell", "1");
      d.documentElement.setAttribute("data-campus-calm", "1");
    } catch (e) {}
  }

  function forceMountVisible() {
    var mount = d.getElementById("cs-mount");
    if (!mount) return;
    try {
      mount.style.removeProperty("display");
      mount.style.removeProperty("height");
      mount.style.removeProperty("min-height");
      mount.removeAttribute("hidden");
      mount.querySelectorAll("section, .cs-plaque, [data-path-min], [id^='rp-']").forEach(function (el) {
        /* Do not fight intentional path soft-hide when locked; only clear stuck paint */
        if (el.getAttribute("data-force-hide") === "1" && el.classList.contains("is-path-soft")) return;
        el.style.removeProperty("display");
        if (el.getAttribute("hidden") === "" && el.getAttribute("data-path-visible") !== "0") {
          el.removeAttribute("hidden");
        }
      });
    } catch (e) {}
  }

  function afterMount() {
    forceMountVisible();
    try {
      if (w.ClarityPathVisibility && typeof w.ClarityPathVisibility.apply === "function") {
        w.ClarityPathVisibility.apply();
      }
    } catch (e2) {}
    forceMountVisible();
  }

  mark();
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", function () { setTimeout(dedupeChrome, 0); });
  else setTimeout(dedupeChrome, 0);

  d.addEventListener("clarity:tab-mounted", function () {
    setTimeout(dedupeChrome, 30);
    setTimeout(afterMount, 50);
    setTimeout(afterMount, 250);
  });
})(window, document);
