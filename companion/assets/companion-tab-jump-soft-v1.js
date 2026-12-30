/*! companion-tab-jump-soft-v1.js · VERSE-JUMP-SOFT-GREEN-20261229
 * Soft tab-jump calm: toggle scroll-behavior only. Does NOT patch scrollIntoView.
 * Educational only — not a fatwa
 */
(function (w, d) {
  "use strict";
  if (w.__CLARITY_JUMP_SOFT__ === "VERSE-JUMP-SOFT-GREEN-20261229") return;
  w.__CLARITY_JUMP_SOFT__ = "VERSE-JUMP-SOFT-GREEN-20261229";

  function softAuto() {
    try {
      d.documentElement.style.scrollBehavior = "auto";
    } catch (e) {}
  }
  function softRestore() {
    try {
      d.documentElement.style.scrollBehavior = "";
    } catch (e) {}
  }

  d.addEventListener("click", function (e) {
    var t = e.target && e.target.closest && e.target.closest(
      "[data-rail-tab], .cs-door, .cs-door-btn, a[data-room-link], .cs-path-tile"
    );
    if (!t) return;
    softAuto();
    setTimeout(softRestore, 200);
    setTimeout(softRestore, 500);
  }, true);

  d.addEventListener("clarity:tab-mounted", function () {
    softAuto();
    setTimeout(softRestore, 300);
  });
})(window, document);
