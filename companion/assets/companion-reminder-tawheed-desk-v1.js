/*! companion-reminder-tawheed-desk-v1 · TAWHEED-SHELL-WIRE-GREEN-20261228
 * Shell-safe Tawḥīd desk tabs.
 * Why: companion mounts Reminder via innerHTML — <script> in tab HTML does not run.
 * Listens for clarity:tab-mounted + MutationObserver on #cs-mount.
 * Educational only — not a fatwa.
 */
(function (w, d) {
  "use strict";
  if (w.__CLARITY_TAWHEED_DESK_ENGINE__) return;
  w.__CLARITY_TAWHEED_DESK_ENGINE__ = true;

  function wire(root) {
    if (!root || root.getAttribute("data-td-wired") === "1") return true;
    var nav = root.querySelector(".td-nav");
    var panels = root.querySelectorAll(".td-panel");
    if (!nav || !panels.length) return false;

    function show(id) {
      panels.forEach(function (p) {
        var on = p.getAttribute("data-td-panel") === id;
        p.classList.toggle("is-open", on);
        if (on) p.removeAttribute("hidden");
        else p.setAttribute("hidden", "");
      });
      nav.querySelectorAll("button[data-td-tab]").forEach(function (b) {
        var on = b.getAttribute("data-td-tab") === id;
        b.setAttribute("aria-selected", on ? "true" : "false");
        b.classList.toggle("is-on", on);
      });
    }

    // Direct nav binding
    nav.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-td-tab]");
      if (!b || !nav.contains(b)) return;
      e.preventDefault();
      e.stopPropagation();
      show(b.getAttribute("data-td-tab"));
    });

    root.setAttribute("data-td-wired", "1");
    show("message");
    return true;
  }

  function tryWire() {
    var root = d.getElementById("rp-tawheed-desk");
    if (root) wire(root);
  }

  // Document delegation backup (survives re-mount)
  d.addEventListener("click", function (e) {
    var b = e.target.closest("#rp-tawheed-desk button[data-td-tab]");
    if (!b) return;
    var root = d.getElementById("rp-tawheed-desk");
    if (!root) return;
    if (root.getAttribute("data-td-wired") !== "1") wire(root);
    var id = b.getAttribute("data-td-tab");
    if (!id) return;
    e.preventDefault();
    e.stopPropagation();
    root.querySelectorAll(".td-panel").forEach(function (p) {
      var on = p.getAttribute("data-td-panel") === id;
      p.classList.toggle("is-open", on);
      if (on) p.removeAttribute("hidden");
      else p.setAttribute("hidden", "");
    });
    root.querySelectorAll(".td-nav button[data-td-tab]").forEach(function (btn) {
      var on = btn.getAttribute("data-td-tab") === id;
      btn.setAttribute("aria-selected", on ? "true" : "false");
      btn.classList.toggle("is-on", on);
    });
  }, true);

  d.addEventListener("clarity:tab-mounted", function (ev) {
    tryWire();
    setTimeout(tryWire, 50);
    setTimeout(tryWire, 300);
  });

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", tryWire);
  else tryWire();
  w.addEventListener("load", function () { setTimeout(tryWire, 100); });

  // Watch shell mount node for Reminder inject
  function watchMount() {
    var m = d.getElementById("cs-mount") || d.querySelector("[data-cs-mount]");
    if (!m || m.getAttribute("data-td-mo") === "1") return;
    m.setAttribute("data-td-mo", "1");
    try {
      var mo = new MutationObserver(function () { tryWire(); });
      mo.observe(m, { childList: true, subtree: true });
    } catch (e) {}
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", watchMount);
  else watchMount();
  setTimeout(watchMount, 500);
})(window, document);
