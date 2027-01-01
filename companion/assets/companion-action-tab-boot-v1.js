/*! companion-action-tab-boot-v1 · COMPANION-ACTION-MOUNT-GREEN-20261231
 * Minimal deep-link boot for /companion/tabs/action/
 * Ensures Commanders desk + eng-own posture when shell is absent
 * Educational only — not a fatwa
 */
(function (w, d) {
  "use strict";
  if (w.__COMPANION_ACTION_TAB_BOOT__) return;
  w.__COMPANION_ACTION_TAB_BOOT__ = true;
  w.__CLARITY_ROOM__ = w.__CLARITY_ROOM__ || "companion";
  try {
    if (d.documentElement && !d.documentElement.getAttribute("data-clarity-room")) {
      d.documentElement.setAttribute("data-clarity-room", "companion");
    }
  } catch (e) {}

  function bootCommanders() {
    var root = d.querySelector('[data-engine="ClarityCommandersDesk"]');
    if (!root) return;
    // engine file may wire itself; ensure nav works if already present
    if (typeof w.ClarityCommandersDesk === "object" && typeof w.ClarityCommandersDesk.boot === "function") {
      try { w.ClarityCommandersDesk.boot(); } catch (err) {}
    }
  }

  function bootHep() {
    if (w.ClarityHereafterPath && typeof w.ClarityHereafterPath.boot === "function") {
      try { w.ClarityHereafterPath.boot(); } catch (err) {}
    }
  }

  function onReady(fn) {
    if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", fn);
    else fn();
  }

  onReady(function () {
    bootCommanders();
    bootHep();
  });
})(window, document);
