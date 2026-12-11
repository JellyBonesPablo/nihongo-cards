// Offline cache for the app shell. Bump VERSION when files change.
const VERSION = 'nihongo-cards-v8';
const ASSETS = [
  './',
  'index.html',
  'css/styles.css',
  'js/srs.js',
  'js/app.js',
  'js/pad.js',
  'data/vocab1.js',
  'data/vocab2.js',
  'data/grammar.js',
  'data/kanji.js',
  'data/phrases.js',
  'data/strokes.js',
  'data/feed.json',
  'js/media.js',
  'manifest.webmanifest',
  'icons/icon.svg',
  'icons/icon-192.png',
  'icons/icon-512.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Network-first so edits show up when online; fall back to cache offline.
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(VERSION).then((c) => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
