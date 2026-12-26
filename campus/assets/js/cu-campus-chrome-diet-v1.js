/*! cu-campus-chrome-diet-v1.js · CAMPUS-PHASE-A-20261226
 * Removes duplicate injected chrome nodes only; never strips curriculum engines.
 * Educational only.
 */
(function (d) {
  "use strict";
  if (window.__CU_CHROME_DIET_V1__) return;
  window.__CU_CHROME_DIET_V1__ = true;

  function dedupeById(id) {
    var nodes = d.querySelectorAll("#" + id);
    for (var i = 1; i < nodes.length; i++) {
      if (nodes[i].parentNode) nodes[i].parentNode.removeChild(nodes[i]);
    }
  }
  function dedupeNiyyah() {
    var footers = d.querySelectorAll("[data-cu-niyyah], .cu-niyyah-footer, #cu-niyyah-footer");
    for (var i = 1; i < footers.length; i++) {
      if (footers[i].parentNode) footers[i].parentNode.removeChild(footers[i]);
    }
  }
  function run() {
    ["cu-banner", "cu-uni-nav", "seq-footer", "cu-niyyah-footer"].forEach(dedupeById);
    dedupeNiyyah();
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", run);
  else run();
  setTimeout(run, 800);
  setTimeout(run, 2000);
})(document);
