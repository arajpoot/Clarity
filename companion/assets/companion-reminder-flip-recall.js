/*! companion-reminder-flip-recall.js · RFR11 · deep back · share desk · sizes
 * Educational only — not a fatwa. Prefer Quran.com & Sunnah.com.
 */
(function (w, d) {
  "use strict";
  if (w.__RFR_V1__ === "20261221RFR11") return;
  w.__RFR_V1__ = "20261221RFR11";

  function ensureCss() {
    if (d.getElementById("rfr-css-v11")) return;
    var l = d.createElement("link");
    l.id = "rfr-css-v11";
    l.rel = "stylesheet";
    l.href = "/companion/assets/companion-reminder-flip-recall.css?v=20261221RFR11";
    d.head.appendChild(l);
  }
  ensureCss();

  var STORE = "clarity_rfr_v11";
  var BANK = [
    {
      q: "How many obligatory prayers are there each day and night?",
      opts: ["3", "4", "5", "6"], a: 2, topic: "Fiqh",
      guide: "Allah enjoined five prayers. Nawāfil are extra — not a substitute for the farḍ.",
      deep: "A man asked the Prophet ﷺ how many prayers Allah enjoined. He said five. The man swore he would do no more and no less; the Prophet ﷺ said if he was truthful he would enter Paradise.",
      source: "Ṣaḥīḥ · an-Nasāʾī 459",
      url: "https://sunnah.com/nasai:459"
    },
    {
      q: "What is the first pillar of Islam?",
      opts: ["Shahāda", "Zakāh", "Hajj", "Ṣawm"], a: 0, topic: "Fiqh",
      guide: "Shahāda is the door of entry. The other pillars rest on it.",
      deep: "Islam is built on five: testifying that none has the right to be worshipped but Allah and that Muhammad is the Messenger of Allah, establishing the prayer, paying zakāh, ḥajj, and fasting Ramaḍān.",
      source: "Ṣaḥīḥ · al-Bukhārī 8",
      url: "https://sunnah.com/bukhari:8"
    },
    {
      q: "Zakāh is primarily…",
      opts: ["Optional tip only", "Worship and purification of wealth", "A secular tax", "Only in Ramaḍān"], a: 1, topic: "Fiqh",
      guide: "Zakāh is worship. Thresholds and rates need a qualified teacher for your case.",
      deep: "Zakāh is named among the pillars with prayer. It purifies wealth and the self. Details of niṣāb and distribution are learned with a teacher — this card is only a self-check.",
      source: "Pillars context · al-Bukhārī 8",
      url: "https://sunnah.com/bukhari:8"
    },
    {
      q: "Al-Fātiḥah is recited in…",
      opts: ["Only Jumuʿah", "Every unit (rakʿah) of the prayer", "Once a year", "Only in Ramaḍān"], a: 1, topic: "Fiqh",
      guide: "Al-Fātiḥah opens the prayer in each unit.",
      deep: "Sūrat al-Fātiḥah is the Opening. Recite it with presence; translation is a bridge, not a replacement for the Arabic in ṣalāh when you are able.",
      source: "Qur’an 1",
      url: "https://quran.com/1"
    },
    {
      q: "Niyyah (intention) for worship is…",
      opts: ["Irrelevant", "In the heart; essential to sincerity", "Must always be shouted", "Only for Ḥajj"], a: 1, topic: "Daily",
      guide: "Intention lives in the heart. Renew sincerity before ordinary deeds.",
      deep: "Actions are by intentions. Educational reminder only — ask a teacher how schools of fiqh treat verbal vs heart intention in specific acts.",
      source: "Educational self-check · verify with a teacher",
      url: "https://sunnah.com/bukhari:1"
    },
    {
      q: "Educational quizzes on this page are…",
      opts: ["A grade of īmān", "Self-check only — not a fatwa", "An ijāzah", "Legal advice"], a: 1, topic: "Daily",
      guide: "Never treat a card as a grade of faith or a ruling.",
      deep: "Clarity tools are companions for practice. Acceptance is with Allah. For rulings, ask a qualified local teacher.",
      source: "Clarity governance · educational only",
      url: "https://clarity-dawah.fyi/docs/contracts/"
    },
    {
      q: "The Prophet ﷺ is described as a mercy to…",
      opts: ["One tribe only", "The worlds", "Traders only", "Scholars only"], a: 1, topic: "Seerah",
      guide: "Mercy to the worlds — mirror one trait today with calm.",
      deep: "We have not sent you, [O Muḥammad], except as a mercy to the worlds. Let one gentle act today reflect that mercy.",
      source: "Qur’an 21:107",
      url: "https://quran.com/21/107"
    },
    {
      q: "Translation of the Qur’an is…",
      opts: ["Equal to full tafsīr", "A door to meaning — not the whole house", "A fatwa", "Unnecessary"], a: 1, topic: "Tafseer",
      guide: "Arabic is the source text. Translation is a bridge.",
      deep: "Prefer Quran.com for the Arabic with translation. For rulings and deep tafsīr, sit with a trusted teacher.",
      source: "Prefer Quran.com",
      url: "https://quran.com"
    },
    {
      q: "Five daily prayers were reduced from fifty in the Miʿrāj narrative. The final obligation is…",
      opts: ["Fifty", "Ten", "Five (with reward of fifty)", "One"], a: 2, topic: "Fiqh",
      guide: "Five in practice with the reward of fifty — a mercy.",
      deep: "They are five but fifty in reward; the Word from Allah does not change. Educational summary of a well-known report — verify wording on Sunnah.com.",
      source: "Ṣaḥīḥ · an-Nasāʾī 449",
      url: "https://sunnah.com/nasai:449"
    },
    {
      q: "Seeking knowledge is described in a well-known report as…",
      opts: ["Optional for scholars only", "An obligation upon every Muslim", "Forbidden for laypeople", "Only in Ramaḍān"], a: 1, topic: "Daily",
      guide: "Obligatory knowledge is what you need for belief and daily worship.",
      deep: "Seeking knowledge is an obligation upon every Muslim. Start with what you need for ṣalāh and creed; deepen with teachers.",
      source: "Ibn Mājah 224 · verify grade with a teacher",
      url: "https://sunnah.com/ibnmajah:224"
    },
    {
      q: "Wudūʾ is required before…",
      opts: ["Eating only", "The formal prayer (among other cases)", "Sleeping only", "Travel only"], a: 1, topic: "Fiqh",
      guide: "Purification before ṣalāh is foundational.",
      deep: "Nullifiers and details differ by school. Use this card as a self-check, then confirm with local fiqh guidance.",
      source: "Educational self-check",
      url: "https://sunnah.com"
    },
    {
      q: "The direction of prayer (qiblah) is toward…",
      opts: ["Jerusalem today", "The Kaʿbah in Makkah", "Madīnah only", "Wherever is convenient"], a: 1, topic: "Fiqh",
      guide: "Face the Kaʿbah. When unsure, do your honest best then ask a local guide.",
      deep: "So turn your face toward al-Masjid al-Ḥarām. Wherever you are, turn your faces toward it.",
      source: "Qur’an 2:144",
      url: "https://quran.com/2/144"
    }
  ];

  var TOPIC_SCENE = { Fiqh: "holy", Seerah: "spirit", Tafseer: "nature", Daily: "night" };
  var GRADIENTS = {
    blank: "linear-gradient(165deg,#0f2a22,#0a1812)",
    nature: "linear-gradient(165deg,#1a3a28,#0c1810)",
    holy: "linear-gradient(165deg,#2a3a28,#121a14)",
    spirit: "linear-gradient(165deg,#1a2838,#0c1018)",
    night: "linear-gradient(165deg,#0c1420,#060a12)"
  };
  var STAGES = [
    { id: "seeker", at: 0 },
    { id: "student", at: 15 },
    { id: "keeper", at: 40 },
    { id: "guide", at: 80 }
  ];
  var GRADE_PTS = { again: 0, hard: 1, good: 2, easy: 3 };
  var SIZES = { s: "s", m: "m", l: "l" };

  var idx = 0, flipped = false, bgMode = "auto", bgUrl = null, bgKind = "blank";
  var cardSize = "m";
  var state = { score: 0, grades: {}, bgMode: "auto", bgKind: "blank", size: "m" };

  function $(id) { return d.getElementById(id); }
  function resolveCard() { return $("rfr-flash") || $("rfr-card"); }

  function loadState() {
    try {
      var raw = localStorage.getItem(STORE);
      if (raw) state = Object.assign(state, JSON.parse(raw));
    } catch (e) {}
    bgMode = state.bgMode || "auto";
    bgKind = state.bgKind || "blank";
    cardSize = state.size || "m";
  }
  function saveState() {
    try {
      state.bgMode = bgMode;
      state.bgKind = bgKind;
      state.size = cardSize;
      localStorage.setItem(STORE, JSON.stringify(state));
    } catch (e) {}
  }

  function paintPath() {
    var score = state.score || 0;
    var cur = STAGES[0], nextAt = 15;
    for (var i = 0; i < STAGES.length; i++) {
      if (score >= STAGES[i].at) cur = STAGES[i];
      if (STAGES[i].at > score) { nextAt = STAGES[i].at; break; }
    }
    var prog = $("rfr-path-prog");
    if (prog) prog.textContent = score + " · next " + (nextAt === 15 ? "Student" : nextAt === 40 ? "Keeper" : "Guide") + " at " + nextAt;
    d.querySelectorAll("#reminder-flip-recall .rfr-stage").forEach(function (el) {
      el.classList.toggle("is-on", el.getAttribute("data-stage") === cur.id);
    });
    var fill = $("rfr-path-fill");
    if (fill) fill.style.width = Math.min(100, Math.round((score / 80) * 100)) + "%";
  }

  function applyBg() {
    var g = GRADIENTS[bgKind] || GRADIENTS.blank;
    var card = resolveCard();
    if (card) {
      card.setAttribute("data-scene", bgKind || "blank");
      card.setAttribute("data-size", cardSize);
      try { card.style.backgroundImage = g; } catch (e) {}
    }
  }

  function loadScene(kind) {
    if (kind === "auto") {
      bgMode = "auto";
      var topic = (BANK[idx] && BANK[idx].topic) || "Fiqh";
      bgKind = TOPIC_SCENE[topic] || "nature";
    } else {
      bgMode = kind;
      bgKind = kind === "blank" ? "blank" : kind;
    }
    d.querySelectorAll("#reminder-flip-recall [data-rfr-bg]").forEach(function (b) {
      b.classList.toggle("is-on", b.getAttribute("data-rfr-bg") === bgMode);
    });
    applyBg();
    saveState();
  }

  function setSize(sz) {
    cardSize = SIZES[sz] || "m";
    d.querySelectorAll("#reminder-flip-recall [data-rfr-size]").forEach(function (b) {
      b.classList.toggle("is-on", b.getAttribute("data-rfr-size") === cardSize);
    });
    applyBg();
    saveState();
  }

  function setFlipped(on) {
    flipped = !!on;
    var c = resolveCard();
    if (c) {
      if (flipped) c.classList.add("is-flipped");
      else c.classList.remove("is-flipped");
    }
    if ($("rfr-reveal")) $("rfr-reveal").textContent = flipped ? "Flip back" : "Flip";
    var g = $("rfr-grade");
    if (g) {
      if (flipped) g.removeAttribute("hidden");
      else g.setAttribute("hidden", "");
    }
    var desk = $("rfr-share-desk");
    if (desk) {
      if (flipped) desk.removeAttribute("hidden");
      else desk.setAttribute("hidden", "");
    }
  }

  function renderBack(item) {
    var ans = (item.opts && item.opts[item.a]) || "";
    if ($("rfr-ans")) $("rfr-ans").textContent = ans;
    if ($("rfr-guide")) $("rfr-guide").textContent = item.guide || "Educational self-check — not a fatwa.";
    var deep = $("rfr-deep");
    if (deep) deep.textContent = item.deep || "";
    var refEl = $("rfr-ref");
    if (refEl) {
      refEl.innerHTML = "";
      var box = d.createElement("div");
      box.className = "rfr-source";
      var label = item.source || "Educational only — not a fatwa";
      box.appendChild(d.createTextNode(label + " "));
      if (item.url) {
        var a = d.createElement("a");
        a.href = item.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = "Open source";
        box.appendChild(a);
      }
      refEl.appendChild(box);
      var disc = d.createElement("p");
      disc.className = "rfr-disc-line";
      disc.textContent = "Educational only — not a fatwa · verify with a teacher";
      refEl.appendChild(disc);
    }
  }

  function render() {
    var item = BANK[idx];
    if (!item) return;
    setFlipped(false);
    var card = resolveCard();
    if (card) {
      try {
        card.style.minHeight = cardSize === "s" ? "14rem" : cardSize === "l" ? "22rem" : "18rem";
        card.style.display = "block";
        card.style.visibility = "visible";
        card.style.opacity = "1";
      } catch (e) {}
    }
    if ($("rfr-topic")) $("rfr-topic").textContent = item.topic || "Fiqh";
    if ($("rfr-q")) $("rfr-q").textContent = item.q;
    if ($("rfr-prog")) $("rfr-prog").textContent = (idx + 1) + " / " + BANK.length;
    renderBack(item);
    var ul = $("rfr-opts");
    if (ul) {
      ul.innerHTML = "";
      (item.opts || []).forEach(function (o, n) {
        var li = d.createElement("li");
        li.textContent = o;
        li.setAttribute("role", "button");
        li.tabIndex = 0;
        li.addEventListener("click", function (ev) {
          ev.stopPropagation();
          ul.querySelectorAll("li").forEach(function (x) { x.classList.remove("is-pick"); });
          li.classList.add("is-pick");
        });
        ul.appendChild(li);
      });
    }
    if (bgMode === "auto") loadScene("auto");
    else applyBg();
    paintPath();
    fillShareDraft(item);
  }

  function toggleFlip() {
    if (!flipped) {
      setFlipped(true);
      var item = BANK[idx];
      var ul = $("rfr-opts");
      if (ul && item) {
        ul.querySelectorAll("li").forEach(function (li, n) {
          if (n === item.a) li.classList.add("is-correct");
        });
      }
    } else {
      setFlipped(false);
    }
  }

  function grade(g) {
    var pts = GRADE_PTS[g] || 0;
    state.score = (state.score || 0) + pts;
    state.grades = state.grades || {};
    state.grades["c" + idx] = g;
    state.last = Date.now();
    saveState();
    paintPath();
    idx = (idx + 1) % BANK.length;
    render();
  }

  function shareText(item) {
    item = item || BANK[idx];
    if (!item) return "";
    var ans = (item.opts && item.opts[item.a]) || "";
    return (
      "Clarity · Flip recall (educational self-check — not a fatwa)\n\n" +
      "Q: " + item.q + "\n" +
      "A: " + ans + "\n\n" +
      (item.deep ? item.deep + "\n\n" : "") +
      (item.source ? item.source + "\n" : "") +
      (item.url ? item.url + "\n" : "") +
      "\nOne way to act — not a ruling: review the source, then one calm deed today."
    );
  }

  function fillShareDraft(item) {
    var ta = $("rfr-share-text");
    if (ta) ta.value = shareText(item);
  }

  function copyShare() {
    var ta = $("rfr-share-text");
    var text = (ta && ta.value) || shareText();
    function ok() {
      var s = $("rfr-share-status");
      if (s) s.textContent = "Copied · paste where you share with adab";
    }
    try {
      if (w.navigator && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(ok).catch(function () {
          if (ta) { ta.focus(); ta.select(); d.execCommand("copy"); ok(); }
        });
      } else if (ta) {
        ta.focus(); ta.select(); d.execCommand("copy"); ok();
      }
    } catch (e) {}
  }

  function shareX() {
    var text = shareText();
    var url = "https://twitter.com/intent/tweet?text=" + encodeURIComponent(text.slice(0, 260));
    w.open(url, "_blank", "noopener");
  }

  function bind() {
    if (!$("reminder-flip-recall")) return;
    loadState();
    setSize(cardSize);
    if ($("rfr-reveal") && !$("rfr-reveal")._rfr11) {
      $("rfr-reveal")._rfr11 = true;
      $("rfr-reveal").onclick = function (e) { e.stopPropagation(); toggleFlip(); };
    }
    if ($("rfr-next") && !$("rfr-next")._rfr11) {
      $("rfr-next")._rfr11 = true;
      $("rfr-next").onclick = function () { idx = (idx + 1) % BANK.length; render(); };
    }
    if ($("rfr-prev") && !$("rfr-prev")._rfr11) {
      $("rfr-prev")._rfr11 = true;
      $("rfr-prev").onclick = function () { idx = (idx - 1 + BANK.length) % BANK.length; render(); };
    }
    if ($("rfr-shuffle") && !$("rfr-shuffle")._rfr11) {
      $("rfr-shuffle")._rfr11 = true;
      $("rfr-shuffle").onclick = function () {
        for (var a = BANK.length - 1; a > 0; a--) {
          var b = Math.floor(Math.random() * (a + 1));
          var t = BANK[a]; BANK[a] = BANK[b]; BANK[b] = t;
        }
        idx = 0; render();
      };
    }
    d.querySelectorAll("#rfr-grade .rfr-g").forEach(function (btn) {
      if (btn._rfr11) return;
      btn._rfr11 = true;
      btn.onclick = function (e) { e.stopPropagation(); grade(btn.getAttribute("data-g")); };
    });
    d.querySelectorAll("#reminder-flip-recall [data-rfr-bg]").forEach(function (btn) {
      if (btn._rfr11) return;
      btn._rfr11 = true;
      btn.addEventListener("click", function (ev) {
        ev.preventDefault(); ev.stopPropagation();
        loadScene(btn.getAttribute("data-rfr-bg") || "auto");
      });
    });
    d.querySelectorAll("#reminder-flip-recall [data-rfr-size]").forEach(function (btn) {
      if (btn._rfr11) return;
      btn._rfr11 = true;
      btn.addEventListener("click", function (ev) {
        ev.preventDefault(); ev.stopPropagation();
        setSize(btn.getAttribute("data-rfr-size") || "m");
      });
    });
    if ($("rfr-share-copy") && !$("rfr-share-copy")._rfr11) {
      $("rfr-share-copy")._rfr11 = true;
      $("rfr-share-copy").onclick = function (e) { e.stopPropagation(); copyShare(); };
    }
    if ($("rfr-share-x") && !$("rfr-share-x")._rfr11) {
      $("rfr-share-x")._rfr11 = true;
      $("rfr-share-x").onclick = function (e) { e.stopPropagation(); shareX(); };
    }
    var c = resolveCard();
    if (c && !c._rfr11) {
      c._rfr11 = true;
      c.addEventListener("click", function () { toggleFlip(); });
      c.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); toggleFlip(); }
      });
    }
    loadScene(bgMode || "auto");
    render();
  }

  d.addEventListener("clarity:tab-mounted", function (ev) {
    var t = "";
    try { t = String((ev.detail && ev.detail.tab) || "").toLowerCase(); } catch (e) {}
    if (t && t !== "reminder") return;
    setTimeout(bind, 80);
    setTimeout(bind, 400);
  });
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", bind);
  else bind();
})(window, document);
