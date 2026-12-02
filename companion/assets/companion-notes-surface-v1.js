/*! companion-notes-surface-v1 · Notes empty-state recovery (safe)
 * Never auto-call notesRestoreSeed (that can confirm-replace the vault).
 * Soft empty copy only · optional non-destructive refresh hooks.
 * Companion Notes only · educational only
 */
(function (w, d) {
  "use strict";
  if (w.__COMPANION_NOTES_SURFACE_V1__) return;
  w.__COMPANION_NOTES_SURFACE_V1__ = "20261201R2";

  function softEmpty() {
    var list = d.getElementById("notes-list");
    if (!list) return;
    var hasKids = list.children && list.children.length > 0;
    var text = (list.textContent || "").trim();
    if (hasKids || text) return;
    list.innerHTML =
      '<p class="lead" style="opacity:.85;padding:.5rem 0">Notes vault is empty on this device. Use <strong>＋ New</strong> to write, or <strong>↺ Seed</strong> only if you want the starter samples (that replaces current notes).</p>' +
      '<p class="disc" style="opacity:.75">On this device only · Educational only — not a fatwa.</p>';
  }

  function onNotes() {
    /* Non-destructive refresh only */
    try {
      if (typeof w.__notesUnfreezeRefresh === "function") w.__notesUnfreezeRefresh();
    } catch (e) {}
    try {
      if (typeof w.notesRenderList === "function") w.notesRenderList();
    } catch (e2) {}
    try {
      if (typeof w.renderList === "function") w.renderList();
    } catch (e3) {}
    softEmpty();
  }

  d.addEventListener("clarity:tab-mounted", function (ev) {
    var t = "";
    try { t = String((ev.detail && ev.detail.tab) || ""); } catch (e) {}
    if (t === "notes" || !t) setTimeout(onNotes, 80);
  });
})(window, document);
