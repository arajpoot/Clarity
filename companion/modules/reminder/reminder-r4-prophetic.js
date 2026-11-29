/*! reminder-r4-prophetic · merged ḥadīth + seerah spark · educational only — not a fatwa */
(function (w, d) {
  "use strict";
  if (w.__REMINDER_R4_PROPHETIC__) return;
  w.__REMINDER_R4_PROPHETIC__ = true;

  /* Bank: text, grade·collection·number, sunnah path, seerah note */
  var BANK = [
    {
      t: "The strong person is the one who controls himself when angry.",
      g: "Ṣaḥīḥ · Bukhārī 6114 · Muslim 2609 — verify on Sunnah.com",
      u: "https://sunnah.com/bukhari:6114",
      s: "He ﷺ defined strength as holding the self in anger — not overpowering others."
    },
    {
      t: "Paradise is surrounded by hardships and the Fire is surrounded by desires.",
      g: "Ṣaḥīḥ · Muslim 2822 — verify on Sunnah.com",
      u: "https://sunnah.com/muslim:2822",
      s: "The path he ﷺ walked preferred patience over appetite when they conflicted."
    },
    {
      t: "None of you truly believes until he loves for his brother what he loves for himself.",
      g: "Ṣaḥīḥ · Bukhārī 13 · Muslim 45 — verify on Sunnah.com",
      u: "https://sunnah.com/bukhari:13",
      s: "Brotherhood in his city was taught as shared good — not slogans alone."
    },
    {
      t: "The most beloved of deeds to Allah are those that are most consistent, even if small.",
      g: "Ṣaḥīḥ · Bukhārī 6465 · Muslim 783 — verify on Sunnah.com",
      u: "https://sunnah.com/bukhari:6465",
      s: "His household remembered steady worship more than rare bursts."
    },
    {
      t: "Whoever believes in Allah and the Last Day, let him speak good or remain silent.",
      g: "Ṣaḥīḥ · Bukhārī 6018 · Muslim 47 — verify on Sunnah.com",
      u: "https://sunnah.com/bukhari:6018",
      s: "He ﷺ guarded the tongue in the marketplace and the home."
    },
    {
      t: "A Muslim is the one from whose tongue and hand the Muslims are safe.",
      g: "Ṣaḥīḥ · Bukhārī 10 · Muslim 40 — verify on Sunnah.com",
      u: "https://sunnah.com/bukhari:10",
      s: "Safety of others was a mark of faith he ﷺ made practical."
    },
    {
      t: "The best of you are those who learn the Qur’an and teach it.",
      g: "Ṣaḥīḥ · Bukhārī 5027 — verify on Sunnah.com",
      u: "https://sunnah.com/bukhari:5027",
      s: "Teaching in his masjid was service — not performance."
    },
    {
      t: "Smiling at your brother is charity.",
      g: "Verify grade · Tirmidhī 1956 — Sunnah.com / teacher",
      u: "https://sunnah.com/tirmidhi:1956",
      s: "His face was described as cheerful; cheer was part of daʿwah manners."
    }
  ];

  var i = 0;
  function $(id) { return d.getElementById(id); }
  function daySeed() {
    var x = new Date();
    return x.getFullYear() * 372 + x.getMonth() * 31 + x.getDate();
  }

  function paint(idx) {
    i = ((idx % BANK.length) + BANK.length) % BANK.length;
    var b = BANK[i];
    if ($("prophetic-text")) $("prophetic-text").textContent = b.t;
    if ($("prophetic-src")) $("prophetic-src").textContent = b.g;
    if ($("prophetic-seerah")) $("prophetic-seerah").innerHTML = "<strong>Seerah note:</strong> " + b.s;
    if ($("prophetic-sunnah")) $("prophetic-sunnah").href = b.u;
    if ($("prophetic-kind")) $("prophetic-kind").textContent = "Ḥadīth + seerah note · educational only — not a fatwa";
    /* sync legacy hidden fields so older painters do not blank the UI */
    if ($("hadith-spark-text")) $("hadith-spark-text").textContent = b.t;
    if ($("hadith-spark-src")) $("hadith-spark-src").textContent = b.g;
    if ($("saying-text")) $("saying-text").textContent = b.t;
    if ($("saying-src")) $("saying-src").textContent = b.g;
  }

  function bind() {
    var btn = $("prophetic-another");
    if (btn && !btn._r4) {
      btn._r4 = true;
      btn.addEventListener("click", function () { paint(i + 1); });
    }
    /* neutralize duplicate legacy buttons if any remain elsewhere */
    ["hadith-another", "saying-another"].forEach(function (id) {
      var el = $(id);
      if (el && !el._r4) {
        el._r4 = true;
        el.addEventListener("click", function (ev) {
          ev.preventDefault();
          paint(i + 1);
        });
      }
    });
  }

  function boot() {
    if (!$("prophetic-text") && !$("hadith-spark-text")) return;
    bind();
    paint(daySeed() % BANK.length);
  }
  function onMount(ev) {
    var tab = "";
    try { tab = String((ev && ev.detail && ev.detail.tab) || "").toLowerCase(); } catch (e) {}
    if (tab && tab !== "reminder") return;
    setTimeout(boot, 40);
    setTimeout(boot, 400);
  }

  /* Prefer R4 over R12 hadith double-paint: wrap if present */
  function gateLegacy() {
    if (typeof w.paintHadith === "function" && !w.paintHadith.__r4) {
      /* no global paintHadith from R12 - it is scoped */
    }
  }

  d.addEventListener("clarity:tab-mounted", onMount);
  w.addEventListener("clarity:tab-mounted", onMount);
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();
  setTimeout(boot, 800);
})(window, document);
