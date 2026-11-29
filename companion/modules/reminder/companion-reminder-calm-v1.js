/*! companion-reminder-calm-v1.js · CALM4 nuclear + fetch recovery
 * Educational only — not a fatwa · Version 20261129CALM4
 */
(function (w, d) {
  "use strict";
  if (w.__COMPANION_REMINDER_CALM4__) return;
  w.__COMPANION_REMINDER_CALM4__ = true;

  var FALLBACK = "\n<section id=\"cn-rem-hero\" class=\"cs-plaque\" data-rrra=\"reminder\">\n  <p class=\"cn-rem-kicker\">\u2726 Reminder \u00b7 remember &amp; obey</p>\n  <h2>Live one Name \u00b7 one command \u00b7 one small act</h2>\n  <p class=\"cn-rem-lead\">Arabic first. Then meaning. Then a deed that fits. Educational only \u2014 not a fatwa.</p>\n  <div class=\"cn-rem-chips\"><span>Educational only</span><span>Not a fatwa</span><span>Calm scroll</span></div>\n</section>\n<section class=\"cs-plaque\" id=\"cs-tab-hero\" data-rrra=\"reminder\">\n  <h2>Living with the Beautiful Names</h2>\n  <p class=\"lead\">Allah\u2019s Names shape how the servant hopes, fears, and acts. Qur\u02be\u0101n 7:180.</p>\n  <p class=\"arabic\" dir=\"rtl\" lang=\"ar\" style=\"font-size:1.5rem;color:#e8d5a3\">\u0627\u0644\u0631\u064e\u0651\u062d\u0652\u0645\u064e\u0670\u0646\u064f</p>\n  <p><strong>ar-Ra\u1e25m\u0101n</strong> \u2014 The Most Merciful.</p>\n  <p class=\"td-src\">Educational only \u2014 not a fatwa. Open full Reminder when the network returns for live rotation.</p>\n</section>\n<section class=\"cs-plaque\" id=\"commands-card\" data-rrra=\"reminder\">\n  <h2>\ud83d\udcdc Allah\u2019s Commands to the Believers</h2>\n  <p class=\"lead\">\u064a\u064e\u0627 \u0623\u064e\u064a\u064f\u0651\u0647\u064e\u0627 \u0627\u0644\u064e\u0651\u0630\u0650\u064a\u0646\u064e \u0622\u0645\u064e\u0646\u064f\u0648\u0627 \u2014 one command lived today.</p>\n  <p class=\"arabic\" dir=\"rtl\" lang=\"ar\">\u064a\u064e\u0670\u0653\u0623\u064e\u064a\u064f\u0651\u0647\u064e\u0627 \u0671\u0644\u064e\u0651\u0630\u0650\u064a\u0646\u064e \u0621\u064e\u0627\u0645\u064e\u0646\u064f\u0648\u0627\u06df \u0671\u0633\u0652\u062a\u064e\u0639\u0650\u064a\u0646\u064f\u0648\u0627\u06df \u0628\u0650\u0671\u0644\u0635\u064e\u0651\u0628\u0652\u0631\u0650 \u0648\u064e\u0671\u0644\u0635\u064e\u0651\u0644\u064e\u0648\u0670\u0629\u0650</p>\n  <p>Qur\u02be\u0101n 2:153 \u00b7 Seek help through patience and prayer. Educational only \u2014 not a fatwa.</p>\n  <p><a href=\"https://quran.com/2/153\" target=\"_blank\" rel=\"noopener\">Open on Quran.com</a></p>\n</section>\n<section class=\"cs-plaque\" id=\"prophetic-spark-card\" data-rrra=\"reminder\">\n  <h2>Prophetic spark</h2>\n  <p>\u201cThe strong person is the one who controls himself when angry.\u201d</p>\n  <p class=\"td-src\">Bukh\u0101r\u012b &amp; Muslim \u2014 educational wording \u00b7 verify on Sunnah.com \u00b7 not a fatwa.</p>\n</section>\n<section class=\"cs-plaque cn-door-card\" id=\"cn-door-tafseer\">\n  <h2>Tafs\u012br studio</h2>\n  <p>Opens when the full tab loads. One \u0101yah path \u2014 educational only.</p>\n</section>\n<section class=\"cs-plaque cn-door-card\" id=\"cn-door-siq\">\n  <h2>Sharia IQ</h2>\n  <p>Self-check quiz when the full tab loads. Not a fatwa.</p>\n</section>\n";

  var DEEP = ["tafseer-studio-card", "fiqh-quiz-card"];
  var DOOR_META = {
    "tafseer-studio-card": { door: "cn-door-tafseer", title: "Tafsīr studio", blurb: "One āyah path. Opens on demand — keeps scroll calm." },
    "fiqh-quiz-card": { door: "cn-door-siq", title: "Sharia IQ & Daily Fiqh", blurb: "Self-check quiz. Verify with authentic sources. Not a fatwa." }
  };

  function qs(sel, root) {
    try { return (root || d).querySelector(sel); } catch (e) { return null; }
  }

  function isReminder() {
    var btn = qs('#clarity-door-rail [data-rail-tab="reminder"].is-active') || qs('.cs-door [data-rail-tab="reminder"].is-active');
    if (btn) return true;
    try {
      return (d.body.getAttribute("data-cs-tab") || d.body.getAttribute("data-active-tab") || "") === "reminder";
    } catch (e) { return false; }
  }

  function mount() {
    return qs('#cs-mount [data-cs-mounted="reminder"]') || qs("#cs-mount");
  }

  function nukeDeep() {
    DEEP.forEach(function (id) {
      var el = d.getElementById(id);
      if (!el) return;
      if (el.getAttribute("data-cn-open") === "1") return;
      el.removeAttribute("data-cn-open");
      try {
        el.style.setProperty("display", "none", "important");
        el.style.setProperty("visibility", "hidden", "important");
        el.style.setProperty("height", "0", "important");
        el.style.setProperty("overflow", "hidden", "important");
        el.style.setProperty("position", "absolute", "important");
        el.style.setProperty("left", "-9999px", "important");
      } catch (e) {}
    });
  }

  function ensureHero(m) {
    if (!m) return;
    var hero = qs("#cn-rem-hero", m);
    if (!hero) {
      hero = d.createElement("section");
      hero.id = "cn-rem-hero";
      hero.className = "cs-plaque";
      hero.innerHTML =
        '<p class="cn-rem-kicker">✦ Reminder · remember &amp; obey</p>' +
        "<h2>Live one Name · one command · one small act</h2>" +
        '<p class="cn-rem-lead">Arabic first. Then meaning. Then a deed that fits. Deep modules stay behind doors.</p>' +
        '<div class="cn-rem-chips"><span>Educational only</span><span>Not a fatwa</span><span>Calm scroll</span></div>';
      m.insertBefore(hero, m.firstChild);
    }
  }

  function ensureDoor(m, id) {
    var meta = DOOR_META[id];
    if (!meta || !m) return;
    var door = qs("#" + meta.door, m) || d.getElementById(meta.door);
    if (!door) {
      door = d.createElement("section");
      door.id = meta.door;
      door.className = "cs-plaque cn-door-card";
      door.innerHTML =
        "<h2>" + meta.title + "</h2><p>" + meta.blurb +
        '</p><button type="button" data-cn-open-btn="' + id + '">Open ' + meta.title + "</button>";
      m.appendChild(door);
      door.querySelector("[data-cn-open-btn]").addEventListener("click", function () {
        openDeep(id);
      });
    } else if (!door.querySelector("[data-cn-open-btn]") && !door.querySelector("[data-cn-close-btn]")) {
      door.innerHTML =
        "<h2>" + meta.title + "</h2><p>" + meta.blurb +
        '</p><button type="button" data-cn-open-btn="' + id + '">Open ' + meta.title + "</button>";
      door.querySelector("[data-cn-open-btn]").addEventListener("click", function () {
        openDeep(id);
      });
    }
  }

  function openDeep(id) {
    var el = d.getElementById(id);
    var meta = DOOR_META[id];
    if (el) {
      el.setAttribute("data-cn-open", "1");
      try {
        el.style.removeProperty("display");
        el.style.removeProperty("visibility");
        el.style.removeProperty("height");
        el.style.removeProperty("overflow");
        el.style.removeProperty("position");
        el.style.removeProperty("left");
      } catch (e) {}
      try { el.scrollIntoView({ behavior: "smooth", block: "start" }); } catch (e2) {}
    }
    var door = meta && d.getElementById(meta.door);
    if (door && meta) {
      door.innerHTML =
        "<h2>" + meta.title + "</h2><p>Open below. Close to restore calm.</p>" +
        '<button type="button" class="cn-soft" data-cn-close-btn="' + id + '">Close · keep scroll calm</button>';
      door.querySelector("[data-cn-close-btn]").addEventListener("click", function () {
        closeDeep(id);
      });
    }
  }

  function closeDeep(id) {
    var el = d.getElementById(id);
    if (el) {
      el.removeAttribute("data-cn-open");
      nukeDeep();
    }
    var meta = DOOR_META[id];
    var door = meta && d.getElementById(meta.door);
    if (door && meta) {
      door.innerHTML =
        "<h2>" + meta.title + "</h2><p>" + meta.blurb +
        '</p><button type="button" data-cn-open-btn="' + id + '">Open ' + meta.title + "</button>";
      door.querySelector("[data-cn-open-btn]").addEventListener("click", function () {
        openDeep(id);
      });
    }
  }

  function recoverFetchError(m) {
    if (!m) return false;
    var txt = (m.textContent || "").replace(/\s+/g, " ");
    if (!/Could not load tab|Failed to fetch/i.test(txt)) return false;
    /* mark error nodes */
    m.querySelectorAll("section, .cs-plaque, h2").forEach(function (el) {
      var t = (el.textContent || "").slice(0, 80);
      if (/Could not load tab|Failed to fetch/i.test(t)) {
        el.classList.add("cn-fetch-error-gone");
        try { if (el.parentNode) el.parentNode.removeChild(el); } catch (e) {}
      }
    });
    /* if mount almost empty, inject fallback */
    var hasHero = !!qs("#cs-tab-hero, #cn-rem-hero, #commands-card", m);
    if (!hasHero) {
      var wrap = d.createElement("div");
      wrap.setAttribute("data-cn-fallback", "1");
      wrap.innerHTML = FALLBACK;
      m.appendChild(wrap);
    }
    return true;
  }

  function run() {
    if (!isReminder()) return;
    var m = mount();
    if (!m) return;
    recoverFetchError(m);
    ensureHero(m);
    nukeDeep();
    DEEP.forEach(function (id) { ensureDoor(m, id); });
  }

  function onTab() {
    setTimeout(run, 20);
    setTimeout(run, 120);
    setTimeout(run, 400);
    setTimeout(run, 1000);
    setTimeout(run, 2500);
  }

  d.addEventListener("clarity:tab-mounted", onTab);
  w.addEventListener("clarity:tab-mounted", onTab);
  d.addEventListener("click", function (ev) {
    var t = ev.target && ev.target.closest && ev.target.closest("[data-rail-tab]");
    if (t) onTab();
  }, true);

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", onTab);
  else onTab();
  w.addEventListener("load", onTab);

  /* continuous nuke — beats late inject */
  try {
    var t = null;
    new MutationObserver(function () {
      if (!isReminder()) return;
      if (t) clearTimeout(t);
      t = setTimeout(function () {
        nukeDeep();
        recoverFetchError(mount());
      }, 40);
    }).observe(d.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["style", "class"] });
  } catch (e) {}

  /* interval backup for stubborn reflow */
  setInterval(function () {
    if (isReminder()) nukeDeep();
  }, 1500);

  w.CompanionReminderCalm = { run: run, nuke: nukeDeep, version: "20261129CALM4" };
})(window, document);
