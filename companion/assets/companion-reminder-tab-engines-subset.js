/*! companion-reminder-tab-engines-subset.js · extracted from Reminder tab · educational only — not a fatwa */
/* Source script id: rm-tab-engines-subset-v1 · markup remains source of truth in tab HTML */
/*! Reminder-scoped educational engines subset · GOV-ENG-OWN-1 P1
 * Port of companion-tab-engines selectors limited to tab root — not a fatwa
 */
(function(w,d){
  "use strict";
  if (w.__RM_TAB_ENGINES_SUBSET_V1__) return;
  w.__RM_TAB_ENGINES_SUBSET_V1__ = true;

  var QURAN_API = "https://api.alquran.cloud/v1/ayah/";
  var AYAH_POOL = ["2:153","2:186","3:8","13:28","16:125","17:80","39:53","94:5","112:1"];
  var HADITH_SPARKS = [
    { t: "Actions are but by intention.", s: "Bukhārī & Muslim — educational; verify on Sunnah.com" },
    { t: "Make things easy and do not make them difficult.", s: "Bukhārī — educational; verify on Sunnah.com" },
    { t: "The strong person is the one who controls himself when angry.", s: "Bukhārī & Muslim — educational; verify on Sunnah.com" }
  ];

  function root() {
    return d.getElementById("reminder-main")
      || d.querySelector("main.cs-tab-main, main[data-cs-tab-body], main")
      || d.getElementById("rp-root")
      || d.querySelector("[data-tab-owned='reminder']")
      || d.querySelector("article[data-cs-tab-body]")
      || d.body;
  }
  function q(sel, r){ try { return (r||root()||d).querySelector(sel); } catch(e){ return null; } }
  function qa(sel, r){ try { return Array.prototype.slice.call((r||root()||d).querySelectorAll(sel)); } catch(e){ return []; } }

  var st = { ayah: 0, hadith: 0 };

  function setText(el, text){ if (el) el.textContent = text; }

  function fetchAyah(ref, cb){
    ref = String(ref||"").replace(/\s+/g,"");
    var url = QURAN_API + encodeURIComponent(ref) + "/editions/quran-uthmani,en.sahih";
    fetch(url).then(function(r){ return r.json(); }).then(function(j){
      var ar="", en="";
      try {
        var data = j.data;
        if (Array.isArray(data)) {
          data.forEach(function(ed){
            if (ed && ed.edition && /uthmani/i.test(ed.edition.identifier||"")) ar = ed.text||"";
            if (ed && ed.edition && /sahih|en\./i.test(ed.edition.identifier||"")) en = ed.text||"";
            if (!en && ed && ed.edition && (ed.edition.language==="en")) en = ed.text||"";
          });
        }
      } catch(e) {}
      cb(ar, en, ref);
    }).catch(function(){ cb("", "", ref); });
  }

  function paintVerse(r){
    r = r || root(); if (!r) return;
    var ref = AYAH_POOL[st.ayah % AYAH_POOL.length];
    var refEl = q("[data-verse-ref]", r);
    var arEl = q("[data-verse-ar]", r);
    var enEl = q("[data-verse-en]", r);
    var stEl = q("[data-verse-status]", r);
    setText(refEl, ref);
    setText(stEl, "Loading…");
    fetchAyah(ref, function(ar, en, rf){
      setText(arEl, ar || "");
      setText(enEl, en || "");
      setText(stEl, ar ? ("Live · " + rf + " · educational only") : ("On-device ref · " + rf));
    });
  }

  function paintHadith(r){
    r = r || root(); if (!r) return;
    var h = HADITH_SPARKS[st.hadith % HADITH_SPARKS.length];
    setText(q("[data-hadith-text]", r), h.t);
    setText(q("[data-hadith-src]", r), h.s);
  }

  function bind(r){
    r = r || root(); if (!r || r.getAttribute("data-rm-eng-bound")==="1") return;
    r.setAttribute("data-rm-eng-bound", "1");
    r.addEventListener("click", function(ev){
      var t = ev.target && ev.target.closest && ev.target.closest("[data-verse-next],[data-hadith-next],[data-seerah-next]");
      if (!t || !r.contains(t)) return;
      ev.preventDefault();
      if (t.hasAttribute("data-verse-next")) { st.ayah++; paintVerse(r); }
      if (t.hasAttribute("data-hadith-next")) { st.hadith++; paintHadith(r); }
    });
  }

  function boot(){
    var r = root();
    if (!r) return false;
    r.setAttribute("data-tab-owned", "reminder");
    r.setAttribute("data-shell-hands-off", "1");
    bind(r);
    /* only paint generic data-* nodes if present — peak-r3 owns main plaques */
    if (q("[data-verse-ref]", r)) paintVerse(r);
    if (q("[data-hadith-text]", r)) paintHadith(r);
    try {
      if (w.ClarityReminderPeakR3 && w.ClarityReminderPeakR3.boot) w.ClarityReminderPeakR3.boot();
    } catch(e) {}
    return true;
  }

  function schedule(){
    boot();
    setTimeout(boot, 80);
    setTimeout(boot, 400);
    setTimeout(boot, 1200);
  }

  w.ClarityReminderEngines = { boot: boot, paintVerse: paintVerse, paintHadith: paintHadith, st: st };

  d.addEventListener("clarity:tab-mounted", function(ev){
    try {
      var tab = (ev && ev.detail && ev.detail.tab) || "";
      if (tab && String(tab).toLowerCase() !== "reminder") return;
    } catch(e) {}
    var r = root();
    if (r) r.removeAttribute("data-rm-eng-bound");
    schedule();
  });
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", schedule);
  else schedule();
})(window, document);
