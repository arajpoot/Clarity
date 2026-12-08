/*! companion-notes-directory-v1 · Local masjid & halal directory (Notes only)
 * Sources: device GPS · IP approx (ipwho.is) · OpenStreetMap via Overpass mirrors
 * Educational only — not a fatwa · verify ḥalāl status with local knowledge
 */
(function (w, d) {
  "use strict";
  if (w.__COMPANION_NOTES_DIRECTORY_V1__) return;
  w.__COMPANION_NOTES_DIRECTORY_V1__ = "20261208DIR1";

  var RADIUS_M = 12000;
  var OVERPASS = [
    "https://overpass-api.de/api/interpreter",
    "https://lz4.overpass-api.de/api/interpreter",
    "https://overpass.kumi.systems/api/interpreter"
  ];

  function $(id) {
    return d.getElementById(id);
  }

  function haversine(lat1, lon1, lat2, lon2) {
    var R = 6371000;
    var toRad = Math.PI / 180;
    var dLat = (lat2 - lat1) * toRad;
    var dLon = (lon2 - lon1) * toRad;
    var a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * toRad) * Math.cos(lat2 * toRad) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function fmtKm(m) {
    if (m == null || isNaN(m)) return "";
    if (m < 1000) return Math.round(m) + " m";
    return (m / 1000).toFixed(1) + " km";
  }

  function status(msg, isErr) {
    var el = $("nd-status");
    if (!el) return;
    el.textContent = msg || "";
    el.style.color = isErr ? "#f0b4a0" : "rgba(232,220,180,.9)";
  }

  function setLocLabel(text) {
    var el = $("nd-loc-label");
    if (el) el.textContent = text || "Location unknown";
  }

  function mapsLink(lat, lon, name) {
    var q = encodeURIComponent((name || "place") + " @" + lat + "," + lon);
    return "https://www.openstreetmap.org/?mlat=" + lat + "&mlon=" + lon + "#map=17/" + lat + "/" + lon;
  }

  function googleMaps(lat, lon, name) {
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent((name || "") + " " + lat + "," + lon);
  }

  function cardHtml(item, kind) {
    var dist = item.dist != null ? '<span class="nd-dist">' + fmtKm(item.dist) + "</span>" : "";
    var addr = item.address ? '<p class="nd-addr">' + escapeHtml(item.address) + "</p>" : "";
    var phone = item.phone
      ? '<a class="nd-chip" href="tel:' + escapeHtml(item.phone) + '">' + escapeHtml(item.phone) + "</a>"
      : "";
    var web = item.website
      ? '<a class="nd-chip" href="' + escapeHtml(item.website) + '" target="_blank" rel="noopener noreferrer">Website</a>'
      : "";
    var tags = (item.tags || []).map(function (t) {
      return '<span class="nd-tag">' + escapeHtml(t) + "</span>";
    }).join("");
    return (
      '<article class="nd-card" data-kind="' +
      kind +
      '">' +
      '<div class="nd-card-top"><strong class="nd-name">' +
      escapeHtml(item.name || "Unnamed") +
      "</strong>" +
      dist +
      "</div>" +
      addr +
      '<div class="nd-meta">' +
      tags +
      "</div>" +
      '<div class="nd-actions">' +
      '<a class="nd-chip nd-primary" href="' +
      mapsLink(item.lat, item.lon, item.name) +
      '" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>' +
      '<a class="nd-chip" href="' +
      googleMaps(item.lat, item.lon, item.name) +
      '" target="_blank" rel="noopener noreferrer">Maps</a>' +
      phone +
      web +
      "</div></article>"
    );
  }

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderList(id, items, kind, emptyMsg) {
    var el = $(id);
    if (!el) return;
    if (!items || !items.length) {
      el.innerHTML = '<p class="nd-empty">' + escapeHtml(emptyMsg) + "</p>";
      return;
    }
    el.innerHTML = items.map(function (it) {
      return cardHtml(it, kind);
    }).join("");
  }

  function tagsOf(el) {
    return el.tags || {};
  }

  function nameOf(t) {
    return t.name || t["name:en"] || t["name:ar"] || t.brand || "Unnamed place";
  }

  function addressOf(t) {
    var parts = [t["addr:housenumber"], t["addr:street"], t["addr:city"], t["addr:postcode"]];
    return parts.filter(Boolean).join(", ");
  }

  function normalizeElements(elements, lat0, lon0) {
    var out = [];
    (elements || []).forEach(function (el) {
      var lat = el.lat != null ? el.lat : el.center && el.center.lat;
      var lon = el.lon != null ? el.lon : el.center && el.center.lon;
      if (lat == null || lon == null) return;
      var t = tagsOf(el);
      var dist = haversine(lat0, lon0, lat, lon);
      var labels = [];
      if (t.cuisine) labels.push(String(t.cuisine).split(";")[0]);
      if (t.diet && String(t.diet).indexOf("halal") >= 0) labels.push("diet:halal");
      if (t.halal) labels.push("halal:" + t.halal);
      if (t.shop) labels.push(t.shop);
      if (t.takeaway) labels.push("takeaway");
      if (t.delivery) labels.push("delivery");
      out.push({
        name: nameOf(t),
        lat: lat,
        lon: lon,
        dist: dist,
        address: addressOf(t),
        phone: t.phone || t["contact:phone"] || "",
        website: t.website || t["contact:website"] || "",
        tags: labels
      });
    });
    out.sort(function (a, b) {
      return a.dist - b.dist;
    });
    return out;
  }

  function overpassQuery(lat, lon) {
    var r = RADIUS_M;
    return (
      "[out:json][timeout:28];(" +
      'node["amenity"="place_of_worship"]["religion"="muslim"](around:' + r + "," + lat + "," + lon + ");" +
      'way["amenity"="place_of_worship"]["religion"="muslim"](around:' + r + "," + lat + "," + lon + ");" +
      'node["building"="mosque"](around:' + r + "," + lat + "," + lon + ");" +
      'way["building"="mosque"](around:' + r + "," + lat + "," + lon + ");" +
      'node["shop"="supermarket"]["diet:halal"](around:' + r + "," + lat + "," + lon + ");" +
      'node["shop"="convenience"]["diet:halal"](around:' + r + "," + lat + "," + lon + ");" +
      'node["shop"~"^(greengrocer|butcher|convenience|supermarket)$"]["name"~"[Hh]alal",i](around:' + r + "," + lat + "," + lon + ");" +
      'node["amenity"~"^(restaurant|fast_food|cafe|food_court)$"]["diet:halal"](around:' + r + "," + lat + "," + lon + ");" +
      'node["amenity"~"^(restaurant|fast_food|cafe)$"]["cuisine"~"halal",i](around:' + r + "," + lat + "," + lon + ");" +
      'node["amenity"~"^(restaurant|fast_food)$"]["name"~"[Hh]alal",i](around:' + r + "," + lat + "," + lon + ");" +
      ");out center tags 40;"
    );
  }

  function fetchOverpass(lat, lon) {
    var body = "data=" + encodeURIComponent(overpassQuery(lat, lon));
    var i = 0;
    function tryNext() {
      if (i >= OVERPASS.length) return Promise.reject(new Error("Directory servers busy — try again shortly"));
      var url = OVERPASS[i++];
      return fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body
      }).then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      }).catch(function () {
        return tryNext();
      });
    }
    return tryNext();
  }

  function classify(items) {
    var masjid = [];
    var grocery = [];
    var food = [];
    items.forEach(function (it) {
      var blob = (it.name + " " + (it.tags || []).join(" ")).toLowerCase();
      if (/mosque|masjid|islamic centre|islamic center|musalla/.test(blob) || (it.tags || []).indexOf("mosque") >= 0) {
        masjid.push(it);
        return;
      }
      if (/supermarket|grocery|butcher|greengrocer|market|halal meat|foods?$/.test(blob) && !/restaurant|grill|pizza|burger|cafe/.test(blob)) {
        grocery.push(it);
        return;
      }
      food.push(it);
    });
    /* re-tag by original pass: simpler split using tags from second normalize */
    return { masjid: masjid, grocery: grocery, food: food };
  }

  function splitByQueryKind(rawElements, lat, lon) {
    var masjid = [];
    var grocery = [];
    var food = [];
    (rawElements || []).forEach(function (el) {
      var t = tagsOf(el);
      var lat2 = el.lat != null ? el.lat : el.center && el.center.lat;
      var lon2 = el.lon != null ? el.lon : el.center && el.center.lon;
      if (lat2 == null) return;
      var item = normalizeElements([el], lat, lon)[0];
      if (!item) return;
      if (t.building === "mosque" || (t.amenity === "place_of_worship" && t.religion === "muslim")) {
        masjid.push(item);
      } else if (t.shop) {
        grocery.push(item);
      } else {
        food.push(item);
      }
    });
    function dedupe(arr) {
      var seen = {};
      return arr.filter(function (x) {
        var k = (x.name + "|" + x.lat.toFixed(4) + "|" + x.lon.toFixed(4)).toLowerCase();
        if (seen[k]) return false;
        seen[k] = 1;
        return true;
      });
    }
    return {
      masjid: dedupe(masjid).slice(0, 12),
      grocery: dedupe(grocery).slice(0, 12),
      food: dedupe(food).slice(0, 16)
    };
  }

  function loadAt(lat, lon, sourceLabel) {
    setLocLabel(sourceLabel + " · " + lat.toFixed(4) + ", " + lon.toFixed(4));
    status("Searching OpenStreetMap within ~" + Math.round(RADIUS_M / 1000) + " km…");
    return fetchOverpass(lat, lon)
      .then(function (data) {
        var parts = splitByQueryKind(data.elements || [], lat, lon);
        renderList("nd-list-masjid", parts.masjid, "masjid", "No masjid tags found nearby in OSM. Try a wider city search on OpenStreetMap.");
        renderList("nd-list-grocery", parts.grocery, "grocery", "No ḥalāl-tagged groceries nearby in OSM. Community knowledge still matters.");
        renderList("nd-list-food", parts.food, "food", "No ḥalāl-tagged restaurants nearby in OSM. Verify certifications locally.");
        var n = parts.masjid.length + parts.grocery.length + parts.food.length;
        status(
          n
            ? "Found " + n + " places · OSM community data · always verify ḥalāl status"
            : "No tagged places in radius · try Use my location or another area"
        );
        try {
          sessionStorage.setItem(
            "clarity_notes_dir_v1",
            JSON.stringify({ lat: lat, lon: lon, at: Date.now(), parts: parts })
          );
        } catch (e) {}
      })
      .catch(function (err) {
        status(String(err && err.message ? err.message : err), true);
      });
  }

  function geoBrowser() {
    status("Requesting precise location…");
    if (!navigator.geolocation) {
      status("Geolocation unavailable — using IP estimate", true);
      return geoIp();
    }
    navigator.geolocation.getCurrentPosition(
      function (pos) {
        loadAt(pos.coords.latitude, pos.coords.longitude, "GPS");
      },
      function () {
        status("GPS denied — trying IP estimate…");
        geoIp();
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 }
    );
  }

  function geoIp() {
    status("Estimating area from IP…");
    return fetch("https://ipwho.is/")
      .then(function (r) {
        return r.json();
      })
      .then(function (j) {
        if (!j || !j.success || j.latitude == null) throw new Error("IP location unavailable");
        var label = [j.city, j.region, j.country].filter(Boolean).join(", ");
        setLocLabel("IP · " + label);
        return loadAt(j.latitude, j.longitude, "IP · " + (j.city || "area"));
      })
      .catch(function (err) {
        status("Could not locate device: " + (err && err.message ? err.message : err), true);
      });
  }

  function bind() {
    var root = $("notes-local-directory");
    if (!root || root.__ndBound) return;
    root.__ndBound = true;
    var btnGps = $("nd-btn-gps");
    var btnIp = $("nd-btn-ip");
    var btnRefresh = $("nd-btn-refresh");
    if (btnGps) btnGps.addEventListener("click", geoBrowser);
    if (btnIp) btnIp.addEventListener("click", geoIp);
    if (btnRefresh) btnRefresh.addEventListener("click", function () {
      try {
        var raw = sessionStorage.getItem("clarity_notes_dir_v1");
        if (raw) {
          var o = JSON.parse(raw);
          if (o.lat != null) return loadAt(o.lat, o.lon, "Refresh");
        }
      } catch (e) {}
      geoIp();
    });
    /* auto IP on first open of Notes */
    setTimeout(geoIp, 400);
  }

  function onMount(ev) {
    var tab = (ev && ev.detail && ev.detail.tab) || (d.body && d.body.getAttribute("data-active-tab")) || "";
    if (tab && tab !== "notes") return;
    bind();
  }

  d.addEventListener("clarity:tab-mounted", onMount);
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", function () { setTimeout(bind, 50); });
  else setTimeout(bind, 50);
})(window, document);
