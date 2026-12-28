/*! companion-reminder-tawheed-desk-v1 · REMINDER-TAWHEED-DESK-GREEN-20261228
 * Tabbed Tawḥīd desk on Reminder · educational only — not a fatwa.
 */
(function () {
  "use strict";
  var root = document.getElementById("rp-tawheed-desk");
  if (!root || root.getAttribute("data-td-wired") === "1") return;
  root.setAttribute("data-td-wired", "1");
  var nav = root.querySelector(".td-nav");
  var panels = root.querySelectorAll(".td-panel");
  if (!nav) return;
  function show(id) {
    panels.forEach(function (p) {
      var on = p.getAttribute("data-td-panel") === id;
      p.classList.toggle("is-open", on);
      if (on) p.removeAttribute("hidden"); else p.setAttribute("hidden", "");
    });
    nav.querySelectorAll("button[data-td-tab]").forEach(function (b) {
      var on = b.getAttribute("data-td-tab") === id;
      b.setAttribute("aria-selected", on ? "true" : "false");
      b.classList.toggle("is-on", on);
    });
  }
  nav.addEventListener("click", function (e) {
    var b = e.target.closest("button[data-td-tab]");
    if (!b || !nav.contains(b)) return;
    e.preventDefault();
    show(b.getAttribute("data-td-tab"));
  });
  show("message");
})();
