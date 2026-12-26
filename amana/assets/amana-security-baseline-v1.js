/*! amana-security-baseline-v1 · 20261225AMANA-R0R2
 * Visibility lock · VaultGate for dayn · sealed load only when unlocked
 * Educational only — not a fatwa · not legal advice
 */
(function (w) {
  "use strict";
  if (w.__AMANA_SECURITY_BASELINE_V1__) return;
  w.__AMANA_SECURITY_BASELINE_V1__ = true;

  function eng() { return w.ClarityAmanaEngine || null; }
  function unlocked() {
    try {
      if (eng() && typeof eng().isUnlocked === "function") return !!eng().isUnlocked();
    } catch (e) {}
    try { return sessionStorage.getItem("clarity_amana_session_unlocked_v1") === "1"; } catch (e2) { return false; }
  }

  /* ClarityVaultGate — dayn ledger asks this before painting vault UI */
  w.ClarityVaultGate = w.ClarityVaultGate || {
    allowDaynVault: function () { return unlocked(); },
    allowDaynLanding: function () {
      /* landing form on dayn chamber only when unlocked */
      return unlocked() && /\/amana\/dayn\/?/.test(location.pathname || "");
    },
    allowSealed: function () { return unlocked(); }
  };

  function lockNow() {
    try {
      if (eng() && typeof eng().lock === "function") eng().lock();
      else {
        try { sessionStorage.removeItem("clarity_amana_session_unlocked_v1"); } catch (e) {}
        try {
          document.documentElement.setAttribute("data-amana-unlocked", "0");
          if (document.body) document.body.setAttribute("data-amana-unlocked", "0");
        } catch (e2) {}
      }
    } catch (e3) {}
    try {
      document.dispatchEvent(new CustomEvent("clarity-amana-unlock-change", { detail: { unlocked: false } }));
    } catch (e4) {}
  }

  /* R1: lock when tab hidden (shared-device residual) */
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "hidden" && unlocked()) {
      lockNow();
    }
  });

  /* pagehide for mobile Safari */
  w.addEventListener("pagehide", function () {
    if (unlocked()) lockNow();
  }, { capture: true });

  /* Ensure sealed load helper exists even if fortify order is late */
  if (typeof w.ClarityLoadAmanaSealed !== "function") {
    w.ClarityLoadAmanaSealed = function () {
      if (!unlocked()) return Promise.resolve("locked");
      if (w.__AMANA_SEALED_LOADING__) return w.__AMANA_SEALED_LOADING__;
      var list = [
        "/amana/sealed/dayn-ensure-s45.js",
        "/amana/sealed/dayn-mount-adapter-v2.js",
        "/amana/sealed/dayn-ledger-v3.js",
        "/amana/sealed/dayn-section-bridge-v3.js"
      ];
      var chain = Promise.resolve();
      list.forEach(function (src) {
        chain = chain.then(function () {
          return new Promise(function (resolve) {
            var name = src.split("/").pop();
            if (document.querySelector('script[src*="' + name + '"]')) {
              resolve(src);
              return;
            }
            var s = document.createElement("script");
            s.src = src + "?v=20261225AMANA-R0R2";
            s.async = false;
            s.onload = function () { resolve(src); };
            s.onerror = function () { resolve(src); };
            document.head.appendChild(s);
          });
        });
      });
      w.__AMANA_SEALED_LOADING__ = chain.then(function () {
        try {
          document.dispatchEvent(new CustomEvent("clarity-amana-sealed-ready"));
        } catch (e) {}
        return "ready";
      });
      return w.__AMANA_SEALED_LOADING__;
    };
  }

  w.ClarityAmanaTrySealed = function () {
    if (!unlocked()) return;
    if (!/\/amana\/dayn\/?/.test(location.pathname || "")) return;
    try {
      if (typeof w.ClarityLoadAmanaSealed === "function") w.ClarityLoadAmanaSealed();
    } catch (e) {}
  };

  document.addEventListener("clarity-amana-unlock-change", function (ev) {
    if (ev.detail && ev.detail.unlocked) {
      setTimeout(function () { w.ClarityAmanaTrySealed(); }, 60);
    }
  });

  function boot() {
    if (unlocked()) setTimeout(function () { w.ClarityAmanaTrySealed(); }, 120);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})(window);


/* R3 desk gate helper · 20261225AMANA-R3 */
(function(w){
  "use strict";
  w.ClarityAmanaDeskGate = {
    unlocked: function(){
      try {
        if (w.ClarityAmanaEngine && w.ClarityAmanaEngine.isUnlocked) return !!w.ClarityAmanaEngine.isUnlocked();
      } catch(e){}
      try { return sessionStorage.getItem("clarity_amana_session_unlocked_v1")==="1"; } catch(e2){ return false; }
    },
    paintHint: function(){
      if (!/\/amana\/?$/.test(location.pathname||"")) return;
      if (this.unlocked()) return;
      if (document.getElementById("amana-r3-unlock-hint")) return;
      var main = document.querySelector("main") || document.body;
      var d = document.createElement("aside");
      d.id = "amana-r3-unlock-hint";
      d.setAttribute("data-gov-section","AMANA-R3-HINT");
      d.style.cssText = "max-width:min(72rem,100%);margin:0.75rem auto;padding:0.85rem 1rem;border-radius:14px;border:1px solid rgba(212,180,90,.45);background:rgba(0,0,0,.25);color:#d5e0d8;font-family:Georgia,serif;font-size:0.88rem;line-height:1.45";
      d.innerHTML = '<strong style="color:#f6e7b2">Chamber tools</strong> stay locked until you unlock at the gate. Educational only — not a fatwa. <a href="/amana/unlock/" style="color:#e8d5a3">Open unlock</a>';
      if (main.firstChild) main.insertBefore(d, main.firstChild);
      else main.appendChild(d);
    }
  };
  function bootHint(){
    try { w.ClarityAmanaDeskGate.paintHint(); } catch(e){}
  }
  if (document.readyState==="loading") document.addEventListener("DOMContentLoaded", bootHint);
  else bootHint();
})(window);
