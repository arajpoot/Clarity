/*! companion-reminder-seerah-enrich-v1
 * Port Reality seerah depth into Reminder sections (moments + lecture embeds)
 * Educational only — not a fatwa · verify on Sunnah.com
 */
(function (w, d) {
  "use strict";
  function roomOk() {
    try {
      return ((w.location && w.location.pathname) || "").indexOf("/companion") === 0;
    } catch (e) {
      return false;
    }
  }
  if (!roomOk()) return;
  if (w.__COMPANION_REMINDER_SEERAH_V1__ === "20261204S1") return;
  w.__COMPANION_REMINDER_SEERAH_V1__ = "20261204S1";

  var KEY = "clarity_reminder_seerah_idx_v1";

  /* From live Reality seerahMoments — educational wording */
  var MOMENTS = [
    {
      title: "The Prophet’s Mercy with Children",
      event:
        "The Prophet ﷺ would shorten the prayer when he heard a child crying so that the mother would not be distressed. He carried his granddaughter Umāmah on his shoulder during prayer, putting her down when he prostrated and lifting her when he stood.",
      lesson:
        "True strength includes gentleness. Adjusting our plans out of mercy for the weak is part of following the Messenger ﷺ.",
      ref: "Ṣaḥīḥ Muslim · Ṣaḥīḥ al-Bukhārī — educational only"
    },
    {
      title: "Forgiving the People of Makkah",
      event:
        "After years of persecution, when the Prophet ﷺ entered Makkah as a victor, he said to those who had harmed him: “Go, for you are free.” He forgave even those who had killed his companions.",
      lesson:
        "When we gain the upper hand, the Prophetic example is mercy over revenge. Forgiveness at the moment of power is high character.",
      ref: "Sīrah literature (Ibn Hishām / Ibn Isḥāq themes) — verify · educational only"
    },
    {
      title: "Serving His Family",
      event:
        "ʿĀʾishah (RA) was asked what the Prophet ﷺ did in his house. She said he served his family, and when prayer time came he went out to pray. He mended clothes and helped with household work.",
      lesson:
        "Helping at home is Sunnah of the best of creation — not a loss of dignity.",
      ref: "Ṣaḥīḥ al-Bukhārī — educational only"
    },
    {
      title: "Visiting the Sick",
      event:
        "The Prophet ﷺ visited the sick, sat with them, made duʿāʾ, and reminded them of patience. He visited a Jewish servant who fell ill and invited him to Islam.",
      lesson:
        "A short visit or quiet duʿāʾ for the ill is living Sunnah.",
      ref: "Ṣaḥīḥ al-Bukhārī · Ṣaḥīḥ Muslim — educational only"
    },
    {
      title: "The Smile of the Prophet ﷺ",
      event:
        "Companions described him as one who smiled often. Jarīr (RA) said the Messenger of Allah never saw him except that he smiled.",
      lesson: "A genuine smile is charity when done for Allah’s sake.",
      ref: "Jāmiʿ at-Tirmidhī · Ṣaḥīḥ al-Bukhārī — educational only"
    },
    {
      title: "Standing for Justice Even Against His Own",
      event:
        "When intercession was sought for a high-status woman who stole, the Prophet ﷺ said that even if Fāṭimah bint Muḥammad stole, the ḥadd would be applied.",
      lesson:
        "Justice is not bent for family or status. Educational pointer — not a court ruling.",
      ref: "Ṣaḥīḥ al-Bukhārī · Ṣaḥīḥ Muslim — educational only"
    }
  ];

  /* Same lecture sources used on Reality */
  var LECTURES = [
    { value: "", label: "— Select to load —" },
    {
      value: "list:PLGlK3JqJXED8GhgIczDFEqEM0uFWfGN5X",
      label: "The Sealed Nectar — seerah lecture series"
    },
    {
      value: "list:PLQ02IYL5pmhH0KWBrGxxR-lCCwlTFIVbm",
      label: "Yaqeen · related seerah / Names themes"
    },
    {
      value: "video:s17YH8xrCS8",
      label: "Tajalliyāt-e-Nubuwwat — intro (Dr. Farhat Hashmi)"
    },
    {
      value: "list:PLQ02IYL5pmhHFl7j6wPcFTZmlQvRhsejp",
      label: "Additional seerah playlist (Reality stack)"
    }
  ];

  function idx() {
    try {
      var n = parseInt(localStorage.getItem(KEY) || "0", 10);
      if (isNaN(n) || n < 0) n = 0;
      return n % MOMENTS.length;
    } catch (e) {
      return 0;
    }
  }
  function save(i) {
    try {
      localStorage.setItem(KEY, String(((i % MOMENTS.length) + MOMENTS.length) % MOMENTS.length));
    } catch (e) {}
  }

  function ensureBlock() {
    var root = d.getElementById("rp-seerah-block");
    if (!root) return null;
    try {
      root.classList.add("seerah-rich");
    } catch (e) {}
    if (!d.getElementById("rp-seerah-moment")) {
      var host = d.createElement("div");
      host.id = "rp-seerah-moment-host";
      host.innerHTML =
        '<div class="seerah-stack" id="rp-seerah-stack">' +
        '<a href="https://sunnah.com" target="_blank" rel="noopener noreferrer">✦ Sunnah.com</a>' +
        '<a href="https://www.abuaminaelias.com/prophetic-biography/" target="_blank" rel="noopener noreferrer">✦ Prophetic biography notes</a>' +
        '<a href="https://islamqa.info/en/search?q=seerah" target="_blank" rel="noopener noreferrer">✦ IslamQA · Sīrah</a>' +
        "</div>" +
        '<div class="seerah-moment-card" id="rp-seerah-moment"></div>' +
        '<div class="rp-row" style="margin:.5rem 0">' +
        '<button type="button" class="rp-btn" id="rp-seerah-next-moment">Another moment →</button>' +
        "</div>" +
        '<p class="edu-chip" style="margin:.35rem 0 0">Educational only — not a fatwa · verify reports with Qurʾān &amp; Sunnah</p>';
      var lead = root.querySelector(".lead") || root.querySelector(".cs-plaque-head");
      if (lead && lead.parentNode) {
        if (lead.nextSibling) lead.parentNode.insertBefore(host, lead.nextSibling);
        else lead.parentNode.appendChild(host);
      } else root.appendChild(host);
      var btn = d.getElementById("rp-seerah-next-moment");
      if (btn && !btn.__seerahBound) {
        btn.__seerahBound = true;
        btn.addEventListener("click", function (ev) {
          try {
            ev.preventDefault();
          } catch (e0) {}
          paintMoment(idx() + 1);
        });
      }
    }
    return root;
  }

  function paintMoment(i) {
    if (!MOMENTS.length) return;
    i = ((i % MOMENTS.length) + MOMENTS.length) % MOMENTS.length;
    save(i);
    ensureBlock();
    var m = MOMENTS[i];
    var el = d.getElementById("rp-seerah-moment");
    if (!el) return;
    el.innerHTML =
      "<h3>" +
      m.title +
      "</h3>" +
      '<p class="seerah-event">' +
      m.event +
      "</p>" +
      '<p class="seerah-lesson"><strong>Lesson:</strong> ' +
      m.lesson +
      "</p>" +
      '<p class="seerah-ref">' +
      m.ref +
      "</p>";
  }

  function ensureLecture() {
    var root = d.getElementById("rp-seerah-lecture");
    if (!root) return null;
    try {
      root.classList.add("seerah-rich");
    } catch (e) {}
    if (!d.getElementById("rp-seerah-media")) {
      var media = d.createElement("div");
      media.className = "seerah-media";
      media.id = "rp-seerah-media";
      var opts = LECTURES.map(function (L) {
        return '<option value="' + L.value + '">' + L.label + "</option>";
      }).join("");
      media.innerHTML =
        '<span class="asma-section-label" style="display:block;font-size:.68rem;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#c9a227;margin-bottom:.35rem">Study · lecture embeds</span>' +
        '<label for="rp-seerah-media-select">Choose a series (in-card · same sources as Reality · educational only)</label>' +
        '<select id="rp-seerah-media-select">' +
        opts +
        "</select>" +
        '<div class="seerah-media-frame" id="rp-seerah-media-frame" hidden></div>' +
        '<p class="seerah-media-note">Ported from Reality seerah stack · verify with Qurʾān &amp; Sunnah · educational only — not a fatwa.</p>';
      root.appendChild(media);
      var sel = d.getElementById("rp-seerah-media-select");
      if (sel && !sel.__seerahMediaBound) {
        sel.__seerahMediaBound = true;
        sel.addEventListener("change", function () {
          loadMedia(sel.value);
        });
      }
    }
    return root;
  }

  function loadMedia(val) {
    var frame = d.getElementById("rp-seerah-media-frame");
    if (!frame) return;
    val = String(val || "");
    if (!val) {
      frame.hidden = true;
      frame.innerHTML = "";
      return;
    }
    var srcUrl = "";
    if (val.indexOf("video:") === 0)
      srcUrl = "https://www.youtube-nocookie.com/embed/" + val.slice(6) + "?rel=0";
    else if (val.indexOf("list:") === 0)
      srcUrl =
        "https://www.youtube-nocookie.com/embed/videoseries?list=" + val.slice(5) + "&rel=0";
    else return;
    frame.hidden = false;
    frame.innerHTML =
      '<iframe title="Seerah lecture · educational only" src="' +
      srcUrl +
      '" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
  }

  function boot() {
    if (!d.getElementById("rp-seerah-block") && !d.getElementById("rp-seerah-lecture")) return false;
    ensureBlock();
    ensureLecture();
    paintMoment(idx());
    return true;
  }

  function schedule() {
    [0, 80, 200, 500, 1200, 2500].forEach(function (ms) {
      setTimeout(boot, ms);
    });
  }

  d.addEventListener("clarity:tab-mounted", function (ev) {
    var t = "";
    try {
      t = String((ev.detail && ev.detail.tab) || "");
    } catch (e) {}
    if (!t || t === "reminder") schedule();
  });

  function observe() {
    var mount = d.getElementById("cs-mount");
    if (!mount || typeof w.MutationObserver !== "function") return;
    var t = null;
    new w.MutationObserver(function () {
      if (t) clearTimeout(t);
      t = setTimeout(function () {
        if (d.getElementById("rp-seerah-block")) boot();
      }, 40);
    }).observe(mount, { childList: true, subtree: true });
  }

  if (d.readyState === "loading") {
    d.addEventListener("DOMContentLoaded", function () {
      observe();
      schedule();
    });
  } else {
    observe();
    schedule();
  }
  w.addEventListener("load", schedule);

  w.ClarityReminderSeerah = {
    version: "20261204S1",
    paintMoment: paintMoment,
    loadMedia: loadMedia,
    moments: MOMENTS
  };
})(window, document);
