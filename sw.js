// Wild Atlantic Way 2026 — Service Worker
// Caches all guides for offline use

const CACHE = 'waw-2026-v1';
const REPO  = '/ireland-trip-2026';

const FILES = [
  REPO + '/',
  REPO + '/index.html',
  REPO + '/manifest.json',
  REPO + '/icon-192.png',
  REPO + '/icon-512.png',
  REPO + '/Dublin_Guide.html',
  REPO + '/Jun8_Dublin_to_Clifden.html',
  REPO + '/Jun9_Clifden_Inishbofin.html',
  REPO + '/Jun10_Clifden_Leenane.html',
  REPO + '/Jun11_Leenane_Westport.html',
  REPO + '/Jun12_Westport_Cong.html',
  REPO + '/EveningGuide_AllTowns.html',
];

// Install: cache everything
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(FILES))
      .then(() => self.skipWaiting())
  );
});

// Activate: clear old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k !== CACHE).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

// Fetch: serve from cache first, fall back to network
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(cached => {
        if (cached) return cached;
        return fetch(event.request).catch(() =>
          // If totally offline and resource not cached, return home page
          caches.match('./index.html')
        );
      })
  );
});
