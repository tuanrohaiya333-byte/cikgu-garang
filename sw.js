const CACHE = 'cikgu-garang-v139';
// Wajib ada supaya game boleh dimainkan luar talian.
const CORE = [
  './',
  './index.html',
  './css/asas.css',
  './css/tema.css',
  './js/aset/font-lukis.js',
  './js/aset/audio-ambien.js',
  './js/aset/audio-kejar.js',
  './js/aset/audio-piano.js',
  './js/ui/30-level-online.js',
  './js/bahasa/01-english.js',
  './js/bahasa/02-english-tambahan.js',
  './js/bahasa/03-baiki-terjemahan.js',
  './js/bahasa/04-terjemahan-coins.js',
  './js/bahasa/05-terjemahan-kedai.js',
  './js/bahasa/05b-terjemahan-muzik.js',
  './js/bahasa/05c-terjemahan-serpihan.js',
  './js/bahasa/06-terjemahan-keyboard.js',
  './js/bahasa/07-terjemahan-cutscene.js',
  './js/bahasa/08-terjemahan-babak-khas.js',
  './js/bahasa/09-english-lengkap.js',
  './js/bahasa/10-terjemahan-siap.js',
  './js/bahasa/11-terjemahan-latihan.js',
  './js/bahasa/12-terjemahan-pencapaian.js',
  './js/bahasa/13-terjemahan-akhir.js',
  './js/bahasa/14-terjemahan-v237.js',
  './js/bahasa/16-tr-awalan.js',
  './js/bunyi/01-lagu-khas.js',
  './js/bunyi/02-senyap-chapter-remix.js',
  './js/bunyi/03-enjin-lagu-remix.js',
  './js/bunyi/04-pilih-lagu.js',
  './js/bunyi/05-piano-berhantu.js',
  './js/bunyi/06-lagu-babak-khas.js',
  './js/bunyi/07-senyap-bila-keluar.js',
  './js/khas/00-lukisan-cikgu.js',
  './js/khas/00-pandangan-cutscene.js',
  './js/khas/01-halaman-depan.js',
  './js/khas/02-sauna-stor.js',
  './js/khas/03-tingkat-2.js',
  './js/khas/04-halaman-belakang.js',
  './js/khas/05-basement.js',
  './js/khas/90-susunan-level-tutorial.js',
  './js/khas/level-00-latihan.js',
  './js/khas/level-02-akhbar.js',
  './js/khas/level-03-cereal.js',
  './js/khas/level-04-tv.js',
  './js/khas/level-06-08-sofa-kucing-kek.js',
  './js/khas/level-10-syampu.js',
  './js/khas/level-11-kerusi-malas.js',
  './js/khas/level-12-fireplace.js',
  './js/khas/level-13-mandi-jelo.js',
  './js/khas/level-14-sauna-busuk.js',
  './js/khas/level-15-kostum-halowin.js',
  './js/level/01-babak-3-4-kedai-setting.js',
  './js/level/02-babak-5-6-editor-data.js',
  './js/level/03-event-krismas.js',
  './js/level/04-babak-7-10-pencapaian.js',
  './js/level/05-vhs-garis-masa.js',
  './js/level/06-babak-11-12-rumah-cikgu.js',
  './js/level/07-level-tambahan.js',
  './js/level/08-hiasan-level-tambahan.js',
  './js/level/09-level-advance.js',
  './js/ui/00-sentuh-overlay.js',
  './js/ui/00-cahaya-cache.js',
  './js/ui/29-had-fps.js',
  './js/teras/00a-keyboard.js',
  './js/teras/00b-butang-canvas.js',
  './js/teras/01-asas-perekod-audio.js',
  './js/teras/02-peta-pathfinding-fizik-state.js',
  './js/teras/03-kemas-kini-dan-lukis.js',
  './js/teras/04-menu-tahap-level-input.js',
  './js/teras/05-kamera-3d.js',
  './js/teras/06-service-worker.js',
  './js/teras/07-mula-gelung.js',
  './js/ui/01-lagu-menu-cabaran-harian.js',
  './js/ui/02-volume-mod-bot.js',
  './js/ui/03-cahaya-kelip.js',
  './js/ui/04-baiki-level-tambahan.js',
  './js/ui/05-jeritan-cikgu.js',
  './js/ui/06-event-krismas-apa-baru.js',
  './js/ui/08-butang-canvas-ditekan.js',
  './js/ui/09-kod-cheat.js',
  './js/ui/10-pintasan-lencana.js',
  './js/ui/11-item-kedai.js',
  './js/ui/12-bingkai-keyboard.js',
  './js/ui/13-kosmetik-syiling.js',
  './js/ui/14-cache-lantai.js',
  './js/ui/25-animasi.js',
  './js/ui/15-mod-developer.js',
  './js/ui/16-gaya-cikgu.js',
  './js/ui/17-coins.js',
  './js/ui/18-pencapaian-baharu.js',
  './js/ui/19-import-level.js',
  './js/ui/20-kawan-palsu.js',
  './js/ui/21-cache-tombol.js',
  './js/ui/22-padam-cikgu.js',
  './js/ui/23-mod-chromebook.js',
  './js/ui/24-pencapaian-bayang.js',
  './js/ui/26-kedai-tambahan.js',
  './js/ui/27-resolusi-auto.js',
  './js/ui/28-multiplayer.js',
  './js/ui/28-event-tahun-baru.js',
  './js/ui/00-peranti-lemah-auto.js',
  './js/level/10-level-huru-hara.js',
];
// Tambahan: kalau satu fail tiada (404), pemasangan SW tidak gagal.
const EXTRA = ['./sehari.html', './js/bahasa/15-sehari-en.js', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png'];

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
