/*! companion-reminder-flip-recall.js · thin · merged into Quiz desk QD2 */
(function(w,d){
  "use strict";
  w.__RFR_V1__ = "20261221QD2-MERGED";
  function quiet(){
    var s=d.getElementById("reminder-flip-recall");
    if(!s) return;
    s.setAttribute("data-merged","1");
    if(!s.querySelector(".rfr-merged-note")){
      var n=d.createElement("p"); n.className="rfr-merged-note lead";
      n.style.cssText="font-size:.88rem;margin:.5rem 0";
      n.innerHTML='Flip recall is in <strong>16 · Quiz desk → Flip recall</strong> tab. Educational only — not a fatwa.';
      var h2=s.querySelector("h2"); if(h2) h2.insertAdjacentElement("afterend",n); else s.insertBefore(n,s.firstChild);
    }
    try { if (w.ClarityQuizDesk && w.ClarityQuizDesk.boot) w.ClarityQuizDesk.boot(); } catch(e) {}
  }
  d.addEventListener("clarity:tab-mounted", function(){ setTimeout(quiet,100); setTimeout(quiet,450); });
  if(d.readyState==="loading") d.addEventListener("DOMContentLoaded", quiet); else setTimeout(quiet,0);
})(window, document);
