/*! companion-seerah-desk-v1.js · educational only — not a fatwa · SEERAH-DESK-ASSET-20261221 */

/*! ClaritySeerahMirror · 7-step character walk · educational only — not a fatwa
 * BUILD_SEAL SEERAH-MIRROR-20261221
 * Gap: boot called ClaritySeerahMirror which was never defined → Loading…
 */
(function(w,d){
  "use strict";
  w.__RM_SEERAH_MIRROR_ENGINE_V1__ = "SEERAH-MIRROR-20261221";

  var KEY = "clarity_seerah_mirror_v1";
  var STEPS = [
    {
      title: "Truthfulness — al-Amīn",
      moment: "Before revelation, the people of Makkah trusted him ﷺ with their deposits and called him the Trustworthy. Character prepared the ground for the message.",
      src: "Seerah theme · educational wording — verify with trusted teachers · not a fatwa",
      prompt: "Where is my word weaker than my claim? Name one promise to keep this week.",
      href: "https://sunnah.com"
    },
    {
      title: "Mercy in ordinary moments",
      moment: "He ﷺ was described as smiling and gentle in private company. Mercy was not reserved for public speeches alone.",
      src: "Educational seerah pattern · Qur’ān 21:107 as horizon — not a fatwa",
      prompt: "Who near me needs a softer tone today? What will I change in one conversation?",
      href: "https://quran.com/21/107"
    },
    {
      title: "Patience at Taʾif",
      moment: "After rejection and harm, he ﷺ turned to Allah with a prayer of need and hope rather than a vow of revenge. Leadership under pain.",
      src: "Seerah · educational wording — verify details with a teacher",
      prompt: "What pain am I converting into bitterness? Write one duʿāʾ of hope instead.",
      href: "https://sunnah.com"
    },
    {
      title: "Courage with reliance",
      moment: "Courage in the seerah is paired with tawakkul — taking means, then relying on Allah, without theatrical pride.",
      src: "Educational seerah pattern — not a fatwa",
      prompt: "Where do I need courage that is quiet and sincere, not loud?",
      href: "https://sunnah.com"
    },
    {
      title: "Forgiveness at the opening of Makkah",
      moment: "General amnesty taught that victory is not a license for revenge. He ﷺ elevated the moment with humility.",
      src: "Seerah · educational wording — verify with teachers",
      prompt: "What small slight can I release today for Allah’s sake?",
      href: "https://sunnah.com"
    },
    {
      title: "Consistency over bursts",
      moment: "Beloved deeds are those done regularly even if small. The prophetic path trains steady obedience, not short emotional spikes.",
      src: "Ṣaḥīḥ reports on consistent deeds · educational reminder — verify on Sunnah.com",
      prompt: "What one small deed will I protect daily for the next seven days?",
      href: "https://sunnah.com/bukhari:6464"
    },
    {
      title: "Brotherhood and justice",
      moment: "The farewell teachings stressed the sanctity of blood, property, and honour, and equality of origin in piety — not lineage pride.",
      src: "Farewell sermon themes · educational summary — not a fatwa · verify with scholars",
      prompt: "Have I wronged someone’s honour or right? What repair step can I take?",
      href: "https://sunnah.com"
    }
  ];

  function state(){
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) return JSON.parse(raw);
    } catch(e){}
    return { step: 0, done: {} };
  }
  function save(st){
    try { localStorage.setItem(KEY, JSON.stringify(st)); } catch(e){}
  }

  function paint(){
    var st = state();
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
    else {
      /* inject progress line if missing */
      var body = d.getElementById("seerah-mirror-body");
      if (body && !d.getElementById("sm-progress")) {
        var p = d.createElement("p");
        p.id = "sm-progress";
        p.className = "rp-meta";
        p.style.marginTop = "0.45rem";
        p.textContent = doneCount + " / " + STEPS.length + " steps on this device";
        body.appendChild(p);
      } else if (d.getElementById("sm-progress")) {
        d.getElementById("sm-progress").textContent = doneCount + " / " + STEPS.length + " steps on this device";
      }
    }
    save(st);
  }

  function next(){
    var st = state();
    st.step = (st.step + 1) % STEPS.length;
    save(st);
    paint();
  }
  function done(){
    var st = state();
    st.done[String(st.step)] = true;
    save(st);
    paint();
    next();
  }
  function note(){
    try {
      var st = state();
      var s = STEPS[st.step];
      var text = "Seerah Mirror · " + s.title + "
" + s.prompt + "
(Educational only — not a fatwa)";
      if (w.navigator && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text);
      }
      var status = d.getElementById("sd-status");
      if (status) status.textContent = "Mirror note copied · paste in Notes · educational only";
    } catch(e){}
  }

  function boot(){
    paint();
  }

  w.ClaritySeerahMirror = { boot: boot, paint: paint, next: next, done: done, note: note, steps: STEPS };
  w.claritySeerahMirrorNext = next;
  w.claritySeerahMirrorDone = done;
  w.claritySeerahMirrorNote = note;

  function onMount(ev){
    var t=""; try{ t=String((ev.detail&&ev.detail.tab)||"").toLowerCase(); }catch(e){}
    if (t && t !== "reminder") return;
    setTimeout(boot, 100);
  }
  d.addEventListener("clarity:tab-mounted", onMount);
  w.addEventListener("clarity:tab-mounted", onMount);
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", function(){ setTimeout(boot, 50); });
  else setTimeout(boot, 50);

  /* Also boot when Seerah desk opens mirror tab */
  try {
    var prev = w.ClaritySeerahDesk && w.ClaritySeerahDesk.openTab;
    if (prev) {
      w.ClaritySeerahDesk.openTab = function(name){
        prev(name);
        if (name === "mirror") setTimeout(boot, 30);
      };
    }
  } catch(e){}
})(window, document);


/*! Seerah desk CALM · self-contained banks + tabs + YT folds · educational only — not a fatwa
 * BUILD_SEAL SEERAH-DESK-MIRROR-20261221
 * Gaps fixed: Peak skipped under shell; Loading… stuck; panels depend on Peak; YT about:blank
 */
(function(w,d){
  "use strict";
  w.__RM_SEERAH_DESK_WIRE_V1__ = "SEERAH-DESK-ASSET-20261221";

  var KEY = "clarity_seerah_desk_tab_v1";
  var TABS = ["spark","deep","timeline","lineage","stories","character","capture","tree","mirror"];
  var LABELS = {
    spark:"Spark", deep:"Deep learning", timeline:"Timeline", lineage:"Lineage",
    stories:"Stories", character:"Character", capture:"Capture", tree:"Family tree", mirror:"Mirror walk"
  };

  var SPARKS = [
    { t:"The strong person is the one who controls himself when angry.", s:"Ṣaḥīḥ · Bukhārī 6114 · Muslim 2609", d:"He ﷺ defined strength as holding the self in anger.", href:"https://sunnah.com/bukhari:6114" },
    { t:"None of you truly believes until he loves for his brother what he loves for himself.", s:"Ṣaḥīḥ · Bukhārī 13 · Muslim 45", d:"Brotherhood is measured by sincere wanting of good for others.", href:"https://sunnah.com/bukhari:13" },
    { t:"Make things easy and do not make them difficult; give glad tidings and do not repel people.", s:"Ṣaḥīḥ · Bukhārī 69 · Muslim 1734", d:"His method ﷺ was ease with clarity, not harsh barriers.", href:"https://sunnah.com/bukhari:69" },
    { t:"The most beloved of deeds to Allah are the most consistent, even if small.", s:"Ṣaḥīḥ · Bukhārī 6464 · Muslim 783", d:"Seerah trains steady steps — not bursts then silence.", href:"https://sunnah.com/bukhari:6464" },
    { t:"A good word is charity.", s:"Ṣaḥīḥ · Bukhārī 2989 · Muslim 1009", d:"Speech on the prophetic path is weighed and gentle.", href:"https://sunnah.com/bukhari:2989" }
  ];

  var MOMENTS = [
    { title:"Cave of Ḥirāʾ", body:"Before prophethood, he ﷺ sought solitude in reflection. The first revelation began with Iqraʾ — Read. Lesson: prepare the heart before the mission.", action:"Read a short passage of Qur’ān with presence today." },
    { title:"Migration to Madinah", body:"Hijrah was not escape alone — it was building a community of worship, justice, and brotherhood.", action:"Repair one strained relationship with truthfulness and adab." },
    { title:"Treaty of Ḥudaybiyyah", body:"What looked like loss became a clear opening. Patience with principle can open doors force cannot.", action:"Choose patience in one decision where ego wants haste." },
    { title:"Conquest of Makkah", body:"He ﷺ entered with humility and general amnesty. Victory without vengeance.", action:"Forgive one small slight for Allah’s sake." },
    { title:"Farewell sermon", body:"He ﷺ stressed blood, property, and honour; racial equality; and holding to Qur’ān and Sunnah.", action:"Review one right of another person you may have neglected." }
  ];

  var CHARS = [
    { title:"Truthfulness (ṣidq)", text:"He ﷺ was known as al-Amīn before revelation. Character preceded the public call.", ref:"Educational summary · verify with seerah teachers", ponder:"Where can I make my word more reliable this week?" },
    { title:"Mercy", text:"He ﷺ was sent as a mercy to the worlds. Mercy shaped teaching, home, and battlefield ethics.", ref:"Qur’ān 21:107 · educational reminder", ponder:"Who needs a gentle word from me today?" },
    { title:"Courage with humility", text:"Courage stood with reliance on Allah; humility blocked pride after success.", ref:"Seerah pattern · educational only", ponder:"In success, do I remember the Giver?" },
    { title:"Patience (ṣabr)", text:"Years in Makkah trained patience before authority in Madinah.", ref:"Educational seerah theme", ponder:"What am I rushing that needs sabr?" }
  ];

  var STORIES = [
    { title:"The spider and the cave", body:"During Hijrah, Allah protected His Messenger by means that looked small. Trust is not passivity — it pairs with taking means.", ref:"Seerah · educational wording" },
    { title:"Taʾif", body:"After rejection and harm, he ﷺ chose a prayer of hope over revenge. Leadership under pain.", ref:"Seerah · educational wording" },
    { title:"The old woman of Makkah", body:"Reports of his kindness to those who did not know him teach adab in ordinary streets.", ref:"Popular seerah narration · verify with teacher · educational only" }
  ];

  var si = 0, mi = 0, ci = 0, sti = 0, last = 0;

  function root(){ return d.getElementById("rp-seerah-desk"); }
  function peak(){ return w.ClarityReminderPeakR3; }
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
    host.innerHTML = '<article class="seerah-moment"><h4 class="story-title">'+m.title+'</h4><p>'+m.body+'</p><p class="rp-deed"><strong>Action:</strong> '+m.action+'</p><p class="rp-meta">Educational seerah moment — not a fatwa · verify with trusted teachers</p></article>';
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
    host.innerHTML = '<h4>'+s.title+'</h4><p>'+s.body+'</p><p class="rp-meta">'+s.ref+'</p>';
  }

  function openTab(name){
    var r = root();
    if (!r) return;
    if (TABS.indexOf(name) < 0) name = "spark";
    try { localStorage.setItem(KEY, name); } catch(e){}
    r.querySelectorAll(".sd-panel").forEach(function(p){
      var on = p.getAttribute("data-sd-panel") === name;
      p.classList.toggle("is-open", on);
      if (on) {
        p.removeAttribute("hidden");
        p.style.removeProperty("display");
      } else {
        p.setAttribute("hidden", "");
        p.style.setProperty("display", "none", "important");
      }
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
      if (name === "timeline" && w.ClaritySeerahTimeline && w.ClaritySeerahTimeline.boot)
        w.ClaritySeerahTimeline.boot();
      if (name === "mirror") {
        try {
          if (w.ClaritySeerahMirror && w.ClaritySeerahMirror.boot) w.ClaritySeerahMirror.boot();
          else if (w.ClaritySeerahMirror && w.ClaritySeerahMirror.paint) w.ClaritySeerahMirror.paint();
        } catch (eM) {}
      }
      /* Prefer Peak if it loaded later */
      var p = peak();
      if (name === "character" && p && p.paintChar) p.paintChar(p.st && p.st.char || 0);
    } catch(e2){}
  }

  function act(a){
    a = String(a || "");
    var now = Date.now();
    if (now - last < 220) return true;
    last = now;
    try {
      var p = peak();
      if (a === "spark-next") {
        if (p && p.handleAction) p.handleAction("spark-next");
        else { si = (si + 1) % SPARKS.length; paintSpark(); }
        return true;
      }
      if (a === "seerah-next") {
        if (p && p.handleAction) p.handleAction("seerah-next");
        else { mi = (mi + 1) % MOMENTS.length; paintMoment(); }
        return true;
      }
      if (a === "char-next") {
        if (p && p.handleAction) p.handleAction("char-next");
        else { ci = (ci + 1) % CHARS.length; paintChar(); }
        return true;
      }
      if (a === "prophet-next") {
        if (p && p.handleAction) p.handleAction("prophet-next");
        else { sti = (sti + 1) % STORIES.length; paintStory(); }
        return true;
      }
      if (a === "seerah-expand") {
        root().querySelectorAll(".sd-panel.is-open details").forEach(function(det){ det.open = true; });
        return true;
      }
      if (a === "seerah-online") {
        try { w.open("https://sunnah.com", "_blank", "noopener"); } catch(e){}
        return true;
      }
      if (p && p.handleAction) { p.handleAction(a); return true; }
    } catch(e){}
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

  function markPanels(){
    var r = root();
    if (!r) return;
    r.setAttribute("data-wire-live", "1");
    r.setAttribute("data-build-seal", "SEERAH-DESK-MIRROR-20261221");
    r.setAttribute("data-shell-hands-off", "1");
    r.querySelectorAll(".sd-panel").forEach(function(p){
      p.setAttribute("data-island", "seerah-panel");
      p.setAttribute("data-tab-owned", "reminder");
    });
  }

  function wire(){
    var r = root();
    if (!r) return;
    markPanels();
    wireYt(r);
    if (r.getAttribute("data-sd-delegate") !== "1") {
      r.setAttribute("data-sd-delegate", "1");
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
        var a = btn.getAttribute("data-rp");
        if (!a) return;
        try { ev.preventDefault(); if (ev.stopImmediatePropagation) ev.stopImmediatePropagation(); } catch(e2){}
        act(a);
      }, true);
    }
    var saved = "spark";
    try { saved = localStorage.getItem(KEY) || "spark"; } catch(e){}
    openTab(saved);
    /* clear Loading… if still present */
    var host = d.getElementById("rp-seerah-content");
    if (host && /Loading/i.test(host.textContent || "")) paintMoment();
  }

  function onMount(ev){
    var t = "";
    try { t = String((ev.detail && ev.detail.tab) || "").toLowerCase(); } catch(e){}
    if (t && t !== "reminder") return;
    setTimeout(wire, 80);
    setTimeout(wire, 400);
  }
  d.addEventListener("clarity:tab-mounted", onMount);
  w.addEventListener("clarity:tab-mounted", onMount);
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", function(){ setTimeout(wire, 40); });
  else setTimeout(wire, 40);

  w.ClaritySeerahDesk = {
    openTab: openTab, act: act, wire: wire,
    section: "seerah-desk", seal: "SEERAH-DESK-MIRROR-20261221", tabs: TABS
  };
})(window, document);

(function(w,d){
  "use strict";
  function deskBoot(){
    try { if (w.ClaritySeerahMirror && w.ClaritySeerahMirror.boot) w.ClaritySeerahMirror.boot(); } catch(e){}
    try {
      var r = d.getElementById("rp-seerah-desk");
      if (r) r.removeAttribute("data-sd-delegate");
      if (w.ClaritySeerahDesk && w.ClaritySeerahDesk.wire) w.ClaritySeerahDesk.wire();
    } catch(e2){}
  }
  if (w.ClaritySeerahDesk) w.ClaritySeerahDesk.boot = deskBoot;
  setTimeout(deskBoot, 30);
  setTimeout(deskBoot, 250);
  d.addEventListener("clarity:tab-mounted", function(ev){
    var t=""; try{ t=String((ev.detail&&ev.detail.tab)||"").toLowerCase(); }catch(e){}
    if (t && t !== "reminder") return;
    setTimeout(deskBoot, 40);
    setTimeout(deskBoot, 280);
  });
})(window, document);
