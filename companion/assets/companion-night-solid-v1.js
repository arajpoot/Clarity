/*! companion-night-solid-v1 · end-of-day integrity
 * 1) Rail always opens other tabs (Action cannot trap)
 * 2) Strip /craft/ + heavy studio scripts from mounted HTML (links stay)
 * 3) Quiet Reflection / Action media noise
 * 4) Reminder: tighter path focus, less shallow scatter
 * Companion only · enrichment held · educational only
 */
(function (w, d) {
  "use strict";
  function roomOk() {
    try {
      var p = (w.location && w.location.pathname) || "";
      if (p.indexOf("/campus") === 0 || p.indexOf("/amana") === 0 || p.indexOf("/daily") === 0) return false;
      return p.indexOf("/companion") === 0;
    } catch (e) {
      return false;
    }
  }
  if (!roomOk()) return;
  if (w.__COMPANION_NIGHT_SOLID_V1__) return;
  w.__COMPANION_NIGHT_SOLID_V1__ = "20261201N1";

  var HEAVY = /\/craft\/|tajweed-studio|nx-tajweed|nx-tj-lmr|craft-tajweed|lmr_read_sync|tajweed-local|tajweed-restore|tajweed-score|tajweed-progress|tajweed-daily|callig-c1|action-phase4-tajweed|action-lmr-native/i;

  var CSS = [
    "/* Night solid — rail never trapped */",
    "html[data-clarity-room=companion] .cs-door,",
    "html[data-clarity-room=companion] [data-rail-tab],",
    "html[data-clarity-room=companion] nav.cs-rail,",
    "html[data-clarity-room=companion] .bottom-nav {",
    "  pointer-events: auto !important; position: relative; z-index: 40;",
    "}",
    "html[data-clarity-room=companion] #cs-mount { position: relative; z-index: 1; }",
    "/* Action/Reflection media calm */",
    "html[data-clarity-room=companion] body[data-active-tab=action] #cs-mount iframe[data-night-defer='1'],",
    "html[data-clarity-room=companion] body[data-active-tab=reflection] #cs-mount iframe[data-night-defer='1'] {",
    "  display: none !important;",
    "}",
    "html[data-clarity-room=companion] .cs-night-load-media {",
    "  display:block; width:100%; margin:.5rem 0; padding:.85rem 1rem; border-radius:12px;",
    "  border:1px solid rgba(197,164,110,.35); background:rgba(8,18,14,.65); color:#e8d5a3;",
    "  font: inherit; cursor: pointer; text-align: center;",
    "}",
    "/* Reminder: slightly denser plaques, less scatter */",
    "html[data-clarity-room=companion] body[data-active-tab=reminder] #cs-mount .cs-plaque {",
    "  margin-bottom: .65rem;",
    "}",
    "html[data-clarity-room=companion] body[data-active-tab=reminder] #cs-mount .cs-plaque .lead {",
    "  line-height: 1.45;",
    "}",
    "html[data-clarity-room=companion] .cs-craft-bridge {",
    "  display:block; margin:.75rem 0; padding:.7rem 1rem; border-radius:12px;",
    "  border:1px dashed rgba(197,164,110,.4); color:#e8d5a3; text-decoration:none;",
    "}"
  ].join("\n");

  function injectCss() {
    if (d.getElementById("companion-night-solid-css")) return;
    var s = d.createElement("style");
    s.id = "companion-night-solid-css";
    s.textContent = CSS;
    (d.head || d.documentElement).appendChild(s);
  }

  /** Remove heavy studio scripts from HTML string; keep educational markup + Craft links */
  function sanitizeTabHtml(html, tab) {
    html = String(html || "");
    /* neutralize script tags with heavy src */
    html = html.replace(/<script\b[^>]*src=["'][^"']*["'][^>]*>\s*<\/script>/gi, function (tag) {
      if (HEAVY.test(tag)) {
        return "<!-- night-solid: deferred studio script — open Craft for full studio -->";
      }
      return tag;
    });
    /* neutralize inline script blocks that reference craft studios */
    html = html.replace(/<script\b(?![^>]*src=)[^>]*>[\s\S]*?<\/script>/gi, function (block) {
      if (HEAVY.test(block) || /tajweed|lmr|callig/i.test(block)) {
        return "<!-- night-solid: deferred inline studio -->";
      }
      return block;
    });
    if (tab === "action") {
      var bridge =
        '<p class="cs-craft-bridge"><a href="/craft/" style="color:inherit">Craft room · full Tajweed &amp; calligraphy studios</a>' +
        ' · <a href="/craft/meme/" style="color:inherit">Meme atelier</a>' +
        " · Educational only — not a fatwa.</p>";
      if (html.indexOf("cs-craft-bridge") < 0) {
        html = html.replace(
          /(<body[^>]*>|(data-cs-tab-body[^>]*>))/i,
          function (m) {
            return m + bridge;
          }
        );
      }
    }
    return html;
  }

  function quietMedia(root, tab) {
    if (!root) return;
    if (tab !== "action" && tab !== "reflection") return;
    var frames = root.querySelectorAll("iframe");
    frames.forEach(function (frame, idx) {
      if (frame.getAttribute("data-night-done") === "1") return;
      frame.setAttribute("data-night-done", "1");
      try {
        if (!frame.getAttribute("loading")) frame.setAttribute("loading", "lazy");
      } catch (e) {}
      if (idx === 0 && tab === "reflection") return; /* keep first */
      if (idx < 1 && tab === "action") return;
      var src = frame.getAttribute("src") || frame.getAttribute("data-src");
      if (!src) return;
      frame.setAttribute("data-src", src);
      frame.removeAttribute("src");
      frame.setAttribute("data-night-defer", "1");
      var btn = d.createElement("button");
      btn.type = "button";
      btn.className = "cs-night-load-media";
      btn.textContent = "Load media · educational only";
      btn.addEventListener("click", function () {
        frame.setAttribute("src", frame.getAttribute("data-src") || src);
        frame.removeAttribute("data-night-defer");
        if (btn.parentNode) btn.parentNode.removeChild(btn);
      });
      if (frame.parentNode) frame.parentNode.insertBefore(btn, frame);
    });
  }

  function mountTab(tab) {
    var S = w.ClarityCompanionShell;
    if (S && typeof S.mountTab === "function") return S.mountTab(tab);
    if (w.ClarityMountResilient && typeof w.ClarityMountResilient.mount === "function") {
      return w.ClarityMountResilient.mount(tab);
    }
  }

  /** Capture-phase rail: Action scripts cannot steal the door */
  function bindRail() {
    if (d.__nightRailBound) return;
    d.__nightRailBound = true;
    d.addEventListener(
      "click",
      function (ev) {
        var btn = ev.target && ev.target.closest && ev.target.closest("[data-rail-tab]");
        if (!btn) return;
        var id = btn.getAttribute("data-rail-tab");
        if (!id) return;
        ev.preventDefault();
        ev.stopPropagation();
        try {
          if (w.ClarityTabSandbox && w.ClarityTabSandbox.reset) w.ClarityTabSandbox.reset(id);
        } catch (e) {}
        mountTab(id);
      },
      true
    );
  }

  /** Wrap resilient / shell paint path to sanitize HTML */
  function wrapSanitize() {
    var R = w.ClarityMountResilient;
    if (R && typeof R.mount === "function" && !R.__nightSanitized) {
      var prev = R.mount.bind(R);
      R.mount = function (tab) {
        /* monkey-patch fetch once per mount via temporary override is hard;
           instead listen tab-mounted and quiet; sanitize via shell wrap below */
        return prev(tab);
      };
      R.__nightSanitized = true;
    }
    var S = w.ClarityCompanionShell;
    if (!S || S.__nightSanitized) return !!S;
    var prevMount = S.mountTab && S.mountTab.bind(S);
    if (!prevMount) return false;
    S.mountTab = function (tab) {
      tab = String(tab || "reminder");
      /* Prefer resilient if present */
      if (w.ClarityMountResilient && typeof w.ClarityMountResilient.mount === "function") {
        return wrapFetchAndMount(tab);
      }
      return prevMount(tab);
    };
    S.__nightSanitized = true;
    return true;
  }

  function wrapFetchAndMount(tab) {
    var origFetch = w.fetch;
    w.fetch = function (url, opts) {
      var p = origFetch.apply(this, arguments);
      try {
        if (String(url).indexOf("/companion/tabs/") >= 0) {
          return p.then(function (res) {
            if (!res || !res.ok) return res;
            return res.text().then(function (html) {
              html = sanitizeTabHtml(html, tab);
              return {
                ok: true,
                status: 200,
                text: function () {
                  return Promise.resolve(html);
                }
              };
            });
          });
        }
      } catch (e) {}
      return p;
    };
    var done = function () {
      w.fetch = origFetch;
    };
    var R = w.ClarityMountResilient;
    var ret;
    try {
      if (R && R.mount) ret = R.mount(tab);
      else if (w.ClarityCompanionShell && w.ClarityCompanionShell.__mountPrev) {
        ret = w.ClarityCompanionShell.__mountPrev(tab);
      } else {
        ret = Promise.resolve();
      }
    } catch (e) {
      done();
      throw e;
    }
    return Promise.resolve(ret).then(
      function (v) {
        done();
        return v;
      },
      function (err) {
        done();
        throw err;
      }
    );
  }

  function onMounted(ev) {
    var tab = "";
    try {
      tab = String((ev.detail && ev.detail.tab) || "");
    } catch (e) {}
    var root = d.getElementById("cs-mount");
    quietMedia(root, tab);
    injectCss();
  }

  function boot() {
    injectCss();
    bindRail();
    var n = 0;
    var iv = setInterval(function () {
      n++;
      if (wrapSanitize() || n > 50) clearInterval(iv);
    }, 40);
  }

  d.addEventListener("clarity:tab-mounted", onMounted);
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  w.addEventListener("load", function () {
    setTimeout(function () {
      bindRail();
      wrapSanitize();
    }, 200);
  });

  w.ClarityNightSolid = {
    version: "20261201N1",
    sanitize: sanitizeTabHtml,
    mount: mountTab
  };
})(window, document);
