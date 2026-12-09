// Minimal service worker: cache only the homepage shell on install,
// pass every other request straight through to the network.
self.addEventListener('install', (event) => {
  event.waitUntil(caches.open('dbp-v1').then((cache) => cache.add('/')));
});

self.addEventListener('fetch', (event) => {
  event.respondWith(fetch(event.request));
});
