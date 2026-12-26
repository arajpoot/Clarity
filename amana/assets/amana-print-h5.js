/*! amana-print-h5 · educational only — not a fatwa · not a will
 * Heirs: print-friendly snapshot of on-page list when present
 * Tree: window.print of current view only (no UFT dual load)
 */
(function (w) {
  "use strict";
  if (w.__AMANA_PRINT_H5__) return;
  w.__AMANA_PRINT_H5__ = true;
  var path = location.pathname || "";
  var isHeirs = /\/amana\/heirs\/?/.test(path);
  var isTree = /\/amana\/tree\/?/.test(path);
  if (!isHeirs && !isTree) return;

  function paintHeirs() {
    if (document.getElementById("amana-print-h5-heirs")) return;
    var main = document.querySelector("main") || document.body;
    var sec = document.createElement("section");
    sec.id = "amana-print-h5-heirs";
    sec.setAttribute("data-gov-section", "AMANA-H5-PRINT-HEIRS");
    sec.style.cssText = "max-width:min(72rem,100%);margin:0.65rem auto 1rem;padding:0.85rem 1rem;border-radius:16px;border:1.5px solid rgba(212,180,90,.42);background:linear-gradient(165deg,rgba(11,26,18,.98),rgba(5,12,9,.99));color:#e8f0ea;font-family:Georgia,serif;box-sizing:border-box";
    sec.innerHTML = [
      '<strong style="color:#f6e7b2;font-family:Cormorant Garamond,Georgia,serif">Heirs · print snapshot</strong>',
      '<p style="margin:0.35rem 0 0.55rem;font-size:0.84rem;color:#c5d0c9;line-height:1.45">Print this chamber for study notes. Not a legal schedule. Educational only — <strong>not a fatwa</strong> · not a will.</p>',
      '<button type="button" id="amana-h5-print-heirs" style="padding:0.4rem 0.9rem;border-radius:999px;border:1px solid rgba(212,180,90,.55);background:rgba(30,125,94,.35);color:#fff8e7;font-family:Georgia,serif;cursor:pointer;font-size:0.82rem">Print / save PDF</button>'
    ].join("");
    main.appendChild(sec);
    var btn = document.getElementById("amana-h5-print-heirs");
    if (btn) btn.onclick = function () { try { w.print(); } catch (e) {} };
  }

  function paintTree() {
    if (document.getElementById("amana-print-h5-tree")) return;
    var main = document.querySelector("main") || document.body;
    var sec = document.createElement("section");
    sec.id = "amana-print-h5-tree";
    sec.setAttribute("data-gov-section", "AMANA-H5-PRINT-TREE");
    sec.style.cssText = "max-width:min(72rem,100%);margin:0.65rem auto 1rem;padding:0.85rem 1rem;border-radius:16px;border:1.5px solid rgba(212,180,90,.42);background:linear-gradient(165deg,rgba(11,26,18,.98),rgba(5,12,9,.99));color:#e8f0ea;font-family:Georgia,serif;box-sizing:border-box";
    sec.innerHTML = [
      '<strong style="color:#f6e7b2;font-family:Cormorant Garamond,Georgia,serif">Tree · print view</strong>',
      '<p style="margin:0.35rem 0 0.55rem;font-size:0.84rem;color:#c5d0c9;line-height:1.45">Print the current browser view for study. Runtime stays flip + fortify-v4 + housekeep-v6. Educational only — not a fatwa.</p>',
      '<button type="button" id="amana-h5-print-tree" style="padding:0.4rem 0.9rem;border-radius:999px;border:1px solid rgba(212,180,90,.55);background:rgba(30,125,94,.35);color:#fff8e7;font-family:Georgia,serif;cursor:pointer;font-size:0.82rem">Print / save PDF</button>'
    ].join("");
    main.appendChild(sec);
    var btn = document.getElementById("amana-h5-print-tree");
    if (btn) btn.onclick = function () { try { w.print(); } catch (e) {} };
  }

  function boot() {
    if (isHeirs) paintHeirs();
    if (isTree) paintTree();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})(window);
