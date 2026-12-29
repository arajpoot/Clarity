/*! companion-edu-plaque-v1.js · T4 enrichment
 * Shared educational disclaimer using semantic tokens
 * GOV D1 honesty · C1 plaque · R2 no derichment of tab body
 * Inserts once under room nav / theme pills — not inside tab engines
 */
(function (g, d) {
  "use strict";
  if (g.__CU_EDU_PLAQUE_V1__) return;
  g.__CU_EDU_PLAQUE_V1__ = true;

  function inject() {
    if (d.getElementById("cu-companion-edu-plaque")) return;
    var el = d.createElement("aside");
    el.id = "cu-companion-edu-plaque";
    el.setAttribute("role", "note");
    el.setAttribute("data-gov-clause", "D1 C1");
    el.setAttribute("data-build-seal", "COMPANION-T4-EDU-20261228");
    el.style.cssText =
      "max-width:42rem;margin:0.55rem auto 0.75rem;padding:0.75rem 1rem;" +
      "border-radius:var(--cs-radius-plaque,16px);" +
      "border:1px solid var(--cs-edge-soft,rgba(201,162,39,.28));" +
      "background:var(--cs-plaque,linear-gradient(165deg,rgba(12,28,22,.97),rgba(7,16,13,.99)));" +
      "color:var(--cs-text,#e8f0ec);box-sizing:border-box;";
    el.innerHTML =
      '<p style="margin:0;font-size:0.65rem;letter-spacing:0.07em;color:var(--cs-gold,#e8d5a3)">EDUCATIONAL COMPANION</p>' +
      '<p style="margin:0.35rem 0 0;font-size:0.8rem;line-height:1.45;color:var(--cs-muted,rgba(232,240,236,.85))">' +
      "Clarity Companion is a private study and reminder path on this device. " +
      "It is <strong style=\"color:var(--cs-text)\">not a fatwa desk</strong>, not a court, " +
      "not an accredited seminary, and not a grade of īmān. Prefer a local teacher and community for rulings." +
      "</p>" +
      '<p style="margin:0.4rem 0 0;font-size:0.72rem">' +
      '<a href="/charter/" style="color:var(--cs-gold-deep,#c9a227)">Charter</a> · ' +
      '<a href="/" style="color:var(--cs-gold-deep,#c9a227)">Port</a> · ' +
      '<a href="/docs/governance/" style="color:var(--cs-gold-deep,#c9a227)">Governance</a>' +
      "</p>";
    var anchor =
      d.getElementById("cu-companion-theme-pills") ||
      d.querySelector(".cs-room-nav") ||
      d.querySelector(".companion-banner-shell") ||
      null;
    if (anchor && anchor.parentNode) {
      if (anchor.nextSibling) anchor.parentNode.insertBefore(el, anchor.nextSibling);
      else anchor.parentNode.appendChild(el);
    } else if (d.body) {
      d.body.insertBefore(el, d.body.firstChild);
    }
  }

  function boot() {
    inject();
    setTimeout(inject, 400);
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  g.ClarityCompanionEduPlaque = { version: "20261228T4" };
})(typeof window !== "undefined" ? window : this, document);
