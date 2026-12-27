/*! cu-curriculum-schema-c2.js · 20261226CAMPUS-C0C2
 * Schema metadata over CU_SEQ_MODULES — does not strip module text.
 * Educational only — not a fatwa.
 */
(function (w) {
  "use strict";
  if (w.__CU_CURRICULUM_SCHEMA_C2__) return;
  w.__CU_CURRICULUM_SCHEMA_C2__ = "20261226CAMPUS-C0C2";
  var PHASE_ORDER = ["seeker", "practice", "consistency", "transmission"];
  function fromSeq() {
    var seq = w.CU_SEQ_MODULES;
    if (!seq || !seq.stages) return null;
    var phases = [];
    var moduleCount = 0;
    PHASE_ORDER.forEach(function (id) {
      var st = seq.stages[id];
      if (!st) return;
      var mods = st.modules || [];
      moduleCount += mods.length;
      phases.push({
        id: st.id || id,
        title: st.title,
        aim: st.aim,
        moduleCount: mods.length,
        moduleIds: mods.map(function (m) { return m.id; })
      });
    });
    return {
      schema: "clarity-campus-curriculum-v1",
      seal: "20261226CAMPUS-C0C2",
      version: seq.version,
      phaseOrder: PHASE_ORDER,
      phases: phases,
      moduleCount: moduleCount,
      source: "CU_SEQ_MODULES",
      educational_only: true,
      not_a_fatwa: true
    };
  }
  w.CU_CURRICULUM_SCHEMA = fromSeq();
  w.CU_CurriculumSchema = {
    version: "20261226CAMPUS-C0C2",
    phaseOrder: PHASE_ORDER,
    snapshot: function () { return fromSeq(); },
    loadJsonMirror: function (url) {
      return fetch(url || "/campus/assets/data/curriculum-v1.json", { credentials: "same-origin" })
        .then(function (r) { return r.json(); })
        .then(function (data) { w.CU_CURRICULUM_JSON = data; return data; });
    },
    assertParity: function () {
      var s = fromSeq();
      if (!s) return { ok: false, reason: "no CU_SEQ_MODULES" };
      return { ok: s.moduleCount >= 29, moduleCount: s.moduleCount, phases: s.phases.length };
    }
  };
  try {
    var p = w.CU_CurriculumSchema.assertParity();
    if (p && p.ok) document.documentElement.setAttribute("data-cu-curriculum-schema", "20261226CAMPUS-C0C2");
  } catch (e) {}
})(window);
