// O app antigo (Bíblia Play) ficava neste endereço. Este service worker só se desliga e
// apaga o cache antigo, para quem tinha o app velho instalado ir para o Clubinho do Reino (filmes/).
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  const ks = await caches.keys(); await Promise.all(ks.filter(k => k.startsWith('biblia-play-')).map(k => caches.delete(k)));
  await self.registration.unregister();
  const cs = await self.clients.matchAll({ type: 'window' }); cs.forEach(c => c.navigate(c.url));
})()));
