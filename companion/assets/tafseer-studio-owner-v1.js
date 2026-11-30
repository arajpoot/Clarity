/*! tafseer-studio-owner-v1 · banner-isolation model · sole owner of studio island · educational only — not a fatwa */
(function (w, d) {
  "use strict";
  if (w.__TAFSEER_STUDIO_OWNER_V1__) return;
  w.__TAFSEER_STUDIO_OWNER_V1__ = true;

  var LIVE_POOL = ["1:5","2:152","2:153","2:186","3:173","13:28","14:7","16:98","17:80","18:10","20:25","21:87","23:97","25:74","33:41","39:10","39:53","59:22","94:5","112:1","4:59","49:12","2:255","3:26","3:8"];
  var PATH = ["1:1","1:5","2:152","2:153","2:186","13:28","14:7","16:98","17:80","18:10","20:25","21:87","25:74","33:41","39:53","94:5","112:1","2:255"];
  var FRAMES = {
    "1:1": "Begin with His name. Translation is a door, not the whole house of meaning.",
    "1:5": "Worship and seeking help meet in one line — return both to Him alone.",
    "2:152": "Remember Me; I remember you. Let dhikr interrupt heedlessness once today.",
    "2:153": "Patience and prayer are a rope — hold both when the day tightens.",
    "2:186": "He is near when His servant calls — call with need, not performance.",
    "2:255": "Āyat al-Kursī — majesty and care. Read slowly; seek a teacher for depth.",
    "13:28": "Hearts settle with Allah’s remembrance — try one quiet minute.",
    "94:5": "With hardship is ease — hold the promise when the day tightens.",
    "112:1": "Say: He is Allah, One — protect tawḥīd in speech and hope.",
    "39:53": "Do not despair of the mercy of Allah — hope is part of worship."
  };
  var DEEDS = {
    "1:1": "Say the basmalah aloud before your next task.",
    "1:5": "Make one request only to Allah in the next hour.",
    "2:152": "Say subḥānAllāh ten times with presence.",
    "2:153": "Pray the next prayer at its beginning time if you can.",
    "2:186": "Raise hands and ask Allah for one concrete need.",
    "2:255": "Recite Āyat al-Kursī once after a prayer today.",
    "13:28": "Sit sixty seconds after ṣalāh before standing.",
    "94:5": "Replace one complaint with “ḥasbunallāh”.",
    "112:1": "Recite al-Ikhlāṣ once slowly and mean it.",
    "39:53": "Make istighfār and one hopeful duʿāʾ for yourself and another."
  };

  function daySeed() {
    var x = new Date();
    return x.getFullYear() * 372 + x.getMonth() * 31 + x.getDate();
  }
  function qurl(k) {
    var p = String(k).split(":");
    return "https://quran.com/" + (p[0] || "1") + (p[1] ? "/" + p[1] : "");
  }
  function turl(k) {
    var p = String(k).split(":");
    return "https://tafsir.app/" + (p[0] || "1") + (p[1] ? "/" + p[1] : "");
  }
  function curl(k) {
    var p = String(k).split(":");
    return "https://corpus.quran.com/wordbyword.jsp?chapter=" + (p[0] || "1") + "&verse=" + (p[1] || "1");
  }

  function islandHTML() {
    return (
      '<section class="cs-plaque cs-plaque-glass cs-plaque-rich ts-island" id="tafseer-studio-card" data-rrra="reminder" data-visibility="required" data-enrichment="tafseer-island-v1" data-owner="tafseer-studio-owner-v1">' +
      '<header class="ts-head"><div class="ts-head-ico" aria-hidden="true">📖</div><div>' +
      "<h2>Tafsīr studio · deep learning</h2>" +
      '<p class="lead">Isolated studio (banner model): read · understand · act · go deeper. Educational only — not a fatwa.</p>' +
      "</div></header>" +
      '<nav class="ts-tabs" role="tablist" aria-label="Tafsīr studio">' +
      '<button type="button" class="ts-tab is-on" data-ts-tab="live">1 · Live āyah</button>' +
      '<button type="button" class="ts-tab" data-ts-tab="path">2 · Learning path</button>' +
      '<button type="button" class="ts-tab" data-ts-tab="reflect">3 · Reflect &amp; act</button>' +
      '<button type="button" class="ts-tab" data-ts-tab="shelf">4 · Teacher shelf</button>' +
      '<button type="button" class="ts-tab" data-ts-tab="tools">5 · Tools</button>' +
      "</nav>" +
      /* LIVE */
      '<div class="ts-panel is-on" data-ts-panel="live" role="tabpanel">' +
      '<p class="ts-kicker">Read slowly · translation is a door</p>' +
      '<div class="ts-status" id="ts-live-status">Ready · educational only</div>' +
      '<p class="td-src" id="tafseer-live-ref">Qur’an 1:5 · educational only</p>' +
      '<div class="arabic ts-ayah" id="tafseer-live-ar" dir="rtl" lang="ar">إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ</div>' +
      '<p id="tafseer-live-en" class="ts-en">It is You we worship and You we ask for help.</p>' +
      '<div class="ts-callout"><strong>How to use this tab</strong><ol>' +
      "<li>Read the Arabic once, even slowly.</li>" +
      "<li>Read the English for orientation — not as full tafsīr.</li>" +
      "<li>Open word-by-word for one difficult word.</li>" +
      "<li>Open tafsir.app for a short classical note on this āyah.</li>" +
      "</ol></div>" +
      '<div class="ts-bank" id="ts-quick-bank" aria-label="Quick āyah picks"></div>' +
      '<div class="ts-actions">' +
      '<button type="button" class="ts-btn primary" data-ts-act="new-live">New ayah</button>' +
      '<button type="button" class="ts-btn" data-ts-act="today-live">Today’s ayah</button>' +
      '<a class="ts-btn ghost" id="tafseer-live-full" href="https://quran.com/1/5" target="_blank" rel="noopener">Quran.com</a>' +
      '<a class="ts-btn ghost" id="tafseer-live-tafsir" href="https://tafsir.app/1/5" target="_blank" rel="noopener">tafsir.app</a>' +
      '<a class="ts-btn ghost" id="tafseer-live-corpus" href="https://corpus.quran.com/wordbyword.jsp?chapter=1&amp;verse=5" target="_blank" rel="noopener">Word-by-word</a>' +
      "</div>" +
      '<p class="disc">Translation is not full tafsīr. Educational only — not a fatwa.</p></div>' +
      /* PATH */
      '<div class="ts-panel" data-ts-panel="path" role="tabpanel" hidden>' +
      '<p class="ts-kicker">Guided path · āyah → meaning → practice</p>' +
      '<p class="td-src" id="deep-path-ref">Path āyah · educational only</p>' +
      '<div class="arabic ts-ayah" id="deep-path-ar" dir="rtl" lang="ar">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>' +
      '<p id="deep-path-en" class="ts-en">In the name of Allah, the Entirely Merciful, the Especially Merciful.</p>' +
      '<div class="ts-frame"><p id="deep-path-frame" class="lead">Begin with His name. Translation is a door, not the whole house of meaning.</p></div>' +
      '<div class="ts-steps">' +
      '<div class="ts-step"><span>1</span><div><strong>Recite</strong><p>Read the Arabic of the path āyah once with presence.</p></div></div>' +
      '<div class="ts-step"><span>2</span><div><strong>Word help</strong><p>Open word-by-word; learn one root or hard word only.</p></div></div>' +
      '<div class="ts-step"><span>3</span><div><strong>Short tafsīr</strong><p>Read a brief note on tafsir.app for this āyah — not a binge playlist.</p></div></div>' +
      '<div class="ts-step"><span>4</span><div><strong>One deed</strong><p id="deep-path-deed"><strong>One way to act — not a ruling:</strong> Say the basmalah aloud before your next task.</p></div></div>' +
      "</div>" +
      '<div class="ts-actions">' +
      '<button type="button" class="ts-btn primary" data-ts-act="new-path">New path āyah</button>' +
      '<a class="ts-btn ghost" id="deep-path-quran" href="https://quran.com/1/1" target="_blank" rel="noopener">Quran.com</a>' +
      '<a class="ts-btn ghost" id="deep-path-tafsir" href="https://tafsir.app/1/1" target="_blank" rel="noopener">tafsir.app</a>' +
      '<a class="ts-btn ghost" id="deep-path-corpus" href="https://corpus.quran.com/wordbyword.jsp?chapter=1&amp;verse=1" target="_blank" rel="noopener">Word grammar</a>' +
      "</div>" +
      '<p class="ts-flow"><strong>Wider flow:</strong> Qur’an command → Sunnah practice → Beautiful Name matching the deed → one small act.</p></div>' +
      /* REFLECT */
      '<div class="ts-panel" data-ts-panel="reflect" role="tabpanel" hidden>' +
      '<p class="ts-kicker">Reflect · write · act (on-device only)</p>' +
      '<p class="lead">Use the live āyah. These prompts are educational — not a spiritual grade.</p>' +
      '<div class="ts-prompts">' +
      '<label class="ts-prompt">What is one word that stopped you?<textarea id="ts-prompt-1" rows="2" placeholder="Optional private note…"></textarea></label>' +
      '<label class="ts-prompt">What does this āyah ask you to do or leave?<textarea id="ts-prompt-2" rows="2" placeholder="Optional private note…"></textarea></label>' +
      '<label class="ts-prompt">One action before sleep (not a ruling)<textarea id="ts-prompt-3" rows="2" placeholder="e.g. ask Allah alone for help once…"></textarea></label>' +
      "</div>" +
      '<div class="ts-actions">' +
      '<button type="button" class="ts-btn primary" data-ts-act="save-notes">Save notes on this device</button>' +
      '<button type="button" class="ts-btn" data-ts-act="clear-notes">Clear</button>' +
      "</div>" +
      '<p class="disc" id="ts-notes-status">Notes stay in localStorage on this device unless you export them.</p></div>' +
      /* SHELF */
      '<div class="ts-panel" data-ts-panel="shelf" role="tabpanel" hidden>' +
      '<p class="ts-kicker">Teacher shelf · verify independently</p>' +
      '<h3 class="ts-subh">Ustazah Najiha Hashmi · lesson shelf</h3>' +
      '<ul class="ts-list">' +
      "<li><strong>How to use:</strong> one lesson → notes → one deed. Not a binge queue.</li>" +
      "<li><strong>Source care:</strong> prefer lessons that cite āyah and authentic reports.</li>" +
      "<li><strong>Limit:</strong> shelf of links — not an ijāzah, not a fatwa desk, not a grade of īmān.</li>" +
      "</ul>" +
      '<div class="ts-actions">' +
      '<a class="ts-btn primary" href="https://www.youtube.com/results?search_query=Najiha+Hashmi+tafsir+quran" target="_blank" rel="noopener">Search lessons</a>' +
      '<a class="ts-btn ghost" href="https://www.arrahmah.org/" target="_blank" rel="noopener">arrahmah.org</a>' +
      '<a class="ts-btn ghost" href="https://tafsir.app" target="_blank" rel="noopener">tafsir.app</a>' +
      '<a class="ts-btn ghost" href="https://seekersguidance.org" target="_blank" rel="noopener">SeekersGuidance</a>' +
      "</div>" +
      '<h3 class="ts-subh">Careful study pattern</h3>' +
      '<ul class="ts-list">' +
      "<li>Qur’an text first (Quran.com).</li>" +
      "<li>Word help second (corpus.quran.com).</li>" +
      "<li>Short tafsīr third (tafsir.app) — then stop and act.</li>" +
      "<li>Ask a local teacher when the text does not settle a point.</li>" +
      "</ul>" +
      '<p class="disc">Not affiliated with any teacher or seminary. Educational only — not a fatwa.</p></div>' +
      /* TOOLS */
      '<div class="ts-panel" data-ts-panel="tools" role="tabpanel" hidden>' +
      '<p class="ts-kicker">Study tools · outward links</p>' +
      '<div class="ts-tools">' +
      '<a class="ts-tool" href="https://quran.com" target="_blank" rel="noopener"><strong>Quran.com</strong><span>Text · audio · translations</span></a>' +
      '<a class="ts-tool" href="https://tafsir.app" target="_blank" rel="noopener"><strong>tafsir.app</strong><span>Āyah-level tafsīr entries</span></a>' +
      '<a class="ts-tool" href="https://corpus.quran.com" target="_blank" rel="noopener"><strong>Quranic Arabic Corpus</strong><span>Word-by-word grammar</span></a>' +
      '<a class="ts-tool" href="https://sunnah.com" target="_blank" rel="noopener"><strong>Sunnah.com</strong><span>Graded reports</span></a>' +
      '<a class="ts-tool" href="https://seekersguidance.org" target="_blank" rel="noopener"><strong>SeekersGuidance</strong><span>Structured answers</span></a>' +
      '<a class="ts-tool" href="https://dorar.net/en" target="_blank" rel="noopener"><strong>Dorar</strong><span>Ḥadīth research aid</span></a>' +
      "</div>" +
      '<p class="disc">Path: āyah → word help → short tafsīr → one deed. Educational only — not a fatwa.</p></div>' +
      '<footer class="ts-foot">Educational only — not a fatwa. Not a grade of īmān. Not affiliated with any seminary. Last reviewed Nov 2026 · Quran.com / Sunnah.com.</footer>' +
      "</section>"
    );
  }

  function mount() {
    var host = d.getElementById("tafseer-studio-mount");
    if (!host) {
      /* fallback: replace legacy studio card */
      var legacy = d.getElementById("tafseer-studio-card");
      if (legacy && legacy.parentNode) {
        host = d.createElement("div");
        host.id = "tafseer-studio-mount";
        host.setAttribute("data-island", "tafseer-studio");
        legacy.parentNode.replaceChild(host, legacy);
      }
    }
    if (!host) return null;
    host.innerHTML = islandHTML();
    host.setAttribute("data-ts-owned", "1");
    return host.querySelector("#tafseer-studio-card");
  }

  function $(id) {
    var root = d.getElementById("tafseer-studio-card");
    if (!root) return null;
    return root.querySelector("#" + id) || d.getElementById(id);
  }
  function setStatus(msg) {
    var el = $("ts-live-status");
    if (el) el.textContent = msg;
  }

  async function ayah(key) {
    var url = "https://api.alquran.cloud/v1/ayah/" + encodeURIComponent(key) + "/editions/quran-uthmani,en.sahih";
    var res = await fetch(url, { credentials: "omit" });
    if (!res.ok) throw new Error("ayah");
    var data = await res.json();
    var eds = (data && data.data) || [];
    var ar = "", en = "";
    eds.forEach(function (ed) {
      if (!ed) return;
      var id = (ed.edition && ed.edition.identifier) || "";
      if (id === "quran-uthmani") ar = ed.text || ar;
      if (/sahih|english/i.test(id)) en = ed.text || en;
    });
    if (!ar && eds[0]) ar = eds[0].text || "";
    if (!en && eds[1]) en = eds[1].text || "";
    return { key: key, ar: ar, en: en };
  }

  function wireLive(key) {
    if ($("tafseer-live-full")) $("tafseer-live-full").href = qurl(key);
    if ($("tafseer-live-tafsir")) $("tafseer-live-tafsir").href = turl(key);
    if ($("tafseer-live-corpus")) $("tafseer-live-corpus").href = curl(key);
  }
  function wirePath(key) {
    if ($("deep-path-quran")) $("deep-path-quran").href = qurl(key);
    if ($("deep-path-tafsir")) $("deep-path-tafsir").href = turl(key);
    if ($("deep-path-corpus")) $("deep-path-corpus").href = curl(key);
  }

  async function paintLive(key) {
    key = key || LIVE_POOL[Math.abs(daySeed() + 3) % LIVE_POOL.length];
    try {
      var a = await ayah(key);
      if ($("tafseer-live-ar")) $("tafseer-live-ar").textContent = a.ar;
      if ($("tafseer-live-en")) $("tafseer-live-en").textContent = a.en;
      if ($("tafseer-live-ref")) $("tafseer-live-ref").textContent = "Qur’an " + a.key + " · educational only";
      wireLive(a.key);
      setStatus("Online · Qur’an " + a.key + " · educational only — not a fatwa");
      w.__TS_LIVE_KEY__ = a.key;
    } catch (e) {
      setStatus("Offline sample · educational only — not a fatwa");
    }
  }

  async function paintPath(key) {
    key = key || PATH[Math.abs(daySeed() + 2) % PATH.length];
    try {
      var a = await ayah(key);
      if ($("deep-path-ar")) $("deep-path-ar").textContent = a.ar;
      if ($("deep-path-en")) $("deep-path-en").textContent = a.en;
      if ($("deep-path-ref")) $("deep-path-ref").textContent = "Path āyah · Qur’an " + a.key + " · educational only";
      if ($("deep-path-frame")) $("deep-path-frame").textContent = FRAMES[a.key] || "Read slowly. Seek word help. Take one small deed.";
      if ($("deep-path-deed")) $("deep-path-deed").innerHTML = "<strong>One way to act — not a ruling:</strong> " + (DEEDS[a.key] || "Act on one word of the āyah before sleep.");
      wirePath(a.key);
    } catch (e) {
      if ($("deep-path-ref")) $("deep-path-ref").textContent = "Path āyah · offline sample · educational only";
    }
  }

  function showTab(name) {
    var root = d.getElementById("tafseer-studio-card");
    if (!root) return;
    root.querySelectorAll("[data-ts-tab]").forEach(function (b) {
      var on = b.getAttribute("data-ts-tab") === name;
      b.classList.toggle("is-on", on);
    });
    root.querySelectorAll("[data-ts-panel]").forEach(function (p) {
      var on = p.getAttribute("data-ts-panel") === name;
      p.hidden = !on;
      p.classList.toggle("is-on", on);
    });
  }

  function fillQuickBank() {
    var bank = $("ts-quick-bank");
    if (!bank) return;
    bank.innerHTML = "";
    ["1:5", "2:255", "112:1", "94:5", "2:152"].forEach(function (k) {
      var b = d.createElement("button");
      b.type = "button";
      b.textContent = k;
      b.addEventListener("click", function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        paintLive(k);
      });
      bank.appendChild(b);
    });
  }

  function loadNotes() {
    try {
      var raw = w.localStorage.getItem("clarity_ts_notes_v1");
      if (!raw) return;
      var o = JSON.parse(raw);
      if ($("ts-prompt-1") && o.p1) $("ts-prompt-1").value = o.p1;
      if ($("ts-prompt-2") && o.p2) $("ts-prompt-2").value = o.p2;
      if ($("ts-prompt-3") && o.p3) $("ts-prompt-3").value = o.p3;
    } catch (e) {}
  }

  function bind(root) {
    if (!root || root._tsOwned) return;
    root._tsOwned = true;
    root.addEventListener("click", function (ev) { ev.stopPropagation(); }, true);
    root.addEventListener("click", function (ev) {
      var t = ev.target;
      if (!t || !t.closest) return;
      var tab = t.closest("[data-ts-tab]");
      if (tab) {
        showTab(tab.getAttribute("data-ts-tab"));
        return;
      }
      var act = t.closest("[data-ts-act]");
      if (!act) return;
      var a = act.getAttribute("data-ts-act");
      if (a === "new-live") paintLive(LIVE_POOL[Math.floor(Math.random() * LIVE_POOL.length)]);
      else if (a === "today-live") paintLive(LIVE_POOL[Math.abs(daySeed() + 3) % LIVE_POOL.length]);
      else if (a === "new-path") paintPath(PATH[Math.floor(Math.random() * PATH.length)]);
      else if (a === "save-notes") {
        try {
          w.localStorage.setItem("clarity_ts_notes_v1", JSON.stringify({
            k: w.__TS_LIVE_KEY__ || "",
            p1: ($("ts-prompt-1") || {}).value || "",
            p2: ($("ts-prompt-2") || {}).value || "",
            p3: ($("ts-prompt-3") || {}).value || "",
            at: Date.now()
          }));
          if ($("ts-notes-status")) $("ts-notes-status").textContent = "Saved on this device · educational only — not a fatwa.";
        } catch (e) {
          if ($("ts-notes-status")) $("ts-notes-status").textContent = "Could not save (storage blocked).";
        }
      } else if (a === "clear-notes") {
        ["ts-prompt-1", "ts-prompt-2", "ts-prompt-3"].forEach(function (id) {
          if ($(id)) $(id).value = "";
        });
        try { w.localStorage.removeItem("clarity_ts_notes_v1"); } catch (e) {}
        if ($("ts-notes-status")) $("ts-notes-status").textContent = "Cleared.";
      }
    });
  }

  async function boot() {
    var root = mount();
    if (!root) return;
    bind(root);
    fillQuickBank();
    showTab("live");
    loadNotes();
    await Promise.all([paintLive(), paintPath()]);
  }

  function onMount(ev) {
    var tab = "";
    try { tab = String((ev && ev.detail && ev.detail.tab) || "").toLowerCase(); } catch (e) {}
    if (tab && tab !== "reminder") return;
    setTimeout(boot, 30);
    setTimeout(boot, 300);
  }

  d.addEventListener("clarity:tab-mounted", onMount);
  w.addEventListener("clarity:tab-mounted", onMount);
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
})(window, document);
