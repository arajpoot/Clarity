/*! craft-meme-session-enrich-v1 · Session inventory restore for Craft Meme Studio
 * Scope: /craft/meme/ only · Companion / Campus / Yawm / Amānah untouched
 * Educational only — not a fatwa · scenery-only · on-device
 *
 * Restores from prior Clarity sessions:
 *  - 🔊 Hear meme (speechSynthesis · AR/EN/UR aware)
 *  - Calligraphy style chips (Naskh · Kufi · Ruqʿah · Thuluth · Diwani soft)
 *  - Urdu greeting one-taps (صبح بخیر · شب بخیر · سلام)
 *  - Upload local image + Blank solid
 *  - Extra scenery kinds (holy · flowers · spiritual · night · dynamic)
 *  - English / personal reflection line → canvas middle (not as revelation)
 *  - Barakah one-tap (verse + scene + hear)
 * Governance: paint paths prefer clarityShariahScanUrl when present; free-type is reflection only
 */
(function (w, d) {
  "use strict";
  if (w.__CRAFT_MEME_SESSION_ENRICH_V1__) return;
  w.__CRAFT_MEME_SESSION_ENRICH_V1__ = true;

  var STATE = w.__MEME_SESSION__ = w.__MEME_SESSION__ || {
    font: "naskh",
    ink: "gold",
    audioOn: true,
    customMid: "",
    lastSpoken: ""
  };

  function $(id) { return d.getElementById(id); }
  function status(msg) {
    var el = $("meme-session-status") || $("meme-options-status") || $("meme-wire-status");
    if (el) el.textContent = msg;
  }

  /* ---------- Font stacks (Google fonts already linked on page) ---------- */
  function fontStack(key) {
    var map = {
      naskh: "'Noto Naskh Arabic','Amiri',serif",
      kufi: "'Reem Kufi','Noto Naskh Arabic',sans-serif",
      ruqaa: "'Aref Ruqaa','Amiri',serif",
      thuluth: "'Lateef','Amiri',serif",
      diwani: "'Cairo','Amiri',sans-serif",
      nastaliq: "'Noto Nastaliq Urdu','Amiri',serif",
      serif: "'Cormorant Garamond',Georgia,serif",
      impact: "Impact,Haettenschweiler,Arial Black,sans-serif"
    };
    return map[key] || map.naskh;
  }

  w.memeSessionFontStack = fontStack;
  w.memeSessionState = STATE;

  /* Expose for paint-standard if it reads window flags */
  function applyFontToPaint() {
    w.__memeFontFamily = fontStack(STATE.font);
    w.__memeCalligraphy = STATE.font;
    try {
      if (typeof w.memeDraw === "function") w.memeDraw();
      else if (typeof w.paintCanvas === "function") w.paintCanvas();
    } catch (e) {}
  }

  w.memeSetCalligraphy = function (style) {
    STATE.font = style || "naskh";
    d.querySelectorAll("[data-callig]").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-callig") === STATE.font);
    });
    applyFontToPaint();
    status("Calligraphy · " + STATE.font);
  };

  /* ---------- Hear meme ---------- */
  function collectLines() {
    var lines = [];
    var ids = ["meme-top-input", "meme-mid-input", "meme-bottom-input", "x-draft", "fb-draft"];
    ids.forEach(function (id) {
      var el = $(id);
      if (el && String(el.value || "").trim()) lines.push(String(el.value).trim());
    });
    /* verse card text */
    var card = $("craft-verse-card");
    if (card && card.textContent && lines.length < 2) {
      var t = card.textContent.replace(/\s+/g, " ").trim();
      if (t && t.length < 400) lines.push(t);
    }
    if (STATE.customMid) lines.unshift(STATE.customMid);
    if (!lines.length) {
      lines = [
        "Clarity",
        "Send light ahead for the long stay",
        "Educational only — not a fatwa"
      ];
    }
    return lines;
  }

  w.memeSpeakCard = function () {
    if (!w.speechSynthesis) {
      status("Speech not available on this device");
      return;
    }
    try { w.speechSynthesis.cancel(); } catch (e) {}
    var parts = collectLines();
    var full = parts.join(". ");
    STATE.lastSpoken = full;
    var hasAr = /[\u0600-\u06FF]/.test(full);
    var u = new SpeechSynthesisUtterance(full);
    u.lang = hasAr ? "ar-SA" : "en-US";
    u.rate = hasAr ? 0.82 : 0.92;
    try {
      var voices = w.speechSynthesis.getVoices() || [];
      if (hasAr) {
        var ar = voices.find(function (v) { return /^ar/i.test(v.lang); });
        if (ar) u.voice = ar;
      }
    } catch (e) {}
    w.speechSynthesis.speak(u);
    status("🔊 Speaking meme text…");
  };

  /* ---------- Urdu greetings (personal reflection lines — not revelation) ---------- */
  var GREET = {
    morning: { ar: "صَبَاحُ الْخَيْر", ur: "صبح بخیر", en: "A gentle good morning — may your day be in remembrance." },
    night: { ar: "مَسَاءُ الْخَيْر", ur: "شب بخیر", en: "A peaceful night — send a little light ahead." },
    salam: { ar: "السَّلَامُ عَلَيْكُمْ", ur: "السلام علیکم", en: "Peace be upon you." }
  };

  w.memeUrduGreeting = function (kind) {
    var g = GREET[kind] || GREET.salam;
    STATE.customMid = g.en;
    var mid = $("meme-mid-input");
    if (mid) mid.value = g.ur + " · " + g.en;
    var top = $("meme-top-input");
    if (top && !top.value) top.value = g.ar;
    var draft = $("x-draft");
    if (draft) draft.value = (g.ar + "\n" + g.ur + "\n" + g.en).slice(0, 280);
    try {
      if (typeof w.memeDraw === "function") w.memeDraw();
    } catch (e) {}
    status("Greeting applied · personal reflection (not revelation)");
  };

  /* ---------- English / reflection → canvas ---------- */
  w.memeSendReflectionToCanvas = function () {
    var el = $("meme-session-reflect");
    var t = (el && el.value || "").trim();
    if (!t) {
      status("Type a short reflection first");
      return;
    }
    STATE.customMid = t;
    var mid = $("meme-mid-input");
    if (mid) mid.value = t;
    var note = $("meme-session-status");
    if (note) note.textContent = "Reflection on canvas · not scripture";
    try {
      if (typeof w.memeDraw === "function") w.memeDraw();
    } catch (e) {}
    status("Reflection placed on middle layer");
  };

  /* ---------- Upload local BG (scenery path still preferred) ---------- */
  w.memeSessionOnUpload = function (ev) {
    var f = ev && ev.target && ev.target.files && ev.target.files[0];
    if (!f) return;
    if (!/^image\//.test(f.type)) {
      status("Choose an image file");
      return;
    }
    var reader = new FileReader();
    reader.onload = function () {
      var url = reader.result;
      /* Prefer governance scan when available */
      function apply(ok) {
        if (ok === false) {
          status("Background blocked by Shariah scan");
          return;
        }
        w.__memeBgDataUrl = url;
        w.__memeSceneKind = "upload";
        try {
          if (typeof w.memeDraw === "function") w.memeDraw();
          else if (typeof w.paintWithBg === "function") w.paintWithBg(url);
        } catch (e) {}
        status("Local image loaded · on-device only");
      }
      if (typeof w.clarityShariahScanUrl === "function") {
        try {
          var r = w.clarityShariahScanUrl(String(url).slice(0, 200));
          if (r && r.then) r.then(function (v) { apply(v !== false); }).catch(function () { apply(true); });
          else apply(r !== false);
        } catch (e) { apply(true); }
      } else apply(true);
    };
    reader.readAsDataURL(f);
  };

  w.memeSessionBlank = function () {
    w.__memeBgDataUrl = null;
    w.__memeSceneKind = "blank";
    try {
      if (typeof w.memeDraw === "function") w.memeDraw();
    } catch (e) {}
    status("Blank solid background");
  };

  /* ---------- Barakah one-tap ---------- */
  w.memeBarakahPack = function () {
    var full = $("meme-full-surprise");
    if (full) full.click();
    else {
      var v = $("meme-surprise-verse-only");
      var s = $("meme-surprise-bg");
      if (v) v.click();
      if (s) setTimeout(function () { s.click(); }, 200);
    }
    setTimeout(function () {
      try { w.memeSpeakCard(); } catch (e) {}
    }, 600);
    status("✨ Barakah pack · verse + scene + hear");
  };

  /* ---------- Wire UI once DOM ready ---------- */
  function wire() {
    d.querySelectorAll("[data-callig]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        w.memeSetCalligraphy(btn.getAttribute("data-callig"));
      });
    });
    var hear = $("meme-hear-btn");
    if (hear) hear.addEventListener("click", function () { w.memeSpeakCard(); });
    var barakah = $("meme-barakah-btn");
    if (barakah) barakah.addEventListener("click", function () { w.memeBarakahPack(); });
    ["morning", "night", "salam"].forEach(function (k) {
      var b = $("meme-greet-" + k);
      if (b) b.addEventListener("click", function () { w.memeUrduGreeting(k); });
    });
    var up = $("meme-session-file");
    if (up) up.addEventListener("change", w.memeSessionOnUpload);
    var blank = $("meme-session-blank");
    if (blank) blank.addEventListener("click", w.memeSessionBlank);
    var refl = $("meme-session-reflect-btn");
    if (refl) refl.addEventListener("click", w.memeSendReflectionToCanvas);
    /* warm voices */
    try { if (w.speechSynthesis) w.speechSynthesis.getVoices(); } catch (e) {}
    status("Session enrich ready · calligraphy · hear · greetings · upload");
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", wire);
  else setTimeout(wire, 50);
})(window, document);
