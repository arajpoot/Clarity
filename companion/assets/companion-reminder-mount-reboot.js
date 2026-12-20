/*! companion-reminder-mount-reboot.js · Reminder L2 extract · educational only — not a fatwa */
/*! Reminder · re-bind after shell mount · educational only — not a fatwa */
(function(w,d){
  "use strict";
  if (w.__RM_SHELL_MOUNT_REBOOT_V1__) return;
  w.__RM_SHELL_MOUNT_REBOOT_V1__ = true;
  function reboot(){
    try { d.documentElement.removeAttribute("data-rp-doc-bound-r3l"); } catch(e){}
    try {
      if (w.ClarityReminderPeakR3 && w.ClarityReminderPeakR3.boot) w.ClarityReminderPeakR3.boot();
      if (w.ClarityReminderCommands && w.ClarityReminderCommands.boot) {
        var sec = d.getElementById("rp-commands");
        if (sec) sec.removeAttribute("data-cmd-direct");
        w.ClarityReminderCommands.boot();
      }
      if (w.ClarityReminderAllPills && w.ClarityReminderAllPills.boot) {
        var r = d.getElementById("reminder-main") || d.getElementById("rp-root");
        if (r) r.removeAttribute("data-all-pills");
        w.ClarityReminderAllPills.boot();
      }
      if (w.ClarityTafseerSelf && w.ClarityTafseerSelf.boot) {
        var c = d.getElementById("tafseer-studio-card");
        if (c) c.removeAttribute("data-ts-self");
        w.ClarityTafseerSelf.boot();
      }
      if (w.ClarityReminderRootFix && w.ClarityReminderRootFix.boot) w.ClarityReminderRootFix.boot();
    } catch(err) {}
  }
  d.addEventListener("clarity:tab-mounted", function(ev){
    try {
      var t = (ev && ev.detail && ev.detail.tab) || "";
      if (t && String(t).toLowerCase() !== "reminder") return;
    } catch(e) {}
    setTimeout(reboot, 40);
    setTimeout(reboot, 250);
    setTimeout(reboot, 700);
  });
  /* standalone */
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", function(){ setTimeout(reboot, 50); });
  else setTimeout(reboot, 50);
})(window, document);
