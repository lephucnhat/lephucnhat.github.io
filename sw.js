const CACHE_NAME = 'lpn-root-v2026-12-02-v02';
const PRECACHE_ASSETS = [
  './',
  './index.html',
  './assets/css/lpn-core.min.css',
  './assets/css/lpn-fonts.min.css',
  './assets/js/lpn-data.min.js',
  './assets/js/lpn-app.min.js',
  './assets/js/lpn-deferred-webs.html',
  './assets/js/lpn-deferred-wisdom.html',
  './assets/img/avatar-360.webp',
  './assets/img/avatar-96.webp',
  './assets/img/qr-200.webp',
  './assets/img/qr-320.webp',
  './favicon.svg',
  './icon-192.png',
  './manifest.webmanifest'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const relPath = url.pathname.replace(/^\/+/, '');
  if (relPath.includes('/') && !relPath.startsWith('assets/')) return;

  if (req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html')) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone));
          return res;
        })
        .catch(() => caches.match(req).then((r) => r || caches.match('./index.html')))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) => {
      const networkFetch = fetch(req).then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone));
        }
        return res;
      }).catch(() => cached);
      return cached || networkFetch;
    })
  );
});
