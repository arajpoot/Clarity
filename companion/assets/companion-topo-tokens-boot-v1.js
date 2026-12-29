/*! companion-topo-tokens-boot-v1.js · P5-TOPO-TOKENS-GREEN-20261229
 * Ensures data-theme / data-color-mode exist so topo tokens resolve
 */
(function (w, d) {
  "use strict";
  if (w.__CLARITY_TOPO_BOOT__ === "P5-TOPO-TOKENS-GREEN-20261229") return;
  w.__CLARITY_TOPO_BOOT__ = "P5-TOPO-TOKENS-GREEN-20261229";
  try {
    var mode = null;
    try { mode = w.localStorage && w.localStorage.getItem("clarity-color-mode"); } catch (e) {}
    if (!mode) mode = "system";
    var root = d.documentElement;
    if (mode === "day" || mode === "light") {
      root.setAttribute("data-theme", "light");
      root.setAttribute("data-color-mode", "day");
    } else if (mode === "night" || mode === "dark") {
      root.setAttribute("data-theme", "dark");
      root.setAttribute("data-color-mode", "night");
    } else {
      var dark = w.matchMedia && w.matchMedia("(prefers-color-scheme: dark)").matches;
      root.setAttribute("data-theme", dark ? "dark" : "light");
      root.setAttribute("data-color-mode", "system");
    }
  } catch (e) {}
})(window, document);
