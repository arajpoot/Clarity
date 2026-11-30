/*! companion-reminder-soak-v1 · force peak engine if fortify left dead scripts
 * Educational only — not a fatwa. Companion shell.
 */
(function (w, d) {
  "use strict";
  if (w.__REMINDER_SOAK_V1__) return;
  w.__REMINDER_SOAK_V1__ = true;

  var PEAK = "/companion/assets/companion-reminder-peak-r3.js?v=20261130R3I-soak";
  var GUARD = "/companion/assets/companion-reminder-fetch-guard-v1.js?v=20261130R3I-soak";
  var loading = false;

  function needPeak() {
    return !w.ClarityReminderPeakR3 || typeof w.ClarityReminderPeakR3.boot !== "function";
  }

  function loadScript(src) {
    return new Promise(function (resolve) {
      var s = d.createElement("script");
      s.src = src;
      s.async = false;
      s.onload = function () { resolve(true); };
      s.onerror = function () { resolve(false); };
      (d.body || d.documentElement).appendChild(s);
    });
  }

  function bootPeak() {
    try {
      if (w.ClarityReminderPeakR3 && typeof w.ClarityReminderPeakR3.boot === "function") {
        w.ClarityReminderPeakR3.boot();
        return true;
      }
    } catch (e) {}
    return false;
  }

  function soakReminder() {
    if (!needPeak()) {
      bootPeak();
      return Promise.resolve(true);
    }
    if (loading) return Promise.resolve(false);
    loading = true;
    return loadScript(PEAK)
      .then(function (ok) {
        return loadScript(GUARD).then(function () { return ok; });
      })
      .then(function () {
        loading = false;
        var n = 0;
        function tryBoot() {
          if (bootPeak() || n > 8) return;
          n++;
          setTimeout(tryBoot, 80 * n);
        }
        tryBoot();
        return true;
      });
  }

  d.addEventListener("clarity:tab-mounted", function (ev) {
    try {
      var tab = (ev && ev.detail && ev.detail.tab) || d.body.getAttribute("data-active-tab") || "";
      if (String(tab).toLowerCase() !== "reminder") return;
    } catch (e) {
      return;
    }
    setTimeout(soakReminder, 30);
    setTimeout(soakReminder, 200);
    setTimeout(soakReminder, 600);
  });

  /* also if already on reminder */
  function early() {
    var t = d.body && d.body.getAttribute("data-active-tab");
    if (t === "reminder" || (location.hash || "").toLowerCase().indexOf("reminder") >= 0) {
      soakReminder();
    }
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", early);
  else setTimeout(early, 100);

  w.ClarityReminderSoak = { soak: soakReminder };
})(window, document);
