const CACHE_NAME = "hazara-packages-v11";

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Never intercept byte-range or MP4 video streams (prevents 206 Cache.put failures & mobile stalls)
  if (event.request.headers.get("range") || url.pathname.endsWith(".mp4")) return;

  // Serve immutable /assets/ and manifest.json cache-first; let HTML navigate cleanly without SW startup wait
  if (!url.pathname.startsWith("/assets/") && url.pathname !== "/manifest.json") return;

  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const cached = await cache.match(event.request);
      if (cached) return cached;
      const fresh = await fetch(event.request);
      if (fresh.status === 200) cache.put(event.request, fresh.clone());
      return fresh;
    })
  );
});
