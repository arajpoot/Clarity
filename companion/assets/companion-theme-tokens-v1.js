/*! companion-theme-tokens-v1.js · COMPANION-DAY-PACK-GREEN-20261228
 * Unified theme: Day / Night / System → one attribute pair on <html>
 * Plaques/Arabic read CSS variables only · educational only — not a fatwa
 */
(function (w, d) {
  "use strict";
  if (w.__CLARITY_THEME_TOKENS_V1__ === "AMIRI-THEME-HARD-GREEN-20261228") return;
  w.__CLARITY_THEME_TOKENS_V1__ = "AMIRI-THEME-HARD-GREEN-20261228";
  var KEY = "clarity-color-mode";
  function systemDark() {
    try { return w.matchMedia("(prefers-color-scheme: dark)").matches; } catch (e) { return true; }
  }
  function normalizeMode(raw) {
    var m = (raw || "").toLowerCase();
    if (m === "light" || m === "day") return "day";
    if (m === "dark" || m === "night") return "night";
    if (m === "system" || m === "auto") return "system";
    return "system";
  }
  function resolveTheme(mode) {
    if (mode === "day") return "light";
    if (mode === "night") return "dark";
    return systemDark() ? "dark" : "light";
  }
  function apply(mode) {
    mode = normalizeMode(mode);
    var theme = resolveTheme(mode);
    try {
      d.documentElement.setAttribute("data-color-mode", mode);
      d.documentElement.setAttribute("data-theme", theme);
      if (d.body) {
        d.body.setAttribute("data-theme", theme);
        d.body.classList.toggle("day", mode === "day");
      }
      w.localStorage.setItem(KEY, mode);
    } catch (e) {}
    try {
      d.querySelectorAll(".cs-theme-pill[data-cs-theme]").forEach(function (btn) {
        var v = (btn.getAttribute("data-cs-theme") || "").toLowerCase();
        var on = (mode === "day" && (v === "light" || v === "day")) ||
                 (mode === "night" && (v === "dark" || v === "night")) ||
                 (mode === "system" && (v === "system" || v === "auto"));
        btn.classList.toggle("is-on", on);
        btn.setAttribute("aria-pressed", on ? "true" : "false");
      });
    } catch (e2) {}
  }
  function readStored() {
    try { return normalizeMode(w.localStorage.getItem(KEY) || "system"); } catch (e) { return "system"; }
  }
  d.addEventListener("click", function (ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    var btn = t.closest(".cs-theme-pill[data-cs-theme], [data-cs-theme]");
    if (!btn) return;
    var v = btn.getAttribute("data-cs-theme");
    if (v) apply(v);
  }, true);
  apply(readStored());
  try {
    var mq = w.matchMedia("(prefers-color-scheme: dark)");
    var fn = function () { if (readStored() === "system") apply("system"); };
    if (mq.addEventListener) mq.addEventListener("change", fn);
    else if (mq.addListener) mq.addListener(fn);
  } catch (e) {}
  w.ClarityThemeTokens = { apply: apply, read: readStored, seal: "AMIRI-THEME-HARD-GREEN-20261228" };
})(window, document);
