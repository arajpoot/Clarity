/*! Campus landing final controller.
 * One toggle for Write to Clarity · layout order · no force-open fight.
 * Educational only — not a fatwa.
 */
(function (w, d) {
  "use strict";
  if (w.__CU_LAND_FINAL__) return;
  w.__CU_LAND_FINAL__ = true;

  var FEEDBACK_TO = "feedback@clarity-dawah.fyi";

  function $(sel, root) { return (root || d).querySelector(sel); }

  function setOpen(body, toggle, open) {
    if (!body || !toggle) return;
    if (open) {
      body.removeAttribute("hidden");
      body.hidden = false;
      toggle.setAttribute("aria-expanded", "true");
      toggle.textContent = "Close";
    } else {
      body.setAttribute("hidden", "hidden");
      body.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "Open";
    }
  }

  function wireWrite() {
    var sec = d.getElementById("cu-write-clarity");
    if (!sec) return;
    if (sec.getAttribute("data-land-final-wired") === "1") return;
    sec.setAttribute("data-land-final-wired", "1");
    /* Prevent double-toggle from older handlers by capturing on button */
    var toggle = sec.querySelector(".cuw-toggle");
    var body = sec.querySelector("#cuw-body") || sec.querySelector(".cuw-body");
    if (toggle && body) {
      /* Start collapsed */
      setOpen(body, toggle, false);
      toggle.addEventListener(
        "click",
        function (e) {
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();
          var isOpen = toggle.getAttribute("aria-expanded") === "true";
          setOpen(body, toggle, !isOpen);
        },
        true
      );
    }
    /* Send / copy / mail fallbacks if v1 missing */
    var ta = sec.querySelector("#cuw-input");
    var count = sec.querySelector("#cuw-count");
    if (ta && count) {
      ta.addEventListener("input", function () {
        count.textContent = (ta.value || "").length + " / 2000";
      });
    }
    function draftType() {
      var a = sec.querySelector(".cuw-chip.active, .cuw-chip[aria-pressed='true']");
      return (a && a.getAttribute("data-cuw-type")) || "suggestion";
    }
    sec.querySelectorAll(".cuw-chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        sec.querySelectorAll(".cuw-chip").forEach(function (c) {
          c.classList.remove("active");
          c.setAttribute("aria-pressed", "false");
        });
        chip.classList.add("active");
        chip.setAttribute("aria-pressed", "true");
      });
    });
    var send = sec.querySelector("#cuw-send");
    var copy = sec.querySelector("#cuw-copy");
    var mail = sec.querySelector("#cuw-mail");
    var status = sec.querySelector("#cuw-status");
    function setStatus(m) { if (status) status.textContent = m || ""; }
    function bodyText() {
      var t = draftType();
      var msg = (ta && ta.value) || "";
      return "[Campus Write to Clarity · " + t + "]\n\n" + msg + "\n\n— sent from clarity-dawah.fyi/campus/ · educational only, not a fatwa";
    }
    if (send) {
      send.addEventListener("click", function (e) {
        e.preventDefault();
        var msg = (ta && ta.value) || "";
        if (!msg.trim()) {
          setStatus("Write a short note first.");
          return;
        }
        var sub = encodeURIComponent("Campus feedback · " + draftType());
        var bod = encodeURIComponent(bodyText());
        w.location.href = "mailto:" + FEEDBACK_TO + "?subject=" + sub + "&body=" + bod;
        setStatus("Opening mail app…");
      });
    }
    if (mail) {
      mail.addEventListener("click", function (e) {
        e.preventDefault();
        var sub = encodeURIComponent("Campus feedback · " + draftType());
        var bod = encodeURIComponent(bodyText());
        w.location.href = "mailto:" + FEEDBACK_TO + "?subject=" + sub + "&body=" + bod;
      });
    }
    if (copy) {
      copy.addEventListener("click", function (e) {
        e.preventDefault();
        var text = bodyText();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            setStatus("Copied.");
          }).catch(function () {
            setStatus("Copy failed — select and copy manually.");
          });
        } else {
          setStatus("Copy not available — select text manually.");
        }
      });
    }
  }

  function orderChrome() {
    var body = d.body;
    var banner = d.getElementById("cu-banner") || d.querySelector(".cu-banner");
    var roomNav = d.querySelector("nav.clarity-room-nav");
    var hero = d.querySelector(".cu-hero");
    var write = d.getElementById("cu-write-clarity");
    var footer =
      d.querySelector("footer") ||
      d.getElementById("cu-niyyah-footer") ||
      d.querySelector(".cu-footer");
    if (banner && roomNav && !banner.contains(roomNav)) {
      var actions = banner.querySelector(".cu-banner-actions");
      if (actions) banner.insertBefore(roomNav, actions);
      else banner.appendChild(roomNav);
    }
    if (banner && body.firstElementChild !== banner) {
      body.insertBefore(banner, body.firstElementChild);
    }
    if (hero && banner && hero.compareDocumentPosition(banner) & Node.DOCUMENT_POSITION_FOLLOWING) {
      /* hero should be after banner — if banner after hero, leave path */
    }
    if (write && footer && footer.parentNode) {
      footer.parentNode.insertBefore(write, footer);
    }
    /* path rail */
    var path = d.querySelector("[data-cu-path-rail], .cu-path-rail");
    if (!path && hero) {
      path = d.createElement("nav");
      path.className = "cu-path-rail";
      path.setAttribute("data-cu-path-rail", "1");
      path.setAttribute("aria-label", "Campus");
      path.innerHTML =
        '<a href="/campus/" aria-current="page">Map</a>' +
        '<a href="/campus/desk/">Desk</a>' +
        '<a href="/campus/lab/">Lab</a>' +
        '<a href="/campus/faculty/">Faculty</a>' +
        '<a href="/campus/journey/">Progress</a>' +
        '<a href="/campus/charter/">Charter</a>' +
        '<a href="/campus/library/">Library</a>';
      if (hero.parentNode) hero.parentNode.insertBefore(path, hero.nextSibling);
    }
  }

  function boot() {
    orderChrome();
    wireWrite();
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  w.addEventListener("load", function () {
    orderChrome();
    wireWrite();
  });
})(window, document);
