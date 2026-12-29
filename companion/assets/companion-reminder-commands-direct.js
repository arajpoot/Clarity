/*! companion-reminder-commands-direct.js · SEC02-FIX-20261228
 * Section 02 · Allah’s Commands — Prev / Next / Fetch
 * Hardened for shell mount: capture-phase, no stuck data-cmd-direct, offline bank
 * Educational only — not a fatwa · verify on Quran.com
 */
(function (w, d) {
  "use strict";
  var VER = "SEC02-FIX-20261228";
  w.__RM_COMMANDS_DIRECT_V1__ = VER;

  var REFS = [
    "2:153", "2:186", "3:8", "3:102", "3:200", "4:1", "4:36", "4:59", "4:103", "5:1",
    "5:35", "8:24", "9:119", "13:28", "16:125", "17:80", "22:77", "24:56", "33:41", "33:70",
    "39:53", "49:10", "49:12", "57:20", "59:18", "64:16", "73:20", "94:5", "103:1", "112:1"
  ];

  /* Offline seeds — educational wording; prefer live fetch when network allows */
  var SEED = {
    "2:153": {
      ar: "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ ٱسْتَعِينُوا۟ بِٱلصَّبْرِ وَٱلصَّلَوٰةِ ۚ إِنَّ ٱللَّهَ مَعَ ٱلصَّٰبِرِينَ",
      en: "O you who have believed, seek help through patience and prayer. Indeed, Allah is with the patient."
    },
    "2:186": {
      ar: "وَإِذَا سَأَلَكَ عِبَادِى عَنِّى فَإِنِّى قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ ٱلدَّاعِ إِذَا دَعَانِ",
      en: "And when My servants ask you concerning Me, indeed I am near. I respond to the invocation of the supplicant when he calls upon Me."
    },
    "13:28": {
      ar: "ٱلَّذِينَ ءَامَنُوا۟ وَتَطْمَئِنُّ قُلُوبُهُم بِذِكْرِ ٱللَّهِ ۗ أَلَا بِذِكْرِ ٱللَّهِ تَطْمَئِنُّ ٱلْقُلُوبُ",
      en: "Those who have believed and whose hearts find rest in the remembrance of Allah. Unquestionably, in the remembrance of Allah do hearts find rest."
    },
    "112:1": {
      ar: "قُلْ هُوَ ٱللَّهُ أَحَدٌ",
      en: "Say: He is Allah, One."
    },
    "94:5": {
      ar: "فَإِنَّ مَعَ ٱلْعُسْرِ يُسْرًا",
      en: "For indeed, with hardship comes ease."
    },
    "3:8": {
      ar: "رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً",
      en: "Our Lord, let not our hearts deviate after You have guided us and grant us from Yourself mercy."
    },
    "39:53": {
      ar: "قُلْ يَٰعِبَادِىَ ٱلَّذِينَ أَسْرَفُوا۟ عَلَىٰٓ أَنفُسِهِمْ لَا تَقْنَطُوا۟ مِن رَّحْمَةِ ٱللَّهِ",
      en: "Say: O My servants who have transgressed against themselves, do not despair of the mercy of Allah."
    },
    "16:125": {
      ar: "ٱدْعُ إِلَىٰ سَبِيلِ رَبِّكَ بِٱلْحِكْمَةِ وَٱلْمَوْعِظَةِ ٱلْحَسَنَةِ",
      en: "Invite to the way of your Lord with wisdom and good instruction."
    }
  };

  var st = { i: 0 };
  var cache = {};
  var lastClick = 0;

  function $(id) {
    return d.getElementById(id);
  }

  function sec() {
    return $("rp-commands");
  }

  function setUI(ref, ar, en, status) {
    var refEl = $("rp-cmd-ref");
    var arEl = $("rp-cmd-ar");
    var enEl = $("rp-cmd-en");
    var stEl = $("rp-cmd-status");
    var link = $("rp-cmd-link");
    var parts = String(ref).split(":");
    if (refEl)
      refEl.textContent =
        "Qurʾān " + ref + " · educational only · verify on Quran.com";
    if (arEl) {
      arEl.textContent = ar || "";
      arEl.setAttribute("dir", "rtl");
      arEl.setAttribute("lang", "ar");
    }
    if (enEl) enEl.textContent = en || "";
    if (stEl) stEl.textContent = status || "";
    if (link && parts.length === 2) {
      link.href = "https://quran.com/" + parts[0] + "/" + parts[1];
      link.textContent = "Quran.com";
    }
  }

  function show(i, doFetch) {
    if (i < 0) i = REFS.length - 1;
    if (i >= REFS.length) i = 0;
    st.i = i;
    var ref = REFS[i];
    var seed = SEED[ref] || cache[ref] || null;

    if (seed) {
      setUI(
        ref,
        seed.ar || "",
        seed.en || "",
        doFetch ? "Loading…" : "On-device · educational only"
      );
    } else {
      setUI(ref, "…", "Open Quran.com to read this āyah.", "Index " + (i + 1) + "/" + REFS.length);
    }

    try {
      if (w.ClarityReminderPeakR3 && w.ClarityReminderPeakR3.st)
        w.ClarityReminderPeakR3.st.cmd = st.i;
    } catch (e) {}

    if (!doFetch) return;

    if (cache[ref] && cache[ref].ar) {
      setUI(ref, cache[ref].ar, cache[ref].en, "Cached · educational only");
      return;
    }

    var parts = ref.split(":");
    if (parts.length !== 2) return;
    var url =
      "https://api.alquran.cloud/v1/ayah/" +
      parts[0] +
      ":" +
      parts[1] +
      "/editions/quran-uthmani,en.sahih";

    if (typeof fetch !== "function") {
      setUI(
        ref,
        (seed && seed.ar) || "",
        (seed && seed.en) || "",
        "Offline · open Quran.com"
      );
      return;
    }

    fetch(url)
      .then(function (r) {
        return r.json();
      })
      .then(function (data) {
        var ar = "";
        var en = "";
        try {
          var arr = data.data;
          if (Array.isArray(arr)) {
            arr.forEach(function (ed) {
              if (!ed) return;
              if (String(ed.edition && ed.edition.identifier || "").indexOf("uthmani") >= 0)
                ar = ed.text || ar;
              if (String(ed.edition && ed.edition.identifier || "").indexOf("sahih") >= 0)
                en = ed.text || en;
              if (!ar && ed.text && ed.edition && /quran/i.test(ed.edition.identifier || ""))
                ar = ed.text;
              if (!en && ed.text && ed.edition && /en/i.test(ed.edition.identifier || ""))
                en = ed.text;
            });
          } else if (data.data && data.data.text) {
            ar = data.data.text;
          }
        } catch (e) {}
        if (ar || en) {
          cache[ref] = { ar: ar, en: en };
          setUI(ref, ar, en, "Live · Uthmani + Saheeh International · educational only");
        } else {
          setUI(
            ref,
            (seed && seed.ar) || "",
            (seed && seed.en) || "",
            "Offline · open Quran.com"
          );
        }
      })
      .catch(function () {
        setUI(
          ref,
          (seed && seed.ar) || "",
          (seed && seed.en) || "",
          "Offline · open Quran.com"
        );
      });
  }

  function onBtn(act) {
    var now = Date.now();
    if (now - lastClick < 200) return;
    lastClick = now;
    if (act === "cmd-prev") show(st.i - 1, true);
    else if (act === "cmd-next") show(st.i + 1, true);
    else if (act === "cmd-fetch") show(st.i, true);
  }

  function markSection() {
    var s = sec();
    if (!s) return null;
    s.setAttribute("data-shell-hands-off", "1");
    s.setAttribute("data-tab-owned", "reminder");
    s.setAttribute("data-section", "commands");
    s.setAttribute("data-build-seal", VER);
    s.setAttribute("data-cmd-engine", VER);
    return s;
  }

  function wireButtons(s) {
    if (!s) return;
    s.querySelectorAll("[data-rp='cmd-prev'],[data-rp='cmd-next'],[data-rp='cmd-fetch']").forEach(
      function (btn) {
        btn.setAttribute("type", "button");
        btn.classList.add("rm-pill-live");
        btn.style.pointerEvents = "auto";
        btn.style.cursor = "pointer";
        if (btn.__cmdSec02) return;
        btn.__cmdSec02 = true;
        btn.addEventListener(
          "click",
          function (ev) {
            try {
              ev.preventDefault();
              ev.stopPropagation();
              if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
            } catch (e) {}
            onBtn(btn.getAttribute("data-rp"));
          },
          true
        );
      }
    );
  }

  /* Document capture — works even if section re-mounted or shell steals bubble */
  if (!w.__RM_CMD_DOC_CAPTURE__) {
    w.__RM_CMD_DOC_CAPTURE__ = true;
    d.addEventListener(
      "click",
      function (ev) {
        var t = ev.target;
        if (!t || !t.closest) return;
        var btn = t.closest(
          "#rp-commands [data-rp='cmd-prev'], #rp-commands [data-rp='cmd-next'], #rp-commands [data-rp='cmd-fetch']"
        );
        if (!btn) return;
        try {
          ev.preventDefault();
          ev.stopPropagation();
          if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
        } catch (e) {}
        markSection();
        onBtn(btn.getAttribute("data-rp"));
      },
      true
    );
  }

  function wire() {
    var s = markSection();
    if (!s) return false;
    wireButtons(s);
    /* Always refresh UI seed once per successful find */
    if (s.getAttribute("data-cmd-seeded") !== "1") {
      s.setAttribute("data-cmd-seeded", "1");
      show(st.i, false);
    }
    return true;
  }

  function boot() {
    if (wire()) return;
    setTimeout(wire, 80);
    setTimeout(wire, 300);
    setTimeout(wire, 900);
  }

  w.ClarityReminderCommands = {
    show: show,
    wire: wire,
    boot: boot,
    st: st,
    version: VER
  };

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();

  d.addEventListener("clarity:tab-mounted", function (ev) {
    try {
      var t = (ev && ev.detail && ev.detail.tab) || "";
      if (t && String(t).toLowerCase() !== "reminder") return;
    } catch (e) {}
    var s = sec();
    if (s) {
      s.removeAttribute("data-cmd-seeded");
      s.querySelectorAll("[data-rp^='cmd-']").forEach(function (b) {
        b.__cmdSec02 = false;
      });
    }
    boot();
  });

  try {
    var mo = new MutationObserver(function () {
      if (sec() && !sec().getAttribute("data-cmd-engine")) boot();
    });
    if (d.body) mo.observe(d.body, { childList: true, subtree: true });
  } catch (e) {}
})(window, document);
