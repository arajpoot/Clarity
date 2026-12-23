/*! companion-reflection-dhikr-desk.js · DHK2 */
(function(w,d){
  "use strict";
  if (w.ClarityDhikrDesk && w.ClarityDhikrDesk.seal && String(w.ClarityDhikrDesk.seal).indexOf("DHK2")===0) {
    try { w.ClarityDhikrDesk.boot(); } catch(e) {}
    return;
  }
  /* minimal external fallback */
  w.ClarityDhikrDesk = w.ClarityDhikrDesk || {
    showTab: function(name){
      var r=d.getElementById("reflection-dhikr-desk"); if(!r) return;
      r.querySelectorAll("[data-dhk-tab]").forEach(function(b){ b.classList.toggle("is-on", b.getAttribute("data-dhk-tab")===name); });
      r.querySelectorAll("[data-dhk-panel]").forEach(function(p){
        var on=p.getAttribute("data-dhk-panel")===name;
        p.classList.toggle("is-on", on);
        if(on){ p.removeAttribute("hidden"); p.hidden=false; p.style.setProperty("display","block","important"); }
        else { p.setAttribute("hidden",""); p.hidden=true; p.style.setProperty("display","none","important"); }
      });
    },
    boot: function(){},
    seal: "DHK2-20261222DHK2"
  };
})(window,document);
