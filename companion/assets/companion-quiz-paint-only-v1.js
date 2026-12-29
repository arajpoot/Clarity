/*! companion-quiz-paint-only-v1.js · COMPANION-DAY-PACK-GREEN-20261228
 * Single quiet painter for Reminder §16 quiz + §17 flip.
 * One authority · no poll storm · no mutation re-paint loop.
 * Educational only — not a fatwa.
 */
(function (w, d) {
  "use strict";
  if (w.__CLARITY_QUIZ_PAINT_QUIET__) return;
  w.__CLARITY_QUIZ_PAINT_QUIET__ = "QUIZ-PAINT-QUIET-GREEN-20261228";
  /* supersede older paint-only flags */
  w.__CLARITY_QUIZ_PAINT_ONLY__ = w.__CLARITY_QUIZ_PAINT_QUIET__;

  var BANK = [
    { q: "How many pillars of Islam are classically taught?", opts: ["3", "4", "5", "7"], a: 2, g: "Five: shahāda, ṣalāh, zakāh, ṣawm, ḥajj." },
    { q: "How many obligatory prayers are there each day?", opts: ["3", "4", "5", "6"], a: 2, g: "Fajr, Ẓuhr, ʿAṣr, Maghrib, ʿIshāʾ." },
    { q: "Wuḍūʾ is…", opts: ["Optional decoration", "Ritual purification before ṣalāh when required", "Only for Ḥajj", "Only on Fridays"], a: 1, g: "Wuḍūʾ prepares for prayer when required." },
    { q: "The first pillar of Islam is…", opts: ["Ḥajj", "Shahāda", "Zakāh", "Ṣawm"], a: 1, g: "Shahāda is the door of Islam." },
    { q: "Tawakkul means…", opts: ["Abandoning all effort", "Trusting Allah while taking rightful means", "Trusting only wealth", "Ignoring prayer"], a: 1, g: "Tie the camel, then trust Allah." },
    { q: "A quiz on this site is…", opts: ["A fatwa", "A certificate of īmān", "Self-check only — verify with teachers and sources", "A court ruling"], a: 2, g: "Educational only — not a fatwa desk." },
    { q: "The Hijrah was primarily…", opts: ["A vacation", "Migration from Makkah to Madīnah for the sake of Allah", "A trade fair", "Only a military parade"], a: 1, g: "Faith migration under revelation." },
    { q: "Intention (niyyah) for deeds is…", opts: ["Irrelevant", "Central — actions are by intentions", "Only for Ḥajj", "Only for charity"], a: 1, g: "Actions are by intentions." }
  ];
  var FLIP = [
    { q: "How many obligatory prayers each day and night?", opts: ["3", "4", "5", "6"], a: 2, g: "Five prescribed prayers." },
    { q: "What is the first pillar of Islam?", opts: ["Shahāda", "Zakāh", "Ḥajj", "Ṣawm"], a: 0, g: "Shahāda is the door of Islam." },
    { q: "Wuḍūʾ is required primarily…", opts: ["As fashion", "For ṣalāh when purity is required", "Only in Makkah", "Only for Imams"], a: 1, g: "Purity for prayer when required." },
    { q: "Tawakkul is…", opts: ["No effort", "Trust in Allah with taking means", "Trust in luck", "Leaving prayer"], a: 1, g: "Means + reliance together." },
    { q: "Al-Fātiḥah is…", opts: ["Never in ṣalāh", "Central in the prayer in standard teaching", "Only for funerals", "Only Friday"], a: 1, g: "The opening recited in prayer." },
    { q: "Backbiting is…", opts: ["Fine if true and mean", "Speaking of someone as they dislike (Prophetic definition)", "Only a joke", "Always allowed online"], a: 1, g: "Guard the tongue." }
  ];

  var iQ = 0, iF = 0, cur = null, flipped = false;
  var paintedQ = false, paintedF = false;
  var scheduled = false;
  var cssReady = false;

  function $(id) { return d.getElementById(id); }

  function isPlaceholder(el) {
    if (!el) return true;
    var t = (el.textContent || "").trim();
    return !t || /loading/i.test(t) || t === "…" || t === "...";
  }

  function paintOpts(el, opts, attr) {
    el.innerHTML = "";
    opts.forEach(function (label, idx) {
      var b = d.createElement("button");
      b.type = "button";
      b.textContent = label;
      b.setAttribute(attr, String(idx));
      b.style.cssText = "display:block;width:100%;margin:.28rem 0;padding:.48rem .6rem;border-radius:10px;border:1px solid rgba(201,162,39,.35);background:rgba(0,0,0,.25);color:inherit;text-align:left;cursor:pointer;font:inherit";
      el.appendChild(b);
    });
  }

  function ensureCss() {
    if (cssReady || $("qf-paint-only-css")) { cssReady = true; return; }
    var s = d.createElement("style");
    s.id = "qf-paint-only-css";
    s.textContent = "#rfr-card.is-flipped .rfr-front{display:none!important}#rfr-card.is-flipped .rfr-back{display:block!important}#rfr-card .rfr-back{display:none}#rfr-card:not(.is-flipped) .rfr-front{display:block}";
    (d.head || d.documentElement).appendChild(s);
    cssReady = true;
  }

  function renderQuiz(force) {
    var q = $("quiz-seal-question"), o = $("quiz-seal-options");
    if (!q || !o) return false;
    if (!force && paintedQ && !isPlaceholder(q) && o.querySelector("button")) return true;
    cur = BANK[iQ % BANK.length];
    iQ++;
    q.textContent = cur.q;
    paintOpts(o, cur.opts, "data-quiz-opt");
    var fb = $("quiz-seal-feedback");
    if (fb) fb.textContent = "";
    paintedQ = true;
    return true;
  }

  function renderFlip(force) {
    var q = $("rfr-q"), o = $("rfr-opts");
    if (!q || !o) return false;
    if (!force && paintedF && !isPlaceholder(q) && o.querySelector("button")) return true;
    var item = FLIP[iF % FLIP.length];
    var topic = $("rfr-topic"), ans = $("rfr-ans"), guide = $("rfr-guide"), prog = $("rfr-prog"), card = $("rfr-card");
    if (topic) topic.textContent = "Fiqh";
    q.textContent = item.q;
    o.innerHTML = "";
    item.opts.forEach(function (label, idx) {
      var li = d.createElement("li");
      var b = d.createElement("button");
      b.type = "button";
      b.textContent = label;
      b.setAttribute("data-rfr-opt", String(idx));
      b.style.cssText = "margin:.2rem 0;padding:.4rem .55rem;border-radius:8px;border:1px solid rgba(201,162,39,.3);background:rgba(0,0,0,.22);color:inherit;cursor:pointer;width:100%;text-align:left;font:inherit";
      li.appendChild(b);
      o.appendChild(li);
    });
    if (ans) ans.textContent = item.opts[item.a] + " — " + item.g;
    if (guide) guide.textContent = "Educational only — not a fatwa · verify with a teacher when it matters.";
    if (prog) prog.textContent = ((iF % FLIP.length) + 1) + " / " + FLIP.length;
    flipped = false;
    if (card) card.classList.remove("is-flipped");
    paintedF = true;
    return true;
  }

  function boot(force) {
    ensureCss();
    /* soft: try legacy desk once only if placeholders remain */
    if (force || isPlaceholder($("quiz-seal-question"))) {
      try {
        if (w.ClarityQuizDesk && typeof w.ClarityQuizDesk.boot === "function") {
          w.ClarityQuizDesk.boot();
        }
      } catch (e) {}
    }
    renderQuiz(!!force);
    renderFlip(!!force);
  }

  /* clicks: user-driven only — no auto noise */
  d.addEventListener("click", function (ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    var o = t.closest("[data-quiz-opt]");
    if (o && cur) {
      var idx = parseInt(o.getAttribute("data-quiz-opt"), 10);
      var fb = $("quiz-seal-feedback");
      if (fb) fb.textContent = (idx === cur.a ? "✓ " : "✗ ") + cur.g + " · Educational only — not a fatwa";
      return;
    }
    var act = t.closest("[data-quiz-act]");
    if (act) {
      var a = act.getAttribute("data-quiz-act");
      if (a === "next" || a === "new-deck" || a === "reset-seen" || a === "reset-today") {
        paintedQ = false;
        renderQuiz(true);
      }
      if (a === "iq-start" || a === "iq-next") {
        var box = $("quiz-seal-iq-box"), iopts = $("quiz-seal-iq-opts");
        if (box && iopts) {
          cur = BANK[iQ % BANK.length];
          iQ++;
          box.textContent = cur.q;
          paintOpts(iopts, cur.opts, "data-quiz-opt");
        }
      }
      return;
    }
    if (t.closest("#rfr-reveal") || (t.closest("#rfr-card") && !t.closest("[data-rfr-opt]"))) {
      flipped = !flipped;
      var card = $("rfr-card");
      if (card) card.classList.toggle("is-flipped", flipped);
      return;
    }
    if (t.closest("#rfr-next")) { paintedF = false; iF = (iF + 1) % FLIP.length; renderFlip(true); return; }
    if (t.closest("#rfr-prev")) { paintedF = false; iF = (iF - 1 + FLIP.length) % FLIP.length; renderFlip(true); return; }
    if (t.closest("#rfr-shuffle")) { paintedF = false; iF = Math.floor(Math.random() * FLIP.length); renderFlip(true); return; }
    if (t.closest("[data-rfr-opt]")) {
      flipped = true;
      var c2 = $("rfr-card");
      if (c2) c2.classList.add("is-flipped");
    }
  }, true);

  /* One schedule burst after mount — not a loop */
  function scheduleOnce() {
    if (scheduled) {
      /* only re-run if still placeholder */
      if (isPlaceholder($("quiz-seal-question")) || isPlaceholder($("rfr-q"))) boot(false);
      return;
    }
    scheduled = true;
    boot(false);
    setTimeout(function () { if (isPlaceholder($("quiz-seal-question")) || isPlaceholder($("rfr-q"))) boot(false); }, 400);
    setTimeout(function () { if (isPlaceholder($("quiz-seal-question")) || isPlaceholder($("rfr-q"))) boot(true); }, 1200);
  }

  d.addEventListener("clarity:tab-mounted", function () {
    scheduled = false; /* allow one burst per mount */
    paintedQ = false;
    paintedF = false;
    scheduleOnce();
  });
  w.addEventListener("clarity:tab-mounted", function () {
    scheduled = false;
    paintedQ = false;
    paintedF = false;
    scheduleOnce();
  });

  if (d.readyState === "loading") {
    d.addEventListener("DOMContentLoaded", scheduleOnce);
  } else {
    scheduleOnce();
  }

  /* Watch mount once — first time nodes appear, paint once; disconnect */
  function watchOnce() {
    var m = $("cs-mount") || d.querySelector("[data-cs-mount]");
    if (!m || m.getAttribute("data-qf-quiet-mo") === "1") return;
    m.setAttribute("data-qf-quiet-mo", "1");
    try {
      var mo = new MutationObserver(function () {
        if ($("quiz-seal-question") || $("rfr-q")) {
          scheduleOnce();
          try { mo.disconnect(); } catch (e) {}
        }
      });
      mo.observe(m, { childList: true, subtree: true });
      /* safety disconnect */
      setTimeout(function () { try { mo.disconnect(); } catch (e) {} }, 8000);
    } catch (e) {}
  }
  watchOnce();
  setTimeout(watchOnce, 300);
})(window, document);
