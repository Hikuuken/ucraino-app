const CACHE_NAME = "ucraino-app-v6";
const APP_VERSION = "3.0.0";

const APP_FILES = [
  "./",
  "./index.html",
  "./styles.css?v=3.0.0",
  "./app.js?v=3.0.0",
  "./manifest.webmanifest",
  "./data/course.json?v=3.0.0",
  "./data/lessons.json?v=3.0.0",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_FILES))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) =>
      Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (
    event.request.method !== "GET" ||
    !event.request.url.startsWith(self.location.origin)
  ) {
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, copy);
          });
        }
        return response;
      })
      .catch(async () => {
        const directMatch = await caches.match(event.request);
        if (directMatch) return directMatch;

        const url = new URL(event.request.url);
        url.search = "";
        const unversionedMatch = await caches.match(url.toString());
        if (unversionedMatch) return unversionedMatch;

        if (event.request.mode === "navigate") {
          return caches.match("./index.html");
        }

        throw new Error("Risorsa non disponibile offline.");
      })
  );
});
