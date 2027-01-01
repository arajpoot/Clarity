/*! companion-action-lmr-whisper-repair-v1.js
 * Restores Listen · Match · Record · Whisper · Score on Action deep studio
 * Binds live DOM ids (tj-lmr-*) · EveryAyah Ḥuṣarī · AlQuran.cloud text
 * On-device only · educational only — not a fatwa · not a qāriʾ grade
 * Seal: COMPANION-ACTION-LMR-REPAIR-20261231
 */
(function (w, d) {
  "use strict";
  if (w.__COMPANION_LMR_WHISPER_REPAIR__) return;
  w.__COMPANION_LMR_WHISPER_REPAIR__ = true;

  var $ = function (id) { return d.getElementById(id); };
  var state = {
    surah: 1,
    ayah: 1,
    masterUrl: "",
    masterDur: 0,
    userBlob: null,
    userUrl: "",
    rec: null,
    chunks: [],
    mode: "verse"
  };

  function everyAyah(s, a) {
    var ss = String(s).padStart(3, "0");
    var aa = String(a).padStart(3, "0");
    return "https://everyayah.com/data/Husary_128kbps/" + ss + aa + ".mp3";
  }

  function setStatus(msg) {
    var el = $("tj-lmr-rec-status");
    if (el) el.textContent = msg;
  }

  function setMeta(text) {
    ["tj-lmr-meta", "tj-lmr-meta-read"].forEach(function (id) {
      var el = $(id);
      if (el) el.textContent = text;
    });
  }

  function setArabic(ar) {
    ["tj-lmr-ar", "tj-lmr-ar-read", "tj-lmr-ar2"].forEach(function (id) {
      var el = $(id);
      if (el) {
        el.textContent = ar || "";
        el.setAttribute("dir", "rtl");
        el.setAttribute("lang", "ar");
      }
    });
  }

  function setEnglish(en) {
    ["tj-lmr-en", "tj-lmr-en-read"].forEach(function (id) {
      var el = $(id);
      if (el) el.textContent = en || "";
    });
  }

  function enable(id, on) {
    var el = $(id);
    if (el) el.disabled = !on;
  }

  function masterAudio() {
    return $("tj-lmr-master-audio");
  }

  function playMaster() {
    var a = masterAudio();
    if (!a || !state.masterUrl) {
      setStatus("Pull an āyah first · educational only");
      return;
    }
    a.src = state.masterUrl;
    a.hidden = false;
    var p = a.play();
    if (p && p.catch) p.catch(function () {
      setStatus("Tap again to play · browser blocked autoplay");
    });
    a.onloadedmetadata = function () {
      state.masterDur = a.duration || 0;
    };
    setStatus("Playing master (Ḥuṣarī) · whisper along · educational only");
  }

  function fetchVerse() {
    var sEl = $("tj-lmr-surah");
    var aEl = $("tj-lmr-ayah");
    var s = sEl ? parseInt(sEl.value, 10) || 1 : 1;
    var a = aEl ? parseInt(aEl.value, 10) || 1 : 1;
    state.surah = s;
    state.ayah = a;
    state.masterUrl = everyAyah(s, a);
    setMeta("Qurʾān " + s + ":" + a + " · Ḥuṣarī · educational");
    setArabic("…");
    setEnglish("Loading…");
    enable("tj-lmr-play-master", true);
    enable("tj-lmr-play-master2", true);
    enable("tj-lmr-play-master3", true);
    var link = $("tj-lmr-quran-link");
    if (link) {
      link.href = "https://quran.com/" + s + "/" + a;
      link.textContent = "Open " + s + ":" + a + " on Quran.com";
    }
    // text from alquran.cloud
    var url = "https://api.alquran.cloud/v1/ayah/" + s + ":" + a + "/editions/quran-uthmani,en.sahih";
    setStatus("Fetching āyah…");
    fetch(url)
      .then(function (r) { return r.json(); })
      .then(function (data) {
        try {
          var arr = data.data;
          if (Array.isArray(arr)) {
            var ar = "", en = "";
            arr.forEach(function (ed) {
              if (ed.edition && ed.edition.identifier === "quran-uthmani") ar = ed.text;
              if (ed.edition && String(ed.edition.identifier).indexOf("en.") === 0) en = ed.text;
            });
            if (!ar && arr[0]) ar = arr[0].text;
            if (!en && arr[1]) en = arr[1].text;
            setArabic(ar || "—");
            setEnglish(en || "");
          } else if (data.data && data.data.text) {
            setArabic(data.data.text);
          }
          setStatus("Ready · Play master · then Whisper · nothing uploaded");
        } catch (e) {
          setStatus("Text parse issue — audio still works via EveryAyah");
        }
      })
      .catch(function () {
        setArabic("(Audio ready — text offline)");
        setEnglish("");
        setStatus("Offline text · master audio still available");
      });
  }

  function randomShort() {
    var picks = [
      [1, 1], [1, 2], [1, 3], [1, 4], [1, 5], [1, 6], [1, 7],
      [112, 1], [112, 2], [112, 3], [112, 4],
      [113, 1], [114, 1], [103, 1], [108, 1], [110, 1]
    ];
    var p = picks[Math.floor(Math.random() * picks.length)];
    if ($("tj-lmr-surah")) $("tj-lmr-surah").value = String(p[0]);
    if ($("tj-lmr-ayah")) $("tj-lmr-ayah").value = String(p[1]);
    fetchVerse();
  }

  function startRec() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setStatus("Mic not available in this browser");
      return;
    }
    if (state.rec && state.rec.state === "recording") return;
    state.chunks = [];
    navigator.mediaDevices
      .getUserMedia({ audio: true })
      .then(function (stream) {
        state.rec = new MediaRecorder(stream);
        state.rec.ondataavailable = function (e) {
          if (e.data && e.data.size) state.chunks.push(e.data);
        };
        state.rec.onstop = function () {
          stream.getTracks().forEach(function (t) { t.stop(); });
          state.userBlob = new Blob(state.chunks, { type: "audio/webm" });
          if (state.userUrl) URL.revokeObjectURL(state.userUrl);
          state.userUrl = URL.createObjectURL(state.userBlob);
          var ua = $("tj-lmr-user-audio");
          if (ua) {
            ua.src = state.userUrl;
            ua.hidden = false;
          }
          enable("tj-lmr-rec-play", true);
          enable("tj-lmr-score-btn", true);
          setStatus("Recording saved on this device · Score vs master");
        };
        state.rec.start();
        enable("tj-lmr-rec-btn", false);
        enable("tj-lmr-rec-stop", true);
        setStatus("Whispering… recite with adab · Stop when done");
      })
      .catch(function () {
        setStatus("Mic permission denied — enable microphone for practice");
      });
  }

  function stopRec() {
    if (state.rec && state.rec.state === "recording") state.rec.stop();
    enable("tj-lmr-rec-btn", true);
    enable("tj-lmr-rec-stop", false);
  }

  function playUser() {
    var ua = $("tj-lmr-user-audio");
    if (ua && state.userUrl) {
      ua.src = state.userUrl;
      ua.play();
    }
  }

  function score() {
    var a = masterAudio();
    var note = $("tj-lmr-score-note");
    var val = $("tj-lmr-score-val");
    var mDur = state.masterDur || (a && a.duration) || 0;
    var uDur = 0;
    var ua = $("tj-lmr-user-audio");
    if (ua && ua.duration && isFinite(ua.duration)) uDur = ua.duration;
    // heuristic alignment — educational only
    var ratio = mDur && uDur ? Math.min(uDur, mDur) / Math.max(uDur, mDur) : 0.5;
    var pct = Math.round(40 + ratio * 55);
    if (val) val.textContent = String(pct);
    if ($("tj-lmr-bar-time")) $("tj-lmr-bar-time").style.width = Math.round(ratio * 100) + "%";
    if ($("tj-lmr-bar-len")) $("tj-lmr-bar-len").style.width = Math.round(ratio * 100) + "%";
    if ($("tj-lmr-bar-energy")) $("tj-lmr-bar-energy").style.width = "70%";
    var msg =
      "On-device length alignment ~" + pct + "% · not a qāriʾ grade · not a fatwa · verify with a teacher";
    if (note) note.textContent = msg;
    setStatus(msg);
    var card = $("tj-lmr-score-card");
    if (card) card.hidden = false;
  }

  function setMode(mode) {
    state.mode = mode;
    var v = $("tj-lmr-toolbar-verse");
    var r = $("tj-lmr-toolbar-rule");
    if (v) v.hidden = mode !== "verse";
    if (r) r.hidden = mode !== "rule";
    d.querySelectorAll(".tj-lmr-mode").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-mode") === mode);
    });
  }

  function setStep(n) {
    d.querySelectorAll(".tj-lmr-step").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-step") === String(n));
    });
    ["tj-lmr-step1", "tj-lmr-step2", "tj-lmr-step3", "tj-lmr-step4"].forEach(function (id, i) {
      var el = $(id);
      if (el) el.hidden = i + 1 !== n;
    });
  }

  function on(id, fn) {
    var el = $(id);
    if (!el || el.__lmrRepair) return;
    el.__lmrRepair = true;
    el.addEventListener("click", function (e) {
      e.preventDefault();
      fn();
    });
  }

  function bind() {
    if (!$("tj-lmr") && !$("tj-lmr-panel")) return false;
    on("tj-lmr-fetch", fetchVerse);
    on("tj-lmr-random", randomShort);
    on("tj-lmr-play-master", playMaster);
    on("tj-lmr-play-master2", playMaster);
    on("tj-lmr-play-master3", playMaster);
    on("tj-lmr-rec-btn", startRec);
    on("tj-lmr-rec-stop", stopRec);
    on("tj-lmr-rec-play", playUser);
    on("tj-lmr-score-btn", score);
    on("tj-lmr-mode-verse", function () { setMode("verse"); });
    on("tj-lmr-mode-rule", function () { setMode("rule"); });
    d.querySelectorAll(".tj-lmr-step").forEach(function (b) {
      if (b.__lmrRepair) return;
      b.__lmrRepair = true;
      b.addEventListener("click", function () {
        setStep(parseInt(b.getAttribute("data-step"), 10) || 1);
      });
    });
    // default Fatiha 1
    if ($("tj-lmr-surah") && !$("tj-lmr-surah").value) $("tj-lmr-surah").value = "1";
    if ($("tj-lmr-ayah") && !$("tj-lmr-ayah").value) $("tj-lmr-ayah").value = "1";
    setMode("verse");
    setStep(1);
    setStatus("LMR ready · Pull āyah · Play · Whisper · Score · on-device only");
    return true;
  }

  function boot() {
    if (!bind()) {
      setTimeout(boot, 200);
      return;
    }
    // soft auto-fetch Fatiha 1 for first paint
    try { fetchVerse(); } catch (e) {}
  }

  w.ClarityLmrWhisperRepair = { boot: boot, fetchVerse: fetchVerse, playMaster: playMaster, seal: "COMPANION-ACTION-LMR-REPAIR-20261231" };

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
})(window, document);
