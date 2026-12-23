/*! companion-seerah-desk-v1.js · timeline unfold + enriched sources · educational only — not a fatwa
 * SEERAH-MIRROR-SOURCES-20261222M3
 */
(function(w,d){
  "use strict";

  var KEY = "clarity_seerah_desk_tab_v1";
  var MKEY = "clarity_seerah_mirror_v1";
  var SKEY = "clarity_seerah_sources_v1";
  var TABS = ["spark","deep","timeline","lineage","stories","character","capture","tree"]; /* mirror → sources desk */
  var LABELS = {
    spark:"Spark", deep:"Deep learning", timeline:"Timeline", lineage:"Lineage",
    stories:"Stories", character:"Character", capture:"Capture", tree:"Family tree"
  };

  var SPARKS = [
    { t:"The strong person is the one who controls himself when angry.", s:"Sahih · Bukhari 6114 · Muslim 2609", d:"He defined strength as holding the self in anger.", href:"https://sunnah.com/bukhari:6114" },
    { t:"None of you truly believes until he loves for his brother what he loves for himself.", s:"Sahih · Bukhari 13 · Muslim 45", d:"Brotherhood is measured by sincere wanting of good for others.", href:"https://sunnah.com/bukhari:13" },
    { t:"Make things easy and do not make them difficult; give glad tidings and do not repel people.", s:"Sahih · Bukhari 69 · Muslim 1734", d:"His method was ease with clarity, not harsh barriers.", href:"https://sunnah.com/bukhari:69" },
    { t:"The most beloved of deeds to Allah are the most consistent, even if small.", s:"Sahih · Bukhari 6464 · Muslim 783", d:"Steady steps — not bursts then silence.", href:"https://sunnah.com/bukhari:6464" },
    { t:"A good word is charity.", s:"Sahih · Bukhari 2989 · Muslim 1009", d:"Speech on the prophetic path is weighed and gentle.", href:"https://sunnah.com/bukhari:2989" }
  ];
  var MOMENTS = [
    { title:"Cave of Hira", body:"Before prophethood, he sought solitude in reflection. The first revelation began with Iqra — Read.", action:"Read a short passage of Quran with presence today." },
    { title:"Migration to Madinah", body:"Hijrah was not escape alone — it was building a community of worship, justice, and brotherhood.", action:"Repair one strained relationship with truthfulness and adab." },
    { title:"Treaty of Hudaybiyyah", body:"What looked like loss became a clear opening. Patience with principle can open doors force cannot.", action:"Choose patience in one decision where ego wants haste." },
    { title:"Conquest of Makkah", body:"He entered with humility and general amnesty. Victory without vengeance.", action:"Forgive one small slight for Allah's sake." },
    { title:"Farewell sermon", body:"He stressed blood, property, and honour; equality; and holding to Quran and Sunnah.", action:"Review one right of another person you may have neglected." }
  ];
  var CHARS = [
    { title:"Truthfulness (sidq)", text:"He was known as al-Amin before revelation. Character preceded the public call.", ref:"Educational summary — verify with teachers", ponder:"Where can I make my word more reliable this week?" },
    { title:"Mercy", text:"He was sent as a mercy to the worlds. Mercy shaped teaching, home, and ethics.", ref:"Quran 21:107 · educational reminder", ponder:"Who needs a gentle word from me today?" },
    { title:"Courage with humility", text:"Courage stood with reliance on Allah; humility blocked pride after success.", ref:"Seerah pattern · educational only", ponder:"In success, do I remember the Giver?" },
    { title:"Patience (sabr)", text:"Years in Makkah trained patience before authority in Madinah.", ref:"Educational seerah theme", ponder:"What am I rushing that needs sabr?" }
  ];
  var STORIES = [
    { title:"The spider and the cave", body:"During Hijrah, Allah protected His Messenger by means that looked small. Trust pairs with taking means.", ref:"Seerah · educational wording" },
    { title:"Taif", body:"After rejection and harm, he chose a prayer of hope over revenge.", ref:"Seerah · educational wording" },
    { title:"Kindness in ordinary streets", body:"Reports of his kindness to those who did not know him teach adab in ordinary life.", ref:"Popular seerah narration · verify with teacher · educational only" }
  ];
  var STEPS = [
    { title:"Truthfulness — al-Amin", moment:"Before revelation, people trusted him with their deposits. Character prepared the ground for the message.", src:"Seerah theme · educational wording — not a fatwa", prompt:"Where is my word weaker than my claim? Name one promise to keep this week.", href:"https://sunnah.com" },
    { title:"Mercy in ordinary moments", moment:"He was described as smiling and gentle in private company. Mercy was not only for public speeches.", src:"Educational seerah pattern · Quran 21:107 as horizon", prompt:"Who near me needs a softer tone today?", href:"https://quran.com/21/107" },
    { title:"Patience at Taif", moment:"After rejection and harm, he turned to Allah with a prayer of need and hope rather than revenge.", src:"Seerah · educational wording — verify with a teacher", prompt:"What pain am I converting into bitterness? Write one dua of hope instead.", href:"https://sunnah.com" },
    { title:"Courage with reliance", moment:"Courage in the seerah pairs with tawakkul — taking means, then relying on Allah.", src:"Educational seerah pattern — not a fatwa", prompt:"Where do I need courage that is quiet and sincere, not loud?", href:"https://sunnah.com" },
    { title:"Forgiveness at the opening of Makkah", moment:"General amnesty taught that victory is not a license for revenge.", src:"Seerah · educational wording", prompt:"What small slight can I release today for Allah's sake?", href:"https://sunnah.com" },
    { title:"Consistency over bursts", moment:"Beloved deeds are those done regularly even if small.", src:"Sahih reports on consistent deeds · verify on Sunnah.com", prompt:"What one small deed will I protect daily for the next seven days?", href:"https://sunnah.com/bukhari:6464" },
    { title:"Brotherhood and justice", moment:"Farewell teachings stressed sanctity of blood, property, and honour — and equality in piety.", src:"Farewell sermon themes · educational summary — not a fatwa", prompt:"Have I wronged someone's honour or right? What repair step can I take?", href:"https://sunnah.com" }
  ];

  /* Timeline bank · educational summaries · not a fatwa */
  var MILESTONES = [
    { id:"m1", year:"c. 570 CE", ah:"pre-AH", title:"Birth in Makkah", seeker:true, body:"Born in Makkah into Banu Hashim. Orphaned early; raised with care in a noble house. Educational orientation only.", quran:"", href:"" },
    { id:"m2", year:"595 CE", ah:"pre-AH", title:"Marriage to Khadijah (may Allah be pleased with her)", seeker:true, body:"A marriage of trust and support. Her faith and steadiness later sustained the early call.", quran:"", href:"" },
    { id:"m3", year:"610 CE", ah:"pre-AH", title:"First revelation", seeker:true, body:"In the cave of Hira the command Iqra — Read — began the revelation. Prophethood is a trust, not a claim of self.", quran:"https://quran.com/96", href:"https://quran.com/96" },
    { id:"m4", year:"613 CE", ah:"pre-AH", title:"Public call in Makkah", seeker:true, body:"The message moved from private circle to public invitation: tawhid, prayer, and moral reform under pressure.", quran:"", href:"" },
    { id:"m5", year:"619 CE", ah:"pre-AH", title:"Year of Sorrow", seeker:false, body:"Loss of Khadijah and Abu Talib in close succession. Grief met with continued mission and trust in Allah.", quran:"", href:"" },
    { id:"m6", year:"620–621", ah:"pre-AH", title:"Isra & Miraj · First pledges of Aqabah", seeker:true, body:"Night journey and ascent as a gift of strength; Yathrib pledges prepared a home for the community.", quran:"https://quran.com/17/1", href:"https://quran.com/17/1" },
    { id:"m7", year:"622 CE", ah:"1 AH", title:"Hijrah to Madinah", seeker:true, body:"Migration by command and wisdom — building a community of worship, brotherhood, and law.", quran:"https://quran.com/9/40", href:"https://quran.com/9/40" },
    { id:"m8", year:"624–627", ah:"2–5 AH", title:"Badr, Uhud, Khandaq", seeker:true, body:"Trials of battle taught courage, discipline, repentance after setback, and trust when surrounded.", quran:"", href:"" },
    { id:"m9", year:"628 CE", ah:"6 AH", title:"Hudaybiyyah", seeker:true, body:"A treaty that felt heavy became an opening. Patience with principle can unlock what force cannot.", quran:"https://quran.com/48", href:"https://quran.com/48" },
    { id:"m10", year:"630 CE", ah:"8 AH", title:"Conquest of Makkah", seeker:true, body:"Entry with humility and wide amnesty. Victory without vengeance is a prophetic standard.", quran:"", href:"" },
    { id:"m11", year:"631–632", ah:"9–10 AH", title:"Year of Delegations · Farewell Hajj", seeker:true, body:"Tribes entered Islam; the farewell teachings stressed blood, property, honour, and holding to Quran and Sunnah.", quran:"https://quran.com/5/3", href:"https://quran.com/5/3" },
    { id:"m12", year:"632 CE", ah:"11 AH", title:"Return to Allah", seeker:true, body:"The Messenger completed his trust. The community inherits guidance, not divinity. Educational reminder only.", quran:"", href:"" }
  ];

  var AUTHORS = [
    { name:"Urwa b. al-Zubayr", era:"~d. 94 AH", role:"Early maghazi interest among the Tabiun; link to Companion-era memory.", caution:"Material reaches us mainly through later collectors.", deep:"Often cited as a bridge from family memory of Aisha's household to written interest in campaigns." },
    { name:"Ibn Shihab al-Zuhri", era:"~d. 124 AH", role:"Major collector; continuous narrative and combined reports.", caution:"Smooth narrative can hide multiple source voices.", deep:"Classical method: join reports for one readable path — then teachers still rank individual strands." },
    { name:"Ibn Ishaq", era:"~d. 151 AH", role:"Connected chronological life (beginnings → mission → maghazi).", caution:"Critiqued by some hadith critics for method; central as life-historian.", deep:"Sets the spine later ages retell. Read with rank awareness, not as a single isnad-proof for every line." },
    { name:"Ibn Hisham", era:"~d. 218 AH", role:"Main surviving recension of Ibn Ishaq; states some omissions.", caution:"Filtered edition — silence is not proof a report never circulated.", deep:"Editorial honesty is itself classical literacy: what is kept, what is cut, and why teachers still check parallel books." },
    { name:"al-Waqidi", era:"~d. 207 AH", role:"Detailed campaign narratives (Kitab al-Maghazi).", caution:"Different job from full cradle-to-grave sira.", deep:"Useful for sequence of expeditions; still not automatic fiqh proof without grading." },
    { name:"Ibn Sad", era:"~d. 230 AH", role:"Prophet's life plus generational biographies (Tabaqat).", caution:"Broad net — rank matters for belief and law.", deep:"Pairs sira with people: Companions and Successors as living context of transmission." },
    { name:"al-Tabari", era:"~d. 310 AH", role:"World history frame; often keeps multiple versions with chains.", caution:"Reporting a version is not endorsing every line.", deep:"Best classroom for multi-voice reading: place reports side by side before choosing a soft lesson." }
  ];

  var MICRO = {
    title:"Hudaybiyyah as a teaching scene",
    spine:"A treaty moment that looked like loss became an opening — patience with principle.",
    variants:"Later historians may preserve more than one wording or emphasis. Tabari-style reading keeps voices side by side.",
    rank:"Use for character and sabr lessons. For legal rulings drawn from the episode, take graded fiqh to a qualified teacher.",
    quran:"Anchor difficult moments in Quranic guidance and verified reports — not spectacle retellings.",
    online:"Compare a short Quran.com reading of Surah al-Fath with a seerah summary — notice how revelation frames the event."
  };

  var GENRES = [
    { title:"Hadith (proof text)", body:"Words/deeds used as evidence. Demand collection, number, and grade when possible.", tip:"Sunnah.com is a study aid — still verify with teachers for rulings." },
    { title:"Maghazi (campaign story)", body:"Expeditions and sequence of events. Narrative glue is normal; still not automatic fiqh proof.", tip:"Ask: is this sequence, character, or law?" },
    { title:"Sira (life path)", body:"Continuous biography for teaching the path. Chronology + character; ranks still apply inside the story.", tip:"Classical sira sits between literature and history — read both carefully." }
  ];

  var WORKSHOP = {
    a:"Report A: The treaty terms felt heavy to many companions at first.",
    b:"Report B: The Quran spoke of a clear opening after the treaty period.",
    merged:"Combined narrative: What looked bitter in the moment was framed as opening — patience before outcome."
  };

  var PATHS = {
    seeker:["Quran with a short tafsir note","Ibn Hisham spine (selected chapters)","3 sahih manners reports on Sunnah.com","One character mirror step on device"],
    daily:["One timeline milestone expand","One character report with citation","One act of sabr written on device","Optional: 10 min of a graded lecture"],
    dai:["Tabari dual-report habit on one scene","Name the rank of each report","If conflict remains: both to a scholar","Teach one caution chip to a learner"]
  };

  /* Educational video desks · open on YouTube · not a fatwa · user must use judgement */
  var VIDEOS = [
    { title:"Seerah overview orientation", by:"Educational desk", note:"Use for map of the life path — not a substitute for graded books.", yt:"https://www.youtube.com/results?search_query=seerah+ibn+ishaq+introduction+english" },
    { title:"Prophetic character · manners", by:"Search desk", note:"Prefer teachers who cite collections. Pause and verify.", yt:"https://www.youtube.com/results?search_query=prophetic+character+manners+sahih+hadith" },
    { title:"Hijrah · lessons", by:"Search desk", note:"Migration as community building — educational reflection only.", yt:"https://www.youtube.com/results?search_query=hijrah+to+madinah+seerah+lessons" },
    { title:"Hudaybiyyah · patience", by:"Search desk", note:"Pair with Quran 48. Not a legal verdict from a video.", yt:"https://www.youtube.com/results?search_query=treaty+of+hudaybiyyah+seerah" },
    { title:"Farewell teachings", by:"Search desk", note:"Blood, property, honour — verify wording with classical sources.", yt:"https://www.youtube.com/results?search_query=farewell+sermon+prophet+muhammad+authentic" }
  ];

  var ONLINE = [
    { title:"Sunnah.com", href:"https://sunnah.com", note:"Search graded reports · educational aid" },
    { title:"Quran.com", href:"https://quran.com", note:"Read ayat that frame seerah moments" },
    { title:"Kalamullah seerah books", href:"https://www.kalamullah.com/books.html", note:"Library pointers · verify editions" },
    { title:"Abu Amina Elias · prophetic biography notes", href:"https://www.abuaminaelias.com/prophetic-biography/", note:"Contemporary notes · still not a fatwa" }
  ];

  var si=0, mi=0, ci=0, sti=0, last=0, tlMode="all", tlOpen={};

  function deskRoot(){ return d.getElementById("rp-seerah-desk"); }
  function srcRoot(){ return d.getElementById("rp-seerah-sources"); }
  function status(msg){ var el=d.getElementById("sd-status"); if(el) el.textContent=msg||""; }
  function srcStatus(msg){ var el=d.getElementById("sd-src-status"); if(el) el.textContent=msg||""; }

  function paintSpark(){
    var s=SPARKS[si%SPARKS.length];
    var t=d.getElementById("rp-spark-text"), src=d.getElementById("rp-spark-src"), deed=d.getElementById("rp-spark-seerah"), link=d.getElementById("rp-spark-link");
    if(t) t.textContent=s.t; if(src) src.textContent=s.s+" · educational only"; if(deed) deed.textContent=s.d; if(link&&s.href) link.setAttribute("href",s.href);
  }
  function paintMoment(){
    var host=d.getElementById("rp-seerah-content"); if(!host) return;
    var m=MOMENTS[mi%MOMENTS.length];
    host.innerHTML="<article class=\"seerah-moment\"><h4 class=\"story-title\">"+m.title+"</h4><p>"+m.body+"</p><p class=\"rp-deed\"><strong>Action:</strong> "+m.action+"</p><p class=\"rp-meta\">Educational seerah moment — not a fatwa</p></article>";
  }
  function paintChar(){
    var c=CHARS[ci%CHARS.length];
    var title=d.getElementById("rp-char-title"), text=d.getElementById("rp-char-text"), ref=d.getElementById("rp-char-ref"), ponder=d.getElementById("rp-char-ponder");
    if(title) title.textContent=c.title; if(text) text.textContent=c.text; if(ref) ref.textContent=c.ref; if(ponder) ponder.textContent=c.ponder;
  }
  function paintStory(){
    var host=d.getElementById("rp-prophet-story"); if(!host) return;
    var s=STORIES[sti%STORIES.length];
    host.innerHTML="<h4>"+s.title+"</h4><p>"+s.body+"</p><p class=\"rp-meta\">"+s.ref+"</p>";
  }
  function mstate(){ try{var raw=localStorage.getItem(MKEY); if(raw) return JSON.parse(raw);}catch(e){} return {step:0,done:{}}; }
  function msave(st){ try{localStorage.setItem(MKEY, JSON.stringify(st));}catch(e){} }
  function smHost(){ return d.getElementById("seerah-mirror-card-src") || d.getElementById("sd-src-stage") || null; }
  function smEl(id){
    var host=smHost();
    if(host){ try{ var el=host.querySelector("#"+id); if(el) return el; }catch(e){} }
    var all=d.querySelectorAll("#"+id);
    for(var i=0;i<all.length;i++){
      var n=all[i], hide=false;
      try{ var p=n.closest("#sd-panel-mirror"); if(p && (p.hidden || p.style.display==="none" || !p.classList.contains("is-open"))) hide=true; }catch(e2){}
      if(!hide) return n;
    }
    return all.length?all[all.length-1]:null;
  }
  function paintMirror(){
    var st=mstate(); if(st.step<0) st.step=0; if(st.step>=STEPS.length) st.step=STEPS.length-1;
    var s=STEPS[st.step];
    var label=smEl("sm-step-label"), title=smEl("sm-title"), moment=smEl("sm-moment"), src=smEl("sm-src"), prompt=smEl("sm-prompt"), link=smEl("sm-link"), prog=smEl("sm-progress"), fill=smEl("sm-prog-fill");
    if(label) label.textContent="Step "+(st.step+1)+" of "+STEPS.length;
    if(title) title.textContent=s.title; if(moment) moment.textContent=s.moment; if(src) src.textContent=s.src; if(prompt) prompt.textContent=s.prompt;
    if(link&&s.href){ link.setAttribute("href",s.href); link.style.display="inline-flex"; }
    var doneCount=0; for(var k in st.done) if(st.done[k]) doneCount++;
    if(prog) prog.textContent=doneCount+" / "+STEPS.length+" steps on this device";
    if(fill) fill.style.width=Math.round((doneCount/STEPS.length)*100)+"%";
    msave(st);
  }
  function mirrorNext(){ var st=mstate(); st.step=(st.step+1)%STEPS.length; msave(st); paintMirror(); }
  function mirrorDone(){ var st=mstate(); st.done[String(st.step)]=true; msave(st); paintMirror(); mirrorNext(); }
  function mirrorNote(){
    try{
      var st=mstate(), s=STEPS[st.step];
      var text="Seerah Mirror · "+s.title+" | "+s.prompt+" (Educational only — not a fatwa)";
      if(w.navigator&&navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(text);
      status("Mirror note copied · paste in Notes · educational only");
    }catch(e){}
  }

  function paintTimeline(){
    var host=d.getElementById("rp-seerah-timeline");
    if(!host) return;
    var list = MILESTONES.filter(function(m){ return tlMode!=="seeker" || m.seeker; });
    host.innerHTML = list.map(function(m){
      var open = !!tlOpen[m.id];
      var q = m.href ? "<p class=\"rp-meta\"><a href=\""+m.href+"\" target=\"_blank\" rel=\"noopener\">Quran link</a> · educational only</p>" : "";
      return "<article class=\"cs-plaque seerah-tl-item\" data-tl-id=\""+m.id+"\" style=\"margin:0 0 .45rem;padding:.55rem .75rem\">"+
        "<div style=\"display:flex;flex-wrap:wrap;gap:.35rem;align-items:center;justify-content:space-between\">"+
        "<div><span class=\"rp-meta\">"+m.year+"</span> · <span class=\"rp-meta\">"+m.ah+"</span></div>"+
        "<strong style=\"color:var(--cs-title,#e6c35c)\">"+m.title+"</strong></div>"+
        "<button type=\"button\" class=\"rp-btn soft\" data-tl-toggle=\""+m.id+"\" style=\"margin-top:.35rem\">"+(open?"Hide":"Show more")+"</button>"+
        "<div class=\"tl-body\" data-tl-body=\""+m.id+"\" "+(open?"":"hidden")+"><p style=\"margin:.4rem 0 0\">"+m.body+"</p>"+q+
        "<p class=\"rp-meta\">Educational summary — not a fatwa · verify with classical teachers</p></div></article>";
    }).join("");
    /* mode buttons */
    var bar = d.querySelector(".seerah-tl-track-bar");
    if(bar){
      bar.querySelectorAll("[data-tl-mode]").forEach(function(b){
        var on = b.getAttribute("data-tl-mode")===tlMode;
        b.setAttribute("aria-pressed", on?"true":"false");
        b.classList.toggle("is-on", on);
      });
    }
  }

  function expandAllTimeline(open){
    MILESTONES.forEach(function(m){ tlOpen[m.id] = !!open; });
    paintTimeline();
  }

  function sstate(){ try{var raw=localStorage.getItem(SKEY); if(raw) return JSON.parse(raw);}catch(e){} return {sub:"authors", author:0, drills:{}}; }
  function ssave(st){ try{localStorage.setItem(SKEY, JSON.stringify(st));}catch(e){} }
  function paintPath(which){
    var list=d.getElementById("sd-src-path-list"); if(!list) return;
    var items=PATHS[which]||PATHS.seeker;
    list.innerHTML=items.map(function(x){return "<li>"+x+"</li>";}).join("");
  }

  function paintSources(sub){
    var stage=d.getElementById("sd-src-stage"); if(!stage) return;
    var st=sstate();
    if(sub) st.sub=sub;
    var srcSub=st.sub||"authors";
    ssave(st);
    var root=srcRoot()||d;
    root.querySelectorAll(".sd-src-nav [data-src-sub]").forEach(function(b){
      var on=b.getAttribute("data-src-sub")===srcSub;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-selected", on?"true":"false");
    });
    /* Mirror walk · hardened on Sources stage (not seerah panel) */
    var mirrorPanel=d.getElementById("sd-panel-mirror");
    if(mirrorPanel){ try{ mirrorPanel.hidden=true; mirrorPanel.classList.remove("is-open"); mirrorPanel.style.display="none"; }catch(e0){} }
    if(srcSub==="mirror"){
      stage.innerHTML =
        "<article class=\"cs-plaque card-seerah\" id=\"seerah-mirror-card-src\" data-mirror-host=\"sources\" style=\"padding:.85rem 1rem;border-top:3px solid var(--sky,#3d8ab5)\">"+
        "<p class=\"rp-meta\" style=\"margin:0 0 .35rem\">Seerah Mirror Walk · character in motion · educational only — not a fatwa</p>"+
        "<h3 style=\"margin:.15rem 0 .35rem;color:var(--cs-title,#e6c35c)\">Character walk — not spectacle</h3>"+
        "<p class=\"rp-meta\" style=\"margin:0 0 .55rem\">One Prophetic quality per step. Prefer Qurʾān and graded reports. Progress on this device only.</p>"+
        "<p style=\"font-weight:700;color:var(--gold,#d4b45a);margin:0 0 .25rem\" id=\"sm-step-label\">Step 1 of 7</p>"+
        "<h4 style=\"font-size:1.05rem;margin:.15rem 0\" id=\"sm-title\">Loading…</h4>"+
        "<p style=\"font-size:.92rem;line-height:1.5\" id=\"sm-moment\"></p>"+
        "<p class=\"td-src rp-meta\" id=\"sm-src\"></p>"+
        "<div class=\"ponder-box\" style=\"margin-top:.55rem;padding:.55rem .7rem;border-radius:10px;border:1px solid rgba(212,180,90,.25);background:rgba(0,0,0,.18)\">"+
        "<strong>Mirror prompt</strong>"+
        "<p style=\"margin:.25rem 0 0;font-size:.9rem\" id=\"sm-prompt\"></p></div>"+
        "<div style=\"margin-top:.65rem;display:flex;flex-wrap:wrap;gap:.4rem\">"+
        "<button type=\"button\" class=\"rp-btn\" data-sm-act=\"done\">Mark step done</button>"+
        "<button type=\"button\" class=\"rp-btn soft\" data-sm-act=\"next\">Next step →</button>"+
        "<button type=\"button\" class=\"rp-btn soft\" data-sm-act=\"note\">＋ Note my mirror</button>"+
        "<a id=\"sm-link\" href=\"https://sunnah.com\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"rp-btn soft\" style=\"display:inline-flex;align-items:center;text-decoration:none\">Open source</a>"+
        "</div>"+
        "<div class=\"path-prog\" style=\"margin-top:.65rem;height:6px;border-radius:999px;background:rgba(255,255,255,.08);overflow:hidden\">"+
        "<div class=\"fill\" id=\"sm-prog-fill\" style=\"height:100%;width:0%;background:linear-gradient(90deg,#c9a227,#1fa67a)\"></div></div>"+
        "<p style=\"font-size:.78rem;opacity:.85;margin-top:.35rem\" id=\"sm-progress-text\"><span id=\"sm-progress\">0 / 7 steps on this device</span></p>"+
        "<p class=\"edu-chip\" style=\"margin-top:.55rem;font-size:.75rem;opacity:.85\">Educational only — not a fatwa · verify with a teacher when it matters</p>"+
        "</article>";
      try{ paintMirror(); }catch(e1){}
      srcStatus("Sources desk · Mirror walk · educational only — not a fatwa");
      return;
    }

    if(srcSub==="authors"){
      var ai=(st.author||0)%AUTHORS.length; var a=AUTHORS[ai];
      stage.innerHTML="<article class=\"cs-plaque\" style=\"padding:.75rem 1rem\"><p class=\"rp-meta\">Author chain · "+(ai+1)+" / "+AUTHORS.length+"</p><h3 style=\"margin:.2rem 0;color:var(--cs-title,#e6c35c)\">"+a.name+"</h3><p class=\"rp-meta\">"+a.era+"</p><p><strong>Role:</strong> "+a.role+"</p><p><strong>Deep note:</strong> "+a.deep+"</p><p><strong>Caution:</strong> "+a.caution+"</p><div class=\"rp-row\" style=\"margin-top:.5rem;display:flex;gap:.4rem;flex-wrap:wrap\"><button type=\"button\" class=\"rp-btn\" data-src-act=\"author-prev\">← Prev</button><button type=\"button\" class=\"rp-btn\" data-src-act=\"author-next\">Next author →</button></div><p class=\"rp-meta\" style=\"margin-top:.5rem\">Classical literacy — not a fatwa.</p></article>";
      srcStatus("Sources desk · Authors · "+a.name);
    } else if(srcSub==="microscope"){
      stage.innerHTML="<article class=\"cs-plaque\" style=\"padding:.75rem 1rem\"><h3 style=\"color:var(--cs-title,#e6c35c)\">"+MICRO.title+"</h3><p><strong>Layer A — Spine:</strong> "+MICRO.spine+"</p><p><strong>Layer B — Variants:</strong> "+MICRO.variants+"</p><p><strong>Layer C — Rank:</strong> "+MICRO.rank+"</p><p class=\"rp-meta\">"+MICRO.quran+"</p><p><strong>Online drill:</strong> "+MICRO.online+"</p><p><a href=\"https://quran.com/48\" target=\"_blank\" rel=\"noopener\">Open Quran.com · al-Fath</a></p><button type=\"button\" class=\"rp-btn\" data-src-act=\"drill-micro\">Mark drill done</button></article>";
      srcStatus("Sources desk · Microscope");
    } else if(srcSub==="genres"){
      stage.innerHTML=GENRES.map(function(g){return "<article class=\"cs-plaque\" style=\"padding:.65rem .85rem;margin:0 0 .45rem\"><h4 style=\"margin:0 0 .25rem;color:var(--cs-title,#e6c35c)\">"+g.title+"</h4><p style=\"margin:0\">"+g.body+"</p><p class=\"rp-meta\">"+g.tip+"</p></article>";}).join("");
      srcStatus("Sources desk · Genres");
    } else if(srcSub==="workshop"){
      stage.innerHTML="<article class=\"cs-plaque\" style=\"padding:.75rem 1rem\"><h3 style=\"color:var(--cs-title,#e6c35c)\">Combined-report workshop</h3><p id=\"sd-ws-a\"><strong>Report A:</strong> "+WORKSHOP.a+"</p><p id=\"sd-ws-b\"><strong>Report B:</strong> "+WORKSHOP.b+"</p><p id=\"sd-ws-merged\" hidden><strong>Merged narrative:</strong> "+WORKSHOP.merged+"</p><div class=\"rp-row\" style=\"display:flex;gap:.4rem;flex-wrap:wrap;margin-top:.5rem\"><button type=\"button\" class=\"rp-btn\" data-src-act=\"ws-merge\">Merge voices</button><button type=\"button\" class=\"rp-btn soft\" data-src-act=\"ws-split\">Show separate</button></div><p class=\"rp-meta\" style=\"margin-top:.5rem\">Combined reports teach flow — and multi-voice honesty.</p></article>";
      srcStatus("Sources desk · Workshop");
    } else if(srcSub==="videos"){
      stage.innerHTML="<p class=\"rp-meta\">Curated search desks open on YouTube. Prefer teachers who cite sources. Videos are not fatwa.</p>"+
        VIDEOS.map(function(v){
          return "<article class=\"cs-plaque\" style=\"padding:.65rem .85rem;margin:0 0 .45rem\"><h4 style=\"margin:0 0 .25rem;color:var(--cs-title,#e6c35c)\">"+v.title+"</h4><p class=\"rp-meta\">"+v.by+"</p><p>"+v.note+"</p><p><a class=\"rp-btn soft\" href=\""+v.yt+"\" target=\"_blank\" rel=\"noopener\">Open video search →</a></p></article>";
        }).join("")+
        "<h4 style=\"margin:.75rem 0 .35rem;color:var(--cs-title,#e6c35c)\">Online deep learning shelves</h4>"+
        ONLINE.map(function(o){
          return "<p style=\"margin:.25rem 0\"><a href=\""+o.href+"\" target=\"_blank\" rel=\"noopener\">"+o.title+"</a> · <span class=\"rp-meta\">"+o.note+"</span></p>";
        }).join("");
      srcStatus("Sources desk · Video paths · educational only");
    } else {
      stage.innerHTML="<article class=\"cs-plaque\" style=\"padding:.75rem 1rem\"><h3 style=\"color:var(--cs-title,#e6c35c)\">Reading path · on this device</h3><p class=\"rp-meta\">Not a grade of iman · educational path only</p><div class=\"rp-row\" style=\"display:flex;gap:.35rem;flex-wrap:wrap;margin:.4rem 0\"><button type=\"button\" class=\"rp-btn soft\" data-src-act=\"path-seeker\">Seeker</button><button type=\"button\" class=\"rp-btn soft\" data-src-act=\"path-daily\">Daily</button><button type=\"button\" class=\"rp-btn soft\" data-src-act=\"path-dai\">Dai</button></div><ol id=\"sd-src-path-list\" style=\"margin:.35rem 0 0 1.1rem\"></ol><h4 style=\"margin:.75rem 0 .35rem\">Online shelves</h4>"+ONLINE.map(function(o){return "<p style=\"margin:.2rem 0\"><a href=\""+o.href+"\" target=\"_blank\" rel=\"noopener\">"+o.title+"</a></p>";}).join("")+"</article>";
      paintPath("seeker");
      srcStatus("Sources desk · Reading path");
    }
  }

  function srcAct(act){
    var st=sstate();
    if(act==="author-next"){ st.author=((st.author||0)+1)%AUTHORS.length; ssave(st); paintSources("authors"); return; }
    if(act==="author-prev"){ st.author=((st.author||0)+AUTHORS.length-1)%AUTHORS.length; ssave(st); paintSources("authors"); return; }
    if(act==="drill-micro"){ st.drills=st.drills||{}; st.drills.micro=true; ssave(st); srcStatus("Microscope drill saved on this device · educational only"); return; }
    if(act==="ws-merge"){ var m=d.getElementById("sd-ws-merged"), a=d.getElementById("sd-ws-a"), b=d.getElementById("sd-ws-b"); if(m) m.removeAttribute("hidden"); if(a) a.setAttribute("hidden",""); if(b) b.setAttribute("hidden",""); return; }
    if(act==="ws-split"){ var m2=d.getElementById("sd-ws-merged"), a2=d.getElementById("sd-ws-a"), b2=d.getElementById("sd-ws-b"); if(m2) m2.setAttribute("hidden",""); if(a2) a2.removeAttribute("hidden"); if(b2) b2.removeAttribute("hidden"); return; }
    if(act==="path-seeker"){ paintPath("seeker"); return; }
    if(act==="path-daily"){ paintPath("daily"); return; }
    if(act==="path-dai"){ paintPath("dai"); return; }
  }

  function openTab(name){
    var r=deskRoot(); if(!r) return;
    if(TABS.indexOf(name)<0) name="spark";
    try{ localStorage.setItem(KEY, name); }catch(e){}
    r.querySelectorAll(".sd-panel").forEach(function(p){
      var on=p.getAttribute("data-sd-panel")===name;
      p.classList.toggle("is-open", on);
      if(on){ p.removeAttribute("hidden"); p.style.removeProperty("display"); }
      else { p.setAttribute("hidden",""); p.style.setProperty("display","none","important"); }
    });
    r.querySelectorAll(".sd-nav button[data-sd]").forEach(function(b){
      var on=b.getAttribute("data-sd")===name;
      b.setAttribute("aria-selected", on?"true":"false");
      b.classList.toggle("is-on", on);
    });
    status("Seerah desk · "+(LABELS[name]||name)+" · educational only — not a fatwa");
    try{
      if(name==="spark") paintSpark();
      if(name==="deep") paintMoment();
      if(name==="character") paintChar();
      if(name==="stories") paintStory();
      if(name==="mirror"){ try{ paintSources("mirror"); }catch(e){ paintMirror(); } }
      if(name==="timeline") paintTimeline();
    }catch(e){}
  }

  function act(a){
    a=String(a||"");
    var now=Date.now(); if(now-last<200) return true; last=now;
    if(a==="spark-next"){ si=(si+1)%SPARKS.length; paintSpark(); return true; }
    if(a==="seerah-next"){ mi=(mi+1)%MOMENTS.length; paintMoment(); return true; }
    if(a==="char-next"){ ci=(ci+1)%CHARS.length; paintChar(); return true; }
    if(a==="prophet-next"){ sti=(sti+1)%STORIES.length; paintStory(); return true; }
    if(a==="seerah-expand"){ expandAllTimeline(true); return true; }
    if(a==="seerah-online"){
      try{ w.open("https://en.wikipedia.org/wiki/Muhammad","_blank","noopener"); }catch(e){}
      status("Online abstract opened · encyclopedia extract — not a fatwa");
      return true;
    }
    return false;
  }

  function wireYt(scope){
    (scope||d).querySelectorAll("details.clarity-embed-fold").forEach(function(det){
      if(det.getAttribute("data-yt-wired")==="1") return;
      det.setAttribute("data-yt-wired","1");
      det.addEventListener("toggle", function(){
        if(!det.open) return;
        var ifr=det.querySelector("iframe[data-src]");
        if(ifr && (!ifr.getAttribute("src")||ifr.getAttribute("src")==="about:blank")) ifr.setAttribute("src", ifr.getAttribute("data-src"));
      });
    });
  }

  function wireDesk(){
    var r=deskRoot(); if(!r) return;
    r.setAttribute("data-wire-live","1");
    r.setAttribute("data-build-seal","SEERAH-MIRROR-SOURCES-20261222M3");
    wireYt(r);
    if(r.getAttribute("data-sd-delegate")!=="desk-enrich"){
      r.setAttribute("data-sd-delegate","desk-enrich");
      r.addEventListener("click", function(ev){
        var t=ev.target; if(!t||!t.closest) return;
        var tab=t.closest("button[data-sd]");
        if(tab && r.querySelector(".sd-nav") && r.querySelector(".sd-nav").contains(tab)){
          try{ ev.preventDefault(); if(ev.stopImmediatePropagation) ev.stopImmediatePropagation(); }catch(e){}
          openTab(tab.getAttribute("data-sd")); return;
        }
        var mode=t.closest("[data-tl-mode]");
        if(mode && r.contains(mode)){
          try{ ev.preventDefault(); }catch(e0){}
          tlMode=mode.getAttribute("data-tl-mode")||"all";
          paintTimeline(); return;
        }
        var tog=t.closest("[data-tl-toggle]");
        if(tog && r.contains(tog)){
          try{ ev.preventDefault(); }catch(e1){}
          var id=tog.getAttribute("data-tl-toggle");
          tlOpen[id]=!tlOpen[id];
          paintTimeline(); return;
        }
        var btn=t.closest("[data-rp]");
        if(!btn||!r.contains(btn)) return;
        var action=btn.getAttribute("data-rp"); if(!action) return;
        try{ ev.preventDefault(); if(ev.stopImmediatePropagation) ev.stopImmediatePropagation(); }catch(e2){}
        act(action);
      }, true);
    }
    var saved="spark"; try{ saved=localStorage.getItem(KEY)||"spark"; }catch(e){}
    openTab(saved);
  }

  function wireSources(){
    var r=srcRoot(); if(!r) return;
    r.setAttribute("data-wire-live","1");
    r.setAttribute("data-build-seal","SEERAH-SOURCES-MIRROR-HARD-20261222M2");
    if(r.getAttribute("data-src-delegate")!=="src-enrich"){
      r.setAttribute("data-src-delegate","src-enrich");
      r.addEventListener("click", function(ev){
        var t=ev.target; if(!t||!t.closest) return;
        var sub=t.closest("[data-src-sub]");
        if(sub && r.contains(sub)){
          try{ ev.preventDefault(); if(ev.stopImmediatePropagation) ev.stopImmediatePropagation(); }catch(e){}
          paintSources(sub.getAttribute("data-src-sub")); return;
        }
        var sa=t.closest("[data-src-act]");
        if(sa && r.contains(sa)){
          try{ ev.preventDefault(); if(ev.stopImmediatePropagation) ev.stopImmediatePropagation(); }catch(e2){}
          srcAct(sa.getAttribute("data-src-act")); return;
        }
        var sm=t.closest("[data-sm-act]");
        if(sm && r.contains(sm)){
          try{ ev.preventDefault(); if(ev.stopImmediatePropagation) ev.stopImmediatePropagation(); }catch(e3){}
          var a=sm.getAttribute("data-sm-act");
          if(a==="done") mirrorDone();
          else if(a==="next") mirrorNext();
          else if(a==="note") mirrorNote();
          return;
        }
      }, true);
    }
    paintSources(sstate().sub||"authors");
  }

  function boot(){ wireDesk(); wireSources(); }

  w.ClaritySeerahDesk = { openTab:openTab, act:act, wire:wireDesk, boot:boot, tabs:TABS, seal:"SEERAH-MIRROR-SOURCES-20261222M3", paintTimeline:paintTimeline };
  w.ClaritySeerahTimeline = { boot:paintTimeline, paint:paintTimeline };
  w.ClaritySeerahSources = { wire:wireSources, boot:wireSources, paint:paintSources, seal:"SEERAH-SOURCES-MIRROR-HARD-20261222M2" };
  w.ClaritySeerahMirror = { boot:paintMirror, paint:paintMirror, next:mirrorNext, done:mirrorDone, note:mirrorNote, steps:STEPS };
  w.claritySeerahMirrorNext = mirrorNext;
  w.claritySeerahMirrorDone = mirrorDone;
  w.claritySeerahMirrorNote = mirrorNote;

  function onMount(ev){
    var t=""; try{ t=String((ev.detail&&ev.detail.tab)||"").toLowerCase(); }catch(e){}
    if(t && t!=="reminder") return;
    setTimeout(boot, 40);
    setTimeout(boot, 300);
  }
  d.addEventListener("clarity:tab-mounted", onMount);
  w.addEventListener("clarity:tab-mounted", onMount);
  setTimeout(boot, 0);
  setTimeout(boot, 200);
})(window, document);
