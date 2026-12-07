const prefix = 'baynana-';
const cacheName = prefix + 'release-15';
const assets = [
  './', './index.html', './style.css', './app.mjs', './game.mjs', './cards.json',
  './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png', './privacy.html', './support.html',
];
const assetURLs = new Set(assets.map(path => new URL(path, self.registration.scope).href));

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(
    assets.map(path => new Request(path, { cache: 'reload' }))
  )).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(key => key.startsWith(prefix) && key !== cacheName).map(key => caches.delete(key)))
  ).then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const requested = new URL(event.request.url);
  requested.search = '';
  if (event.request.method !== 'GET' || !assetURLs.has(requested.href)) return;
  event.respondWith(caches.open(cacheName).then(cache =>
    cache.match(requested.href).then(cached => cached || fetch(event.request))
  ));
});
