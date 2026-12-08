/*! companion-notes-directory-v1 · DIR2
 * Prefer inline script in Notes tab body. This file is a safety net if head loads.
 * IP-first, GPS fallback. Educational only — not a fatwa.
 */
(function(w,d){
  "use strict";
  if(w.__NOTES_DIR_INLINE_V2__ || w.__COMPANION_NOTES_DIRECTORY_V1__) return;
  w.__COMPANION_NOTES_DIRECTORY_V1__="20261208DIR2";
  function boot(){
    if(!d.getElementById("notes-local-directory")) return;
    /* load inline behaviour by dispatching mount */
    try{ d.dispatchEvent(new CustomEvent("clarity:tab-mounted",{detail:{tab:"notes"}})); }catch(e){}
  }
  d.addEventListener("clarity:tab-mounted", function(ev){
    var t=(ev&&ev.detail&&ev.detail.tab)||"";
    if(t&&t!=="notes") return;
  });
  setTimeout(boot,100);
})(window,document);
