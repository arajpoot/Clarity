/*! companion-reminder-seerah-tl.js · Reminder L2 extract · educational only — not a fatwa */
/*! Seerah timeline track mode · GOV-20261211 · educational only — not a fatwa */
(function (w, d) {
  "use strict";
  if (w.__RP_SEERAH_TL_MODE__ === "2") return;
  w.__RP_SEERAH_TL_MODE__ = "2";
  function rebuild(mode) {
    var root = d.getElementById("rp-seerah-timeline");
    var list = w.SEERAH_TIMELINE;
    if (!root || !list || !list.length) return;
    root.setAttribute("data-tl-mode", mode || "all");
    root.innerHTML = "";
    list.forEach(function (item, i) {
      if (mode === "seeker" && item.track && item.track !== "seeker") return;
      var div = d.createElement("div");
      div.className = "seerah-tl-item" + (item.track === "seeker" ? " is-seeker" : "");
      var ah = item.ah ? '<span class="tl-ah">' + item.ah + "</span>" : "";
      var cite = item.cite ? '<p class="tl-cite">' + item.cite + "</p>" : "";
      var links = '<div class="tl-links">';
      if (item.qref) {
        links += '<a href="https://quran.com/' + String(item.qref).replace(":", "/") + '" target="_blank" rel="noopener">Qur’an ' + item.qref + "</a>";
      }
      links += '<a href="https://sunnah.com/" target="_blank" rel="noopener">Sunnah.com</a></div>';
      div.innerHTML =
        '<button type="button" class="seerah-tl-head" data-tl="' + i + '">' +
        '<span class="tl-year">' + (item.year || "") + "</span>" + ah +
        '<span class="tl-title">' + (item.title || "") + "</span>" +
        '<span class="tl-tog">Show more ▾</span></button>' +
        '<div class="seerah-tl-body" hidden>' +
        "<p>" + (item.body || "") + "</p>" +
        (item.more ? "<p>" + item.more + "</p>" : "") +
        cite + links +
        '</div>';
      root.appendChild(div);
    });
    root.querySelectorAll(".seerah-tl-head").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var body = btn.parentNode && btn.parentNode.querySelector(".seerah-tl-body");
        var tog = btn.querySelector(".tl-tog");
        if (!body) return;
        var open = body.hasAttribute("hidden");
        if (open) body.removeAttribute("hidden"); else body.setAttribute("hidden", "");
        if (tog) tog.textContent = open ? "Show less ▴" : "Show more ▾";
      });
    });
  }
  function wire() {
    var bar = d.querySelector(".seerah-tl-track-bar");
    if (!bar || bar.__wired2) return;
    bar.__wired2 = true;
    bar.querySelectorAll("[data-tl-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var mode = btn.getAttribute("data-tl-mode") || "all";
        bar.querySelectorAll("[data-tl-mode]").forEach(function (b) {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        rebuild(mode);
      });
    });
    // initial enrich paint after engine
    setTimeout(function () { rebuild("all"); }, 400);
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", wire);
  else wire();
  try { d.addEventListener("clarity:tab-mounted", function () { setTimeout(wire, 150); }); } catch (e) {}
  w.claritySeerahTimeline = { rebuild: rebuild };
})(window, document);
