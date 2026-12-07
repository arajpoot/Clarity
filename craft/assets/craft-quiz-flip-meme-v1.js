/*! craft-quiz-flip-meme-v1 · Make Flip Card from current Sharia IQ card
 * Educational only — not a fatwa · Craft/quiz only
 */
(function (w, d) {
  "use strict";
  if (w.__CRAFT_QUIZ_FLIP_MEME_V1__) return;
  w.__CRAFT_QUIZ_FLIP_MEME_V1__ = true;

  function $(id) { return d.getElementById(id); }

  function currentCard() {
    var api = w.ClarityShariaIQ;
    if (!api || !api.BANKS) return null;
    /* try to read from DOM stage title / fall back to bank first card */
    var stage = $("siq-stage");
    var bankId = null;
    var on = d.querySelector(".siq-bank.on");
    if (on) bankId = on.getAttribute("data-bank");
    if (!bankId) bankId = "taharah";
    var bank = api.BANKS[bankId];
    if (!bank || !bank.cards || !bank.cards.length) return null;
    /* parse card index from "Card x / y" if present */
    var idx = 0;
    if (stage) {
      var m = String(stage.textContent || "").match(/Card\s+(\d+)\s*\/\s*(\d+)/i);
      if (m) idx = Math.max(0, parseInt(m[1], 10) - 1);
    }
    if (idx >= bank.cards.length) idx = 0;
    return { card: bank.cards[idx], bankId: bankId, index: idx };
  }

  function status(msg) {
    var el = $("siq-flip-status");
    if (el) el.textContent = msg || "";
  }

  function ensureUI() {
    if ($("siq-flip-panel")) return;
    var studio = d.querySelector('section[aria-label="Studio"]') || $("siq-stage");
    if (!studio) return;
    var panel = d.createElement("div");
    panel.id = "siq-flip-panel";
    panel.className = "siq-flip-panel";
    panel.innerHTML =
      '<h3 class="siq-subhead">Flip flash card · Quiz → Meme</h3>' +
      '<p class="panel-note">Front = question + choices · Back = answer + teach + reference. Sizes match Meme Studio · educational only — not a fatwa.</p>' +
      '<div class="siq-flip-actions">' +
      '<button type="button" class="btn primary" id="siq-flip-make">🃏 Make flip card</button>' +
      '<button type="button" class="btn" id="siq-flip-toggle">Flip face</button>' +
      '<button type="button" class="btn" id="siq-flip-scene">Next scene</button>' +
      '<button type="button" class="btn" id="siq-flip-bg">Fetch Islamic BG</button>' +
      '<button type="button" class="btn" id="siq-flip-export-front">PNG front</button>' +
      '<button type="button" class="btn" id="siq-flip-export-back">PNG back</button>' +
      '<button type="button" class="btn" id="siq-flip-share-x">Share on X</button>' +
      '<button type="button" class="btn" id="siq-flip-copy-line">Copy tease line</button>' +
      '<a class="btn" id="siq-flip-open-meme" href="/craft/meme/?flip=1">Open in Meme Studio</a>' +
      "</div>" +
      '<div class="siq-flip-size" role="group" aria-label="Canvas size">' +
      '<span class="panel-note">Size</span> ' +
      '<button type="button" class="btn siq-flip-ratio on" data-flip-ratio="4:5">4:5</button>' +
      '<button type="button" class="btn siq-flip-ratio" data-flip-ratio="1:1">1:1</button>' +
      '<button type="button" class="btn siq-flip-ratio" data-flip-ratio="9:16">9:16</button>' +
      '<button type="button" class="btn siq-flip-ratio" data-flip-ratio="16:9">16:9</button>' +
      '<button type="button" class="btn siq-flip-ratio" data-flip-ratio="2:3">2:3</button>' +
      '<button type="button" class="btn siq-flip-ratio" data-flip-ratio="3:2">3:2</button>' +
      '<button type="button" class="btn siq-flip-ratio" data-flip-ratio="3:4">3:4</button>' +
      '<button type="button" class="btn siq-flip-ratio" data-flip-ratio="4:3">4:3</button>' +
      '<button type="button" class="btn siq-flip-ratio" data-flip-ratio="twitter">X wide</button>' +
      "</div>" +
      '<div class="siq-flip-size" role="group" aria-label="Text size">' +
      '<span class="panel-note">Text</span> ' +
      '<button type="button" class="btn siq-flip-ts" data-flip-ts="0.85">S</button>' +
      '<button type="button" class="btn siq-flip-ts on" data-flip-ts="1">M</button>' +
      '<button type="button" class="btn siq-flip-ts" data-flip-ts="1.2">L</button>' +
      '<button type="button" class="btn siq-flip-ts" data-flip-ts="1.4">XL</button>' +
      "</div>" +
      '<p class="panel-note" id="siq-flip-status" aria-live="polite">Flip idle</p>' +
      '<div class="siq-flip-preview-wrap"><canvas id="siq-flip-canvas" width="1080" height="1350"></canvas></div>';
    if (studio.id === "siq-stage") studio.parentNode.appendChild(panel);
    else studio.appendChild(panel);

    $("siq-flip-make").onclick = make;
    $("siq-flip-toggle").onclick = toggle;
    $("siq-flip-scene").onclick = nextScene;
    $("siq-flip-bg").onclick = fetchBg;
    $("siq-flip-export-front").onclick = function () { exportSide("front"); };
    $("siq-flip-export-back").onclick = function () { exportSide("back"); };
    var sx = $("siq-flip-share-x");
    if (sx) sx.onclick = shareX;
    var cl = $("siq-flip-copy-line");
    if (cl) cl.onclick = copyLine;
    panel.querySelectorAll("[data-flip-ratio]").forEach(function (b) {
      b.onclick = function () {
        state.ratio = b.getAttribute("data-flip-ratio") || "4:5";
        panel.querySelectorAll("[data-flip-ratio]").forEach(function (x) {
          x.classList.toggle("on", x === b);
        });
        paint();
        status("Size · " + state.ratio);
      };
    });
    panel.querySelectorAll("[data-flip-ts]").forEach(function (b) {
      b.onclick = function () {
        state.textScale = parseFloat(b.getAttribute("data-flip-ts")) || 1;
        panel.querySelectorAll("[data-flip-ts]").forEach(function (x) {
          x.classList.toggle("on", x === b);
        });
        paint();
        status("Text scale · " + state.textScale);
      };
    });
  }

  var state = { side: "front", sceneId: "emerald", bgImg: null, payload: null, ratio: "4:5", textScale: 1 };

  function make() {
    if (!w.ClarityFlipCard) {
      status("Flip core not loaded");
      return;
    }
    var cur = currentCard();
    if (!cur || !cur.card || !cur.card.q) {
      status("Open a teach/check card first");
      return;
    }
    state.payload = w.ClarityFlipCard.fromQuizCard(cur.card, cur.bankId, { sceneId: state.sceneId });
    w.ClarityFlipCard.save(state.payload);
    state.side = "front";
    paint();
    status("Flip card ready · " + (cur.card.title || cur.card.id) + " · not a fatwa");
  }

  function paint() {
    if (!state.payload || !w.ClarityFlipCard) return;
    var c = $("siq-flip-canvas");
    w.ClarityFlipCard.paintSide(
      state.side,
      state.payload,
      state.sceneId || state.payload.sceneId,
      state.bgImg,
      c,
      { ratio: state.ratio || "4:5", textScale: state.textScale || 1 }
    );
  }

  function toggle() {
    state.side = state.side === "front" ? "back" : "front";
    paint();
    status("Showing " + state.side);
  }

  function nextScene() {
    if (!w.ClarityFlipCard) return;
    var list = w.ClarityFlipCard.SCENES;
    var i = 0;
    for (var k = 0; k < list.length; k++) if (list[k].id === state.sceneId) i = k;
    state.sceneId = list[(i + 1) % list.length].id;
    if (state.payload) {
      state.payload.sceneId = state.sceneId;
      w.ClarityFlipCard.save(state.payload);
    }
    paint();
    status("Scene · " + state.sceneId);
  }

  function fetchBg() {
    if (!w.ClarityFlipCard) return;
    status("Fetching Islamic architecture BG…");
    w.ClarityFlipCard.loadOnlineBg(function (img) {
      state.bgImg = img;
      paint();
      status(img ? "BG loaded · educational use" : "BG fetch failed · scene wash only");
    });
  }

  function exportSide(side) {
    if (!state.payload || !w.ClarityFlipCard) {
      status("Make a flip card first");
      return;
    }
    var c = d.createElement("canvas");
    w.ClarityFlipCard.paintSide(side, state.payload, state.sceneId, state.bgImg, c, {
      ratio: state.ratio || "4:5",
      textScale: state.textScale || 1
    });
    try {
      var a = d.createElement("a");
      a.href = c.toDataURL("image/png");
      a.download = "clarity-flip-" + side + "-" + (state.payload.cardId || "card") + ".png";
      a.click();
      status("Exported " + side + " PNG · " + (state.ratio || "4:5"));
    } catch (e) {
      status("Export failed");
    }
  }

  function shareX() {
    if (!state.payload || !w.ClarityFlipCard) {
      status("Make a flip card first");
      return;
    }
    var line = w.ClarityFlipCard.shareLine(state.payload);
    var url = "https://twitter.com/intent/tweet?text=" + encodeURIComponent(line);
    try { w.open(url, "_blank", "noopener,noreferrer"); } catch (e) {}
    status("Opened X share · question only · flip link for answer");
  }

  function copyLine() {
    if (!state.payload || !w.ClarityFlipCard) {
      status("Make a flip card first");
      return;
    }
    var line = w.ClarityFlipCard.shareLine(state.payload);
    if (w.navigator && w.navigator.clipboard && w.navigator.clipboard.writeText) {
      w.navigator.clipboard.writeText(line).then(function () {
        status("Tease line copied · paste to X or desks");
      }).catch(function () { fallbackCopy(line); });
    } else fallbackCopy(line);
  }

  function fallbackCopy(line) {
    try {
      var ta = d.createElement("textarea");
      ta.value = line;
      d.body.appendChild(ta);
      ta.select();
      d.execCommand("copy");
      ta.remove();
      status("Tease line copied");
    } catch (e) {
      status("Copy failed");
    }
  }

  function boot() {
    ensureUI();
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", function () { setTimeout(boot, 250); });
  else setTimeout(boot, 250);
  w.addEventListener("load", function () { setTimeout(boot, 600); });
})(window, document);
