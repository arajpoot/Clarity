/*! companion-reminder-flip-recall.js · thin · merged into Quiz desk QD1 */
(function(w,d){
  "use strict";
  w.__RFR_V1__ = "20261221QD1-MERGED";
  function quiet(){
    var s=d.getElementById("reminder-flip-recall");
    if(!s) return;
    s.setAttribute("data-merged","1");
    if(!s.querySelector(".rfr-merged-note")){
      var n=d.createElement("p"); n.className="rfr-merged-note lead";
      n.style.cssText="font-size:.88rem;margin:.5rem 0";
      n.innerHTML='Flip recall now lives in <strong>Quiz desk → Flip recall</strong> tab. Educational only — not a fatwa.';
      var h2=s.querySelector("h2"); if(h2) h2.insertAdjacentElement("afterend",n); else s.insertBefore(n,s.firstChild);
    }
    if(w.ClarityQuizDesk && w.ClarityQuizDesk.wire) try{ w.ClarityQuizDesk.wire(); }catch(e){}
  }
  d.addEventListener("clarity:tab-mounted", function(){ setTimeout(quiet,120); });
  if(d.readyState==="loading") d.addEventListener("DOMContentLoaded", quiet); else setTimeout(quiet,0);
})(window, document);
