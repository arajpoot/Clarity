/*! companion-meme-host-v1 · HK5 nuke blockers · educational only */
(function (w, d) {
  "use strict";
  // Allow re-boot after prior host versions
  w.__COMPANION_MEME_HOST_V2__ = true;
  w.__COMPANION_MEME_HOST_HK5__ = true;

  function frame() { return d.getElementById("cs-meme-frame"); }
  function mount() { return d.getElementById("cs-meme-mount"); }
  function section() { return d.getElementById("meme-section"); }

  function status(msg) {
    var el = d.getElementById("cs-meme-host-status");
    if (el) el.textContent = msg || "";
  }

  function ensureSrc() {
    var fr = frame();
    if (!fr) return;
    var want = "/companion/meme/?embed=1";
    var cur = fr.getAttribute("src") || "";
    if (!cur || cur === "about:blank" || cur.indexOf("/companion/meme/") < 0) {
      fr.setAttribute("src", want);
    }
  }

  function forceVisible() {
    var sec = section();
    var m = mount();
    var fr = frame();
    if (sec) {
      sec.setAttribute("data-path-gate", "open");
      sec.removeAttribute("hidden");
      try {
        sec.style.removeProperty("display");
        sec.style.setProperty("display", "block", "important");
      } catch (e) {}
    }
    if (m) {
      m.removeAttribute("hidden");
      try {
        m.style.removeProperty("display");
        m.style.setProperty("display", "block", "important");
        m.style.setProperty("min-height", "280px", "important");
        m.style.setProperty("visibility", "visible", "important");
        m.style.setProperty("opacity", "1", "important");
      } catch (e2) {}
    }
    if (fr) {
      try {
        fr.style.setProperty("display", "block", "important");
        fr.style.setProperty("width", "100%", "important");
        fr.style.setProperty("min-height", "280px", "important");
        fr.style.setProperty("border", "0", "important");
      } catch (e3) {}
    }
    ensureSrc();
  }

  function setHeightMode(mode) {
    var m = mount();
    if (!m) return;
    m.classList.remove("is-expanded", "is-compact");
    if (mode === "expand") m.classList.add("is-expanded");
    if (mode === "compact") m.classList.add("is-compact");
    status(mode === "expand" ? "Studio expanded" : "Studio ready");
  }

  function onMessage(ev) {
    try {
      if (!ev || !ev.data || typeof ev.data !== "object") return;
      if (ev.data.source !== "clarity-companion-meme") return;
      if (ev.data.type === "ready") status("Studio ready");
      if (ev.data.type === "height" && typeof ev.data.px === "number") {
        var fr = frame();
        if (fr && ev.data.px > 400 && ev.data.px < 1600) {
          fr.style.height = Math.round(ev.data.px) + "px";
        }
      }
    } catch (e) {}
  }

  function boot() {
    forceVisible();
    status("Notes atelier · studio mounted · educational only — not a fatwa");
    d.addEventListener(
      "click",
      function (ev) {
        var t = ev.target;
        if (!t || !t.closest) return;
        var actBtn = t.closest("[data-meme-host-act]");
        if (actBtn) {
          var act = actBtn.getAttribute("data-meme-host-act");
          if (act === "expand") setHeightMode("expand");
          if (act === "compact") setHeightMode("compact");
          forceVisible();
          return;
        }
        if (t.closest("[data-cs-path],[data-rail-tab]")) {
          setTimeout(forceVisible, 40);
          setTimeout(forceVisible, 200);
        }
      },
      true
    );
    w.addEventListener("message", onMessage);
    var root = d.getElementById("cs-mount");
    if (root && w.MutationObserver) {
      var t = null;
      new MutationObserver(function () {
        if (t) clearTimeout(t);
        t = setTimeout(forceVisible, 50);
      }).observe(root, { childList: true, subtree: true });
    }
    var fr = frame();
    if (fr) {
      fr.addEventListener("load", function () {
        status("Studio frame loaded");
        try {
          fr.contentWindow.postMessage({ source: "clarity-companion-host", type: "embed" }, "*");
        } catch (e) {}
      });
    }
    // Belt-and-braces against late path governance
    setTimeout(forceVisible, 100);
    setTimeout(forceVisible, 500);
    setTimeout(forceVisible, 1500);
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
})(window, document);
