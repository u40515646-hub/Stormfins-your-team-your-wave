
const CACHE_NAME = 'stormfins-cache-v1';
const urlsToCache = [
  '/',
  '/index.html',
  // Note: Since this is a self-contained app, we don't have separate JS/CSS files to cache.
  // The service worker will cache the main entry points.
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response;
        }
        return fetch(event.request);
      }
    )
  );
});
