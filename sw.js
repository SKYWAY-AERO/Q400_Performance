const V='q400perf-8e29628118',PACK='app-1f53e7a649.dat',FILES=[PACK,'manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
/* Keeps this website usable offline. Touches only its own caches: other apps can share this address. */
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(V), r = await fetch(new Request('./', { cache: 'reload' })); if (!r.ok || !(await r.clone().text()).includes(PACK)) throw Error('page not ready'); await c.put('./', r);
  for (const f of FILES) { const x = await fetch(new Request(f, { cache: 'reload' })); if (x.status !== 200) throw Error(f); await c.put(f, x); }
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('q400perf-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  if (e.request.mode === 'navigate') return e.respondWith((async () => {
    const old = await (await caches.open(V)).match('./'), net = fetch(e.request); if (!old) return net;
    return Promise.race([net.then(r => r.ok ? r : old, () => old), new Promise(r => setTimeout(() => r(old), 4000))]);
  })());
  e.respondWith(caches.open(V).then(c => c.match(e.request)).then(r => r || fetch(e.request)));
});
