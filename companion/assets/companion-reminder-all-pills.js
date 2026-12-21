/*! companion-reminder-all-pills.js · CALM · BUILD_SEAL PNAME-NOISE-ROOT-20261221 · not a fatwa
 * Root cause fixed: triple boot + peakBoot + no stopImmediate → double paint with section wires.
 * Section owners (pname, verse, sam, asma, quran-path) handle their own pills.
 */
(function(w,d){
  "use strict";
  if (w.__RM_ALL_PILLS_DIRECT_V1__ === "CALM-20261221") return;
  w.__RM_ALL_PILLS_DIRECT_V1__ = "CALM-20261221";

  var OWNED = {
    "pname-next": 1, "pname-prev": 1,
    "verse-next": 1, "verse-fetch": 1,
    "sam-next": 1, "sam-fetch": 1,
    "name-next": 1, "name-prev": 1, "name-rand": 1
  };

  function root(){
    return d.getElementById("rp-root") ||
      d.getElementById("reminder-main") ||
      d.querySelector("article[data-cs-tab-body]") ||
      d.querySelector('[data-cs-mounted="reminder"]');
  }

  function peakAction(act){
    act = String(act || "");
    /* Prefer section owners */
    try {
      if (OWNED[act]) {
        if (act.indexOf("pname-") === 0 && w.ClarityPNameSection && w.ClarityPNameSection.act)
          return !!w.ClarityPNameSection.act(act);
        if ((act.indexOf("verse-") === 0 || act.indexOf("sam-") === 0) && w.ClarityQuranPath && w.ClarityQuranPath.act)
          return !!w.ClarityQuranPath.act(act);
        if (act.indexOf("name-") === 0 && (w.ClarityAsmaShell || w.ClarityAsmaEnrich))
          return true; /* owned — do not double */
      }
      if (w.ClarityReminderPeakR3 && typeof w.ClarityReminderPeakR3.handleAction === "function") {
        w.ClarityReminderPeakR3.handleAction(act);
        return true;
      }
    } catch (e) {}
    return false;
  }

  function onClick(ev){
    var t = ev.target;
    if (!t || !t.closest) return;
    var r = root();
    if (!r) return;
    var a = t.closest("a[href]");
    if (a && r.contains(a)) {
      var href = a.getAttribute("href") || "";
      if (href && href.charAt(0) !== "#" && href.indexOf("javascript:") !== 0) return;
    }
    var b = t.closest("[data-rp]");
    if (!b || !r.contains(b)) return;
    var act = b.getAttribute("data-rp");
    if (!act) return;
    /* Let capture-phase section wires win; only handle bubble leftovers */
    if (OWNED[act] && (w.ClarityPNameSection || w.ClarityQuranPath || w.ClarityAsmaShell)) {
      return;
    }
    try {
      ev.preventDefault();
      if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
      else ev.stopPropagation();
    } catch (e0) {}
    peakAction(act);
  }

  var wired = false;
  function wire(){
    var r = root();
    if (!r || wired) return !!r;
    wired = true;
    r.addEventListener("click", onClick, false);
    return true;
  }

  function boot(){
    if (wire()) return;
    setTimeout(wire, 100);
  }

  w.ClarityReminderAllPills = { boot: boot, wire: wire, peakAction: peakAction };

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  d.addEventListener("clarity:tab-mounted", function(ev){
    try {
      var t = (ev && ev.detail && ev.detail.tab) || "";
      if (t && String(t).toLowerCase() !== "reminder") return;
    } catch (e) {}
    wired = false;
    setTimeout(wire, 120);
  });
})(window, document);
