/*! craft-calligraphy-pad-toolbar-v1 · GUIDE-ONLY zoom pills
 * Canvas & pad-wrap NEVER scale (finger pinch blocked on pad)
 * Educational only — not an ijāzah / fatwa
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

  function lockCanvasSize() {
    var wrap = $("cal-pad-wrap");
    var c = $("cal-canvas");
    if (wrap) {
      wrap.style.transform = "none";
      wrap.style.zoom = "normal";
      wrap.style.marginBottom = "0";
      wrap.style.overflow = "hidden";
      wrap.style.touchAction = "none";
    }
    if (c) {
      c.style.transform = "none";
      c.style.zoom = "normal";
      c.style.maxWidth = "100%";
      c.style.width = "100%";
      c.style.height = "auto";
      c.style.touchAction = "none";
      c.style.userSelect = "none";
    }
  }

  function applyGuideScale() {
    lockCanvasSize();
    var g = $("cal-guide-layer");
    if (!g) return;
    var enrich = Number(g.getAttribute("data-enrich-scale") || "1") || 1;
    var total = Math.max(0.5, Math.min(2.2, guideScale * enrich));
    g.style.transformOrigin = "center center";
    g.style.transform = "scale(" + total + ")";
    g.style.willChange = "transform";
    var z = $("cal-zoom-val");
    if (z) z.textContent = Math.round(guideScale * 100) + "%";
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
    g.style.pointerEvents = "none";
    applyGuideScale();
  }

  function blockFingerZoomOnPad() {
    var wrap = $("cal-pad-wrap") || $("cal-fallback");
    var c = $("cal-canvas");
    function kill(ev) {
      /* multi-touch pinch on pad → prevent browser page/canvas zoom */
      if (ev.touches && ev.touches.length > 1) {
        try { ev.preventDefault(); } catch (e) {}
      }
    }
    [wrap, c].forEach(function (el) {
      if (!el || el.__calNoPinch) return;
      el.__calNoPinch = true;
      el.addEventListener("touchstart", kill, { passive: false });
      el.addEventListener("touchmove", kill, { passive: false });
      el.addEventListener("gesturestart", function (e) { try { e.preventDefault(); } catch (err) {} });
      el.addEventListener("gesturechange", function (e) { try { e.preventDefault(); } catch (err) {} });
    });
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
    lockCanvasSize();
    darkenGuide();
    wireButtons();
    blockFingerZoomOnPad();
    var g = $("cal-guide-layer");
    if (g && w.MutationObserver) {
      new MutationObserver(function () { darkenGuide(); }).observe(g, {
        childList: true, characterData: true, subtree: true
      });
    }
    setInterval(lockCanvasSize, 1000);
    status("Guide zoom pills only · canvas size locked · pinch blocked on pad");
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else setTimeout(boot, 50);
  w.addEventListener("load", function () { setTimeout(boot, 280); });
})(window, document);
