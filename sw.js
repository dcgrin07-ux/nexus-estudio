// Service worker de Nexus Vocacional. Al cambiar cualquier archivo, subí el número de versión (V).
const V = 'nexus-estudio-v1';
const FILES = ["./", "index.html", "styles.css", "main.js", "config.js", "habitsQuestions.js", "learningStylesQuestions.js", "habitsScoring.js", "learningStylesScoring.js", "integratedAnalysis.js", "storage.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "maskable-512.png", "apple-touch-icon.png", "favicon-32.png"];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== V).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (req.mode === 'navigate') {
    // Páginas: primero la red (para tener la última versión) y, sin conexión, la copia guardada.
    e.respondWith(
      fetch(req).then(res => { const cp = res.clone(); caches.open(V).then(c => c.put(req, cp)); return res; })
        .catch(() => caches.match(req).then(r => r || caches.match('index.html')))
    );
    return;
  }
  // Resto de archivos: primero la copia guardada.
  e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => { const cp = res.clone(); caches.open(V).then(c => c.put(req, cp)); return res; })));
});
