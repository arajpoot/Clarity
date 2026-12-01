/*! notes-path-progress-graph-v1.js · NPP2 robust paint
 * Always paints when #notes-path-progress exists (shell mount safe)
 * Educational path only — not a fatwa · not a grade of īmān
 */
(function (w, d) {
  "use strict";
  if (w.__NOTES_PATH_PROGRESS_GRAPH_V1__ === "20261130NPP2") return;
  w.__NOTES_PATH_PROGRESS_GRAPH_V1__ = "20261130NPP2";

  var KEY = "clarity_path_v1";
  var LEGACY = "cu_companion_path_v1";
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
    if (["seeker", "new_muslim", "practicing", "dai"].indexOf(g) < 0) return "seeker";
    return g;
  }
  function idx(s) {
    for (var i = 0; i < STAGES.length; i++) if (STAGES[i].id === norm(s)) return i;
    return 0;
  }
  function load() {
    if (w.ClarityPathProgress && typeof ClarityPathProgress.load === "function") {
      try {
        var s = ClarityPathProgress.load();
        if (s && s.stage) return s;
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
    try {
      var leg = localStorage.getItem(LEGACY);
      if (leg) return { stage: norm(leg), rites: {}, unlockedAll: false };
    } catch (e3) {}
    return { stage: "seeker", rites: {}, unlockedAll: false };
  }

  function paint() {
    var root = d.getElementById("notes-path-progress");
    if (!root) return false;
    var st = load();
    var cur = idx(st.stage);
    var all = !!st.unlockedAll;
    var track = d.getElementById("npp-track");
    if (!track) {
      track = d.createElement("div");
      track.id = "npp-track";
      track.className = "npp-track";
      track.setAttribute("role", "list");
      var plaque = root.querySelector(".npp-plaque") || root;
      var lead = plaque.querySelector(".npp-lead");
      if (lead && lead.nextSibling) plaque.insertBefore(track, lead.nextSibling);
      else plaque.appendChild(track);
    }
    track.innerHTML = "";
    STAGES.forEach(function (s, i) {
      var node = d.createElement("div");
      node.className = "npp-node";
      node.setAttribute("role", "listitem");
      var status = "Ahead";
      if (all) {
        node.classList.add("is-done");
        status = "Open";
        if (i === STAGES.length - 1) {
          node.classList.add("is-current");
          status = "Full open";
        }
      } else {
        if (i < cur) {
          node.classList.add("is-done");
          status = "Completed";
        } else if (i === cur) {
          node.classList.add("is-current");
          status = "Current";
        } else if (i === cur + 1) {
          node.classList.add("is-next");
          status = "Next";
        }
      }
      node.innerHTML =
        '<div class="npp-dot" aria-hidden="true"></div>' +
        '<p class="npp-name">' + s.name + "</p>" +
        '<p class="npp-sub">' + s.sub + "</p>" +
        '<p class="npp-status">' + status + "</p>";
      track.appendChild(node);
    });

    var bridge = d.getElementById("npp-bridge");
    if (bridge) {
      if (all) {
        bridge.textContent =
          "Path lock is off — full Companion shelf is open. Rites below still record practice if you use them.";
      } else if (cur >= STAGES.length - 1) {
        bridge.textContent =
          "You are on Daʿī — full content shelf. Craft can still deepen transmission skills.";
      } else {
        var next = STAGES[cur + 1];
        bridge.textContent =
          "Current: " +
          STAGES[cur].name +
          ". Next shelf: " +
          next.name +
          " · " +
          next.sub +
          ". Complete the Craft rite, then return — this graph updates from this device.";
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
              o.updatedAt = new Date().toISOString();
              localStorage.setItem(KEY, JSON.stringify(o));
            } catch (e) {}
          }
          paint();
        });
        actions.appendChild(b);
      } else {
        var r = d.createElement("button");
        r.type = "button";
        r.className = "npp-btn soft";
        r.textContent = "Return to Seeker path (soft)";
        r.addEventListener("click", function () {
          try {
            if (w.ClarityPathProgress && ClarityPathProgress.setStage) {
              var st2 = load();
              st2.unlockedAll = false;
              st2.stage = "seeker";
              localStorage.setItem(KEY, JSON.stringify(st2));
              localStorage.setItem(LEGACY, "seeker");
            } else {
              localStorage.setItem(
                KEY,
                JSON.stringify({ stage: "seeker", rites: load().rites || {}, unlockedAll: false })
              );
              localStorage.setItem(LEGACY, "seeker");
            }
          } catch (e) {}
          paint();
        });
        actions.appendChild(r);
      }
    }
    root.setAttribute("data-npp-painted", "1");
    return true;
  }

  function boot() {
    paint();
    setTimeout(paint, 50);
    setTimeout(paint, 300);
    setTimeout(paint, 1000);
  }

  d.addEventListener("clarity:tab-mounted", function () {
    setTimeout(paint, 30);
    setTimeout(paint, 200);
  });
  d.addEventListener("clarity:path-stage", function () {
    setTimeout(paint, 20);
  });
  d.addEventListener("clarity:path-rite", function () {
    setTimeout(paint, 20);
  });
  w.addEventListener("storage", function (e) {
    if (!e.key || e.key === KEY || e.key === LEGACY) paint();
  });

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  /* shell may inject body after script */
  if (w.MutationObserver) {
    var mo = new MutationObserver(function () {
      if (d.getElementById("notes-path-progress") && !d.getElementById("notes-path-progress").getAttribute("data-npp-painted")) {
        paint();
      }
    });
    mo.observe(d.documentElement, { childList: true, subtree: true });
    setTimeout(function () {
      try {
        mo.disconnect();
      } catch (e) {}
    }, 8000);
  }
})(window, document);
