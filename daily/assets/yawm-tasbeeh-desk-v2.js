/*! yawm-tasbeeh-desk-v2 · presence-first counter
 * Inspired by public patterns (presets, haptics, cycles, large tap) — original Clarity code
 * Educational only — not a fatwa · on-device only
 * Seal: YAWM-TASBEEH-ENRICH-20261224
 */
(function (w, d) {
  "use strict";
  if (w.__YAWM_TASBEEH_V2__ === "20261224") return;
  w.__YAWM_TASBEEH_V2__ = "20261224";

  var KEY = "yawm_tasbeeh_v2";
  var PHRASES = [
    { id: "subhan", ar: "سُبْحَانَ اللَّهِ", en: "Glory be to Allah", target: 33 },
    { id: "hamd", ar: "الْحَمْدُ لِلَّهِ", en: "All praise is for Allah", target: 33 },
    { id: "akbar", ar: "اللَّهُ أَكْبَرُ", en: "Allah is the Greatest", target: 34 },
    { id: "tahlil", ar: "لَا إِلَهَ إِلَّا اللَّهُ", en: "There is no god but Allah", target: 100 },
    { id: "istighfar", ar: "أَسْتَغْفِرُ اللَّهَ", en: "I seek Allah's forgiveness", target: 100 },
    { id: "salawat", ar: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ", en: "O Allah, send blessings upon Muhammad", target: 10 }
  ];

  var state = {
    phrase: "subhan",
    n: 0,
    t: 33,
    cycles: 0,
    today: 0,
    todayKey: "",
    autoAdvance: false,
    vibrate: true
  };

  function todayStr() {
    var d0 = new Date();
    return d0.getFullYear() + "-" + (d0.getMonth() + 1) + "-" + d0.getDate();
  }

  function load() {
    try {
      var o = JSON.parse(localStorage.getItem(KEY) || "{}");
      Object.assign(state, o);
    } catch (e) {}
    var tk = todayStr();
    if (state.todayKey !== tk) {
      state.today = 0;
      state.todayKey = tk;
    }
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }

  function phrase() {
    for (var i = 0; i < PHRASES.length; i++) {
      if (PHRASES[i].id === state.phrase) return PHRASES[i];
    }
    return PHRASES[0];
  }

  function buzz(pattern) {
    if (!state.vibrate) return;
    try {
      if (navigator.vibrate) navigator.vibrate(pattern || 12);
    } catch (e) {}
  }

  function setRing() {
    var ring = d.getElementById("tb-ring-progress");
    if (!ring) return;
    var r = 54;
    var c = 2 * Math.PI * r;
    var t = Math.max(1, Number(state.t) || 33);
    var p = Math.min(1, state.n / t);
    ring.style.strokeDasharray = String(c);
    ring.style.strokeDashoffset = String(c * (1 - p));
  }

  function paint() {
    var p = phrase();
    var el;
    if ((el = d.getElementById("tb-count"))) el.textContent = String(state.n);
    if ((el = d.getElementById("tb-target"))) el.textContent = String(state.t);
    if ((el = d.getElementById("tb-cycles"))) el.textContent = String(state.cycles);
    if ((el = d.getElementById("tb-today"))) el.textContent = String(state.today);
    if ((el = d.getElementById("tb-ar"))) {
      el.textContent = p.ar;
      el.dir = "rtl";
      el.lang = "ar";
    }
    if ((el = d.getElementById("tb-en"))) el.textContent = p.en;
    d.querySelectorAll("[data-tb-phrase]").forEach(function (b) {
      var on = b.getAttribute("data-tb-phrase") === state.phrase;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    d.querySelectorAll("[data-tb-target]").forEach(function (b) {
      var on = Number(b.getAttribute("data-tb-target")) === Number(state.t);
      b.classList.toggle("is-on", on);
    });
    var aa = d.getElementById("tb-auto");
    if (aa) aa.checked = !!state.autoAdvance;
    var vb = d.getElementById("tb-vibrate");
    if (vb) vb.checked = state.vibrate !== false;
    setRing();
    save();
  }

  function nextPhraseAfterSalahSet() {
    /* 33 Subhan → 33 Hamd → 34 Akbar classic post-ṣalāh outline */
    var order = ["subhan", "hamd", "akbar"];
    var i = order.indexOf(state.phrase);
    if (i >= 0 && i < order.length - 1) {
      state.phrase = order[i + 1];
      state.t = phrase().target;
      state.n = 0;
      return;
    }
    if (i === order.length - 1) {
      state.phrase = "subhan";
      state.t = 33;
      state.n = 0;
    }
  }

  function inc() {
    state.n += 1;
    state.today += 1;
    buzz(10);
    if (state.n >= state.t) {
      state.cycles += 1;
      buzz([18, 40, 18, 40, 18]);
      if (state.autoAdvance) nextPhraseAfterSalahSet();
      else state.n = state.t; /* hold at target until reset or next phrase */
    }
    paint();
  }

  function reset() {
    state.n = 0;
    paint();
  }

  function setPhrase(id) {
    state.phrase = id;
    var p = phrase();
    state.t = p.target;
    state.n = 0;
    paint();
  }

  function setTarget(n) {
    state.t = Number(n) || 33;
    state.n = 0;
    paint();
  }

  function wire() {
    var root = d.getElementById("yawm-tasbeeh-desk");
    if (!root || root.getAttribute("data-tb-wired") === "1") return;
    root.setAttribute("data-tb-wired", "1");

    root.addEventListener("click", function (ev) {
      var t = ev.target;
      if (!t || !t.closest) return;
      if (t.closest("#tb-pad") || t.closest("#tb-inc")) {
        try { ev.preventDefault(); } catch (e) {}
        inc();
        return;
      }
      if (t.closest("#tb-reset")) {
        try { ev.preventDefault(); } catch (e) {}
        reset();
        return;
      }
      var ph = t.closest("[data-tb-phrase]");
      if (ph) {
        try { ev.preventDefault(); } catch (e) {}
        setPhrase(ph.getAttribute("data-tb-phrase"));
        return;
      }
      var tg = t.closest("[data-tb-target]");
      if (tg) {
        try { ev.preventDefault(); } catch (e) {}
        setTarget(tg.getAttribute("data-tb-target"));
      }
    }, true);

    var pad = d.getElementById("tb-pad");
    if (pad) {
      pad.addEventListener("keydown", function (ev) {
        if (ev.key === " " || ev.key === "Enter") {
          ev.preventDefault();
          inc();
        }
      });
    }

    var aa = d.getElementById("tb-auto");
    if (aa) aa.addEventListener("change", function () {
      state.autoAdvance = !!aa.checked;
      save();
    });
    var vb = d.getElementById("tb-vibrate");
    if (vb) vb.addEventListener("change", function () {
      state.vibrate = !!vb.checked;
      save();
    });

    paint();
  }

  load();
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", wire);
  else wire();

  w.YawmTasbeeh = { inc: inc, reset: reset, paint: paint, seal: "YAWM-TASBEEH-ENRICH-20261224" };
})(window, document);
