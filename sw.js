self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open('dinner-timer-v1').then((cache) => cache.addAll([
      './',
      './index.html',
      './manifest.json',
      './sw.js'
    ]))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});

// Receive "notify" messages from the page (works when page is active)
self.addEventListener('message', (event) => {
  const data = event.data || {};
  if (data.type === 'notify') {
    self.registration.showNotification(data.title || 'Dinner timer', {
      body: data.body || 'Timer finished.',
      badge: undefined,
      icon: undefined
    });
  }
});
