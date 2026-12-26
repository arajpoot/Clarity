/*! amana-heirs-literacy-r6 · 20261225AMANA-R4R6 · educational only — not a fatwa */
(function (w) {
  "use strict";
  if (w.__AMANA_HEIRS_LIT_R6__) return;
  w.__AMANA_HEIRS_LIT_R6__ = true;
  if (!/\/amana\/heirs\/?/.test(location.pathname || "")) return;
  function paint() {
    if (document.getElementById("amana-heirs-lit-r6")) return;
    var main = document.querySelector("main") || document.body;
    var sec = document.createElement("section");
    sec.id = "amana-heirs-lit-r6";
    sec.setAttribute("data-gov-section", "AMANA-R6-HEIRS");
    sec.style.cssText = "max-width:min(72rem,100%);margin:1rem auto;padding:1rem 1.1rem;border-radius:16px;border:1.5px solid rgba(212,180,90,.45);background:linear-gradient(165deg,rgba(11,26,18,.98),rgba(5,12,9,.99));color:#e8f0ea;font-family:Georgia,serif;box-sizing:border-box";
    sec.innerHTML = '<h2 style="margin:0 0 .4rem;font-family:Cormorant Garamond,Georgia,serif;color:#f6e7b2;font-size:1.2rem">Heirs · people of the estate</h2><p style="margin:0;font-size:.88rem;color:#c5d0c9;line-height:1.5">List relationships for study and notes only. Share lists and exclusion rules need scholarly review — <strong>not a fatwa</strong>, not a court filing. Prefer Tree for structure and Fiqh for practice numbers.</p>';
    main.appendChild(sec);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", paint);
  else paint();
})(window);
