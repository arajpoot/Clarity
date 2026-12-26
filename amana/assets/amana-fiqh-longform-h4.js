/*! amana-fiqh-longform-h4 · educational only — not a fatwa
 * Extends fiqh study with long-form prompts; does not replace calc-v3 / R4 / F5
 */
(function (w) {
  "use strict";
  if (w.__AMANA_FIQH_LONGFORM_H4__) return;
  w.__AMANA_FIQH_LONGFORM_H4__ = true;
  if (!/\/amana\/fiqh\/?/.test(location.pathname || "")) return;

  function paint() {
    if (document.getElementById("amana-fiqh-longform-h4")) return;
    var after =
      document.getElementById("amana-fiqh-depth-f5") ||
      document.getElementById("amana-fiqh-study-r4") ||
      document.querySelector("main") ||
      document.body;
    var sec = document.createElement("section");
    sec.id = "amana-fiqh-longform-h4";
    sec.setAttribute("data-gov-section", "AMANA-H4-LONGFORM");
    sec.style.cssText = "max-width:min(72rem,100%);margin:0.75rem auto 1.1rem;padding:0.9rem 1.05rem;border-radius:16px;border:1.5px solid rgba(212,180,90,.42);background:linear-gradient(165deg,rgba(11,26,18,.98),rgba(5,12,9,.99));color:#e8f0ea;font-family:Georgia,serif;box-sizing:border-box";
    sec.innerHTML = [
      '<h2 style="margin:0 0 .35rem;font-family:Cormorant Garamond,Georgia,serif;color:#f6e7b2;font-size:1.12rem">Farāʾiḍ long-form · study desk</h2>',
      '<p style="margin:0 0 .55rem;font-size:.84rem;color:#c5d0c9;line-height:1.5">Deepened prompts for reading with a teacher. <strong>Not a fatwa</strong>, not a court schedule, not a substitute for local counsel.</p>',
      '<details style="margin:.25rem 0"><summary style="cursor:pointer;color:#e8d5a3;font-weight:600">Aṣḥāb al-furūḍ (Qurʾānic sharers)</summary>',
      '<p style="margin:.4rem 0 0;font-size:.86rem;line-height:1.55;color:#d5e0d8">Certain relatives receive fixed fractions in the classical outline (e.g. spouse, parents, daughters in specified cases). The calculator on this page is a <em>practice aid</em>. Real estates need kinship facts, debts, wasiyyah limits, and local statute.</p></details>',
      '<details style="margin:.25rem 0"><summary style="cursor:pointer;color:#e8d5a3;font-weight:600">ʿAṣabah (residuaries)</summary>',
      '<p style="margin:.4rem 0 0;font-size:.86rem;line-height:1.55;color:#d5e0d8">After fixed shares, remainder may go to residuaries in a classical order. Ḥajb (exclusion) can change who takes. Treat any app output as a worksheet, not a ruling.</p></details>',
      '<details style="margin:.25rem 0"><summary style="cursor:pointer;color:#e8d5a3;font-weight:600">Debts before shares</summary>',
      '<p style="margin:.4rem 0 0;font-size:.86rem;line-height:1.55;color:#d5e0d8">In the classical sequence, burial costs and debts of the deceased are settled before wasiyyah (within limits) and before distribution of shares. Use Dayn notes only as personal study records on this device.</p></details>',
      '<details style="margin:.25rem 0"><summary style="cursor:pointer;color:#e8d5a3;font-weight:600">How to use Tree + Fiqh together</summary>',
      '<ol style="margin:.4rem 0 0;padding-left:1.2rem;font-size:.86rem;line-height:1.55;color:#d5e0d8">',
      '<li>Sketch relationships on Tree / Heirs.</li>',
      '<li>Practice numbers on Fiqh with the case classifier.</li>',
      '<li>Confirm real matters with a qualified local scholar and, where needed, counsel.</li>',
      '</ol></details>',
      '<p style="margin:0.65rem 0 0;font-size:0.78rem;color:#b8c4bc">Clarity mistakes remain ours. Educational only.</p>'
    ].join("");
    if (after && after.id && after.parentNode) {
      if (after.nextSibling) after.parentNode.insertBefore(sec, after.nextSibling);
      else after.parentNode.appendChild(sec);
    } else {
      (document.querySelector("main") || document.body).appendChild(sec);
    }
  }

  function boot() {
    paint();
    setTimeout(paint, 400);
    setTimeout(paint, 1200);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})(window);
