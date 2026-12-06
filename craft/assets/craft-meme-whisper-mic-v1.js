/*! craft-meme-whisper-mic-v1 · tiny on-device mic + hear bridge
 * Scope: /craft/meme/ only · no server · no upload of audio
 * Uses Web Speech API (SpeechRecognition) when available — "whisper-like" dictate UX
 * Pairs with memeSpeakCard from session-enrich for Hear
 * Educational only — not a fatwa · free-type is reflection only
 */
(function (w, d) {
  "use strict";
  if (w.__CRAFT_MEME_WHISPER_MIC_V1__) return;
  w.__CRAFT_MEME_WHISPER_MIC_V1__ = true;

  var STATE = {
    listening: false,
    lang: "en-US",
    interim: "",
    final: ""
  };

  function $(id) { return d.getElementById(id); }
  function status(msg) {
    var el = $("meme-mic-status") || $("meme-session-status") || $("meme-wire-status");
    if (el) el.textContent = msg;
  }

  function getRecognition() {
    var Ctor = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!Ctor) return null;
    var r = new Ctor();
    r.continuous = false;
    r.interimResults = true;
    r.maxAlternatives = 1;
    r.lang = STATE.lang;
    return r;
  }

  function targetField() {
    return $("meme-session-reflect") || $("meme-mid-input") || $("x-draft");
  }

  function applyText(text, append) {
    var el = targetField();
    if (!el) return;
    text = String(text || "").trim();
    if (!text) return;
    if (append && el.value) {
      el.value = (el.value.replace(/\s+$/, "") + " " + text).trim();
    } else {
      el.value = text;
    }
    try {
      el.dispatchEvent(new Event("input", { bubbles: true }));
    } catch (e) {}
    /* reflection path only — never mark as revelation */
    if (w.__MEME_SESSION__) w.__MEME_SESSION__.customMid = el.value;
    status("Mic → reflection line (not scripture)");
  }

  w.memeMicSetLang = function (lang) {
    STATE.lang = lang || "en-US";
    d.querySelectorAll("[data-mic-lang]").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-mic-lang") === STATE.lang);
    });
    status("Mic language · " + STATE.lang);
  };

  w.memeMicStop = function () {
    STATE.listening = false;
    try {
      if (w.__memeRec) w.__memeRec.stop();
    } catch (e) {}
    var btn = $("meme-mic-btn");
    if (btn) {
      btn.classList.remove("listening");
      btn.setAttribute("aria-pressed", "false");
      btn.textContent = "🎙️ Mic";
    }
  };

  w.memeMicStart = function () {
    var rec = getRecognition();
    if (!rec) {
      status("Mic not supported in this browser — type reflection instead");
      return;
    }
    if (STATE.listening) {
      w.memeMicStop();
      return;
    }
    STATE.listening = true;
    STATE.final = "";
    STATE.interim = "";
    w.__memeRec = rec;
    rec.lang = STATE.lang;

    var btn = $("meme-mic-btn");
    if (btn) {
      btn.classList.add("listening");
      btn.setAttribute("aria-pressed", "true");
      btn.textContent = "⏹ Stop";
    }
    status("Listening… speak a short reflection");

    rec.onresult = function (ev) {
      var interim = "";
      var final = "";
      for (var i = ev.resultIndex; i < ev.results.length; i++) {
        var t = ev.results[i][0].transcript;
        if (ev.results[i].isFinal) final += t;
        else interim += t;
      }
      if (interim) {
        STATE.interim = interim;
        status("… " + interim);
      }
      if (final) {
        STATE.final += final;
        applyText(STATE.final, false);
      }
    };
    rec.onerror = function (ev) {
      STATE.listening = false;
      if (btn) {
        btn.classList.remove("listening");
        btn.setAttribute("aria-pressed", "false");
        btn.textContent = "🎙️ Mic";
      }
      var err = (ev && ev.error) || "error";
      if (err === "not-allowed") status("Mic permission denied");
      else if (err === "no-speech") status("No speech heard — try again");
      else status("Mic · " + err);
    };
    rec.onend = function () {
      STATE.listening = false;
      if (btn) {
        btn.classList.remove("listening");
        btn.setAttribute("aria-pressed", "false");
        btn.textContent = "🎙️ Mic";
      }
      if (STATE.final) {
        status("Captured · use ✏️ To canvas or 🔊 Hear");
      } else if (!STATE.interim) {
        status("Mic idle");
      }
    };

    try {
      rec.start();
    } catch (e) {
      STATE.listening = false;
      status("Mic could not start");
    }
  };

  /** Dictate then optionally speak back (surprise path) */
  w.memeMicHearLoop = function () {
    var prev = w.memeMicStart;
    /* if we already have text, just hear */
    var el = targetField();
    if (el && String(el.value || "").trim()) {
      if (typeof w.memeSpeakCard === "function") w.memeSpeakCard();
      else status("Hear ready — session enrich loads speak");
      return;
    }
    status("Speak first, then Hear will play back");
    w.memeMicStart();
  };

  function wire() {
    var mic = $("meme-mic-btn");
    if (mic) mic.addEventListener("click", function () { w.memeMicStart(); });
    var loop = $("meme-mic-hear-loop");
    if (loop) loop.addEventListener("click", function () { w.memeMicHearLoop(); });
    d.querySelectorAll("[data-mic-lang]").forEach(function (b) {
      b.addEventListener("click", function () {
        w.memeMicSetLang(b.getAttribute("data-mic-lang"));
      });
    });
    var supported = !!(w.SpeechRecognition || w.webkitSpeechRecognition);
    status(supported ? "Mic module ready · on-device only" : "Mic unavailable · type reflection");
    var badge = $("meme-mic-support");
    if (badge) badge.textContent = supported ? "on-device" : "unsupported";
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", wire);
  else setTimeout(wire, 40);
})(window, document);
