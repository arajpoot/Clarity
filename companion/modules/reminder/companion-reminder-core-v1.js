/*! companion-reminder-core-v1.js · RB3 survive remount · no fetch dependency
 * Educational only — not a fatwa · Version 20261129MERGE1TS3TS2
 */
(function (w, d) {
  "use strict";
  /* allow upgrade */
  w.__COMPANION_REMINDER_CORE_V1__ = "20261129MERGE1TS3TS2";

  var NAMES = [
    { ar: "الرَّحْمَٰنُ", en: "ar-Raḥmān", meaning: "The Most Merciful — mercy that embraces creation.", deed: "Make one duʿāʾ today asking Allah by this Name for someone else." },
    { ar: "الرَّحِيمُ", en: "ar-Raḥīm", meaning: "The Especially Merciful — near mercy for the servants.", deed: "Show one gentle mercy to someone who does not expect it." },
    { ar: "الْغَفُورُ", en: "al-Ghafūr", meaning: "The Oft-Forgiving.", deed: "Seek forgiveness once with presence, then forgive one small slight." },
    { ar: "الْحَكِيمُ", en: "al-Ḥakīm", meaning: "The Wise — wisdom in command and decree.", deed: "Pause before one decision and ask Allah for ḥikmah." },
    { ar: "الْوَدُودُ", en: "al-Wadūd", meaning: "The Loving.", deed: "Do one quiet act of love for family for Allah’s sake." },
    { ar: "الْعَلِيمُ", en: "al-ʿAlīm", meaning: "The All-Knowing.", deed: "Ask Allah for beneficial knowledge, then open one page of Qurʾān." },
    { ar: "الصَّبُورُ", en: "aṣ-Ṣabūr", meaning: "The Patient.", deed: "Meet one frustration today with ṣabr instead of complaint." }
  ];
  var COMMANDS = [
    { ref: "2:153", ar: "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ ٱسْتَعِينُوا۟ بِٱلصَّبْرِ وَٱلصَّلَوٰةِ ۚ إِنَّ ٱللَّهَ مَعَ ٱلصَّٰبِرِينَ", en: "O you who have believed, seek help through patience and prayer. Indeed, Allah is with the patient." },
    { ref: "2:183", ar: "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ كُتِبَ عَلَيْكُمُ ٱلصِّيَامُ كَمَا كُتِبَ عَلَى ٱلَّذِينَ مِن قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ", en: "O you who have believed, fasting has been prescribed for you as it was for those before you, that you may become righteous." },
    { ref: "4:59", ar: "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوٓا۟ أَطِيعُوا۟ ٱللَّهَ وَأَطِيعُوا۟ ٱلرَّسُولَ وَأُو۟لِى ٱلْأَمْرِ مِنكُمْ", en: "O you who have believed, obey Allah and obey the Messenger and those in authority among you." },
    { ref: "5:8", ar: "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ كُونُوا۟ قَوَّٰمِينَ لِلَّهِ شُهَدَآءَ بِٱلْقِسْطِ", en: "O you who have believed, be persistently standing firm for Allah, witnesses in justice." },
    { ref: "33:70", ar: "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ ٱتَّقُوا۟ ٱللَّهَ وَقُولُوا۟ قَوْلًۭا سَدِيدًۭا", en: "O you who have believed, fear Allah and speak words of appropriate justice." },
    { ref: "49:12", ar: "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ ٱجْتَنِبُوا۟ كَثِيرًۭا مِّنَ ٱلظَّنِّ", en: "O you who have believed, avoid much assumption. Indeed, some assumption is sin." },
    { ref: "57:28", ar: "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ ٱتَّقُوا۟ ٱللَّهَ وَءَامِنُوا۟ بِرَسُولِهِۦ", en: "O you who have believed, fear Allah and believe in His Messenger." }
  ];
  var SAMINA = [
    { ref: "4:80", ar: "مَّن يُطِعِ ٱلرَّسُولَ فَقَدْ أَطَاعَ ٱللَّهَ ۖ وَمَن تَوَلَّىٰ فَمَآ أَرْسَلْنَٰكَ عَلَيْهِمْ حَفِيظًۭا", en: "He who obeys the Messenger has obeyed Allah; but those who turn away — We have not sent you over them as a guardian." },
    { ref: "24:51", ar: "إِنَّمَا كَانَ قَوْلَ ٱلْمُؤْمِنِينَ إِذَا دُعُوٓا۟ إِلَى ٱللَّهِ وَرَسُولِهِۦ لِيَحْكُمَ بَيْنَهُمْ أَن يَقُولُوا۟ سَمِعْنَا وَأَطَعْنَا", en: "The only statement of the believers when called to Allah and His Messenger to judge between them is that they say: We hear and we obey." },
    { ref: "8:24", ar: "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ ٱسْتَجِيبُوا۟ لِلَّهِ وَلِلرَّسُولِ إِذَا دَعَاكُمْ لِمَا يُحْيِيكُمْ", en: "O you who have believed, respond to Allah and to the Messenger when he calls you to that which gives you life." },
    { ref: "2:285", ar: "وَقَالُوا۟ سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ ٱلْمَصِيرُ", en: "And they say: We hear and we obey. Grant us Your forgiveness, our Lord, and to You is the destination." }
  ];
  var SPARKS = [
    { text: "The strong person is the one who controls himself when angry.", src: "Ṣaḥīḥ · Bukhārī 6114 · Muslim 2609 — verify on Sunnah.com", seerah: "He ﷺ taught strength as self-control — not striking in anger." },
    { text: "None of you truly believes until he loves for his brother what he loves for himself.", src: "Ṣaḥīḥ · Bukhārī 13 · Muslim 45 — verify on Sunnah.com", seerah: "Brotherhood was built on preferring others in small daily goods." },
    { text: "The most beloved of deeds to Allah are the most consistent, even if small.", src: "Ṣaḥīḥ · Bukhārī 6464 · Muslim 783 — verify on Sunnah.com", seerah: "Consistency over bursts framed the prophetic day." },
    { text: "Make things easy and do not make them difficult; give glad tidings and do not repel people.", src: "Ṣaḥīḥ · Bukhārī 69 · Muslim 1734 — verify on Sunnah.com", seerah: "Ease and glad tidings marked how he ﷺ taught the people." }
  ];
  var PNAMES = [
    { ar: "الأَمِين", en: "al-Amīn", meaning: "The Trustworthy — honesty that framed his call." },
    { ar: "الْمُصْطَفَى", en: "al-Muṣṭafā", meaning: "The Chosen — selected for the message." },
    { ar: "الْحَبِيب", en: "al-Ḥabīb", meaning: "The Beloved — dear to Allah and to the believers." },
    { ar: "مُحَمَّد", en: "Muḥammad", meaning: "The Praised — named in the Qurʾān (3:144, 33:40, 48:29)." }
  ];
  var AYAHS = [
    { ref: "1:5", ar: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", en: "It is You we worship and You we ask for help." },
    { ref: "2:152", ar: "فَٱذْكُرُونِىٓ أَذْكُرْكُمْ وَٱشْكُرُوا۟ لِى وَلَا تَكْفُرُونِ", en: "So remember Me; I will remember you. And be grateful to Me and do not deny Me." },
    { ref: "13:28", ar: "أَلَا بِذِكْرِ ٱللَّهِ تَطْمَئِنُّ ٱلْقُلُوبُ", en: "Unquestionably, by the remembrance of Allah hearts are assured." },
    { ref: "94:5", ar: "فَإِنَّ مَعَ ٱلْعُسْرِ يُسْرًا", en: "For indeed, with hardship comes ease." }
  ];
  var QUIZ = [
    { q: "Saying “Bismillah” before eating is primarily:", opts: ["Forbidden", "A recommended adab / sunnah practice", "Only for guests", "Only in Ramaḍān"], a: 1 },
    { q: "The Hijrah was primarily a migration from:", opts: ["Madinah to Makkah", "Makkah to Madinah", "Yemen to Syria", "Egypt to Iraq"], a: 1 },
    { q: "Wudūʾ is required before:", opts: ["Any conversation", "Ṣalāh (when required)", "Sleeping only", "Travel only"], a: 1 },
    { q: "The first pillar of Islam is:", opts: ["Hajj", "Shahādah (testimony of faith)", "Sawm only", "Zakāh only"], a: 1 },
    { q: "Ṣalāh is performed facing:", opts: ["Any direction", "The Qiblah (Kaʿbah in Makkah)", "Only east", "Only north"], a: 1 },
    { q: "Zakāh is primarily:", opts: ["Optional gift only", "An obligatory alms on qualifying wealth", "Only for Ramaḍān", "A tax to any state"], a: 1 },
    { q: "The Qurʾān was revealed over approximately:", opts: ["1 year", "23 years", "100 years", "40 days"], a: 1 },
    { q: "Before touching the muṣḥaf, many scholars teach one should have:", opts: ["Wudūʾ (as commonly taught)", "No preparation ever", "Only perfume", "Only silence"], a: 0 },

  ];

  var TF_BANK = [
    { ref: "1:5", ar: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", en: "It is You we worship and You we ask for help.", note: "Worship and reliance — both directed only to Allah.", deed: "Begin one task by saying إِيَّاكَ نَعْبُدُ with presence.", words: [{ ar: "إِيَّاكَ", en: "You alone" }, { ar: "نَعْبُدُ", en: "we worship" }, { ar: "نَسْتَعِينُ", en: "we seek help" }] },
    { ref: "2:152", ar: "فَٱذْكُرُونِىٓ أَذْكُرْكُمْ وَٱشْكُرُوا۟ لِى وَلَا تَكْفُرُونِ", en: "So remember Me; I will remember you. And be grateful to Me and do not deny Me.", note: "Dhikr is answered with remembrance from Allah.", deed: "Make one quiet dhikr after a daily prayer today.", words: [{ ar: "فَٱذْكُرُونِىٓ", en: "so remember Me" }, { ar: "أَذْكُرْكُمْ", en: "I will remember you" }, { ar: "ٱشْكُرُوا۟", en: "be grateful" }] },
    { ref: "13:28", ar: "أَلَا بِذِكْرِ ٱللَّهِ تَطْمَئِنُّ ٱلْقُلُوبُ", en: "Unquestionably, by the remembrance of Allah hearts are assured.", note: "Tranquility is tied to remembrance of Allah.", deed: "When anxious, sit for one minute of dhikr before reacting.", words: [{ ar: "بِذِكْرِ", en: "by the remembrance of" }, { ar: "ٱللَّهِ", en: "Allah" }, { ar: "تَطْمَئِنُّ", en: "are assured / find rest" }] },
    { ref: "94:5", ar: "فَإِنَّ مَعَ ٱلْعُسْرِ يُسْرًا", en: "For indeed, with hardship comes ease.", note: "Ease is paired with hardship — not after it only.", deed: "Name one hardship and one ease Allah already gave with it.", words: [{ ar: "مَعَ", en: "with" }, { ar: "ٱلْعُسْرِ", en: "the hardship" }, { ar: "يُسْرًا", en: "ease" }] },
    { ref: "3:159", ar: "فَبِمَا رَحْمَةٍۢ مِّنَ ٱللَّهِ لِنتَ لَهُمْ", en: "So by mercy from Allah, you were lenient with them.", note: "Prophetic gentleness is a mercy from Allah.", deed: "Choose one soft reply where you could have been harsh.", words: [{ ar: "رَحْمَةٍ", en: "mercy" }, { ar: "لِنتَ", en: "you were gentle / lenient" }, { ar: "لَهُمْ", en: "with them" }] }
  ];


  var state = w.__CN_REM_STATE__ || (w.__CN_REM_STATE__ = {
    asma: 0, cmd: 0, sam: 0, sp: 0, pn: 0, tf: 0, quiz: 0, seeded: false
  });

  function qs(sel, root) {
    try { return (root || d).querySelector(sel); } catch (e) { return null; }
  }
  function isReminder() {
    return !!(qs('#clarity-door-rail [data-rail-tab="reminder"].is-active') ||
      qs('.cs-door [data-rail-tab="reminder"].is-active') ||
      qs('#cs-mount [data-cs-mounted="reminder"]') ||
      qs('#cs-mount #cn-rem-hero') ||
      qs('#cs-mount #command-ar'));
  }
  function el(id) {
    return qs("#cs-mount #" + id) || d.getElementById(id);
  }
  function daySeed() {
    var t = new Date();
    return t.getFullYear() * 372 + t.getMonth() * 31 + t.getDate();
  }

  function paintAsma() {
    var n = NAMES[state.asma % NAMES.length];
    var a = el("asma-ar"), e = el("asma-en"), m = el("asma-meaning"), dd = el("asma-deed");
    if (a) a.textContent = n.ar;
    if (e) e.textContent = n.en;
    if (m) m.textContent = n.meaning;
    if (dd) dd.innerHTML = "<strong>One way to act — not a ruling:</strong> " + n.deed;
  }
  function paintCmd() {
    var c = COMMANDS[state.cmd % COMMANDS.length];
    var r = el("command-ref"), a = el("command-ar"), e = el("command-en"), o = el("command-open");
    if (r) r.textContent = "Qurʾān " + c.ref + " · educational only";
    if (a) a.textContent = c.ar;
    if (e) e.textContent = c.en;
    if (o) o.href = "https://quran.com/" + c.ref.replace(":", "/");
  }
  function paintSamina() {
    var c = SAMINA[state.sam % SAMINA.length];
    var r = el("samina-ref"), a = el("samina-ar"), e = el("samina-en"), o = el("samina-open");
    if (r) r.textContent = "Qurʾān " + c.ref + " · educational only";
    if (a) a.textContent = c.ar;
    if (e) e.textContent = c.en;
    if (o) o.href = "https://quran.com/" + c.ref.replace(":", "/");
  }
  function paintSpark() {
    var s = SPARKS[state.sp % SPARKS.length];
    var t = el("spark-text"), src = el("spark-src"), se = el("spark-seerah");
    if (t) t.textContent = s.text;
    if (src) src.textContent = s.src;
    if (se) se.textContent = "Seerah note: " + s.seerah;
  }
  function paintPname() {
    var p = PNAMES[state.pn % PNAMES.length];
    var a = el("pname-ar"), e = el("pname-en"), m = el("pname-meaning");
    if (a) a.textContent = p.ar;
    if (e) e.textContent = p.en;
    if (m) m.textContent = p.meaning;
  }
  function paintTf() {
    var bank = (typeof TF_BANK !== "undefined" && TF_BANK.length) ? TF_BANK : (typeof AYAHS !== "undefined" ? AYAHS : []);
    if (!bank.length) return;
    var item = bank[state.tf % bank.length];
    var ref = "Qurʾān " + item.ref + " · educational only";
    var pairs = [
      ["tf-ref", ref], ["tafseer-live-ref", ref], ["deep-path-ref", ref]
    ];
    pairs.forEach(function (p) {
      var n = el(p[0]);
      if (n) n.textContent = p[1];
    });
    [["tf-ar", item.ar], ["tafseer-live-ar", item.ar], ["deep-path-ar", item.ar]].forEach(function (p) {
      var n = el(p[0]); if (n) n.textContent = p[1];
    });
    [["tf-en", item.en], ["tafseer-live-en", item.en], ["deep-path-en", item.en]].forEach(function (p) {
      var n = el(p[0]); if (n) n.textContent = p[1];
    });
    var note = el("tf-note");
    if (note && item.note) note.innerHTML = "<strong>Focus:</strong> " + item.note;
    var frame = el("deep-path-frame");
    if (frame && item.note) frame.textContent = item.note;
    var deed = el("tf-deed") || el("deep-path-deed");
    if (deed && item.deed) deed.innerHTML = "<strong>Today's act — not a ruling:</strong> " + item.deed;
    var o = el("tf-quran") || el("deep-path-quran") || el("tafseer-live-full");
    if (o) o.href = "https://quran.com/" + String(item.ref).replace(":", "/");
    var tafsir = el("tafseer-live-tafsir") || el("deep-path-tafsir");
    if (tafsir) tafsir.href = "https://quran.com/" + String(item.ref).replace(":", "/") + "/tafsirs";
    var corpus = el("tafseer-live-corpus") || el("deep-path-corpus");
    if (corpus) corpus.href = "https://corpus.quran.com";
    var words = el("tf-words");
    if (words && item.words) {
      words.innerHTML = item.words.map(function (w) {
        return "<li><span dir=\"rtl\" lang=\"ar\">" + w.ar + "</span> — " + w.en + "</li>";
      }).join("");
    }
    var st = el("ts-live-status");
    if (st) st.textContent = "Ready · " + item.ref + " · educational only";
  }

  
  function bindStudioNotes() {
    var save = el("ts-save-notes");
    var clear = el("ts-clear-notes");
    var status = el("ts-notes-status");
    function key() {
      var r = el("tafseer-live-ref");
      return "cn_ts_notes_" + ((r && r.textContent) || "default").slice(0, 40);
    }
    ["ts-prompt-1", "ts-prompt-2", "ts-prompt-3"].forEach(function (id) {
      var n = el(id);
      if (!n || n.getAttribute("data-ts-note-bound") === "1") return;
      n.setAttribute("data-ts-note-bound", "1");
      try {
        var stored = localStorage.getItem(key() + "_" + id);
        if (stored) n.value = stored;
      } catch (e) {}
    });
    if (save && save.getAttribute("data-ts-bound") !== "1") {
      save.setAttribute("data-ts-bound", "1");
      save.addEventListener("click", function () {
        try {
          ["ts-prompt-1", "ts-prompt-2", "ts-prompt-3"].forEach(function (id) {
            var n = el(id);
            if (n) localStorage.setItem(key() + "_" + id, n.value || "");
          });
          if (status) status.textContent = "Saved on this device only.";
        } catch (e) {
          if (status) status.textContent = "Could not save (storage blocked).";
        }
      });
    }
    if (clear && clear.getAttribute("data-ts-bound") !== "1") {
      clear.setAttribute("data-ts-bound", "1");
      clear.addEventListener("click", function () {
        ["ts-prompt-1", "ts-prompt-2", "ts-prompt-3"].forEach(function (id) {
          var n = el(id);
          if (n) n.value = "";
          try { localStorage.removeItem(key() + "_" + id); } catch (e) {}
        });
        if (status) status.textContent = "Cleared.";
      });
    }
  }

  function bindStudioTabs() {
    var rootEl = el("tafseer-studio-card");
    if (!rootEl) return;
    var tabs = rootEl.querySelectorAll("[data-ts-tab]");
    for (var i = 0; i < tabs.length; i++) {
      (function (btn) {
        if (btn.getAttribute("data-ts-bound") === "1") return;
        btn.setAttribute("data-ts-bound", "1");
        btn.addEventListener("click", function (ev) {
          try { ev.preventDefault(); } catch (e) {}
          var name = btn.getAttribute("data-ts-tab");
          for (var j = 0; j < tabs.length; j++) {
            var on = tabs[j] === btn;
            tabs[j].classList.toggle("is-on", on);
            tabs[j].classList.toggle("is-active", on);
            tabs[j].setAttribute("aria-selected", on ? "true" : "false");
          }
          var panels = rootEl.querySelectorAll("[data-ts-panel]");
          for (var k = 0; k < panels.length; k++) {
            var show = panels[k].getAttribute("data-ts-panel") === name;
            panels[k].hidden = !show;
            panels[k].classList.toggle("is-on", show);
            panels[k].classList.toggle("is-active", show);
          }
        });
      })(tabs[i]);
    }
  }
  
  function bindSiqTabs() {
    var root = el("fiqh-quiz-card");
    if (!root) return;
    var tabs = root.querySelectorAll("[data-siq-tab]");
    tabs.forEach(function (btn) {
      if (btn.getAttribute("data-siq-bound") === "1") return;
      btn.setAttribute("data-siq-bound", "1");
      btn.addEventListener("click", function () {
        var name = btn.getAttribute("data-siq-tab");
        tabs.forEach(function (b) { b.classList.toggle("is-active", b === btn); });
        root.querySelectorAll("[data-siq-panel]").forEach(function (p) {
          var on = p.getAttribute("data-siq-panel") === name;
          p.hidden = !on;
          p.classList.toggle("is-active", on);
        });
        if (name === "daily") try { bindSiqTabs(); } catch (e) {}
    paintQuiz();
      });
    });
    var back = el("siq-goto-daily");
    if (back && back.getAttribute("data-siq-bound") !== "1") {
      back.setAttribute("data-siq-bound", "1");
      back.addEventListener("click", function () {
        var dtab = el("siq-tab-daily");
        if (dtab) dtab.click();
      });
    }
  }

  function paintQuiz() {
    var item = QUIZ[state.quiz % QUIZ.length];
    var q = el("siq-q"), box = el("siq-opts"), fb = el("siq-feedback");
    if (!q || !box) return;
    q.textContent = (state.quiz + 1) + ". " + item.q;
    if (fb) fb.textContent = "";
    box.innerHTML = "";
    item.opts.forEach(function (opt, idx) {
      var b = d.createElement("button");
      b.type = "button";
      b.textContent = opt;
      b.addEventListener("click", function () {
        if (idx === item.a) {
          b.style.borderColor = "#1e7d5e";
          if (fb) fb.textContent = "Practice note: verify on Sunnah.com / a trusted teacher. Educational only — not a fatwa.";
        } else {
          b.style.opacity = "0.65";
          if (fb) fb.textContent = "Not the intended practice answer here. Check authentic sources. Not a fatwa.";
        }
      });
      box.appendChild(b);
    });
  }

  function paintAll() {
    if (!isReminder()) return;
    paintAsma();
    paintCmd();
    paintSamina();
    paintSpark();
    paintPname();
    paintTf();
    try { bindStudioTabs(); bindStudioNotes(); bindSiqTabs(); } catch (e) {}
    paintQuiz();
  }

  function seedOnce() {
    if (state.seeded) return;
    var seed = daySeed();
    state.asma = seed % NAMES.length;
    state.cmd = seed % COMMANDS.length;
    state.sam = seed % SAMINA.length;
    state.sp = seed % SPARKS.length;
    state.pn = seed % PNAMES.length;
    state.tf = seed % AYAHS.length;
    state.seeded = true;
  }

  function boot() {
    seedOnce();
    paintAll();
  }

  /* Disable legacy calm interference if present */
  try {
    w.__COMPANION_REMINDER_CALM5__ = true; /* prevent double init */
    w.__COMPANION_REMINDER_CALM4__ = true;
    if (w.CompanionReminderCalm && typeof w.CompanionReminderCalm.run === "function") {
      w.CompanionReminderCalm.run = function () {};
      w.CompanionReminderCalm.nuke = function () {};
    }
  } catch (e) {}

  if (!w.__CN_REM_CLICK__) {
    w.__CN_REM_CLICK__ = true;
    d.addEventListener("click", function (ev) {
      var t = ev.target;
      if (!t) return;
      var node = t.id ? t : (t.closest && t.closest("[id]"));
      if (!node || !node.id) return;
      if (!isReminder()) return;
      var id = node.id;
      if (id === "asma-another") { state.asma++; paintAsma(); }
      else if (id === "command-next") { state.cmd++; paintCmd(); }
      else if (id === "command-prev") { state.cmd = (state.cmd + COMMANDS.length - 1) % COMMANDS.length; paintCmd(); }
      else if (id === "samina-another") { state.sam++; paintSamina(); }
      else if (id === "spark-another") { state.sp++; paintSpark(); }
      else if (id === "pname-another") { state.pn++; paintPname(); }
      else if (id === "live-tafsir-new" || id === "deep-path-new" || id === "tf-another") { state.tf++; paintTf(); }
      else if (id === "siq-next") { state.quiz = (state.quiz + 1) % QUIZ.length; paintQuiz(); }
      else if (id === "siq-reset") { state.quiz = 0; paintQuiz(); }
    }, true);
  }

  function scheduleBoot() {
    setTimeout(boot, 20);
    setTimeout(boot, 100);
    setTimeout(boot, 300);
    setTimeout(boot, 700);
    setTimeout(boot, 1500);
  }

  d.addEventListener("clarity:tab-mounted", scheduleBoot);
  w.addEventListener("clarity:tab-mounted", scheduleBoot);
  d.addEventListener("click", function (ev) {
    var t = ev.target && ev.target.closest && ev.target.closest("[data-rail-tab]");
    if (t && (t.getAttribute("data-rail-tab") || "") === "reminder") scheduleBoot();
  }, true);

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", scheduleBoot);
  else scheduleBoot();
  w.addEventListener("load", scheduleBoot);

  /* Re-paint when shell replaces mount */
  try {
    var last = "";
    setInterval(function () {
      if (!isReminder()) return;
      var a = el("command-ar");
      var cur = a ? (a.textContent || "").slice(0, 40) : "";
      if (a && !cur.trim()) {
        paintAll();
        return;
      }
      /* if calm/error wiped hero */
      if (!el("cn-rem-hero") && !el("cs-tab-hero") && qs("#cs-mount")) {
        /* cannot rebuild full tab here; shell must refetch */
        return;
      }
      if (cur && cur !== last) last = cur;
    }, 600);
  } catch (e) {}

  try {
    var timer = null;
    new MutationObserver(function () {
      if (!isReminder()) return;
      if (timer) clearTimeout(timer);
      timer = setTimeout(function () {
        var a = el("command-ar");
        if (a && !(a.textContent || "").trim()) paintCmd();
        var ar = el("asma-ar");
        if (ar && !(ar.textContent || "").trim()) paintAsma();
      }, 40);
    }).observe(d.documentElement, { childList: true, subtree: true });
  } catch (e) {}

  w.CompanionReminderCore = { paint: paintAll, version: "20261129MERGE1TS3TS2" };
})(window, document);
