/*! craft-quiz-metrics-v1 · path radar + pie metrics below teach/check
 * Tajweed-style radar · bank mastery pie · educational only — not a fatwa
 */
(function (w, d) {
  "use strict";
  if (w.__CRAFT_QUIZ_METRICS_V1__) return;
  w.__CRAFT_QUIZ_METRICS_V1__ = true;

  var PATH_KEY = "clarity.craft.quiz.path.v2";
  var STAT_KEY = "clarity.craft.quiz.stats.v2";

  function $(id) { return d.getElementById(id); }
  function loadJSON(key, fb) {
    try { return JSON.parse(localStorage.getItem(key) || "null") || fb; }
    catch (e) { return fb; }
  }

  function banks() {
    return (w.ClarityShariaIQ && w.ClarityShariaIQ.BANKS) || {};
  }

  function pathBanks() {
    return (loadJSON(PATH_KEY, { banks: {} }).banks) || {};
  }

  function bankPct(id) {
    var B = banks();
    var total = (B[id] && B[id].cards && B[id].cards.length) || 1;
    var b = pathBanks()[id] || {};
    return Math.min(100, Math.round(((b.correct || 0) / total) * 100));
  }

  function activeIds() {
    var B = banks();
    return Object.keys(B).filter(function (id) { return id !== "daily-spark"; });
  }

  /** Radar polygon like tajweed curriculum */
  function radarSVG() {
    var ids = activeIds().slice(0, 12);
    if (!ids.length) return "";
    var cx = 110, cy = 110, R = 78;
    var n = ids.length;
    var grid = [];
    var pts = [];
    for (var ring = 1; ring <= 4; ring++) {
      var rr = (R * ring) / 4;
      var g = [];
      for (var i = 0; i < n; i++) {
        var ang = (-Math.PI / 2) + (i * 2 * Math.PI) / n;
        g.push((cx + rr * Math.cos(ang)).toFixed(1) + "," + (cy + rr * Math.sin(ang)).toFixed(1));
      }
      grid.push('<polygon points="' + g.join(" ") + '" fill="none" stroke="rgba(201,162,39,.2)" stroke-width="1"/>');
    }
    for (var j = 0; j < n; j++) {
      var a2 = (-Math.PI / 2) + (j * 2 * Math.PI) / n;
      grid.push(
        '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + R * Math.cos(a2)).toFixed(1) +
        '" y2="' + (cy + R * Math.sin(a2)).toFixed(1) + '" stroke="rgba(201,162,39,.15)" stroke-width="1"/>'
      );
      var pct = bankPct(ids[j]) / 100;
      pts.push((cx + R * pct * Math.cos(a2)).toFixed(1) + "," + (cy + R * pct * Math.sin(a2)).toFixed(1));
      var lx = cx + (R + 16) * Math.cos(a2);
      var ly = cy + (R + 16) * Math.sin(a2);
      var label = (banks()[ids[j]].title || ids[j]).slice(0, 10);
      grid.push(
        '<text x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) +
        '" text-anchor="middle" font-size="9" fill="rgba(232,220,180,.85)">' +
        label + "</text>"
      );
    }
    return (
      '<svg viewBox="0 0 220 220" class="siq-radar" aria-label="Bank mastery radar">' +
      grid.join("") +
      '<polygon points="' + pts.join(" ") +
      '" fill="rgba(30,125,94,.35)" stroke="rgba(201,162,39,.9)" stroke-width="2"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="3" fill="#c9a227"/>' +
      "</svg>"
    );
  }

  /** Donut pie of total correct share per bank */
  function pieSVG() {
    var ids = activeIds();
    var path = pathBanks();
    var slices = [];
    var sum = 0;
    ids.forEach(function (id) {
      var c = (path[id] && path[id].correct) || 0;
      if (c > 0) {
        slices.push({ id: id, c: c, title: (banks()[id] && banks()[id].title) || id });
        sum += c;
      }
    });
    if (!sum) {
      return '<svg viewBox="0 0 160 160" class="siq-pie" aria-label="No checks yet"><circle cx="80" cy="80" r="60" fill="none" stroke="rgba(201,162,39,.25)" stroke-width="18"/><text x="80" y="84" text-anchor="middle" fill="rgba(232,220,180,.7)" font-size="11">No checks yet</text></svg>';
    }
    var colors = ["#1e7d5e","#2a6f9b","#8a6b2f","#5b4b8a","#8a4b2f","#2f5f8a","#6a5a2f","#8a2f5a","#4a6a7a","#1b6b4a","#6b7c8a","#c9a227"];
    var r = 60, cx = 80, cy = 80;
    var angle = -Math.PI / 2;
    var paths = [];
    slices.forEach(function (s, i) {
      var sweep = (s.c / sum) * Math.PI * 2;
      var a1 = angle;
      var a2 = angle + sweep;
      var x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      var x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
      var large = sweep > Math.PI ? 1 : 0;
      paths.push(
        '<path d="M ' + cx + " " + cy + " L " + x1 + " " + y1 + " A " + r + " " + r + " 0 " + large + " 1 " + x2 + " " + y2 +
        ' Z" fill="' + colors[i % colors.length] + '" opacity=".85"><title>' + s.title + ": " + s.c + "</title></path>"
      );
      angle = a2;
    });
    return (
      '<svg viewBox="0 0 160 160" class="siq-pie" aria-label="Correct answers by bank">' +
      paths.join("") +
      '<circle cx="80" cy="80" r="32" fill="rgba(8,20,18,.92)"/>' +
      '<text x="80" y="78" text-anchor="middle" fill="#c9a227" font-size="12" font-weight="700">' + sum + "</text>" +
      '<text x="80" y="92" text-anchor="middle" fill="rgba(232,220,180,.75)" font-size="9">correct</text>' +
      "</svg>"
    );
  }

  function paint() {
    var radar = $("siq-metrics-radar");
    var pie = $("siq-metrics-pie");
    var legend = $("siq-metrics-legend");
    if (radar) radar.innerHTML = radarSVG();
    if (pie) pie.innerHTML = pieSVG();
    if (legend) {
      var path = pathBanks();
      legend.innerHTML = activeIds()
        .map(function (id) {
          var pct = bankPct(id);
          var title = (banks()[id] && banks()[id].title) || id;
          var c = (path[id] && path[id].correct) || 0;
          return (
            '<div class="siq-m-leg"><span>' + title + '</span><span>' + c + " ✓ · " + pct + "%</span>" +
            '<div class="siq-m-track"><i style="width:' + pct + '%"></i></div></div>'
          );
        })
        .join("");
    }
    var stats = loadJSON(STAT_KEY, {});
    var sumEl = $("siq-metrics-summary");
    if (sumEl) {
      sumEl.textContent =
        "Streak " + (stats.streak || 0) +
        " · Today " + (stats.today || 0) +
        " · Best day " + (stats.best || 0) +
        " · All-time " + (stats.total || 0) +
        " — practice signals only, not a fatwa";
    }
  }

  function ensureHost() {
    if ($("siq-metrics-panel")) return;
    var journal = d.querySelector('section[aria-label="Journal"]');
    var studio = d.querySelector('section[aria-label="Studio"]');
    var panel = d.createElement("section");
    panel.className = "siq-plaque siq-metrics-panel";
    panel.id = "siq-metrics-panel";
    panel.setAttribute("aria-label", "Path metrics");
    panel.innerHTML =
      '<h2 class="siq-heading"><span class="siq-h-num">4</span> Path metrics</h2>' +
      '<p class="panel-note" id="siq-metrics-summary">Practice signals only — not a fatwa · not a grade of īmān.</p>' +
      '<div class="siq-metrics-grid">' +
      '<div><p class="siq-m-label">Radar · bank coverage</p><div id="siq-metrics-radar"></div></div>' +
      '<div><p class="siq-m-label">Pie · correct checks</p><div id="siq-metrics-pie"></div></div>' +
      "</div>" +
      '<div id="siq-metrics-legend" class="siq-metrics-legend"></div>';
    if (journal && journal.parentNode) {
      journal.parentNode.insertBefore(panel, journal);
      /* renumber journal heading if present */
      var jh = journal.querySelector(".siq-h-num");
      if (jh) jh.textContent = "5";
    } else if (studio && studio.parentNode) {
      studio.parentNode.insertBefore(panel, studio.nextSibling);
    } else {
      d.body.appendChild(panel);
    }
  }

  function boot() {
    ensureHost();
    paint();
  }

  w.ClarityShariaIQMetrics = { refresh: paint };

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", function () { setTimeout(boot, 200); });
  else setTimeout(boot, 200);
  w.addEventListener("load", function () { setTimeout(boot, 500); });
  setInterval(function () {
    if ($("siq-metrics-panel")) paint();
  }, 2000);
})(window, document);
