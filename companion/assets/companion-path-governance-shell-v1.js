/*! companion-path-governance-shell-v1 · path-soft honest
 * Does NOT force-display path-gated plaques (avoids war with ClarityPathVisibility).
 * Educational only — not a fatwa · not a grade of īmān
 */
(function (w, d) {
  "use strict";
  if (w.__COMPANION_PATH_GOV_SHELL_V1__ === "20261201SOFT") return;
  w.__COMPANION_PATH_GOV_SHELL_V1__ = "20261201SOFT";

  function norm(g) {
    g = String(g || "seeker").toLowerCase().replace(/\s+/g, "_");
    if (g === "daily" || g === "daily_muslim") return "practicing";
    if (g === "new" || g === "newmuslim") return "new_muslim";
    return g;
  }
  function gate() {
    try {
      var b = d.querySelector("[data-cs-path].is-active,button[data-cs-path].active");
      if (b) return norm(b.getAttribute("data-cs-path"));
    } catch (e) {}
    try {
      var raw = localStorage.getItem("clarity_path_v1");
      if (raw) {
        var o = JSON.parse(raw);
        if (o && o.stage) return norm(o.stage);
        if (o && o.unlockedAll) return "dai";
      }
    } catch (e1) {}
    try {
      return norm(localStorage.getItem("cu_companion_path_v1") || localStorage.getItem("clarity_gate_v1") || "seeker");
    } catch (e2) {}
    return "seeker";
  }

  function isPathGated(el) {
    if (!el || !el.getAttribute) return false;
    if (el.getAttribute("data-force-hide") === "1") return true;
    if (el.getAttribute("data-path-visible") === "0") return true;
    if (el.classList && el.classList.contains("is-path-soft") && el.hasAttribute("hidden")) return true;
    if (el.getAttribute("data-path-min")) return true;
    if (el.getAttribute("data-cs-path-only")) return true;
    return false;
  }

  function paintPathButtons(g) {
    g = norm(g);
    d.querySelectorAll("[data-cs-path]").forEach(function (btn) {
      btn.classList.toggle("is-active", norm(btn.getAttribute("data-cs-path")) === g);
    });
  }

  function apply(g) {
    g = norm(g || gate());
    paintPathButtons(g);
    /* Curriculum path engine owns show/hide — avoid display:block !important war */
    if (w.ClarityPathVisibility && typeof w.ClarityPathVisibility.apply === "function") {
      try {
        w.ClarityPathVisibility.apply();
      } catch (e) {}
      return;
    }
    /* Legacy fallback only when visibility engine absent */
    var root = d.getElementById("cs-mount") || d;
    root.querySelectorAll("[id$='-card'], section.cs-plaque, .dl-card").forEach(function (el) {
      if (isPathGated(el)) return;
      try {
        el.style.removeProperty("display");
        el.removeAttribute("hidden");
      } catch (e2) {}
    });
  }

  function boot() {
    apply(gate());
  }

  var m = d.getElementById("cs-mount");
  if (m && w.MutationObserver) {
    var t = null;
    new MutationObserver(function () {
      try {
        var tab = (d.body && d.body.getAttribute("data-active-tab")) || "";
        if (tab === "notes" || tab === "about") return;
      } catch (e0) {}
      /* Still debounce — but apply() no longer force-shows gated nodes */
      if (t) clearTimeout(t);
      t = setTimeout(function () {
        apply(gate());
      }, 200);
    }).observe(m, { childList: true, subtree: true });
  }

  d.addEventListener(
    "click",
    function (ev) {
      var b = ev.target && ev.target.closest && ev.target.closest("[data-cs-path]");
      if (!b) return;
      try {
        localStorage.setItem("cu_companion_path_v1", b.getAttribute("data-cs-path") || "seeker");
        localStorage.setItem("clarity_gate_v1", b.getAttribute("data-cs-path") || "seeker");
      } catch (e) {}
      setTimeout(function () {
        apply(b.getAttribute("data-cs-path"));
      }, 20);
    },
    true
  );

  d.addEventListener("clarity:tab-mounted", function () {
    setTimeout(function () {
      apply(gate());
    }, 50);
  });

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  setTimeout(boot, 300);

  w.ClarityPathGovernanceShell = {
    apply: apply,
    applyPathGovernance: apply,
    gate: gate,
    honest: true,
    version: "SoftPath-20261201"
  };
})(window, document);
