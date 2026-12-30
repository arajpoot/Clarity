/*! companion-mount-paint-v1.js · CMD-SELECT-SLEEK-HERO-GREEN-20261229
 * Re-dispatch tab-mounted + call known paint hooks after mount settles
 */
(function (w, d) {
  "use strict";
  if (w.__CLARITY_MOUNT_PAINT__ === "CMD-SELECT-SLEEK-HERO-GREEN-20261229") return;
  w.__CLARITY_MOUNT_PAINT__ = "CMD-SELECT-SLEEK-HERO-GREEN-20261229";
  function fire() {
    try {
      var ev = new CustomEvent("clarity:tab-mounted", { bubbles: true, detail: { tab: "reminder" } });
      d.dispatchEvent(ev);
      w.dispatchEvent(ev);
    } catch (e) {}
    try {
      if (w.ClarityCommandsWire && w.ClarityCommandsWire.paint) w.ClarityCommandsWire.paint(false);
    } catch (e2) {}
  }
  function schedule() {
    [0, 100, 300, 800, 1600].forEach(function (ms) { setTimeout(fire, ms); });
  }
  d.addEventListener("clarity:tab-mounted", function () { setTimeout(fire, 60); });
  var m = d.getElementById("cs-mount");
  if (m) {
    try {
      var mo = new MutationObserver(function () {
        if (d.getElementById("rp-cmd-ar") || d.getElementById("rp-commands")) {
          schedule();
        }
      });
      mo.observe(m, { childList: true, subtree: true });
      setTimeout(function () { try { mo.disconnect(); } catch (e) {} }, 25000);
    } catch (e) {}
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", schedule);
  else schedule();
})(window, document);
