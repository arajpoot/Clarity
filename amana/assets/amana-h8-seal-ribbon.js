/*! amana-h8-seal-ribbon · 20261226AMANA-H6H8 · educational only — not a fatwa */
(function(){
  if (window.__AMANA_H8_SEAL_RIBBON__) return;
  window.__AMANA_H8_SEAL_RIBBON__ = true;
  if ((location.pathname||"").indexOf("/amana")!==0) return;
  function paint(){
    var el = document.getElementById("amana-f8-seal-ribbon") || document.getElementById("amana-h8-seal-ribbon");
    if (!el) {
      el = document.createElement("p");
      el.id = "amana-h8-seal-ribbon";
      el.setAttribute("data-gov-section", "AMANA-H8-SEAL");
      el.style.cssText = "max-width:min(72rem,100%);margin:0.35rem auto 0.75rem;padding:0.45rem 0.85rem;text-align:center;font-size:0.72rem;letter-spacing:0.04em;color:#c9a227;font-family:Georgia,serif;border-radius:999px;border:1px solid rgba(212,180,90,.28);background:rgba(0,0,0,.18);box-sizing:border-box";
      var nav = document.querySelector("nav.clarity-room-nav");
      if (nav && nav.parentNode) {
        if (nav.nextSibling) nav.parentNode.insertBefore(el, nav.nextSibling);
        else nav.parentNode.appendChild(el);
      } else document.body.insertBefore(el, document.body.firstChild);
    }
    el.id = "amana-h8-seal-ribbon";
    el.textContent = "Amānah · H0–H8 armory track sealed · on this device · educational only — not a fatwa";
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", paint);
  else paint();
})();
