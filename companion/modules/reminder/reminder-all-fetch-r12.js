/*! reminder-all-fetch-r12 · R1 mount-safe + R2 āyah links
 * Educational only — not a fatwa. Companion Reminder isolation.
 */
(function (w, d) {
  "use strict";
  if (w.__REMINDER_ALL_FETCH_R12__) return;
  w.__REMINDER_ALL_FETCH_R12__ = true;
  /* neutralize older hk24 double-boot if both present */
  w.__REMINDER_ALL_FETCH_HK24__ = true;

  var CMD_KEYS = ["2:153","2:183","2:254","3:100","3:102","3:130","4:1","4:19","4:29","4:43","4:59","4:135","5:1","5:6","5:8","5:90","8:20","8:46","9:119","22:77","33:70","49:1","49:6","49:11","49:12","59:18","66:6","66:8"];
  var SAMINA_KEYS = ["4:80","4:59","3:32","3:132","8:1","8:20","8:46","24:51","24:54","33:36","47:33","59:7"];
  var LIVE_POOL = ["1:5","2:152","2:186","3:173","13:28","14:7","16:98","17:80","18:10","20:25","21:87","23:97","25:74","33:41","39:10","59:22","94:5","112:1"];
  var HADITH = [
    ["The strong person is the one who controls himself when angry.", "Ṣaḥīḥ · Bukhārī & Muslim — verify on Sunnah.com"],
    ["Paradise is surrounded by hardships and the Fire is surrounded by desires.", "Ṣaḥīḥ · Muslim — verify on Sunnah.com"],
    ["None of you truly believes until he loves for his brother what he loves for himself.", "Ṣaḥīḥ · Bukhārī & Muslim — verify on Sunnah.com"],
    ["The most beloved of deeds to Allah are those that are most consistent, even if small.", "Ṣaḥīḥ · Bukhārī & Muslim — verify on Sunnah.com"],
    ["Whoever believes in Allah and the Last Day, let him speak good or remain silent.", "Ṣaḥīḥ · Bukhārī & Muslim — verify on Sunnah.com"],
    ["A Muslim is the one from whose tongue and hand the Muslims are safe.", "Ṣaḥīḥ · Bukhārī & Muslim — verify on Sunnah.com"],
    ["Smiling at your brother is charity.", "Verify grade · Tirmidhī — Sunnah.com / teacher"],
    ["The best of you are those who learn the Qur’an and teach it.", "Ṣaḥīḥ · Bukhārī — verify on Sunnah.com"]
  ];
  var NAMES = [
    ["الأَمِين", "al-Amīn", "The Trustworthy — honesty that framed his call."],
    ["مُحَمَّد", "Muḥammad", "The Praised · named in the Qur’an."],
    ["أَحْمَد", "Aḥmad", "Most praiseworthy · Qur’an 61:6."],
    ["المُصْطَفَى", "al-Muṣṭafā", "The Chosen — educational traditional title."],
    ["رَسُولُ الله", "Rasūl Allāh", "Messenger of Allah."],
    ["السِّرَاجُ المُنِير", "as-Sirāj al-Munīr", "The illuminating lamp · Qur’an 33:46."]
  ];

  var cmdI = 0, samI = 0, hI = 0, sI = 1, nI = 0;
  var booting = false;

  function daySeed() {
    var d = new Date();
    return d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate();
  }
  function $(id) { return d.getElementById(id); }
  function qurl(k) {
    var p = String(k || "").split(":");
    return "https://quran.com/" + (p[0] || "1") + (p[1] ? "/" + p[1] : "");
  }
  function tafsirUrl(k) {
    var p = String(k || "").split(":");
    /* tafsir.app path pattern: /{surah}/{ayah} */
    return "https://tafsir.app/" + (p[0] || "1") + (p[1] ? "/" + p[1] : "");
  }
  function corpusUrl(k) {
    var p = String(k || "").split(":");
    return "https://corpus.quran.com/wordbyword.jsp?chapter=" + (p[0] || "1") + "&verse=" + (p[1] || "1");
  }
  function vis(n) {
    if (!n) return;
    n.hidden = false;
    n.removeAttribute("hidden");
    try {
      n.style.setProperty("display", "block", "important");
      n.style.setProperty("visibility", "visible", "important");
      n.style.setProperty("opacity", "1", "important");
    } catch (e) {}
  }
  function setStatus(msg) {
    var el = $("reminder-fetch-status");
    if (!el) {
      el = d.createElement("p");
      el.id = "reminder-fetch-status";
      el.className = "disc";
      el.style.cssText = "font-size:.78rem;opacity:.85;margin:.35rem 0";
      var host = $("commands-card") || $("samina-verse-card") || d.body;
      if (host) host.insertBefore(el, host.firstChild);
    }
    el.textContent = msg || "";
  }
  function forceCards() {
    ["commands-card", "samina-verse-card", "prophetic-spark-card", "prophet-name-section", "tafseer-studio-card", "cs-tab-hero"].forEach(function (id) { vis($(id)); });
  }

  async function ayah(key) {
    var url = "https://api.alquran.cloud/v1/ayah/" + encodeURIComponent(key) + "/editions/quran-uthmani,en.sahih";
    var res = await fetch(url, { credentials: "omit" });
    if (!res.ok) throw new Error("ayah " + key);
    var data = await res.json();
    var eds = (data && data.data) || [];
    var ar = "", en = "";
    eds.forEach(function (ed) {
      if (!ed) return;
      var id = (ed.edition && ed.edition.identifier) || "";
      if (id === "quran-uthmani") ar = ed.text || ar;
      if (/sahih|english/i.test(id)) en = ed.text || en;
    });
    if (!ar && eds[0]) ar = eds[0].text || "";
    if (!en && eds[1]) en = eds[1].text || "";
    return { key: key, ar: ar, en: en };
  }

  function wireDeepLinks(key, opts) {
    if (opts && opts.cardId === 'fiqh-quiz-card') return;
    opts = opts || {};
    var q = qurl(key), t = tafsirUrl(key), c = corpusUrl(key);
    (opts.quranIds || []).forEach(function (id) {
      var a = $(id); if (a) a.href = q;
    });
    (opts.tafsirIds || []).forEach(function (id) {
      var a = $(id); if (a) a.href = t;
    });
    (opts.corpusIds || []).forEach(function (id) {
      var a = $(id); if (a) a.href = c;
    });
    /* update chips inside card */
    if (opts.cardId) {
      var card = $(opts.cardId);
      if (card) {
        card.querySelectorAll('a[href*="quran.com"]').forEach(function (a) { a.href = q; });
        card.querySelectorAll('a[href*="tafsir.app"]').forEach(function (a) {
          if (!/tafsir\.app\/\d/.test(a.getAttribute("href") || "") || opts.forceTafsir)
            a.href = t;
        });
        card.querySelectorAll('a[href*="corpus.quran.com"]').forEach(function (a) { a.href = c; });
      }
    }
  }

  async function paintCommand(i) {
    cmdI = ((i % CMD_KEYS.length) + CMD_KEYS.length) % CMD_KEYS.length;
    var key = CMD_KEYS[cmdI];
    try {
      var a = await ayah(key);
      if ($("command-ref")) $("command-ref").textContent = "Qur’an " + a.key + " · educational only";
      if ($("command-ar")) { $("command-ar").textContent = a.ar; vis($("command-ar")); }
      if ($("command-en")) $("command-en").textContent = a.en;
      if ($("cmd-open")) $("cmd-open").href = qurl(a.key);
      wireDeepLinks(a.key, {
        cardId: "commands-card",
        quranIds: ["cmd-open"],
        forceTafsir: true
      });
      setStatus("Commands · online · educational only — not a fatwa");
    } catch (e) {
      setStatus("Commands · offline sample · educational only — not a fatwa");
    }
    forceCards();
  }

  async function paintSamina(i) {
    samI = ((i % SAMINA_KEYS.length) + SAMINA_KEYS.length) % SAMINA_KEYS.length;
    var key = SAMINA_KEYS[samI];
    try {
      var a = await ayah(key);
      if ($("samina-verse-ref")) $("samina-verse-ref").textContent = "Qur’an " + a.key;
      if ($("samina-verse-ar")) { $("samina-verse-ar").textContent = a.ar; vis($("samina-verse-ar")); }
      if ($("samina-verse-en")) $("samina-verse-en").textContent = a.en;
      wireDeepLinks(a.key, { cardId: "samina-verse-card", forceTafsir: true });
    } catch (e) {}
    forceCards();
  }

  async function paintLive(key) {
    key = key || LIVE_POOL[Math.abs(daySeed() + 3) % LIVE_POOL.length];
    try {
      var a = await ayah(key);
      if ($("tafseer-live-ar")) { $("tafseer-live-ar").textContent = a.ar; vis($("tafseer-live-ar")); }
      if ($("tafseer-live-en")) $("tafseer-live-en").textContent = a.en;
      if ($("tafseer-live-ref")) $("tafseer-live-ref").textContent = "Qur’an " + a.key + " · educational only";
      if ($("tafseer-live-full")) $("tafseer-live-full").href = qurl(a.key);
      wireDeepLinks(a.key, {
        cardId: "tafseer-live-card",
        quranIds: ["tafseer-live-full"],
        forceTafsir: true
      });
      /* deep-learning chips track live ayah */
      wireDeepLinks(a.key, { cardId: "tafseer-deep-learning", forceTafsir: true });
      wireDeepLinks(a.key, { cardId: "tafseer-resources-card", forceTafsir: true });
    } catch (e) {
      setStatus("Live ayah · offline sample · educational only — not a fatwa");
    }
    forceCards();
  }

  function paintHadith(i) {
    hI = ((i % HADITH.length) + HADITH.length) % HADITH.length;
    if ($("hadith-spark-text")) $("hadith-spark-text").textContent = HADITH[hI][0];
    if ($("hadith-spark-src")) $("hadith-spark-src").textContent = HADITH[hI][1];
    forceCards();
  }
  function paintSaying(i) {
    sI = ((i % HADITH.length) + HADITH.length) % HADITH.length;
    if ($("saying-text")) $("saying-text").textContent = HADITH[sI][0];
    if ($("saying-src")) $("saying-src").textContent = HADITH[sI][1];
    forceCards();
  }
  function paintName(i) {
    nI = ((i % NAMES.length) + NAMES.length) % NAMES.length;
    var n = NAMES[nI];
    if ($("prophet-name-ar")) $("prophet-name-ar").textContent = n[0];
    if ($("prophet-name-en")) $("prophet-name-en").textContent = n[1];
    if ($("prophet-name-meaning")) $("prophet-name-meaning").textContent = n[2];
    forceCards();
  }

  
  function bind() {
    /* HARD SCOPE: never bind quiz or foreign buttons */
    function within(rootId, sel) {
      var root = $(rootId);
      if (!root) return [];
      return Array.prototype.slice.call(root.querySelectorAll(sel));
    }
    function oneClick(el, fn) {
      if (!el || el._r12s) return;
      el._r12s = true;
      el.addEventListener("click", function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        fn();
      });
    }
    within("commands-card", "button").forEach(function (b) {
      var t = (b.textContent || "").toLowerCase();
      if (t.indexOf("next") >= 0) oneClick(b, function () { paintCommand(cmdI + 1); });
      else if (t.indexOf("prev") >= 0) oneClick(b, function () { paintCommand(cmdI - 1); });
    });
    oneClick($("command-next"), function () { paintCommand(cmdI + 1); });
    oneClick($("command-prev"), function () { paintCommand(cmdI - 1); });
    within("samina-verse-card", "button").forEach(function (b) {
      var t = (b.textContent || "").toLowerCase();
      if (t.indexOf("another") >= 0 || t.indexOf("verse") >= 0) oneClick(b, function () { paintSamina(samI + 1); });
    });
    oneClick($("samina-another"), function () { paintSamina(samI + 1); });
    /* live ayah is owned by tafseer-studio-full — do not bind live-tafsir-new here */
  }

  async function boot(reason) {
    if (!$("commands-card") && !$("samina-verse-card") && !$("tafseer-live-card")) return;
    if (booting) return;
    booting = true;
    try {
      forceCards();
      bind();
      paintHadith(daySeed() % HADITH.length);
      paintSaying((daySeed() + 1) % HADITH.length);
      paintName(daySeed() % NAMES.length);
      await Promise.all([
        paintCommand(daySeed() % CMD_KEYS.length),
        paintSamina(daySeed() % SAMINA_KEYS.length),
        paintLive()
      ]);
      forceCards();
      setStatus("Reminder cards · ready · educational only — not a fatwa");
    } catch (e) {
      setStatus("Reminder · partial offline · educational only — not a fatwa");
    }
    booting = false;
    setTimeout(forceCards, 400);
    setTimeout(forceCards, 1500);
  }

  function onMount(ev) {
    var tab = "";
    try { tab = String((ev && ev.detail && ev.detail.tab) || "").toLowerCase(); } catch (e) {}
    if (tab && tab !== "reminder") return;
    setTimeout(function () { boot("mount"); }, 40);
    setTimeout(function () { boot("mount-late"); }, 500);
  }

  d.addEventListener("clarity:tab-mounted", onMount);
  w.addEventListener("clarity:tab-mounted", onMount);
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", function () { boot("dom"); });
  else boot("immediate");
  /* fortify inject observer */
  try {
    var mo = new MutationObserver(function () {
      if ($("tafseer-live-ar") || $("command-ar") || $("samina-verse-ar")) {
        if (!w.__R12_PAINTED_ONCE__) {
          w.__R12_PAINTED_ONCE__ = true;
          setTimeout(function () { boot("mo"); }, 80);
        }
      }
    });
    mo.observe(d.documentElement, { childList: true, subtree: true });
  } catch (e2) {}
})(window, document);
