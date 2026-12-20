/*! companion-reminder-boot.js · Reminder L2 extract · educational only — not a fatwa */
/*! Reminder boot · mount-safe re-paint · educational only — not a fatwa */
(function(w,d){
  "use strict";
  w.__RP_REMINDER_BOOT_V1__ = "/*retired*/";

  function safe(fn){ try { fn(); } catch(e) { try { console.warn("[reminder-boot]", e); } catch(_){} } }

  function forceVisible(root){
    root = root || d.getElementById("cs-mount") || d;
    var sel = [
      "#rp-root", "#rp-map", "#rp-commands", "#rp-names", "#rp-samina", "#rp-spark",
      "#rp-pname", "#rp-verse", "#tafseer-studio-card", "#rp-char", "#rp-deepen",
      "#fiqh-quiz-card", ".cs-foundation-hero", ".cs-deep-shelf", "[data-cs-tab-body]"
    ];
    sel.forEach(function(s){
      root.querySelectorAll(s).forEach(function(el){
        el.style.removeProperty("display");
        el.style.setProperty("display", "block", "important");
        el.style.setProperty("visibility", "visible", "important");
        el.style.setProperty("opacity", "1", "important");
        el.removeAttribute("hidden");
        el.classList.remove("cpp-path-hidden");
      });
    });
    /* primary cards with data-path-min seeker always show */
    root.querySelectorAll("[data-path-min='seeker'], [data-path-min=seeker]").forEach(function(el){
      el.style.setProperty("display", "block", "important");
      el.style.setProperty("visibility", "visible", "important");
      el.removeAttribute("hidden");
    });
  }

  function paintAll(){
    forceVisible();
    safe(function(){ if (typeof w.paintSeerah === "function") w.paintSeerah(); });
    safe(function(){ if (typeof w.paintProphet === "function") w.paintProphet(); });
    safe(function(){ if (typeof w.paintPName === "function") w.paintPName(); });
    safe(function(){ if (typeof w.paintNames === "function") w.paintNames(); });
    safe(function(){ if (typeof w.paintName === "function") w.paintName(); });
    safe(function(){ if (typeof w.paintSpark === "function") w.paintSpark(); });
    safe(function(){ if (typeof w.paintVerse === "function") w.paintVerse(); });
    safe(function(){ if (typeof w.paintSamina === "function") w.paintSamina(); });
    safe(function(){
      if (w.ClarityReminderPeakR3) {
        if (typeof w.ClarityReminderPeakR3.boot === "function") w.ClarityReminderPeakR3.boot();
        else if (typeof w.ClarityReminderPeakR3.paintAll === "function") w.ClarityReminderPeakR3.paintAll();
      }
    });
    safe(function(){
      if (w.ClarityPathVisibility && typeof w.ClarityPathVisibility.apply === "function") {
        w.ClarityPathVisibility.apply();
      }
    });
    /* after path apply, force seeker-level content visible again (path vis may hide) */
    setTimeout(forceVisible, 30);
    setTimeout(forceVisible, 120);
  }

  function boot(){
    paintAll();
    setTimeout(paintAll, 50);
    setTimeout(paintAll, 200);
    setTimeout(paintAll, 600);
  }

  d.addEventListener("clarity:tab-mounted", function(){
    setTimeout(boot, 20);
  });
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
})(window, document);
