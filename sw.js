/* LPN Service Worker V03 — Anti-Stale Build da69d560ca */
const CACHE_NAME = 'lpn-toiuu-v03-da69d560ca';
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./assets/css/lpn-below.min.css?v=939765e8",
  "./assets/js/lpn-app.min.js?v=6ed0a8c7",
  "./assets/js/lpn-data.min.js?v=9eb978a1",
  "./assets/img/avatar-220.webp?v=0c4345e8",
  "./assets/img/avatar-96.webp?v=07a83589",
  "./assets/img/qr-200.webp?v=03f858d8",
  "./favicon.svg",
  "./manifest.webmanifest"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS)).then(() => self.skipWaiting())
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

  const acceptHeader = req.headers.get('accept') || '';
  const isHtmlRequest = (
    req.mode === 'navigate' ||
    acceptHeader.includes('text/html') ||
    url.pathname.endsWith('/') ||
    url.pathname.endsWith('.html')
  );

  // 1. BẮT BUỘC Network-First cho mọi tệp HTML (index.html, 35 trang con, fragment HTML) để không bao giờ kẹt bản cũ
  if (isHtmlRequest) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, clone));
          }
          return res;
        })
        .catch(() => caches.match(req).then((r) => r || caches.match('./index.html')))
    );
    return;
  }

  // 2. CHỈ dùng Cache-First Immutable cho tài nguyên tĩnh (.woff2, .webp, .css, .js) ĐÃ CÓ mã phiên bản ?v= rõ ràng
  const isVersionedStatic = (
    url.searchParams.has('v') &&
    /\.(woff2|webp|css|js)$/i.test(url.pathname)
  );
  if (isVersionedStatic) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, clone));
          }
          return res;
        });
      })
    );
    return;
  }

  // 3. Tài nguyên không gắn ?v= (icon, manifest, dữ liệu phụ): dùng Network-First an toàn kèm dự phòng Offline
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone));
        }
        return res;
      })
      .catch(() => caches.match(req))
  );
});
