// Ratelklok offline: toon de bewaarde versie en haal op de achtergrond de nieuwste op.
// Deze worker werkt alleen binnen deze map en alleen met de eigen cache.
const CACHE = 'ratelklok-4';
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', 'kaarten.js', 'personen.js', 'muziek.js', 'qrcode.js', 'manifest.webmanifest', 'icon-192.png'])));
  self.skipWaiting();
});
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('ratelklok-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  const eigen = u.href.startsWith(self.registration.scope);
  const font = u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com';
  if (e.request.method !== 'GET' || !(eigen || font)) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const oud = await c.match(e.request);
    const nieuw = fetch(e.request).then(r => {
      if (r.ok || r.type === 'opaque') c.put(e.request, r.clone());
      return r;
    });
    if (!oud) return nieuw;
    e.waitUntil(nieuw.catch(() => {}));
    return oud;
  }));
});
