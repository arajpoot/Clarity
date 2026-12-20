/*! companion-reminder-drawer-delegate.js · Reminder L2 extract · educational only — not a fatwa */
/*! Shell-safe drawer delegation · path desk + pillars + deep desks · GOV §V1 */
(function (w, d) {
  "use strict";
  if (w.__RP_DRAWER_DELEGATE__ === "1") return;
  w.__RP_DRAWER_DELEGATE__ = "1";

  function openPath(name) {
    var root = d.getElementById("rp-path-desk");
    if (!root) return;
    root.querySelectorAll("[data-pd-panel]").forEach(function (p) {
      var on = p.getAttribute("data-pd-panel") === name;
      p.classList.toggle("is-open", on);
      if (on) p.removeAttribute("hidden"); else p.setAttribute("hidden", "");
    });
    root.querySelectorAll("[data-pd]").forEach(function (b) {
      b.setAttribute("aria-selected", b.getAttribute("data-pd") === name ? "true" : "false");
    });
  }

  function openPillar(name) {
    var root = d.getElementById("rp-arkan-islam");
    if (!root) return;
    root.querySelectorAll(".pillar-card").forEach(function (card) {
      var on = card.getAttribute("data-pillar-section") === name;
      card.classList.toggle("is-open", on);
      if (on) card.removeAttribute("hidden"); else card.setAttribute("hidden", "");
    });
    root.querySelectorAll("[data-pillar]").forEach(function (b) {
      b.setAttribute("aria-selected", b.getAttribute("data-pillar") === name ? "true" : "false");
    });
  }

  function openDeep(name) {
    var root = d.getElementById("rp-pillar-deep");
    if (!root) return;
    root.querySelectorAll(".pd-desk").forEach(function (desk) {
      var on = (desk.getAttribute("data-pd-desk") || desk.id || "") === name ||
        (desk.id === "pd-" + name);
      desk.classList.toggle("is-open", on);
      if (on) desk.removeAttribute("hidden"); else desk.setAttribute("hidden", "");
    });
  }

  function onClick(ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    var pd = t.closest("[data-pd]");
    if (pd && pd.getAttribute("data-pd") && !pd.getAttribute("data-pd-panel")) {
      openPath(pd.getAttribute("data-pd"));
      return;
    }
    var pillar = t.closest("[data-pillar]");
    if (pillar && pillar.getAttribute("data-pillar")) {
      openPillar(pillar.getAttribute("data-pillar"));
      return;
    }
    var deep = t.closest("[data-pd-desk], [data-deep-desk]");
    if (deep) {
      openDeep(deep.getAttribute("data-pd-desk") || deep.getAttribute("data-deep-desk") || deep.id);
      return;
    }
  }

  function boot() {
    var root = d.getElementById("rp-root") || d.querySelector("article[data-cs-tab-body]") || d;
    if (root && !root.__drawerDel) {
      root.__drawerDel = true;
      root.addEventListener("click", onClick, false);
    }
    /* ensure one drawer open per group */
    var desk = d.getElementById("rp-path-desk");
    if (desk && !desk.querySelector(".pd-panel.is-open")) openPath("overview");
    var arkan = d.getElementById("rp-arkan-islam");
    if (arkan && !arkan.querySelector(".pillar-card.is-open")) openPillar("shahadah");
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  setTimeout(boot, 100);
  setTimeout(boot, 600);
  d.addEventListener("clarity:tab-mounted", function (ev) {
    var tab = (ev.detail && ev.detail.tab) || "";
    if (!tab || tab === "reminder") setTimeout(boot, 80);
  });
})(window, document);
