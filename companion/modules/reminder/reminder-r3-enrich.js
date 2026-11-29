/*! reminder-r3-enrich · Beautiful Names + deep path · educational only — not a fatwa */
(function (w, d) {
  "use strict";
  if (w.__REMINDER_R3_ENRICH__) return;
  w.__REMINDER_R3_ENRICH__ = true;

  var ASMA = [
    ["الرَّحْمَٰنُ", "ar-Raḥmān", "The Most Merciful — mercy that embraces creation.", "Make one duʿāʾ today asking Allah by this Name for someone else."],
    ["الرَّحِيمُ", "ar-Raḥīm", "The Especially Merciful — near mercy for the believers.", "Show one gentle act of mercy in speech today."],
    ["الْمَلِكُ", "al-Malik", "The King — true ownership belongs to Him.", "Give up one complaint about control; return the matter to Allah."],
    ["الْقُدُّوسُ", "al-Quddūs", "The Most Pure — free of every defect.", "Clean one ordinary habit: a cleaner word or a cleaner intention."],
    ["السَّلَامُ", "as-Salām", "The Source of Peace.", "Send salām sincerely to someone; leave one argument alone."],
    ["الْعَلِيمُ", "al-ʿAlīm", "The All-Knowing.", "Before deciding, pause and admit: Allah knows what I do not."],
    ["الْبَصِيرُ", "al-Baṣīr", "The All-Seeing.", "Do one good deed privately, for His sight alone."],
    ["الْغَفُورُ", "al-Ghafūr", "The Most Forgiving.", "Make istighfār ten times and repair one small wrong if you can."],
    ["الْوَدُودُ", "al-Wadūd", "The Most Loving.", "Speak one kind word to family without being asked."],
    ["الْحَكِيمُ", "al-Ḥakīm", "The Perfectly Wise.", "Accept one delay today without bitter speech."]
  ];
  var PATH = ["1:1","1:5","2:152","2:186","3:173","13:28","14:7","16:98","17:80","18:10","20:25","21:87","25:74","33:41","39:53","94:5","112:1"];
  var FRAMES = {
    "1:1": "Begin with His name. Translation is a door, not the whole house of meaning.",
    "1:5": "Worship and seeking help meet in one line — return both to Him.",
    "2:152": "Remember Me; I remember you. Let dhikr interrupt heedlessness once today.",
    "2:186": "He is near when His servant calls — call with need, not performance.",
    "13:28": "Hearts settle with Allah’s remembrance — try one quiet minute.",
    "94:5": "With hardship is ease — hold the promise when the day tightens.",
    "112:1": "Say: He is Allah, One — protect tawḥīd in speech and hope."
  };
  var DEEDS = {
    "1:1": "Say the basmalah aloud before your next task.",
    "1:5": "Make one request only to Allah in the next hour.",
    "2:152": "Say subḥānAllāh 10 times with presence.",
    "2:186": "Raise hands and ask Allah for one concrete need.",
    "13:28": "Sit 60 seconds after ṣalāh before standing.",
    "94:5": "Replace one complaint with “ḥasbunallāh”.",
    "112:1": "Recite al-Ikhlāṣ once slowly and mean it."
  };

  var nI = 0;
  function $(id){ return d.getElementById(id); }
  function daySeed(){ var x=new Date(); return x.getFullYear()*372+x.getMonth()*31+x.getDate(); }
  function qurl(k){ var p=String(k).split(":"); return "https://quran.com/"+(p[0]||"1")+(p[1]?"/"+p[1]:""); }
  function turl(k){ var p=String(k).split(":"); return "https://tafsir.app/"+(p[0]||"1")+(p[1]?"/"+p[1]:""); }
  function curl(k){ var p=String(k).split(":"); return "https://corpus.quran.com/wordbyword.jsp?chapter="+(p[0]||"1")+"&verse="+(p[1]||"1"); }

  function paintName(i){
    nI=((i%ASMA.length)+ASMA.length)%ASMA.length;
    var n=ASMA[nI];
    if($("asmā-ar")) $("asmā-ar").textContent=n[0];
    if($("asmā-en")) $("asmā-en").textContent=n[1];
    if($("asmā-meaning")) $("asmā-meaning").textContent=n[2];
    if($("asmā-deed")) $("asmā-deed").innerHTML="<strong>One way to act — not a ruling:</strong> "+n[3];
    if($("asmā-ref")) $("asmā-ref").textContent="Today’s Name · "+n[1]+" · educational only — not a fatwa";
  }

  async function ayah(key){
    var res=await fetch("https://api.alquran.cloud/v1/ayah/"+encodeURIComponent(key)+"/editions/quran-uthmani,en.sahih",{credentials:"omit"});
    if(!res.ok) throw new Error("ayah");
    var data=await res.json(); var eds=(data&&data.data)||[]; var ar="",en="";
    eds.forEach(function(ed){
      if(!ed)return;
      var id=(ed.edition&&ed.edition.identifier)||"";
      if(id==="quran-uthmani") ar=ed.text||ar;
      if(/sahih|english/i.test(id)) en=ed.text||en;
    });
    if(!ar&&eds[0]) ar=eds[0].text||"";
    if(!en&&eds[1]) en=eds[1].text||"";
    return {key:key,ar:ar,en:en};
  }

  async function paintPath(key){
    key=key||PATH[Math.abs(daySeed()+2)%PATH.length];
    try{
      var a=await ayah(key);
      if($("deep-path-ar")) $("deep-path-ar").textContent=a.ar;
      if($("deep-path-en")) $("deep-path-en").textContent=a.en;
      if($("deep-path-ref")) $("deep-path-ref").textContent="Path āyah · Qur’an "+a.key+" · educational only";
      if($("deep-path-frame")) $("deep-path-frame").textContent=FRAMES[a.key]||"Read slowly. Seek word help. Take one small deed. Ask a teacher for what is unclear.";
      if($("deep-path-deed")) $("deep-path-deed").innerHTML="<strong>One way to act — not a ruling:</strong> "+(DEEDS[a.key]||"Act on one word of the āyah before sleep.");
      if($("deep-path-quran")) $("deep-path-quran").href=qurl(a.key);
      if($("deep-path-tafsir")) $("deep-path-tafsir").href=turl(a.key);
      if($("deep-path-corpus")) $("deep-path-corpus").href=curl(a.key);
    }catch(e){
      if($("deep-path-ref")) $("deep-path-ref").textContent="Path āyah · offline sample · educational only";
    }
  }

  function bind(){
    var b=$("asmā-another");
    if(b && !b._r3){ b._r3=true; b.addEventListener("click", function(){ paintName(nI+1); }); }
    var n=$("deep-path-new");
    if(n && !n._r3){ n._r3=true; n.addEventListener("click", function(){ paintPath(PATH[Math.floor(Math.random()*PATH.length)]); }); }
  }

  function boot(){
    if(!$("asmā-ar") && !$("deep-path-ar")) return;
    bind();
    paintName(daySeed()%ASMA.length);
    paintPath();
  }
  function onMount(ev){
    var tab="";
    try{ tab=String((ev&&ev.detail&&ev.detail.tab)||"").toLowerCase(); }catch(e){}
    if(tab && tab!=="reminder") return;
    setTimeout(boot, 50);
    setTimeout(boot, 400);
  }
  d.addEventListener("clarity:tab-mounted", onMount);
  w.addEventListener("clarity:tab-mounted", onMount);
  if(d.readyState==="loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
})(window, document);
