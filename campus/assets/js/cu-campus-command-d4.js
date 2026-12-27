/*! D4 Command Strip. Educational only — not a fatwa. */
(function (w, d) {
  "use strict";
  if (w.__CU_COMMAND_D4__) return;
  w.__CU_COMMAND_D4__ = true;
  function modules() {
    if (w.CU_SEQ_MODULES && w.CU_SEQ_MODULES.length) return w.CU_SEQ_MODULES;
    if (w.ClaritySeq && w.ClaritySeq.modules) return w.ClaritySeq.modules;
    return [];
  }
  function progress() {
    try {
      var raw = localStorage.getItem("cu_uni_seq_v1") || localStorage.getItem("cu_seq_progress_v1");
      return raw ? JSON.parse(raw) : {};
    } catch (e) { return {}; }
  }
  function currentTitle() {
    var mods = modules();
    var p = progress();
    var idx = typeof p.currentIndex === "number" ? p.currentIndex : (p.index || 0);
    var m = mods[idx] || mods[0];
    return (m && (m.title || m.name || m.id)) || "Campus path";
  }
  function mount() {
    if (d.getElementById("cu-command-strip")) return;
    var bar = d.createElement("div");
    bar.id = "cu-command-strip";
    bar.className = "cu-command-strip";
    bar.setAttribute("role", "navigation");
    bar.setAttribute("aria-label", "Campus learning loop");
    bar.innerHTML =
      '<div class="cu-cmd-meta"><strong>Loop</strong> · ' + String(currentTitle()).replace(/</g, "") + "</div>" +
      '<div class="cu-cmd-actions">' +
      '<a href="/campus/desk/">Learn</a>' +
      '<a href="/campus/lab/">Practice</a>' +
      '<a href="/campus/desk/#cu-space-review">Review</a>' +
      '<a href="/campus/">Hall</a></div>';
    d.body.insertBefore(bar, d.body.firstChild);
    d.documentElement.setAttribute("data-campus-command", "D4");
  }
  function boot() { mount(); setTimeout(mount, 500); setTimeout(mount, 1500); }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
})(window, document);
