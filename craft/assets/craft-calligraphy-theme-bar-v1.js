/*! craft-calligraphy-theme-bar-v1 · day / night / system on craft header
 * Does not replace room-nav · complements sticky room pills
 * Educational only — not a fatwa · Craft/calligraphy only
 */
(function (w, d) {
  "use strict";
  if (w.__CRAFT_CALLIG_THEME_BAR_V1__) return;
  w.__CRAFT_CALLIG_THEME_BAR_V1__ = true;

  var KEY = "clarity.theme.pref";

  function $(id) { return d.getElementById(id); }

  function systemTheme() {
    try {
      return w.matchMedia && w.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
    } catch (e) {
      return "dark";
    }
  }

  function apply(mode) {
    var resolved = mode === "system" ? systemTheme() : mode;
    d.documentElement.setAttribute("data-theme", resolved);
    d.documentElement.setAttribute("data-theme-pref", mode);
    try { localStorage.setItem(KEY, mode); } catch (e) {}
    d.querySelectorAll("[data-cal-theme]").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-cal-theme") === mode);
      b.setAttribute("aria-pressed", b.getAttribute("data-cal-theme") === mode ? "true" : "false");
    });
  }

  w.calSetTheme = function (mode) {
    if (["day", "night", "system", "light", "dark"].indexOf(mode) < 0) mode = "system";
    if (mode === "day") mode = "light";
    if (mode === "night") mode = "dark";
    apply(mode === "light" || mode === "dark" || mode === "system" ? mode : "system");
  };

  function injectBar() {
    if ($("cal-theme-bar")) return;
    /* Prefer existing room-nav rail if present; else craft header */
    var nav = d.querySelector(".clarity-room-nav") || d.querySelector("[data-clarity-room-nav]");
    var host = nav || d.querySelector(".craft-header-inner") || d.querySelector(".craft-header");
    if (!host) return;

    var bar = d.createElement("div");
    bar.id = "cal-theme-bar";
    bar.className = "cal-theme-bar";
    bar.setAttribute("role", "group");
    bar.setAttribute("aria-label", "Theme");
    bar.innerHTML =
      '<a class="cal-theme-home" href="/" title="Clarity home">◈</a>' +
      '<button type="button" class="cal-theme-chip" data-cal-theme="light" aria-pressed="false" title="Day">☀️ Day</button>' +
      '<button type="button" class="cal-theme-chip" data-cal-theme="dark" aria-pressed="false" title="Night">🌙 Night</button>' +
      '<button type="button" class="cal-theme-chip" data-cal-theme="system" aria-pressed="false" title="System">🖥️ System</button>';

    if (nav) {
      /* port theme chips onto same sticky bar as room pills */
      nav.appendChild(bar);
    } else {
      host.appendChild(bar);
    }

    bar.querySelectorAll("[data-cal-theme]").forEach(function (b) {
      b.addEventListener("click", function () {
        w.calSetTheme(b.getAttribute("data-cal-theme"));
      });
    });
  }

  function boot() {
    injectBar();
    var pref = "system";
    try { pref = localStorage.getItem(KEY) || "system"; } catch (e) {}
    apply(pref);
    try {
      if (w.matchMedia) {
        w.matchMedia("(prefers-color-scheme: light)").addEventListener("change", function () {
          var p = d.documentElement.getAttribute("data-theme-pref");
          if (p === "system") apply("system");
        });
      }
    } catch (e) {}
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else setTimeout(boot, 40);
  w.addEventListener("load", function () { setTimeout(injectBar, 200); });
})(window, document);
