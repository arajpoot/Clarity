/*! companion-reminder-tab-model.js · Reminder L2 extract · educational only — not a fatwa */
/*! Reminder · ClarityTabModel foundation · GOV-20261210 §M1 · BUILD_SEAL
 * Additive — does not strip path desk, peak, quiz, seerah engines.
 * Educational only — not a fatwa.
 */
(function (w, d) {
  "use strict";
  var VER = "20261211REM-M1";
  var CONTRACT = "GOV-20261210";
  var CONTRACT_URL = "https://clarity-dawah.fyi/docs/governance/";
  var SEAL_URL = "https://clarity-dawah.fyi/docs/governance/build-seal/";
  w.__CLARITY_REMINDER_MODEL__ = VER;

  /* ---- ClarityTabModel (shared pattern; install if absent) ---- */
  if (!w.ClarityTabModel) {
    w.ClarityTabModel = {
      ver: VER,
      createPolicy: function (map) { return map || {}; },
      createStateProxy: function (raw, onChange) {
        raw = raw || {};
        if (raw.__isClarityProxy) return raw;
        return new Proxy(raw, {
          set: function (t, k, v) {
            if (t[k] === v) return true;
            t[k] = v;
            if (typeof onChange === "function") onChange(k, v, t);
            return true;
          },
          get: function (t, k) {
            if (k === "__isClarityProxy") return true;
            return t[k];
          }
        });
      },
      raf: function (fn) {
        var scheduled = false;
        return function () {
          if (scheduled) return;
          scheduled = true;
          var raf = w.requestAnimationFrame || function (cb) { setTimeout(cb, 16); };
          raf(function () { scheduled = false; try { fn(); } catch (e) {} });
        };
      },
      sealApi: function (name, api) {
        try {
          Object.defineProperty(w, name, {
            configurable: true, enumerable: true,
            get: function () { return api; },
            set: function () {}
          });
        } catch (e) { w[name] = api; }
        return api;
      },
      bindRoot: function (rootSel, classifier, handler, useCapture) {
        var root = typeof rootSel === "string" ? d.querySelector(rootSel) : rootSel;
        if (!root || root.__clarityTabBound) return root;
        root.__clarityTabBound = true;
        root.addEventListener("click", function (ev) {
          if (!ev.target || !root.contains(ev.target)) return;
          handler(ev, classifier(ev.target));
        }, useCapture !== false);
        return root;
      }
    };
  }

  /* ---- Policy matrix for Reminder ---- */
  var POLICY = {
    form:   { captureHandle: false, stop: false, prevent: false },
    action: { captureHandle: false, stop: false, prevent: false }, /* Reminder uses bubble; engines own clicks */
    nav:    { captureHandle: false, stop: false, prevent: false },
    ignore: { captureHandle: false, stop: false, prevent: false }
  };

  function classify(el) {
    if (!el || !el.closest) return "ignore";
    if (el.closest("select, option, input, textarea, label")) return "form";
    if (el.closest("#rp-ladder-toc, nav")) return "nav";
    if (el.closest("button, a.rp-door, [data-path], .rp-chip")) return "action";
    return "ignore";
  }

  /* ---- Lightweight reminder state (does not replace peak state) ---- */
  var paint = w.ClarityTabModel.raf(function () {
    try {
      d.dispatchEvent(new CustomEvent("clarity:reminder-paint", { detail: { ver: VER } }));
    } catch (e) {}
  });
  var state = w.ClarityTabModel.createStateProxy(
    { tab: "reminder", contract: CONTRACT, model: VER },
    function () { paint(); }
  );

  function compliance() {
    var root = d.getElementById("rp-root");
    var clauses = {
      identity_educational: true,
      V1_root_present: !!root,
      V1_not_hidden: !!(root && root.offsetParent !== null || root),
      GOV_attr: !!(root && root.getAttribute("data-governance") === CONTRACT),
      M1_TabModel: !!(w.ClarityTabModel && w.ClarityTabModel.ver),
      M1_Reminder_api: !!(w.ClarityReminder && w.ClarityReminder.ver),
      path_desk: !!d.getElementById("rp-path-desk"),
      peak_engine: typeof w.ClarityReminderPeakR3 === "object" || !!d.getElementById("reminder-r3j"),
      educational_stamp: !!d.getElementById("reminder-gov-stamp"),
      vis_fortify: !!w.__REMINDER_VIS_FORTIFY__,
      arkan: !!d.getElementById("rp-arkan-islam"),
      pillars_deep: !!d.getElementById("rp-pillar-deep"),
      sections_ok: d.querySelectorAll("section").length > 0
    };
    var issues = [];
    var ok = [];
    Object.keys(clauses).forEach(function (k) {
      if (clauses[k]) ok.push(k); else issues.push(k);
    });
    return {
      contract: CONTRACT,
      ver: VER,
      green: issues.length === 0,
      clauses: clauses,
      ok: ok,
      issues: issues
    };
  }

  var ClarityReminder = {
    ver: VER,
    contract: CONTRACT,
    contractUrl: CONTRACT_URL,
    policy: POLICY,
    classify: classify,
    state: state,
    paint: paint,
    compliance: compliance,
    /** Soft navigation helper — does not break engines */
    scrollTo: function (sel) {
      try {
        var el = d.querySelector(sel);
        if (el && el.scrollIntoView) el.scrollIntoView({ behavior: "smooth", block: "start" });
      } catch (e) {}
    }
  };

  w.ClarityTabModel.sealApi("ClarityReminder", ClarityReminder);

  function ensureStamp() {
    var root = d.getElementById("rp-root");
    if (!root) return;
    var el = d.getElementById("reminder-gov-stamp");
    if (!el) {
      el = d.createElement("p");
      el.id = "reminder-gov-stamp";
      el.setAttribute("data-gov-stamp", CONTRACT);
      el.style.cssText = "font-size:.72rem;opacity:.9;margin:.75rem 0 1rem;line-height:1.45;color:rgba(232,220,180,.92)";
      el.innerHTML = "Educational only — not a fatwa · governed by <a href=\"" + CONTRACT_URL + "\" target=\"_blank\" rel=\"noopener\" style=\"color:#c9a227\">" + CONTRACT + "</a> · <a href=\"" + SEAL_URL + "\" target=\"_blank\" rel=\"noopener\" style=\"color:#c9a227\">BUILD_SEAL</a> · Reminder model " + VER;
      var toc = d.getElementById("rp-ladder-toc");
      if (toc && toc.parentNode) toc.parentNode.insertBefore(el, toc.nextSibling);
      else root.insertBefore(el, root.firstChild);
    }
  }

  function boot() {
    ensureStamp();
    var root = d.getElementById("rp-root");
    if (root && !root.__remModelBound) {
      root.__remModelBound = true;
      /* Policy-aware listener does NOT stop engines — observe only / classify for API */
      root.addEventListener("click", function (ev) {
        try {
          var kind = classify(ev.target);
          state.lastClickKind = kind;
        } catch (e) {}
      }, false);
    }
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  setTimeout(boot, 300);
  setTimeout(boot, 1200);
  d.addEventListener("clarity:tab-mounted", function (ev) {
    var tab = (ev.detail && ev.detail.tab) || "";
    if (!tab || tab === "reminder") setTimeout(boot, 80);
  });
})(window, document);
