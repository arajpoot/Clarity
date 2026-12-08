/*! companion-tabs-calm-v1 · calm mount for every Companion door
 * - Do not replace healthy tab bodies with soft-reset plaques
 * - Clear fault nodes when real content is present
 * - Soft status line only · educational only — not a fatwa
 */
(function (w, d) {
  "use strict";
  function roomOk() {
    try {
      var p = (w.location && w.location.pathname) || "";
      return p.indexOf("/companion") === 0 || d.documentElement.getAttribute("data-clarity-room") === "companion";
    } catch (e) {
      return false;
    }
  }
  if (!roomOk()) return;
  if (w.__COMPANION_TABS_CALM_V1__) return;
  w.__COMPANION_TABS_CALM_V1__ = "20261208CALM1";

  var TABS = ["reminder", "reality", "reflection", "action", "notes", "about"];

  function mount() {
    return d.getElementById("cs-mount");
  }

  function hasHealthyBody(root) {
    if (!root) return false;
    try {
      if (root.querySelector("[data-cs-fault]") && root.innerHTML.length < 500) return false;
      return !!(
        root.querySelector("[data-cs-tab-body]") ||
        root.querySelector("[data-cs-mounted]") ||
        root.querySelector("#rp-root") ||
        root.querySelector(".cs-foundation-hero") ||
        root.querySelector(".cs-rich-tab") ||
        root.querySelector("article") ||
        (root.innerHTML && root.innerHTML.length > 600)
      );
    } catch (e) {
      return false;
    }
  }

  function stripFaultIfHealthy() {
    var m = mount();
    if (!m || !hasHealthyBody(m)) return;
    m.querySelectorAll("[data-cs-fault], .cs-tab-fault").forEach(function (el) {
      try {
        el.parentNode && el.parentNode.removeChild(el);
      } catch (e) {}
    });
  }

  function softStatus(msg) {
    var el = d.getElementById("cs-mount-status");
    if (el) el.textContent = msg || "";
  }

  d.addEventListener("clarity:tab-mounted", function (ev) {
    var tab = (ev && ev.detail && ev.detail.tab) || d.body.getAttribute("data-active-tab") || "";
    tab = String(tab || "").toLowerCase();
    softStatus("");
    setTimeout(stripFaultIfHealthy, 40);
    setTimeout(stripFaultIfHealthy, 300);
    setTimeout(stripFaultIfHealthy, 1200);
    if (TABS.indexOf(tab) >= 0) {
      try {
        d.body.setAttribute("data-calm-tab", tab);
      } catch (e) {}
    }
  });

  /* Gentle watch: recover from plaque-over-content races */
  setInterval(function () {
    try {
      stripFaultIfHealthy();
    } catch (e) {}
  }, 2800);

  /* Expose for Retry */
  w.ClarityTabsCalm = {
    stripFaultIfHealthy: stripFaultIfHealthy,
    hasHealthyBody: hasHealthyBody,
    version: "20261208CALM1"
  };
})(window, document);
