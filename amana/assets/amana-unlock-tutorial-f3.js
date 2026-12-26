/*! amana-unlock-tutorial-f3 · 20261225AMANA-F3F5
 * Opt-in how-unlock-works on unlock page · educational — not a fatwa
 */
(function (w) {
  "use strict";
  if (w.__AMANA_UNLOCK_TUTORIAL_F3__) return;
  w.__AMANA_UNLOCK_TUTORIAL_F3__ = true;
  if (!/\/amana\/unlock\/?/.test(location.pathname || "")) return;

  function paint() {
    if (document.getElementById("amana-unlock-tutorial-f3")) return;
    var main = document.querySelector("main") || document.body;
    var sec = document.createElement("section");
    sec.id = "amana-unlock-tutorial-f3";
    sec.setAttribute("data-gov-section", "AMANA-F3-TUTORIAL");
    sec.style.cssText = "max-width:min(72rem,100%);margin:0.75rem auto;padding:0.9rem 1.05rem;border-radius:16px;border:1.5px solid rgba(212,180,90,.45);background:linear-gradient(165deg,rgba(11,26,18,.98),rgba(5,12,9,.99));color:#e8f0ea;font-family:Georgia,serif;box-sizing:border-box";
    sec.innerHTML = [
      '<h2 style="margin:0 0 .35rem;font-family:Cormorant Garamond,Georgia,serif;color:#f6e7b2;font-size:1.15rem">How unlock works</h2>',
      '<p style="margin:0 0 .5rem;font-size:.84rem;color:#c5d0c9;line-height:1.5">Your passphrase stays on this device. Clarity does not receive it. Educational only — <strong>not a fatwa</strong>.</p>',
      '<details style="margin:.3rem 0"><summary style="cursor:pointer;color:#e8d5a3;font-weight:600">What unlock opens</summary>',
      '<ul style="margin:.4rem 0 0;padding-left:1.2rem;font-size:.86rem;line-height:1.5;color:#d5e0d8">',
      '<li>Sealed Dayn ledger and private chamber tools for this browser session.</li>',
      '<li>Session can lock on idle, tab hide, or when you lock from the pill.</li>',
      '</ul></details>',
      '<details style="margin:.3rem 0"><summary style="cursor:pointer;color:#e8d5a3;font-weight:600">Good practice</summary>',
      '<ul style="margin:.4rem 0 0;padding-left:1.2rem;font-size:.86rem;line-height:1.5;color:#d5e0d8">',
      '<li>Use a passphrase only you know; do not share screen while typing it.</li>',
      '<li>On a shared device, lock before you leave.</li>',
      '<li>This is not a bank vault or legal filing system.</li>',
      '</ul></details>'
    ].join("");
    if (main.firstChild) main.insertBefore(sec, main.firstChild);
    else main.appendChild(sec);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", paint);
  else paint();
})(window);
