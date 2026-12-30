/*! companion-action-commanders-desk-v1 · COMMANDERS-PROPHET-MEDIA-GREEN-20261228
 * Commanders of Trust + Prophet leadership + Media · §M2
 * Educational only — not a fatwa · not military advice · not a call to violence
 */
(function (w, d) {
  "use strict";
  w.__CLARITY_COMMANDERS_DESK_ENGINE__ = true;

  function showPanel(root, id) {
    if (!root || !id) return;
    root.querySelectorAll(".cd-panel").forEach(function (p) {
      var on = p.getAttribute("data-cd-panel") === id;
      p.classList.toggle("is-open", on);
      if (on) p.removeAttribute("hidden"); else p.setAttribute("hidden", "");
    });
    root.querySelectorAll(".cd-nav button[data-cd-tab]").forEach(function (b) {
      var on = b.getAttribute("data-cd-tab") === id;
      b.setAttribute("aria-selected", on ? "true" : "false");
      b.classList.toggle("is-on", on);
    });
  }

  function wire(root) {
    if (!root) return false;
    if (root.getAttribute("data-cd-wired") === "1") return true;
    var nav = root.querySelector(".cd-nav");
    if (!nav) return false;
    nav.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-cd-tab]");
      if (!b || !nav.contains(b)) return;
      e.preventDefault(); e.stopPropagation();
      showPanel(root, b.getAttribute("data-cd-tab"));
    });
    root.setAttribute("data-cd-wired", "1");
    showPanel(root, "message");
    return true;
  }

  function wireMedia(root) {
    if (!root) return;
    root.querySelectorAll("[data-cd-load-yt]").forEach(function (btn) {
      if (btn.getAttribute("data-cd-load-wired") === "1") return;
      btn.setAttribute("data-cd-load-wired", "1");
      btn.addEventListener("click", function (e) {
        e.preventDefault(); e.stopPropagation();
        var id = btn.getAttribute("data-cd-load-yt");
        var host = root.querySelector('[data-cd-frame-for="' + id + '"]');
        if (!host || !id) return;
        host.innerHTML = "";
        var ifr = d.createElement("iframe");
        ifr.title = btn.getAttribute("data-cd-title") || "Educational media";
        var isList = id.indexOf("PL") === 0 || id.indexOf("list=") === 0;
        ifr.src = isList
          ? "https://www.youtube-nocookie.com/embed/videoseries?list=" + encodeURIComponent(id.replace(/^list=/, "")) + "&rel=0&modestbranding=1"
          : "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?rel=0&modestbranding=1";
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
    var root = d.getElementById("action-commanders-desk");
    if (!root) return;
    wire(root);
    wireMedia(root);
  }

  d.addEventListener("click", function (e) {
    var b = e.target.closest("#action-commanders-desk button[data-cd-tab]");
    if (!b) return;
    var root = d.getElementById("action-commanders-desk");
    if (!root) return;
    wire(root);
    e.preventDefault(); e.stopPropagation();
    showPanel(root, b.getAttribute("data-cd-tab"));
    if (b.getAttribute("data-cd-tab") === "media") wireMedia(root);
  }, true);

  d.addEventListener("clarity:tab-mounted", function () {
    tryWire(); setTimeout(tryWire, 50); setTimeout(tryWire, 300);
  });
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", tryWire);
  else tryWire();
  w.addEventListener("load", function () { setTimeout(tryWire, 100); });
  function watchMount() {
    var m = d.getElementById("cs-mount") || d.querySelector("[data-cs-mount]");
    if (!m || m.getAttribute("data-cd-mo") === "1") return;
    m.setAttribute("data-cd-mo", "1");
    try { new MutationObserver(function () { tryWire(); }).observe(m, { childList: true, subtree: true }); } catch (e) {}
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", watchMount);
  else watchMount();
  setTimeout(watchMount, 500);
})(window, document);
