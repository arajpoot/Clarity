/*! D3 Curriculum brain. Seq modules SoT. Educational only — not a fatwa. */
(function (w) {
  "use strict";
  if (w.__CU_CURRICULUM_BRAIN_D3__) return;
  w.__CU_CURRICULUM_BRAIN_D3__ = true;
  w.ClarityCurriculumBrain = {
    version: "D3",
    textSource: "cu-seq-modules-v1",
    assert: function () {
      var ok = !!(w.CU_SEQ_MODULES || (w.ClaritySeq && w.ClaritySeq.modules));
      document.documentElement.setAttribute("data-curriculum-brain", ok ? "seq" : "missing");
      return ok;
    }
  };
  function run() { w.ClarityCurriculumBrain.assert(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
})(window);
