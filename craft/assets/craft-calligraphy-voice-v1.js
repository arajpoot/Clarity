/*! craft-calligraphy-voice-v1 · natural Arabic tone for letters/words
 * Prefer quality ar-* system voices · verses stay on Alafasy via recitation module
 * Educational only — not an ijāzah / fatwa · Craft/calligraphy only
 */
(function (w, d) {
  "use strict";
  if (w.__CRAFT_CALLIG_VOICE_V1__) return;
  w.__CRAFT_CALLIG_VOICE_V1__ = true;

  var cachedVoice = null;
  var voicesReady = false;

  function scoreVoice(v) {
    if (!v || !v.lang) return -1;
    var lang = String(v.lang).toLowerCase();
    if (!/^ar/.test(lang)) return -1;
    var name = String(v.name || "").toLowerCase();
    var s = 10;
    /* Prefer natural neural / premium-sounding labels when present */
    if (/neural|natural|enhanced|premium|wavenet|online/.test(name)) s += 8;
    if (/google|microsoft|apple|samsung/.test(name)) s += 4;
    if (lang === "ar-sa") s += 6;
    else if (lang === "ar-eg") s += 5;
    else if (lang === "ar-ae" || lang === "ar-kw" || lang === "ar-qa") s += 4;
    else if (lang.indexOf("ar") === 0) s += 2;
    /* Male-leaning names often clearer for letter mashq (heuristic only) */
    if (/male|maged|naayf|tarik|hoda/.test(name)) s += 2;
    return s;
  }

  function pickArabicVoice() {
    if (!w.speechSynthesis) return null;
    var voices = [];
    try { voices = w.speechSynthesis.getVoices() || []; } catch (e) { return null; }
    if (!voices.length) return cachedVoice;
    var best = null, bestScore = -1;
    for (var i = 0; i < voices.length; i++) {
      var sc = scoreVoice(voices[i]);
      if (sc > bestScore) {
        bestScore = sc;
        best = voices[i];
      }
    }
    if (best) cachedVoice = best;
    return best;
  }

  function refreshVoices() {
    pickArabicVoice();
    voicesReady = true;
  }

  if (w.speechSynthesis) {
    try {
      w.speechSynthesis.addEventListener("voiceschanged", refreshVoices);
    } catch (e) {}
    setTimeout(refreshVoices, 100);
    setTimeout(refreshVoices, 800);
  }

  /**
   * Speak Arabic letters / short words with natural tone.
   * @param {string} text
   * @param {{slow?: boolean, rate?: number, onend?: function}} opts
   * @returns {Promise<boolean>}
   */
  w.calSpeakArabicNatural = function (text, opts) {
    opts = opts || {};
    return new Promise(function (resolve) {
      if (!w.speechSynthesis) {
        resolve(false);
        return;
      }
      var t = String(text || "").trim();
      if (!t) {
        resolve(false);
        return;
      }
      try { w.speechSynthesis.cancel(); } catch (e) {}
      var u = new SpeechSynthesisUtterance(t);
      var voice = pickArabicVoice();
      if (voice) {
        u.voice = voice;
        u.lang = voice.lang || "ar-SA";
      } else {
        u.lang = "ar-SA";
      }
      /* Natural pace — slightly slower for mashq, not robotic chop */
      if (opts.rate != null) u.rate = opts.rate;
      else if (opts.slow) u.rate = 0.62;
      else u.rate = t.length <= 2 ? 0.72 : 0.82;
      u.pitch = 1.0;
      u.volume = 1;
      u.onend = function () {
        if (opts.onend) try { opts.onend(); } catch (e2) {}
        resolve(true);
      };
      u.onerror = function () {
        resolve(false);
      };
      try {
        w.speechSynthesis.speak(u);
      } catch (e3) {
        resolve(false);
      }
    });
  };

  w.calPickArabicVoice = pickArabicVoice;

  /** True when text looks like a multi-word ayah / long phrase for reciter path */
  w.calLooksLikeAyah = function (text) {
    var t = String(text || "").trim();
    if (t.length < 12) return false;
    if (/\d+:\d+/.test(t)) return true;
    var spaces = (t.match(/\s/g) || []).length;
    var arChars = (t.match(/[\u0600-\u06FF]/g) || []).length;
    return spaces >= 2 && arChars >= 8;
  };

  w.calStopArabicSpeech = function () {
    try { w.speechSynthesis && w.speechSynthesis.cancel(); } catch (e) {}
  };
})(window, document);
