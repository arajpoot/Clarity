/*! companion-reminder-flip-recall.js · RFR12
 * full options · scene on card · two-way flip · culled bank · educational only — not a fatwa
 */
(function (w, d) {
  "use strict";
  w.__RFR_V1__ = "20261221RFR12";

  function ensureCss() {
    if (d.getElementById("rfr-css-v12")) return;
    var link = d.createElement("link");
    link.id = "rfr-css-v12";
    link.rel = "stylesheet";
    link.href = "/companion/assets/companion-reminder-flip-recall.css?v=20261221RFR12";
    d.head.appendChild(link);
  }
  ensureCss();

  /* Culled bank — 10 high-signal cards, less overlap noise with Quiz desk */
  var BANK = [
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

  var STAGES = [
    { id: "seeker", at: 0, label: "Seeker" },
    { id: "student", at: 15, label: "Student" },
    { id: "keeper", at: 40, label: "Keeper" },
    { id: "guide", at: 80, label: "Guide" }
  ];
  var GRADE_PTS = { again: 0, hard: 1, good: 2, easy: 3 };
  var STORE = "clarity_rfr_v5";
  var state = { score: 0, grades: {}, bgMode: "auto" };
  var idx = 0;
  var flipped = false;
  var bgMode = "auto";

  function $(id) { return d.getElementById(id); }
  function root() { return $("reminder-flip-recall"); }
  function card() { return $("rfr-flash"); }

  function loadState() {
    try {
      var raw = localStorage.getItem(STORE);
      if (raw) state = Object.assign(state, JSON.parse(raw));
    } catch (e) {}
    bgMode = state.bgMode || "auto";
  }
  function saveState() {
    try {
      state.bgMode = bgMode;
      localStorage.setItem(STORE, JSON.stringify(state));
    } catch (e) {}
  }

  function stageFor(score) {
    var cur = STAGES[0];
    for (var i = 0; i < STAGES.length; i++) if (score >= STAGES[i].at) cur = STAGES[i];
    return cur;
  }
  function nextStage(score) {
    for (var i = 0; i < STAGES.length; i++) if (score < STAGES[i].at) return STAGES[i];
    return null;
  }

  function paintPath() {
    var score = state.score || 0;
    var cur = stageFor(score);
    var nxt = nextStage(score);
    var prog = $("rfr-path-prog");
    if (prog) {
      prog.textContent = nxt
        ? (score + " · next " + nxt.label + " · " + nxt.at)
        : (score + " · Guide path held · local only");
    }
    d.querySelectorAll("#rfr-path .rfr-stage").forEach(function (el) {
      el.classList.toggle("is-on", el.getAttribute("data-stage") === cur.id);
    });
    var fill = $("rfr-path-fill");
    if (fill) fill.style.width = Math.min(100, Math.round((score / 80) * 100)) + "%";
  }

  function applyScene(mode) {
    bgMode = mode || "auto";
    var c = card();
    if (c) c.setAttribute("data-scene", bgMode === "auto" ? "auto" : bgMode);
    d.querySelectorAll("#reminder-flip-recall [data-rfr-bg]").forEach(function (b) {
      b.classList.toggle("is-on", b.getAttribute("data-rfr-bg") === bgMode);
    });
    saveState();
  }

  function setFlipped(on) {
    flipped = !!on;
    var c = card();
    if (c) c.classList.toggle("is-flipped", flipped);
    if ($("rfr-reveal")) $("rfr-reveal").textContent = flipped ? "Flip back" : "Flip";
    var g = $("rfr-grade");
    if (g) {
      if (flipped) g.removeAttribute("hidden");
      else g.setAttribute("hidden", "");
    }
  }

  function toggleFlip() {
    var item = BANK[idx];
    if (!flipped) {
      setFlipped(true);
      var ul = $("rfr-opts");
      if (ul && item) {
        ul.querySelectorAll("li").forEach(function (li, n) {
          if (n === item.a) li.classList.add("is-correct");
          else if (li.classList.contains("is-pick") && n !== item.a) li.classList.add("is-miss");
        });
      }
    } else {
      setFlipped(false);
    }
  }

  function render() {
    var item = BANK[idx];
    if (!item) return;
    setFlipped(false);
    if ($("rfr-topic")) $("rfr-topic").textContent = item.topic || "Fiqh";
    if ($("rfr-q")) $("rfr-q").textContent = item.q;
    if ($("rfr-ans")) $("rfr-ans").textContent = (item.opts && item.opts[item.a] != null) ? item.opts[item.a] : "";
    if ($("rfr-guide")) $("rfr-guide").textContent = item.guide || "";
    if ($("rfr-deep")) $("rfr-deep").textContent = item.deep || "";
    if ($("rfr-ref")) {
      var ref = item.source || "Educational only — not a fatwa";
      $("rfr-ref").innerHTML = "";
      var m = /https?:\/\/[^\s]+/.exec(ref);
      if (m) {
        $("rfr-ref").appendChild(d.createTextNode(ref.replace(m[0], "").trim() + " "));
        var a = d.createElement("a");
        a.href = m[0]; a.target = "_blank"; a.rel = "noopener"; a.textContent = "Open source";
        $("rfr-ref").appendChild(a);
      } else {
        $("rfr-ref").textContent = ref;
      }
    }
    var ul = $("rfr-opts");
    if (ul) {
      ul.innerHTML = "";
      (item.opts || []).forEach(function (o, n) {
        var li = d.createElement("li");
        li.textContent = o;
        li.setAttribute("data-rfr-opt", String(n));
        li.addEventListener("click", function (ev) {
          try { ev.stopPropagation(); ev.preventDefault(); } catch (e) {}
          ul.querySelectorAll("li").forEach(function (x) { x.classList.remove("is-pick"); });
          li.classList.add("is-pick");
        });
        ul.appendChild(li);
      });
    }
    if ($("rfr-prog")) $("rfr-prog").textContent = (idx + 1) + " / " + BANK.length;
    applyScene(bgMode);
    paintPath();
    var c = card();
    if (c) {
      c.style.minHeight = "20rem";
      c.style.display = "block";
      c.style.visibility = "visible";
    }
  }

  function grade(g) {
    var pts = GRADE_PTS[g] || 0;
    state.score = (state.score || 0) + pts;
    state.grades = state.grades || {};
    state.grades["c" + idx] = g;
    saveState();
    paintPath();
    idx = (idx + 1) % BANK.length;
    render();
  }

  function bind() {
    if (!root()) return;
    loadState();
    var r = root();
    if (r.getAttribute("data-rfr-bound") === "rfr12") {
      render();
      return;
    }
    r.setAttribute("data-rfr-bound", "rfr12");
    r.setAttribute("data-wire-live", "1");
    r.setAttribute("data-build-seal", "RFR12-" + "20261221RFR12");

    $("rfr-reveal") && ($("rfr-reveal").onclick = function (e) {
      try { e.stopPropagation(); e.preventDefault(); } catch (err) {}
      toggleFlip();
    });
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
      btn.onclick = function (e) {
        try { e.stopPropagation(); } catch (err) {}
        grade(btn.getAttribute("data-g"));
      };
    });
    d.querySelectorAll("#reminder-flip-recall [data-rfr-bg]").forEach(function (btn) {
      btn.addEventListener("click", function (ev) {
        try { ev.preventDefault(); ev.stopPropagation(); } catch (e) {}
        applyScene(btn.getAttribute("data-rfr-bg") || "auto");
      });
    });
    var c = card();
    if (c && !c._rfr12) {
      c._rfr12 = true;
      c.addEventListener("click", function () { toggleFlip(); });
      c.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); toggleFlip(); }
      });
    }
    /* share desk optional */
    if ($("rfr-share-copy")) {
      $("rfr-share-copy").onclick = function () {
        var item = BANK[idx];
        var text = (item ? (item.q + "\nAnswer: " + (item.opts[item.a] || "") + "\n" + (item.guide || "") + "\n" + (item.source || "")) : "");
        if ($("rfr-share-text")) $("rfr-share-text").value = text;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text);
          if ($("rfr-share-status")) $("rfr-share-status").textContent = "Copied · share with adab";
        } catch (e) {
          if ($("rfr-share-status")) $("rfr-share-status").textContent = "Select text and copy manually";
        }
      };
    }
    if ($("rfr-share-x")) {
      $("rfr-share-x").onclick = function () {
        var item = BANK[idx];
        var text = item ? (item.q + " — " + (item.opts[item.a] || "") + " · educational only") : "";
        w.open("https://twitter.com/intent/tweet?text=" + encodeURIComponent(text), "_blank", "noopener");
      };
    }
    applyScene(bgMode);
    render();
  }

  function boot() { ensureCss(); bind(); }

  w.ClarityFlipRecall = {
    boot: boot, bind: bind, render: render, toggleFlip: toggleFlip,
    bank: BANK, seal: "RFR12-" + "20261221RFR12"
  };

  d.addEventListener("clarity:tab-mounted", function (ev) {
    var tab = "";
    try { tab = String((ev && ev.detail && ev.detail.tab) || "").toLowerCase(); } catch (e) {}
    if (tab && tab !== "reminder") return;
    setTimeout(boot, 80);
    setTimeout(boot, 420);
  });
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", function () { setTimeout(boot, 40); });
  else setTimeout(boot, 0);
  setTimeout(boot, 280);
})(window, document);
