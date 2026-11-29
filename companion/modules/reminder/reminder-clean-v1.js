/*! reminder-clean-v1.js · offline banks · educational only — not a fatwa · 20261129CL1 */
(function (w, d) {
  "use strict";
  if (w.__REMINDER_CLEAN_V1__ === "20261129CL1") return;
  w.__REMINDER_CLEAN_V1__ = "20261129CL1";

  var NAMES = [
    { ar: "الرَّحْمَٰنُ", en: "ar-Raḥmān", meaning: "The Entirely Merciful", deed: "Speak to someone with gentleness today." },
    { ar: "الرَّحِيمُ", en: "ar-Raḥīm", meaning: "The Especially Merciful", deed: "Make one duʿāʾ for someone who wronged you." },
    { ar: "الْغَفُورُ", en: "al-Ghafūr", meaning: "The Oft-Forgiving", deed: "Seek forgiveness after a slip, then do one good." },
    { ar: "الْحَكِيمُ", en: "al-Ḥakīm", meaning: "The Wise", deed: "Pause before a decision and ask Allah for wisdom." }
  ];
  var COMMANDS = [
    { ref: "2:152", ar: "فَاذْكُرُونِي أَذْكُرْكُمْ", en: "So remember Me; I will remember you.", deed: "Sit one minute in dhikr after the next ṣalāh." },
    { ref: "3:102", ar: "يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ حَقَّ تُقَاتِهِ", en: "O you who believe, fear Allah as He should be feared.", deed: "Leave one doubtful word today." },
    { ref: "59:18", ar: "يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ وَلْتَنظُرْ نَفْسٌ مَّا قَدَّمَتْ لِغَدٍ", en: "O you who believe, fear Allah and let every soul look to what it has put forth for tomorrow.", deed: "Write one deed you will send ahead." },
    { ref: "4:80", ar: "مَّن يُطِعِ الرَّسُولَ فَقَدْ أَطَاعَ اللَّهَ", en: "He who obeys the Messenger has obeyed Allah.", deed: "Act on one known Sunnah you already learned." }
  ];
  var SPARKS = [
    { text: "Actions are but by intention, and every person shall have only that which they intended.", src: "Ṣaḥīḥ · Bukhārī 1 · Muslim 1907", deed: "Renew intention before your next ordinary task." },
    { text: "The strong person is not the one who overcomes people by his strength, but the one who controls himself while in anger.", src: "Ṣaḥīḥ · Bukhārī 6114 · Muslim 2609", deed: "When anger rises, sit or make wudūʾ." },
    { text: "None of you truly believes until he loves for his brother what he loves for himself.", src: "Ṣaḥīḥ · Bukhārī 13 · Muslim 45", deed: "Wish good for someone you envy, then make duʿāʾ for them." }
  ];
  var PNAMES = [
    { ar: "مُحَمَّدٌ", en: "Muḥammad", note: "The praised one ﷺ." },
    { ar: "أَحْمَدُ", en: "Aḥmad", note: "The most praiseworthy ﷺ." },
    { ar: "الْمُصْطَفَى", en: "al-Muṣṭafā", note: "The chosen one ﷺ." }
  ];
  var AYAHS = [
    { ref: "1:5", ar: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", en: "It is You we worship and You we ask for help.", note: "Worship and reliance are paired.", deed: "Before a task, say: I seek help from Allah alone." },
    { ref: "2:286", ar: "لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا", en: "Allah does not burden a soul beyond that it can bear.", note: "Difficulty has a limit known to Allah.", deed: "Do the next small right thing only." },
    { ref: "94:5", ar: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا", en: "For indeed, with hardship comes ease.", note: "Ease is with hardship, not only after it.", deed: "Name one ease already present in a hard day." },
    { ref: "49:10", ar: "إِنَّمَا الْمُؤْمِنُونَ إِخْوَةٌ", en: "The believers are but brothers.", note: "Brotherhood is a command, not a mood.", deed: "Repair one strained Muslim relationship with a kind word." },
    { ref: "3:159", ar: "فَبِمَا رَحْمَةٍ مِّنَ اللَّهِ لِنتَ لَهُمْ", en: "So by mercy from Allah, you were lenient with them.", note: "Prophetic leadership is merciful.", deed: "Choose gentleness in one tense conversation." }
  ];
  var QUIZ = [
    { q: "The first pillar of Islam is:", opts: ["Hajj", "Shahādah (testimony of faith)", "Sawm only", "Zakāh only"], a: 1 },
    { q: "Ṣalāh is performed facing:", opts: ["Any direction", "The Qiblah (Kaʿbah in Makkah)", "Only east", "Only north"], a: 1 },
    { q: "Saying Bismillah before eating is:", opts: ["Forbidden", "A recommended prophetic practice", "Only for guests", "Only in Ramaḍān"], a: 1 },
    { q: "Wudūʾ is required before:", opts: ["Any conversation", "Ṣalāh (when required)", "Sleeping only", "Travel only"], a: 1 },
    { q: "Zakāh is primarily:", opts: ["Optional gift only", "An obligatory alms on qualifying wealth", "Only for Ramaḍān", "A tax to any state"], a: 1 },
    { q: "The Qurʾān was revealed over approximately:", opts: ["1 year", "23 years", "100 years", "40 days"], a: 1 }
  ];

  var state = { name: 0, cmd: 0, spark: 0, pname: 0, ayah: 0, quiz: 0, quizRound: 0 };

  function el(id) { return d.getElementById(id); }
  function text(id, v) { var n = el(id); if (n) n.textContent = v; }
  function html(id, v) { var n = el(id); if (n) n.innerHTML = v; }

  function paintName() {
    var item = NAMES[state.name % NAMES.length];
    text("rc-name-ar", item.ar);
    text("rc-name-en", item.en);
    text("rc-name-mean", item.meaning);
    text("rc-name-deed", item.deed);
  }
  function paintCmd() {
    var item = COMMANDS[state.cmd % COMMANDS.length];
    text("rc-cmd-ref", "Qurʾān " + item.ref + " · educational only");
    text("rc-cmd-ar", item.ar);
    text("rc-cmd-en", item.en);
    text("rc-cmd-deed", item.deed);
    var a = el("rc-cmd-link");
    if (a) a.href = "https://quran.com/" + item.ref.replace(":", "/");
  }
  function paintSpark() {
    var item = SPARKS[state.spark % SPARKS.length];
    text("rc-spark-text", item.text);
    text("rc-spark-src", item.src + " · verify on Sunnah.com");
    text("rc-spark-deed", item.deed);
  }
  function paintPname() {
    var item = PNAMES[state.pname % PNAMES.length];
    text("rc-pname-ar", item.ar);
    text("rc-pname-en", item.en);
    text("rc-pname-note", item.note);
  }
  function paintAyah() {
    var item = AYAHS[state.ayah % AYAHS.length];
    text("rc-ayah-ref", "Qurʾān " + item.ref + " · educational only");
    text("rc-ayah-ar", item.ar);
    text("rc-ayah-en", item.en);
    text("rc-ayah-note", item.note);
    text("rc-ayah-deed", item.deed);
    var q = el("rc-ayah-quran");
    if (q) q.href = "https://quran.com/" + item.ref.replace(":", "/");
    var t = el("rc-ayah-tafsir");
    if (t) t.href = "https://quran.com/" + item.ref.replace(":", "/") + "/tafsirs";
    // mirror into path panel if present
    text("rc-path-ref", "Qurʾān " + item.ref);
    text("rc-path-ar", item.ar);
    text("rc-path-en", item.en);
    text("rc-path-deed", item.deed);
  }
  function paintQuiz() {
    if (state.quizRound >= 3) {
      text("rc-quiz-q", "Round complete · educational only — not a fatwa");
      html("rc-quiz-opts", "");
      text("rc-quiz-fb", "Review misses with Quran.com / Sunnah.com and a local teacher.");
      return;
    }
    var item = QUIZ[state.quiz % QUIZ.length];
    text("rc-quiz-q", item.q);
    text("rc-quiz-fb", "");
    var box = el("rc-quiz-opts");
    if (!box) return;
    box.innerHTML = "";
    item.opts.forEach(function (opt, i) {
      var b = d.createElement("button");
      b.type = "button";
      b.textContent = opt;
      b.addEventListener("click", function () {
        if (i === item.a) {
          text("rc-quiz-fb", "Correct · still verify with authentic sources · not a fatwa");
        } else {
          text("rc-quiz-fb", "Not this one · correct: " + item.opts[item.a] + " · study further · not a fatwa");
        }
      });
      box.appendChild(b);
    });
  }

  function bindTabs() {
    var root = el("rc-tafseer");
    if (!root) return;
    var tabs = root.querySelectorAll("[data-ts-tab]");
    tabs.forEach(function (btn) {
      if (btn.getAttribute("data-bound") === "1") return;
      btn.setAttribute("data-bound", "1");
      btn.addEventListener("click", function () {
        var name = btn.getAttribute("data-ts-tab");
        tabs.forEach(function (b) { b.classList.toggle("is-on", b === btn); });
        root.querySelectorAll("[data-ts-panel]").forEach(function (p) {
          var on = p.getAttribute("data-ts-panel") === name;
          p.hidden = !on;
        });
      });
    });
  }

  function clearStatus() {
    var s = el("cs-mount-status");
    if (s) { s.textContent = ""; s.hidden = true; }
  }

  function paintAll() {
    paintName(); paintCmd(); paintSpark(); paintPname(); paintAyah(); paintQuiz();
    bindTabs();
    clearStatus();
  }

  function onClick(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    var btn = t.closest("[data-rc]");
    if (!btn) return;
    var act = btn.getAttribute("data-rc");
    if (act === "name-next") { state.name++; paintName(); }
    else if (act === "cmd-next") { state.cmd++; paintCmd(); }
    else if (act === "spark-next") { state.spark++; paintSpark(); }
    else if (act === "pname-next") { state.pname++; paintPname(); }
    else if (act === "ayah-next") { state.ayah++; paintAyah(); }
    else if (act === "quiz-next") { state.quiz++; state.quizRound++; paintQuiz(); }
    else if (act === "quiz-reset") { state.quizRound = 0; paintQuiz(); }
  }

  function boot() {
    if (!el("rc-reminder-root") && !el("rc-tafseer") && !d.querySelector("[data-cs-mounted='reminder']")) return;
    paintAll();
  }
  function schedule() {
    [30, 150, 400, 900].forEach(function (ms) { setTimeout(boot, ms); });
  }

  d.addEventListener("click", onClick, true);
  d.addEventListener("clarity:tab-mounted", schedule);
  w.addEventListener("clarity:tab-mounted", schedule);
  d.addEventListener("click", function (ev) {
    var t = ev.target && ev.target.closest && ev.target.closest("[data-rail-tab]");
    if (t && (t.getAttribute("data-rail-tab") || "") === "reminder") schedule();
  }, true);
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", schedule);
  else schedule();
  w.addEventListener("load", schedule);
  try {
    new MutationObserver(function () {
      if (d.querySelector("[data-cs-mounted='reminder'], #rc-reminder-root")) boot();
    }).observe(d.documentElement, { childList: true, subtree: true });
  } catch (e) {}

  w.ReminderClean = { boot: boot, paint: paintAll, version: "20261129CL1" };
})(window, document);
