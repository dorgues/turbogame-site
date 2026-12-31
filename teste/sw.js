// Versão de teste em /teste/. Só mexe nos próprios caches (tbt-teste-…): os da versão oficial, na raiz do mesmo endereço, ficam como estão.
const C = 'tbt-teste-3bfed4f8', ESCOPO = new URL('./', self.location.href).pathname;
// Na primeira visita quem responde é o trabalhador da raiz, que guarda cópias da página de teste no cache dele: tira só essas.
async function limpaRaiz() { if (!(await caches.has('tbt-1'))) return; const c = await caches.open('tbt-1'); for (const r of await c.keys()) if (new URL(r.url).pathname.startsWith(ESCOPO)) await c.delete(r); }
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const n of await caches.keys()) if (n.startsWith('tbt-teste-') && n !== C) await caches.delete(n);
  await limpaRaiz(); await self.clients.claim();
})()));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith(ESCOPO)) return;
  if (e.request.mode === 'navigate') e.waitUntil(limpaRaiz());
  const busca = async (op) => { const c = await caches.open(C); return c.match(e.request, op); };
  const guarda = async (r) => { if (r.ok) (await caches.open(C)).put(e.request, r.clone()); return r; };
  if (u.pathname.includes('/assets/')) e.respondWith(busca().then((r) => r || fetch(e.request).then(guarda)));
  else e.respondWith(fetch(e.request.url, { cache: 'no-cache' }).then(guarda).catch(() => busca({ ignoreSearch: true }).then((r) => r || Response.error())));
});
