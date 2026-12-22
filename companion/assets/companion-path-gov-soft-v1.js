/*! companion-path-gov-soft-v1 · P4
 * Soft path emphasize: order/highlight only — do not hard-hide enrichment cards by default.
 * Wraps aggressive display:none on [data-arch-level] / path cards when possible.
 * Educational only — not a fatwa. Enrichment hold.
 */
(function (w, d) {
  "use strict";
  if (w.__CM_PATH_GOV_SOFT_V1__) return;
  w.__CM_PATH_GOV_SOFT_V1__ = true;

  function soften() {
    var nodes = d.querySelectorAll(
      "[data-arch-level], [data-path-card], .path-card, .cs-card, [data-cs-path-only]"
    );
    nodes.forEach(function (el) {
      if (el.getAttribute("data-gov-hide") === "intentional") return;
      /* restore cards hidden only by path filter, not user disclosure */
      if (el.style && el.style.display === "none" && el.getAttribute("data-path-hidden") === "1") {
        el.style.display = "";
        el.style.opacity = "0.92";
        el.setAttribute("data-path-soft", "1");
      }
      /* mark for CSS: dim instead of remove */
      if (el.hasAttribute("data-path-filtered")) {
        el.style.display = "";
        el.style.opacity = "0.55";
        el.setAttribute("data-path-soft", "1");
      }
    });
    d.documentElement.setAttribute("data-path-gov", "soft-v1");
  }

  var obs;
  function boot() {
    soften();
    try {
      obs = new MutationObserver(function () { soften(); });
      obs.observe(d.body, { attributes: true, subtree: true, attributeFilter: ["style", "class", "hidden"] });
    } catch (e) {}
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  w.addEventListener("load", function () { setTimeout(soften, 600); });
})(window, document);
