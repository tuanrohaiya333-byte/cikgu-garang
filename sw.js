const CACHE = 'cikgu-garang-v74';
// Wajib ada supaya game boleh dimainkan luar talian.
const CORE = ['./', './index.html'];
// Tambahan: kalau satu fail tiada (404), pemasangan SW tidak gagal.
const EXTRA = ['./sehari.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(CORE.map(f => new Request(f, { cache: 'reload' })));
    await Promise.all(EXTRA.map(f => c.add(new Request(f, { cache: 'reload' })).catch(() => {})));
  })());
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
        // Hanya simpan jawapan penuh (200); jawapan separa (206, mis. audio) tidak boleh dicache.
        if (r.ok && r.status === 200) {
          const salinan = r.clone();
          e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, salinan)).catch(() => {}));
        }
        return r;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true })
        .then(s => s || (e.request.mode === 'navigate' ? caches.match('./index.html') : Response.error())))
  );
});

// Halaman boleh minta SW baharu terus aktif: navigator.serviceWorker.controller.postMessage('skipWaiting')
self.addEventListener('message', e => { if (e.data === 'skipWaiting') self.skipWaiting(); });
