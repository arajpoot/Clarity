/*! companion-shell-v1 · tab persist + path-aware mount
 * Educational only — not a fatwa.
 */
(function (w, d) {
  "use strict";
  if (w.__COMPANION_SHELL_V1__ === "20261201TAB") return;
  w.__COMPANION_SHELL_V1__ = "20261201TAB";

  var TABS = ["reminder", "reality", "reflection", "action", "notes", "about"];
  var PATHS = ["seeker", "new_muslim", "practicing", "dai"];
  var KEY_TAB = "clarity_companion_tab_v1";
  var KEY_TAB_SESSION = "clarity_companion_tab_sess_v1";
  var KEY_PATH = "clarity_gate_v1";

  function normalizeTab(id) {
    id = String(id || "").toLowerCase().replace(/^#/, "");
    if (id === "journey" || id === "commands" || id === "seerah") id = "reminder";
    if (id === "tajweed" || id === "meme" || id === "callig") id = "action";
    return TABS.indexOf(id) >= 0 ? id : "";
  }
  function normalizePath(p) {
    p = String(p || "").toLowerCase();
    if (p.indexOf("new") >= 0) return "new_muslim";
    if (p.indexOf("dai") >= 0 || p.indexOf("da'i") >= 0) return "dai";
    if (p.indexOf("practic") >= 0 || p.indexOf("daily") >= 0) return "practicing";
    if (p.indexOf("seeker") >= 0) return "seeker";
    return PATHS.indexOf(p) >= 0 ? p : "seeker";
  }

  function getPath() {
    try {
      /* prefer curriculum path key if present */
      var raw = localStorage.getItem("clarity_path_v1");
      if (raw) {
        try {
          var o = JSON.parse(raw);
          if (o && o.stage) return normalizePath(o.stage);
        } catch (e0) {}
      }
      return normalizePath(localStorage.getItem(KEY_PATH) || localStorage.getItem("cu_companion_path_v1") || "seeker");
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

  function getTab() {
    var h = "";
    try {
      h = normalizeTab((w.location.hash || "").replace(/^#/, ""));
    } catch (e) {}
    if (h) return h;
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
      var want = "#" + tab;
      if ((w.location.hash || "") !== want) {
        history.replaceState(null, "", want);
      }
    } catch (e3) {}
    return tab;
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

    var url = "/companion/tabs/" + tab + "/?path=" + encodeURIComponent(getPath());
    status("Loading " + tab + "…");
    return fetch(url, { credentials: "same-origin", cache: "no-cache" })
      .then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.text();
      })
      .then(function (html) {
        var doc = new DOMParser().parseFromString(html, "text/html");
        var body = doc.querySelector("[data-cs-tab-body]") || doc.body;
        mount.innerHTML = "";
        var wrap = d.createElement("div");
        wrap.setAttribute("data-cs-mounted", tab);
        wrap.innerHTML = body.innerHTML;
        mount.appendChild(wrap);
        status("");
        if (w.ClarityContentStreamV2 && typeof w.ClarityContentStreamV2.apply === "function") {
          try {
            w.ClarityContentStreamV2.apply(mount, tab, getPath());
          } catch (e) {}
        }
        if (w.ClarityContentStreamV2 && typeof w.ClarityContentStreamV2.paintFocus === "function") {
          try {
            w.ClarityContentStreamV2.paintFocus(tab, getPath());
          } catch (e2) {}
        }
        try {
          d.dispatchEvent(new CustomEvent("clarity:tab-mounted", { detail: { tab: tab } }));
        } catch (e3) {}
        /* path curriculum owns soft hides — do not let gov force-show */
        if (w.ClarityPathVisibility && typeof w.ClarityPathVisibility.apply === "function") {
          setTimeout(function () {
            try {
              w.ClarityPathVisibility.apply();
            } catch (e4) {}
          }, 40);
        }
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
        ev.preventDefault();
        setPath(btn.getAttribute("data-cs-path"));
        mountTab(getTab());
        if (w.ClarityPathVisibility && w.ClarityPathVisibility.apply) {
          setTimeout(function () {
            try {
              w.ClarityPathVisibility.apply();
            } catch (e) {}
          }, 60);
        }
      });
    });
    w.addEventListener("hashchange", function () {
      mountTab(getTab());
    });
    w.addEventListener("pagehide", function () {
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
    persistTab: persistTab
  };
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
})(window, document);
