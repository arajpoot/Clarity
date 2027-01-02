/*! cu-progress-spine-v1 — Clarity University on-device study mirror
 * Educational only — NOT a grade of īmān — NOT an ijāzah — NOT a fatwa.
 * Inspired by classical path order + habit mirrors (mutābaʿah), not school GPA.
 * Schema is private to this browser unless the user exports it.
 */
(function (root) {
  "use strict";
  var KEY = "cu_progress_spine_v1";
  var VERSION = 1;

  var DESKS = [
    { id: "seeker", label: "Seeker", href: "/campus/desk/seeker/", stage: 1 },
    { id: "practice", label: "Practice", href: "/campus/desk/practice/", stage: 2 },
    { id: "consistency", label: "Consistency", href: "/campus/desk/consistency/", stage: 3 },
    { id: "transmission", label: "Transmission", href: "/campus/desk/transmission/", stage: 4 },
    { id: "amanah", label: "Amānah", href: "/campus/desk/amanah/", stage: 4 }
  ];

  function now() { return new Date().toISOString(); }
  function weekId() {
    var d = new Date(), one = new Date(d.getFullYear(), 0, 1);
    var w = Math.ceil((((d - one) / 86400000) + one.getDay() + 1) / 7);
    return d.getFullYear() + "-W" + w;
  }
  function empty() {
    return {
      v: VERSION,
      note: "Educational only — not a grade of īmān — not an ijāzah",
      updated: now(),
      desks: {},
      events: []
    };
  }
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return empty();
      var data = JSON.parse(raw);
      if (!data || typeof data !== "object") return empty();
      data.desks = data.desks || {};
      data.events = Array.isArray(data.events) ? data.events.slice(-40) : [];
      return data;
    } catch (e) { return empty(); }
  }
  function save(data) {
    try {
      data.updated = now();
      localStorage.setItem(KEY, JSON.stringify(data));
      try {
        root.dispatchEvent(new CustomEvent("cu-progress-spine", { detail: data }));
      } catch (e2) {}
    } catch (e) {}
  }
  function countFlags(flags) {
    if (!flags || typeof flags !== "object") return 0;
    var n = 0;
    for (var k in flags) if (flags[k]) n++;
    return n;
  }
  /** Report checklist progress for a desk. flags: {key:bool}, total optional */
  function report(deskId, flags, meta) {
    meta = meta || {};
    var data = load();
    var total = meta.total || Object.keys(flags || {}).length || 5;
    var done = countFlags(flags);
    data.desks[deskId] = {
      done: done,
      total: total,
      flags: flags || {},
      week: meta.week || null,
      label: meta.label || deskId,
      at: now()
    };
    data.events.push({ t: now(), desk: deskId, done: done, total: total });
    if (data.events.length > 40) data.events = data.events.slice(-40);
    save(data);
    return data.desks[deskId];
  }
  function readDesk(deskId) {
    var d = load().desks[deskId];
    return d || { done: 0, total: 5, flags: {}, at: null };
  }
  function pathHint() {
    // Ordered path: prefer first incomplete stage desk
    var order = ["practice", "consistency", "transmission", "amanah"];
    var data = load();
    for (var i = 0; i < order.length; i++) {
      var id = order[i];
      var d = data.desks[id];
      if (!d || d.done < (d.total || 5)) {
        var meta = DESKS.filter(function (x) { return x.id === id; })[0];
        return { id: id, href: meta ? meta.href : "/campus/desk/", label: meta ? meta.label : id, done: d ? d.done : 0, total: d ? d.total : 5 };
      }
    }
    return { id: "complete", href: "/campus/grading/", label: "Review mirror", done: 5, total: 5 };
  }
  function snapshot() {
    var data = load();
    return {
      v: KEY,
      exported: now(),
      note: data.note,
      week: weekId(),
      desks: data.desks,
      next: pathHint(),
      events: data.events
    };
  }
  /** Import legacy checklist keys into spine once */
  function migrateLegacy() {
    var map = [
      { desk: "practice", keys: ["cu_practice_day_v1", "cu_practice_check_v1"] },
      { desk: "consistency", keys: ["cu_consistency_week_v1"], week: true },
      { desk: "transmission", keys: ["cu_transmission_adab_v1"] },
      { desk: "amanah", keys: ["cu_amanah_check_v1"] }
    ];
    map.forEach(function (row) {
      for (var i = 0; i < row.keys.length; i++) {
        try {
          var raw = localStorage.getItem(row.keys[i]);
          if (!raw) continue;
          var parsed = JSON.parse(raw);
          var flags = parsed && parsed.flags ? parsed.flags : parsed;
          if (!flags || typeof flags !== "object") continue;
          report(row.desk, flags, {
            total: 5,
            week: row.week ? (parsed.week || weekId()) : null,
            label: row.desk
          });
          break;
        } catch (e) {}
      }
    });
  }

  var api = {
    KEY: KEY,
    DESKS: DESKS,
    load: load,
    report: report,
    readDesk: readDesk,
    pathHint: pathHint,
    snapshot: snapshot,
    migrateLegacy: migrateLegacy,
    weekId: weekId
  };
  root.CUProgressSpine = api;
  // auto-migrate quietly
  try { migrateLegacy(); } catch (e) {}
})(window);
