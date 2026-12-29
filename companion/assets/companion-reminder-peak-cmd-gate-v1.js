/*! companion-reminder-peak-cmd-gate-v1.js · SEC02-XWIRE-20261228
 * After peak loads: cmd-* clicks inside #rp-commands are ignored by peak
 * (Commands island already stopImmediate; this is belt-and-braces)
 */
(function (w, d) {
  "use strict";
  if (w.__RM_PEAK_CMD_GATE_V1__) return;
  w.__RM_PEAK_CMD_GATE_V1__ = "SEC02-XWIRE-20261228";

  function patch() {
    var P = w.ClarityReminderPeakR3;
    if (!P || typeof P.handleAction !== "function") return false;
    if (P.__cmdGated) return true;
    var orig = P.handleAction.bind(P);
    P.handleAction = function (a) {
      a = String(a || "");
      if (a.indexOf("cmd-") === 0 && w.ClarityReminderCommands && w.ClarityReminderCommands.owns) {
        /* Commands island owns — no double paint */
        return;
      }
      return orig(a);
    };
    P.__cmdGated = true;
    return true;
  }

  function boot() {
    if (patch()) return;
    setTimeout(patch, 100);
    setTimeout(patch, 500);
    setTimeout(patch, 1500);
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  d.addEventListener("clarity:tab-mounted", function () { setTimeout(boot, 80); });
})(window, document);
