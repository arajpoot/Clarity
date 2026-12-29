/*! companion-reminder-commands-direct.js · SEC02-XWIRE-20261228
 * Exclusive owner of #rp-commands [data-rp^=cmd-]
 * stopImmediatePropagation so peak/root/all-pills never see the click
 * Educational only — not a fatwa · verify on Quran.com
 */
(function (w, d) {
  "use strict";
  var VER = "SEC02-XWIRE-20261228";
  w.__RM_COMMANDS_DIRECT_V1__ = VER;

  var REFS = [
    "2:153","2:186","3:8","3:102","3:200","4:1","4:36","4:59","4:103","5:1",
    "5:35","8:24","9:119","13:28","16:125","17:80","22:77","24:56","33:41","33:70",
    "39:53","49:10","49:12","57:20","59:18","64:16","73:20","94:5","103:1","112:1"
  ];
  var SEED = {
    "2:153": { ar: "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ ٱسْتَعِينُوا۟ بِٱلصَّبْرِ وَٱلصَّلَوٰةِ ۚ إِنَّ ٱللَّهَ مَعَ ٱلصَّٰبِرِينَ",
      en: "O you who have believed, seek help through patience and prayer. Indeed, Allah is with the patient." },
    "2:186": { ar: "وَإِذَا سَأَلَكَ عِبَادِى عَنِّى فَإِنِّى قَرِيبٌ", en: "And when My servants ask you concerning Me, indeed I am near." },
    "13:28": { ar: "أَلَا بِذِكْرِ ٱللَّهِ تَطْمَئِنُّ ٱلْقُلُوبُ", en: "Unquestionably, in the remembrance of Allah do hearts find rest." },
    "112:1": { ar: "قُلْ هُوَ ٱللَّهُ أَحَدٌ", en: "Say: He is Allah, One." },
    "94:5": { ar: "فَإِنَّ مَعَ ٱلْعُسْرِ يُسْرًا", en: "For indeed, with hardship comes ease." },
    "3:8": { ar: "رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا", en: "Our Lord, let not our hearts deviate after You have guided us." },
    "39:53": { ar: "لَا تَقْنَطُوا۟ مِن رَّحْمَةِ ٱللَّهِ", en: "Do not despair of the mercy of Allah." },
    "16:125": { ar: "ٱدْعُ إِلَىٰ سَبِيلِ رَبِّكَ بِٱلْحِكْمَةِ", en: "Invite to the way of your Lord with wisdom." }
  };
  var st = { i: 0 };
  var cache = {};
  var last = 0;

  function $(id) { return d.getElementById(id); }
  function sec() { return $("rp-commands"); }

  function setUI(ref, ar, en, status) {
    var parts = String(ref).split(":");
    var refEl = $("rp-cmd-ref"), arEl = $("rp-cmd-ar"), enEl = $("rp-cmd-en");
    var stEl = $("rp-cmd-status"), link = $("rp-cmd-link");
    if (refEl) refEl.textContent = "Qurʾān " + ref + " · educational only · verify on Quran.com";
    if (arEl) { arEl.textContent = ar || ""; arEl.setAttribute("dir","rtl"); arEl.setAttribute("lang","ar"); }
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
    var seed = cache[ref] || SEED[ref] || null;
    if (seed) setUI(ref, seed.ar || "", seed.en || "", doFetch ? "…" : "On-device · educational only");
    else setUI(ref, "…", "Open Quran.com for this āyah.", (i + 1) + "/" + REFS.length);

    try {
      if (w.ClarityReminderPeakR3 && w.ClarityReminderPeakR3.st)
        w.ClarityReminderPeakR3.st.cmd = st.i;
    } catch (e) {}

    if (!doFetch || typeof fetch !== "function") return;
    if (cache[ref] && cache[ref].ar) {
      setUI(ref, cache[ref].ar, cache[ref].en, "Cached · educational only");
      return;
    }
    var parts = ref.split(":");
    if (parts.length !== 2) return;
    fetch("https://api.alquran.cloud/v1/ayah/" + parts[0] + ":" + parts[1] + "/editions/quran-uthmani,en.sahih")
      .then(function (r) { return r.json(); })
      .then(function (data) {
        var ar = "", en = "";
        try {
          var arr = data.data;
          if (Array.isArray(arr)) {
            arr.forEach(function (ed) {
              if (!ed) return;
              var id = String((ed.edition && ed.edition.identifier) || "");
              if (id.indexOf("uthmani") >= 0) ar = ed.text || ar;
              if (id.indexOf("sahih") >= 0) en = ed.text || en;
            });
          }
        } catch (e) {}
        if (ar || en) {
          cache[ref] = { ar: ar, en: en };
          setUI(ref, ar, en, "Live · educational only");
        } else if (seed) setUI(ref, seed.ar || "", seed.en || "", "Offline · Quran.com");
      })
      .catch(function () {
        if (seed) setUI(ref, seed.ar || "", seed.en || "", "Offline · Quran.com");
      });
  }

  function onBtn(act) {
    var now = Date.now();
    if (now - last < 180) return;
    last = now;
    if (act === "cmd-prev") show(st.i - 1, true);
    else if (act === "cmd-next") show(st.i + 1, true);
    else if (act === "cmd-fetch") show(st.i, true);
  }

  function mark() {
    var s = sec();
    if (!s) return null;
    s.setAttribute("data-shell-hands-off", "1");
    s.setAttribute("data-tab-owned", "reminder");
    s.setAttribute("data-section", "commands");
    s.setAttribute("data-cmd-owner", VER);
    s.setAttribute("data-island", "commands-sec02");
    return s;
  }

  /* CAPTURE on document — only cmd pills inside #rp-commands — kill the event for everyone else */
  if (!w.__RM_CMD_XWIRE_CAPTURE__) {
    w.__RM_CMD_XWIRE_CAPTURE__ = true;
    d.addEventListener("click", function (ev) {
      var t = ev.target;
      if (!t || !t.closest) return;
      var btn = t.closest("#rp-commands [data-rp='cmd-prev'], #rp-commands [data-rp='cmd-next'], #rp-commands [data-rp='cmd-fetch']");
      if (!btn) return;
      /* Hard stop — peak, root-containment, all-pills must not run */
      try {
        ev.preventDefault();
        ev.stopPropagation();
        if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
      } catch (e) {}
      mark();
      onBtn(btn.getAttribute("data-rp"));
    }, true);
  }

  function wire() {
    var s = mark();
    if (!s) return false;
    if (s.getAttribute("data-cmd-seeded") !== "1") {
      s.setAttribute("data-cmd-seeded", "1");
      show(st.i, false);
    }
    return true;
  }

  function boot() {
    if (wire()) return;
    setTimeout(wire, 80);
    setTimeout(wire, 400);
  }

  w.ClarityReminderCommands = {
    show: show, wire: wire, boot: boot, st: st, version: VER,
    owns: function (act) { return String(act || "").indexOf("cmd-") === 0; }
  };

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  d.addEventListener("clarity:tab-mounted", function (ev) {
    try {
      var t = (ev && ev.detail && ev.detail.tab) || "";
      if (t && String(t).toLowerCase() !== "reminder") return;
    } catch (e) {}
    var s = sec();
    if (s) s.removeAttribute("data-cmd-seeded");
    boot();
  });
})(window, document);
