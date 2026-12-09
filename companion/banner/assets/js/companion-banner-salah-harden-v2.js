/*! companion-banner-salah-harden-v2 · IP default · GPS stored until refresh · TZ-safe countdown */
(function (w, d) {
  "use strict";
  if (w.__CLARITY_BANNER_SALAH_V2__) return;
  w.__CLARITY_BANNER_SALAH_V2__ = "20261208BANNER1";

  var GPS_KEY = "clarity_banner_gps_v1";
  var CACHE_KEY = "clarity_banner_salah_cache_v1";
  var KEYS = ["Fajr", "Sunrise", "Dhuhr", "Asr", "Maghrib", "Isha"];
  var state = { times: null, tz: null, label: null, timer: null, lat: null, lon: null };

  function $(id) { return d.getElementById(id); }

  function fmtTime12(hm) {
    if (!hm) return "—";
    var p = String(hm).trim().split(/\s+/)[0].split(":");
    var h = parseInt(p[0], 10), m = parseInt(p[1], 10);
    if (isNaN(h) || isNaN(m)) return String(hm).slice(0, 5);
    var ap = h >= 12 ? "PM" : "AM";
    h = h % 12;
    if (h === 0) h = 12;
    return h + ":" + (m < 10 ? "0" + m : m) + " " + ap;
  }

  function parseHM(hm) {
    if (!hm) return null;
    var p = String(hm).trim().split(/\s+/)[0].split(":");
    var h = parseInt(p[0], 10), m = parseInt(p[1], 10);
    if (isNaN(h) || isNaN(m)) return null;
    return { h: h, m: m };
  }

  /** Minutes since local midnight in a given IANA timezone (fallback: device local). */
  function minsNowInTz(tz) {
    try {
      if (tz) {
        var parts = new Intl.DateTimeFormat("en-GB", {
          timeZone: tz,
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
          hourCycle: "h23"
        }).formatToParts(new Date());
        var map = {};
        parts.forEach(function (p) { map[p.type] = p.value; });
        var h = parseInt(map.hour, 10);
        var m = parseInt(map.minute, 10);
        if (map.hour === "24") h = 0;
        if (!isNaN(h) && !isNaN(m)) return h * 60 + m;
      }
    } catch (e) {}
    var n = new Date();
    return n.getHours() * 60 + n.getMinutes();
  }

  function setCityLabel(label) {
    var el = $("hijri-local-loc") || d.querySelector(".salah-city");
    if (el) el.textContent = label || "—";
  }

  function setSourceLine(msg) {
    /* Legal line lives only under center AV controls — never on salah plaque */
    var text = msg || "Schedule: Aladhan · ISNA (method 2) · educational only — not a fatwa";
    var s = $("salah-source");
    if (s) { s.textContent = ""; s.hidden = true; s.setAttribute("hidden", "hidden"); }
    var legal = $("banner-salah-legal");
    if (legal) legal.textContent = text;
  }

  function renderList(times) {
    var ul = $("salah-times-list");
    if (!ul || !times) return;
    ul.innerHTML = KEYS.map(function (k) {
      return '<li class="salah-row" data-prayer="' + k + '"><span class="salah-name">' + k +
        '</span><span class="salah-time">' + fmtTime12(times[k]) + "</span></li>";
    }).join("");
  }

  function computeNext(times, tz) {
    var nowM = minsNowInTz(tz);
    var i, hm, tm;
    for (i = 0; i < KEYS.length; i++) {
      if (KEYS[i] === "Sunrise") continue; /* optional: still show in list, skip as "next salah" */
      hm = parseHM(times[KEYS[i]]);
      if (!hm) continue;
      tm = hm.h * 60 + hm.m;
      if (tm > nowM + 0.5) {
        return { name: KEYS[i], mins: tm - nowM };
      }
    }
    hm = parseHM(times.Fajr);
    if (hm) {
      return { name: "Fajr", mins: (24 * 60 - nowM) + (hm.h * 60 + hm.m) };
    }
    return { name: "—", mins: null };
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
      var nm = (li.getAttribute("data-prayer") || (li.querySelector(".salah-name") || {}).textContent || "");
      if (nm === n.name) li.classList.add("is-next");
      else li.classList.remove("is-next");
    });
  }

  function saveGps(lat, lon) {
    try {
      localStorage.setItem(GPS_KEY, JSON.stringify({ lat: +lat, lon: +lon, at: Date.now() }));
    } catch (e) {}
  }
  function loadGps() {
    try {
      var o = JSON.parse(localStorage.getItem(GPS_KEY) || "null");
      if (o && isFinite(+o.lat) && isFinite(+o.lon)) return { lat: +o.lat, lon: +o.lon, at: o.at || 0 };
    } catch (e) {}
    return null;
  }
  function saveCache(payload) {
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(payload)); } catch (e) {}
  }
  function loadCache() {
    try { return JSON.parse(localStorage.getItem(CACHE_KEY) || "null"); } catch (e) { return null; }
  }

  function applyTimes(times, label, tz, lat, lon) {
    state.times = times;
    state.tz = tz || state.tz || null;
    state.label = label || state.label;
    if (lat != null) state.lat = +lat;
    if (lon != null) state.lon = +lon;
    renderList(times);
    setCityLabel(state.label);
    setSourceLine(
      "Aladhan · ISNA (method 2) · " + (label || "local") +
      (state.tz ? " · " + state.tz : "") + " · educational only — not a fatwa"
    );
    paintNext();
    if (state.timer) clearInterval(state.timer);
    state.timer = setInterval(paintNext, 20000);
    saveCache({
      times: times,
      label: state.label,
      tz: state.tz,
      lat: state.lat,
      lon: state.lon,
      at: Date.now()
    });
  }

  function fromAladhanJson(j, label, lat, lon) {
    var t = j && j.data && j.data.timings;
    if (!t) throw new Error("empty timings");
    var tz = (j.data.meta && j.data.meta.timezone) || null;
    applyTimes(t, label, tz, lat, lon);
    return t;
  }

  function fetchTimeout(url, ms) {
    var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = setTimeout(function () { try { ctrl && ctrl.abort(); } catch (e) {} }, ms || 12000);
    return fetch(url, { credentials: "omit", signal: ctrl && ctrl.signal })
      .then(function (r) { clearTimeout(timer); return r; }, function (e) { clearTimeout(timer); throw e; });
  }

  function fetchCoords(lat, lon, label) {
    var url = "https://api.aladhan.com/v1/timings?latitude=" + encodeURIComponent(lat) +
      "&longitude=" + encodeURIComponent(lon) + "&method=2";
    return fetchTimeout(url, 14000).then(function (r) {
      if (!r.ok) throw new Error("timings");
      return r.json();
    }).then(function (j) { return fromAladhanJson(j, label, lat, lon); });
  }

  function fetchCity(city, country, label) {
    var url = "https://api.aladhan.com/v1/timingsByCity?city=" + encodeURIComponent(city) +
      "&country=" + encodeURIComponent(country || "") + "&method=2";
    return fetchTimeout(url, 14000).then(function (r) {
      if (!r.ok) throw new Error("city");
      return r.json();
    }).then(function (j) { return fromAladhanJson(j, label || city); });
  }

  function ipLocate() {
    var endpoints = [
      function () {
        return fetchTimeout("https://ipwho.is/", 10000).then(function (r) { return r.json(); }).then(function (j) {
          if (!j || j.success === false || j.latitude == null) throw new Error("ipwho");
          var label = j.city || j.region || "IP area";
          if (j.city && j.region) label = j.city + ", " + j.region;
          return fetchCoords(j.latitude, j.longitude, "IP · " + label);
        });
      },
      function () {
        return fetchTimeout("https://get.geojs.io/v1/ip/geo.json", 10000).then(function (r) { return r.json(); }).then(function (j) {
          if (!j || j.latitude == null) throw new Error("geojs");
          var label = j.city || j.region || "IP area";
          return fetchCoords(+j.latitude, +j.longitude, "IP · " + label);
        });
      },
      function () {
        return fetchTimeout("https://ipapi.co/json/", 10000).then(function (r) { return r.json(); }).then(function (j) {
          if (!j || j.latitude == null) throw new Error("ipapi");
          var label = j.city || j.region || "IP area";
          return fetchCoords(+j.latitude, +j.longitude, "IP · " + label);
        });
      }
    ];
    var i = 0;
    function next() {
      if (i >= endpoints.length) return Promise.reject(new Error("ip-all-failed"));
      return endpoints[i++]().catch(function () { return next(); });
    }
    setCityLabel("Locating via IP…");
    return next();
  }

  function geoLocateFresh() {
    setCityLabel("Requesting GPS…");
    return new Promise(function (resolve, reject) {
      if (!navigator.geolocation) return reject(new Error("no geo"));
      navigator.geolocation.getCurrentPosition(
        function (pos) {
          var lat = pos.coords.latitude, lon = pos.coords.longitude;
          saveGps(lat, lon);
          fetchTimeout(
            "https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=" +
              lat + "&longitude=" + lon + "&localityLanguage=en",
            10000
          )
            .then(function (r) { return r.json(); })
            .then(function (j) {
              var name = (j && (j.city || j.locality || j.principalSubdivision)) || "Near you";
              return fetchCoords(lat, lon, "GPS · " + name);
            })
            .then(resolve)
            .catch(function () {
              return fetchCoords(lat, lon, "GPS · saved").then(resolve);
            });
        },
        function () { reject(new Error("gps-denied")); },
        { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 }
      );
    });
  }

  function loadFromCache() {
    var c = loadCache();
    if (c && c.times) {
      applyTimes(c.times, (c.label || "Cached") + " · bank", c.tz, c.lat, c.lon);
      return true;
    }
    return false;
  }

  /** Boot: saved GPS → IP → city → cache → offline */
  function load(preferGpsRefresh) {
    setCityLabel("Locating…");
    var countEl = $("np-count");
    if (countEl) countEl.textContent = "…";

    var chain;
    if (preferGpsRefresh) {
      chain = geoLocateFresh().catch(function () { return ipLocate(); });
    } else {
      var g = loadGps();
      if (g) {
        setCityLabel("Using saved GPS…");
        chain = fetchCoords(g.lat, g.lon, "GPS · saved").catch(function () { return ipLocate(); });
      } else {
        chain = ipLocate();
      }
    }

    return chain
      .catch(function () { return fetchCity("Edmonton", "Canada", "Edmonton"); })
      .catch(function () { return fetchCity("Makkah", "SA", "Makkah"); })
      .catch(function () {
        if (loadFromCache()) return;
        applyTimes({
          Fajr: "05:00", Sunrise: "06:20", Dhuhr: "12:20",
          Asr: "15:40", Maghrib: "18:00", Isha: "19:30"
        }, "Offline approx", null);
      });
  }

  function bind() {
    var btn = $("clarity-salah-loc-btn");
    if (btn && !btn.__salahV2) {
      btn.__salahV2 = true;
      btn.textContent = "Update location (GPS)";
      btn.title = "Refresh GPS fix and salah times. Saved until you tap again.";
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        load(true);
      });
    }
    /* Observe owner overwrites */
    var ul = $("salah-times-list");
    if (ul && w.MutationObserver && !ul.__salahObs) {
      ul.__salahObs = true;
      new MutationObserver(function () {
        if (state.times) paintNext();
      }).observe(ul, { childList: true, subtree: true });
    }
  }

  function boot() {
    bind();
    loadFromCache();
    load(false);
    setInterval(function () { load(false); }, 60 * 60 * 1000);
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot);
  else boot();

  
  /* Reclaim list if owner/other script overwrites with foreign city times */
  var AUTHORITY_LOCK = true;
  function reclaimIfStolen() {
    if (!AUTHORITY_LOCK || !state.times || !state.label) return;
    var ul = $("salah-times-list");
    if (!ul) return;
    var first = ul.querySelector(".salah-time");
    if (!first) return;
    var shown = (first.textContent || "").trim();
    var expect = fmtTime12(state.times.Fajr);
    /* If Fajr display diverges from our authority times, re-apply */
    if (shown && expect && shown !== expect && shown !== "…" && shown !== "—") {
      renderList(state.times);
      setCityLabel(state.label);
      paintNext();
      setSourceLine("Aladhan · ISNA · " + state.label + " · locked · educational only — not a fatwa");
    }
  }
  setInterval(reclaimIfStolen, 1500);

  w.ClarityBannerSalahV2 = { reload: load, paintNext: paintNext, state: state };
})(window, document);
