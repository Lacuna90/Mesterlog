// MesterLog service worker: gør siden installerbar og hurtig at åbne.
// Selve siden hentes altid fra nettet først, så nye versioner kommer frem med det samme.
// Kald til databasen (Supabase) rører vi aldrig.
const V = 'mesterlog-v1';
const SHELL = ['/', '/manifest.webmanifest', '/icons/icon-192.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(V).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== V).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);

  // Sider: netværket først, så den sidste version af siden bruges, når der ikke er net
  if (r.mode === 'navigate' && u.origin === self.location.origin) {
    e.respondWith(
      fetch(r)
        .then((res) => { const copy = res.clone(); caches.open(V).then((c) => c.put('/', copy)); return res; })
        .catch(() => caches.match('/'))
    );
    return;
  }

  // Egne filer og faste biblioteker/skrifttyper: cache først
  const cacheable = u.origin === self.location.origin || u.hostname === 'cdn.jsdelivr.net' ||
    u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com';
  if (!cacheable) return; // alt andet (fx Supabase) går direkte til nettet

  e.respondWith(
    caches.match(r).then((m) => m || fetch(r).then((res) => {
      if (res && (res.ok || res.type === 'opaque')) { const copy = res.clone(); caches.open(V).then((c) => c.put(r, copy)); }
      return res;
    }))
  );
});
