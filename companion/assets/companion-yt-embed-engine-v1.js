/*! companion-yt-embed-engine-v1 · Reality solid · educational only — not a fatwa */
(function (w, d) {
  "use strict";
  if (w.__COMPANION_YT_ENGINE_V1__ === "20261206YT2") return;
  w.__COMPANION_YT_ENGINE_V1__ = "20261206YT2";

  var REGISTRY = {
    "feature-yt": { type: "video", id: "s17YH8xrCS8" },
    "yaqeen-player": { type: "list", id: "PLQ02IYL5pmhHFl7j6wPcFTZmlQvRhsejp" },
    "ishaq-player": { type: "list", id: "PLH3gvuJis52MDUOlpiilZaJ_TNc8YMZVN" },
    "ishaq-player-b": { type: "list", id: "PLH3gvuJis52OnlUkdat0ECcZVJ3lnJzuZ" },
    "sealed-nectar": { type: "list", id: "PLH3gvuJis52OnlUkdat0ECcZVJ3lnJzuZ" },
    "farhat-sahabiyat": { type: "list", id: "PLVnvYMcW6CAEZSZcuwfeTO7EdqpPS3_qs" }
  };

  function toSrc(entry) {
    if (!entry || !entry.id) return "";
    if (entry.type === "video")
      return "https://www.youtube-nocookie.com/embed/" + entry.id + "?rel=0&modestbranding=1&playsinline=1";
    return "https://www.youtube-nocookie.com/embed/videoseries?list=" + encodeURIComponent(entry.id) + "&rel=0&modestbranding=1&playsinline=1";
  }

  function resolve(el) {
    if (!el) return "";
    var ds = el.getAttribute("data-src") || "";
    if (ds && ds.indexOf("youtube") >= 0) return ds;
    var list = el.getAttribute("data-yt-list");
    var vid = el.getAttribute("data-yt-video");
    if (list) return toSrc({ type: "list", id: list });
    if (vid) return toSrc({ type: "video", id: vid });
    var id = el.getAttribute("data-embed-id") || "";
    if (REGISTRY[id]) return toSrc(REGISTRY[id]);
    var host = el.closest && el.closest("[data-embed-id],[data-embed-host]");
    if (host) {
      id = host.getAttribute("data-embed-id") || host.getAttribute("data-embed-host") || "";
      if (REGISTRY[id]) return toSrc(REGISTRY[id]);
    }
    return ds;
  }

  function ensureFrame(fold) {
    var body = fold.querySelector(".clarity-embed-body") || fold.querySelector(".rp-yt-frame") || fold;
    var fr = body.querySelector("iframe");
    if (!fr) {
      fr = d.createElement("iframe");
      fr.className = "clarity-embed-iframe";
      fr.setAttribute("loading", "lazy");
      fr.setAttribute("allowfullscreen", "");
      fr.setAttribute("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen");
      fr.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
      fr.title = "Educational lecture";
      body.appendChild(fr);
    }
    var src = resolve(fr) || resolve(fold);
    if (src) fr.setAttribute("data-src", src);
    return fr;
  }

  function activateFold(fold) {
    if (!fold) return;
    var fr = ensureFrame(fold);
    var src = fr.getAttribute("data-src") || resolve(fr) || resolve(fold);
    if (!src) return;
    if (fold.tagName === "DETAILS" && !fold.open) {
      if (fr.getAttribute("src") && fr.getAttribute("src") !== "about:blank") {
        if (!fr.getAttribute("data-src")) fr.setAttribute("data-src", fr.getAttribute("src"));
        fr.setAttribute("src", "about:blank");
      }
      return;
    }
    if (fr.getAttribute("src") !== src) fr.setAttribute("src", src);
  }

  function fillSlot(slot, value) {
    if (!slot || !value) return;
    var src = /^PL/.test(value)
      ? "https://www.youtube-nocookie.com/embed/videoseries?list=" + encodeURIComponent(value) + "&rel=0&modestbranding=1&playsinline=1"
      : String(value).indexOf("video:") === 0
        ? "https://www.youtube-nocookie.com/embed/" + String(value).slice(6) + "?rel=0&modestbranding=1&playsinline=1"
        : /^http/.test(value)
          ? value.replace("youtube.com/embed", "youtube-nocookie.com/embed")
          : "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(value) + "?rel=0&modestbranding=1&playsinline=1";
    slot.innerHTML =
      '<div style="position:relative;width:100%;aspect-ratio:16/9;max-height:min(56vw,360px);background:#0a1410;border-radius:12px;overflow:hidden">' +
      '<iframe src="' + src + '" title="Educational lecture" loading="lazy" allow="accelerometer;autoplay;clipboard-write;encrypted-media;gyroscope;picture-in-picture;fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe></div>' +
      '<p style="font-size:.72rem;opacity:.85;margin:.35rem 0 0">Educational only — not a fatwa</p>';
  }

  /* Global players used by onchange= in Reality HTML */
  w.loadYaqeenPlayer = w.loadYaqeenPlayer || function () {
    var sel = d.getElementById("yaqeen-select"); if (!sel) return;
    var slot = sel.parentElement && sel.parentElement.querySelector(".cs-yt-slot");
    fillSlot(slot, sel.value);
  };
  w.loadFarhatPlayer = w.loadFarhatPlayer || function () {
    var sel = d.getElementById("farhat-select"); if (!sel) return;
    fillSlot(sel.parentElement && sel.parentElement.querySelector(".cs-yt-slot"), sel.value);
  };
  w.loadIshaqPlayer = w.loadIshaqPlayer || function () {
    var sel = d.getElementById("ishaq-select"); if (!sel) return;
    fillSlot(sel.parentElement && sel.parentElement.querySelector(".cs-yt-slot"), sel.value);
  };
  w.sealedLoadEp = function () {
    var sel = d.getElementById("sealed-ep"); if (!sel) return;
    var v = sel.value || "";
    if (!v || v === "videoseries") v = "PLH3gvuJis52OnlUkdat0ECcZVJ3lnJzuZ";
    var host = d.getElementById("sealed-player-host");
    if (!host) {
      host = d.createElement("div");
      host.id = "sealed-player-host";
      sel.parentNode.insertBefore(host, sel.nextSibling);
    }
    fillSlot(host, v);
  };

  function scan(root) {
    root = root || d.getElementById("cs-mount") || d;
    root.querySelectorAll("details.clarity-embed-fold, details.cs-yt-collapse").forEach(function (fold) {
      if (!fold.__yt2) {
        fold.__yt2 = true;
        fold.addEventListener("toggle", function () { activateFold(fold); });
      }
      if (fold.open) activateFold(fold);
    });
  }

  function boot() {
    scan();
    var mount = d.getElementById("cs-mount");
    if (mount && w.MutationObserver && !mount.__yt2obs) {
      mount.__yt2obs = true;
      var t = null;
      new MutationObserver(function () {
        if (t) clearTimeout(t);
        t = setTimeout(function () { scan(mount); }, 40);
      }).observe(mount, { childList: true, subtree: true });
    }
    var sealed = d.getElementById("sealed-ep");
    if (sealed && !sealed.__yt2) {
      sealed.__yt2 = true;
      sealed.addEventListener("change", function () { w.sealedLoadEp(); });
    }
  }

  d.addEventListener("clarity:tab-mounted", function () { setTimeout(boot, 30); });
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  setTimeout(boot, 80);
  setTimeout(boot, 400);

  w.ClarityYTEngine = { scan: scan, registry: REGISTRY, version: "20261206YT2" };
})(window, document);
