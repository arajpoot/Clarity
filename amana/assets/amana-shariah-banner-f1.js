/*! amana-shariah-banner-f1 · 20261225AMANA-F0F6
 * Educational shariah banner · all Amānah chambers · not a fatwa
 */
(function (w) {
  "use strict";
  if (w.__AMANA_SHARIAH_BANNER_F1__) return;
  w.__AMANA_SHARIAH_BANNER_F1__ = true;
  if ((location.pathname || "").indexOf("/amana") !== 0) return;

  function paint() {
    if (document.getElementById("amana-shariah-banner-f1")) return;
    var host =
      document.querySelector("header.amana-banner, .amana-banner, .am-banner") ||
      document.querySelector("main") ||
      document.body;
    var el = document.createElement("aside");
    el.id = "amana-shariah-banner-f1";
    el.setAttribute("data-gov-section", "AMANA-F1-BANNER");
    el.setAttribute("role", "note");
    el.style.cssText = [
      "max-width:min(72rem,100%)",
      "margin:0.65rem auto 0.85rem",
      "padding:0.75rem 1rem",
      "border-radius:14px",
      "border:1px solid rgba(212,180,90,.45)",
      "background:linear-gradient(165deg,rgba(11,26,18,.96),rgba(5,12,9,.99))",
      "color:#d5e0d8",
      "font-family:Georgia,serif",
      "font-size:0.84rem",
      "line-height:1.5",
      "box-sizing:border-box"
    ].join(";");
    el.innerHTML = [
      '<strong style="color:#f6e7b2;font-family:Cormorant Garamond,Georgia,serif">Amānah · on this device</strong>',
      '<span style="color:#c9a227"> · </span>',
      "Educational literacy only — <strong>not a fatwa</strong>, not a will, not legal advice. ",
      "Debts, inheritance sketches, and wasiyyah notes stay private on your device. ",
      "Confirm real matters with a qualified local scholar and counsel."
    ].join("");
    // Insert after room nav if present, else top of main
    var nav = document.querySelector("nav.clarity-room-nav");
    if (nav && nav.parentNode) {
      if (nav.nextSibling) nav.parentNode.insertBefore(el, nav.nextSibling);
      else nav.parentNode.appendChild(el);
    } else if (host && host.parentNode && host !== document.body) {
      host.parentNode.insertBefore(el, host);
    } else {
      document.body.insertBefore(el, document.body.firstChild);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", paint);
  else paint();
})(window);
