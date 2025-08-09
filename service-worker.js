const CACHE_NAME = 'med-inventory-cache-v1';
const urlsToCache = [
  '.',
  'index.html',
  // Add your CSS, JS, icons here if separate files
  // Example:
  // 'styles.css',
  // 'app.js',
  // 'icons/icon-192.png',
  // 'icons/icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(urlsToCache);
    })
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
      )
    )
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});
