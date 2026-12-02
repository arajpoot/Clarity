/*! companion-mount-resilient-v1 · stop Failed-to-fetch storms
 * Serialize mountTab · AbortController · 2 retries · ignore stale aborts
 * Wraps ClarityCompanionShell after fortify/sandbox
 * Companion only · enrichment held
 */
(function (w, d) {
  "use strict";
  function roomOk() {
    try {
      var p = (w.location && w.location.pathname) || "";
      if (p.indexOf("/campus") === 0 || p.indexOf("/amana") === 0 || p.indexOf("/daily") === 0) return false;
      return p.indexOf("/companion") === 0;
    } catch (e) { return false; }
  }
  if (!roomOk()) return;
  if (w.__COMPANION_MOUNT_RESILIENT_V1__) return;
  w.__COMPANION_MOUNT_RESILIENT_V1__ = "20261201R1";

  var TABS = ["reminder", "reality", "reflection", "action", "notes", "about"];
  var seq = 0;
  var inflight = null;
  var lastTab = "";

  function normalize(id) {
    id = String(id || "").toLowerCase().replace(/^#/, "").replace(/^tab-/, "");
    if (id === "journey" || id === "commands" || id === "seerah") id = "reminder";
    if (id === "tajweed" || id === "meme" || id === "callig") id = "action";
    return TABS.indexOf(id) >= 0 ? id : "reminder";
  }

  function status(msg) {
    var el = d.getElementById("cs-mount-status");
    if (el) el.textContent = msg || "";
  }

  function fetchTab(tab, signal, attempt) {
    var url = "/companion/tabs/" + tab + "/?path=" + encodeURIComponent(
      (w.ClarityCompanionShell && w.ClarityCompanionShell.getPath && w.ClarityCompanionShell.getPath()) || "seeker"
    );
    return fetch(url, {
      credentials: "same-origin",
      cache: "default",
      signal: signal
    }).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.text();
    }).catch(function (err) {
      if (err && err.name === "AbortError") throw err;
      if (attempt < 2) {
        return new Promise(function (resolve) {
          setTimeout(resolve, 180 * (attempt + 1));
        }).then(function () {
          return fetchTab(tab, signal, attempt + 1);
        });
      }
      throw err;
    });
  }

  function paint(tab, html) {
    var mount = d.getElementById("cs-mount");
    if (!mount) return;
    var doc = new DOMParser().parseFromString(html, "text/html");
    var body = doc.querySelector("[data-cs-tab-body]") || doc.body;
    mount.innerHTML = "";
    var wrap = d.createElement("div");
    wrap.setAttribute("data-cs-mounted", tab);
    wrap.innerHTML = body ? body.innerHTML : "";
    mount.appendChild(wrap);
    status("");
    try {
      d.body.setAttribute("data-active-tab", tab);
    } catch (e) {}
    d.querySelectorAll(".cs-door [data-rail-tab]").forEach(function (btn) {
      try {
        btn.classList.toggle("is-active", btn.getAttribute("data-rail-tab") === tab);
      } catch (e2) {}
    });
    try {
      if (w.ClarityContentStreamV2 && w.ClarityContentStreamV2.apply) {
        w.ClarityContentStreamV2.apply(mount, tab, w.ClarityCompanionShell && w.ClarityCompanionShell.getPath ? w.ClarityCompanionShell.getPath() : "seeker");
      }
    } catch (e3) {}
    try {
      d.dispatchEvent(new CustomEvent("clarity:tab-mounted", { detail: { tab: tab, root: wrap } }));
    } catch (e4) {}
    /* fortify scripts inside wrap via existing mount-fortify if present */
    try {
      if (w.ClarityMountFortify && typeof w.ClarityMountFortify.runScripts === "function") {
        w.ClarityMountFortify.runScripts(wrap);
      }
    } catch (e5) {}
  }

  function resilientMount(tab) {
    tab = normalize(tab);
    lastTab = tab;
    var my = ++seq;
    if (inflight && typeof inflight.abort === "function") {
      try { inflight.abort(); } catch (e) {}
    }
    var ac = typeof AbortController !== "undefined" ? new AbortController() : null;
    inflight = ac;
    if (w.ClarityCompanionShell && typeof w.ClarityCompanionShell.persistTab === "function") {
      try { w.ClarityCompanionShell.persistTab(tab); } catch (e) {}
    }
    if (w.ClarityTabPersistV2 && typeof w.ClarityTabPersistV2.write === "function") {
      try { w.ClarityTabPersistV2.write(tab); } catch (e2) {}
    }
    status("Loading " + tab + "…");
    return fetchTab(tab, ac ? ac.signal : undefined, 0)
      .then(function (html) {
        if (my !== seq) return; /* stale */
        paint(tab, html);
      })
      .catch(function (err) {
        if (my !== seq) return;
        if (err && err.name === "AbortError") return;
        var mount = d.getElementById("cs-mount");
        if (mount) {
          mount.innerHTML =
            '<div class="cs-plaque" role="alert"><h2>Could not load tab</h2><p class="lead">Failed to fetch · retrying is safe.</p>' +
            '<p><button type="button" class="cs-btn" data-resilient-retry="' +
            tab +
            '">Retry ' +
            tab +
            "</button></p>" +
            '<p class="disc">Educational only — not a fatwa.</p></div>';
        }
        status("Load error");
      });
  }

  function wrapShell() {
    var S = w.ClarityCompanionShell;
    if (!S || S.__resilientWrapped) return false;
    var prev = S.mountTab && S.mountTab.bind(S);
    S.mountTab = function (tab) {
      return resilientMount(tab);
    };
    S.__resilientWrapped = true;
    S.__mountPrev = prev;
    return true;
  }

  d.addEventListener("click", function (ev) {
    var t = ev.target && ev.target.closest && ev.target.closest("[data-resilient-retry]");
    if (!t) return;
    ev.preventDefault();
    resilientMount(t.getAttribute("data-resilient-retry") || lastTab || "reminder");
  });

  var tries = 0;
  var iv = setInterval(function () {
    tries++;
    if (wrapShell() || tries > 60) clearInterval(iv);
  }, 40);

  w.addEventListener("load", function () {
    setTimeout(function () {
      var S = w.ClarityCompanionShell;
      if (S) S.__resilientWrapped = false;
      wrapShell();
    }, 350);
  });

  w.ClarityMountResilient = {
    version: "20261201R1",
    mount: resilientMount,
    wrapShell: wrapShell
  };
})(window, document);
