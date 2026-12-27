/*! D7 Review theater. Aims only. Educational only — not a fatwa. */
(function (w, d) {
  "use strict";
  if (w.__CU_REVIEW_D7__) return;
  w.__CU_REVIEW_D7__ = true;
  function modList() {
    if (w.CU_SEQ_MODULES && w.CU_SEQ_MODULES.length) return w.CU_SEQ_MODULES;
    if (w.ClaritySeq && w.ClaritySeq.modules) return w.ClaritySeq.modules;
    return [];
  }
  function pick() {
    var mods = modList().filter(Boolean);
    if (!mods.length) return null;
    return mods[Math.floor(Math.random() * Math.min(mods.length, 12))];
  }
  function ensureHost() {
    var host = d.getElementById("cu-review-theater");
    if (host) return host;
    host = d.createElement("section");
    host.id = "cu-review-theater";
    host.className = "cu-review-theater";
    host.setAttribute("data-campus-section", "review-theater-d7");
    host.innerHTML = "<h2>Review theater</h2><p>Aims only · on-device · not a grade of īmān</p><div id=\"cu-flash-mount\"></div>";
    (d.querySelector("main") || d.body).appendChild(host);
    return host;
  }
  function render() {
    var m = pick();
    var mount = d.getElementById("cu-flash-mount");
    if (!mount) return;
    if (!m) { mount.innerHTML = "<p>Modules loading…</p>"; return; }
    var title = String(m.title || m.name || m.id || "Module").replace(/</g, "");
    var aim = String(m.aim || m.goal || m.summary || "Open Desk for full module text.").replace(/</g, "");
    mount.innerHTML =
      '<div class="cu-flash-card" id="cu-flash-card"><div class="cu-flash-inner">' +
      '<div class="cu-flash-face cu-flash-front"><strong>' + title + "</strong><p>Flip for aim</p></div>" +
      '<div class="cu-flash-face cu-flash-back"><strong>Aim</strong><p>' + aim + "</p></div></div></div>" +
      '<div class="cu-flash-actions"><button type="button" id="cu-flash-flip">Flip</button>' +
      '<button type="button" id="cu-flash-next">Next</button>' +
      '<a href="/campus/desk/" style="color:#f6e7b2">Open Desk</a></div>';
    d.getElementById("cu-flash-flip").onclick = function () {
      d.getElementById("cu-flash-card").classList.toggle("is-flipped");
    };
    d.getElementById("cu-flash-next").onclick = function () { render(); };
  }
  function boot() {
    var path = location.pathname || "";
    if (path.indexOf("/campus/desk") === -1 && path.replace(/\/$/, "") !== "/campus") return;
    ensureHost(); render(); setTimeout(render, 900);
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
})(window, document);
