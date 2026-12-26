/*! cu-campus-space-v1.js · CAMPUS-PHASE-B-20261226
 * Spaced review queue (1–2–7 day) + micro-step progress helpers.
 * ADDITIVE — does not replace cu-seq-modules or strip chrome.
 * Educational only — not a fatwa.
 * Governance: GOV-20261219-MASTER · Bismillāh
 */
(function (w, d) {
  "use strict";
  if (w.__CU_CAMPUS_SPACE_V1__ === "20261226B") return;
  w.__CU_CAMPUS_SPACE_V1__ = "20261226B";

  var SPACE_KEY = "clarity_campus_space_v1";
  var MICRO_KEY = "clarity_campus_micro_v1";
  var DEFAULT_DAYS = [1, 2, 7];

  function loadJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return fallback;
  }
  function saveJSON(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); return true; } catch (e) { return false; }
  }

  function loadSpace() {
    var o = loadJSON(SPACE_KEY, null);
    if (o && Array.isArray(o.queue)) return o;
    return { version: 1, queue: [], educationalOnly: true };
  }
  function loadMicro() {
    var o = loadJSON(MICRO_KEY, null);
    if (o && typeof o.modules === "object") return o;
    return { version: 1, modules: {} };
  }

  function dayMs(n) { return n * 24 * 60 * 60 * 1000; }

  /** Schedule reviews after a completion (1–2–7 by default) */
  function scheduleReviews(moduleId, days) {
    days = days || DEFAULT_DAYS;
    var sp = loadSpace();
    var now = Date.now();
    // drop prior pending for same module
    sp.queue = sp.queue.filter(function (q) {
      return !(q.moduleId === moduleId && !q.done);
    });
    days.forEach(function (d) {
      sp.queue.push({
        id: "rev_" + moduleId + "_" + d + "_" + now,
        moduleId: moduleId,
        dueAt: now + dayMs(d),
        intervalDays: d,
        done: false,
        createdAt: now
      });
    });
    saveJSON(SPACE_KEY, sp);
    if (w.ClarityCampusKernel && w.ClarityCampusKernel.record) {
      try { w.ClarityCampusKernel.record("completed", moduleId, { completion: true }); } catch (e) {}
    }
    return sp.queue.filter(function (q) { return q.moduleId === moduleId; });
  }

  function dueReviews(now) {
    now = now || Date.now();
    return loadSpace().queue.filter(function (q) { return !q.done && q.dueAt <= now; });
  }

  function markReviewed(reviewId) {
    var sp = loadSpace();
    sp.queue.forEach(function (q) {
      if (q.id === reviewId || (reviewId && q.moduleId === reviewId && !q.done && q.dueAt <= Date.now())) {
        q.done = true;
        q.doneAt = Date.now();
      }
    });
    saveJSON(SPACE_KEY, sp);
    if (w.ClarityCampusKernel && w.ClarityCampusKernel.record) {
      try {
        var q = sp.queue.filter(function (x) { return x.id === reviewId; })[0];
        w.ClarityCampusKernel.record("reviewed", (q && q.moduleId) || reviewId);
      } catch (e) {}
    }
  }

  /** Micro-step progress: read | retrieve | practice */
  function setMicroStep(moduleId, stepId, done) {
    var m = loadMicro();
    if (!m.modules[moduleId]) m.modules[moduleId] = { steps: {}, updatedAt: 0 };
    m.modules[moduleId].steps[stepId] = { done: !!done, at: Date.now() };
    m.modules[moduleId].updatedAt = Date.now();
    saveJSON(MICRO_KEY, m);
    var steps = m.modules[moduleId].steps;
    var all = ["read", "retrieve", "practice"].every(function (s) { return steps[s] && steps[s].done; });
    if (all) scheduleReviews(moduleId);
    return m.modules[moduleId];
  }

  function getMicro(moduleId) {
    return loadMicro().modules[moduleId] || { steps: {} };
  }

  function enrichSchemaMicro() {
    if (!w.ClarityCampusKernel || !w.ClarityCampusKernel.schema) return null;
    var schema = w.ClarityCampusKernel.schema();
    if (!schema || !schema.modules) return schema;
    schema.modules.forEach(function (mod) {
      mod.microSteps = mod.microSteps || [
        { id: "read", label: "Read / listen with evidence" },
        { id: "retrieve", label: "Exit ticket (retrieval)" },
        { id: "practice", label: "Lab or life practice" }
      ];
      mod.spaceScheduleDays = mod.spaceScheduleDays || DEFAULT_DAYS;
      mod.exitTicketHint = mod.exitTicketHint || "Recall one ruling or verse meaning from this unit in your own words.";
    });
    return schema;
  }

  function injectDueChip() {
    if (d.getElementById("cu-space-chip")) return;
    var due = dueReviews();
    var host = d.getElementById("cu-kernel-chip") ||
      d.getElementById("cu-diploma-office-host") ||
      d.getElementById("seq-grading-root") ||
      d.querySelector("main");
    if (!host) return;
    var chip = d.createElement("div");
    chip.id = "cu-space-chip";
    chip.setAttribute("data-build-seal", "CAMPUS-PHASE-B-20261226");
    chip.style.cssText = "margin:0.45rem 0;padding:0.5rem 0.65rem;border-radius:10px;border:1px solid rgba(212,180,90,0.35);background:rgba(15,76,58,0.22);font-size:0.78rem;line-height:1.45";
    var html = "<strong style=\"color:#d4b45a\">Spaced review</strong> · ";
    if (!due.length) {
      html += "No reviews due · schedule runs 1–2–7 days after micro-steps complete · educational only";
    } else {
      html += due.length + " due now · ";
      html += due.slice(0, 5).map(function (q) {
        return "<button type=\"button\" data-rev=\"" + q.id + "\" data-mod=\"" + q.moduleId +
          "\" style=\"margin:0.15rem 0.2rem;padding:0.2rem 0.45rem;border-radius:999px;border:1px solid rgba(212,180,90,0.4);background:rgba(30,125,94,0.35);color:inherit;font-size:0.72rem;cursor:pointer\">" +
          q.moduleId + " ✓</button>";
      }).join("");
    }
    chip.innerHTML = html;
    chip.addEventListener("click", function (e) {
      var btn = e.target && e.target.closest && e.target.closest("button[data-rev]");
      if (!btn) return;
      markReviewed(btn.getAttribute("data-rev"));
      chip.parentNode && chip.parentNode.removeChild(chip);
      injectDueChip();
    });
    host.insertAdjacentElement("afterend", chip);
  }

  var api = {
    seal: "CAMPUS-PHASE-B-20261226",
    scheduleReviews: scheduleReviews,
    dueReviews: dueReviews,
    markReviewed: markReviewed,
    setMicroStep: setMicroStep,
    getMicro: getMicro,
    enrichSchemaMicro: enrichSchemaMicro,
    educationalOnly: true,
    notAFatwa: true
  };
  w.ClarityCampusSpace = api;

  function boot() {
    enrichSchemaMicro();
    injectDueChip();
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  if (typeof setTimeout === "function") setTimeout(boot, 700);
})(window, document);
