// Service worker de Nexus Vocacional.
// Al cambiar cualquier archivo, subir el número de versión.

const V = 'nexus-estudio-v3';

const FILES = [
  "./",
  "index.html",
  "styles.css",
  "main.js",
  "config.js",
  "habitsQuestions.js",
  "learningStylesQuestions.js",
  "habitsScoring.js",
  "learningStylesScoring.js",
  "integratedAnalysis.js",
  "storage.js",
  "manifest.webmanifest",
  "icon-192.png",
  "icon-512.png",
  "maskable-512.png",
  "apple-touch-icon.png",
  "favicon-32.png"
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches
      .open(V)
      .then(cache => cache.addAll(FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches
      .keys()
      .then(keys =>
        Promise.all(
          keys
            .filter(key => key !== V)
            .map(key => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;

  if (req.method !== 'GET') {
    return;
  }

  /*
   * Navegación:
   * primero intenta obtener la página desde Internet.
   * Si no hay conexión, usa la copia guardada.
   */
  if (req.mode === 'navigate') {

    event.respondWith(
      fetch(req)
        .then(response => {

          const copy = response.clone();

          caches
            .open(V)
            .then(cache => cache.put(req, copy));

          return response;

        })
        .catch(() => {

          return caches.match(req)
            .then(response =>
              response || caches.match('index.html')
            );

        })
    );

    return;
  }

  /*
   * Archivos de la aplicación:
   * intenta primero Internet para evitar ejecutar
   * versiones antiguas de JavaScript.
   */
  event.respondWith(

    fetch(req)
      .then(response => {

        const copy = response.clone();

        caches
          .open(V)
          .then(cache => cache.put(req, copy));

        return response;

      })
      .catch(() => {

        return caches.match(req);

      })

  );
});
