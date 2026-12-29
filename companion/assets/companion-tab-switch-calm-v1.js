/*! companion-tab-switch-calm-v1.js · HERO-SHELVES-CALM-GREEN-20261229
 * Reduce jumpy noise on tab switch: freeze smooth-scroll during mount, restore scrollY
 * Educational only — not a fatwa
 */
(function (w, d) {
  "use strict";
  if (w.__CLARITY_TAB_CALM__ === "HERO-SHELVES-CALM-GREEN-20261229") return;
  w.__CLARITY_TAB_CALM__ = "HERO-SHELVES-CALM-GREEN-20261229";

  var lastY = 0;
  var freezing = false;

  function freezeSmooth() {
    freezing = true;
    try {
      d.documentElement.style.scrollBehavior = "auto";
      d.body.style.scrollBehavior = "auto";
    } catch (e) {}
  }
  function unfreeze() {
    freezing = false;
    try {
      d.documentElement.style.scrollBehavior = "";
      d.body.style.scrollBehavior = "";
    } catch (e) {}
  }

  function remember() {
    try { lastY = w.scrollY || d.documentElement.scrollTop || 0; } catch (e) {}
  }
  function restore() {
    try {
      w.scrollTo(0, lastY);
    } catch (e) {}
  }

  d.addEventListener("click", function (e) {
    var t = e.target && e.target.closest && e.target.closest("[data-rail-tab], .cs-door-btn, a[href*='tab=']");
    if (!t) return;
    remember();
    freezeSmooth();
    setTimeout(function () {
      restore();
      setTimeout(unfreeze, 50);
    }, 0);
    setTimeout(function () {
      restore();
      unfreeze();
    }, 120);
    setTimeout(unfreeze, 400);
  }, true);

  d.addEventListener("clarity:tab-mounted", function () {
    freezeSmooth();
    restore();
    setTimeout(function () { restore(); unfreeze(); }, 80);
    setTimeout(unfreeze, 350);
  });

  /* Soft-noop scrollIntoView during freeze window for mount thrash */
  try {
    var orig = Element.prototype.scrollIntoView;
    Element.prototype.scrollIntoView = function () {
      if (freezing) return;
      return orig.apply(this, arguments);
    };
  } catch (e) {}
})(window, document);
