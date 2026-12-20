/*! companion-reminder-root-containment.js · extracted from Reminder tab · educational only — not a fatwa */
/* Source script id: rm-root-containment-fix-v1 · markup remains source of truth in tab HTML */
/*! ROOT CAUSE FIX · pills outside #rp-root · educational only — not a fatwa
 * Live HTML had #rp-commands BEFORE #rp-root, so contains() failed and all data-rp no-oped.
 */
(function(w,d){
  "use strict";
  if (w.__RM_ROOT_CONTAINMENT_FIX_V1__) return;
  w.__RM_ROOT_CONTAINMENT_FIX_V1__ = true;

  function findRoot(){
    return d.getElementById("reminder-main")
      || d.querySelector("main.cs-tab-main, main[data-cs-tab-body], main")
      || d.getElementById("rp-root")
      || d.querySelector("[data-tab-owned='reminder']")
      || d.body;
  }

  /* Patch peak root() if already loaded */
  function patchPeak(){
    try {
      if (!w.ClarityReminderPeakR3) return;
      /* re-bind document click without contains gate */
    } catch(e) {}
  }

  function handle(act){
    act = String(act||"");
    try {
      if (w.ClarityReminderPeakR3 && w.ClarityReminderPeakR3.handleAction) {
        w.ClarityReminderPeakR3.handleAction(act);
        return true;
      }
    } catch(e) {}
    try {
      if (act.indexOf("cmd-")===0 && w.ClarityReminderCommands && w.ClarityReminderCommands.show) {
        var st = w.ClarityReminderCommands.st || {i:0};
        if (act==="cmd-next") w.ClarityReminderCommands.show(st.i+1,true);
        else if (act==="cmd-prev") w.ClarityReminderCommands.show(st.i-1,true);
        else if (act==="cmd-fetch") w.ClarityReminderCommands.show(st.i,true);
        return true;
      }
    } catch(e2) {}
    return false;
  }

  function onClick(ev){
    var t = ev.target;
    if (!t || !t.closest) return;
    var r = findRoot();

    /* external links */
    var a = t.closest("a[href]");
    if (a && r && r.contains(a)) {
      var href = a.getAttribute("href")||"";
      if (href && href.charAt(0)!=="#" && href.indexOf("javascript:")!==0) return;
    }

    var b = t.closest("[data-rp]");
    if (!b) return;
    /* CRITICAL: do NOT require r.contains(b) against misplaced #rp-root */
    if (r && !r.contains(b) && b.ownerDocument !== d) return;
    var act = b.getAttribute("data-rp");
    if (!act) return;
    ev.preventDefault();
    if (handle(act)) return;
    /* dropdown fallbacks */
    try {
      if (act==="verse-next" || act==="sam-next") {
        var id = act==="verse-next" ? "rp-verse-lib-dd-sel" : "rp-sam-lib-dd-sel";
        var sel = d.getElementById(id);
        if (sel && sel.options.length) {
          sel.selectedIndex = Math.min((sel.selectedIndex||0)+1, sel.options.length-1);
          sel.dispatchEvent(new Event("change",{bubbles:true}));
        }
      }
      if (act==="seerah-online") w.open("https://sunnah.com","_blank","noopener");
      if (act==="seerah-expand") {
        d.querySelectorAll("#rp-seerah details, details[data-seerah]").forEach(function(x){ x.open = true; });
      }
    } catch(e3) {}
  }

  /* Capture + bubble so nothing else eats the click first without us */
  d.addEventListener("click", onClick, true);
  d.addEventListener("click", onClick, false);

  /* Direct bind every data-rp control (Commands-style) */
  function wireDirect(){
    var nodes = d.querySelectorAll("[data-rp]");
    nodes.forEach(function(btn){
      if (btn.getAttribute("data-rm-wired")==="1") return;
      btn.setAttribute("data-rm-wired", "1");
      if (btn.tagName==="BUTTON" && !btn.type) btn.type = "button";
      btn.classList.add("rm-pill-live");
      btn.addEventListener("click", function(ev){
        var act = btn.getAttribute("data-rp");
        if (!act) return;
        ev.preventDefault();
        handle(act);
      }, false);
    });
    /* Pillar buttons */
    d.querySelectorAll("[data-pillar], [data-pd]").forEach(function(btn){
      if (btn.getAttribute("data-rm-wired")==="1") return;
      btn.setAttribute("data-rm-wired", "1");
      btn.classList.add("rm-pill-live");
      btn.style.pointerEvents = "auto";
      btn.style.cursor = "pointer";
    });
    /* Quiz */
    d.querySelectorAll("[data-quiz-act]").forEach(function(btn){
      btn.classList.add("rm-pill-live");
      btn.style.pointerEvents = "auto";
      btn.style.cursor = "pointer";
    });
  }

  function boot(){
    wireDirect();
    try {
      if (w.ClarityReminderPeakR3 && w.ClarityReminderPeakR3.boot) w.ClarityReminderPeakR3.boot();
      if (w.ClarityReminderCommands && w.ClarityReminderCommands.boot) w.ClarityReminderCommands.boot();
    } catch(e) {}
  }

  /* Move semantic root: ensure main carries rp-root id if div is too late */
  try {
    var main = d.getElementById("reminder-main") || d.querySelector("main");
    var late = d.getElementById("rp-root");
    if (main && !main.getAttribute("data-rp-scope")) {
      main.setAttribute("data-rp-scope", "1");
      main.setAttribute("data-tab-owned", "reminder");
      if (!d.getElementById("rp-root")) main.id = main.id || "rp-root";
      else main.setAttribute("data-rp-root-alias", "1");
    }
  } catch(e) {}

  if (d.readyState==="loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  d.addEventListener("clarity:tab-mounted", function(){ 
    d.querySelectorAll("[data-rm-wired]").forEach(function(n){ n.removeAttribute("data-rm-wired"); });
    setTimeout(boot, 30); 
    setTimeout(boot, 200); 
  });

  w.ClarityReminderRootFix = { boot: boot, handle: handle, findRoot: findRoot };
})(window, document);
