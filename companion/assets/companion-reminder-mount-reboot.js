/*! companion-reminder-mount-reboot.js · CALM · BUILD_SEAL NOISE-DIET-20261221 · not a fatwa */
(function(w,d){
  "use strict";
  if (w.__RM_SHELL_MOUNT_REBOOT_V1__) return;
  w.__RM_SHELL_MOUNT_REBOOT_V1__ = "CALM-20261221";
  var last = 0;
  function reboot(){
    var now = Date.now();
    if (now - last < 800) return;
    last = now;
    try {
      if (w.ClarityReminderPeakR3 && w.ClarityReminderPeakR3.boot) w.ClarityReminderPeakR3.boot();
      if (w.ClarityQuranPath && w.ClarityQuranPath.wire) w.ClarityQuranPath.wire();
      if (w.ClarityArkanIslam && w.ClarityArkanIslam.boot) w.ClarityArkanIslam.boot();
      if (w.ClarityPillarDeep && w.ClarityPillarDeep.boot) w.ClarityPillarDeep.boot();
    } catch(err) {}
  }
  d.addEventListener("clarity:tab-mounted", function(ev){
    try {
      var t = (ev && ev.detail && ev.detail.tab) || "";
      if (t && String(t).toLowerCase() !== "reminder") return;
    } catch(e) {}
    setTimeout(reboot, 120);
  });
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", function(){ setTimeout(reboot, 80); });
  else setTimeout(reboot, 80);
})(window, document);
