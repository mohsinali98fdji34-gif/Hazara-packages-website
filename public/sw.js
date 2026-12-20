const CACHE_NAME = "hazara-packages-v36";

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

  // Never intercept API calls, byte-range, or MP4 video streams
  if (url.pathname.startsWith("/api/") || event.request.headers.get("range") || url.pathname.endsWith(".mp4")) return;

  // Fast Network-First (900ms fallback to cached shell) for HTML navigations so repeat loads stay instant
  if (event.request.mode === "navigate" || url.pathname === "/") {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match("/");
        const networkPromise = fetch(event.request)
          .then((fresh) => {
            if (fresh && fresh.status === 200) {
              cache.put("/", fresh.clone());
            }
            return fresh;
          })
          .catch(() => cached);

        if (!cached) return networkPromise;

        return Promise.race([
          networkPromise,
          new Promise((resolve) => setTimeout(() => resolve(cached), 900)),
        ]);
      })
    );
    return;
  }

  // Serve /assets/ and manifest.json cache-first with background refresh safety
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
