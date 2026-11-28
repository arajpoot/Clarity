/*! companion-path-align-v1.js · Learning path tiles → RRRA section realign
 * Reads data-cs-path tiles · filters data-cs-path-only · focus ribbon
 * Educational only — not a fatwa · Version 20261128PATH
 */
(function (w, d) {
  "use strict";
  if (w.__COMPANION_PATH_ALIGN_V1__) return;
  w.__COMPANION_PATH_ALIGN_V1__ = true;

  var LS = "cu_companion_path_v1";
  var LABELS = {
    seeker: "Seeker · Wake the heart",
    new_muslim: "New Muslim · Establish pillars",
    practicing: "Daily Muslim · Craft & consistency",
    dai: "Aspiring Daʿī · Transmit light"
  };
  var FOCUS_TAB = {
    seeker: "reminder",
    new_muslim: "reminder",
    practicing: "action",
    dai: "action"
  };
  var WEEK = {
    seeker: [
      "Remember death with one short duʿāʾ",
      "Read one short reminder with presence",
      "One seerah spark — character, not trivia",
      "Guard the tongue for one sitting",
      "Give a small hidden charity if able",
      "Review the week with honesty",
      "Rest the heart — gratitude list"
    ],
    new_muslim: [
      "Wudūʾ steps slowly, once with care",
      "One prayer on time with calm",
      "Learn meaning of the shahāda again",
      "Short sūrah practice (al-Fātiḥah focus)",
      "Ask one question to a trusted teacher",
      "Meet a merciful community moment",
      "Review pillars — no overwhelm"
    ],
    practicing: [
      "Qurʾān page with tajweed awareness",
      "One calligraphy or writing of basmala",
      "Deed ledger — one act logged",
      "Seerah mirror — match a trait today",
      "Family kindness as ʿibādah",
      "Weekly review of habits",
      "Teach one small benefit to someone"
    ],
    dai: [
      "Check a source before sharing",
      "Daʿwah with adab — one gentle conversation",
      "Study one evidence with humility",
      "Family legacy note (educational)",
      "Correct a mistake you made publicly, softly",
      "Protect time for your own ʿibādah",
      "Plan next week’s light — not volume"
    ]
  };

  function qs(sel, root) {
    try {
      return (root || d).querySelector(sel);
    } catch (e) {
      return null;
    }
  }

  function norm(p) {
    p = String(p || "seeker").toLowerCase().replace(/\s+/g, "_");
    if (p === "daily" || p === "daily_muslim") return "practicing";
    if (p === "new" || p === "newmuslim") return "new_muslim";
    if (p === "da'i" || p === "daʿī" || p === "da'ī" || p === "aspiring") return "dai";
    if (["seeker", "new_muslim", "practicing", "dai"].indexOf(p) >= 0) return p;
    return "seeker";
  }

  function getPath() {
    try {
      var b = qs("[data-cs-path].is-active");
      if (b) return norm(b.getAttribute("data-cs-path"));
    } catch (e) {}
    try {
      return norm(localStorage.getItem(LS) || localStorage.getItem("clarity_cs_path") || "seeker");
    } catch (e2) {
      return "seeker";
    }
  }

  function setPath(p) {
    p = norm(p);
    try {
      localStorage.setItem(LS, p);
      localStorage.setItem("clarity_cs_path", p);
    } catch (e) {}
    try {
      d.documentElement.setAttribute("data-cs-path", p);
      if (d.body) d.body.setAttribute("data-cs-path", p);
    } catch (e2) {}
    d.querySelectorAll("[data-cs-path]").forEach(function (btn) {
      var on = norm(btn.getAttribute("data-cs-path")) === p;
      btn.classList.toggle("is-active", on);
      try {
        btn.setAttribute("aria-pressed", on ? "true" : "false");
      } catch (e3) {}
    });
    return p;
  }

  function isNotes() {
    var btn =
      qs('#clarity-door-rail [data-rail-tab="notes"].is-active') ||
      qs('.cs-door [data-rail-tab="notes"].is-active');
    return !!btn;
  }

  function alignSections(path) {
    path = norm(path);
    var mount = qs("#cs-mount");
    if (!mount) return;

    /* Notes: leave path-only to NOTES3 calm (all hidden) */
    if (isNotes()) return;

    mount.querySelectorAll("[data-cs-path-only]").forEach(function (el) {
      var only = norm(el.getAttribute("data-cs-path-only"));
      if (only === path) {
        el.removeAttribute("data-cn-path-hide");
        try {
          el.style.removeProperty("display");
          el.style.removeProperty("visibility");
        } catch (e) {}
        el.hidden = false;
      } else {
        el.setAttribute("data-cn-path-hide", "1");
        try {
          el.style.setProperty("display", "none", "important");
        } catch (e2) {}
      }
    });
  }

  function dayIndex() {
    /* stable day of week 0–6 */
    return new Date().getDay() % 7;
  }

  function ensureRibbon(path) {
    path = norm(path);
    var ribbon = qs("#cn-path-ribbon");
    if (!ribbon) {
      ribbon = d.createElement("div");
      ribbon.id = "cn-path-ribbon";
      ribbon.setAttribute("role", "status");
    }
    var label = LABELS[path] || path;
    var deeds = WEEK[path] || WEEK.seeker;
    var deed = deeds[dayIndex()] || deeds[0];
    var tabHint = FOCUS_TAB[path] || "reminder";
    ribbon.innerHTML =
      "<strong>" +
      label +
      "</strong>" +
      '<div class="cn-path-deed"><span style="opacity:.85">Today’s path light · </span>' +
      deed +
      "</div>" +
      '<p class="cn-path-foot">Sections tagged for this path stay visible · others rest · educational only — not a fatwa · prefer tab: ' +
      tabHint +
      "</p>";

    /* place after path grid / focus strip */
    var focus = qs("#cs-focus-path");
    var focusCard = focus && focus.closest ? focus.closest("section, .cs-plaque, .card, div") : null;
    var pathSec = qs(".cs-path");
    var anchor = focusCard || pathSec;
    if (anchor && anchor.parentNode) {
      if (anchor.nextSibling) anchor.parentNode.insertBefore(ribbon, anchor.nextSibling);
      else anchor.parentNode.appendChild(ribbon);
    } else if (qs("#cs-mount")) {
      /* ribbon is global under path, not inside mount */
    }
    ribbon.removeAttribute("hidden");
    return ribbon;
  }

  function polishFocus(path) {
    path = norm(path);
    var el = qs("#cs-focus-path");
    if (!el) return;
    var short = {
      seeker: "Seeker · reminder",
      new_muslim: "New Muslim · pillars",
      practicing: "Daily · craft",
      dai: "Daʿī · transmit"
    };
    el.textContent = short[path] || path + " · focus";
  }

  function apply(path, opts) {
    opts = opts || {};
    path = setPath(path || getPath());
    alignSections(path);
    polishFocus(path);
    ensureRibbon(path);
    try {
      d.dispatchEvent(
        new CustomEvent("clarity:path-changed", { detail: { path: path } })
      );
      w.dispatchEvent(
        new CustomEvent("clarity:path-changed", { detail: { path: path } })
      );
    } catch (e) {}
    if (opts.nudgeTab && FOCUS_TAB[path]) {
      /* soft: do not force tab switch — only highlight */
    }
  }

  function onTileClick(ev) {
    var t = ev.target && ev.target.closest && ev.target.closest("[data-cs-path]");
    if (!t) return;
    var p = t.getAttribute("data-cs-path");
    if (!p) return;
    apply(p);
    setTimeout(function () {
      apply(p);
    }, 100);
    setTimeout(function () {
      apply(getPath());
    }, 500);
  }

  function onTab() {
    setTimeout(function () {
      apply(getPath());
    }, 80);
    setTimeout(function () {
      apply(getPath());
    }, 400);
  }

  d.addEventListener("click", onTileClick, true);
  d.addEventListener("clarity:tab-mounted", onTab);
  w.addEventListener("clarity:tab-mounted", onTab);

  function boot() {
    apply(getPath());
    setTimeout(function () {
      apply(getPath());
    }, 600);
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  w.addEventListener("load", function () {
    setTimeout(boot, 300);
  });

  try {
    var mo = new MutationObserver(function () {
      if (isNotes()) return;
      alignSections(getPath());
    });
    mo.observe(d.documentElement, { childList: true, subtree: true });
  } catch (e) {}

  w.CompanionPathAlign = {
    apply: apply,
    getPath: getPath,
    version: "20261128PATH"
  };
})(window, document);
