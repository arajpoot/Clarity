/*! companion-mount-paint-v1.js · SANDBOX-FIX-GREEN-20261229
 * After mount: call paint hooks only — does NOT re-dispatch clarity:tab-mounted
 * (re-dispatch caused recursive freeze). Educational only — not a fatwa.
 */
(function (w, d) {
  "use strict";
  if (w.__CLARITY_MOUNT_PAINT__ === "SANDBOX-FIX-GREEN-20261229") return;
  w.__CLARITY_MOUNT_PAINT__ = "SANDBOX-FIX-GREEN-20261229";

  var busy = false;
  function paintHooks() {
    if (busy) return;
    busy = true;
    try {
      if (w.ClarityCommandsWire && typeof w.ClarityCommandsWire.paint === "function") {
        w.ClarityCommandsWire.paint(false);
      }
    } catch (e) {}
    try {
      if (w.ClarityAsmaShell && typeof w.ClarityAsmaShell.boot === "function") {
        w.ClarityAsmaShell.boot();
      }
    } catch (e2) {}
    setTimeout(function () { busy = false; }, 40);
  }

  function schedule() {
    [0, 80, 200, 500, 1200].forEach(function (ms) {
      setTimeout(paintHooks, ms);
    });
  }

  d.addEventListener("clarity:tab-mounted", schedule);
  w.addEventListener("clarity:tab-mounted", schedule);

  var m = d.getElementById("cs-mount") || d.querySelector("[data-cs-mount]");
  if (m && m.getAttribute("data-mount-paint-mo") !== "1") {
    m.setAttribute("data-mount-paint-mo", "1");
    try {
      var mo = new MutationObserver(function () {
        if (d.getElementById("rp-cmd-ar") || d.getElementById("rp-commands")) {
          schedule();
        }
      });
      mo.observe(m, { childList: true, subtree: true });
      setTimeout(function () { try { mo.disconnect(); } catch (e) {} }, 15000);
    } catch (e) {}
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", schedule);
  else schedule();
})(window, document);
