/* Public portfolio only. Each worker keeps its own matching HTML and JS shell. */
const CACHE = "celestial-portfolio-" + "__BUILD_VERSION__";
const CORE = [
  "/",
  "/favicon.svg",
  "/site.webmanifest",
  "/icon-192.png",
  "/icon-512.png",
  "/icon-maskable-512.png",
  "/images/celestial-gate-mobile.webp",
  "/images/celestial-gate.webp",
  "/images/projects/luna-cafe-pos.webp",
  "/images/projects/koupreng-marketing.webp",
  /* __BUILD_ASSETS__ */
];
self.addEventListener("install", (event) => {
  // Installation succeeds only when all files needed to read the portfolio exist.
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(CORE)));
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter(
            (key) => key.startsWith("celestial-portfolio-") && key !== CACHE,
          )
          .map((key) => caches.delete(key)),
      );
      await self.clients.claim();
    })(),
  );
});
self.addEventListener("message", (event) => {
  if (event.data?.type === "SKIP_WAITING") {
    self.skipWaiting();
    return;
  }
  if (event.data?.type !== "CACHE_STATUS") return;
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      const saved = await Promise.all(
        CORE.map((url) => cache.match(url, { ignoreVary: true })),
      );
      event.source?.postMessage({
        type: "CACHE_READY",
        ready: saved.every(Boolean),
      });
    })(),
  );
});
self.addEventListener("fetch", (event) => {
  const request = event.request,
    url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  if (request.mode === "navigate" && url.pathname === "/") {
    // A waiting update never pairs new HTML with an older JavaScript cache.
    event.respondWith(
      caches
        .open(CACHE)
        .then(
          async (cache) =>
            (await cache.match("/", { ignoreVary: true })) || fetch(request),
        ),
    );
    return;
  }
  if (
    !/^\/(assets|images)\//.test(url.pathname) &&
    !CORE.includes(url.pathname)
  )
    return;
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      // These are public, same-origin static files; Origin does not alter content.
      const hit = await cache.match(request, { ignoreVary: true });
      if (hit) return hit;
      const response = await fetch(request);
      if (
        response.ok &&
        response.type === "basic" &&
        CORE.includes(url.pathname)
      ) {
        try {
          await cache.put(request, response.clone());
        } catch {
          /* Storage can be full. */
        }
      }
      return response;
    })(),
  );
});
