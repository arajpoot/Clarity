/*! amana-unlock-layout-h12 · banner top · tutorial · practice · disclaimers bottom · full width
 * Educational only — not a fatwa
 */
(function (w) {
  "use strict";
  if (w.__AMANA_UNLOCK_LAYOUT_H12__) return;
  w.__AMANA_UNLOCK_LAYOUT_H12__ = true;
  if (!/\/amana\/unlock\/?/.test(location.pathname || "")) return;

  function qs(s, r) { return (r || document).querySelector(s); }
  function qsa(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  function ensureStack() {
    var stack = document.getElementById("amana-h12-stack");
    if (stack) return stack;
    stack = document.createElement("div");
    stack.id = "amana-h12-stack";
    stack.setAttribute("data-gov-section", "AMANA-H12-STACK");
    var nav = qs("nav.clarity-room-nav") || qs(".clarity-room-nav");
    var body = document.body;
    if (nav && nav.parentNode) {
      if (nav.nextSibling) nav.parentNode.insertBefore(stack, nav.nextSibling);
      else nav.parentNode.appendChild(stack);
    } else {
      body.insertBefore(stack, body.firstChild);
    }
    return stack;
  }

  function findHero() {
    return (
      qs("#amana-unlock-hero") ||
      qs(".amana-unlock-hero") ||
      qs(".bayt-hero") ||
      qsa("section, header, div").find(function (el) {
        var t = (el.textContent || "");
        return /BAYT AL-AMĀNAH|Amānah Vault/i.test(t) && /Qur.?ān 4:58/i.test(t) && el.children.length > 2;
      })
    );
  }

  function findF3() {
    return (
      document.getElementById("amana-unlock-tutorial-f3") ||
      document.getElementById("amana-f3-tutorial") ||
      qsa("section, div").find(function (el) {
        return /How unlock works/i.test(el.textContent || "") && /Good practice/i.test(el.textContent || "");
      })
    );
  }

  function buildTutorial() {
    var el = document.getElementById("amana-h12-tutorial");
    if (el) return el;
    el = document.createElement("section");
    el.id = "amana-h12-tutorial";
    el.setAttribute("data-gov-section", "AMANA-H12-TUTORIAL");
    el.innerHTML =
      "<h2>Unlock page · feature tour</h2>" +
      '<p style="margin:0;font-size:.84rem;color:#c5d0c9;line-height:1.45">Your passphrase stays on this device. Clarity does not receive it. Educational only — <strong>not a fatwa</strong>.</p>' +
      "<ul>" +
      "<li><strong>Passphrase gate</strong> — create vault, open existing vault, or reset local marker (type RESET VAULT).</li>" +
      "<li><strong>Root of trust</strong> — passphrase is recovery; optional device unlock is daily convenience only.</li>" +
      "<li><strong>Device unlock</strong> — enroll fingerprint / face / platform PIN after a vault exists (WebAuthn).</li>" +
      "<li><strong>Shared-device mode</strong> — turns biometrics off, shortens idle lock, locks on tab hide.</li>" +
      "<li><strong>Hint email</strong> — saved only on this device; “Mail myself a reminder” opens your own mail app (no passphrase in the message).</li>" +
      "<li><strong>Session lock</strong> — idle auto-lock; lock when you leave a shared phone.</li>" +
      "<li><strong>Chambers after unlock</strong> — Dayn, Heirs, Tree, Farāʾiḍ, Wasiyyah, Notes.</li>" +
      "<li><strong>Export / backup tools</strong> — use only when you understand on-device limits; not a bank or court filing.</li>" +
      "</ul>";
    return el;
  }

  function buildPractice() {
    var el = document.getElementById("amana-h12-practice");
    if (el) return el;
    el = document.createElement("section");
    el.id = "amana-h12-practice";
    el.setAttribute("data-gov-section", "AMANA-H12-PRACTICE");
    el.innerHTML =
      "<h2>Good practice</h2>" +
      '<div class="prac-body">' +
      "<p style=\"margin:0 0 .5rem\">Open guidance for a calmer gate:</p>" +
      "<ul style=\"margin:0;padding-left:1.2rem\">" +
      "<li>Use a passphrase only you know; prefer 12+ characters; do not reuse email or banking passwords.</li>" +
      "<li>Write recovery offline if you must — paper you control — Clarity cannot reset a lost passphrase.</li>" +
      "<li>On a shared device, enable <em>shared-device mode</em> and lock the session before you hand the phone over.</li>" +
      "<li>Enroll device unlock only after the passphrase vault exists; remove it if others use this browser profile.</li>" +
      "<li>Hint email is optional and local; the reminder mail never contains your passphrase.</li>" +
      "<li>Real estates, wills, and farāʾiḍ outcomes need a qualified local scholar and, where needed, counsel.</li>" +
      "</ul></div>";
    return el;
  }

  function isDisclaimerLike(el) {
    if (!el || el.closest && el.closest("#amana-h12-stack")) return false;
    if (el.closest && el.closest("nav")) return false;
    var t = (el.textContent || "").replace(/\s+/g, " ").trim();
    if (t.length < 40 || t.length > 1200) return false;
    if (/How unlock works|feature tour|Good practice|BAYT AL-AMĀNAH|Create a vault passphrase|Trust · device unlock/i.test(t) && t.length > 400)
      return false;
    return (
      (/Disclaimer/i.test(t) && /not a fatwa/i.test(t)) ||
      (/Educational literacy only/i.test(t) && /not a fatwa/i.test(t)) ||
      (/Amānah is on-device only/i.test(t)) ||
      (/Six doors · NurOS/i.test(t) && t.length < 200) ||
      (el.id && /disclaimer|strip|banner/i.test(el.id) && /fatwa/i.test(t))
    );
  }

  function moveDisclaimers(tray) {
    var candidates = qsa("section, div, p, aside, header").filter(function (el) {
      if (el.id === "amana-h12-disclaimer-tray" || el.closest("#amana-h12-disclaimer-tray")) return false;
      if (el.closest("#amana-h12-tutorial") || el.closest("#amana-h12-practice")) return false;
      if (el.closest("#amana-smart-unlock-shell") || el.closest("#amana-trust-h11")) return false;
      if (el.closest("#amana-vault-gate") || el.closest(".amana-vault-gate")) return false;
      if (findHero() && (el === findHero() || (findHero().contains && findHero().contains(el)))) return false;
      return isDisclaimerLike(el);
    });
    // outermost only
    candidates = candidates.filter(function (el) {
      return !candidates.some(function (o) { return o !== el && o.contains(el); });
    });
    candidates.forEach(function (el) {
      try {
        var card = document.createElement("div");
        card.className = "h12-strip";
        card.innerHTML = el.innerHTML;
        tray.appendChild(card);
        el.classList.add("amana-h12-hidden");
        el.setAttribute("aria-hidden", "true");
      } catch (e) {}
    });
    // dedupe tray cards
    var seen = {};
    qsa("#amana-h12-disclaimer-tray .h12-strip").forEach(function (c) {
      var k = (c.textContent || "").replace(/\s+/g, " ").trim().slice(0, 90);
      if (seen[k]) try { c.remove(); } catch (e2) {}
      else seen[k] = true;
    });
  }

  function reorder() {
    var stack = ensureStack();
    var nav = qs("nav.clarity-room-nav") || qs(".clarity-room-nav");
    var hero = findHero();
    var f3 = findF3();
    var tutorial = buildTutorial();
    var practice = buildPractice();
    var smart = document.getElementById("amana-smart-unlock-shell");
    var trust = document.getElementById("amana-trust-h11");
    var gate = document.getElementById("amana-vault-gate") || qs(".amana-vault-gate");
    var panel = document.getElementById("amana-passphrase-panel");
    var seal = document.getElementById("amana-h8-seal-ribbon") || document.getElementById("amana-f8-seal-ribbon");

    // Order inside stack:
    // seal (optional) · hero · tutorial · practice · smart · trust · gate/legacy · disclaimer tray
    var tray = document.getElementById("amana-h12-disclaimer-tray");
    if (!tray) {
      tray = document.createElement("div");
      tray.id = "amana-h12-disclaimer-tray";
      tray.setAttribute("data-gov-section", "AMANA-H12-DISCLAIMERS");
    }

    var order = [];
    if (seal) order.push(seal);
    if (hero) order.push(hero);
    order.push(tutorial);
    order.push(practice);
    if (smart) order.push(smart);
    if (trust) order.push(trust);
    if (panel && panel !== gate) order.push(panel);
    else if (gate) order.push(gate);
    order.push(tray);

    order.forEach(function (el) {
      try { stack.appendChild(el); } catch (e) {}
    });

    // Hide old F3 block content if separate (replaced by enriched tutorial)
    if (f3 && f3.id !== "amana-h12-tutorial") {
      f3.classList.add("amana-h12-hidden");
      f3.setAttribute("aria-hidden", "true");
    }

    moveDisclaimers(tray);

    // Ensure nav stays first in body
    if (nav && nav.parentNode === document.body) {
      document.body.insertBefore(nav, document.body.firstChild);
    }
    if (stack.parentNode && nav && nav.nextSibling !== stack) {
      try { nav.parentNode.insertBefore(stack, nav.nextSibling); } catch (e2) {}
    }
  }

  function boot() {
    reorder();
    setTimeout(reorder, 300);
    setTimeout(reorder, 900);
    setTimeout(reorder, 2000);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})(window);
