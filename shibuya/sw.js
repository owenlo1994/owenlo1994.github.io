// Lightweight update-safe Service Worker for Shibuya Slash PWA.
// Strictly avoids aggressive JS bundle caching during active development so
// future deployments are immediately accessible without reinstalling the app.
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    self.clients.claim()
  );
});

self.addEventListener('fetch', (event) => {
  // Always go directly to the network — never serve stale JS/CSS bundles
  event.respondWith(fetch(event.request));
});
