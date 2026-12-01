/*! companion-path-phase4-v1 · Phase 4
 * Path plaques only inside Companion. No welcome 4-track as home. Richness retained.
 */
(function (w, d) {
  "use strict";
  if (w.__CLARITY_PATH_PHASE4_V1__) return;
  w.__CLARITY_PATH_PHASE4_V1__ = true;
  function roomOk() {
    try {
      var p = (w.location && w.location.pathname) || "";
      return p.indexOf("/companion") === 0;
    } catch (e) { return false; }
  }
  if (!roomOk()) return;

  function apply() {
    try {
      d.documentElement.setAttribute("data-shell-mode", "companion");
      d.documentElement.setAttribute("data-clarity-room", "companion");
      w.__CLARITY_SKIP_DAY_LANDING__ = true;
      var ov = d.getElementById("clarity-welcome");
      if (ov) {
        ov.classList.remove("show");
        ov.setAttribute("aria-hidden", "true");
        ov.style.pointerEvents = "none";
      }
      /* Soft-emphasize path; never remove cards */
      d.querySelectorAll(".tab-panel, [data-rrra-hub]").forEach(function (panel) {
        panel.querySelectorAll(".card, .plaque, .path-tile, [data-path]").forEach(function (c) {
          c.style.visibility = "visible";
          c.removeAttribute("hidden");
        });
      });
    } catch (e) {}
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", apply);
  else apply();
  w.addEventListener("load", apply);
  d.addEventListener("clarity-core-ready", apply);
})(window, document);
