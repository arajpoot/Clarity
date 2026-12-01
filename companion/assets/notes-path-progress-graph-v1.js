/*! notes-path-progress-graph-v1.js
 * Notes tab visual path tracker · reads clarity_path_v1
 * Educational path only — not a fatwa · not a grade of īmān
 */
(function (w, d) {
  "use strict";
  if (w.__NOTES_PATH_PROGRESS_GRAPH_V1__) return;
  w.__NOTES_PATH_PROGRESS_GRAPH_V1__ = "20261130NPP";

  var KEY = "clarity_path_v1";
  var STAGES = [
    { id: "seeker", name: "Seeker", sub: "Wake the heart" },
    { id: "new_muslim", name: "New Muslim", sub: "Establish pillars" },
    { id: "practicing", name: "Daily", sub: "Craft & consistency" },
    { id: "dai", name: "Daʿī", sub: "Transmit light" }
  ];
  var RITE_META = [
    { id: "quiz_seeker", label: "Quiz rite · Seeker → New Muslim", href: "/craft/quiz/?from=path&rite=seeker" },
    { id: "tajweed_basic", label: "Tajweed rite · → Daily", href: "/craft/tajweed/?from=path&rite=basic" },
    { id: "meme_dai", label: "Meme export · → Daʿī", href: "/craft/meme/?from=path&rite=dai" }
  ];

  function norm(g) {
    g = String(g || "seeker").toLowerCase().replace(/\s+/g, "_");
    if (g === "daily" || g === "daily_muslim") return "practicing";
    if (g === "new" || g === "newmuslim") return "new_muslim";
    return g;
  }
  function idx(s) {
    for (var i = 0; i < STAGES.length; i++) if (STAGES[i].id === norm(s)) return i;
    return 0;
  }
  function load() {
    if (w.ClarityPathProgress && ClarityPathProgress.load) {
      try {
        return ClarityPathProgress.load();
      } catch (e) {}
    }
    try {
      var o = JSON.parse(localStorage.getItem(KEY) || "null");
      if (o && typeof o === "object") {
        o.stage = norm(o.stage || "seeker");
        o.rites = o.rites || {};
        o.unlockedAll = !!o.unlockedAll;
        return o;
      }
    } catch (e2) {}
    return { stage: "seeker", rites: {}, unlockedAll: false };
  }

  function ensure() {
    var host = d.querySelector("[data-cs-tab-body], article, body");
    if (!host) return null;
    var el = d.getElementById("notes-path-progress");
    if (el) return el;
    el = d.createElement("section");
    el.id = "notes-path-progress";
    el.className = "cs-plaque npp-root";
    el.setAttribute("data-path-min", "seeker");
    el.setAttribute("aria-label", "Learning path progression");
    el.innerHTML =
      '<div class="npp-plaque">' +
      '<p class="npp-kicker">On this device · path tracker</p>' +
      '<h2 class="npp-title">Learning path progression</h2>' +
      '<p class="npp-lead">Solid nodes are open or completed. Grey nodes are ahead — open them through Craft rites, or use study without path lock.</p>' +
      '<div class="npp-track" id="npp-track" role="list"></div>' +
      '<p class="npp-bridge" id="npp-bridge"></p>' +
      '<ul class="npp-rites" id="npp-rites"></ul>' +
      '<div class="npp-actions" id="npp-actions"></div>' +
      '<p class="npp-disc">Educational path only — not a fatwa · not a grade of īmān. Notes &amp; About stay open on every stage.</p>' +
      "</div>";
    var hero = host.querySelector(".cs-tab-hero, header");
    var sub = host.querySelector(".notes-subnav");
    if (sub && sub.parentNode) sub.parentNode.insertBefore(el, sub.nextSibling);
    else if (hero && hero.parentNode) hero.parentNode.insertBefore(el, hero.nextSibling);
    else host.insertBefore(el, host.firstChild);
    return el;
  }

  function paint() {
    ensure();
    var st = load();
    var cur = idx(st.stage);
    var all = !!st.unlockedAll;
    var track = d.getElementById("npp-track");
    if (!track) return;
    track.innerHTML = "";
    STAGES.forEach(function (s, i) {
      var node = d.createElement("div");
      node.className = "npp-node";
      node.setAttribute("role", "listitem");
      var status = "Ahead";
      if (all || i < cur) {
        node.classList.add("is-done");
        status = i < cur ? "Completed" : "Open";
      }
      if (!all && i === cur) {
        node.classList.add("is-current");
        status = "Current";
      }
      if (!all && i === cur + 1) {
        node.classList.add("is-next");
        status = "Next";
      }
      if (all && i === STAGES.length - 1) {
        node.classList.add("is-current");
        status = "Full open";
      }
      node.innerHTML =
        '<div class="npp-dot" aria-hidden="true"></div>' +
        '<p class="npp-name">' +
        s.name +
        "</p>" +
        '<p class="npp-sub">' +
        s.sub +
        "</p>" +
        '<p class="npp-status">' +
        status +
        "</p>";
      track.appendChild(node);
    });

    var bridge = d.getElementById("npp-bridge");
    if (bridge) {
      if (all) {
        bridge.textContent = "Path lock is off — full Companion shelf is open. Rites below still record practice if you use them.";
      } else if (cur >= STAGES.length - 1) {
        bridge.textContent = "You are on Daʿī — full content shelf. Craft can still deepen transmission skills.";
      } else {
        var next = STAGES[cur + 1];
        bridge.textContent =
          "Next shelf: " +
          next.name +
          " · " +
          next.sub +
          ". Complete the matching Craft rite, then return — this graph updates from local storage.";
      }
    }

    var rites = d.getElementById("npp-rites");
    if (rites) {
      rites.innerHTML = "";
      RITE_META.forEach(function (r) {
        var li = d.createElement("li");
        var done = st.rites && st.rites[r.id];
        if (done) li.classList.add("is-done");
        li.innerHTML =
          "<span>" +
          r.label +
          (done ? " · recorded" : " · pending") +
          '</span> <a class="npp-btn soft" style="padding:.2rem .55rem;font-size:.72rem" href="' +
          r.href +
          '">Open</a>';
        rites.appendChild(li);
      });
    }

    var actions = d.getElementById("npp-actions");
    if (actions) {
      actions.innerHTML = "";
      var a = d.createElement("a");
      a.className = "npp-btn";
      a.href = "/companion/";
      a.textContent = "Path tiles on Companion home";
      actions.appendChild(a);
      if (!all) {
        var b = d.createElement("button");
        b.type = "button";
        b.className = "npp-btn soft";
        b.textContent = "Study without path lock";
        b.addEventListener("click", function () {
          if (w.ClarityPathProgress && ClarityPathProgress.unlockAll) {
            ClarityPathProgress.unlockAll();
          } else {
            try {
              var o = load();
              o.unlockedAll = true;
              localStorage.setItem(KEY, JSON.stringify(o));
            } catch (e) {}
          }
          paint();
        });
        actions.appendChild(b);
      }
    }
  }

  function boot() {
    if ((d.body && d.body.getAttribute("data-cs-tab") === "notes") || (w.location.pathname || "").indexOf("/notes") >= 0) {
      paint();
    }
    d.addEventListener("clarity:tab-mounted", function (ev) {
      var t = (ev.detail && ev.detail.tab) || "";
      if (t === "notes" || (d.body && d.body.getAttribute("data-cs-tab") === "notes")) paint();
    });
    d.addEventListener("clarity:path-stage", paint);
    d.addEventListener("clarity:path-rite", paint);
    w.addEventListener("storage", function (e) {
      if (e.key === KEY) paint();
    });
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
})(window, document);
