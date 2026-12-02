/*! companion-notes-surface-v1 · Notes empty-card recovery
 * Ensure vault list/editor hydrate after mount · call notes-fix refresh
 * Companion Notes only
 */
(function (w, d) {
  "use strict";
  if (w.__COMPANION_NOTES_SURFACE_V1__) return;
  w.__COMPANION_NOTES_SURFACE_V1__ = "20261201R1";

  function onNotes() {
    try {
      if (typeof w.__notesUnfreezeRefresh === "function") w.__notesUnfreezeRefresh();
    } catch (e) {}
    try {
      if (typeof w.notesRestoreSeed === "function") {
        var list = d.getElementById("notes-list");
        if (list && (!list.children || list.children.length === 0) && !list.textContent.trim()) {
          w.notesRestoreSeed();
        }
      }
    } catch (e2) {}
    /* soft empty state */
    var empty = d.getElementById("notes-editor-empty");
    var list = d.getElementById("notes-list");
    if (list && !list.innerHTML.trim()) {
      list.innerHTML = '<p class="lead" style="opacity:.8">Notes vault · press ＋ New to begin. On this device only. Educational only — not a fatwa.</p>';
    }
    if (empty && empty.style.display === "none") {
      /* ok */
    }
  }

  d.addEventListener("clarity:tab-mounted", function (ev) {
    var t = "";
    try { t = String((ev.detail && ev.detail.tab) || ""); } catch (e) {}
    if (!t || t === "notes") setTimeout(onNotes, 60);
  });
})(window, document);
