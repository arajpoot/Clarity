/*! craft-calligraphy-brush-styles-v1 · inventory from prior calligraphy studio
 * feather · reed pen · stylus · finger · marker · soft brush
 * Mutates pad CFG + pointer filters · Craft/calligraphy only
 * Educational only — not an ijāzah / fatwa
 */
(function (w, d) {
  "use strict";
  if (w.__CRAFT_CALLIG_BRUSH_STYLES_V1__) return;
  w.__CRAFT_CALLIG_BRUSH_STYLES_V1__ = true;

  var BRUSHES = {
    feather: {
      label: "🪶 Feather",
      tip: "Light entry · soft taper · high smooth",
      baseWidth: 4.2,
      smooth: 0.82,
      minWidth: 1.2,
      maxWidth: 9,
      velocityGain: 0.7,
      pressureGain: 1.15
    },
    reed: {
      label: "✒️ Reed pen",
      tip: "Classic qalam · firm edge · medium smooth",
      baseWidth: 5.5,
      smooth: 0.62,
      minWidth: 2,
      maxWidth: 12,
      velocityGain: 1,
      pressureGain: 1.1
    },
    stylus: {
      label: "🖊️ Stylus",
      tip: "Pressure-true · precise · low jitter",
      baseWidth: 4.8,
      smooth: 0.55,
      minWidth: 1.5,
      maxWidth: 11,
      velocityGain: 0.9,
      pressureGain: 1.35
    },
    finger: {
      label: "👆 Finger",
      tip: "Wide soft contact · heavy smooth · forgiving",
      baseWidth: 8.5,
      smooth: 0.88,
      minWidth: 4,
      maxWidth: 16,
      velocityGain: 0.55,
      pressureGain: 0.85
    },
    marker: {
      label: "🖋️ Marker",
      tip: "Even width · little taper · teaching hand",
      baseWidth: 6.5,
      smooth: 0.7,
      minWidth: 5,
      maxWidth: 9,
      velocityGain: 0.3,
      pressureGain: 0.4
    },
    soft: {
      label: "🖌️ Soft brush",
      tip: "Inky · expressive · high pressure response",
      baseWidth: 7,
      smooth: 0.75,
      minWidth: 1.5,
      maxWidth: 18,
      velocityGain: 1.2,
      pressureGain: 1.5
    }
  };

  var active = "reed";

  function $(id) { return d.getElementById(id); }
  function status(msg) {
    var el = $("cal-brush-status") || $("cal-status") || $("cal-enrich-status");
    if (el) el.textContent = msg;
  }

  function getPadApi() {
    return w.CraftCalligPad || w.craftCalligPad || null;
  }

  function applyBrush(id) {
    var b = BRUSHES[id];
    if (!b) return;
    active = id;
    var payload = {
      id: id,
      baseWidth: b.baseWidth,
      smooth: b.smooth,
      minWidth: b.minWidth,
      maxWidth: Math.min(11, b.maxWidth),
      velocityGain: b.velocityGain,
      pressureGain: b.pressureGain
    };
    var api = getPadApi();
    try {
      if (api && typeof api.setBrush === "function") {
        api.setBrush(payload);
      } else if (api && api.cfg) {
        api.cfg.baseWidth = payload.baseWidth;
        api.cfg.smooth = payload.smooth;
        api.cfg.minWidth = payload.minWidth;
        api.cfg.maxWidth = payload.maxWidth;
        w.__calBrush = payload;
      } else {
        w.__calBrush = payload;
      }
    } catch (e) {
      w.__calBrush = payload;
    }
    var nib = $("cal-nib");
    if (nib) {
      nib.value = String(b.baseWidth);
      try { nib.dispatchEvent(new Event("input", { bubbles: true })); } catch (e) {}
    }
    var sm = $("cal-smooth");
    if (sm) {
      sm.value = String(b.smooth);
      try { sm.dispatchEvent(new Event("input", { bubbles: true })); } catch (e) {}
    }
    d.querySelectorAll("[data-cal-brush]").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-cal-brush") === id);
    });
    status("Brush · " + b.label + " · " + b.tip + " · educational only");
  }

  w.calSetBrush = applyBrush;
  w.calGetBrush = function () { return active; };
  w.CAL_BRUSHES = BRUSHES;

  function injectUI() {
    if ($("cal-brush-row")) return;
    var pad = $("cal-fallback") || $("cal-pad-wrap");
    if (!pad) return;
    var host = pad.querySelector(".cal-pad-pills") || pad.querySelector(".studio-actions") || pad;
    var row = d.createElement("div");
    row.id = "cal-brush-row";
    row.className = "cal-brush-row";
    row.setAttribute("role", "group");
    row.setAttribute("aria-label", "Brush style");
    row.innerHTML =
      '<span class="panel-note" style="margin-inline-end:.35rem">Brush</span>' +
      Object.keys(BRUSHES)
        .map(function (k) {
          return (
            '<button type="button" class="btn cal-brush-chip" data-cal-brush="' +
            k +
            '">' +
            BRUSHES[k].label +
            "</button>"
          );
        })
        .join("") +
      '<p class="panel-note" id="cal-brush-status" aria-live="polite" style="flex-basis:100%;margin:.25rem 0 0"></p>';
    if (host.parentNode) host.parentNode.insertBefore(row, host.nextSibling);
    else pad.appendChild(row);
    row.querySelectorAll("[data-cal-brush]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyBrush(btn.getAttribute("data-cal-brush"));
      });
    });
  }

  function boot() {
    injectUI();
    applyBrush(active);
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else setTimeout(boot, 80);
  w.addEventListener("load", function () { setTimeout(boot, 320); });
})(window, document);
