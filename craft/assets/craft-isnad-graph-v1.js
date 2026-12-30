/*! craft-isnad-graph-v1.js · ISNAD-SEARCH-BANK-GREEN-20261229
 * Authentic Ḥadīth Isnād Graph + on-device bank + online verify search
 * Educational only — not a fatwa. Does NOT invent isnād chains.
 * Online hits: book + number + sunnah.com link only (no fabricated rijāl path).
 */
(function (w, d) {
  "use strict";
  if (w.__CLARITY_CRAFT_ISNAD_V1__ === "ISNAD-SEARCH-BANK-GREEN-20261229") return;
  w.__CLARITY_CRAFT_ISNAD_V1__ = "ISNAD-SEARCH-BANK-GREEN-20261229";

  var DATA_URL = "/craft/assets/data/isnad-curated-v1.json?v=ISNAD-SEARCH-BANK-GREEN-20261229";
  var BANK_KEY = "clarity_isnad_user_bank_v1";
  var NOTE_KEY = "clarity_craft_note_draft_v1";
  var EDITIONS = {
    bukh: {
      key: "eng-bukhari",
      name: "Bukhārī",
      sunnah: "bukhari",
      url: "https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/eng-bukhari.json"
    },
    muslim: {
      key: "eng-muslim",
      name: "Muslim",
      sunnah: "muslim",
      url: "https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/eng-muslim.json"
    }
  };

  var state = {
    data: null,
    userBank: { reports: [], savedAt: null },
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
    lastY: 0,
    editionCache: {},
    searchingOnline: false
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

  function escapeHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function loadBank() {
    try {
      var raw = w.localStorage.getItem(BANK_KEY);
      if (!raw) return;
      var parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.reports)) state.userBank = parsed;
    } catch (e) {}
  }

  function saveBank() {
    try {
      state.userBank.savedAt = new Date().toISOString();
      w.localStorage.setItem(BANK_KEY, JSON.stringify(state.userBank));
    } catch (e) {
      setStatus("Could not save on-device bank (storage full or blocked).");
    }
  }

  function allReports() {
    var list = [];
    if (state.data && state.data.reports) list = list.concat(state.data.reports);
    if (state.userBank && state.userBank.reports) list = list.concat(state.userBank.reports);
    return list;
  }

  function reportById(id) {
    var list = allReports();
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return null;
  }

  function edgesForReport(rid) {
    if (!state.data) return [];
    return (state.data.edges || []).filter(function (e) { return e.report_id === rid; });
  }

  function nodeIdsForReport(rid) {
    var set = {};
    edgesForReport(rid).forEach(function (e) {
      set[e.from] = true;
      set[e.to] = true;
    });
    return Object.keys(set);
  }

  function matchesFilters(report) {
    if (!report) return false;
    var q = (state.query || "").toLowerCase();
    if (q) {
      var blob = [
        report.title || "",
        report.text_en || "",
        report.chain_note || "",
        report.grade || "",
        (report.collections || []).map(function (c) { return c.name + " " + c.number; }).join(" ")
      ].join(" ").toLowerCase();
      if (blob.indexOf(q) === -1) return false;
    }
    if (state.filterBook !== "all") {
      var books = (report.collections || []).map(function (c) {
        return (c.name || "").toLowerCase();
      }).join(" ");
      if (state.filterBook === "bukh" && books.indexOf("bukh") === -1) return false;
      if (state.filterBook === "muslim" && books.indexOf("muslim") === -1) return false;
    }
    return true;
  }

  function localHits() {
    return allReports().filter(matchesFilters);
  }

  function renderSide() {
    var list = $("ih-side-list");
    if (!list) return;
    var reports = localHits();
    if (!reports.length) {
      list.innerHTML =
        '<p class="ih-empty-side">No local match. Press <strong>Fetch online</strong> to search Bukhārī/Muslim mirrors (then verify on sunnah.com).</p>';
      return;
    }
    list.innerHTML = reports
      .map(function (r) {
        var badge = r.source === "user-bank" ? '<span class="ih-badge-user">On-device</span> ' : "";
        var online = r.source === "online-fetch" ? '<span class="ih-badge-online">Fetched</span> ' : "";
        return (
          '<button type="button" class="ih-side-item' +
          (state.activeReport === r.id ? " is-active" : "") +
          '" data-report="' +
          escapeHtml(r.id) +
          '">' +
          badge +
          online +
          '<strong>' +
          escapeHtml(r.title || r.id) +
          "</strong>" +
          (r.grade ? '<span class="ih-grade">' + escapeHtml(r.grade) + "</span>" : "") +
          "</button>"
        );
      })
      .join("");
    list.querySelectorAll("[data-report]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectReport(btn.getAttribute("data-report"));
      });
    });
  }

  function selectReport(id) {
    state.activeReport = id;
    state.activeNode = null;
    var r = reportById(id);
    var card = $("ih-report-card");
    if (card && r) {
      var cols = (r.collections || [])
        .map(function (c) {
          return (
            "<li>" +
            escapeHtml(c.name) +
            " " +
            escapeHtml(c.number) +
            (c.url
              ? ' · <a href="' + escapeHtml(c.url) + '" target="_blank" rel="noopener">Open on sunnah.com</a>'
              : "") +
            "</li>"
          );
        })
        .join("");
      var warn =
        r.source === "online-fetch" || r.no_isnad
          ? '<p class="ih-warn">No mapped isnād in this pack — educational text only. Verify the full chain and wording on the primary link.</p>'
          : "";
      card.innerHTML =
        "<h3>" +
        escapeHtml(r.title || "") +
        "</h3>" +
        (r.grade ? '<p class="ih-grade-line">' + escapeHtml(r.grade) + "</p>" : "") +
        "<p>" +
        escapeHtml(r.text_en || "") +
        "</p>" +
        warn +
        (r.chain_note ? "<p class=\"ih-chain\">" + escapeHtml(r.chain_note) + "</p>" : "") +
        (cols ? "<ul>" + cols + "</ul>" : "") +
        (r.verify
          ? '<p><a href="' +
            escapeHtml(r.verify) +
            '" target="_blank" rel="noopener">Verify primary source →</a></p>'
          : "") +
        '<div class="ih-actions">' +
        '<button type="button" id="ih-save-bank" class="ih-btn">Save to on-device bank</button> ' +
        '<button type="button" id="ih-to-notes" class="ih-btn ih-btn-notes">Add to Craft Notes</button>' +
        "</div>" +
        '<p class="ih-meta">Educational only — not a fatwa.</p>';
      var saveBtn = $("ih-save-bank");
      var noteBtn = $("ih-to-notes");
      if (saveBtn) saveBtn.addEventListener("click", function () { saveReportToBank(r); });
      if (noteBtn) noteBtn.addEventListener("click", function () { sendToNotes(r); });
    }
    renderSide();
    paintGraph();
  }

  function selectNode(id) {
    state.activeNode = id;
    state.activeReport = null;
    if (!state.data) return;
    var node = null;
    for (var i = 0; i < state.data.nodes.length; i++) {
      if (state.data.nodes[i].id === id) {
        node = state.data.nodes[i];
        break;
      }
    }
    var card = $("ih-report-card");
    if (card && node) {
      card.innerHTML =
        "<h3>" +
        escapeHtml(node.label) +
        "</h3>" +
        (node.label_ar ? '<p lang="ar" dir="rtl">' + escapeHtml(node.label_ar) + "</p>" : "") +
        "<p>" +
        escapeHtml(node.note || node.type || "") +
        "</p>" +
        '<p class="ih-meta">Educational only — not a fatwa.</p>';
    }
  }

  function saveReportToBank(r) {
    if (!r) return;
    var copy = JSON.parse(JSON.stringify(r));
    copy.source = "user-bank";
    copy.saved_at = new Date().toISOString();
    var found = false;
    for (var i = 0; i < state.userBank.reports.length; i++) {
      if (state.userBank.reports[i].id === copy.id) {
        state.userBank.reports[i] = copy;
        found = true;
        break;
      }
    }
    if (!found) state.userBank.reports.push(copy);
    saveBank();
    setStatus("Saved on-device · " + (copy.title || copy.id) + " · educational only");
    renderSide();
  }

  function sendToNotes(r) {
    if (!r) return;
    var body =
      "Isnād desk · educational reflection (not a fatwa)\n\n" +
      (r.title || "") +
      "\n" +
      (r.text_en || "") +
      "\n" +
      (r.verify || "") +
      "\n\nMy note:\n";
    try {
      w.localStorage.setItem(
        NOTE_KEY,
        JSON.stringify({
          title: "Isnād · " + (r.title || "report"),
          body: body,
          source: "craft-isnad",
          at: new Date().toISOString()
        })
      );
    } catch (e) {}
    w.location.href = "/craft/notes/?from=isnad&draft=1";
  }

  function buildSimNodes() {
    /* curated graph only for reports that have edges — never invent chains for online hits */
    if (!state.data) return { nodes: [], edges: [] };
    var rid = state.activeReport;
    var nids = rid ? nodeIdsForReport(rid) : state.data.nodes.map(function (n) { return n.id; });
    if (rid) {
      var r = reportById(rid);
      if (r && r.no_isnad) {
        /* single book-ish placeholder: no edges */
        return { nodes: [], edges: [] };
      }
    }
    var nodes = state.data.nodes.filter(function (n) {
      if (nids.indexOf(n.id) === -1) return false;
      if (state.filterGen !== "all" && String(n.generation) !== String(state.filterGen)) return false;
      if (state.query) {
        var q = state.query.toLowerCase();
        var blob = (n.label || "") + " " + (n.label_ar || "") + " " + (n.note || "");
        if (blob.toLowerCase().indexOf(q) === -1 && nids.length > 3) {
          /* keep report path nodes even if label miss when a report is active */
          if (!rid) return false;
        }
      }
      return true;
    });
    var idset = {};
    nodes.forEach(function (n) { idset[n.id] = true; });
    var edges = (state.data.edges || []).filter(function (e) {
      if (rid && e.report_id !== rid) return false;
      return idset[e.from] && idset[e.to];
    });
    return { nodes: nodes, edges: edges };
  }

  function paintGraph() {
    var wrap = $("ih-canvas-wrap");
    if (!wrap || !state.data) return;
    var pack = buildSimNodes();
    if (!pack.nodes.length) {
      var r = state.activeReport ? reportById(state.activeReport) : null;
      if (r && r.no_isnad) {
        wrap.innerHTML =
          '<div class="ih-empty">Fetched report has no mapped isnād in this educational pack. Use the side card links to verify on sunnah.com — Clarity does not invent chains.</div>';
        return;
      }
      wrap.innerHTML = '<div class="ih-empty">No nodes for this filter. Reset view or clear search.</div>';
      return;
    }
    /* simple SVG force-ish layout (kept lightweight) */
    var W = wrap.clientWidth || 640;
    var H = Math.max(320, wrap.clientHeight || 360);
    var cx = W / 2;
    var cy = H / 2;
    var nodes = pack.nodes.map(function (n, i) {
      var angle = (i / pack.nodes.length) * Math.PI * 2;
      var rad = 40 + (n.generation || 0) * 28;
      return {
        id: n.id,
        label: n.label,
        type: n.type,
        x: cx + Math.cos(angle) * rad * (state.scale || 1) + state.panX,
        y: cy + Math.sin(angle) * rad * (state.scale || 1) + state.panY
      };
    });
    var pos = {};
    nodes.forEach(function (n) { pos[n.id] = n; });
    var lines = pack.edges
      .map(function (e) {
        var a = pos[e.from];
        var b = pos[e.to];
        if (!a || !b) return "";
        return (
          '<line x1="' +
          a.x +
          '" y1="' +
          a.y +
          '" x2="' +
          b.x +
          '" y2="' +
          b.y +
          '" class="ih-edge" />'
        );
      })
      .join("");
    var dots = nodes
      .map(function (n) {
        var cls = "ih-node ih-node-" + (n.type || "scholar");
        return (
          '<g class="' +
          cls +
          '" data-node="' +
          escapeHtml(n.id) +
          '" transform="translate(' +
          n.x +
          "," +
          n.y +
          ')">' +
          '<circle r="10" />' +
          '<text y="24" text-anchor="middle">' +
          escapeHtml(n.label) +
          "</text></g>"
        );
      })
      .join("");
    wrap.innerHTML =
      '<svg class="ih-svg" width="100%" height="' +
      H +
      '" viewBox="0 0 ' +
      W +
      " " +
      H +
      '">' +
      lines +
      dots +
      "</svg>";
    wrap.querySelectorAll("[data-node]").forEach(function (g) {
      g.addEventListener("click", function () {
        selectNode(g.getAttribute("data-node"));
      });
    });
  }

  function loadEdition(bookKey) {
    var ed = EDITIONS[bookKey];
    if (!ed) return Promise.reject();
    if (state.editionCache[bookKey]) return Promise.resolve(state.editionCache[bookKey]);
    return fetch(ed.url, { credentials: "omit", mode: "cors" })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function (data) {
        state.editionCache[bookKey] = { ed: ed, hadiths: (data && data.hadiths) || [] };
        return state.editionCache[bookKey];
      });
  }

  function onlineSearch(q) {
    q = (q || "").trim().toLowerCase();
    if (q.length < 3) {
      setStatus("Type at least 3 characters, then Fetch online.");
      return Promise.resolve([]);
    }
    setStatus("Searching authentic mirrors (Bukhārī / Muslim)…");
    state.searchingOnline = true;
    var books =
      state.filterBook === "muslim"
        ? ["muslim"]
        : state.filterBook === "bukh"
        ? ["bukh"]
        : ["bukh", "muslim"];
    return Promise.all(
      books.map(function (k) {
        return loadEdition(k).catch(function () {
          return { ed: EDITIONS[k], hadiths: [] };
        });
      })
    ).then(function (packs) {
      var hits = [];
      packs.forEach(function (pack) {
        if (!pack || !pack.hadiths) return;
        var ed = pack.ed;
        for (var i = 0; i < pack.hadiths.length && hits.length < 12; i++) {
          var h = pack.hadiths[i];
          var text = (h.text || "").toLowerCase();
          if (text.indexOf(q) === -1) continue;
          var num = String(h.hadithnumber || h.arabicnumber || "");
          var id = "online_" + ed.sunnah + "_" + num;
          hits.push({
            id: id,
            title: ed.name + " " + num,
            text_en: (h.text || "").slice(0, 500),
            grade: "See sunnah.com",
            collections: [
              {
                name: ed.name,
                number: num,
                url: "https://sunnah.com/" + ed.sunnah + ":" + num
              }
            ],
            chain_note:
              "Online text mirror (fawazahmed0/hadith-api · MIT). No isnād drawn in Clarity — verify on sunnah.com.",
            verify: "https://sunnah.com/" + ed.sunnah + ":" + num,
            source: "online-fetch",
            no_isnad: true
          });
        }
      });
      state.searchingOnline = false;
      return hits;
    });
  }

  function mergeOnlineHits(hits) {
    if (!hits || !hits.length) {
      setStatus("No online match in loaded editions. Try another keyword or open sunnah.com search.");
      return;
    }
    hits.forEach(function (h) {
      var exists = state.userBank.reports.some(function (r) { return r.id === h.id; });
      if (!exists) state.userBank.reports.push(h);
    });
    saveBank();
    setStatus("Added " + hits.length + " hit(s) to on-device bank · verify each on sunnah.com · educational only");
    renderSide();
    if (hits[0]) selectReport(hits[0].id);
  }

  function bindControls() {
    var search = $("ih-search");
    var book = $("ih-filter-book");
    var gen = $("ih-filter-gen");
    var reset = $("ih-reset");
    var zin = $("ih-zoom-in");
    var zout = $("ih-zoom-out");
    var fetchBtn = $("ih-fetch-online");
    var clearBank = $("ih-clear-bank");

    if (search) {
      search.addEventListener("input", function () {
        state.query = search.value.trim();
        renderSide();
        paintGraph();
        if (state.query.length >= 2 && localHits().length === 0) {
          setStatus("No local match — press Fetch online (Bukhārī/Muslim mirrors) or refine keywords.");
        }
      });
      search.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          if (fetchBtn) fetchBtn.click();
        }
      });
    }
    if (book)
      book.addEventListener("change", function () {
        state.filterBook = book.value;
        renderSide();
        paintGraph();
      });
    if (gen)
      gen.addEventListener("change", function () {
        state.filterGen = gen.value;
        paintGraph();
      });
    if (reset)
      reset.addEventListener("click", function () {
        state.scale = 1;
        state.panX = 0;
        state.panY = 0;
        paintGraph();
      });
    if (zin)
      zin.addEventListener("click", function () {
        state.scale = Math.min(2.4, state.scale + 0.15);
        paintGraph();
      });
    if (zout)
      zout.addEventListener("click", function () {
        state.scale = Math.max(0.5, state.scale - 0.15);
        paintGraph();
      });
    if (fetchBtn) {
      fetchBtn.addEventListener("click", function () {
        var q = state.query || (search && search.value) || "";
        fetchBtn.disabled = true;
        onlineSearch(q)
          .then(mergeOnlineHits)
          .catch(function () {
            setStatus("Online fetch failed (network/CORS). Open sunnah.com manually.");
          })
          .then(function () {
            fetchBtn.disabled = false;
          });
      });
    }
    if (clearBank) {
      clearBank.addEventListener("click", function () {
        if (!w.confirm("Clear on-device isnād bank? Curated pack stays.")) return;
        state.userBank = { reports: [], savedAt: null };
        try {
          w.localStorage.removeItem(BANK_KEY);
        } catch (e) {}
        renderSide();
        setStatus("On-device bank cleared.");
      });
    }
  }

  function boot() {
    loadBank();
    bindControls();
    setStatus("Loading curated isnād pack…");
    fetch(DATA_URL, { credentials: "same-origin" })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function (data) {
        if (!data || !data.nodes || !data.edges || !data.reports) throw new Error("Invalid pack");
        state.data = data;
        renderSide();
        paintGraph();
        var extra = state.userBank.reports.length
          ? " · on-device bank " + state.userBank.reports.length
          : "";
        setStatus(
          "Pack " +
            data.meta.version +
            " · last verified " +
            data.meta.last_verified +
            extra +
            " · educational only"
        );
        /* deep-link query */
        try {
          var params = new URLSearchParams(w.location.search || "");
          var q = params.get("q");
          if (q && $("ih-search")) {
            $("ih-search").value = q;
            state.query = q;
            renderSide();
          }
        } catch (e2) {}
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
