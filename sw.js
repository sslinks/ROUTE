/* SSL Route – background worker: opens the app without network. Server calls (script.google.com) are never cached here;
   the app itself keeps the last loaded screens on the phone. Bump CACHE when the app files change. */
var CACHE = 'ssl-route-v18';
var SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
function timeout(ms) { return new Promise(function (_, rej) { setTimeout(function () { rej(new Error('slow')); }, ms); }); }
self.addEventListener('fetch', function (e) {
  var req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  var key = req.mode === 'navigate' ? 'index.html' : req;   // 22 Dec 2026: always ask for the newest copy first (no-cache), saved copy only when offline/slow
  e.respondWith(
    Promise.race([fetch(req.mode === 'navigate' ? new Request(req.url, { cache: 'no-cache' }) : req, req.mode === 'navigate' ? undefined : { cache: 'no-cache' }), timeout(req.mode === 'navigate' ? 8000 : 10000)]).then(function (res) {
      if (res && res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(key, copy); }); }
      return res;
    }).catch(function () {
      return caches.match(key, { ignoreSearch: true }).then(function (m) { return m || fetch(req); });
    })
  );
});
