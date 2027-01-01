/*! companion-action-tj-hard-repair-v1.js · COMPANION-ACTION-TJ-HARD-20261231
 * Obliterates blank daily module, empty rule grid, dead LMR controls
 * Educational only — not a fatwa · not a qāriʾ grade · not ijāzah
 */
(function (w, d) {
  "use strict";
  if (w.__COMPANION_TJ_HARD_REPAIR__) return;
  w.__COMPANION_TJ_HARD_REPAIR__ = true;

  var $ = function (id) { return d.getElementById(id); };
  var RULES = [
    { title: "Ikhfāʾ — hide the nūn", body: "When nūn sākinah or tanwīn meets an ikhfāʾ letter, conceal the nūn with light ghunnah. Slow practice; teacher for correction.", src: "ikhfāʾ · Hafs" },
    { title: "Idghām — merge", body: "With ي ن م و merge with ghunnah; ل ر without. Hear the difference on a master recording.", src: "idghām" },
    { title: "Iẓhār — clear nūn", body: "Before throat letters, nūn sākinah/tanwīn is clear — no ghunnah.", src: "iẓhār" },
    { title: "Qalqalah — echo", body: "ق ط ب ج د bounce lightly when sākin. Controlled — not a full vowel.", src: "qalqalah" },
    { title: "Madd ṭabīʿī — two counts", body: "Alif, wāw, yāʾ madd stretch two counts when conditions are met. Do not rush the measure.", src: "madd" },
    { title: "Ghunnah — nasal", body: "Nūn and mīm carry ghunnah in defined rules. Hold steady for the taught length.", src: "ghunnah" },
    { title: "Makhārij — exit points", body: "Throat, tongue, lips, teeth, nasal cavity. One careful letter beats a rushed page.", src: "makhārij" },
    { title: "Adab of practice", body: "Tools help; a living teacher remains the standard for real correction and any ijāzah.", src: "adab" }
  ];
  var KEY = "clarity_tj_daily_hard";

  function loadIdx() {
    try { return parseInt(w.localStorage.getItem(KEY) || "0", 10) || 0; } catch (e) { return 0; }
  }
  function saveIdx(i) {
    try { w.localStorage.setItem(KEY, String(i)); } catch (e) {}
  }

  function paintDaily(i) {
    i = ((i % RULES.length) + RULES.length) % RULES.length;
    saveIdx(i);
    var r = RULES[i];
    var t = $("tajweed-live-title");
    var b = $("tajweed-live-body");
    var s = $("tajweed-live-src");
    if (t) t.textContent = r.title;
    if (b) b.textContent = r.body + " Educational only — not a fatwa · not a qāriʾ grade.";
    if (s) {
      s.innerHTML = r.src + ' · <a href="https://www.abouttajweed.com" target="_blank" rel="noopener">AboutTajweed</a> · ' +
        '<button type="button" class="btn-soft" data-tj-hard-next style="font-size:.72rem;padding:.2rem .5rem">↻ New module</button>';
    }
  }

  function fillRules() {
    var grid = $("tj-rule-grid");
    if (!grid) return;
    if (grid.children.length > 0) return;
    RULES.forEach(function (r) {
      var det = d.createElement("details");
      det.className = "tj-rule-tile";
      det.innerHTML = "<summary>" + r.title + "</summary><p style=\"font-size:.9rem\">" + r.body +
        '</p><p class="td-src">' + r.src + " · educational only — not a fatwa</p>";
      grid.appendChild(det);
    });
    var empty = $("tj-rule-empty");
    if (empty) empty.style.display = "none";
  }

  function syncPath() {
    var box = $("tajweed-path-card") || $("tj-path-lessons") || d;
    var checks = box.querySelectorAll("input[type=checkbox][data-tj-lesson], input.tj-lesson, .tj-lesson input[type=checkbox]");
    var total = checks.length;
    var done = 0;
    checks.forEach(function (c) { if (c.checked) done++; });
    var label = $("tj-overall-label");
    var fill = $("tj-overall-fill");
    if (label && total) label.textContent = done + " / " + total + " lessons";
    if (fill && total) fill.style.width = Math.round((done / total) * 100) + "%";
    // persist
    try {
      var st = [];
      checks.forEach(function (c, i) { st[i] = !!c.checked; });
      w.localStorage.setItem("clarity_tj_path_lessons", JSON.stringify(st));
    } catch (e) {}
  }

  function restorePath() {
    var box = $("tajweed-path-card") || $("tj-path-lessons");
    if (!box) return;
    var checks = box.querySelectorAll("input[type=checkbox][data-tj-lesson], input.tj-lesson, .tj-lesson input[type=checkbox]");
    try {
      var st = JSON.parse(w.localStorage.getItem("clarity_tj_path_lessons") || "[]");
      checks.forEach(function (c, i) {
        if (st[i]) c.checked = true;
        c.addEventListener("change", syncPath);
      });
    } catch (e) {
      checks.forEach(function (c) { c.addEventListener("change", syncPath); });
    }
    syncPath();
  }

  function unlockLmr() {
    ["tj-lmr-play-master", "tj-lmr-play-master2", "tj-lmr-play-master3", "tj-lmr-fetch", "tj-lmr-rec-btn"].forEach(function (id) {
      var el = $(id);
      if (el) { el.disabled = false; el.removeAttribute("disabled"); }
    });
    // re-run whisper repair if present
    if (w.ClarityLmrWhisperRepair && typeof w.ClarityLmrWhisperRepair.boot === "function") {
      try { w.ClarityLmrWhisperRepair.boot(); } catch (e) {}
    }
  }

  function bindDailyButtons() {
    d.addEventListener("click", function (ev) {
      var t = ev.target;
      if (!t || !t.closest) return;
      if (t.closest("[data-tj-hard-next]") || (t.closest("#tajweed-live-card") && /New module/i.test(t.textContent || ""))) {
        paintDaily(loadIdx() + 1);
        ev.preventDefault();
      }
      if (t.closest("#tajweed-live-card") && /Online/i.test(t.textContent || "")) {
        paintDaily(loadIdx());
      }
    });
    // explicit Online / New module buttons without data attrs
    d.querySelectorAll("#tajweed-live-card button").forEach(function (btn) {
      if (btn.__tjHard) return;
      btn.__tjHard = true;
      btn.addEventListener("click", function () {
        if (/New module/i.test(btn.textContent || "")) paintDaily(loadIdx() + 1);
        else paintDaily(loadIdx());
      });
    });
  }

  function flashRules() {
    // ensure Next rule does something if phase4 empty
    if (!w.tjFlashNext) {
      var i = 0;
      w.tjFlashNext = function () {
        var front = $("tj-flash-front");
        if (!front) return;
        i = (i + 1) % RULES.length;
        front.textContent = RULES[i].title;
        var tip = $("tj-flash-tip");
        if (tip) { tip.hidden = true; tip.textContent = RULES[i].body; }
      };
      w.tjFlashReveal = function () {
        var tip = $("tj-flash-tip");
        if (tip) tip.hidden = false;
      };
    }
  }

  function boot() {
    paintDaily(loadIdx());
    fillRules();
    restorePath();
    unlockLmr();
    bindDailyButtons();
    flashRules();
    // alias for older onclick
    w.clarityLiveTajweed = function (advance) {
      paintDaily(loadIdx() + (advance ? 1 : 0));
    };
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  // second pass after late engines
  setTimeout(boot, 400);
  setTimeout(boot, 1200);
})(window, document);
