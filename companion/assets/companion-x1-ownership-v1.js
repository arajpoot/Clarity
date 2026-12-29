/*! companion-x1-ownership-v1.js · P4-X1-OWNERSHIP-GREEN-20261229
 * §X1 Cross-wire ban — ownership matrix + island attribution
 * Soft fortify: mark islands, exclusive capture only for known owned controls
 * Does not strip content · educational only — not a fatwa
 */
(function (w, d) {
  "use strict";
  if (w.__CLARITY_X1__ === "P4-X1-OWNERSHIP-GREEN-20261229") return;
  w.__CLARITY_X1__ = "P4-X1-OWNERSHIP-GREEN-20261229";

  var ISLANDS = {"rp-commands": {"tab": "reminder", "attrs": {"data-rp": ["cmd-prev", "cmd-next", "cmd-fetch"]}, "engine": "ClarityCommandsWire"}, "rp-tawheed-desk": {"tab": "reminder", "attrs": {"data-td-tab": ["message", "rububiyyah", "uluhiyyah", "asma", "live", "sources"]}, "engine": "ClarityTawheedDesk"}, "rp-names": {"tab": "reminder", "attrs": {"data-rp": ["name-prev", "name-next", "name-rand"]}, "engine": "ClarityAsmaShell"}, "rp-pname": {"tab": "reminder", "attrs": {"data-rp": ["pname-next", "pname-prev", "prophet-next"]}, "engine": "ClarityAsmaShell"}, "rp-seerah-desk": {"tab": "reminder", "attrs": {"data-rp": ["seerah-next", "seerah-expand", "seerah-online"]}, "engine": "ClaritySeerahDesk"}, "fiqh-quiz-card": {"tab": "reminder", "attrs": {"data-rp": []}, "engine": "ClarityQuizPaint"}, "action-commanders-desk": {"tab": "action", "attrs": {"data-cd-tab": ["message", "limits", "prophet", "early", "west", "later", "live", "media", "sources"]}, "engine": "ClarityCommandersDesk"}, "action-hereafter-path-desk": {"tab": "action", "attrs": {"data-hep-tab": ["message", "learn", "playbook", "steps", "daily"]}, "engine": "ClarityHereafterPath"}, "reflection-tazkiyah-desk": {"tab": "reflection", "attrs": {}, "engine": "ClarityTazkiyahDesk"}, "meme-section": {"tab": "notes", "attrs": {}, "engine": "NotesMeme"}};

  function markIslands() {
    Object.keys(ISLANDS).forEach(function (id) {
      var el = d.getElementById(id);
      if (!el) return;
      var meta = ISLANDS[id];
      el.setAttribute("data-x1-owner", id);
      el.setAttribute("data-x1-tab", meta.tab || "");
      if (meta.engine) el.setAttribute("data-x1-engine", meta.engine);
      var kinds = meta.attrs || {};
      var list = [];
      Object.keys(kinds).forEach(function (attr) {
        (kinds[attr] || []).forEach(function (val) {
          list.push(attr + "=" + val);
        });
      });
      if (list.length) el.setAttribute("data-x1-attrs", list.join(" "));
    });
  }

  /** Exclusive: if click is on owned attr inside its island, stop other document handlers (§X1.2) */
  function exclusiveCapture(e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var owned = t.closest("[data-x1-owner]");
    if (!owned) return;
    var id = owned.getAttribute("data-x1-owner");
    var meta = ISLANDS[id];
    if (!meta || !meta.attrs) return;
    var kinds = meta.attrs;
    var matched = false;
    Object.keys(kinds).forEach(function (attr) {
      var val = t.closest("[" + attr + "]");
      if (!val || !owned.contains(val)) return;
      var v = val.getAttribute(attr);
      var allowed = kinds[attr] || [];
      if (allowed.length === 0 || allowed.indexOf(v) !== -1) matched = true;
    });
    if (!matched) return;
    /* Prevent neighbour islands / global shells from also handling this click */
    try {
      e.stopPropagation();
    } catch (err) {}
  }

  function boot() {
    markIslands();
  }

  function schedule() {
    boot();
    setTimeout(boot, 150);
    setTimeout(boot, 600);
  }

  /* Bubble phase stopPropagation only — island engines use capture:true and run first if registered earlier.
     Register capture:false (bubble) stop to cut cross-island bubble listeners.
     Also capture at end: use capture true with once-per-tick flag after microtask — safer: bubble stop only. */
  d.addEventListener("click", exclusiveCapture, false);

  d.addEventListener("clarity:tab-mounted", schedule);
  w.addEventListener("clarity:tab-mounted", schedule);
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", schedule);
  else schedule();

  var m = d.getElementById("cs-mount") || d.querySelector("[data-cs-mount]");
  if (m && m.getAttribute("data-x1-mo") !== "1") {
    m.setAttribute("data-x1-mo", "1");
    try {
      var mo = new MutationObserver(function () { schedule(); });
      mo.observe(m, { childList: true, subtree: true });
      setTimeout(function () { try { mo.disconnect(); } catch (e) {} }, 15000);
    } catch (e) {}
  }

  w.ClarityX1 = {
    seal: "P4-X1-OWNERSHIP-GREEN-20261229",
    matrix: ISLANDS,
    mark: markIslands
  };
})(window, document);
