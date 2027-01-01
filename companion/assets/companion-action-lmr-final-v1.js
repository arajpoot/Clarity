/*! companion-action-lmr-final-v1.js
 * Document-level EVENT DELEGATION — survives shell mount/remount
 * No once()-on-node (nodes die when #cs-mount is replaced)
 * Educational only — not a fatwa · not a qāriʾ grade
 * Seal: COMPANION-ACTION-FULL-REBUILD-20261231
 */
(function (w, d) {
  "use strict";

  /* Block old fighter stacks */
  w.__COMPANION_LMR_WHISPER_REPAIR__ = true;
  w.__COMPANION_TJ_HARD_REPAIR__ = true;
  w.__CLARITY_TAJWEED_DAILY_B1__ = true;
  w.__CLARITY_LMR_FINAL__ = true;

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

  function q(id) {
    var mount = d.getElementById("cs-mount");
    if (mount) {
      var el = mount.querySelector("#" + id);
      if (el) return el;
    }
    return d.getElementById(id);
  }

  function stopAllAudio() {
    try {
      if (state.audio) { state.audio.pause(); state.audio.currentTime = 0; }
      var root = d.getElementById("cs-mount") || d;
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
    var el = q("tj-lmr-rec-status");
    if (el) el.textContent = msg;
    var live = q("tj-lmr-live-flag");
    if (live) live.textContent = msg || "LMR ready";
  }

  function setText(ar, en, meta) {
    ["tj-lmr-ar", "tj-lmr-ar-read", "tj-lmr-ar2"].forEach(function (id) {
      var el = q(id);
      if (el) { el.textContent = ar || ""; el.dir = "rtl"; el.lang = "ar"; }
    });
    ["tj-lmr-en", "tj-lmr-en-read"].forEach(function (id) {
      var el = q(id); if (el) el.textContent = en || "";
    });
    ["tj-lmr-meta", "tj-lmr-meta-read"].forEach(function (id) {
      var el = q(id); if (el) el.textContent = meta || "";
    });
  }

  function enableControls() {
    ["tj-lmr-play-master", "tj-lmr-play-master2", "tj-lmr-play-master3", "tj-lmr-fetch", "tj-lmr-rec-btn"].forEach(function (id) {
      var el = q(id);
      if (el) { el.disabled = false; el.removeAttribute("disabled"); }
    });
  }

  function openStudio() {
    ["deep-tajweed-fold", "tj-lmr-panel", "tj-makharij-panel"].forEach(function (id) {
      var el = q(id);
      if (el) {
        try { el.open = true; el.setAttribute("open", ""); } catch (e) {}
      }
    });
    var studio = q("tj-deep-studio");
    if (studio) {
      studio.hidden = false;
      studio.removeAttribute("hidden");
      studio.style.display = "";
    }
  }

  function playMaster() {
    stopAllAudio();
    if (!state.masterUrl) {
      fetchVerse();
    }
    if (!state.masterUrl) { status("Pull an āyah first"); return; }
    var a = q("tj-lmr-master-audio");
    if (!a) {
      a = d.createElement("audio");
      a.id = "tj-lmr-master-audio";
      a.controls = true;
      var host = q("tj-lmr-step1") || q("tj-lmr") || q("tj-lmr-panel");
      if (host) host.appendChild(a);
    }
    a.hidden = false;
    a.src = state.masterUrl;
    state.audio = a;
    var p = a.play();
    if (p && p.catch) p.catch(function () { status("Tap Play again · browser blocked autoplay"); });
    status("Master (Ḥuṣarī) · educational only — not a fatwa");
  }

  function fetchVerse() {
    stopAllAudio();
    var sEl = q("tj-lmr-surah");
    var aEl = q("tj-lmr-ayah");
    var s = parseInt(sEl && sEl.value, 10) || 1;
    var a = parseInt(aEl && aEl.value, 10) || 1;
    state.surah = s;
    state.ayah = a;
    state.masterUrl = everyAyah(s, a);
    enableControls();
    var key0 = s + ":" + a;
    var link = q("tj-lmr-quran-link");
    if (link) {
      link.href = "https://quran.com/" + s + "/" + a;
      link.textContent = "Open on Quran.com";
    }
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
        status("Offline/API · audio URL set");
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
        var ua = q("tj-lmr-user-audio");
        if (ua) { ua.src = state.userUrl; ua.hidden = false; }
        status("Saved on device · Play or Score");
      };
      state.rec.start();
      status("Recording… Stop when done");
    }).catch(function () { status("Mic permission needed"); });
  }

  function stopRec() {
    if (state.rec && state.rec.state === "recording") state.rec.stop();
  }

  function playUser() {
    stopAllAudio();
    var ua = q("tj-lmr-user-audio");
    if (ua && state.userUrl) { ua.src = state.userUrl; ua.play(); }
  }

  function score() {
    stopAllAudio();
    var note = q("tj-lmr-score-note");
    var val = q("tj-lmr-score-val");
    if (val) val.textContent = "~";
    var msg = "On-device practice only · not a qāriʾ grade · not a fatwa · ask a teacher";
    if (note) note.textContent = msg;
    var card = q("tj-lmr-score-card");
    if (card) { card.hidden = false; card.removeAttribute("hidden"); }
    status(msg);
  }

  function setStep(n) {
    stopAllAudio();
    state.step = n;
    var root = d.getElementById("cs-mount") || d;
    root.querySelectorAll(".tj-lmr-step").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-step") === String(n));
    });
    ["tj-lmr-step1", "tj-lmr-step2", "tj-lmr-step3", "tj-lmr-step4"].forEach(function (id, i) {
      var el = q(id);
      if (!el) return;
      if (i + 1 === n) { el.hidden = false; el.removeAttribute("hidden"); }
      else { el.hidden = true; el.setAttribute("hidden", ""); }
    });
  }

  function paintDaily(i) {
    i = ((i % RULES.length) + RULES.length) % RULES.length;
    try { w.localStorage.setItem("clarity_tj_daily_final", String(i)); } catch (e) {}
    var r = RULES[i];
    if (q("tajweed-live-title")) q("tajweed-live-title").textContent = r.title;
    if (q("tajweed-live-body")) q("tajweed-live-body").textContent = r.body + " Educational only — not a fatwa.";
  }

  function paintRuleTiles() {
    var grid = q("tj-rule-grid");
    if (!grid || grid.children.length) return;
    var items = [
      { id: "makharij", pic: "🗣", name: "Makhārij" },
      { id: "izhar", pic: "💎", name: "Iẓhār" },
      { id: "ikhfa", pic: "🌫", name: "Ikhfāʾ" },
      { id: "idgham", pic: "🔗", name: "Idghām" },
      { id: "iqlab", pic: "🔄", name: "Iqlāb" },
      { id: "qalqalah", pic: "⚡", name: "Qalqalah" }
    ];
    grid.innerHTML = items.map(function (r) {
      return '<button type="button" class="tj-rule-tile" data-rule="' + r.id + '">' +
        '<span class="tj-rule-pic" aria-hidden="true">' + r.pic + "</span>" +
        '<span class="tj-rule-name">' + r.name + "</span></button>";
    }).join("");
  }

  function hydrate() {
    openStudio();
    enableControls();
    paintRuleTiles();
    paintDaily(0);
    setStep(1);
    if (!state.masterUrl) fetchVerse();
    status("LMR live · " + "COMPANION-ACTION-FULL-REBUILD-20261231".slice(-12));
  }

  /* ——— DELEGATION: one listener, survives every shell remount ——— */
  if (!w.__CLARITY_LMR_DELEGATE__) {
    w.__CLARITY_LMR_DELEGATE__ = true;
    d.addEventListener("click", function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      /* only care inside action LMR / tajweed cards */
      var host = t.closest("#tj-lmr, #tj-lmr-panel, #tj-deep-studio, #tajweed-live-card, #deep-tajweed-fold, #cs-mount");
      if (!host) return;

      var btn = t.closest("button, a.tj-lmr-ext, .tj-lmr-step, .tj-rule-tile");
      if (!btn) return;
      var id = btn.id || "";

      if (id === "tj-lmr-fetch") { e.preventDefault(); fetchVerse(); return; }
      if (id === "tj-lmr-random") {
        e.preventDefault();
        var picks = [[1, 1], [1, 2], [1, 7], [112, 1], [112, 2], [114, 1]];
        var p = picks[Math.floor(Math.random() * picks.length)];
        if (q("tj-lmr-surah")) q("tj-lmr-surah").value = String(p[0]);
        if (q("tj-lmr-ayah")) q("tj-lmr-ayah").value = String(p[1]);
        fetchVerse();
        return;
      }
      if (id === "tj-lmr-play-master" || id === "tj-lmr-play-master2" || id === "tj-lmr-play-master3") {
        e.preventDefault(); playMaster(); return;
      }
      if (id === "tj-lmr-rec-btn") { e.preventDefault(); startRec(); return; }
      if (id === "tj-lmr-rec-stop") { e.preventDefault(); stopRec(); return; }
      if (id === "tj-lmr-rec-play") { e.preventDefault(); playUser(); return; }
      if (id === "tj-lmr-score-btn") { e.preventDefault(); score(); return; }

      if (btn.classList && btn.classList.contains("tj-lmr-step")) {
        e.preventDefault();
        setStep(parseInt(btn.getAttribute("data-step"), 10) || 1);
        return;
      }
      if (btn.classList && btn.classList.contains("tj-rule-tile")) {
        e.preventDefault();
        var detail = q("tj-rule-detail");
        if (detail) {
          detail.hidden = false;
          detail.removeAttribute("hidden");
          detail.textContent = (btn.textContent || "").trim() + " — study with a teacher. Educational only — not a fatwa.";
        }
        return;
      }
      if (btn.closest && btn.closest("#tajweed-live-card")) {
        var cur = 0;
        try { cur = parseInt(w.localStorage.getItem("clarity_tj_daily_final") || "0", 10) || 0; } catch (err) {}
        if (/New module/i.test(btn.textContent || "")) paintDaily(cur + 1);
        else paintDaily(cur);
      }
    }, true);
  }

  function onMounted(ev) {
    try {
      var tab = (ev && ev.detail && (ev.detail.tab || ev.detail.name)) || "";
      tab = String(tab).toLowerCase();
      if (tab && tab !== "action") return;
    } catch (e) {}
    setTimeout(hydrate, 20);
    setTimeout(hydrate, 150);
    setTimeout(hydrate, 400);
  }

  w.ClarityLmrFinal = {
    boot: function () { hydrate(); },
    openStudio: openStudio,
    playMaster: playMaster,
    fetchVerse: fetchVerse,
    hydrate: hydrate,
    seal: "COMPANION-ACTION-FULL-REBUILD-20261231"
  };

  d.addEventListener("clarity:tab-mounted", onMounted);
  w.addEventListener("pageshow", function () { hydrate(); });

  if (d.readyState === "loading") {
    d.addEventListener("DOMContentLoaded", function () { hydrate(); });
  } else {
    hydrate();
  }
  setTimeout(hydrate, 300);
  setTimeout(hydrate, 1000);
})(window, document);
