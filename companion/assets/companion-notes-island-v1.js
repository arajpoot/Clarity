/*! companion-notes-island-v1 · SOS isolation
 * Safe Notes boot inside #cs-mount — no HTML-as-JS, no beacon
 */
(function(w,d){
  "use strict";
  if(w.__COMPANION_NOTES_ISLAND_V1__) return;
  w.__COMPANION_NOTES_ISLAND_V1__="20261201ISLAND";
  function boot(){
    try{
      var root=d.getElementById("notes-path-progress")||d.querySelector("[data-cs-tab-body]")||d.getElementById("cs-mount");
      if(!root && !d.body) return;
      var fr=d.getElementById("cs-meme-frame");
      if(fr){
        var cur=fr.getAttribute("src")||"";
        if(!cur||cur==="about:blank") fr.setAttribute("src","/companion/meme/?embed=1");
      }
      var sec=d.getElementById("meme-section");
      if(sec){ sec.removeAttribute("hidden"); try{ sec.style.display="block"; }catch(e){} }
      // path graph paint if present
      if(typeof w.__NOTES_PATH_PROGRESS_GRAPH_V1__!=="undefined"){
        try{ d.dispatchEvent(new CustomEvent("clarity:tab-mounted",{detail:{tab:"notes"}})); }catch(e){}
      }
    }catch(e){ try{ console.warn("[notes-island]",e); }catch(x){} }
  }
  d.addEventListener("clarity:tab-mounted", function(ev){
    var t=(ev.detail&&ev.detail.tab)||"";
    if(!t || t==="notes") setTimeout(boot, 30);
  });
  if(d.readyState==="loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
})(window,document);
