/*! amana-fiqh-study-panel-r4 · 20261225AMANA-R4R6
 * Collapsible study plaque under calculator · educational only — not a fatwa
 */
(function (w) {
  "use strict";
  if (w.__AMANA_FIQH_STUDY_PANEL_R4__) return;
  w.__AMANA_FIQH_STUDY_PANEL_R4__ = true;
  if (!/\/amana\/fiqh\/?/.test(location.pathname || "")) return;

  function paint() {
    if (document.getElementById("amana-fiqh-study-r4")) return;
    var main = document.querySelector("main") || document.body;
    var sec = document.createElement("section");
    sec.id = "amana-fiqh-study-r4";
    sec.setAttribute("data-gov-section", "AMANA-R4-FIQH-STUDY");
    sec.setAttribute("data-named-section", "fiqh-study-desk");
    sec.style.cssText = "max-width:min(72rem,100%);margin:1rem auto;padding:1rem 1.1rem;border-radius:16px;border:1.5px solid rgba(212,180,90,.45);background:linear-gradient(165deg,rgba(11,26,18,.98),rgba(5,12,9,.99));color:#e8f0ea;font-family:Georgia,serif;box-sizing:border-box";
    sec.innerHTML = [
      '<h2 style="margin:0 0 .4rem;font-family:Cormorant Garamond,Georgia,serif;color:#f6e7b2;font-size:1.25rem">Farāʾiḍ study · literacy</h2>',
      '<p style="margin:0 0 .75rem;font-size:.86rem;color:#c5d0c9;line-height:1.5">Educational outline only — <strong>not a fatwa</strong>, not a court schedule, not a substitute for a qualified local scholar.</p>',
      '<details open style="margin:.35rem 0"><summary style="cursor:pointer;color:#e8d5a3;font-weight:600">Core ideas</summary>',
      '<ul style="margin:.4rem 0 0;padding-left:1.2rem;line-height:1.5;font-size:.88rem;color:#d5e0d8">',
      '<li>Inheritance shares in the Qurʾān and Sunnah are assigned by Allah; calculators are study aids.</li>',
      '<li>Debts and wasiyyah (within limits) are settled before shares, per classical order of rights.</li>',
      '<li>Residuaries (ʿaṣabah) and exclusion (ḥajb) need case-by-case learning — use the classifier as a prompt, not a ruling.</li>',
      '</ul></details>',
      '<details style="margin:.35rem 0"><summary style="cursor:pointer;color:#e8d5a3;font-weight:600">How to use this chamber</summary>',
      '<ol style="margin:.4rem 0 0;padding-left:1.2rem;line-height:1.5;font-size:.88rem;color:#d5e0d8">',
      '<li>Unlock the vault if your notes are sealed.</li>',
      '<li>Sketch the family on Tree / Heirs.</li>',
      '<li>Run the calculator for practice numbers only.</li>',
      '<li>Confirm real cases with a trusted teacher and local counsel.</li>',
      '</ol></details>',
      '<p style="margin:.75rem 0 0;font-size:.78rem;color:#b8c4bc">Mistakes remain ours. Prefer a local scholar for rulings.</p>'
    ].join("");
    main.appendChild(sec);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", paint);
  else paint();
})(window);
