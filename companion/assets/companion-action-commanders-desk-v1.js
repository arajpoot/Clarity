/*! companion-action-commanders-desk-v1 · ACTION-COMMANDERS-DESK-GREEN-20261228
 * §M2 shell-loaded · Action · Commanders of Trust desk
 * Educational history & ethics only — not a fatwa · not military advice · not a call to violence
 */
(function (w, d) {
  "use strict";
  if (w.__CLARITY_COMMANDERS_DESK_ENGINE__) return;
  w.__CLARITY_COMMANDERS_DESK_ENGINE__ = true;

  function wire(root) {
    if (!root || root.getAttribute("data-cd-wired") === "1") return true;
    var nav = root.querySelector(".cd-nav");
    var panels = root.querySelectorAll(".cd-panel");
    if (!nav || !panels.length) return false;
    function show(id) {
      panels.forEach(function (p) {
        var on = p.getAttribute("data-cd-panel") === id;
        p.classList.toggle("is-open", on);
        if (on) p.removeAttribute("hidden"); else p.setAttribute("hidden", "");
      });
      nav.querySelectorAll("button[data-cd-tab]").forEach(function (b) {
        var on = b.getAttribute("data-cd-tab") === id;
        b.setAttribute("aria-selected", on ? "true" : "false");
        b.classList.toggle("is-on", on);
      });
    }
    nav.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-cd-tab]");
      if (!b || !nav.contains(b)) return;
      e.preventDefault(); e.stopPropagation();
      show(b.getAttribute("data-cd-tab"));
    });
    root.setAttribute("data-cd-wired", "1");
    show("message");
    return true;
  }

  function tryWire() {
    var root = d.getElementById("action-commanders-desk");
    if (root) wire(root);
  }

  d.addEventListener("click", function (e) {
    var b = e.target.closest("#action-commanders-desk button[data-cd-tab]");
    if (!b) return;
    var root = d.getElementById("action-commanders-desk");
    if (!root) return;
    if (root.getAttribute("data-cd-wired") !== "1") wire(root);
    var id = b.getAttribute("data-cd-tab");
    if (!id) return;
    e.preventDefault(); e.stopPropagation();
    root.querySelectorAll(".cd-panel").forEach(function (p) {
      var on = p.getAttribute("data-cd-panel") === id;
      p.classList.toggle("is-open", on);
      if (on) p.removeAttribute("hidden"); else p.setAttribute("hidden", "");
    });
    root.querySelectorAll(".cd-nav button[data-cd-tab]").forEach(function (btn) {
      var on = btn.getAttribute("data-cd-tab") === id;
      btn.setAttribute("aria-selected", on ? "true" : "false");
      btn.classList.toggle("is-on", on);
    });
  }, true);

  d.addEventListener("clarity:tab-mounted", function () {
    tryWire(); setTimeout(tryWire, 50); setTimeout(tryWire, 300);
  });
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", tryWire);
  else tryWire();
  w.addEventListener("load", function () { setTimeout(tryWire, 100); });
  function watchMount() {
    var m = d.getElementById("cs-mount") || d.querySelector("[data-cs-mount]");
    if (!m || m.getAttribute("data-cd-mo") === "1") return;
    m.setAttribute("data-cd-mo", "1");
    try { new MutationObserver(function () { tryWire(); }).observe(m, { childList: true, subtree: true }); } catch (e) {}
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", watchMount);
  else watchMount();
  setTimeout(watchMount, 500);
})(window, document);
