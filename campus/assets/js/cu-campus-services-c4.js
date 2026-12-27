/*! cu-campus-services-c4.js · slim services rail · 20261226CAMPUS-C4C5
 * Collapses hall sprawl into one Services strip · educational only — not a fatwa
 */
(function (w, d) {
  "use strict";
  if (w.__CU_CAMPUS_SERVICES_C4__) return;
  w.__CU_CAMPUS_SERVICES_C4__ = "20261226CAMPUS-C4C5";

  var LINKS = [
    { href: "/campus/desk/", label: "Desk", primary: true },
    { href: "/campus/lab/", label: "Lab", primary: true },
    { href: "/campus/library/", label: "Library", primary: true },
    { href: "/campus/journey/", label: "Journey", primary: true },
    { href: "/campus/orientation/", label: "Orientation", primary: false },
    { href: "/campus/buddy/", label: "Buddy", primary: false },
    { href: "/campus/assignments/", label: "Assignments", primary: false },
    { href: "/campus/schedule/", label: "Schedule", primary: false },
    { href: "/campus/transcript/", label: "Transcript", primary: false },
    { href: "/campus/grading/", label: "Progress mirror", primary: false },
    { href: "/campus/charter/", label: "Charter", primary: false },
    { href: "/campus/vault/", label: "Vault pins", primary: false }
  ];

  function ensure() {
    if (d.getElementById("cu-c4-services")) return;
    var sec = d.createElement("section");
    sec.id = "cu-c4-services";
    sec.setAttribute("data-gov-section", "CAMPUS-C4-SERVICES");
    var rail = LINKS.map(function (L) {
      return '<a class="c4-chip' + (L.primary ? "" : " ghost") + '" href="' + L.href + '">' + L.label + "</a>";
    }).join("");
    sec.innerHTML =
      "<h2>Campus services</h2>" +
      '<p class="c4-note">Primary path: Desk → Lab → Review. Other halls stay one tap away — educational only, not a fatwa desk.</p>' +
      '<div class="c4-rail">' + rail + "</div>";
    var host =
      d.getElementById("cu-c3-loop-panel") ||
      d.getElementById("seq-continue-slot") ||
      d.querySelector("main") ||
      d.body;
    if (host && host.id === "cu-c3-loop-panel" && host.parentNode) {
      if (host.nextSibling) host.parentNode.insertBefore(sec, host.nextSibling);
      else host.parentNode.appendChild(sec);
    } else if (host && host.firstChild) {
      host.insertBefore(sec, host.firstChild);
    } else if (host) {
      host.appendChild(sec);
    }
  }

  function boot() { ensure(); setTimeout(ensure, 500); }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
})(window, document);
