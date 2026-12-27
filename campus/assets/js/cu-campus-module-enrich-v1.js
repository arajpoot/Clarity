/*! cu-campus-module-enrich-v1 · optional polish
 * Deepens seq module texts: minutes, evidence, microSteps, explanation_add
 * Patches CuSeq catalog in memory + paints enrich panel on desk module views
 * Does NOT delete original cu-seq-modules-v1.js content
 * Educational only — not a fatwa
 */
(function (g, d) {
  "use strict";
  if (g.__CU_CAMPUS_MODULE_ENRICH_V1__) return;
  g.__CU_CAMPUS_MODULE_ENRICH_V1__ = true;

  var ENRICH = {"seeker.m1": {"minutes": 8, "evidence": ["Qur’an 112:1–4", "Qur’an 51:56"], "microSteps": ["Read the aim slowly", "Say Allāhu aḥad with presence", "Intend one act for Allah alone", "Exit ticket: one sentence on tawḥīd"], "explanation_add": " Keep the unit short: affirmation before argumentation. If philosophical doubts arise, note them for a living teacher — this desk is orientation, not kalām training."}, "seeker.m2": {"minutes": 7, "evidence": ["Qur’an 67:13–14", "Qur’an 2:255"], "microSteps": ["Recall: Allah knows the secret and open", "Choose one private moment of honesty today", "Avoid performing piety for eyes"]}, "seeker.m3": {"minutes": 8, "evidence": ["Ḥadīth of Jibrīl (Ṣaḥīḥ Muslim)"], "microSteps": ["List the six articles", "Pick one to deepen this week", "Ask a teacher where your understanding is thin"]}, "seeker.m4": {"minutes": 7, "evidence": ["Qur’an 4:136", "Qur’an 21:47"], "microSteps": ["Affirm messengers and Last Day", "Link accountability to one daily choice"]}, "seeker.m5": {"minutes": 8, "evidence": ["Ḥadīth: Islam built on five (Bukhārī/Muslim)"], "microSteps": ["Name the five pillars", "Note: detailed ṣalāh/zakāh need local teaching", "Open Practice desk next"]}, "seeker.m6": {"minutes": 8, "evidence": ["Qur’an 33:21", "Qur’an 68:4"], "microSteps": ["One sīrah mercy scene", "Send ṣalāh on the Prophet ﷺ", "One manners goal today"]}, "seeker.m7": {"minutes": 7, "evidence": ["Qur’an 49:12", "Ḥadīth: from beauty of Islam is leaving what does not concern you"], "microSteps": ["Guard tongue one conversation", "Replace one harsh word with silence or good"]}, "seeker.m8": {"minutes": 7, "evidence": ["Qur’an 3:185", "Qur’an 29:64"], "microSteps": ["Brief remembrance of death without despair", "One deed for what lasts"]}, "practice.m1": {"minutes": 8, "evidence": ["Qur’an 5:6"], "microSteps": ["Review wuḍūʾ order with a reliable primer", "Practice once carefully", "Unresolved details → local teacher"], "explanation_add": " This unit builds awareness, not a complete fiqh manual. Schools differ on some details; follow a qualified local teacher for your prayer."}, "practice.m2": {"minutes": 8, "evidence": ["Qur’an 4:103"], "microSteps": ["Map: opening · qiyām · rukūʿ · sujūd · tashahhud", "Pray next ṣalāh with slower transitions", "Book time with a teacher for correction"]}, "practice.m3": {"minutes": 6, "evidence": ["Ḥadīth: actions by intentions (Bukhārī/Muslim)"], "microSteps": ["Before one act, form niyyah for Allah", "Notice showing-off impulses without self-hatred"]}, "practice.m4": {"minutes": 6, "evidence": ["Ḥadīth: al-dīn al-naṣīḥah (Muslim)"], "microSteps": ["Define naṣīḥah as sincerity, not fault-hunting", "Offer one gentle benefit or withhold harmful speech"]}, "practice.m5": {"minutes": 8, "evidence": ["Qur’an 12:2"], "microSteps": ["Open Arabic lab", "Trace or sound 3–5 letters", "Optional: Calligraphy lab for the same letters"]}, "practice.m6": {"minutes": 6, "evidence": ["Qur’an 2:186", "Qur’an 40:60"], "microSteps": ["Make one short duʿāʾ alone to Allah", "Avoid asking creation for what only Allah gives"]}, "practice.m7": {"minutes": 7, "evidence": [], "microSteps": ["Self-check: purity · prayer map · niyyah · one ḥadīth · Arabic step", "Mark gaps for the next week", "Optional: Quiz lab retrieval"]}, "consistency.m1": {"minutes": 6, "evidence": ["Qur’an 1:2"], "microSteps": ["Replace one empty phrase with al-ḥamdu lillāh", "Notice complaint vs gratitude"]}, "consistency.m2": {"minutes": 6, "evidence": ["Qur’an 23:1–2"], "microSteps": ["One ṣalāh with phone away", "Count one slower rukūʿ or sujūd"]}, "consistency.m3": {"minutes": 8, "evidence": ["Sūrah al-Fātiḥah"], "microSteps": ["Themes: praise · worship · guidance", "Recite with meaning once", "Optional Recitation lab"]}, "consistency.m4": {"minutes": 7, "evidence": ["Qur’an 21:107"], "microSteps": ["One mercy story from the sīrah", "One soft response where you usually harden"]}, "consistency.m5": {"minutes": 8, "evidence": [], "microSteps": ["Choose one short sūrah", "Hifz lab: hear · hide · recall", "Schedule sabaq review"]}, "consistency.m6": {"minutes": 6, "evidence": ["Qur’an 39:53"], "microSteps": ["Name a recent slip without despair", "Make tawbah and one small restart"]}, "consistency.m7": {"minutes": 6, "evidence": [], "microSteps": ["Confirm foundations before teaching claims", "Open Transmission only when grounded"]}, "transmission.m1": {"minutes": 7, "evidence": ["Qur’an 16:43"], "microSteps": ["When citing ḥadīth, name a collection if you can", "Prefer clear Qur’an first", "Avoid unsourced forwards"]}, "transmission.m2": {"minutes": 6, "evidence": ["Qur’an 16:125"], "microSteps": ["Share to benefit, not to win", "Omit needless private faults of others"]}, "transmission.m3": {"minutes": 7, "evidence": [], "microSteps": ["Practice the sentence: this needs a teacher", "Do not invent a ruling from a thin page"]}, "transmission.m4": {"minutes": 7, "evidence": ["Qur’an 16:125"], "microSteps": ["Invite with wisdom", "No mockery · no compulsion"]}, "transmission.m5": {"minutes": 6, "evidence": ["Qur’an 17:36"], "microSteps": ["Refuse one topic you do not know", "Silence is part of honesty"]}, "transmission.m6": {"minutes": 5, "evidence": [], "microSteps": ["Read charter limits", "Remember: not accredited · not īmān grade · not seminary"]}, "transmission.m7": {"minutes": 6, "evidence": [], "microSteps": ["Carry essentials with adab", "Keep a path to living people of knowledge", "Seal: continue, don’t perform"]}};

  function applyToCatalog() {
    var cat = g.CU_SEQ_MODULES || (g.CuSeq && g.CuSeq.modules);
    if (!cat) return;
    var phases = cat.phases || cat;
    function patchList(list) {
      if (!list || !list.length) return;
      list.forEach(function (m) {
        if (!m || !m.id || !ENRICH[m.id]) return;
        var e = ENRICH[m.id];
        if (e.minutes) m.minutes = e.minutes;
        if (e.evidence) m.evidence = e.evidence;
        if (e.microSteps) m.microSteps = e.microSteps;
        if (e.explanation_add && m.explanation && m.explanation.indexOf(e.explanation_add) < 0) {
          m.explanation = m.explanation + e.explanation_add;
        }
        m.__enriched = true;
      });
    }
    if (Array.isArray(phases)) {
      phases.forEach(function (p) {
        patchList(p.modules || p.items || []);
      });
    } else if (typeof phases === "object") {
      Object.keys(phases).forEach(function (k) {
        var p = phases[k];
        if (p && p.modules) patchList(p.modules);
        if (Array.isArray(p)) patchList(p);
      });
    }
    /* also flat list */
    if (cat.modules) patchList(cat.modules);
  }

  function panelFor(id) {
    var e = ENRICH[id];
    if (!e) return "";
    var steps = (e.microSteps || [])
      .map(function (s) {
        return "<li>" + s + "</li>";
      })
      .join("");
    var ev = (e.evidence || [])
      .map(function (s) {
        return "<li>" + s + "</li>";
      })
      .join("");
    return (
      '<aside class="cu-mod-enrich" data-module="' +
      id +
      '" style="margin:.75rem 0;padding:.85rem 1rem;border-radius:12px;border:1px solid rgba(212,180,90,.28);background:rgba(15,76,58,.2)">' +
      '<p style="margin:0;font-size:.65rem;letter-spacing:.07em;color:#d4b45a">MICRO UNIT' +
      (e.minutes ? " · ~" + e.minutes + " MIN" : "") +
      "</p>" +
      (steps
        ? '<p style="margin:.4rem 0 .2rem;font-size:.75rem;font-weight:700">Steps</p><ol style="margin:0;padding-left:1.15rem;font-size:.82rem;line-height:1.45">' +
          steps +
          "</ol>"
        : "") +
      (ev
        ? '<p style="margin:.5rem 0 .2rem;font-size:.75rem;font-weight:700">Evidence anchors</p><ul style="margin:0;padding-left:1.15rem;font-size:.8rem">' +
          ev +
          "</ul>"
        : "") +
      '<p style="margin:.5rem 0 0;font-size:.68rem;opacity:.75">Educational path unit — verify detailed rulings with a local teacher.</p></aside>'
    );
  }

  function paintOpenModule() {
    var host =
      d.querySelector("[data-module-id]") ||
      d.querySelector(".seq-module-open") ||
      d.querySelector("#fac-lesson") ||
      d.querySelector(".desk-module");
    var id =
      (host && (host.getAttribute("data-module-id") || host.getAttribute("data-module"))) ||
      "";
    if (!id) {
      var h = d.querySelector("h1, h2");
      /* try match title later */
    }
    if (!id || !ENRICH[id]) return;
    if (d.querySelector('.cu-mod-enrich[data-module="' + id + '"]')) return;
    var html = panelFor(id);
    if (!html) return;
    var box = d.createElement("div");
    box.innerHTML = html;
    var node = box.firstChild;
    var main = d.querySelector("main") || d.body;
    if (host && host.parentNode) host.parentNode.insertBefore(node, host.nextSibling);
    else main.appendChild(node);
  }

  function boot() {
    applyToCatalog();
    setTimeout(applyToCatalog, 400);
    setTimeout(paintOpenModule, 500);
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  g.ClarityCampusModuleEnrich = { enrich: ENRICH, panelFor: panelFor, version: "20261226P" };
})(typeof window !== "undefined" ? window : this, document);
