/*! cu-campus-kernel-v1.js · CAMPUS-PHASE-A-20261226
 * Phase A: curriculum module schema + local xAPI-lite LRS + vault bridge.
 * ADDITIVE only — does not remove existing engines, chrome, or content.
 * Educational only — not a fatwa, not accreditation.
 * Governance: GOV-20261219-MASTER · invoke Bismillāh
 */
(function (w, d) {
  "use strict";
  if (w.__CU_CAMPUS_KERNEL_V1__ === "20261226A") return;
  w.__CU_CAMPUS_KERNEL_V1__ = "20261226A";

  var LRS_KEY = "clarity_campus_lrs_v1";
  var SCHEMA_KEY = "clarity_campus_module_schema_v1";
  var MAX_STATEMENTS = 500;

  /* ---- Module schema (maps existing seq ids; non-destructive) ---- */
  var PHASES = [
    { id: "seeker", phase: 1, title: "Seeker", outcome: "Foundations of īmān and Qur'an entry" },
    { id: "practice", phase: 2, title: "Practice", outcome: "ʿIbādāt applied with evidence" },
    { id: "consistency", phase: 3, title: "Consistency", outcome: "Steady review and akhlāq" },
    { id: "transmission", phase: 4, title: "Transmission", outcome: "Carry knowledge with adab" }
  ];

  /** Seed schema from known seq module prefixes without rewriting seq-modules */
  function buildSchema() {
    var modules = [];
    var map = {
      seeker: ["seeker", "seeker.m1", "seeker.m2", "seeker.m3", "seeker.m4", "seeker.m5", "seeker.m6", "seeker.m7", "seeker.m8"],
      practice: ["practice", "practice.m1", "practice.m2", "practice.m3", "practice.m4", "practice.m5", "practice.m6", "practice.m7"],
      consistency: ["consistency", "consistency.m1", "consistency.m2", "consistency.m3", "consistency.m4", "consistency.m5", "consistency.m6", "consistency.m7"],
      transmission: ["transmission", "transmission.m1", "transmission.m2", "transmission.m3", "transmission.m4", "transmission.m5", "transmission.m6", "transmission.m7"]
    };
    PHASES.forEach(function (ph) {
      (map[ph.id] || []).forEach(function (mid, i) {
        modules.push({
          id: mid,
          phase: ph.phase,
          phaseId: ph.id,
          outcome: ph.outcome,
          microSteps: [
            { id: "read", label: "Read / listen with evidence" },
            { id: "retrieve", label: "Exit ticket (retrieval)" },
            { id: "practice", label: "Lab or life practice" }
          ],
          spaceScheduleDays: [1, 2, 7],
          drillRef: ph.id === "seeker" ? "/campus/lab/recite/" :
            ph.id === "practice" ? "/campus/lab/tajweed/" :
            ph.id === "consistency" ? "/campus/lab/hifz/" :
            "/campus/lab/media/",
          educationalOnly: true
        });
      });
    });
    return { version: 1, phases: PHASES, modules: modules, seal: "CAMPUS-KERNEL-20261226A" };
  }

  function loadSchema() {
    try {
      var raw = localStorage.getItem(SCHEMA_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    var s = buildSchema();
    try { localStorage.setItem(SCHEMA_KEY, JSON.stringify(s)); } catch (e2) {}
    return s;
  }

  /* ---- Local xAPI-lite LRS ---- */
  function loadLRS() {
    try {
      var raw = localStorage.getItem(LRS_KEY);
      if (raw) {
        var o = JSON.parse(raw);
        if (o && Array.isArray(o.statements)) return o;
      }
    } catch (e) {}
    return { version: 1, statements: [], educationalOnly: true };
  }
  function saveLRS(lrs) {
    try {
      if (lrs.statements.length > MAX_STATEMENTS) {
        lrs.statements = lrs.statements.slice(-MAX_STATEMENTS);
      }
      localStorage.setItem(LRS_KEY, JSON.stringify(lrs));
      return true;
    } catch (e) { return false; }
  }

  /**
   * record(verb, objectId, extra)
   * verb: initialized|experienced|completed|passed|failed|practiced|reviewed
   * Compatible spirit of xAPI actor-verb-object; stored on-device only.
   */
  function record(verb, objectId, extra) {
    var lrs = loadLRS();
    var stmt = {
      id: "stmt_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8),
      actor: { objectType: "Agent", name: "local-learner", account: { homePage: "https://clarity-dawah.fyi/campus/", name: "device" } },
      verb: { id: "https://clarity-dawah.fyi/xapi/verbs/" + String(verb || "experienced"), display: { "en-US": String(verb || "experienced") } },
      object: {
        id: "https://clarity-dawah.fyi/campus/module/" + String(objectId || "unknown"),
        definition: { type: "https://clarity-dawah.fyi/xapi/activities/module", name: { "en-US": String(objectId || "unknown") } }
      },
      timestamp: new Date().toISOString(),
      context: {
        platform: "Clarity University Campus",
        revision: "CAMPUS-KERNEL-20261226A",
        educationalOnly: true
      }
    };
    if (extra && typeof extra === "object") {
      if (extra.score != null) stmt.result = { score: { scaled: Number(extra.score) }, success: !!extra.success, completion: !!extra.completion };
      if (extra.duration) { stmt.result = stmt.result || {}; stmt.result.duration = String(extra.duration); }
      if (extra.phase) stmt.context.phase = extra.phase;
    }
    lrs.statements.push(stmt);
    saveLRS(lrs);
    try {
      w.dispatchEvent(new CustomEvent("clarity-campus-lrs", { detail: { statement: stmt, count: lrs.statements.length } }));
    } catch (e) {}
    return stmt;
  }

  function statementsFor(objectId) {
    var id = "https://clarity-dawah.fyi/campus/module/" + objectId;
    return loadLRS().statements.filter(function (s) {
      return s.object && s.object.id === id;
    });
  }

  function exportLRS() {
    return JSON.stringify(loadLRS(), null, 2);
  }

  /* ---- Bridge: observe existing phase / quiz storage without overriding ---- */
  function softObserve() {
    try {
      var phase = localStorage.getItem("clarity_curriculum_phase_v1");
      if (phase) record("experienced", "phase-" + phase, { phase: phase });
    } catch (e) {}
  }

  /* ---- Public API (frozen-safe additive) ---- */
  var api = {
    seal: "CAMPUS-KERNEL-20261226A",
    schema: loadSchema,
    record: record,
    statementsFor: statementsFor,
    exportLRS: exportLRS,
    loadLRS: loadLRS,
    phases: PHASES,
    educationalOnly: true,
    notAFatwa: true
  };
  w.ClarityCampusKernel = api;

  /* ---- Optional status chip (non-destructive) ---- */
  function injectStatus() {
    if (d.getElementById("cu-kernel-chip")) return;
    var host = d.getElementById("cu-diploma-office-host") || d.getElementById("seq-grading-root") || d.querySelector("main");
    if (!host) return;
    var chip = d.createElement("div");
    chip.id = "cu-kernel-chip";
    chip.setAttribute("data-build-seal", "CAMPUS-PHASE-A-20261226");
    chip.style.cssText = "margin:0.5rem 0;padding:0.45rem 0.65rem;border-radius:10px;border:1px solid rgba(212,180,90,0.35);background:rgba(15,76,58,0.25);font-size:0.78rem;line-height:1.4";
    var n = loadLRS().statements.length;
    var mods = loadSchema().modules.length;
    chip.innerHTML = "<strong style=\"color:#d4b45a\">Campus kernel</strong> · " + mods +
      " modules mapped · LRS " + n + " statements on-device · educational only · not a fatwa";
    host.insertAdjacentElement("afterbegin", chip);
  }

  function boot() {
    loadSchema();
    softObserve();
    injectStatus();
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  if (typeof setTimeout === "function") setTimeout(boot, 600);
})(window, document);
