/*! companion-reminder-reminder-peak-rewire-v1.js · L3 extract from reminder-peak-rewire-v1 · educational only — not a fatwa */
(function(w,d){
  "use strict";
  function bootPeak(){
    try{
      if(w.ClarityReminderPeakR3 && typeof w.ClarityReminderPeakR3.boot==="function"){ w.ClarityReminderPeakR3.boot(); return true; }
      if(w.ClarityReminderPeakR3 && typeof w.ClarityReminderPeakR3.paintAll==="function"){ w.ClarityReminderPeakR3.paintAll(); return true; }
    }catch(e){}
    return false;
  }
  function dedupeSeeker(){
    var keep=d.getElementById("quiz-seeker-advance");
    d.querySelectorAll("#fiqh-quiz-card .quiz-seeker-card").forEach(function(el){
      if(keep && el!==keep){ el.setAttribute("data-seeker-dup","1"); el.style.display="none"; }
    });
  }
  function run(){ bootPeak(); dedupeSeeker(); }
  run();
  [120,500,1200].forEach(function(ms){ setTimeout(run,ms); });
  d.addEventListener("clarity:tab-mounted", function(ev){
    var t=(ev.detail&&ev.detail.tab)||"";
    if(!t||t==="reminder"){ run(); setTimeout(run,200); }
  });
})(window, document);

 document.addEventListener("clarity:tab-mounted", function(){ setTimeout(function(){ try{ if(window.ClarityReminderPeakR3&&ClarityReminderPeakR3.paintAll)ClarityReminderPeakR3.paintAll(); if(window.ClarityReminderPeakR3&&ClarityReminderPeakR3.boot)ClarityReminderPeakR3.boot(); }catch(e){} }, 60); });
