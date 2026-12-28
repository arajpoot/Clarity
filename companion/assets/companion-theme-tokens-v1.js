/*! companion-theme-tokens-v1.js · CHROME-THEME-HARMONY-GREEN-20261228
 * Thin theme controller · Day / Night / System → data-theme + data-color-mode
 * Does not paint desks · tokens only · educational only — not a fatwa
 */
(function (w, d) {
  "use strict";
  if (w.__CLARITY_THEME_TOKENS_V1__) return;
  w.__CLARITY_THEME_TOKENS_V1__ = "CHROME-THEME-HARMONY-GREEN-20261228";

  var KEY = "clarity-color-mode";

  function systemDark() {
    try {
      return w.matchMedia && w.matchMedia("(prefers-color-scheme: dark)").matches;
    } catch (e) {
      return true;
    }
  }

  function resolveTheme(mode) {
    if (mode === "light" || mode === "day") return "light";
    if (mode === "dark" || mode === "night") return "dark";
    return systemDark() ? "dark" : "light";
  }

  function normalizeMode(raw) {
    var m = (raw || "").toLowerCase();
    if (m === "light" || m === "day") return "day";
    if (m === "dark" || m === "night") return "night";
    if (m === "system" || m === "auto") return "system";
    return "system";
  }

  function apply(mode) {
    mode = normalizeMode(mode);
    var theme = resolveTheme(mode);
    try {
      d.documentElement.setAttribute("data-color-mode", mode === "day" ? "day" : mode === "night" ? "night" : "system");
      d.documentElement.setAttribute("data-theme", theme);
      d.body && d.body.setAttribute("data-theme", theme);
      if (mode === "day") d.body && d.body.classList.add("day");
      else d.body && d.body.classList.remove("day");
    } catch (e) {}
    try { w.localStorage.setItem(KEY, mode); } catch (e2) {}
    /* sync pills */
    try {
      d.querySelectorAll(".cs-theme-pill[data-cs-theme]").forEach(function (btn) {
        var v = (btn.getAttribute("data-cs-theme") || "").toLowerCase();
        var on = (mode === "day" && (v === "light" || v === "day")) ||
                 (mode === "night" && (v === "dark" || v === "night")) ||
                 (mode === "system" && (v === "system" || v === "auto"));
        btn.classList.toggle("is-on", on);
        btn.setAttribute("aria-pressed", on ? "true" : "false");
      });
    } catch (e3) {}
  }

  function readStored() {
    try { return normalizeMode(w.localStorage.getItem(KEY) || "system"); }
    catch (e) { return "system"; }
  }

  function onClick(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    var btn = t.closest(".cs-theme-pill[data-cs-theme], [data-cs-theme]");
    if (!btn) return;
    var v = btn.getAttribute("data-cs-theme");
    if (!v) return;
    apply(v);
  }

  d.addEventListener("click", onClick, true);
  apply(readStored());

  try {
    var mq = w.matchMedia("(prefers-color-scheme: dark)");
    var onChange = function () {
      if (readStored() === "system") apply("system");
    };
    if (mq.addEventListener) mq.addEventListener("change", onChange);
    else if (mq.addListener) mq.addListener(onChange);
  } catch (e) {}

  w.ClarityThemeTokens = { apply: apply, read: readStored, seal: "CHROME-THEME-HARMONY-GREEN-20261228" };
})(window, document);
