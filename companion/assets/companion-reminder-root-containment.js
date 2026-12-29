/*! companion-reminder-root-containment.js · REMINDER-FORTRESS-20261228
 * §X1: skip islands; no dual bubble; no pillar rebind
 * GOV-20261228-TAWHEED-FORTRESS
 */
(function(w,d){
  "use strict";
  var VER="REMINDER-FORTRESS-20261228";
  w.__RM_ROOT_CONTAINMENT_FIX_V1__=VER;
  var SKIP_CMD={"cmd-prev":1,"cmd-next":1,"cmd-fetch":1};
  function handle(act){
    act=String(act||"");
    if(SKIP_CMD[act]||act.indexOf("cmd-")===0)return false;
    try{if(w.ClarityReminderPeakR3&&typeof w.ClarityReminderPeakR3.handleAction==="function"){w.ClarityReminderPeakR3.handleAction(act);return true}}catch(e){}
    return false;
  }
  function onClick(ev){
    var t=ev.target;if(!t||!t.closest)return;
    if(t.closest("#rp-commands,#rp-arkan-islam,#rp-pillar-deep,#rp-tawheed-desk,#rp-names,#rp-quran-path,#rp-seerah-desk,#rp-pname,#tafseer-studio-card,#fiqh-quiz-card,#reminder-flip-recall,#rp-deepen"))return;
    var b=t.closest("[data-rp]");if(!b)return;
    var act=b.getAttribute("data-rp");if(!act||SKIP_CMD[act]||act.indexOf("cmd-")===0)return;
    try{ev.preventDefault()}catch(e){}
    handle(act);
  }
  if(!w.__RM_ROOT_FORT_ONE__){w.__RM_ROOT_FORT_ONE__=true;d.addEventListener("click",onClick,true)}
  w.ClarityReminderRootFix={handle:handle,version:VER};
})(window,document);
