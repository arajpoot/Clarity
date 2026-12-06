/*! craft-calligraphy-session-enrich-v1 · prior lab inventory on Craft Calligraphy
 * Score · scale · daily ayah · type-to-guide · hear letter · clear-on-glyph
 * Scope: /craft/calligraphy/ only · educational only — not an ijāzah / fatwa
 */
(function (w, d) {
  "use strict";
  if (w.__CRAFT_CALLIG_SESSION_ENRICH_V1__) return;
  w.__CRAFT_CALLIG_SESSION_ENRICH_V1__ = true;

  var STATE = {
    scale: 1,
    guide: "ا",
    lastScore: null
  };

  function $(id) { return d.getElementById(id); }
  function status(msg) {
    var el = $("cal-enrich-status") || $("cal-status");
    if (el) el.textContent = msg;
  }

  function getCanvas() { return $("cal-canvas"); }
  function getGuideLayer() { return $("cal-guide-layer"); }

  function setGuide(text) {
    text = String(text || "ا").trim() || "ا";
    STATE.guide = text;
    var g = getGuideLayer();
    if (g) {
      g.textContent = text;
      g.style.transformOrigin = "center center";
      g.style.transform = "scale(" + STATE.scale + ")";
    }
    /* notify pad if it listens */
    try {
      w.__calGuideText = text;
      if (typeof w.calSetGuide === "function") w.calSetGuide(text);
    } catch (e) {}
    status("Guide · " + text);
  }

  function clearPadStrokes() {
    var btn = $("cal-clear");
    if (btn) btn.click();
    else {
      var c = getCanvas();
      if (c) {
        var ctx = c.getContext("2d");
        if (ctx) ctx.clearRect(0, 0, c.width, c.height);
      }
    }
  }

  w.calEnrichSetGuide = setGuide;

  w.calEnrichSetScale = function (v) {
    STATE.scale = Math.max(0.6, Math.min(1.8, Number(v) || 1));
    var g = getGuideLayer();
    if (g) {
      g.style.transformOrigin = "center center";
      g.style.transform = "scale(" + STATE.scale + ")";
    }
    var label = $("cal-scale-val");
    if (label) label.textContent = Math.round(STATE.scale * 100) + "%";
    status("Scale · " + Math.round(STATE.scale * 100) + "% · centered");
  };

  /** Pixel coverage score: ink vs faint guide mask (educational heuristic) */
  w.calEnrichScore = function () {
    var c = getCanvas();
    if (!c) { status("No canvas"); return null; }
    var ctx = c.getContext("2d");
    if (!ctx) return null;
    var wdt = c.width, hgt = c.height;
    var user;
    try { user = ctx.getImageData(0, 0, wdt, hgt); }
    catch (e) { status("Score needs same-origin canvas"); return null; }

    /* synthesize guide ink density on offscreen */
    var off = d.createElement("canvas");
    off.width = wdt; off.height = hgt;
    var octx = off.getContext("2d");
    octx.clearRect(0, 0, wdt, hgt);
    octx.fillStyle = "#000";
    octx.textAlign = "center";
    octx.textBaseline = "middle";
    var fontPx = Math.floor(Math.min(wdt, hgt) * 0.42 * STATE.scale);
    octx.font = fontPx + "px 'Noto Naskh Arabic', Amiri, serif";
    octx.fillText(STATE.guide, wdt / 2, hgt / 2);
    var guide = octx.getImageData(0, 0, wdt, hgt);

    var guideInk = 0, hit = 0, userInk = 0;
    var ud = user.data, gd = guide.data;
    for (var i = 3; i < ud.length; i += 4) {
      var ua = ud[i] > 24;
      var ga = gd[i] > 24;
      if (ua) userInk++;
      if (ga) {
        guideInk++;
        if (ua) hit++;
      }
    }
    if (!guideInk) { status("Empty guide"); return null; }
    var coverage = hit / guideInk;
    var overflow = userInk ? Math.max(0, (userInk - hit) / userInk) : 0;
    var score = Math.round(100 * coverage * (1 - 0.35 * overflow));
    score = Math.max(0, Math.min(100, score));
    STATE.lastScore = score;
    var tone = score >= 75 ? "strong presence" : score >= 45 ? "forming" : "keep tracing";
    status("Score · " + score + "% · " + tone + " · educational heuristic — not an ijāzah");
    var out = $("cal-score-out");
    if (out) out.textContent = score + "%";
    /* log into curriculum journal if available */
    try {
      if (w.CraftCalligCurriculum && typeof w.CraftCalligCurriculum.logExternal === "function") {
        w.CraftCalligCurriculum.logExternal({ glyph: STATE.guide, seconds: 0, strokes: 0, note: "score " + score });
      }
    } catch (e) {}
    return score;
  };

  w.calEnrichDailyAyah = function () {
    status("Fetching a short ayah for mashq…");
    /* short ayat pool for hand practice */
    var pool = ["1:1", "1:2", "2:2", "2:152", "2:255", "3:185", "13:28", "55:1", "112:1", "114:1"];
    var key = pool[Math.floor(Math.random() * pool.length)];
    fetch("https://api.alquran.cloud/v1/ayah/" + key + "/ar.asad")
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (!j || j.code !== 200 || !j.data) throw new Error("ayah");
        var text = (j.data.text || "").replace(/[\u064B-\u065F\u0670]/g, ""); /* optional strip for beginners */
        /* use first few words for pad scale */
        var words = text.split(/\s+/).filter(Boolean);
        var clip = words.slice(0, 3).join(" ");
        setGuide(clip || text.slice(0, 24));
        clearPadStrokes();
        var ref = $("cal-ayah-ref");
        if (ref) ref.textContent = "Qur’an " + key + " · educational mashq only";
        status("Daily mashq · Qur’an " + key + " · write the phrase · not an ijāzah");
      })
      .catch(function () {
        setGuide("بِسْمِ اللَّهِ");
        status("Offline fallback · Basmala mashq");
      });
  };

  w.calEnrichFromType = function () {
    var el = $("cal-type-input");
    var t = (el && el.value || "").trim();
    if (!t) { status("Type Arabic or a short word first"); return; }
    /* if mostly Latin, map a few known practice words */
    var map = {
      alif: "ا", ba: "ب", ta: "ت", seen: "س", noon: "ن",
      allah: "الله", bismillah: "بسم الله", salam: "سلام",
      noor: "نور", qalam: "قلم", sabr: "صبر"
    };
    var low = t.toLowerCase();
    if (map[low]) t = map[low];
    setGuide(t);
    clearPadStrokes();
  };

  w.calEnrichHear = function () {
    var t = (STATE.guide || "").trim() || "ا";
    /* Verses / long phrases → online reciter (Alafasy) when available */
    if (typeof w.calLooksLikeAyah === "function" && w.calLooksLikeAyah(t) && typeof w.calReciteAyah === "function") {
      status("Hear · reciter · " + t.slice(0, 24) + "…");
      try { w.calReciteAyah(); return; } catch (e) {}
    }
    if (STATE.ayahKey && typeof w.calReciteAyah === "function" && t.length > 10) {
      try { w.calReciteAyah(STATE.ayahKey); status("Hear · Alafasy · " + STATE.ayahKey); return; } catch (e2) {}
    }
    /* Single letters → human teacher audio when qaida provides it */
    if (t.length <= 2 && typeof w.playModel === "function") {
      try {
        var played = w.playModel(t, false);
        if (played !== false) { status("Hear · teacher letter · " + t); return; }
      } catch (e3) {}
    }
    /* Words / letters → natural Arabic system voice */
    if (typeof w.calSpeakArabicNatural === "function") {
      w.calSpeakArabicNatural(t, { slow: t.length <= 2 }).then(function (ok) {
        status(ok ? ("Hear · natural Arabic · " + t) : "Speech unavailable");
      });
      return;
    }
    if (!w.speechSynthesis) { status("Speech unavailable"); return; }
    try { w.speechSynthesis.cancel(); } catch (e4) {}
    var u = new SpeechSynthesisUtterance(t);
    u.lang = "ar-SA";
    u.rate = t.length <= 2 ? 0.72 : 0.82;
    try {
      var voices = w.speechSynthesis.getVoices() || [];
      var ar = voices.filter(function (v) { return /^ar/i.test(v.lang); });
      if (ar.length) u.voice = ar[0];
    } catch (e5) {}
    w.speechSynthesis.speak(u);
    status("Hear · " + t);
  };

  function wireGlyphClear() {
    /* when curriculum/qaida changes glyphs, clear residual ink */
    d.body.addEventListener("click", function (ev) {
      var t = ev.target;
      if (!t) return;
      if (t.closest && (t.closest("#cal-glyphs") || t.closest("#cal-level-grid") || t.getAttribute("data-glyph"))) {
        setTimeout(function () {
          var g = getGuideLayer();
          if (g && g.textContent) STATE.guide = g.textContent.trim() || STATE.guide;
          clearPadStrokes();
        }, 30);
      }
    }, true);
  }

  function wire() {
    var score = $("cal-score-btn");
    if (score) score.addEventListener("click", function () { w.calEnrichScore(); });
    var daily = $("cal-daily-ayah");
    if (daily) daily.addEventListener("click", function () { w.calEnrichDailyAyah(); });
    var typeBtn = $("cal-type-btn");
    if (typeBtn) typeBtn.addEventListener("click", function () { w.calEnrichFromType(); });
    var hear = $("cal-hear-guide");
    if (hear) hear.addEventListener("click", function () { w.calEnrichHear(); });
    var scale = $("cal-scale");
    if (scale) {
      scale.addEventListener("input", function () {
        w.calEnrichSetScale(Number(scale.value) / 100);
      });
    }
    wireGlyphClear();
    var g = getGuideLayer();
    if (g && g.textContent) STATE.guide = g.textContent.trim() || "ا";
    status("Session enrich ready · score · scale · daily ayah · hear");
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", wire);
  else setTimeout(wire, 80);
  w.addEventListener("load", function () { setTimeout(wire, 300); });
})(window, document);
