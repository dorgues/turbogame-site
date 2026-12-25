// Rede primeiro para página e configuração (novidade aparece logo); cache primeiro para o que tem nome único.
const C = 'tbt-1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n !== C).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const guarda = async (r) => { if (r.ok) (await caches.open(C)).put(e.request, r.clone()); return r; };
  if (u.pathname.includes('/assets/')) e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request).then(guarda)));
  else e.respondWith(fetch(e.request).then(guarda).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || Response.error())));
});
