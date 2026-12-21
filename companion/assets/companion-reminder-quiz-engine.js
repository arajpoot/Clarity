/*! companion-reminder-quiz-engine.js · quiz desk model · educational only — not a fatwa
 * BUILD_SEAL QUIZ-DESK-20261221
 */
(function (w, d) {
  "use strict";
  w.__NOTES_QUIZ_SEAL_V3__ = "QUIZ-DESK-20261221";
  w.__RM_QUIZ_DESK_V1__ = "QUIZ-DESK-20261221";

  var BANK = [
    { q: "How many obligatory prayers are there each day?", opts: ["3", "4", "5", "6"], a: 2, topic: "Fiqh", level: "beginner" },
    { q: "What is the first pillar of Islam?", opts: ["Shahāda", "Zakāh", "Hajj", "Ṣawm"], a: 0, topic: "Fiqh", level: "beginner" },
    { q: "Zakāh is primarily…", opts: ["Optional tip only", "Worship and purification of wealth", "A secular tax", "Only in Ramadan"], a: 1, topic: "Fiqh", level: "beginner" },
    { q: "Al-Fātiḥah is recited in…", opts: ["Only Jumuʿah", "Every unit of the prayer", "Once a year", "Only in Ramadan"], a: 1, topic: "Fiqh", level: "beginner" },
    { q: "Wudu includes washing the…", opts: ["Hands, face, arms, head-wipe, feet", "Only hands", "Only face", "Only feet"], a: 0, topic: "Fiqh", level: "beginner" },
    { q: "A ṣaḥīḥ report is…", opts: ["Always a personal fatwa", "A graded authentic report — still not your fatwa", "Always weak", "Unrelated to Sunnah"], a: 1, topic: "Seerah", level: "intermediate" },
    { q: "The Prophet ﷺ is described as a mercy to…", opts: ["One tribe only", "The worlds", "Traders only", "Scholars only"], a: 1, topic: "Seerah", level: "beginner" },
    { q: "Niyyah (intention) for worship is…", opts: ["Irrelevant", "In the heart; essential to sincerity", "Must always be shouted", "Only for Hajj"], a: 1, topic: "Daily", level: "beginner" },
    { q: "The Qur’an was revealed in…", opts: ["Persian", "Arabic", "Greek", "Latin"], a: 1, topic: "Tafseer", level: "beginner" },
    { q: "Translation of the Qur’an is…", opts: ["Equal to full tafsīr", "A door to meaning — not the whole house", "A fatwa", "Unnecessary"], a: 1, topic: "Tafseer", level: "intermediate" },
    { q: "When the text does not settle a point, one should…", opts: ["Invent a ruling online", "Ask a trusted teacher; this page does not issue a verdict", "Ignore the issue forever", "Treat a quiz answer as law"], a: 1, topic: "Tafseer", level: "intermediate" },
    { q: "Educational quizzes on this page are…", opts: ["A grade of īmān", "Self-check only — not a fatwa", "An ijāzah", "Legal advice"], a: 1, topic: "Daily", level: "beginner" },
    { q: "Seeking help through patience and prayer is mentioned in connection with…", opts: ["Qur’an 2:153 (theme)", "Only sports", "Only business", "Never in the Qur’an"], a: 0, topic: "Tafseer", level: "intermediate" },
    { q: "Ghibah (backbiting) is…", opts: ["Recommended", "Mentioning your brother with what he dislikes (as in the known ḥadīth theme)", "Always allowed online", "Only about non-Muslims"], a: 1, topic: "Daily", level: "advanced" },
    { q: "Before deep tafsīr study, a careful path is…", opts: ["Skip Arabic entirely", "Text → word help → short tafsīr → one deed", "Only watch long playlists", "Argue first"], a: 1, topic: "Tafseer", level: "advanced" },
    { q: "Jumuʿah prayer replaces…", opts: ["All five prayers that day", "The Dhuhr prayer for those obligated to attend (general rule — ask a teacher for details)", "Only Maghrib", "Only Fajr"], a: 1, topic: "Fiqh", level: "intermediate" }
  ];

  var state = {
    tab: "daily",
    level: "beginner",
    topic: "All",
    i: 0,
    seen: {},
    answered: false,
    streak: 0,
    today: 0,
    best: 0,
    total: 0,
    iqScore: 0,
    iqN: 0
  };

  try {
    var saved = JSON.parse(localStorage.getItem("clarity_quiz_desk_v1") || "null");
    if (saved && typeof saved === "object") {
      ["streak","today","best","total","level","topic"].forEach(function (k) {
        if (saved[k] != null) state[k] = saved[k];
      });
    }
  } catch (e) {}

  function save() {
    try {
      localStorage.setItem("clarity_quiz_desk_v1", JSON.stringify({
        streak: state.streak, today: state.today, best: state.best, total: state.total,
        level: state.level, topic: state.topic
      }));
    } catch (e) {}
  }

  function root() { return d.getElementById("fiqh-quiz-card"); }
  function q$(id) { return d.getElementById(id); }
  function q$$(sel) { var r = root(); return r ? Array.prototype.slice.call(r.querySelectorAll(sel)) : []; }

  function ensureCss() {
    if (d.getElementById("quiz-desk-model-css-v1")) return;
    var s = d.createElement("style");
    s.id = "quiz-desk-model-css-v1";
    s.textContent = "#fiqh-quiz-card .quiz-seal-panel{display:none!important}#fiqh-quiz-card .quiz-seal-panel.is-on,#fiqh-quiz-card .quiz-seal-panel.is-open{display:block!important}";
    d.head.appendChild(s);
  }

  function filtered() {
    return BANK.filter(function (item) {
      var okL = state.level === "all" || !item.level || item.level === state.level ||
        (state.level === "beginner" && item.level === "beginner") ||
        (state.level === "intermediate" && (item.level === "beginner" || item.level === "intermediate")) ||
        (state.level === "advanced");
      var okT = state.topic === "All" || !item.topic || item.topic === state.topic;
      return okL && okT;
    });
  }

  function pick() {
    var list = filtered();
    if (!list.length) list = BANK;
    var tries = 0;
    while (tries < list.length + 2) {
      var item = list[state.i % list.length];
      state.i++;
      var key = item.q;
      if (!state.seen[key] || tries > list.length) {
        state.seen[key] = true;
        return item;
      }
      tries++;
    }
    return list[0];
  }

  function showTab(name) {
    if (name !== "daily" && name !== "iq") name = "daily";
    state.tab = name;
    q$$("[data-quiz-tab]").forEach(function (b) {
      var on = b.getAttribute("data-quiz-tab") === name;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    q$$("[data-quiz-panel]").forEach(function (p) {
      var on = p.getAttribute("data-quiz-panel") === name;
      p.classList.toggle("is-on", on);
      p.classList.toggle("is-open", on);
      if (on) {
        p.removeAttribute("hidden");
        p.hidden = false;
        p.style.setProperty("display", "block", "important");
      } else {
        p.setAttribute("hidden", "");
        p.hidden = true;
        p.style.setProperty("display", "none", "important");
      }
    });
    if (name === "daily") renderDaily();
    if (name === "iq") renderIq();
  }

  function stats() {
    if (q$("quiz-seal-streak")) q$("quiz-seal-streak").textContent = "Streak " + state.streak;
    if (q$("quiz-seal-today")) q$("quiz-seal-today").textContent = "Today " + state.today + "/10";
    if (q$("quiz-seal-best")) q$("quiz-seal-best").textContent = "Best " + state.best;
    if (q$("quiz-seal-total")) q$("quiz-seal-total").textContent = "All-time " + state.total;
    if (q$("quiz-iq-score")) q$("quiz-iq-score").textContent = "Score " + state.iqScore;
    if (q$("quiz-iq-qnum")) q$("quiz-iq-qnum").textContent = "Question " + state.iqN;
    save();
  }

  function renderDaily() {
    var item = pick();
    state.answered = false;
    var q = q$("quiz-seal-question");
    var opts = q$("quiz-seal-options");
    var fb = q$("quiz-seal-feedback");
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
        if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
        if (state.answered) return;
        state.answered = true;
        var okAns = idx === item.a;
        b.style.borderColor = okAns ? "#3d9b6e" : "#a55";
        if (okAns) {
          state.today++;
          state.total++;
          state.streak++;
          if (state.today > state.best) state.best = state.today;
        } else {
          state.streak = 0;
        }
        if (fb) {
          fb.textContent = okAns
            ? "Correct — educational only, not a fatwa."
            : "Not quite — review with Quran, Sunnah, and a teacher. Educational only — not a fatwa.";
        }
        stats();
      });
      opts.appendChild(b);
    });
    stats();
  }

  function renderIq() {
    state.iqN++;
    var list = filtered();
    if (!list.length) list = BANK;
    var item = list[(state.i + state.iqN) % list.length];
    var box = q$("quiz-seal-iq-box");
    var opts = q$("quiz-seal-iq-opts");
    var fb = q$("quiz-seal-iq-feedback");
    if (!box || !opts) return;
    box.textContent = item.q;
    opts.innerHTML = "";
    if (fb) fb.textContent = "";
    item.opts.forEach(function (label, idx) {
      var b = d.createElement("button");
      b.type = "button";
      b.textContent = label;
      b.addEventListener("click", function (ev) {
        ev.preventDefault();
        if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
        var okAns = idx === item.a;
        b.style.borderColor = okAns ? "#3d9b6e" : "#a55";
        if (okAns) state.iqScore++;
        if (fb) {
          fb.textContent = okAns
            ? "Correct — educational only, not a fatwa."
            : "Review with authentic sources. Educational only — not a fatwa.";
        }
        stats();
      });
      opts.appendChild(b);
    });
    stats();
  }

  function setLevel(lvl) {
    state.level = lvl || "beginner";
    q$$("[data-quiz-level]").forEach(function (b) {
      b.classList.toggle("is-on", b.getAttribute("data-quiz-level") === state.level);
    });
    state.i = 0;
    state.seen = {};
    renderDaily();
  }
  function setTopic(topic) {
    state.topic = topic || "All";
    q$$("[data-quiz-topic]").forEach(function (b) {
      b.classList.toggle("is-on", b.getAttribute("data-quiz-topic") === state.topic);
    });
    state.i = 0;
    state.seen = {};
    renderDaily();
  }

  function bind() {
    var r = root();
    if (!r) return;
    if (r.getAttribute("data-quiz-delegate") === "desk-v1") return;
    r.setAttribute("data-quiz-delegate", "desk-v1");
    r.addEventListener("click", function (ev) {
      var t = ev.target;
      if (!t || !t.closest) return;
      var tab = t.closest("[data-quiz-tab]");
      if (tab && r.contains(tab)) {
        try { ev.preventDefault(); } catch (e) {}
        showTab(tab.getAttribute("data-quiz-tab"));
        return;
      }
      var lvl = t.closest("[data-quiz-level]");
      if (lvl && r.contains(lvl)) {
        setLevel(lvl.getAttribute("data-quiz-level"));
        return;
      }
      var topic = t.closest("[data-quiz-topic]");
      if (topic && r.contains(topic)) {
        setTopic(topic.getAttribute("data-quiz-topic"));
        return;
      }
      var act = t.closest("[data-quiz-act]");
      if (!act || !r.contains(act)) return;
      var a = act.getAttribute("data-quiz-act");
      if (a === "next") { state.i++; renderDaily(); }
      else if (a === "reset-today") { state.today = 0; state.streak = 0; stats(); }
      else if (a === "new-deck") { state.i = Math.floor(Math.random() * BANK.length); state.seen = {}; renderDaily(); }
      else if (a === "reset-seen") { state.seen = {}; state.i = 0; state.total = 0; state.today = 0; state.streak = 0; renderDaily(); }
      else if (a === "iq-start") { state.iqScore = 0; state.iqN = 0; renderIq(); }
      else if (a === "iq-next") { renderIq(); }
    }, true);
  }

  function neutralizeGlobals() {
    ["siqShow","fqSetLevel","fqSetTopic","fqForceNewDeck","fqResetSeenDecks","fqNext",
     "fqResetToday","fqLogDailyProgress","fqShowDailyLog","siqStart","siqShowDailyLog",
     "fqFetchOnlineDeck","fqUseStoredOnly","siqFetchOnlineBank"].forEach(function (name) {
      w[name] = function () { return false; };
    });
  }

  function wire() {
    ensureCss();
    var r = root();
    if (!r) return;
    r.setAttribute("data-wire-live", "1");
    r.setAttribute("data-build-seal", "QUIZ-DESK-20261221");
    neutralizeGlobals();
    bind();
    showTab(state.tab || "daily");
  }

  function boot() { wire(); }

  w.ClarityQuizDesk = {
    boot: boot, wire: wire, showTab: showTab, renderDaily: renderDaily, renderIq: renderIq,
    seal: "QUIZ-DESK-20261221"
  };

  function onMount(ev) {
    var tab = "";
    try { tab = String((ev && ev.detail && ev.detail.tab) || "").toLowerCase(); } catch (e) {}
    if (tab && tab !== "reminder" && tab !== "notes") return;
    setTimeout(boot, 40);
    setTimeout(boot, 300);
  }
  d.addEventListener("clarity:tab-mounted", onMount);
  w.addEventListener("clarity:tab-mounted", onMount);
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", function () { setTimeout(boot, 30); });
  else setTimeout(boot, 0);
  setTimeout(boot, 200);
})(window, document);
