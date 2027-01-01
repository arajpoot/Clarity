/*! companion-action-lmr-final-v1.js
 * SOLE LMR owner · shell re-bind safe · offline bank
 * FIX: second mount no longer no-ops (needs-refresh bug)
 * Educational only — not a fatwa · not a qāriʾ grade
 * Seal: COMPANION-ACTION-SHELL-REBIND-20261231
 */
(function (w, d) {
  "use strict";

  var $ = function (id) { return d.getElementById(id); };
  var RULES = [
    { title: "Ikhfāʾ", body: "Conceal nūn sākinah/tanwīn before ikhfāʾ letters with light ghunnah." },
    { title: "Idghām", body: "Merge with ي ن م و (ghunnah) or ل ر (without)." },
    { title: "Iẓhār", body: "Clear nūn before throat letters — no ghunnah." },
    { title: "Qalqalah", body: "ق ط ب ج د light bounce when sākin." },
    { title: "Madd ṭabīʿī", body: "Two counts on alif/wāw/yāʾ madd when conditions are met." },
    { title: "Ghunnah", body: "Nasal hold on nūn/mīm for the taught length." },
    { title: "Makhārij", body: "One letter home at a time — throat, tongue, lips, teeth, nasal." },
    { title: "Adab", body: "Tools help; a living teacher corrects for real. Not ijāzah." }
  ];
  var OFFLINE_BANK = {
    "1:1": { ar: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", en: "In the name of Allah, the Entirely Merciful, the Especially Merciful." },
    "1:2": { ar: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ", en: "All praise is due to Allah, Lord of the worlds." },
    "1:3": { ar: "الرَّحْمَٰنِ الرَّحِيمِ", en: "The Entirely Merciful, the Especially Merciful." },
    "1:4": { ar: "مَالِكِ يَوْمِ الدِّينِ", en: "Sovereign of the Day of Recompense." },
    "1:5": { ar: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", en: "It is You we worship and You we ask for help." },
    "1:6": { ar: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ", en: "Guide us to the straight path." },
    "1:7": { ar: "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ", en: "The path of those upon whom You have bestowed favor, not of those who have evoked [Your] anger or of those who are astray." },
    "112:1": { ar: "قُلْ هُوَ اللَّهُ أَحَدٌ", en: "Say, He is Allah, [who is] One." }
  };

  var state = {
    surah: 1, ayah: 1, masterUrl: "", userUrl: "", userBlob: null,
    rec: null, chunks: [], audio: null, step: 1
  };

  function stopAllAudio() {
    try {
      if (state.audio) { state.audio.pause(); state.audio.currentTime = 0; }
      var root = $("tj-deep-studio") || $("tj-lmr-panel") || d.getElementById("cs-mount") || d;
      root.querySelectorAll("audio").forEach(function (a) {
        try { a.pause(); } catch (e) {}
      });
    } catch (e) {}
  }

  function everyAyah(s, a) {
    return "https://everyayah.com/data/Husary_128kbps/" +
      String(s).padStart(3, "0") + String(a).padStart(3, "0") + ".mp3";
  }

  function status(msg) {
    var el = $("tj-lmr-rec-status");
    if (el) el.textContent = msg;
  }

  function setText(ar, en, meta) {
    ["tj-lmr-ar", "tj-lmr-ar-read", "tj-lmr-ar2"].forEach(function (id) {
      var el = $(id);
      if (el) { el.textContent = ar || ""; el.dir = "rtl"; el.lang = "ar"; }
    });
    ["tj-lmr-en", "tj-lmr-en-read"].forEach(function (id) {
      var el = $(id); if (el) el.textContent = en || "";
    });
    ["tj-lmr-meta", "tj-lmr-meta-read"].forEach(function (id) {
      var el = $(id); if (el) el.textContent = meta || "";
    });
  }

  function playMaster() {
    stopAllAudio();
    if (!state.masterUrl) { status("Pull an āyah first"); return; }
    var a = $("tj-lmr-master-audio");
    if (!a) {
      a = d.createElement("audio");
      a.id = "tj-lmr-master-audio";
      a.controls = true;
      var host = $("tj-lmr-step1") || $("tj-lmr") || $("tj-lmr-panel");
      if (host) host.appendChild(a);
    }
    a.hidden = false;
    a.src = state.masterUrl;
    state.audio = a;
    var p = a.play();
    if (p && p.catch) p.catch(function () { status("Tap Play again · autoplay blocked"); });
    status("Master (Ḥuṣarī) · educational only — not a fatwa");
  }

  function fetchVerse() {
    stopAllAudio();
    var s = parseInt(($("tj-lmr-surah") || {}).value, 10) || 1;
    var a = parseInt(($("tj-lmr-ayah") || {}).value, 10) || 1;
    state.surah = s; state.ayah = a;
    state.masterUrl = everyAyah(s, a);
    var key0 = s + ":" + a;
    var link = $("tj-lmr-quran-link");
    if (link) { link.href = "https://quran.com/" + s + "/" + a; link.textContent = "Open on Quran.com"; }
    ["tj-lmr-play-master","tj-lmr-play-master2","tj-lmr-play-master3","tj-lmr-fetch","tj-lmr-rec-btn"].forEach(function (id) {
      var el = $(id); if (el) { el.disabled = false; el.removeAttribute("disabled"); }
    });
    if (OFFLINE_BANK[key0]) {
      setText(OFFLINE_BANK[key0].ar, OFFLINE_BANK[key0].en, "Qurʾān " + key0 + " · Ḥafs · Ḥuṣarī");
      status("Ready · Play master");
    } else {
      setText("…", "Loading…", "Qurʾān " + key0);
      status("Fetching…");
    }
    fetch("https://api.alquran.cloud/v1/ayah/" + s + ":" + a + "/editions/quran-uthmani,en.sahih")
      .then(function (r) { return r.json(); })
      .then(function (data) {
        var ar = "", en = "";
        var arr = data.data;
        if (Array.isArray(arr)) {
          arr.forEach(function (ed) {
            if (ed.edition && ed.edition.identifier === "quran-uthmani") ar = ed.text;
            if (ed.edition && String(ed.edition.identifier).indexOf("en.") === 0) en = ed.text;
          });
        }
        if (ar) setText(ar, en || "", "Qurʾān " + key0 + " · Ḥafs · Ḥuṣarī audio");
        status("Ready · Play master · then Whisper");
      })
      .catch(function () {
        if (!OFFLINE_BANK[key0]) setText("(Audio ready)", "", "Qurʾān " + key0 + " · offline");
        status("Offline/API · audio URL set · educational only");
      });
  }

  function startRec() {
    stopAllAudio();
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      status("Mic not available"); return;
    }
    if (state.rec && state.rec.state === "recording") return;
    state.chunks = [];
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      state.rec = new MediaRecorder(stream);
      state.rec.ondataavailable = function (e) {
        if (e.data && e.data.size) state.chunks.push(e.data);
      };
      state.rec.onstop = function () {
        stream.getTracks().forEach(function (t) { t.stop(); });
        state.userBlob = new Blob(state.chunks, { type: "audio/webm" });
        if (state.userUrl) try { URL.revokeObjectURL(state.userUrl); } catch (e) {}
        state.userUrl = URL.createObjectURL(state.userBlob);
        var ua = $("tj-lmr-user-audio");
        if (ua) { ua.src = state.userUrl; ua.hidden = false; }
        var rp = $("tj-lmr-rec-play"); if (rp) rp.disabled = false;
        var sb = $("tj-lmr-score-btn"); if (sb) sb.disabled = false;
        status("Saved on device · Play or Score");
      };
      state.rec.start();
      var rb = $("tj-lmr-rec-btn"); if (rb) rb.disabled = true;
      var st = $("tj-lmr-rec-stop"); if (st) st.disabled = false;
      status("Recording… Stop when done");
    }).catch(function () { status("Mic permission needed"); });
  }

  function stopRec() {
    if (state.rec && state.rec.state === "recording") state.rec.stop();
    var rb = $("tj-lmr-rec-btn"); if (rb) rb.disabled = false;
    var st = $("tj-lmr-rec-stop"); if (st) st.disabled = true;
  }

  function playUser() {
    stopAllAudio();
    var ua = $("tj-lmr-user-audio");
    if (ua && state.userUrl) { ua.src = state.userUrl; ua.play(); }
  }

  function score() {
    stopAllAudio();
    var note = $("tj-lmr-score-note");
    var val = $("tj-lmr-score-val");
    if (val) val.textContent = "~";
    var msg = "On-device practice only · not a qāriʾ grade · not a fatwa · ask a teacher";
    if (note) note.textContent = msg;
    var card = $("tj-lmr-score-card"); if (card) card.hidden = false;
    status(msg);
  }

  function setStep(n) {
    stopAllAudio();
    state.step = n;
    d.querySelectorAll(".tj-lmr-step").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-step") === String(n));
    });
    ["tj-lmr-step1", "tj-lmr-step2", "tj-lmr-step3", "tj-lmr-step4"].forEach(function (id, i) {
      var el = $(id);
      if (!el) return;
      if (i + 1 === n) { el.hidden = false; el.removeAttribute("hidden"); }
      else { el.hidden = true; el.setAttribute("hidden", ""); }
    });
  }

  function paintDaily(i) {
    i = ((i % RULES.length) + RULES.length) % RULES.length;
    try { w.localStorage.setItem("clarity_tj_daily_final", String(i)); } catch (e) {}
    var r = RULES[i];
    if ($("tajweed-live-title")) $("tajweed-live-title").textContent = r.title;
    if ($("tajweed-live-body")) $("tajweed-live-body").textContent = r.body + " Educational only — not a fatwa.";
  }

  function openStudio() {
    ["deep-tajweed-fold", "tj-lmr-panel", "tj-makharij-panel"].forEach(function (id) {
      var el = $(id); if (el) el.open = true;
    });
    var studio = $("tj-deep-studio");
    if (studio) { studio.hidden = false; studio.style.display = ""; }
  }

  function clearOnceFlags() {
    /* NEW DOM from shell mount must re-bind */
    var ids = [
      "tj-lmr-fetch","tj-lmr-random","tj-lmr-play-master","tj-lmr-play-master2","tj-lmr-play-master3",
      "tj-lmr-rec-btn","tj-lmr-rec-stop","tj-lmr-rec-play","tj-lmr-score-btn","tj-lmr-mode-verse","tj-lmr-mode-rule"
    ];
    ids.forEach(function (id) {
      var el = $(id);
      if (el) try { delete el.__lmrFinal; el.__lmrFinal = false; } catch (e) {}
    });
    d.querySelectorAll(".tj-lmr-step, #tajweed-live-card button").forEach(function (el) {
      try { delete el.__lmrFinal; el.__lmrFinal = false; } catch (e) {}
    });
  }

  function once(el, fn) {
    if (!el) return;
    if (el.__lmrFinal) return;
    el.__lmrFinal = true;
    el.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      fn(e);
    });
  }

  function bind() {
    if (!$("tj-lmr") && !$("tj-lmr-panel") && !$("tj-deep-studio")) return false;
    openStudio();
    once($("tj-lmr-fetch"), fetchVerse);
    once($("tj-lmr-random"), function () {
      var picks = [[1,1],[1,2],[1,7],[112,1],[112,2],[114,1]];
      var p = picks[Math.floor(Math.random() * picks.length)];
      if ($("tj-lmr-surah")) $("tj-lmr-surah").value = String(p[0]);
      if ($("tj-lmr-ayah")) $("tj-lmr-ayah").value = String(p[1]);
      fetchVerse();
    });
    once($("tj-lmr-play-master"), playMaster);
    once($("tj-lmr-play-master2"), playMaster);
    once($("tj-lmr-play-master3"), playMaster);
    once($("tj-lmr-rec-btn"), startRec);
    once($("tj-lmr-rec-stop"), stopRec);
    once($("tj-lmr-rec-play"), playUser);
    once($("tj-lmr-score-btn"), score);
    d.querySelectorAll(".tj-lmr-step").forEach(function (b) {
      once(b, function () { setStep(parseInt(b.getAttribute("data-step"), 10) || 1); });
    });
    d.querySelectorAll("#tajweed-live-card button").forEach(function (btn) {
      once(btn, function () {
        var cur = 0;
        try { cur = parseInt(w.localStorage.getItem("clarity_tj_daily_final") || "0", 10) || 0; } catch (e) {}
        paintDaily(cur + (/New module/i.test(btn.textContent || "") ? 1 : 0));
      });
    });
    var fi = 0;
    w.tjFlashNext = function () {
      fi = (fi + 1) % RULES.length;
      if ($("tj-flash-front")) $("tj-flash-front").textContent = RULES[fi].title;
      if ($("tj-flash-tip")) { $("tj-flash-tip").hidden = true; $("tj-flash-tip").textContent = RULES[fi].body; }
    };
    w.tjFlashReveal = function () {
      if ($("tj-flash-tip")) $("tj-flash-tip").hidden = false;
    };
    w.clarityLiveTajweed = function (adv) {
      var cur = 0;
      try { cur = parseInt(w.localStorage.getItem("clarity_tj_daily_final") || "0", 10) || 0; } catch (e) {}
      paintDaily(cur + (adv ? 1 : 0));
    };
    setStep(1);
    paintDaily(0);
    fetchVerse();
    status("LMR ready · shell re-bind OK · educational only — not a fatwa");
    return true;
  }

  function boot(force) {
    if (force) clearOnceFlags();
    if (!bind()) {
      setTimeout(function () { boot(force); }, 120);
      return;
    }
    w.__CLARITY_LMR_FINAL_BOUND__ = true;
  }

  function onShellTab(ev) {
    try {
      var tab = (ev && ev.detail && (ev.detail.tab || ev.detail.name)) || "";
      tab = String(tab).toLowerCase();
      if (tab && tab !== "action") return;
      /* Action (re)mounted into #cs-mount — force re-bind new DOM */
      setTimeout(function () { boot(true); }, 30);
      setTimeout(function () { boot(true); }, 200);
      setTimeout(openStudio, 50);
    } catch (e) {}
  }

  /* Block old fighters but ALLOW re-entry for shell remount */
  w.__COMPANION_LMR_WHISPER_REPAIR__ = true;
  w.__COMPANION_TJ_HARD_REPAIR__ = true;
  w.__CLARITY_TAJWEED_DAILY_B1__ = true;
  w.__CLARITY_LMR_FINAL__ = true;

  w.ClarityLmrFinal = {
    boot: boot,
    openStudio: openStudio,
    playMaster: playMaster,
    fetchVerse: fetchVerse,
    seal: "COMPANION-ACTION-SHELL-REBIND-20261231"
  };

  d.addEventListener("clarity:tab-mounted", onShellTab);
  d.addEventListener("clarity:tab-authority", onShellTab);
  w.addEventListener("pageshow", function () { openStudio(); boot(true); });

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", function () { boot(true); });
  else boot(true);
  setTimeout(function () { boot(true); }, 400);
})(window, document);
