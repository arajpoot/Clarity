/*! companion-reminder-quiz-engine.js · deep deck · Reminder sections + craft teachback
 * BUILD_SEAL QUIZ-DEEP-DECK-20261221 · educational only — not a fatwa · not a grade of iman
 */
(function (w, d) {
  "use strict";
  w.__NOTES_QUIZ_SEAL_V3__ = "QUIZ-DEEP-DECK-20261221";
  w.__RM_QUIZ_DESK_V1__ = "QUIZ-DEEP-DECK-20261221";
  var BANK = [
  {"q":"How many pillars of Islam are classically taught?","opts":["3","4","5","7"],"a":2,"topic":"Pillars","level":"beginner","teach":"The five pillars are shahada, salah, zakat, sawm, and hajj — a map of practice, not a fatwa for every detail.","cite":"Pillars literacy · educational"},
  {"q":"The first pillar (shahada) is primarily…","opts":["A travel permit","Testimony of faith in Allah and His Messenger","Only a cultural slogan","A tax form"],"a":1,"topic":"Pillars","level":"beginner","teach":"Shahada is the door of faith: no deity but Allah, and Muhammad is His Messenger.","cite":"Pillars desk · educational"},
  {"q":"How many obligatory prayers are there each day?","opts":["3","4","5","6"],"a":2,"topic":"Pillars","level":"beginner","teach":"Five prescribed daily prayers: Fajr, Dhuhr, Asr, Maghrib, Isha.","cite":"Salah literacy · educational"},
  {"q":"Wudu is…","opts":["Optional decoration","Ritual purification before salah when required","Only for Hajj","Only on Fridays"],"a":1,"topic":"Pillars","level":"beginner","teach":"Wudu prepares the body for prayer; details of each school belong with a teacher.","cite":"Taharah literacy · educational"},
  {"q":"Zakat is best described as…","opts":["Optional tip only","Worship and purification of wealth for those who meet its conditions","A secular income tax identical everywhere","Only for Ramadan"],"a":1,"topic":"Pillars","level":"intermediate","teach":"Zakat is worship with conditions (nisab, haul, categories). Personal amounts need a qualified teacher.","cite":"Zakat literacy · educational — not a fatwa"},
  {"q":"Sawm in Ramadan means…","opts":["Eating only at night for fashion","Fasting from dawn to sunset for those required","Skipping only water","A cultural diet week"],"a":1,"topic":"Pillars","level":"beginner","teach":"Fasting is worship with exemptions; personal cases need local guidance.","cite":"Sawm literacy · educational"},
  {"q":"Hajj is obligatory…","opts":["Every month","Once in a lifetime for those who are able","Only for scholars","Never"],"a":1,"topic":"Pillars","level":"beginner","teach":"Ability includes safety, health, and means — ask a teacher for your situation.","cite":"Hajj literacy · educational — not a fatwa"},
  {"q":"Ar-Rahman as a Name points to…","opts":["Human kings only","Allah's vast mercy","A tribal title","Luck"],"a":1,"topic":"Names","level":"beginner","teach":"The Beautiful Names are for knowledge, call, and character — not empty slogans.","cite":"Asma desk · educational"},
  {"q":"Reflecting on Allah's Names should lead to…","opts":["Pride in vocabulary only","Worship, humility, and better adab","Astrology","Ignoring revelation"],"a":1,"topic":"Names","level":"intermediate","teach":"Names invite action: hope, fear, love, and obedience — educational path only.","cite":"Living with the Names · educational"},
  {"q":"Al-Fatihah is recited in…","opts":["Only Jumuah","Every unit of the prayer","Once a year","Only in Ramadan"],"a":1,"topic":"Quran","level":"beginner","teach":"Al-Fatihah is central in salah; translation helps orientation but is not full tafsir.","cite":"Quran path · educational"},
  {"q":"A translation of the Quran is…","opts":["Equal to the Arabic in every legal sense","A door for understanding — not a replacement for the Arabic revelation","Always a fatwa","Useless"],"a":1,"topic":"Quran","level":"beginner","teach":"Read Arabic when you can; use translation as a bridge; take depth to teachers and tafsir.","cite":"Tafsir studio · educational"},
  {"q":"Sami'na wa ata'na means…","opts":["We hear and we obey","We argue first","We delay forever","We only listen for culture"],"a":0,"topic":"Quran","level":"beginner","teach":"Hearing and obedience is the posture of faith when Allah and His Messenger decide a matter.","cite":"Quran path · educational wording"},
  {"q":"Word-by-word tools are best used to…","opts":["Replace scholars","Slow down one difficult word and then verify","Invent new revelation","Skip Arabic forever"],"a":1,"topic":"Quran","level":"intermediate","teach":"Tools serve learning; rulings still need qualified guidance.","cite":"Tafsir studio tools · educational"},
  {"q":"The Prophet was known before revelation as…","opts":["Al-Amin (the trustworthy)","A poet of satire only","A king of Rome","Unknown to his people"],"a":0,"topic":"Seerah","level":"beginner","teach":"Character preceded the public call — truthfulness was his mark.","cite":"Seerah desk · educational"},
  {"q":"Hijrah to Madinah was primarily…","opts":["A holiday","Building a community of worship, brotherhood, and law under guidance","Running from all responsibility","A trade fair only"],"a":1,"topic":"Seerah","level":"beginner","teach":"Hijrah is migration with purpose — not escape alone.","cite":"Seerah timeline · educational"},
  {"q":"Hudaybiyyah teaches especially…","opts":["Haste without principle","Patience with principle can open what force cannot","Abandoning prayer","Ignoring treaties"],"a":1,"topic":"Seerah","level":"intermediate","teach":"What looked heavy became an opening — read with Surah al-Fath for framing.","cite":"Seerah microscope · educational"},
  {"q":"Classical sira writing is best described as…","opts":["One modern diary with timestamps","Layered reports under chronology — ranks still matter","Only poetry","Only legal hadith"],"a":1,"topic":"Sources","level":"intermediate","teach":"Ibn Ishaq, Ibn Hisham, Waqidi, Ibn Sad, Tabari serve different jobs; weigh reports.","cite":"Sources desk · classical literacy"},
  {"q":"Ibn Hisham's edition of the sira…","opts":["Adds no editorial choices","States some omissions and filters material","Deletes the entire Maghazi","Is a fatwa code"],"a":1,"topic":"Sources","level":"intermediate","teach":"Editorial honesty is classical literacy — parallel sources still matter.","cite":"Sources · authors · educational"},
  {"q":"A soft seerah story used for manners is…","opts":["Automatically equal to a sahih legal hadith","Useful for soft lessons when labeled — not automatic fiqh proof","Always fabricated","Forbidden to read"],"a":1,"topic":"Sources","level":"advanced","teach":"Rank awareness protects both love of the Prophet and honesty of method.","cite":"Sources · genres · educational"},
  {"q":"Tafsir studio's first step is…","opts":["Skip to videos only","Read the Arabic slowly, even a little","Ignore the ayah","Issue a ruling online"],"a":1,"topic":"Tafseer","level":"beginner","teach":"Read · understand · act · go deeper — translation is a door.","cite":"Tafsir studio · educational"},
  {"q":"Opening tafsir.app or a classical note is meant to…","opts":["Replace your local teacher forever","Give a short classical window on an ayah — still verify","Generate fatwas for others","Close the Quran"],"a":1,"topic":"Tafseer","level":"beginner","teach":"Tools aid study; teachers and primary texts remain the path for depth.","cite":"Tafsir studio · educational"},
  {"q":"The six pillars of iman classically include belief in…","opts":["Wealth and status only","Allah, angels, books, messengers, Last Day, and qadar","Only the five prayers","Scholars alone"],"a":1,"topic":"Belief","level":"beginner","teach":"Iman literacy is an outline for learning — not a sectarian exam.","cite":"Aqidah literacy · educational"},
  {"q":"Tawhid primarily means…","opts":["Many gods in ranks","Singling out Allah alone in worship and Lordship","Worship of saints as gods","Nationalism"],"a":1,"topic":"Belief","level":"beginner","teach":"Surah al-Ikhlas affirms absolute oneness — details of schools with teachers.","cite":"Quran 112 · educational"},
  {"q":"Niyyah (intention) for worship is…","opts":["Irrelevant","In the heart; essential to sincerity","Must always be shouted","Only for Hajj"],"a":1,"topic":"Daily","level":"beginner","teach":"Actions are by intentions — sincerity is a daily craft.","cite":"Daily adab · educational"},
  {"q":"A good word is…","opts":["Never worship","Counted as charity in prophetic teaching","Only for public speakers","Useless"],"a":1,"topic":"Daily","level":"beginner","teach":"Speech can be sadaqah — weigh words gently.","cite":"Hadith literacy · educational wording"},
  {"q":"When two reports seem to conflict for a ruling, a careful student…","opts":["Picks the viral post","Takes both to a qualified teacher","Deletes the Quran","Ignores all hadith"],"a":1,"topic":"Sources","level":"advanced","teach":"Adab of knowledge: do not invent law from a quiz card.","cite":"Governance · educational only — not a fatwa"},
  {"q":"Sharia IQ scores on this device are…","opts":["A certificate of iman","Local practice metrics only — not a grade of iman","A scholarly ijaza","A court document"],"a":1,"topic":"Daily","level":"beginner","teach":"Practice path is training, not ranking of faith.","cite":"Quiz desk · educational"},
  {"q":"The Prophet is described as a mercy to…","opts":["One tribe only","The worlds","Traders only","Scholars only"],"a":1,"topic":"Seerah","level":"beginner","teach":"Mercy shaped teaching and character — educational reminder.","cite":"Quran 21:107 theme · educational"},
  {"q":"Maghrib's obligatory units (rakahs) are classically…","opts":["2","3","4","5"],"a":1,"topic":"Pillars","level":"intermediate","teach":"Common literacy: Maghrib is three obligatory units; verify practice with a local teacher.","cite":"Salah literacy · educational — not a fatwa"},
  {"q":"Qiblah for prayer is toward…","opts":["The nearest mountain","The Kabah in Makkah","Any direction randomly","The sunrise only"],"a":1,"topic":"Pillars","level":"beginner","teach":"Orientation to the Kabah unites the prayer of the community.","cite":"Salah literacy · educational"},
  {"q":"A sahih report is…","opts":["Always your personal fatwa","A graded authentic report — still not automatically your fatwa","Always weak","Unrelated to Sunnah"],"a":1,"topic":"Sources","level":"intermediate","teach":"Grade matters; application to your case needs teachers.","cite":"Hadith adab · educational"},
  {"q":"Combined reports in classical history…","opts":["Never happened","Merge voices into one flowing narrative — multi-voice honesty still matters","Delete isnads forever","Replace the Quran"],"a":1,"topic":"Sources","level":"advanced","teach":"Zuhri-era technique teaches flow; Tabari-style reading keeps variants visible.","cite":"Sources workshop · educational"},
  {"q":"Craft Sharia IQ Deep Studio is primarily…","opts":["A fatwa desk","Educational self-check with local scores","A university degree","A court"],"a":1,"topic":"Daily","level":"beginner","teach":"Craft quiz and Companion quiz both train literacy — neither replaces a living teacher.","cite":"Craft / Companion · educational"},
  {"q":"If you need a personal ruling, you should…","opts":["Trust any quiz score","Ask a qualified local scholar who hears your situation","Follow the loudest clip","Invent a rule"],"a":1,"topic":"Belief","level":"beginner","teach":"Online cards cannot carry the trust of ifta.","cite":"Adab of knowledge · educational — not a fatwa"}
];
  var TOPICS = ["All","Pillars","Names","Quran","Seerah","Sources","Tafseer","Belief","Daily","Fiqh"];
  var state = { tab:"daily", level:"beginner", topic:"All", i:0, seen:{}, answered:false, streak:0, today:0, best:0, total:0, iqScore:0, iqN:0 };
  try {
    var saved = JSON.parse(localStorage.getItem("clarity_quiz_desk_v1") || "null");
    if (saved && typeof saved === "object") {
      ["streak","today","best","total","level","topic"].forEach(function (k) { if (saved[k] != null) state[k] = saved[k]; });
    }
  } catch (e) {}
  function save() {
    try {
      localStorage.setItem("clarity_quiz_desk_v1", JSON.stringify({ streak:state.streak, today:state.today, best:state.best, total:state.total, level:state.level, topic:state.topic }));
    } catch (e) {}
  }
  function root(){ return d.getElementById("fiqh-quiz-card"); }
  function q$(id){ return d.getElementById(id); }
  function q$$(sel){ var r=root(); return r ? Array.prototype.slice.call(r.querySelectorAll(sel)) : []; }
  function ensureCss(){
    if (d.getElementById("quiz-desk-model-css-v1")) return;
    var s=d.createElement("style"); s.id="quiz-desk-model-css-v1";
    s.textContent="#fiqh-quiz-card .quiz-seal-panel{display:none!important}#fiqh-quiz-card .quiz-seal-panel.is-on,#fiqh-quiz-card .quiz-seal-panel.is-open{display:block!important}#fiqh-quiz-card #quiz-seal-options button,#fiqh-quiz-card #quiz-seal-iq-opts button{display:block;width:100%;margin:.3rem 0;text-align:left;padding:.55rem .75rem}#fiqh-quiz-card .quiz-teach{font-size:.85rem;opacity:.92;margin-top:.4rem;line-height:1.45}";
    d.head.appendChild(s);
  }
  function ensureTopicPills(){
    var r=root(); if(!r) return;
    var bar=r.querySelector(".quiz-topic-bar-deep");
    if(!bar){
      bar=d.createElement("div"); bar.className="quiz-topic-bar-deep"; bar.setAttribute("role","toolbar");
      bar.setAttribute("aria-label","Reminder section decks");
      bar.style.cssText="display:flex;flex-wrap:wrap;gap:.3rem;margin:.45rem 0";
      var daily=q$("quiz-seal-panel-daily");
      if(daily){
        var stats=daily.querySelector(".quiz-seal-stats");
        if(stats&&stats.parentNode) stats.parentNode.insertBefore(bar, stats.nextSibling);
        else daily.insertBefore(bar, daily.firstChild);
      }
    }
    TOPICS.forEach(function(t){
      if(bar.querySelector('[data-quiz-topic="'+t+'"]')) return;
      var b=d.createElement("button"); b.type="button"; b.className="rp-btn soft";
      b.setAttribute("data-quiz-topic", t); b.textContent=t;
      if(t===state.topic) b.classList.add("is-on");
      bar.appendChild(b);
    });
  }
  function filtered(){
    return BANK.filter(function(item){
      var okT = state.topic==="All" || item.topic===state.topic || (state.topic==="Fiqh" && (item.topic==="Fiqh"||item.topic==="Pillars"));
      var okL = true;
      if(state.level==="beginner") okL = item.level==="beginner";
      else if(state.level==="intermediate") okL = item.level==="beginner"||item.level==="intermediate";
      return okT && okL;
    });
  }
  function pick(){
    var list=filtered(); if(!list.length) list=BANK;
    var tries=0;
    while(tries<list.length+3){
      var item=list[state.i % list.length]; state.i++;
      if(!state.seen[item.q] || tries>list.length){ state.seen[item.q]=true; return item; }
      tries++;
    }
    return list[0];
  }
  function showTab(name){
    if(name!=="daily"&&name!=="iq") name="daily";
    state.tab=name;
    q$$("[data-quiz-tab]").forEach(function(b){ b.classList.toggle("is-on", b.getAttribute("data-quiz-tab")===name); });
    q$$("[data-quiz-panel]").forEach(function(p){
      var on=p.getAttribute("data-quiz-panel")===name;
      p.classList.toggle("is-on", on); p.classList.toggle("is-open", on);
      if(on){ p.removeAttribute("hidden"); p.hidden=false; p.style.setProperty("display","block","important"); }
      else { p.setAttribute("hidden",""); p.hidden=true; p.style.setProperty("display","none","important"); }
    });
    if(name==="daily") renderDaily();
    if(name==="iq") renderIq();
  }
  function stats(){
    if(q$("quiz-seal-streak")) q$("quiz-seal-streak").textContent="Streak "+state.streak;
    if(q$("quiz-seal-today")) q$("quiz-seal-today").textContent="Today "+state.today+"/10";
    if(q$("quiz-seal-best")) q$("quiz-seal-best").textContent="Best "+state.best;
    if(q$("quiz-seal-total")) q$("quiz-seal-total").textContent="All-time "+state.total;
    if(q$("quiz-iq-score")) q$("quiz-iq-score").textContent="Score "+state.iqScore;
    if(q$("quiz-iq-qnum")) q$("quiz-iq-qnum").textContent="Question "+state.iqN;
    var n=state.total||0;
    var stage = n>=80?"Guide":n>=40?"Keeper":n>=15?"Student":"Seeker";
    var next = n>=80?80:n>=40?80:n>=15?40:15;
    if(q$("quiz-seeker-prog")) q$("quiz-seeker-prog").textContent=n+" · next "+(stage==="Guide"?"steady review":("at "+next));
    if(q$("quiz-seeker-title")) q$("quiz-seeker-title").textContent=stage==="Seeker"?"Beginning the practice path":("Path · "+stage);
    if(q$("quiz-seeker-bar")) q$("quiz-seeker-bar").style.width=Math.min(100, Math.round((n/80)*100))+"%";
    q$$("[data-stage]").forEach(function(el){ el.classList.toggle("is-on", el.getAttribute("data-stage")===stage.toLowerCase()); });
    save();
  }
  function feedback(el, item, okAns){
    if(!el) return;
    el.innerHTML=(okAns?"<strong>Correct</strong> — educational only, not a fatwa.":"<strong>Not quite</strong> — review with Quran, Sunnah, and a teacher.")+
      (item.teach?("<div class=\"quiz-teach\">"+item.teach+"</div>"):"")+
      "<div class=\"rp-meta\">"+(item.cite||"Educational only — not a fatwa")+"</div>";
  }
  function renderDaily(){
    var item=pick(); state.answered=false;
    var q=q$("quiz-seal-question"), opts=q$("quiz-seal-options"), fb=q$("quiz-seal-feedback");
    if(!q||!opts) return;
    q.textContent=item.q; opts.innerHTML=""; if(fb) fb.textContent="";
    item.opts.forEach(function(label, idx){
      var b=d.createElement("button"); b.type="button"; b.textContent=label;
      b.addEventListener("click", function(ev){
        ev.preventDefault(); if(state.answered) return; state.answered=true;
        var okAns=idx===item.a; b.style.borderColor=okAns?"#3d9b6e":"#a55";
        if(okAns){ state.today++; state.total++; state.streak++; if(state.today>state.best) state.best=state.today; }
        else state.streak=0;
        feedback(fb, item, okAns); stats();
      });
      opts.appendChild(b);
    });
    stats();
  }
  function renderIq(){
    state.iqN++;
    var list=filtered(); if(!list.length) list=BANK;
    var item=list[(state.i+state.iqN)%list.length];
    var box=q$("quiz-seal-iq-box"), opts=q$("quiz-seal-iq-opts"), fb=q$("quiz-seal-iq-feedback");
    if(!box||!opts) return;
    box.textContent=item.q; opts.innerHTML=""; if(fb) fb.textContent="";
    item.opts.forEach(function(label, idx){
      var b=d.createElement("button"); b.type="button"; b.textContent=label;
      b.addEventListener("click", function(ev){
        ev.preventDefault();
        var okAns=idx===item.a; b.style.borderColor=okAns?"#3d9b6e":"#a55";
        if(okAns) state.iqScore++;
        feedback(fb, item, okAns); stats();
      });
      opts.appendChild(b);
    });
    stats();
  }
  function setLevel(lvl){ state.level=lvl||"beginner"; q$$("[data-quiz-level]").forEach(function(b){ b.classList.toggle("is-on", b.getAttribute("data-quiz-level")===state.level); }); state.i=0; state.seen={}; renderDaily(); }
  function setTopic(topic){ state.topic=topic||"All"; q$$("[data-quiz-topic]").forEach(function(b){ b.classList.toggle("is-on", b.getAttribute("data-quiz-topic")===state.topic); }); state.i=0; state.seen={}; renderDaily(); }
  function bind(){
    var r=root(); if(!r) return;
    if(r.getAttribute("data-quiz-delegate")==="deep-v1") return;
    r.setAttribute("data-quiz-delegate","deep-v1");
    r.addEventListener("click", function(ev){
      var t=ev.target; if(!t||!t.closest) return;
      var tab=t.closest("[data-quiz-tab]"); if(tab&&r.contains(tab)){ showTab(tab.getAttribute("data-quiz-tab")); return; }
      var lvl=t.closest("[data-quiz-level]"); if(lvl&&r.contains(lvl)){ setLevel(lvl.getAttribute("data-quiz-level")); return; }
      var topic=t.closest("[data-quiz-topic]"); if(topic&&r.contains(topic)){ setTopic(topic.getAttribute("data-quiz-topic")); return; }
      var act=t.closest("[data-quiz-act]"); if(!act||!r.contains(act)) return;
      var a=act.getAttribute("data-quiz-act");
      if(a==="next"){ state.i++; renderDaily(); }
      else if(a==="reset-today"){ state.today=0; state.streak=0; stats(); }
      else if(a==="new-deck"){ state.i=Math.floor(Math.random()*BANK.length); state.seen={}; renderDaily(); }
      else if(a==="reset-seen"){ state.seen={}; state.i=0; state.total=0; state.today=0; state.streak=0; renderDaily(); }
      else if(a==="iq-start"){ state.iqScore=0; state.iqN=0; renderIq(); }
      else if(a==="iq-next"){ renderIq(); }
    }, true);
  }
  function neutralizeGlobals(){
    ["siqShow","fqSetLevel","fqSetTopic","fqForceNewDeck","fqResetSeenDecks","fqNext","fqResetToday","fqLogDailyProgress","fqShowDailyLog","siqStart","siqShowDailyLog","fqFetchOnlineDeck","fqUseStoredOnly","siqFetchOnlineBank"].forEach(function(name){ w[name]=function(){ return false; }; });
  }
  function wire(){
    ensureCss(); ensureTopicPills();
    var r=root(); if(!r) return;
    r.setAttribute("data-wire-live","1"); r.setAttribute("data-build-seal","QUIZ-DEEP-DECK-20261221");
    neutralizeGlobals(); bind(); showTab(state.tab||"daily");
  }
  function boot(){ wire(); }
  w.ClarityQuizDesk={ boot:boot, wire:wire, showTab:showTab, renderDaily:renderDaily, renderIq:renderIq, bank:BANK, topics:TOPICS, seal:"QUIZ-DEEP-DECK-20261221" };
  function onMount(ev){
    var tab=""; try{ tab=String((ev&&ev.detail&&ev.detail.tab)||"").toLowerCase(); }catch(e){}
    if(tab && tab!=="reminder" && tab!=="notes") return;
    setTimeout(boot,40); setTimeout(boot,320);
  }
  d.addEventListener("clarity:tab-mounted", onMount);
  w.addEventListener("clarity:tab-mounted", onMount);
  if(d.readyState==="loading") d.addEventListener("DOMContentLoaded", function(){ setTimeout(boot,30); });
  else setTimeout(boot,0);
  setTimeout(boot,220);
})(window, document);
