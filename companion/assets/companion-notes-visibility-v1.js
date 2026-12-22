/*! companion-notes-visibility-v1 · P3 · Notes tab visibility §3A
 * Ensures canvas/min-height, reveals primary studio hosts, links to /craft/.
 * Does not delete enrichment. Educational only — not a fatwa.
 */
(function (w, d) {
  "use strict";
  if (w.__CM_NOTES_VIS_V1__) return;
  w.__CM_NOTES_VIS_V1__ = true;

  function ensureMin(el, minH) {
    if (!el) return;
    try {
      el.style.minHeight = minH;
      el.style.maxWidth = "100%";
      if (el.tagName === "CANVAS") {
        el.style.width = "100%";
        el.style.height = "auto";
        el.style.display = "block";
      }
    } catch (e) {}
  }

  function reveal(sel) {
    d.querySelectorAll(sel).forEach(function (el) {
      if (el.getAttribute("data-gov-hide") === "intentional") return;
      var st = w.getComputedStyle(el);
      if (st.display === "none" && el.matches("canvas, .craft-studio-host, #mr-root, #meme-root, [data-studio]")) {
        el.style.display = "block";
        el.setAttribute("data-vis-restored", "1");
      }
      ensureMin(el, "12rem");
    });
  }

  function craftBridge() {
    if (d.getElementById("cm-craft-bridge")) return;
    var host = d.querySelector("main, .notes-root, [data-cs-tab='notes'], body");
    if (!host) return;
    var p = d.createElement("p");
    p.id = "cm-craft-bridge";
    p.setAttribute("data-gov", "craft-bridge");
    p.style.cssText = "margin:1rem 0;padding:.75rem 1rem;border:1px solid rgba(212,180,90,.35);border-radius:12px;font-size:.85rem";
    p.innerHTML = 'Full Craft atelier (self-contained): <a href="/craft/">Open Craft room</a> · tools here stay available · educational only — not a fatwa.';
    host.insertBefore(p, host.firstChild);
  }

  function boot() {
    reveal("canvas, .craft-studio-host, #mr-root, #meme-root, [data-studio], .meme-stage");
    d.querySelectorAll("canvas").forEach(function (c) { ensureMin(c, "12rem"); });
    craftBridge();
    d.documentElement.setAttribute("data-notes-vis", "v1");
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  w.addEventListener("load", function () { setTimeout(boot, 400); });
})(window, document);
