/*! yawm-adhkar-pack-v2 · Focus + Library · from root adhkar/data richness
 * Educational only — not a fatwa. Prefer graded reports; verify with a teacher.
 * Seal: YAWM-ADHKAR-ENRICH-20261224
 */
(function (w, d) {
  "use strict";
  if (w.__YAWM_ADHKAR_PACK_V2__ === "20261224") return;
  w.__YAWM_ADHKAR_PACK_V2__ = "20261224";
  w.__YAWM_ADHKAR_PACK_V1__ = true; /* compat */

  var BASE = "/daily/assets/adhkar-data/";
  var KEY_WIN = "clarity_yawm_adhkar_window_v1";
  var KEY_MODE = "clarity_yawm_adhkar_mode_v1";
  var KEY_I = "clarity_yawm_adhkar_i_v1";
  var state = { window: "morning", mode: "focus", items: [], i: 0, tally: 0, cache: {} };

  function $(id) { return d.getElementById(id); }

  function sunnahUrl(source) {
    if (!source) return null;
    var s = String(source);
    var m;
    if ((m = s.match(/Muslim\s*(\d+)/i))) return "https://sunnah.com/muslim:" + m[1];
    if ((m = s.match(/Bukhārī\s*(\d+)/i)) || (m = s.match(/Bukhari\s*(\d+)/i))) return "https://sunnah.com/bukhari:" + m[1];
    if ((m = s.match(/Abū\s*Dāwūd\s*(\d+)/i)) || (m = s.match(/Abu\s*Dawud\s*(\d+)/i))) return "https://sunnah.com/abudawud:" + m[1];
    if ((m = s.match(/Tirmidhī\s*(\d+)/i)) || (m = s.match(/Tirmidhi\s*(\d+)/i))) return "https://sunnah.com/tirmidhi:" + m[1];
    if ((m = s.match(/Nasā.?ī\s*(\d+)/i)) || (m = s.match(/Nasai\s*(\d+)/i))) return "https://sunnah.com/nasai:" + m[1];
    return null;
  }

  function reportHtml(item) {
    var grade = (item.grade || "").trim();
    var source = (item.source || "").trim();
    var url = sunnahUrl(source);
    var g = grade ? grade.charAt(0).toUpperCase() + grade.slice(1) : "verify grade";
    var line = "<strong>" + g + "</strong>";
    if (source) line += " · " + source;
    if (url) line += ' · <a class="adhkar-src-link" href="' + url + '" target="_blank" rel="noopener">' + url.replace("https://", "") + "</a>";
    else if (source) line += " · verify with a teacher";
    else line = "verify with a teacher · ask a local scholar";
    return line;
  }

  function status(t) {
    var el = $("pack-status");
    if (el) el.textContent = t || "";
  }

  function showFocus() {
    var items = state.items;
    if (!items.length) return;
    if (state.i >= items.length) state.i = 0;
    var item = items[state.i];
    var ar = $("pack-ar");
    var en = $("pack-en");
    var rep = $("pack-report");
    var note = $("pack-note");
    var prog = $("pack-progress");
    var tally = $("pack-tally");
    var need = $("pack-need");
    if (ar) { ar.textContent = item.ar || ""; ar.dir = "rtl"; ar.lang = "ar"; }
    if (en) en.textContent = item.en || "";
    if (rep) rep.innerHTML = reportHtml(item);
    if (note) note.textContent = item.note || "";
    if (prog) prog.textContent = "Dhikr " + (state.i + 1) + " / " + items.length;
    if (need) need.textContent = String(item.count || 1);
    if (tally) tally.textContent = String(state.tally);
  }

  function showLibrary() {
    var host = $("pack-library");
    if (!host) return;
    var items = state.items;
    if (!items.length) {
      host.innerHTML = "<p class='pack-empty'>No lines in this window pack.</p>";
      return;
    }
    var html = "";
    items.forEach(function (item, idx) {
      html += '<article class="pack-card" data-pack-i="' + idx + '">' +
        '<p class="pack-card-meta">#' + (idx + 1) + " · count ×" + (item.count || 1) + "</p>" +
        '<p class="pack-card-ar" dir="rtl" lang="ar">' + (item.ar || "") + "</p>" +
        '<p class="pack-card-en">' + (item.en || "") + "</p>" +
        '<p class="pack-card-report">' + reportHtml(item) + "</p>" +
        (item.note ? '<p class="pack-card-note">' + item.note + "</p>" : "") +
        '<button type="button" class="yt-btn pack-card-focus" data-focus-i="' + idx + '">Focus this line</button>' +
        "</article>";
    });
    host.innerHTML = html;
  }

  function applyMode() {
    var focus = $("pack-focus-shell");
    var lib = $("pack-library-shell");
    var isLib = state.mode === "library";
    if (focus) focus.hidden = isLib;
    if (lib) lib.hidden = !isLib;
    d.querySelectorAll("[data-adhkar-mode]").forEach(function (b) {
      var on = b.getAttribute("data-adhkar-mode") === state.mode;
      b.classList.toggle("active", on);
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    if (isLib) showLibrary();
    else showFocus();
  }

  function setWindow(name) {
    state.window = name === "evening" ? "evening" : "morning";
    state.i = 0;
    state.tally = 0;
    try { localStorage.setItem(KEY_WIN, state.window); } catch (e) {}
    d.querySelectorAll("[data-adhkar-window]").forEach(function (b) {
      var on = b.getAttribute("data-adhkar-window") === state.window;
      b.classList.toggle("active", on);
      b.classList.toggle("is-on", on);
    });
    var lab = $("pack-window-label");
    if (lab) lab.textContent = state.window === "evening" ? "Evening adhkār · أذكار المساء" : "Morning adhkār · أذكار الصباح";
    load(state.window);
  }

  function load(win) {
    status("Loading pack…");
    if (state.cache[win]) {
      state.items = state.cache[win];
      status("");
      applyMode();
      return;
    }
    var url = BASE + win + ".json?v=20261224";
    fetch(url, { credentials: "same-origin", cache: "no-cache" })
      .then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.json();
      })
      .then(function (data) {
        state.items = (data && data.items) || [];
        state.cache[win] = state.items;
        status(state.items.length ? "" : "Pack empty — educational only.");
        applyMode();
      })
      .catch(function () {
        status("Could not load pack. Check connection · educational only.");
        state.items = [];
        applyMode();
      });
  }

  function wire() {
    var root = d.getElementById("yawm-adhkar-desk") || d.body;
    if (root.getAttribute("data-adhkar-wired") === "20261224") return;
    root.setAttribute("data-adhkar-wired", "20261224");

    root.addEventListener("click", function (ev) {
      var t = ev.target;
      if (!t || !t.closest) return;
      var winBtn = t.closest("[data-adhkar-window]");
      if (winBtn) {
        try { ev.preventDefault(); } catch (e) {}
        setWindow(winBtn.getAttribute("data-adhkar-window"));
        return;
      }
      var modeBtn = t.closest("[data-adhkar-mode]");
      if (modeBtn) {
        try { ev.preventDefault(); } catch (e) {}
        state.mode = modeBtn.getAttribute("data-adhkar-mode") === "library" ? "library" : "focus";
        try { localStorage.setItem(KEY_MODE, state.mode); } catch (e2) {}
        applyMode();
        return;
      }
      if (t.closest("#pack-plus")) {
        try { ev.preventDefault(); } catch (e) {}
        state.tally += 1;
        var need = 1;
        if (state.items[state.i]) need = Number(state.items[state.i].count) || 1;
        if (state.tally >= need) {
          state.tally = 0;
          state.i = (state.i + 1) % Math.max(state.items.length, 1);
        }
        showFocus();
        return;
      }
      if (t.closest("#pack-next")) {
        try { ev.preventDefault(); } catch (e) {}
        state.tally = 0;
        state.i = (state.i + 1) % Math.max(state.items.length, 1);
        showFocus();
        return;
      }
      var focus = t.closest("[data-focus-i]");
      if (focus) {
        try { ev.preventDefault(); } catch (e) {}
        state.i = Number(focus.getAttribute("data-focus-i")) || 0;
        state.tally = 0;
        state.mode = "focus";
        try { localStorage.setItem(KEY_MODE, "focus"); } catch (e3) {}
        applyMode();
      }
    }, true);

    try {
      var w0 = localStorage.getItem(KEY_WIN);
      if (w0 === "evening" || w0 === "morning") state.window = w0;
      var m0 = localStorage.getItem(KEY_MODE);
      if (m0 === "library" || m0 === "focus") state.mode = m0;
    } catch (e) {}

    setWindow(state.window);
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", wire);
  else wire();

  w.YawmAdhkarPack = {
    setWindow: setWindow,
    load: load,
    seal: "YAWM-ADHKAR-ENRICH-20261224"
  };
})(window, document);
