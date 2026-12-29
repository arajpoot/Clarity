/*! companion-edu-plaque-v1.js · T4c About footer only
 * 1) Remove plaque from every non-About surface (incl. Notes hero)
 * 2) On About: place at bottom of tab section, not in hero
 * 3) Strip hero disclaimer lines on all tabs
 * Educational only — not a fatwa
 */
(function (g, d) {
  "use strict";
  g.__CU_EDU_PLAQUE_V1__ = true;

  var HERO_DISC_RE =
    /educational\s+only|not a fatwa|not a grade of\s*īmān|not a grade of iman|prefer a local teacher|not an accredited|not a court/i;

  function tabName() {
    var t = (d.body && d.body.getAttribute("data-cs-tab")) || "";
    if (t) return t;
    try {
      if (g.ClarityTabThemeHard && g.ClarityTabThemeHard.apply) {
        /* hardener may set attr */
      }
    } catch (e) {}
    return t || "reminder";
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

  function removeAllPlaques() {
    d.querySelectorAll("#cu-companion-edu-plaque").forEach(function (el) {
      if (el.parentNode) el.parentNode.removeChild(el);
    });
  }

  function stripHeroDisclaimers() {
    var heroes = d.querySelectorAll(
      '.tab-hero, .cm-hero, .rp-hero, .notes-hero, .about-hero, .reminder-hero, .reflection-hero, .action-hero, [class*="hero"], .cs-plaque.hero'
    );
    heroes.forEach(function (hero) {
      hero.querySelectorAll("p, .edu-line, .cs-edu-only, .disclaimer, .hero-disclaimer, small, .muted").forEach(function (p) {
        var tx = (p.textContent || "").replace(/\s+/g, " ").trim();
        if (tx.length < 220 && HERO_DISC_RE.test(tx)) {
          p.setAttribute("data-cu-hero-disc-stripped", "1");
          p.style.display = "none";
        }
      });
      /* nested edu boxes wrongly inside hero */
      hero.querySelectorAll("#cu-companion-edu-plaque, [data-edu-disclaimer], .edu-plaque").forEach(function (n) {
        if (n.parentNode) n.parentNode.removeChild(n);
      });
    });
  }

  function buildPlaque() {
    var el = d.createElement("aside");
    el.id = "cu-companion-edu-plaque";
    el.setAttribute("role", "note");
    el.setAttribute("data-gov-clause", "D1 C1");
    el.setAttribute("data-build-seal", "COMPANION-T4C-ABOUT-FOOTER-20261228");
    el.style.cssText =
      "max-width:42rem;margin:1.25rem auto 1.5rem;padding:0.85rem 1.05rem;" +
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
    return el;
  }

  function placeAboutFooter() {
    removeAllPlaques();
    stripHeroDisclaimers();
    if (tabName() !== "about") return;
    var root = aboutRoot();
    if (!root) {
      /* about content may be full #cs-mount when about active */
      root = d.getElementById("cs-mount") || d.querySelector("#room-content") || null;
    }
    if (!root) return;
    if (root.querySelector("#cu-companion-edu-plaque")) return;
    var el = buildPlaque();
    /* prefer explicit section stack bottom */
    var sections = root.querySelectorAll("section, article, .cs-plaque, .card");
    if (sections.length) {
      var last = sections[sections.length - 1];
      if (last.parentNode) {
        if (last.nextSibling) last.parentNode.insertBefore(el, last.nextSibling);
        else last.parentNode.appendChild(el);
        return;
      }
    }
    root.appendChild(el);
  }

  function boot() {
    placeAboutFooter();
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  g.addEventListener("clarity:tab-mounted", boot);
  g.addEventListener("clarity:tabchange", boot);
  g.addEventListener("hashchange", boot);
  setTimeout(boot, 300);
  setTimeout(boot, 900);
  setTimeout(boot, 1800);
  /* observe mount swaps */
  try {
    var obs = new MutationObserver(function () {
      stripHeroDisclaimers();
      if (tabName() !== "about") removeAllPlaques();
      else placeAboutFooter();
    });
    if (d.body) {
      obs.observe(d.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-cs-tab"] });
    }
  } catch (e) {}

  g.ClarityCompanionEduPlaque = {
    version: "20261228T4C",
    place: "about-footer-only",
    refresh: boot
  };
})(typeof window !== "undefined" ? window : this, document);
