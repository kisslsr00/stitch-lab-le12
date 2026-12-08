// STITCH LAB LE12 v5 — GitHub Pages PWA build.
// Local user photos and orders are stored in IndexedDB by index.html; not uploaded to GitHub.
const CACHE_NAME = 'stitch-lab-le12-v5-pages-01';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('stitch-lab-le12-') && k !== CACHE_NAME).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  // Fetch current UI online; cached UI offline.
  if (req.mode === 'navigate' || req.url.endsWith('/index.html') || req.url.endsWith('/manifest.webmanifest')) {
    event.respondWith(fetch(req).then(response => {
      if(response.ok) {const copy=response.clone(); caches.open(CACHE_NAME).then(c=>c.put(req, copy));}
      return response;
    }).catch(async () => (await caches.match(req)) || (await caches.match('./index.html')) || Response.error()));
  } else {
    event.respondWith(caches.match(req).then(hit => hit || fetch(req).then(response => {
      if(response.ok) {const copy=response.clone(); caches.open(CACHE_NAME).then(c=>c.put(req, copy));}
      return response;
    }).catch(() => Response.error())));
  }
});
