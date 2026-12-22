/*! companion-reminder-quiz-engine.js · hardened deep guide
 * BUILD_SEAL QUIZ-HARDEN-20261221 · educational only — not a fatwa · not a grade of iman
 * Fixes: feedback empty on first click · IQ panel CSS hide · double-boot races
 */
(function (w, d) {
  "use strict";
  w.__NOTES_QUIZ_SEAL_V3__ = "QUIZ-HARDEN-20261221";
  w.__RM_QUIZ_DESK_V1__ = "QUIZ-HARDEN-20261221";

  var BANK = [
  {"q":"How many pillars of Islam are classically taught?","opts":["3","4","5","7"],"a":2,"topic":"Pillars","level":"beginner","guide":"Five pillars map practice: shahada, salah, zakat, sawm, hajj — orientation, not detailed fiqh.","why":"Classical literacy stays with five pillars of Islam, not three, four, or seven.","next":"Name each pillar once from Reminder · Five Pillars desk.","link":"","cite":"Pillars · educational — not a fatwa"},
  {"q":"How many obligatory prayers are there each day?","opts":["3","4","5","6"],"a":2,"topic":"Pillars","level":"beginner","guide":"Five: Fajr, Dhuhr, Asr, Maghrib, Isha. Consistency over intensity.","why":"Fewer than five is not the standard farz map for the resident healthy adult.","next":"List today's five prayers as a simple habit check.","link":"","cite":"Salah literacy · educational"},
  {"q":"Wudu is…","opts":["Optional decoration","Ritual purification before salah when required","Only for Hajj","Only on Fridays"],"a":1,"topic":"Pillars","level":"beginner","guide":"Wudu prepares for prayer when required. Method details belong with a local teacher.","why":"It is not decoration, nor limited to Hajj or Friday alone.","next":"Review one step of wudu carefully this week.","link":"","cite":"Taharah · educational"},
  {"q":"Zakat is best described as…","opts":["Optional tip only","Worship and purification of wealth for those who meet its conditions","A secular tax identical everywhere","Only for Ramadan"],"a":1,"topic":"Pillars","level":"intermediate","guide":"Zakat is worship with conditions. Personal amounts need qualified guidance — not a quiz calculator.","why":"Tip, secular clone, or Ramadan-only framing misses pillar-level worship.","next":"If you hold savings, ask a qualified local teacher — not a score.","link":"","cite":"Zakat · educational — not a fatwa"},
  {"q":"Ar-Rahman as a Name points to…","opts":["Human kings only","Allah's vast mercy","A tribal title","Luck"],"a":1,"topic":"Names","level":"beginner","guide":"Beautiful Names invite knowledge, dua, and character. Ar-Rahman points to vast mercy.","why":"Names of Allah are not slogans or luck charms.","next":"Sit with Ar-Rahman for one quiet minute in Names desk.","link":"","cite":"Asma · educational"},
  {"q":"Al-Fatihah is recited in…","opts":["Only Jumuah","Every unit of the prayer","Once a year","Only in Ramadan"],"a":1,"topic":"Quran","level":"beginner","guide":"Al-Fatihah is central in the units of salah. Translation orients; Arabic is the recited revelation.","why":"It is not limited to Friday, once a year, or only Ramadan in the standard prayer map.","next":"Read Al-Fatihah slowly once; optional Tafsir studio Live ayah.","link":"https://quran.com/1","cite":"Quran path · educational"},
  {"q":"A translation of the Quran is…","opts":["Equal to Arabic in every legal sense","A door for understanding — not a replacement for the Arabic revelation","Always a fatwa","Useless"],"a":1,"topic":"Quran","level":"beginner","guide":"Translation is a bridge. Arabic remains the revelation; depth needs teachers and tafsir.","why":"Neither a full legal stand-in nor useless — a door only.","next":"One ayah: Arabic → translation → one small act.","link":"https://tafsir.app","cite":"Tafsir studio · educational"},
  {"q":"The Prophet was known before revelation as…","opts":["Al-Amin (the trustworthy)","A poet of satire only","A king of Rome","Unknown to his people"],"a":0,"topic":"Seerah","level":"beginner","guide":"Al-Amin — character prepared the ground for the message.","why":"Seerah memory is not satire, empire titles, or anonymity.","next":"Seerah · Character: make one promise more reliable this week.","link":"","cite":"Seerah desk · educational"},
  {"q":"Hijrah to Madinah was primarily…","opts":["A holiday","Building a community of worship, brotherhood, and law under guidance","Running from all responsibility","A trade fair only"],"a":1,"topic":"Seerah","level":"beginner","guide":"Hijrah was migration with purpose — community under guidance, not escape alone.","why":"Holiday, flight from duty, or market-only readings miss its meaning.","next":"Seerah timeline · Hijrah · one repair step in a relationship.","link":"","cite":"Seerah timeline · educational"},
  {"q":"Hudaybiyyah teaches especially…","opts":["Haste without principle","Patience with principle can open what force cannot","Abandoning prayer","Ignoring treaties"],"a":1,"topic":"Seerah","level":"intermediate","guide":"What looked heavy became an opening. Frame with Surah al-Fath.","why":"Haste or abandoning prayer is not the Hudaybiyyah path.","next":"Sources · Microscope; skim Quran.com/48.","link":"https://quran.com/48","cite":"Seerah + Sources · educational"},
  {"q":"Classical sira writing is best described as…","opts":["One modern diary","Layered reports under chronology — ranks still matter","Only poetry","Only legal hadith"],"a":1,"topic":"Sources","level":"intermediate","guide":"Sira is layered reports under chronology. Authors serve different jobs; ranks still matter.","why":"Not a modern diary, pure poetry, or pure legal hadith corpus.","next":"Sources · Authors — read one caution line.","link":"","cite":"Sources desk · educational"},
  {"q":"A soft seerah story for manners is…","opts":["Equal to a sahih legal hadith","Useful for soft lessons when labeled — not automatic fiqh proof","Always fabricated","Forbidden to read"],"a":1,"topic":"Sources","level":"advanced","guide":"Soft stories may teach manners when labeled honestly — not automatic legal proof.","why":"Neither automatic law nor always fabricated.","next":"Sources · Genres: separate proof-text from soft lesson.","link":"","cite":"Sources · genres · educational"},
  {"q":"Tafsir studio's first step is…","opts":["Skip to videos only","Read the Arabic slowly, even a little","Ignore the ayah","Issue a ruling online"],"a":1,"topic":"Tafseer","level":"beginner","guide":"Read · understand · act · go deeper. Videos are optional support.","why":"Skipping reading or issuing online rulings is not the studio path.","next":"Tafsir · Live ayah — Arabic once, English once.","link":"","cite":"Tafsir studio · educational"},
  {"q":"The six pillars of iman include belief in…","opts":["Wealth and status only","Allah, angels, books, messengers, Last Day, and qadar","Only the five prayers","Scholars alone"],"a":1,"topic":"Belief","level":"beginner","guide":"Six articles of faith — literacy outline, not a sectarian exam.","why":"Five prayers are pillars of Islam; wealth/status/scholars-alone are not the six.","next":"Name the six quietly; ask a teacher if confused.","link":"","cite":"Aqidah literacy · educational"},
  {"q":"Tawhid primarily means…","opts":["Many gods in ranks","Singling out Allah alone in worship and Lordship","Worship of saints as gods","Nationalism"],"a":1,"topic":"Belief","level":"beginner","guide":"Single out Allah in Lordship, worship, and His names and attributes without likening Him to creation.","why":"Polytheism or nationalism is not tawhid.","next":"Read Surah al-Ikhlas on Quran.com/112.","link":"https://quran.com/112","cite":"Belief · educational"},
  {"q":"If you need a personal ruling, you should…","opts":["Trust any quiz score","Ask a qualified local scholar who hears your situation","Follow the loudest clip","Invent a rule"],"a":1,"topic":"Daily","level":"beginner","guide":"Quizzes and clips cannot carry ifta. A qualified local scholar hears your case.","why":"Scores, clips, and self-made rules are not fatwa.","next":"Keep a short question list in Notes for your teacher.","link":"","cite":"Adab of knowledge · educational — not a fatwa"}
];
  var TOPICS = ["All","Pillars","Names","Quran","Seerah","Sources","Tafseer","Belief","Daily","Fiqh"];
  var state = {
    tab: "daily", level: "beginner", topic: "All",
    i: 0, seen: {}, answered: false, current: null,
    streak: 0, today: 0, best: 0, total: 0, iqScore: 0, iqN: 0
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
    var s = d.getElementById("quiz-desk-model-css-v1");
    if (!s) {
      s = d.createElement("style");
      s.id = "quiz-desk-model-css-v1";
      d.head.appendChild(s);
    }
    s.textContent =
      "#fiqh-quiz-card .quiz-seal-panel{display:none!important}" +
      "#fiqh-quiz-card .quiz-seal-panel.is-on,#fiqh-quiz-card .quiz-seal-panel.is-open{display:block!important}" +
      "#fiqh-quiz-card #quiz-seal-options button,#fiqh-quiz-card #quiz-seal-iq-opts button{" +
      "display:block;width:100%;margin:.3rem 0;text-align:left;padding:.55rem .75rem;cursor:pointer}" +
      "#fiqh-quiz-card .quiz-guide{display:block!important;margin-top:.55rem;padding:.65rem .75rem;" +
      "border-radius:.55rem;border:1px solid rgba(230,195,92,.35);background:rgba(0,0,0,.22)}" +
      "#fiqh-quiz-card .quiz-guide h4{margin:0 0 .35rem;color:var(--cs-title,#e6c35c);font-size:.95rem}" +
      "#fiqh-quiz-card .quiz-guide p{margin:.28rem 0;font-size:.86rem;line-height:1.45}" +
      "#fiqh-quiz-card .quiz-guide a{color:var(--cs-title,#e6c35c)}" +
      "#fiqh-quiz-card #quiz-seal-feedback,#fiqh-quiz-card #quiz-seal-iq-feedback{display:block!important;min-height:1.2rem}";
  }

  function ensureTopicPills() {
    var r = root(); if (!r) return;
    var bar = r.querySelector(".quiz-topic-bar-deep");
    if (!bar) {
      bar = d.createElement("div");
      bar.className = "quiz-topic-bar-deep";
      bar.setAttribute("role", "toolbar");
      bar.setAttribute("aria-label", "Reminder section decks");
      bar.style.cssText = "display:flex;flex-wrap:wrap;gap:.3rem;margin:.45rem 0";
      var daily = q$("quiz-seal-panel-daily");
      if (daily) {
        var stats = daily.querySelector(".quiz-seal-stats");
        if (stats && stats.parentNode) stats.parentNode.insertBefore(bar, stats.nextSibling);
        else daily.insertBefore(bar, daily.firstChild);
      }
    }
    TOPICS.forEach(function (t) {
      if (bar.querySelector('[data-quiz-topic="' + t + '"]')) return;
      var b = d.createElement("button");
      b.type = "button";
      b.className = "rp-btn soft";
      b.setAttribute("data-quiz-topic", t);
      b.textContent = t;
      if (t === state.topic) b.classList.add("is-on");
      bar.appendChild(b);
    });
  }

  function filtered() {
    return BANK.filter(function (item) {
      var okT = state.topic === "All" || item.topic === state.topic ||
        (state.topic === "Fiqh" && (item.topic === "Fiqh" || item.topic === "Pillars")) ||
        (state.topic === "Tafseer" && (item.topic === "Tafseer" || item.topic === "Quran"));
      var okL = true;
      if (state.level === "beginner") okL = item.level === "beginner";
      else if (state.level === "intermediate") okL = item.level === "beginner" || item.level === "intermediate";
      return okT && okL;
    });
  }

  function pick() {
    var list = filtered();
    if (!list.length) list = BANK;
    var tries = 0;
    while (tries < list.length + 3) {
      var item = list[state.i % list.length];
      state.i++;
      if (!state.seen[item.q] || tries > list.length) {
        state.seen[item.q] = true;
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
      b.classList.toggle("is-on", b.getAttribute("data-quiz-tab") === name);
    });
    q$$("[data-quiz-panel]").forEach(function (p) {
      var on = p.getAttribute("data-quiz-panel") === name;
      p.classList.toggle("is-on", on);
      p.classList.toggle("is-open", on);
      if (on) {
        p.removeAttribute("hidden");
        p.hidden = false;
        p.style.setProperty("display", "block", "important");
        p.style.setProperty("visibility", "visible", "important");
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
    var n = state.total || 0;
    var stage = n >= 80 ? "Guide" : n >= 40 ? "Keeper" : n >= 15 ? "Student" : "Seeker";
    var next = n >= 80 ? 80 : n >= 40 ? 80 : n >= 15 ? 40 : 15;
    if (q$("quiz-seeker-prog")) q$("quiz-seeker-prog").textContent = n + " · next " + (stage === "Guide" ? "steady review" : ("at " + next));
    if (q$("quiz-seeker-title")) q$("quiz-seeker-title").textContent = stage === "Seeker" ? "Beginning the practice path" : ("Path · " + stage);
    if (q$("quiz-seeker-bar")) q$("quiz-seeker-bar").style.width = Math.min(100, Math.round((n / 80) * 100)) + "%";
    q$$("[data-stage]").forEach(function (el) {
      el.classList.toggle("is-on", el.getAttribute("data-stage") === stage.toLowerCase());
    });
    save();
  }

  function deepGuide(el, item, okAns) {
    if (!el || !item) return;
    var title = okAns ? "Correct · deepen" : "Not quite · learn the path";
    var correctLabel = (item.opts && item.opts[item.a] != null) ? item.opts[item.a] : "";
    var html = "<div class=\"quiz-guide\" data-ok=\"" + (okAns ? "1" : "0") + "\" role=\"status\">";
    html += "<h4>" + title + "</h4>";
    if (!okAns && correctLabel) html += "<p><strong>Guided answer:</strong> " + correctLabel + "</p>";
    if (!okAns && item.why) html += "<p><strong>Why:</strong> " + item.why + "</p>";
    if (item.guide) html += "<p><strong>Deepen:</strong> " + item.guide + "</p>";
    if (item.next) html += "<p class=\"qg-next\"><strong>One step:</strong> " + item.next + "</p>";
    if (item.link) html += "<p><a href=\"" + item.link + "\" target=\"_blank\" rel=\"noopener\">Open study link</a> · educational only</p>";
    html += "<p class=\"qg-cite\">" + (item.cite || "Educational only — not a fatwa") + " · not a grade of iman</p>";
    html += "</div>";
    el.innerHTML = html;
    el.style.setProperty("display", "block", "important");
    el.removeAttribute("hidden");
    try { el.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (e) {}
  }

  function answerDaily(idx, btn) {
    var item = state.current;
    if (!item || state.answered) return;
    state.answered = true;
    var okAns = idx === item.a;
    if (btn) btn.style.borderColor = okAns ? "#3d9b6e" : "#a55";
    if (okAns) {
      state.today++; state.total++; state.streak++;
      if (state.today > state.best) state.best = state.today;
    } else state.streak = 0;
    deepGuide(q$("quiz-seal-feedback"), item, okAns);
    stats();
  }

  function answerIq(idx, btn) {
    var item = state.current;
    if (!item) return;
    var okAns = idx === item.a;
    if (btn) btn.style.borderColor = okAns ? "#3d9b6e" : "#a55";
    if (okAns) state.iqScore++;
    deepGuide(q$("quiz-seal-iq-feedback"), item, okAns);
    stats();
  }

  function renderDaily() {
    var item = pick();
    state.answered = false;
    state.current = item;
    var q = q$("quiz-seal-question");
    var opts = q$("quiz-seal-options");
    var fb = q$("quiz-seal-feedback");
    if (!q || !opts) return;
    q.textContent = item.q;
    opts.innerHTML = "";
    if (fb) { fb.innerHTML = ""; fb.textContent = ""; }
    item.opts.forEach(function (label, idx) {
      var b = d.createElement("button");
      b.type = "button";
      b.textContent = label;
      b.setAttribute("data-quiz-opt", String(idx));
      b.setAttribute("data-quiz-mode", "daily");
      opts.appendChild(b);
    });
    stats();
  }

  function renderIq() {
    state.iqN++;
    var list = filtered();
    if (!list.length) list = BANK;
    var item = list[(state.i + state.iqN) % list.length];
    state.current = item;
    var box = q$("quiz-seal-iq-box");
    var opts = q$("quiz-seal-iq-opts");
    var fb = q$("quiz-seal-iq-feedback");
    if (!box || !opts) return;
    box.textContent = item.q;
    opts.innerHTML = "";
    if (fb) { fb.innerHTML = ""; fb.textContent = ""; }
    item.opts.forEach(function (label, idx) {
      var b = d.createElement("button");
      b.type = "button";
      b.textContent = label;
      b.setAttribute("data-quiz-opt", String(idx));
      b.setAttribute("data-quiz-mode", "iq");
      opts.appendChild(b);
    });
    stats();
  }

  function setLevel(lvl) {
    state.level = lvl || "beginner";
    q$$("[data-quiz-level]").forEach(function (b) {
      b.classList.toggle("is-on", b.getAttribute("data-quiz-level") === state.level);
    });
    state.i = 0; state.seen = {};
    renderDaily();
  }
  function setTopic(topic) {
    state.topic = topic || "All";
    q$$("[data-quiz-topic]").forEach(function (b) {
      b.classList.toggle("is-on", b.getAttribute("data-quiz-topic") === state.topic);
    });
    state.i = 0; state.seen = {};
    renderDaily();
  }

  function bind() {
    var r = root();
    if (!r) return;
    // always rebind harden version
    if (r.getAttribute("data-quiz-delegate") === "harden-v1") return;
    r.setAttribute("data-quiz-delegate", "harden-v1");
    r.addEventListener("click", function (ev) {
      var t = ev.target;
      if (!t || !t.closest) return;

      var opt = t.closest("[data-quiz-opt]");
      if (opt && r.contains(opt)) {
        try { ev.preventDefault(); if (ev.stopImmediatePropagation) ev.stopImmediatePropagation(); } catch (e) {}
        var idx = parseInt(opt.getAttribute("data-quiz-opt"), 10);
        var mode = opt.getAttribute("data-quiz-mode") || "daily";
        if (mode === "iq") answerIq(idx, opt);
        else answerDaily(idx, opt);
        return;
      }

      var tab = t.closest("[data-quiz-tab]");
      if (tab && r.contains(tab)) {
        try { ev.preventDefault(); } catch (e0) {}
        showTab(tab.getAttribute("data-quiz-tab"));
        return;
      }
      var lvl = t.closest("[data-quiz-level]");
      if (lvl && r.contains(lvl)) { setLevel(lvl.getAttribute("data-quiz-level")); return; }
      var topic = t.closest("[data-quiz-topic]");
      if (topic && r.contains(topic)) { setTopic(topic.getAttribute("data-quiz-topic")); return; }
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
    ensureTopicPills();
    var r = root();
    if (!r) return;
    r.setAttribute("data-wire-live", "1");
    r.setAttribute("data-build-seal", "QUIZ-HARDEN-20261221");
    neutralizeGlobals();
    bind();
    // only render if options empty or question blank — avoid wiping mid-answer on remount
    var opts = q$("quiz-seal-options");
    var need = !opts || !opts.querySelector("button") || !(q$("quiz-seal-question") || {}).textContent;
    if (need || !state.current) showTab(state.tab || "daily");
    else showTab(state.tab || "daily");
  }

  function boot() { wire(); }

  w.ClarityQuizDesk = {
    boot: boot, wire: wire, showTab: showTab,
    renderDaily: renderDaily, renderIq: renderIq,
    bank: BANK, topics: TOPICS, seal: "QUIZ-HARDEN-20261221",
    deepGuide: deepGuide
  };

  function onMount(ev) {
    var tab = "";
    try { tab = String((ev && ev.detail && ev.detail.tab) || "").toLowerCase(); } catch (e) {}
    if (tab && tab !== "reminder" && tab !== "notes") return;
    setTimeout(boot, 60);
    setTimeout(boot, 400);
  }
  d.addEventListener("clarity:tab-mounted", onMount);
  w.addEventListener("clarity:tab-mounted", onMount);
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", function () { setTimeout(boot, 40); });
  else setTimeout(boot, 0);
  setTimeout(boot, 250);
})(window, document);
