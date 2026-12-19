/*! companion-eng-own-guard-v1 · GOV-ENG-OWN-1 P1 complete · not a fatwa */
(function(w,d){
  "use strict";
  w.__COMPANION_ENG_OWN_GUARD_V1__ = "20261218P1C";
  w.ClarityShellPowers = w.ClarityShellPowers || {};
  w.ClarityShellPowers.shouldSkipNode = function(node){
    try {
      if (!node || !node.closest) return false;
      if (node.closest("[data-shell-hands-off='1'], [data-tab-owned='reminder'], #rp-root[data-tab-owned], [data-gov-eng='GOV-ENG-OWN-1']"))
        return true;
    } catch (e) {}
    return false;
  };
  /* Monkey-patch querySelectorAll used by generic engines when possible */
  try {
    var orig = w.CompanionTabEnginesPaint;
  } catch (e) {}
  /* On tab-mounted reminder, set flag so legacy tab-engines can no-op if they check it */
  d.addEventListener("clarity:tab-mounted", function(ev){
    try {
      var tab = (ev && ev.detail && ev.detail.tab) || "";
      if (String(tab).toLowerCase() === "reminder") {
        w.__REMINDER_TAB_OWNS_PLAQUES__ = true;
      }
    } catch (e) {}
  });
})(window, document);
