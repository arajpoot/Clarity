/*! companion-reminder-fortress-v1.js · REMINDER-FORTRESS-20261228
 * Full Reminder tab compliance with GOV-20261228-TAWHEED-FORTRESS
 * §T0–T2 · §I1 islands · §D1 honesty · §B1 contract stamp · §H1 no grade-of-iman UI claims
 * Additive only (§R2) · educational only — not a fatwa
 */
(function(w,d){
  "use strict";
  var VER="REMINDER-FORTRESS-20261228";
  var CONTRACT="GOV-20261228-TAWHEED-FORTRESS";
  if(w.__RM_FORTRESS_V1__===VER)return;w.__RM_FORTRESS_V1__=VER;

  var ISLANDS=[
    {id:"rp-tawheed-desk",section:"tawheed-desk"},
    {id:"rp-commands",section:"commands"},
    {id:"rp-arkan-islam",section:"five-pillars-lived"},
    {id:"rp-pillar-deep",section:"five-pillars-desks"},
    {id:"rp-names",section:"asma-names"},
    {id:"rp-quran-path",section:"quran-path"},
    {id:"rp-seerah-desk",section:"seerah-desk"},
    {id:"rp-pname",section:"prophet-daily-name"},
    {id:"tafseer-studio-card",section:"tafsir-studio"},
    {id:"fiqh-quiz-card",section:"fiqh-quiz"},
    {id:"reminder-flip-recall",section:"flip-recall"},
    {id:"rp-deepen",section:"one-minute-deepen"}
  ];

  function markRoot(){
    var root=d.documentElement;if(!root)return;
    root.setAttribute("data-governance",CONTRACT);
    root.setAttribute("data-gov-model",CONTRACT);
    root.setAttribute("data-gov-invoke","Bismillāh");
    root.setAttribute("data-gov-alias","TAWHEED_FORTRESS");
    root.setAttribute("data-gov-page-ui","GOV-PAGE-UI-1");
    root.setAttribute("data-gov-fortress",VER);
    root.setAttribute("data-clarity-room",root.getAttribute("data-clarity-room")||"companion");
    root.setAttribute("data-clarity-tab",root.getAttribute("data-clarity-tab")||"reminder");
    if(!root.getAttribute("data-self-contained"))root.setAttribute("data-self-contained","reminder");
  }

  function markIsland(spec){
    var el=d.getElementById(spec.id);if(!el)return false;
    el.setAttribute("data-shell-hands-off","1");
    el.setAttribute("data-tab-owned","reminder");
    if(!el.getAttribute("data-section"))el.setAttribute("data-section",spec.section);
    el.setAttribute("data-island",spec.section);
    el.setAttribute("data-gov-clause","GOV-I1");
    el.setAttribute("data-gov-contract",CONTRACT);
    if(!el.getAttribute("data-build-seal"))el.setAttribute("data-build-seal",VER+"-"+spec.section);
    return true;
  }

  function ensureHonesty(el,key){
    if(!el||el.querySelector("[data-gov-edu='"+key+"']"))return;
    var p=d.createElement("p");
    p.className="edu-chip rp-edu";
    p.setAttribute("data-gov-edu",key);
    p.setAttribute("data-gov-clause","GOV-D1");
    p.textContent="Educational only — not a fatwa · not a grade of īmān · prefer a local teacher for personal rulings · verify sources";
    el.appendChild(p);
  }

  function softenGradeLanguage(){
    /* §T1 / §H1: do not rewrite large bodies; only flag data attribute for CSS if needed */
    try{
      d.querySelectorAll("[data-ladder-title]").forEach(function(n){
        n.setAttribute("data-gov-t1","study-aid-not-iman-grade");
      });
    }catch(e){}
  }

  function fill(){
    markRoot();
    ISLANDS.forEach(markIsland);
    ensureHonesty(d.getElementById("rp-commands"),"commands");
    ensureHonesty(d.getElementById("fiqh-quiz-card"),"fiqh-quiz");
    ensureHonesty(d.getElementById("rp-tawheed-desk"),"tawheed");
    softenGradeLanguage();
    try{
      w.__CLARITY_GOV_REMINDER__={
        contract:CONTRACT,fill:VER,islands:ISLANDS.map(function(x){return x.id}),
        educational_only:true,not_a_fatwa:true,not_a_grade_of_iman:true
      };
    }catch(e){}
  }

  function boot(){fill();setTimeout(fill,100);setTimeout(fill,500)}
  if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",boot);else boot();
  d.addEventListener("clarity:tab-mounted",function(ev){
    try{var t=(ev&&ev.detail&&ev.detail.tab)||"";if(t&&String(t).toLowerCase()!=="reminder")return}catch(e){}
    setTimeout(fill,40);setTimeout(fill,280);
  });
})(window,document);
