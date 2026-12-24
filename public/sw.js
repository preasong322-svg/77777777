const CACHE_NAME = 'bible-insight-v114';
const SHELL_ASSETS = [
  '/',
  '/manifest.json',
  '/bible/books_nt.json',
  '/bible/GEN.json',
  '/bible/EXO.json',
  '/bible/LEV.json',
  '/bible/NUM.json',
  '/bible/DEU.json',
  '/bible/JOS.json',
  '/bible/JDG.json',
  '/bible/RUT.json',
  '/bible/1SA.json',
  '/bible/2SA.json',
  '/bible/1KI.json',
  '/bible/2KI.json',
  '/bible/1CH.json',
  '/bible/2CH.json',
  '/bible/EZR.json',
  '/bible/NEH.json',
  '/bible/EST.json',
  '/bible/JOB.json',
  '/icon-192.png',
  '/icon-512.png',
  '/apple-touch-icon.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_ASSETS).catch(() => {}))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Cache-first for immutable New Testament JSON data, network-first for app shell
  if (url.pathname.startsWith('/bible/')) {
    event.respondWith(
      caches.match(request).then(
        (cached) =>
          cached ||
          fetch(request).then((res) => {
            if (res.ok) {
              const copy = res.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
            }
            return res;
          })
      )
    );
    return;
  }

  event.respondWith(
    fetch(request)
      .then((res) => {
        if (res.ok && (url.pathname === '/' || url.pathname.endsWith('.js') || url.pathname.endsWith('.css'))) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return res;
      })
      .catch(() => caches.match(request).then((cached) => cached || caches.match('/')))
  );
});
