/*! companion-reminder-fetch-guard.js · Reminder L2 extract · educational only — not a fatwa */
/*! companion-reminder-fetch-guard-v1 · double-nuke polish emptyStates on Reminder
 * Companion only · educational only — not a fatwa
 */
(function (w, d) {
  "use strict";
  if (w.__REMINDER_FETCH_GUARD_V1H__) return;
  w.__REMINDER_FETCH_GUARD_V1H__ = true;

  function inReminder() {
    var r = d.getElementById("rp-root") || document.querySelector('[data-cs-mounted="reminder"]');
    return !!r;
  }

  function strip() {
    if (!inReminder()) return;
    var r = d.getElementById("rp-root") || document.querySelector('[data-cs-mounted="reminder"]');
    r.querySelectorAll(".cs-engine-empty, .cs-loading-soft").forEach(function (el) {
      try { el.remove(); } catch (e) {}
    });
    r.querySelectorAll("[data-cs-empty-bound]").forEach(function (el) {
      el.removeAttribute("data-cs-empty-bound");
    });
  }

  /** Patch polish emptyStates if present */
  function patchPolish() {
    try {
      /* Observe mount and strip after polish tick (40ms debounce in polish) */
      var mount = d.getElementById("cs-mount");
      if (!mount || mount.__rpGuardObs) return;
      mount.__rpGuardObs = true;
      var t = null;
      new MutationObserver(function () {
        if (t) clearTimeout(t);
        t = setTimeout(strip, 50);
        t = setTimeout(strip, 200);
      }).observe(mount, { childList: true, subtree: true });
    } catch (e) {}
  }

  function boot() {
    patchPolish();
    strip();
    setInterval(strip, 1000);
  }

  d.addEventListener("clarity:tab-mounted", function (ev) {
    try {
      if (ev && ev.detail && ev.detail.tab && String(ev.detail.tab).toLowerCase() === "reminder") {
        setTimeout(strip, 30);
        setTimeout(strip, 100);
        setTimeout(strip, 400);
      }
    } catch (e) {}
  });

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
})(window, document);
