/*! companion-reminder-peak-rewire · QUIET · BUILD_SEAL VERSE · educational only — not a fatwa
 * Former version called Peak.boot/paintAll on many timers → section noise.
 * Now: single optional boot if peak missing state; never paintAll storm.
 */
(function(w,d){
  "use strict";
  if (w.__RM_PEAK_REWIRE_QUIET__) return;
  w.__RM_PEAK_REWIRE_QUIET__ = "20261220";
  function once(){
    if (w.__RM_PEAK_REWIRE_DID__) return;
    w.__RM_PEAK_REWIRE_DID__ = true;
    try {
      var p = w.ClarityReminderPeakR3;
      if (!p) return;
      if (typeof p.buildVerseLib === "function") p.buildVerseLib();
      /* do not paintAll — too noisy; section wires own paint */
    } catch (e) {}
  }
  d.addEventListener("clarity:tab-mounted", function(ev){
    var t=""; try{ t=String((ev.detail&&ev.detail.tab)||"").toLowerCase(); }catch(e){}
    if (t && t !== "reminder") return;
    setTimeout(once, 220);
  });
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", function(){ setTimeout(once, 100); });
  else setTimeout(once, 100);
})(window, document);
