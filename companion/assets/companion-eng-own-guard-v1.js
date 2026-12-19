/*! companion-eng-own-guard-v1 · GOV-ENG-OWN-1 · shell skips tab-owned roots · not a fatwa */
(function(w,d){
  "use strict";
  if (w.__COMPANION_ENG_OWN_GUARD_V1__) return;
  w.__COMPANION_ENG_OWN_GUARD_V1__ = true;
  w.ClarityShellPowers = w.ClarityShellPowers || {};
  w.ClarityShellPowers.shouldSkipNode = function(node){
    try {
      if (!node || !node.closest) return false;
      if (node.closest("[data-shell-hands-off='1'], [data-tab-owned], #rp-root[data-tab-owned]")) return true;
    } catch (e) {}
    return false;
  };
  /* Soft patch: if tab-engines exposes paint hooks later, they should consult shouldSkipNode */
})(window, document);
