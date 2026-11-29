/*! reminder-quiz-seal-v2 · hard isolation · no onclick globals · no ayah API · educational only — not a fatwa */
(function (w, d) {
  "use strict";
  if (w.__REMINDER_QUIZ_SEAL_V2__) return;
  w.__REMINDER_QUIZ_SEAL_V2__ = true;

  var BANK = [
    { q: "How many obligatory prayers are there each day?", opts: ["3", "4", "5", "6"], a: 2 },
    { q: "What is the first pillar of Islam?", opts: ["Shahāda", "Zakāh", "Hajj", "Ṣawm"], a: 0 },
    { q: "Zakāh is primarily…", opts: ["Optional tip only", "Worship and purification of wealth", "A secular tax", "Only in Ramadan"], a: 1 },
    { q: "Al-Fātiḥah is recited in…", opts: ["Only Jumuʿah", "Every unit of the prayer", "Once a year", "Only in Ramadan"], a: 1 },
    { q: "A ṣaḥīḥ report is…", opts: ["Always a personal fatwa", "A graded authentic report — still not your fatwa", "Always weak", "Unrelated to Sunnah"], a: 1 },
    { q: "Niyyah (intention) for worship is…", opts: ["Irrelevant", "In the heart; essential to sincerity", "Must always be shouted", "Only for Hajj"], a: 1 },
    { q: "The Qur’an was revealed in…", opts: ["Persian", "Arabic", "Greek", "Latin"], a: 1 },
    { q: "Educational quizzes on this page are…", opts: ["A grade of īmān", "Self-check only — not a fatwa", "An ijāzah", "Legal advice"], a: 1 }
  ];

  var state = { i: 0, today: 0, best: 0, answered: false };

  function root() {
    return d.getElementById("fiqh-quiz-card");
  }
  function q$(sel) {
    var r = root();
    return r ? r.querySelector(sel) : null;
  }
  function q$$(sel) {
    var r = root();
    return r ? Array.prototype.slice.call(r.querySelectorAll(sel)) : [];
  }

  function showTab(name) {
    q$$("[data-quiz-tab]").forEach(function (b) {
      b.classList.toggle("is-on", b.getAttribute("data-quiz-tab") === name);
    });
    q$$("[data-quiz-panel]").forEach(function (p) {
      var on = p.getAttribute("data-quiz-panel") === name;
      p.hidden = !on;
      p.classList.toggle("is-on", on);
    });
  }

  function renderDaily() {
    var item = BANK[state.i % BANK.length];
    state.answered = false;
    var q = q$("#quiz-seal-question");
    var opts = q$("#quiz-seal-options");
    var fb = q$("#quiz-seal-feedback");
    if (!q || !opts) return;
    q.textContent = item.q;
    opts.innerHTML = "";
    if (fb) fb.textContent = "";
    item.opts.forEach(function (label, idx) {
      var b = d.createElement("button");
      b.type = "button";
      b.textContent = label;
      b.addEventListener("click", function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        if (state.answered) return;
        state.answered = true;
        var ok = idx === item.a;
        b.style.borderColor = ok ? "#3d9b6e" : "#a55";
        if (ok) {
          state.today++;
          if (state.today > state.best) state.best = state.today;
        }
        if (fb) {
          fb.textContent = ok
            ? "Correct — educational only, not a fatwa."
            : "Not quite — verify with Qur’an, Sunnah, and a teacher. Educational only — not a fatwa.";
        }
        var t = q$("#quiz-seal-today");
        var best = q$("#quiz-seal-best");
        if (t) t.textContent = "Today " + state.today + "/10";
        if (best) best.textContent = "Best " + state.best;
      });
      opts.appendChild(b);
    });
  }

  function renderIq() {
    var item = BANK[(state.i + 3) % BANK.length];
    var box = q$("#quiz-seal-iq-box");
    var opts = q$("#quiz-seal-iq-opts");
    if (!box || !opts) return;
    box.textContent = item.q;
    opts.innerHTML = "";
    item.opts.forEach(function (label, idx) {
      var b = d.createElement("button");
      b.type = "button";
      b.textContent = label;
      b.addEventListener("click", function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        b.style.borderColor = idx === item.a ? "#3d9b6e" : "#a55";
      });
      opts.appendChild(b);
    });
  }

  function bind() {
    var r = root();
    if (!r || r._quizSealBound) return;
    r._quizSealBound = true;
    /* capture phase: nothing inside quiz bubbles to document handlers */
    r.addEventListener("click", function (ev) { ev.stopPropagation(); }, true);
    r.addEventListener("click", function (ev) {
      var t = ev.target;
      if (!t || !t.closest) return;
      var tab = t.closest("[data-quiz-tab]");
      if (tab) {
        showTab(tab.getAttribute("data-quiz-tab"));
        return;
      }
      var act = t.closest("[data-quiz-act]");
      if (!act) return;
      var a = act.getAttribute("data-quiz-act");
      if (a === "next") { state.i++; renderDaily(); }
      else if (a === "reset") { state.i = 0; state.today = 0; renderDaily(); }
      else if (a === "iq-start" || a === "iq-next") { state.i++; renderIq(); }
    });
  }

  /* Kill legacy global handlers so old onclick cannot drive outside */
  function neutralizeGlobals() {
    function noop() {}
    ["siqShow","fqSetLevel","fqSetTopic","fqForceNewDeck","fqResetSeenDecks","fqNext",
     "fqResetToday","fqLogDailyProgress","fqShowDailyLog","siqStart","siqShowDailyLog",
     "fqFetchOnlineDeck","fqUseStoredOnly","siqFetchOnlineBank"].forEach(function (name) {
      w[name] = function () {
        /* sealed: ignore legacy onclick if any residual markup remains */
        return false;
      };
    });
  }

  function boot() {
    if (!root()) return;
    neutralizeGlobals();
    bind();
    showTab("daily");
    renderDaily();
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  d.addEventListener("clarity:tab-mounted", function (ev) {
    var tab = "";
    try { tab = String((ev && ev.detail && ev.detail.tab) || "").toLowerCase(); } catch (e) {}
    if (!tab || tab === "reminder") setTimeout(boot, 50);
  });
})(window, document);
