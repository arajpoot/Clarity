/*! craft-calligraphy-pad-toolbar-v1 · guide-only zoom · darker guide · pad pills
 * Canvas size stays fixed so controls are never covered
 * Craft/calligraphy only · educational only — not an ijāzah / fatwa
 */
(function (w, d) {
  "use strict";
  if (w.__CRAFT_CALLIG_PAD_TOOLBAR_V1__) return;
  w.__CRAFT_CALLIG_PAD_TOOLBAR_V1__ = true;

  var guideScale = 1;

  function $(id) { return d.getElementById(id); }
  function status(msg) {
    var el = $("cal-status") || $("cal-enrich-status");
    if (el) el.textContent = msg;
  }

  function applyGuideScale() {
    var g = $("cal-guide-layer");
    if (!g) return;
    g.style.transformOrigin = "center center";
    var enrich = Number(g.getAttribute("data-enrich-scale") || "1") || 1;
    g.style.transform = "scale(" + (guideScale * enrich) + ")";
    var z = $("cal-zoom-val");
    if (z) z.textContent = Math.round(guideScale * 100) + "%";
    var wrap = $("cal-pad-wrap");
    if (wrap) {
      wrap.style.transform = "";
      wrap.style.marginBottom = "";
    }
  }

  w.calPadZoom = function (delta) {
    guideScale = Math.max(0.7, Math.min(1.8, +(guideScale + delta).toFixed(2)));
    applyGuideScale();
    status("Guide size · " + Math.round(guideScale * 100) + "% · canvas fixed");
  };

  w.calPadZoomReset = function () {
    guideScale = 1;
    applyGuideScale();
    status("Guide · 100% · canvas fixed");
  };

  function darkenGuide() {
    var g = $("cal-guide-layer");
    if (!g) return;
    g.style.opacity = "0.44";
    g.style.color = "rgba(22, 42, 36, 0.9)";
    g.style.fontWeight = "600";
    g.style.fontFamily = "'Noto Naskh Arabic', 'Scheherazade New', Amiri, serif";
    g.style.letterSpacing = "0.02em";
    g.style.pointerEvents = "none";
    applyGuideScale();
  }

  function wireButtons() {
    [
      ["cal-zoom-in", function () { w.calPadZoom(0.1); }],
      ["cal-zoom-out", function () { w.calPadZoom(-0.1); }],
      ["cal-zoom-reset", function () { w.calPadZoomReset(); }]
    ].forEach(function (pair) {
      var el = $(pair[0]);
      if (el && !el._toolbar) {
        el._toolbar = true;
        el.addEventListener("click", pair[1]);
      }
    });
  }

  var prevSetScale = w.calEnrichSetScale;
  w.calEnrichSetScale = function (v) {
    var g = $("cal-guide-layer");
    if (g) g.setAttribute("data-enrich-scale", String(Math.max(0.6, Math.min(1.8, Number(v) || 1))));
    if (typeof prevSetScale === "function") prevSetScale(v);
    applyGuideScale();
  };

  function boot() {
    darkenGuide();
    wireButtons();
    var g = $("cal-guide-layer");
    if (g && w.MutationObserver) {
      new MutationObserver(function () { darkenGuide(); }).observe(g, {
        childList: true, characterData: true, subtree: true
      });
    }
    status("Pad toolbar · guide zoom only · canvas fixed");
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else setTimeout(boot, 50);
  w.addEventListener("load", function () { setTimeout(boot, 280); });
})(window, document);
