/*! notes-path-progress-graph-v1.js · VISUAL graph + live stats */
(function (w, d) {
  "use strict";
  w.__NOTES_PATH_PROGRESS_GRAPH_V1__ = "20261201ISLAND";

  var KEY = "clarity_path_v1";
  var LEGACY = "cu_companion_path_v1";
  var STAGES = [
    { id: "seeker", name: "Seeker", sub: "Wake the heart", icon: "📖", bullets: ["Commands", "Names", "Mercy", "Tawbah", "Steady deeds"] },
    { id: "new_muslim", name: "New Muslim", sub: "Establish pillars", icon: "🕌", bullets: ["Adab", "Ilm pathway", "Soul compass", "Pillars"] },
    { id: "practicing", name: "Daily", sub: "Craft & consistency", icon: "📿", bullets: ["Tajweed", "Tafsīr studio", "Hifẓ", "Character"] },
    { id: "dai", name: "Daʿī", sub: "Transmit light", icon: "🏮", bullets: ["Full shelf", "Hajj tools", "Careful study"] }
  ];
  var BRIDGES = [
    { rite: "quiz_seeker", label: "Craft Quiz rite", href: "/craft/quiz/?from=path&rite=seeker" },
    { rite: "tajweed_basic", label: "Tajweed basic rite", href: "/craft/tajweed/?from=path&rite=basic" },
    { rite: "meme_dai", label: "Meme export rite", href: "/craft/meme/?from=path&rite=dai" }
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
    if (w.ClarityPathProgress && ClarityPathProgress.load) {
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
    if (!root) return;
    var st = load();
    var cur = idx(st.stage);
    var all = !!st.unlockedAll;
    var ritesDone = 0;
    BRIDGES.forEach(function (b) {
      if (st.rites && st.rites[b.rite]) ritesDone++;
    });
    var stagesOpen = all ? 4 : cur + 1;

    var graph = d.getElementById("npp-graph");
    if (!graph) return;
    graph.innerHTML = "";

    STAGES.forEach(function (s, i) {
      var stage = d.createElement("div");
      stage.className = "npp-stage";
      stage.setAttribute("data-stage", s.id);
      var status = "Ahead";
      if (all) {
        stage.classList.add("is-done");
        status = "Open";
        if (i === 3) {
          stage.classList.add("is-current");
          status = "Full open";
        }
      } else if (i < cur) {
        stage.classList.add("is-done");
        status = "Completed";
      } else if (i === cur) {
        stage.classList.add("is-current");
        status = "Current";
      } else if (i === cur + 1) {
        stage.classList.add("is-next");
        status = "Next";
      }
      var bullets = s.bullets
        .map(function (x) {
          return "<li>" + x + "</li>";
        })
        .join("");
      stage.innerHTML =
        '<div class="npp-num">' +
        (i + 1) +
        "</div>" +
        '<div class="npp-icon" aria-hidden="true">' +
        s.icon +
        "</div>" +
        '<p class="npp-name">' +
        s.name +
        "</p>" +
        '<p class="npp-sub">' +
        s.sub +
        "</p>" +
        '<ul class="npp-bullets">' +
        bullets +
        "</ul>" +
        '<div class="npp-status-pill">' +
        status +
        "</div>";
      graph.appendChild(stage);

      if (i < BRIDGES.length) {
        var br = BRIDGES[i];
        var col = d.createElement("div");
        col.className = "npp-bridge-col";
        var done = all || i < cur || (st.rites && st.rites[br.rite]);
        if (done) col.classList.add("is-done");
        col.innerHTML =
          '<div class="npp-arrow" aria-hidden="true">→</div>' +
          '<a class="npp-rite-chip" href="' +
          br.href +
          '">' +
          br.label +
          "</a>";
        graph.appendChild(col);
      }
    });

    var elStage = d.getElementById("npp-stat-stage");
    var elRites = d.getElementById("npp-stat-rites");
    var elOpen = d.getElementById("npp-stat-open");
    if (elStage) elStage.textContent = all ? "All paths" : STAGES[cur].name;
    if (elRites) elRites.textContent = ritesDone + " / 3";
    if (elOpen) elOpen.textContent = stagesOpen + " / 4";

    var foot = d.getElementById("npp-footer-msg");
    if (foot) {
      foot.textContent = all
        ? "Notes · About — always open · path lock is off"
        : "Notes · About — always open (not path-gated)";
    }

    var actions = d.getElementById("npp-actions");
    if (actions) {
      actions.innerHTML = "";
      var a = d.createElement("a");
      a.className = "npp-btn";
      a.href = "/companion/";
      a.textContent = "Path tiles";
      actions.appendChild(a);
      var b = d.createElement("button");
      b.type = "button";
      b.className = "npp-btn soft";
      if (!all) {
        b.textContent = "Study without path lock";
        b.onclick = function () {
          try {
            var o = load();
            o.unlockedAll = true;
            o.updatedAt = new Date().toISOString();
            localStorage.setItem(KEY, JSON.stringify(o));
          } catch (e) {}
          if (w.ClarityPathProgress && ClarityPathProgress.unlockAll) {
            try {
              ClarityPathProgress.unlockAll();
            } catch (e2) {}
          }
          paint();
        };
      } else {
        b.textContent = "Return to Seeker (soft)";
        b.onclick = function () {
          try {
            var o = load();
            o.unlockedAll = false;
            o.stage = "seeker";
            localStorage.setItem(KEY, JSON.stringify(o));
            localStorage.setItem(LEGACY, "seeker");
          } catch (e) {}
          paint();
        };
      }
      actions.appendChild(b);
    }
    root.setAttribute("data-npp-painted", "1");
  }

  function boot() {
    paint();
    [40, 200, 600, 1500].forEach(function (t) {
      setTimeout(paint, t);
    });
  }
  d.addEventListener("clarity:tab-mounted", function () {
    setTimeout(paint, 40);
    setTimeout(paint, 250);
  });
  d.addEventListener("clarity:path-stage", paint);
  d.addEventListener("clarity:path-rite", paint);
  w.addEventListener("storage", function (e) {
    if (!e.key || e.key === KEY || e.key === LEGACY) paint();
  });
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
})(window, document);
