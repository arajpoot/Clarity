/*! companion-tab-theme-hard-v1.js · T2
 * Ensures data-cs-tab / data-tab on body+html after shell mounts
 * Works with hash, path /tabs/, data-clarity-tab, MutationObserver
 * Does not own curriculum engines · M1 isolation
 */
(function (g, d) {
  "use strict";
  if (g.__CU_TAB_THEME_HARD_V1__) return;
  g.__CU_TAB_THEME_HARD_V1__ = true;

  var TABS = {
    reminder: 1,
    reality: 1,
    reflection: 1,
    action: 1,
    notes: 1,
    about: 1
  };

  function fromPath() {
    var p = (g.location && g.location.pathname) || "";
    var m = p.match(/\/tabs\/([a-z]+)/i);
    if (m && TABS[m[1].toLowerCase()]) return m[1].toLowerCase();
    return null;
  }
  function fromHash() {
    var h = ((g.location && g.location.hash) || "").replace(/^#/, "").toLowerCase();
    if (TABS[h]) return h;
    return null;
  }
  function fromDom() {
    var el =
      d.querySelector("[data-clarity-tab]") ||
      d.querySelector("[data-tab-owned]") ||
      d.querySelector("[data-self-contained]");
    if (!el) return null;
    var t =
      el.getAttribute("data-clarity-tab") ||
      el.getAttribute("data-tab-owned") ||
      el.getAttribute("data-self-contained");
    if (t) {
      t = String(t).toLowerCase().split(/\s|,/)[0];
      if (TABS[t]) return t;
    }
    return null;
  }
  function fromShell() {
    try {
      if (g.ClarityShell && g.ClarityShell.activeTab) {
        var t = String(g.ClarityShell.activeTab).toLowerCase();
        if (TABS[t]) return t;
      }
    } catch (e) {}
    return null;
  }

  function apply(t) {
    t = t || fromPath() || fromHash() || fromDom() || fromShell() || "reminder";
    if (!TABS[t]) t = "reminder";
    if (d.body) d.body.setAttribute("data-cs-tab", t);
    if (d.documentElement) d.documentElement.setAttribute("data-tab", t);
    if (d.documentElement) d.documentElement.setAttribute("data-cs-tab", t);
    return t;
  }

  function boot() {
    apply();
    g.addEventListener("hashchange", function () {
      apply();
    });
    g.addEventListener("popstate", function () {
      apply();
    });
    g.addEventListener("clarity:tab-mounted", function (ev) {
      var t = ev && ev.detail && (ev.detail.tab || ev.detail.id);
      apply(t || null);
    });
    g.addEventListener("clarity:tabchange", function (ev) {
      var t = ev && ev.detail && (ev.detail.tab || ev.detail.id);
      apply(t || null);
    });
    /* Shell often swaps #cs-mount / tab body without full navigation */
    var obs = new MutationObserver(function () {
      apply();
    });
    function observe() {
      var mount =
        d.getElementById("cs-mount") ||
        d.getElementById("room-content") ||
        d.querySelector("[data-tab-owned]") ||
        d.body;
      if (mount) {
        obs.observe(mount, {
          childList: true,
          subtree: true,
          attributes: true,
          attributeFilter: ["data-clarity-tab", "data-tab-owned", "data-self-contained", "class", "id"]
        });
      }
      if (d.body) {
        obs.observe(d.body, { attributes: true, attributeFilter: ["class"] });
      }
    }
    if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", observe);
    else observe();
    /* delayed passes for async mount */
    setTimeout(apply, 50);
    setTimeout(apply, 300);
    setTimeout(apply, 1000);
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();

  g.ClarityTabThemeHard = { apply: apply, version: "20261228T2" };
})(typeof window !== "undefined" ? window : this, document);
