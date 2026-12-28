/*! companion-reflection-sahaba-desk-v1 · SAHABA-MEDIA-TAB-GREEN-20261228
 * Companions Mirror + Media tab · §M2 shell-loaded · educational only — not a fatwa
 */
(function (w, d) {
  "use strict";
  if (w.__CLARITY_SAHABA_DESK_ENGINE__) {
    /* allow re-bind media loaders after upgrade */
  } else {
    w.__CLARITY_SAHABA_DESK_ENGINE__ = true;
  }

  function wireTabs(root) {
    if (!root) return false;
    if (root.getAttribute("data-sb-wired") === "1") return true;
    var nav = root.querySelector(".sb-nav");
    var panels = root.querySelectorAll(".sb-panel");
    if (!nav || !panels.length) return false;
    function show(id) {
      panels.forEach(function (p) {
        var on = p.getAttribute("data-sb-panel") === id;
        p.classList.toggle("is-open", on);
        if (on) p.removeAttribute("hidden"); else p.setAttribute("hidden", "");
      });
      nav.querySelectorAll("button[data-sb-tab]").forEach(function (b) {
        var on = b.getAttribute("data-sb-tab") === id;
        b.setAttribute("aria-selected", on ? "true" : "false");
        b.classList.toggle("is-on", on);
      });
    }
    nav.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-sb-tab]");
      if (!b || !nav.contains(b)) return;
      e.preventDefault(); e.stopPropagation();
      show(b.getAttribute("data-sb-tab"));
    });
    root.setAttribute("data-sb-wired", "1");
    show("message");
    return true;
  }

  function wireMedia(root) {
    if (!root) return;
    root.querySelectorAll("[data-sb-load-list]").forEach(function (btn) {
      if (btn.getAttribute("data-sb-load-wired") === "1") return;
      btn.setAttribute("data-sb-load-wired", "1");
      btn.addEventListener("click", function (e) {
        e.preventDefault(); e.stopPropagation();
        var list = btn.getAttribute("data-sb-load-list");
        var host = root.querySelector('[data-sb-frame-for="' + list + '"]');
        if (!host || !list) return;
        host.innerHTML = "";
        var ifr = d.createElement("iframe");
        ifr.title = btn.getAttribute("data-sb-title") || "Educational playlist";
        ifr.src = "https://www.youtube-nocookie.com/embed/videoseries?list=" + encodeURIComponent(list) + "&rel=0&modestbranding=1&playsinline=1";
        ifr.loading = "lazy";
        ifr.allow = "accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen";
        ifr.setAttribute("allowfullscreen", "");
        ifr.referrerPolicy = "strict-origin-when-cross-origin";
        ifr.style.cssText = "position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:12px";
        host.appendChild(ifr);
        btn.textContent = "Player loaded";
        btn.disabled = true;
      });
    });
  }

  function tryWire() {
    var root = d.getElementById("reflection-sahaba-desk");
    if (!root) return;
    wireTabs(root);
    wireMedia(root);
  }

  d.addEventListener("click", function (e) {
    var b = e.target.closest("#reflection-sahaba-desk button[data-sb-tab]");
    if (!b) return;
    var root = d.getElementById("reflection-sahaba-desk");
    if (!root) return;
    wireTabs(root);
    var id = b.getAttribute("data-sb-tab");
    if (!id) return;
    e.preventDefault(); e.stopPropagation();
    root.querySelectorAll(".sb-panel").forEach(function (p) {
      var on = p.getAttribute("data-sb-panel") === id;
      p.classList.toggle("is-open", on);
      if (on) p.removeAttribute("hidden"); else p.setAttribute("hidden", "");
    });
    root.querySelectorAll(".sb-nav button[data-sb-tab]").forEach(function (btn) {
      var on = btn.getAttribute("data-sb-tab") === id;
      btn.setAttribute("aria-selected", on ? "true" : "false");
      btn.classList.toggle("is-on", on);
    });
    if (id === "media") wireMedia(root);
  }, true);

  d.addEventListener("clarity:tab-mounted", function () {
    tryWire(); setTimeout(tryWire, 50); setTimeout(tryWire, 300);
  });
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", tryWire);
  else tryWire();
  w.addEventListener("load", function () { setTimeout(tryWire, 100); });
  function watchMount() {
    var m = d.getElementById("cs-mount") || d.querySelector("[data-cs-mount]");
    if (!m || m.getAttribute("data-sb-mo") === "1") return;
    m.setAttribute("data-sb-mo", "1");
    try { new MutationObserver(function () { tryWire(); }).observe(m, { childList: true, subtree: true }); } catch (e) {}
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", watchMount);
  else watchMount();
  setTimeout(watchMount, 500);
})(window, document);
