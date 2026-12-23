/*! companion-action-hereafter-path.js · HEP5 */
(function (w, d) {
  "use strict";
  if (w.ClarityHereafterPath && w.ClarityHereafterPath.seal && String(w.ClarityHereafterPath.seal).indexOf("HEP5") === 0) {
    try { w.ClarityHereafterPath.boot(); } catch (e) {}
    return;
  }
  w.ClarityHereafterPath = w.ClarityHereafterPath || {
    showTab: function (name) {
      var r = d.getElementById("action-hereafter-path-desk"); if (!r) return;
      r.querySelectorAll("[data-hep-tab]").forEach(function (b) {
        b.classList.toggle("is-on", b.getAttribute("data-hep-tab") === name);
      });
      r.querySelectorAll("[data-hep-panel]").forEach(function (p) {
        var on = p.getAttribute("data-hep-panel") === name;
        p.classList.toggle("is-on", on);
        if (on) { p.removeAttribute("hidden"); p.hidden = false; p.style.setProperty("display", "block", "important"); }
        else { p.setAttribute("hidden", ""); p.hidden = true; p.style.setProperty("display", "none", "important"); }
      });
    },
    boot: function () {},
    seal: "HEP5-20261222HEP5"
  };
})(window, document);
