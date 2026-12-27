/*! cu-campus-micro-v1 · Phase B2
 * Light micro-learning: exit ticket (1 retrieval prompt) + 1–2–7 return after mark-complete
 * Hooks [data-mark-complete], .mark-complete, CuSeq mark buttons — additive
 * Educational only — not a grade of īmān
 */
(function (g, d) {
  "use strict";
  if (g.__CU_CAMPUS_MICRO_V1__) return;
  g.__CU_CAMPUS_MICRO_V1__ = true;

  var TKEY = "clarity.campus.micro.tickets.v1";
  var PROMPTS = [
    "In one line: what must you take from this unit into practice?",
    "Name one evidence or source link you will keep.",
    "What will you do differently in the next 24 hours?",
    "Where might you need a local teacher before acting?",
    "Who benefits if you apply this with adab?"
  ];

  function loadT() {
    try { return JSON.parse(localStorage.getItem(TKEY) || "[]"); } catch (e) { return []; }
  }
  function saveT(a) {
    try { localStorage.setItem(TKEY, JSON.stringify(a.slice(0, 30))); } catch (e) {}
  }
  function promptFor() {
    return PROMPTS[Math.floor(Date.now() / 86400000) % PROMPTS.length];
  }
  function scheduleReturns(moduleId) {
    try {
      if (g.ClarityCampusSpace && typeof g.ClarityCampusSpace.schedule === "function") {
        g.ClarityCampusSpace.schedule(moduleId || "micro.unit", 1);
        g.ClarityCampusSpace.schedule(moduleId || "micro.unit", 2);
        g.ClarityCampusSpace.schedule(moduleId || "micro.unit", 7);
      }
    } catch (e) {}
    try {
      var st = JSON.parse(localStorage.getItem("cu_lrs_statements") || "[]");
      st.push({ actor: "local", verb: "completed", object: moduleId || "micro.unit", timestamp: Date.now(), micro: true });
      localStorage.setItem("cu_lrs_statements", JSON.stringify(st));
    } catch (e2) {}
  }
  function openTicket(moduleId, after) {
    if (d.getElementById("cu-micro-ticket")) return;
    var wrap = d.createElement("div");
    wrap.id = "cu-micro-ticket";
    wrap.setAttribute("role", "dialog");
    wrap.style.cssText =
      "position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.55);padding:1rem";
    var q = promptFor();
    wrap.innerHTML =
      '<div style="max-width:22rem;width:100%;padding:1.1rem 1.15rem;border-radius:16px;border:1px solid rgba(212,180,90,.4);background:#0e1a16;color:#e8f0ea">' +
      '<p style="margin:0;font-size:.65rem;letter-spacing:.08em;color:#d4b45a">EXIT TICKET · 5–8 MIN UNIT</p>' +
      '<p style="margin:.45rem 0 0;font-size:.92rem;line-height:1.45">' +
      q +
      "</p>" +
      '<textarea id="cu-micro-ans" rows="3" style="width:100%;margin-top:.65rem;border-radius:10px;border:1px solid rgba(212,180,90,.3);background:rgba(0,0,0,.35);color:inherit;padding:.5rem;box-sizing:border-box"></textarea>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.35rem;margin-top:.65rem">' +
      '<button type="button" id="cu-micro-save" style="font-weight:700;font-size:.78rem;padding:.35rem .75rem;border-radius:999px;border:1px solid rgba(212,180,90,.45);background:rgba(30,125,94,.4);color:inherit;cursor:pointer">Save · schedule 1–2–7</button>' +
      '<button type="button" id="cu-micro-skip" style="font-weight:700;font-size:.78rem;padding:.35rem .75rem;border-radius:999px;border:1px solid rgba(212,180,90,.25);background:rgba(0,0,0,.25);color:inherit;cursor:pointer">Skip</button>' +
      "</div>" +
      '<p style="margin:.5rem 0 0;font-size:.65rem;opacity:.75">On-device only. Not a grade of īmān.</p></div>';
    d.body.appendChild(wrap);
    function close() {
      wrap.remove();
      if (typeof after === "function") after();
    }
    d.getElementById("cu-micro-save").onclick = function () {
      var ans = (d.getElementById("cu-micro-ans") || {}).value || "";
      var rows = loadT();
      rows.unshift({ t: Date.now(), moduleId: moduleId || "", q: q, a: ans.slice(0, 500) });
      saveT(rows);
      scheduleReturns(moduleId);
      close();
    };
    d.getElementById("cu-micro-skip").onclick = function () {
      scheduleReturns(moduleId);
      close();
    };
  }
  function wire() {
    d.addEventListener(
      "click",
      function (e) {
        var btn = e.target.closest("[data-mark-complete], .mark-complete, button");
        if (!btn) return;
        var label = (btn.textContent || "").toLowerCase();
        var isMark =
          btn.hasAttribute("data-mark-complete") ||
          btn.classList.contains("mark-complete") ||
          /mark complete|mark done|✓ complete/.test(label);
        if (!isMark) return;
        var mod = btn.getAttribute("data-module") || btn.getAttribute("data-id") || "";
        /* defer so CuSeq can run first */
        setTimeout(function () {
          openTicket(mod);
        }, 180);
      },
      true
    );
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", wire);
  else wire();
  g.ClarityCampusMicro = { openTicket: openTicket, version: "20261226B2" };
})(typeof window !== "undefined" ? window : this, document);
