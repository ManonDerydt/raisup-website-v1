// Réseau d'abord, copie locale hors connexion. Ne concerne que le dossier de l'application.
const CACHE = 'kiwi-v1';
const BASE = new URL('./', self.location).href;
const FICHIERS = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];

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
  if (e.request.method !== 'GET' || !e.request.url.startsWith(BASE)) return;
  const cle = e.request.mode === 'navigate' ? BASE : e.request;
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
