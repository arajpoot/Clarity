/*! craft-meme-recitation-v1 · authentic ayah audio for Hear
 * Source: api.alquran.cloud → cdn.islamic.network (ar.alafasy default)
 * Educational only — not a fatwa · Craft/meme only · on-demand play, no silent autoplay
 */
(function (w, d) {
  "use strict";
  if (w.__CRAFT_MEME_RECITATION_V1__) return;
  w.__CRAFT_MEME_RECITATION_V1__ = true;

  var EDITION = "ar.alafasy";
  var audioEl = null;
  var lastKey = "";
  var cache = {};

  function $(id) { return d.getElementById(id); }
  function status(msg) {
    var el = $("meme-recite-status") || $("meme-session-status") || $("meme-wire-status");
    if (el) el.textContent = msg;
  }

  function parseRef(raw) {
    raw = String(raw || "");
    var m = raw.match(/(\d+)\s*[:：]\s*(\d+)/);
    if (m) return { surah: +m[1], ayah: +m[2], key: m[1] + ":" + m[2] };
    return null;
  }

  function currentRef() {
    var layers = w.__memeLayers || {};
    var candidates = [layers.ref, layers.reference, layers.citation];
    var card = $("craft-verse-card");
    if (card) candidates.push(card.textContent);
    ["meme-bottom-input", "x-draft", "fb-draft"].forEach(function (id) {
      var el = $(id);
      if (el && el.value) candidates.push(el.value);
    });
    for (var i = 0; i < candidates.length; i++) {
      var p = parseRef(candidates[i]);
      if (p) return p;
    }
    return null;
  }

  function ensureAudio() {
    if (audioEl) return audioEl;
    audioEl = d.createElement("audio");
    audioEl.preload = "none";
    audioEl.setAttribute("playsinline", "true");
    audioEl.style.display = "none";
    d.body.appendChild(audioEl);
    audioEl.addEventListener("ended", function () {
      status("Recitation ended · educational only");
      var btn = $("meme-recite-btn");
      if (btn) btn.classList.remove("playing");
    });
    audioEl.addEventListener("error", function () {
      status("Recitation stream failed · falling back to speech");
    });
    return audioEl;
  }

  function fetchAyah(ref) {
    if (cache[ref.key]) return Promise.resolve(cache[ref.key]);
    var url = "https://api.alquran.cloud/v1/ayah/" + ref.key + "/" + EDITION;
    return fetch(url, { mode: "cors" })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (!j || j.code !== 200 || !j.data) throw new Error("bad ayah payload");
        var data = {
          text: j.data.text || "",
          audio: j.data.audio || "",
          number: j.data.number,
          ref: ref.key
        };
        if (!data.audio && data.number) {
          data.audio = "https://cdn.islamic.network/quran/audio/128/" + EDITION + "/" + data.number + ".mp3";
        }
        cache[ref.key] = data;
        return data;
      });
  }

  function stopRecitation() {
    try {
      if (audioEl) {
        audioEl.pause();
        audioEl.removeAttribute("src");
        audioEl.load();
      }
    } catch (e) {}
    var btn = $("meme-recite-btn");
    if (btn) btn.classList.remove("playing");
  }

  w.memeStopRecitation = stopRecitation;

  /** Primary: authentic recitation if Qur'an ref present; else speech fallback */
  w.memeHearSmart = function () {
    var ref = currentRef();
    if (!ref) {
      status("No ayah ref on card · using speech Hear");
      if (typeof w.memeSpeakCard === "function") w.memeSpeakCard();
      return;
    }
    status("Loading recitation · " + ref.key + " · " + EDITION + "…");
    stopRecitation();
    fetchAyah(ref)
      .then(function (data) {
        if (!data.audio) throw new Error("no audio url");
        var a = ensureAudio();
        a.src = data.audio;
        lastKey = ref.key;
        var p = a.play();
        var btn = $("meme-recite-btn");
        if (btn) btn.classList.add("playing");
        status("🔊 Reciting " + ref.key + " · Mishary Alafasy · educational only");
        if (p && typeof p.catch === "function") {
          p.catch(function () {
            status("Tap blocked autoplay · try again · or speech fallback");
            if (typeof w.memeSpeakCard === "function") w.memeSpeakCard();
          });
        }
      })
      .catch(function (err) {
        status("Recitation unavailable · speech fallback");
        if (typeof w.memeSpeakCard === "function") w.memeSpeakCard();
      });
  };

  /** Explicit recitation only (no speech fallback unless error) */
  w.memeReciteAyah = function () {
    w.memeHearSmart();
  };

  /* Enhance existing Hear button if present */
  function wire() {
    var hear = $("meme-hear-btn");
    if (hear && !hear._recitationBound) {
      hear._recitationBound = true;
      hear.addEventListener("click", function (ev) {
        /* prefer recitation when ref exists */
        var ref = currentRef();
        if (ref) {
          ev.preventDefault();
          ev.stopImmediatePropagation();
          w.memeHearSmart();
        }
      }, true);
    }
    var recite = $("meme-recite-btn");
    if (recite) recite.addEventListener("click", function () { w.memeReciteAyah(); });
    var stop = $("meme-recite-stop");
    if (stop) stop.addEventListener("click", function () {
      stopRecitation();
      try { if (w.speechSynthesis) w.speechSynthesis.cancel(); } catch (e) {}
      status("Audio stopped");
    });
    status("Recitation module ready · Alafasy via alquran.cloud");
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", wire);
  else setTimeout(wire, 60);
})(window, document);
