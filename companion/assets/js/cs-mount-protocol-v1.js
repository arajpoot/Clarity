/*! Clarity Mount Protocol + Shell Diet · GOV-MOUNT-1 · educational only — not a fatwa */
(function(w, d){
  "use strict";
  if (w.__CS_MOUNT_PROTOCOL_V1__ === "20261219M1") return;
  w.__CS_MOUNT_PROTOCOL_V1__ = "20261219M1";

  var mountGen = 0;
  var abortCtrl = null;
  var dietDone = false;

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
    try {
      var name = String(src||"").split("?")[0].split("/").pop();
      return !!A_CLASS[name];
    } catch(e) { return false; }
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
    emit("clarity:tab-mount-start", { tab: tab, gen: myGen });
    return {
      gen: myGen,
      signal: abortCtrl && abortCtrl.signal,
      isStale: function(){ return myGen !== mountGen; },
      complete: function(root){
        if (myGen !== mountGen) return false;
        emit("clarity:tab-mounted", { tab: tab, gen: myGen, root: root || d.getElementById("cs-mount") });
        emit("clarity:tab-change", { tab: tab, gen: myGen });
        scheduleDiet();
        return true;
      }
    };
  }

  function loadScript(src){
    return new Promise(function(resolve){
      if (!src) return resolve(null);
      var s = d.createElement("script");
      s.src = src;
      s.async = true;
      s.onload = function(){ resolve(src); };
      s.onerror = function(){ resolve(null); };
      (d.body || d.documentElement).appendChild(s);
    });
  }

  function scheduleDiet(){
    if (dietDone) return;
    var run = function(){
      if (dietDone) return;
      dietDone = true;
      var items = [];
      d.querySelectorAll('script[data-diet="B"][data-src]').forEach(function(el){
        items.push({ el: el, src: el.getAttribute("data-src") });
      });
      emit("clarity:shell-idle", { deferred: items.length });
      var i = 0;
      function next(){
        if (i >= items.length) { emit("clarity:shell-diet-done", { count: items.length }); return; }
        var it = items[i++];
        loadScript(it.src).then(function(){
          try { if (it.el && it.el.parentNode) it.el.parentNode.removeChild(it.el); } catch(e) {}
          setTimeout(next, 0);
        });
      }
      next();
    };
    if (typeof requestIdleCallback === "function") requestIdleCallback(run, { timeout: 2500 });
    else setTimeout(run, 1200);
  }

  w.ClarityMountProtocol = {
    version: "20261219M1",
    beginMount: beginMount,
    unmount: unmount,
    scheduleDiet: scheduleDiet,
    isAClass: isAClass,
    getMountGen: function(){ return mountGen; }
  };
  w.ClarityShellDiet = {
    version: "20261219M1",
    policy: "A critical · B deferred after mount · C tab-owned · never thin tab HTML",
    schedule: scheduleDiet
  };

  function boot(){ emit("clarity:shell-bootstrap", { protocol: "20261219M1" }); }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  d.addEventListener("clarity:tab-mounted", function(){ scheduleDiet(); });
})(window, document);
