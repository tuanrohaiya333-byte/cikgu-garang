const CACHE = 'cikgu-garang-v46';
const FILES = ['./', './index.html', './sehari.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('cikgu-garang-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Ada internet: ambil versi terbaru. Tiada internet: guna simpanan.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(
    fetch(e.request.url, { cache: 'no-cache' })
      .then(r => {
        if (r.ok) {
          const salinan = r.clone();
          e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, salinan)));
        }
        return r;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true })
        .then(s => s || (e.request.mode === 'navigate' ? caches.match('./index.html') : Response.error())))
  );
});
