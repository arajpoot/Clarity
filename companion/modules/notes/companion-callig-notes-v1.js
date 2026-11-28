/*! companion-callig-notes-v1.js · Notes calligraphy full module
 * Glyph-guided pad · 28 letters + forms · Notes tab only
 * Educational only — not a fatwa · Version 20261128CALLIG
 */
(function (w, d) {
  "use strict";
  if (w.__COMPANION_CALLIG_NOTES_V1__) return;
  w.__COMPANION_CALLIG_NOTES_V1__ = true;

  var GLYPHS = [
    { ch: "ا", name: "Alif", tip: "Vertical stroke · start from the top · no dots" },
    { ch: "ب", name: "Bāʾ", tip: "Baseline bowl · one dot below" },
    { ch: "ت", name: "Tāʾ", tip: "Like bāʾ · two dots above" },
    { ch: "ث", name: "Thāʾ", tip: "Like bāʾ · three dots above" },
    { ch: "ج", name: "Jīm", tip: "Curve under the line · one dot inside" },
    { ch: "ح", name: "Ḥāʾ", tip: "Open throat · same body as jīm · no dot" },
    { ch: "خ", name: "Khāʾ", tip: "Like ḥāʾ · one dot above" },
    { ch: "د", name: "Dāl", tip: "Short right-leaning stroke · no dots" },
    { ch: "ذ", name: "Dhāl", tip: "Like dāl · one dot above" },
    { ch: "ر", name: "Rāʾ", tip: "Small curve · sits on the line" },
    { ch: "ز", name: "Zāy", tip: "Like rāʾ · one dot above" },
    { ch: "س", name: "Sīn", tip: "Three teeth · smooth baseline finish" },
    { ch: "ش", name: "Shīn", tip: "Like sīn · three dots above" },
    { ch: "ص", name: "Ṣād", tip: "Wide loop · emphatic · full mouth" },
    { ch: "ض", name: "Ḍād", tip: "Like ṣād · one dot above" },
    { ch: "ط", name: "Ṭāʾ", tip: "Loop with upright · emphatic" },
    { ch: "ظ", name: "Ẓāʾ", tip: "Like ṭāʾ · one dot above" },
    { ch: "ع", name: "ʿAyn", tip: "Two-part body · open throat" },
    { ch: "غ", name: "Ghayn", tip: "Like ʿayn · one dot above" },
    { ch: "ف", name: "Fāʾ", tip: "Small loop · one dot above" },
    { ch: "ق", name: "Qāf", tip: "Deeper loop · two dots above" },
    { ch: "ك", name: "Kāf", tip: "Angle + upright · watch the top mark" },
    { ch: "ل", name: "Lām", tip: "Tall stem · baseline curve" },
    { ch: "م", name: "Mīm", tip: "Closed loop on the line" },
    { ch: "ن", name: "Nūn", tip: "Open bowl · one dot above" },
    { ch: "ه", name: "Hāʾ", tip: "Closed small form · medial needs care" },
    { ch: "و", name: "Wāw", tip: "Loop then tail · from the lips" },
    { ch: "ي", name: "Yāʾ", tip: "Bowl · two dots below" },
    { ch: "لا", name: "Lām-Alif", tip: "Joined form · one continuous motion" },
    { ch: "ة", name: "Tāʾ marbūṭah", tip: "Hāʾ body · two dots above" },
    { ch: "ء", name: "Hamzah", tip: "Keep small · seat changes with vowels" },
    { ch: "آ", name: "Alif maddah", tip: "Alif with madd mark · longer voice" },
    { ch: "بِسْمِ", name: "Basmala start", tip: "Practice joined بسم · slow and steady" },
    { ch: "اللّه", name: "Lafẓat al-Jalālah", tip: "With reverence · clear lām · no haste" }
  ];

  var state = {
    idx: 0,
    script: "naskh",
    ink: "#e8d5a3",
    size: 6,
    guide: true,
    strokes: [],
    drawing: false
  };

  function qs(sel, root) {
    try {
      return (root || d).querySelector(sel);
    } catch (e) {
      return null;
    }
  }

  function isNotes() {
    var btn =
      qs('#clarity-door-rail [data-rail-tab="notes"].is-active') ||
      qs('.cs-door [data-rail-tab="notes"].is-active');
    return !!btn;
  }

  function fontCss() {
    var px = Math.round(120 * (state.script === "kufi" ? 0.9 : 1));
    if (state.script === "kufi") return "700 " + px + "px 'Reem Kufi', Tahoma, sans-serif";
    if (state.script === "ruqaa") return "700 " + px + "px 'Aref Ruqaa', Amiri, serif";
    return "700 " + px + "px Amiri, 'Scheherazade New', 'Noto Naskh Arabic', serif";
  }

  function mount() {
    var existing = qs("#cn-callig-notes");
    if (existing) return existing;
    var host = d.createElement("section");
    host.id = "cn-callig-notes";
    host.setAttribute("data-cs-module", "callig-notes");
    host.setAttribute("aria-label", "Calligraphy practice");
    var m = qs("#cs-mount");
    if (!m) return null;
    m.appendChild(host);
    return host;
  }

  function hide() {
    var el = qs("#cn-callig-notes");
    if (el) {
      el.setAttribute("hidden", "");
      el.style.display = "none";
    }
  }

  function show(el) {
    if (!el) return;
    el.removeAttribute("hidden");
    el.style.display = "";
  }

  function glyph() {
    return GLYPHS[state.idx] || GLYPHS[0];
  }

  function redraw() {
    var c = qs("#cn-callig-canvas");
    if (!c) return;
    var ctx = c.getContext("2d");
    if (!ctx) return;
    if (!c.width || !c.height) fitCanvas(c);
    var w = c.width;
    var h = c.height;
    ctx.clearRect(0, 0, w, h);
    /* night paper */
    ctx.fillStyle = "#0c1814";
    ctx.fillRect(0, 0, w, h);
    /* rules */
    ctx.strokeStyle = "rgba(224,195,106,0.12)";
    ctx.lineWidth = 1;
    for (var y = 40; y < h; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    ctx.strokeStyle = "rgba(224,195,106,0.45)";
    ctx.beginPath();
    ctx.moveTo(0, h / 2);
    ctx.lineTo(w, h / 2);
    ctx.stroke();
    var g = glyph();
    if (state.guide) {
      ctx.save();
      ctx.font = fontCss();
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.direction = "rtl";
      ctx.lineJoin = "round";
      ctx.lineWidth = Math.max(2, h * 0.012);
      ctx.strokeStyle = "rgba(30,125,94,0.55)";
      ctx.strokeText(g.ch, w / 2, h / 2);
      ctx.fillStyle = "rgba(30,125,94,0.28)";
      ctx.fillText(g.ch, w / 2, h / 2);
      ctx.restore();
    }
    state.strokes.forEach(function (st) {
      if (!st.pts || st.pts.length < 2) return;
      ctx.beginPath();
      ctx.strokeStyle = st.ink || state.ink;
      ctx.lineWidth = st.size || state.size;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.moveTo(st.pts[0].x, st.pts[0].y);
      for (var i = 1; i < st.pts.length; i++) ctx.lineTo(st.pts[i].x, st.pts[i].y);
      ctx.stroke();
    });
  }

  function fitCanvas(c) {
    if (!c) return;
    var rect = c.getBoundingClientRect();
    var dpr = Math.min(w.devicePixelRatio || 1, 2);
    var cssW = Math.max(1, Math.floor(rect.width));
    var cssH = Math.max(1, Math.floor(rect.width * 0.48));
    if (cssW < 2) {
      cssW = 900;
      cssH = 420;
    }
    var bw = Math.floor(cssW * dpr);
    var bh = Math.floor(cssH * dpr);
    if (c.width !== bw || c.height !== bh) {
      c.width = bw;
      c.height = bh;
    }
    c.style.width = cssW + "px";
    c.style.height = cssH + "px";
    state._dpr = dpr;
    state._cssW = cssW;
    state._cssH = cssH;
  }

  function pos(ev, c) {
    var r = c.getBoundingClientRect();
    var clientX = ev.clientX;
    var clientY = ev.clientY;
    if ((clientX == null || clientY == null) && ev.touches && ev.touches[0]) {
      clientX = ev.touches[0].clientX;
      clientY = ev.touches[0].clientY;
    }
    if ((clientX == null || clientY == null) && ev.changedTouches && ev.changedTouches[0]) {
      clientX = ev.changedTouches[0].clientX;
      clientY = ev.changedTouches[0].clientY;
    }
    if (clientX == null || clientY == null || !isFinite(clientX) || !isFinite(clientY)) {
      return null;
    }
    var x = ((clientX - r.left) / Math.max(1, r.width)) * c.width;
    var y = ((clientY - r.top) / Math.max(1, r.height)) * c.height;
    if (!isFinite(x) || !isFinite(y)) return null;
    x = Math.max(0, Math.min(c.width, x));
    y = Math.max(0, Math.min(c.height, y));
    return { x: x, y: y };
  }

  function bindCanvas(c) {
    if (!c) return;
    if (c.getAttribute("data-cn-bound") === "1") return;
    c.setAttribute("data-cn-bound", "1");
    fitCanvas(c);
    var activeId = null;

    function start(ev) {
      if (ev.pointerType === "mouse" && ev.button !== 0) return;
      try {
        ev.preventDefault();
      } catch (e) {}
      fitCanvas(c);
      var p = pos(ev, c);
      if (!p) return;
      state.drawing = true;
      activeId = ev.pointerId != null ? ev.pointerId : "touch";
      try {
        if (ev.pointerId != null && c.setPointerCapture) c.setPointerCapture(ev.pointerId);
      } catch (e2) {}
      state.strokes.push({ pts: [p], ink: state.ink, size: state.size * (state._dpr || 1) });
      redraw();
    }

    function move(ev) {
      if (!state.drawing) return;
      if (activeId != null && ev.pointerId != null && ev.pointerId !== activeId) return;
      try {
        ev.preventDefault();
      } catch (e) {}
      var p = pos(ev, c);
      if (!p) return;
      var st = state.strokes[state.strokes.length - 1];
      if (!st) return;
      var last = st.pts[st.pts.length - 1];
      if (last && Math.abs(last.x - p.x) < 0.5 && Math.abs(last.y - p.y) < 0.5) return;
      st.pts.push(p);
      redraw();
    }

    function end(ev) {
      if (activeId != null && ev && ev.pointerId != null && ev.pointerId !== activeId) return;
      state.drawing = false;
      activeId = null;
      try {
        if (ev && ev.pointerId != null && c.releasePointerCapture) c.releasePointerCapture(ev.pointerId);
      } catch (e) {}
    }

    c.addEventListener("pointerdown", start);
    c.addEventListener("pointermove", move);
    c.addEventListener("pointerup", end);
    c.addEventListener("pointercancel", end);
    /* no parallel touch handlers — pointer events cover mobile and avoid double strokes */
  }

  function render() {
    if (!isNotes()) {
      hide();
      return;
    }
    var host = mount();
    if (!host) return;
    show(host);
    var g = glyph();
    var chips = GLYPHS.map(function (x, i) {
      return (
        '<button type="button" class="cn-gchip' +
        (i === state.idx ? " on" : "") +
        '" data-i="' +
        i +
        '">' +
        x.ch +
        "</button>"
      );
    }).join("");

    host.innerHTML =
      '<div class="cn-callig-head">' +
      "<div>" +
      '<h2 class="cn-callig-title">Calligraphy · glyph guide</h2>' +
      '<p class="cn-callig-sub">Trace the ghost letter · one form · slow hand</p>' +
      "</div>" +
      '<span class="cn-callig-badge">' +
      (state.script.toUpperCase()) +
      (state.guide ? " · GUIDE ON" : " · GUIDE OFF") +
      "</span></div>" +
      '<div class="cn-callig-meta">' +
      '<span class="cn-callig-glyph" lang="ar" dir="rtl">' +
      g.ch +
      "</span>" +
      "<div><strong>" +
      g.name +
      '</strong><p class="cn-callig-tip">' +
      g.tip +
      "</p></div></div>" +
      '<div class="cn-callig-toolbar">' +
      '<label>Script <select id="cn-callig-script">' +
      '<option value="naskh"' +
      (state.script === "naskh" ? " selected" : "") +
      ">Naskh</option>" +
      '<option value="ruqaa"' +
      (state.script === "ruqaa" ? " selected" : "") +
      ">Ruqʿah</option>" +
      '<option value="kufi"' +
      (state.script === "kufi" ? " selected" : "") +
      ">Kūfī</option>" +
      "</select></label>" +
      '<label>Ink <input id="cn-callig-ink" type="color" value="' +
      state.ink +
      '"/></label>' +
      '<label>Size <input id="cn-callig-size" type="range" min="2" max="18" value="' +
      state.size +
      '"/></label>' +
      '<label class="cn-callig-check"><input id="cn-callig-guide" type="checkbox"' +
      (state.guide ? " checked" : "") +
      "/> Guide</label>" +
      '<button type="button" class="cn-callig-btn" id="cn-callig-clear">Clear</button>' +
      '<button type="button" class="cn-callig-btn" id="cn-callig-undo">Undo</button>' +
      '<button type="button" class="cn-callig-btn primary" id="cn-callig-next">Next letter</button>' +
      "</div>" +
      '<canvas id="cn-callig-canvas" width="900" height="420" aria-label="Practice pad"></canvas>' +
      '<div class="cn-callig-row" role="listbox" aria-label="Letters">' +
      chips +
      "</div>" +
      '<p class="cn-callig-foot">Educational practice only — not a fatwa · guide is a memory aid · learn with a teacher for real proportions</p>';

    var canvas = qs("#cn-callig-canvas", host);
    if (canvas) { fitCanvas(canvas); bindCanvas(canvas); }
    redraw();

    qs("#cn-callig-script", host).onchange = function () {
      state.script = this.value;
      state.strokes = [];
      render();
    };
    qs("#cn-callig-ink", host).oninput = function () {
      state.ink = this.value;
    };
    qs("#cn-callig-size", host).oninput = function () {
      state.size = parseInt(this.value, 10) || 6;
    };
    qs("#cn-callig-guide", host).onchange = function () {
      state.guide = !!this.checked;
      redraw();
      render();
    };
    qs("#cn-callig-clear", host).onclick = function () {
      state.strokes = [];
      redraw();
    };
    qs("#cn-callig-undo", host).onclick = function () {
      state.strokes.pop();
      redraw();
    };
    qs("#cn-callig-next", host).onclick = function () {
      state.idx = (state.idx + 1) % GLYPHS.length;
      state.strokes = [];
      render();
    };
    host.querySelectorAll(".cn-gchip").forEach(function (btn) {
      btn.onclick = function () {
        state.idx = parseInt(btn.getAttribute("data-i"), 10) || 0;
        state.strokes = [];
        render();
      };
    });
  }

  function onTab() {
    setTimeout(render, 50);
    setTimeout(render, 350);
  }

  d.addEventListener("clarity:tab-mounted", onTab);
  w.addEventListener("clarity:tab-mounted", onTab);
  d.addEventListener(
    "click",
    function (ev) {
      var t = ev.target && ev.target.closest && ev.target.closest("[data-rail-tab]");
      if (!t) return;
      if ((t.getAttribute("data-rail-tab") || "") === "notes") onTab();
      else hide();
    },
    true
  );

  function boot() {
    if (isNotes()) render();
    else hide();
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", function () { setTimeout(boot, 200); });
  else setTimeout(boot, 200);
  w.addEventListener("load", function () { setTimeout(boot, 600); });

  w.CompanionCalligNotes = { render: render, version: "20261128CALLIG2" };
})(window, document);
