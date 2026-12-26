/*! cu-lab-tajweed-bridge-v1.js · CAMPUS-PHASE-C-20261226
 * Bridges Campus Lab Tajweed → staged curriculum + Craft deep studio.
 * ADDITIVE — does not remove LMR, lab-av, verse-practice, or studio.js.
 * Educational practice helper — not a qāriʾ certificate or fatwa.
 * Governance: GOV-20261219-MASTER · Bismillāh
 */
(function (w, d) {
  "use strict";
  if (w.__CU_LAB_TJ_BRIDGE_V1__ === "20261226C") return;
  w.__CU_LAB_TJ_BRIDGE_V1__ = "20261226C";

  var PROG_KEY = "clarity_campus_tajweed_stage_v1";

  /* Staged ladder (pedagogy-aligned; content stays on-device educational) */
  var STAGES = [
    { id: "F1", level: "Foundation", title: "Arabic letters & sounds", hint: "Makhārij awareness — listen and repeat" },
    { id: "F2", level: "Foundation", title: "Short & long vowels", hint: "Fatḥah, kasrah, ḍammah · madd letters" },
    { id: "F3", level: "Foundation", title: "Tanwīn · sukūn · shaddah", hint: "Basic marks before full rules" },
    { id: "I1", level: "Intermediate", title: "Istiʿādhah & basmalah", hint: "Open verse practice 1:1 path" },
    { id: "I2", level: "Intermediate", title: "Madd types", hint: "Use rule chips · 1:7 example" },
    { id: "I3", level: "Intermediate", title: "Nūn / mīm sākinah", hint: "Iẓhār · idghām · iqlāb · ikhfāʾ (study)" },
    { id: "A1", level: "Advanced", title: "Qalqalah · tafkhīm / tarqīq", hint: "112:1 path · focused listen" },
    { id: "A2", level: "Advanced", title: "Waqf & joining", hint: "Stop signs · flow between āyāt" },
    { id: "A3", level: "Advanced", title: "Integrated practice", hint: "Full LMR loop · optional Craft deep studio" }
  ];

  function loadProg() {
    try {
      var o = JSON.parse(localStorage.getItem(PROG_KEY) || "null");
      if (o && typeof o === "object") return o;
    } catch (e) {}
    return { version: 1, completed: {}, current: "F1" };
  }
  function saveProg(p) {
    try { localStorage.setItem(PROG_KEY, JSON.stringify(p)); } catch (e) {}
  }

  function record(verb, id) {
    try {
      if (w.ClarityCampusKernel && w.ClarityCampusKernel.record) {
        w.ClarityCampusKernel.record(verb, "tajweed:" + id, { completion: verb === "completed" });
      }
    } catch (e) {}
    try {
      if (w.ClarityCampusSpace && w.ClarityCampusSpace.setMicroStep) {
        if (verb === "practiced") w.ClarityCampusSpace.setMicroStep("practice.m1", "practice", true);
      }
    } catch (e2) {}
  }

  function ensureCss() {
    if (d.getElementById("cu-tj-bridge-css")) return;
    var s = d.createElement("style");
    s.id = "cu-tj-bridge-css";
    s.textContent =
      "#cu-tj-bridge{margin:0 0 1rem;padding:0.75rem 0.85rem;border-radius:14px;border:1px solid rgba(212,180,90,0.35);" +
      "background:linear-gradient(165deg,rgba(15,76,58,0.28),rgba(0,0,0,0.12))}" +
      "#cu-tj-bridge h2{margin:0 0 0.35rem;font-size:1rem;color:#d4b45a}" +
      "#cu-tj-bridge .sub{font-size:0.75rem;opacity:0.85;margin:0 0 0.55rem;line-height:1.4}" +
      "#cu-tj-bridge .stages{display:flex;flex-direction:column;gap:0.35rem}" +
      "#cu-tj-bridge .stg{display:flex;flex-wrap:wrap;align-items:center;gap:0.35rem;padding:0.4rem 0.5rem;" +
      "border-radius:10px;border:1px solid rgba(212,180,90,0.22);background:rgba(0,0,0,0.18);font-size:0.8rem}" +
      "#cu-tj-bridge .stg.is-done{border-color:rgba(30,125,94,0.55)}" +
      "#cu-tj-bridge .stg.is-current{border-color:#d4b45a;box-shadow:0 0 0 1px rgba(212,180,90,0.25)}" +
      "#cu-tj-bridge .lvl{font-size:0.65rem;letter-spacing:0.04em;text-transform:uppercase;color:#c9a227;min-width:5.5rem}" +
      "#cu-tj-bridge button,#cu-tj-bridge a.btn{font-size:0.72rem;font-weight:700;padding:0.25rem 0.55rem;border-radius:999px;" +
      "border:1px solid rgba(212,180,90,0.4);background:rgba(30,125,94,0.35);color:inherit;cursor:pointer;text-decoration:none;display:inline-block}" +
      "#cu-tj-bridge a.deep{background:rgba(201,162,39,0.2)}";
    d.head.appendChild(s);
  }

  function render() {
    ensureCss();
    var host = d.getElementById("cu-tj-bridge");
    if (!host) {
      host = d.createElement("section");
      host.id = "cu-tj-bridge";
      host.setAttribute("data-build-seal", "CAMPUS-PHASE-C-20261226");
      host.setAttribute("aria-label", "Tajweed learning stages");
      var main = d.querySelector("main.lab-main") || d.querySelector("main");
      if (!main) return;
      var h1 = main.querySelector("h1");
      if (h1 && h1.nextSibling) main.insertBefore(host, h1.nextSibling.nextSibling || h1.nextSibling);
      else main.insertBefore(host, main.firstChild);
    }
    var prog = loadProg();
    var html =
      "<h2>Staged path · Campus ↔ Craft</h2>" +
      "<p class=\"sub\">Mark stages as you practice below (LMR stays the engine). Deep atelier opens Craft without leaving Campus empty. Educational only — not certification.</p>" +
      "<div class=\"stages\">";
    STAGES.forEach(function (st) {
      var done = !!prog.completed[st.id];
      var cur = prog.current === st.id;
      html +=
        "<div class=\"stg" + (done ? " is-done" : "") + (cur ? " is-current" : "") + "\" data-id=\"" + st.id + "\">" +
        "<span class=\"lvl\">" + st.level + "</span>" +
        "<strong>" + st.title + "</strong>" +
        "<span style=\"opacity:0.75;font-size:0.72rem\">" + st.hint + "</span>" +
        "<button type=\"button\" data-act=\"current\" data-id=\"" + st.id + "\">Focus</button>" +
        "<button type=\"button\" data-act=\"done\" data-id=\"" + st.id + "\">" + (done ? "✓ Done" : "Mark done") + "</button>" +
        "</div>";
    });
    html +=
      "</div><div style=\"margin-top:0.55rem;display:flex;flex-wrap:wrap;gap:0.35rem\">" +
      "<a class=\"btn deep\" href=\"/craft/tajweed/\">Open Craft Tajweed (deep studio)</a>" +
      "<a class=\"btn\" href=\"/campus/lab/\">All labs</a>" +
      "<a class=\"btn\" href=\"/campus/grading/\">Progress mirror</a>" +
      "</div>";
    host.innerHTML = html;
  }

  function onClick(e) {
    var btn = e.target && e.target.closest && e.target.closest("button[data-act]");
    if (!btn) return;
    var id = btn.getAttribute("data-id");
    var act = btn.getAttribute("data-act");
    var prog = loadProg();
    if (act === "current") {
      prog.current = id;
      record("experienced", id);
    } else if (act === "done") {
      prog.completed[id] = true;
      prog.current = id;
      record("completed", id);
      record("practiced", id);
    }
    saveProg(prog);
    render();
  }

  function boot() {
    if (!d.querySelector("main.lab-main") && !/\/campus\/lab\/tajweed/.test(location.pathname || "")) {
      /* still try if path matches */
    }
    render();
    d.addEventListener("click", onClick);
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  if (typeof setTimeout === "function") setTimeout(boot, 500);

  w.ClarityCampusTajweedBridge = {
    seal: "CAMPUS-PHASE-C-20261226",
    stages: STAGES,
    loadProg: loadProg,
    educationalOnly: true,
    notAFatwa: true
  };
})(window, document);
