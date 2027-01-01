/*! companion-action-hereafter-path.js · COMPANION-ACTION-MOUNT-GREEN-20261231 · HEP6
 * Educational panel organizer — not a fatwa · not a grade of īmān
 */
(function (w, d) {
  "use strict";
  function showTab(name) {
    var r = d.getElementById("action-hereafter-path-desk");
    if (!r) return;
    r.querySelectorAll("[data-hep-tab]").forEach(function (b) {
      b.classList.toggle("is-on", b.getAttribute("data-hep-tab") === name);
    });
    r.querySelectorAll("[data-hep-panel]").forEach(function (p) {
      var on = p.getAttribute("data-hep-panel") === name;
      p.classList.toggle("is-on", on);
      if (on) { p.removeAttribute("hidden"); p.hidden = false; }
      else { p.setAttribute("hidden", ""); p.hidden = true; }
    });
  }
  function wire() {
    var r = d.getElementById("action-hereafter-path-desk");
    if (!r || r.getAttribute("data-hep-wired") === "1") return;
    r.addEventListener("click", function (e) {
      var b = e.target.closest("[data-hep-tab]");
      if (!b || !r.contains(b)) return;
      e.preventDefault();
      showTab(b.getAttribute("data-hep-tab"));
    });
    r.setAttribute("data-hep-wired", "1");
    var first = r.querySelector("[data-hep-tab]");
    showTab(first ? first.getAttribute("data-hep-tab") : "message");
  }
  w.ClarityHereafterPath = {
    showTab: showTab,
    boot: wire,
    seal: "HEP6-COMPANION-ACTION-MOUNT-GREEN-20261231"
  };
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", wire);
  else wire();
})(window, document);
