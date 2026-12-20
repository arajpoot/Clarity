/*! companion-reminder-reminder-shell-proof-v1.js · L3 extract from reminder-shell-proof-v1 · educational only — not a fatwa */
(function(w,d){
"use strict";
var VER="20261211REM-SHELL1";
var NEED=["rp-arkan-islam","rp-pillar-deep","rp-commands","rp-names","rp-verse","rp-samina","rp-spark","rp-pname","tafseer-studio-card","rp-seerah-block","rp-seerah-timeline-card","rp-seerah-family","rp-prophet-block","rp-char","fiqh-quiz-card","reminder-flip-recall","rp-deepen","rp-craft","rp-sources"];
function openAll(root){
  if(!root)return;
  root.querySelectorAll("section[id], #tafseer-studio-card, #fiqh-quiz-card, #reminder-flip-recall").forEach(function(el){
    el.removeAttribute("hidden");
    el.style.setProperty("display","block","important");
    el.style.setProperty("visibility","visible","important");
  });
  root.querySelectorAll(".pillar-card, .pd-desk").forEach(function(c){
    c.classList.add("is-open"); c.removeAttribute("hidden");
    c.style.setProperty("display","block","important");
  });
}
function run(){
  var root=d.getElementById("rp-root")||d.querySelector("article[data-cs-tab-body]");
  openAll(root||d);
  var miss=NEED.filter(function(id){return !d.getElementById(id);});
  if(!miss.length){ w.__REMINDER_SHELL_PROOF__={ver:VER,ok:true,miss:0}; return; }
  fetch("/companion/tabs/reminder/?shell="+Date.now(),{cache:"no-store"}).then(function(r){return r.text();}).then(function(html){
    var doc=new DOMParser().parseFromString(html,"text/html");
    var host=d.getElementById("rp-root")||d.querySelector("article[data-cs-tab-body]")||d.body;
    var added=0;
    miss.forEach(function(id){
      if(d.getElementById(id))return;
      var src=doc.getElementById(id); if(!src)return;
      try{ host.appendChild(d.importNode(src,true)); added++; }
      catch(e){ try{ host.insertAdjacentHTML("beforeend",src.outerHTML); added++; }catch(e2){} }
    });
    openAll(host);
    w.__REMINDER_SHELL_PROOF__={ver:VER,ok:true,added:added,missBefore:miss.length};
  }).catch(function(e){ w.__REMINDER_SHELL_PROOF__={ver:VER,ok:false,error:String(e)}; });
}
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",run); else run();
[200,800,1800].forEach(function(ms){setTimeout(run,ms);});
d.addEventListener("clarity:tab-mounted",function(ev){
  var tab=(ev.detail&&ev.detail.tab)||"";
  if(!tab||tab==="reminder")setTimeout(run,120);
});
})(window,document);
