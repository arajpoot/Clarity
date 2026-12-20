/*! companion-reminder-click-fortify.js · Reminder L2 extract · educational only — not a fatwa */
/*! Reminder click fortify · dead pills · GOV-ENG-OWN-1 · educational only — not a fatwa
 * Re-binds [data-rp] and external .rp-btn links under #rp-root when peak root() misses after shell mount.
 */
(function(w,d){
  "use strict";
  if (w.__RM_CLICK_FORTIFY_V1__) return;
  w.__RM_CLICK_FORTIFY_V1__ = true;

  function root(){
    return d.getElementById("rp-root") ||
      d.querySelector("[data-tab-owned='reminder']") ||
      d.querySelector("#cs-mount #reminder-main") ||
      d.getElementById("reminder-main");
  }

  function handleRp(action){
    action = String(action || "");
    try {
      if (w.ClarityReminderPeakR3 && typeof w.ClarityReminderPeakR3.handleAction === "function") {
        w.ClarityReminderPeakR3.handleAction(action);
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

    /* External / in-app links styled as pills — never block */
    var a = t.closest("a[href]");
    if (a && r.contains(a)) {
      var href = a.getAttribute("href") || "";
      if (href && href.charAt(0) !== "#" && href.indexOf("javascript:") !== 0) {
        /* allow default; stop other capture preventers on this target only if needed */
        return;
      }
    }

    var b = t.closest("[data-rp]");
    if (!b || !r.contains(b)) return;
    var act = b.getAttribute("data-rp");
    if (!act) return;
    ev.preventDefault();
    /* allow direct cmd handlers */
    if (!handleRp(act)) {
      /* soft fallback for cmd family if peak not ready */
      try {
        if (act === "cmd-next" || act === "cmd-prev" || act === "cmd-fetch") {
          var sel = d.getElementById("rp-cmd-lib-dd-sel");
          if (sel && sel.options && sel.options.length) {
            var i = parseInt(sel.value || "0", 10) || 0;
            if (act === "cmd-next") i = Math.min(i + 1, sel.options.length - 1);
            if (act === "cmd-prev") i = Math.max(i - 1, 0);
            sel.value = String(i);
            var ev2 = d.createEvent ? null : null;
            try { sel.dispatchEvent(new Event("change", { bubbles: true })); } catch (e2) {}
          }
        }
      } catch (e3) {}
    }
  }

  /* Bubble phase backup (peak uses capture; shell may steal) */
  d.addEventListener("click", onClick, false);

  function ensurePeakBoot(){
    try {
      if (w.ClarityReminderPeakR3 && w.ClarityReminderPeakR3.boot) w.ClarityReminderPeakR3.boot();
    } catch (e) {}
  }

  d.addEventListener("clarity:tab-mounted", function(ev){
    try {
      var tab = (ev && ev.detail && ev.detail.tab) || "";
      if (tab && String(tab).toLowerCase() !== "reminder") return;
    } catch (e) {}
    setTimeout(ensurePeakBoot, 50);
    setTimeout(ensurePeakBoot, 400);
  });
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", function(){ setTimeout(ensurePeakBoot, 100); });
  else setTimeout(ensurePeakBoot, 100);
})(window, document);
