/*! companion-reminder-commands-direct.js · extracted from Reminder tab · educational only — not a fatwa */
/* Source script id: rm-commands-direct-v1 · markup remains source of truth in tab HTML */
/*! Reminder Commands direct controller · standalone + shell · not a fatwa
 * Binds Prev/Next/Fetch without relying on document capture or root() alone.
 */
(function(w,d){
  "use strict";
  if (w.__RM_COMMANDS_DIRECT_V1__) return;
  w.__RM_COMMANDS_DIRECT_V1__ = true;

  var REFS = [
    "2:153","2:186","3:8","3:102","3:200","4:1","4:36","4:59","4:103","5:1",
    "5:35","8:24","9:119","13:28","16:125","17:80","22:77","24:56","33:41","33:70",
    "39:53","49:10","49:12","57:20","59:18","64:16","73:20","94:5","103:1","112:1"
  ];
  var st = { i: 0 };
  var cache = {};

  function $(id){ return d.getElementById(id); }

  function setUI(ref, ar, en, status){
    var refEl = $("rp-cmd-ref");
    var arEl = $("rp-cmd-ar");
    var enEl = $("rp-cmd-en");
    var stEl = $("rp-cmd-status");
    var link = $("rp-cmd-link");
    var parts = String(ref).split(":");
    if (refEl) refEl.textContent = "Qurʾān " + ref + " · Saheeh International · educational only";
    if (arEl) { arEl.textContent = ar || ""; arEl.setAttribute("dir","rtl"); arEl.setAttribute("lang","ar"); }
    if (enEl) enEl.textContent = en || "";
    if (stEl) stEl.textContent = status || "";
    if (link && parts.length === 2) {
      link.href = "https://quran.com/" + parts[0] + "/" + parts[1];
      link.textContent = "Quran.com";
    }
    var sel = $("rp-cmd-lib-dd-sel");
    if (sel) {
      var idx = REFS.indexOf(ref);
      if (idx >= 0) {
        /* match option by value or text */
        for (var o = 0; o < sel.options.length; o++) {
          if (String(sel.options[o].value) === String(idx) || (sel.options[o].textContent||"").indexOf(ref) >= 0) {
            sel.selectedIndex = o;
            break;
          }
        }
      }
    }
  }

  function fetchAyah(ref){
    var url = "https://api.alquran.cloud/v1/ayah/" + encodeURIComponent(ref) + "/editions/quran-uthmani,en.sahih";
    return fetch(url).then(function(r){ return r.json(); }).then(function(j){
      var ar = "", en = "";
      var data = j && j.data;
      if (Array.isArray(data)) {
        data.forEach(function(ed){
          if (!ed) return;
          var id = (ed.edition && ed.edition.identifier) || "";
          if (/uthmani/i.test(id)) ar = ed.text || ar;
          if (/sahih|en\.sahih/i.test(id) || (ed.edition && ed.edition.language === "en")) en = ed.text || en;
        });
      }
      return { ar: ar, en: en };
    });
  }

  function show(i, doFetch){
    if (!REFS.length) return;
    st.i = ((i % REFS.length) + REFS.length) % REFS.length;
    var ref = REFS[st.i];
    var seed = cache[ref];
    if (seed && seed.ar) setUI(ref, seed.ar, seed.en, seed.live ? "Live · Uthmani + Saheeh International" : "On-device");
    else setUI(ref, "…", "Loading…", "Fetching…");
    if (!doFetch && seed && seed.ar) return;
    if ($("rp-cmd-status")) $("rp-cmd-status").textContent = "Fetching from educational API…";
    fetchAyah(ref).then(function(x){
      cache[ref] = { ar: x.ar, en: x.en, live: true };
      setUI(ref, x.ar || "…", x.en || "", x.ar ? "Live · Uthmani + Saheeh International" : "Offline · open Quran.com");
    }).catch(function(){
      setUI(ref, (seed && seed.ar) || "…", (seed && seed.en) || "", "Offline · open Quran.com");
    });
    /* keep peak state in sync if present */
    try {
      if (w.ClarityReminderPeakR3 && w.ClarityReminderPeakR3.st) {
        w.ClarityReminderPeakR3.st.cmd = st.i;
      }
    } catch(e) {}
  }

  function onBtn(act){
    if (act === "cmd-prev") show(st.i - 1, true);
    else if (act === "cmd-next") show(st.i + 1, true);
    else if (act === "cmd-fetch") show(st.i, true);
  }

  function wire(){
    var sec = $("rp-commands");
    if (!sec) return false;
    if (sec.getAttribute("data-cmd-direct") === "1") return true;
    sec.setAttribute("data-cmd-direct", "1");

    /* Direct listeners on each control — never depend on capture delegation */
    sec.querySelectorAll("[data-rp='cmd-prev'],[data-rp='cmd-next'],[data-rp='cmd-fetch']").forEach(function(btn){
      btn.setAttribute("type", "button");
      btn.classList.add("rm-pill-live");
      btn.addEventListener("click", function(ev){
        ev.preventDefault();
        ev.stopPropagation();
        onBtn(btn.getAttribute("data-rp"));
      }, false);
    });

    var sel = $("rp-cmd-lib-dd-sel");
    if (sel && !sel.getAttribute("data-cmd-direct")) {
      sel.setAttribute("data-cmd-direct", "1");
      sel.addEventListener("change", function(){
        var v = parseInt(sel.value, 10);
        if (!isNaN(v)) show(v, true);
        else {
          var t = sel.options[sel.selectedIndex] && sel.options[sel.selectedIndex].textContent || "";
          var m = t.match(/(\d+:\d+)/);
          if (m) {
            var idx = REFS.indexOf(m[1]);
            if (idx >= 0) show(idx, true);
          }
        }
      });
    }

    /* Seed first āyah */
    show(0, true);
    return true;
  }

  function boot(){
    if (wire()) return;
    setTimeout(wire, 100);
    setTimeout(wire, 500);
  }

  w.ClarityReminderCommands = { show: show, wire: wire, boot: boot, st: st };

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  d.addEventListener("clarity:tab-mounted", function(ev){
    try {
      var t = (ev && ev.detail && ev.detail.tab) || "";
      if (t && String(t).toLowerCase() !== "reminder") return;
    } catch(e) {}
    var sec = $("rp-commands");
    if (sec) sec.removeAttribute("data-cmd-direct");
    boot();
  });
})(window, document);
