// Service worker « Où danser cette nuit ? »
// Garde l'application utilisable hors connexion (liste, fiches, feu tricolore).
// La carte réelle reste en ligne car ses fonds viennent de serveurs externes.
const CACHE = "odcn-v3";

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)));
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // fonds de carte externes : réseau direct

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      const cached = await cache.match(request, { ignoreSearch: request.mode === "navigate" });

      const network = fetch(request)
        .then((response) => {
          if (response && response.ok) cache.put(request, response.clone());
          return response;
        })
        .catch(() => null);

      if (request.mode === "navigate") {
        try {
          const fresh = await network;
          if (fresh) return fresh;
        } catch {}
        return (
          cached ||
          (await cache.match("/index.html")) ||
          new Response("Hors connexion", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } })
        );
      }

      // Réseau d'abord (les mises à jour arrivent toujours), cache en secours
      // pour rester utilisable hors connexion.
      const fresh = await network;
      if (fresh) return fresh;
      if (cached) return cached;
      return new Response("", { status: 504 });
    })(),
  );
});
