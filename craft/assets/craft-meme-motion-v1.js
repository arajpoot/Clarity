/*! craft-meme-motion-v1 · visual impact on meme canvas
 * Soft on-device motion under text · optional local video loop
 * Export PNG freezes current frame · scenery-only · educational only — not a fatwa
 */
(function (w, d) {
  "use strict";
  if (w.__CRAFT_MEME_MOTION_V1__) return;
  w.__CRAFT_MEME_MOTION_V1__ = true;

  var STATE = {
    mode: "still", /* still | soft | video */
    raf: 0,
    t0: 0,
    video: null
  };

  function $(id) { return d.getElementById(id); }
  function status(msg) {
    var el = $("meme-motion-status") || $("meme-fetch-status") || $("meme-wire-status");
    if (el) el.textContent = msg;
  }

  function getCanvas() {
    return $("meme-canvas");
  }

  function stopLoop() {
    if (STATE.raf) {
      try { cancelAnimationFrame(STATE.raf); } catch (e) {}
      STATE.raf = 0;
    }
  }

  function paintSoft(ts) {
    var canvas = getCanvas();
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;
    var wdt = canvas.width || 1200;
    var hgt = canvas.height || 675;
    var t = ((ts || 0) - STATE.t0) / 1000;

    /* base atmosphere */
    var g = ctx.createLinearGradient(0, 0, wdt, hgt);
    var pulse = 0.5 + 0.5 * Math.sin(t * 0.35);
    g.addColorStop(0, "rgb(" + Math.floor(8 + 10 * pulse) + "," + Math.floor(22 + 8 * pulse) + "," + Math.floor(18 + 6 * pulse) + ")");
    g.addColorStop(0.45, "rgb(12, 40, 32)");
    g.addColorStop(1, "rgb(" + Math.floor(6 + 4 * pulse) + ",14,28)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, wdt, hgt);

    /* drifting light orbs (no imagery of beings) */
    for (var i = 0; i < 5; i++) {
      var x = (Math.sin(t * 0.2 + i * 1.7) * 0.35 + 0.5) * wdt;
      var y = (Math.cos(t * 0.15 + i * 1.3) * 0.25 + 0.45) * hgt;
      var r = 40 + i * 18;
      var rg = ctx.createRadialGradient(x, y, 0, x, y, r);
      rg.addColorStop(0, "rgba(232,199,107," + (0.08 + 0.04 * Math.sin(t + i)) + ")");
      rg.addColorStop(1, "rgba(232,199,107,0)");
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    /* subtle horizon band */
    ctx.fillStyle = "rgba(15,76,58,0.25)";
    ctx.fillRect(0, hgt * 0.72, wdt, hgt * 0.28);

    /* gold frame hint */
    ctx.strokeStyle = "rgba(201,162,39,0.35)";
    ctx.lineWidth = 4;
    ctx.strokeRect(12, 12, wdt - 24, hgt - 24);
  }

  function paintVideoFrame() {
    var canvas = getCanvas();
    var v = STATE.video;
    if (!canvas || !v || v.readyState < 2) return false;
    var ctx = canvas.getContext("2d");
    var cw = canvas.width, ch = canvas.height;
    var vw = v.videoWidth || cw, vh = v.videoHeight || ch;
    var scale = Math.max(cw / vw, ch / vh);
    var dw = vw * scale, dh = vh * scale;
    var dx = (cw - dw) / 2, dy = (ch - dh) / 2;
    ctx.drawImage(v, dx, dy, dw, dh);
    return true;
  }

  function loop(ts) {
    if (STATE.mode === "still") return;
    try {
      if (STATE.mode === "video" && STATE.video) {
        paintVideoFrame();
      } else {
        paintSoft(ts);
      }
    } catch (e) {}
    STATE.raf = requestAnimationFrame(loop);
  }

  function afterMotionPaint() {
    /* One-shot text refresh only — never from rAF loop (avoids stack / paint storms) */
    if (STATE._painting) return;
    STATE._painting = true;
    try {
      w.__memeMotionActive = STATE.mode !== "still";
      if (typeof w.memeDraw === "function") w.memeDraw();
      else if (typeof w.fullPaintNow === "function") w.fullPaintNow();
    } catch (e) {}
    STATE._painting = false;
  }

  w.memeMotionSetMode = function (mode) {
    mode = mode || "still";
    STATE.mode = mode;
    stopLoop();
    d.querySelectorAll("[data-motion]").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-motion") === mode);
    });
    if (mode === "still") {
      if (STATE.video) {
        try { STATE.video.pause(); } catch (e) {}
      }
      w.__memeMotionActive = false;
      status("Motion · still");
      afterMotionPaint();
      return;
    }
    STATE.t0 = performance.now ? performance.now() : 0;
    if (mode === "video") {
      if (!STATE.video || !STATE.video.src) {
        status("Load a local scenery video first · or use Soft motion");
        STATE.mode = "soft";
      } else {
        try {
          STATE.video.muted = true;
          STATE.video.loop = true;
          STATE.video.play();
        } catch (e) {}
        status("Motion · local video loop (muted) · export freezes frame");
      }
    } else {
      status("Motion · soft light drift · on-device · scenery-only");
    }
    w.__memeMotionActive = true;
    STATE.raf = requestAnimationFrame(loop);
    /* periodic text refresh so layers stay readable */
    /* sparse text refresh — not every frame */
    var n = 0;
    var tick = setInterval(function () {
      if (STATE.mode === "still") { clearInterval(tick); return; }
      afterMotionPaint();
      if (++n > 3) clearInterval(tick);
    }, 700);
  };

  w.memeMotionOnVideoFile = function (ev) {
    var f = ev && ev.target && ev.target.files && ev.target.files[0];
    if (!f) return;
    if (!/^video\//.test(f.type)) {
      status("Choose a video file (scenery only)");
      return;
    }
    /* lightweight name scan */
    if (typeof w.clarityShariahScanUrl === "function") {
      var scan = w.clarityShariahScanUrl(f.name, f.type);
      if (scan && scan.ok === false) {
        status("Video blocked by scenery scan · " + (scan.reason || ""));
        return;
      }
    }
    var url = URL.createObjectURL(f);
    if (!STATE.video) {
      STATE.video = d.createElement("video");
      STATE.video.muted = true;
      STATE.video.loop = true;
      STATE.video.playsInline = true;
      STATE.video.setAttribute("playsinline", "true");
    }
    STATE.video.src = url;
    STATE.video.onloadeddata = function () {
      w.memeMotionSetMode("video");
      status("Local scenery video ready · muted loop");
    };
  };

  function wire() {
    d.querySelectorAll("[data-motion]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        w.memeMotionSetMode(btn.getAttribute("data-motion"));
      });
    });
    var file = $("meme-motion-video-file");
    if (file) file.addEventListener("change", w.memeMotionOnVideoFile);
    status("Motion module ready · still default");
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", wire);
  else setTimeout(wire, 50);
})(window, document);
