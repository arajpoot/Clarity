/*! companion-path-visibility-v1.js
 * Curriculum wiring: show content by path stage · Daʿī / unlockedAll = all
 * Notes + About tabs never path-gated
 * Educational path only — not a fatwa · not a grade of īmān
 */
(function (w, d) {
  "use strict";
  if (w.__CLARITY_PATH_VIS_UF__) return;
  w.__CLARITY_PATH_VIS_UF__ = "20261201UF";
  if (w.__COMPANION_PATH_VIS_V1__) return;
  w.__COMPANION_PATH_VIS_V1__ = "20261201UF";

  var STAGES = ["seeker", "new_muslim", "practicing", "dai"];
  var KEY = "clarity_path_v1";
  var LEGACY = "cu_companion_path_v1";

  /* Tab policy: which rail tabs are fully independent of path */
  var ALWAYS_TABS = { notes: 1, about: 1 };

  /* Default min-stage for Reminder plaques if not stamped */
  var TAB_DEFAULTS = {"reality": {"reality-verse-top": "seeker", "reality-study-path": "seeker", "seerah-live-card": "seeker", "samina-card": "seeker", "mercy-path-card": "seeker", "calling-adab-card": "new_muslim", "deepen-study-card": "seeker", "weekly-review-card": "practicing", "israeliyat-card": "dai", "tibbe-nabwi-card": "practicing", "asma-names-lecture-card": "new_muslim", "sealed-nectar-card": "practicing", "tajalliyat-lecture-card": "dai", "p5-deep-reality": "dai"}, "reflection": {"heart-work-tazkiyah": "seeker", "reflection-deep-learning": "new_muslim", "tajweed-live-card": "practicing", "furnish-grave-card": "seeker", "tawbah-nasuhah-card": "seeker", "night-breath-card": "seeker", "soul-compass-card": "new_muslim", "reflection-media-restored": "practicing"}, "action": {"cs-tab-hero": "seeker", "guard-tongue-card": "seeker", "steady-deeds-card": "seeker", "building-pillars-card": "new_muslim", "hell-sins-card": "practicing", "hifz-coach-card": "practicing", "seerah-mirror-card": "practicing", "tajweed-live-card": "practicing", "tajweed-path-card": "practicing", "tj-lmr-score-card": "practicing", "hajj-guide-card": "dai", "hajj-checklist-card": "dai", "ilm-pathway-card": "new_muslim", "r7-r8-inner": "seeker", "r7-r8-enrichment": "practicing"}};
  var REMINDER_DEFAULTS = {
    "rp-map": "seeker",
    "rp-commands": "seeker",
    "rp-names": "seeker",
    "rp-samina": "seeker",
    "rp-spark": "seeker",
    "rp-pname": "seeker",
    "rp-verse": "seeker",
    "rp-path-curriculum": "new_muslim",
    "rp-ilm": "new_muslim",
    "tafseer-studio-card": "practicing",
    "rp-char": "practicing",
    "rp-deepen": "seeker",
    "rp-craft": "practicing",
    "rp-sources": "seeker"
  };

  function norm(g) {
    g = String(g || "seeker").toLowerCase().replace(/\s+/g, "_");
    if (g === "daily" || g === "daily_muslim") return "practicing";
    if (g === "new" || g === "newmuslim") return "new_muslim";
    if (STAGES.indexOf(g) < 0) return "seeker";
    return g;
  }
  function idx(s) {
    var i = STAGES.indexOf(norm(s));
    return i < 0 ? 0 : i;
  }
  function state() {
    if (w.ClarityPathProgress && ClarityPathProgress.load) {
      try {
        return ClarityPathProgress.load();
      } catch (e) {}
    }
    try {
      var o = JSON.parse(localStorage.getItem(KEY) || "null");
      if (o && o.stage) return o;
    } catch (e2) {}
    try {
      return { stage: norm(localStorage.getItem(LEGACY) || "seeker"), unlockedAll: false, rites: {} };
    } catch (e3) {
      return { stage: "seeker", unlockedAll: false, rites: {} };
    }
  }
  function activeTab() {
    try {
      var b = d.querySelector(
        ".cs-door button.is-active, [data-rail-tab].is-active, .cs-tab-rail button.is-active, nav [aria-current='page']"
      );
      if (b) {
        return (
          b.getAttribute("data-rail-tab") ||
          b.getAttribute("data-tab") ||
          (b.getAttribute("href") || "").replace(/^#/, "") ||
          ""
        ).toLowerCase();
      }
    } catch (e) {}
    try {
      var h = (w.location.hash || "").replace(/^#/, "").toLowerCase();
      if (h) return h;
    } catch (e2) {}
    return "reminder";
  }
  function show(el) {
    if (!el) return;
    el.classList.remove("is-path-soft", "cpp-path-hidden");
    el.style.removeProperty("display");
    el.removeAttribute("hidden");
    el.setAttribute("data-path-visible", "1");
    el.removeAttribute("data-force-hide");
  }
  function softHide(el) {
    if (!el) return;
    /* Soft: collapse from flow for curriculum clarity, not permanent destruction */
    el.classList.add("is-path-soft");
    el.style.setProperty("display", "none", "important");
    el.setAttribute("hidden", "");
    el.setAttribute("data-path-visible", "0");
    el.setAttribute("data-force-hide", "1");
  }
  function minFor(el) {
    var m =
      el.getAttribute("data-path-min") ||
      el.getAttribute("data-cs-path-min") ||
      el.getAttribute("data-cs-path-only") ||
      "";
    if (m) {
      m = m.split(/[\s,]+/)[0];
      return norm(m === "daily" ? "practicing" : m);
    }
    var id = el.id || "";
    var tab = activeTab();
    if (TAB_DEFAULTS[tab] && TAB_DEFAULTS[tab][id]) return TAB_DEFAULTS[tab][id];
    if (REMINDER_DEFAULTS[id]) return REMINDER_DEFAULTS[id];
    var arch = el.getAttribute("data-arch-level");
    if (arch === "1") return "seeker";
    if (arch === "2") return "new_muslim";
    if (arch === "3") return "practicing";
    if (arch === "4" || arch === "5") return "practicing";
    return "seeker";
  }
  function apply() {
    var st = state();
    var stage = norm(st.stage || "seeker");
    var all = !!st.unlockedAll || stage === "dai";
    var tab = activeTab();

    /* Notes + About: never gate mount content */
    if (ALWAYS_TABS[tab]) {
      var rootAlways = d.getElementById("cs-mount");
      if (rootAlways) {
        rootAlways.querySelectorAll("section, [id$='-card'], .cs-plaque").forEach(show);
      }
      paintRail(stage, all);
      return;
    }

    var root = d.getElementById("cs-mount") || d;
    var nodes = root.querySelectorAll(
      "section.cs-plaque, section[id], [id$='-card'], #tafseer-studio-card, [data-path-min], [data-cs-path-only], [data-arch-level]"
    );
    nodes.forEach(function (el) {
      if (el.closest && el.closest("#cs-path-progress-p0")) return;
      var need = minFor(el);
      if (all || idx(stage) >= idx(need)) show(el);
      else softHide(el);
    });
    paintRail(stage, all);
  }
  function paintRail(stage, all) {
    /* Rail tabs stay clickable; optional soft label only — Notes/About never locked */
    d.querySelectorAll("[data-rail-tab], .cs-door button, .cs-tab-rail button").forEach(function (btn) {
      var id = (
        btn.getAttribute("data-rail-tab") ||
        btn.getAttribute("data-tab") ||
        (btn.textContent || "")
      )
        .toLowerCase()
        .trim();
      if (/note/.test(id)) id = "notes";
      if (/about/.test(id)) id = "about";
      btn.classList.remove("is-path-tab-locked");
      btn.removeAttribute("data-path-tab-locked");
      if (ALWAYS_TABS[id]) return;
      /* tabs themselves remain open; content inside filters */
    });
  }

  function boot() {
    apply();
    d.addEventListener("clarity:tab-mounted", function () {
      setTimeout(apply, 40);
      setTimeout(apply, 200);
    });
    d.addEventListener("clarity:path-stage", function () {
      setTimeout(apply, 20);
    });
    d.addEventListener("clarity:path-rite", function () {
      setTimeout(apply, 20);
    });
    d.addEventListener("click", function (ev) {
      var b = ev.target && ev.target.closest && ev.target.closest("[data-cs-path], [data-rail-tab], .cs-door button");
      if (b) setTimeout(apply, 30);
    });
    var m = d.getElementById("cs-mount");
    if (m && w.MutationObserver) {
      var t = null;
      var applying = false;
      new MutationObserver(function () {
        try {
          var tab = (d.body && d.body.getAttribute("data-active-tab")) || "";
          /* Notes/About: path gov must not thrash on every list/quiz DOM write */
          if (tab === "notes" || tab === "about") return;
        } catch (e0) {}
        if (applying) return;
        if (t) clearTimeout(t);
        t = setTimeout(function () {
          applying = true;
          try { apply(); } finally { applying = false; }
        }, 200);
      }).observe(m, { childList: true, subtree: true });
    }
  }
  w.ClarityPathVisibility = { apply: apply, state: state };
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
})(window, document);
