/*! companion-reminder-quiz-flip-repair-v1.js · QUIZ-FLIP-REPAIR-GREEN-20261228
 * Hardens Sharia IQ / Daily Fiqh + Flip recall after shell mount.
 * Educational only — not a fatwa · not a certificate · not a grade of īmān
 */
(function (w, d) {
  "use strict";
  if (w.__CLARITY_QUIZ_FLIP_REPAIR__) return;
  w.__CLARITY_QUIZ_FLIP_REPAIR__ = true;

  var BANK = [
    { q: "How many pillars of Islam are classically taught?", opts: ["3", "4", "5", "7"], a: 2, topic: "Fiqh", level: "beginner", guide: "Five: shahāda, ṣalāh, zakāh, ṣawm, ḥajj.", why: "Classical map stays with five.", cite: "Pillars · educational" },
    { q: "How many obligatory prayers are there each day?", opts: ["3", "4", "5", "6"], a: 2, topic: "Fiqh", level: "beginner", guide: "Fajr, Ẓuhr, ʿAṣr, Maghrib, ʿIshāʾ.", why: "Five farḍ prayers.", cite: "Ṣalāh · educational" },
    { q: "Wuḍūʾ is…", opts: ["Optional decoration", "Ritual purification before ṣalāh when required", "Only for Ḥajj", "Only on Fridays"], a: 1, topic: "Fiqh", level: "beginner", guide: "Wuḍūʾ prepares for prayer when required.", why: "Not limited to Ḥajj or Friday.", cite: "Ṭahārah · educational" },
    { q: "Zakāh is primarily…", opts: ["Optional tip", "Obligatory alms on qualifying wealth", "Only for rulers", "A tax with no spiritual meaning"], a: 1, topic: "Fiqh", level: "intermediate", guide: "A pillar purifying wealth for those eligible.", why: "Not optional charity only.", cite: "Zakāh · educational" },
    { q: "The first pillar of Islam is…", opts: ["Ḥajj", "Shahāda", "Zakāh", "Ṣawm"], a: 1, topic: "Belief", level: "beginner", guide: "Testimony of faith opens the door of Islam.", why: "Shahāda is first.", cite: "Tawḥīd · educational" },
    { q: "Sūrah al-Fātiḥah is recited in…", opts: ["Only Jumuʿah", "Every rakʿah of the farḍ prayers (in the standard teaching)", "Only Taraweeh", "Only funerals"], a: 1, topic: "Tafseer", level: "beginner", guide: "Al-Fātiḥah is the opening recited in prayer.", why: "Central in ṣalāh.", cite: "Qurʾān · educational" },
    { q: "The Hijrah was primarily…", opts: ["A vacation", "Migration from Makkah to Madīnah for the sake of Allah", "A trade fair", "A military parade only"], a: 1, topic: "Seerah", level: "beginner", guide: "Hijrah reshaped the community under revelation.", why: "Faith migration, not tourism.", cite: "Seerah · educational" },
    { q: "Tawakkul means…", opts: ["Abandoning all effort", "Trusting Allah while taking rightful means", "Trusting only wealth", "Ignoring prayer"], a: 1, topic: "Daily", level: "intermediate", guide: "Tie the camel, then trust Allah.", why: "Means + reliance together.", cite: "Daily · educational" },
    { q: "Backbiting (ghībah) is…", opts: ["Recommended for comedy", "Mentioning a brother with what he dislikes (in the Prophetic definition)", "Always allowed online", "Only haram in Ramaḍān"], a: 1, topic: "Daily", level: "intermediate", guide: "Guard the tongue year-round.", why: "Serious sin in texts.", cite: "Adab · educational" },
    { q: "The best generation after the Prophet ﷺ is classically described as…", opts: ["Only kings", "The Companions then those who followed", "Only modern celebrities", "No preference exists in texts"], a: 1, topic: "Seerah", level: "intermediate", guide: "Educational ḥadīth literature praises the first generations.", why: "Seerah literacy.", cite: "Seerah · educational" },
    { q: "Intention (niyyah) for deeds is…", opts: ["Irrelevant", "Central — actions are by intentions", "Only for Ḥajj", "Only for charity"], a: 1, topic: "Belief", level: "beginner", guide: "Famous ḥadīth: actions by intentions.", why: "Heart directs deeds.", cite: "Belief · educational" },
    { q: "Educational reminder: a quiz on this site is…", opts: ["A fatwa", "A certificate of īmān", "Self-check only — verify with teachers and sources", "A court ruling"], a: 2, topic: "Daily", level: "beginner", guide: "Clarity is educational only — not a fatwa desk.", why: "Protects the user from false authority.", cite: "Governance · educational" }
  ];

  var FLIP = [
    { q: "How many obligatory prayers each day and night?", opts: ["3", "4", "5", "6"], a: 2, topic: "Fiqh", guide: "Five prescribed prayers. Nawāfil are extra — not a substitute for the farḍ.", deep: "Name Fajr · Ẓuhr · ʿAṣr · Maghrib · ʿIshāʾ once today.", source: "Educational · prayer literacy" },
    { q: "What is the first pillar of Islam?", opts: ["Shahāda", "Zakāh", "Ḥajj", "Ṣawm"], a: 0, topic: "Belief", guide: "Shahāda is the door of Islam.", deep: "Say it with presence, not haste.", source: "Educational · tawḥīd" },
    { q: "Wuḍūʾ is required primarily…", opts: ["As fashion", "For ṣalāh when one is not in a state of purity", "Only in Makkah", "Only for Imams"], a: 1, topic: "Fiqh", guide: "Purity for prayer when required.", deep: "Renew wuḍūʾ with calm.", source: "Educational · ṭahārah" },
    { q: "The Prophet ﷺ at Badr teaches…", opts: ["Numbers alone win", "Help is from Allah with effort and duʿāʾ", "Skip preparation", "Ignore the weak"], a: 1, topic: "Seerah", guide: "Prepare, then rely on Allah.", deep: "Make one sincere duʿāʾ before a hard task.", source: "Educational · 3:123 theme" },
    { q: "Backbiting is…", opts: ["Fine if true and mean", "Speaking of someone as they dislike (Prophetic definition)", "Only a joke", "Allowed on social media"], a: 1, topic: "Daily", guide: "Guard speech.", deep: "Replace one gossip with istighfār.", source: "Educational · adab" },
    { q: "Zakāh is…", opts: ["Optional tip only", "A pillar on qualifying wealth", "Only for governments", "The same as every gift"], a: 1, topic: "Fiqh", guide: "Obligatory alms for those who meet conditions.", deep: "Learn your local calculation with a teacher.", source: "Educational · zakāh" },
    { q: "Tawakkul is…", opts: ["No effort", "Trust in Allah with taking means", "Trust in luck", "Leaving prayer"], a: 1, topic: "Daily", guide: "Tie the camel and trust.", deep: "Do one means, then release worry in dhikr.", source: "Educational · tawakkul" },
    { q: "Al-Fātiḥah is…", opts: ["Never in ṣalāh", "Central in the prayer in standard teaching", "Only for funerals", "Only for Friday"], a: 1, topic: "Tafseer", guide: "The opening of the Book in ṣalāh.", deep: "Recite it slowly once.", source: "Educational · Qurʾān" }
  ];

  var st = {
    level: "beginner", topic: "All", i: 0, seen: {},
    flipI: 0, flipped: false, path: 0
  };

  function $(id) { return d.getElementById(id); }
  function root() {
    return $("fiqh-quiz-card") || d.querySelector("[data-quiz-root]") || ($("quiz-seal-question") && $("quiz-seal-question").closest("section"));
  }

  function filtered() {
    return BANK.filter(function (item) {
      var okT = st.topic === "All" || st.topic === "all" || item.topic === st.topic ||
        (st.topic === "Tafseer" && (item.topic === "Tafseer" || item.topic === "Quran"));
      var okL = true;
      if (st.level === "beginner") okL = item.level === "beginner";
      else if (st.level === "intermediate") okL = item.level !== "advanced";
      return okT && okL;
    });
  }

  function pick() {
    var list = filtered();
    if (!list.length) list = BANK;
    var tries = 0;
    while (tries < list.length + 2) {
      var item = list[st.i % list.length];
      st.i++;
      if (!st.seen[item.q] || tries >= list.length) {
        st.seen[item.q] = true;
        return item;
      }
      tries++;
    }
    return list[0];
  }

  function renderDaily() {
    var q = $("quiz-seal-question");
    var opts = $("quiz-seal-options");
    var fb = $("quiz-seal-feedback");
    if (!q || !opts) return false;
    var item = pick();
    st.current = item;
    q.textContent = item.q;
    opts.innerHTML = "";
    if (fb) fb.textContent = "";
    item.opts.forEach(function (label, idx) {
      var b = d.createElement("button");
      b.type = "button";
      b.textContent = label;
      b.setAttribute("data-quiz-opt", String(idx));
      b.setAttribute("data-quiz-mode", "daily");
      b.style.cssText = "display:block;width:100%;margin:.25rem 0;padding:.45rem .6rem;border-radius:10px;border:1px solid rgba(201,162,39,.35);background:rgba(0,0,0,.25);color:inherit;text-align:left;cursor:pointer";
      opts.appendChild(b);
    });
    return true;
  }

  function answerDaily(idx) {
    var item = st.current;
    if (!item) return;
    var fb = $("quiz-seal-feedback");
    var ok = idx === item.a;
    if (fb) {
      fb.innerHTML = ok
        ? ("✓ Correct. " + (item.guide || "") + " <span style='opacity:.85'>" + (item.cite || "Educational only — not a fatwa") + "</span>")
        : ("✗ Not that one. " + (item.guide || "") + " Why: " + (item.why || "") + " · Educational only — not a fatwa");
    }
  }

  function renderFlip() {
    var item = FLIP[st.flipI % FLIP.length];
    var q = $("rfr-q");
    var opts = $("rfr-opts");
    var topic = $("rfr-topic");
    var ans = $("rfr-ans");
    var guide = $("rfr-guide");
    var prog = $("rfr-prog");
    var card = $("rfr-card");
    if (!q || !opts) return false;
    if (topic) topic.textContent = item.topic || "Fiqh";
    q.textContent = item.q;
    opts.innerHTML = "";
    item.opts.forEach(function (label, idx) {
      var li = d.createElement("li");
      var b = d.createElement("button");
      b.type = "button";
      b.textContent = label;
      b.setAttribute("data-rfr-opt", String(idx));
      b.style.cssText = "margin:.2rem 0;padding:.35rem .55rem;border-radius:8px;border:1px solid rgba(201,162,39,.3);background:rgba(0,0,0,.2);color:inherit;cursor:pointer;width:100%;text-align:left";
      li.appendChild(b);
      opts.appendChild(li);
    });
    if (ans) ans.textContent = item.opts[item.a] + " — " + (item.guide || "");
    if (guide) guide.textContent = (item.deep || "") + " · " + (item.source || "Educational only — not a fatwa");
    if (prog) prog.textContent = (st.flipI % FLIP.length + 1) + " / " + FLIP.length;
    st.flipped = false;
    if (card) card.classList.remove("is-flipped");
    var pathProg = $("rfr-path-prog");
    if (pathProg) pathProg.textContent = st.path + " · next Student at 15";
    return true;
  }

  function toggleFlip() {
    var card = $("rfr-card");
    st.flipped = !st.flipped;
    if (card) card.classList.toggle("is-flipped", st.flipped);
  }

  function dedupeSeeker() {
    var cards = d.querySelectorAll("#fiqh-quiz-card .quiz-seeker-card, #fiqh-quiz-card #quiz-seeker-advance");
    if (cards.length > 1) {
      for (var i = 1; i < cards.length; i++) {
        try { cards[i].setAttribute("hidden", ""); cards[i].style.display = "none"; } catch (e) {}
      }
    }
  }

  function onQuizClick(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    var rootEl = root();
    if (!rootEl || !rootEl.contains(t)) return;
    var opt = t.closest("[data-quiz-opt]");
    if (opt) {
      ev.preventDefault();
      answerDaily(parseInt(opt.getAttribute("data-quiz-opt"), 10));
      return;
    }
    var lvl = t.closest("[data-quiz-level]");
    if (lvl) {
      st.level = lvl.getAttribute("data-quiz-level") || "beginner";
      st.seen = {};
      rootEl.querySelectorAll("[data-quiz-level]").forEach(function (b) {
        b.classList.toggle("is-on", b === lvl);
      });
      renderDaily();
      return;
    }
    var topic = t.closest("[data-quiz-topic]");
    if (topic) {
      st.topic = topic.getAttribute("data-quiz-topic") || "All";
      if (st.topic === "all") st.topic = "All";
      st.seen = {};
      rootEl.querySelectorAll("[data-quiz-topic]").forEach(function (b) {
        b.classList.toggle("is-on", b === topic);
      });
      renderDaily();
      return;
    }
    var act = t.closest("[data-quiz-act]");
    if (act) {
      var a = act.getAttribute("data-quiz-act");
      if (a === "next" || a === "new-deck") { st.seen = {}; renderDaily(); }
      if (a === "reset-seen") { st.seen = {}; renderDaily(); }
      if (a === "reset-today") { renderDaily(); }
      if (a === "iq-start" || a === "iq-next") {
        var box = $("quiz-seal-iq-box");
        var iopts = $("quiz-seal-iq-opts");
        if (box && iopts) {
          var item = BANK[st.i % BANK.length];
          st.i++;
          st.current = item;
          box.textContent = item.q;
          iopts.innerHTML = "";
          item.opts.forEach(function (label, idx) {
            var b = d.createElement("button");
            b.type = "button";
            b.textContent = label;
            b.setAttribute("data-quiz-opt", String(idx));
            b.setAttribute("data-quiz-mode", "iq");
            b.style.cssText = "display:block;width:100%;margin:.25rem 0;padding:.45rem .6rem;border-radius:10px;border:1px solid rgba(201,162,39,.35);background:rgba(0,0,0,.25);color:inherit;text-align:left;cursor:pointer";
            iopts.appendChild(b);
          });
        }
      }
    }
  }

  function onFlipClick(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    var sec = $("reminder-flip-recall");
    if (!sec || !sec.contains(t)) return;
    if (t.closest("#rfr-reveal") || t.closest("#rfr-card")) {
      ev.preventDefault();
      toggleFlip();
      return;
    }
    if (t.closest("#rfr-next")) {
      st.flipI = (st.flipI + 1) % FLIP.length;
      renderFlip();
      return;
    }
    if (t.closest("#rfr-prev")) {
      st.flipI = (st.flipI - 1 + FLIP.length) % FLIP.length;
      renderFlip();
      return;
    }
    if (t.closest("#rfr-shuffle")) {
      st.flipI = Math.floor(Math.random() * FLIP.length);
      renderFlip();
      return;
    }
    var opt = t.closest("[data-rfr-opt]");
    if (opt) {
      var idx = parseInt(opt.getAttribute("data-rfr-opt"), 10);
      var item = FLIP[st.flipI % FLIP.length];
      if (idx === item.a) st.path++;
      toggleFlip();
    }
    var g = t.closest("[data-g]");
    if (g) {
      st.path++;
      st.flipI = (st.flipI + 1) % FLIP.length;
      renderFlip();
    }
  }

  function boot() {
    dedupeSeeker();
    var okQ = renderDaily();
    var okF = renderFlip();
    var rootEl = root();
    if (rootEl && rootEl.getAttribute("data-qf-repair") !== "1") {
      rootEl.setAttribute("data-qf-repair", "1");
      rootEl.addEventListener("click", onQuizClick);
    }
    var sec = $("reminder-flip-recall");
    if (sec && sec.getAttribute("data-qf-flip") !== "1") {
      sec.setAttribute("data-qf-flip", "1");
      sec.addEventListener("click", onFlipClick);
    }
    // clear stuck loading text
    var q = $("quiz-seal-question");
    if (q && /loading/i.test(q.textContent || "")) renderDaily();
    return okQ || okF;
  }

  function schedule() {
    boot();
    setTimeout(boot, 80);
    setTimeout(boot, 350);
    setTimeout(boot, 900);
  }

  d.addEventListener("clarity:tab-mounted", function (ev) {
    var tab = "";
    try { tab = String((ev && ev.detail && ev.detail.tab) || "").toLowerCase(); } catch (e) {}
    if (tab && tab !== "reminder") return;
    schedule();
  });
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", schedule);
  else schedule();
  w.addEventListener("load", function () { setTimeout(boot, 200); });

  function watch() {
    var m = $("cs-mount") || d.querySelector("[data-cs-mount]");
    if (!m || m.getAttribute("data-qf-mo") === "1") return;
    m.setAttribute("data-qf-mo", "1");
    try {
      new MutationObserver(function () {
        if ($("quiz-seal-question") || $("rfr-q")) schedule();
      }).observe(m, { childList: true, subtree: true });
    } catch (e) {}
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", watch);
  else watch();
  setTimeout(watch, 400);

  w.ClarityQuizFlipRepair = { boot: boot, bank: BANK, flip: FLIP, seal: "QUIZ-FLIP-REPAIR-GREEN-20261228" };
})(window, document);
