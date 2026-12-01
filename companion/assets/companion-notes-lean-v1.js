/*! companion-notes-lean-v1 · no path graph · no meme iframe · educational only */
(function(w,d){
  "use strict";
  if(w.__COMPANION_NOTES_LEAN_V1__) return;
  w.__COMPANION_NOTES_LEAN_V1__="20261201LEAN";
  function callig(){
    try{
      var c=d.getElementById("callig-canvas"); if(!c) return;
      var ctx=c.getContext("2d"); if(!ctx) return;
      var drawing=false, strokes=[], cur=[];
      function resize(){
        try{
          var r=(c.parentElement&&c.parentElement.getBoundingClientRect())||{width:300};
          var wdt=Math.max(280, Math.round(r.width||300));
          if(c.width!==wdt){ c.width=wdt; c.height=260; redraw(); }
        }catch(e){}
      }
      function redraw(){
        ctx.clearRect(0,0,c.width,c.height);
        ctx.fillStyle="#0a1410"; ctx.fillRect(0,0,c.width,c.height);
        strokes.forEach(function(st){
          if(!st.length) return;
          ctx.beginPath(); ctx.lineWidth=st[0].s||3; ctx.strokeStyle=st[0].c||"#e8d5a3";
          ctx.lineCap="round"; ctx.lineJoin="round";
          st.forEach(function(p,i){ if(i) ctx.lineTo(p.x,p.y); else ctx.moveTo(p.x,p.y); });
          ctx.stroke();
        });
      }
      function pos(e){
        var r=c.getBoundingClientRect();
        var t=e.touches?e.touches[0]:e;
        return {x:(t.clientX-r.left)*(c.width/r.width), y:(t.clientY-r.top)*(c.height/r.height)};
      }
      function start(e){ drawing=true; cur=[]; var p=pos(e); p.c=d.getElementById("callig-ink")?d.getElementById("callig-ink").value:"#e8d5a3"; p.s=+(d.getElementById("callig-size")&&d.getElementById("callig-size").value||4); cur.push(p); e.preventDefault(); }
      function move(e){ if(!drawing) return; cur.push(pos(e)); strokes.push(cur.slice()); redraw(); e.preventDefault(); }
      function end(){ if(drawing&&cur.length) strokes.push(cur); drawing=false; cur=[]; }
      c.addEventListener("mousedown", start); c.addEventListener("mousemove", move); w.addEventListener("mouseup", end);
      c.addEventListener("touchstart", start,{passive:false}); c.addEventListener("touchmove", move,{passive:false}); c.addEventListener("touchend", end);
      var clr=d.getElementById("callig-clear"); if(clr) clr.onclick=function(){ strokes=[]; redraw(); };
      var und=d.getElementById("callig-undo"); if(und) und.onclick=function(){ strokes.pop(); redraw(); };
      resize(); w.addEventListener("resize", resize);
    }catch(e){ try{console.warn("[notes-lean callig]",e)}catch(x){} }
  }
  function boot(){ callig(); }
  d.addEventListener("clarity:tab-mounted", function(ev){
    var t=(ev.detail&&ev.detail.tab)||"";
    if(!t||t==="notes") setTimeout(boot,20);
  });
  if(d.readyState==="loading") d.addEventListener("DOMContentLoaded", boot); else boot();
})(window,document);
