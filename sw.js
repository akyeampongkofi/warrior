const NAME = 'warrior-0.13-07d4aaa9c3b2';
const FILES = ["./","app.js","art/base.webp","art/chest_closed.webp","art/chest_open.webp","art/gold_tex.webp","art/medal_0.webp","art/medal_1.webp","art/medal_2.webp","art/medal_3.webp","art/medal_4.webp","art/medal_5.webp","art/medal_6.webp","art/medal_7.webp","art/medal_locked.webp","art/medal_tick.webp","art/plate_0.webp","art/plate_1.webp","art/plate_2.webp","art/plate_3.webp","art/plate_4.webp","art/plate_5.webp","art/plate_6.webp","font/BigShouldersDisplay.woff2","font/InterVariable.woff2","icon-180.png","icon-192.png","icon-512.png","index.html","manifest.webmanifest","privacypolicy.html","styles.css"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(NAME).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== NAME).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== self.location.origin) return; // the food lookup and the coach go straight out, never through here
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request)));
});
