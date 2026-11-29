/*! companion-mount-sos-hk25 · force Reminder out of "Loading…" */
(function(w,d){
  "use strict";
  if(w.__COMPANION_MOUNT_SOS_HK25__) return;
  w.__COMPANION_MOUNT_SOS_HK25__=true;

  function runScripts(nodes, host){
    var chain=Promise.resolve();
    nodes.forEach(function(old){
      chain=chain.then(function(){
        return new Promise(function(resolve){
          var s=d.createElement("script");
          var src=old.getAttribute("src");
          if(src){
            try{ src=new URL(src, w.location.origin+"/companion/").href; }catch(e){}
            s.src=src; s.async=false;
            s.onload=function(){resolve()}; s.onerror=function(){resolve()};
            (host||d.body).appendChild(s);
          }else{
            s.textContent=old.textContent||"";
            try{(host||d.body).appendChild(s);}catch(e){}
            resolve();
          }
        });
      });
    });
    return chain;
  }

  function inject(html, tab){
    var mount=d.getElementById("cs-mount");
    if(!mount) return Promise.resolve();
    var doc=new DOMParser().parseFromString(html,"text/html");
    var body=doc.querySelector("[data-cs-tab-body]")||doc.body;
    var scripts=[].slice.call(body.querySelectorAll("script"));
    scripts.forEach(function(s){ if(s.parentNode) s.parentNode.removeChild(s); });
    mount.innerHTML="";
    var wrap=d.createElement("div");
    wrap.setAttribute("data-cs-mounted", tab||"reminder");
    wrap.innerHTML=body.innerHTML;
    // pull head style for mounted content
    var styles=[].slice.call(doc.querySelectorAll("style"));
    styles.forEach(function(st){
      var id=st.id||"";
      if(id && d.getElementById(id)) return;
      var n=d.createElement("style"); if(id) n.id=id; n.textContent=st.textContent||"";
      wrap.insertBefore(n, wrap.firstChild);
    });
    mount.appendChild(wrap);
    var status=d.getElementById("cs-mount-status");
    if(status) status.textContent="";
    return runScripts(scripts, wrap).then(function(){
      try{ d.dispatchEvent(new CustomEvent("clarity:tab-mounted",{detail:{tab:tab||"reminder",root:wrap}})); }catch(e){}
      try{ if(w.ClarityReminderSOS&&w.ClarityReminderSOS.boot) w.ClarityReminderSOS.boot(); }catch(e){}
    });
  }

  function forceReminder(){
    var mount=d.getElementById("cs-mount");
    if(!mount) return;
    var status=d.getElementById("cs-mount-status");
    var stuck=status && /loading/i.test(status.textContent||"");
    var empty=!mount.querySelector("[data-cs-tab-body], #rc-reminder-root, .rc-card, [data-cs-mounted]");
    if(!stuck && !empty) return;
    var tab="reminder";
    try{
      var h=(w.location.hash||"").replace(/^#/,"");
      if(h) tab=h;
    }catch(e){}
    if(status) status.textContent="Loading "+tab+"…";
    var url="/companion/tabs/"+tab+"/?sos=1";
    fetch(url,{credentials:"same-origin",cache:"no-cache"})
      .then(function(r){ if(!r.ok) throw new Error("HTTP "+r.status); return r.text(); })
      .then(function(html){ return inject(html, tab); })
      .catch(function(err){
        mount.innerHTML='<div class="rc-card" style="margin:1rem;padding:1rem;border:1px solid #c9a227;border-radius:16px"><h2>Could not load tab</h2><p>'+String(err&&err.message||err)+'</p><p>Educational only — not a fatwa.</p></div>';
      });
  }

  function boot(){
    forceReminder();
    setTimeout(forceReminder, 1200);
    setTimeout(forceReminder, 3000);
  }
  if(d.readyState==="loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  w.addEventListener("hashchange", function(){ setTimeout(forceReminder, 200); });
})(window, document);
