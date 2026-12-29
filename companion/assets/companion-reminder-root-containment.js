/*! companion-reminder-root-containment.js · SEC02-XWIRE-20261228
 * Narrowed: does NOT handle cmd-* (Commands island) or data-pillar (Arkan island)
 * Single capture listener; no dual bubble; no global pillar rebind
 * Educational only — not a fatwa
 */
(function (w, d) {
  "use strict";
  var VER = "SEC02-XWIRE-20261228";
  /* Allow upgrade over older containment */
  w.__RM_ROOT_CONTAINMENT_FIX_V1__ = VER;

  var OWNED_ELSEWHERE = {
    "cmd-prev": 1, "cmd-next": 1, "cmd-fetch": 1
  };

  function findRoot() {
    return d.getElementById("reminder-main")
      || d.querySelector("main.cs-tab-main, main[data-cs-tab-body], main")
      || d.getElementById("rp-root")
      || d.querySelector("[data-tab-owned='reminder']")
      || d.body;
  }

  function handle(act) {
    act = String(act || "");
    /* Commands owned exclusively by ClarityReminderCommands */
    if (OWNED_ELSEWHERE[act] || act.indexOf("cmd-") === 0) return false;
    try {
      if (w.ClarityReminderPeakR3 && typeof w.ClarityReminderPeakR3.handleAction === "function") {
        w.ClarityReminderPeakR3.handleAction(act);
        return true;
      }
    } catch (e) {}
    return false;
  }

  function onClick(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;

    /* Never intercept Commands island */
    if (t.closest("#rp-commands")) return;
    /* Never intercept Five Pillars island */
    if (t.closest("#rp-arkan-islam, #rp-pillar-deep")) return;
    /* Never intercept Tawḥīd desk */
    if (t.closest("#rp-tawheed-desk")) return;

    var b = t.closest("[data-rp]");
    if (!b) return;
    var act = b.getAttribute("data-rp");
    if (!act || OWNED_ELSEWHERE[act] || act.indexOf("cmd-") === 0) return;

    try {
      ev.preventDefault();
      /* do not stopImmediate — section owners may still need bubble; we only skip cmd/pillar */
    } catch (e) {}
    handle(act);
  }

  /* ONE capture listener only — was capture+bubble (noise) */
  if (!w.__RM_ROOT_XWIRE_ONE__) {
    w.__RM_ROOT_XWIRE_ONE__ = true;
    d.addEventListener("click", onClick, true);
  }

  function markScopes() {
    try {
      var cmd = d.getElementById("rp-commands");
      if (cmd) {
        cmd.setAttribute("data-shell-hands-off", "1");
        cmd.setAttribute("data-tab-owned", "reminder");
        cmd.setAttribute("data-island", "commands-sec02");
      }
      var arkan = d.getElementById("rp-arkan-islam");
      if (arkan) {
        arkan.setAttribute("data-shell-hands-off", "1");
        arkan.setAttribute("data-tab-owned", "reminder");
        arkan.setAttribute("data-island", "five-pillars-sec03");
      }
    } catch (e) {}
  }

  function boot() {
    markScopes();
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  d.addEventListener("clarity:tab-mounted", function () {
    setTimeout(boot, 40);
    setTimeout(boot, 200);
  });

  w.ClarityReminderRootFix = {
    boot: boot,
    handle: handle,
    findRoot: findRoot,
    version: VER,
    skips: ["cmd-*", "#rp-commands", "#rp-arkan-islam", "#rp-pillar-deep", "#rp-tawheed-desk"]
  };
})(window, document);
