/*! craft-meme-flip-card-v1 · load Quiz flip payload into Meme Studio
 * Educational only — not a fatwa · Craft/meme only
 */
(function (w, d) {
  "use strict";
  if (w.__CRAFT_MEME_FLIP_CARD_V1__) return;
  w.__CRAFT_MEME_FLIP_CARD_V1__ = true;

  function $(id) { return d.getElementById(id); }

  function boot() {
    if (!w.ClarityFlipCard) return;
    var params = {};
    try {
      params = Object.fromEntries(new URLSearchParams(w.location.search));
    } catch (e) {}
    var payload = w.ClarityFlipCard.load();
    if (!payload || !payload.q) {
      if (params.flip) status("No flip payload in storage — make one in Sharia IQ first");
      return;
    }
    injectUI(payload);
    if (params.flip === "1") paint("front", payload);
  }

  function status(msg) {
    var el = $("meme-flip-status") || $("meme-export-status") || $("meme-source-status");
    if (el) el.textContent = msg || "";
  }

  var state = { side: "front", sceneId: null, bgImg: null, payload: null, ratio: "4:5", textScale: 1 };

  function injectUI(payload) {
    if ($("meme-flip-dock")) return;
    var host =
      $("meme-canvas-section") ||
      $("mr-root") ||
      d.querySelector(".craft-main") ||
      d.body;
    var dock = d.createElement("section");
    dock.id = "meme-flip-dock";
    dock.className = "meme-flip-dock tj-glass";
    dock.innerHTML =
      "<h3>Quiz flip card mode</h3>" +
      '<p class="panel-note">Loaded from Sharia IQ · front MCQ / back teach+ref · educational only — not a fatwa.</p>' +
      '<div class="meme-flip-actions">' +
      '<button type="button" class="btn primary" id="meme-flip-front">Front</button>' +
      '<button type="button" class="btn" id="meme-flip-back">Back</button>' +
      '<button type="button" class="btn" id="meme-flip-scene">Scene</button>' +
      '<button type="button" class="btn" id="meme-flip-bg">Islamic BG</button>' +
      '<button type="button" class="btn" id="meme-flip-png">Download PNG</button>' +
      '<button type="button" class="btn" id="meme-flip-share-x">Share on X</button>' +
      "</div>" +
      '<div class="siq-flip-size" role="group" aria-label="Canvas size">' +
      '<button type="button" class="btn siq-flip-ratio on" data-flip-ratio="4:5">4:5</button>' +
      '<button type="button" class="btn siq-flip-ratio" data-flip-ratio="1:1">1:1</button>' +
      '<button type="button" class="btn siq-flip-ratio" data-flip-ratio="9:16">9:16</button>' +
      '<button type="button" class="btn siq-flip-ratio" data-flip-ratio="16:9">16:9</button>' +
      '<button type="button" class="btn siq-flip-ratio" data-flip-ratio="2:3">2:3</button>' +
      '<button type="button" class="btn siq-flip-ratio" data-flip-ratio="3:2">3:2</button>' +
      '<button type="button" class="btn siq-flip-ratio" data-flip-ratio="twitter">X wide</button>' +
      "</div>" +
      '<div class="siq-flip-size" role="group" aria-label="Text size">' +
      '<button type="button" class="btn siq-flip-ts" data-flip-ts="0.85">S</button>' +
      '<button type="button" class="btn siq-flip-ts on" data-flip-ts="1">M</button>' +
      '<button type="button" class="btn siq-flip-ts" data-flip-ts="1.25">L</button>' +
      "</div>" +
      '<p class="panel-note" id="meme-flip-status"></p>' +
      '<canvas id="meme-flip-canvas" width="1080" height="1350" style="width:100%;max-width:420px;height:auto;border-radius:12px;display:block;margin:.5rem auto"></canvas>';
    host.insertBefore(dock, host.firstChild);
    state.payload = payload;
    state.sceneId = payload.sceneId || "emerald";
    $("meme-flip-front").onclick = function () { paint("front", payload); };
    $("meme-flip-back").onclick = function () { paint("back", payload); };
    $("meme-flip-scene").onclick = function () {
      var list = w.ClarityFlipCard.SCENES;
      var i = 0;
      for (var k = 0; k < list.length; k++) if (list[k].id === state.sceneId) i = k;
      state.sceneId = list[(i + 1) % list.length].id;
      payload.sceneId = state.sceneId;
      w.ClarityFlipCard.save(payload);
      paint(state.side, payload);
    };
    $("meme-flip-bg").onclick = function () {
      status("Fetching BG…");
      w.ClarityFlipCard.loadOnlineBg(function (img) {
        state.bgImg = img;
        paint(state.side, payload);
        status(img ? "BG on" : "BG failed");
      });
    };
    $("meme-flip-png").onclick = function () {
      var c = $("meme-flip-canvas");
      try {
        var a = d.createElement("a");
        a.href = c.toDataURL("image/png");
        a.download = "clarity-flip-" + state.side + ".png";
        a.click();
        status("PNG downloaded");
      } catch (e) {
        status("Export failed");
      }
    };
    var sx = $("meme-flip-share-x");
    if (sx) sx.onclick = function () {
      var line = w.ClarityFlipCard.shareLine(payload);
      w.open("https://twitter.com/intent/tweet?text=" + encodeURIComponent(line), "_blank", "noopener,noreferrer");
      status("X share · question tease only");
    };
    dock.querySelectorAll("[data-flip-ratio]").forEach(function (b) {
      b.onclick = function () {
        state.ratio = b.getAttribute("data-flip-ratio") || "4:5";
        dock.querySelectorAll("[data-flip-ratio]").forEach(function (x) { x.classList.toggle("on", x === b); });
        paint(state.side, payload);
      };
    });
    dock.querySelectorAll("[data-flip-ts]").forEach(function (b) {
      b.onclick = function () {
        state.textScale = parseFloat(b.getAttribute("data-flip-ts")) || 1;
        dock.querySelectorAll("[data-flip-ts]").forEach(function (x) { x.classList.toggle("on", x === b); });
        paint(state.side, payload);
      };
    });
    status("Flip payload · " + (payload.title || payload.cardId || "card"));
  }

  function paint(side, payload) {
    state.side = side;
    var c = $("meme-flip-canvas");
    if (!c || !w.ClarityFlipCard) return;
    var opts = { ratio: state.ratio || "4:5", textScale: state.textScale || 1 };
    w.ClarityFlipCard.paintSide(side, payload, state.sceneId, state.bgImg, c, opts);
    var main = $("meme-canvas");
    if (main) {
      try {
        w.ClarityFlipCard.paintSide(side, payload, state.sceneId, state.bgImg, main, opts);
      } catch (e) {}
    }
    status("Showing " + side + " · educational only — not a fatwa");
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", function () { setTimeout(boot, 300); });
  else setTimeout(boot, 300);
  w.addEventListener("load", function () { setTimeout(boot, 700); });
})(window, document);
