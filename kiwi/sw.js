// Réseau d'abord, copie locale hors connexion. Ne concerne que /kiwi/.
const CACHE = 'kiwi-v1';
const FICHIERS = ['/kiwi/', '/kiwi/manifest.webmanifest', '/kiwi/icon-180.png', '/kiwi/icon-192.png', '/kiwi/icon-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((noms) => Promise.all(noms.filter((n) => n.startsWith('kiwi-') && n !== CACHE).map((n) => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || !url.pathname.startsWith('/kiwi')) return;
  const cle = e.request.mode === 'navigate' ? '/kiwi/' : e.request;
  e.respondWith(
    fetch(e.request)
      .then((r) => {
        if (r.ok && !r.redirected) {
          const copie = r.clone();
          e.waitUntil(caches.open(CACHE).then((c) => c.put(cle, copie)));
        }
        return r;
      })
      .catch(async () => (await caches.match(cle)) || Response.error())
  );
});
