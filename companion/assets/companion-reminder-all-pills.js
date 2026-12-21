/*! companion-reminder-all-pills.js · extracted from Reminder tab · educational only — not a fatwa */
/* Source script id: rm-all-pills-direct-v1 · markup remains source of truth in tab HTML */
/*! Reminder · all data-rp pills direct bind · standalone + shell · not a fatwa */
(function(w,d){
  "use strict";
  if (w.__RM_ALL_PILLS_DIRECT_V1__) return;
  w.__RM_ALL_PILLS_DIRECT_V1__ = true;

  function root(){
    return d.getElementById("rp-root") ||
      d.querySelector("[data-tab-owned='reminder']") ||
      d.getElementById("reminder-main");
  }

  function ((String(act||"").indexOf("pname-")===0 && w.ClarityPNameSection && w.ClarityPNameSection.act(act)) || peakAction(act)){
    if (String(act||"").indexOf("verse-")===0 && w.ClarityVerseSection) {
      try { return w.ClarityVerseSection.act(act); } catch(e) {}
    }
    try {
      if (w.ClarityReminderPeakR3 && typeof w.ClarityReminderPeakR3.handleAction === "function") {
        w.ClarityReminderPeakR3.handleAction(act);
        return true;
      }
    } catch (e) {}
    return false;
  }

  function peakBoot(){
    try {
      if (w.ClarityReminderPeakR3 && w.ClarityReminderPeakR3.boot) w.ClarityReminderPeakR3.boot();
      if (w.ClarityReminderCommands && w.ClarityReminderCommands.boot) w.ClarityReminderCommands.boot();
    } catch (e) {}
  }

  /* Lightweight fallbacks when peak not ready */
  function fallback(act, btn){
    act = String(act || "");
    /* Commands handled by ClarityReminderCommands */
    if (act.indexOf("cmd-") === 0) {
      try {
        if (w.ClarityReminderCommands && w.ClarityReminderCommands.show) {
          var st = w.ClarityReminderCommands.st || { i: 0 };
          if (act === "cmd-next") w.ClarityReminderCommands.show(st.i + 1, true);
          else if (act === "cmd-prev") w.ClarityReminderCommands.show(st.i - 1, true);
          else if (act === "cmd-fetch") w.ClarityReminderCommands.show(st.i, true);
          return true;
        }
      } catch (e) {}
    }
    /* Dropdown advance helpers */
    var map = {
      "verse-next": "rp-verse-lib-dd-sel",
      "sam-next": "rp-sam-lib-dd-sel",
      "name-next": null
    };
    if (act === "verse-next" || act === "sam-next") {
      var id = act === "verse-next" ? "rp-verse-lib-dd-sel" : "rp-sam-lib-dd-sel";
      var sel = d.getElementById(id);
      if (sel && sel.options && sel.options.length) {
        var i = sel.selectedIndex;
        if (i < 0) i = 0;
        i = Math.min(i + 1, sel.options.length - 1);
        sel.selectedIndex = i;
        try { sel.dispatchEvent(new Event("change", { bubbles: true })); } catch (e2) {}
        return true;
      }
    }
    if (act === "verse-fetch" || act === "sam-fetch") {
      var sid = act === "verse-fetch" ? "rp-verse-lib-dd-sel" : "rp-sam-lib-dd-sel";
      var s2 = d.getElementById(sid);
      if (s2) {
        try { s2.dispatchEvent(new Event("change", { bubbles: true })); } catch (e3) {}
        return true;
      }
    }
    /* Seerah expand: open details */
    if (act === "seerah-expand") {
      var det = d.querySelector("#rp-seerah details, #rp-seerah-timeline details, details.seerah-expand");
      if (det) { det.open = true; return true; }
    }
    if (act === "seerah-online") {
      try { w.open("https://sunnah.com", "_blank", "noopener"); return true; } catch (e4) {}
    }
    return false;
  }

  function onClick(ev){
    var t = ev.target;
    if (!t || !t.closest) return;
    var r = root();
    if (!r) return;

    /* External links always allowed */
    var a = t.closest("a[href]");
    if (a && r.contains(a)) {
      var href = a.getAttribute("href") || "";
      if (href && href.charAt(0) !== "#" && href.indexOf("javascript:") !== 0) return;
    }

    var b = t.closest("[data-rp]");
    if (!b || !r.contains(b)) return;
    var act = b.getAttribute("data-rp");
    if (!act) return;

    ev.preventDefault();
    /* do not stopPropagation so other tab engines can observe if needed */

    if (((String(act||"").indexOf("pname-")===0 && w.ClarityPNameSection && w.ClarityPNameSection.act(act)) || peakAction(act))) return;
    fallback(act, b);
  }

  function stylePills(r){
    r = r || root();
    if (!r) return;
    r.querySelectorAll(".rp-btn, a.rp-btn, [data-rp]").forEach(function(el){
      el.classList.add("rm-pill-live");
      if (el.tagName === "BUTTON" && !el.getAttribute("type")) el.setAttribute("type", "button");
    });
  }

  function wire(){
    var r = root();
    if (!r) return false;
    if (r.getAttribute("data-all-pills") === "1") {
      stylePills(r);
      return true;
    }
    r.setAttribute("data-all-pills", "1");
    r.addEventListener("click", onClick, false);
    stylePills(r);
    peakBoot();
    return true;
  }

  function boot(){
    if (wire()) return;
    setTimeout(wire, 80);
    setTimeout(wire, 300);
    setTimeout(wire, 900);
  }

  w.ClarityReminderAllPills = { boot: boot, wire: wire, peakAction: peakAction };

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  d.addEventListener("clarity:tab-mounted", function(ev){
    try {
      var t = (ev && ev.detail && ev.detail.tab) || "";
      if (t && String(t).toLowerCase() !== "reminder") return;
    } catch (e) {}
    var r = root();
    if (r) r.removeAttribute("data-all-pills");
    boot();
  });
})(window, document);
