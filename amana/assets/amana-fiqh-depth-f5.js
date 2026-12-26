/*! amana-fiqh-depth-f5 · 20261225AMANA-F3F5
 * Extra study details under fiqh · complements R4 panel · not a fatwa
 */
(function (w) {
  "use strict";
  if (w.__AMANA_FIQH_DEPTH_F5__) return;
  w.__AMANA_FIQH_DEPTH_F5__ = true;
  if (!/\/amana\/fiqh\/?/.test(location.pathname || "")) return;

  function paint() {
    if (document.getElementById("amana-fiqh-depth-f5")) return;
    var host = document.getElementById("amana-fiqh-study-r4") || document.querySelector("main") || document.body;
    var sec = document.createElement("section");
    sec.id = "amana-fiqh-depth-f5";
    sec.setAttribute("data-gov-section", "AMANA-F5-FIQH-DEPTH");
    sec.style.cssText = "max-width:min(72rem,100%);margin:0.75rem auto 1rem;padding:0.9rem 1.05rem;border-radius:16px;border:1.5px solid rgba(212,180,90,.42);background:linear-gradient(165deg,rgba(11,26,18,.98),rgba(5,12,9,.99));color:#e8f0ea;font-family:Georgia,serif;box-sizing:border-box";
    sec.innerHTML = [
      '<h2 style="margin:0 0 .35rem;font-family:Cormorant Garamond,Georgia,serif;color:#f6e7b2;font-size:1.12rem">Farāʾiḍ depth · study prompts</h2>',
      '<p style="margin:0 0 .55rem;font-size:.84rem;color:#c5d0c9;line-height:1.5">These are learning prompts only — <strong>not a fatwa</strong>, not a court schedule.</p>',
      '<details style="margin:.25rem 0"><summary style="cursor:pointer;color:#e8d5a3;font-weight:600">Order of rights (classic outline)</summary>',
      '<ol style="margin:.4rem 0 0;padding-left:1.2rem;font-size:.86rem;line-height:1.5;color:#d5e0d8">',
      '<li>Burial and preparation costs</li>',
      '<li>Debts of the deceased</li>',
      '<li>Wasiyyah within its limits (when valid)</li>',
      '<li>Qurʾānic shares and residuaries</li>',
      '</ol></details>',
      '<details style="margin:.25rem 0"><summary style="cursor:pointer;color:#e8d5a3;font-weight:600">Ḥajb (exclusion) — learn with a teacher</summary>',
      '<p style="margin:.4rem 0 0;font-size:.86rem;line-height:1.5;color:#d5e0d8">Some relatives may exclude or reduce others. Calculators cannot see family disputes, pregnancy, or local statute. Use the case classifier as a study aid only.</p></details>',
      '<details style="margin:.25rem 0"><summary style="cursor:pointer;color:#e8d5a3;font-weight:600">Link to Tree & Heirs</summary>',
      '<p style="margin:.4rem 0 0;font-size:.86rem;line-height:1.5;color:#d5e0d8">Sketch relationships on Tree/Heirs first, then practice numbers here. Confirm real estates with a qualified local scholar and counsel.</p></details>'
    ].join("");
    if (host && host.id === "amana-fiqh-study-r4" && host.parentNode) {
      if (host.nextSibling) host.parentNode.insertBefore(sec, host.nextSibling);
      else host.parentNode.appendChild(sec);
    } else {
      (document.querySelector("main") || document.body).appendChild(sec);
    }
  }
  function boot() {
    paint();
    setTimeout(paint, 300);
    setTimeout(paint, 1000);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})(window);
