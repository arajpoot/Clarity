/*! craft-isnad-graph-v1.js · Authentic Ḥadīth Isnād Graph · ISNAD2+
 * Educational only — not a fatwa.
 * Local curated pack → on-device bank → authentic online fetch (sunnah.com / hadith-api).
 * Never invents isnāds. Online hits attach as book-level records with verify links only.
 */
(function (w, d) {
  "use strict";
  if (w.__CLARITY_CRAFT_ISNAD_V1__) return;
  w.__CLARITY_CRAFT_ISNAD_V1__ = "20261229ISNAD3";

  var DATA_URL = "/craft/assets/data/isnad-curated-v1.json?v=20261229ISNAD3";
  var BANK_KEY = "clarity.craft.isnad.bank.v1";
  var NOTES_KEY = "clarity.craft.notes.v1";
  var API_BASE = "https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/";

  var state = {
    data: null,
    bank: { reports: [], fetchedAt: {} },
    activeReport: null,
    activeNode: null,
    filterBook: "all",
    filterGen: "all",
    query: "",
    searchQuery: "",
    scale: 1.15,
    panX: 0,
    panY: 0,
    dragging: false,
    lastX: 0,
    lastY: 0,
    searching: false
  };

  function $(id) { return d.getElementById(id); }

  function setStatus(msg) {
    var el = $("ih-status");
    if (el) el.textContent = msg || "";
  }

  function escapeHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function failBox(msg) {
    var wrap = $("ih-canvas-wrap");
    if (wrap) wrap.innerHTML = '<div class="ih-empty" role="alert">' + escapeHtml(msg) + "</div>";
    setStatus("Data unavailable — open sunnah.com to verify reports directly.");
  }

  /* ---------- on-device bank ---------- */
  function loadBank() {
    try {
      var raw = localStorage.getItem(BANK_KEY);
      if (!raw) return;
      var j = JSON.parse(raw);
      if (j && Array.isArray(j.reports)) {
        state.bank.reports = j.reports.slice(0, 80);
        state.bank.fetchedAt = j.fetchedAt || {};
      }
    } catch (e) {
      state.bank = { reports: [], fetchedAt: {} };
    }
  }

  function saveBank() {
    try {
      localStorage.setItem(
        BANK_KEY,
        JSON.stringify({
          reports: state.bank.reports.slice(0, 80),
          fetchedAt: state.bank.fetchedAt,
          updatedAt: Date.now()
        })
      );
    } catch (e) {}
  }

  function allReports() {
    var base = (state.data && state.data.reports) || [];
    var extra = state.bank.reports || [];
    var seen = {};
    var out = [];
    base.concat(extra).forEach(function (r) {
      if (!r || !r.id || seen[r.id]) return;
      seen[r.id] = true;
      out.push(r);
    });
    return out;
  }

  function reportById(id) {
    var list = allReports();
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  function upsertBankReport(r) {
    if (!r || !r.id) return;
    var found = false;
    for (var i = 0; i < state.bank.reports.length; i++) {
      if (state.bank.reports[i].id === r.id) {
        state.bank.reports[i] = r;
        found = true;
        break;
      }
    }
    if (!found) state.bank.reports.unshift(r);
    state.bank.fetchedAt[r.id] = Date.now();
    saveBank();
  }

  /* ---------- search helpers ---------- */
  function normalize(s) {
    return String(s || "")
      .toLowerCase()
      .replace(/[ʾʿ`']/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function localSearch(q) {
    q = normalize(q);
    if (!q) return [];
    var hits = [];
    allReports().forEach(function (r) {
      var blob = normalize(
        [r.title, r.text_en, r.grade, r.id]
          .concat((r.collections || []).map(function (c) { return c.name + " " + c.number; }))
          .join(" ")
      );
      if (blob.indexOf(q) !== -1) hits.push(r);
    });
    if (state.data && state.data.nodes) {
      state.data.nodes.forEach(function (n) {
        var blob = normalize(n.label + " " + (n.label_ar || "") + " " + (n.note || ""));
        if (blob.indexOf(q) !== -1) {
          hits.push({
            id: "node:" + n.id,
            title: n.label,
            text_en: n.note || n.type,
            grade: "Narrator node",
            collections: [],
            chain_note: "Local graph narrator — not a full report.",
            verify: "https://sunnah.com",
            _nodeId: n.id
          });
        }
      });
    }
    return hits;
  }

  /** Parse "bukhari 1", "muslim:45", "tirmidhi 2318" */
  function parseRef(q) {
    var m = normalize(q).match(
      /\b(bukhari|bukhārī|bukhari|muslim|tirmidhi|tirmidhī|abudawud|abu dawud|nasai|nasa'i|ibnmajah|ibn majah)\b\s*:?\s*(\d{1,5})\b/
    );
    if (!m) {
      m = normalize(q).match(/^(bukhari|muslim|tirmidhi)\s+(\d{1,5})$/);
    }
    if (!m) return null;
    var book = m[1].replace(/[āī]/g, function (c) {
      return ({ ā: "a", ī: "i" })[c] || c;
    });
    book = book.replace(/\s+/g, "").replace("abudawud", "abudawud").replace("ibnmajah", "ibnmajah");
    if (book.indexOf("bukh") === 0) book = "bukhari";
    if (book.indexOf("tirmidh") === 0) book = "tirmidhi";
    if (book.indexOf("nasai") === 0 || book.indexOf("nasa") === 0) book = "nasai";
    var map = {
      bukhari: { edition: "eng-bukhari", sunnah: "bukhari", label: "Bukhārī" },
      muslim: { edition: "eng-muslim", sunnah: "muslim", label: "Muslim" },
      tirmidhi: { edition: "eng-tirmidhi", sunnah: "tirmidhi", label: "Tirmidhī" },
      abudawud: { edition: "eng-abudawud", sunnah: "abudawud", label: "Abū Dāwūd" },
      nasai: { edition: "eng-nasai", sunnah: "nasai", label: "Nasāʾī" },
      ibnmajah: { edition: "eng-ibnmajah", sunnah: "ibnmajah", label: "Ibn Mājah" }
    };
    var meta = map[book];
    if (!meta) return null;
    return { book: book, number: m[2] || m[m.length - 1], meta: meta };
  }

  function sunnahUrl(sunnahBook, num) {
    return "https://sunnah.com/" + sunnahBook + ":" + num;
  }

  function hadithToReport(bookMeta, num, apiHadith) {
    var text = (apiHadith && (apiHadith.text || apiHadith.hadithEnglish || "")) || "";
    text = String(text).replace(/\s+/g, " ").trim().slice(0, 600);
    var grade = "See sunnah.com";
    if (apiHadith && apiHadith.grades && apiHadith.grades.length) {
      grade = apiHadith.grades
        .map(function (g) {
          return (g.name || "") + (g.grade ? ": " + g.grade : "");
        })
        .filter(Boolean)
        .join(" · ") || grade;
    }
    if (bookMeta.sunnah === "bukhari" || bookMeta.sunnah === "muslim") {
      grade = "Ṣaḥīḥ (collection) · confirm entry on sunnah.com";
    }
    var id = "online_" + bookMeta.sunnah + "_" + num;
    return {
      id: id,
      title: bookMeta.label + " " + num,
      text_en: text || "(Open sunnah.com for full text.)",
      grade: grade,
      collections: [
        {
          name: bookMeta.label,
          number: String(num),
          url: sunnahUrl(bookMeta.sunnah, num)
        }
      ],
      chain_note:
        "Fetched from the open hadith-api mirror of sunnah.com data. " +
        "No isnād was invented for the graph — open the primary URL for the full chain and grades. Educational only — not a fatwa.",
      verify: sunnahUrl(bookMeta.sunnah, num),
      source: "online",
      api_edition: bookMeta.edition
    };
  }

  function attachOnlineToGraph(report) {
    if (!state.data || !report) return;
    var col = (report.collections && report.collections[0]) || {};
    var bookId =
      col.name && /bukhārī|bukhari/i.test(col.name)
        ? "bukhari_book"
        : /muslim/i.test(col.name || "")
          ? "muslim_book"
          : null;
    if (!bookId) {
      // generic online book node
      bookId = "online_book_" + (report.api_edition || "misc");
      if (!state.data.nodes.some(function (n) { return n.id === bookId; })) {
        state.data.nodes.push({
          id: bookId,
          label: col.name || "Fetched collection",
          label_ar: "",
          type: "book",
          generation: 6,
          note: "Online fetch · verify on sunnah.com"
        });
      }
    }
    // Ensure report listed only in bank; edge: prophet → book as "online_record" without fake narrators
    var edgeId = "online_edge_" + report.id;
    if (!state.data.edges.some(function (e) { return e.id === edgeId; })) {
      state.data.edges.push({
        id: edgeId,
        from: "prophet",
        to: bookId,
        report_id: report.id,
        relation: "online_record"
      });
    }
  }

  function fetchOnlineRef(ref) {
    var url = API_BASE + ref.meta.edition + "/" + ref.number + ".min.json";
    // min may 404; try full
    return fetch(url, { mode: "cors" })
      .catch(function () {
        return fetch(API_BASE + ref.meta.edition + "/" + ref.number + ".json", { mode: "cors" });
      })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function (j) {
        var h = null;
        if (j && j.hadiths && j.hadiths.length) h = j.hadiths[0];
        else if (j && j.hadithnumber) h = j;
        else if (j && j.text) h = j;
        if (!h) throw new Error("empty");
        var report = hadithToReport(ref.meta, ref.number, h);
        upsertBankReport(report);
        attachOnlineToGraph(report);
        return report;
      });
  }

  /* Keyword automation: known authentic refs (not invented grades) */
  var KEYWORD_MAP = [
    { keys: ["intention", "intentions", "niyyah", "niyya"], ref: "bukhari 1" },
    { keys: ["love for his brother", "love for your brother", "loves for his brother"], ref: "bukhari 13" },
    { keys: ["religion is sincerity", "nasiha", "naseeha", "naṣīḥah"], ref: "muslim 55" },
    { keys: ["speak good", "remain silent", "honour his guest"], ref: "bukhari 6018" },
    { keys: ["five pillars", "built on five", "islam is built"], ref: "bukhari 8" },
    { keys: ["merciful", "mercy upon you", "be merciful"], ref: "bukhari 6013" },
    { keys: ["strong believer", "weak believer"], ref: "muslim 2664" },
    { keys: ["actions are but by", "deeds depend"], ref: "bukhari 1" },
    { keys: ["cleanliness", "half of faith", "purity is half"], ref: "muslim 223" },
    { keys: ["who cheats", "not of us"], ref: "muslim 102" },
    { keys: ["mother", "your mother", "mothers", "paradise under", "parent", "parents", "bir al-walidayn", "birr"], ref: "bukhari 5971" },
    { keys: ["neighbor", "neighbour"], ref: "bukhari 6018" },
    { keys: ["guest"], ref: "bukhari 6018" }
  ];

  function keywordToRef(q) {
    var nq = normalize(q);
    // Prefer longer keys first to reduce false hits
    var pairs = [];
    for (var i = 0; i < KEYWORD_MAP.length; i++) {
      for (var k = 0; k < KEYWORD_MAP[i].keys.length; k++) {
        pairs.push({ key: KEYWORD_MAP[i].keys[k], ref: KEYWORD_MAP[i].ref, len: KEYWORD_MAP[i].keys[k].length });
      }
    }
    pairs.sort(function (a, b) { return b.len - a.len; });
    for (var p = 0; p < pairs.length; p++) {
      var key = pairs[p].key;
      // whole-phrase or whole-word style match
      if (nq === key || nq.indexOf(" " + key + " ") !== -1 || nq.indexOf(key + " ") === 0 || nq.lastIndexOf(" " + key) === nq.length - key.length - 1) {
        return parseRef(pairs[p].ref);
      }
      if (key.length >= 5 && nq.indexOf(key) !== -1) return parseRef(pairs[p].ref);
    }
    return null;
  }

  function runSearch(q) {
    q = (q || "").trim();
    if (!q) {
      setStatus("Type a narrator, keyword, or a reference like “bukhari 1”.");
      return;
    }
    if (state.searching) return;
    state.searching = true;
    setStatus("Searching local bank…");

    var local = localSearch(q);
    if (local.length) {
      state.searching = false;
      if (local[0]._nodeId) {
        selectNode(local[0]._nodeId);
        setStatus("Found narrator in local graph.");
      } else {
        selectReport(local[0].id);
        setStatus("Found in local / on-device bank · " + local.length + " hit(s).");
      }
      renderSearchHits(local);
      return;
    }

    var ref = parseRef(q) || keywordToRef(q);
    if (ref) {
      setStatus("Not in local bank — fetching authentic edition (" + ref.meta.label + " " + ref.number + ")…");
      fetchOnlineRef(ref)
        .then(function (report) {
          state.searching = false;
          selectReport(report.id);
          paintGraph();
          renderSide();
          setStatus("Saved on this device · verify on sunnah.com · educational only.");
          renderSearchHits([report]);
        })
        .catch(function () {
          state.searching = false;
          setStatus("Could not fetch that number. Opening sunnah.com search is safer.");
          renderSearchHits([], q);
        });
      return;
    }

    // Free keyword — no invented chain; offer sunnah.com + keep query
    state.searching = false;
    setStatus("No local hit. Use sunnah.com for full search — then paste “bukhari 123” here to cache it.");
    renderSearchHits([], q);
  }

  function renderSearchHits(hits, fallbackQuery) {
    var box = $("ih-search-hits");
    if (!box) return;
    if ((!hits || !hits.length) && fallbackQuery) {
      var sq = encodeURIComponent(fallbackQuery);
      box.innerHTML =
        '<div class="ih-hits">' +
        "<p>No on-device match.</p>" +
        '<p><a href="https://sunnah.com/search?q=' +
        escapeHtml(sq) +
        '" target="_blank" rel="noopener">Search sunnah.com for “' +
        escapeHtml(fallbackQuery) +
        "”</a></p>" +
        "<p class=\"ih-hit-tip\">Tip: when you know the collection number, type <code>bukhari 13</code> or <code>muslim 55</code> — Clarity will fetch the open authentic mirror, store it on this device, and link the book on the graph (without inventing an isnād).</p>" +
        "</div>";
      return;
    }
    if (!hits || !hits.length) {
      box.innerHTML = "";
      return;
    }
    var html = '<div class="ih-hits"><p class="ih-hits-label">Results</p><ul>';
    hits.slice(0, 8).forEach(function (h) {
      html +=
        '<li><button type="button" data-hit="' +
        escapeHtml(h.id) +
        '">' +
        escapeHtml(h.title) +
        (h.grade ? " · " + escapeHtml(h.grade) : "") +
        "</button></li>";
    });
    html += "</ul></div>";
    box.innerHTML = html;
    box.querySelectorAll("[data-hit]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-hit");
        if (id.indexOf("node:") === 0) selectNode(id.slice(5));
        else selectReport(id);
      });
    });
  }

  /* ---------- Craft Notes one-click ---------- */
  function saveToCraftNotes(report) {
    if (!report) {
      setStatus("Select a report first.");
      return;
    }
    var body =
      "# " +
      (report.title || "Ḥadīth note") +
      "\n\n" +
      (report.text_en || "") +
      "\n\nGrade: " +
      (report.grade || "—") +
      "\n";
    (report.collections || []).forEach(function (c) {
      body += c.name + " " + c.number + " — " + c.url + "\n";
    });
    body +=
      "\nVerify: " +
      (report.verify || "https://sunnah.com") +
      "\n\n— Saved from Craft Isnād Graph · educational only, not a fatwa.\n";
    var note = {
      id: "cn-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8),
      title: "Isnād · " + (report.title || "Report").slice(0, 80),
      body: body,
      tag: "hadith",
      createdAt: Date.now(),
      updatedAt: Date.now()
    };
    try {
      var raw = localStorage.getItem(NOTES_KEY);
      var data = raw ? JSON.parse(raw) : { notes: [] };
      if (!Array.isArray(data.notes)) data.notes = [];
      data.notes.unshift(note);
      data.notes = data.notes.slice(0, 200);
      data.selectedId = note.id;
      localStorage.setItem(NOTES_KEY, JSON.stringify(data));
      setStatus("Saved to Craft Notes on this device · open Craft Notes to read it.");
      var link = $("ih-notes-link");
      if (link) {
        link.href = "/craft/notes/";
        link.hidden = false;
      }
      var openPill = $("ih-open-notes-pill");
      if (openPill) {
        openPill.textContent = "Open Notes ✓";
        openPill.style.borderColor = "rgba(201,162,39,0.7)";
      }
    } catch (e) {
      setStatus("Could not write notes (storage full or blocked).");
    }
  }

  /* ---------- graph (existing force layout, extended reports) ---------- */
  function edgesForReport(rid) {
    if (!state.data) return [];
    return state.data.edges.filter(function (e) {
      return e.report_id === rid;
    });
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
    // state.searchQuery is for report search only — never blank the whole graph
    if (state.query && state.query !== state.searchQuery) {
      var q = state.query.toLowerCase();
      var blob = (node.label + " " + (node.label_ar || "") + " " + (node.note || "")).toLowerCase();
      if (blob.indexOf(q) === -1) return false;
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
      html += '<p class="ih-meta">Type: ' + escapeHtml(n.type) + " · generation: " + n.generation + "</p>";
    }
    if (state.activeReport) {
      var r = state.activeReport;
      html += "<h3>Report</h3>";
      html += "<p><strong>" + escapeHtml(r.title) + "</strong></p>";
      html += "<p>" + escapeHtml(r.text_en) + "</p>";
      html += '<span class="ih-grade">' + escapeHtml(r.grade) + "</span>";
      html += "<ul>";
      (r.collections || []).forEach(function (c) {
        html +=
          "<li>" +
          escapeHtml(c.name) +
          " " +
          escapeHtml(c.number) +
          ' · <a href="' +
          escapeHtml(c.url) +
          '" target="_blank" rel="noopener">Open on sunnah.com</a></li>';
      });
      html += "</ul>";
      html += "<p>" + escapeHtml(r.chain_note || "") + "</p>";
      html +=
        '<p><a href="' +
        escapeHtml(r.verify) +
        '" target="_blank" rel="noopener">Verify primary source →</a></p>';
      html +=
        '<div class="ih-side-actions">' +
        '<button type="button" id="ih-save-note" class="ih-btn">Save to Craft Notes</button> ' +
        '<a id="ih-notes-link" class="ih-btn ih-btn-link" href="/craft/notes/" hidden>Open Notes →</a>' +
        "</div>";
      if (r.source === "online") {
        html +=
          '<p class="ih-meta">Stored on this device for quick access. Graph shows book link only — full isnād on sunnah.com.</p>';
      }
    } else if (!state.activeNode) {
      html += "<h2>Isnād graph</h2>";
      html += "<p>" + escapeHtml(meta.purpose) + "</p>";
      html +=
        '<p class="ih-meta">Pack: ' +
        escapeHtml(meta.version) +
        " · last verified: " +
        escapeHtml(meta.last_verified) +
        "</p>";
      html += "<h3>Curated + on-device</h3><ul class='ih-report-list'>";
      allReports().forEach(function (r) {
        html +=
          '<li><button type="button" data-report="' +
          escapeHtml(r.id) +
          '">' +
          escapeHtml(r.title) +
          " · " +
          escapeHtml(r.grade) +
          (r.source === "online" ? " · saved" : "") +
          "</button></li>";
      });
      html += "</ul>";
      html += "<h3>Primary sources</h3><ul>";
      (meta.primary_sources || []).forEach(function (s) {
        html +=
          '<li><a href="' +
          escapeHtml(s.url) +
          '" target="_blank" rel="noopener">' +
          escapeHtml(s.name) +
          "</a> — " +
          escapeHtml(s.role) +
          "</li>";
      });
      html += "</ul>";
    }
    side.innerHTML = html;
    side.querySelectorAll("[data-report]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectReport(btn.getAttribute("data-report"));
      });
    });
    var sn = $("ih-save-note");
    if (sn) {
      sn.addEventListener("click", function () {
        saveToCraftNotes(state.activeReport);
      });
    }
  }


  function updateSavePill() {
    var pill = $("ih-save-pill");
    if (!pill) return;
    if (state.activeReport) {
      pill.hidden = false;
      pill.textContent = "Save to Craft Notes";
    } else {
      pill.hidden = true;
    }
  }

  function selectReport(id) {
    state.activeReport = reportById(id);
    state.activeNode = null;
    renderSide();
    paintGraph();
    updateSavePill();
    if ($('ih-panel-study') && !$('ih-panel-study').hidden) renderStudy();
    setStatus(state.activeReport ? "Showing: " + state.activeReport.title : "");
  }

  function selectNode(id) {
    var n = null;
    (state.data.nodes || []).forEach(function (x) {
      if (x.id === id) n = x;
    });
    state.activeNode = n;
    renderSide();
    paintGraph();
    updateSavePill();
    if ($('ih-panel-study') && !$('ih-panel-study').hidden) renderStudy();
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
        visible: matchesFilters(n) && (!reportIds || reportIds[n.id] || !state.activeReport)
      };
    }).map(function (n) {
      // when a report is active, only its path; when not, all matching filters
      if (state.activeReport) {
        var set = nodeIdsForReport(state.activeReport.id);
        n.visible = !!set[n.id];
      }
      return n;
    });
  }

  function paintGraph() {
    var wrap = $("ih-canvas-wrap");
    if (!wrap || !state.data) return;
    var width = wrap.clientWidth || 640;
    var height = Math.max(wrap.clientHeight || 0, 420);
    var nodes = buildSimNodes();
    var nodeMap = {};
    nodes.forEach(function (n) {
      nodeMap[n.id] = n;
    });

    var edges = state.data.edges.filter(function (e) {
      if (state.activeReport && e.report_id !== state.activeReport.id) return false;
      return nodeMap[e.from] && nodeMap[e.to] && nodeMap[e.from].visible && nodeMap[e.to].visible;
    });

    for (var iter = 0; iter < 80; iter++) {
      for (var i = 0; i < nodes.length; i++) {
        for (var j = i + 1; j < nodes.length; j++) {
          var a = nodes[i],
            b = nodes[j];
          if (!a.visible || !b.visible) continue;
          var dx = a.x - b.x,
            dy = a.y - b.y;
          var dist = Math.sqrt(dx * dx + dy * dy) || 1;
          var force = ((120 - dist) / dist) * 0.08;
          a.vx += dx * force;
          a.vy += dy * force;
          b.vx -= dx * force;
          b.vy -= dy * force;
        }
      }
      edges.forEach(function (e) {
        var a = nodeMap[e.from],
          b = nodeMap[e.to];
        if (!a || !b) return;
        var dx = b.x - a.x,
          dy = b.y - a.y;
        var dist = Math.sqrt(dx * dx + dy * dy) || 1;
        var force = ((dist - 100) / dist) * 0.05;
        a.vx += dx * force;
        a.vy += dy * force;
        b.vx -= dx * force;
        b.vy -= dy * force;
      });
      nodes.forEach(function (n) {
        if (!n.visible) return;
        n.vx += (width / 2 - n.x) * 0.005;
        n.vy += (height / 2 - n.y) * 0.005;
        n.x += n.vx;
        n.y += n.vy;
        n.vx *= 0.7;
        n.vy *= 0.7;
        n.x = Math.max(36, Math.min(width - 36, n.x));
        n.y = Math.max(24, Math.min(height - 24, n.y));
      });
    }

    var vbW = Math.round(width / state.scale);
    var vbH = Math.round(height / state.scale);
    var vbX = Math.round(-state.panX / state.scale);
    var vbY = Math.round(-state.panY / state.scale);
    var svg =
      '<svg viewBox="' +
      vbX +
      " " +
      vbY +
      " " +
      vbW +
      " " +
      vbH +
      '" role="img" aria-label="Isnād narrator network graph">';
    edges.forEach(function (e) {
      var a = nodeMap[e.from],
        b = nodeMap[e.to];
      if (!a || !b) return;
      var active = state.activeReport && e.report_id === state.activeReport.id;
      svg +=
        '<line class="ih-edge' +
        (active ? " is-active" : "") +
        '" x1="' +
        a.x +
        '" y1="' +
        a.y +
        '" x2="' +
        b.x +
        '" y2="' +
        b.y +
        '" />';
    });
    nodes.forEach(function (n) {
      if (!n.visible) return;
      var t = n.ref.type;
      var cls = "ih-node is-" + t;
      if (state.activeNode && state.activeNode.id === n.id) cls += " is-active";
      var r = t === "prophet" ? 16 : t === "book" ? 14 : 11;
      var label = n.ref.label.length > 18 ? n.ref.label.slice(0, 16) + "…" : n.ref.label;
      svg +=
        '<g class="' +
        cls +
        '" data-node="' +
        n.id +
        '" transform="translate(' +
        n.x +
        "," +
        n.y +
        ')">' +
        '<circle r="' +
        r +
        '" />' +
        '<text text-anchor="middle" y="' +
        (r + 12) +
        '">' +
        escapeHtml(label) +
        "</text></g>";
    });
    svg += "</svg>";
    wrap.innerHTML = svg;
    wrap.querySelectorAll("[data-node]").forEach(function (g) {
      g.addEventListener("click", function () {
        selectNode(g.getAttribute("data-node"));
      });
    });
  }


  var STUDY_KEY = "clarity.craft.isnad.study.v1";
  var STUDY_STEPS = [
    {
      id: "ittisal",
      title: "Ittiṣāl — continuous chain",
      ar: "اتصال السند",
      help: "Ask: does each narrator meet the next without a break? Check death dates and teacher–student links in classical rijāl works. This app does not settle that for you."
    },
    {
      id: "adalah",
      title: "ʿAdālah — upright character",
      ar: "العدالة",
      help: "Transmitters should be known for integrity (adult Muslim, sound mind, not openly sinful in a way that breaks trust). Refer to jarḥ wa taʿdīl books — not a website grade alone."
    },
    {
      id: "dabt",
      title: "Ḍabṭ — precision of memory / writing",
      ar: "الضبط",
      help: "Was the narrator careful and precise, or known for frequent errors? Scholars weighed this from peer testimony and comparison of reports."
    },
    {
      id: "shudhudh",
      title: "No shudhūdh — not anomalous",
      ar: "عدم الشذوذ",
      help: "Does this report contradict stronger, better-supported paths? Compare routes. A lone trustworthy narrator against many stronger ones may be shādhdh."
    },
    {
      id: "illah",
      title: "No ʿillah — no hidden damaging defect",
      ar: "عدم العلة",
      help: "Subtle defects: misattribution, inverted names, inserted commentary. Specialists gather all paths of the same matn to spot them."
    },
    {
      id: "matn",
      title: "Matn check — text vs stronger sources",
      ar: "نقد المتن",
      help: "Read the text against the Qur’an and well-established Sunnah. Matn criticism is secondary but real — still for qualified study, not DIY fatwa."
    },
    {
      id: "primary",
      title: "Primary source + teacher",
      ar: "الرجوع إلى المصدر والمعلم",
      help: "Open the sunnah.com (or print) entry for collection · number. For rulings, sit with a teacher you trust. Clarity never issues authenticity rulings."
    }
  ];

  function loadStudy() {
    try {
      var raw = localStorage.getItem(STUDY_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }
  function saveStudy(map) {
    try {
      localStorage.setItem(STUDY_KEY, JSON.stringify(map));
    } catch (e) {}
  }
  function studyIdForReport(r) {
    return r && r.id ? r.id : "_none";
  }
  function renderStudy() {
    var panel = $("ih-panel-study");
    if (!panel) return;
    var r = state.activeReport;
    var map = loadStudy();
    var rid = studyIdForReport(r);
    var checks = map[rid] || {};
    var html = "";
    html += "<h2>Isnād study steps</h2>";
    html +=
      '<p class="ih-study-lead"><strong>Educational worksheet only.</strong> These are classical questions scholars use when examining a chain (ittiṣāl, ʿadālah, ḍabṭ, shudhūdh, ʿillah, matn). ' +
      "Checking a box records <em>your study progress on this device</em> — it is <strong>not</strong> a grade, fatwa, or site authenticity ruling.</p>";
    if (!r) {
      html +=
        "<p>Select a curated or saved report first (side list or search). Then walk each step while the graph path is visible.</p>";
    } else {
      html +=
        "<p><strong>Working on:</strong> " +
        escapeHtml(r.title) +
        " · " +
        escapeHtml(r.grade) +
        "</p>";
      if (r.verify) {
        html +=
          '<p><a href="' +
          escapeHtml(r.verify) +
          '" target="_blank" rel="noopener">Open primary entry on sunnah.com →</a></p>';
      }
    }
    var done = 0;
    STUDY_STEPS.forEach(function (s, idx) {
      var on = !!checks[s.id];
      if (on) done++;
      html +=
        '<div class="ih-study-step">' +
        "<label>" +
        '<input type="checkbox" data-study-step="' +
        s.id +
        '"' +
        (on ? " checked" : "") +
        (r ? "" : " disabled") +
        " />" +
        "<span><strong>" +
        (idx + 1) +
        ". " +
        escapeHtml(s.title) +
        '</strong><span class="ih-step-ar" lang="ar" dir="rtl">' +
        escapeHtml(s.ar) +
        '</span><span class="ih-step-help">' +
        escapeHtml(s.help) +
        "</span></span></label></div>";
    });
    html +=
      '<p class="ih-study-progress">' +
      done +
      " / " +
      STUDY_STEPS.length +
      " steps noted on this device" +
      (done === STUDY_STEPS.length && r ? " · worksheet complete — still verify with a teacher" : "") +
      "</p>";
    html +=
      '<div class="ih-study-actions">' +
      '<button type="button" class="ih-btn" id="ih-study-to-notes"' +
      (r ? "" : " disabled") +
      ">Save worksheet to Craft Notes</button> " +
      '<button type="button" class="ih-btn" id="ih-study-reset"' +
      (r ? "" : " disabled") +
      ">Clear checks for this report</button>" +
      "</div>";
    panel.innerHTML = html;
    panel.querySelectorAll("[data-study-step]").forEach(function (inp) {
      inp.addEventListener("change", function () {
        if (!state.activeReport) return;
        var m = loadStudy();
        var id = studyIdForReport(state.activeReport);
        m[id] = m[id] || {};
        m[id][inp.getAttribute("data-study-step")] = !!inp.checked;
        saveStudy(m);
        renderStudy();
      });
    });
    var toNotes = $("ih-study-to-notes");
    if (toNotes) {
      toNotes.addEventListener("click", function () {
        exportStudyToNotes();
      });
    }
    var rst = $("ih-study-reset");
    if (rst) {
      rst.addEventListener("click", function () {
        if (!state.activeReport) return;
        var m = loadStudy();
        delete m[studyIdForReport(state.activeReport)];
        saveStudy(m);
        renderStudy();
        setStatus("Study checks cleared for this report.");
      });
    }
  }
  function exportStudyToNotes() {
    var r = state.activeReport;
    if (!r) return;
    var checks = loadStudy()[studyIdForReport(r)] || {};
    var body = "# Isnād study worksheet\n\nReport: " + (r.title || "") + "\nGrade label in pack: " + (r.grade || "") + "\n";
    (r.collections || []).forEach(function (c) {
      body += c.name + " " + c.number + " — " + c.url + "\n";
    });
    body += "\nClassical study steps (my checklist on this device):\n";
    STUDY_STEPS.forEach(function (s, i) {
      body += (checks[s.id] ? "[x] " : "[ ] ") + (i + 1) + ". " + s.title + " (" + s.ar + ")\n";
    });
    body +=
      "\nThis is a personal study aid — not a fatwa and not a site authenticity ruling. Verify on primary sources and with a qualified teacher.\n";
    var note = {
      id: "cn-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8),
      title: "Isnād study · " + (r.title || "Report").slice(0, 60),
      body: body,
      tag: "hadith-study",
      createdAt: Date.now(),
      updatedAt: Date.now()
    };
    try {
      var raw = localStorage.getItem(NOTES_KEY);
      var data = raw ? JSON.parse(raw) : { notes: [] };
      if (!Array.isArray(data.notes)) data.notes = [];
      data.notes.unshift(note);
      data.notes = data.notes.slice(0, 200);
      data.selectedId = note.id;
      localStorage.setItem(NOTES_KEY, JSON.stringify(data));
      setStatus("Study worksheet saved to Craft Notes.");
    } catch (e) {
      setStatus("Could not save worksheet.");
    }
  }
  function bindTabs() {
    var tabs = d.querySelectorAll(".ih-desk-tabs [data-ih-tab]");
    tabs.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var name = btn.getAttribute("data-ih-tab");
        tabs.forEach(function (b) {
          b.setAttribute("aria-selected", b === btn ? "true" : "false");
        });
        var graph = $("ih-panel-graph");
        var study = $("ih-panel-study");
        var tut = $("ih-panel-tutorial");
        if (graph) graph.hidden = name !== "graph";
        if (study) {
          study.hidden = name !== "study";
          if (name === "study") renderStudy();
        }
        if (tut) tut.hidden = name !== "tutorial";
      });
    });
  }

  function bindControls() {
    var search = $("ih-search");
    var book = $("ih-filter-book");
    var gen = $("ih-filter-gen");
    var reset = $("ih-reset");
    var go = $("ih-search-go");
    if (search) {
      search.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter") {
          ev.preventDefault();
          state.searchQuery = search.value.trim();
          runSearch(state.searchQuery);
        }
      });
    }
    if (go) {
      go.addEventListener("click", function () {
        state.searchQuery = (search && search.value.trim()) || "";
        runSearch(state.searchQuery);
      });
    }
    var savePill = $("ih-save-pill");
    if (savePill) {
      savePill.addEventListener("click", function () {
        if (state.activeReport) saveToCraftNotes(state.activeReport);
        else setStatus("Select or fetch a report first, then save.");
      });
    }
    if (book)
      book.addEventListener("change", function () {
        state.filterBook = book.value;
        paintGraph();
      });
    if (gen)
      gen.addEventListener("change", function () {
        state.filterGen = gen.value;
        paintGraph();
      });
    if (reset)
      reset.addEventListener("click", function () {
        state.activeReport = null;
        state.activeNode = null;
        state.query = "";
        state.searchQuery = "";
        state.filterBook = "all";
        state.filterGen = "all";
        state.scale = 1.15;
        state.panX = 0;
        state.panY = 0;
        if (search) search.value = "";
        if (book) book.value = "all";
        if (gen) gen.value = "all";
        renderSearchHits([]);
        renderSide();
        paintGraph();
        setStatus("Curated + on-device bank restored.");
      });

    var zin = $("ih-zoom-in");
    var zout = $("ih-zoom-out");
    if (zin)
      zin.addEventListener("click", function () {
        state.scale = Math.min(2.5, state.scale + 0.2);
        paintGraph();
      });
    if (zout)
      zout.addEventListener("click", function () {
        state.scale = Math.max(0.6, state.scale - 0.2);
        paintGraph();
      });
    var wrap = $("ih-canvas-wrap");
    if (wrap) {
      wrap.addEventListener(
        "wheel",
        function (ev) {
          ev.preventDefault();
          state.scale = Math.max(0.6, Math.min(2.5, state.scale + (ev.deltaY < 0 ? 0.1 : -0.1)));
          paintGraph();
        },
        { passive: false }
      );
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
    w.addEventListener("resize", function () {
      paintGraph();
    });
  }

  function boot() {
    loadBank();
    setStatus("Loading curated isnād pack…");
    fetch(DATA_URL, { credentials: "same-origin" })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function (data) {
        if (!data || !data.nodes || !data.edges || !data.reports) throw new Error("Invalid pack");
        state.data = data;
        // re-attach bank online reports to graph
        (state.bank.reports || []).forEach(function (r) {
          if (r.source === "online") attachOnlineToGraph(r);
        });
        bindControls();
        bindTabs();
        renderSide();
        paintGraph();
        updateSavePill();
        var nBank = (state.bank.reports || []).length;
        setStatus(
          "Pack " +
            data.meta.version +
            (nBank ? " · " + nBank + " saved on device" : "") +
            " · educational only"
        );
      })
      .catch(function () {
        failBox(
          "Could not load the curated isnād pack. Other Craft desks are unaffected. Verify reports on sunnah.com."
        );
      });
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
})(window, document);
