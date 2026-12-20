const CACHE_NAME = 'english-gs-v1';
const BASE_PATH = '/anh/';
const PRECACHE_URLS = [
  '/anh/',
  '/anh/tu-vung/',
  '/anh/on-cau-sai/',
  '/anh/tim-kiem/',
  '/anh/favicon.svg',
  '/anh/manifest.webmanifest',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(
        PRECACHE_URLS.map((url) =>
          fetch(url).then((res) => {
            if (res && res.ok) return cache.put(url, res);
          })
        )
      )
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(BASE_PATH)) {
    return; // Never intercept external origins (AdSense, Google Fonts, etc.)
  }

  // HTML navigations: Network-first with cached fallback for offline study
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.status === 200 && res.type === 'basic') {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() =>
          caches.match(req).then((cached) => cached || caches.match(BASE_PATH))
        )
    );
    return;
  }

  // Static assets (_astro/*, search-index.json, svg, css, js): Stale-while-revalidate
  if (
    url.pathname.includes('/_astro/') ||
    url.pathname.endsWith('/search-index.json') ||
    /\.(?:js|css|svg|png|jpg|jpeg|webp|webmanifest)$/i.test(url.pathname)
  ) {
    event.respondWith(
      caches.match(req).then((cached) => {
        const fetched = fetch(req)
          .then((res) => {
            if (res && res.status === 200 && res.type === 'basic') {
              const copy = res.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
            }
            return res;
          })
          .catch(() => cached);
        return cached || fetched;
      })
    );
  }
});
