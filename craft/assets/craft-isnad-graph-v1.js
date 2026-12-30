/*! craft-isnad-graph-v1.js · Authentic Ḥadīth Isnād Graph · ISNAD2+
 * Educational only — not a fatwa.
 * Local curated pack → on-device bank → authentic online fetch (sunnah.com / hadith-api).
 * Never invents isnāds. Online hits attach as book-level records with verify links only.
 */
(function (w, d) {
  "use strict";
  if (w.__CLARITY_CRAFT_ISNAD_V1__) return;
  w.__CLARITY_CRAFT_ISNAD_V1__ = "20261230ISNAD69";

  var DATA_URL = "/craft/assets/data/isnad-curated-v1.json?v=20261230ISNAD69";
  var BANK_KEY = "clarity.craft.isnad.bank.v1";
  var NOTES_KEY = "clarity.craft.notes.v1";
  var API_BASE = "https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/";

  var state = {
    data: null,
    bank: { reports: [], fetchedAt: {}, recentOnline: [], graphOverlay: { nodes: [], edges: [] } },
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
        state.bank.recentOnline = Array.isArray(j.recentOnline) ? j.recentOnline.slice(0, 5) : [];
        state.bank.graphOverlay = j.graphOverlay && Array.isArray(j.graphOverlay.nodes)
          ? { nodes: j.graphOverlay.nodes.slice(0, 120), edges: (j.graphOverlay.edges || []).slice(0, 200) }
          : { nodes: [], edges: [] };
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
          recentOnline: (state.bank.recentOnline || []).slice(0, 5),
          graphOverlay: {
            nodes: (state.bank.graphOverlay && state.bank.graphOverlay.nodes) || [],
            edges: (state.bank.graphOverlay && state.bank.graphOverlay.edges) || []
          },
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


  function pushRecentOnline(report) {
    if (!report || !report.id) return;
    state.bank.recentOnline = state.bank.recentOnline || [];
    state.bank.recentOnline = state.bank.recentOnline.filter(function (r) { return r.id !== report.id; });
    state.bank.recentOnline.unshift({
      id: report.id,
      title: report.title,
      grade: report.grade,
      verify: report.verify,
      text_en: (report.text_en || "").slice(0, 160),
      collections: report.collections || [],
      source: report.source || "online",
      hasChain: !!report.chainParsed
    });
    state.bank.recentOnline = state.bank.recentOnline.slice(0, 5);
    saveBank();
    renderRecentBank();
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
    if (r.source === "online" || r.source === "online_chain") pushRecentOnline(r);
    else saveBank();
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
      if (n.label_ar) html += '<p class="ih-ar" lang="ar" dir="rtl">' + escapeHtml(n.label_ar) + "</p>";
      html += "<p>" + escapeHtml(n.note || n.type) + "</p>";
      html += '<p class="ih-meta">Type: ' + escapeHtml(n.type) + " · generation: " + n.generation + "</p>";
    }
    if (state.activeReport) {
      var r = state.activeReport;
      html += "<h3>Report</h3>";
      html += "<p><strong>" + escapeHtml(r.title) + "</strong></p>";
      html += '<span class="ih-grade">' + escapeHtml(r.grade || "") + "</span>";
      if (r.text_ar) {
        html +=
          '<div class="ih-ar ih-matn-ar" lang="ar" dir="rtl"><p>' +
          escapeHtml(r.text_ar) +
          "</p></div>";
      }
      html +=
        '<div class="ih-matn-en"><p>' +
        escapeHtml(r.text_en || "") +
        "</p></div>";
      if (r.chainNames && r.chainNames.length) {
        html +=
          '<details class="ih-expand-text" open><summary>Isnād sketch (' +
          r.chainNames.length +
          " names)</summary>" +
          '<ol class="ih-flip-chain ih-ar" lang="ar" dir="rtl">';
        r.chainNames.forEach(function (nm) {
          html += "<li>" + escapeHtml(nm) + "</li>";
        });
        html +=
          '</ol><p class="ih-meta">Educational parse from Arabic edition · verify on sunnah.com</p></details>';
      }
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
        '<button type="button" id="ih-fetch-chain" class="ih-btn">Fetch isnād sketch</button> ' +
        '<button type="button" id="ih-pin-chain" class="ih-btn">Pin chain to graph bank</button> ' +
        '<a id="ih-notes-link" class="ih-btn ih-btn-link" href="/craft/notes/" hidden>Open Notes →</a>' +
        '<span id="ih-pin-status" class="ih-meta"></span>' +
        "</div>";
      if (r.source === "online" || r.source === "online_chain") {
        html +=
          '<p class="ih-meta">On-device bank. Isnād sketch parses Arabic transmission verbs — always verify names on sunnah.com. Not a fatwa.</p>';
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
    var fc = $("ih-fetch-chain");
    if (fc) {
      fc.addEventListener("click", function () {
        if (state.activeReport) fetchArabicChain(state.activeReport);
      });
    }
    var pinBtn = $("ih-pin-chain");
    if (pinBtn) {
      pinBtn.addEventListener("click", function () {
        pinActiveChainToBank();
      });
    }
    refreshAnalysisIfOpen();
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
    /* analysis follows selection — refresh handled via renderSide/refreshAnalysisIfOpen */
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
      var hit =
        state.highlightEdgeId && state.highlightEdgeId === e.id
          ? " is-hit"
          : "";
      svg +=
        '<line class="ih-edge' +
        (active ? " is-active" : "") +
        hit +
        '" data-edge="' +
        e.id +
        '" data-report="' +
        (e.report_id || "") +
        '" x1="' +
        a.x +
        '" y1="' +
        a.y +
        '" x2="' +
        b.x +
        '" y2="' +
        b.y +
        '" stroke-width="6" />';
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
        '<text text-anchor="middle" style="font-family:var(--ih-ar-font),serif;font-size:11px" y="' +
        (r + 12) +
        '">' +
        escapeHtml(label) +
        "</text></g>";
    });
    svg += "</svg>";
    wrap.innerHTML = svg;
    wrap.querySelectorAll("[data-node]").forEach(function (g) {
      g.addEventListener("click", function (ev) {
        ev.stopPropagation();
        selectNode(g.getAttribute("data-node"));
        hideEdgePopup();
      });
    });
    wrap.querySelectorAll("[data-edge]").forEach(function (ln) {
      ln.style.cursor = "pointer";
      ln.addEventListener("click", function (ev) {
        ev.stopPropagation();
        var eid = ln.getAttribute("data-edge");
        var rid = ln.getAttribute("data-report");
        state.highlightEdgeId = eid;
        if (rid) {
          state.activeReport = reportById(rid);
          state.activeNode = null;
          renderSide();
          updateSavePill();
        }
        paintGraph();
        showEdgePopup(eid, rid, ev);
      });
    });
  }

  function hideEdgePopup() {
    var p = $("ih-edge-popup");
    if (p) p.hidden = true;
    state.highlightEdgeId = null;
  }

  function showEdgePopup(edgeId, reportId, ev) {
    var p = $("ih-edge-popup");
    if (!p) return;
    var r = reportById(reportId);
    var edge = null;
    (state.data.edges || []).forEach(function (e) {
      if (e.id === edgeId) edge = e;
    });
    var fromN = null, toN = null;
    if (edge) {
      (state.data.nodes || []).forEach(function (n) {
        if (n.id === edge.from) fromN = n;
        if (n.id === edge.to) toN = n;
      });
    }
    var html = "";
    if (fromN && toN) {
      html +=
        '<p class="ih-pop-link"><strong>' +
        escapeHtml(fromN.label) +
        "</strong> → <strong>" +
        escapeHtml(toN.label) +
        "</strong></p>";
      html +=
        '<p class="ih-pop-meta">' +
        escapeHtml(edge.relation || "link") +
        "</p>";
    }
    if (r) {
      html += "<h4>" + escapeHtml(r.title) + "</h4>";
      var isWidePop = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(min-width: 900px)").matches;
      var lim = isWidePop ? 900 : 280;
      html += "<p>" + escapeHtml((r.text_en || "").slice(0, lim)) + ((r.text_en || "").length > lim ? "…" : "") + "</p>";
      html += '<p class="ih-pop-meta">' + escapeHtml(r.grade || "") + "</p>";
      if (r.verify) {
        html +=
          '<p><a href="' +
          escapeHtml(r.verify) +
          '" target="_blank" rel="noopener">Open on sunnah.com →</a></p>';
      }
      html +=
        '<div class="ih-pop-actions">' +
        '<button type="button" id="ih-pop-focus">Focus path</button> ' +
        '<button type="button" id="ih-pop-pin">Pin chain to graph bank</button> ' +
        '<button type="button" id="ih-pop-close">Close</button>' +
        "</div>";
    } else {
      html += "<p>No report text for this link.</p>";
      html += '<button type="button" id="ih-pop-close">Close</button>';
    }
    p.innerHTML = html;
    p.hidden = false;
    // position near click if possible
    try {
      var rect = ($("ih-canvas-wrap") || d.body).getBoundingClientRect();
      var x = (ev && ev.clientX ? ev.clientX : rect.left + 40) - rect.left;
      var y = (ev && ev.clientY ? ev.clientY : rect.top + 40) - rect.top;
      p.style.left = Math.max(8, Math.min(x, rect.width - 220)) + "px";
      p.style.top = Math.max(8, Math.min(y, rect.height - 120)) + "px";
    } catch (err) {}
    var c = $("ih-pop-close");
    if (c) c.addEventListener("click", hideEdgePopup);
    var f = $("ih-pop-focus");
    if (f)
      f.addEventListener("click", function () {
        if (reportId) selectReport(reportId);
        hideEdgePopup();
      });
    var pin = $("ih-pop-pin");
    if (pin)
      pin.addEventListener("click", function () {
        pinActiveChainToBank();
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
        var analysis = $("ih-panel-analysis");
        if (graph) graph.hidden = name !== "graph";
        if (study) {
          study.hidden = name !== "study";
          if (name === "study") renderStudy();
        }
        if (tut) tut.hidden = name !== "tutorial";
        if (analysis) {
          analysis.hidden = name !== "analysis";
          if (name === "analysis") renderAnalysis();
        }
      });
    });
  }


  var ARA_EDITION = {
    bukhari: "ara-bukhari",
    muslim: "ara-muslim",
    tirmidhi: "ara-tirmidhi",
    abudawud: "ara-abudawud",
    nasai: "ara-nasai",
    ibnmajah: "ara-ibnmajah"
  };

  /** Educational parser: split Arabic matn on common transmission verbs. Not specialist jarḥ. */
  function parseArabicIsnad(arText) {
    if (!arText) return [];
    var t = String(arText)
      .replace(/[ًٌٍَُِّْـ]/g, "")
      .replace(/\s+/g, " ")
      .trim();
    // Cut matn after prophet speech markers when present
    var cut = t.search(/يقول\s*:|قال\s*:|\"|«/);
    if (cut > 40) t = t.slice(0, cut);
    var parts = t.split(
      /(?:حدثنا|حدثني|حدثه|اخبرنا|اخبرني|انبانا|انباني|سمعت|سمعنا|سمع)\s+/
    );
    var names = [];
    for (var i = 1; i < parts.length; i++) {
      var seg = parts[i].replace(/^قال\s*:?\s*/g, "").replace(/،.*/, "").replace(/,.*/, "");
      seg = seg.replace(/\s+(قال|يقول|انه|انها|عن)\s+.*/g, "").trim();
      // take up to ~6 words as name
      var words = seg.split(/\s+/).slice(0, 6).join(" ");
      words = words.replace(/[^\u0600-\u06FF\s]/g, "").trim();
      if (words.length >= 3 && words.length < 60) names.push(words);
      if (names.length >= 10) break;
    }
    // Also try "عن X" segments
    if (names.length < 2) {
      var an = t.split(/\s+عن\s+/);
      for (var j = 1; j < an.length && names.length < 8; j++) {
        var w = an[j].split(/\s+/).slice(0, 5).join(" ").replace(/[^\u0600-\u06FF\s]/g, "").trim();
        if (w.length >= 3) names.push(w);
      }
    }
    return names;
  }

  function slugNarrator(name, idx) {
    return "p_" + idx + "_" + String(name).replace(/\s+/g, "_").slice(0, 24);
  }

  function applyParsedChain(report, names) {
    if (!state.data || !report || !names || !names.length) return false;
    var bookId =
      report.collections && /bukh/i.test(report.collections[0].name || "")
        ? "bukhari_book"
        : report.collections && /muslim/i.test(report.collections[0].name || "")
          ? "muslim_book"
          : "online_book_" + (report.api_edition || "misc");
    if (!state.data.nodes.some(function (n) { return n.id === bookId; })) {
      state.data.nodes.push({
        id: bookId,
        label: (report.collections && report.collections[0].name) || "Collection",
        type: "book",
        generation: 6,
        note: "Book node · verify on sunnah.com"
      });
    }
    // Remove prior online_record-only edges for this report
    state.data.edges = state.data.edges.filter(function (e) {
      return !(e.report_id === report.id && e.relation === "online_record");
    });
    // Chain: prophet <- companion ... <- book  (display order prophet to book)
    // names are typically teacher→student chronological as narrated (from collector back)
    // Arabic isnad usually: collector ... → companion → prophet (but text lists from collector downward to prophet)
    // Parsed names are in transmission order from start of isnad (near collector) toward companion
    var nodeIds = [];
    names.forEach(function (nm, i) {
      var id = "online_" + report.id + "_n" + i;
      nodeIds.push(id);
      if (!state.data.nodes.some(function (n) { return n.id === id; })) {
        var gen = i === names.length - 1 ? 1 : Math.min(5, 2 + Math.floor(i / 2));
        state.data.nodes.push({
          id: id,
          label: nm,
          label_ar: nm,
          type: i === names.length - 1 ? "companion" : "scholar",
          generation: gen,
          note: "Parsed from Arabic isnād text · educational only · verify names on sunnah.com"
        });
      }
    });
    // Edges: name[0] → name[1] → ... → prophet → book? 
    // Standard written order: حدثنا A قال حدثنا B ... عن Companion عن النبي
    // So edges A→B→...→Companion→Prophet, and last→book recorded
    for (var k = 0; k < nodeIds.length - 1; k++) {
      var eid = "oe_" + report.id + "_" + k;
      if (!state.data.edges.some(function (e) { return e.id === eid; })) {
        state.data.edges.push({
          id: eid,
          from: nodeIds[k],
          to: nodeIds[k + 1],
          report_id: report.id,
          relation: "narrated_parsed"
        });
      }
    }
    // Link first (collector side) toward book as recorded endpoint
    var eBook = "oe_" + report.id + "_book";
    if (!state.data.edges.some(function (e) { return e.id === eBook; })) {
      state.data.edges.push({
        id: eBook,
        from: nodeIds[0],
        to: bookId,
        report_id: report.id,
        relation: "recorded_parsed"
      });
    }
    // Link last name to prophet if not already looking like prophet
    var eProp = "oe_" + report.id + "_prop";
    if (!state.data.edges.some(function (e) { return e.id === eProp; })) {
      state.data.edges.push({
        id: eProp,
        from: nodeIds[nodeIds.length - 1],
        to: "prophet",
        report_id: report.id,
        relation: "narrated_parsed"
      });
    }
    report.chainParsed = true;
    report.chainNames = names;
    report.chain_note =
      (report.chain_note || "") +
      " Chain nodes were parsed automatically from the Arabic edition text (transmission verbs). This is an educational sketch — not a specialist isnād edition. Verify every name and link on sunnah.com.";
    report.source = "online_chain";
    upsertBankReport(report);
    return true;
  }

  function fetchArabicChain(report) {
    if (!report || !report.collections || !report.collections[0]) {
      setStatus("Select an online report with a collection number first.");
      return;
    }
    var col = report.collections[0];
    var bookKey = "bukhari";
    var name = (col.name || "").toLowerCase();
    if (name.indexOf("muslim") !== -1) bookKey = "muslim";
    else if (name.indexOf("tirmidh") !== -1) bookKey = "tirmidhi";
    else if (name.indexOf("dāw") !== -1 || name.indexOf("dawud") !== -1) bookKey = "abudawud";
    else if (name.indexOf("nas") !== -1) bookKey = "nasai";
    else if (name.indexOf("mājah") !== -1 || name.indexOf("majah") !== -1) bookKey = "ibnmajah";
    var ara = ARA_EDITION[bookKey];
    var num = col.number;
    if (!ara || !num) {
      setStatus("Could not map collection for Arabic fetch.");
      return;
    }
    setStatus("Fetching Arabic isnād text for educational parse…");
    var url = API_BASE + ara + "/" + num + ".json";
    fetch(url, { mode: "cors" })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function (j) {
        var h = j.hadiths && j.hadiths[0];
        var text = h && h.text;
        if (text) {
          report.text_ar = text;
          upsertBankReport(report);
        }
        var names = parseArabicIsnad(text);
        if (!names.length) {
          setStatus("Could not parse narrators from Arabic text. Open sunnah.com for the full isnād.");
          return;
        }
        applyParsedChain(report, names);
        // sync flip-card mirror
        state.bank.recentOnline = (state.bank.recentOnline || []).map(function (x) {
          if (x.id === report.id) {
            x.hasChain = true;
            x.chainNames = names;
          }
          return x;
        });
        saveBank();
        selectReport(report.id);
        paintGraph();
        renderSide();
        renderRecentBank();
        setStatus(
          "Parsed " +
            names.length +
            " name segment(s) into the graph · educational sketch only · verify on sunnah.com"
        );
      })
      .catch(function () {
        setStatus("Arabic fetch failed. Use sunnah.com for the chain.");
      });
  }

  function renderRecentBank() {
    var el = $("ih-recent-bank");
    if (!el) return;
    var list = state.bank.recentOnline || [];
    if (!list.length) {
      el.innerHTML =
        '<p class="ih-recent-empty">No online fetches yet. Search <code>bukhari 1</code> or a keyword to bank authentic texts on this device.</p>';
      return;
    }
    var html =
      '<h3 class="ih-recent-title">Last online fetches · flip cards · on this device</h3>' +
      '<p class="ih-recent-hint">Front = ḥadīth + grade · Back = isnād sketch · Tap card to flip (Companion notes style)</p>' +
      '<div class="ih-recent-row">';
    list.forEach(function (r, idx) {
      var full = reportById(r.id) || r;
      var chainNames = full.chainNames || r.chainNames || [];
      var chainHtml = "";
      if (chainNames.length) {
        chainHtml =
          '<ol class="ih-flip-chain">' +
          chainNames
            .map(function (n) {
              return "<li>" + escapeHtml(n) + "</li>";
            })
            .join("") +
          "</ol>" +
          '<p class="ih-flip-chain-note">Educational parse · verify on sunnah.com</p>';
      } else {
        chainHtml =
          '<p class="ih-flip-empty-chain">No isnād sketch yet.</p>' +
          '<button type="button" class="ih-flip-act" data-recent-chain="' +
          escapeHtml(r.id) +
          '">Fetch isnād sketch</button>';
      }
      var fullTxt = r.text_en || full.text_en || "";
      var isWide = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(min-width: 900px)").matches;
      var limit = isWide ? 420 : 180;
      var text = fullTxt.slice(0, limit);
      if (fullTxt.length > limit) text += "…";
      html +=
        '<div class="ih-flip-scene">' +
        '<article class="ih-flip-card" tabindex="0" role="button" aria-label="Flip ḥadīth card" data-flip-id="' +
        escapeHtml(r.id) +
        '">' +
        '<div class="ih-flip-face ih-flip-front">' +
        '<span class="ih-flip-badge">Front · text</span>' +
        "<h4>" +
        escapeHtml(r.title) +
        "</h4>" +
        '<p class="ih-recent-grade">' +
        escapeHtml(r.grade || full.grade || "") +
        (r.hasChain || chainNames.length ? " · chain available" : "") +
        "</p>" +
        "<p>" +
        escapeHtml(text) +
        "</p>" +
        '<p class="ih-flip-tap">Tap to see isnād →</p>' +
        "</div>" +
        '<div class="ih-flip-face ih-flip-back">' +
        '<span class="ih-flip-badge">Back · isnād</span>' +
        "<h4>" +
        escapeHtml(r.title) +
        "</h4>" +
        chainHtml +
        '<div class="ih-recent-actions ih-flip-actions">' +
        '<button type="button" class="ih-flip-act" data-recent-open="' +
        escapeHtml(r.id) +
        '">Open on graph</button>' +
        '<button type="button" class="ih-flip-act" data-recent-chain="' +
        escapeHtml(r.id) +
        '">Refresh sketch</button>' +
        '<button type="button" class="ih-flip-act" data-recent-pin="' +
        escapeHtml(r.id) +
        '">Pin to bank</button>' +
        (r.verify
          ? '<a class="ih-flip-act" href="' +
            escapeHtml(r.verify) +
            '" target="_blank" rel="noopener">sunnah.com</a>'
          : "") +
        "</div>" +
        "</div>" +
        "</article></div>";
    });
    html += "</div>";
    html +=
      '<p class="ih-recent-note">Flip cards keep text and chain on this device. Educational only — not a fatwa, not specialist rijāl.</p>';
    el.innerHTML = html;

    el.querySelectorAll(".ih-flip-card").forEach(function (card) {
      function toggle() {
        card.classList.toggle("is-flipped");
      }
      card.addEventListener("click", function (ev) {
        if (ev.target.closest(".ih-flip-act, a")) return;
        toggle();
      });
      card.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          toggle();
        }
      });
    });
    el.querySelectorAll("[data-recent-open]").forEach(function (btn) {
      btn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        selectReport(btn.getAttribute("data-recent-open"));
      });
    });
    el.querySelectorAll("[data-recent-chain]").forEach(function (btn) {
      btn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        var id = btn.getAttribute("data-recent-chain");
        var r = reportById(id);
        if (r) {
          fetchArabicChain(r);
        } else setStatus("Report not in bank — open it first.");
      });
    });
    el.querySelectorAll("[data-recent-pin]").forEach(function (btn) {
      btn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        var id = btn.getAttribute("data-recent-pin");
        var r = reportById(id);
        if (r) {
          state.activeReport = r;
          pinActiveChainToBank();
        } else setStatus("Open the report first, then pin.");
      });
    });
  }

  function mergeOverlayIntoData() {
    if (!state.data) return;
    var ov = state.bank.graphOverlay || { nodes: [], edges: [] };
    (ov.nodes || []).forEach(function (n) {
      if (!state.data.nodes.some(function (x) { return x.id === n.id; })) {
        state.data.nodes.push(n);
      }
    });
    (ov.edges || []).forEach(function (e) {
      if (!state.data.edges.some(function (x) { return x.id === e.id; })) {
        state.data.edges.push(e);
      }
    });
  }

  function pinActiveChainToBank() {
    if (!state.activeReport || !state.data) {
      setStatus("Select a report with a chain first.");
      return;
    }
    var rid = state.activeReport.id;
    var nodeIds = nodeIdsForReport(rid);
    var nodes = state.data.nodes.filter(function (n) { return nodeIds[n.id]; });
    var edges = state.data.edges.filter(function (e) { return e.report_id === rid; });
    if (!edges.length) {
      setStatus("No chain edges yet — use Fetch isnād sketch first.");
      return;
    }
    state.bank.graphOverlay = state.bank.graphOverlay || { nodes: [], edges: [] };
    nodes.forEach(function (n) {
      if (!state.bank.graphOverlay.nodes.some(function (x) { return x.id === n.id; })) {
        state.bank.graphOverlay.nodes.push(n);
      }
    });
    edges.forEach(function (e) {
      if (!state.bank.graphOverlay.edges.some(function (x) { return x.id === e.id; })) {
        state.bank.graphOverlay.edges.push(e);
      }
    });
    // keep report in bank
    upsertBankReport(state.activeReport);
    saveBank();
    setStatus("Chain pinned to on-device graph bank · shows with curated paths after refresh.");
    var pin = $("ih-pin-status");
    if (pin) pin.textContent = "Pinned ✓";
  }


  /* ===== Phase 1 Analysis tab (isolated, read-only) ===== */
  var MATN_HARMONY = {
    mother: {
      label: "Parents / mother",
      ayat: [
        { ref: "Qur'ān 17:23–24", url: "https://quran.com/17/23-24", note: "Kindness to parents; lower the wing of humility." },
        { ref: "Qur'ān 31:14", url: "https://quran.com/31/14", note: "Mother carried in hardship upon hardship." }
      ],
      sunnah: "Reports on mother’s rights (e.g. Bukhārī 5971) are often studied with these āyāt as mutual reinforcement — educational pairing only."
    },
    intention: {
      label: "Intention / deeds",
      ayat: [
        { ref: "Qur'ān 98:5", url: "https://quran.com/98/5", note: "Worship with sincerity (mukhliṣīn)." },
        { ref: "Qur'ān 6:162", url: "https://quran.com/6/162", note: "Prayer and sacrifice for Allah." }
      ],
      sunnah: "The intentions ḥadīth is a foundation of niyyah studies — pair with sincerity āyāt; not a fatwa on individual cases."
    },
    brother: {
      label: "Brotherhood / love",
      ayat: [
        { ref: "Qur'ān 49:10", url: "https://quran.com/49/10", note: "Believers are brothers." },
        { ref: "Qur'ān 59:9", url: "https://quran.com/59/9", note: "Preferring others over oneself." }
      ],
      sunnah: "Love-for-brother reports are studied with īmān and community ethics — educational only."
    },
    speech: {
      label: "Speech / silence",
      ayat: [
        { ref: "Qur'ān 17:53", url: "https://quran.com/17/53", note: "Say that which is best." },
        { ref: "Qur'ān 4:148", url: "https://quran.com/4/148", note: "Allah does not like public evil talk except by one wronged." }
      ],
      sunnah: "Speak-good-or-remain-silent is often paired with adab of the tongue."
    },
    mercy: {
      label: "Mercy",
      ayat: [
        { ref: "Qur'ān 21:107", url: "https://quran.com/21/107", note: "Mercy to the worlds." },
        { ref: "Qur'ān 7:156", url: "https://quran.com/7/156", note: "My mercy encompasses all things." }
      ],
      sunnah: "Mercy reports are studied with Allah’s names and character of the Prophet ﷺ."
    },

    sincerity: {
      label: "Sincerity / naṣīḥah",
      ayat: [
        { ref: "Qur'ān 4:146", url: "https://quran.com/4/146", note: "Sincerity with Allah." },
        { ref: "Qur'ān 98:5", url: "https://quran.com/98/5", note: "Worship with pure intention." }
      ],
      sunnah: "Religion-is-sincerity reports pair with naṣīḥah to Allah, His Book, His Messenger, and the people."
    },
    strength: {
      label: "Strength of the believer",
      ayat: [
        { ref: "Qur'ān 8:60", url: "https://quran.com/8/60", note: "Prepare strength as you are able." },
        { ref: "Qur'ān 2:286", url: "https://quran.com/2/286", note: "Allah does not burden a soul beyond its capacity." }
      ],
      sunnah: "Strong-believer reports are studied with tawakkul and taking means — not worldly arrogance."
    },
    pillars: {
      label: "Pillars of Islam",
      ayat: [
        { ref: "Qur'ān 2:43", url: "https://quran.com/2/43", note: "Establish prayer and give zakāh." },
        { ref: "Qur'ān 3:97", url: "https://quran.com/3/97", note: "Ḥajj to the House." }
      ],
      sunnah: "Five-pillar reports summarize worship structure — details of fiqh need a teacher."
    }
  };

  function guessHarmonyKey(report) {
    if (!report) return null;
    var t = ((report.title || "") + " " + (report.text_en || "")).toLowerCase();
    if (/mother|parent|father/.test(t)) return "mother";
    if (/intention|niyyah|deeds depend/.test(t)) return "intention";
    if (/brother|loves for his/.test(t)) return "brother";
    if (/silent|speak good|tongue/.test(t)) return "speech";
    if (/merc(y|iful)/.test(t)) return "mercy";
    if (/five|pillar|islam is built/.test(t)) return "pillars";
    if (/sincer|nasiha|naṣīḥah|naseehah/.test(t)) return "sincerity";
    if (/strong believer|stronger believer/.test(t)) return "strength";
    return null;
  }

  function structuralReport(report) {
    var out = {
      edgeCount: 0,
      nodeCount: 0,
      generations: [],
      hasBook: false,
      hasProphet: false,
      parsed: false,
      curated: false,
      gaps: [],
      notes: []
    };
    if (!report || !state.data) {
      out.notes.push("No report selected.");
      return out;
    }
    var edges = (state.data.edges || []).filter(function (e) {
      return e.report_id === report.id;
    });
    var idset = {};
    edges.forEach(function (e) {
      idset[e.from] = true;
      idset[e.to] = true;
    });
    var nodes = (state.data.nodes || []).filter(function (n) {
      return idset[n.id];
    });
    out.edgeCount = edges.length;
    out.nodeCount = nodes.length;
    out.parsed = !!(report.chainParsed || report.source === "online_chain");
    out.curated = report.source !== "online" && report.source !== "online_chain";
    nodes.forEach(function (n) {
      if (n.generation != null) out.generations.push(n.generation);
      if (n.type === "book" || /book/i.test(n.id || "")) out.hasBook = true;
      if (n.id === "prophet" || n.type === "prophet") out.hasProphet = true;
    });
    if (!edges.length) {
      out.gaps.push("No chain edges on the graph for this report yet — open Graph and use Fetch isnād sketch, or pick a curated path.");
    } else {
      if (!out.hasProphet)
        out.gaps.push("Prophet ﷺ node not linked on this path (may be incomplete parse or book-only link).");
      if (!out.hasBook)
        out.gaps.push("Book node not linked on this path.");
      // simple generation jump heuristic
      var gens = out.generations.slice().sort(function (a, b) {
        return a - b;
      });
      for (var i = 1; i < gens.length; i++) {
        if (gens[i] - gens[i - 1] > 2) {
          out.gaps.push(
            "Generation step larger than 2 between some nodes (structural flag only — not a classical defect ruling)."
          );
          break;
        }
      }
    }
    if (out.parsed)
      out.notes.push("Part of this path was parsed from Arabic edition text (transmission verbs). Educational sketch — verify names on sunnah.com.");
    if (out.curated)
      out.notes.push("Path includes curated high-confidence edges from this desk’s data pack.");
    return out;
  }

  function packCorroboration(report) {
    if (!report || !state.data) return { count: 0, titles: [] };
    var key = guessHarmonyKey(report);
    var titles = [];
    (state.data.reports || []).concat(state.bank.reports || []).forEach(function (r) {
      if (!r || r.id === report.id) return;
      if (key && guessHarmonyKey(r) === key) titles.push(r.title);
      else if (
        report.collections &&
        r.collections &&
        report.collections[0] &&
        r.collections[0] &&
        report.collections[0].name === r.collections[0].name
      ) {
        /* same book only — weak signal, skip unless theme match */
      }
    });
    // unique
    var seen = {};
    titles = titles.filter(function (t) {
      if (seen[t]) return false;
      seen[t] = true;
      return true;
    });
    return { count: titles.length, titles: titles.slice(0, 8), theme: key };
  }

  function coverageScore(report, struct) {
    var score = 0;
    var parts = [];
    if (report && report.grade && /ṣaḥīḥ|sahih|collection/i.test(report.grade)) {
      score += 2;
      parts.push("Collection / grade label present");
    }
    if (report && report.verify) {
      score += 1;
      parts.push("Primary URL present");
    }
    if (struct.edgeCount > 0) {
      score += 2;
      parts.push("Graph path edges available");
    }
    if (struct.curated) {
      score += 1;
      parts.push("Curated pack path");
    }
    if (struct.parsed) {
      score += 1;
      parts.push("Parsed Arabic sketch (verify)");
    }
    if (guessHarmonyKey(report)) {
      score += 1;
      parts.push("Theme harmony prompts available");
    }
    var level = "Sparse";
    if (score >= 6) level = "Stronger (for this desk)";
    else if (score >= 3) level = "Partial";
    return { score: score, level: level, parts: parts };
  }


  /* ===== Phase 2 · grades fetch + curated rijāl ===== */
  var RIJAL = null;
  var gradeCache = {};

  function loadRijal(cb) {
    if (RIJAL) {
      if (cb) cb(RIJAL);
      return;
    }
    fetch("/craft/assets/data/isnad-rijal-curated-v1.json")
      .then(function (r) {
        return r.json();
      })
      .then(function (j) {
        RIJAL = j;
        if (cb) cb(RIJAL);
      })
      .catch(function () {
        RIJAL = { narrators: {} };
        if (cb) cb(RIJAL);
      });
  }

  function matchRijalNote(label) {
    if (!RIJAL || !RIJAL.narrators) return null;
    var s = String(label || "").toLowerCase();
    var best = null;
    Object.keys(RIJAL.narrators).forEach(function (k) {
      var n = RIJAL.narrators[k];
      var aliases = (n.aliases || []).concat([n.label || "", k]);
      for (var i = 0; i < aliases.length; i++) {
        var a = String(aliases[i]).toLowerCase();
        if (a && (s.indexOf(a) !== -1 || a.indexOf(s.slice(0, 12)) !== -1)) {
          best = n;
          return;
        }
      }
    });
    return best;
  }

  function editionKeyFromReport(report) {
    if (!report || !report.collections || !report.collections[0]) return null;
    var name = (report.collections[0].name || "").toLowerCase();
    var num = report.collections[0].number;
    if (!num) return null;
    var book = "bukhari";
    if (name.indexOf("muslim") !== -1) book = "muslim";
    else if (name.indexOf("tirmidh") !== -1) book = "tirmidhi";
    else if (name.indexOf("dāw") !== -1 || name.indexOf("dawud") !== -1) book = "abudawud";
    else if (name.indexOf("nas") !== -1) book = "nasai";
    else if (name.indexOf("mājah") !== -1 || name.indexOf("majah") !== -1) book = "ibnmajah";
    return { book: book, num: num, eng: "eng-" + book };
  }

  function fetchApiGrades(report, done) {
    var ek = editionKeyFromReport(report);
    if (!ek) {
      done(null);
      return;
    }
    var cacheKey = ek.eng + ":" + ek.num;
    if (gradeCache[cacheKey]) {
      done(gradeCache[cacheKey]);
      return;
    }
    var url = API_BASE + ek.eng + "/" + ek.num + ".json";
    fetch(url, { mode: "cors" })
      .then(function (res) {
        if (!res.ok) throw new Error("http");
        return res.json();
      })
      .then(function (j) {
        var h = j.hadiths && j.hadiths[0];
        var grades = (h && h.grades) || [];
        var payload = {
          grades: grades,
          source: "fawazahmed0/hadith-api mirror",
          edition: ek.eng,
          number: ek.num,
          fetchedAt: Date.now()
        };
        gradeCache[cacheKey] = payload;
        done(payload);
      })
      .catch(function () {
        done(null);
      });
  }

  function renderGradeSection(gradesPayload) {
    var html = '<section class="ih-an-block">';
    html += "<h3>1b · Grades from open mirror (when present)</h3>";
    if (!gradesPayload) {
      html +=
        "<p>No grade array returned for this number in the open hadith-api mirror (common for some Ṣaḥīḥ entries). Rely on the collection label and <a href=\"https://sunnah.com\" target=\"_blank\" rel=\"noopener\">sunnah.com</a>.</p>";
    } else if (!gradesPayload.grades || !gradesPayload.grades.length) {
      html +=
        "<p>Mirror returned an <strong>empty grades list</strong> for " +
        escapeHtml(gradesPayload.edition) +
        " #" +
        escapeHtml(String(gradesPayload.number)) +
        ". That does not mean weak — many Ṣaḥīḥ reports carry no extra grader row in this dataset.</p>";
      html +=
        '<p class="ih-meta">Source: ' +
        escapeHtml(gradesPayload.source) +
        " · educational cross-check only.</p>";
    } else {
      html += "<ul>";
      gradesPayload.grades.forEach(function (g) {
        var name = typeof g === "string" ? g : g.name || g.grade || JSON.stringify(g);
        var by = typeof g === "object" && g.graded_by ? " · " + g.graded_by : "";
        html += "<li>" + escapeHtml(String(name)) + escapeHtml(by) + "</li>";
      });
      html += "</ul>";
      html +=
        '<p class="ih-meta">Source: ' +
        escapeHtml(gradesPayload.source) +
        " · named graders when present · <strong>not a Clarity ruling</strong>.</p>";
    }
    html += "</section>";
    return html;
  }


  /* ===== Phase 3 · full matn + external study links ===== */
  function ensureFullMatn(report, done) {
    if (!report) {
      done(report);
      return;
    }
    var needEng = !(report.text_en && String(report.text_en).length > 40);
    var needAra = !(report.text_ar && String(report.text_ar).length > 20);
    if (!needEng && !needAra) {
      done(report);
      return;
    }
    var ek = editionKeyFromReport(report);
    if (!ek) {
      done(report);
      return;
    }
    var pending = (needEng ? 1 : 0) + (needAra ? 1 : 0);
    function oneDone() {
      pending -= 1;
      if (pending <= 0) {
        try {
          upsertBankReport(report);
        } catch (e) {}
        done(report);
      }
    }
    if (needEng) {
      fetch(API_BASE + ek.eng + "/" + ek.num + ".json", { mode: "cors" })
        .then(function (r) {
          return r.ok ? r.json() : null;
        })
        .then(function (j) {
          var h = j && j.hadiths && j.hadiths[0];
          if (h && h.text) report.text_en = h.text;
          oneDone();
        })
        .catch(function () {
          oneDone();
        });
    }
    if (needAra) {
      var araMap = {
        bukhari: "ara-bukhari",
        muslim: "ara-muslim",
        tirmidhi: "ara-tirmidhi",
        abudawud: "ara-abudawud",
        nasai: "ara-nasai",
        ibnmajah: "ara-ibnmajah"
      };
      var ara = araMap[ek.book];
      if (!ara) {
        oneDone();
      } else {
        fetch(API_BASE + ara + "/" + ek.num + ".json", { mode: "cors" })
          .then(function (r) {
            return r.ok ? r.json() : null;
          })
          .then(function (j) {
            var h = j && j.hadiths && j.hadiths[0];
            if (h && h.text) report.text_ar = h.text;
            oneDone();
          })
          .catch(function () {
            oneDone();
          });
      }
    }
  }

  function externalStudyLinks(report) {
    var q = "";
    if (report && report.collections && report.collections[0]) {
      q = (report.collections[0].name || "") + " " + (report.collections[0].number || "");
    } else if (report && report.title) {
      q = report.title;
    }
    q = String(q).trim() || "hadith";
    var enc = encodeURIComponent(q);
    var textQ = encodeURIComponent((report && report.text_en ? report.text_en.slice(0, 80) : q));
    return {
      sunnahSearch: "https://sunnah.com/search?q=" + enc,
      sunnahPrimary: (report && report.verify) || "https://sunnah.com/",
      dorarHint: "https://dorar.net/hadith/search?q=" + textQ,
      quran: "https://quran.com/"
    };
  }


  /* ===== Phase 4a · path viz + pivot + provenance (Analysis only) ===== */
  function pathGraphForReport(report) {
    var edges = [];
    var nodes = [];
    var idset = {};
    if (!report || !state.data) return { nodes: [], edges: [], degrees: {}, pivot: null };
    (state.data.edges || []).forEach(function (e) {
      if (e.report_id === report.id) {
        edges.push(e);
        idset[e.from] = true;
        idset[e.to] = true;
      }
    });
    (state.data.nodes || []).forEach(function (n) {
      if (idset[n.id]) nodes.push(n);
    });
    var degrees = {};
    edges.forEach(function (e) {
      degrees[e.from] = (degrees[e.from] || 0) + 1;
      degrees[e.to] = (degrees[e.to] || 0) + 1;
    });
    var pivot = null;
    var best = 0;
    Object.keys(degrees).forEach(function (id) {
      if (degrees[id] > best && id !== "prophet") {
        best = degrees[id];
        pivot = id;
      }
    });
    var pivotNode = null;
    if (pivot) {
      nodes.forEach(function (n) {
        if (n.id === pivot) pivotNode = n;
      });
    }
    return {
      nodes: nodes,
      edges: edges,
      degrees: degrees,
      pivot: pivotNode,
      pivotDegree: best
    };
  }

  function orderPathNodes(pg) {
    // Simple topological-ish order: prefer prophet last in display (right), books near end
    var nodes = pg.nodes.slice();
    nodes.sort(function (a, b) {
      var ga = a.generation != null ? a.generation : 50;
      var gb = b.generation != null ? b.generation : 50;
      if (a.type === "prophet") ga = 0;
      if (b.type === "prophet") gb = 0;
      if (a.type === "book") ga = 99;
      if (b.type === "book") gb = 99;
      return ga - gb;
    });
    return nodes;
  }

  function renderPathVizSvg(report, pg) {
    var ordered = orderPathNodes(pg);
    if (!ordered.length) {
      return '<p class="ih-meta">No path edges to visualise yet.</p>';
    }
    var w = Math.max(320, ordered.length * 72 + 40);
    var h = 120;
    var svg =
      '<svg class="ih-path-viz" viewBox="0 0 ' +
      w +
      " " +
      h +
      '" width="100%" height="' +
      h +
      '" role="img" aria-label="Selected isnād path strength strip">';
    var coords = {};
    ordered.forEach(function (n, i) {
      var x = 30 + i * ((w - 60) / Math.max(1, ordered.length - 1));
      if (ordered.length === 1) x = w / 2;
      var y = h / 2;
      coords[n.id] = { x: x, y: y, n: n };
    });
    // edges
    pg.edges.forEach(function (e) {
      var a = coords[e.from],
        b = coords[e.to];
      if (!a || !b) return;
      var thick = 2 + Math.min(4, (pg.degrees[e.from] || 1) + (pg.degrees[e.to] || 1)) / 2;
      svg +=
        '<line x1="' +
        a.x +
        '" y1="' +
        a.y +
        '" x2="' +
        b.x +
        '" y2="' +
        b.y +
        '" stroke="rgba(201,162,39,0.75)" stroke-width="' +
        thick +
        '" />';
    });
    ordered.forEach(function (n) {
      var c = coords[n.id];
      var isPivot = pg.pivot && pg.pivot.id === n.id;
      var r = isPivot ? 11 : n.type === "prophet" ? 10 : 8;
      var fill =
        n.type === "prophet"
          ? "#c9a227"
          : n.type === "book"
            ? "#3d2e14"
            : n.type === "companion"
              ? "#1e7d5e"
              : "#245b4a";
      if (isPivot) fill = "#7dd3b0";
      svg +=
        '<circle cx="' +
        c.x +
        '" cy="' +
        c.y +
        '" r="' +
        r +
        '" fill="' +
        fill +
        '" stroke="rgba(232,213,163,0.5)" stroke-width="1.5" />';
      var lab = (n.label || "").slice(0, 14);
      svg +=
        '<text x="' +
        c.x +
        '" y="' +
        (c.y + 28) +
        '" text-anchor="middle" fill="#e8d5a3" font-size="9">' +
        escapeHtml(lab) +
        "</text>";
    });
    svg += "</svg>";
    svg +=
      '<p class="ih-meta">Path strength strip · thicker lines ≈ higher local degree on <em>this</em> path · teal ring candidate = computational pivot · educational only</p>';
    return svg;
  }

  function provenanceBlock(report, gradesPayload) {
    var lines = [];
    lines.push("Desk: Clarity Craft · Isnād Analysis");
    lines.push("Pack: isnad-curated + on-device bank");
    if (report.source) lines.push("Report source tag: " + report.source);
    if (gradesPayload && gradesPayload.fetchedAt)
      lines.push("Mirror grades checked: " + new Date(gradesPayload.fetchedAt).toISOString());
    if (report.chainParsed) lines.push("Arabic sketch parse: yes (verify names)");
    lines.push("Generated: " + new Date().toISOString());
    lines.push("Last-verified by user: open sunnah.com primary link above");
    var html = '<section class="ih-an-block ih-an-prov">';
    html += "<h3>Provenance</h3><ul>";
    lines.forEach(function (L) {
      html += "<li>" + escapeHtml(L) + "</li>";
    });
    html +=
      '</ul><p class="ih-meta">Timestamps are device-local. This tool does not certify authenticity.</p></section>';
    return html;
  }


  function refreshAnalysisIfOpen() {
    var analysis = $("ih-panel-analysis");
    if (analysis && !analysis.hidden) {
      try {
        renderAnalysis();
      } catch (err) {}
    }
  }


  /* ===== Phase 4b · matn similarity + visual clusters (Analysis only) ===== */
  function tokenizeMatn(text) {
    return String(text || "")
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .split(/\s+/)
      .filter(function (w) {
        return w.length > 2;
      });
  }

  function jaccardSimilarity(a, b) {
    var ta = tokenizeMatn(a);
    var tb = tokenizeMatn(b);
    if (!ta.length || !tb.length) return 0;
    var sa = {};
    var sb = {};
    ta.forEach(function (w) {
      sa[w] = true;
    });
    tb.forEach(function (w) {
      sb[w] = true;
    });
    var inter = 0;
    Object.keys(sa).forEach(function (w) {
      if (sb[w]) inter += 1;
    });
    var union = Object.keys(sa).length + Object.keys(sb).length - inter;
    return union ? inter / union : 0;
  }

  function collectCorpusReports() {
    var list = [];
    var seen = {};
    function add(r) {
      if (!r || !r.id || seen[r.id]) return;
      seen[r.id] = true;
      list.push(r);
    }
    if (state.data && state.data.reports) state.data.reports.forEach(add);
    if (state.bank && state.bank.reports) state.bank.reports.forEach(add);
    return list;
  }

  function matnSimilarityHits(report, limit) {
    limit = limit || 6;
    if (!report || !report.text_en) return [];
    var corpus = collectCorpusReports();
    var hits = [];
    corpus.forEach(function (r) {
      if (r.id === report.id) return;
      if (!r.text_en) return;
      var score = jaccardSimilarity(report.text_en, r.text_en);
      if (score >= 0.12) {
        hits.push({
          id: r.id,
          title: r.title,
          score: score,
          grade: r.grade,
          verify: r.verify
        });
      }
    });
    hits.sort(function (a, b) {
      return b.score - a.score;
    });
    return hits.slice(0, limit);
  }

  function renderSimilarityCluster(report) {
    var hits = matnSimilarityHits(report, 6);
    var html = '<section class="ih-an-block ih-an-sim">';
    html += "<h3>5b · Matn similarity · on-device corpus</h3>";
    html +=
      '<p class="ih-meta">Token-overlap (Jaccard) on English matn in curated pack + your device bank. <strong>Not</strong> an embedding model verdict · <strong>not</strong> classical shawāhid grading.</p>';
    if (!hits.length) {
      html +=
        "<p>No close textual neighbours in the available desk corpus yet. Fetch more numbered reports to grow the bank.</p>";
      html += "</section>";
      return html;
    }
    html += '<div class="ih-sim-bars" role="list">';
    hits.forEach(function (h) {
      var pct = Math.round(h.score * 100);
      html +=
        '<div class="ih-sim-row" role="listitem">' +
        '<div class="ih-sim-label"><strong>' +
        escapeHtml(h.title || h.id) +
        "</strong> · " +
        pct +
        "%</div>" +
        '<div class="ih-sim-track"><div class="ih-sim-fill" style="width:' +
        pct +
        '%"></div></div>';
      if (h.verify) {
        html +=
          '<a class="ih-sim-link" href="' +
          escapeHtml(h.verify) +
          '" target="_blank" rel="noopener">sunnah.com</a>';
      }
      html +=
        ' <button type="button" class="ih-btn ih-sim-open" data-sim-id="' +
        escapeHtml(h.id) +
        '">Open</button>';
      html += "</div>";
    });
    html += "</div></section>";
    return html;
  }

  function chronologyNotes(pathNodes) {
    var notes = [];
    if (!pathNodes || !RIJAL) return notes;
    pathNodes.forEach(function (n) {
      var rj = matchRijalNote(n.label) || matchRijalNote(n.label_ar);
      if (rj && rj.death_ah) {
        notes.push({
          label: rj.label || n.label,
          death_ah: rj.death_ah,
          note: rj.note || ""
        });
      }
    });
    return notes;
  }

  function renderChronology(pathNodes) {
    var notes = chronologyNotes(pathNodes);
    var html = '<section class="ih-an-block">';
    html += "<h3>3b · Chronology chips (curated only)</h3>";
    if (!notes.length) {
      html +=
        '<p class="ih-meta">No curated death-year chips for names on this path. Absence of a chip is not a defect ruling.</p>';
      html += "</section>";
      return html;
    }
    html += '<div class="ih-chrono-row">';
    notes.forEach(function (n) {
      html +=
        '<span class="ih-chrono-chip"><strong>' +
        escapeHtml(n.label) +
        "</strong> · ~" +
        n.death_ah +
        " AH</span>";
    });
    html += "</div>";
    html +=
      '<p class="ih-meta">Years are approximate study aids from the curated rijāl pack — verify in classical biographies.</p>';
    html += "</section>";
    return html;
  }

  function enhancePathVizColors(pg) {
    // reliability tint metadata for legend under viz
    var html = '<div class="ih-viz-legend">';
    html += "<span class=\"ih-leg-p\">Prophet</span>";
    html += "<span class=\"ih-leg-c\">Companion</span>";
    html += "<span class=\"ih-leg-s\">Scholar / Successor</span>";
    html += "<span class=\"ih-leg-b\">Book</span>";
    html += "<span class=\"ih-leg-v\">Pivot candidate</span>";
    html += "</div>";
    return html;
  }


  /* ===== Nuskha / matn-context layer (Analysis only) ===== */
  function topMatnTokens(text, n) {
    n = n || 12;
    var stop = {
      the: 1, and: 1, for: 1, that: 1, with: 1, this: 1, from: 1, his: 1, her: 1,
      who: 1, was: 1, are: 1, has: 1, have: 1, been: 1, will: 1, not: 1, but: 1,
      they: 1, their: 1, said: 1, allah: 1, prophet: 1, messenger: 1, upon: 1,
      him: 1, you: 1, your: 1, our: 1, may: 1, one: 1, all: 1, any: 1,
      when: 1, then: 1, than: 1, into: 1, also: 1, about: 1
    };
    var toks = tokenizeMatn(text);
    var freq = {};
    toks.forEach(function (w) {
      if (stop[w] || w.length < 4) return;
      freq[w] = (freq[w] || 0) + 1;
    });
    return Object.keys(freq)
      .map(function (w) {
        return { w: w, c: freq[w] };
      })
      .sort(function (a, b) {
        return b.c - a.c;
      })
      .slice(0, n);
  }

  function renderMatnFingerprint(report) {
    var toks = topMatnTokens(report && report.text_en, 10);
    var html = '<div class="ih-fingerprint">';
    html += "<h4>Matn keyword fingerprint (English tokens)</h4>";
    if (!toks.length) {
      html += '<p class="ih-meta">Load English matn to build a fingerprint.</p></div>';
      return html;
    }
    var max = toks[0].c || 1;
    html += '<div class="ih-fp-bars">';
    toks.forEach(function (t) {
      var pct = Math.max(8, Math.round((t.c / max) * 100));
      html +=
        '<div class="ih-fp-row"><span class="ih-fp-w">' +
        escapeHtml(t.w) +
        '</span><span class="ih-fp-track"><span class="ih-fp-fill" style="width:' +
        pct +
        '%"></span></span><span class="ih-fp-c">' +
        t.c +
        "</span></div>";
    });
    html += "</div>";
    html +=
      '<p class="ih-meta">Computational token frequency on this desk — study aid for themes, not tafsīr.</p></div>';
    return html;
  }

  function renderEditionRadar(report) {
    var slots = [
      { key: "ar", label: "Arabic matn", on: !!(report && report.text_ar) },
      { key: "en", label: "English matn", on: !!(report && report.text_en) },
      { key: "sun", label: "sunnah.com link", on: !!(report && report.verify) },
      { key: "gr", label: "Grade label", on: !!(report && report.grade) },
      {
        key: "ch",
        label: "Chain sketch",
        on: !!(report && report.chainNames && report.chainNames.length)
      },
      {
        key: "sim",
        label: "Bank neighbours",
        on: matnSimilarityHits(report, 1).length > 0
      }
    ];
    var onCount = slots.filter(function (s) {
      return s.on;
    }).length;
    var html = '<div class="ih-radar">';
    html += "<h4>Edition / context readiness</h4>";
    html +=
      '<svg class="ih-radar-svg" viewBox="0 0 200 200" width="180" height="180" role="img" aria-label="Context readiness radar">';
    html +=
      '<circle cx="100" cy="100" r="70" fill="none" stroke="rgba(201,162,39,0.2)" />';
    html +=
      '<circle cx="100" cy="100" r="45" fill="none" stroke="rgba(201,162,39,0.15)" />';
    html +=
      '<circle cx="100" cy="100" r="20" fill="none" stroke="rgba(201,162,39,0.12)" />';
    slots.forEach(function (s, i) {
      var ang = (Math.PI * 2 * i) / slots.length - Math.PI / 2;
      var r = s.on ? 68 : 28;
      var x = 100 + r * Math.cos(ang);
      var y = 100 + r * Math.sin(ang);
      var lx = 100 + 88 * Math.cos(ang);
      var ly = 100 + 88 * Math.sin(ang);
      html +=
        '<line x1="100" y1="100" x2="' +
        x +
        '" y2="' +
        y +
        '" stroke="' +
        (s.on ? "rgba(125,211,176,0.7)" : "rgba(201,162,39,0.25)") +
        '" stroke-width="2" />';
      html +=
        '<circle cx="' +
        x +
        '" cy="' +
        y +
        '" r="' +
        (s.on ? 7 : 4) +
        '" fill="' +
        (s.on ? "#7dd3b0" : "#3d2e14") +
        '" />';
      html +=
        '<text x="' +
        lx +
        '" y="' +
        ly +
        '" text-anchor="middle" fill="#e8d5a3" font-size="7">' +
        escapeHtml(s.label.split(" ")[0]) +
        "</text>";
    });
    html += "</svg>";
    html +=
      "<p><strong>" +
      onCount +
      "/" +
      slots.length +
      "</strong> context slots ready on this desk</p>";
    html += '<ul class="ih-radar-list">';
    slots.forEach(function (s) {
      html += "<li>" + (s.on ? "● " : "○ ") + escapeHtml(s.label) + "</li>";
    });
    html += "</ul></div>";
    return html;
  }

  function nuskhaStudyDoors(report) {
    var links = externalStudyLinks(report);
    var col = (report && report.collections && report.collections[0]) || {};
    var book = (col.name || "hadith").toLowerCase();
    var doors = [
      {
        title: "Primary numbered entry",
        url: links.sunnahPrimary,
        note: "Stable sunnah.com number — start here for wording and chapter."
      },
      {
        title: "sunnah.com search (variants / neighbours)",
        url: links.sunnahSearch,
        note: "Find related numbers and chapter context."
      },
      {
        title: "dorar.net search (takhrīj / Arabic apparatus)",
        url: links.dorarHint,
        note: "External encyclopaedia — open in new tab; not embedded."
      },
      {
        title: "Matn comparison desk (alifta HadithWeb)",
        url: "https://sunna.alifta.gov.sa/",
        note: "Official HadithWeb includes matn comparison tools — study wording across books (external)."
      },
      {
        title: "Qurʾān thematic door",
        url: links.quran,
        note: "Read harmony prompts below against the mushaf."
      }
    ];
    var html = '<div class="ih-nuskha">';
    html += "<h4>Nuskha &amp; edition study doors</h4>";
    html +=
      '<p class="ih-meta"><strong>Nuskha (نسخة)</strong> in ḥadīth study often means a manuscript copy or a transmitted written exemplar of a collection. Online tools open doors to wording, takhrīj, and parallel matns — they do not replace critical editions or a teacher.</p>';
    html += "<ul>";
    doors.forEach(function (d) {
      html +=
        '<li><a href="' +
        escapeHtml(d.url) +
        '" target="_blank" rel="noopener">' +
        escapeHtml(d.title) +
        "</a> — " +
        escapeHtml(d.note) +
        "</li>";
    });
    html += "</ul>";
    if (book.indexOf("bukhari") !== -1) {
      html +=
        '<p class="ih-meta">Bukhārī nuskha culture is rich (annotated teaching copies, regional lines). Online numbers track received traditions — verify odd wording with a teacher.</p>';
    }
    if (book.indexOf("muslim") !== -1) {
      html +=
        '<p class="ih-meta">Muslim numbering can differ by edition; prefer the sunnah.com number on this desk when cross-walking.</p>';
    }
    html += "</div>";
    return html;
  }

  function renderMatnStudyEnriched(report, harm) {
    var html = '<section class="ih-an-block ih-an-matn-study">';
    html += "<h3>4 · Matn study · Qurʾān, nuskha doors &amp; context tools</h3>";
    html += '<div class="ih-matn-tools">';
    html += renderEditionRadar(report);
    html += renderMatnFingerprint(report);
    html += "</div>";
    html += nuskhaStudyDoors(report);
    if (harm) {
      html += "<p>Theme pairing: <strong>" + escapeHtml(harm.label) + "</strong></p><ul>";
      harm.ayat.forEach(function (a) {
        html +=
          '<li><a href="' +
          escapeHtml(a.url) +
          '" target="_blank" rel="noopener">' +
          escapeHtml(a.ref) +
          "</a> — " +
          escapeHtml(a.note) +
          "</li>";
      });
      html += "</ul><p>" + escapeHtml(harm.sunnah) + "</p>";
    } else {
      html +=
        "<p>No curated theme pairing for this text yet. Use keyword fingerprint + Qurʾān search with a teacher.</p>";
    }
    html +=
      '<p class="ih-meta">Hierarchy: Qurʾān and established Sunnah guide understanding. Radar / fingerprint / nuskha doors are study prompts — never automated conflict or authenticity verdicts.</p>';
    html += "</section>";
    return html;
  }


  /* ===== Three-layer Analysis enrichment + rijāl bios ===== */
  var QURAN_VERSE_CACHE = {};
  var HARMONY_VERSES = {
    mother: [
      { key: "17:23", surah: 17, ayah: 23, note: "Kindness and humility toward parents." },
      { key: "17:24", surah: 17, ayah: 24, note: "Wing of humility from mercy." },
      { key: "31:14", surah: 31, ayah: 14, note: "Mother carried in hardship upon hardship." },
      { key: "46:15", surah: 46, ayah: 15, note: "We have enjoined on man kindness to parents." }
    ],
    intention: [
      { key: "98:5", surah: 98, ayah: 5, note: "Worship with sincerity." },
      { key: "6:162", surah: 6, ayah: 162, note: "Prayer and sacrifice for Allah." },
      { key: "4:146", surah: 4, ayah: 146, note: "Sincerity with Allah." }
    ],
    brother: [
      { key: "49:10", surah: 49, ayah: 10, note: "Believers are brothers." },
      { key: "59:9", surah: 59, ayah: 9, note: "Preferring others over themselves." },
      { key: "3:103", surah: 3, ayah: 103, note: "Hold firmly to the rope of Allah together." }
    ],
    speech: [
      { key: "17:53", surah: 17, ayah: 53, note: "Say that which is best." },
      { key: "4:148", surah: 4, ayah: 148, note: "Allah does not like public evil talk except by one wronged." },
      { key: "33:70", surah: 33, ayah: 70, note: "Speak words straight to the point." }
    ],
    mercy: [
      { key: "21:107", surah: 21, ayah: 107, note: "Mercy to the worlds." },
      { key: "7:156", surah: 7, ayah: 156, note: "My mercy encompasses all things." },
      { key: "6:12", surah: 6, ayah: 12, note: "He has prescribed mercy upon Himself." }
    ],
    pillars: [
      { key: "2:43", surah: 2, ayah: 43, note: "Establish prayer and give zakāh." },
      { key: "3:97", surah: 3, ayah: 97, note: "Ḥajj to the House." },
      { key: "2:183", surah: 2, ayah: 183, note: "Fasting prescribed as for those before you." }
    ],
    sincerity: [
      { key: "98:5", surah: 98, ayah: 5, note: "Pure religion for Allah." },
      { key: "39:2", surah: 39, ayah: 2, note: "Worship Allah, sincere to Him in religion." }
    ],
    strength: [
      { key: "8:60", surah: 8, ayah: 60, note: "Prepare strength as you are able." },
      { key: "2:286", surah: 2, ayah: 286, note: "Allah does not burden a soul beyond its capacity." }
    ]
  };

  function fetchQuranAyah(surah, ayah, done) {
    var key = surah + ":" + ayah;
    if (QURAN_VERSE_CACHE[key]) {
      done(QURAN_VERSE_CACHE[key]);
      return;
    }
    // fawazahmed0 quran-api style CDN
    var url =
      "https://cdn.jsdelivr.net/gh/fawazahmed0/quran-api@1/editions/eng-sahih-international/" +
      surah +
      "/" +
      ayah +
      ".json";
    var urlAr =
      "https://cdn.jsdelivr.net/gh/fawazahmed0/quran-api@1/editions/ara-quranuthmanihaf/" +
      surah +
      "/" +
      ayah +
      ".json";
    var out = { key: key, surah: surah, ayah: ayah, text_en: "", text_ar: "" };
    var left = 2;
    function fin() {
      left -= 1;
      if (left <= 0) {
        QURAN_VERSE_CACHE[key] = out;
        done(out);
      }
    }
    fetch(url, { mode: "cors" })
      .then(function (r) {
        return r.ok ? r.json() : null;
      })
      .then(function (j) {
        if (j && j.text) out.text_en = j.text;
        else if (j && j.verse && j.verse.text) out.text_en = j.verse.text;
        fin();
      })
      .catch(function () {
        fin();
      });
    fetch(urlAr, { mode: "cors" })
      .then(function (r) {
        return r.ok ? r.json() : null;
      })
      .then(function (j) {
        if (j && j.text) out.text_ar = j.text;
        else if (j && j.verse && j.verse.text) out.text_ar = j.verse.text;
        fin();
      })
      .catch(function () {
        fin();
      });
  }

  function continuityAssessment(struct, pg) {
    var flags = [];
    var label = "Insufficient path data";
    if (!struct.edgeCount) {
      flags.push("No edges on desk graph for this report.");
      return { label: label, flags: flags, classicalHint: "Cannot speak of ittiṣāl without a visible path." };
    }
    if (struct.hasProphet && struct.edgeCount >= 1) {
      label = "Connected path present (desk data)";
    }
    if (struct.gaps.length) {
      label = "Path with structural flags";
      flags = flags.concat(struct.gaps);
    }
    if (!struct.hasProphet) flags.push("Prophet ﷺ endpoint not linked on this path.");
    if (!struct.hasBook) flags.push("Book node not linked on this path.");
    return {
      label: label,
      flags: flags,
      classicalHint:
        "Heuristic continuity only. Classical muttaṣil / munqaṭiʿ / mursal rulings require specialist isnād criticism — not this desk."
    };
  }

  function breadthClassDesk(report, pg, corr) {
    // Honest desk-coverage class — NOT classical frequency taxonomy without source
    var routes = (pg && pg.edges && pg.edges.length) || 0;
    var neighbours = (corr && corr.count) || 0;
    var pack = "desk graph + on-device bank";
    if (routes === 0 && neighbours === 0) {
      return {
        code: "insufficient",
        label: "Insufficient data for frequency class",
        detail: "No routes on graph and no themed neighbours in bank.",
        pack: pack
      };
    }
    if (routes <= 2 && neighbours <= 1) {
      return {
        code: "sparse",
        label: "Sparse coverage in available desk data",
        detail:
          "Few edges / neighbours visible here. Classical terms (gharīb / ʿazīz / mashhūr / mutawātir) are NOT assigned from this count.",
        pack: pack
      };
    }
    if (neighbours >= 3 || routes >= 5) {
      return {
        code: "several",
        label: "Several related items in desk data",
        detail:
          "Multiple themed or path items on this desk. Still not a classical mutawātir ruling.",
        pack: pack
      };
    }
    return {
      code: "partial",
      label: "Partial coverage in available desk data",
      detail: "Some path/neighbour data present. Insufficient for classical frequency taxonomy.",
      pack: pack
    };
  }

  function renderLayer1Isnad(report, struct, pg, corr) {
    var cont = continuityAssessment(struct, pg);
    var br = breadthClassDesk(report, pg, corr);
    var html = '<section class="ih-an-block ih-layer1">';
    html += "<h3>Layer 1 · Deepened isnād structure</h3>";
    html +=
      '<p class="edu-stamp">Educational / structural observations only — not classical rulings of ittiṣāl, irsāl, or inqiṭāʿ.</p>';
    html +=
      "<p><strong>Continuity (heuristic):</strong> " +
      escapeHtml(cont.label) +
      "</p>";
    html +=
      "<p>Edges: <strong>" +
      struct.edgeCount +
      "</strong> · Nodes: <strong>" +
      struct.nodeCount +
      "</strong> · Prophet linked: " +
      (struct.hasProphet ? "yes" : "no") +
      " · Book linked: " +
      (struct.hasBook ? "yes" : "no") +
      "</p>";
    if (cont.flags.length) {
      html += "<ul>";
      cont.flags.forEach(function (f) {
        html += "<li>" + escapeHtml(f) + "</li>";
      });
      html += "</ul>";
    }
    html += '<p class="ih-meta">' + escapeHtml(cont.classicalHint) + "</p>";

    html +=
      "<p><strong>Transmission breadth (desk data only):</strong> " +
      escapeHtml(br.label) +
      "</p>";
    html += '<p class="ih-meta">' + escapeHtml(br.detail) + " · Provenance: " + escapeHtml(br.pack) + "</p>";

    if (pg.pivot) {
      html +=
        "<p><strong>Pivot / madār candidate (computational):</strong> " +
        escapeHtml(pg.pivot.label) +
        " · local degree " +
        pg.pivotDegree +
        "</p>";
      html +=
        '<p class="ih-meta">Highest non-Prophet degree on <em>this path only</em> — not a classical madār ruling.</p>';
    } else {
      html +=
        '<p class="ih-meta">No pivot candidate (empty or single-link path) — insufficient data.</p>';
    }
    html +=
      '<p class="ih-meta">Provenance: desk graph pack · optional fawazahmed0 mirror grades · curated rijāl chips. dorar.net is link-only.</p>';
    html += "</section>";
    return html;
  }

  function renderLayer3Viz(report, pg) {
    var html = '<section class="ih-an-block ih-layer3">';
    html += "<h3>Layer 3 · Path-strength visualisation</h3>";
    html +=
      '<p class="edu-stamp">Thicker lines ≈ higher local connectivity in the desk’s graph data. Teal = computational pivot candidate. Educational only.</p>';
    html += renderPathVizSvg(report, pg);
    html += enhancePathVizColors(pg);
    // mini sankey-style ordered flow using same coords metaphor
    var ordered = orderPathNodes(pg);
    if (ordered.length > 1) {
      html += '<div class="ih-sankey-flow" aria-label="Ordered transmission flow">';
      ordered.forEach(function (n, i) {
        var isPivot = pg.pivot && pg.pivot.id === n.id;
        html +=
          '<span class="ih-sk-node' +
          (isPivot ? " is-pivot" : "") +
          (n.type === "prophet" ? " is-prophet" : "") +
          '">' +
          escapeHtml((n.label || "").slice(0, 18)) +
          "</span>";
        if (i < ordered.length - 1) html += '<span class="ih-sk-arrow" aria-hidden="true">→</span>';
      });
      html += "</div>";
    }
    html += "</section>";
    return html;
  }

  function renderRijalBios(pathNodes) {
    var html = '<section class="ih-an-block ih-rijal-bios">';
    html += "<h3>Rijāl spotlight · short biographies</h3>";
    html +=
      '<p class="edu-stamp">Curated study notes only — not a full ṭabaqāt encyclopaedia. Jarḥ wa taʿdīl requires classical manuals and a teacher.</p>';
    if (!pathNodes || !pathNodes.length) {
      html +=
        "<p>No path narrators on the graph yet. Select a curated path or fetch an isnād sketch on Graph, then return.</p></section>";
      return html;
    }
    var shown = 0;
    pathNodes.slice(0, 10).forEach(function (n) {
      var rj = matchRijalNote(n.label) || matchRijalNote(n.label_ar);
      var bio = (rj && (rj.bio || rj.note)) || n.note || "";
      if (!bio && !n.label) return;
      shown += 1;
      html += '<article class="ih-bio-card">';
      html += "<h4>" + escapeHtml(n.label || (rj && rj.label) || "Narrator") + "</h4>";
      if (n.type || (rj && rj.type))
        html += '<p class="ih-bio-type">' + escapeHtml(n.type || rj.type) + "</p>";
      if (rj && rj.death_ah)
        html += '<p class="ih-bio-year">~' + rj.death_ah + " AH (curated chip)</p>";
      if (bio) html += "<p>" + escapeHtml(bio) + "</p>";
      else
        html +=
          '<p class="ih-meta">Sparse bio on this desk — open sunnah.com search for this name.</p>';
      if (rj && rj.url)
        html +=
          '<p><a href="' +
          escapeHtml(rj.url) +
          '" target="_blank" rel="noopener">Search related reports →</a></p>';
      html += "</article>";
    });
    if (!shown)
      html += "<p>Insufficient curated biography data for names on this path.</p>";
    html += "</section>";
    return html;
  }

  function renderLayer2Harmony(report, harm, versePayloads) {
    var html = '<section class="ih-an-block ih-layer2">';
    html += "<h3>Layer 2 · Matn–Qurʾān harmony</h3>";
    html +=
      '<p class="edu-stamp">Study aid for thematic proximity only. Not tafsīr, not a ruling, and not a claim that the ḥadīth is explained by or limited to these verses.</p>';
    if (!harm) {
      html +=
        "<p>No curated theme map for this matn yet — insufficient data for a verse pairing on this desk.</p>";
      html +=
        '<p class="ih-meta">Open <a href="https://quran.com" target="_blank" rel="noopener">quran.com</a> and study with a teacher.</p>';
      html += "</section>";
      return html;
    }
    html += "<p>Theme: <strong>" + escapeHtml(harm.label) + "</strong></p>";
    var list = HARMONY_VERSES[guessHarmonyKey(report)] || [];
    if (!list.length && harm.ayat) {
      // fallback to link-only from old MATN_HARMONY
      html += "<ul>";
      harm.ayat.forEach(function (a) {
        html +=
          '<li><a href="' +
          escapeHtml(a.url) +
          '" target="_blank" rel="noopener">' +
          escapeHtml(a.ref) +
          "</a> — " +
          escapeHtml(a.note) +
          "</li>";
      });
      html += "</ul>";
    } else {
      html += '<div class="ih-verse-cards">';
      list.slice(0, 5).forEach(function (v, i) {
        var payload = (versePayloads && versePayloads[v.key]) || {};
        html += '<article class="ih-verse-card">';
        html +=
          "<h4><a href=\"https://quran.com/" +
          v.surah +
          "/" +
          v.ayah +
          '" target="_blank" rel="noopener">Qurʾān ' +
          escapeHtml(v.key) +
          "</a></h4>";
        if (payload.text_ar)
          html +=
            '<p class="ih-ar" lang="ar" dir="rtl">' + escapeHtml(payload.text_ar) + "</p>";
        if (payload.text_en) html += "<p>" + escapeHtml(payload.text_en) + "</p>";
        if (!payload.text_en && !payload.text_ar)
          html +=
            '<p class="ih-meta">Verse text not loaded yet — use the quran.com link.</p>';
        html += '<p class="ih-meta">' + escapeHtml(v.note) + "</p>";
        html += "</article>";
      });
      html += "</div>";
    }
    html +=
      "<p><strong>Study note:</strong> " +
      escapeHtml(harm.sunnah || "") +
      " Read these āyāt as mutual reinforcement or qualification prompts alongside the matn — always under a living teacher. Hierarchy remains: Qurʾān and the established Sunnah guide understanding; this panel does not issue tafsīr.</p>";
    html += "</section>";
    return html;
  }

  function coverageChip(report, struct, br, harm) {
    var bits = [];
    if (report && report.grade) bits.push("grade label");
    if (struct.edgeCount) bits.push("desk path");
    if (harm) bits.push("theme map");
    if (report && report.text_ar) bits.push("Arabic matn");
    var level = bits.length >= 3 ? "Stronger desk coverage" : bits.length ? "Partial desk coverage" : "Sparse desk coverage";
    return (
      '<div class="ih-coverage-chip" role="status"><strong>' +
      escapeHtml(level) +
      "</strong> · " +
      escapeHtml(bits.join(" · ") || "insufficient data") +
      " · " +
      escapeHtml(br.label) +
      "</div>"
    );
  }

  function renderAnalysis() {
    var body = $("ih-analysis-body");
    if (!body) return;
    var report = state.activeReport;
    if (!report) {
      body.innerHTML =
        '<p class="ih-analysis-empty">Select a report on the <strong>Graph</strong> tab (search, curated list, or online bank), then return here.</p>';
      return;
    }
    body.innerHTML = '<p class="ih-analysis-empty">Loading full matn &amp; building educational analysis…</p>';
    loadRijal(function () {
      ensureFullMatn(report, function (rep) {
        fetchApiGrades(rep, function (gradesPayload) {
          paintAnalysisCard(rep, gradesPayload);
        });
      });
    });
  }


  function fillLayer2Harmony(report) {
    var slot = $("ih-layer2-slot");
    if (!slot) return;
    var k = guessHarmonyKey(report);
    var harm = k && MATN_HARMONY[k] ? MATN_HARMONY[k] : null;
    var list = (k && HARMONY_VERSES[k]) || [];
    if (!list.length) {
      slot.innerHTML = renderLayer2Harmony(report, harm, {});
      return;
    }
    var payloads = {};
    var left = list.length;
    list.forEach(function (v) {
      fetchQuranAyah(v.surah, v.ayah, function (p) {
        payloads[v.key] = p;
        left -= 1;
        if (left <= 0) {
          slot.innerHTML = renderLayer2Harmony(report, harm, payloads);
        }
      });
    });
  }

  function paintAnalysisCard(report, gradesPayload) {
    var body = $("ih-analysis-body");
    if (!body || !report) return;
    var struct = structuralReport(report);
    var harmKey = guessHarmonyKey(report);
    var harm = harmKey ? MATN_HARMONY[harmKey] : null;
    var corr = packCorroboration(report);
    var cov = coverageScore(report, struct);

    var html = "";
    var links = externalStudyLinks(report);
    html += '<section class="ih-an-block ih-an-matn">';
    html += "<h3>1 · Full matn · Arabic &amp; English</h3>";
    html += "<p><strong>" + escapeHtml(report.title) + "</strong></p>";
    html += '<p><span class="ih-grade">' + escapeHtml(report.grade || "Grade not set on this desk") + "</span></p>";
    if (report.collections && report.collections.length) {
      html += "<ul>";
      report.collections.forEach(function (c) {
        html +=
          "<li>" +
          escapeHtml(c.name) +
          " " +
          escapeHtml(String(c.number)) +
          (c.url
            ? ' · <a href="' + escapeHtml(c.url) + '" target="_blank" rel="noopener">sunnah.com</a>'
            : "") +
          "</li>";
      });
      html += "</ul>";
    }
    if (report.text_ar) {
      html +=
        '<div class="ih-ar ih-matn-ar ih-an-matn-ar" lang="ar" dir="rtl"><p>' +
        escapeHtml(report.text_ar) +
        "</p></div>";
    } else {
      html +=
        '<p class="ih-meta">Arabic matn not loaded yet — open the primary sunnah.com page for the full Arabic text.</p>';
    }
    if (report.text_en) {
      html +=
        '<div class="ih-matn-en ih-an-matn-en"><p>' +
        escapeHtml(report.text_en) +
        "</p></div>";
    } else {
      html += '<p class="ih-meta">English matn not available on this desk yet.</p>';
    }
    html +=
      '<p class="ih-meta">Text is fetched from the open hadith-api mirror of sunnah.com data when possible. Always confirm the wording on the primary page.</p>';
    if (report.verify) {
      html +=
        '<p><a href="' +
        escapeHtml(report.verify) +
        '" target="_blank" rel="noopener">Open exact entry on sunnah.com →</a></p>';
    }
    html += "</section>";

    html += '<section class="ih-an-block">';
    html += "<h3>1a · External study doors</h3>";
    html += "<ul>";
    html +=
      '<li><a href="' +
      escapeHtml(links.sunnahPrimary) +
      '" target="_blank" rel="noopener">Primary sunnah.com entry</a></li>';
    html +=
      '<li><a href="' +
      escapeHtml(links.sunnahSearch) +
      '" target="_blank" rel="noopener">sunnah.com search</a> (related wording)</li>';
    html +=
      '<li><a href="' +
      escapeHtml(links.dorarHint) +
      '" target="_blank" rel="noopener">dorar.net search</a> (Arabic encyclopaedia — open externally; not embedded)</li>';
    html +=
      '<li><a href="' +
      escapeHtml(links.quran) +
      '" target="_blank" rel="noopener">quran.com</a> (for matn study prompts below)</li>';
    html += "</ul>";
    html +=
      '<p class="ih-meta">External sites are opened in a new tab. Clarity does not scrape dorar into this page — link only.</p>';
    html += "</section>";

    html += renderGradeSection(gradesPayload);
    var pgL = pathGraphForReport(report);
    var corrL = packCorroboration(report);
    var harmL = (function () {
      var k = guessHarmonyKey(report);
      return k && MATN_HARMONY[k] ? MATN_HARMONY[k] : null;
    })();
    var brL = breadthClassDesk(report, pgL, corrL);
    html += coverageChip(report, structuralReport(report), brL, harmL);
    html += renderLayer1Isnad(report, structuralReport(report), pgL, corrL);
    html += renderRijalBios(
      (function () {
        var idset = {};
        (pgL.edges || []).forEach(function (e) {
          idset[e.from] = true;
          idset[e.to] = true;
        });
        return (state.data && state.data.nodes ? state.data.nodes : []).filter(function (n) {
          return idset[n.id] && n.type !== "book";
        });
      })()
    );
    html += renderLayer3Viz(report, pgL);
    html += '<div id="ih-layer2-slot" class="ih-layer2-slot"><p class="ih-analysis-empty">Loading Matn–Qurʾān harmony…</p></div>';


    html += '<section class="ih-an-block">';
    html += "<h3>2 · Isnād structure (this graph)</h3>";
    html +=
      "<p>Edges: <strong>" +
      struct.edgeCount +
      "</strong> · Nodes on path: <strong>" +
      struct.nodeCount +
      "</strong> · Prophet linked: " +
      (struct.hasProphet ? "yes" : "no") +
      " · Book linked: " +
      (struct.hasBook ? "yes" : "no") +
      "</p>";
    if (struct.gaps.length) {
      html += "<p><strong>Structural flags</strong></p><ul>";
      struct.gaps.forEach(function (g) {
        html += "<li>" + escapeHtml(g) + "</li>";
      });
      html += "</ul>";
    } else if (struct.edgeCount) {
      html += "<p>No large generation jumps flagged on the visible path (heuristic only).</p>";
    }
    struct.notes.forEach(function (n) {
      html += '<p class="ih-meta">' + escapeHtml(n) + "</p>";
    });
    if (report.chainNames && report.chainNames.length) {
      html +=
        '<details open><summary>Name segments on sketch (' +
        report.chainNames.length +
        ")</summary><ol class=\"ih-flip-chain ih-ar\" lang=\"ar\" dir=\"rtl\">";
      report.chainNames.forEach(function (nm) {
        html += "<li>" + escapeHtml(nm) + "</li>";
      });
      html += "</ol></details>";
    }
    html +=
      '<p class="ih-meta">These are <strong>computational / structural observations</strong> on the desk’s graph — not classical rulings of ittiṣāl, irsāl, or inqiṭāʿ.</p>';
    html += "</section>";

    var pg = pathGraphForReport(report);
    html += '<section class="ih-an-block ih-an-viz">';
    html += "<h3>2b · Path visualisation (this report)</h3>";
    html += renderPathVizSvg(report, pg);
    html += enhancePathVizColors(pg);
    if (pg.pivot) {
      html +=
        "<p><strong>Pivot / madār candidate (computational):</strong> " +
        escapeHtml(pg.pivot.label) +
        " · degree on this path: " +
        pg.pivotDegree +
        "</p>";
      html +=
        '<p class="ih-meta">Highest non-Prophet degree on <em>this path only</em> — not a classical madār ruling. Compare with manuals and teachers.</p>';
    } else {
      html += '<p class="ih-meta">No pivot candidate (empty or single-link path).</p>';
    }
    // breadth wording — desk coverage only
    var breadth =
      pg.edges.length === 0
        ? "No routes on graph yet"
        : pg.edges.length <= 2
          ? "Sparse path in available graph data"
          : pg.edges.length <= 5
            ? "Moderate path length in available graph data"
            : "Longer path in available graph data";
    html +=
      "<p><strong>Breadth wording (desk data only):</strong> " +
      escapeHtml(breadth) +
      " · <em>not</em> a mutawātir / ʿazīz / gharīb classification.</p>";
    html += "</section>";

    html += '<section class="ih-an-block">';
    html += "<h3>3 · Narrator spotlight</h3>";
    if (state.activeNode && state.activeNode.note) {
      html +=
        "<p><strong>" +
        escapeHtml(state.activeNode.label) +
        "</strong> — " +
        escapeHtml(state.activeNode.note) +
        "</p>";
    }
    var pathNodes = [];
    if (state.data) {
      var idset = {};
      (state.data.edges || []).forEach(function (e) {
        if (e.report_id === report.id) {
          idset[e.from] = true;
          idset[e.to] = true;
        }
      });
      pathNodes = (state.data.nodes || []).filter(function (n) {
        return idset[n.id] && n.type !== "book";
      });
    }
    if (pathNodes.length) {
      html += "<ul>";
      pathNodes.slice(0, 12).forEach(function (n) {
        var rj = matchRijalNote(n.label) || matchRijalNote(n.label_ar);
        var extra = "";
        if (rj && rj.note) {
          extra =
            " — <em>" +
            escapeHtml(rj.note) +
            "</em>" +
            (rj.url
              ? ' · <a href="' +
                escapeHtml(rj.url) +
                '" target="_blank" rel="noopener">search</a>'
              : "");
        } else if (n.note) {
          extra = " — " + escapeHtml(n.note);
        }
        html +=
          "<li><strong>" +
          escapeHtml(n.label) +
          "</strong>" +
          (n.type ? " · " + escapeHtml(n.type) : "") +
          extra +
          "</li>";
      });
      html += "</ul>";
    } else {
      html +=
        "<p>No path narrators loaded yet. Use Graph → curated report or Fetch isnād sketch.</p>";
    }
    html +=
      '<p class="ih-meta">Jarḥ wa taʿdīl for individuals requires classical manuals and a teacher. This desk only shows notes already attached to nodes.</p>';
    html += "</section>";

    html += renderChronology(pathNodes);

    html += renderMatnStudyEnriched(report, harm);

    html += "<h3>5 · Corroboration · within this desk’s data</h3>";
    html +=
      "<p>Related themed reports in curated + on-device bank: <strong>" +
      corr.count +
      "</strong></p>";
    if (corr.titles.length) {
      html += "<ul>";
      corr.titles.forEach(function (t) {
        html += "<li>" + escapeHtml(t) + "</li>";
      });
      html += "</ul>";
    }
    html +=
      '<p class="ih-meta">Not a classical mutawātir / ʿazīz / gharīb classification — only coverage inside this educational pack and your device bank.</p>';
    html += "</section>";

    html += renderSimilarityCluster(report);

    html += '<section class="ih-an-block">';
    html += "<h3>6 · Data coverage</h3>";
    html +=
      "<p>Level: <strong>" +
      escapeHtml(cov.level) +
      "</strong> (score " +
      cov.score +
      ")</p><ul>";
    cov.parts.forEach(function (p) {
      html += "<li>" + escapeHtml(p) + "</li>";
    });
    html += "</ul></section>";

    html += provenanceBlock(report, gradesPayload);

    html += '<section class="ih-an-block ih-an-method">';
    html += "<h3>Methodology &amp; limits</h3>";
    html +=
      "<p>This analysis combines <strong>source-cited labels</strong>, optional <strong>token-overlap similarity</strong> on the device corpus, (when present), <strong>graph structure</strong> on this desk, and <strong>curated study prompts</strong>. It does not invent classical grades, does not replace jarḥ wa taʿdīl manuals, and does not issue fatāwā.</p>";
    html +=
      "<p>Always verify on <a href=\"https://sunnah.com\" target=\"_blank\" rel=\"noopener\">sunnah.com</a> and with a living teacher.</p>";
    html +=
      '<p class="edu-stamp">Educational only — not a fatwa · not a site authenticity ruling.</p>';
    html += "</section>";

    html +=
      '<div class="ih-side-actions">' +
      '<button type="button" class="ih-btn" id="ih-analysis-save">Save analysis to Craft Notes</button> ' +
      '<button type="button" class="ih-btn" id="ih-analysis-goto-graph">Open on Graph</button>' +
      "</div>";

    body.innerHTML = html;
    fillLayer2Harmony(report);

    body.querySelectorAll("[data-sim-id]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-sim-id");
        if (id) {
          selectReport(id);
          refreshAnalysisIfOpen();
        }
      });
    });
    var sv = $("ih-analysis-save");
    if (sv) {
      sv.addEventListener("click", function () {
        saveAnalysisToNotes(report, struct, harm, corr, cov);
      });
    }
    var gg = $("ih-analysis-goto-graph");
    if (gg) {
      gg.addEventListener("click", function () {
        // switch to graph tab
        var tab = document.querySelector('.ih-tab[data-tab="graph"]');
        if (tab) tab.click();
      });
    }
  }

  function saveAnalysisToNotes(report, struct, harm, corr, cov) {
    if (!report) return;
    var lines = [];
    lines.push("Isnād Analysis · " + (report.title || ""));
    lines.push("Grade/label: " + (report.grade || "—"));
    lines.push("Structure: edges " + struct.edgeCount + ", nodes " + struct.nodeCount);
    if (struct.gaps.length) lines.push("Flags: " + struct.gaps.join(" | "));
    if (harm) lines.push("Theme study: " + harm.label);
    lines.push("Desk corroboration count: " + corr.count);
    lines.push("Coverage: " + cov.level);
    lines.push("Educational only — not a fatwa. Verify on sunnah.com and with a teacher.");
    if (report.verify) lines.push(report.verify);
    var title = "Analysis · " + (report.title || "report");
    var body = lines.join("\n");
    try {
      var key = "clarity.craft.notes.v1";
      var raw = localStorage.getItem(key);
      var arr = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(arr)) arr = [];
      arr.unshift({
        id: "an_" + Date.now(),
        title: title,
        body: body,
        source: "isnad-analysis",
        createdAt: Date.now()
      });
      localStorage.setItem(key, JSON.stringify(arr.slice(0, 100)));
      setStatus("Analysis saved to Craft Notes (this device).");
    } catch (e) {
      setStatus("Could not save note on this device.");
    }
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
        mergeOverlayIntoData();
        // re-attach bank online reports to graph
        (state.bank.reports || []).forEach(function (r) {
          if (r.source === "online" || r.source === "online_chain") attachOnlineToGraph(r);
        });
        mergeOverlayIntoData();
        bindControls();
        bindTabs();
        renderSide();
        paintGraph();
        updateSavePill();
        renderRecentBank();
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
