self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const base = self.registration.scope;
  const route = (e.notification.data && typeof e.notification.data.route === 'string' && /^\/[a-z0-9\/_-]*$/i.test(e.notification.data.route)) ? e.notification.data.route.slice(1) : '';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
    for (const c of list) if (c.url.startsWith(base)) { c.focus(); if (route) c.navigate(base + route); return; }
    return self.clients.openWindow(base + route);
  }));
});
