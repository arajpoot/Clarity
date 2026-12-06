/*! craft-calligraphy-pad-repair-v1 · canvas size lock · no finger-zoom distortion
 * Educational only — not an ijāzah / fatwa
 */
(function (w, d) {
  "use strict";
  if (w.__CRAFT_CALLIG_PAD_REPAIR_V1__) return;
  w.__CRAFT_CALLIG_PAD_REPAIR_V1__ = true;

  function $(id) { return d.getElementById(id); }

  function lockLayout() {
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
    }
  }

  function fitBitmap() {
    lockLayout();
    var c = $("cal-canvas");
    if (!c) return;
    var wrap = c.parentElement;
    var cssW = (wrap && wrap.clientWidth) || c.clientWidth || 640;
    if (cssW < 40) return;
    var dpr = Math.min(2, w.devicePixelRatio || 1);
    var targetW = Math.min(1200, Math.max(480, Math.floor(cssW * dpr)));
    var targetH = Math.round(targetW * 0.52);
    if (Math.abs(c.width - targetW) > 12 || Math.abs(c.height - targetH) > 12) {
      c.width = targetW;
      c.height = targetH;
    }
  }

  function boot() {
    lockLayout();
    fitBitmap();
    w.addEventListener("resize", function () {
      clearTimeout(w.__calFitT);
      w.__calFitT = setTimeout(fitBitmap, 150);
    });
    setInterval(lockLayout, 900);
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else setTimeout(boot, 60);
  w.addEventListener("load", function () { setTimeout(boot, 350); });
})(window, document);
