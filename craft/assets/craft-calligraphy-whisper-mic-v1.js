/*! craft-calligraphy-whisper-mic-v1 · on-device mic for speak-along / notes
 * Web Speech API only · no audio upload · Craft/calligraphy only
 * Educational only — not an ijāzah / fatwa
 */
(function (w, d) {
  "use strict";
  if (w.__CRAFT_CALLIG_WHISPER_MIC_V1__) return;
  w.__CRAFT_CALLIG_WHISPER_MIC_V1__ = true;

  var STATE = { listening: false, lang: "ar-SA", final: "" };

  function $(id) { return d.getElementById(id); }
  function status(msg) {
    var el = $("cal-mic-status") || $("cal-enrich-status") || $("cal-status");
    if (el) el.textContent = msg;
  }

  function getRec() {
    var C = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!C) return null;
    var r = new C();
    r.continuous = false;
    r.interimResults = true;
    r.maxAlternatives = 1;
    r.lang = STATE.lang;
    return r;
  }

  function target() {
    return $("cal-session-note") || $("cal-type-input") || $("cal-speak-note");
  }

  function applyText(text) {
    text = String(text || "").trim();
    if (!text) return;
    var el = target();
    if (el) {
      el.value = text;
      try { el.dispatchEvent(new Event("input", { bubbles: true })); } catch (e) {}
    }
    /* optional: set as guide if short Arabic */
    if (text.length <= 24 && /[\u0600-\u06FF]/.test(text) && typeof w.calEnrichSetGuide === "function") {
      w.calEnrichSetGuide(text);
    }
    status("Mic → " + text.slice(0, 48));
  }

  w.calMicSetLang = function (lang) {
    STATE.lang = lang || "ar-SA";
    d.querySelectorAll("[data-cal-mic-lang]").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-cal-mic-lang") === STATE.lang);
    });
    status("Mic language · " + STATE.lang);
  };

  w.calMicStop = function () {
    STATE.listening = false;
    try { if (w.__calRec) w.__calRec.stop(); } catch (e) {}
    var btn = $("cal-mic-btn");
    if (btn) {
      btn.classList.remove("listening");
      btn.setAttribute("aria-pressed", "false");
      btn.textContent = "🎙️ Mic";
    }
  };

  w.calMicStart = function () {
    var rec = getRec();
    if (!rec) {
      status("Mic not supported · type instead");
      return;
    }
    if (STATE.listening) {
      w.calMicStop();
      return;
    }
    STATE.listening = true;
    STATE.final = "";
    w.__calRec = rec;
    rec.lang = STATE.lang;
    var btn = $("cal-mic-btn");
    if (btn) {
      btn.classList.add("listening");
      btn.setAttribute("aria-pressed", "true");
      btn.textContent = "⏹ Stop";
    }
    status("Listening… speak the letter or phrase");
    rec.onresult = function (ev) {
      var interim = "", final = "";
      for (var i = ev.resultIndex; i < ev.results.length; i++) {
        var t = ev.results[i][0].transcript;
        if (ev.results[i].isFinal) final += t;
        else interim += t;
      }
      if (interim) status("… " + interim);
      if (final) {
        STATE.final += final;
        applyText(STATE.final);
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
      status(err === "not-allowed" ? "Mic permission denied" : "Mic · " + err);
    };
    rec.onend = function () {
      STATE.listening = false;
      if (btn) {
        btn.classList.remove("listening");
        btn.setAttribute("aria-pressed", "false");
        btn.textContent = "🎙️ Mic";
      }
      if (STATE.final) status("Captured · educational only");
      else status("Mic idle");
    };
    try { rec.start(); } catch (e) {
      STATE.listening = false;
      status("Mic could not start");
    }
  };

  function wire() {
    var btn = $("cal-mic-btn");
    if (btn) btn.addEventListener("click", function () { w.calMicStart(); });
    d.querySelectorAll("[data-cal-mic-lang]").forEach(function (b) {
      b.addEventListener("click", function () {
        w.calMicSetLang(b.getAttribute("data-cal-mic-lang"));
      });
    });
    var ok = !!(w.SpeechRecognition || w.webkitSpeechRecognition);
    var badge = $("cal-mic-support");
    if (badge) badge.textContent = ok ? "on-device" : "unsupported";
    status(ok ? "Mic module ready · on-device only" : "Mic unavailable");
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", wire);
  else setTimeout(wire, 60);
})(window, document);
