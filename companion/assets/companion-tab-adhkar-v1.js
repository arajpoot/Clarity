/*! companion-tab-adhkar-v1 · restore bottom adhkār chips with tab selection
 * Educational wording only — not a fatwa. Verify with Qur’an, Sunnah, qualified teacher.
 * Companion only.
 */
(function (w, d) {
  "use strict";
  function roomOk() {
    try {
      var p = (w.location && w.location.pathname) || "";
      if (p.indexOf("/campus") === 0 || p.indexOf("/amana") === 0 || p.indexOf("/daily") === 0) return false;
      return p.indexOf("/companion") === 0;
    } catch (e) {
      return false;
    }
  }
  if (!roomOk()) return;
  if (w.__COMPANION_TAB_ADHKAR_V1__) return;
  w.__COMPANION_TAB_ADHKAR_V1__ = "20261202A1";

  /* Short authentic adhkār — educational wording */
  var BANK = {
    reminder: {
      kicker: "Adhkār · Reminder",
      ar: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
      en: "Glory be to Allah and His is the praise.",
      ref: "Bukhari & Muslim — educational wording"
    },
    reality: {
      kicker: "Adhkār · Reality",
      ar: "لَا إِلَهَ إِلَّا اللَّهُ",
      en: "There is no god but Allah.",
      ref: "Best of dhikr — educational wording"
    },
    reflection: {
      kicker: "Adhkār · Reflection",
      ar: "أَسْتَغْفِرُ اللَّهَ",
      en: "I seek Allah’s forgiveness.",
      ref: "Qur’an & Sunnah — educational wording"
    },
    action: {
      kicker: "Adhkār · Action",
      ar: "بِسْمِ اللَّهِ",
      en: "In the name of Allah.",
      ref: "Begin works with His name — educational wording"
    },
    notes: {
      kicker: "Adhkār · Notes",
      ar: "رَبِّ زِدْنِي عِلْمًا",
      en: "My Lord, increase me in knowledge.",
      ref: "Qur’an 20:114 — educational wording"
    },
    about: {
      kicker: "Adhkār · About",
      ar: "الْحَمْدُ لِلَّهِ",
      en: "All praise is for Allah.",
      ref: "Qur’an — educational wording"
    }
  };

  var CSS = [
    "#cs-tab-adhkar.cs-tab-adhkar {",
    "  display: block !important;",
    "  visibility: visible !important;",
    "  opacity: 1 !important;",
    "  position: relative;",
    "  z-index: 35;",
    "  margin: 0.35rem 0.75rem 0.5rem;",
    "  padding: 0.55rem 0.85rem;",
    "  border-radius: 12px;",
    "  border: 1px solid rgba(197,164,110,.28);",
    "  background: rgba(8,18,14,.72);",
    "  color: #e8d5a3;",
    "  pointer-events: none;",
    "}",
    "#cs-tab-adhkar .cs-tab-adhkar-kicker { margin: 0 0 .2rem; font-size: .72rem; letter-spacing: .04em; opacity: .8; text-transform: uppercase; }",
    "#cs-tab-adhkar .cs-tab-adhkar-ar { margin: 0; font-size: 1.05rem; line-height: 1.5; }",
    "#cs-tab-adhkar .cs-tab-adhkar-en { margin: .15rem 0 0; font-size: .88rem; opacity: .92; }",
    "#cs-tab-adhkar .cs-tab-adhkar-ref { margin: .2rem 0 0; font-size: .72rem; opacity: .7; }",
    "html[data-clarity-room=companion] .cs-door { z-index: 40; }",
    "/* Reflection: one more quiet pass */",
    "html[data-clarity-room=companion] body[data-active-tab=reflection] #cs-mount iframe[data-night-defer='1'],",
    "html[data-clarity-room=companion] body[data-active-tab=reflection] #cs-mount iframe[data-calm-deferred='1'] {",
    "  display: none !important;",
    "}",
    "html[data-clarity-room=companion] body[data-active-tab=reflection] #cs-mount .cs-plaque + .cs-plaque + .cs-plaque + .cs-plaque {",
    "  opacity: .92;",
    "}"
  ].join("\n");

  function injectCss() {
    if (d.getElementById("companion-tab-adhkar-css")) return;
    var s = d.createElement("style");
    s.id = "companion-tab-adhkar-css";
    s.textContent = CSS;
    (d.head || d.documentElement).appendChild(s);
  }

  function ensureBar() {
    var el = d.getElementById("cs-tab-adhkar");
    if (el) return el;
    el = d.createElement("div");
    el.id = "cs-tab-adhkar";
    el.className = "cs-tab-adhkar is-on";
    el.setAttribute("role", "status");
    el.setAttribute("aria-live", "polite");
    el.innerHTML =
      '<p class="cs-tab-adhkar-kicker" id="cs-tab-adhkar-kicker"></p>' +
      '<p class="cs-tab-adhkar-ar" id="cs-tab-adhkar-ar" dir="rtl" lang="ar"></p>' +
      '<p class="cs-tab-adhkar-en" id="cs-tab-adhkar-en"></p>' +
      '<p class="cs-tab-adhkar-ref" id="cs-tab-adhkar-ref"></p>';
    var rail = d.getElementById("clarity-door-rail") || d.querySelector(".cs-door");
    if (rail && rail.parentNode) rail.parentNode.insertBefore(el, rail);
    else (d.body || d.documentElement).appendChild(el);
    return el;
  }

  function apply(tab) {
    tab = String(tab || "reminder").toLowerCase();
    var entry = BANK[tab] || BANK.reminder;
    injectCss();
    var root = ensureBar();
    try { root.classList.add("is-on"); } catch (e0) {}
    try { root.removeAttribute("hidden"); } catch (e1) {}
    try {
      if (root.style && typeof root.style.removeProperty === "function") root.style.removeProperty("display");
      else if (root.style) root.style.display = "";
    } catch (e2) {}
    var k = d.getElementById("cs-tab-adhkar-kicker");
    var ar = d.getElementById("cs-tab-adhkar-ar");
    var en = d.getElementById("cs-tab-adhkar-en");
    var ref = d.getElementById("cs-tab-adhkar-ref");
    if (k) k.textContent = entry.kicker;
    if (ar) ar.textContent = entry.ar;
    if (en) en.textContent = entry.en;
    if (ref) ref.textContent = entry.ref;
    try {
      root.setAttribute("data-adhkar-tab", tab);
    } catch (e) {}
  }

  function currentTab() {
    try {
      var a = d.body && d.body.getAttribute("data-active-tab");
      if (a) return a;
    } catch (e) {}
    try {
      if (w.ClarityCompanionShell && w.ClarityCompanionShell.getTab) return w.ClarityCompanionShell.getTab();
    } catch (e2) {}
    try {
      if (w.ClarityTabPersistV2 && w.ClarityTabPersistV2.read) return w.ClarityTabPersistV2.read();
    } catch (e3) {}
    return "reminder";
  }

  function boot() {
    injectCss();
    ensureBar();
    apply(currentTab());
  }

  d.addEventListener("clarity:tab-mounted", function (ev) {
    var t = "";
    try {
      t = String((ev.detail && ev.detail.tab) || "");
    } catch (e) {}
    apply(t || currentTab());
  });

  /* Rail selection also updates adhkār (capture, after night solid) */
  d.addEventListener(
    "click",
    function (ev) {
      var btn = ev.target && ev.target.closest && ev.target.closest("[data-rail-tab]");
      if (!btn) return;
      var id = btn.getAttribute("data-rail-tab");
      if (id) setTimeout(function () { apply(id); }, 30);
    },
    true
  );

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  w.addEventListener("load", function () { setTimeout(function () { apply(currentTab()); }, 100); });

  w.ClarityTabAdhkar = { version: "20261202A1", apply: apply, bank: BANK };
})(window, document);
