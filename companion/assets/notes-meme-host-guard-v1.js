/*! notes-meme-host-guard-v1 · SOS
 * Prevent Notes mount crash if meme host missing nodes
 */
(function(w,d){
  "use strict";
  if(w.__NOTES_MEME_GUARD__) return; w.__NOTES_MEME_GUARD__=true;
  d.addEventListener("clarity:tab-mounted", function(ev){
    try{
      var t=(ev.detail&&ev.detail.tab)||"";
      if(t && t!=="notes") return;
      var m=d.getElementById("cs-meme-mount");
      var f=d.getElementById("cs-meme-frame");
      if(f && !f.getAttribute("src")) f.setAttribute("src","/companion/meme/?embed=1");
      if(m) m.style.minHeight=m.style.minHeight||"280px";
    }catch(e){}
  });
})(window,document);
