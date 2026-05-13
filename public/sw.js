const CACHE_NAME = 'mi-cache-v4';

const urlsToCache = [
    '/',
    '/index.html',
    '/app.js'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                return cache.addAll(urlsToCache).then(() => {
                    // /datos se cachea por separado para no bloquear la instalación
                    return fetch('/datos')
                        .then(response => cache.put('/datos', response))
                        .catch(() => console.log('No se pudo cachear /datos'));
                });
            })
    );
});

self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                if (response) {
                    return response;
                }
                return fetch(event.request);
            })
    );
});