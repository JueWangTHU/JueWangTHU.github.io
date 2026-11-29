// Remove app files cached by earlier versions of the designer on this path.
const scope = self.registration.scope;
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith('pwc-workspace:' + scope + ':')) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('message', event => {
  if (event.data === 'pwc-release' && event.ports[0]) event.ports[0].postMessage('11');
});
