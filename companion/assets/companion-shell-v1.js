/* Clarity companion-shell · GOV-20261211 §S1 skeleton · BUILD_SEAL · educational only — not a fatwa */
/* Clarity companion-shell · GOV-20261210 · BUILD_SEAL · skeleton mount · educational only — not a fatwa */
/*! companion-shell-v1 · Phase A script re-exec + persist 20261207V1
 * Dual persist: ?tab= + #hash + session + localStorage
 * Refresh / pageshow restores active tab (not forced to reminder)
 * Educational only — not a fatwa.
 */
(function (w, d) {
  "use strict";
  /* allow upgrade from older shell builds */
  w.__COMPANION_SHELL_V1__ = "20261207TJ2";

  var TABS = ["reminder", "reality", "reflection", "action", "notes", "about"];
  var PATHS = ["seeker", "new_muslim", "practicing", "dai"];
  var KEY_TAB = "clarity_companion_tab_v1";
  var KEY_TAB_SESSION = "clarity_companion_tab_sess_v1";
  var KEY_PATH = "clarity_gate_v1";

  function normalizeTab(id) {
    id = String(id || "").toLowerCase().replace(/^#/, "").trim();
    if (id.indexOf("?") >= 0) id = id.split("?")[0];
    if (id === "journey" || id === "commands" || id === "seerah") id = "reminder";
    if (id === "tajweed" || id === "meme" || id === "callig") id = "action";
    return TABS.indexOf(id) >= 0 ? id : "";
  }
  function normalizePath(p) {
    p = String(p || "").toLowerCase();
    if (p.indexOf("new") >= 0) return "new_muslim";
    if (p.indexOf("dai") >= 0 || p.indexOf("da'i") >= 0 || p.indexOf("daʿ") >= 0) return "dai";
    if (p.indexOf("practic") >= 0 || p.indexOf("daily") >= 0) return "practicing";
    if (p.indexOf("seeker") >= 0) return "seeker";
    return PATHS.indexOf(p) >= 0 ? p : "seeker";
  }

  function getPath() {
    try {
      var raw = localStorage.getItem("clarity_path_v1");
      if (raw) {
        try {
          var o = JSON.parse(raw);
          if (o && o.stage) return normalizePath(o.stage);
        } catch (e0) {}
      }
      return normalizePath(
        localStorage.getItem(KEY_PATH) || localStorage.getItem("cu_companion_path_v1") || "seeker"
      );
    } catch (e) {
      return "seeker";
    }
  }
  function setPath(p) {
    p = normalizePath(p);
    try {
      localStorage.setItem(KEY_PATH, p);
      localStorage.setItem("cu_companion_path_v1", p);
    } catch (e) {}
    d.querySelectorAll("[data-cs-path]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-cs-path") === p);
    });
    return p;
  }

  
  /* H2_HARDEN: sticky tab on mobile refresh */
  function stickyRead() {
    try {
      var u = new URL(w.location.href);
      var q = normalizeTab(u.searchParams.get("tab") || "");
      if (q) return q;
    } catch (e0) {}
    try {
      var rawHash = (w.location.hash || "").replace(/^#/, "");
      if (rawHash.indexOf("/") >= 0) rawHash = rawHash.split("/").pop();
      if (rawHash.indexOf("=") >= 0) rawHash = rawHash.split("=").pop();
      var h = normalizeTab(rawHash);
      if (h) return h;
    } catch (e1) {}
    try {
      var s = normalizeTab(sessionStorage.getItem(KEY_TAB_SESSION) || "");
      if (s) return s;
    } catch (e2) {}
    try {
      var l = normalizeTab(localStorage.getItem(KEY_TAB) || "");
      if (l) return l;
    } catch (e3) {}
    return "reminder";
  }

  function getTab() {
    try {
      var u = new URL(w.location.href);
      var q = normalizeTab(u.searchParams.get("tab") || "");
      if (q) return q;
    } catch (e0) {}
    try {
      var rawHash = (w.location.hash || "").replace(/^#/, "");
      if (rawHash.indexOf("?") >= 0) rawHash = rawHash.split("?")[0];
      if (rawHash.indexOf("/") >= 0) rawHash = rawHash.split("/").pop();
      if (rawHash.indexOf("=") >= 0) rawHash = rawHash.split("=").pop();
      var h = normalizeTab(rawHash);
      if (h) return h;
    } catch (e1) {}
    try {
      var b = normalizeTab(d.body && d.body.getAttribute("data-active-tab") || "");
      if (b) return b;
    } catch (e4) {}
    try {
      var m = d.getElementById("cs-mount");
      var wrap = m && m.querySelector("[data-cs-mounted]");
      var cur = normalizeTab(wrap && wrap.getAttribute("data-cs-mounted") || "");
      if (cur) return cur;
    } catch (eM) {}
    try {
      var s = normalizeTab(sessionStorage.getItem(KEY_TAB_SESSION) || "");
      if (s) return s;
    } catch (e2) {}
    try {
      var l = normalizeTab(localStorage.getItem(KEY_TAB) || "");
      if (l) return l;
    } catch (e3) {}
    return "reminder";
  }

  function persistTab(tab) {
    tab = normalizeTab(tab) || "reminder";
    try {
      localStorage.setItem(KEY_TAB, tab);
    } catch (e) {}
    try {
      sessionStorage.setItem(KEY_TAB_SESSION, tab);
    } catch (e2) {}
    try {
      var u = new URL(w.location.href);
      /* stay on /companion/ path */
      if (u.pathname.indexOf("/companion") < 0) {
        u.pathname = "/companion/";
      }
      u.searchParams.set("tab", tab);
      u.hash = tab;
      var next = u.pathname + u.search + "#" + tab;
      if ((w.location.pathname + w.location.search + w.location.hash) !== next) {
        history.replaceState({ clarityTab: tab }, "", next);
      }
    } catch (e3) {
      try {
        history.replaceState({ clarityTab: tab }, "", "?tab=" + encodeURIComponent(tab) + "#" + tab);
      } catch (e4) {}
    }
    try {
      d.body.setAttribute("data-active-tab", tab);
    } catch (e5) {}
    return tab;
  }

  
  function stripDupBasmala() {
    try {
      var mount = d.getElementById("cs-mount");
      if (!mount) return;
      /* remove thin entry plaques that only carry basmala + educational companion line */
      var nodes = mount.querySelectorAll("p, div, section, header");
      nodes.forEach(function (el) {
        if (el.closest && el.closest("#reality-hero, .cs-foundation-hero, header.cs-tab-hero, #rp-char, .cs-plaque-deep")) return;
        var t = (el.textContent || "").replace(/\s+/g, " ").trim();
        if (!t) return;
        var hasAr = /بِسْمِ|بسم الل/.test(t);
        var hasEn = /Most Gracious.*Most Merciful/i.test(t) || /Educational companion/i.test(t);
        if (hasAr && hasEn && t.length < 160 && !el.querySelector("h1, h2, .fh-title, .cs-tab-title")) {
          el.setAttribute("data-cs-basmala-entry", "1");
          el.style.display = "none";
        }
      });
      /* previous sibling of mount */
      var prev = mount.previousElementSibling;
      if (prev) {
        var pt = (prev.textContent || "").replace(/\s+/g, " ").trim();
        if (/بِسْمِ|بسم الل/.test(pt) && /Educational companion|Most Gracious/i.test(pt) && pt.length < 200) {
          prev.setAttribute("data-cs-basmala-entry", "1");
          prev.style.display = "none";
        }
      }
    } catch (e) {}
  }

  function status(msg) {
    var el = d.getElementById("cs-mount-status");
    if (el) el.textContent = msg || "";
  }

  function mountTab(tab) {
    tab = persistTab(normalizeTab(tab) || "reminder");
    var mount = d.getElementById("cs-mount");
    if (!mount) return Promise.resolve();
    d.body.setAttribute("data-active-tab", tab);
    d.querySelectorAll(".cs-door [data-rail-tab]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-rail-tab") === tab);
    });

    var url = "/companion/tabs/" + tab + "/?path=" + encodeURIComponent(getPath()) + "&_=" + Date.now();
    status("Loading " + tab + "…");
    return fetch(url, { credentials: "same-origin", cache: "no-cache" })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.text();
      })
      .then(function (html) {
        var _h = String(html || "");
        var _dt = _h.search(/<!DOCTYPE/i), _ht = _h.search(/<html[\s>]/i), _cut = -1;
        if (_dt >= 0 && _ht >= 0) _cut = Math.min(_dt, _ht); else if (_dt >= 0) _cut = _dt; else if (_ht >= 0) _cut = _ht;
        if (_cut > 0) _h = _h.slice(_cut);
        if (!/<\/body\s*>/i.test(_h)) _h += "\n</body>";
        if (!/<\/html\s*>/i.test(_h)) _h += "\n</html>";
        var doc = new DOMParser().parseFromString(_h, "text/html");
        var body = doc.querySelector("[data-cs-tab-body]") || doc.body;
        var wrap = d.createElement("div");
        wrap.setAttribute("data-cs-mounted", tab);
        /* Phase A: capture scripts BEFORE innerHTML (scripts in string do not run) */
        var scriptNodes = [];
        try {
          var scope = body || doc.body;
          if (scope) scriptNodes = scope.querySelectorAll("script");
        } catch (e0) {}
        var scriptPayloads = [];
        scriptNodes.forEach(function (sc) {
          var src = sc.getAttribute("src");
          if (src) return; /* CALM: never sync-load external on mount — Action uses deferred loader */
          var type = (sc.getAttribute("type") || "").toLowerCase();
          if (type && type !== "text/javascript" && type !== "module" && type.indexOf("json") >= 0) return;
          var text = sc.textContent || "";
          if (!text.trim()) return;
          scriptPayloads.push({ src: "", text: text, id: sc.id || "" });
        });

        
        wrap.innerHTML = body ? body.innerHTML : html;
        /* strip inert script tags left in HTML copy */
        wrap.querySelectorAll("script").forEach(function (dead) {
          dead.parentNode && dead.parentNode.removeChild(dead);
        });
        mount.innerHTML = "";
        mount.appendChild(wrap);
        /* re-inject executable scripts into mount root */
        scriptPayloads.forEach(function (p) {
          if (!p.src && !(p.text && p.text.trim())) return;
          /* drop duplicate engine ids already on shell page */
          if (p.id && d.getElementById(p.id) && p.id.indexOf("companion-yt-embed-engine") >= 0) {
            return;
          }
          var s = d.createElement("script");
          if (p.id) s.id = p.id + "-mounted";
          if (p.src) {
            s.src = p.src;
            s.async = false;
          } else {
            s.textContent = p.text;
          }
          wrap.appendChild(s);
        });
        status("");
        try {
          d.dispatchEvent(
            new CustomEvent("clarity:tab-mounted", { detail: { tab: tab, root: wrap } })
          );
        } catch (e) {}
        /* Phase B: shell YT scan after mount */
        try {
          if (w.ClarityYTEngine && typeof w.ClarityYTEngine.scan === "function") {
            setTimeout(function () { w.ClarityYTEngine.scan(wrap); }, 40);
          }
        } catch (e2) {}
        persistTab(tab);
        setTimeout(stripDupBasmala, 0);
        setTimeout(stripDupBasmala, 120);
      })
      .catch(function (err) {
        mount.innerHTML =
          '<div class="cs-plaque"><h2>Could not load tab</h2><p class="lead">' +
          String(err && err.message ? err.message : err) +
          '</p><p class="disc">Educational only — not a fatwa.</p></div>';
        status("Load error");
      });
  }

  function bind() {
    d.querySelectorAll(".cs-door [data-rail-tab]").forEach(function (btn) {
      btn.addEventListener("click", function (ev) {
        ev.preventDefault();
        mountTab(btn.getAttribute("data-rail-tab"));
      });
    });
    d.querySelectorAll("[data-cs-path]").forEach(function (btn) {
      btn.addEventListener("click", function (ev) {
        /* path progress may own locked tiles; still re-mount current tab */
        setTimeout(function () {
          try {
            setPath(btn.getAttribute("data-cs-path"));
          } catch (e) {}
          mountTab(getTab());
        }, 0);
      });
    });
    w.addEventListener("hashchange", function () {
      mountTab(getTab());
    });
    w.addEventListener("popstate", function () {
      mountTab(getTab());
    });
    w.addEventListener("pageshow", function (ev) {
      /* bfcache / mobile refresh restore — do not bounce healthy mounts to reminder */
      var t = getTab();
      if (!t || t === "reminder") {
        /* prefer body / mounted marker over default reminder when storage empty mid-refresh */
        try {
          var m = d.getElementById("cs-mount");
          var wrap = m && m.querySelector("[data-cs-mounted]");
          var cur = (wrap && wrap.getAttribute("data-cs-mounted")) || d.body.getAttribute("data-active-tab") || "";
          cur = normalizeTab(cur);
          if (cur && cur !== "reminder") t = cur;
        } catch (eR) {}
      }
      persistTab(t);
      try {
        var m2 = d.getElementById("cs-mount");
        var wrap2 = m2 && m2.querySelector("[data-cs-mounted]");
        var have = wrap2 && wrap2.getAttribute("data-cs-mounted");
        if (have === t && m2 && (m2.innerHTML || "").length > 400) {
          return; /* already showing the right tab */
        }
      } catch (eH) {}
      if ((d.body.getAttribute("data-active-tab") || "") !== t) {
        mountTab(t);
      } else if (!d.getElementById("cs-mount") || !(d.getElementById("cs-mount").innerHTML || "").trim()) {
        mountTab(t);
      }
    });
    w.addEventListener("pagehide", function () {
      try {
        persistTab(d.body.getAttribute("data-active-tab") || getTab());
      } catch (e) {}
    });
    w.addEventListener("beforeunload", function () {
      try {
        persistTab(d.body.getAttribute("data-active-tab") || getTab());
      } catch (e) {}
    });
  }

  function boot() {
    d.documentElement.setAttribute("data-clarity-room", "companion");
    setPath(getPath());
    bind();
    var tab = getTab();
    persistTab(tab);
    mountTab(tab);
  }

  w.ClarityCompanionShell = {
    mountTab: mountTab,
    getTab: getTab,
    getPath: getPath,
    setPath: setPath,
    persistTab: persistTab,
    version: "20261208STICKY2"
  };
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
})(window, document);

/* === §S1 Democratic isolation net · GOV-20261211 · BUILD_SEAL === */
(function (w, d) {
  "use strict";
  if (w.__CLARITY_S1_ISOLATION__ === "1") return;
  w.__CLARITY_S1_ISOLATION__ = "1";

  /** Two-tier power map — shell must not expand beyond this */
  w.ClarityShellPowers = Object.freeze({
    tier: 1,
    role: "skeleton",
    may: Object.freeze(["route", "mount", "runAllScripts", "dispatchMounted", "chrome"]),
    mustNot: Object.freeze([
      "stripTabSections",
      "capTabScripts",
      "ownTabCurriculum",
      "captureTabDrawers",
      "injectTabFortifiers"
    ]),
    contract: "GOV-20261211",
    clause: "S1"
  });

  w.ClarityTabPowers = Object.freeze({
    tier: 2,
    role: "curriculum",
    may: Object.freeze([
      "sections", "drawers", "engines", "memeStudio", "quiz", "calligraphy",
      "localStorage", "fetchEducational"
    ]),
    contract: "GOV-20261211"
  });

  function markIsolation() {
    var mount = d.getElementById("cs-mount");
    if (mount) {
      mount.setAttribute("data-shell-tier", "1");
      mount.setAttribute("data-s1", "1");
    }
    var body = mount && mount.querySelector("[data-cs-tab-body], [data-cs-mounted]");
    if (body) {
      body.setAttribute("data-tab-tier", "2");
      body.setAttribute("data-upgrade-isolate", "1");
    }
    /* Notes meme / craft islands — do not touch from shell */
    ["meme-section", "notes-local-directory", "rp-root", "fiqh-quiz-card"].forEach(function (id) {
      var el = d.getElementById(id);
      if (el) {
        el.setAttribute("data-tab-owned", "1");
        el.setAttribute("data-shell-hands-off", "1");
      }
    });
  }

  /** Ban residual path-vis from stripping nodes if a leftover asset loads */
  function guardAgainstStrip() {
    var mount = d.getElementById("cs-mount");
    if (!mount || mount.__s1Guard) return;
    mount.__s1Guard = true;
    try {
      var obs = new MutationObserver(function (muts) {
        muts.forEach(function (m) {
          if (m.type === "childList" && m.removedNodes && m.removedNodes.length) {
            m.removedNodes.forEach(function (n) {
              if (n.nodeType === 1 && n.id && /^(rp-|meme-|tafseer|fiqh|reminder)/.test(n.id)) {
                /* re-attach if a fortifier yanked a tab section */
                try {
                  if (!d.getElementById(n.id) && m.target && m.target.appendChild) {
                    m.target.appendChild(n);
                    w.__S1_REATTACH__ = (w.__S1_REATTACH__ || 0) + 1;
                  }
                } catch (e) {}
              }
            });
          }
        });
      });
      obs.observe(mount, { childList: true, subtree: true });
    } catch (e) {}
  }

  function boot() {
    markIsolation();
    guardAgainstStrip();
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  d.addEventListener("clarity:tab-mounted", function () {
    setTimeout(boot, 50);
    setTimeout(boot, 400);
  });
})(window, document);

