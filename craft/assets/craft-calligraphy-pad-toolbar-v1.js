/*! craft-calligraphy-pad-toolbar-v1 · pad pills + zoom + darker guide
 * Wires Clear/Undo/PNG · zoom in/out · guide opacity · enrich scale
 * Craft/calligraphy only · educational only — not an ijāzah / fatwa
 */
(function (w, d) {
  "use strict";
  if (w.__CRAFT_CALLIG_PAD_TOOLBAR_V1__) return;
  w.__CRAFT_CALLIG_PAD_TOOLBAR_V1__ = true;

  var zoom = 1;

  function $(id) { return d.getElementById(id); }
  function status(msg) {
    var el = $("cal-status") || $("cal-enrich-status");
    if (el) el.textContent = msg;
  }

  function applyZoom() {
    var wrap = $("cal-pad-wrap");
    if (!wrap) return;
    wrap.style.transformOrigin = "center top";
    wrap.style.transform = "scale(" + zoom + ")";
    /* keep layout from collapsing under scale */
    wrap.style.marginBottom = zoom > 1 ? Math.round((zoom - 1) * 120) + "px" : "0";
    var z = $("cal-zoom-val");
    if (z) z.textContent = Math.round(zoom * 100) + "%";
    status("Pad zoom · " + Math.round(zoom * 100) + "%");
  }

  w.calPadZoom = function (delta) {
    zoom = Math.max(0.7, Math.min(1.6, +(zoom + delta).toFixed(2)));
    applyZoom();
  };

  w.calPadZoomReset = function () {
    zoom = 1;
    applyZoom();
  };

  function darkenGuide() {
    var g = $("cal-guide-layer");
    if (!g) return;
    g.style.opacity = "0.42";
    g.style.color = "rgba(20, 40, 34, 0.85)";
    g.style.fontWeight = "600";
    g.style.fontFamily = "'Noto Naskh Arabic', 'Amiri', 'Scheherazade New', serif";
    g.style.letterSpacing = "0.02em";
  }

  function wireButtons() {
    var map = [
      ["cal-clear", function () {
        var c = $("cal-canvas");
        if (c) {
          var ctx = c.getContext("2d");
          if (ctx) ctx.clearRect(0, 0, c.width, c.height);
        }
        status("Pad cleared");
      }],
      ["cal-zoom-in", function () { w.calPadZoom(0.1); }],
      ["cal-zoom-out", function () { w.calPadZoom(-0.1); }],
      ["cal-zoom-reset", function () { w.calPadZoomReset(); }]
    ];
    map.forEach(function (pair) {
      var el = $(pair[0]);
      if (el && !el._toolbar) {
        el._toolbar = true;
        el.addEventListener("click", pair[1]);
      }
    });
    /* Re-assert clear/undo/export if curriculum moved nodes */
    ["cal-clear", "cal-undo", "cal-export"].forEach(function (id) {
      var b = $(id);
      if (b) b.style.display = "";
    });
  }

  function boot() {
    darkenGuide();
    wireButtons();
    /* observe guide text changes to re-apply style */
    var g = $("cal-guide-layer");
    if (g && w.MutationObserver) {
      new MutationObserver(function () { darkenGuide(); }).observe(g, { childList: true, characterData: true, subtree: true });
    }
    status("Pad toolbar ready · zoom · darker guide");
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else setTimeout(boot, 50);
  w.addEventListener("load", function () { setTimeout(boot, 280); });
})(window, document);
