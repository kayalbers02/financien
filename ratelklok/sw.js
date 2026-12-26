// Ratelklok zonder internet: alle bestanden staan op het toestel, alleen de liedjes komen van buiten.
// Verhoog het nummer bij elke wijziging, anders blijven telefoons de oude versie tonen.
// Deze worker werkt alleen binnen deze map en alleen met de eigen cache.
const CACHE = 'ratelklok-8';
const BESTANDEN = ['./', 'lijst.html', 'luister.html', 'stijl.css', 'wekker.js', 'kaarten.js', 'personen.js', 'muziek.js', 'gegevens.js', 'spel.js', 'qrcode.js',
  'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(BESTANDEN.map(b => new Request(b, {cache: 'reload'})))).then(() => self.skipWaiting())
));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('ratelklok-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || !u.href.startsWith(self.registration.scope)) return;
  const zoek = u.pathname.endsWith('/index.html') ? './' : e.request;
  e.respondWith(caches.open(CACHE).then(c => c.match(zoek, {ignoreSearch: true})).then(bewaard => bewaard || fetch(e.request)));
});
