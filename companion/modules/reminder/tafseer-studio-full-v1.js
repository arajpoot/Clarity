/*! tafseer-studio-full-v1.js · self-contained studio · educational only — not a fatwa */
(function (w, d) {
  "use strict";
  /* v2 arch: allow rebind after DOM fix */
  w.__TAFSEER_STUDIO_FULL_V1__ = true;

  var LIVE_POOL = ["1:5","2:152","2:186","3:173","13:28","14:7","16:98","17:80","18:10","20:25","21:87","23:97","25:74","33:41","39:10","39:53","59:22","94:5","112:1","2:153","4:59","49:12"];
  var PATH = ["1:1","1:5","2:152","2:186","3:173","13:28","14:7","16:98","17:80","18:10","20:25","21:87","25:74","33:41","39:53","94:5","112:1","2:153"];
  var FRAMES = {
    "1:1": "Begin with His name. Translation is a door, not the whole house of meaning.",
    "1:5": "Worship and seeking help meet in one line — return both to Him.",
    "2:152": "Remember Me; I remember you. Let dhikr interrupt heedlessness once today.",
    "2:153": "Patience and prayer are a rope — hold both when the day tightens.",
    "2:186": "He is near when His servant calls — call with need, not performance.",
    "13:28": "Hearts settle with Allah’s remembrance — try one quiet minute.",
    "94:5": "With hardship is ease — hold the promise when the day tightens.",
    "112:1": "Say: He is Allah, One — protect tawḥīd in speech and hope.",
    "39:53": "Do not despair of the mercy of Allah — hope is part of worship."
  };
  var DEEDS = {
    "1:1": "Say the basmalah aloud before your next task.",
    "1:5": "Make one request only to Allah in the next hour.",
    "2:152": "Say subḥānAllāh 10 times with presence.",
    "2:153": "Pray the next prayer at its beginning time if you can.",
    "2:186": "Raise hands and ask Allah for one concrete need.",
    "13:28": "Sit 60 seconds after ṣalāh before standing.",
    "94:5": "Replace one complaint with “ḥasbunallāh”.",
    "112:1": "Recite al-Ikhlāṣ once slowly and mean it.",
    "39:53": "Make istighfār and one hopeful duʿāʾ for yourself and another."
  };

  function $(id) { return d.getElementById(id); }
  function daySeed() {
    var x = new Date();
    return x.getFullYear() * 372 + x.getMonth() * 31 + x.getDate();
  }
  function qurl(k) {
    var p = String(k).split(":");
    return "https://quran.com/" + (p[0] || "1") + (p[1] ? "/" + p[1] : "");
  }
  function turl(k) {
    var p = String(k).split(":");
    return "https://tafsir.app/" + (p[0] || "1") + (p[1] ? "/" + p[1] : "");
  }
  function curl(k) {
    var p = String(k).split(":");
    return "https://corpus.quran.com/wordbyword.jsp?chapter=" + (p[0] || "1") + "&verse=" + (p[1] || "1");
  }
  function setStatus(msg) {
    var el = $("ts-live-status");
    if (el) el.textContent = msg;
  }

  async function ayah(key) {
    var url = "https://api.alquran.cloud/v1/ayah/" + encodeURIComponent(key) + "/editions/quran-uthmani,en.sahih";
    var res = await fetch(url, { credentials: "omit" });
    if (!res.ok) throw new Error("ayah");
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

  function wire(key) {
    if ($("tafseer-live-full")) $("tafseer-live-full").href = qurl(key);
    if ($("tafseer-live-tafsir")) $("tafseer-live-tafsir").href = turl(key);
    if ($("tafseer-live-corpus")) $("tafseer-live-corpus").href = curl(key);
    if ($("deep-path-quran")) $("deep-path-quran").href = qurl(key);
    if ($("deep-path-tafsir")) $("deep-path-tafsir").href = turl(key);
    if ($("deep-path-corpus")) $("deep-path-corpus").href = curl(key);
  }

  async function paintLive(key) {
    key = key || LIVE_POOL[Math.abs(daySeed() + 3) % LIVE_POOL.length];
    try {
      var a = await ayah(key);
      if ($("tafseer-live-ar")) $("tafseer-live-ar").textContent = a.ar;
      if ($("tafseer-live-en")) $("tafseer-live-en").textContent = a.en;
      if ($("tafseer-live-ref")) $("tafseer-live-ref").textContent = "Qur’an " + a.key + " · educational only";
      wire(a.key);
      setStatus("Online · Qur’an " + a.key + " · educational only — not a fatwa");
      w.__TS_LIVE_KEY__ = a.key;
    } catch (e) {
      setStatus("Offline sample · educational only — not a fatwa");
    }
  }

  async function paintPath(key) {
    key = key || PATH[Math.abs(daySeed() + 2) % PATH.length];
    try {
      var a = await ayah(key);
      if ($("deep-path-ar")) $("deep-path-ar").textContent = a.ar;
      if ($("deep-path-en")) $("deep-path-en").textContent = a.en;
      if ($("deep-path-ref")) $("deep-path-ref").textContent = "Path āyah · Qur’an " + a.key + " · educational only";
      if ($("deep-path-frame")) $("deep-path-frame").textContent = FRAMES[a.key] || "Read slowly. Seek word help. Take one small deed. Ask a teacher for what is unclear.";
      if ($("deep-path-deed")) $("deep-path-deed").innerHTML = "<strong>One way to act — not a ruling:</strong> " + (DEEDS[a.key] || "Act on one word of the āyah before sleep.");
      if ($("deep-path-quran")) $("deep-path-quran").href = qurl(a.key);
      if ($("deep-path-tafsir")) $("deep-path-tafsir").href = turl(a.key);
      if ($("deep-path-corpus")) $("deep-path-corpus").href = curl(a.key);
    } catch (e) {
      if ($("deep-path-ref")) $("deep-path-ref").textContent = "Path āyah · offline sample · educational only";
    }
  }

  function showTab(name) {
    d.querySelectorAll("#tafseer-studio-card [data-ts-tab]").forEach(function (b) {
      var on = b.getAttribute("data-ts-tab") === name;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    d.querySelectorAll("#tafseer-studio-card [data-ts-panel]").forEach(function (p) {
      var on = p.getAttribute("data-ts-panel") === name;
      p.hidden = !on;
      p.classList.toggle("is-on", on);
    });
  }

  function bind() {
    d.querySelectorAll("#tafseer-studio-card [data-ts-tab]").forEach(function (b) {
      if (b._ts) return;
      b._ts = true;
      b.addEventListener("click", function () { showTab(b.getAttribute("data-ts-tab")); });
    });
    var n = $("live-tafsir-new");
    if (n && !n._ts) {
      n._ts = true;
      n.addEventListener("click", function () {
        paintLive(LIVE_POOL[Math.floor(Math.random() * LIVE_POOL.length)]);
      });
    }
    var t = $("ts-live-today");
    if (t && !t._ts) {
      t._ts = true;
      t.addEventListener("click", function () {
        paintLive(LIVE_POOL[Math.abs(daySeed() + 3) % LIVE_POOL.length]);
      });
    }
    var p = $("deep-path-new");
    if (p && !p._ts) {
      p._ts = true;
      p.addEventListener("click", function () {
        paintPath(PATH[Math.floor(Math.random() * PATH.length)]);
      });
    }
    var save = $("ts-save-notes");
    if (save && !save._ts) {
      save._ts = true;
      save.addEventListener("click", function () {
        try {
          var payload = {
            k: w.__TS_LIVE_KEY__ || "",
            p1: ($("ts-prompt-1") || {}).value || "",
            p2: ($("ts-prompt-2") || {}).value || "",
            p3: ($("ts-prompt-3") || {}).value || "",
            at: Date.now()
          };
          w.localStorage.setItem("clarity_ts_notes_v1", JSON.stringify(payload));
          if ($("ts-notes-status")) $("ts-notes-status").textContent = "Saved on this device · educational only — not a fatwa.";
        } catch (e) {
          if ($("ts-notes-status")) $("ts-notes-status").textContent = "Could not save (storage blocked).";
        }
      });
    }
    var clr = $("ts-clear-notes");
    if (clr && !clr._ts) {
      clr._ts = true;
      clr.addEventListener("click", function () {
        ["ts-prompt-1", "ts-prompt-2", "ts-prompt-3"].forEach(function (id) {
          if ($(id)) $(id).value = "";
        });
        try { w.localStorage.removeItem("clarity_ts_notes_v1"); } catch (e) {}
        if ($("ts-notes-status")) $("ts-notes-status").textContent = "Cleared.";
      });
    }
  }

  function loadNotes() {
    try {
      var raw = w.localStorage.getItem("clarity_ts_notes_v1");
      if (!raw) return;
      var o = JSON.parse(raw);
      if ($("ts-prompt-1") && o.p1) $("ts-prompt-1").value = o.p1;
      if ($("ts-prompt-2") && o.p2) $("ts-prompt-2").value = o.p2;
      if ($("ts-prompt-3") && o.p3) $("ts-prompt-3").value = o.p3;
    } catch (e) {}
  }

  async function boot() {
    if (!$("tafseer-studio-card")) return;
    bind();
    showTab("live");
    loadNotes();
    await Promise.all([paintLive(), paintPath()]);
  }

  function onMount(ev) {
    var tab = "";
    try { tab = String((ev && ev.detail && ev.detail.tab) || "").toLowerCase(); } catch (e) {}
    if (tab && tab !== "reminder") return;
    setTimeout(boot, 40);
    setTimeout(boot, 400);
  }

  d.addEventListener("clarity:tab-mounted", onMount);
  try {
    new MutationObserver(function(){
      var c=d.getElementById("tafseer-studio-card");
      if(c && !c._tsBound && !c._tsInlineBound) boot();
    }).observe(d.documentElement,{childList:true,subtree:true});
  } catch (e) {}
  setTimeout(function(){ try{boot()}catch(e){} }, 500);
  setTimeout(function(){ try{boot()}catch(e){} }, 2000);
  w.addEventListener("clarity:tab-mounted", onMount);
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
})(window, document);
