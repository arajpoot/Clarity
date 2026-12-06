/*! craft-quiz-path-v2 · merged curriculum levels · mastery · daily online card
 * Levels map deep banks into a staged path · daily ayah literacy card via alquran.cloud
 * Educational only — not a fatwa · not a grade of īmān · Craft/quiz only
 */
(function (w, d) {
  "use strict";
  if (w.__CRAFT_QUIZ_PATH_V2__) return;
  w.__CRAFT_QUIZ_PATH_V2__ = true;

  var PATH_KEY = "clarity.craft.quiz.path.v2";
  var LEVEL_KEY = "clarity.craft.quiz.levels.v2";
  var DAILY_KEY = "clarity.craft.quiz.daily.v2";

  /** Ordered path — orientation → worship → belief → revelation → character → knowledge */
  var LEVELS = [
    { id: "LV0", title: "Orient", bank: "orientation", stage: "warmup", needCorrect: 1, blurb: "Know the studio’s limits." },
    { id: "LV1", title: "Purity", bank: "taharah", stage: "drill", needCorrect: 4, blurb: "Ṭahārah literacy before ṣalāh." },
    { id: "LV2", title: "Prayer map", bank: "salah-map", stage: "drill", needCorrect: 4, blurb: "Ṣalāh as daily pillar." },
    { id: "LV3", title: "Speech", bank: "adab-speech", stage: "drill", needCorrect: 4, blurb: "Tongue under adab." },
    { id: "LV4", title: "Īmān", bank: "aqidah", stage: "warmup", needCorrect: 3, blurb: "Six articles — literacy only." },
    { id: "LV5", title: "Qurʾān", bank: "quran-literacy", stage: "drill", needCorrect: 3, blurb: "Revelation, tadabbur, adab." },
    { id: "LV6", title: "Prophets", bank: "prophets", stage: "drill", needCorrect: 3, blurb: "Messengers & seal of prophethood." },
    { id: "LV7", title: "Pillars", bank: "pillars-map", stage: "drill", needCorrect: 3, blurb: "Five pillars map." },
    { id: "LV8", title: "Sīrah", bank: "sirah", stage: "drill", needCorrect: 3, blurb: "Milestones for lessons." },
    { id: "LV9", title: "Ḥadīth adab", bank: "hadith-adab", stage: "reflect", needCorrect: 3, blurb: "Intentions, sincerity, verify." },
    { id: "LV10", title: "Akhlāq", bank: "akhlaq", stage: "drill", needCorrect: 3, blurb: "Character as lived dīn." },
    { id: "LV11", title: "Seek knowledge", bank: "knowledge-adab", stage: "reflect", needCorrect: 3, blurb: "Teachers before trends." }
  ];

  function $(id) { return d.getElementById(id); }
  function loadJSON(key, fb) {
    try { return JSON.parse(localStorage.getItem(key) || "null") || fb; }
    catch (e) { return fb; }
  }
  function saveJSON(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }
  function pathState() { return loadJSON(PATH_KEY, { banks: {}, updated: 0 }); }
  function levelState() { return loadJSON(LEVEL_KEY, { achieved: {}, current: "LV0", updated: 0 }); }

  function bankCorrect(bankId) {
    var p = pathState();
    var b = (p.banks || {})[bankId] || {};
    return b.correct || 0;
  }

  function levelStatus(lv) {
    var done = bankCorrect(lv.bank);
    var need = lv.needCorrect || 3;
    var achieved = done >= need;
    return { done: done, need: need, achieved: achieved, pct: Math.min(100, Math.round((done / need) * 100)) };
  }

  function recomputeAchievements() {
    var st = levelState();
    st.achieved = st.achieved || {};
    var current = "LV0";
    LEVELS.forEach(function (lv, i) {
      var s = levelStatus(lv);
      if (s.achieved) {
        st.achieved[lv.id] = { at: st.achieved[lv.id] && st.achieved[lv.id].at ? st.achieved[lv.id].at : Date.now(), correct: s.done };
        current = LEVELS[Math.min(i + 1, LEVELS.length - 1)].id;
      }
    });
    st.current = current;
    st.updated = Date.now();
    saveJSON(LEVEL_KEY, st);
    return st;
  }

  function paintLevels() {
    var host = $("siq-level-path");
    if (!host) return;
    var st = recomputeAchievements();
    host.innerHTML = LEVELS.map(function (lv) {
      var s = levelStatus(lv);
      var on = st.current === lv.id;
      var badge = s.achieved ? "✓" : s.pct + "%";
      return (
        '<button type="button" class="siq-level' +
        (on ? " on" : "") +
        (s.achieved ? " achieved" : "") +
        '" data-level="' +
        lv.id +
        '" data-bank="' +
        lv.bank +
        '" title="' +
        lv.blurb +
        '"><span class="siq-lv-id">' +
        lv.id.replace("LV", "L") +
        '</span><span class="siq-lv-title">' +
        lv.title +
        '</span><span class="siq-lv-badge">' +
        badge +
        "</span></button>"
      );
    }).join("");
    host.querySelectorAll("[data-level]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openLevel(btn.getAttribute("data-level"));
      });
    });
    var cur = $("siq-level-current");
    if (cur) {
      var lv = LEVELS.filter(function (x) { return x.id === st.current; })[0] || LEVELS[0];
      cur.textContent = "Current · " + lv.id.replace("LV", "Level ") + " · " + lv.title + " — " + lv.blurb;
    }
  }

  function openLevel(id) {
    var lv = LEVELS.filter(function (x) { return x.id === id; })[0];
    if (!lv) return;
    if (w.ClarityShariaIQ && typeof w.ClarityShariaIQ.setBank === "function") {
      w.ClarityShariaIQ.setBank(lv.bank);
    }
    if (w.ClarityShariaIQStage && typeof w.ClarityShariaIQStage.setPhase === "function") {
      w.ClarityShariaIQStage.setPhase(lv.stage || "drill");
    }
    var st = levelState();
    st.current = id;
    saveJSON(LEVEL_KEY, st);
    paintLevels();
    status("Level " + id.replace("LV", "") + " · " + lv.title + " · educational only — not a fatwa");
  }

  function status(msg) {
    var el = $("siq-deep-status") || $("gov-quiz-note");
    if (el && el.id === "siq-deep-status") el.textContent = msg;
  }

  /** Daily online literacy card from alquran.cloud (ayah of day) */
  function dayIndex() {
    var n = new Date();
    var start = new Date(n.getFullYear(), 0, 0);
    return Math.floor((n - start) / 86400000);
  }

  function buildDailyCard(ayah) {
    var ref = (ayah.surah && ayah.surah.number ? ayah.surah.number : "?") + ":" + (ayah.numberInSurah || ayah.number || "?");
    var ar = ayah.text || "";
    var en = (ayah.edition && ayah.edition.english) || ayah.en || "";
    /* Surah object may not include english — we fetch two editions */
    return {
      id: "daily-" + dayIndex(),
      title: "Daily āyah · " + ref,
      teach:
        "Today’s literacy card (online). Read slowly. Translation is human help — not a tafsīr certificate. Educational only — not a fatwa.\n\n" +
        ar +
        (en ? "\n\n" + en : ""),
      citation: {
        type: "quran",
        ref: "Qur’an " + ref,
        text: (en || ar || "").slice(0, 180),
        url: "https://quran.com/" + String(ref).replace(":", "/")
      },
      q: "This daily card is best used as…",
      opts: [
        "A prompt to read and reflect, then verify on a primary text",
        "A personal fatwa for your case",
        "A rank of īmān",
        "A reason to skip teachers"
      ],
      a: 0,
      daily: true
    };
  }

  function fetchDailyCard() {
    var cached = loadJSON(DAILY_KEY, null);
    var day = dayIndex();
    if (cached && cached.day === day && cached.card) {
      injectDaily(cached.card);
      return Promise.resolve(cached.card);
    }
    /* ~6236 ayahs — map day to ayah number 1..6236 */
    var ayahNo = (day % 6236) + 1;
    var statusEl = $("siq-daily-status");
    if (statusEl) statusEl.textContent = "Fetching daily āyah…";
    return fetch("https://api.alquran.cloud/v1/ayah/" + ayahNo + "/ar.alafasy")
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (!j || j.code !== 200 || !j.data) throw new Error("ayah");
        var data = j.data;
        return fetch("https://api.alquran.cloud/v1/ayah/" + ayahNo + "/en.asad")
          .then(function (r2) { return r2.json(); })
          .then(function (j2) {
            if (j2 && j2.data && j2.data.text) data.en = j2.data.text;
            return data;
          })
          .catch(function () { return data; });
      })
      .then(function (data) {
        var card = buildDailyCard(data);
        saveJSON(DAILY_KEY, { day: day, card: card, fetched: Date.now() });
        injectDaily(card);
        if (statusEl) statusEl.textContent = "Daily āyah ready · " + card.citation.ref;
        return card;
      })
      .catch(function () {
        var fallback = {
          id: "daily-fallback",
          title: "Daily literacy (offline)",
          teach: "Network unavailable. Open Qur’an.com for a page of tadabbur. This studio stays educational only — not a fatwa.",
          citation: { type: "quran", ref: "Qur’an 2:2", text: "This is the Book about which there is no doubt…", url: "https://quran.com/2/2" },
          q: "When offline, a good practice is to…",
          opts: ["Return to a primary muṣḥaf / trusted app and reflect", "Invent rulings alone", "Stop learning", "Trust any random post"],
          a: 0,
          daily: true
        };
        injectDaily(fallback);
        if (statusEl) statusEl.textContent = "Daily · offline fallback";
        return fallback;
      });
  }

  function injectDaily(card) {
    var api = w.ClarityShariaIQ;
    if (!api || !api.BANKS) return;
    if (!api.BANKS["daily-spark"]) {
      api.BANKS["daily-spark"] = {
        id: "daily-spark",
        title: "Daily spark",
        topic: "Revelation",
        cards: []
      };
    }
    api.BANKS["daily-spark"].cards = [card];
    var row = d.querySelector(".siq-bank-row");
    if (row && !row.querySelector('[data-bank="daily-spark"]')) {
      var b = d.createElement("button");
      b.type = "button";
      b.className = "siq-bank siq-bank-daily";
      b.setAttribute("data-bank", "daily-spark");
      b.textContent = "✨ Daily spark";
      b.addEventListener("click", function () {
        row.querySelectorAll(".siq-bank").forEach(function (x) {
          x.classList.toggle("on", x === b);
        });
        if (typeof api.setBank === "function") api.setBank("daily-spark");
        if (w.ClarityShariaIQStage) w.ClarityShariaIQStage.setPhase("warmup");
      });
      row.appendChild(b);
    }
    paintLevels();
  }

  function injectUI() {
    if ($("siq-level-path")) return;
    var pathSec = d.querySelector('section[aria-label="Path strength"]');
    if (!pathSec) return;
    var wrap = d.createElement("div");
    wrap.className = "siq-level-wrap";
    wrap.innerHTML =
      '<h3 class="siq-subhead">Curriculum levels · mastery path</h3>' +
      '<p class="panel-note" id="siq-level-current">Computing path…</p>' +
      '<div id="siq-level-path" class="siq-level-path" role="group" aria-label="Levels"></div>' +
      '<div class="siq-daily-row">' +
      '<button type="button" class="btn primary" id="siq-daily-fetch">✨ Fetch today’s āyah card</button>' +
      '<span class="panel-note" id="siq-daily-status">Daily spark uses alquran.cloud · educational only</span>' +
      "</div>";
    pathSec.insertBefore(wrap, pathSec.firstChild.nextSibling);
    var btn = $("siq-daily-fetch");
    if (btn) btn.addEventListener("click", function () { fetchDailyCard(); });
  }

  function hookProgressRefresh() {
    /* After answers, curriculum updates PATH_KEY — poll lightly for level badges */
    var last = 0;
    setInterval(function () {
      var p = pathState();
      if (p.updated && p.updated !== last) {
        last = p.updated;
        paintLevels();
      }
    }, 1200);
  }

  function boot() {
    injectUI();
    paintLevels();
    hookProgressRefresh();
    /* auto daily once per load if empty */
    var cached = loadJSON(DAILY_KEY, null);
    if (!cached || cached.day !== dayIndex()) {
      setTimeout(function () { fetchDailyCard(); }, 800);
    } else {
      injectDaily(cached.card);
    }
    /* open current level bank gently */
    setTimeout(function () {
      var st = levelState();
      var lv = LEVELS.filter(function (x) { return x.id === st.current; })[0];
      if (lv && w.ClarityShariaIQ && w.ClarityShariaIQ.BANKS && w.ClarityShariaIQ.BANKS[lv.bank]) {
        /* don't force steal focus if user already clicking */
      }
    }, 600);
  }

  w.ClarityShariaIQPath = {
    levels: LEVELS,
    openLevel: openLevel,
    refresh: paintLevels,
    fetchDaily: fetchDailyCard,
    achievements: function () { return recomputeAchievements(); }
  };

  function whenReady() {
    if (!w.ClarityShariaIQ || !w.ClarityShariaIQ.BANKS) {
      setTimeout(whenReady, 150);
      return;
    }
    boot();
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", function () { setTimeout(whenReady, 100); });
  else setTimeout(whenReady, 100);
  w.addEventListener("load", function () { setTimeout(whenReady, 400); });
})(window, document);
