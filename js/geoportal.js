// ============================================================
// Homagama Geoportal — map, filters, search, legend, measuring
// Data mirrors data/landmarks.geojson (kept inline so the demo
// works even when opened without a local server / before hosting).
// ============================================================

var LANDMARKS = [
  { name: "Homagama Junction", category: "landmark", description: "The town's central crossroads and commercial heart, marked by the Anagarika Dharmapala statue.", address: "High Level Road / Avissawella Road, Homagama", lat: 6.8433, lng: 80.0032 },
  { name: "Homagama Pradeshiya Sabha", category: "civic", description: "The local council office, established 1987, responsible for civic administration of the Homagama area.", address: "Homagama town centre", lat: 6.8440, lng: 80.0044 },
  { name: "Homagama Base Hospital", category: "health", description: "The main public healthcare facility serving the Homagama divisional secretariat area.", address: "Hospital Road, Homagama", lat: 6.8456, lng: 80.0009 },
  { name: "Homagama Railway Station", category: "transport", description: "Station on the Homagama rail line, located opposite the base hospital, connecting to Maradana and Avissawella.", address: "Station Road, Homagama", lat: 6.8461, lng: 80.0006 },
  { name: "Homagama Central College", category: "education", description: "A national school offering grades 6–13, on Court Road.", address: "Court Road, Homagama", lat: 6.8420, lng: 80.0055 },
  { name: "Homagama Maha Vidyalaya", category: "education", description: "A provincial school offering grades 1–11, on Athurugiriya Road.", address: "Athurugiriya Road, Homagama", lat: 6.8471, lng: 80.0091 },
  { name: "NSBM Green University", category: "education", description: "Sri Lanka's largest non-state degree-awarding institution, set on a green campus at Pitipana.", address: "Mahenwaththa, Pitipana, Homagama", lat: 6.8158, lng: 80.0392 },
  { name: "Sri Lanka Institute of Nanotechnology (SLINTEC)", category: "civic", description: "Nanoscience Park driving applied nanotechnology research and industry partnerships.", address: "Pitipana, Homagama", lat: 6.8175, lng: 80.0375 },
  { name: "Buddhist and Pali University of Sri Lanka", category: "education", description: "State university dedicated to Buddhist studies and the Pali language.", address: "Pitipana, Homagama", lat: 6.8143, lng: 80.0365 },
  { name: "Homagama Public Market", category: "civic", description: "Fish, produce and general goods market close to the town junction.", address: "Colombo–Batticaloa Highway, Homagama", lat: 6.8438, lng: 80.0038 },
  { name: "Anagarika Dharmapala Statue", category: "landmark", description: "Monument at Homagama Junction commemorating the Buddhist revivalist and nationalist leader.", address: "Homagama Junction", lat: 6.8431, lng: 80.0030 },
  { name: "Your local temple (edit me)", category: "religious", description: "Example entry — replace the name, description and coordinates with your neighbourhood viharaya, church, kovil or mosque.", address: "Add address", lat: 6.8410, lng: 80.0060 }
];

var CATS = {
  civic:      { label: "Civic & Government", color: "#2f6b5e" },
  health:     { label: "Health",              color: "#b5502d" },
  education:  { label: "Education",           color: "#c9a227" },
  transport:  { label: "Transport",           color: "#4a5148" },
  landmark:   { label: "Landmark",            color: "#1f3b2c" },
  religious:  { label: "Religious",           color: "#7a5b3a" }
};

var HOMAGAMA_CENTER = [6.8433, 80.0032];

document.addEventListener('DOMContentLoaded', function () {
  var mapEl = document.getElementById('map');
  if (!mapEl) return;

  document.getElementById('recordCount').textContent = LANDMARKS.length;

  var map = L.map('map', { scrollWheelZoom: true }).setView(HOMAGAMA_CENTER, 14);

  var streets = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);

  var satellite = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    maxZoom: 19,
    attribution: 'Tiles &copy; Esri — Source: Esri, Maxar, Earthstar Geographics'
  });

  L.control.layers({ "Streets": streets, "Satellite": satellite }, null, { position: 'topright' }).addTo(map);
  L.control.scale({ imperial: false, position: 'bottomleft' }).addTo(map);

  // ---- markers, grouped by category for filter toggling ----
  var layersByCategory = {};
  var markerByIndex = {};

  Object.keys(CATS).forEach(function (key) { layersByCategory[key] = L.layerGroup().addTo(map); });

  LANDMARKS.forEach(function (item, i) {
    var cat = CATS[item.category] || CATS.landmark;
    var marker = L.circleMarker([item.lat, item.lng], {
      radius: 8,
      color: '#fffdf7',
      weight: 2,
      fillColor: cat.color,
      fillOpacity: 0.95
    });

    var osmLink = 'https://www.openstreetmap.org/?mlat=' + item.lat + '&mlon=' + item.lng + '#map=18/' + item.lat + '/' + item.lng;
    marker.bindPopup(
      '<div class="gp-popup">' +
        '<span class="gp-popup-cat">' + cat.label + '</span>' +
        '<h4>' + item.name + '</h4>' +
        '<p>' + item.description + '</p>' +
        '<div class="gp-coords">' + item.lat.toFixed(5) + ', ' + item.lng.toFixed(5) + '</div>' +
        '<a href="' + osmLink + '" target="_blank" rel="noopener">View on OpenStreetMap →</a>' +
      '</div>'
    );

    marker.addTo(layersByCategory[item.category]);
    markerByIndex[i] = marker;
  });

  // ---- filter checkboxes ----
  var filtersEl = document.getElementById('gpFilters');
  var activeCats = {};
  Object.keys(CATS).forEach(function (key) { activeCats[key] = true; });

  Object.keys(CATS).forEach(function (key) {
    var cat = CATS[key];
    var label = document.createElement('label');
    label.className = 'gp-filter';
    label.innerHTML =
      '<input type="checkbox" checked data-cat="' + key + '">' +
      '<span class="gp-swatch" style="background:' + cat.color + '"></span>' +
      '<span>' + cat.label + '</span>';
    filtersEl.appendChild(label);
  });

  filtersEl.addEventListener('change', function (e) {
    var cb = e.target;
    if (cb.tagName !== 'INPUT') return;
    var key = cb.getAttribute('data-cat');
    activeCats[key] = cb.checked;
    if (cb.checked) { layersByCategory[key].addTo(map); } else { map.removeLayer(layersByCategory[key]); }
    renderList();
  });

  // ---- legend ----
  var legendEl = document.getElementById('gpLegend');
  Object.keys(CATS).forEach(function (key) {
    var cat = CATS[key];
    var span = document.createElement('div');
    span.className = 'gp-legend-item';
    span.innerHTML = '<span class="gp-swatch" style="background:' + cat.color + '"></span><span>' + cat.label + '</span>';
    legendEl.appendChild(span);
  });

  // ---- searchable list ----
  var listEl = document.getElementById('gpList');
  var searchEl = document.getElementById('gpSearch');

  function renderList() {
    var q = (searchEl.value || '').trim().toLowerCase();
    listEl.innerHTML = '';
    var shown = 0;

    LANDMARKS.forEach(function (item, i) {
      if (!activeCats[item.category]) return;
      var haystack = (item.name + ' ' + item.description + ' ' + item.address).toLowerCase();
      if (q && haystack.indexOf(q) === -1) return;

      shown++;
      var cat = CATS[item.category];
      var li = document.createElement('li');
      li.innerHTML =
        '<div class="gp-item-top">' +
          '<span class="gp-swatch" style="background:' + cat.color + '"></span>' +
          '<strong>' + item.name + '</strong>' +
        '</div>' +
        '<div class="gp-item-cat">' + cat.label + '</div>' +
        '<p class="gp-item-desc">' + item.description + '</p>';
      li.addEventListener('click', function () {
        map.flyTo([item.lat, item.lng], 17, { duration: 0.6 });
        markerByIndex[i].openPopup();
      });
      listEl.appendChild(li);
    });

    if (shown === 0) {
      var empty = document.createElement('li');
      empty.className = 'gp-empty';
      empty.textContent = 'No landmarks match your search or filters.';
      listEl.appendChild(empty);
    }
  }
  searchEl.addEventListener('input', renderList);
  renderList();

  // ---- reset view ----
  document.getElementById('btnResetView').addEventListener('click', function () {
    map.flyTo(HOMAGAMA_CENTER, 14, { duration: 0.6 });
  });

  // ---- simple two-click distance measuring tool ----
  var measuring = false;
  var measurePoints = [];
  var measureLine = null;
  var measureMarkers = [];
  var badge = document.getElementById('measureBadge');
  var btnMeasure = document.getElementById('btnMeasure');

  function clearMeasure() {
    measurePoints = [];
    if (measureLine) { map.removeLayer(measureLine); measureLine = null; }
    measureMarkers.forEach(function (m) { map.removeLayer(m); });
    measureMarkers = [];
  }

  btnMeasure.addEventListener('click', function () {
    measuring = !measuring;
    btnMeasure.textContent = measuring ? 'Cancel measuring' : 'Measure distance';
    badge.classList.toggle('show', measuring);
    badge.textContent = 'Click two points on the map…';
    clearMeasure();
    map.getContainer().style.cursor = measuring ? 'crosshair' : '';
  });

  map.on('click', function (e) {
    if (!measuring) return;

    if (measurePoints.length >= 2) clearMeasure();

    measurePoints.push(e.latlng);
    var dot = L.circleMarker(e.latlng, { radius: 5, color: '#c9a227', weight: 2, fillColor: '#1a1f1b', fillOpacity: 1 }).addTo(map);
    measureMarkers.push(dot);

    if (measurePoints.length === 2) {
      measureLine = L.polyline(measurePoints, { color: '#c9a227', weight: 3, dashArray: '6,6' }).addTo(map);
      var meters = measurePoints[0].distanceTo(measurePoints[1]);
      var text = meters >= 1000 ? (meters / 1000).toFixed(2) + ' km' : Math.round(meters) + ' m';
      badge.textContent = 'Distance: ' + text + ' — click again to start a new measurement';
    } else {
      badge.textContent = 'Click a second point…';
    }
  });
});
