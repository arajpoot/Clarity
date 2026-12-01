/*! companion-path-progress-v1.js · P0 path furniture
 * clarity_path_v1 on-device · Seeker default · unlock-all escape
 * Educational path only — not a fatwa · not a grade of īmān
 */
(function (w, d) {
  "use strict";
  if (w.__COMPANION_PATH_PROGRESS_V1__) return;
  w.__COMPANION_PATH_PROGRESS_V1__ = "20261130P0P3VIS";

  var KEY = "clarity_path_v1";
  var LEGACY = "cu_companion_path_v1";
  var STAGES = ["seeker", "new_muslim", "practicing", "dai"];
  var LABELS = {
    seeker: "Seeker · Wake the heart",
    new_muslim: "New Muslim · Establish pillars",
    practicing: "Daily Muslim · Craft & consistency",
    dai: "Aspiring Daʿī · Transmit light"
  };
  var RITES = {
    seeker: null,
    new_muslim: {
      id: "quiz_seeker",
      label: "Craft · Quiz (seeker bank)",
      href: "/craft/quiz/?from=path&rite=seeker",
      hint: "Complete a short seeker quiz session (or mark rite complete), then return to Companion."
    },
    practicing: {
      id: "tajweed_basic",
      label: "Craft · Tajweed (basic phase)",
      href: "/craft/tajweed/?from=path&rite=basic",
      hint: "Complete basic tajweed practice (or mark basic phase complete), then return to Companion."
    },
    dai: {
      id: "meme_dai",
      label: "Craft · Meme Studio (export)",
      href: "/craft/meme/?from=path&rite=dai",
      hint: "Export one educational meme with watermark, then return to Companion."
    }
  };

  function norm(g) {
    g = String(g || "seeker").toLowerCase().replace(/\s+/g, "_");
    if (g === "daily" || g === "daily_muslim") return "practicing";
    if (g === "new" || g === "newmuslim") return "new_muslim";
    if (STAGES.indexOf(g) < 0) return "seeker";
    return g;
  }

  function stageIndex(s) {
    var i = STAGES.indexOf(norm(s));
    return i < 0 ? 0 : i;
  }

  function defaultState() {
    return {
      stage: "seeker",
      rites: {},
      unlockedAll: false,
      updatedAt: new Date().toISOString(),
      note: "Educational path only — not a fatwa, not a grade of īmān"
    };
  }

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var o = JSON.parse(raw);
        if (o && typeof o === "object") {
          o.stage = norm(o.stage || "seeker");
          o.rites = o.rites || {};
          o.unlockedAll = !!o.unlockedAll;
          return o;
        }
      }
    } catch (e) {}
    // migrate legacy selection only (do not inherit dai default as unlock)
    try {
      var leg = localStorage.getItem(LEGACY);
      if (leg) {
        var st = defaultState();
        st.stage = norm(leg);
        // legacy often defaulted dai — if never touched path progress, still start seeker-soft
        // only keep legacy if user clearly picked something; prefer seeker for first P0 paint
        if (st.stage === "dai") st.stage = "seeker";
        save(st);
        return st;
      }
    } catch (e2) {}
    var fresh = defaultState();
    save(fresh);
    return fresh;
  }

  function save(o) {
    try {
      o = o || load();
      o.updatedAt = new Date().toISOString();
      localStorage.setItem(KEY, JSON.stringify(o));
      // keep slim legacy key in sync for older shell scripts
      localStorage.setItem(LEGACY, norm(o.stage));
    } catch (e) {}
  }

  function canAccess(target, state) {
    state = state || load();
    if (state.unlockedAll) return true;
    return stageIndex(target) <= stageIndex(state.stage);
  }

  function nextLocked(state) {
    state = state || load();
    if (state.unlockedAll) return null;
    var i = stageIndex(state.stage);
    if (i >= STAGES.length - 1) return null;
    return STAGES[i + 1];
  }

  function ensureChrome() {
    var host =
      d.querySelector(".cs-path-grid") ||
      d.querySelector("[data-cs-path]") && d.querySelector("[data-cs-path]").parentElement;
    if (!host) return null;
    var panel = d.getElementById("cs-path-progress-p0");
    if (panel) return panel;
    panel = d.createElement("section");
    panel.id = "cs-path-progress-p0";
    panel.className = "cs-path-progress-p0";
    panel.setAttribute("aria-label", "Learning path progress");
    panel.innerHTML =
      '<div class="cpp-plaque">' +
      '<p class="cpp-kicker">Learning path · on this device</p>' +
      '<p class="cpp-stage" id="cpp-stage-label"></p>' +
      '<p class="cpp-msg" id="cpp-msg"></p>' +
      '<div class="cpp-actions" id="cpp-actions"></div>' +
      '<p class="cpp-disc">Educational path only — not a fatwa · not a grade of īmān. You may study without a path lock.</p>' +
      "</div>";
    host.parentNode.insertBefore(panel, host.nextSibling);
    return panel;
  }

  function paintTiles(state) {
    state = state || load();
    d.querySelectorAll("[data-cs-path]").forEach(function (btn) {
      var id = norm(btn.getAttribute("data-cs-path"));
      var open = canAccess(id, state);
      btn.classList.toggle("is-active", id === state.stage);
      btn.classList.toggle("is-path-open", open);
      btn.classList.toggle("is-path-soft", !open);
      btn.setAttribute("aria-pressed", id === state.stage ? "true" : "false");
      btn.setAttribute("data-path-locked", open ? "0" : "1");
      var badge = btn.querySelector(".cpp-lock-badge");
      if (!open) {
        if (!badge) {
          badge = d.createElement("span");
          badge.className = "cpp-lock-badge";
          badge.textContent = "Locked · path rite";
          btn.appendChild(badge);
        }
      } else if (badge) {
        badge.remove();
      }
    });
  }

  function paintPanel(state) {
    state = state || load();
    ensureChrome();
    var lab = d.getElementById("cpp-stage-label");
    var msg = d.getElementById("cpp-msg");
    var actions = d.getElementById("cpp-actions");
    if (lab) lab.textContent = "Current: " + (LABELS[state.stage] || state.stage);
    var nxt = nextLocked(state);
    if (msg) {
      if (state.unlockedAll) {
        msg.textContent = "Path lock off — all four paths are open for study on this device.";
      } else if (!nxt) {
        msg.textContent = "Daʿī stage — full Companion shelf is open on this device. Craft rites can still deepen practice.";
      } else {
        var rite = RITES[nxt];
        msg.textContent =
          "Next open shelf: " +
          (LABELS[nxt] || nxt) +
          ". " +
          (rite ? rite.hint : "Complete the path rite when ready.");
      }
    }
    if (actions) {
      actions.innerHTML = "";
      if (!state.unlockedAll && nxt && RITES[nxt]) {
        var a = d.createElement("a");
        a.className = "cpp-btn";
        a.href = RITES[nxt].href;
        a.textContent = "Preview rite · " + RITES[nxt].label;
        actions.appendChild(a);
      }
      var b = d.createElement("button");
      b.type = "button";
      b.className = "cpp-btn soft";
      b.id = "cpp-unlock-all";
      b.textContent = state.unlockedAll ? "Path lock is off" : "Study without path lock";
      b.disabled = !!state.unlockedAll;
      actions.appendChild(b);
      if (state.unlockedAll) {
        var r = d.createElement("button");
        r.type = "button";
        r.className = "cpp-btn soft";
        r.id = "cpp-relock-seeker";
        r.textContent = "Return to Seeker path (soft)";
        actions.appendChild(r);
      }
    }
    // focus plaque
    var fp = d.getElementById("cs-focus-path");
    var fm = d.getElementById("cs-focus-msg");
    if (fp) fp.textContent = (LABELS[state.stage] || state.stage).split("·")[0].trim() + " · path";
    if (fm && !state.unlockedAll) {
      fm.textContent = "One sincere step is enough today. Higher paths open after Craft rites (or unlock for free study).";
    }
  }

  function setStage(stage, opts) {
    opts = opts || {};
    var state = load();
    stage = norm(stage);
    if (!opts.force && !canAccess(stage, state)) {
      paintPanel(state);
      var msg = d.getElementById("cpp-msg");
      if (msg) {
        var rite = RITES[stage];
        msg.textContent =
          (LABELS[stage] || stage) +
          " is not open yet. " +
          (rite ? rite.hint : "Use Study without path lock to browse freely.");
      }
      return state;
    }
    state.stage = stage;
    save(state);
    paintTiles(state);
    paintPanel(state);
    try {
      d.dispatchEvent(
        new CustomEvent("clarity:path-stage", { detail: { stage: state.stage, state: state } })
      );
    } catch (e) {}
    return state;
  }

  function unlockAll() {
    var state = load();
    state.unlockedAll = true;
    save(state);
    paintTiles(state);
    paintPanel(state);
  }

  function relockSeeker() {
    var state = load();
    state.unlockedAll = false;
    state.stage = "seeker";
    save(state);
    paintTiles(state);
    paintPanel(state);
  }

  function onClick(ev) {
    var t = ev.target;
    if (!t) return;
    if (t.id === "cpp-unlock-all" || (t.closest && t.closest("#cpp-unlock-all"))) {
      unlockAll();
      return;
    }
    if (t.id === "cpp-relock-seeker" || (t.closest && t.closest("#cpp-relock-seeker"))) {
      relockSeeker();
      return;
    }
    var btn = t.closest && t.closest("[data-cs-path]");
    if (!btn) return;
    var id = norm(btn.getAttribute("data-cs-path"));
    setStage(id);
  }

  function boot() {
    ensureChrome();
    var state = load();
    // P0: new visitors stay seeker unless they unlock or advance later
    paintTiles(state);
    paintPanel(state);
    d.addEventListener("click", onClick, true);
  }

  
  function completeRite(riteId, meta) {
    var state = load();
    state.rites = state.rites || {};
    state.rites[riteId] = { at: new Date().toISOString(), meta: meta || {} };
    var advance = { quiz_seeker: "new_muslim", tajweed_basic: "practicing", meme_dai: "dai" };
    var next = advance[riteId];
    if (next && stageIndex(next) > stageIndex(state.stage)) state.stage = next;
    save(state);
    paintTiles(state);
    paintPanel(state);
    try {
      d.dispatchEvent(new CustomEvent("clarity:path-rite", { detail: { riteId: riteId, state: state } }));
    } catch (e) {}
    return state;
  }

  w.ClarityPathProgress = {
    load: load,
    save: save,
    setStage: setStage,
    canAccess: canAccess,
    unlockAll: unlockAll,
    completeRite: completeRite,
    stages: STAGES.slice(),
    key: KEY
  };

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  d.addEventListener("clarity:tab-mounted", function () {
    setTimeout(function () {
      paintTiles(load());
      paintPanel(load());
    }, 50);
  });
})(window, document);
