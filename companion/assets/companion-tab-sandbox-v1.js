/*! companion-tab-sandbox-v1 · Campus-style fault isolation
 * One tab crash must not kill Companion shell.
 * Preserves path architecture + Craft room links (href).
 * Educational only — not a fatwa. Companion only.
 */
(function (w, d) {
  "use strict";
  function roomOk() {
    try {
      var p = (w.location && w.location.pathname) || "";
      if (p.indexOf("/campus") === 0 || p.indexOf("/amana") === 0 || p.indexOf("/daily") === 0 || p.indexOf("/craft") === 0) return false;
      return p.indexOf("/companion") === 0 || d.documentElement.getAttribute("data-clarity-room") === "companion";
    } catch (e) { return false; }
  }
  if (!roomOk()) return;
  if (w.__COMPANION_TAB_SANDBOX_V1__) return;
  w.__COMPANION_TAB_SANDBOX_V1__ = "20261208CALM1";

  var TAB_FAILS = {};
  var MAX_FAILS = 2;
  var CRITICAL = [
    "ClarityCompanionShell",
    "ClarityPathGovernanceShell",
    "ClarityPhase05",
    "switchTab",
    "mountTab"
  ];
  var shellGuards = {};

  function mountEl() {
    return d.getElementById("cs-mount");
  }

  function plaque(html) {
    return (
      '<div class="cs-plaque cs-tab-fault" role="alert" data-cs-fault="1" style="padding:1rem 1.1rem;border:1px solid rgba(197,164,110,.4);border-radius:14px;background:rgba(12,24,20,.92);color:#f3ecd8">' +
      html +
      '<p class="edu-chip" style="margin-top:.75rem;opacity:.85">Educational only — not a fatwa. Companion shell is still up.</p></div>'
    );
  }

  function recoveryHtml(tab, errMsg) {
    var safe = String(errMsg || "Unknown error").slice(0, 180);
    return plaque(
      "<h2 style=\"margin:0 0 .4rem;color:#e8d5a3\">This tab needed a soft reset</h2>" +
        "<p class=\"lead\" style=\"margin:0 0 .65rem\">The <strong>" +
        String(tab || "tab") +
        "</strong> surface hit a fault. Other tabs and the Companion shell stay available.</p>" +
        "<p style=\"font-size:.85rem;opacity:.75;margin:0 0 .85rem\">Detail: " +
        safe.replace(/[<>]/g, "") +
        "</p>" +
        '<div style="display:flex;flex-wrap:wrap;gap:.4rem">' +
        '<button type="button" class="cs-btn" data-sandbox-retry="' +
        String(tab || "") +
        '">Retry tab</button>' +
        '<button type="button" class="cs-btn" data-sandbox-goto="reminder">Reminder</button>' +
        '<button type="button" class="cs-btn" data-sandbox-goto="reality">Reality</button>' +
        '<button type="button" class="cs-btn" data-sandbox-goto="action">Action</button>' +
        '<a class="cs-btn" href="/craft/" style="text-decoration:none">Craft room</a>' +
        '<a class="cs-btn" href="/craft/meme/" style="text-decoration:none">Meme atelier</a>' +
        '<a class="cs-btn" href="/daily/" style="text-decoration:none">Yawm</a>' +
        "</div>" +
        '<p style="margin:.85rem 0 0;font-size:.88rem;opacity:.9">Learning paths stay on Companion home tiles · Craft links remain intact.</p>'
    );
  }

  function recordFail(tab, err) {
    tab = String(tab || "unknown");
    TAB_FAILS[tab] = (TAB_FAILS[tab] || 0) + 1;
    try {
      console.warn("[tab-sandbox] fault in", tab, err);
    } catch (e) {}
    return TAB_FAILS[tab];
  }

  function showFault(tab, err) {
    var m = mountEl();
    if (!m) return;
    var msg = err && (err.message || String(err));
    m.innerHTML = recoveryHtml(tab, msg);
    try {
      d.body.setAttribute("data-active-tab", tab || "");
      d.body.setAttribute("data-tab-fault", tab || "1");
    } catch (e) {}
  }

  function clearFaultFlag() {
    try {
      d.body.removeAttribute("data-tab-fault");
    } catch (e) {}
  }

  /** Protect shell object methods from being overwritten by a wild tab script */
  function guardShell() {
    var S = w.ClarityCompanionShell;
    if (!S || S.__sandboxGuarded) return;
    try {
      ["mountTab", "getTab", "getPath", "setPath"].forEach(function (key) {
        if (typeof S[key] !== "function") return;
        var fn = S[key].bind(S);
        shellGuards[key] = fn;
        try {
          Object.defineProperty(S, key, {
            configurable: true,
            enumerable: true,
            get: function () {
              return shellGuards[key] || fn;
            },
            set: function (v) {
              if (typeof v === "function") {
                /* allow mount-fortify to wrap once */
                shellGuards[key] = v;
              }
            }
          });
        } catch (e) {
          S[key] = fn;
        }
      });
      S.__sandboxGuarded = true;
    } catch (e) {}
  }

  /** Wrap mountTab with try/catch + quarantine */
  function wrapMount() {
    var S = w.ClarityCompanionShell;
    if (!S || typeof S.mountTab !== "function" || S.__sandboxMountWrapped) return false;
    guardShell();
    var prev = shellGuards.mountTab || S.mountTab.bind(S);
    var wrapped = function (tab) {
      tab = String(tab || "reminder");
      clearFaultFlag();
      if ((TAB_FAILS[tab] || 0) >= MAX_FAILS) {
        showFault(tab, new Error("Tab quarantined after repeated faults — use Retry"));
        return Promise.resolve();
      }
      var timed = false;
      var timer = setTimeout(function () {
        timed = true;
      }, 20000);
      try {
        var ret = prev.call(S, tab);
        return Promise.resolve(ret)
          .then(function (v) {
            clearTimeout(timer);
            if (timed) {
              recordFail(tab, new Error("mount timeout"));
              showFault(tab, new Error("mount timeout"));
              return v;
            }
            /* Detect shell-handled load failure plaque (ignore if real tab body mounted) */
            try {
              var m = mountEl();
              var html = (m && m.innerHTML) || "";
              var hasBody =
                (m && m.querySelector && (
                  m.querySelector("[data-cs-tab-body]") ||
                  m.querySelector("#rp-root") ||
                  m.querySelector("[data-cs-mounted]") ||
                  m.querySelector(".cs-foundation-hero") ||
                  m.querySelector(".cs-rich-tab")
                ));
              var hardFail = /Could not load tab|Load error/i.test(html) && !hasBody;
              var faultOnly = /cs-tab-fault/i.test(html) && !hasBody;
              if (hardFail || faultOnly) {
                recordFail(tab, new Error("tab load failed"));
                if ((TAB_FAILS[tab] || 0) >= MAX_FAILS) showFault(tab, new Error("tab load failed"));
                return v;
              }
              /* mounted content wins — clear quarantine pressure */
              if (hasBody && html.length > 400) {
                TAB_FAILS[tab] = 0;
              }
            } catch (eDet) {}
            /* success soft-reset fail count */
            if (TAB_FAILS[tab]) TAB_FAILS[tab] = Math.max(0, TAB_FAILS[tab] - 1);
            return v;
          })
          .catch(function (err) {
            clearTimeout(timer);
            recordFail(tab, err);
            showFault(tab, err);
          });
      } catch (err) {
        clearTimeout(timer);
        recordFail(tab, err);
        showFault(tab, err);
        return Promise.resolve();
      }
    };
    shellGuards.mountTab = wrapped;
    S.__sandboxMountWrapped = true;
    return true;
  }

  function mountHasTabBody() {
    try {
      var m = mountEl();
      if (!m) return false;
      return !!(
        m.querySelector("[data-cs-tab-body]") ||
        m.querySelector("#rp-root") ||
        m.querySelector("[data-cs-mounted]") ||
        m.querySelector(".cs-foundation-hero") ||
        (m.innerHTML && m.innerHTML.length > 800)
      );
    } catch (e) {
      return false;
    }
  }

  /** Global error fence — only when Companion is the active room */
  function installErrorFence() {
    if (w.__COMPANION_ERROR_FENCE_CALM1__) return;
    w.__COMPANION_ERROR_FENCE_CALM1__ = true;
    var last = 0;
    function note(tab, msg) {
      /* Syntax / third-party noise must not unmount a healthy tab */
      if (/ResizeObserver|Script error\.|cloudflare|Invalid left-hand side|Unexpected token|SyntaxError/i.test(msg)) {
        if (mountHasTabBody()) return;
      }
      recordFail(tab, new Error(msg));
      /* Never replace live content with plaque if body is present */
      if (mountHasTabBody()) return;
      if ((TAB_FAILS[tab] || 0) >= MAX_FAILS) showFault(tab, new Error(msg));
    }
    w.addEventListener("error", function (ev) {
      try {
        if (!roomOk()) return;
        var now = Date.now();
        if (now - last < 600) return;
        last = now;
        var tab = d.body.getAttribute("data-active-tab") || "tab";
        var msg = (ev && (ev.message || (ev.error && ev.error.message))) || "script error";
        if (/ResizeObserver|Script error\.|cloudflare/i.test(msg)) return;
        note(tab, msg);
      } catch (e) {}
    });
    w.addEventListener("unhandledrejection", function (ev) {
      try {
        if (!roomOk()) return;
        var tab = d.body.getAttribute("data-active-tab") || "tab";
        var reason = ev && ev.reason;
        var msg = reason && (reason.message || String(reason));
        if (!msg || /cloudflare/i.test(msg)) return;
        note(tab, msg);
      } catch (e) {}
    });
  }

  function bindRecoveryClicks() {
    if (d.__sandboxRecoveryBound) return;
    d.__sandboxRecoveryBound = true;
    d.addEventListener(
      "click",
      function (ev) {
        var t = ev.target;
        if (!t || !t.closest) return;
        var retry = t.closest("[data-sandbox-retry]");
        if (retry) {
          ev.preventDefault();
          var tab = retry.getAttribute("data-sandbox-retry") || d.body.getAttribute("data-active-tab") || "reminder";
          TAB_FAILS[tab] = 0;
          clearFaultFlag();
          var S = w.ClarityCompanionShell;
          if (S && typeof S.mountTab === "function") S.mountTab(tab);
          return;
        }
        var go = t.closest("[data-sandbox-goto]");
        if (go) {
          ev.preventDefault();
          var id = go.getAttribute("data-sandbox-goto") || "reminder";
          TAB_FAILS[id] = 0;
          clearFaultFlag();
          var S2 = w.ClarityCompanionShell;
          if (S2 && typeof S2.mountTab === "function") S2.mountTab(id);
        }
      },
      false
    );
  }

  /** Preserve Craft links — never strip href=/craft/ from mounted HTML */
  function preserveCraftLinks() {
    var m = mountEl();
    if (!m) return;
    try {
      m.querySelectorAll('a[href^="/craft"]').forEach(function (a) {
        a.setAttribute("data-craft-link", "1");
        a.style.pointerEvents = "auto";
      });
    } catch (e) {}
  }

  function boot() {
    installErrorFence();
    bindRecoveryClicks();
    var tries = 0;
    var iv = setInterval(function () {
      tries++;
      if (wrapMount() || tries > 40) clearInterval(iv);
    }, 50);
    d.addEventListener("clarity:tab-mounted", function () {
      preserveCraftLinks();
      guardShell();
    });
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  /* Re-assert wrap after late fortify patches */
  w.addEventListener("load", function () {
    setTimeout(function () {
      try {
        var S = w.ClarityCompanionShell;
        if (S) S.__sandboxMountWrapped = false;
        wrapMount();
      } catch (e) {}
    }, 300);
  });


  w.ClarityTabSandbox = {
    version: "20261201F2",
    fails: function () {
      return Object.assign({}, TAB_FAILS);
    },
    reset: function (tab) {
      if (tab) TAB_FAILS[tab] = 0;
      else TAB_FAILS = {};
    },
    showFault: showFault
  };
})(window, document);
