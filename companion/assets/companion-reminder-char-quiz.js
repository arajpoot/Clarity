/*! companion-reminder-char-quiz.js · Reminder L2 extract · educational only — not a fatwa */
(function(w,d){
  "use strict";
  var KEY="clarity_reminder_quiz_seeker_v1";
  var GOALS={student:15,keeper:40,guide:80};
  var timerIv=null, left=30;

  function load(){ try{return JSON.parse(localStorage.getItem(KEY)||"{}");}catch(e){return{};} }
  function save(o){ try{localStorage.setItem(KEY,JSON.stringify(o));}catch(e){} }

  function paintSeeker(){
    var o=load();
    var n=Math.max(0,parseInt(o.correct||0,10)||0);
    var prog=d.getElementById("quiz-seeker-prog");
    var bar=d.getElementById("quiz-seeker-bar");
    var title=d.getElementById("quiz-seeker-title");
    var stage="seeker", nextLabel="Student at 15", goal=15;
    if(n>=GOALS.guide){ stage="guide"; nextLabel="Guide path"; goal=GOALS.guide; }
    else if(n>=GOALS.keeper){ stage="keeper"; nextLabel="next Guide at 80"; goal=GOALS.guide; }
    else if(n>=GOALS.student){ stage="student"; nextLabel="next Keeper at 40"; goal=GOALS.keeper; }
    else { nextLabel="next Student at 15"; goal=GOALS.student; }
    if(prog) prog.textContent = n>=GOALS.guide ? (n+" correct · Guide practice on this device") : (n+" · "+nextLabel);
    if(title){
      title.textContent = stage==="seeker" ? "Beginning the practice path"
        : stage==="student" ? "Student practice path"
        : stage==="keeper" ? "Keeper practice path" : "Guide practice path";
    }
    if(bar){
      var base = stage==="seeker" ? 0 : stage==="student" ? GOALS.student : stage==="keeper" ? GOALS.keeper : GOALS.guide;
      var span = stage==="seeker" ? GOALS.student : stage==="student" ? (GOALS.keeper-GOALS.student) : stage==="keeper" ? (GOALS.guide-GOALS.keeper) : 1;
      var pct = stage==="guide" ? 100 : Math.min(100, Math.round(((n-base)/span)*100));
      if(stage==="seeker") pct = Math.min(100, Math.round((n/GOALS.student)*100));
      bar.style.width = pct+"%";
    }
    d.querySelectorAll("#quiz-seeker-advance .qsa-stage").forEach(function(el){
      el.classList.toggle("is-on", el.getAttribute("data-stage")===stage);
    });
  }

  function stopTimer(){ if(timerIv){ clearInterval(timerIv); timerIv=null; } }
  function startTimer(){
    stopTimer(); left=30;
    var el=d.getElementById("quiz-seal-timer"); if(!el) return;
    el.textContent="⏱ "+left+"s"; el.classList.remove("is-low");
    timerIv=setInterval(function(){
      left--;
      if(left<=10) el.classList.add("is-low");
      if(left<=0){ stopTimer(); el.textContent="⏱ Time · reflect, then Next"; return; }
      el.textContent="⏱ "+left+"s";
    },1000);
  }

  function forceChar(){
    var sec=d.getElementById("rp-char");
    if(sec){
      sec.setAttribute("data-path-min","seeker");
      sec.style.setProperty("display","block","important");
      sec.style.setProperty("visibility","visible","important");
    }
    var taj=d.getElementById("rp-char-tajalliyat");
    if(taj){
      taj.style.setProperty("display","block","important");
      taj.style.setProperty("visibility","visible","important");
    }
    var ifr=d.querySelector("#rp-char-tajalliyat iframe, #rp-char .lecture-frame iframe");
    if(ifr){
      ifr.style.setProperty("display","block","important");
      ifr.style.setProperty("min-height","220px","important");
      /* auto-load removed · fold controller owns src */
    }
  }

  function watchAnswers(){
    var root=d.getElementById("fiqh-quiz-card"); if(!root||root.__seekerH) return;
    root.__seekerH=true;
    root.addEventListener("click", function(ev){
      var t=ev.target;
      if(!t||!t.closest) return;
      if(t.closest("[data-quiz-act='next']")) { setTimeout(startTimer,100); return; }
      var opt=t.closest("#quiz-seal-options button, .quiz-seal-opts button");
      if(opt){
        stopTimer();
        setTimeout(function(){
          var fb=d.getElementById("quiz-seal-feedback");
          var tx=(fb&&fb.textContent||"").toLowerCase();
          if(/correct|well done|right\b|ṣaḥīḥ/.test(tx) && !opt.__c){
            opt.__c=true;
            var o=load(); o.correct=(parseInt(o.correct||0,10)||0)+1; save(o); paintSeeker();
          }
        },150);
      }
    });
    var q=d.getElementById("quiz-seal-question");
    if(q && w.MutationObserver){
      new MutationObserver(function(){
        if(q.textContent && q.textContent.trim().length>8 && !/Loading/i.test(q.textContent)) startTimer();
      }).observe(q,{childList:true,characterData:true,subtree:true});
    }
  }

  function boot(){
    forceChar(); paintSeeker(); watchAnswers();
    var q=d.getElementById("quiz-seal-question");
    if(q && q.textContent && !/Loading/i.test(q.textContent)) startTimer();
  }
  if(d.readyState==="loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  [120,500,1500].forEach(function(ms){ setTimeout(boot,ms); });
  d.addEventListener("clarity:tab-mounted", function(ev){
    var t=(ev.detail&&ev.detail.tab)||"";
    if(!t||t==="reminder"){
      var root=d.getElementById("fiqh-quiz-card"); if(root) root.__seekerH=false;
      boot();
    }
  });
})(window, document);
