/*! cu-campus-charter-chrome-load-v1 · ensures Charter-harmonized CSS on Campus
 * Additive · educational only — not a fatwa
 */
(function (d) {
  "use strict";
  if (d.getElementById("cu-campus-charter-chrome-v1")) return;
  var link = d.createElement("link");
  link.id = "cu-campus-charter-chrome-v1";
  link.rel = "stylesheet";
  link.href = "/campus/assets/css/cu-campus-charter-chrome-v1.css?v=20261231CAMPUS-CHROME1";
  (d.head || d.documentElement).appendChild(link);
})(document);
