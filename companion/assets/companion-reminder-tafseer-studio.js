/*! companion-reminder-tafseer-studio.js · extracted from Reminder tab · educational only — not a fatwa */
/* Source script id: rm-tafseer-studio-self-v1 · markup remains source of truth in tab HTML */
/*! Tafsīr studio FULL self-contained · no external owner · GOV isolation · not a fatwa */
(function(w,d){
  "use strict";
  if (w.__RM_TAFSEER_SELF_V1__ === "full") return;
  w.__RM_TAFSEER_SELF_V1__ = "full";

  var LIVE_POOL = ["1:5","2:152","2:153","2:186","2:255","3:8","3:26","3:173","13:28","14:7","16:98","17:80","18:10","20:25","21:87","23:97","25:74","33:41","39:53","59:22","94:5","112:1"];
  var PATH = ["1:1","1:5","2:152","2:153","2:186","13:28","14:7","17:80","18:10","20:25","39:53","94:5","112:1","2:255"];
  var FRAMES = {
    "1:1":"Begin with His name. Translation is a door, not the whole house of meaning.",
    "1:5":"Worship and seeking help meet in one line — return both to Him alone.",
    "2:152":"Remember Me; I remember you. Let dhikr interrupt heedlessness once today.",
    "2:153":"Patience and prayer are a rope — hold both when the day tightens.",
    "2:186":"He is near when His servant calls — call with need, not performance.",
    "2:255":"Āyat al-Kursī — majesty and care. Read slowly; seek a teacher for depth.",
    "13:28":"Hearts settle with Allah’s remembrance — try one quiet minute.",
    "18:10":"The youths sought mercy and right guidance — ask Him before the hard step.",
    "94:5":"With hardship is ease — hold the promise when the day tightens.",
    "112:1":"Say: He is Allah, One — protect tawḥīd in speech and hope.",
    "39:53":"Do not despair of the mercy of Allah — hope is part of worship."
  };
  var DEEDS = {
    "1:1":"Say the basmalah aloud before your next task.",
    "1:5":"Make one act of worship purely for Him, then ask His help for one need.",
    "2:153":"When stressed, pray on time and hold your tongue from complaint once.",
    "18:10":"Make one short duʿāʾ for right guidance in a current affair.",
    "39:53":"Replace one despairing thought with istighfār and hope.",
    "94:5":"Name one hardship and recall that ease is with it — then take one small step.",
    "2:255":"Read Āyat al-Kursī once slowly after a prayer."
  };

  function $(id){ return d.getElementById(id); }
  function card(){ return $("tafseer-studio-card"); }
  function daySeed(){ var n=new Date(); return n.getFullYear()*1000+n.getMonth()*50+n.getDate(); }

  function fetchAyah(ref){
    var url="https://api.alquran.cloud/v1/ayah/"+encodeURIComponent(ref)+"/editions/quran-uthmani,en.sahih";
    return fetch(url).then(function(r){ return r.json(); }).then(function(j){
      var ar="", en="", data=j&&j.data;
      if(Array.isArray(data)) data.forEach(function(ed){
        if(!ed) return;
        var id=(ed.edition&&ed.edition.identifier)||"";
        if(/uthmani/i.test(id)) ar=ed.text||ar;
        if(/sahih/i.test(id)||(ed.edition&&ed.edition.language==="en")) en=ed.text||en;
      });
      return { key: ref, ar: ar, en: en };
    });
  }

  function wireLinks(prefix, key){
    var parts=String(key).split(":");
    if(parts.length!==2) return;
    var s=parts[0], a=parts[1];
    var map={
      live: ["tafseer-live-full","tafseer-live-tafsir","tafseer-live-corpus"],
      path: ["deep-path-quran","deep-path-tafsir","deep-path-corpus"]
    };
    var ids=map[prefix]||[];
    if($(ids[0])) $(ids[0]).href="https://quran.com/"+s+"/"+a;
    if($(ids[1])) $(ids[1]).href="https://tafsir.app/"+s+"/"+a;
    if($(ids[2])) $(ids[2]).href="https://corpus.quran.com/wordbyword.jsp?chapter="+s+"&verse="+a;
  }

  function setStatus(msg){ var el=$("ts-live-status"); if(el) el.textContent=msg; }

  function paintLive(key){
    key=key||LIVE_POOL[Math.abs(daySeed()+3)%LIVE_POOL.length];
    setStatus("Fetching · Qur’an "+key+"…");
    return fetchAyah(key).then(function(a){
      if($("tafseer-live-ar")) $("tafseer-live-ar").textContent=a.ar||"";
      if($("tafseer-live-en")) $("tafseer-live-en").textContent=a.en||"";
      if($("tafseer-live-ref")) $("tafseer-live-ref").textContent="Qur’an "+a.key+" · educational only";
      wireLinks("live", a.key);
      setStatus("Online · Qur’an "+a.key+" · educational only — not a fatwa");
      w.__TS_LIVE_KEY__=a.key;
    }).catch(function(){ setStatus("Offline · open Quran.com · educational only — not a fatwa"); });
  }

  function paintPath(key){
    key=key||PATH[Math.abs(daySeed()+2)%PATH.length];
    return fetchAyah(key).then(function(a){
      if($("deep-path-ar")) $("deep-path-ar").textContent=a.ar||"";
      if($("deep-path-en")) $("deep-path-en").textContent=a.en||"";
      if($("deep-path-ref")) $("deep-path-ref").textContent="Path āyah · Qur’an "+a.key+" · educational only";
      if($("deep-path-frame")) $("deep-path-frame").textContent=FRAMES[a.key]||"Read slowly; seek a teacher for depth.";
      if($("deep-path-deed")) $("deep-path-deed").innerHTML="<strong>One way to act — not a ruling:</strong> "+(DEEDS[a.key]||"Act on one line with sincerity.");
      wireLinks("path", a.key);
    }).catch(function(){});
  }

  function saveNotes(){
    try{
      w.localStorage.setItem("clarity_ts_notes_v1", JSON.stringify({
        k: w.__TS_LIVE_KEY__||"",
        p1: ($("ts-prompt-1")||{}).value||"",
        p2: ($("ts-prompt-2")||{}).value||"",
        p3: ($("ts-prompt-3")||{}).value||"",
        at: Date.now()
      }));
      if($("ts-notes-status")) $("ts-notes-status").textContent="Saved on this device · educational only — not a fatwa.";
    }catch(e){
      if($("ts-notes-status")) $("ts-notes-status").textContent="Could not save (storage blocked).";
    }
  }
  function clearNotes(){
    ["ts-prompt-1","ts-prompt-2","ts-prompt-3"].forEach(function(id){ if($(id)) $(id).value=""; });
    try{ w.localStorage.removeItem("clarity_ts_notes_v1"); }catch(e){}
    if($("ts-notes-status")) $("ts-notes-status").textContent="Cleared.";
  }
  function loadNotes(){
    try{
      var raw=w.localStorage.getItem("clarity_ts_notes_v1");
      if(!raw) return;
      var o=JSON.parse(raw);
      if($("ts-prompt-1")&&o.p1!=null) $("ts-prompt-1").value=o.p1;
      if($("ts-prompt-2")&&o.p2!=null) $("ts-prompt-2").value=o.p2;
      if($("ts-prompt-3")&&o.p3!=null) $("ts-prompt-3").value=o.p3;
    }catch(e){}
  }

  function onAct(a){
    if(a==="new-live") return paintLive(LIVE_POOL[Math.floor(Math.random()*LIVE_POOL.length)]);
    if(a==="today-live") return paintLive(LIVE_POOL[Math.abs(daySeed()+3)%LIVE_POOL.length]);
    if(a==="new-path") return paintPath(PATH[Math.floor(Math.random()*PATH.length)]);
    if(a==="save-notes") return saveNotes();
    if(a==="clear-notes") return clearNotes();
  }

  function ensureBank(){
    var bank=$("ts-quick-bank");
    if(!bank) return;
    if(bank.getAttribute("data-filled")==="1") return;
    if(!bank.children.length){
      ["1:5","2:255","112:1","94:5","2:152"].forEach(function(k){
        var b=d.createElement("button");
        b.type="button"; b.className="ts-chip"; b.setAttribute("data-ts-ref",k); b.textContent=k;
        bank.appendChild(b);
      });
    }
    bank.setAttribute("data-filled","1");
    bank.querySelectorAll("[data-ts-ref]").forEach(function(chip){
      chip.addEventListener("click", function(ev){
        ev.preventDefault();
        paintLive(chip.getAttribute("data-ts-ref"));
      });
    });
  }

  function wire(){
    var root=card();
    if(!root) return false;
    if(root.getAttribute("data-ts-self")==="full") return true;
    root.setAttribute("data-ts-self","full");
    root.setAttribute("data-upgrade-isolate","1");

    [
      ["live-tafsir-new","new-live"],
      ["ts-live-today","today-live"],
      ["deep-path-new","new-path"],
      ["ts-save-notes","save-notes"],
      ["ts-clear-notes","clear-notes"]
    ].forEach(function(pair){
      var el=$(pair[0]);
      if(!el) return;
      el.setAttribute("data-ts-act", pair[1]);
      el.addEventListener("click", function(ev){
        ev.preventDefault();
        onAct(pair[1]);
      }, false);
    });

    root.addEventListener("click", function(ev){
      var t=ev.target&&ev.target.closest&&ev.target.closest("[data-ts-act]");
      if(!t||!root.contains(t)) return;
      onAct(t.getAttribute("data-ts-act"));
    }, false);

    ensureBank();
    loadNotes();
    paintLive(LIVE_POOL[Math.abs(daySeed()+3)%LIVE_POOL.length]);
    paintPath(PATH[Math.abs(daySeed()+2)%PATH.length]);
    return true;
  }

  function boot(){
    if(wire()) return;
    setTimeout(wire,80);
    setTimeout(wire,400);
    setTimeout(wire,1200);
  }

  w.ClarityTafseerSelf={boot:boot,paintLive:paintLive,paintPath:paintPath,onAct:onAct};

  if(d.readyState==="loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  d.addEventListener("clarity:tab-mounted", function(ev){
    try{ var t=(ev&&ev.detail&&ev.detail.tab)||""; if(t&&String(t).toLowerCase()!=="reminder") return; }catch(e){}
    var c=card(); if(c) c.removeAttribute("data-ts-self");
    boot();
  });
})(window, document);
