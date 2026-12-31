// Offline shell for Hustler Report. Bump VERSION whenever app files change.
const VERSION = "hustler-v3";
const ASSETS = ["./", "./index.html", "./manifest.webmanifest",
                "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Same-origin files: serve from cache instantly, refresh the cache in the background
// (the page itself is the exception, see below).
// Everything else (the NYC Open Data plate lookup) goes straight to the network.
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(async cache => {
    const cached = await cache.match(e.request, { ignoreSearch: true });
    const fresh = fetch(e.request).then(res => {
      if (res.ok) cache.put(e.request, res.clone());
      return res;
    }).catch(() => cached);
    // The page itself: network first so updates show at once, but give up after
    // 3 s on airport signal and use the cached copy.
    if (e.request.mode === "navigate" && cached) {
      return Promise.race([fresh, new Promise(r => setTimeout(() => r(cached), 3000))]);
    }
    return cached || fresh;
  }));
});
