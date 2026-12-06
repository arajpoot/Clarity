/*! craft-calligraphy-recitation-v1 · authentic ayah audio for mashq
 * api.alquran.cloud → cdn.islamic.network · ar.alafasy
 * Educational only — not an ijāzah / fatwa · Craft/calligraphy only
 */
(function (w, d) {
  "use strict";
  if (w.__CRAFT_CALLIG_RECITATION_V1__) return;
  w.__CRAFT_CALLIG_RECITATION_V1__ = true;

  var EDITION = "ar.alafasy";
  var audioEl = null;
  var cache = {};

  function $(id) { return d.getElementById(id); }
  function status(msg) {
    var el = $("cal-recite-status") || $("cal-enrich-status") || $("cal-status");
    if (el) el.textContent = msg;
  }

  function parseRef(raw) {
    var m = String(raw || "").match(/(\d+)\s*[:：]\s*(\d+)/);
    return m ? { surah: +m[1], ayah: +m[2], key: m[1] + ":" + m[2] } : null;
  }

  function currentRef() {
    var candidates = [];
    var refEl = $("cal-ayah-ref");
    if (refEl) candidates.push(refEl.textContent);
    var g = $("cal-guide-layer");
    if (g) candidates.push(g.getAttribute("data-ref") || "");
    candidates.push(w.__calAyahRef || "");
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
      var btn = $("cal-recite-btn");
      if (btn) btn.classList.remove("playing");
    });
    return audioEl;
  }

  function fetchAyah(ref) {
    if (cache[ref.key]) return Promise.resolve(cache[ref.key]);
    return fetch("https://api.alquran.cloud/v1/ayah/" + ref.key + "/" + EDITION)
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (!j || j.code !== 200 || !j.data) throw new Error("bad");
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

  w.calStopRecitation = function () {
    try {
      if (audioEl) {
        audioEl.pause();
        audioEl.removeAttribute("src");
        audioEl.load();
      }
    } catch (e) {}
    try { if (w.speechSynthesis) w.speechSynthesis.cancel(); } catch (e) {}
    var btn = $("cal-recite-btn");
    if (btn) btn.classList.remove("playing");
  };

  w.calReciteAyah = function (refKey) {
    var ref = refKey ? parseRef(refKey) : currentRef();
    if (!ref) {
      status("No ayah ref · use Daily ayah mashq first, or Hear guide");
      if (typeof w.calEnrichHear === "function") w.calEnrichHear();
      return;
    }
    status("Loading recitation · " + ref.key + "…");
    w.calStopRecitation();
    fetchAyah(ref)
      .then(function (data) {
        if (!data.audio) throw new Error("no audio");
        var a = ensureAudio();
        a.src = data.audio;
        var p = a.play();
        var btn = $("cal-recite-btn");
        if (btn) btn.classList.add("playing");
        status("🔊 Reciting " + ref.key + " · Alafasy · educational only");
        if (p && p.catch) {
          p.catch(function () {
            status("Autoplay blocked · tap Recite again");
          });
        }
      })
      .catch(function () {
        status("Recitation unavailable · hear guide fallback");
        if (typeof w.calEnrichHear === "function") w.calEnrichHear();
      });
  };

  /* Patch daily ayah to store ref for recitation */
  function wrapDaily() {
    var prev = w.calEnrichDailyAyah;
    if (typeof prev !== "function" || prev._reciteWrapped) return;
    w.calEnrichDailyAyah = function () {
      status("Fetching ayah…");
      var pool = ["1:1", "1:2", "2:152", "2:255", "3:185", "13:28", "55:1", "112:1", "114:1"];
      var key = pool[Math.floor(Math.random() * pool.length)];
      w.__calAyahRef = key;
      fetch("https://api.alquran.cloud/v1/ayah/" + key + "/ar.asad")
        .then(function (r) { return r.json(); })
        .then(function (j) {
          if (!j || j.code !== 200 || !j.data) throw new Error("ayah");
          var text = (j.data.text || "").replace(/[\u064B-\u065F\u0670]/g, "");
          var words = text.split(/\s+/).filter(Boolean);
          var clip = words.slice(0, 3).join(" ");
          if (typeof w.calEnrichSetGuide === "function") w.calEnrichSetGuide(clip || text.slice(0, 24));
          var refEl = $("cal-ayah-ref");
          if (refEl) {
            refEl.textContent = "Qur’an " + key + " · educational mashq only";
            refEl.setAttribute("data-ref", key);
          }
          var g = $("cal-guide-layer");
          if (g) g.setAttribute("data-ref", key);
          status("Daily mashq · Qur’an " + key + " · Recite when ready");
        })
        .catch(function () {
          if (typeof w.calEnrichSetGuide === "function") w.calEnrichSetGuide("بِسْمِ اللَّهِ");
          w.__calAyahRef = "1:1";
          status("Offline · Basmala · ref 1:1");
        });
    };
    w.calEnrichDailyAyah._reciteWrapped = true;
  }

  function wire() {
    wrapDaily();
    setTimeout(wrapDaily, 400);
    var recite = $("cal-recite-btn");
    if (recite) recite.addEventListener("click", function () { w.calReciteAyah(); });
    var stop = $("cal-recite-stop");
    if (stop) stop.addEventListener("click", function () {
      w.calStopRecitation();
      status("Audio stopped");
    });
    status("Recitation module ready · Alafasy");
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", wire);
  else setTimeout(wire, 90);
})(window, document);
