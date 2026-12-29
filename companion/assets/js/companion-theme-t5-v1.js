/*! companion-theme-t5-v1.js · T5
 * 1) Port center polish already in CSS
 * 2) Visual matrix reporter (optional data-cu-matrix=1 on html)
 * 3) Soft NurOS: mark section heads; does not strip text
 * Educational only — not a fatwa
 */
(function (g, d) {
  "use strict";
  if (g.__CU_THEME_T5_V1__) return;
  g.__CU_THEME_T5_V1__ = true;

  function matrix() {
    if (!d.documentElement || d.documentElement.getAttribute("data-cu-matrix") !== "1") return;
    if (d.getElementById("cu-theme-matrix")) return;
    var tab = (d.body && d.body.getAttribute("data-cs-tab")) || "?";
    var theme = d.documentElement.getAttribute("data-theme") || "system";
    var el = d.createElement("div");
    el.id = "cu-theme-matrix";
    el.textContent =
      "Theme matrix · tab=" +
      tab +
      " · mode=" +
      theme +
      " · tokens=" +
      (g.getComputedStyle && d.documentElement
        ? g.getComputedStyle(d.documentElement).getPropertyValue("--cs-gold").trim() || "on"
        : "n/a");
    var edu = d.getElementById("cu-companion-edu-plaque");
    if (edu && edu.parentNode) edu.parentNode.insertBefore(el, edu.nextSibling);
    else if (d.body) d.body.appendChild(el);
  }

  function markHeads() {
    /* Non-destructive: add data-cu-head for future NurOS mapping */
    var roots = d.querySelectorAll("#cs-mount h2, #room-content h2, main h2, [data-tab-owned] h2");
    roots.forEach(function (h) {
      if (!h.getAttribute("data-cu-head")) h.setAttribute("data-cu-head", "1");
    });
  }

  function boot() {
    matrix();
    markHeads();
    setTimeout(matrix, 500);
    setTimeout(markHeads, 500);
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  g.ClarityCompanionThemeT5 = { matrix: matrix, version: "20261228T5" };
})(typeof window !== "undefined" ? window : this, document);
