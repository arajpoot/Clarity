/*! companion-phase-d-craft-isolation-v1 · SOS soft
 * Block /craft/ script tags via MutationObserver only — no prototype patch
 * Companion only · does not break appendChild · Craft room untouched
 */
(function (w, d) {
  "use strict";
  if (w.__CLARITY_PHASE_D_CRAFT__) return;
  w.__CLARITY_PHASE_D_CRAFT__ = "soft-20261201";
  function roomOk() {
    try {
      var p = (w.location && w.location.pathname) || "";
      if (p.indexOf("/craft") === 0) return false;
      if (p.indexOf("/campus") === 0 || p.indexOf("/amana") === 0 || p.indexOf("/daily") === 0) return false;
      return p.indexOf("/companion") === 0;
    } catch (e) { return false; }
  }
  if (!roomOk()) return;
  w.__CLARITY_CRAFT_ON_COMPANION__ = "isolated-soft";

  function neutralize(script) {
    try {
      var src = script.src || script.getAttribute("src") || "";
      if (!src || src.indexOf("/craft/") < 0) return;
      script.setAttribute("data-craft-blocked", "1");
      script.type = "text/plain";
      script.removeAttribute("src");
    } catch (e) {}
  }

  function scan(root) {
    try {
      (root || d).querySelectorAll("script[src*='/craft/']").forEach(neutralize);
    } catch (e) {}
  }

  if (w.MutationObserver) {
    var mo = new MutationObserver(function (muts) {
      muts.forEach(function (m) {
        m.addedNodes && m.addedNodes.forEach(function (n) {
          if (n && n.tagName === "SCRIPT") neutralize(n);
          else if (n && n.querySelectorAll) scan(n);
        });
      });
    });
    mo.observe(d.documentElement, { childList: true, subtree: true });
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", function () { scan(d); });
  else scan(d);

  ["craftTajweedBoot", "craftCalligBoot", "craftOpenStudio"].forEach(function (name) {
    if (typeof w[name] !== "function") {
      w[name] = function () { return null; };
    }
  });
  w.ClarityPhaseD = { version: "1.0.1-soft", mode: "isolated-soft" };
})(window, document);
