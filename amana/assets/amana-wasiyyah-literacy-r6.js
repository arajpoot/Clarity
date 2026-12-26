/*! amana-wasiyyah-literacy-r6 · 20261225AMANA-R4R6
 * Educational plaque · not a will · not a fatwa
 */
(function (w) {
  "use strict";
  if (w.__AMANA_WASIYYAH_LIT_R6__) return;
  w.__AMANA_WASIYYAH_LIT_R6__ = true;
  if (!/\/amana\/wasiyyah\/?/.test(location.pathname || "")) return;
  function paint() {
    if (document.getElementById("amana-wasiyyah-lit-r6")) return;
    var main = document.querySelector("main") || document.body;
    var sec = document.createElement("section");
    sec.id = "amana-wasiyyah-lit-r6";
    sec.setAttribute("data-gov-section", "AMANA-R6-WASIYYAH");
    sec.style.cssText = "max-width:min(72rem,100%);margin:1rem auto;padding:1rem 1.1rem;border-radius:16px;border:1.5px solid rgba(212,180,90,.45);background:linear-gradient(165deg,rgba(11,26,18,.98),rgba(5,12,9,.99));color:#e8f0ea;font-family:Georgia,serif;box-sizing:border-box";
    sec.innerHTML = [
      '<h2 style="margin:0 0 .4rem;font-family:Cormorant Garamond,Georgia,serif;color:#f6e7b2;font-size:1.2rem">Wasiyyah · educational notes</h2>',
      '<p style="margin:0 0 .6rem;font-size:.86rem;color:#c5d0c9;line-height:1.5">This chamber stores <strong>private notes</strong> on this device. It is <strong>not a will</strong>, not a notarized document, and <strong>not a fatwa</strong>.</p>',
      '<ul style="margin:0;padding-left:1.2rem;font-size:.88rem;line-height:1.5;color:#d5e0d8">',
      '<li>Classical teaching often limits bequest (wasiyyah) to non-heirs and within a third, with conditions — confirm with a local scholar.</li>',
      '<li>Debts and rights of people come before voluntary bequests.</li>',
      '<li>Write clearly, date your notes, and use proper legal channels in your country for a binding will.</li>',
      '</ul>'
    ].join("");
    main.appendChild(sec);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", paint);
  else paint();
})(window);
