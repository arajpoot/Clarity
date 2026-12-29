/*! companion-mount-fortify-v2.js · SHELL-MOUNT-FIX-20261229
 * Fixes:
 * 1) Collect scripts from head+body of tab HTML (v1 body-only lost head engines)
 * 2) Prefer [data-cs-tab-body] / main / body for mount payload
 * 3) Re-run ALL inline scripts every mount (idempotent tabs)
 * 4) External scripts: load once, but always dispatch clarity:tab-mounted after
 * 5) Absolute src from site origin (not /companion/ relative bug for root paths)
 * Educational only — not a fatwa · GOV-20261228-TAWHEED-FORTRESS §M1/§M2
 */
(function (w, d) {
  "use strict";
  /* force upgrade over v1 */
  w.__COMPANION_MOUNT_FORTIFY_V1__ = "superseded-by-v2";
  if (w.__COMPANION_MOUNT_FORTIFY_V2__ === "20261229") return;
  w.__COMPANION_MOUNT_FORTIFY_V2__ = "20261229";

  var RUN_INLINE = true;
  var externalLoaded = {};

  function syntaxSafe(code) {
    try {
      new Function(code);
      return true;
    } catch (e) {
      try {
        console.warn("[mount-fortify-v2] skip bad inline", e && e.message);
      } catch (x) {}
      return false;
    }
  }

  function sanitizeTabHtml(html) {
    html = String(html || "");
    var dt = html.search(/<!DOCTYPE/i);
    var ht = html.search(/<html[\s>]/i);
    var cut = -1;
    if (dt >= 0 && ht >= 0) cut = Math.min(dt, ht);
    else if (dt >= 0) cut = dt;
    else if (ht >= 0) cut = ht;
    if (cut > 0) html = html.slice(cut);
    if (!/<\/body\s*>/i.test(html)) html += "\n</body>";
    if (!/<\/html\s*>/i.test(html)) html += "\n</html>";
    return html;
  }

  function dispatchMounted(tab, wrap) {
    try {
      d.body.setAttribute("data-active-tab", tab || "");
      var detail = { tab: tab, root: wrap || d.getElementById("cs-mount"), fortify: "v2" };
      d.dispatchEvent(new CustomEvent("clarity:tab-mounted", { detail: detail }));
      w.dispatchEvent(new CustomEvent("clarity:tab-mounted", { detail: detail }));
    } catch (e) {}
  }

  function absUrl(src) {
    try {
      if (!src) return src;
      if (/^https?:\/\//i.test(src)) return src;
      if (src.charAt(0) === "/") return w.location.origin + src;
      return new URL(src, w.location.origin + "/companion/").href;
    } catch (e) {
      return src;
    }
  }

  function shouldSkipExternal(src) {
    if (!src) return true;
    return (
      /cloudflareinsights/i.test(src) ||
      /\/companion\/meme\/?\?/i.test(src) ||
      /\/companion\/meme\/?$/i.test(src) ||
      /meme\/\?embed/i.test(src) ||
      /notes-path-progress-graph/i.test(src) ||
      /companion-meme-host/i.test(src) ||
      /companion-notes-island/i.test(src)
    );
  }

  function runScripts(scriptNodes, host) {
    var chain = Promise.resolve();
    scriptNodes.forEach(function (old) {
      chain = chain.then(function () {
        return new Promise(function (resolve) {
          var s = d.createElement("script");
          var src = old.getAttribute("src");
          if (src) {
            if (shouldSkipExternal(src)) {
              resolve();
              return;
            }
            src = absUrl(src);
            /* Always attach onload path; skip network if already loaded */
            if (externalLoaded[src]) {
              resolve();
              return;
            }
            s.src = src;
            s.async = false;
            if (old.getAttribute("defer") != null) s.defer = true;
            s.onload = function () {
              externalLoaded[src] = true;
              resolve();
            };
            s.onerror = function () {
              resolve();
            };
            (host || d.body).appendChild(s);
          } else if (RUN_INLINE) {
            var code = old.textContent || old.innerHTML || "";
            if (!String(code).trim()) {
              resolve();
              return;
            }
            if (!syntaxSafe(code)) {
              resolve();
              return;
            }
            s.textContent =
              "try{\n" + code + "\n}catch(e){try{console.warn('[mount-inline-v2]',e)}catch(x){}}";
            try {
              (host || d.body).appendChild(s);
            } catch (e2) {}
            resolve();
          } else {
            resolve();
          }
        });
      });
    });
    return chain;
  }

  function collectScripts(doc) {
    var list = [];
    try {
      var head = doc.head;
      var body = doc.body;
      if (head) {
        Array.prototype.forEach.call(head.querySelectorAll("script"), function (s) {
          list.push(s);
        });
      }
      if (body) {
        Array.prototype.forEach.call(body.querySelectorAll("script"), function (s) {
          list.push(s);
        });
      }
    } catch (e) {}
    return list;
  }

  function pickBody(doc) {
    return (
      doc.querySelector("[data-cs-tab-body]") ||
      doc.querySelector("main.cs-tab-main") ||
      doc.querySelector("main") ||
      doc.body
    );
  }

  function fortifyMountHTML(mount, html, tab) {
    var doc = new DOMParser().parseFromString(sanitizeTabHtml(html), "text/html");
    var body = pickBody(doc);
    var scripts = collectScripts(doc);
    /* detach scripts from body clone payload */
    scripts.forEach(function (s) {
      try {
        s.parentNode && s.parentNode.removeChild(s);
      } catch (e) {}
    });
    /* also strip script tags left inside body element */
    try {
      Array.prototype.forEach.call(body.querySelectorAll("script"), function (s) {
        s.parentNode && s.parentNode.removeChild(s);
      });
    } catch (e2) {}

    mount.innerHTML = "";
    var wrap = d.createElement("div");
    wrap.setAttribute("data-cs-mounted", tab || "");
    wrap.setAttribute("data-mount-fortify", "v2");
    wrap.innerHTML = body.innerHTML;
    mount.appendChild(wrap);

    return runScripts(scripts, wrap).then(function () {
      dispatchMounted(tab, wrap);
      try {
        if (w.ClarityCompanionCraft && w.ClarityCompanionCraft.rehydrate)
          w.ClarityCompanionCraft.rehydrate();
      } catch (e3) {}
      /* second pulse for late hydrators (reminder islands, peak, etc.) */
      setTimeout(function () {
        dispatchMounted(tab, wrap);
      }, 120);
      setTimeout(function () {
        dispatchMounted(tab, wrap);
      }, 400);
    });
  }

  function patchShell() {
    var S = w.ClarityCompanionShell;
    if (!S || typeof S.mountTab !== "function") return false;
    if (S.__fortifiedV2) return true;

    var prev = S.mountTab.bind(S);
    S.mountTab = function (tab) {
      tab = tab || "reminder";
      var mount = d.getElementById("cs-mount");
      if (!mount) return prev(tab);
      var status = d.getElementById("cs-mount-status");
      var path = "";
      try {
        path =
          (S.getPath && S.getPath()) ||
          d.documentElement.getAttribute("data-path") ||
          "seeker";
      } catch (e) {
        path = "seeker";
      }
      var url =
        "/companion/tabs/" +
        encodeURIComponent(tab) +
        "/?path=" +
        encodeURIComponent(path) +
        "&_=" +
        Date.now();
      if (status) status.textContent = "Loading " + tab + "…";
      return fetch(url, { credentials: "same-origin", cache: "no-cache" })
        .then(function (r) {
          if (!r.ok) throw new Error("HTTP " + r.status);
          return r.text();
        })
        .then(function (html) {
          return fortifyMountHTML(mount, html, tab).then(function () {
            if (status) status.textContent = "";
            try {
              if (w.ClarityContentStreamV2 && typeof w.ClarityContentStreamV2.apply === "function") {
                w.ClarityContentStreamV2.apply(mount, tab, path);
              }
            } catch (e4) {}
          });
        })
        .catch(function (err) {
          try {
            return prev(tab);
          } catch (e5) {
            mount.innerHTML =
              '<div class="cs-plaque"><h2>Could not load tab</h2><p class="lead">' +
              String((err && err.message) || err) +
              '</p><p class="disc">Educational only — not a fatwa.</p></div>';
          }
        });
    };
    S.__fortifiedV2 = true;
    S.fortifyMountHTML = fortifyMountHTML;
    S.mountFortifyVersion = "v2-20261229";
    return true;
  }

  function boot() {
    if (!patchShell()) {
      var n = 0;
      var iv = setInterval(function () {
        n++;
        if (patchShell() || n > 50) clearInterval(iv);
      }, 40);
    }
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
})(window, document);
