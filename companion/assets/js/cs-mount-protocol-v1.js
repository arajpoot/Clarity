
/*! Clarity Mount Protocol + Shell Diet · GOV-MOUNT-1 · pass2 · educational only — not a fatwa
 * Lifecycle: bootstrap → mount-start → tab-mounted → unmount
 * Diet: A critical src · B deferred after first mount / idle · C tab-owned
 * Wire: wraps ClarityCompanionShell.mountTab when available
 */
(function(w, d){
  "use strict";
  if (w.__CS_MOUNT_PROTOCOL_V1__ === "20261219M2") return;
  w.__CS_MOUNT_PROTOCOL_V1__ = "20261219M2";

  var mountGen = 0;
  var abortCtrl = null;
  var dietDone = false;
  var dietStarted = false;

  var A_CLASS = {
    "companion-boot-v2.js":1,
    "companion-spine-dedupe-v1.js":1,
    "companion-shell-v1.js":1,
    "companion-mount-fortify-v1.js":1,
    "companion-mount-text-leak-guard-v1.js":1,
    "companion-tab-sandbox-v1.js":1,
    "companion-tabs-calm-v1.js":1,
    "companion-eng-own-guard-v1.js":1,
    "companion-tab-integrity-v1.js":1,
    "companion-foundation-fortify-v1.js":1,
    "companion-baseline-fortify-v1.js":1,
    "companion-shell-diet-g4.js":1,
    "companion-core-path-form-v1.js":1,
    "cs-tab-theme-v1.js":1
  };

  function isAClass(src){
    try { return !!A_CLASS[String(src||"").split("?")[0].split("/").pop()]; }
    catch(e){ return false; }
  }

  function emit(name, detail){
    try {
      var ev = new CustomEvent(name, { detail: detail||{}, bubbles: true });
      d.dispatchEvent(ev); w.dispatchEvent(ev);
    } catch(e) {}
  }

  function unmount(){
    try {
      if (abortCtrl) { try { abortCtrl.abort(); } catch(e) {} abortCtrl = null; }
      emit("clarity:tab-unmount", { gen: mountGen });
      var hooks = w.__CLARITY_TAB_BEFORE_UNLOAD__ || [];
      hooks.forEach(function(fn){ try { fn(); } catch(e) {} });
      w.__CLARITY_TAB_BEFORE_UNLOAD__ = [];
    } catch(e) {}
  }

  w.clarityTabBeforeUnload = function(fn){
    if (typeof fn !== "function") return;
    w.__CLARITY_TAB_BEFORE_UNLOAD__ = w.__CLARITY_TAB_BEFORE_UNLOAD__ || [];
    w.__CLARITY_TAB_BEFORE_UNLOAD__.push(fn);
  };

  function beginMount(tab){
    unmount();
    mountGen += 1;
    var myGen = mountGen;
    abortCtrl = (typeof AbortController !== "undefined") ? new AbortController() : null;
    emit("clarity:tab-mount-start", { tab: String(tab||""), gen: myGen });
    return {
      gen: myGen,
      signal: abortCtrl && abortCtrl.signal,
      isStale: function(){ return myGen !== mountGen; },
      complete: function(root){
        if (myGen !== mountGen) return false;
        emit("clarity:tab-mounted", {
          tab: String(tab||""),
          gen: myGen,
          root: root || d.getElementById("cs-mount")
        });
        emit("clarity:tab-change", { tab: String(tab||""), gen: myGen });
        scheduleDiet();
        return true;
      }
    };
  }

  function loadScript(src){
    return new Promise(function(resolve){
      if (!src) return resolve(null);
      try {
        var name = String(src).split("?")[0];
        var existing = d.querySelector('script[src="'+src.replace(/"/g,'')+'"]');
        if (existing) return resolve(src);
      } catch(e) {}
      var s = d.createElement("script");
      s.src = src;
      s.async = true;
      s.setAttribute("data-diet-loaded", "B");
      s.onload = function(){ resolve(src); };
      s.onerror = function(){ resolve(null); };
      (d.body || d.documentElement).appendChild(s);
    });
  }

  function scheduleDiet(){
    if (dietDone || dietStarted) return;
    dietStarted = true;
    var run = function(){
      if (dietDone) return;
      dietDone = true;
      var items = [];
      d.querySelectorAll('script[data-diet="B"][data-src]').forEach(function(el){
        var src = el.getAttribute("data-src");
        if (src) items.push({ el: el, src: src });
      });
      emit("clarity:shell-idle", { deferred: items.length });
      var i = 0;
      function next(){
        if (i >= items.length) {
          emit("clarity:shell-diet-done", { count: items.length });
          return;
        }
        var it = items[i++];
        loadScript(it.src).then(function(){
          try { if (it.el && it.el.parentNode) it.el.parentNode.removeChild(it.el); } catch(e) {}
          setTimeout(next, 0);
        });
      }
      next();
    };
    if (typeof requestIdleCallback === "function") requestIdleCallback(run, { timeout: 1800 });
    else setTimeout(run, 900);
    /* safety net: always start diet even if idle never fires */
    setTimeout(function(){ if (!dietDone) run(); }, 4000);
  }

  /** Wrap shell mountTab so every switch goes through protocol ticket */
  function wireShell(){
    try {
      var S = w.ClarityCompanionShell;
      if (!S || typeof S.mountTab !== "function" || S.__protocolWrapped) return false;
      var prev = S.mountTab.bind(S);
      S.mountTab = function(tab){
        tab = String(tab || "reminder").toLowerCase();
        var ticket = beginMount(tab);
        var ret = prev(tab);
        /* legacy mountTab is sync-start async-fetch; complete on event once */
        var once = function(ev){
          try {
            var t = (ev && ev.detail && ev.detail.tab) || "";
            if (String(t).toLowerCase() === tab || !t) {
              d.removeEventListener("clarity:tab-mounted", once);
              /* if legacy already emitted, still schedule diet */
              scheduleDiet();
            }
          } catch(e) { scheduleDiet(); }
        };
        d.addEventListener("clarity:tab-mounted", once);
        setTimeout(function(){ scheduleDiet(); }, 2500);
        return ret;
      };
      S.__protocolWrapped = true;
      S.protocol = "20261219M2";
      return true;
    } catch(e) { return false; }
  }

  w.ClarityMountProtocol = {
    version: "20261219M2",
    beginMount: beginMount,
    unmount: unmount,
    scheduleDiet: scheduleDiet,
    isAClass: isAClass,
    wireShell: wireShell,
    getMountGen: function(){ return mountGen; }
  };
  w.ClarityShellDiet = {
    version: "20261219M2",
    policy: "A critical · B deferred after mount · C tab-owned · never thin tab HTML",
    schedule: scheduleDiet
  };

  function boot(){
    emit("clarity:shell-bootstrap", { protocol: "20261219M2" });
    wireShell();
    setTimeout(wireShell, 50);
    setTimeout(wireShell, 300);
    setTimeout(wireShell, 1000);
    /* diet safety if user stays on first tab without event */
    setTimeout(scheduleDiet, 5000);
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  d.addEventListener("clarity:tab-mounted", function(){ scheduleDiet(); });
})(window, document);
