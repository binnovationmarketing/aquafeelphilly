/* Recebe os avisos do telefone. Não guarda página nem dado. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => { let d = {}; try { d = e.data.json(); } catch (x) {} e.waitUntil(self.registration.showNotification(d.titulo || 'Aquafeel Philly', { body: d.texto || '', icon: '/icons/selo-192.png', badge: '/icons/selo-m-192.png', data: { url: d.url || '/' } })); });
self.addEventListener('notificationclick', e => { e.notification.close(); const u = new URL(e.notification.data?.url || '/', location.origin); if (u.origin !== location.origin) return; e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(l => { const c = l.find(x => new URL(x.url).pathname === u.pathname); return c ? c.focus() : self.clients.openWindow(u.href); })); });
