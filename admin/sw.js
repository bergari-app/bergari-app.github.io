// BERGARI Admin: shows "new access request" when the server signals this device, also while the admin page is closed.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => { e.waitUntil(self.registration.showNotification('BERGARI', { body: 'New access request · Новый запрос доступа', icon: 'admin-192.png', badge: 'admin-192.png', tag: 'bergari-request', renotify: true })); });
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => { for (const c of cs) if (c.url.startsWith(self.registration.scope)) return c.focus(); return self.clients.openWindow(self.registration.scope); })); });
