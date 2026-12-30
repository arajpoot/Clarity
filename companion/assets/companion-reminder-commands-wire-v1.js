/*! companion-reminder-commands-wire-v1.js · CMD-SELECT-SLEEK-HERO-GREEN-20261229
 * §02 Commands — select + prev/next/fetch hardened for shell mount
 * Educational only — not a fatwa · verify on Quran.com
 */
(function (w, d) {
  "use strict";
  /* allow upgrade past P2 seal */
  w.__CLARITY_CMD_WIRE__ = "CMD-SELECT-SLEEK-HERO-GREEN-20261229";

  var BANK = [{"s": 2, "a": 153, "ar": "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ ٱسْتَعِينُوا۟ بِٱلصَّبْرِ وَٱلصَّلَوٰةِ ۚ إِنَّ ٱللَّهَ مَعَ ٱلصَّٰبِرِينَ", "en": "O you who have believed, seek help through patience and prayer. Indeed, Allah is with the patient."}, {"s": 2, "a": 183, "ar": "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ كُتِبَ عَلَيْكُمُ ٱلصِّيَامُ كَمَا كُتِبَ عَلَى ٱلَّذِينَ مِن قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ", "en": "O you who have believed, fasting is prescribed for you as it was prescribed for those before you that you may become mindful of Allah."}, {"s": 2, "a": 208, "ar": "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ ٱدْخُلُوا۟ فِى ٱلسِّلْمِ كَآفَّةًۭ وَلَا تَتَّبِعُوا۟ خُطُوَٰتِ ٱلشَّيْطَٰنِ ۚ إِنَّهُۥ لَكُمْ عَدُوٌّۭ مُّبِينٌۭ", "en": "O you who have believed, enter into Islam completely and do not follow the footsteps of Satan. Indeed, he is to you a clear enemy."}, {"s": 2, "a": 254, "ar": "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوٓا۟ أَنفِقُوا۟ مِمَّا رَزَقْنَٰكُم مِّن قَبْلِ أَن يَأْتِىَ يَوْمٌۭ لَّا بَيْعٌۭ فِيهِ وَلَا خُلَّةٌۭ وَلَا شَفَٰعَةٌۭ ۗ وَٱلْكَٰفِرُونَ هُمُ ٱلظَّٰلِمُونَ", "en": "O you who have believed, spend from what We have provided for you before there comes a Day in which there is no exchange, nor friendship, nor intercession."}, {"s": 2, "a": 264, "ar": "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ لَا تُبْطِلُوا۟ صَدَقَٰتِكُم بِٱلْمَنِّ وَٱلْأَذَىٰ", "en": "O you who have believed, do not invalidate your charities with reminders of generosity or injury."}, {"s": 2, "a": 278, "ar": "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ ٱتَّقُوا۟ ٱللَّهَ وَذَرُوا۟ مَا بَقِىَ مِنَ ٱلرِّبَوٰٓا۟ إِن كُنتُم مُّؤْمِنِينَ", "en": "O you who have believed, fear Allah and give up what remains of interest, if you should be believers."}, {"s": 2, "a": 282, "ar": "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوٓا۟ إِذَا تَدَايَنتُم بِدَيْنٍ إِلَىٰٓ أَجَلٍۢ مُّسَمًّۭى فَٱكْتُبُوهُ", "en": "O you who have believed, when you contract a debt for a specified term, write it down."}, {"s": 3, "a": 102, "ar": "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ ٱتَّقُوا۟ ٱللَّهَ حَقَّ تُقَاتِهِۦ وَلَا تَمُوتُنَّ إِلَّا وَأَنتُم مُّسْلِمُونَ", "en": "O you who have believed, fear Allah as He should be feared and do not die except as Muslims."}, {"s": 3, "a": 130, "ar": "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ لَا تَأْكُلُوا۟ ٱلرِّبَوٰٓا۟ أَضْعَٰفًۭا مُّضَٰعَفَةًۭ ۖ وَٱتَّقُوا۟ ٱللَّهَ لَعَلَّكُمْ تُفْلِحُونَ", "en": "O you who have believed, do not consume interest, doubled and multiplied, but fear Allah that you may be successful."}, {"s": 3, "a": 200, "ar": "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ ٱصْبِرُوا۟ وَصَابِرُوا۟ وَرَابِطُوا۟ وَٱتَّقُوا۟ ٱللَّهَ لَعَلَّكُمْ تُفْلِحُونَ", "en": "O you who have believed, persevere and endure and remain stationed and fear Allah that you may be successful."}, {"s": 4, "a": 1, "ar": "يَٰٓأَيُّهَا ٱلنَّاسُ ٱتَّقُوا۟ رَبَّكُمُ ٱلَّذِى خَلَقَكُم مِّن نَّفْسٍۢ وَٰحِدَةٍۢ", "en": "O mankind, fear your Lord, who created you from one soul."}, {"s": 4, "a": 59, "ar": "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوٓا۟ أَطِيعُوا۟ ٱللَّهَ وَأَطِيعُوا۟ ٱلرَّسُولَ وَأُو۟لِى ٱلْأَمْرِ مِنكُمْ", "en": "O you who have believed, obey Allah and obey the Messenger and those in authority among you."}, {"s": 4, "a": 135, "ar": "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ كُونُوا۟ قَوَّٰمِينَ بِٱلْقِسْطِ شُهَدَآءَ لِلَّهِ", "en": "O you who have believed, be persistently standing firm in justice, witnesses for Allah."}, {"s": 5, "a": 1, "ar": "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوٓا۟ أَوْفُوا۟ بِٱلْعُقُودِ", "en": "O you who have believed, fulfill all contracts."}, {"s": 5, "a": 6, "ar": "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوٓا۟ إِذَا قُمْتُمْ إِلَى ٱلصَّلَوٰةِ فَٱغْسِلُوا۟ وُجُوهَكُمْ وَأَيْدِيَكُمْ إِلَى ٱلْمَرَافِقِ", "en": "O you who have believed, when you rise to pray, wash your faces and your hands up to the elbows…"}, {"s": 5, "a": 8, "ar": "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ كُونُوا۟ قَوَّٰمِينَ لِلَّهِ شُهَدَآءَ بِٱلْقِسْطِ", "en": "O you who have believed, be persistently standing firm for Allah, witnesses in justice."}, {"s": 5, "a": 35, "ar": "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ ٱتَّقُوا۟ ٱللَّهَ وَٱبْتَغُوٓا۟ إِلَيْهِ ٱلْوَسِيلَةَ وَجَٰهِدُوا۟ فِى سَبِيلِهِۦ لَعَلَّكُمْ تُفْلِحُونَ", "en": "O you who have believed, fear Allah and seek the means of nearness to Him and strive in His cause that you may succeed."}, {"s": 5, "a": 90, "ar": "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوٓا۟ إِنَّمَا ٱلْخَمْرُ وَٱلْمَيْسِرُ وَٱلْأَنصَابُ وَٱلْأَزْلَٰمُ رِجْسٌۭ مِّنْ عَمَلِ ٱلشَّيْطَٰنِ فَٱجْتَنِبُوهُ", "en": "O you who have believed, intoxicants, gambling, stone altars, and divining arrows are filth from the work of Satan, so avoid them."}, {"s": 8, "a": 24, "ar": "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ ٱسْتَجِيبُوا۟ لِلَّهِ وَلِلرَّسُولِ إِذَا دَعَاكُمْ لِمَا يُحْيِيكُمْ", "en": "O you who have believed, respond to Allah and to the Messenger when he calls you to that which gives you life."}, {"s": 9, "a": 119, "ar": "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ ٱتَّقُوا۟ ٱللَّهَ وَكُونُوا۟ مَعَ ٱلصَّٰدِقِينَ", "en": "O you who have believed, fear Allah and be with those who are truthful."}, {"s": 24, "a": 21, "ar": "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ لَا تَتَّبِعُوا۟ خُطُوَٰتِ ٱلشَّيْطَٰنِ", "en": "O you who have believed, do not follow the footsteps of Satan."}, {"s": 33, "a": 70, "ar": "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ ٱتَّقُوا۟ ٱللَّهَ وَقُولُوا۟ قَوْلًۭا سَدِيدًۭا", "en": "O you who have believed, fear Allah and speak words of appropriate justice."}, {"s": 49, "a": 1, "ar": "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ لَا تُقَدِّمُوا۟ بَيْنَ يَدَىِ ٱللَّهِ وَرَسُولِهِۦ ۖ وَٱتَّقُوا۟ ٱللَّهَ", "en": "O you who have believed, do not put yourselves before Allah and His Messenger, and fear Allah."}, {"s": 49, "a": 6, "ar": "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوٓا۟ إِن جَآءَكُمْ فَاسِقٌۢ بِنَبَإٍۢ فَتَبَيَّنُوٓا۟", "en": "O you who have believed, if there comes to you a disobedient one with information, investigate."}, {"s": 49, "a": 11, "ar": "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ لَا يَسْخَرْ قَوْمٌۭ مِّن قَوْمٍ", "en": "O you who have believed, let not a people ridicule another people."}, {"s": 49, "a": 12, "ar": "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ ٱجْتَنِبُوا۟ كَثِيرًۭا مِّنَ ٱلظَّنِّ", "en": "O you who have believed, avoid much assumption."}, {"s": 57, "a": 28, "ar": "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ ٱتَّقُوا۟ ٱللَّهَ وَءَامِنُوا۟ بِرَسُولِهِۦ", "en": "O you who have believed, fear Allah and believe in His Messenger."}, {"s": 61, "a": 2, "ar": "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ لِمَ تَقُولُونَ مَا لَا تَفْعَلُونَ", "en": "O you who have believed, why do you say what you do not do?"}, {"s": 61, "a": 10, "ar": "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ هَلْ أَدُلُّكُمْ عَلَىٰ تِجَٰرَةٍۢ تُنجِيكُم مِّنْ عَذَابٍ أَلِيمٍ", "en": "O you who have believed, shall I guide you to a transaction that will save you from a painful punishment?"}, {"s": 66, "a": 8, "ar": "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ تُوبُوٓا۟ إِلَى ٱللَّهِ تَوْبَةًۭ نَّصُوحًا", "en": "O you who have believed, repent to Allah with sincere repentance."}];
  var KEY = "clarity_rp_cmd_idx_v1";
  var idx = 0;
  try {
    var s = w.localStorage && w.localStorage.getItem(KEY);
    if (s != null) idx = Math.max(0, Math.min(BANK.length - 1, parseInt(s, 10) || 0));
  } catch (e) {}
  var bound = false;

  function $(id) {
    return d.getElementById(id) ||
      (d.querySelector && d.querySelector("#cs-mount #" + id)) ||
      null;
  }

  function save() {
    try { if (w.localStorage) w.localStorage.setItem(KEY, String(idx)); } catch (e) {}
  }

  function ensureSelect() {
    var lib = $("rp-cmd-lib");
    if (!lib) return null;
    var sel = $("rp-cmd-select");
    if (!sel) {
      lib.innerHTML = "";
      var lab = d.createElement("label");
      lab.className = "rp-cmd-label";
      lab.setAttribute("for", "rp-cmd-select");
      lab.textContent = "Choose āyah reference";
      sel = d.createElement("select");
      sel.id = "rp-cmd-select";
      sel.className = "rp-cmd-select";
      sel.setAttribute("aria-label", "Choose āyah reference");
      lib.appendChild(lab);
      lib.appendChild(sel);
    }
    if (sel.getAttribute("data-cmd-filled") !== "1" || sel.options.length < 2) {
      sel.innerHTML = "";
      var ph = d.createElement("option");
      ph.value = "";
      ph.textContent = "— Select āyah —";
      sel.appendChild(ph);
      for (var i = 0; i < BANK.length; i++) {
        var item = BANK[i];
        var o = d.createElement("option");
        o.value = String(i);
        var en = item.en || "";
        o.textContent = item.s + ":" + item.a + " — " + en.slice(0, 52) + (en.length > 52 ? "…" : "");
        sel.appendChild(o);
      }
      sel.setAttribute("data-cmd-filled", "1");
      if (sel.getAttribute("data-cmd-change") !== "1") {
        sel.setAttribute("data-cmd-change", "1");
        sel.addEventListener("change", function () {
          var v = sel.value;
          if (v === "") return;
          idx = parseInt(v, 10) || 0;
          paint(false);
        });
      }
    }
    return sel;
  }

  function paint(fromFetch) {
    if (!BANK.length) return;
    if (idx < 0 || idx >= BANK.length) idx = 0;
    var item = BANK[idx];
    var ar = $("rp-cmd-ar");
    var en = $("rp-cmd-en");
    var ref = $("rp-cmd-ref");
    var link = $("rp-cmd-link");
    var status = $("rp-cmd-status");
    var sel = ensureSelect();
    if (ar) {
      ar.textContent = item.ar || "";
      ar.setAttribute("lang", "ar");
      ar.setAttribute("dir", "rtl");
    }
    if (en) en.textContent = item.en || "";
    if (ref) {
      ref.innerHTML = "Qurʾān " + item.s + ":" + item.a +
        ' · educational only · <a href="https://quran.com/' + item.s + "/" + item.a +
        '" target="_blank" rel="noopener">verify on Quran.com</a>';
    }
    if (link) {
      link.href = "https://quran.com/" + item.s + "/" + item.a;
      link.textContent = "Quran.com";
    }
    if (sel && sel.options.length > 1) {
      try { sel.value = String(idx); } catch (e) {}
    }
    if (status) {
      status.textContent = fromFetch
        ? ("On-device / live · verify " + item.s + ":" + item.a + " on Quran.com")
        : ("Library " + (idx + 1) + " / " + BANK.length + " · educational only — not a fatwa");
    }
    save();
  }

  function next() { idx = (idx + 1) % BANK.length; paint(false); }
  function prev() { idx = (idx - 1 + BANK.length) % BANK.length; paint(false); }

  function fetchOnline() {
    var item = BANK[idx];
    var status = $("rp-cmd-status");
    if (status) status.textContent = "Fetching…";
    var url = "https://api.quran.com/api/v4/quran/verses/uthmani?verse_key=" + item.s + ":" + item.a;
    var ctrl = w.AbortController ? new AbortController() : null;
    var t = setTimeout(function () { try { if (ctrl) ctrl.abort(); } catch (e) {} }, 8000);
    fetch(url, { signal: ctrl && ctrl.signal, credentials: "omit" })
      .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
      .then(function (data) {
        clearTimeout(t);
        var v = data && data.verses && data.verses[0];
        var text = v && (v.text_uthmani || v.text_uthmani_simple);
        if (text && $("rp-cmd-ar")) {
          $("rp-cmd-ar").textContent = text;
          if (status) status.textContent = "Live uthmani · verify on Quran.com · educational only";
        } else paint(true);
      })
      .catch(function () {
        clearTimeout(t);
        paint(true);
        if (status) status.textContent = "Offline · on-device seed · open Quran.com";
      });
  }

  function onClick(e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var btn = t.closest("[data-rp]");
    if (!btn) return;
    var root = $("rp-commands");
    if (root && !root.contains(btn)) return;
    if (!root && !btn.closest("#rp-commands")) return;
    var act = btn.getAttribute("data-rp");
    if (act === "cmd-next") { e.preventDefault(); e.stopPropagation(); next(); }
    else if (act === "cmd-prev") { e.preventDefault(); e.stopPropagation(); prev(); }
    else if (act === "cmd-fetch") { e.preventDefault(); e.stopPropagation(); fetchOnline(); }
  }

  function boot() {
    if (!$("rp-cmd-ar") && !$("rp-commands")) return false;
    ensureSelect();
    paint(false);
    return true;
  }

  function schedule() {
    boot();
    [50, 150, 350, 700, 1500, 3000].forEach(function (ms) {
      setTimeout(boot, ms);
    });
  }

  if (!bound) {
    bound = true;
    d.addEventListener("click", onClick, true);
    d.addEventListener("clarity:tab-mounted", schedule);
    w.addEventListener("clarity:tab-mounted", schedule);
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", schedule);
  else schedule();

  var m = $("cs-mount") || d.querySelector("[data-cs-mount]");
  if (m && m.getAttribute("data-cmd-wire-mo2") !== "1") {
    m.setAttribute("data-cmd-wire-mo2", "1");
    try {
      var mo = new MutationObserver(function () {
        if ($("rp-cmd-ar") || $("rp-cmd-lib")) schedule();
      });
      mo.observe(m, { childList: true, subtree: true });
      setTimeout(function () { try { mo.disconnect(); } catch (e) {} }, 20000);
    } catch (e) {}
  }

  w.ClarityCommandsWire = {
    seal: "CMD-SELECT-SLEEK-HERO-GREEN-20261229",
    next: next,
    prev: prev,
    fetchOnline: fetchOnline,
    paint: paint,
    bankSize: BANK.length
  };
})(window, document);
