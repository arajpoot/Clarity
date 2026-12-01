/*! craft-path-rites-v1.js · P1 quiz · P2 tajweed · P3 meme
 * Writes clarity_path_v1 rites · educational path only — not a fatwa · not a grade of īmān
 */
(function (w, d) {
  "use strict";
  if (w.__CRAFT_PATH_RITES_V1__) return;
  w.__CRAFT_PATH_RITES_V1__ = "20261130P0P3";

  var KEY = "clarity_path_v1";
  var STAGES = ["seeker", "new_muslim", "practicing", "dai"];

  function qs(s) {
    try {
      return new URLSearchParams(w.location.search || "");
    } catch (e) {
      return { get: function () { return null; } };
    }
  }
  function fromPath() {
    var p = qs();
    return p.get("from") === "path" || p.get("path") === "1";
  }
  function riteParam() {
    return (qs().get("rite") || "").toLowerCase();
  }
  function load() {
    try {
      return JSON.parse(localStorage.getItem(KEY) || "{}") || {};
    } catch (e) {
      return {};
    }
  }
  function stageIndex(s) {
    var i = STAGES.indexOf(String(s || "seeker"));
    return i < 0 ? 0 : i;
  }
  function completeRite(riteId, meta) {
    if (w.ClarityPathProgress && ClarityPathProgress.completeRite) {
      return ClarityPathProgress.completeRite(riteId, meta);
    }
    var state = load();
    if (!state.stage) state.stage = "seeker";
    state.rites = state.rites || {};
    state.rites[riteId] = { at: new Date().toISOString(), meta: meta || {} };
    var advance = { quiz_seeker: "new_muslim", tajweed_basic: "practicing", meme_dai: "dai" };
    var next = advance[riteId];
    if (next && stageIndex(next) > stageIndex(state.stage)) state.stage = next;
    state.updatedAt = new Date().toISOString();
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
      localStorage.setItem("cu_companion_path_v1", state.stage);
    } catch (e) {}
    toast("Path rite saved · " + (next || riteId) + " · return to Companion when ready");
    return state;
  }

  function toast(msg) {
    var el = d.getElementById("craft-path-rite-toast");
    if (!el) {
      el = d.createElement("div");
      el.id = "craft-path-rite-toast";
      el.setAttribute("role", "status");
      el.style.cssText =
        "position:fixed;bottom:5.5rem;left:50%;transform:translateX(-50%);z-index:9999;max-width:92vw;" +
        "background:linear-gradient(165deg,#1a3d30,#0c1814);border:1px solid rgba(201,162,39,.55);" +
        "color:#f7efd8;padding:.65rem 1rem;border-radius:12px;font-size:.88rem;font-weight:650;" +
        "box-shadow:0 12px 32px rgba(0,0,0,.4)";
      d.body.appendChild(el);
    }
    el.textContent = msg;
    el.style.display = "block";
    clearTimeout(el._t);
    el._t = setTimeout(function () {
      el.style.display = "none";
    }, 4200);
  }

  function banner(opts) {
    if (d.getElementById("craft-path-rite-banner")) return;
    var b = d.createElement("section");
    b.id = "craft-path-rite-banner";
    b.innerHTML =
      '<div style="margin:0.5rem auto 0.75rem;max-width:52rem;padding:0.75rem 1rem;border-radius:14px;' +
      "border:1px solid rgba(201,162,39,.45);background:linear-gradient(165deg,rgba(18,44,34,.97),rgba(6,14,10,.98));color:#e8eee9\">" +
      '<p style="margin:0 0 .25rem;font-size:.68rem;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#e8d5a3">Companion path rite</p>' +
      "<p style=\"margin:0 0 .45rem;font-size:.92rem;line-height:1.45\">" +
      (opts.text || "") +
      "</p>" +
      '<div style="display:flex;flex-wrap:wrap;gap:.4rem">' +
      '<button type="button" id="craft-path-rite-complete" style="border-radius:999px;border:1px solid rgba(201,162,39,.5);' +
      "background:linear-gradient(165deg,#2fad78,#145a40);color:#fff9e8;font-weight:750;padding:.4rem .9rem;cursor:pointer\">" +
      (opts.btn || "Mark rite complete") +
      "</button>" +
      '<a href="/companion/" style="border-radius:999px;border:1px solid rgba(201,162,39,.4);padding:.4rem .9rem;' +
      'text-decoration:none;color:#e8f0ea;font-weight:700;font-size:.85rem">Back to Companion</a>' +
      "</div>" +
      '<p style="margin:.45rem 0 0;font-size:.78rem;color:#a8b5ad">Educational path only — not a fatwa · not a grade of īmān.</p>' +
      "</div>";
    var main = d.querySelector("main") || d.body.firstElementChild || d.body;
    main.parentNode.insertBefore(b, main);
    d.getElementById("craft-path-rite-complete").addEventListener("click", function () {
      completeRite(opts.riteId, { source: "manual", desk: opts.desk });
    });
  }

  function quizAuto() {
    // After SESSION answers logged, offer completion
    var LOG_KEY = "clarity.craft.quiz.journal.v2";
    function countSession() {
      try {
        var j = JSON.parse(localStorage.getItem(LOG_KEY) || "[]");
        if (!Array.isArray(j)) return 0;
        var day = new Date().toISOString().slice(0, 10);
        return j.filter(function (x) {
          return x && String(x.at || x.t || "").indexOf(day) === 0;
        }).length;
      } catch (e) {
        return 0;
      }
    }
    var last = 0;
    setInterval(function () {
      var n = countSession();
      if (n >= 5 && n !== last) {
        last = n;
        toast("Seeker quiz session ready · tap Mark rite complete");
      }
    }, 2000);
  }

  function memeHooks() {
    d.addEventListener(
      "click",
      function (ev) {
        var t = ev.target;
        if (!t || !t.closest) return;
        var b = t.closest("button, a");
        if (!b) return;
        var label = ((b.textContent || "") + " " + (b.getAttribute("aria-label") || "")).toLowerCase();
        if (/export|download|save png|save image|share/.test(label)) {
          setTimeout(function () {
            completeRite("meme_dai", { source: "export_click" });
          }, 400);
        }
      },
      true
    );
  }

  function tajweedAuto() {
    // If curriculum journal exists with entries, enable quicker complete
    try {
      var keys = [];
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && /tajweed|tj-|clarity.*tj/i.test(k)) keys.push(k);
      }
      if (keys.length) {
        /* presence only */
      }
    } catch (e) {}
  }

  function boot() {
    var desk = (d.body && d.body.getAttribute("data-craft-desk")) || "";
    var path = (w.location.pathname || "").toLowerCase();
    var rite = riteParam();
    var onQuiz = path.indexOf("/craft/quiz") >= 0;
    var onTj = path.indexOf("/craft/tajweed") >= 0;
    var onMeme = path.indexOf("/craft/meme") >= 0;

    if (onQuiz && (fromPath() || rite === "seeker")) {
      banner({
        desk: "quiz",
        riteId: "quiz_seeker",
        btn: "Mark seeker quiz rite complete",
        text: "P1 · Seeker → New Muslim. Answer about five cards in the quiz banks (orientation / ṭahārah / basics), then mark complete. Scores stay on this device."
      });
      quizAuto();
    }
    if (onTj && (fromPath() || rite === "basic")) {
      banner({
        desk: "tajweed",
        riteId: "tajweed_basic",
        btn: "Mark basic tajweed rite complete",
        text: "P2 · New Muslim → Daily. Practice the basic curriculum / scored drills, then mark complete when you have done a sincere basic session."
      });
      tajweedAuto();
    }
    if (onMeme && (fromPath() || rite === "dai")) {
      banner({
        desk: "meme",
        riteId: "meme_dai",
        btn: "Mark Daʿī meme rite complete",
        text: "P3 · Daily → Daʿī. Export one educational meme (watermark · not a fatwa). Export also auto-records the rite."
      });
      memeHooks();
    }
  }

  w.CraftPathRites = { completeRite: completeRite, fromPath: fromPath };
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
})(window, document);
