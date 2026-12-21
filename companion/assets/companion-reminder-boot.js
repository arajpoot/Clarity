/*! companion-reminder-boot.js · CALM · BUILD_SEAL NOISE-DIET-20261221 · not a fatwa */
(function(w,d){
  "use strict";
  if (w.__RP_REMINDER_BOOT_CALM__) return;
  w.__RP_REMINDER_BOOT_CALM__ = "20261221";
  var last = 0;
  function safe(fn){ try { fn(); } catch(e) {} }
  function forceVisible(){
    var root = d.getElementById("cs-mount") || d;
    var sel = [
      "#rp-root", "#rp-quran-path", "#rp-commands", "#rp-names", "#rp-arkan-islam",
      "#rp-pillar-deep", "#rp-spark", "#tafseer-studio-card", "#fiqh-quiz-card"
    ];
    sel.forEach(function(s){
      root.querySelectorAll(s).forEach(function(el){
        el.style.removeProperty("display");
        el.removeAttribute("hidden");
        el.classList.remove("cpp-path-hidden");
      });
    });
  }
  function paintOnce(){
    var now = Date.now();
    if (now - last < 1000) return;
    last = now;
    forceVisible();
    safe(function(){
      if (w.ClarityReminderPeakR3 && w.ClarityReminderPeakR3.paintAll)
        w.ClarityReminderPeakR3.paintAll();
    });
  }
  d.addEventListener("clarity:tab-mounted", function(ev){
    var t=""; try{ t=String((ev.detail&&ev.detail.tab)||"").toLowerCase(); }catch(e){}
    if (t && t !== "reminder") return;
    setTimeout(paintOnce, 150);
  });
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", function(){ setTimeout(paintOnce, 100); });
  else setTimeout(paintOnce, 100);
})(window, document);
