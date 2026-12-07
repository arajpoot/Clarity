/*! companion-yt-embed-engine-v1 · Phase B shell brain 20261206AF
 * Click-to-load, registry, scan on clarity:tab-mounted
 * Educational only — not a fatwa
 */
(function (w, d) {
  "use strict";
  w.__COMPANION_YT_ENGINE_V1__ = "20261206AF";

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

  function loadBox(box) {
    if (!box) return;
    var fr = box.querySelector("iframe");
    if (!fr) return;
    var ds = fr.getAttribute("data-src") || "";
    if (!ds) {
      var id = box.getAttribute("data-embed-id") || "";
      if (REGISTRY[id]) ds = toSrc(REGISTRY[id]);
    }
    if (!ds) return;
    fr.setAttribute("data-src", ds);
    fr.setAttribute("src", ds);
    fr.style.cssText = "position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:12px";
    box.classList.add("is-yt-loaded");
    var frame = box.querySelector(".rp-yt-frame");
    if (frame) frame.style.display = "block";
    var btn = box.querySelector(".rp-yt-load-btn");
    if (btn) {
      btn.textContent = "✓ Playing";
      btn.disabled = true;
    }
  }

  function wireBox(box) {
    if (!box || box.__ytAF) return;
    box.__ytAF = true;
    var fr = box.querySelector("iframe");
    if (fr) {
      var ds = fr.getAttribute("data-src") || fr.getAttribute("src") || "";
      if (ds && ds.indexOf("youtube") >= 0) {
        fr.setAttribute("data-src", ds);
        if (fr.getAttribute("src") !== "about:blank") fr.setAttribute("src", "about:blank");
      }
    }
    var btn = box.querySelector(".rp-yt-load-btn");
    if (!btn) {
      btn = d.createElement("button");
      btn.type = "button";
      btn.className = "rp-yt-load-btn";
      btn.textContent = "▶ Load player";
      var title = box.querySelector(".rp-yt-title");
      if (title) title.insertAdjacentElement("afterend", btn);
      else box.insertBefore(btn, box.firstChild);
    }
    btn.addEventListener("click", function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      loadBox(box);
    });
  }

  function fillSlot(slot, value) {
    if (!slot || !value) return;
    var src = /^PL/.test(value)
      ? "https://www.youtube-nocookie.com/embed/videoseries?list=" + encodeURIComponent(value) + "&rel=0&modestbranding=1&playsinline=1"
      : String(value).indexOf("video:") === 0
        ? "https://www.youtube-nocookie.com/embed/" + String(value).slice(6) + "?rel=0&modestbranding=1&playsinline=1"
        : /^http/.test(value)
          ? value.replace("://www.youtube.com/embed", "://www.youtube-nocookie.com/embed")
          : "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(value) + "?rel=0&modestbranding=1&playsinline=1";
    slot.innerHTML =
      '<div style="position:relative;width:100%;aspect-ratio:16/9;max-height:min(56vw,360px);background:#0a1410;border-radius:12px;overflow:hidden">' +
      '<iframe src="' + src + '" title="Educational lecture" loading="lazy" allow="accelerometer;autoplay;clipboard-write;encrypted-media;gyroscope;picture-in-picture;fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe></div>' +
      '<p style="font-size:.72rem;opacity:.85;margin:.35rem 0 0">Educational only — not a fatwa</p>';
  }

  w.loadYaqeenPlayer = function () {
    var sel = d.getElementById("yaqeen-select"); if (!sel) return;
    fillSlot(sel.parentElement && sel.parentElement.querySelector(".cs-yt-slot"), sel.value);
  };
  w.loadFarhatPlayer = function () {
    var sel = d.getElementById("farhat-select"); if (!sel) return;
    var host = d.getElementById("farhat-player-host") || (sel.parentElement && sel.parentElement.querySelector(".cs-yt-slot"));
    fillSlot(host, sel.value);
  };
  w.loadIshaqPlayer = function () {
    var sel = d.getElementById("ishaq-select"); if (!sel) return;
    var host = d.getElementById("ishaq-player-host") || (sel.parentElement && sel.parentElement.querySelector(".cs-yt-slot"));
    fillSlot(host, sel.value);
  };
  w.sealedLoadEp = function () {
    var sel = d.getElementById("sealed-ep"); if (!sel) return;
    var v = sel.value || "PLH3gvuJis52OnlUkdat0ECcZVJ3lnJzuZ";
    if (v === "videoseries") v = "PLH3gvuJis52OnlUkdat0ECcZVJ3lnJzuZ";
    var host = d.getElementById("sealed-player-host");
    if (!host) {
      host = d.createElement("div");
      host.id = "sealed-player-host";
      if (sel.parentNode) sel.parentNode.insertBefore(host, sel.nextSibling);
    }
    fillSlot(host, v);
  };

  function scan(root) {
    root = root || d.getElementById("cs-mount") || d;
    root.querySelectorAll(".rp-yt-open").forEach(wireBox);
    root.querySelectorAll("details.clarity-embed-fold").forEach(function (fold) {
      if (fold.__ytAF) return;
      fold.__ytAF = true;
      fold.addEventListener("toggle", function () {
        if (!fold.open) return;
        fold.querySelectorAll("iframe[data-src]").forEach(function (fr) {
          var ds = fr.getAttribute("data-src");
          if (ds) fr.setAttribute("src", ds);
        });
      });
    });
  }

  d.addEventListener("clarity:tab-mounted", function (ev) {
    var root = (ev.detail && ev.detail.root) || d.getElementById("cs-mount");
    setTimeout(function () { scan(root); }, 30);
  });
  d.addEventListener("click", function (ev) {
    var btn = ev.target && ev.target.closest && ev.target.closest(".rp-yt-load-btn");
    if (!btn) return;
    var box = btn.closest(".rp-yt-open");
    if (box) loadBox(box);
  }, true);

  function boot() { scan(); }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  setTimeout(boot, 100);

  w.ClarityYTEngine = { scan: scan, loadBox: loadBox, registry: REGISTRY, version: "20261206AF" };
})(window, document);
