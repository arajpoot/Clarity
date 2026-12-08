/*! companion-tab-noise-quiet-v1 · second noise pass all doors
 * Hide empty plaques · collapse optional ladders · Companion only
 */
(function (w, d) {
  "use strict";
  if (w.__COMPANION_TAB_NOISE_QUIET_V1__) return;
  w.__COMPANION_TAB_NOISE_QUIET_V1__ = "20261208HERO1";

  function quiet(root) {
    if (!root) return;
    root.querySelectorAll(".cs-plaque, section.card").forEach(function (el) {
      var t = (el.textContent || "").replace(/\s+/g, " ").trim();
      /* empty or only educational chip */
      if (t.length < 24 || /^Educational only/i.test(t) && t.length < 80) {
        if (!el.querySelector("h1,h2,input,canvas,iframe,button")) {
          el.style.display = "none";
          el.setAttribute("data-noise-quiet", "1");
        }
      }
    });
    /* path notes stay closed */
    root.querySelectorAll("details").forEach(function (det) {
      var lab = (det.querySelector("summary") && det.querySelector("summary").textContent) || "";
      if (/path notes/i.test(lab)) det.open = false;
    });
  }

  d.addEventListener("clarity:tab-mounted", function (ev) {
    var root = (ev && ev.detail && ev.detail.root) || d.getElementById("cs-mount");
    setTimeout(function () { quiet(root); }, 50);
    setTimeout(function () { quiet(root); }, 400);
  });
})(window, document);
