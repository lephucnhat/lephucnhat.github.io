/* LPN PWA & Instant Search Service Worker — Build 5be7808001 */
const CACHE_NAME = 'lpn-pwa-v05-5be7808001';
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./search-index.json",
  "./assets/css/lpn-below.min.css?v=939765e8",
  "./assets/js/lpn-app.min.js?v=70679297",
  "./assets/js/lpn-data.min.js?v=9eb978a1",
  "./assets/img/avatar-220.webp?v=0c4345e8",
  "./assets/img/avatar-96.webp?v=07a83589",
  "./assets/img/qr-200.webp?v=03f858d8",
  "./icon-192.png",
  "./icon-512.png",
  "./favicon.svg"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const accept = req.headers.get('accept') || '';
  const isHtmlOrDynamicIndex = (
    req.mode === 'navigate' ||
    accept.includes('text/html') ||
    url.pathname.endsWith('/') ||
    url.pathname.endsWith('.html') ||
    url.pathname.endsWith('/search-index.json') ||
    url.pathname.endsWith('/manifest.json')
  );

  // 1. Network-First cho mọi tệp HTML & search-index.json (luôn cập nhật bài mới ngay khi có mạng; mở từ cache khi sóng yếu/offline)
  if (isHtmlOrDynamicIndex) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, clone));
          }
          return res;
        })
        .catch(() => caches.match(req).then((r) => r || (req.mode === 'navigate' ? caches.match('./index.html') : Response.error())))
    );
    return;
  }

  // 2. Cache-First cho ảnh, font, icon và CSS/JS đã gắn mã phiên bản ?v= rõ ràng
  const isCacheFirstAsset = (
    (url.searchParams.has('v') && /\.(woff2|webp|css|js)$/i.test(url.pathname)) ||
    /\.(png|svg|ico|woff2|webp)$/i.test(url.pathname)
  );
  if (isCacheFirstAsset) {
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

  // 3. Mặc định Network-First kèm dự phòng Offline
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
