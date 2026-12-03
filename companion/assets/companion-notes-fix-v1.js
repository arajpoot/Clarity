/*! companion-notes-fix-v1 · Notes tab integrity
 * Restores ledger APIs missing from notes-lean · fixed calligraphy strokes ·
 * quiet dual fq-* quiz chrome when quiz-seal owns the panel · educational only.
 * Companion Notes only — other rooms untouched.
 */
(function (w, d) {
  "use strict";
  if (w.__COMPANION_NOTES_FIX_V1__) return;
  w.__COMPANION_NOTES_FIX_V1__ = "20261202MQ";

  var KEY = "clarity_companion_notes_v1";
  var state = {
    notes: [],
    activeId: null,
    query: "",
    tag: "",
    view: "edit",
    showGrave: false
  };

  function $(id) { return d.getElementById(id); }

  function load() {
    try {
      var raw = w.localStorage.getItem(KEY);
      if (raw) {
        var data = JSON.parse(raw);
        if (Array.isArray(data)) state.notes = data;
        else if (data && Array.isArray(data.notes)) state.notes = data.notes;
      }
    } catch (e) {}
    if (!state.notes.length) seed();
  }

  function saveStore() {
    try {
      w.localStorage.setItem(KEY, JSON.stringify({ notes: state.notes, v: 1 }));
    } catch (e) {}
  }

  function uid() {
    return "n_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 7);
  }

  function seed() {
    state.notes = [
      {
        id: uid(),
        title: "Welcome · Notes vault",
        body: "On this device only. Educational notes — not a fatwa.\n\nUse New · Export · Import. Tag by section (Guide, Quran, Seerah…).",
        tag: "Guide",
        updated: Date.now(),
        grave: false
      }
    ];
    saveStore();
  }

  function status(msg) {
    var el = $("notes-save-status") || $("cs-note-status") || $("cs-ledger-status");
    if (el) el.textContent = msg || "";
  }

  function escapeHtml(s) {
    return String(s || "").replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }

  function filtered() {
    var q = (state.query || "").toLowerCase();
    var tag = state.tag || "";
    return state.notes.filter(function (n) {
      if (!state.showGrave && n.grave) return false;
      if (state.showGrave && !n.grave) return false;
      if (tag && n.tag !== tag) return false;
      if (!q) return true;
      return (n.title || "").toLowerCase().indexOf(q) >= 0 ||
        (n.body || "").toLowerCase().indexOf(q) >= 0 ||
        (n.tag || "").toLowerCase().indexOf(q) >= 0;
    }).sort(function (a, b) { return (b.updated || 0) - (a.updated || 0); });
  }

  function renderList() {
    var list = $("notes-list");
    if (!list) return;
    var items = filtered();
    list.innerHTML = "";
    if (!items.length) {
      list.innerHTML = '<p class="lead" style="opacity:.75">No notes yet — press ＋ New.</p>';
      return;
    }
    items.forEach(function (n) {
      var btn = d.createElement("button");
      btn.type = "button";
      btn.className = "notes-list-item" + (n.id === state.activeId ? " is-active" : "");
      btn.style.cssText = "display:block;width:100%;text-align:start;margin:0 0 .35rem;padding:.55rem .65rem;border-radius:10px;border:1px solid rgba(197,164,110,.28);background:rgba(0,0,0,.22);color:inherit;cursor:pointer";
      btn.innerHTML = "<strong>" + escapeHtml(n.title || "Untitled") + "</strong>" +
        (n.tag ? '<span style="opacity:.7;font-size:.8rem"> · ' + escapeHtml(n.tag) + "</span>" : "");
      btn.onclick = function () { openNote(n.id); };
      list.appendChild(btn);
    });
  }

  function openNote(id) {
    var n = state.notes.find(function (x) { return x.id === id; });
    if (!n) return;
    state.activeId = id;
    var empty = $("notes-editor-empty");
    var active = $("notes-editor-active");
    if (empty) empty.style.display = "none";
    if (active) {
      active.style.display = "flex";
      active.style.flexDirection = "column";
    }
    var title = $("notes-title");
    var body = $("notes-body");
    var tag = $("notes-tag-select");
    if (title) title.value = n.title || "";
    if (body) body.value = n.body || "";
    if (tag) tag.value = n.tag || "";
    updatePreview();
    updateCount();
    renderList();
    w.notesSetView(state.view);
  }

  function current() {
    return state.notes.find(function (x) { return x.id === state.activeId; });
  }

  function updatePreview() {
    var prev = $("notes-preview");
    var body = $("notes-body");
    if (!prev || !body) return;
    prev.textContent = body.value || "";
  }

  function updateCount() {
    var body = $("notes-body");
    var el = $("notes-char-count");
    if (el && body) el.textContent = (body.value || "").length + " chars";
  }

  w.notesCreate = function () {
    var n = {
      id: uid(),
      title: "New note",
      body: "",
      tag: "",
      updated: Date.now(),
      grave: false
    };
    state.notes.unshift(n);
    saveStore();
    openNote(n.id);
    status("Created");
  };

  w.notesSetQuery = function (q) {
    state.query = String(q || "");
    renderList();
  };

  w.notesUpdateField = function (field, value) {
    var n = current();
    if (!n) return;
    if (field === "title" || field === "body" || field === "tag") {
      n[field] = value;
      n.updated = Date.now();
      if (field === "title") { var t = $("notes-title"); if (t) t.value = value; }
      if (field === "body") { var b = $("notes-body"); if (b) b.value = value; updatePreview(); updateCount(); }
      if (field === "tag") { var g = $("notes-tag-select"); if (g) g.value = value; }
      saveStore();
      if (field === "title" || field === "tag") renderList();
      status("Edited");
    }
  };

  w.notesSaveNow = function () {
    var n = current();
    if (!n) return;
    var title = $("notes-title");
    var body = $("notes-body");
    var tag = $("notes-tag-select");
    if (title) n.title = title.value;
    if (body) n.body = body.value;
    if (tag) n.tag = tag.value;
    n.updated = Date.now();
    saveStore();
    renderList();
    status("Saved · this device only");
  };

  w.notesSetView = function (mode) {
    state.view = mode || "edit";
    var prev = $("notes-preview");
    var be = $("notes-body");
    ["nv-edit", "nv-split", "nv-preview"].forEach(function (id) {
      var b = $(id);
      if (b) b.classList.toggle("is-on", id === "nv-" + state.view);
    });
    if (state.view === "edit") {
      if (be) be.style.display = "block";
      if (prev) prev.style.display = "none";
    } else if (state.view === "preview") {
      if (be) be.style.display = "none";
      if (prev) { prev.style.display = "block"; updatePreview(); }
    } else {
      if (be) be.style.display = "block";
      if (prev) { prev.style.display = "block"; updatePreview(); }
    }
  };

  w.notesToggleGrave = function () {
    state.showGrave = !state.showGrave;
    var st = $("notes-grave-status");
    if (st) st.textContent = state.showGrave ? "Graveyard" : "Active";
    renderList();
  };

  w.notesRequestDelete = function () {
    var n = current();
    if (!n) return;
    if (state.showGrave) {
      state.notes = state.notes.filter(function (x) { return x.id !== n.id; });
      state.activeId = null;
      status("Permanently removed");
    } else {
      n.grave = true;
      n.updated = Date.now();
      state.activeId = null;
      status("Moved to graveyard");
    }
    saveStore();
    var empty = $("notes-editor-empty");
    var active = $("notes-editor-active");
    if (active) active.style.display = "none";
    if (empty) empty.style.display = "block";
    renderList();
  };

  w.notesExport = function () {
    try {
      var blob = new Blob([JSON.stringify({ notes: state.notes, exported: Date.now() }, null, 2)], { type: "application/json" });
      var a = d.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "clarity-notes-" + new Date().toISOString().slice(0, 10) + ".json";
      a.click();
      status("Exported");
    } catch (e) { status("Export failed"); }
  };

  w.notesImport = function (ev) {
    var file = ev && ev.target && ev.target.files && ev.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var data = JSON.parse(String(reader.result || ""));
        var arr = Array.isArray(data) ? data : (data.notes || []);
        if (!Array.isArray(arr)) throw new Error("bad format");
        arr.forEach(function (n) {
          if (!n.id) n.id = uid();
          n.updated = n.updated || Date.now();
          state.notes.unshift(n);
        });
        saveStore();
        renderList();
        status("Imported " + arr.length);
      } catch (e) { status("Import failed"); }
    };
    reader.readAsText(file);
    try { ev.target.value = ""; } catch (e2) {}
  };

  w.notesRestoreSeed = function () {
    try {
      if (!w.confirm("Restore the starter library? Your current notes will be replaced.")) return;
    } catch (e) {}
    seed();
    renderList();
    status("Sample restored");
  };

  function bindEditor() {
    if (w.__notesEditorBound) return;
    w.__notesEditorBound = true;
    var title = $("notes-title");
    var body = $("notes-body");
    if (title && !title.__notesBound) {
      title.__notesBound = true;
      title.addEventListener("input", function () { w.notesUpdateField("title", title.value); });
    }
    if (body && !body.__notesBound) {
      body.__notesBound = true;
      body.addEventListener("input", function () { w.notesUpdateField("body", body.value); });
    }
    var filter = $("notes-tag-filter");
    if (filter && !filter.__notesBound) {
      filter.__notesBound = true;
      filter.addEventListener("change", function () {
        state.tag = filter.value || "";
        renderList();
      });
    }
  }

  function callig() {
    try {
      var c = $("callig-canvas");
      if (!c) return;
      var ctx = c.getContext("2d");
      if (!ctx) return;
      if (c.__notesCallig) return;
      c.__notesCallig = true;
      var drawing = false;
      var strokes = [];
      var cur = null;

      function ink() {
        var el = $("callig-ink");
        return (el && el.value) || "#e8d5a3";
      }
      function size() {
        var el = $("callig-size");
        return +((el && el.value) || 4);
      }
      function resize() {
        try {
          var r = (c.parentElement && c.parentElement.getBoundingClientRect()) || { width: 300 };
          var wdt = Math.max(280, Math.round(r.width || 300));
          if (c.width !== wdt) {
            c.width = wdt;
            c.height = 260;
            redraw();
          }
        } catch (e) {}
      }
      function redraw() {
        ctx.clearRect(0, 0, c.width, c.height);
        ctx.fillStyle = "#0a1410";
        ctx.fillRect(0, 0, c.width, c.height);
        strokes.forEach(function (st) {
          if (!st.points || !st.points.length) return;
          ctx.beginPath();
          ctx.lineWidth = st.size || 3;
          ctx.strokeStyle = st.color || "#e8d5a3";
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          st.points.forEach(function (p, i) {
            if (i) ctx.lineTo(p.x, p.y);
            else ctx.moveTo(p.x, p.y);
          });
          ctx.stroke();
        });
      }
      function pos(e) {
        var r = c.getBoundingClientRect();
        var t = e.touches ? e.touches[0] : e;
        return {
          x: (t.clientX - r.left) * (c.width / Math.max(1, r.width)),
          y: (t.clientY - r.top) * (c.height / Math.max(1, r.height))
        };
      }
      function start(e) {
        drawing = true;
        cur = { color: ink(), size: size(), points: [pos(e)] };
        strokes.push(cur);
        e.preventDefault();
      }
      function move(e) {
        if (!drawing || !cur) return;
        cur.points.push(pos(e));
        redraw();
        e.preventDefault();
      }
      function end() {
        drawing = false;
        cur = null;
      }
      c.addEventListener("mousedown", start);
      c.addEventListener("mousemove", move);
      c.addEventListener("mouseup", end);
      c.addEventListener("mouseleave", end);
      c.addEventListener("touchstart", start, { passive: false });
      c.addEventListener("touchmove", move, { passive: false });
      c.addEventListener("touchend", end);
      /* no window-level listeners — avoids stack on every Notes remount */
      var clr = $("callig-clear");
      if (clr) clr.onclick = function () { strokes = []; redraw(); };
      var und = $("callig-undo");
      if (und) und.onclick = function () { strokes.pop(); redraw(); };
      resize();
      w.addEventListener("resize", resize);
    } catch (e) {
      try { console.warn("[notes-fix callig]", e); } catch (x) {}
    }
  }

  function quietDualQuiz() {
    /* NOTES-MQ: never hide quiz-seal question/options */
    try {
      var q = d.getElementById("quiz-seal-question");
      var o = d.getElementById("quiz-seal-options");
      if (q) { q.style.removeProperty("display"); q.removeAttribute("hidden"); }
      if (o) { o.style.removeProperty("display"); o.removeAttribute("hidden"); }
    } catch (e0) {}

    try {
      var cards = d.querySelectorAll("#fiqh-quiz-card");
      if (cards.length > 1) {
        for (var i = 1; i < cards.length; i++) {
          /* keep first seal-looking card */
          if (cards[0].getAttribute("data-quiz-root") === "true") {
            cards[i].parentNode && cards[i].parentNode.removeChild(cards[i]);
          } else if (cards[i].getAttribute("data-quiz-root") === "true") {
            cards[0].parentNode && cards[0].parentNode.removeChild(cards[0]);
            break;
          } else {
            cards[i].parentNode && cards[i].parentNode.removeChild(cards[i]);
          }
        }
      }
    } catch (e) {}

    if (!$("quiz-seal-question") && !$("quiz-seal-options")) return;
    if (d.getElementById("notes-fix-dual-quiz-css")) return;
    var style = d.createElement("style");
    style.id = "notes-fix-dual-quiz-css";
    style.textContent = [
      "#cs-mount #fq-stage, #cs-mount #siq-iq-stage { display: none !important; }",
      "#cs-mount #fq-online-bar { display: none !important; }"
    ].join("\n");
    (d.head || d.documentElement).appendChild(style);
  }

  function boot() {
    /* allow editor re-bind if mount replaced DOM */
    if (!$("notes-list") && !$("callig-canvas")) return;
    if ($("notes-list") && !$("notes-list").__boundEditor) { w.__notesEditorBound = false; }
    load();
    bindEditor();
    var nl=$("notes-list"); if(nl) nl.__boundEditor=true;
    renderList();
    callig();
    quietDualQuiz();
    var ls = $("cs-ledger-save");
    if (ls && !ls.__bound) {
      ls.__bound = true;
      ls.addEventListener("click", function () {
        var t = $("cs-quick-note");
        if (t && t.value) {
          state.notes.unshift({
            id: uid(),
            title: "Quick note",
            body: t.value,
            tag: "Guide",
            updated: Date.now(),
            grave: false
          });
          saveStore();
          t.value = "";
          renderList();
          status("Ledger saved");
        }
      });
    }
  }

  d.addEventListener("clarity:tab-mounted", function (ev) {
    var t = "";
    try { t = String((ev.detail && ev.detail.tab) || ""); } catch (e) {}
    if (!t || t === "notes") setTimeout(boot, 30);
  });
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
})(window, document);
