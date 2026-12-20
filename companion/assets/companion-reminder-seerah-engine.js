/*! companion-reminder-seerah-engine.js · extracted from Reminder tab · educational only — not a fatwa */
/* Source script id: rp-seerah-inline-engine · markup remains source of truth in tab HTML */
/* Reminder-only Seerah engine — inlined so mount-fortify RUN_INLINE executes it */
/*! companion-reminder-seerah-v1.js
 * Port of monolith Seerah deep-learning cards into Companion Reminder
 * Banks from Clarity monolith · educational only — not a fatwa
 */
(function (w, d) {
  "use strict";
  w.__COMPANION_REMINDER_SEERAH_V1__ = "20261202S3-INLINE";

  var seerahMoments = [{title:"The Prophet’s Mercy with Children",event:"The Prophet ﷺ would shorten the prayer when he heard a child crying so that the mother would not be distressed. He carried his granddaughter Umamah on his shoulder during prayer, putting her down when he prostrated and lifting her when he stood.",lesson:"True strength includes gentleness. Adjusting our plans out of mercy for the weak is part of following the Messenger ﷺ.",ref:"Sahih Muslim • Sahih al-Bukhari"},{title:"Forgiving the People of Makkah",event:"After years of persecution, when the Prophet ﷺ entered Makkah as a victor, he stood at the door of the Kaaba and said to those who had harmed him: “Go, for you are free.” He forgave even those who had killed his companions and mutilated their bodies.",lesson:"When we gain the upper hand, the Prophetic example is mercy over revenge. Forgiveness at the moment of power is one of the highest forms of character.",ref:"Seerah Ibn Hisham • Seerah Ibn Ishaq"},{title:"Serving His Family",event:"Aisha (RA) was asked what the Prophet ﷺ used to do in his house. She replied: “He used to serve his family, and when the time for prayer came he would go out to pray.” He mended his own clothes, milked the goat, and helped with household work.",lesson:"Helping at home is not a loss of dignity; it is part of the Sunnah of the best of creation. The one who is greatest in the sight of Allah is also the most humble with those closest to him.",ref:"Sahih al-Bukhari"},{title:"Visiting the Sick",event:"The Prophet ﷺ regularly visited the sick, sat with them, made du’a for them, and reminded them of the reward of patience. He even visited a Jewish servant who used to serve him when the boy fell ill, and invited him to Islam.",lesson:"A short visit, a sincere message, or a quiet du’a for someone who is ill is a living Sunnah that brings comfort in this life and reward in the next.",ref:"Sahih al-Bukhari • Sahih Muslim"},{title:"The Smile of the Prophet ﷺ",event:"The companions described the Prophet ﷺ as someone who smiled often. Jarir (RA) said: “The Messenger of Allah never saw me except that he smiled.” His face was described as more beautiful than the full moon.",lesson:"A genuine smile is charity. Bringing ease and light to the faces of others is a small deed with great weight when done for the sake of Allah.",ref:"Jami` at-Tirmidhi • Sahih al-Bukhari"},{title:"Standing for Justice Even Against His Own",event:"When a woman from Banu Makhzum stole and some companions tried to intercede because of her status, the Prophet ﷺ became angry and said: “By Allah, if Fatimah the daughter of Muhammad were to steal, I would cut off her hand.”",lesson:"Justice is not bent for family, status or friendship. The Prophet ﷺ established that the law of Allah applies equally to everyone.",ref:"Sahih al-Bukhari • Sahih Muslim"}];
  var SEERAH_TIMELINE = window.SEERAH_TIMELINE = [
  {year:'c. 570 CE',ah:'pre-AH',title:'Birth in Makkah',body:'Orphaned young; known later as al-Amīn — the trustworthy.',more:'Born in the Year of the Elephant to Āminah bint Wahb; father ʿAbdullāh had died before his birth. Cared for by Ḥalīmah al-Saʿdiyyah in the desert, then by his mother, then by grandfather ʿAbd al-Muṭṭalib, then by uncle Abū Ṭālib. Even before revelation he was known for honesty and for helping resolve disputes (e.g. the Black Stone).',cite:'Qur’an 93:6–8 · educational reminder of orphanhood and guidance',qref:'93:6',wiki:'Muhammad',track:'seeker'},
  {year:'595 CE',ah:'pre-AH',title:'Marriage to Khadījah رضي الله عنها',body:'Partnership in trade, faith, and the first years of revelation.',more:'Khadījah employed him in trade to Syria; impressed by his character, she proposed marriage. She was the first to believe in him, supported him with wealth and comfort, and remained his only wife until her death. Their home was the first shelter of the message.',cite:'Character before prophethood · “al-Amīn” in seerah reports',qref:'',wiki:'Khadija_bint_Khuwaylid',track:'seeker'},
  {year:'610 CE',ah:'pre-AH',title:'First revelation',body:'Cave of Ḥirāʾ; “Iqraʾ” — prophethood at age forty.',more:'While in spiritual retreat in the Cave of Ḥirāʾ, Angel Jibrīl brought the first verses of Sūrat al-ʿAlaq. The Prophet ﷺ returned shaken; Khadījah reassured him and took him to Waraqah b. Nawfal, who affirmed the continuity of prophecy. A pause in revelation followed, then continuous wahy.',cite:'Qur’an 96:1–5 · first revealed words',qref:'96:1',wiki:'Muhammad%27s_first_revelation',track:'seeker'},
  {year:'613 CE',ah:'pre-AH',title:'Public call in Makkah',body:'Open invitation to Tawḥīd amid rising persecution.',more:'After a private phase, the call became public: “Warn your nearest kindred.” The early Muslims faced mockery, economic boycott, and violence. Bilāl, the family of Yāsir, and others were tortured. Some migrated to Abyssinia seeking a just Christian king’s protection.',cite:'Qur’an 26:214 · warn nearest kindred',qref:'26:214',wiki:'Meccan_surah',track:'practicing'},
  {year:'619 CE',ah:'pre-AH',title:'Year of Sorrow',body:'Death of Khadījah and Abū Ṭālib; journey to Ṭāʾif.',more:'Loss of his wife and uncle removed major worldly support. The people of Ṭāʾif rejected him harshly; he responded with a famous duʿāʾ of dependence on Allah. Soon after came the gift of al-Isrāʾ wa-l-Miʿrāj.',cite:'Reliance after loss · seerah of Ṭāʾif',qref:'',wiki:'Year_of_Sorrow',track:'practicing'},
  {year:'620–621',ah:'pre-AH',title:'Isrāʾ & Miʿrāj · First pledges of ʿAqabah',body:'Night journey and ascent; Madinan support begins.',more:'The night journey to Jerusalem and ascent to the heavens established the five daily prayers. Meetings with seekers from Yathrib (Madinah) at ʿAqabah laid the ground for Hijrah — a community ready to protect the message.',cite:'Qur’an 17:1 · Subḥān alladhī asrā',qref:'17:1',wiki:'Isra_and_Mi%27raj',track:'seeker'},
  {year:'622 CE',ah:'1 AH',title:'Hijrah to Madinah',body:'Migration that begins the Islamic calendar; a just community.',more:'Permission to migrate came after plots in Makkah. With Abū Bakr he reached Qubāʾ then Madinah. The Constitution of Madinah organised relations among Muslims, Jews, and others. Brotherhood (muʾākhāh) paired Muhājirūn and Anṣār.',cite:'Qur’an 9:40 · the two in the cave · educational',qref:'9:40',wiki:'Hijrah',track:'seeker'},
  {year:'624–627',ah:'2–5 AH',title:'Badr, Uḥud, Khandaq',body:'Trials of war and patience; reliance and discipline.',more:'Badr (2 AH): a small force aided by Allah against a larger army. Uḥud (3 AH): a hard lesson when archers left their post. Khandaq (5 AH): trench defence against a confederate siege; trust and strategy under pressure.',cite:'Qur’an 3:123 (Badr) · 3:152 (Uḥud theme) · educational',qref:'3:123',wiki:'Battle_of_Badr',track:'practicing'},
  {year:'628 CE',ah:'6 AH',title:'Hudaybiyyah',body:'A treaty that looked like setback and became a clear opening.',more:'Prevented from ʿumrah, the Muslims accepted terms that seemed unfavourable. The Qurʾān called it a clear victory (fatḥ mubīn). The truce allowed peaceful dawah; numbers of Muslims grew rapidly. The Treaty was later broken by Quraysh’s allies.',cite:'Qur’an 48:1 · Innā fataḥnā laka fatḥan mubīnā',qref:'48:1',wiki:'Treaty_of_Hudaybiyyah',track:'practicing'},
  {year:'630 CE',ah:'8 AH',title:'Conquest of Makkah',body:'Mercy over revenge: “Go, for you are free.”',more:'After Quraysh’s side violated the treaty, the Prophet ﷺ entered Makkah with overwhelming force but minimal bloodshed. Idols in the Kaʿbah were removed. General amnesty taught that power is for justice and mercy, not vengeance.',cite:'Qur’an 110 · Idhā jāʾa naṣru llāh · educational',qref:'110:1',wiki:'Conquest_of_Mecca',track:'seeker'},
  {year:'631–632',ah:'9–10 AH',title:'Year of Delegations · Farewell Hajj',body:'Tribes enter Islam; the final sermon.',more:'Delegations from across Arabia accepted Islam. In the Farewell Hajj the Prophet ﷺ taught equality, the sanctity of life and property, and completion of the religion. “I leave among you the Book of Allah…”',cite:'Qur’an 5:3 · today I have perfected your religion',qref:'5:3',wiki:'Farewell_Pilgrimage',track:'seeker'},
  {year:'632 CE',ah:'11 AH',title:'Return to Allah',body:'Religion completed; the ummah left with Quran and Sunnah.',more:'After a brief illness he ﷺ passed away in Madinah in the room of ʿĀʾishah رضي الله عنها. He was buried where he died. The companions preserved the Qurʾān and his Sunnah — the lasting legacy of guidance.',cite:'Qur’an 3:144 · Muhammad is only a messenger',qref:'3:144',wiki:'Death_of_Muhammad',track:'seeker'}
];
  var prophetStories = [{title:"Prophet Adam عليه السلام",short:"Allah created Adam from clay with His own hands, breathed into him of His spirit, and taught him the names of all things. The angels were commanded to prostrate to him in honour. Iblis refused out of arrogance and was expelled. Adam and Hawwa lived in Paradise until they were deceived by Shaytan and ate from the forbidden tree. They immediately repented with the words taught by Allah, and their repentance was accepted.",more:"Their story teaches that the first human being erred, yet the door of tawbah remained open. Every child of Adam inherits both the capacity to slip and the capacity to return to Allah. Despair is never an option while the heart can still turn back.",ref:"Quran 2:30-39 • 7:11-25 • 20:115-122"},{title:"Prophet Nuh عليه السلام",short:"Nuh called his people to the worship of Allah alone for nine hundred and fifty years. He used every method – private and public, night and day – yet only a few believed. Allah commanded him to build the Ark under His guidance. When the flood came, the believers were saved and the disbelievers, including Nuh’s own son who refused to board, were destroyed.",more:"His life is the greatest example of long-term perseverance in dawah. Results belong to Allah; our duty is to convey with patience and clarity, even when the response is rejection for decades.",ref:"Quran 11:25-49 • 71 • 7:59-64"},{title:"Prophet Ibrahim عليه السلام",short:"Ibrahim is Khalilullah – the close friend of Allah. From a young age he rejected the idols of his people. He was thrown into a great fire, but Allah ordered the fire to be cool and safe for him. He left his wife Hajar and infant son Ismail in the barren valley of Makkah in obedience to Allah. Later he and Ismail raised the foundations of the Kaaba. He was willing to sacrifice his son when commanded in a dream, and Allah replaced the son with a ram.",more:"Ibrahim’s life is pure Tawhid in action: courage against falsehood, complete trust when leaving his family in the desert, and total submission even when the command seemed impossible. He is the model of “Islam” – surrender to Allah.",ref:"Quran 21:51-70 • 37:83-113 • 2:124-129 • 14:35-41"},{title:"Prophet Musa عليه السلام",short:"Musa was saved as a baby from Pharaoh’s slaughter of the male children and raised in Pharaoh’s own palace. He fled to Madyan after an accidental killing, then was chosen by Allah at the burning bush and given clear signs. He confronted Pharaoh, led the Children of Israel out of Egypt, and the sea was parted for them while it closed over Pharaoh and his army. He received the Torah and spent forty nights in close communion with Allah on the mountain.",more:"Musa’s story shows that no tyrant is beyond Allah’s power. Speaking truth to oppressive authority, even when one feels inadequate in speech, is part of prophetic courage. Allah uses the weak to humble the mighty.",ref:"Quran 20 • 28 • 26 • 7:103-171"},{title:"Prophet Isa عليه السلام",short:"Isa was born miraculously to the pure Maryam without a father. He spoke from the cradle in defence of his mother. By Allah’s permission he healed the blind and the leper, raised the dead, and fashioned a bird from clay that came to life. His people plotted to kill him, but Allah raised him up and saved him from their schemes. He will return before the Day of Judgement.",more:"Muslims honour Isa as one of the greatest messengers, born of a pure mother, supported by clear miracles. We reject both the extremes that later groups attributed to him, and we await his return as a just ruler who will break the cross and kill the swine.",ref:"Quran 3:45-55 • 19 • 5:110-120 • 4:157-159"},{title:"Prophet Muhammad ﷺ",short:"Muhammad ﷺ is the final messenger, sent as a mercy to all the worlds. Orphaned young, known as Al-Amin before revelation, he received the first revelation in the cave of Hira at the age of forty. He called to pure monotheism for thirteen years in Makkah under severe persecution, then established a just society in Madinah. He forgave his enemies after the conquest of Makkah, completed the religion, and left behind the Quran and his Sunnah as guidance until the end of time.",more:"Following his character – mercy, honesty, humility, courage, and constant remembrance of Allah – is the practical way to prepare for the meeting with Allah. His life is the living tafsir of the Quran.",ref:"Quran 21:107 • 33:21 • 68:4 • 9:128"}];

  var KEY_S = "clarity_rem_seerah_idx_v1";
  var KEY_P = "clarity_rem_prophet_idx_v1";

  function $(id) { return d.getElementById(id); }
  function idx(key, len) {
    try {
      var n = parseInt(localStorage.getItem(key) || "0", 10);
      if (isNaN(n) || n < 0) n = 0;
      return n % len;
    } catch (e) { return 0; }
  }
  function setIdx(key, i, len) {
    i = ((i % len) + len) % len;
    try { localStorage.setItem(key, String(i)); } catch (e) {}
    return i;
  }

  function paintSeerah(i) {
    if (!seerahMoments || !seerahMoments.length) return;
    i = setIdx(KEY_S, typeof i === "number" ? i : idx(KEY_S, seerahMoments.length), seerahMoments.length);
    var s = seerahMoments[i];
    var el = $("rp-seerah-content");
    if (!el) return;
    el.innerHTML =
      '<div class="story-title">' + s.title + "</div>" +
      "<p>" + s.event + "</p>" +
      '<div class="ponder-box">' + s.lesson + "</div>" +
      '<div class="ref">' + s.ref + "</div>" +
      '<p class="rp-status">Moment ' + (i + 1) + " / " + seerahMoments.length + " · on this device</p>";
  }

  function paintProphet(i) {
    if (!prophetStories || !prophetStories.length) return;
    i = setIdx(KEY_P, typeof i === "number" ? i : idx(KEY_P, prophetStories.length), prophetStories.length);
    var s = prophetStories[i];
    var el = $("rp-prophet-story");
    if (!el) return;
    el.innerHTML =
      '<div class="story-title">' + s.title + "</div>" +
      "<p>" + s.short + "</p>" +
      '<div class="ponder-box">' + s.more + "</div>" +
      '<div class="ref">' + s.ref + "</div>" +
      '<p class="rp-status">Story ' + (i + 1) + " / " + prophetStories.length + "</p>";
  }

  function buildTimeline() {
    /* exposed for track mode */
    var root = $("rp-seerah-timeline");
    if (!root || !SEERAH_TIMELINE) return;
    var mode = (root.getAttribute("data-tl-mode") || "all");
    root.innerHTML = "";
    SEERAH_TIMELINE.forEach(function (item, i) {
      if (mode === "seeker" && item.track && item.track !== "seeker") return;
      var div = d.createElement("div");
      div.className = "seerah-tl-item" + (item.track === "seeker" ? " is-seeker" : "");
      div.setAttribute("data-track", item.track || "practicing");
      var ah = item.ah ? '<span class="tl-ah">' + item.ah + "</span>" : "";
      var cite = item.cite ? '<p class="tl-cite">' + item.cite + "</p>" : "";
      var links = '<div class="tl-links">';
      if (item.qref) {
        links += '<a href="https://quran.com/' + String(item.qref).replace(":", "/") + '" target="_blank" rel="noopener">Qur’an ' + item.qref + "</a>";
      }
      links += '<a href="https://sunnah.com/" target="_blank" rel="noopener">Sunnah.com</a>';
      links += "</div>";
      div.innerHTML =
        '<button type="button" class="seerah-tl-head" data-tl="' + i + '">' +
        '<span class="tl-year">' + (item.year || "") + "</span>" + ah +
        '<span class="tl-title">' + (item.title || "") + "</span>" +
        '<span class="tl-tog" id="rp-tl-tog-' + i + '">Show more ▾</span></button>' +
        '<div class="seerah-tl-body" id="rp-tl-body-' + i + '" hidden>' +
        "<p>" + (item.body || "") + "</p>" +
        (item.more ? "<p>" + item.more + "</p>" : "") +
        cite + links +
        '' +
        "</div>";
      root.appendChild(div);
    });
    root.querySelectorAll("[data-tl]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var i = btn.getAttribute("data-tl");
        toggleTl(i);
      });
    });
  }

  function toggleTl(i) {
    var body = $("rp-tl-body-" + i);
    var tog = $("rp-tl-tog-" + i);
    if (!body) return;
    var open = body.hasAttribute("hidden");
    if (open) body.removeAttribute("hidden");
    else body.setAttribute("hidden", "");
    if (tog) tog.textContent = open ? "Show less ▴" : "Show more ▾";
  }

  try { w.buildTimeline = buildTimeline; } catch (e) {}
  function expandAll() {
    if (!SEERAH_TIMELINE) return;
    for (var i = 0; i < SEERAH_TIMELINE.length; i++) {
      var body = $("rp-tl-body-" + i);
      var tog = $("rp-tl-tog-" + i);
      if (body) body.removeAttribute("hidden");
      if (tog) tog.textContent = "Show less ▴";
    }
  }

  async function fetchOnline() {
    if (!SEERAH_TIMELINE) return;
    for (var i = 0; i < SEERAH_TIMELINE.length; i++) {
      var item = SEERAH_TIMELINE[i];
      var slot = $("rp-tl-online-" + i);
      if (!slot || !item.wiki) continue;
      slot.textContent = "Loading online abstract…";
      try {
        var url = "https://en.wikipedia.org/api/rest_v1/page/summary/" + item.wiki;
        var res = await fetch(url);
        if (!res.ok) throw new Error("no");
        var data = await res.json();
        var extract = (data.extract || "").slice(0, 420);
        if (extract) {
          var more = data.content_urls && data.content_urls.desktop ? data.content_urls.desktop.page : "";
          slot.innerHTML =
            "<strong>Online abstract:</strong> " +
            extract +
            (data.extract && data.extract.length > 420 ? "…" : "") +
            (more ? ' <a href="' + more + '" target="_blank" rel="noopener noreferrer">Read more →</a>' : "");
        } else slot.textContent = "No abstract available.";
      } catch (e) {
        slot.textContent = "Could not fetch abstract (network). Local text remains.";
      }
    }
    expandAll();
  }

  function bind() {
    d.querySelectorAll("[data-rp='seerah-next']").forEach(function (b) {
      b.onclick = function (ev) {
        ev.preventDefault();
        paintSeerah(idx(KEY_S, seerahMoments.length) + 1);
      };
    });
    d.querySelectorAll("[data-rp='prophet-next']").forEach(function (b) {
      b.onclick = function (ev) {
        ev.preventDefault();
        paintProphet(idx(KEY_P, prophetStories.length) + 1);
      };
    });
    d.querySelectorAll("[data-rp='seerah-expand']").forEach(function (b) {
      b.onclick = function (ev) {
        ev.preventDefault();
        expandAll();
      };
    });
    d.querySelectorAll("[data-rp='seerah-online']").forEach(function (b) {
      b.onclick = function (ev) {
        ev.preventDefault();
        fetchOnline();
      };
    });
    var root = $("rp-seerah-timeline");
    if (root && !root.__tlBound) {
      root.__tlBound = true;
      root.addEventListener("click", function (ev) {
        var btn = ev.target && ev.target.closest && ev.target.closest("[data-tl]");
        if (!btn) return;
        toggleTl(btn.getAttribute("data-tl"));
      });
    }
  }

  
  function boot() {
    try {
      if (!$("rp-seerah-content") && !$("rp-prophet-story") && !$("rp-seerah-timeline")) return false;
      try { buildTimeline(); } catch (e0) {}
      try { bind(); } catch (e1) {}
      try { paintSeerah(); } catch (e2) {}
      try { paintProphet(); } catch (e3) {}
      return true;
    } catch (e) {
      try { console.warn("[Seerah-inline]", e); } catch (e2) {}
      return false;
    }
  }

  function schedule() {
    var tries = [0, 50, 150, 400, 900, 1800, 3500];
    tries.forEach(function (ms) {
      setTimeout(boot, ms);
    });
  }

  d.addEventListener("clarity:tab-mounted", function (ev) {
    var t = (ev.detail && ev.detail.tab) || (d.body && d.body.getAttribute("data-active-tab")) || "";
    if (!t || t === "reminder") schedule();
  });

  /* Shell may inject Reminder HTML after this file runs — watch mount */
  try {
    var mount = d.getElementById("cs-mount");
    if (mount && w.MutationObserver) {
      var tmo = null;
      new MutationObserver(function () {
        if (tmo) clearTimeout(tmo);
        tmo = setTimeout(function () {
          if ($("rp-seerah-content") || $("rp-prophet-story")) boot();
        }, 80);
      }).observe(mount, { childList: true, subtree: true });
    }
  } catch (e3) {}

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", schedule);
  else schedule();

  w.ClarityReminderSeerah = {
    paintSeerah: paintSeerah,
    paintProphet: paintProphet,
    boot: boot,
    version: "20261202S2"
  };
})(window, document);

/* force boots after inject */
(function(){
  function go(){
    try {
      if (window.ClarityReminderSeerah && window.ClarityReminderSeerah.boot) window.ClarityReminderSeerah.boot();
      else if (window.ClarityReminderSeerah) {
        if (window.ClarityReminderSeerah.paintSeerah) window.ClarityReminderSeerah.paintSeerah();
        if (window.ClarityReminderSeerah.paintProphet) window.ClarityReminderSeerah.paintProphet();
      }
    } catch (e) {}
  }
  go();
  [50,150,400,1000,2000,4000].forEach(function(ms){ setTimeout(go, ms); });
  
  try {
    w.paintSeerah = paintSeerah;
    w.paintProphet = paintProphet;
    w.paintPName = paintPName;
    w.paintSpark = paintSpark;
    w.paintChar = paintChar;
    w.paintCmd = paintCmd;
    w.buildTimeline = buildTimeline;
    if (typeof paintVerse === "function") w.paintVerse = paintVerse;
    if (typeof paintSam === "function") w.paintSam = paintSam;
  } catch (eExport) {}

  document.addEventListener("clarity:tab-mounted", function(ev){
    var t=(ev.detail&&ev.detail.tab)||"";
    if(!t||t==="reminder"){ go(); setTimeout(go,200); setTimeout(go,800); }
  });
})();
