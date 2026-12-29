/*! companion-theme-mode-v1.js · GF2 no-duplicate pills
 * Binds existing top-bar Day/Night/System only — does NOT inject extra pills
 * Educational only — not a fatwa
 */
(function (g, d) {
  "use strict";
  if (g.__CU_THEME_MODE_V1__) {
    /* allow redefinition after cache — replace apply path */
  }
  g.__CU_THEME_MODE_V1__ = true;
  var KEY = "cu-companion-theme";

  function apply(mode) {
    mode = mode || "system";
    if (mode === "day") mode = "light";
    if (mode === "night") mode = "dark";
    if (mode === "auto") mode = "system";
    if (mode !== "light" && mode !== "dark" && mode !== "system") mode = "system";
    try {
      d.documentElement.setAttribute("data-theme", mode);
      if (d.body) d.body.setAttribute("data-theme", mode);
      localStorage.setItem(KEY, mode);
    } catch (e) {}
  }

  function read() {
    try {
      return localStorage.getItem(KEY) || "system";
    } catch (e) {
      return "system";
    }
  }

  function bind() {
    /* Remove any duplicate inject from older builds */
    var dup = d.getElementById("cu-companion-theme-pills");
    if (dup && dup.parentNode) dup.parentNode.removeChild(dup);
    /* Also remove pills stuck inside edu plaque area */
    d.querySelectorAll("#cu-companion-edu-plaque .cu-theme-pill, #cu-companion-edu-plaque [data-cu-theme]").forEach(function (n) {
      if (n.parentNode) n.parentNode.removeChild(n);
    });

    d.querySelectorAll("[data-cu-theme], [data-lab-theme], .cu-theme-pill, [data-theme-set], .lab-theme-pill").forEach(function (btn) {
      if (btn.__cuThemeBound) return;
      btn.__cuThemeBound = true;
      btn.addEventListener("click", function () {
        var m =
          btn.getAttribute("data-cu-theme") ||
          btn.getAttribute("data-lab-theme") ||
          btn.getAttribute("data-theme-set") ||
          (btn.textContent || "").trim().toLowerCase();
        apply(m);
      });
    });
  }

  function boot() {
    apply(read());
    bind();
    setTimeout(bind, 400);
    setTimeout(bind, 1200);
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  g.ClarityCompanionThemeMode = { apply: apply, version: "20261228GF2" };
})(typeof window !== "undefined" ? window : this, document);
