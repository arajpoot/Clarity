/*! craft-tajweed-voice-v1 · natural Arabic TTS + Alafasy ayah audio
 * Letters/words → best ar-* voice · Verses → everyayah / alquran Alafasy
 * Educational only — not an ijāzah / fatwa · Craft/tajweed only
 */
(function (w, d) {
  "use strict";
  if (w.__CRAFT_TAJWEED_VOICE_V1__) return;
  w.__CRAFT_TAJWEED_VOICE_V1__ = true;

  var audioEl = null;
  var cachedVoice = null;

  function scoreVoice(v) {
    if (!v || !v.lang) return -1;
    var lang = String(v.lang).toLowerCase();
    if (!/^ar/.test(lang)) return -1;
    var name = String(v.name || "").toLowerCase();
    var s = 10;
    if (/neural|natural|enhanced|premium|wavenet|online/.test(name)) s += 8;
    if (/google|microsoft|apple|samsung/.test(name)) s += 4;
    if (lang === "ar-sa") s += 6;
    else if (lang === "ar-eg") s += 5;
    else if (/^ar-/.test(lang)) s += 3;
    if (/male|maged|naayf|tarik/.test(name)) s += 2;
    return s;
  }

  function pickArabicVoice() {
    if (!w.speechSynthesis) return null;
    var voices = [];
    try { voices = w.speechSynthesis.getVoices() || []; } catch (e) { return cachedVoice; }
    var best = null, bestScore = -1;
    for (var i = 0; i < voices.length; i++) {
      var sc = scoreVoice(voices[i]);
      if (sc > bestScore) { bestScore = sc; best = voices[i]; }
    }
    if (best) cachedVoice = best;
    return best;
  }

  if (w.speechSynthesis) {
    try { w.speechSynthesis.addEventListener("voiceschanged", pickArabicVoice); } catch (e) {}
    setTimeout(pickArabicVoice, 120);
    setTimeout(pickArabicVoice, 900);
  }

  function ensureAudio() {
    if (audioEl) return audioEl;
    audioEl = d.createElement("audio");
    audioEl.preload = "none";
    audioEl.setAttribute("playsinline", "true");
    audioEl.style.display = "none";
    d.body.appendChild(audioEl);
    return audioEl;
  }

  w.calTjSpeakNatural = function (text, opts) {
    opts = opts || {};
    return new Promise(function (resolve) {
      if (!w.speechSynthesis) { resolve(false); return; }
      var t = String(text || "").trim();
      if (!t) { resolve(false); return; }
      try { w.speechSynthesis.cancel(); } catch (e) {}
      try {
        var a = ensureAudio();
        a.pause();
      } catch (e2) {}
      var u = new SpeechSynthesisUtterance(t);
      var voice = pickArabicVoice();
      if (voice) { u.voice = voice; u.lang = voice.lang || "ar-SA"; }
      else u.lang = "ar-SA";
      u.rate = opts.rate != null ? opts.rate : (opts.slow ? 0.62 : (t.length <= 2 ? 0.72 : 0.84));
      u.pitch = 1;
      u.volume = 1;
      u.onend = function () { resolve(true); };
      u.onerror = function () { resolve(false); };
      try { w.speechSynthesis.speak(u); } catch (e3) { resolve(false); }
    });
  };

  w.calTjStopVoice = function () {
    try { w.speechSynthesis && w.speechSynthesis.cancel(); } catch (e) {}
    try {
      var a = ensureAudio();
      a.pause();
      a.removeAttribute("src");
      a.load();
    } catch (e2) {}
  };

  /** Alafasy (or everyayah) for a surah:ayah */
  w.calTjReciteAyah = function (surah, ayah) {
    return new Promise(function (resolve) {
      var s = Math.max(1, Math.min(114, Number(surah) || 1));
      var a = Math.max(1, Number(ayah) || 1);
      var padS = String(s).padStart(3, "0");
      var padA = String(a).padStart(3, "0");
      var el = ensureAudio();
      var primary = "https://everyayah.com/data/Alafasy_128kbps/" + padS + padA + ".mp3";
      function playUrl(url) {
        el.src = url;
        return el.play().then(function () { return true; });
      }
      try { el.pause(); } catch (e) {}
      playUrl(primary).then(function () { resolve(true); }).catch(function () {
        fetch("https://api.alquran.cloud/v1/ayah/" + s + ":" + a + "/ar.alafasy")
          .then(function (r) { return r.json(); })
          .then(function (j) {
            var url = j && j.data && j.data.audio;
            if (!url && j && j.data && j.data.number) {
              url = "https://cdn.islamic.network/quran/audio/128/ar.alafasy/" + j.data.number + ".mp3";
            }
            if (!url) throw new Error("no audio");
            return playUrl(url);
          })
          .then(function () { resolve(true); })
          .catch(function () { resolve(false); });
      });
    });
  };

  w.calTjPickVoice = pickArabicVoice;
})(window, document);
