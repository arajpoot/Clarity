/*! companion-reminder-pillar-deep.js · BUILD_SEAL PILLARS-DESKS-FINAL · educational only — not a fatwa
 * Section: #rp-pillar-deep · five-pillars-desks · 04
 * Tabs: data-pd = shahadah|salah|sawm|zakat|hajj
 * Isolation: nav-only open; desk deed/links/details/ayah native
 */
(function (w, d) {
  "use strict";
  var VER = "20261220PILLARS-DESKS";
  var KEY = "clarity_rp_pillar_deep_v1";
  var PILLARS = ["shahadah", "salah", "sawm", "zakat", "hajj"];
  var booting = false;

  function load() {
    try {
      var raw = w.localStorage && localStorage.getItem(KEY);
      if (raw) {
        var o = JSON.parse(raw);
        if (o && o.v === 1) return o;
      }
    } catch (e) {}
    return { v: 1, last: "shahadah", opened: {} };
  }
  function save(o) {
    try {
      if (w.localStorage) localStorage.setItem(KEY, JSON.stringify(o));
    } catch (e) {}
  }

  function open(name) {
    var root = d.getElementById("rp-pillar-deep");
    if (!root) return;
    name = name || "shahadah";
    if (PILLARS.indexOf(name) < 0) name = "shahadah";
    var st = load();
    st.last = name;
    st.opened[name] = (st.opened[name] || 0) + 1;
    save(st);

    root.querySelectorAll("[data-pd-desk]").forEach(function (c) {
      var on = c.getAttribute("data-pd-desk") === name;
      c.classList.toggle("is-open", on);
      c.setAttribute("aria-hidden", on ? "false" : "true");
      if (on) {
        c.removeAttribute("hidden");
        c.style.removeProperty("display");
      } else {
        c.setAttribute("hidden", "");
        c.style.display = "none";
      }
    });
    root.querySelectorAll(".pd-nav button[data-pd]").forEach(function (b) {
      var on = b.getAttribute("data-pd") === name;
      b.setAttribute("aria-selected", on ? "true" : "false");
      b.setAttribute("tabindex", on ? "0" : "-1");
      b.classList.toggle("is-on", on);
    });
    var el = d.getElementById("pd-status");
    if (el) el.textContent = "Desk · " + name + " · banked on device · educational only";
  }

  function wire() {
    var root = d.getElementById("rp-pillar-deep");
    if (!root) return false;

    root.setAttribute("data-section", "five-pillars-desks");
    root.setAttribute("data-section-num", "04");
    root.setAttribute("data-build-seal", "PILLARS-DESKS-FINAL-20261220");
    root.setAttribute("data-tab-owned", "reminder");
    root.setAttribute("data-shell-hands-off", "1");
    root.setAttribute("data-wire-live", "1");

    var nav = root.querySelector(".pd-nav");
    if (nav) {
      nav.setAttribute("role", "tablist");
      nav.setAttribute("aria-label", "Choose a pillar desk");
    }
    root.querySelectorAll(".pd-nav button[data-pd]").forEach(function (b) {
      b.setAttribute("role", "tab");
      b.setAttribute("type", "button");
    });
    root.querySelectorAll("[data-pd-desk]").forEach(function (c) {
      c.setAttribute("role", "tabpanel");
    });

    /* NAV ONLY — desk deed, FAQ details, ayah, links stay native */
    if (root.getAttribute("data-pd-delegate") !== "1") {
      root.setAttribute("data-pd-delegate", "1");
      root.addEventListener(
        "click",
        function (ev) {
          var t = ev.target;
          if (t && t.closest) {
            if (
              t.closest(
                ".pd-live, .pd-block, .pd-faq, .pd-ayah, .pd-hero-ar, .pd-hero-en, a[href], details, summary"
              )
            ) {
              return;
            }
          }
          var btn = t && t.closest ? t.closest("button[data-pd]") : null;
          if (!btn || !nav || !nav.contains(btn)) return;
          try {
            ev.preventDefault();
            if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
            else ev.stopPropagation();
          } catch (e0) {}
          open(btn.getAttribute("data-pd"));
        },
        true
      );
    }

    if (root.getAttribute("data-pd-content-quiet") !== "1") {
      root.setAttribute("data-pd-content-quiet", "1");
      root.querySelectorAll(".pd-live, .pd-faq, .pd-ayah").forEach(function (el) {
        el.addEventListener(
          "click",
          function (ev) {
            try {
              if (ev.stopPropagation) ev.stopPropagation();
            } catch (e1) {}
          },
          false
        );
      });
    }

    open(load().last || "shahadah");
    root.setAttribute("data-pd-wired", VER);
    return true;
  }

  function boot() {
    if (booting) return false;
    booting = true;
    try {
      return wire();
    } finally {
      setTimeout(function () {
        booting = false;
      }, 400);
    }
  }

  d.addEventListener("clarity:tab-mounted", function (ev) {
    var t = "";
    try {
      t = String((ev.detail && ev.detail.tab) || "").toLowerCase();
    } catch (e) {}
    if (t && t !== "reminder") return;
    setTimeout(boot, 110);
  });
  if (d.readyState === "loading")
    d.addEventListener("DOMContentLoaded", function () {
      setTimeout(boot, 50);
    });
  else setTimeout(boot, 50);

  w.ClarityPillarDeep = {
    open: open,
    wire: wire,
    boot: boot,
    section: "five-pillars-desks",
    seal: "PILLARS-DESKS-FINAL-20261220",
    pillars: PILLARS
  };
  w.clarityReminderPillarDeep = w.ClarityPillarDeep;
  w.__RP_PILLAR_DEEP__ = VER;
})(window, document);
