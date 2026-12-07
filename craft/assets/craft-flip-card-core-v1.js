/*! craft-flip-card-core-v1 · Quiz ↔ Meme flip flash cards
 * Front: question + MCQ · Back: answer + teach + ref
 * Islamic frames, topography borders, scene washes · educational only — not a fatwa
 */
(function (w, d) {
  "use strict";
  if (w.__CRAFT_FLIP_CARD_CORE_V1__) return;
  w.__CRAFT_FLIP_CARD_CORE_V1__ = true;

  var STORE = "clarity.craft.flipCard.v1";

  var SCENES = [
    { id: "night-dome", label: "Night dome", top: "#0b1a24", bot: "#12352a", accent: "#c9a227" },
    { id: "parchment", label: "Parchment", top: "#e8dcc0", bot: "#c4b48a", accent: "#5c4030", dark: false },
    { id: "emerald", label: "Emerald mihrab", top: "#0d3b2e", bot: "#1e7d5e", accent: "#e8c76b" },
    { id: "indigo-night", label: "Indigo night", top: "#1a1440", bot: "#2a2060", accent: "#d4af37" },
    { id: "sand-fort", label: "Sand fort", top: "#3d2b1f", bot: "#6b4f3a", accent: "#e6c89a" },
    { id: "olive-garden", label: "Olive garden", top: "#1c2a18", bot: "#3d5c34", accent: "#c9a227" },
    { id: "rose-rawda", label: "Rose rawda", top: "#2a1520", bot: "#5a2a3a", accent: "#e8b4c0" },
    { id: "ocean-and", label: "Ocean andalus", top: "#0a2a32", bot: "#1a5a5e", accent: "#7ec8c8" }
  ];

  var RATIOS = {
    "4:5": { w: 1080, h: 1350, label: "4:5 post" },
    "1:1": { w: 1080, h: 1080, label: "1:1 square" },
    "9:16": { w: 1080, h: 1920, label: "9:16 story" },
    "16:9": { w: 1920, h: 1080, label: "16:9 wide" },
    "2:3": { w: 1080, h: 1620, label: "2:3 portrait" },
    "3:2": { w: 1620, h: 1080, label: "3:2 landscape" },
    "4:3": { w: 1440, h: 1080, label: "4:3 landscape" },
    "3:4": { w: 1080, h: 1440, label: "3:4 portrait" },
    "twitter": { w: 1200, h: 675, label: "X / Twitter wide" }
  };

  var ONLINE_BG = [
    "https://images.unsplash.com/photo-1564769625905-50e93615e769?w=1200&q=80",
    "https://images.unsplash.com/photo-1580418827493-f2b22c0dc76a?w=1200&q=80",
    "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?w=1200&q=80",
    "https://images.unsplash.com/photo-1519817650390-64a83db04b5e?w=1200&q=80",
    "https://images.unsplash.com/photo-1542816417-0983c9c9ad53?w=1200&q=80"
  ];

  function savePayload(payload) {
    try {
      localStorage.setItem(STORE, JSON.stringify(payload));
    } catch (e) {}
    w.__FLIP_CARD_PAYLOAD__ = payload;
  }
  function loadPayload() {
    if (w.__FLIP_CARD_PAYLOAD__) return w.__FLIP_CARD_PAYLOAD__;
    try {
      return JSON.parse(localStorage.getItem(STORE) || "null");
    } catch (e) {
      return null;
    }
  }

  function pickScene(id) {
    for (var i = 0; i < SCENES.length; i++) if (SCENES[i].id === id) return SCENES[i];
    return SCENES[0];
  }

  function wrapText(ctx, text, maxW, lineH, maxLines) {
    var words = String(text || "").split(/\s+/);
    var lines = [];
    var line = "";
    for (var i = 0; i < words.length; i++) {
      var test = line ? line + " " + words[i] : words[i];
      if (ctx.measureText(test).width > maxW && line) {
        lines.push(line);
        line = words[i];
        if (maxLines && lines.length >= maxLines) break;
      } else line = test;
    }
    if (line && (!maxLines || lines.length < maxLines)) lines.push(line);
    return lines;
  }

  function drawIslamicBorder(ctx, w0, h0, accent, inset) {
    var m = inset || 18;
    ctx.save();
    ctx.strokeStyle = accent;
    ctx.globalAlpha = 0.85;
    ctx.lineWidth = 2;
    ctx.strokeRect(m, m, w0 - 2 * m, h0 - 2 * m);
    ctx.lineWidth = 1;
    ctx.globalAlpha = 0.5;
    ctx.strokeRect(m + 6, m + 6, w0 - 2 * m - 12, h0 - 2 * m - 12);
    /* corner rosettes */
    var c = [ [m, m], [w0 - m, m], [m, h0 - m], [w0 - m, h0 - m] ];
    ctx.globalAlpha = 0.9;
    c.forEach(function (p) {
      ctx.beginPath();
      ctx.arc(p[0], p[1], 10, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(p[0], p[1], 4, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.globalAlpha = 0.7;
      ctx.fill();
      ctx.globalAlpha = 0.9;
    });
    /* simple geometric star-ish marks mid-sides */
    function tick(x, y, horiz) {
      ctx.beginPath();
      if (horiz) {
        ctx.moveTo(x - 14, y);
        ctx.lineTo(x + 14, y);
      } else {
        ctx.moveTo(x, y - 14);
        ctx.lineTo(x, y + 14);
      }
      ctx.stroke();
    }
    tick(w0 / 2, m, true);
    tick(w0 / 2, h0 - m, true);
    tick(m, h0 / 2, false);
    tick(w0 - m, h0 / 2, false);
    ctx.restore();
  }

  function drawTopography(ctx, w0, h0, accent) {
    ctx.save();
    ctx.strokeStyle = accent;
    ctx.globalAlpha = 0.08;
    ctx.lineWidth = 1;
    for (var y = 40; y < h0; y += 28) {
      ctx.beginPath();
      for (var x = 0; x <= w0; x += 12) {
        var yy = y + Math.sin(x * 0.04 + y * 0.02) * 6;
        if (x === 0) ctx.moveTo(x, yy);
        else ctx.lineTo(x, yy);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  function fillScene(ctx, w0, h0, scene, bgImg) {
    var g = ctx.createLinearGradient(0, 0, 0, h0);
    g.addColorStop(0, scene.top);
    g.addColorStop(1, scene.bot);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w0, h0);
    if (bgImg && bgImg.width) {
      ctx.save();
      ctx.globalAlpha = 0.28;
      var ir = bgImg.width / bgImg.height;
      var cr = w0 / h0;
      var dw, dh, dx, dy;
      if (ir > cr) {
        dh = h0;
        dw = h0 * ir;
        dx = (w0 - dw) / 2;
        dy = 0;
      } else {
        dw = w0;
        dh = w0 / ir;
        dx = 0;
        dy = (h0 - dh) / 2;
      }
      try {
        ctx.drawImage(bgImg, dx, dy, dw, dh);
      } catch (e) {}
      ctx.restore();
      ctx.fillStyle = scene.dark === false ? "rgba(232,220,180,0.35)" : "rgba(8,20,18,0.45)";
      ctx.fillRect(0, 0, w0, h0);
    }
    drawTopography(ctx, w0, h0, scene.accent);
    drawIslamicBorder(ctx, w0, h0, scene.accent, 16);
  }

  function textColor(scene) {
    return scene.dark === false ? "#2a2118" : "#f2ead8";
  }
  function mutedColor(scene) {
    return scene.dark === false ? "rgba(60,45,30,0.75)" : "rgba(232,220,180,0.75)";
  }

  function paintFront(ctx, w0, h0, card, scene, bgImg) {
    fillScene(ctx, w0, h0, scene, bgImg);
    var ts = scene.textScale || 1;
    var ink = textColor(scene);
    var mut = mutedColor(scene);
    ctx.fillStyle = mut;
    ctx.font = "600 " + Math.round(18 * ts) + "px Quicksand, system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Sharia IQ · Flash card · FRONT", w0 / 2, 48);
    ctx.fillStyle = ink;
    ctx.font = "700 " + Math.round(28 * ts) + "px Quicksand, system-ui, sans-serif";
    var qLines = wrapText(ctx, card.q || "Question", w0 - 100, Math.round(34 * ts), 5);
    var y = 100;
    qLines.forEach(function (ln) {
      ctx.fillText(ln, w0 / 2, y);
      y += 34;
    });
    y += 16;
    var opts = card.opts || [];
    var letters = ["A", "B", "C", "D", "E", "F"];
    ctx.font = "600 " + Math.round(22 * ts) + "px Quicksand, system-ui, sans-serif";
    opts.forEach(function (opt, i) {
      var label = letters[i] + " · " + opt;
      var lines = wrapText(ctx, label, w0 - 120, Math.round(28 * ts), 2);
      /* chip background */
      var boxH = lines.length * 28 + 16;
      ctx.fillStyle = scene.dark === false ? "rgba(255,255,255,0.45)" : "rgba(0,0,0,0.28)";
      roundRect(ctx, 50, y - 22, w0 - 100, boxH, 12);
      ctx.fill();
      ctx.strokeStyle = scene.accent;
      ctx.globalAlpha = 0.5;
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.fillStyle = ink;
      lines.forEach(function (ln, li) {
        ctx.fillText(ln, w0 / 2, y + li * 28);
      });
      y += boxH + 12;
    });
    ctx.fillStyle = mut;
    ctx.font = "500 14px Quicksand, system-ui, sans-serif";
    ctx.fillText("Educational only — not a fatwa · flip for teach + proof", w0 / 2, h0 - 36);
  }

  function paintBack(ctx, w0, h0, card, scene, bgImg) {
    fillScene(ctx, w0, h0, scene, bgImg);
    var ts = scene.textScale || 1;
    var ink = textColor(scene);
    var mut = mutedColor(scene);
    ctx.textAlign = "center";
    ctx.fillStyle = mut;
    ctx.font = "600 " + Math.round(18 * ts) + "px Quicksand, system-ui, sans-serif";
    ctx.fillText("Sharia IQ · Flash card · BACK", w0 / 2, 48);
    var letters = ["A", "B", "C", "D", "E", "F"];
    var ans = typeof card.a === "number" && card.opts ? letters[card.a] + " · " + card.opts[card.a] : String(card.a);
    ctx.fillStyle = scene.accent;
    ctx.font = "700 " + Math.round(26 * ts) + "px Quicksand, system-ui, sans-serif";
    var aLines = wrapText(ctx, "Answer · " + ans, w0 - 100, Math.round(32 * ts), 3);
    var y = 95;
    aLines.forEach(function (ln) {
      ctx.fillText(ln, w0 / 2, y);
      y += 32;
    });
    y += 12;
    ctx.fillStyle = ink;
    ctx.font = "500 " + Math.round(20 * ts) + "px Quicksand, system-ui, sans-serif";
    var teachLines = wrapText(ctx, card.teach || "", w0 - 110, Math.round(26 * ts), 8);
    teachLines.forEach(function (ln) {
      ctx.fillText(ln, w0 / 2, y);
      y += 26;
    });
    y += 18;
    var cit = card.citation || {};
    var refLine = cit.ref || cit.collection || "Reference";
    if (cit.number) refLine += " · " + cit.number;
    if (cit.grade) refLine += " · " + cit.grade;
    ctx.fillStyle = scene.accent;
    ctx.font = "600 18px Quicksand, system-ui, sans-serif";
    ctx.fillText(refLine, w0 / 2, y);
    y += 26;
    if (cit.text) {
      ctx.fillStyle = mut;
      ctx.font = "italic 16px Amiri, serif";
      wrapText(ctx, cit.text, w0 - 120, 22, 3).forEach(function (ln) {
        ctx.fillText(ln, w0 / 2, y);
        y += 22;
      });
    }
    if (cit.url) {
      y += 8;
      ctx.fillStyle = mut;
      ctx.font = "500 13px Quicksand, system-ui, sans-serif";
      ctx.fillText(String(cit.url).replace(/^https?:\/\//, "").slice(0, 48), w0 / 2, y);
    }
    ctx.fillStyle = mut;
    ctx.font = "500 14px Quicksand, system-ui, sans-serif";
    ctx.fillText("Educational only — not a fatwa · verify primary texts · Clarity", w0 / 2, h0 - 36);
  }

  function roundRect(ctx, x, y, w0, h0, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w0, y, x + w0, y + h0, r);
    ctx.arcTo(x + w0, y + h0, x, y + h0, r);
    ctx.arcTo(x, y + h0, x, y, r);
    ctx.arcTo(x, y, x + w0, y, r);
    ctx.closePath();
  }

  function resolveSize(opts) {
    opts = opts || {};
    var key = opts.ratio || "4:5";
    var r = RATIOS[key] || RATIOS["4:5"];
    return { w: r.w, h: r.h, key: key, label: r.label };
  }

  function paintSide(side, card, sceneId, bgImg, canvas, opts) {
    opts = opts || {};
    var size = resolveSize(opts);
    var c = canvas;
    if (!c) {
      c = d.createElement("canvas");
    }
    c.width = size.w;
    c.height = size.h;
    var ctx = c.getContext("2d");
    var scene = pickScene(sceneId || "emerald");
    var scale = typeof opts.textScale === "number" ? opts.textScale : 1;
    if (scale < 0.7) scale = 0.7;
    if (scale > 1.6) scale = 1.6;
    ctx.save();
    /* textScale via font multiplier passed on scene object copy */
    var sceneUse = {};
    for (var k in scene) if (Object.prototype.hasOwnProperty.call(scene, k)) sceneUse[k] = scene[k];
    sceneUse.textScale = scale;
    if (side === "back") paintBack(ctx, c.width, c.height, card, sceneUse, bgImg);
    else paintFront(ctx, c.width, c.height, card, sceneUse, bgImg);
    ctx.restore();
    return c;
  }

  function loadOnlineBg(cb) {
    var url = ONLINE_BG[Math.floor(Math.random() * ONLINE_BG.length)];
    var img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = function () {
      cb(img, url);
    };
    img.onerror = function () {
      cb(null, url);
    };
    img.src = url;
  }

  function fromQuizCard(card, bankId, meta) {
    return {
      version: 1,
      bankId: bankId || "",
      cardId: card && card.id,
      title: card && card.title,
      q: card && card.q,
      opts: (card && card.opts) || [],
      a: card && card.a,
      teach: card && card.teach,
      citation: (card && card.citation) || {},
      sceneId: (meta && meta.sceneId) || SCENES[Math.floor(Math.random() * SCENES.length)].id,
      created: Date.now()
    };
  }

  function shareLine(payload) {
    if (!payload) return "";
    var q = String(payload.q || "").trim();
    if (q.length > 140) q = q.slice(0, 137) + "…";
    var base = (w.location && w.location.origin) ? w.location.origin : "https://clarity-dawah.fyi";
    return (
      "🧠 Sharia IQ flash · " + q +
      "\n\nFlip the card for the answer + teach + reference (educational only — not a fatwa)." +
      "\n" + base + "/craft/meme/?flip=1"
    );
  }

  w.ClarityFlipCard = {
    STORE: STORE,
    SCENES: SCENES,
    RATIOS: RATIOS,
    ONLINE_BG: ONLINE_BG,
    save: savePayload,
    load: loadPayload,
    fromQuizCard: fromQuizCard,
    paintSide: paintSide,
    resolveSize: resolveSize,
    loadOnlineBg: loadOnlineBg,
    pickScene: pickScene,
    shareLine: shareLine
  };
})(window, document);
