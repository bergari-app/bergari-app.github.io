// BERGARI viewer: keeps the app usable without a connection. The page itself is always taken fresh from the network when there is one.
const C = 'bergari-ca5018bc9b', KEEP = ['./', 'manifest.webmanifest', 'icon-192.png', 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js', 'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/controls/OrbitControls.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(KEEP)).catch(() => {}).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => { const r = e.request; if (r.method !== 'GET') return;
  if (r.mode === 'navigate') { e.respondWith(fetch(r).then(x => { const cp = x.clone(); caches.open(C).then(c => c.put('./', cp)); return x; }).catch(() => caches.match('./'))); return; }
  e.respondWith(caches.match(r).then(m => m || fetch(r).then(x => { if (x.ok) { const cp = x.clone(); caches.open(C).then(c => c.put(r, cp)); } return x; }))); });
