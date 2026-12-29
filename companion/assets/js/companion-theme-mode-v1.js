/*! companion-theme-mode-v1.js · gap-fill G-THEME-PILLS
 * Writes data-theme=light|dark|system on html+body for companion-tokens-v1
 * Binds [data-cu-theme], [data-lab-theme], .cu-theme-pill, #cs-theme-* 
 * Educational only — not a fatwa
 */
(function (g, d) {
  "use strict";
  if (g.__CU_THEME_MODE_V1__) return;
  g.__CU_THEME_MODE_V1__ = true;
  var KEY = "cu-companion-theme";

  function apply(mode) {
    mode = mode || "system";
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
    d.querySelectorAll("[data-cu-theme], [data-lab-theme], .cu-theme-pill, [data-theme-set]").forEach(function (btn) {
      if (btn.__cuThemeBound) return;
      btn.__cuThemeBound = true;
      btn.addEventListener("click", function () {
        var m =
          btn.getAttribute("data-cu-theme") ||
          btn.getAttribute("data-lab-theme") ||
          btn.getAttribute("data-theme-set") ||
          (btn.textContent || "").trim().toLowerCase();
        if (m === "day") m = "light";
        if (m === "night") m = "dark";
        apply(m);
      });
    });
  }

  function ensurePills() {
    if (d.getElementById("cu-companion-theme-pills")) return;
    var nav = d.querySelector(".cs-room-nav") || d.querySelector("header") || null;
    var wrap = d.createElement("div");
    wrap.id = "cu-companion-theme-pills";
    wrap.setAttribute("role", "group");
    wrap.setAttribute("aria-label", "Display theme");
    wrap.style.cssText =
      "display:flex;flex-wrap:wrap;gap:0.3rem;justify-content:center;padding:0.25rem 0.5rem;";
    wrap.innerHTML =
      '<button type="button" class="cu-theme-pill" data-cu-theme="light" style="font-size:0.68rem;padding:0.2rem 0.5rem;border-radius:999px;border:1px solid rgba(201,162,39,.35);background:rgba(0,0,0,.2);color:inherit;cursor:pointer">Day</button>' +
      '<button type="button" class="cu-theme-pill" data-cu-theme="dark" style="font-size:0.68rem;padding:0.2rem 0.5rem;border-radius:999px;border:1px solid rgba(201,162,39,.35);background:rgba(0,0,0,.2);color:inherit;cursor:pointer">Night</button>' +
      '<button type="button" class="cu-theme-pill" data-cu-theme="system" style="font-size:0.68rem;padding:0.2rem 0.5rem;border-radius:999px;border:1px solid rgba(201,162,39,.35);background:rgba(0,0,0,.2);color:inherit;cursor:pointer">System</button>';
    if (nav && nav.parentNode) {
      if (nav.nextSibling) nav.parentNode.insertBefore(wrap, nav.nextSibling);
      else nav.parentNode.appendChild(wrap);
    } else if (d.body) {
      d.body.insertBefore(wrap, d.body.firstChild);
    }
    bind();
  }

  function boot() {
    apply(read());
    ensurePills();
    bind();
    setTimeout(bind, 400);
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  g.ClarityCompanionThemeMode = { apply: apply, version: "20261228GF1" };
})(typeof window !== "undefined" ? window : this, document);
