/*! companion-reminder-flip-recall.js · RFR7 root-cause: avoid id$=-card (path-curriculum show war)
 * · extracted from Reminder tab · educational only — not a fatwa */
/* Source script id: reminder-flip-recall-v1 · markup remains source of truth in tab HTML */
/*! Flip recall final · persist scene · two-way flip · local path · educational only — not a fatwa */
(function (w, d) {
  "use strict";

  function ensureRfrCss() {
    if (d.getElementById("rfr-css-v10")) return;
    var link = d.createElement("link");
    link.id = "rfr-css-v10";
    link.rel = "stylesheet";
    link.href = "/companion/assets/companion-reminder-flip-recall.css?v=20261221RFR10";
    d.head.appendChild(link);
  }
  ensureRfrCss();

  if (w.__RFR_V1__ === "20261221RFR10") return;
  w.__RFR_V1__ = "20261221RFR10";

  var STORE = "clarity_rfr_v4";
  var BANK = [
    { q: "How many obligatory prayers are there each day and night?",
      opts: ["3", "4", "5", "6"], a: 2, topic: "Fiqh",
      guide: "Allah enjoined five prayers. Optional nawāfil are extra — not a substitute for the farḍ.",
      source: "Ṣaḥīḥ · an-Nasāʾī 459 · https://sunnah.com/nasai:459" },
    { q: "What is the first pillar of Islam?",
      opts: ["Shahāda", "Zakāh", "Hajj", "Ṣawm"], a: 0, topic: "Fiqh",
      guide: "Shahāda is the door of entry. The remaining pillars rest on it.",
      source: "Ṣaḥīḥ · al-Bukhārī 8 · https://sunnah.com/bukhari:8" },
    { q: "Zakāh is primarily…",
      opts: ["Optional tip only", "Worship and purification of wealth", "A secular tax", "Only in Ramadan"], a: 1, topic: "Fiqh",
      guide: "Zakāh is worship. Thresholds and rates need a qualified teacher for your case.",
      source: "See pillars context · al-Bukhārī 8 · https://sunnah.com/bukhari:8" },
    { q: "Al-Fātiḥah is recited in…",
      opts: ["Only Jumuʿah", "Every unit (rakʿah) of the prayer", "Once a year", "Only in Ramadan"], a: 1, topic: "Fiqh",
      guide: "Al-Fātiḥah opens the prayer in each unit. Educational self-check only.",
      source: "Qur’an 1 · https://quran.com/1" },
    { q: "Niyyah (intention) for worship is…",
      opts: ["Irrelevant", "In the heart; essential to sincerity", "Must always be shouted", "Only for Hajj"], a: 1, topic: "Daily",
      guide: "Intention lives in the heart. Renew sincerity before ordinary deeds.",
      source: "Educational summary — verify details with a teacher" },
    { q: "Educational quizzes on this page are…",
      opts: ["A grade of īmān", "Self-check only — not a fatwa", "An ijāzah", "Legal advice"], a: 1, topic: "Daily",
      guide: "Self-check only. Never treat a card as a grade of faith or a ruling.",
      source: "Clarity governance · educational only — not a fatwa" },
    { q: "The Prophet ﷺ is described as a mercy to…",
      opts: ["One tribe only", "The worlds", "Traders only", "Scholars only"], a: 1, topic: "Seerah",
      guide: "Mercy to the worlds — mirror one trait today with calm.",
      source: "Qur’an 21:107 · https://quran.com/21/107" },
    { q: "Translation of the Qur’an is…",
      opts: ["Equal to full tafsīr", "A door to meaning — not the whole house", "A fatwa", "Unnecessary"], a: 1, topic: "Tafseer",
      guide: "Arabic is the source text. Translation is a bridge; tafsīr and teachers deepen.",
      source: "Prefer Quran.com · educational posture" },
    { q: "Five daily prayers were reduced from fifty during the Miʿrāj narrative. The final obligation is…",
      opts: ["Fifty", "Ten", "Five (with reward of fifty)", "One"], a: 2, topic: "Fiqh",
      guide: "They are five in practice with the reward of fifty — a mercy. Educational only.",
      source: "Ṣaḥīḥ · an-Nasāʾī 449 · https://sunnah.com/nasai:449" },
    { q: "Seeking knowledge is described in a well-known report as…",
      opts: ["Optional for scholars only", "An obligation upon every Muslim", "Forbidden for laypeople", "Only in Ramadan"], a: 1, topic: "Daily",
      guide: "Obligatory knowledge is what you need for belief and daily worship; the rest is virtue with teachers.",
      source: "Ibn Mājah 224 · verify grade with a teacher · https://sunnah.com/ibnmajah:224" },
    { q: "Wudūʾ is required before…",
      opts: ["Eating only", "The formal prayer (among other cases)", "Sleeping only", "Travel only"], a: 1, topic: "Fiqh",
      guide: "Purification before ṣalāh is foundational. Details of nullifiers need a teacher.",
      source: "Educational self-check — confirm with local fiqh guidance" },
    { q: "The direction of prayer (qiblah) is toward…",
      opts: ["Jerusalem today", "The Kaʿbah in Makkah", "Madinah only", "Wherever is convenient"], a: 1, topic: "Fiqh",
      guide: "Face the Kaʿbah. When unsure of direction, do your honest best then ask a local guide.",
      source: "Qur’an 2:144 · https://quran.com/2/144" }
  ];


  var POOLS = {
    nature: [
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=60",
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=60"
    ],
    holy: [
      "https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=1200&q=60"
    ],
    spirit: [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=60",
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=60"
    ],
    night: [
      "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?auto=format&fit=crop&w=1200&q=60"
    ]
  };
  var TOPIC_SCENE = { Fiqh: "holy", Seerah: "spirit", Tafseer: "nature", Daily: "night" };
  var GRADIENTS = {
    blank: "linear-gradient(165deg,#0f2a22,#0a1812)",
    nature: "linear-gradient(165deg,#1a3a28,#0c1810)",
    holy: "linear-gradient(165deg,#2a3a28,#121a14)",
    spirit: "linear-gradient(165deg,#1a2838,#0c1018)",
    night: "linear-gradient(165deg,#0c1420,#060a12)"
  };
  var STAGES = [
    { id: "seeker", at: 0, label: "Seeker" },
    { id: "student", at: 15, label: "Student · 15" },
    { id: "keeper", at: 40, label: "Keeper · 40" },
    { id: "guide", at: 80, label: "Guide · 80" }
  ];
  var GRADE_PTS = { again: 0, hard: 1, good: 2, easy: 3 };

  var idx = 0, flipped = false, bgMode = "auto", bgUrl = null, bgKind = "blank";
  var poolIdx = {}, state = { score: 0, grades: {}, bgMode: "auto", bgUrl: null, bgKind: "blank" };

  function $(id) { return d.getElementById(id); }
  function resolveCard() {
    return $("rfr-flash") || $("rfr-card");
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(STORE);
      if (raw) state = Object.assign(state, JSON.parse(raw));
    } catch (e) {}
    bgMode = state.bgMode || "auto";
    bgUrl = state.bgUrl || null;
    bgKind = state.bgKind || "blank";
  }
  function saveState() {
    try {
      state.bgMode = bgMode;
      state.bgUrl = bgUrl;
      state.bgKind = bgKind;
      localStorage.setItem(STORE, JSON.stringify(state));
    } catch (e) {}
  }

  function stageFor(score) {
    var cur = STAGES[0];
    for (var i = 0; i < STAGES.length; i++) {
      if (score >= STAGES[i].at) cur = STAGES[i];
    }
    return cur;
  }
  function nextStage(score) {
    for (var i = 0; i < STAGES.length; i++) {
      if (score < STAGES[i].at) return STAGES[i];
    }
    return null;
  }
  function paintPath() {
    var score = state.score || 0;
    var cur = stageFor(score);
    var nxt = nextStage(score);
    var prog = $("rfr-path-prog");
    if (prog) {
      prog.textContent = nxt
        ? (score + " · next " + nxt.label)
        : (score + " · Guide path held · local only");
    }
    d.querySelectorAll("#rfr-path .rfr-stage").forEach(function (el) {
      el.classList.toggle("is-on", el.getAttribute("data-stage") === cur.id);
    });
    var fill = $("rfr-path-fill");
    if (fill) {
      var pct = Math.min(100, Math.round((score / 80) * 100));
      fill.style.width = pct + "%";
    }
  }

  function applyBg() {
    var g = GRADIENTS[bgKind] || GRADIENTS.blank;
    ["rfr-bg-front", "rfr-bg-back"].forEach(function (id) {
      var el = $(id);
      if (!el) return;
      if (bgUrl) el.style.backgroundImage = "url('" + bgUrl + "')";
      else el.style.backgroundImage = g;
    });
    /* Visible scene on the flash desk itself */
    var card = resolveCard();
    if (card) {
      card.setAttribute("data-scene", bgKind || "blank");
      try {
        if (bgUrl) {
          card.style.backgroundImage = "linear-gradient(165deg,rgba(11,31,26,.88),rgba(11,31,26,.92)), url('" + bgUrl + "')";
          card.style.backgroundSize = "cover";
          card.style.backgroundPosition = "center";
        } else {
          card.style.backgroundImage = g;
          card.style.backgroundSize = "";
          card.style.backgroundPosition = "";
        }
      } catch (e) {}
    }
  }

  function loadScene(kind, persistUrl, forcePhoto) {
    /* Quiet scene: gradients by default. Photos only when user picks a scene chip (not on every flip). */
    var prevKind = bgKind;
    var prevUrl = bgUrl;
    if (kind === "auto") {
      bgMode = "auto";
      var topic = (BANK[idx] && BANK[idx].topic) || "Fiqh";
      kind = TOPIC_SCENE[topic] || "nature";
    } else {
      bgMode = kind;
    }
    d.querySelectorAll("#reminder-flip-recall [data-rfr-bg]").forEach(function (b) {
      var v = b.getAttribute("data-rfr-bg");
      b.classList.toggle("is-on", v === bgMode || (bgMode === "auto" && v === "auto"));
    });
    if (kind === "blank") {
      bgUrl = null; bgKind = "blank"; applyBg(); saveState(); return;
    }
    bgKind = kind;
    /* Soft mode: use gradients only unless forcePhoto or explicit persistUrl */
    if (!forcePhoto && !persistUrl) {
      bgUrl = null;
      if (prevKind === bgKind && !prevUrl) { /* no-op paint */ saveState(); return; }
      applyBg();
      saveState();
      return;
    }
    if (persistUrl) {
      bgUrl = persistUrl;
      applyBg();
      saveState();
      return;
    }
    var pool = POOLS[kind] || POOLS.nature || [];
    if (!pool.length) { bgUrl = null; applyBg(); saveState(); return; }
    /* Stable pick — no Date.now cache-bust (was causing flip noise) */
    if (poolIdx[kind] == null) poolIdx[kind] = 0;
    var url = pool[poolIdx[kind] % pool.length];
    if (url === prevUrl && bgKind === prevKind) { applyBg(); saveState(); return; }
    var img = new Image();
    img.onload = function () { bgUrl = url; applyBg(); saveState(); };
    img.onerror = function () { bgUrl = null; applyBg(); saveState(); };
    img.src = url;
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
  }

  function render() {
    /* RFR8 vis: ensure flash desk has height even if external CSS lags */
    var card = resolveCard ? resolveCard() : ($("rfr-flash") || $("rfr-card"));
    if (card) {
      try {
        card.style.minHeight = "16rem";
        card.style.height = "auto";
        card.style.display = "block";
        card.style.visibility = "visible";
        card.style.opacity = "1";
      } catch (e) {}
    }

    var item = BANK[idx];
    if (!item) return;
    setFlipped(false);
    $("rfr-topic").textContent = item.topic || "Fiqh";
    $("rfr-q").textContent = item.q;
    $("rfr-ans").textContent = (item.opts && item.opts[item.a]) || "";
    $("rfr-guide").textContent = item.guide || "Educational self-check — not a fatwa.";
    var refEl = $("rfr-ref");
    if (refEl) {
      var srcLine = item.source || "Educational only — not a fatwa";
      refEl.innerHTML = "";
      var box = d.createElement("div");
      box.className = "rfr-source";
      // parse trailing URL
      var urlMatch = srcLine.match(/https?:\/\/\S+/);
      if (urlMatch) {
        var before = srcLine.replace(urlMatch[0], "").replace(/·\s*$/, "").trim();
        box.appendChild(d.createTextNode(before + (before ? " · " : "")));
        var a = d.createElement("a");
        a.href = urlMatch[0];
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = "Open source";
        box.appendChild(a);
      } else {
        box.textContent = srcLine;
      }
      refEl.appendChild(box);
      var disc = d.createElement("p");
      disc.style.margin = ".35rem 0 0";
      disc.style.fontSize = ".75rem";
      disc.textContent = "Educational only — not a fatwa · verify with a teacher";
      refEl.appendChild(disc);
    }
    $("rfr-prog").textContent = (idx + 1) + " / " + BANK.length;
    var ul = $("rfr-opts");
    ul.innerHTML = "";
    (item.opts || []).forEach(function (o) {
      var li = d.createElement("li");
      li.textContent = o;
      li.addEventListener("click", function (ev) {
        ev.stopPropagation();
        ul.querySelectorAll("li").forEach(function (x) { x.classList.remove("is-pick"); });
        li.classList.add("is-pick");
      });
      ul.appendChild(li);
    });
    /* Quiet: do not re-fetch scene photos on every card paint */
    applyBg();
    paintPath();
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

  function bind() {
    if (!$("reminder-flip-recall")) return;
    loadState();
    $("rfr-reveal") && ($("rfr-reveal").onclick = function (e) { e.stopPropagation(); toggleFlip(); });
    $("rfr-next") && ($("rfr-next").onclick = function () { idx = (idx + 1) % BANK.length; render(); });
    $("rfr-prev") && ($("rfr-prev").onclick = function () { idx = (idx - 1 + BANK.length) % BANK.length; render(); });
    $("rfr-shuffle") && ($("rfr-shuffle").onclick = function () {
      for (var a = BANK.length - 1; a > 0; a--) {
        var b = Math.floor(Math.random() * (a + 1));
        var t = BANK[a]; BANK[a] = BANK[b]; BANK[b] = t;
      }
      idx = 0; render();
    });
    d.querySelectorAll("#rfr-grade .rfr-g").forEach(function (btn) {
      btn.onclick = function (e) { e.stopPropagation(); grade(btn.getAttribute("data-g")); };
    });
    d.querySelectorAll("#reminder-flip-recall [data-rfr-bg]").forEach(function (btn) {
      if (btn._rfr10chip) return;
      btn._rfr10chip = true;
      btn.addEventListener("click", function (ev) {
        try { ev.preventDefault(); ev.stopPropagation(); } catch (e) {}
        var k = btn.getAttribute("data-rfr-bg") || "auto";
        d.querySelectorAll("#reminder-flip-recall [data-rfr-bg]").forEach(function (b) {
          b.classList.toggle("is-on", b.getAttribute("data-rfr-bg") === k);
        });
        if (k === "auto" || k === "blank") loadScene(k, null, false);
        else loadScene(k, null, false); /* gradients only — reliable, no network noise */
        applyBg();
      });
    });
    var c = resolveCard();
    if (c && !c._rfr4) {
      c._rfr4 = true;
      c.addEventListener("click", function () { toggleFlip(); });
      c.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); toggleFlip(); }
      });
    }
    /* restore scene after refresh */
    if (bgMode === "blank") loadScene("blank");
    else if (bgMode !== "auto" && bgUrl) loadScene(bgMode, bgUrl);
    else if (bgMode !== "auto") loadScene(bgMode);
    render();
  }

  d.addEventListener("clarity:tab-mounted", function () { setTimeout(bind, 100); setTimeout(bind, 400); });
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", bind);
  else bind();
})(window, document);
