// BERGARI viewer: keeps the app usable without a connection. The page itself is always taken fresh from the network when there is one.
// It looks after the viewer's own files and the 3D library only — never the admin page, never the talks with the BERGARI server.
const C = 'bergari-4dfaa8fbf8', CDN = 'https://cdn.jsdelivr.net/npm/three@0.160.0/', KEEP = ['./', 'manifest.webmanifest', 'icon-192.png', CDN + 'build/three.module.min.js', CDN + 'examples/jsm/controls/OrbitControls.js'];
const ROOT = new URL('./', self.registration.scope), ADMIN = new URL('admin/', ROOT).pathname;
const mine = u => (u.origin === ROOT.origin && u.pathname.startsWith(ROOT.pathname) && !u.pathname.startsWith(ADMIN)) || u.href.startsWith(CDN);
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(KEEP)).catch(() => {}).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => { const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || !mine(u)) return;
  if (r.mode === 'navigate') { if (u.pathname !== ROOT.pathname && u.pathname !== ROOT.pathname + 'index.html') return;
    e.respondWith(fetch(r).then(x => { if (x.ok) { const cp = x.clone(); caches.open(C).then(c => c.put('./', cp)); } return x; }).catch(() => caches.match('./'))); return; }
  e.respondWith(caches.match(r).then(m => m || fetch(r).then(x => { if (x.ok) { const cp = x.clone(); caches.open(C).then(c => c.put(r, cp)); } return x; }))); });
