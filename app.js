// Prototipo de rediseño: galería de a 6 + mapa conectado.
(function () {
  var B = 'https://dondefestejar.com.ar/salones/';
  var groups = [
    { name: 'Los más elegidos', items: [
      { n: 'Salón Vonharv', loc: 'Gonnet', dir: 'Av. 19 entre 511 y 514', r: '', lat: -34.877, lon: -58.018, u: 'gonnet/salon-vonharv/' },
      { n: 'Naranjo eventos', loc: 'Lanús Oeste', dir: 'Ministro Brin 3497', r: '4,6 · 1840 reseñas', lat: -34.703, lon: -58.405, u: 'lanus/naranjo-eventos/' },
      { n: 'Mandala Multieventos', loc: 'Ranelagh', dir: 'Calle 133a N° 4194', r: '', lat: -34.795, lon: -58.205, u: 'ranelagh/mandala-multieventos/' },
      { n: 'Salón de Fiestas Tía Lola', loc: 'Remedios de Escalada', dir: 'Av. H. Yrigoyen 5250', r: '', lat: -34.725, lon: -58.395, u: 'remedios-de-escalada/salon-de-fiestas-tia-lola/' },
      { n: 'La Soñada Eventos', loc: 'Guernica', dir: 'Av. 21 N° 203', r: '', lat: -34.915, lon: -58.385, u: 'guernica/la-sonada-eventos/' },
      { n: 'Eventos La Paloma', loc: 'Berazategui', dir: 'Calle 9 esq. 146', r: '', lat: -34.765, lon: -58.205, u: 'berazategui/eventos-la-paloma/' } ] },
    { name: 'Quilmes', items: [
      { n: 'Magic Kingdom', loc: 'Quilmes', dir: 'Felipe Amoedo 1660', r: '4,4 · 890 reseñas', lat: -34.735, lon: -58.268, u: 'quilmes/magic-kingdom-un-mundo-de-fantasia/' },
      { n: 'Clahe Eventos Quilmes I', loc: 'Quilmes', dir: 'Av. La Plata 2370', r: '4,2 · 723 reseñas', lat: -34.745, lon: -58.275, u: 'quilmes/clahe-eventos-quilmes-i/' },
      { n: 'Salón Juana Felisa', loc: 'Quilmes', dir: 'Av. Lamadrid 754', r: '4,3 · 478 reseñas', lat: -34.712, lon: -58.258, u: 'quilmes/salon-juana-felisa/' },
      { n: 'Estilo Buenos Aires Eventos', loc: 'Quilmes', dir: 'Rodolfo López 1155', r: '4,6 · 423 reseñas', lat: -34.727, lon: -58.285, u: 'quilmes/estilo-buenos-aires-eventos/' },
      { n: 'Mundo Mágico', loc: 'Quilmes', dir: 'Av. H. Yrigoyen 269', r: '4,3 · 409 reseñas', lat: -34.722, lon: -58.250, u: 'quilmes/mundo-magico/' },
      { n: 'La Casa de los Quinotos', loc: 'Quilmes', dir: 'Av. La Plata 1361', r: '4,6 · 406 reseñas', lat: -34.733, lon: -58.258, u: 'quilmes/la-casa-de-los-quinotos/' } ] },
    { name: 'La Plata', items: [
      { n: 'Mozart Eventos', loc: 'La Plata', dir: 'Calle 35 N° 1537', r: '4,3 · 670 reseñas', lat: -34.905, lon: -57.972, u: 'la-plata/mozart-eventos/' },
      { n: 'Las Glicinas', loc: 'La Plata', dir: 'Calle 68 N° 634', r: '4,5 · 544 reseñas', lat: -34.927, lon: -57.946, u: 'la-plata/las-glicinas/' },
      { n: 'Roma Recepciones', loc: 'La Plata', dir: 'Calle 58 N° 713', r: '4,4 · 441 reseñas', lat: -34.920, lon: -57.948, u: 'la-plata/roma-recepciones-salon-premium/' },
      { n: 'Salón Colonial Lozano', loc: 'La Plata', dir: 'Calle 11 N° 676', r: '4,6 · 419 reseñas', lat: -34.912, lon: -57.957, u: 'la-plata/salon-colonial-lozano/' },
      { n: 'Picasso Eventos', loc: 'La Plata', dir: 'Av. 32 N° 1753', r: '4,8 · 362 reseñas', lat: -34.898, lon: -57.987, u: 'la-plata/picasso-eventos/' },
      { n: 'Bipper Multieventos', loc: 'La Plata', dir: 'Calle 12 esq. 41', r: '4,4 · 331 reseñas', lat: -34.907, lon: -57.960, u: 'la-plata/bipper-multieventos/' } ] }
  ];
  var tints = ['#fde2da', '#dbe8ec', '#e6e1f3', '#f3e6c9', '#dbe8ec', '#fde2da'];
  var icon = '<svg width="56" height="56" viewBox="0 0 56 56" fill="none" stroke="#12313f" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 14 Q28 30 50 14"/><path d="M12 18 l2 7 l4 -5"/><path d="M24 22 l2 7 l3 -6"/><path d="M36 21 l2 7 l3 -6"/><circle cx="20" cy="40" r="6"/><circle cx="36" cy="38" r="7"/><path d="M20 46 v6 M36 45 v7"/></svg>';
  var g = 0, a = 0, paused = false;
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var hasMap = typeof L !== 'undefined';
  if (!hasMap) document.getElementById('leaf').innerHTML = '<p style="padding:16px">No se pudo cargar el mapa. Revisá la conexión.</p>';
  var map = hasMap && L.map('leaf', { scrollWheelZoom: false, zoomControl: true }).setView([-34.80, -58.20], 10);
  if (hasMap) L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
    maxZoom: 19, subdomains: 'abcd',
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
  }).addTo(map);
  var layer = hasMap && L.layerGroup().addTo(map);
  if (hasMap) map.on('movestart zoomstart', function () { map.getContainer().classList.add('moving'); });
  if (hasMap) map.on('moveend zoomend', function () { map.getContainer().classList.remove('moving'); });
  var pinIcon = hasMap && L.divIcon({ className: 'pin-ic', iconSize: [34, 44], iconAnchor: [17, 43],
    html: '<svg width="34" height="44" viewBox="0 0 34 44"><path d="M17 43 C17 43 2 26 2 16 A15 15 0 0 1 32 16 C32 26 17 43 17 43 Z" fill="#ff7a59" stroke="#12313f" stroke-width="2"/><circle cx="17" cy="16" r="6" fill="#fff"/></svg>' });
  var pin = hasMap && L.marker([-34.8, -58.2], { icon: pinIcon, zIndexOffset: 1000, interactive: false }).addTo(map);

  function renderGroup() {
    var grp = groups[g];
    $('tabs').innerHTML = groups.map(function (G, i) {
      return '<button class="tab' + (i === g ? ' on' : '') + '" data-g="' + i + '">' + esc(G.name) + '</button>';
    }).join('');
    $('cards').innerHTML = grp.items.map(function (s, i) {
      return '<article class="card" data-i="' + i + '">' +
        '<button class="vis" data-i="' + i + '" style="background:' + tints[i] + '" aria-label="Ver ' + esc(s.n) + ' en el mapa">' + icon +
        '<span class="num">' + (g * 6 + i + 1) + '</span></button>' +
        '<div class="txt"><h3>' + esc(s.n) + '</h3><div class="loc">' + esc(s.loc) + ' · ' + esc(s.dir) + '</div>' +
        (s.r ? '<div class="rat">★ ' + esc(s.r) + '</div>' : '') +
        '<a class="wa" href="' + B + s.u + '" target="_blank" rel="noopener">Consultar por WhatsApp</a></div></article>';
    }).join('');
    if (hasMap) {
    layer.clearLayers();
    groups.forEach(function (G, gi) {
      G.items.forEach(function (s, i) {
        var cur = gi === g;
        var m = L.circleMarker([s.lat, s.lon], { radius: cur ? 7 : 5, color: '#fff', weight: 2, fillColor: cur ? '#12313f' : '#7f949c', fillOpacity: cur ? 1 : .6 }).addTo(layer);
        m.bindTooltip(s.n);
        if (cur) m.on('click', function () { pick(i); });
      });
    });
    var b = L.latLngBounds(grp.items.map(function (s) { return [s.lat, s.lon]; }));
    map.flyToBounds(b.pad(0.6), { maxZoom: 14, duration: 0.8 });
    }
    $('pinfo').textContent = 'Grupo ' + (g + 1) + ' de ' + groups.length + ' · ' + grp.name;
    renderActive();
  }

  function renderActive() {
    var s = groups[g].items[a];
    var cards = document.querySelectorAll('.card');
    for (var i = 0; i < cards.length; i++) cards[i].classList.toggle('on', i === a);
    if (hasMap) pin.setLatLng([s.lat, s.lon]);
    $('anum').textContent = 'Salón ' + (a + 1) + ' de 6 en este grupo';
    $('aname').textContent = s.n;
    $('adir').textContent = s.dir + ', ' + s.loc;
    $('aurl').href = B + s.u;
  }

  function go(ng) { g = (ng + groups.length) % groups.length; a = 0; renderGroup(); }
  function pick(i) { a = i; renderActive(); }

  $('tabs').addEventListener('click', function (e) { var b = e.target.closest('[data-g]'); if (b) go(+b.dataset.g); });
  $('cards').addEventListener('click', function (e) { var b = e.target.closest('button[data-i]'); if (b) pick(+b.dataset.i); });
  $('cards').addEventListener('mouseover', function (e) { var c = e.target.closest('.card'); if (c && +c.dataset.i !== a) pick(+c.dataset.i); });
  $('prev').addEventListener('click', function () { go(g - 1); });
  $('next').addEventListener('click', function () { go(g + 1); });
  $('toggle').addEventListener('click', function () { paused = !paused; this.textContent = paused ? 'Seguir recorrido' : 'Pausar recorrido'; });
  setInterval(function () { if (!paused) pick((a + 1) % 6); }, 3500);

  renderGroup();
})();
