/*! companion-seerah-desk-v1.js · educational only — not a fatwa · SEERAH-DESK-ASSET-20261221b */
(function(w,d){
  "use strict";

  var KEY = "clarity_seerah_desk_tab_v1";
  var MKEY = "clarity_seerah_mirror_v1";
  var TABS = ["spark","deep","timeline","lineage","stories","character","capture","tree","mirror"];
  var LABELS = {
    spark:"Spark", deep:"Deep learning", timeline:"Timeline", lineage:"Lineage",
    stories:"Stories", character:"Character", capture:"Capture", tree:"Family tree", mirror:"Mirror walk"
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

  var si = 0, mi = 0, ci = 0, sti = 0, last = 0;

  function root(){ return d.getElementById("rp-seerah-desk"); }
  function status(msg){
    var el = d.getElementById("sd-status");
    if (el) el.textContent = msg || "";
  }

  function paintSpark(){
    var s = SPARKS[si % SPARKS.length];
    var t = d.getElementById("rp-spark-text");
    var src = d.getElementById("rp-spark-src");
    var deed = d.getElementById("rp-spark-seerah");
    var link = d.getElementById("rp-spark-link");
    if (t) t.textContent = s.t;
    if (src) src.textContent = s.s + " · educational only";
    if (deed) deed.textContent = s.d;
    if (link && s.href) link.setAttribute("href", s.href);
  }
  function paintMoment(){
    var host = d.getElementById("rp-seerah-content");
    if (!host) return;
    var m = MOMENTS[mi % MOMENTS.length];
    host.innerHTML = "<article class=\"seerah-moment\"><h4 class=\"story-title\">"+m.title+"</h4><p>"+m.body+"</p><p class=\"rp-deed\"><strong>Action:</strong> "+m.action+"</p><p class=\"rp-meta\">Educational seerah moment — not a fatwa</p></article>";
  }
  function paintChar(){
    var c = CHARS[ci % CHARS.length];
    var title = d.getElementById("rp-char-title");
    var text = d.getElementById("rp-char-text");
    var ref = d.getElementById("rp-char-ref");
    var ponder = d.getElementById("rp-char-ponder");
    if (title) title.textContent = c.title;
    if (text) text.textContent = c.text;
    if (ref) ref.textContent = c.ref;
    if (ponder) ponder.textContent = c.ponder;
  }
  function paintStory(){
    var host = d.getElementById("rp-prophet-story");
    if (!host) return;
    var s = STORIES[sti % STORIES.length];
    host.innerHTML = "<h4>"+s.title+"</h4><p>"+s.body+"</p><p class=\"rp-meta\">"+s.ref+"</p>";
  }

  function mstate(){
    try { var raw = localStorage.getItem(MKEY); if (raw) return JSON.parse(raw); } catch(e){}
    return { step: 0, done: {} };
  }
  function msave(st){ try { localStorage.setItem(MKEY, JSON.stringify(st)); } catch(e){} }
  function paintMirror(){
    var st = mstate();
    if (st.step < 0) st.step = 0;
    if (st.step >= STEPS.length) st.step = STEPS.length - 1;
    var s = STEPS[st.step];
    var label = d.getElementById("sm-step-label");
    var title = d.getElementById("sm-title");
    var moment = d.getElementById("sm-moment");
    var src = d.getElementById("sm-src");
    var prompt = d.getElementById("sm-prompt");
    var link = d.getElementById("sm-link");
    var prog = d.getElementById("sm-progress");
    if (label) label.textContent = "Step " + (st.step + 1) + " of " + STEPS.length;
    if (title) title.textContent = s.title;
    if (moment) moment.textContent = s.moment;
    if (src) src.textContent = s.src;
    if (prompt) prompt.textContent = s.prompt;
    if (link && s.href) link.setAttribute("href", s.href);
    var doneCount = 0;
    for (var k in st.done) if (st.done[k]) doneCount++;
    if (prog) prog.textContent = doneCount + " / " + STEPS.length + " steps on this device";
    msave(st);
  }
  function mirrorNext(){ var st = mstate(); st.step = (st.step + 1) % STEPS.length; msave(st); paintMirror(); }
  function mirrorDone(){ var st = mstate(); st.done[String(st.step)] = true; msave(st); paintMirror(); mirrorNext(); }
  function mirrorNote(){
    try {
      var st = mstate(); var s = STEPS[st.step];
      var text = "Seerah Mirror · " + s.title + " | " + s.prompt + " (Educational only — not a fatwa)";
      if (w.navigator && navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text);
      status("Mirror note copied · paste in Notes · educational only");
    } catch(e){}
  }

  function openTab(name){
    var r = root();
    if (!r) return;
    if (TABS.indexOf(name) < 0) name = "spark";
    try { localStorage.setItem(KEY, name); } catch(e){}
    r.querySelectorAll(".sd-panel").forEach(function(p){
      var on = p.getAttribute("data-sd-panel") === name;
      p.classList.toggle("is-open", on);
      if (on) { p.removeAttribute("hidden"); p.style.removeProperty("display"); }
      else { p.setAttribute("hidden", ""); p.style.setProperty("display", "none", "important"); }
    });
    r.querySelectorAll(".sd-nav button[data-sd]").forEach(function(b){
      var on = b.getAttribute("data-sd") === name;
      b.setAttribute("aria-selected", on ? "true" : "false");
      b.classList.toggle("is-on", on);
    });
    status("Seerah desk · " + (LABELS[name] || name) + " · educational only — not a fatwa");
    try {
      if (name === "spark") paintSpark();
      if (name === "deep") paintMoment();
      if (name === "character") paintChar();
      if (name === "stories") paintStory();
      if (name === "mirror") paintMirror();
    } catch(e){}
  }

  function act(a){
    a = String(a || "");
    var now = Date.now();
    if (now - last < 200) return true;
    last = now;
    if (a === "spark-next") { si = (si + 1) % SPARKS.length; paintSpark(); return true; }
    if (a === "seerah-next") { mi = (mi + 1) % MOMENTS.length; paintMoment(); return true; }
    if (a === "char-next") { ci = (ci + 1) % CHARS.length; paintChar(); return true; }
    if (a === "prophet-next") { sti = (sti + 1) % STORIES.length; paintStory(); return true; }
    if (a === "seerah-expand") {
      var r = root();
      if (r) r.querySelectorAll(".sd-panel.is-open details").forEach(function(det){ det.open = true; });
      return true;
    }
    if (a === "seerah-online") { try { w.open("https://sunnah.com", "_blank", "noopener"); } catch(e){} return true; }
    return false;
  }

  function wireYt(scope){
    (scope || d).querySelectorAll("details.clarity-embed-fold").forEach(function(det){
      if (det.getAttribute("data-yt-wired") === "1") return;
      det.setAttribute("data-yt-wired", "1");
      det.addEventListener("toggle", function(){
        if (!det.open) return;
        var ifr = det.querySelector("iframe[data-src]");
        if (ifr && (!ifr.getAttribute("src") || ifr.getAttribute("src") === "about:blank")) {
          ifr.setAttribute("src", ifr.getAttribute("data-src"));
        }
      });
    });
  }

  function wire(){
    var r = root();
    if (!r) return;
    r.setAttribute("data-wire-live", "1");
    r.setAttribute("data-build-seal", "SEERAH-DESK-ASSET-20261221b");
    wireYt(r);
    if (r.getAttribute("data-sd-delegate") !== "asset-b") {
      r.setAttribute("data-sd-delegate", "asset-b");
      r.addEventListener("click", function(ev){
        var t = ev.target;
        if (!t || !t.closest) return;
        var tab = t.closest("button[data-sd]");
        if (tab && r.querySelector(".sd-nav") && r.querySelector(".sd-nav").contains(tab)) {
          try { ev.preventDefault(); if (ev.stopImmediatePropagation) ev.stopImmediatePropagation(); } catch(e){}
          openTab(tab.getAttribute("data-sd"));
          return;
        }
        var btn = t.closest("[data-rp]");
        if (!btn || !r.contains(btn)) return;
        var action = btn.getAttribute("data-rp");
        if (!action) return;
        try { ev.preventDefault(); if (ev.stopImmediatePropagation) ev.stopImmediatePropagation(); } catch(e2){}
        act(action);
      }, true);
    }
    var saved = "spark";
    try { saved = localStorage.getItem(KEY) || "spark"; } catch(e){}
    openTab(saved);
    var host = d.getElementById("rp-seerah-content");
    if (host && /Loading/i.test(host.textContent || "")) paintMoment();
  }

  function boot(){ wire(); }

  w.ClaritySeerahDesk = { openTab: openTab, act: act, wire: wire, boot: boot, tabs: TABS, seal: "SEERAH-DESK-ASSET-20261221b" };
  w.ClaritySeerahMirror = { boot: paintMirror, paint: paintMirror, next: mirrorNext, done: mirrorDone, note: mirrorNote, steps: STEPS };
  w.claritySeerahMirrorNext = mirrorNext;
  w.claritySeerahMirrorDone = mirrorDone;
  w.claritySeerahMirrorNote = mirrorNote;

  function onMount(ev){
    var t = "";
    try { t = String((ev.detail && ev.detail.tab) || "").toLowerCase(); } catch(e){}
    if (t && t !== "reminder") return;
    setTimeout(boot, 40);
    setTimeout(boot, 300);
  }
  d.addEventListener("clarity:tab-mounted", onMount);
  w.addEventListener("clarity:tab-mounted", onMount);
  setTimeout(boot, 0);
  setTimeout(boot, 200);
})(window, document);
