/*! Review theater harden — reads CU_SEQ_MODULES stages object. Educational only — not a fatwa. */
(function (w, d) {
  "use strict";
  /* Allow re-bind after broken d7 */
  w.__CU_REVIEW_D7__ = true;
  w.__CU_REVIEW_HARDEN__ = true;

  function flattenModules() {
    var src = w.CU_SEQ_MODULES;
    var out = [];
    if (!src) return out;
    /* Array form */
    if (Array.isArray(src)) {
      return src.filter(Boolean);
    }
    /* { version, stages: { seeker: { modules: [] } } } */
    var stages = src.stages || src;
    if (stages && typeof stages === "object") {
      Object.keys(stages).forEach(function (key) {
        var st = stages[key];
        if (!st) return;
        var list = st.modules || st.items || st.units || [];
        if (Array.isArray(list) && list.length) {
          list.forEach(function (m, i) {
            if (!m) return;
            out.push({
              id: m.id || key + "-" + i,
              title: m.title || m.name || m.id || key,
              aim: m.aim || m.goal || m.summary || m.blurb || m.lead || "",
              stage: st.title || st.id || key
            });
          });
        } else if (st.title) {
          out.push({
            id: st.id || key,
            title: st.title,
            aim: st.aim || st.summary || "Open Desk for this stage.",
            stage: key
          });
        }
      });
    }
    /* ClaritySeq fallback */
    if (!out.length && w.ClaritySeq && Array.isArray(w.ClaritySeq.modules)) {
      return w.ClaritySeq.modules;
    }
    return out;
  }

  function ensureHost() {
    var host = d.getElementById("cu-review-theater");
    if (!host) {
      host = d.createElement("section");
      host.id = "cu-review-theater";
      host.className = "cu-review-theater";
      host.setAttribute("data-campus-section", "review-theater-harden");
      var main = d.querySelector("main") || d.body;
      main.appendChild(host);
    }
    if (!d.getElementById("cu-flash-mount")) {
      host.innerHTML =
        "<h2>Review theater</h2>" +
        "<p class=\"cu-cmd-meta\">Aims only · on-device · not a grade of īmān</p>" +
        '<div id="cu-flash-mount"></div>';
    }
    return host;
  }

  var cursor = 0;
  function render() {
    ensureHost();
    var mount = d.getElementById("cu-flash-mount");
    if (!mount) return;
    var mods = flattenModules();
    if (!mods.length) {
      mount.innerHTML =
        '<p>Modules loading…</p><p style="font-size:.8rem;opacity:.85">If this stays empty, open <a href="/campus/desk/" style="color:#c9a227">Desk</a> once so the path registry warms, then return.</p>';
      return false;
    }
    if (cursor >= mods.length) cursor = 0;
    var m = mods[cursor];
    var title = String(m.title || m.name || m.id || "Module").replace(/</g, "");
    var aim = String(m.aim || m.goal || m.summary || "Open Desk for full module text.").replace(/</g, "");
    var stage = m.stage ? String(m.stage).replace(/</g, "") : "";
    mount.innerHTML =
      '<div class="cu-flash-card" id="cu-flash-card">' +
      '<div class="cu-flash-inner">' +
      '<div class="cu-flash-face cu-flash-front"><strong>' +
      title +
      "</strong>" +
      (stage ? '<p style="opacity:.8;font-size:.82rem">' + stage + "</p>" : "") +
      "<p>Tap Flip for aim</p></div>" +
      '<div class="cu-flash-face cu-flash-back"><strong>Aim</strong><p>' +
      aim +
      "</p></div></div></div>" +
      '<div class="cu-flash-actions">' +
      '<button type="button" id="cu-flash-flip">Flip</button>' +
      '<button type="button" id="cu-flash-next">Next</button>' +
      '<a href="/campus/desk/" style="color:#f6e7b2;align-self:center">Open Desk</a>' +
      "</div>" +
      '<p style="font-size:.75rem;opacity:.75;margin:.4rem 0 0">' +
      (cursor + 1) +
      " / " +
      mods.length +
      " · educational only</p>";
    var card = d.getElementById("cu-flash-card");
    d.getElementById("cu-flash-flip").onclick = function () {
      card.classList.toggle("is-flipped");
    };
    d.getElementById("cu-flash-next").onclick = function () {
      cursor += 1;
      render();
    };
    return true;
  }

  function boot() {
    ensureHost();
    if (render()) return;
    var tries = 0;
    var t = setInterval(function () {
      tries += 1;
      if (render() || tries > 25) clearInterval(t);
    }, 400);
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  w.addEventListener("load", function () { setTimeout(boot, 200); });
})(window, document);
