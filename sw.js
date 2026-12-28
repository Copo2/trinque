// Trinque — cache hors connexion. Change VERSION à chaque mise à jour des fichiers.
const VERSION = 'trinque-v4';
const FILES = ['./', 'index.html', 'manifest.json', 'icon.svg', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'cards/00-modes.js', 'cards/05-base.js', 'cards/10-apero.js', 'cards/20-soiree.js', 'cards/30-chaos.js', 'cards/40-confess.js', 'cards/50-couple.js', 'cards/60-hot.js', 'cards/70-hard.js', 'cards/80-extras.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // pubs et polices : réseau direct
  // réseau d'abord (mises à jour immédiates), cache si hors ligne
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(VERSION).then(x => x.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
});
