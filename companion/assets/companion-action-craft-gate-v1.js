/*! companion-action-craft-gate-v1 · COMPANION-ACTION-MOUNT-GREEN-20261231
 * Defers /craft/assets controllers until user opens Craft tajweed tools
 * Companion LMR native remains the default on-device path
 * Educational only — not a fatwa · not a Craft room boot on Companion load
 */
(function (w, d) {
  "use strict";
  if (w.__COMPANION_ACTION_CRAFT_GATE__) return;
  w.__COMPANION_ACTION_CRAFT_GATE__ = true;

  var loaded = false;

  function loadDeferred() {
    if (loaded) return;
    loaded = true;
    var nodes = d.querySelectorAll('script[data-craft-deferred="1"][data-src]');
    nodes.forEach(function (node) {
      var src = node.getAttribute("data-src");
      if (!src) return;
      var s = d.createElement("script");
      s.src = src;
      s.defer = true;
      s.setAttribute("data-craft-loaded", "1");
      (d.body || d.documentElement).appendChild(s);
    });
    var btn = d.getElementById("action-load-craft-tajweed");
    if (btn) {
      btn.disabled = true;
      btn.textContent = "Craft tools loading…";
    }
  }

  function onReady(fn) {
    if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", fn);
    else fn();
  }

  onReady(function () {
    var btn = d.getElementById("action-load-craft-tajweed");
    if (btn) btn.addEventListener("click", function (e) {
      e.preventDefault();
      loadDeferred();
    });
  });

  // Public optional hook
  w.CompanionActionCraftGate = { load: loadDeferred, seal: "COMPANION-ACTION-MOUNT-GREEN-20261231" };
})(window, document);
