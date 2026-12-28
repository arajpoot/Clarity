/*! companion-reminder-quiz-flip-repair-v1.js · SECONDARY-MIN-QUIZ-PAINT-GREEN-20261228
 * Thin paint after shell mount · educational only — not a fatwa
 */
(function (w, d) {
  "use strict";
  w.__CLARITY_QUIZ_PAINT_MIN__ = "SECONDARY-MIN-QUIZ-PAINT-GREEN-20261228";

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

  function $(id) { return d.getElementById(id); }

  function stuckQ() {
    var q = $("quiz-seal-question");
    if (!q) return false;
    var t = (q.textContent || "").trim();
    return !t || /loading/i.test(t) || t === "…" || t === "...";
  }
  function stuckF() {
    var q = $("rfr-q");
    if (!q) return false;
    var t = (q.textContent || "").trim();
    return !t || t === "…" || t === "..." || /loading/i.test(t);
  }

  function paintBtns(el, opts, attr) {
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

  function renderQuiz(force) {
    var q = $("quiz-seal-question"), opts = $("quiz-seal-options");
    if (!q || !opts) return;
    if (!force && !stuckQ() && opts.querySelector("button")) return;
    cur = BANK[iQ % BANK.length];
    iQ++;
    q.textContent = cur.q;
    paintBtns(opts, cur.opts, "data-quiz-opt");
    var fb = $("quiz-seal-feedback");
    if (fb) fb.textContent = "";
  }

  function renderFlip(force) {
    var q = $("rfr-q"), opts = $("rfr-opts");
    if (!q || !opts) return;
    if (!force && !stuckF() && opts.querySelector("button")) return;
    var item = FLIP[iF % FLIP.length];
    var topic = $("rfr-topic"), ans = $("rfr-ans"), guide = $("rfr-guide"), prog = $("rfr-prog"), card = $("rfr-card");
    if (topic) topic.textContent = "Fiqh";
    q.textContent = item.q;
    opts.innerHTML = "";
    item.opts.forEach(function (label, idx) {
      var li = d.createElement("li");
      var b = d.createElement("button");
      b.type = "button";
      b.textContent = label;
      b.setAttribute("data-rfr-opt", String(idx));
      b.style.cssText = "margin:.2rem 0;padding:.4rem .55rem;border-radius:8px;border:1px solid rgba(201,162,39,.3);background:rgba(0,0,0,.22);color:inherit;cursor:pointer;width:100%;text-align:left;font:inherit";
      li.appendChild(b);
      opts.appendChild(li);
    });
    if (ans) ans.textContent = item.opts[item.a] + " — " + item.g;
    if (guide) guide.textContent = "Educational only — not a fatwa · verify with a teacher when it matters.";
    if (prog) prog.textContent = ((iF % FLIP.length) + 1) + " / " + FLIP.length;
    flipped = false;
    if (card) card.classList.remove("is-flipped");
  }

  function boot(force) {
    try { if (w.ClarityQuizDesk && w.ClarityQuizDesk.boot) w.ClarityQuizDesk.boot(); } catch (e) {}
    renderQuiz(!!force);
    renderFlip(!!force);
    if (!$("qf-min-css")) {
      var s = d.createElement("style");
      s.id = "qf-min-css";
      s.textContent = "#rfr-card.is-flipped .rfr-front{display:none!important}#rfr-card.is-flipped .rfr-back{display:block!important}#rfr-card .rfr-back{display:none}#rfr-card:not(.is-flipped) .rfr-front{display:block}";
      (d.head || d.documentElement).appendChild(s);
    }
  }

  d.addEventListener("click", function (ev) {
    var t = ev.target; if (!t || !t.closest) return;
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
      if (a === "next" || a === "new-deck" || a === "reset-seen" || a === "reset-today") renderQuiz(true);
      if (a === "iq-start" || a === "iq-next") {
        var box = $("quiz-seal-iq-box"), iopts = $("quiz-seal-iq-opts");
        if (box && iopts) {
          cur = BANK[iQ % BANK.length]; iQ++;
          box.textContent = cur.q;
          paintBtns(iopts, cur.opts, "data-quiz-opt");
        }
      }
      return;
    }
    if (t.closest("#rfr-reveal") || t.closest("#rfr-card")) {
      flipped = !flipped;
      var card = $("rfr-card");
      if (card) card.classList.toggle("is-flipped", flipped);
      return;
    }
    if (t.closest("#rfr-next")) { iF = (iF + 1) % FLIP.length; renderFlip(true); return; }
    if (t.closest("#rfr-prev")) { iF = (iF - 1 + FLIP.length) % FLIP.length; renderFlip(true); return; }
    if (t.closest("#rfr-shuffle")) { iF = Math.floor(Math.random() * FLIP.length); renderFlip(true); return; }
    if (t.closest("[data-rfr-opt]")) {
      flipped = true;
      var c2 = $("rfr-card");
      if (c2) c2.classList.add("is-flipped");
    }
  }, true);

  function schedule() {
    boot(false);
    [60, 200, 500, 1000, 2000].forEach(function (ms) {
      setTimeout(function () { if (stuckQ() || stuckF()) boot(true); else boot(false); }, ms);
    });
  }

  d.addEventListener("clarity:tab-mounted", schedule);
  w.addEventListener("clarity:tab-mounted", schedule);
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", schedule);
  else schedule();
  w.addEventListener("load", function () { setTimeout(function () { boot(true); }, 250); });

  var n = 0;
  var iv = setInterval(function () {
    n++;
    if (stuckQ() || stuckF()) boot(true);
    if (n > 30) clearInterval(iv);
  }, 500);

  var m = $("cs-mount") || d.querySelector("[data-cs-mount]");
  if (m && m.getAttribute("data-qf-min-mo") !== "1") {
    m.setAttribute("data-qf-min-mo", "1");
    try {
      new MutationObserver(function () {
        if ($("quiz-seal-question") || $("rfr-q")) schedule();
      }).observe(m, { childList: true, subtree: true });
    } catch (e) {}
  }
})(window, document);
