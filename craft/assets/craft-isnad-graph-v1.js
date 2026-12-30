/*! craft-isnad-graph-v1.js · Authentic Ḥadīth Isnād Graph · educational only — not a fatwa
 * Vanilla force layout. Data: /craft/assets/data/isnad-curated-v1.json
 * Does not invent chains. Fail closed on missing data.
 */
(function (w, d) {
  "use strict";
  if (w.__CLARITY_CRAFT_ISNAD_V1__) return;
  w.__CLARITY_CRAFT_ISNAD_V1__ = "20261229ISNAD2";

  var DATA_URL = "/craft/assets/data/isnad-curated-v1.json?v=20261229ISNAD2";
  var state = {
    data: null,
    nodes: [],
    edges: [],
    activeReport: null,
    activeNode: null,
    filterBook: "all",
    filterGen: "all",
    query: "",
    sim: null,
    scale: 1,
    panX: 0,
    panY: 0,
    dragging: false,
    lastX: 0,
    lastY: 0
  };

  function $(id) { return d.getElementById(id); }

  function setStatus(msg) {
    var el = $("ih-status");
    if (el) el.textContent = msg || "";
  }

  function failBox(msg) {
    var wrap = $("ih-canvas-wrap");
    if (wrap) {
      wrap.innerHTML = '<div class="ih-empty" role="alert">' + msg + "</div>";
    }
    setStatus("Data unavailable — open sunnah.com to verify reports directly.");
  }

  function reportById(id) {
    if (!state.data) return null;
    for (var i = 0; i < state.data.reports.length; i++) {
      if (state.data.reports[i].id === id) return state.data.reports[i];
    }
    return null;
  }

  function edgesForReport(rid) {
    return state.data.edges.filter(function (e) { return e.report_id === rid; });
  }

  function nodeIdsForReport(rid) {
    var set = {};
    edgesForReport(rid).forEach(function (e) {
      set[e.from] = true;
      set[e.to] = true;
    });
    return set;
  }

  function matchesFilters(node) {
    if (state.filterGen !== "all" && String(node.generation) !== state.filterGen) return false;
    if (state.query) {
      var q = state.query.toLowerCase();
      var blob = (node.label + " " + (node.label_ar || "") + " " + (node.note || "")).toLowerCase();
      if (blob.indexOf(q) === -1) return false;
    }
    if (state.filterBook !== "all") {
      if (!state.activeReport) {
        var hit = false;
        state.data.edges.forEach(function (e) {
          if ((e.from === node.id || e.to === node.id) && e.report_id) {
            var r = reportById(e.report_id);
            if (r && r.collections) {
              r.collections.forEach(function (c) {
                if (c.name.toLowerCase().indexOf(state.filterBook) !== -1) hit = true;
              });
            }
          }
        });
        if (!hit && node.type !== "book") return false;
        if (node.type === "book" && node.id.indexOf(state.filterBook) === -1) return false;
      }
    }
    return true;
  }

  function renderSide() {
    var side = $("ih-side");
    if (!side || !state.data) return;
    var meta = state.data.meta;
    var html = "";
    if (state.activeNode) {
      var n = state.activeNode;
      html += "<h2>" + escapeHtml(n.label) + "</h2>";
      if (n.label_ar) html += '<p lang="ar" dir="rtl">' + escapeHtml(n.label_ar) + "</p>";
      html += "<p>" + escapeHtml(n.note || n.type) + "</p>";
      html += '<p class="ih-meta">Type: ' + escapeHtml(n.type) + " · generation index: " + n.generation + "</p>";
    }
    if (state.activeReport) {
      var r = state.activeReport;
      html += "<h3>Report</h3>";
      html += "<p><strong>" + escapeHtml(r.title) + "</strong></p>";
      html += "<p>" + escapeHtml(r.text_en) + "</p>";
      html += '<span class="ih-grade">' + escapeHtml(r.grade) + "</span>";
      html += "<ul>";
      (r.collections || []).forEach(function (c) {
        html += "<li>" + escapeHtml(c.name) + " " + escapeHtml(c.number) +
          ' · <a href="' + escapeHtml(c.url) + '" target="_blank" rel="noopener">Open on sunnah.com</a></li>';
      });
      html += "</ul>";
      html += "<p>" + escapeHtml(r.chain_note || "") + "</p>";
      html += '<p><a href="' + escapeHtml(r.verify) + '" target="_blank" rel="noopener">Verify primary source →</a></p>';
    } else if (!state.activeNode) {
      html += "<h2>Isnād graph</h2>";
      html += "<p>" + escapeHtml(meta.purpose) + "</p>";
      html += '<p class="ih-meta">Pack: ' + escapeHtml(meta.version) + " · last verified: " + escapeHtml(meta.last_verified) + "</p>";
      html += "<h3>Curated reports</h3><ul class='ih-report-list'>";
      state.data.reports.forEach(function (r) {
        html += '<li><button type="button" data-report="' + escapeHtml(r.id) + '">' +
          escapeHtml(r.title) + " · " + escapeHtml(r.grade) + "</button></li>";
      });
      html += "</ul>";
      html += "<h3>Primary sources</h3><ul>";
      (meta.primary_sources || []).forEach(function (s) {
        html += '<li><a href="' + escapeHtml(s.url) + '" target="_blank" rel="noopener">' +
          escapeHtml(s.name) + "</a> — " + escapeHtml(s.role) + "</li>";
      });
      html += "</ul>";
    }
    side.innerHTML = html;
    side.querySelectorAll("[data-report]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectReport(btn.getAttribute("data-report"));
      });
    });
  }

  function escapeHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function selectReport(id) {
    state.activeReport = reportById(id);
    state.activeNode = null;
    renderSide();
    paintGraph();
    setStatus(state.activeReport ? ("Showing path: " + state.activeReport.title) : "");
  }

  function selectNode(id) {
    var n = null;
    state.data.nodes.forEach(function (x) { if (x.id === id) n = x; });
    state.activeNode = n;
    renderSide();
    paintGraph();
  }

  function buildSimNodes() {
    var reportIds = state.activeReport ? nodeIdsForReport(state.activeReport.id) : null;
    return state.data.nodes.map(function (n, i) {
      var angle = (i / state.data.nodes.length) * Math.PI * 2;
      return {
        id: n.id,
        ref: n,
        x: 280 + Math.cos(angle) * 140,
        y: 220 + Math.sin(angle) * 120,
        vx: 0,
        vy: 0,
        visible: matchesFilters(n) && (!reportIds || reportIds[n.id])
      };
    });
  }

  function paintGraph() {
    var wrap = $("ih-canvas-wrap");
    if (!wrap || !state.data) return;
    var width = wrap.clientWidth || 640;
    var height = 448;
    var nodes = buildSimNodes();
    var nodeMap = {};
    nodes.forEach(function (n) { nodeMap[n.id] = n; });

    var edges = state.data.edges.filter(function (e) {
      if (state.activeReport && e.report_id !== state.activeReport.id) return false;
      return nodeMap[e.from] && nodeMap[e.to] && nodeMap[e.from].visible && nodeMap[e.to].visible;
    });

    // simple force iterations
    for (var iter = 0; iter < 80; iter++) {
      for (var i = 0; i < nodes.length; i++) {
        for (var j = i + 1; j < nodes.length; j++) {
          var a = nodes[i], b = nodes[j];
          if (!a.visible || !b.visible) continue;
          var dx = a.x - b.x, dy = a.y - b.y;
          var dist = Math.sqrt(dx * dx + dy * dy) || 1;
          var force = (120 - dist) / dist * 0.08;
          a.vx += dx * force; a.vy += dy * force;
          b.vx -= dx * force; b.vy -= dy * force;
        }
      }
      edges.forEach(function (e) {
        var a = nodeMap[e.from], b = nodeMap[e.to];
        if (!a || !b) return;
        var dx = b.x - a.x, dy = b.y - a.y;
        var dist = Math.sqrt(dx * dx + dy * dy) || 1;
        var force = (dist - 100) / dist * 0.05;
        a.vx += dx * force; a.vy += dy * force;
        b.vx -= dx * force; b.vy -= dy * force;
      });
      nodes.forEach(function (n) {
        if (!n.visible) return;
        n.vx += (width / 2 - n.x) * 0.005;
        n.vy += (height / 2 - n.y) * 0.005;
        n.x += n.vx; n.y += n.vy;
        n.vx *= 0.7; n.vy *= 0.7;
        n.x = Math.max(36, Math.min(width - 36, n.x));
        n.y = Math.max(24, Math.min(height - 24, n.y));
      });
    }

    var vbW = Math.round(width / state.scale);
    var vbH = Math.round(height / state.scale);
    var vbX = Math.round(-state.panX / state.scale);
    var vbY = Math.round(-state.panY / state.scale);
    var svg = '<svg viewBox="' + vbX + ' ' + vbY + ' ' + vbW + ' ' + vbH + '" role="img" aria-label="Isnād narrator network graph">';
    edges.forEach(function (e) {
      var a = nodeMap[e.from], b = nodeMap[e.to];
      if (!a || !b) return;
      var active = state.activeReport && e.report_id === state.activeReport.id;
      svg += '<line class="ih-edge' + (active ? " is-active" : "") + '" x1="' + a.x + '" y1="' + a.y +
        '" x2="' + b.x + '" y2="' + b.y + '" />';
    });
    nodes.forEach(function (n) {
      if (!n.visible) return;
      var t = n.ref.type;
      var cls = "ih-node is-" + t;
      if (state.activeNode && state.activeNode.id === n.id) cls += " is-active";
      var r = t === "prophet" ? 16 : t === "book" ? 14 : 11;
      var label = n.ref.label.length > 18 ? n.ref.label.slice(0, 16) + "…" : n.ref.label;
      svg += '<g class="' + cls + '" data-node="' + n.id + '" transform="translate(' + n.x + "," + n.y + ')">' +
        '<circle r="' + r + '" />' +
        '<text text-anchor="middle" y="' + (r + 12) + '">' + escapeHtml(label) + "</text></g>";
    });
    svg += "</svg>";
    wrap.innerHTML = svg;
    wrap.querySelectorAll("[data-node]").forEach(function (g) {
      g.addEventListener("click", function () {
        selectNode(g.getAttribute("data-node"));
      });
    });
  }

  function bindControls() {
    var search = $("ih-search");
    var book = $("ih-filter-book");
    var gen = $("ih-filter-gen");
    var reset = $("ih-reset");
    if (search) search.addEventListener("input", function () {
      state.query = search.value.trim();
      paintGraph();
    });
    if (book) book.addEventListener("change", function () {
      state.filterBook = book.value;
      paintGraph();
    });
    if (gen) gen.addEventListener("change", function () {
      state.filterGen = gen.value;
      paintGraph();
    });
    if (reset) reset.addEventListener("click", function () {
      state.activeReport = null;
      state.activeNode = null;
      state.query = "";
      state.filterBook = "all";
      state.filterGen = "all";
      state.scale = 1;
      state.panX = 0;
      state.panY = 0;
      if (search) search.value = "";
      if (book) book.value = "all";
      if (gen) gen.value = "all";
      renderSide();
      paintGraph();
      setStatus("Curated subset restored.");
    });

    var zin = $("ih-zoom-in");
    var zout = $("ih-zoom-out");
    if (zin) zin.addEventListener("click", function () {
      state.scale = Math.min(2.5, state.scale + 0.2);
      paintGraph();
    });
    if (zout) zout.addEventListener("click", function () {
      state.scale = Math.max(0.6, state.scale - 0.2);
      paintGraph();
    });
    var wrap = $("ih-canvas-wrap");
    if (wrap) {
      wrap.addEventListener("wheel", function (ev) {
        ev.preventDefault();
        state.scale = Math.max(0.6, Math.min(2.5, state.scale + (ev.deltaY < 0 ? 0.1 : -0.1)));
        paintGraph();
      }, { passive: false });
      wrap.addEventListener("pointerdown", function (ev) {
        state.dragging = true;
        state.lastX = ev.clientX;
        state.lastY = ev.clientY;
        wrap.classList.add("is-panning");
      });
      w.addEventListener("pointerup", function () {
        state.dragging = false;
        if (wrap) wrap.classList.remove("is-panning");
      });
      wrap.addEventListener("pointermove", function (ev) {
        if (!state.dragging) return;
        state.panX += ev.clientX - state.lastX;
        state.panY += ev.clientY - state.lastY;
        state.lastX = ev.clientX;
        state.lastY = ev.clientY;
        paintGraph();
      });
    }

    w.addEventListener("resize", function () { paintGraph(); });
  }

  function boot() {
    setStatus("Loading curated isnād pack…");
    fetch(DATA_URL, { credentials: "same-origin" })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function (data) {
        if (!data || !data.nodes || !data.edges || !data.reports) {
          throw new Error("Invalid pack shape");
        }
        state.data = data;
        bindControls();
        renderSide();
        paintGraph();
        setStatus("Pack " + data.meta.version + " · last verified " + data.meta.last_verified + " · educational only");
      })
      .catch(function () {
        failBox("Could not load the curated isnād pack. Other Craft desks are unaffected. Verify reports on sunnah.com.");
      });
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
})(window, document);
