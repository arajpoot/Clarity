/*! companion-yt-embed-engine-v1
 * Central isolated YouTube controller for Companion tabs.
 * - Lazy-load only when a drawer opens (no black empty frames)
 * - Registry by data-embed-id + data-yt-list / data-yt-video / data-src
 * - Survives shell innerHTML mounts via clarity:tab-mounted + MutationObserver
 * Educational only — not a fatwa · not an endorsement of every channel view
 */
(function (w, d) {
  "use strict";
  if (w.__COMPANION_YT_ENGINE_V1__ === "20261205YT1") return;
  w.__COMPANION_YT_ENGINE_V1__ = "20261205YT1";

  /** Known educational playlists / videos used across Companion */
  var REGISTRY = {
    "feature-yt": { type: "video", id: "s17YH8xrCS8", title: "Feature lecture video" },
    "yaqeen-player": { type: "list", id: "PLQ02IYL5pmhHFl7j6wPcFTZmlQvRhsejp", title: "Yaqeen · The Firsts" },
    "ishaq-player": { type: "list", id: "PLH3gvuJis52MDUOlpiilZaJ_TNc8YMZVN", title: "Seerah / khutbah study" },
    "ishaq-player-b": { type: "list", id: "PLH3gvuJis52OnlUkdat0ECcZVJ3lnJzuZ", title: "Classical seerah playlist" },
    "tajalliyat-player": { type: "list", id: "PLsearch", title: "Tajalliyat (prefer Reminder)" },
    "farhat-sahabiyat": { type: "list", id: "PLVnvYMcW6CAEZSZcuwfeTO7EdqpPS3_qs", title: "Seerat-e-Sahabiyat" }
  };

  function nocookieUrl(entry, extra) {
    if (!entry || !entry.id || entry.id === "PLsearch") return "";
    var q = "rel=0&modestbranding=1";
    if (extra) q += "&" + extra;
    if (entry.type === "video") {
      return "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(entry.id) + "?" + q;
    }
    return "https://www.youtube-nocookie.com/embed/videoseries?list=" + encodeURIComponent(entry.id) + "&" + q;
  }

  function resolveSrc(el) {
    if (!el) return "";
    var ds = el.getAttribute("data-src") || "";
    if (ds && ds.indexOf("youtube") >= 0) return ds;
    var list = el.getAttribute("data-yt-list") || el.getAttribute("data-list");
    var vid = el.getAttribute("data-yt-video") || el.getAttribute("data-video");
    if (list) return nocookieUrl({ type: "list", id: list });
    if (vid) return nocookieUrl({ type: "video", id: vid });
    var id = el.getAttribute("data-embed-id") || el.getAttribute("data-embed-host") || "";
    if (id && REGISTRY[id]) return nocookieUrl(REGISTRY[id]);
    var fold = el.closest && el.closest("[data-embed-id], details.clarity-embed-fold");
    if (fold) {
      id = fold.getAttribute("data-embed-id") || "";
      if (id && REGISTRY[id]) return nocookieUrl(REGISTRY[id]);
    }
    return ds || "";
  }

  function ensureIframe(fold) {
    if (!fold) return null;
    var body = fold.querySelector(".clarity-embed-body");
    if (!body) {
      body = d.createElement("div");
      body.className = "clarity-embed-body";
      fold.appendChild(body);
    }
    // scrub broken leftover tags from prior cleanup
    if (/duplicate embed removed/i.test(body.innerHTML) || body.innerHTML.indexOf("</iframe>") >= 0 && !body.querySelector("iframe")) {
      body.innerHTML = "";
    }
    var fr = body.querySelector("iframe.clarity-embed-iframe, iframe");
    if (!fr) {
      fr = d.createElement("iframe");
      fr.className = "clarity-embed-iframe";
      fr.setAttribute("loading", "lazy");
      fr.setAttribute("allowfullscreen", "");
      fr.setAttribute("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture");
      fr.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
      fr.title = "Educational lecture";
      fr.src = "about:blank";
      body.appendChild(fr);
    }
    var src = resolveSrc(fr) || resolveSrc(fold);
    if (src) {
      fr.setAttribute("data-src", src);
      if (!fr.getAttribute("data-src")) fr.setAttribute("data-src", src);
    }
    return fr;
  }

  function activateFold(fold) {
    var fr = ensureIframe(fold);
    if (!fr) return;
    var src = fr.getAttribute("data-src") || resolveSrc(fr) || resolveSrc(fold);
    if (!src) {
      var body = fold.querySelector(".clarity-embed-body");
      if (body && !body.querySelector(".yt-missing")) {
        var p = d.createElement("p");
        p.className = "yt-missing disc";
        p.style.cssText = "font-size:.82rem;padding:.5rem;color:#cfe0d6";
        p.textContent = "No educational video source mapped for this drawer. Open the series link on YouTube, or use Lectures & Series selectors above.";
        body.appendChild(p);
      }
      return;
    }
    fr.setAttribute("data-src", src);
    if (fold.open) {
      if (fr.getAttribute("src") !== src) fr.setAttribute("src", src);
      fr.style.cssText = "display:block;width:100%;aspect-ratio:16/9;border:0;border-radius:12px;background:#0a1410;min-height:200px";
      var body = fold.querySelector(".clarity-embed-body");
      if (body) body.style.cssText = "display:block;margin-top:.5rem";
    } else {
      var cur = fr.getAttribute("src") || "";
      if (cur && cur !== "about:blank") {
        if (!fr.getAttribute("data-src")) fr.setAttribute("data-src", cur);
        fr.setAttribute("src", "about:blank");
      }
      fr.style.cssText = "display:none;height:0";
    }
  }

  function wireSlot(slot) {
    if (!slot || slot.__ytEngineSlot) return;
    slot.__ytEngineSlot = true;
    /* slots filled by select onchange handlers remain valid; engine can fill if data-yt-* present */
    var src = resolveSrc(slot);
    if (src && !slot.querySelector("iframe") && slot.getAttribute("data-autoload") === "1") {
      slot.innerHTML = "";
      var fr = d.createElement("iframe");
      fr.setAttribute("data-src", src);
      fr.src = "about:blank";
      fr.className = "clarity-embed-iframe";
      slot.appendChild(fr);
    }
  }

  function scan(root) {
    root = root || d.getElementById("cs-mount") || d;
    root.querySelectorAll("details.clarity-embed-fold, details.cs-yt-collapse").forEach(function (fold) {
      if (!fold.__ytEngineFold) {
        fold.__ytEngineFold = true;
        fold.addEventListener("toggle", function () {
          activateFold(fold);
        });
      }
      ensureIframe(fold);
      if (fold.open) activateFold(fold);
      else {
        /* keep collapsed: no black frame */
        var body = fold.querySelector(".clarity-embed-body");
        if (body) body.style.cssText = "display:none;height:0;margin:0;padding:0;overflow:hidden";
        var fr = fold.querySelector("iframe");
        if (fr) {
          var s = fr.getAttribute("src") || "";
          if (s && s !== "about:blank") {
            if (!fr.getAttribute("data-src")) fr.setAttribute("data-src", s);
            fr.setAttribute("src", "about:blank");
          }
          fr.style.cssText = "display:none;height:0";
        }
      }
    });
    root.querySelectorAll(".cs-yt-slot, [data-yt-list], [data-yt-video]").forEach(wireSlot);
  }

  function boot() {
    scan();
    var mount = d.getElementById("cs-mount");
    if (mount && w.MutationObserver && !mount.__ytEngineObs) {
      mount.__ytEngineObs = true;
      var t = null;
      new MutationObserver(function () {
        if (t) clearTimeout(t);
        t = setTimeout(function () {
          scan(mount);
        }, 50);
      }).observe(mount, { childList: true, subtree: true });
    }
  }

  d.addEventListener("clarity:tab-mounted", function () {
    setTimeout(function () {
      scan(d.getElementById("cs-mount") || d);
    }, 30);
  });
  d.addEventListener(
    "toggle",
    function (ev) {
      var t = ev.target;
      if (t && t.classList && (t.classList.contains("clarity-embed-fold") || t.classList.contains("cs-yt-collapse"))) {
        activateFold(t);
      }
    },
    true
  );

  w.ClarityYTEngine = {
    scan: scan,
    activateFold: activateFold,
    registry: REGISTRY,
    resolveSrc: resolveSrc,
    version: "20261205YT1"
  };

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  setTimeout(boot, 100);
  setTimeout(boot, 600);
})(window, document);
