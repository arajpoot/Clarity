/*! companion-banner-salah-harden-v1 · HK7 · IP + TZ next countdown · educational only */
(function (w, d) {
  "use strict";
  if (w.__COMPANION_BANNER_SALAH_HK7__) return;
  w.__COMPANION_BANNER_SALAH_HK7__ = true;

  var KEYS = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];
  var state = { times: null, tz: null, label: null, timer: null };

  function $(id) { return d.getElementById(id); }

  function parseHM(t) {
    if (!t) return null;
    var p = String(t).split(" ")[0].split(":");
    var h = parseInt(p[0], 10), m = parseInt(p[1], 10);
    if (isNaN(h) || isNaN(m)) return null;
    return { h: h, m: m };
  }

  function fmtTime12(t) {
    var hm = parseHM(t);
    if (!hm) return "—";
    var h = hm.h, m = hm.m;
    var ap = h >= 12 ? "PM" : "AM";
    h = h % 12; if (h === 0) h = 12;
    return h + ":" + String(m).padStart(2, "0") + " " + ap;
  }

  /** Minutes from midnight in a given IANA timezone */
  function minsNowInTz(tz) {
    try {
      var parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: tz || undefined,
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        hourCycle: "h23"
      }).formatToParts(new Date());
      var h = 0, m = 0;
      parts.forEach(function (p) {
        if (p.type === "hour") h = parseInt(p.value, 10);
        if (p.type === "minute") m = parseInt(p.value, 10);
      });
      if (h === 24) h = 0;
      return h * 60 + m;
    } catch (e) {
      var n = new Date();
      return n.getHours() * 60 + n.getMinutes();
    }
  }

  function setCityLabel(label) {
    if (!label) return;
    var el = $("hijri-local-loc") || d.querySelector(".salah-city");
    if (el) el.textContent = label;
  }

  function renderList(times) {
    var ul = $("salah-times-list");
    if (!ul || !times) return;
    var order = [
      ["Fajr", times.Fajr], ["Sunrise", times.Sunrise], ["Dhuhr", times.Dhuhr],
      ["Asr", times.Asr], ["Maghrib", times.Maghrib], ["Isha", times.Isha]
    ];
    ul.innerHTML = order.map(function (row) {
      return '<li class="salah-row"><span class="salah-name">' + row[0] +
        '</span><span class="salah-time">' + fmtTime12(row[1]) + "</span></li>";
    }).join("");
  }

  function computeNext(times, tz) {
    var nowM = minsNowInTz(tz);
    var nextName = null;
    var nextMins = null;
    var i, hm, tm, delta;
    for (i = 0; i < KEYS.length; i++) {
      hm = parseHM(times[KEYS[i]]);
      if (!hm) continue;
      tm = hm.h * 60 + hm.m;
      if (tm > nowM) {
        nextName = KEYS[i];
        nextMins = tm - nowM;
        break;
      }
    }
    /* After Isha → tomorrow Fajr */
    if (!nextName) {
      hm = parseHM(times.Fajr);
      if (hm) {
        nextName = "Fajr";
        nextMins = (24 * 60 - nowM) + (hm.h * 60 + hm.m);
      }
    }
    return { name: nextName || "—", mins: nextMins };
  }

  function fmtCountdown(mins) {
    if (mins == null || isNaN(mins)) return "—";
    mins = Math.max(0, Math.round(mins));
    var h = Math.floor(mins / 60);
    var m = mins % 60;
    if (h <= 0) return m + "m";
    return h + "h " + m + "m";
  }

  function paintNext() {
    if (!state.times) return;
    var n = computeNext(state.times, state.tz);
    var nameEl = $("np-name");
    var countEl = $("np-count");
    var strip = $("clarity-next-prayer");
    if (nameEl) nameEl.textContent = n.name;
    if (countEl) countEl.textContent = fmtCountdown(n.mins);
    if (strip) {
      strip.setAttribute("data-next", n.name || "");
      strip.setAttribute("aria-label", "Next prayer " + n.name + " in " + fmtCountdown(n.mins));
    }
    d.querySelectorAll("#salah-times-list .salah-row").forEach(function (li) {
      var nm = li.querySelector(".salah-name");
      if (nm && nm.textContent === n.name) li.classList.add("is-next");
      else li.classList.remove("is-next");
    });
  }

  function setSourceLine(msg) {
    var s = $("salah-source");
    if (s) s.textContent = msg || "Schedule: Aladhan · educational only — not a fatwa";
  }

  function applyTimes(times, label, tz) {
    state.times = times;
    state.tz = tz || state.tz || null;
    state.label = label || state.label;
    renderList(times);
    setSourceLine("Aladhan timings · method 2 (ISNA) · " + (label || "local") + (tz ? " · " + tz : "") + " · educational only");
    setCityLabel(state.label);
    paintNext();
    if (state.timer) clearInterval(state.timer);
    state.timer = setInterval(paintNext, 30000);
    try { paintNext(); } catch (e) {}
  }

  function fromAladhanJson(j, label) {
    var t = j && j.data && j.data.timings;
    if (!t) throw new Error("empty timings");
    var tz = (j.data.meta && j.data.meta.timezone) || null;
    applyTimes(t, label, tz);
    return t;
  }

  function fetchCoords(lat, lon, label) {
    var url = "https://api.aladhan.com/v1/timings?latitude=" + encodeURIComponent(lat) +
      "&longitude=" + encodeURIComponent(lon) + "&method=2";
    return fetch(url, { credentials: "omit" }).then(function (r) {
      if (!r.ok) throw new Error("timings");
      return r.json();
    }).then(function (j) { return fromAladhanJson(j, label); });
  }

  function fetchCity(city, country, label) {
    var url = "https://api.aladhan.com/v1/timingsByCity?city=" + encodeURIComponent(city) +
      "&country=" + encodeURIComponent(country || "") + "&method=2";
    return fetch(url, { credentials: "omit" }).then(function (r) {
      if (!r.ok) throw new Error("city");
      return r.json();
    }).then(function (j) { return fromAladhanJson(j, label || city); });
  }

  function ipLocate() {
    /* Primary: ipwho.is (HTTPS, no key). Fallback: ipapi.co */
    return fetch("https://ipwho.is/", { credentials: "omit" })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (!j || j.success === false || j.latitude == null) throw new Error("ipwho");
        var label = j.city || j.region || j.country || "IP location";
        if (j.city && j.country_code) label = j.city;
        return fetchCoords(j.latitude, j.longitude, label);
      })
      .catch(function () {
        return fetch("https://ipapi.co/json/", { credentials: "omit" })
          .then(function (r) { return r.json(); })
          .then(function (j) {
            if (!j || !j.latitude) throw new Error("ipapi");
            var label = j.city || j.region || "IP location";
            return fetchCoords(j.latitude, j.longitude, label);
          });
      });
  }

  function geoLocate() {
    return new Promise(function (resolve, reject) {
      if (!navigator.geolocation) return reject(new Error("no geo"));
      navigator.geolocation.getCurrentPosition(
        function (pos) {
          var lat = pos.coords.latitude, lon = pos.coords.longitude;
          fetch("https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=" +
            lat + "&longitude=" + lon + "&localityLanguage=en", { credentials: "omit" })
            .then(function (r) { return r.json(); })
            .then(function (j) {
              var name = (j && (j.city || j.locality || j.principalSubdivision)) || "Near you";
              return fetchCoords(lat, lon, name);
            })
            .then(resolve)
            .catch(function () { fetchCoords(lat, lon, "Near you").then(resolve).catch(reject); });
        },
        function () { reject(new Error("geo denied")); },
        { enableHighAccuracy: false, timeout: 7000, maximumAge: 300000 }
      );
    });
  }

  function load() {
    setCityLabel("Locating…");
    var st = $("np-count");
    if (st) st.textContent = "…";
    /* 1) GPS  2) IP  3) soft city  4) static offline */
    /* IP first (reliable without permission), then GPS refine, then city fallbacks */
    ipLocate()
      .catch(function () { return geoLocate(); })
      .catch(function () { return fetchCity("Edmonton", "Canada", "Edmonton"); })
      .catch(function () { return fetchCity("Makkah", "SA", "Makkah"); })
      .catch(function () {
        applyTimes({
          Fajr: "05:00", Sunrise: "06:20", Dhuhr: "12:20",
          Asr: "15:40", Maghrib: "18:00", Isha: "19:30"
        }, "Offline approx", null);
      });
  }

  function bindRefresh() {
    var btn = $("clarity-salah-loc-btn");
    if (btn && !btn.__hk7) {
      btn.__hk7 = true;
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        load();
      });
    }
  }

  /* Override owner markNext if present — keep strip authoritative */
  function patchOwner() {
    try {
      /* Re-run after owner renderSalah by observing list */
      var ul = $("salah-times-list");
      if (ul && w.MutationObserver) {
        new MutationObserver(function () {
          /* If owner painted times but strip empty, repaint from list */
          var nameEl = $("np-name");
          if (nameEl && (nameEl.textContent === "—" || nameEl.textContent === "") && state.times) {
            paintNext();
          }
        }).observe(ul, { childList: true, subtree: true });
      }
    } catch (e) {}
  }

  function boot() {
    bindRefresh();
    patchOwner();
    load();
    /* Refresh schedule hourly */
    setInterval(load, 60 * 60 * 1000);
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();

  w.ClarityBannerSalahHK7 = { reload: load, paintNext: paintNext, state: state };
})(window, document);
