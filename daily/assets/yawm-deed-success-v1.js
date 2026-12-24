/*! yawm-deed-success-v1 · Path of success desk
 * Educational only — not a fatwa · not a scoreboard for Allah’s scale
 * Seal: YAWM-DEED-SUCCESS-20261224
 */
(function (w, d) {
  "use strict";
  if (w.__YAWM_DEED_SUCCESS_V1__ === "20261224") return;
  w.__YAWM_DEED_SUCCESS_V1__ = "20261224";

  var BANK_URL = "/daily/assets/data/deed-bank.json?v=20261224";
  var KEY_DONE = "yawm_deed_done_map_v1";
  var KEY_STREAK = "yawm_deed_streak_v1";
  var bank = [];
  var filter = "all";
  var current = null;

  function today() {
    var x = new Date();
    return x.getFullYear() + "-" + (x.getMonth() + 1) + "-" + x.getDate();
  }
  function $(id) { return d.getElementById(id); }

  function loadDone() {
    try { return JSON.parse(localStorage.getItem(KEY_DONE) || "{}"); }
    catch (e) { return {}; }
  }
  function saveDone(map) {
    try { localStorage.setItem(KEY_DONE, JSON.stringify(map)); } catch (e) {}
  }

  function periodNow() {
    var h = new Date().getHours();
    if (h < 11) return "morning";
    if (h < 17) return "any";
    if (h < 21) return "evening";
    return "night";
  }

  function pool() {
    var period = periodNow();
    var list = bank.slice();
    if (filter !== "all") list = list.filter(function (x) { return x.path === filter; });
    var timed = list.filter(function (x) {
      return !x.period || x.period === "any" || x.period === period;
    });
    return timed.length ? timed : list;
  }

  function pick(preferId) {
    var list = pool();
    if (!list.length) return;
    if (preferId) {
      for (var i = 0; i < list.length; i++) {
        if (list[i].id === preferId) { current = list[i]; break; }
      }
    }
    if (!current || filter !== "all") {
      current = list[Math.floor(Math.random() * list.length)];
    }
    paint();
  }

  function paint() {
    if (!current) return;
    var t = $("deed-text");
    var m = $("deed-meta");
    var learn = $("deed-learn");
    var act = $("deed-act");
    var path = $("deed-path");
    if (t) t.textContent = current.text;
    if (m) m.textContent = "Window · " + (current.period || "any") + " · id " + current.id;
    if (learn) learn.textContent = current.learn || "";
    if (act) act.textContent = current.act || "";
    if (path) path.textContent = (current.path || "deed").replace(/^\w/, function (c) { return c.toUpperCase(); });
    status();
    paintWeek();
  }

  function status() {
    var map = loadDone();
    var day = map[today()] || {};
    var el = $("deed-status");
    if (!el) return;
    if (current && day[current.id]) {
      el.textContent = "This deed marked for today · may Allah accept. Not a scoreboard for Allah’s scale.";
    } else if (Object.keys(day).length) {
      el.textContent = Object.keys(day).length + " deed(s) marked today · keep presence, not pride.";
    } else {
      el.textContent = "Not marked yet today.";
    }
  }

  function markDone() {
    if (!current) return;
    var map = loadDone();
    var day = map[today()] || {};
    day[current.id] = true;
    map[today()] = day;
    saveDone(map);
    // streak: consecutive days with any mark
    try {
      var st = JSON.parse(localStorage.getItem(KEY_STREAK) || "{}");
      st.last = today();
      st.count = (st.count || 0);
      // simple: if yesterday marked, increment else reset to 1
      var y = new Date(); y.setDate(y.getDate() - 1);
      var ys = y.getFullYear() + "-" + (y.getMonth() + 1) + "-" + y.getDate();
      if (st.prev === ys || st.prev === today()) st.count = (st.count || 0) + (st.prev === today() ? 0 : 1);
      else st.count = 1;
      st.prev = today();
      localStorage.setItem(KEY_STREAK, JSON.stringify(st));
      var sc = $("deed-streak");
      if (sc) sc.textContent = String(st.count || 1);
    } catch (e) {}
    status();
    paintWeek();
  }

  function paintWeek() {
    var host = $("deed-week");
    if (!host) return;
    var map = loadDone();
    var html = "";
    for (var i = 6; i >= 0; i--) {
      var dt = new Date();
      dt.setDate(dt.getDate() - i);
      var key = dt.getFullYear() + "-" + (dt.getMonth() + 1) + "-" + dt.getDate();
      var n = map[key] ? Object.keys(map[key]).length : 0;
      var on = n > 0 ? " is-on" : "";
      html += '<span class="deed-dot' + on + '" title="' + key + ': ' + n + '">' + (n || "") + "</span>";
    }
    host.innerHTML = html;
  }

  function wire() {
    var root = $("yawm-deed-success-desk") || d.body;
    if (root.getAttribute && root.getAttribute("data-deed-wired") === "1") return;
    if (root.setAttribute) root.setAttribute("data-deed-wired", "1");

    d.addEventListener("click", function (ev) {
      var t = ev.target;
      if (!t || !t.closest) return;
      if (t.closest("#deed-another")) {
        current = null;
        pick();
        return;
      }
      if (t.closest("#deed-done")) {
        markDone();
        return;
      }
      var f = t.closest("[data-deed-filter]");
      if (f) {
        filter = f.getAttribute("data-deed-filter") || "all";
        d.querySelectorAll("[data-deed-filter]").forEach(function (b) {
          var on = b.getAttribute("data-deed-filter") === filter;
          b.classList.toggle("is-on", on);
        });
        current = null;
        pick();
      }
    }, true);

    fetch(BANK_URL, { credentials: "same-origin", cache: "no-cache" })
      .then(function (r) { if (!r.ok) throw new Error("bank"); return r.json(); })
      .then(function (j) {
        bank = Array.isArray(j) ? j : [];
        pick();
        try {
          var st = JSON.parse(localStorage.getItem(KEY_STREAK) || "{}");
          var sc = $("deed-streak");
          if (sc) sc.textContent = String(st.count || 0);
        } catch (e) {}
      })
      .catch(function () {
        if ($("deed-text")) $("deed-text").textContent = "Deed bank unavailable (network).";
      });
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", wire);
  else wire();

  w.YawmDeedSuccess = { pick: pick, markDone: markDone, seal: "YAWM-DEED-SUCCESS-20261224" };
})(window, document);
