/*! notes-quiz-seal-v3 · ported from Reminder · isolated · no ayah API · educational only — not a fatwa */
(function (w, d) {
  "use strict";
  w.__NOTES_QUIZ_SEAL_V3__ = "20261202Q4";
  w.__NOTES_QUIZ_SEAL_V4__ = "20261202Q4";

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
    { q: "Jumuʿah prayer replaces…", opts: ["All five prayers that day", "The Dhuhr prayer for those obligated to attend (general rule — ask a teacher for details)", "Only Maghrib", "Only Fajr"], a: 1, topic: "Fiqh", level: "intermediate" },
    { q: "The night prayer (qiyām) is…", opts: ["Forbidden", "A great voluntary practice — details with a teacher", "Only for prophets", "Only on Eid"], a: 1, topic: "Fiqh", level: "intermediate" },
    { q: "Istighfār means…", opts: ["Boasting", "Seeking Allah’s forgiveness", "A type of tax", "A travel permit"], a: 1, topic: "Daily", level: "beginner" },
    { q: "Ṣalawāt upon the Prophet ﷺ is…", opts: ["Discouraged", "A beloved act of worship taught in the Qurʾān and Sunnah", "Only for scholars", "Only in writing"], a: 1, topic: "Seerah", level: "beginner" },
    { q: "The companions (Ṣaḥābah) are…", opts: ["Irrelevant to Islam", "The generation who met the Prophet ﷺ believing and died upon faith — educational history", "A modern political party", "Always equal in rank with no distinctions"], a: 1, topic: "Seerah", level: "intermediate" },
    { q: "Before giving a public religious ruling one should…", opts: ["Post first, verify later", "Have proper knowledge and usually refer to qualified scholars — quizzes are not fatwas", "Copy any viral clip", "Ignore local teachers"], a: 1, topic: "Daily", level: "advanced" },
    { q: "Sūrah al-Fātiḥah is also known as…", opts: ["The Opening", "Only a poem", "A ḥadīth book", "A calendar"], a: 0, topic: "Tafseer", level: "beginner" },
    { q: "Tafsīr primarily aims to…", opts: ["Replace the Arabic text", "Explain the meanings of the Qurʾān with scholarly tools", "Issue court judgments", "Translate only into one language forever"], a: 1, topic: "Tafseer", level: "beginner" },
    { q: "Farāʾiḍ inheritance shares are…", opts: ["Random", "Detailed in the Qurʾān and clarified by scholars — not a DIY quiz result", "Optional suggestions", "Only for non-Muslims"], a: 1, topic: "Fiqh", level: "advanced" },
    { q: "Wasiyyah (bequest) in standard teaching is limited to…", opts: ["All of the estate always", "Up to one-third in the common teaching — confirm with a local scholar for your case", "Nothing ever", "Only land"], a: 1, topic: "Fiqh", level: "advanced" },
    { q: "Adab with knowledge includes…", opts: ["Mocking teachers", "Humility, verifying sources, and not rushing to verdict", "Hiding all learning", "Only online arguments"], a: 1, topic: "Daily", level: "intermediate" },
    { q: "The two testimonies (shahāda) affirm…", opts: ["Multiple gods", "That none is worthy of worship except Allah and Muḥammad is His Messenger", "Only Arabic culture", "A political slogan only"], a: 1, topic: "Fiqh", level: "beginner" },
    { q: "Ramadan fasting is…", opts: ["Optional for all healthy adults", "An obligatory pillar for those who meet the conditions — ask a teacher for exemptions", "Only for children", "Replaced by charity always"], a: 1, topic: "Fiqh", level: "beginner" },
    { q: "The Prophet’s ﷺ character is described in the Qurʾān as…", opts: ["Harsh by default", "A great moral character (ʿaẓīm)", "Unimportant", "Only political"], a: 1, topic: "Seerah", level: "beginner" },
    { q: "A weak ḥadīth is…", opts: ["Equal to ṣaḥīḥ for law always", "A report with chain/content issues — specialists grade it; not a fatwa by itself", "Always fabricated", "Always stronger than Qurʾān"], a: 1, topic: "Seerah", level: "advanced" },
    { q: "When you see “educational only — not a fatwa” it means…", opts: ["Ignore the content", "Learn and verify; do not treat the app as a personal ruling", "It is a court order", "It replaces scholars"], a: 1, topic: "Daily", level: "beginner" }

  ];

  var state = {
    i: 0, today: 0, best: 0, total: 0, streak: 0,
    level: "beginner", topic: "all", answered: false,
    iqScore: 0, iqN: 0, seen: {}
  };

  function root() { return d.getElementById("fiqh-quiz-card"); }
  function q$(sel) { var r = root(); return r ? r.querySelector(sel) : null; }
  function q$$(sel) { var r = root(); return r ? Array.prototype.slice.call(r.querySelectorAll(sel)) : []; }

  function filtered() {
    return BANK.filter(function (x) {
      var lvlOk = !state.level || state.level === "all" || x.level === state.level ||
        (state.level === "intermediate" && x.level !== "advanced") ||
        (state.level === "beginner" && x.level === "beginner");
      var topOk = state.topic === "all" || x.topic === state.topic;
      return lvlOk && topOk;
    });
  }

  function pick() {
    var list = filtered();
    if (!list.length) list = BANK;
    var tries = 0;
    while (tries < list.length) {
      var item = list[state.i % list.length];
      var key = item.q;
      if (!state.seen[key] || tries === list.length - 1) {
        state.seen[key] = true;
        return item;
      }
      state.i++;
      tries++;
    }
    return list[0];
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

  function stats() {
    if (q$("#quiz-seal-streak")) q$("#quiz-seal-streak").textContent = "🔥 Streak " + state.streak;
    if (q$("#quiz-seal-today")) q$("#quiz-seal-today").textContent = "Today " + state.today + "/10";
    if (q$("#quiz-seal-best")) q$("#quiz-seal-best").textContent = "Best " + state.best;
    if (q$("#quiz-seal-total")) q$("#quiz-seal-total").textContent = "All-time " + state.total;
    if (q$("#quiz-iq-score")) q$("#quiz-iq-score").textContent = "Score " + state.iqScore;
    if (q$("#quiz-iq-qnum")) q$("#quiz-iq-qnum").textContent = "Question " + state.iqN;
  }

  function renderDaily() {
    var item = pick();
    state.answered = false;
    var q = q$("#quiz-seal-question");
    var opts = q$("#quiz-seal-options");
    var fb = q$("#quiz-seal-feedback");
    if (!q || !opts) return;
    q.textContent = item.q || "Educational self-check question";
    q.removeAttribute("data-loading");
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
            : "Not quite — review with Qur’an, Sunnah, and a teacher. Educational only — not a fatwa.";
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
    var box = q$("#quiz-seal-iq-box");
    var opts = q$("#quiz-seal-iq-opts");
    var fb = q$("#quiz-seal-iq-feedback");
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
        ev.stopPropagation();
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
    state.level = lvl;
    q$$("[data-quiz-level]").forEach(function (b) {
      b.classList.toggle("is-on", b.getAttribute("data-quiz-level") === lvl);
    });
    state.i = 0;
    state.seen = {};
    renderDaily();
  }
  function setTopic(topic) {
    state.topic = topic;
    q$$("[data-quiz-topic]").forEach(function (b) {
      b.classList.toggle("is-on", b.getAttribute("data-quiz-topic") === topic);
    });
    state.i = 0;
    state.seen = {};
    renderDaily();
  }

  function bind() {
    var r = root();
    if (!r) return;
    if (r._quizSealV4) return;
    r._quizSealV4 = true;
    /* UF: no capture stopPropagation on root — was freezing shell clicks */
    r.addEventListener("click", function (ev) {
      var t = ev.target;
      if (!t || !t.closest) return;
      var tab = t.closest("[data-quiz-tab]");
      if (tab) { showTab(tab.getAttribute("data-quiz-tab")); return; }
      var lvl = t.closest("[data-quiz-level]");
      if (lvl) { setLevel(lvl.getAttribute("data-quiz-level")); return; }
      var topic = t.closest("[data-quiz-topic]");
      if (topic) { setTopic(topic.getAttribute("data-quiz-topic")); return; }
      var act = t.closest("[data-quiz-act]");
      if (!act) return;
      var a = act.getAttribute("data-quiz-act");
      if (a === "next") { state.i++; renderDaily(); }
      else if (a === "reset-today") { state.today = 0; state.streak = 0; stats(); }
      else if (a === "new-deck") { state.i = Math.floor(Math.random() * BANK.length); state.seen = {}; renderDaily(); }
      else if (a === "reset-seen") { state.seen = {}; state.i = 0; state.total = 0; state.today = 0; state.streak = 0; renderDaily(); }
      else if (a === "iq-start") { state.iqScore = 0; state.iqN = 0; renderIq(); }
      else if (a === "iq-next") { renderIq(); }
    });
  }

  function neutralizeGlobals() {
    ["siqShow","fqSetLevel","fqSetTopic","fqForceNewDeck","fqResetSeenDecks","fqNext",
     "fqResetToday","fqLogDailyProgress","fqShowDailyLog","siqStart","siqShowDailyLog",
     "fqFetchOnlineDeck","fqUseStoredOnly","siqFetchOnlineBank"].forEach(function (name) {
      w[name] = function () { return false; };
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
    if (!tab || tab === "notes") { setTimeout(boot, 30); setTimeout(boot, 200); setTimeout(boot, 600); }
  });

  function observeMount() {
    var mount = d.getElementById("cs-mount");
    if (!mount || typeof w.MutationObserver !== "function") return;
    var t = null;
    new w.MutationObserver(function () {
      if (t) clearTimeout(t);
      t = setTimeout(function () {
        if (d.getElementById("fiqh-quiz-card")) boot();
      }, 40);
    }).observe(mount, { childList: true, subtree: true });
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", observeMount);
  else observeMount();
  setTimeout(boot, 100);
  setTimeout(boot, 500);
  setTimeout(boot, 1200);
})(window, document);

