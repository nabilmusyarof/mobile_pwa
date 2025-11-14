const CACHE_NAME = 'static-cache-v1';
// Daftar aset yang akan di-cache
const FILES_TO_CACHE = [
  '/',
  'index.html',
  'app.js',
  'manifest.json'
  // Tambahkan 'icon-512x512.png' jika Anda membuatnya
];

// Event: INSTALL (Terjadi saat SW pertama kali terinstal)
self.addEventListener('install', (evt) => {
  console.log('[ServiceWorker] Install');
  evt.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[ServiceWorker] Pre-caching offline page');
      return cache.addAll(FILES_TO_CACHE);
    })
  );
  self.skipWaiting();
});

// Event: ACTIVATE (Terjadi saat SW sudah siap)
self.addEventListener('activate', (evt) => {
  console.log('[ServiceWorker] Activate');
  // Menghapus cache lama yang tidak lagi dibutuhkan
  evt.waitUntil(
    caches.keys().then((keyList) => {
      return Promise.all(keyList.map((key) => {
        if (key !== CACHE_NAME) {
          console.log('[ServiceWorker] Removing old cache', key);
          return caches.delete(key);
        }
      }));
    })
  );
  clients.claim();
});

// Event: FETCH (Terjadi saat browser meminta resource)
self.addEventListener('fetch', (evt) => {
  // Strategi: Cache-First
  evt.respondWith(
    caches.match(evt.request).then((response) => {
      return response || fetch(evt.request);
    })
  );
});