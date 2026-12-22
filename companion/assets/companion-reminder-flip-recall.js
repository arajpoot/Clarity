/*! companion-reminder-flip-recall.js · thin QD3 · merged into Quiz desk */
(function(w,d){
  "use strict";
  w.__RFR_V1__ = "20261221QD3-MERGED";
  function quiet(){
    var s=d.getElementById("reminder-flip-recall");
    if(!s) return;
    s.setAttribute("data-merged","1");
    try { if (w.ClarityQuizDesk && w.ClarityQuizDesk.boot) w.ClarityQuizDesk.boot(); } catch(e) {}
  }
  d.addEventListener("clarity:tab-mounted", function(){ setTimeout(quiet,80); setTimeout(quiet,400); });
  if(d.readyState==="loading") d.addEventListener("DOMContentLoaded", quiet); else setTimeout(quiet,0);
})(window, document);
