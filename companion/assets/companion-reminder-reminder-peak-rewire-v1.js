/*! peak-rewire · CALM · BUILD_SEAL NOISE-DIET-20261221 · not a fatwa */
(function(w,d){
  "use strict";
  if (w.__RM_PEAK_REWIRE_QUIET__) return;
  w.__RM_PEAK_REWIRE_QUIET__ = "20261221";
  var did = false;
  function once(){
    if (did) return;
    did = true;
    try {
      var p = w.ClarityReminderPeakR3;
      if (p && p.buildVerseLib) p.buildVerseLib();
      if (p && p.buildSamLib) p.buildSamLib();
    } catch (e) {}
  }
  d.addEventListener("clarity:tab-mounted", function(ev){
    var t=""; try{ t=String((ev.detail&&ev.detail.tab)||"").toLowerCase(); }catch(e){}
    if (t && t !== "reminder") return;
    setTimeout(once, 180);
  });
})(window, document);
