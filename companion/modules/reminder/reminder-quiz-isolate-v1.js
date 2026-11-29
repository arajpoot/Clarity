/*! reminder-quiz-isolate-v1 · sealed quiz scope · no cross-wiring · educational only — not a fatwa */
(function (w, d) {
  "use strict";
  if (w.__REMINDER_QUIZ_ISOLATE_V1__) return;
  w.__REMINDER_QUIZ_ISOLATE_V1__ = true;

  function root() { return d.getElementById("fiqh-quiz-card"); }
  function $(id) {
    var r = root();
    if (!r) return null;
    if (id === "fiqh-quiz-card") return r;
    return r.querySelector("#" + id) || d.getElementById(id);
  }
  function onlyQuiz(fn) {
    return function () {
      var r = root();
      if (!r) return;
      /* never touch studio / commands / samina */
      return fn.apply(null, arguments);
    };
  }

  var BANK = [
    { q: "What is the first pillar of Islam?", opts: ["Shahāda", "Zakāh", "Hajj", "Ṣawm"], a: 0, topic: "Fiqh" },
    { q: "How many obligatory prayers are there each day?", opts: ["3", "4", "5", "6"], a: 2, topic: "Fiqh" },
    { q: "Zakāh is primarily an act of…", opts: ["Optional charity only", "Worship and purification of wealth", "A tax with no worship meaning", "Only for Ramadan"], a: 1, topic: "Fiqh" },
    { q: "The Qur’an was revealed in which language?", opts: ["Persian", "Arabic", "Syriac", "Greek"], a: 1, topic: "Tafseer" },
    { q: "Al-Fātiḥah is recited in…", opts: ["Only Jumuʿah", "Every unit of prayer", "Only once a day", "Only in Ramadan"], a: 1, topic: "Fiqh" },
    { q: "A ṣaḥīḥ report is…", opts: ["Always a fatwa", "A graded authentic report — still not a personal fatwa", "Weak by definition", "Unrelated to Sunnah"], a: 1, topic: "Seerah" },
    { q: "Intention (niyyah) for acts of worship is…", opts: ["Irrelevant", "In the heart; essential to sincerity", "Must be announced loudly always", "Only for Hajj"], a: 1, topic: "Daily" },
    { q: "The Prophet ﷺ is described as a mercy to…", opts: ["One tribe only", "The worlds", "Traders only", "Scholars only"], a: 1, topic: "Seerah" }
  ];

  var state = { i: 0, level: "beginner", topic: "all", score: 0, today: 0 };

  function render() {
    var r = root();
    if (!r) return;
    var list = BANK.filter(function (x) {
      return state.topic === "all" || x.topic === state.topic;
    });
    if (!list.length) list = BANK;
    var item = list[state.i % list.length];
    var host = r.querySelector("#fq-card") || r.querySelector(".fq-card") || r.querySelector("#siq-panel-daily");
    if (!host) return;
    var box = r.querySelector("#quiz-isolate-box");
    if (!box) {
      box = d.createElement("div");
      box.id = "quiz-isolate-box";
      box.style.cssText = "margin:.6rem 0;padding:.75rem;border-radius:14px;border:1px solid rgba(201,162,39,.35);background:rgba(0,0,0,.25)";
      host.insertBefore(box, host.firstChild);
    }
    box.innerHTML = "";
    var h = d.createElement("p");
    h.style.cssText = "font-weight:700;color:#f3e2a8;margin:0 0 .45rem";
    h.textContent = item.q;
    box.appendChild(h);
    item.opts.forEach(function (opt, idx) {
      var b = d.createElement("button");
      b.type = "button";
      b.className = "btn-soft";
      b.style.cssText = "display:block;width:100%;text-align:left;margin:.25rem 0";
      b.textContent = opt;
      b.addEventListener("click", function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        var ok = idx === item.a;
        b.style.borderColor = ok ? "#3d9b6e" : "#a55";
        if (ok) { state.score++; state.today++; }
        var note = d.createElement("p");
        note.className = "disc";
        note.textContent = ok
          ? "Correct — educational only, not a fatwa."
          : "Not quite — review with Qur’an/Sunnah and a teacher. Educational only — not a fatwa.";
        box.appendChild(note);
      });
      box.appendChild(b);
    });
    var next = d.createElement("button");
    next.type = "button";
    next.className = "btn-soft";
    next.textContent = "Next question";
    next.addEventListener("click", function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      state.i++;
      render();
    });
    box.appendChild(next);
    var st = r.querySelector("#fq-today");
    if (st) st.textContent = "Today " + state.today + "/10";
    var tot = r.querySelector("#fq-total");
    if (tot) tot.textContent = "All-time " + state.score;
  }

  w.siqShow = onlyQuiz(function (which) {
    var r = root();
    if (!r) return;
    r.querySelectorAll(".siq-panel").forEach(function (p) {
      p.classList.remove("active");
      p.style.display = "none";
    });
    r.querySelectorAll(".siq-tab").forEach(function (t) { t.classList.remove("active"); });
    var panel = r.querySelector("#siq-panel-" + which) || r.querySelector('#siq-panel-daily');
    if (panel) { panel.classList.add("active"); panel.style.display = "block"; }
    var tab = r.querySelector('.siq-tab[data-siq="' + which + '"]');
    if (tab) tab.classList.add("active");
  });

  w.fqSetLevel = onlyQuiz(function (lvl) { state.level = lvl; render(); });
  w.fqSetTopic = onlyQuiz(function (topic) { state.topic = topic || "all"; state.i = 0; render(); });
  w.fqForceNewDeck = onlyQuiz(function () { state.i = Math.floor(Math.random() * BANK.length); render(); });
  w.fqResetSeenDecks = onlyQuiz(function () { state.i = 0; state.score = 0; state.today = 0; render(); });
  w.fqNext = onlyQuiz(function () { state.i++; render(); });
  w.fqResetToday = onlyQuiz(function () { state.today = 0; render(); });
  w.fqLogDailyProgress = onlyQuiz(function () {});
  w.fqShowDailyLog = onlyQuiz(function () {});
  w.siqStart = onlyQuiz(function () { render(); });
  w.siqShowDailyLog = onlyQuiz(function () {});
  /* HARD: online quiz fetch does NOT touch āyah engines or leave quiz root */
  w.fqFetchOnlineDeck = onlyQuiz(function () {
    var r = root();
    if (!r) return;
    var msg = r.querySelector("#quiz-online-msg");
    if (!msg) {
      msg = d.createElement("p");
      msg.id = "quiz-online-msg";
      msg.className = "disc";
      r.appendChild(msg);
    }
    msg.textContent = "Online quiz deck paused in this build — using on-device bank only. Educational only — not a fatwa.";
    render();
  });
  w.fqUseStoredOnly = onlyQuiz(function () { render(); });
  w.siqFetchOnlineBank = onlyQuiz(function () {
    w.fqFetchOnlineDeck();
  });

  function boot() {
    if (!root()) return;
    /* seal: stop clicks inside quiz from bubbling to document-level handlers */
    root().addEventListener("click", function (ev) { ev.stopPropagation(); }, true);
    w.siqShow("daily");
    render();
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  d.addEventListener("clarity:tab-mounted", function (ev) {
    var tab = "";
    try { tab = String((ev && ev.detail && ev.detail.tab) || "").toLowerCase(); } catch (e) {}
    if (!tab || tab === "reminder") setTimeout(boot, 60);
  });
})(window, document);
