/*! companion-reminder-quiz-engine.js · Quiz desk QD1 · Daily + IQ + Flip
 * BUILD_SEAL QUIZ-DESK-20261221QD3 · educational only — not a fatwa
 */
(function (w, d) {
  "use strict";
  w.__NOTES_QUIZ_SEAL_V3__ = "QUIZ-DESK-20261221QD3";
  w.__RM_QUIZ_DESK_V1__ = "QUIZ-DESK-20261221QD3";

  function ensureCss() {
    if (d.getElementById("quiz-desk-qd1-css")) return;
    var link = d.createElement("link");
    link.id = "quiz-desk-qd1-css";
    link.rel = "stylesheet";
    link.href = "/companion/assets/companion-quiz-desk.css?v=20261221QD3";
    d.head.appendChild(link);
  }

  var BANK = [
    {"q":"How many pillars of Islam are classically taught?","opts":["3","4","5","7"],"a":2,"topic":"Pillars","level":"beginner","guide":"Five pillars map practice: shahada, salah, zakat, sawm, hajj.","why":"Classical literacy stays with five pillars.","next":"Name each pillar once.","link":"","cite":"Pillars · educational"},
    {"q":"How many obligatory prayers are there each day?","opts":["3","4","5","6"],"a":2,"topic":"Pillars","level":"beginner","guide":"Five: Fajr, Dhuhr, Asr, Maghrib, Isha.","why":"Fewer than five is not the standard farz map.","next":"List today's five.","link":"","cite":"Salah · educational"},
    {"q":"Wudu is…","opts":["Optional decoration","Ritual purification before salah when required","Only for Hajj","Only on Fridays"],"a":1,"topic":"Pillars","level":"beginner","guide":"Wudu prepares for prayer when required.","why":"Not decoration, nor limited to Hajj or Friday alone.","next":"Review one step of wudu this week.","link":"","cite":"Taharah · educational"},
    {"q":"Ar-Rahman as a Name points to…","opts":["Human kings only","Allah's vast mercy","A tribal title","Luck"],"a":1,"topic":"Names","level":"beginner","guide":"Beautiful Names invite knowledge, dua, and character.","why":"Not slogans or luck charms.","next":"Sit with Ar-Rahman one quiet minute.","link":"","cite":"Asma · educational"},
    {"q":"Al-Fatihah is recited in…","opts":["Only Jumuah","Every unit of the prayer","Once a year","Only in Ramadan"],"a":1,"topic":"Quran","level":"beginner","guide":"Al-Fatihah is central in each unit of salah.","why":"Not limited to Friday or Ramadan only.","next":"Read Al-Fatihah slowly once.","link":"https://quran.com/1","cite":"Quran · educational"},
    {"q":"A translation of the Quran is…","opts":["Equal to Arabic in every legal sense","A door for understanding — not a replacement","Always a fatwa","Useless"],"a":1,"topic":"Quran","level":"beginner","guide":"Translation is a bridge; Arabic remains the revelation.","why":"Neither full legal stand-in nor useless.","next":"One ayah: Arabic → translation → act.","link":"https://tafsir.app","cite":"Tafsir · educational"},
    {"q":"The Prophet was known before revelation as…","opts":["Al-Amin (the trustworthy)","A poet of satire only","A king of Rome","Unknown"],"a":0,"topic":"Seerah","level":"beginner","guide":"Al-Amin — character prepared the ground for the message.","why":"Not satire or empire titles.","next":"Make one promise more reliable this week.","link":"","cite":"Seerah · educational"},
    {"q":"Classical sira is best described as…","opts":["One modern diary","Layered reports under chronology — ranks matter","Only poetry","Only legal hadith"],"a":1,"topic":"Sources","level":"intermediate","guide":"Sira is layered reports; ranks still matter.","why":"Not a modern diary or pure poetry.","next":"Sources desk · one author caution.","link":"","cite":"Sources · educational"},
    {"q":"Tawhid primarily means…","opts":["Many gods in ranks","Singling out Allah alone in worship and Lordship","Worship of saints as gods","Nationalism"],"a":1,"topic":"Belief","level":"beginner","guide":"Single out Allah in Lordship, worship, and names/attributes.","why":"Polytheism or nationalism is not tawhid.","next":"Read Surah al-Ikhlas.","link":"https://quran.com/112","cite":"Belief · educational"},
    {"q":"If you need a personal ruling, you should…","opts":["Trust any quiz score","Ask a qualified local scholar who hears your situation","Follow the loudest clip","Invent a rule"],"a":1,"topic":"Daily","level":"beginner","guide":"Quizzes cannot carry ifta. A local scholar hears your case.","why":"Scores and clips are not fatwa.","next":"Keep a question list for your teacher.","link":"","cite":"Adab · educational — not a fatwa"},
    {"q":"The six pillars of iman include belief in…","opts":["Wealth only","Allah, angels, books, messengers, Last Day, and qadar","Only five prayers","Scholars alone"],"a":1,"topic":"Belief","level":"beginner","guide":"Six articles of faith — literacy outline.","why":"Prayers are pillars of Islam, not the six of iman.","next":"Name the six quietly.","link":"","cite":"Aqidah · educational"},
    {"q":"Educational quiz scores are…","opts":["A certificate of iman","Local practice metrics only","A scholarly ijaza","A court document"],"a":1,"topic":"Daily","level":"beginner","guide":"Scores train literacy on this device only.","why":"Not iman rank or ijaza.","next":"Continue practice for learning, never ranking people.","link":"","cite":"Quiz · educational"}
  ];

  var FLIP_BANK = [
    { q: "How many obligatory prayers are there each day and night?",
      opts: ["3", "4", "5", "6"], a: 2, topic: "Fiqh",
      guide: "Five prescribed prayers. Nawāfil are extra — not a substitute for the farḍ.",
      deep: "Name Fajr · Dhuhr · Asr · Maghrib · Isha once. Consistency beats intensity.",
      source: "Educational · an-Nasāʾī 459 theme · https://sunnah.com/nasai:459" },
    { q: "What is the first pillar of Islam?",
      opts: ["Shahāda", "Zakāh", "Hajj", "Ṣawm"], a: 0, topic: "Fiqh",
      guide: "Shahāda is the door. The remaining pillars rest on it.",
      deep: "Speak its meaning with presence; follow with one sincere deed today.",
      source: "Educational · al-Bukhārī 8 · https://sunnah.com/bukhari:8" },
    { q: "The qiblah for prayer is toward…",
      opts: ["Jerusalem today", "The Kaʿbah in Makkah", "Madinah only", "Wherever is convenient"], a: 1, topic: "Fiqh",
      guide: "Face the Kaʿbah. When unsure, do your honest best then ask a local guide.",
      deep: "Confirm direction with a mosque or trusted local method.",
      source: "Qur’an 2:144 · https://quran.com/2/144" },
    { q: "Niyyah (intention) for worship is…",
      opts: ["Irrelevant", "In the heart; essential to sincerity", "Must always be shouted", "Only for Hajj"], a: 1, topic: "Daily",
      guide: "Intention lives in the heart. Renew sincerity before ordinary deeds.",
      deep: "Before one ordinary act today, renew intention for Allah alone.",
      source: "Educational self-check — not a fatwa" },
    { q: "A translation of the Qur’an is…",
      opts: ["Equal to full tafsīr", "A door to meaning — not the whole house", "A fatwa", "Unnecessary"], a: 1, topic: "Tafseer",
      guide: "Arabic is the source text. Translation is a bridge; teachers and tafsīr deepen.",
      deep: "One āyah: Arabic → translation → one small act.",
      source: "Prefer Quran.com · educational posture" },
    { q: "The Prophet ﷺ is described as a mercy to…",
      opts: ["One tribe only", "The worlds", "Traders only", "Scholars only"], a: 1, topic: "Seerah",
      guide: "Mercy to the worlds — mirror one trait today with calm.",
      deep: "Do one merciful act today for Allah’s sake.",
      source: "Qur’an 21:107 · https://quran.com/21/107" },
    { q: "Classical sīrah reports are best treated as…",
      opts: ["Modern diaries with timestamps", "Layered reports under chronology — ranks still matter", "Only poetry", "Always equal to graded legal ḥadīth"], a: 1, topic: "Sources",
      guide: "Sīrah is layered. Authors serve different jobs; authenticity ranks still matter.",
      deep: "Open Sources desk · one author caution line.",
      source: "Sources desk · educational" },
    { q: "Educational quizzes on this page are…",
      opts: ["A grade of īmān", "Self-check on this device only", "An ijāzah", "Legal advice"], a: 1, topic: "Daily",
      guide: "Self-check only. Never treat a card as a grade of faith or a ruling.",
      deep: "Keep learning with a local teacher for what matters.",
      source: "Clarity governance · educational only — not a fatwa" },
    { q: "If two reports seem to conflict for a ruling, a careful student…",
      opts: ["Picks the viral clip", "Takes both to a qualified teacher", "Deletes the Qur’an", "Ignores all ḥadīth"], a: 1, topic: "Sources",
      guide: "Adab of knowledge: do not invent law from a card or a clip.",
      deep: "Write both reports in Notes; ask a local teacher.",
      source: "Educational only — not a fatwa" },
    { q: "Seeking knowledge is described in a well-known report as…",
      opts: ["Optional for scholars only", "An obligation upon every Muslim", "Forbidden for laypeople", "Only in Ramadan"], a: 1, topic: "Daily",
      guide: "Obligatory knowledge is what you need for belief and daily worship; the rest is virtue with teachers.",
      deep: "Learn one needed ruling for today’s prayer or purity from a trusted primer.",
      source: "Ibn Mājah 224 theme · verify grade with a teacher · https://sunnah.com/ibnmajah:224" }
  ];

  var TOPICS = ["All","Pillars","Names","Quran","Seerah","Sources","Tafseer","Belief","Daily"];
  var state = {
    tab: "daily", level: "beginner", topic: "All",
    i: 0, seen: {}, answered: false, current: null,
    streak: 0, today: 0, best: 0, total: 0, iqScore: 0, iqN: 0,
    flipIdx: 0, flipFlipped: false, flipScore: 0, flipBg: "auto"
  };

  try {
    var saved = JSON.parse(localStorage.getItem("clarity_quiz_desk_v2") || "null");
    if (saved && typeof saved === "object") {
      ["streak","today","best","total","level","topic","flipScore","flipBg"].forEach(function (k) {
        if (saved[k] != null) state[k] = saved[k];
      });
    }
  } catch (e) {}

  function save() {
    try {
      localStorage.setItem("clarity_quiz_desk_v2", JSON.stringify({
        streak: state.streak, today: state.today, best: state.best, total: state.total,
        level: state.level, topic: state.topic, flipScore: state.flipScore, flipBg: state.flipBg
      }));
    } catch (e) {}
  }

  function root() { return d.getElementById("fiqh-quiz-card"); }
  function q$(id) { return d.getElementById(id); }
  function q$$(sel) { var r = root(); return r ? Array.prototype.slice.call(r.querySelectorAll(sel)) : []; }

  function ensureTabs() {
    var r = root(); if (!r) return;
    var bar = r.querySelector(".quiz-seal-tabs") || r.querySelector(".quiz-desk-tabs");
    if (!bar) {
      bar = d.createElement("div");
      bar.className = "quiz-seal-tabs quiz-desk-tabs";
      bar.setAttribute("role", "tablist");
      bar.setAttribute("aria-label", "Quiz desk modes");
      var panel = q$("quiz-seal-panel-daily");
      if (panel && panel.parentNode) panel.parentNode.insertBefore(bar, panel);
      else r.appendChild(bar);
    }
    var tabs = [
      { id: "daily", label: "Daily Fiqh" },
      { id: "iq", label: "Sharia IQ" },
      { id: "flip", label: "Flip recall" }
    ];
    tabs.forEach(function (t) {
      var existing = bar.querySelector('[data-quiz-tab="' + t.id + '"]');
      if (existing) return;
      var b = d.createElement("button");
      b.type = "button";
      b.className = "quiz-seal-tab";
      b.setAttribute("data-quiz-tab", t.id);
      b.setAttribute("role", "tab");
      b.textContent = t.label;
      bar.appendChild(b);
    });
  }

  function ensureFlipPanel() {
    var r = root(); if (!r) return;
    if (q$("quiz-seal-panel-flip")) return;
    var panel = d.createElement("div");
    panel.id = "quiz-seal-panel-flip";
    panel.className = "quiz-seal-panel";
    panel.setAttribute("data-quiz-panel", "flip");
    panel.hidden = true;
    panel.innerHTML =
      '<p class="lead" style="font-size:.82rem;margin:.25rem 0 .5rem">Two-way flip · scenery · local path. Educational only — not a fatwa.</p>' +
      '<div class="rfr-toolbar" aria-label="Scene">' +
      '<button type="button" class="rfr-chip is-on" data-rfr-bg="auto">Auto</button>' +
      '<button type="button" class="rfr-chip" data-rfr-bg="nature">Nature</button>' +
      '<button type="button" class="rfr-chip" data-rfr-bg="holy">Holy</button>' +
      '<button type="button" class="rfr-chip" data-rfr-bg="spirit">Spirit</button>' +
      '<button type="button" class="rfr-chip" data-rfr-bg="night">Night</button>' +
      '<button type="button" class="rfr-chip" data-rfr-bg="blank">Soft</button>' +
      '</div>' +
      '<div class="rfr-path"><span id="qd-flip-path">0 · next Student · 15</span></div>' +
      '<div class="rfr-flash" id="qd-rfr-flash" tabindex="0" role="button" aria-label="Flip card">' +
      '<div class="rfr-face rfr-front"><div class="rfr-content">' +
      '<span class="rfr-tag" id="qd-rfr-topic">Fiqh</span>' +
      '<p class="rfr-q" id="qd-rfr-q">…</p>' +
      '<ul class="rfr-opts" id="qd-rfr-opts"></ul>' +
      '<p class="rfr-hint">Pick · Flip · or tap card</p>' +
      '</div></div>' +
      '<div class="rfr-face rfr-back"><div class="rfr-content">' +
      '<span class="rfr-tag">Guidance</span>' +
      '<p class="rfr-ans" id="qd-rfr-ans">…</p>' +
      '<p class="rfr-guide" id="qd-rfr-guide"></p>' +
      '<p class="rfr-deep" id="qd-rfr-deep"></p>' +
      '<div class="rfr-ref" id="qd-rfr-ref"></div>' +
      '</div></div></div>' +
      '<div class="rfr-bar">' +
      '<button type="button" class="btn primary" id="qd-rfr-flip">Flip</button>' +
      '<button type="button" id="qd-rfr-prev">←</button>' +
      '<span id="qd-rfr-prog">1 / 10</span>' +
      '<button type="button" id="qd-rfr-next">→</button>' +
      '<button type="button" id="qd-rfr-shuffle">Shuffle</button>' +
      '</div>' +
      '<div class="rfr-grade" id="qd-rfr-grade" hidden>' +
      '<button type="button" class="rfr-g" data-g="again">Again</button>' +
      '<button type="button" class="rfr-g" data-g="hard">Hard</button>' +
      '<button type="button" class="rfr-g" data-g="good">Good</button>' +
      '<button type="button" class="rfr-g" data-g="easy">Easy</button>' +
      '</div>';
    r.appendChild(panel);
  }
  function bindFlipDirect() {
    var b = q$("qd-rfr-flip");
    if (b && !b._qd3) {
      b._qd3 = true;
      b.addEventListener("click", function (ev) {
        try { ev.preventDefault(); ev.stopPropagation(); } catch (e) {}
        toggleFlip();
      });
    }
    var c = q$("qd-rfr-flash");
    if (c && !c._qd3) {
      c._qd3 = true;
      c.addEventListener("click", function (ev) {
        if (ev.target && ev.target.closest && ev.target.closest("[data-rfr-opt]")) return;
        toggleFlip();
      });
    }
  }

  function quietStandaloneFlip() {
    var s = d.getElementById("reminder-flip-recall");
    if (!s) return;
    s.setAttribute("data-merged", "1");
    if (!s.querySelector(".rfr-merged-note")) {
      var note = d.createElement("p");
      note.className = "rfr-merged-note lead";
      note.style.cssText = "font-size:.88rem;margin:.5rem 0";
      note.innerHTML = 'Flip recall now lives inside <strong>Quiz desk → Flip recall</strong> tab above. Same path · scenery · two-way flip.';
      var h2 = s.querySelector("h2");
      if (h2) h2.insertAdjacentElement("afterend", note);
      else s.insertBefore(note, s.firstChild);
    }
  }

  function filtered() {
    return BANK.filter(function (item) {
      var okT = state.topic === "All" || state.topic === "all" || item.topic === state.topic ||
        (state.topic === "Tafseer" && (item.topic === "Tafseer" || item.topic === "Quran"));
      var okL = true;
      if (state.level === "beginner") okL = item.level === "beginner";
      else if (state.level === "intermediate") okL = item.level !== "advanced";
      return okT && okL;
    });
  }

  function pick() {
    var list = filtered(); if (!list.length) list = BANK;
    var tries = 0;
    while (tries < list.length + 3) {
      var item = list[state.i % list.length]; state.i++;
      if (!state.seen[item.q] || tries > list.length) { state.seen[item.q] = true; return item; }
      tries++;
    }
    return list[0];
  }

  function showTab(name) {
    if (name !== "daily" && name !== "iq" && name !== "flip") name = "daily";
    state.tab = name;
    q$$("[data-quiz-tab]").forEach(function (b) {
      b.classList.toggle("is-on", b.getAttribute("data-quiz-tab") === name);
    });
    q$$("[data-quiz-panel]").forEach(function (p) {
      var on = p.getAttribute("data-quiz-panel") === name;
      p.classList.toggle("is-on", on);
      p.classList.toggle("is-open", on);
      if (on) { p.removeAttribute("hidden"); p.hidden = false; p.style.setProperty("display", "block", "important"); }
      else { p.setAttribute("hidden", ""); p.hidden = true; p.style.setProperty("display", "none", "important"); }
    });
    if (name === "daily") renderDaily();
    if (name === "iq") renderIq();
    if (name === "flip") renderFlip();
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
    if (q$("quiz-seeker-prog")) q$("quiz-seeker-prog").textContent = n + " · next " + (stage === "Guide" ? "steady" : (stage === "Keeper" ? "80" : stage === "Student" ? "40" : "15"));
    if (q$("quiz-seeker-title")) q$("quiz-seeker-title").textContent = stage === "Seeker" ? "Beginning the practice path" : ("Path · " + stage);
    if (q$("quiz-seeker-bar")) q$("quiz-seeker-bar").style.width = Math.min(100, Math.round((n / 80) * 100)) + "%";
    save();
  }

  function deepGuide(el, item, okAns) {
    if (!el || !item) return;
    var title = okAns ? "Correct · deepen" : "Not quite · learn the path";
    var correctLabel = (item.opts && item.opts[item.a] != null) ? item.opts[item.a] : "";
    var html = "<div class=\"quiz-guide\" role=\"status\"><h4>" + title + "</h4>";
    if (!okAns && correctLabel) html += "<p><strong>Guided answer:</strong> " + correctLabel + "</p>";
    if (!okAns && item.why) html += "<p><strong>Why:</strong> " + item.why + "</p>";
    if (item.guide) html += "<p><strong>Deepen:</strong> " + item.guide + "</p>";
    if (item.next) html += "<p><strong>One step:</strong> " + item.next + "</p>";
    if (item.link) html += "<p><a href=\"" + item.link + "\" target=\"_blank\" rel=\"noopener\">Open study link</a></p>";
    html += "<p class=\"qg-cite\">" + (item.cite || "Educational only — not a fatwa") + "</p></div>";
    el.innerHTML = html;
    el.style.setProperty("display", "block", "important");
  }

  function answerDaily(idx, btn) {
    var item = state.current;
    if (!item || state.answered) return;
    state.answered = true;
    var okAns = idx === item.a;
    if (btn) btn.style.borderColor = okAns ? "#3d9b6e" : "#a55";
    if (okAns) { state.today++; state.total++; state.streak++; if (state.today > state.best) state.best = state.today; }
    else state.streak = 0;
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
    var item = pick(); state.answered = false; state.current = item;
    var q = q$("quiz-seal-question"), opts = q$("quiz-seal-options"), fb = q$("quiz-seal-feedback");
    if (!q || !opts) return;
    q.textContent = item.q; opts.innerHTML = ""; if (fb) fb.innerHTML = "";
    item.opts.forEach(function (label, idx) {
      var b = d.createElement("button"); b.type = "button"; b.textContent = label;
      b.setAttribute("data-quiz-opt", String(idx)); b.setAttribute("data-quiz-mode", "daily");
      opts.appendChild(b);
    });
    stats();
  }
  function renderIq() {
    state.iqN++;
    var list = filtered(); if (!list.length) list = BANK;
    var item = list[(state.i + state.iqN) % list.length]; state.current = item;
    var box = q$("quiz-seal-iq-box"), opts = q$("quiz-seal-iq-opts"), fb = q$("quiz-seal-iq-feedback");
    if (!box || !opts) return;
    box.textContent = item.q; opts.innerHTML = ""; if (fb) fb.innerHTML = "";
    item.opts.forEach(function (label, idx) {
      var b = d.createElement("button"); b.type = "button"; b.textContent = label;
      b.setAttribute("data-quiz-opt", String(idx)); b.setAttribute("data-quiz-mode", "iq");
      opts.appendChild(b);
    });
    stats();
  }

  /* ---- Flip inside quiz desk ---- */
  function flipItem() { return FLIP_BANK[state.flipIdx % FLIP_BANK.length]; }
  function setFlipFlipped(on) {
    state.flipFlipped = !!on;
    var c = q$("qd-rfr-flash");
    if (c) c.classList.toggle("is-flipped", state.flipFlipped);
    if (q$("qd-rfr-flip")) q$("qd-rfr-flip").textContent = state.flipFlipped ? "Flip back" : "Flip";
    var g = q$("qd-rfr-grade");
    if (g) { if (state.flipFlipped) g.removeAttribute("hidden"); else g.setAttribute("hidden", ""); }
  }
  function renderFlip() {
    var item = flipItem(); if (!item) return;
    setFlipFlipped(false);
    if (q$("qd-rfr-topic")) q$("qd-rfr-topic").textContent = item.topic || "Fiqh";
    if (q$("qd-rfr-q")) q$("qd-rfr-q").textContent = item.q;
    if (q$("qd-rfr-ans")) q$("qd-rfr-ans").textContent = (item.opts && item.opts[item.a] != null) ? item.opts[item.a] : "";
    if (q$("qd-rfr-guide")) q$("qd-rfr-guide").textContent = item.guide || "";
    if (q$("qd-rfr-deep")) q$("qd-rfr-deep").textContent = item.deep || "";
    if (q$("qd-rfr-ref")) {
      var ref = item.source || "Educational only — not a fatwa";
      var m = /https?:\/\/[^\s]+/.exec(ref);
      q$("qd-rfr-ref").innerHTML = "";
      if (m) {
        q$("qd-rfr-ref").appendChild(d.createTextNode(ref.replace(m[0], "").trim() + " "));
        var a = d.createElement("a"); a.href = m[0]; a.target = "_blank"; a.rel = "noopener"; a.textContent = "Open source";
        q$("qd-rfr-ref").appendChild(a);
      } else q$("qd-rfr-ref").textContent = ref;
    }
    var ul = q$("qd-rfr-opts");
    if (ul) {
      ul.innerHTML = "";
      (item.opts || []).forEach(function (o, n) {
        var li = d.createElement("li");
        li.textContent = o;
        li.setAttribute("data-rfr-opt", String(n));
        li.addEventListener("click", function (ev) {
          try { ev.stopPropagation(); } catch (e) {}
          ul.querySelectorAll("li").forEach(function (x) { x.classList.remove("is-pick"); });
          li.classList.add("is-pick");
        });
        ul.appendChild(li);
      });
    }
    if (q$("qd-rfr-prog")) q$("qd-rfr-prog").textContent = ((state.flipIdx % FLIP_BANK.length) + 1) + " / " + FLIP_BANK.length;
    var c = q$("qd-rfr-flash");
    if (c) c.setAttribute("data-scene", state.flipBg || "auto");
    q$$("#quiz-seal-panel-flip [data-rfr-bg]").forEach(function (b) {
      b.classList.toggle("is-on", b.getAttribute("data-rfr-bg") === (state.flipBg || "auto"));
    });
    var score = state.flipScore || 0;
    var next = score >= 80 ? "steady" : score >= 40 ? "80" : score >= 15 ? "40" : "15";
    if (q$("qd-flip-path")) q$("qd-flip-path").textContent = score + " · next · " + next;
  }
  function toggleFlip() {
    var item = flipItem();
    if (!state.flipFlipped) {
      setFlipFlipped(true);
      var ul = q$("qd-rfr-opts");
      if (ul && item) {
        ul.querySelectorAll("li").forEach(function (li, n) {
          if (n === item.a) li.classList.add("is-correct");
          else if (li.classList.contains("is-pick") && n !== item.a) li.classList.add("is-miss");
        });
      }
    } else setFlipFlipped(false);
  }
  function gradeFlip(g) {
    var pts = { again: 0, hard: 1, good: 2, easy: 3 }[g] || 0;
    state.flipScore = (state.flipScore || 0) + pts;
    save();
    state.flipIdx = (state.flipIdx + 1) % FLIP_BANK.length;
    renderFlip();
  }

  function bind() {
    var r = root(); if (!r) return;
    if (r.getAttribute("data-quiz-delegate") === "qd2" && q$("quiz-seal-question") && (q$("quiz-seal-question").textContent || "").indexOf("Loading") < 0 && q$("quiz-seal-options") && q$("quiz-seal-options").querySelector("button")) return;
    r.setAttribute("data-quiz-delegate", "qd2");
    /* delegate set above */
    r.setAttribute("data-wire-live", "1");
    r.setAttribute("data-build-seal", "QUIZ-DESK-20261221QD3");
    r.addEventListener("click", function (ev) {
      var t = ev.target; if (!t || !t.closest) return;
      var opt = t.closest("[data-quiz-opt]");
      if (opt && r.contains(opt)) {
        try { ev.preventDefault(); if (ev.stopImmediatePropagation) ev.stopImmediatePropagation(); } catch (e) {}
        var idx = parseInt(opt.getAttribute("data-quiz-opt"), 10);
        var mode = opt.getAttribute("data-quiz-mode") || "daily";
        if (mode === "iq") answerIq(idx, opt); else answerDaily(idx, opt);
        return;
      }
      var tab = t.closest("[data-quiz-tab]");
      if (tab && r.contains(tab)) { showTab(tab.getAttribute("data-quiz-tab")); return; }
      var lvl = t.closest("[data-quiz-level]");
      if (lvl && r.contains(lvl)) {
        state.level = lvl.getAttribute("data-quiz-level") || "beginner";
        state.i = 0; state.seen = {}; renderDaily(); return;
      }
      var topic = t.closest("[data-quiz-topic]");
      if (topic && r.contains(topic)) {
        state.topic = (topic.getAttribute("data-quiz-topic") || "All"); if (state.topic === "all") state.topic = "All";
        state.i = 0; state.seen = {}; renderDaily(); return;
      }
      var act = t.closest("[data-quiz-act]");
      if (act && r.contains(act)) {
        var a = act.getAttribute("data-quiz-act");
        if (a === "next") { state.i++; renderDaily(); }
        else if (a === "reset-today") { state.today = 0; state.streak = 0; stats(); }
        else if (a === "iq-start") { state.iqScore = 0; state.iqN = 0; renderIq(); }
        else if (a === "iq-next") { renderIq(); }
        return;
      }
      /* flip controls */
      if (t.closest("#qd-rfr-flip") || (t.id === "qd-rfr-flip")) { try { ev.preventDefault(); ev.stopPropagation(); } catch (eF) {} toggleFlip(); return; }
      if (t.closest("#qd-rfr-next")) { state.flipIdx = (state.flipIdx + 1) % FLIP_BANK.length; renderFlip(); return; }
      if (t.closest("#qd-rfr-prev")) { state.flipIdx = (state.flipIdx - 1 + FLIP_BANK.length) % FLIP_BANK.length; renderFlip(); return; }
      if (t.closest("#qd-rfr-shuffle")) {
        for (var a2 = FLIP_BANK.length - 1; a2 > 0; a2--) {
          var b2 = Math.floor(Math.random() * (a2 + 1));
          var tmp = FLIP_BANK[a2]; FLIP_BANK[a2] = FLIP_BANK[b2]; FLIP_BANK[b2] = tmp;
        }
        state.flipIdx = 0; renderFlip(); return;
      }
      var bg = t.closest("[data-rfr-bg]");
      if (bg && r.contains(bg)) {
        state.flipBg = bg.getAttribute("data-rfr-bg") || "auto";
        save(); renderFlip(); return;
      }
      var g = t.closest("#qd-rfr-grade .rfr-g");
      if (g && r.contains(g)) { gradeFlip(g.getAttribute("data-g")); return; }
      if (t.closest("#qd-rfr-flash") && r.contains(t.closest("#qd-rfr-flash"))) { toggleFlip(); }
    }, true);
  }

  function wire() {
    ensureCss(); ensureTabs(); ensureFlipPanel(); bindFlipDirect(); quietStandaloneFlip(); bind();
    showTab(state.tab || "daily");
  }
  function boot() { wire(); }

  w.ClarityQuizDesk = {
    boot: boot, wire: wire, showTab: showTab,
    renderDaily: renderDaily, renderIq: renderIq, renderFlip: renderFlip,
    bank: BANK, flipBank: FLIP_BANK, seal: "QUIZ-DESK-20261221QD3"
  };
  w.ClarityFlipRecall = { boot: boot, bind: wire, seal: "QUIZ-DESK-FLIP-20261221QD3" };

  function onMount(ev) {
    var tab = "";
    try { tab = String((ev && ev.detail && ev.detail.tab) || "").toLowerCase(); } catch (e) {}
    if (tab && tab !== "reminder" && tab !== "notes") return;
    setTimeout(boot, 60); setTimeout(boot, 400);
  }
  d.addEventListener("clarity:tab-mounted", onMount);
  w.addEventListener("clarity:tab-mounted", onMount);
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", function () { setTimeout(boot, 40); });
  else setTimeout(boot, 0);
  setTimeout(boot, 280);
})(window, document);
