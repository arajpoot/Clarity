/*! companion-engine-allowlist-seal-v1 · P5
 * Records boot presence of critical engines; does not block render.
 * Order contract: action-wiring before action-fix (documented).
 * Educational only — not a fatwa.
 */
(function (w, d) {
  "use strict";
  if (w.__CM_ENGINE_SEAL_V1__) return;
  w.__CM_ENGINE_SEAL_V1__ = true;

  var NEED = [
    "ClarityCompanionShell",
    "__CM_C1_CHROME_SEAL_V1__",
    "__CM_PATH_GOV_SOFT_V1__"
  ];

  function seal() {
    var report = [];
    NEED.forEach(function (k) {
      report.push(k + ":" + (w[k] ? "ok" : "miss"));
    });
    d.documentElement.setAttribute("data-engine-seal", report.join("|"));
    /* soft console for maintainers only */
    try {
      if (w.console && console.info) console.info("[CM engine seal]", report.join(" · "));
    } catch (e) {}
  }

  w.addEventListener("load", function () { setTimeout(seal, 900); });
  if (d.readyState === "complete") setTimeout(seal, 900);
})(window, document);
