// Versión anterior de la app: ya no guarda nada en el teléfono y pasa a la app actual lo que esté abierto.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  // Las copias guardadas son de todo el sitio: solo se borran las de esta versión, no las de la actual.
  await caches.delete('tortas-swr-v1791438210000');
  await self.clients.claim();
  for (const c of await self.clients.matchAll({ type: 'window' })) {
    if (new URL(c.url).pathname.startsWith('/tortastortugav8/')) c.navigate('/tortastortugav9/index.html').catch(() => {});
  }
})()));
