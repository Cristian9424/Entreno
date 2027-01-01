// Service worker: guarda la app en el teléfono para que abra sin internet.
// Cada vez que se publique un cambio, subir el número de versión.
const V = 'entreno-2.3.0';
const SHELL = ['./', 'index.html', 'app.js', 'store.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png'];
const FONTS = 'entreno-fonts';

self.addEventListener('install', e => {
  // cache:'reload' evita que el teléfono reutilice archivos viejos de su caché HTTP al actualizar.
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== V && k !== FONTS).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);

  // Fuentes: desde el teléfono si ya están; si no, se bajan una vez y se guardan.
  if (u.host === 'fonts.googleapis.com' || u.host === 'fonts.gstatic.com') {
    e.respondWith(caches.open(FONTS).then(async c => {
      const hit = await c.match(r);
      if (hit) return hit;
      try { const res = await fetch(r); c.put(r, res.clone()); return res; }
      catch (err) { return new Response('', { status: 504 }); }
    }));
    return;
  }

  if (u.origin !== self.location.origin) return;
  if (u.pathname.endsWith('/buzon.json')) return; // buzón de Claude: siempre desde internet

  // App: siempre desde el teléfono primero (no espera a la red, no se queda pegada con mala señal).
  e.respondWith((async () => {
    const c = await caches.open(V);
    if (r.mode === 'navigate') return (await c.match('index.html')) || (await c.match('./')) || fetch(r);
    const hit = await c.match(r, { ignoreSearch: true });
    if (hit) return hit;
    try { const res = await fetch(r, { cache: 'no-cache' }); if (res.ok) c.put(r, res.clone()); return res; }
    catch (err) { return new Response('', { status: 504 }); }
  })());
});
