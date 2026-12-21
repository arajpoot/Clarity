/*! companion-reminder-tafseer-studio.js · seerah-desk model · educational only — not a fatwa
 * BUILD_SEAL TAFSEER-DESK-CSS-20261221
 */
(function(w,d){
  "use strict";
  w.__RM_TAFSEER_SELF_V1__ = "desk-css-20261221";

  var KEY = "clarity_tafseer_studio_tab_v1";
  var TABS = ["live","path","reflect","teacher","tools"];
  var LABELS = { live:"Live ayah", path:"Learning path", reflect:"Reflect & act", teacher:"Teacher shelf", tools:"Tools" };

  var LIVE_POOL = ["1:5","2:152","2:153","2:186","2:255","3:8","3:26","3:173","13:28","14:7","16:98","17:80","18:10","20:25","21:87","23:97","25:74","33:41","39:53","59:22","94:5","112:1"];
  var PATH = ["1:1","1:5","2:152","2:153","2:186","13:28","14:7","17:80","18:10","20:25","39:53","94:5","112:1","2:255"];
  var FRAMES = {
    "1:1":"Begin with His name. Translation is a door, not the whole house of meaning.",
    "1:5":"Worship and seeking help meet in one line — return both to Him alone.",
    "2:152":"Remember Me; I remember you. Let dhikr interrupt heedlessness once today.",
    "2:153":"Patience and prayer are a rope — hold both when the day tightens.",
    "2:186":"He is near when His servant calls — call with need, not performance.",
    "2:255":"Ayat al-Kursi — majesty and care. Read slowly; seek a teacher for depth.",
    "13:28":"Hearts settle with Allah's remembrance — try one quiet minute.",
    "14:7":"If you are grateful, He increases you — name one gift aloud.",
    "17:80":"Ask for a truthful entrance and exit in today's tasks.",
    "18:10":"The youths sought mercy and right guidance — ask Him before the hard step.",
    "20:25":"Ask Him to expand your chest for the next duty.",
    "39:53":"Do not despair of Allah's mercy — replace one despairing thought with istighfar and hope.",
    "94:5":"With hardship is ease — hold the promise when the day tightens.",
    "112:1":"Say: He is Allah, One — renew tawhid before speech."
  };
  var LOCAL = {
    "1:5":{ ar:"إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", en:"It is You we worship and You we ask for help." },
    "2:255":{ ar:"اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ", en:"Allah — there is no deity except Him, the Ever-Living, the Sustainer of existence." },
    "112:1":{ ar:"قُلْ هُوَ اللَّهُ أَحَدٌ", en:"Say, He is Allah, [who is] One." },
    "94:5":{ ar:"فَإِنَّ مَعَ الْعُسْرِ يُسْرًا", en:"For indeed, with hardship [will be] ease." },
    "2:152":{ ar:"فَاذْكُرُونِي أَذْكُرْكُمْ", en:"So remember Me; I will remember you." }
  };

  function $(id){ return d.getElementById(id); }
  function card(){ return $("tafseer-studio-card"); }
  function daySeed(){ var n=new Date(); return n.getFullYear()*1000+n.getMonth()*50+n.getDate(); }

  function fetchAyah(ref){
    var local = LOCAL[ref];
    var url="https://api.alquran.cloud/v1/ayah/"+encodeURIComponent(ref)+"/editions/quran-uthmani,en.sahih";
    return fetch(url).then(function(r){ return r.json(); }).then(function(j){
      var ar="", en="", data=j&&j.data;
      if(Array.isArray(data)) data.forEach(function(ed){
        if(!ed) return;
        var id=(ed.edition&&ed.edition.identifier)||"";
        if(/uthmani/i.test(id)) ar=ed.text||ar;
        if(/sahih/i.test(id)||(ed.edition&&ed.edition.language==="en")) en=ed.text||en;
      });
      if(!ar && local) ar=local.ar;
      if(!en && local) en=local.en;
      return { key: ref, ar: ar, en: en };
    }).catch(function(){
      if(local) return { key: ref, ar: local.ar, en: local.en };
      return { key: ref, ar: "", en: "" };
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
    (map[prefix]||[]).forEach(function(id, i){
      var el=$(id); if(!el) return;
      if(i===0) el.href="https://quran.com/"+s+"/"+a;
      if(i===1) el.href="https://tafsir.app/"+s+"/"+a;
      if(i===2) el.href="https://corpus.quran.com/wordbyword.jsp?chapter="+s+"&verse="+a;
    });
  }

  function setStatus(msg){ var el=$("ts-live-status"); if(el) el.textContent=msg; }

  function paintLive(key){
    key=key||LIVE_POOL[Math.abs(daySeed()+3)%LIVE_POOL.length];
    setStatus("Loading · Quran "+key+"…");
    return fetchAyah(key).then(function(a){
      if($("tafseer-live-ar")) $("tafseer-live-ar").textContent=a.ar||"";
      if($("tafseer-live-en")) $("tafseer-live-en").textContent=a.en||"";
      if($("tafseer-live-ref")) $("tafseer-live-ref").textContent="Quran "+a.key+" · educational only";
      wireLinks("live", a.key);
      setStatus("Quran "+a.key+" · educational only — not a fatwa");
      w.__TS_LIVE_KEY__=a.key;
    });
  }

  function paintPath(key){
    key=key||PATH[Math.abs(daySeed()+2)%PATH.length];
    return fetchAyah(key).then(function(a){
      if($("deep-path-ar")) $("deep-path-ar").textContent=a.ar||"";
      if($("deep-path-en")) $("deep-path-en").textContent=a.en||"";
      if($("deep-path-ref")) $("deep-path-ref").textContent="Path · Quran "+a.key+" · educational only";
      if($("deep-path-frame")) $("deep-path-frame").textContent=FRAMES[a.key]||"Read, then act on one line today. Educational only — not a fatwa.";
      wireLinks("path", a.key);
      w.__TS_PATH_KEY__=a.key;
    });
  }

  function paintReflect(){
    var key = w.__TS_LIVE_KEY__ || LIVE_POOL[Math.abs(daySeed())%LIVE_POOL.length];
    var frame = FRAMES[key] || "Choose one line from today's ayah and act on it once.";
    if($("ts-prompt-1")) $("ts-prompt-1").textContent = "Read: hold the meaning of Quran "+key+" for one minute.";
    if($("ts-prompt-2")) $("ts-prompt-2").textContent = "Understand: "+frame;
    if($("ts-prompt-3")) $("ts-prompt-3").textContent = "Act: do one small deed tied to this ayah before sleep.";
  }

  function openTab(name){
    var r=card(); if(!r) return;
    if(TABS.indexOf(name)<0) name="live";
    try{ localStorage.setItem(KEY, name); }catch(e){}
    r.querySelectorAll(".ts-css-panel, [data-ts-panel]").forEach(function(p){
      var n = p.getAttribute("data-ts-panel") || String(p.id||"").replace("ts-panel-","");
      var on = n === name;
      p.classList.toggle("is-open", on);
      if(on){
        p.removeAttribute("hidden");
        p.style.setProperty("display", "block", "important");
      } else {
        p.setAttribute("hidden", "");
        p.style.setProperty("display", "none", "important");
      }
    });
    r.querySelectorAll(".ts-desk-nav [data-ts], [data-ts]").forEach(function(b){
      if(b.tagName !== "BUTTON") return;
      var on=b.getAttribute("data-ts")===name;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-selected", on?"true":"false");
    });
    try{
      if(name==="live") paintLive(w.__TS_LIVE_KEY__);
      if(name==="path") paintPath(w.__TS_PATH_KEY__);
      if(name==="reflect") paintReflect();
    }catch(e){}
  }

  function wireYt(scope){
    (scope||d).querySelectorAll("details.clarity-embed-fold").forEach(function(det){
      if(det.getAttribute("data-yt-wired")==="1") return;
      det.setAttribute("data-yt-wired","1");
      det.addEventListener("toggle", function(){
        if(!det.open) return;
        var ifr=det.querySelector("iframe[data-src]");
        if(ifr && (!ifr.getAttribute("src")||ifr.getAttribute("src")==="about:blank")){
          ifr.setAttribute("src", ifr.getAttribute("data-src"));
        }
      });
    });
  }

  
  function ensureCss(){
    if(d.getElementById("ts-desk-model-css-v1")) return;
    var s=d.createElement("style");
    s.id="ts-desk-model-css-v1";
    s.textContent = "#tafseer-studio-card .ts-css-panels{display:block!important}#tafseer-studio-card .ts-css-panel,#tafseer-studio-card [data-ts-panel]{display:none!important}#tafseer-studio-card .ts-css-panel.is-open,#tafseer-studio-card [data-ts-panel].is-open{display:block!important}";
    d.head.appendChild(s);
  }

  function wire(){
    ensureCss();
    var r=card(); if(!r) return;
    r.setAttribute("data-wire-live","1");
    r.setAttribute("data-build-seal","TAFSEER-DESK-CSS-20261221");
    wireYt(r);
    if(r.getAttribute("data-ts-delegate")!=="desk-v1"){
      r.setAttribute("data-ts-delegate","desk-v1");
      r.addEventListener("click", function(ev){
        var t=ev.target; if(!t||!t.closest) return;
        var tab=t.closest("[data-ts]");
        if(tab && r.contains(tab) && tab.getAttribute("data-ts") && tab.tagName==="BUTTON"){
          try{ ev.preventDefault(); if(ev.stopImmediatePropagation) ev.stopImmediatePropagation(); }catch(e){}
          openTab(tab.getAttribute("data-ts")); return;
        }
        var chip=t.closest("[data-ts-ref]");
        if(chip && r.contains(chip)){
          try{ ev.preventDefault(); }catch(e0){}
          var ref=chip.getAttribute("data-ts-ref");
          paintLive(ref); openTab("live"); return;
        }
        if(t.closest("#live-tafsir-new") || t.closest("[data-ts-act='new']")){
          try{ ev.preventDefault(); }catch(e1){}
          var k=LIVE_POOL[Math.floor(Math.random()*LIVE_POOL.length)];
          paintLive(k); return;
        }
        if(t.closest("#ts-live-today") || t.closest("[data-ts-act='today']")){
          try{ ev.preventDefault(); }catch(e2){}
          paintLive(LIVE_POOL[Math.abs(daySeed())%LIVE_POOL.length]); return;
        }
        if(t.closest("#ts-save-notes")){
          try{
            var n=$("ts-notes");
            if(n) localStorage.setItem("clarity_ts_notes_v1", n.value||"");
            var st=$("ts-notes-status"); if(st) st.textContent="Saved on this device · educational only";
          }catch(e3){}
          return;
        }
        if(t.closest("#ts-clear-notes")){
          try{
            var n2=$("ts-notes"); if(n2) n2.value="";
            localStorage.removeItem("clarity_ts_notes_v1");
            var st2=$("ts-notes-status"); if(st2) st2.textContent="Cleared · educational only";
          }catch(e4){}
          return;
        }
      }, true);
    }
    try{
      var notes=$("ts-notes");
      if(notes && !notes.value) notes.value=localStorage.getItem("clarity_ts_notes_v1")||"";
    }catch(e){}
    var saved="live"; try{ saved=localStorage.getItem(KEY)||"live"; }catch(e){}
    openTab(saved);
  }

  function boot(){ wire(); }

  w.ClarityTafseerStudio = { openTab:openTab, wire:wire, boot:boot, paintLive:paintLive, tabs:TABS, seal:"TAFSEER-DESK-CSS-20261221" };
  w.ClarityTafseerSelf = w.ClarityTafseerStudio;

  function onMount(ev){
    var t=""; try{ t=String((ev.detail&&ev.detail.tab)||"").toLowerCase(); }catch(e){}
    if(t && t!=="reminder") return;
    setTimeout(boot, 50);
    setTimeout(boot, 350);
  }
  d.addEventListener("clarity:tab-mounted", onMount);
  w.addEventListener("clarity:tab-mounted", onMount);
  setTimeout(boot, 0);
  setTimeout(boot, 250);
})(window, document);
