/*! cu-lab-calligraphy-bridge-v1 · Phase F
 * Campus Calligraphy ↔ Craft deep studio bridge
 * Staged path (summary of Craft curriculum) · Craft CTA · CuSeq/kernel soft wire
 * Does NOT replace studio.js pad — additive only
 * Educational mashq only — not an ijāzah · not a fatwa
 */
(function (g, d) {
  "use strict";
  if (g.__CU_LAB_CALLIG_BRIDGE_V1__) return;
  g.__CU_LAB_CALLIG_BRIDGE_V1__ = true;

  var CRAFT_HREF = "/craft/calligraphy/";
  var ARABIC_LAB = "/campus/lab/arabic/";
  var PKEY = "clarity.campus.callig.path.v1";
  var JKEY = "clarity.campus.callig.journal.v1";

  /* Summary levels aligned with Craft curriculum (not a second full engine) */
  var LEVELS = [
    { id: "L0", title: "Orientation", blurb: "Nib, baseline, presence · one calm stroke.", glyphs: ["ا"], script: "Ruqʿah" },
    { id: "L1", title: "Ruqʿah stems", blurb: "Alif family · everyday hand yardstick.", glyphs: ["ا", "ل", "ك"], script: "Ruqʿah" },
    { id: "L2", title: "Ruqʿah bowls", blurb: "Bāʾ · Nūn · Yāʾ bowls on the line.", glyphs: ["ب", "ت", "ن", "ي"], script: "Ruqʿah" },
    { id: "L3", title: "Ruqʿah teeth", blurb: "Sīn rhythm · even spacing.", glyphs: ["س", "ش", "ص"], script: "Ruqʿah" },
    { id: "L4", title: "Naskh book hand", blurb: "Five-dot alif · clear baseline.", glyphs: ["ا", "ب", "س", "م"], script: "Naskh" },
    { id: "L5", title: "Thuluth presence", blurb: "Slow angle · tall forms · not rushed.", glyphs: ["ا", "ب", "ح", "م"], script: "Thuluth" },
    { id: "L6", title: "Living words", blurb: "Basmala · ḥamd · tahlīl as composition practice.", glyphs: ["بسم"], script: "Composition" }
  ];

  function $(id) { return d.getElementById(id); }
  function loadPath() {
    try { return JSON.parse(localStorage.getItem(PKEY) || "{}"); } catch (e) { return {}; }
  }
  function savePath(p) {
    try { localStorage.setItem(PKEY, JSON.stringify(p)); } catch (e) {}
  }
  function journal(entry) {
    try {
      var j = JSON.parse(localStorage.getItem(JKEY) || "[]");
      j.unshift({ t: Date.now(), letter: entry.letter || "", level: entry.level || "", note: entry.note || "" });
      if (j.length > 12) j = j.slice(0, 12);
      localStorage.setItem(JKEY, JSON.stringify(j));
    } catch (e) {}
  }

  function markSeqSoft() {
    try {
      if (g.CuSeq && typeof g.CuSeq.markModuleDone === "function") {
        /* Arabic / practice track soft credit — educational only */
        if (!g.CuSeq.isModuleDone || !g.CuSeq.isModuleDone("practice.m4")) {
          g.CuSeq.markModuleDone("practice.m4");
        }
      }
      if (g.ClarityCampusKernel && typeof g.ClarityCampusKernel.recordLRS === "function") {
        g.ClarityCampusKernel.recordLRS("practiced", "lab.calligraphy", { source: "campus-lab" });
      } else {
        try {
          var st = JSON.parse(localStorage.getItem("cu_lrs_statements") || "[]");
          st.push({ actor: "local", verb: "practiced", object: "lab.calligraphy", timestamp: Date.now() });
          localStorage.setItem("cu_lrs_statements", JSON.stringify(st));
        } catch (e2) {}
      }
      if (g.ClarityCampusSpace && typeof g.ClarityCampusSpace.schedule === "function") {
        g.ClarityCampusSpace.schedule("lab.calligraphy", 2);
      }
    } catch (e) {}
  }

  function paintLevel(levelId) {
    var path = loadPath();
    path.current = levelId;
    savePath(path);
    var L = LEVELS.filter(function (x) { return x.id === levelId; })[0] || LEVELS[0];
    var guide = $("callig-guide");
    if (guide) {
      guide.textContent = L.title + " · " + L.script + " · " + L.blurb;
    }
    /* Highlight matching letter chips if present */
    var chips = d.querySelectorAll("#callig-letters [data-letter]");
    chips.forEach(function (btn) {
      var gch = btn.getAttribute("data-letter") || "";
      var hit = L.glyphs.some(function (x) { return gch.indexOf(x.charAt(0)) === 0 || x.indexOf(gch) === 0; });
      btn.classList.toggle("is-level", hit);
      btn.style.outline = hit ? "2px solid rgba(212,180,90,.55)" : "";
    });
    journal({ level: levelId, note: "level-focus" });
  }

  function injectPanel() {
    if ($("cu-callig-bridge")) return;
    var main = d.querySelector(".lab-main") || d.body;
    var panel = d.createElement("section");
    panel.id = "cu-callig-bridge";
    panel.className = "card";
    panel.setAttribute("data-build-seal", "CAMPUS-PHASE-F-CALLIG-20261226");
    panel.setAttribute("aria-label", "Calligraphy path and deep studio");
    panel.style.cssText = "max-width:40rem;margin:0 auto 1rem;padding:1rem 1.1rem;border-radius:14px;border:1px solid rgba(212,180,90,.28);background:linear-gradient(165deg,rgba(15,76,58,.28),rgba(0,0,0,.12));";

    var path = loadPath();
    var cur = path.current || "L0";
    var options = LEVELS.map(function (L) {
      return '<option value="' + L.id + '"' + (L.id === cur ? " selected" : "") + ">" + L.id + " · " + L.title + "</option>";
    }).join("");

    panel.innerHTML =
      '<h2 style="margin:0 0 .35rem;font-size:1.05rem;color:#d4b45a">Mashq path · staged</h2>' +
      '<p style="margin:0 0 .65rem;font-size:.82rem;opacity:.88">Summary of Craft calligraphy levels. Trace on this pad · deepen in Craft. Educational only — not an ijāzah.</p>' +
      '<label style="display:block;font-size:.72rem;font-weight:700;margin-bottom:.25rem" for="cu-callig-level">Stage</label>' +
      '<select id="cu-callig-level" aria-label="Calligraphy stage" style="width:100%;max-width:22rem;padding:.4rem .55rem;border-radius:10px;border:1px solid rgba(212,180,90,.35);background:rgba(0,0,0,.25);color:inherit;margin-bottom:.65rem">' +
      options +
      "</select>" +
      '<div style="display:flex;flex-wrap:wrap;gap:.35rem;margin-bottom:.55rem">' +
      '<a class="lab-chip" href="' + CRAFT_HREF + '" style="text-decoration:none;padding:.35rem .7rem;border-radius:999px;border:1px solid rgba(212,180,90,.45);background:rgba(212,180,90,.18);font-weight:700;font-size:.78rem">Open Craft · deep studio</a>' +
      '<a class="lab-chip" href="' + ARABIC_LAB + '" style="text-decoration:none;padding:.35rem .7rem;border-radius:999px;border:1px solid rgba(212,180,90,.28);background:rgba(30,125,94,.22);font-weight:700;font-size:.78rem">Arabic lab</a>' +
      '<button type="button" id="cu-callig-mark" style="padding:.35rem .7rem;border-radius:999px;border:1px solid rgba(212,180,90,.4);background:rgba(30,125,94,.35);color:inherit;font-weight:700;font-size:.78rem;cursor:pointer">Mark practice on device</button>' +
      "</div>" +
      '<p id="cu-callig-bridge-note" style="margin:0;font-size:.74rem;opacity:.8">Pad stays on Campus. Brushes, voice, scoring, and full path live in Craft.</p>';

    /* Insert after station nav or before h1 */
    var h1 = main.querySelector(".lab-h1");
    if (h1 && h1.parentNode) {
      h1.parentNode.insertBefore(panel, h1);
    } else {
      main.insertBefore(panel, main.firstChild);
    }

    var sel = $("cu-callig-level");
    if (sel) {
      sel.addEventListener("change", function () {
        paintLevel(sel.value);
      });
      paintLevel(sel.value);
    }
    var mk = $("cu-callig-mark");
    if (mk) {
      mk.addEventListener("click", function () {
        var letter = "ا";
        try {
          var gtxt = ($("callig-guide") || {}).textContent || "";
          var m = /Tracing:\s*(\S+)/.exec(gtxt);
          if (m) letter = m[1];
        } catch (e) {}
        journal({ letter: letter, level: (sel && sel.value) || cur, note: "mark" });
        markSeqSoft();
        mk.textContent = "Saved · " + letter;
        setTimeout(function () { mk.textContent = "Mark practice on device"; }, 1800);
      });
    }

    /* Hook existing save to also journal */
    var saveBtn = $("callig-save");
    if (saveBtn && !saveBtn.__bridgeHook) {
      saveBtn.__bridgeHook = true;
      saveBtn.addEventListener("click", function () {
        journal({ note: "pad-save", level: (sel && sel.value) || cur });
        markSeqSoft();
      });
    }
  }

  function boot() {
    injectPanel();
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();

  g.ClarityCampusCalligraphyBridge = {
    levels: LEVELS,
    paintLevel: paintLevel,
    version: "20261226F"
  };
})(typeof window !== "undefined" ? window : this, document);
