/*! companion-edu-plaque-v1.js · T4b About-only
 * Educational disclaimer lives on About tab — not above companion banner
 * Removes any top-level plaque left by older builds
 * Educational only — not a fatwa
 */
(function (g, d) {
  "use strict";
  if (g.__CU_EDU_PLAQUE_V1__) {
    /* continue — re-bind */
  }
  g.__CU_EDU_PLAQUE_V1__ = true;

  function removeTopPlaques() {
    d.querySelectorAll("#cu-companion-edu-plaque").forEach(function (el) {
      /* keep if inside about tab root */
      var about =
        el.closest('[data-clarity-tab="about"]') ||
        el.closest('[data-tab-owned="about"]') ||
        el.closest('[data-cs-tab-panel="about"]') ||
        el.closest("#tab-about") ||
        el.closest('[data-self-contained="about"]');
      if (!about && el.parentNode) el.parentNode.removeChild(el);
    });
  }

  function aboutRoot() {
    return (
      d.querySelector('[data-clarity-tab="about"]') ||
      d.querySelector('[data-tab-owned="about"]') ||
      d.querySelector('[data-self-contained="about"]') ||
      d.querySelector("#tab-about") ||
      d.querySelector('[data-cs-tab-panel="about"]') ||
      null
    );
  }

  function isAbout() {
    var t = (d.body && d.body.getAttribute("data-cs-tab")) || "";
    if (t === "about") return true;
    if (aboutRoot()) {
      var root = aboutRoot();
      if (root.offsetParent !== null || root.querySelector) return t === "about" || !!root.closest("#cs-mount");
    }
    return t === "about";
  }

  function injectAbout() {
    removeTopPlaques();
    if (!isAbout()) return;
    var root = aboutRoot() || d.querySelector("#cs-mount") || d.body;
    if (!root) return;
    if (root.querySelector("#cu-companion-edu-plaque")) return;
    var el = d.createElement("aside");
    el.id = "cu-companion-edu-plaque";
    el.setAttribute("role", "note");
    el.setAttribute("data-gov-clause", "D1 C1");
    el.setAttribute("data-build-seal", "COMPANION-T4B-ABOUT-20261228");
    el.style.cssText =
      "max-width:42rem;margin:0.75rem auto 1rem;padding:0.75rem 1rem;" +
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
    var h1 = root.querySelector("h1");
    if (h1 && h1.parentNode) h1.parentNode.insertBefore(el, h1.nextSibling);
    else root.insertBefore(el, root.firstChild);
  }

  function boot() {
    removeTopPlaques();
    injectAbout();
    setTimeout(function () {
      removeTopPlaques();
      injectAbout();
    }, 400);
    setTimeout(function () {
      removeTopPlaques();
      injectAbout();
    }, 1200);
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  g.addEventListener("clarity:tab-mounted", boot);
  g.addEventListener("clarity:tabchange", boot);
  g.addEventListener("hashchange", boot);
  g.ClarityCompanionEduPlaque = { version: "20261228T4B", place: "about-only" };
})(typeof window !== "undefined" ? window : this, document);
