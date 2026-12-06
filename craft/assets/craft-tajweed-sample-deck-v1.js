/*! craft-tajweed-sample-deck-v1 · spoken alphabet & word deck · L0–L1
 * Makhārij groups · short words · natural Hear · Alafasy for sample āyāt
 * Educational only — not an ijāzah / fatwa · Craft/tajweed only
 */
(function (w, d) {
  "use strict";
  if (w.__CRAFT_TAJWEED_SAMPLE_DECK_V1__) return;
  w.__CRAFT_TAJWEED_SAMPLE_DECK_V1__ = true;

  /* Surprise: makhraj-ordered spoken path — tongue learns before long āyāt */
  var DECK = {
    L0: {
      title: "Orientation · first sounds",
      note: "Slow · clear · one letter at a time. Educational primer — not a substitute for a living teacher.",
      groups: [
        {
          id: "open",
          label: "Open letters",
          items: [
            { ar: "ا", en: "Alif", tip: "Open throat · no pressure." },
            { ar: "و", en: "Wāw", tip: "Lips round lightly." },
            { ar: "ي", en: "Yāʾ", tip: "Middle tongue raised." }
          ]
        },
        {
          id: "basmala-bits",
          label: "Basmala seeds",
          items: [
            { ar: "ب", en: "Bāʾ", tip: "Lips · light contact." },
            { ar: "س", en: "Sīn", tip: "Tip of tongue · soft whistle." },
            { ar: "م", en: "Mīm", tip: "Lips closed · nasal ready." },
            { ar: "الله", en: "Allāh", tip: "Lām tafkhīm after fatḥah/ḍammah context later." },
            { ar: "بسم", en: "Bism", tip: "Join bāʾ → sīn without rush." }
          ]
        }
      ]
    },
    L1: {
      title: "Makhārij · place of articulation",
      note: "Feel the exit point. Listen · repeat · then one word.",
      groups: [
        {
          id: "throat",
          label: "Ḥalq · throat",
          items: [
            { ar: "ء", en: "Hamzah", tip: "Bottom of throat · full stop." },
            { ar: "ه", en: "Hāʾ", tip: "Same region · flowing air." },
            { ar: "ع", en: "ʿAyn", tip: "Middle throat · engaged." },
            { ar: "ح", en: "Ḥāʾ", tip: "Middle throat · whispered friction." },
            { ar: "غ", en: "Ghayn", tip: "Top throat · gargle-like soft." },
            { ar: "خ", en: "Khāʾ", tip: "Top throat · airy." }
          ]
        },
        {
          id: "tongue",
          label: "Lisān · tongue",
          items: [
            { ar: "ق", en: "Qāf", tip: "Back tongue · deep." },
            { ar: "ك", en: "Kāf", tip: "Back tongue · lighter than qāf." },
            { ar: "ج", en: "Jīm", tip: "Middle tongue." },
            { ar: "ش", en: "Shīn", tip: "Middle tongue · spread." },
            { ar: "ي", en: "Yāʾ", tip: "Middle tongue · soft." },
            { ar: "ض", en: "Ḍād", tip: "Side of tongue · unique." },
            { ar: "ل", en: "Lām", tip: "Side/tip · clean." },
            { ar: "ن", en: "Nūn", tip: "Tip · ghunnah home." },
            { ar: "ر", en: "Rāʾ", tip: "Tip · trill control." },
            { ar: "ت", en: "Tāʾ", tip: "Tip to gums." },
            { ar: "د", en: "Dāl", tip: "Tip to gums · voiced." },
            { ar: "ط", en: "Ṭāʾ", tip: "Tip · heavier sister of tāʾ." },
            { ar: "س", en: "Sīn", tip: "Tip · soft sibilant." },
            { ar: "ز", en: "Zāy", tip: "Tip · voiced sibilant." },
            { ar: "ص", en: "Ṣād", tip: "Tip · heavier sīn." }
          ]
        },
        {
          id: "lips",
          label: "Shafatān · lips",
          items: [
            { ar: "ف", en: "Fāʾ", tip: "Lower lip + upper teeth." },
            { ar: "ب", en: "Bāʾ", tip: "Both lips." },
            { ar: "م", en: "Mīm", tip: "Both lips · nasal." },
            { ar: "و", en: "Wāw", tip: "Lips round." }
          ]
        },
        {
          id: "words",
          label: "Practice words",
          items: [
            { ar: "حق", en: "Ḥaqq", tip: "Ḥāʾ throat → qāf deep." },
            { ar: "خلق", en: "Khalaq", tip: "Khāʾ → lām → qāf." },
            { ar: "قلم", en: "Qalam", tip: "Qāf · lām · mīm." },
            { ar: "نور", en: "Nūr", tip: "Nūn ghunnah seed · wāw." },
            { ar: "صبر", en: "Ṣabr", tip: "Ṣād heavy · bāʾ · rāʾ." },
            { ar: "سلام", en: "Salām", tip: "Sīn light · lām · madd." }
          ]
        },
        {
          id: "ayah-seed",
          label: "Āyah seeds (reciter)",
          items: [
            { ar: "بِسْمِ ٱللَّهِ", en: "Basmala start", tip: "Unhurried · Alafasy model.", surah: 1, ayah: 1 },
            { ar: "ٱلْحَمْدُ لِلَّهِ", en: "Al-ḥamdu", tip: "Ḥāʾ middle throat.", surah: 1, ayah: 2 }
          ]
        }
      ]
    }
  };

  var state = { level: "L0", group: 0, item: 0 };

  function $(id) { return d.getElementById(id); }
  function status(msg) {
    var el = $("tj-deck-status") || $("tj-flow-status") || $("tj-bridge-status");
    if (el) el.textContent = msg || "";
  }

  function current() {
    var lvl = DECK[state.level] || DECK.L0;
    var g = lvl.groups[state.group] || lvl.groups[0];
    var it = (g && g.items[state.item]) || (g && g.items[0]) || { ar: "ا", en: "Alif", tip: "" };
    return { level: lvl, group: g, item: it };
  }

  function render() {
    var host = $("tj-sample-deck");
    if (!host) return;
    var cur = current();
    var lvl = DECK[state.level];
    var groupsHtml = (lvl.groups || []).map(function (g, gi) {
      return (
        '<button type="button" class="btn tj-deck-group' +
        (gi === state.group ? " active" : "") +
        '" data-deck-group="' +
        gi +
        '">' +
        g.label +
        "</button>"
      );
    }).join("");

    var items = (cur.group && cur.group.items) || [];
    var chips = items
      .map(function (it, ii) {
        return (
          '<button type="button" class="btn tj-deck-item' +
          (ii === state.item ? " primary active" : "") +
          '" data-deck-item="' +
          ii +
          '" title="' +
          (it.tip || it.en) +
          '"><span class="tj-deck-ar" dir="rtl">' +
          it.ar +
          '</span><span class="tj-deck-en">' +
          it.en +
          "</span></button>"
        );
      })
      .join("");

    var it = cur.item;
    host.innerHTML =
      '<div class="tj-deck-head">' +
      "<strong>" +
      (lvl.title || "Sample deck") +
      "</strong>" +
      '<p class="panel-note">' +
      (lvl.note || "") +
      "</p></div>" +
      '<div class="tj-deck-levels" role="group" aria-label="Curriculum phase">' +
      '<button type="button" class="btn' +
      (state.level === "L0" ? " primary" : "") +
      '" data-deck-level="L0">L0 · Orientation</button>' +
      '<button type="button" class="btn' +
      (state.level === "L1" ? " primary" : "") +
      '" data-deck-level="L1">L1 · Makhārij</button>' +
      "</div>" +
      '<div class="tj-deck-groups" role="group">' +
      groupsHtml +
      "</div>" +
      '<div class="tj-deck-stage" aria-live="polite">' +
      '<p class="tj-deck-focus" dir="rtl" lang="ar">' +
      it.ar +
      "</p>" +
      '<p class="panel-note"><strong>' +
      it.en +
      "</strong> — " +
      (it.tip || "") +
      "</p></div>" +
      '<div class="tj-deck-chips">' +
      chips +
      "</div>" +
      '<div class="tj-deck-actions">' +
      '<button type="button" class="btn primary" id="tj-deck-hear">▶ Hear</button>' +
      '<button type="button" class="btn" id="tj-deck-slow">▶ Slow</button>' +
      '<button type="button" class="btn" id="tj-deck-recite">📖 Reciter</button>' +
      '<button type="button" class="btn" id="tj-deck-next">Next →</button>' +
      '<button type="button" class="btn" id="tj-deck-stop">Stop</button>' +
      "</div>" +
      '<p class="panel-note" id="tj-deck-status" aria-live="polite">Deck ready · educational only</p>';

    host.querySelectorAll("[data-deck-level]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.level = b.getAttribute("data-deck-level");
        state.group = 0;
        state.item = 0;
        render();
        /* nudge curriculum UI if present */
        try {
          if (w.ClarityTajweedCurriculum && typeof w.ClarityTajweedCurriculum.focusLevel === "function") {
            w.ClarityTajweedCurriculum.focusLevel(state.level);
          }
        } catch (e) {}
      });
    });
    host.querySelectorAll("[data-deck-group]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.group = +b.getAttribute("data-deck-group") || 0;
        state.item = 0;
        render();
      });
    });
    host.querySelectorAll("[data-deck-item]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.item = +b.getAttribute("data-deck-item") || 0;
        render();
      });
    });

    var hear = $("tj-deck-hear");
    var slow = $("tj-deck-slow");
    var recite = $("tj-deck-recite");
    var next = $("tj-deck-next");
    var stop = $("tj-deck-stop");
    if (hear) hear.addEventListener("click", function () { hearCurrent(false); });
    if (slow) slow.addEventListener("click", function () { hearCurrent(true); });
    if (recite) recite.addEventListener("click", reciteCurrent);
    if (next) next.addEventListener("click", nextItem);
    if (stop) stop.addEventListener("click", function () {
      if (typeof w.calTjStopVoice === "function") w.calTjStopVoice();
      status("Stopped");
    });
  }

  function hearCurrent(slow) {
    var it = current().item;
    if (!it) return;
    if (it.surah && typeof w.calTjReciteAyah === "function") {
      status("Reciter · " + it.en + " · Alafasy · educational only");
      w.calTjReciteAyah(it.surah, it.ayah).then(function (ok) {
        if (!ok) fallbackSpeak(it.ar, slow);
      });
      return;
    }
    fallbackSpeak(it.ar, slow);
  }

  function fallbackSpeak(text, slow) {
    if (typeof w.calTjSpeakNatural === "function") {
      status((slow ? "Slow · " : "Hear · ") + text + " · natural Arabic");
      w.calTjSpeakNatural(text, { slow: !!slow });
      return;
    }
    if (!w.speechSynthesis) {
      status("Speech unavailable on this device");
      return;
    }
    try { w.speechSynthesis.cancel(); } catch (e) {}
    var u = new SpeechSynthesisUtterance(text);
    u.lang = "ar-SA";
    u.rate = slow ? 0.6 : 0.8;
    w.speechSynthesis.speak(u);
    status("Hear · " + text);
  }

  function reciteCurrent() {
    var it = current().item;
    if (it.surah && typeof w.calTjReciteAyah === "function") {
      status("Alafasy · " + it.surah + ":" + it.ayah + " · educational only");
      w.calTjReciteAyah(it.surah, it.ayah);
      return;
    }
    /* No ayah link — still offer natural word as practice */
    status("No verse link · natural voice for this chip");
    fallbackSpeak(it.ar, false);
  }

  function nextItem() {
    var lvl = DECK[state.level];
    var g = lvl.groups[state.group];
    if (!g) return;
    if (state.item + 1 < g.items.length) {
      state.item++;
    } else if (state.group + 1 < lvl.groups.length) {
      state.group++;
      state.item = 0;
    } else {
      state.group = 0;
      state.item = 0;
      status("Deck looped · educational only");
    }
    render();
  }

  function injectHost() {
    if ($("tj-sample-deck")) return;
    var root = $("tj-curriculum-root") || $("section-rules") || d.querySelector("main") || d.body;
    if (!root) return;
    var sec = d.createElement("section");
    sec.className = "tj-glass tj-sample-deck-wrap";
    sec.id = "tj-sample-deck-section";
    sec.setAttribute("aria-label", "Spoken sample deck");
    sec.innerHTML =
      "<h3>1b · Spoken sample deck</h3>" +
      '<p class="panel-note">Alphabet &amp; words for <strong>L0–L1</strong> — listen with natural Arabic tone; āyah seeds use Alafasy. Ties into the first curriculum phases.</p>' +
      '<div id="tj-sample-deck"></div>';
    root.appendChild(sec);
  }

  function boot() {
    injectHost();
    render();
    status("Sample deck · L0–L1 · educational only — not an ijāzah");
  }

  w.ClarityTajweedSampleDeck = {
    deck: DECK,
    setLevel: function (id) {
      if (DECK[id]) {
        state.level = id;
        state.group = 0;
        state.item = 0;
        render();
      }
    },
    hear: function () { hearCurrent(false); }
  };

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else setTimeout(boot, 80);
  w.addEventListener("load", function () { setTimeout(boot, 350); });
})(window, document);
