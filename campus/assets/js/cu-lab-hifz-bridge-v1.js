/*! cu-lab-hifz-bridge-v1 · Phase C3
 * Hifz lab: sabaq / sabqi / manzil-style spaced queue (on-device)
 * Does not replace studio.js — additive panel
 * Educational self-check only — not a teacher’s verdict · not ijāzah
 */
(function (g, d) {
  "use strict";
  if (g.__CU_LAB_HIFZ_BRIDGE_V1__) return;
  g.__CU_LAB_HIFZ_BRIDGE_V1__ = true;

  var QKEY = "clarity.campus.hifz.queue.v1";
  var INTERVALS_DAYS = [1, 2, 7]; /* classic short ladder */

  function $(id) { return d.getElementById(id); }
  function loadQ() {
    try { return JSON.parse(localStorage.getItem(QKEY) || "[]"); } catch (e) { return []; }
  }
  function saveQ(q) {
    try { localStorage.setItem(QKEY, JSON.stringify(q)); } catch (e) {}
  }
  function dayStart(ts) {
    var x = new Date(ts || Date.now());
    x.setHours(0, 0, 0, 0);
    return x.getTime();
  }
  function currentAyahRef() {
    var meta = ($("hifz-meta") || {}).textContent || "";
    var ar = ($("hifz-ar") || {}).textContent || "";
    return { ref: meta.trim().slice(0, 80) || "current", ar: (ar || "").slice(0, 120) };
  }
  function schedule(kind) {
    var cur = currentAyahRef();
    var q = loadQ();
    var now = Date.now();
    var entry = {
      id: "h" + now,
      kind: kind, /* sabaq | sabqi | manzil */
      ref: cur.ref,
      ar: cur.ar,
      created: now,
      due: dayStart(now) + INTERVALS_DAYS[kind === "sabaq" ? 0 : kind === "sabqi" ? 1 : 2] * 86400000,
      done: false
    };
    q.unshift(entry);
    if (q.length > 40) q = q.slice(0, 40);
    saveQ(q);
    try {
      var st = JSON.parse(localStorage.getItem("cu_lrs_statements") || "[]");
      st.push({ actor: "local", verb: "practiced", object: "lab.hifz." + kind, timestamp: now, ref: cur.ref });
      localStorage.setItem("cu_lrs_statements", JSON.stringify(st));
    } catch (e) {}
    if (g.ClarityCampusSpace && typeof g.ClarityCampusSpace.schedule === "function") {
      try { g.ClarityCampusSpace.schedule("lab.hifz", kind === "manzil" ? 7 : kind === "sabqi" ? 2 : 1); } catch (e2) {}
    }
    paint();
    return entry;
  }
  function dueList() {
    var today = dayStart(Date.now());
    return loadQ().filter(function (x) { return !x.done && (x.due || 0) <= today + 86400000; });
  }
  function markDone(id) {
    var q = loadQ();
    q.forEach(function (x) { if (x.id === id) x.done = true; });
    saveQ(q);
    paint();
  }
  function paint() {
    var host = $("cu-hifz-bridge");
    if (!host) return;
    var due = dueList();
    var all = loadQ().slice(0, 8);
    var dueHtml = due.length
      ? due
          .slice(0, 5)
          .map(function (x) {
            return (
              '<li style="margin:.25rem 0"><strong>' +
              (x.kind || "") +
              "</strong> · " +
              (x.ref || "") +
              ' <button type="button" data-hifz-done="' +
              x.id +
              '" style="font-size:.7rem;margin-left:.35rem;cursor:pointer">Done</button></li>'
            );
          })
          .join("")
      : "<li>No reviews due — schedule after a recall check.</li>";
    host.querySelector("#cu-hifz-due").innerHTML = dueHtml;
    host.querySelector("#cu-hifz-due").querySelectorAll("[data-hifz-done]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        markDone(btn.getAttribute("data-hifz-done"));
      });
    });
    var recent = all
      .map(function (x) {
        return "<li>" + (x.kind || "") + " · " + (x.ref || "") + (x.done ? " ✓" : "") + "</li>";
      })
      .join("");
    host.querySelector("#cu-hifz-recent").innerHTML = recent || "<li>Empty queue</li>";
  }
  function inject() {
    if ($("cu-hifz-bridge")) return;
    var main = d.querySelector(".lab-main") || d.body;
    var sec = d.createElement("section");
    sec.id = "cu-hifz-bridge";
    sec.className = "card";
    sec.setAttribute("data-build-seal", "CAMPUS-C3-HIFZ-20261226");
    sec.style.cssText = "max-width:40rem;margin:1rem auto;padding:1rem 1.1rem;border-radius:14px;border:1px solid rgba(212,180,90,.28);background:linear-gradient(165deg,rgba(15,76,58,.25),rgba(0,0,0,.1))";
    sec.innerHTML =
      '<h2 style="margin:0 0 .35rem;font-size:1.05rem;color:#d4b45a">Spaced queue · sabaq / sabqi / manzil</h2>' +
      '<p style="margin:0 0 .55rem;font-size:.8rem;opacity:.88">After you self-check an āyah, schedule a return. On-device only. Educational self-check — not a teacher’s verdict.</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:.35rem;margin-bottom:.65rem">' +
      '<button type="button" data-hifz-kind="sabaq" class="lab-chip" style="cursor:pointer">+ Sabaq (1 day)</button>' +
      '<button type="button" data-hifz-kind="sabqi" class="lab-chip" style="cursor:pointer">+ Sabqi (2 day)</button>' +
      '<button type="button" data-hifz-kind="manzil" class="lab-chip" style="cursor:pointer">+ Manzil (7 day)</button>' +
      "</div>" +
      '<p style="margin:0 0 .2rem;font-size:.72rem;font-weight:700;color:#d4b45a">Due soon</p>' +
      '<ul id="cu-hifz-due" style="margin:0 0 .55rem;padding-left:1.1rem;font-size:.8rem"></ul>' +
      '<p style="margin:0 0 .2rem;font-size:.72rem;font-weight:700;color:#d4b45a">Recent</p>' +
      '<ul id="cu-hifz-recent" style="margin:0;padding-left:1.1rem;font-size:.78rem;opacity:.9"></ul>' +
      '<p style="margin:.55rem 0 0;font-size:.68rem;opacity:.75"><a href="/campus/lab/recite/">Recitation lab</a> · <a href="/campus/grading/">Progress</a></p>';
    var mark = $("hifz-mark");
    if (mark && mark.closest("section")) {
      mark.closest("section").parentNode.insertBefore(sec, mark.closest("section").nextSibling);
    } else {
      main.appendChild(sec);
    }
    sec.querySelectorAll("[data-hifz-kind]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        schedule(btn.getAttribute("data-hifz-kind"));
        btn.textContent = "Scheduled";
        setTimeout(function () {
          btn.textContent =
            btn.getAttribute("data-hifz-kind") === "sabaq"
              ? "+ Sabaq (1 day)"
              : btn.getAttribute("data-hifz-kind") === "sabqi"
              ? "+ Sabqi (2 day)"
              : "+ Manzil (7 day)";
        }, 1200);
      });
    });
    var hm = $("hifz-mark");
    if (hm && !hm.__hifzBridge) {
      hm.__hifzBridge = true;
      hm.addEventListener("click", function () {
        /* soft: offer sabaq after mark */
        try {
          if ($("hifz-status")) $("hifz-status").textContent = "Marked · use queue below to schedule review";
        } catch (e) {}
      });
    }
    paint();
  }
  function boot() {
    inject();
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  g.ClarityCampusHifzBridge = { schedule: schedule, version: "20261226C3" };
})(typeof window !== "undefined" ? window : this, document);
