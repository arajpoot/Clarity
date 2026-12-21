/*! companion-reminder-quiz-engine.js · deep guide · culled decks
 * BUILD_SEAL QUIZ-DEEP-GUIDE-20261221 · educational only — not a fatwa · not a grade of iman
 */
(function (w, d) {
  "use strict";
  w.__NOTES_QUIZ_SEAL_V3__ = "QUIZ-DEEP-GUIDE-20261221";
  w.__RM_QUIZ_DESK_V1__ = "QUIZ-DEEP-GUIDE-20261221";
  var BANK = [
  {"q":"How many pillars of Islam are classically taught?","opts":["3","4","5","7"],"a":2,"topic":"Pillars","level":"beginner",
   "guide":"Five pillars map practice: shahada, salah, zakat, sawm, hajj. They orient the path — they do not replace detailed fiqh with a teacher.",
   "why":"Three or four are incomplete maps; seven mixes other frameworks. Classical literacy stays with five pillars of Islam.",
   "next":"Open Reminder · Five Pillars desk and name each pillar aloud once.",
   "link":"","cite":"Pillars desk · educational — not a fatwa"},
  {"q":"The first pillar (shahada) is primarily…","opts":["A travel permit","Testimony of faith in Allah and His Messenger","Only a cultural slogan","A tax form"],"a":1,"topic":"Pillars","level":"beginner",
   "guide":"Shahada is the door: no deity but Allah, and Muhammad is His Messenger. Speech of the tongue pairs with belief of the heart.",
   "why":"It is not paperwork or empty culture — it is testimony that shapes worship and life.",
   "next":"Say the meaning slowly with presence, then do one deed of sincerity today.",
   "link":"","cite":"Pillars · educational"},
  {"q":"How many obligatory prayers are there each day?","opts":["3","4","5","6"],"a":2,"topic":"Pillars","level":"beginner",
   "guide":"Five prescribed prayers: Fajr, Dhuhr, Asr, Maghrib, Isha. Consistency beats intensity.",
   "why":"Fewer than five is not the classical farz map for the resident healthy adult; six confuses voluntary with obligatory.",
   "next":"Mark today's five on a simple list — educational habit only.",
   "link":"","cite":"Salah literacy · educational — not a fatwa"},
  {"q":"Wudu is…","opts":["Optional decoration","Ritual purification before salah when required","Only for Hajj","Only on Fridays"],"a":1,"topic":"Pillars","level":"beginner",
   "guide":"Wudu prepares the body for prayer when required. Method details differ by school — learn from a local teacher.",
   "why":"It is not decoration, nor limited to Hajj or Friday alone.",
   "next":"Review one step of wudu carefully this week with a trusted teacher or primer.",
   "link":"","cite":"Taharah literacy · educational"},
  {"q":"Zakat is best described as…","opts":["Optional tip only","Worship and purification of wealth for those who meet its conditions","A secular income tax identical everywhere","Only for Ramadan"],"a":1,"topic":"Pillars","level":"intermediate",
   "guide":"Zakat is worship with conditions (nisab, haul, categories of recipients). Amounts for your case need qualified guidance.",
   "why":"Treating it as a tip, a secular clone, or Ramadan-only charity misses its nature as pillar-level worship.",
   "next":"If you hold savings, ask a qualified local teacher whether zakat is due — do not use a quiz as a calculator.",
   "link":"","cite":"Zakat · educational — not a fatwa"},
  {"q":"Hajj is obligatory…","opts":["Every month","Once in a lifetime for those who are able","Only for scholars","Never"],"a":1,"topic":"Pillars","level":"beginner",
   "guide":"Once in a lifetime for those who are able: means, health, and safety matter. Ability is assessed carefully.",
   "why":"It is not monthly, not scholars-only, and not optional forever for those who meet ability.",
   "next":"If intending Hajj, study with a reliable local guide — educational path only.",
   "link":"","cite":"Hajj literacy · educational"},
  {"q":"Ar-Rahman as a Name points to…","opts":["Human kings only","Allah's vast mercy","A tribal title","Luck"],"a":1,"topic":"Names","level":"beginner",
   "guide":"The Beautiful Names are for knowledge, dua, and character. Ar-Rahman points to vast mercy — respond with hope and obedience.",
   "why":"Names of Allah are not tribal slogans or luck charms.",
   "next":"Open Reminder · Names desk; sit with Ar-Rahman for one quiet minute.",
   "link":"","cite":"Asma desk · educational"},
  {"q":"Al-Fatihah is recited in…","opts":["Only Jumuah","Every unit of the prayer","Once a year","Only in Ramadan"],"a":1,"topic":"Quran","level":"beginner",
   "guide":"Al-Fatihah is central in the units of salah. Translation orients; Arabic is the recited revelation.",
   "why":"It is not limited to Friday, once a year, or only Ramadan in the standard prayer map.",
   "next":"Read Al-Fatihah slowly once today; open Tafsir studio Live ayah if you want a study window.",
   "link":"https://quran.com/1","cite":"Quran path · educational"},
  {"q":"A translation of the Quran is…","opts":["Equal to the Arabic in every legal sense","A door for understanding — not a replacement for the Arabic revelation","Always a fatwa","Useless"],"a":1,"topic":"Quran","level":"beginner",
   "guide":"Translation opens meaning for learners; the Arabic Quran remains the revelation. Depth and rulings need teachers and tafsir.",
   "why":"A translation is neither a full legal stand-in nor useless — it is a bridge.",
   "next":"For one ayah: Arabic → translation → one classical note (tafsir.app) → one small act.",
   "link":"https://tafsir.app","cite":"Tafsir studio · educational"},
  {"q":"The Prophet was known before revelation as…","opts":["Al-Amin (the trustworthy)","A poet of satire only","A king of Rome","Unknown to his people"],"a":0,"topic":"Seerah","level":"beginner",
   "guide":"Al-Amin — the trustworthy — was his mark before the public call. Character prepared the ground for the message.",
   "why":"Seerah memory is not satire, empire titles, or anonymity among his people.",
   "next":"Open Seerah desk · Character; write one place your word can become more reliable this week.",
   "link":"","cite":"Seerah desk · educational"},
  {"q":"Hijrah to Madinah was primarily…","opts":["A holiday","Building a community of worship, brotherhood, and law under guidance","Running from all responsibility","A trade fair only"],"a":1,"topic":"Seerah","level":"beginner",
   "guide":"Hijrah was migration with purpose: a community of worship, brotherhood, and guidance — not escape alone.",
   "why":"Reducing Hijrah to a holiday, flight from duty, or a market misses its covenant and community meaning.",
   "next":"Open Seerah timeline · Hijrah milestone · Show more; take one repair step in a relationship.",
   "link":"","cite":"Seerah timeline · educational"},
  {"q":"Hudaybiyyah teaches especially…","opts":["Haste without principle","Patience with principle can open what force cannot","Abandoning prayer","Ignoring treaties"],"a":1,"topic":"Seerah","level":"intermediate",
   "guide":"What looked heavy became an opening. Patience with principle is a seerah lesson — frame it with Surah al-Fath.",
   "why":"Haste, abandoning prayer, or discarding treaties is the opposite of the Hudaybiyyah teaching path.",
   "next":"Sources desk · Microscope on Hudaybiyyah; read Quran.com/48 briefly.",
   "link":"https://quran.com/48","cite":"Seerah + Sources · educational"},
  {"q":"Classical sira writing is best described as…","opts":["One modern diary with timestamps","Layered reports under chronology — ranks still matter","Only poetry","Only legal hadith"],"a":1,"topic":"Sources","level":"intermediate",
   "guide":"Sira is layered reports under chronology. Ibn Ishaq, Ibn Hisham, Waqidi, Ibn Sad, Tabari serve different jobs — ranks still matter.",
   "why":"It is neither a modern diary nor pure poetry nor a pure legal hadith collection.",
   "next":"Open Sources · Authors; walk one author card and note its caution line.",
   "link":"","cite":"Sources desk · educational"},
  {"q":"A soft seerah story used for manners is…","opts":["Automatically equal to a sahih legal hadith","Useful for soft lessons when labeled — not automatic fiqh proof","Always fabricated","Forbidden to read"],"a":1,"topic":"Sources","level":"advanced",
   "guide":"Soft stories may teach manners when labeled honestly. They are not automatic legal proof equal to graded sahih reports.",
   "why":"Neither 'always equal to sahih law' nor 'always fabricated/forbidden' is careful classical literacy.",
   "next":"Sources · Genres: separate hadith proof-text from maghazi/sira soft lesson.",
   "link":"","cite":"Sources · genres · educational"},
  {"q":"Tafsir studio's first step is…","opts":["Skip to videos only","Read the Arabic slowly, even a little","Ignore the ayah","Issue a ruling online"],"a":1,"topic":"Tafseer","level":"beginner",
   "guide":"Read · understand · act · go deeper. Even slow Arabic is a respectful start; videos are optional support.",
   "why":"Skipping reading, ignoring the ayah, or issuing online rulings is not the studio path.",
   "next":"Tafsir studio · Live ayah · read Arabic once, then English once.",
   "link":"","cite":"Tafsir studio · educational"},
  {"q":"The six pillars of iman classically include belief in…","opts":["Wealth and status only","Allah, angels, books, messengers, Last Day, and qadar","Only the five prayers","Scholars alone"],"a":1,"topic":"Belief","level":"beginner",
   "guide":"Six articles: Allah, angels, books, messengers, Last Day, and qadar (good and bad). Literacy outline — not a sectarian exam.",
   "why":"Wealth, status, or scholars-alone are not the classical six; the five prayers are pillars of Islam, not the six of iman.",
   "next":"Name the six quietly; ask a teacher about any point that confuses you.",
   "link":"","cite":"Aqidah literacy · educational"},
  {"q":"Tawhid primarily means…","opts":["Many gods in ranks","Singling out Allah alone in worship and Lordship","Worship of saints as gods","Nationalism"],"a":1,"topic":"Belief","level":"beginner",
   "guide":"Tawhid is to single out Allah in Lordship, worship, and His names and attributes without likening Him to creation. Details of schools belong with teachers.",
   "why":"Polytheism, saint-worship as godhood, or nationalism is not tawhid.",
   "next":"Read Surah al-Ikhlas slowly on Quran.com/112.",
   "link":"https://quran.com/112","cite":"Belief · educational"},
  {"q":"Niyyah (intention) for worship is…","opts":["Irrelevant","In the heart; essential to sincerity","Must always be shouted","Only for Hajj"],"a":1,"topic":"Daily","level":"beginner",
   "guide":"Actions are by intentions. Niyyah lives in the heart; sincerity is a daily craft, not a public performance.",
   "why":"Intention is not irrelevant, not required to be shouted, and not limited to Hajj alone.",
   "next":"Before one ordinary deed today, renew intention for Allah alone.",
   "link":"","cite":"Daily adab · educational"},
  {"q":"When two reports seem to conflict for a ruling, a careful student…","opts":["Picks the viral post","Takes both to a qualified teacher","Deletes the Quran","Ignores all hadith"],"a":1,"topic":"Sources","level":"advanced",
   "guide":"Adab of knowledge: do not invent law from a quiz or a clip. Carry both reports to a qualified teacher.",
   "why":"Viral picks, deleting revelation, or ignoring hadith wholesale is not student adab.",
   "next":"Write the two reports in Notes; ask a local teacher — educational path only.",
   "link":"","cite":"Governance · educational only — not a fatwa"},
  {"q":"Sharia IQ scores on this device are…","opts":["A certificate of iman","Local practice metrics only — not a grade of iman","A scholarly ijaza","A court document"],"a":1,"topic":"Daily","level":"beginner",
   "guide":"Scores train literacy on this device. They are not a certificate of faith, ijaza, or court paper.",
   "why":"Treating a local score as iman rank or scholarly authority breaks governance honesty.",
   "next":"Continue the practice path for learning — never for ranking people.",
   "link":"","cite":"Quiz desk · educational"},
  {"q":"Qiblah for prayer is toward…","opts":["The nearest mountain","The Kabah in Makkah","Any direction randomly","The sunrise only"],"a":1,"topic":"Pillars","level":"beginner",
   "guide":"The qiblah is toward the Kabah in Makkah — a shared orientation of the praying community.",
   "why":"Mountains, random direction, or sunrise-only are not the qiblah of salah.",
   "next":"Confirm your local qiblah with a mosque or trusted app, then verify physically if unsure.",
   "link":"","cite":"Salah literacy · educational"},
  {"q":"A sahih report is…","opts":["Always your personal fatwa","A graded authentic report — still not automatically your fatwa","Always weak","Unrelated to Sunnah"],"a":1,"topic":"Sources","level":"intermediate",
   "guide":"Sahih means a report met authenticity conditions in the hadith sciences. Applying it to your case still needs teachers.",
   "why":"Sahih is neither 'always your fatwa' nor 'always weak' nor outside the Sunnah tradition.",
   "next":"When you read a hadith online, note collection and number; verify before acting on disputed matters.",
   "link":"https://sunnah.com","cite":"Hadith adab · educational — not a fatwa"},
  {"q":"If you need a personal ruling, you should…","opts":["Trust any quiz score","Ask a qualified local scholar who hears your situation","Follow the loudest clip","Invent a rule"],"a":1,"topic":"Belief","level":"beginner",
   "guide":"Personal rulings need a qualified local scholar who hears your situation. Quizzes and clips cannot carry that trust.",
   "why":"Quiz scores, viral clips, and self-invented rules are not ifta.",
   "next":"Keep a short question list in Notes for your next teacher visit.",
   "link":"","cite":"Adab of knowledge · educational — not a fatwa"},
  {"q":"The Prophet is described as a mercy to…","opts":["One tribe only","The worlds","Traders only","Scholars only"],"a":1,"topic":"Seerah","level":"beginner",
   "guide":"He was sent as a mercy to the worlds — mercy shaped teaching, home, and ethics.",
   "why":"Limiting mercy to one tribe, traders, or scholars only shrinks the Quranic horizon.",
   "next":"Seerah · Mirror walk: do one merciful act today for Allah's sake.",
   "link":"https://quran.com/21/107","cite":"Quran 21:107 theme · educational"}
];
  var TOPICS = ["All","Pillars","Names","Quran","Seerah","Sources","Tafseer","Belief","Daily","Fiqh"];
  var state = { tab:"daily", level:"beginner", topic:"All", i:0, seen:{}, answered:false, streak:0, today:0, best:0, total:0, iqScore:0, iqN:0, lastItem:null };

  try {
    var saved = JSON.parse(localStorage.getItem("clarity_quiz_desk_v1") || "null");
    if (saved && typeof saved === "object") {
      ["streak","today","best","total","level","topic"].forEach(function (k) { if (saved[k] != null) state[k] = saved[k]; });
    }
  } catch (e) {}

  function save() {
    try {
      localStorage.setItem("clarity_quiz_desk_v1", JSON.stringify({
        streak: state.streak, today: state.today, best: state.best, total: state.total,
        level: state.level, topic: state.topic
      }));
    } catch (e) {}
  }

  function root(){ return d.getElementById("fiqh-quiz-card"); }
  function q$(id){ return d.getElementById(id); }
  function q$$(sel){ var r=root(); return r ? Array.prototype.slice.call(r.querySelectorAll(sel)) : []; }

  function ensureCss(){
    if (d.getElementById("quiz-desk-model-css-v1")) return;
    var s=d.createElement("style");
    s.id="quiz-desk-model-css-v1";
    s.textContent =
      "#fiqh-quiz-card .quiz-seal-panel{display:none!important}"+
      "#fiqh-quiz-card .quiz-seal-panel.is-on,#fiqh-quiz-card .quiz-seal-panel.is-open{display:block!important}"+
      "#fiqh-quiz-card #quiz-seal-options button,#fiqh-quiz-card #quiz-seal-iq-opts button{display:block;width:100%;margin:.3rem 0;text-align:left;padding:.55rem .75rem}"+
      "#fiqh-quiz-card .quiz-guide{margin-top:.55rem;padding:.65rem .75rem;border-radius:.55rem;border:1px solid rgba(230,195,92,.28);background:rgba(0,0,0,.18)}" +
      "#fiqh-quiz-card .quiz-guide h4{margin:0 0 .35rem;color:var(--cs-title,#e6c35c);font-size:.92rem}" +
      "#fiqh-quiz-card .quiz-guide p{margin:.25rem 0;font-size:.86rem;line-height:1.45}" +
      "#fiqh-quiz-card .quiz-guide .qg-next{opacity:.95}" +
      "#fiqh-quiz-card .quiz-guide .qg-cite{opacity:.8;font-size:.78rem;margin-top:.35rem}" +
      "#fiqh-quiz-card .quiz-guide a{color:var(--cs-title,#e6c35c)}";
    d.head.appendChild(s);
  }

  function ensureTopicPills(){
    var r=root(); if(!r) return;
    var bar=r.querySelector(".quiz-topic-bar-deep");
    if(!bar){
      bar=d.createElement("div"); bar.className="quiz-topic-bar-deep";
      bar.setAttribute("role","toolbar"); bar.setAttribute("aria-label","Reminder section decks");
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
      var okT = state.topic==="All" || item.topic===state.topic ||
        (state.topic==="Fiqh" && (item.topic==="Fiqh"||item.topic==="Pillars")) ||
        (state.topic==="Tafseer" && (item.topic==="Tafseer"||item.topic==="Quran"));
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

  /** Deep learning panel for right OR wrong */
  function deepGuide(el, item, okAns){
    if(!el || !item) return;
    var title = okAns ? "Correct · deepen" : "Not quite · learn the path";
    var correctLabel = item.opts && item.opts[item.a] != null ? item.opts[item.a] : "";
    var why = (!okAns && item.why) ? ("<p><strong>Why:</strong> "+item.why+"</p>") : "";
    var reveal = (!okAns && correctLabel) ? ("<p><strong>Guided answer:</strong> "+correctLabel+"</p>") : "";
    var guide = item.guide ? ("<p><strong>Deepen:</strong> "+item.guide+"</p>") : "";
    var next = item.next ? ("<p class=\"qg-next\"><strong>One step:</strong> "+item.next+"</p>") : "";
    var link = item.link ? ("<p><a href=\""+item.link+"\" target=\"_blank\" rel=\"noopener\">Open study link</a> · educational only</p>") : "";
    var cite = "<p class=\"qg-cite\">"+(item.cite||"Educational only — not a fatwa")+" · not a grade of iman</p>";
    el.innerHTML =
      "<div class=\"quiz-guide\" data-ok=\""+(okAns?"1":"0")+"\">"+
      "<h4>"+title+"</h4>"+
      reveal + why + guide + next + link + cite +
      "</div>";
  }

  function renderDaily(){
    var item=pick(); state.answered=false; state.lastItem=item;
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
        deepGuide(fb, item, okAns); stats();
      });
      opts.appendChild(b);
    });
    stats();
  }

  function renderIq(){
    state.iqN++;
    var list=filtered(); if(!list.length) list=BANK;
    var item=list[(state.i+state.iqN)%list.length]; state.lastItem=item;
    var box=q$("quiz-seal-iq-box"), opts=q$("quiz-seal-iq-opts"), fb=q$("quiz-seal-iq-feedback");
    if(!box||!opts) return;
    box.textContent=item.q; opts.innerHTML=""; if(fb) fb.textContent="";
    item.opts.forEach(function(label, idx){
      var b=d.createElement("button"); b.type="button"; b.textContent=label;
      b.addEventListener("click", function(ev){
        ev.preventDefault();
        var okAns=idx===item.a; b.style.borderColor=okAns?"#3d9b6e":"#a55";
        if(okAns) state.iqScore++;
        deepGuide(fb, item, okAns); stats();
      });
      opts.appendChild(b);
    });
    stats();
  }

  function setLevel(lvl){ state.level=lvl||"beginner"; q$$("[data-quiz-level]").forEach(function(b){ b.classList.toggle("is-on", b.getAttribute("data-quiz-level")===state.level); }); state.i=0; state.seen={}; renderDaily(); }
  function setTopic(topic){ state.topic=topic||"All"; q$$("[data-quiz-topic]").forEach(function(b){ b.classList.toggle("is-on", b.getAttribute("data-quiz-topic")===state.topic); }); state.i=0; state.seen={}; renderDaily(); }

  function bind(){
    var r=root(); if(!r) return;
    if(r.getAttribute("data-quiz-delegate")==="guide-v1") return;
    r.setAttribute("data-quiz-delegate","guide-v1");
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
    r.setAttribute("data-wire-live","1"); r.setAttribute("data-build-seal","QUIZ-DEEP-GUIDE-20261221");
    neutralizeGlobals(); bind(); showTab(state.tab||"daily");
  }
  function boot(){ wire(); }

  w.ClarityQuizDesk={ boot:boot, wire:wire, showTab:showTab, renderDaily:renderDaily, renderIq:renderIq, bank:BANK, topics:TOPICS, seal:"QUIZ-DEEP-GUIDE-20261221" };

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
