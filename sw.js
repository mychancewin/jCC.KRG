const CACHE_NAME = 'jcc-pwa-v11';

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(['./index.html']))
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  // هەمیشە سەرەتا لە ئینتەرنێتەوە نوێترین داتا دەهێنێت
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});