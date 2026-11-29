/*! reminder-r6-studio · unified tafsīr tabs + prophet de-dupe · educational only — not a fatwa */
(function(w,d){
  "use strict";
  if(w.__REMINDER_R6_STUDIO__) return;
  w.__REMINDER_R6_STUDIO__=true;

  function $(id){ return d.getElementById(id); }

  function showTab(name){
    d.querySelectorAll("[data-r6-tab]").forEach(function(b){
      b.classList.toggle("is-on", b.getAttribute("data-r6-tab")===name);
    });
    d.querySelectorAll("[data-r6-panel]").forEach(function(p){
      var on=p.getAttribute("data-r6-panel")===name;
      p.hidden=!on;
      p.classList.toggle("is-on", on);
    });
  }

  function bindTabs(){
    d.querySelectorAll("[data-r6-tab]").forEach(function(b){
      if(b._r6) return;
      b._r6=true;
      b.addEventListener("click", function(){ showTab(b.getAttribute("data-r6-tab")); });
    });
  }

  /* Prophet name: only one visible panel; clear ghost nodes */
  function dedupeProphet(){
    var box=$("prophet-name-box");
    if(box){ box.innerHTML=""; box.style.display="none"; }
    var panel=$("prophet-name-display");
    if(!panel) return;
    /* remove extra arabic siblings outside panel */
    var sec=$("prophet-name-section");
    if(!sec) return;
    sec.querySelectorAll("#prophet-name-ar, #prophet-name-en, #prophet-name-meaning").forEach(function(el){
      if(!panel.contains(el)) el.remove();
    });
  }

  function boot(){
    bindTabs();
    dedupeProphet();
    showTab("live");
  }
  function onMount(ev){
    var tab="";
    try{ tab=String((ev&&ev.detail&&ev.detail.tab)||"").toLowerCase(); }catch(e){}
    if(tab && tab!=="reminder") return;
    setTimeout(boot, 50);
    setTimeout(dedupeProphet, 300);
    setTimeout(dedupeProphet, 1000);
  }
  d.addEventListener("clarity:tab-mounted", onMount);
  w.addEventListener("clarity:tab-mounted", onMount);
  if(d.readyState==="loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
})(window, document);
