const CACHE_NAME = "tracker-v26";
const APP_VERSION = "20261221-26";
const APP_SHELL = [
  "./",
  "./index.html",
  "./styles.css?v=20261221-26",
  "./routine.js?v=20261221-26",
  "./app.js?v=20261221-26",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/maskable-icon-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/favicon.png"
];

self.addEventListener("install", (event) => {
  // Fetch the shell fresh (bypass HTTP cache) so a new version never
  // precaches stale files. Do not skipWaiting here: the installed app
  // shows "New version available" and the user taps Update app.
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      cache.addAll(APP_SHELL.map((url) => new Request(url, { cache: "reload" })))
    )
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Network-first with cache bypass: online always gets the latest files,
  // offline falls back to the cached shell. Personal data is never here;
  // it lives in the TrackerData folder / browser storage, untouched by
  // cache updates.
  event.respondWith(
    fetch(event.request, { cache: "reload" })
      .then((response) => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(async () => {
        // Exact match only for versioned JS/CSS. ignoreSearch here could
        // silently serve an older app.js/routine.js for a newer page,
        // which is how mixed-version runtime failures happen.
        const exact = await caches.match(event.request);
        if (exact) return exact;
        if (event.request.mode === "navigate") {
          return (await caches.match("./index.html")) || (await caches.match("./"));
        }
        return Response.error();
      })
  );
});

self.addEventListener("message", (event) => {
  if (!event.data) return;
  if (event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
  if (event.data.type === "GET_VERSION" && event.ports && event.ports[0]) {
    event.ports[0].postMessage({ type: "VERSION", version: APP_VERSION, cacheName: CACHE_NAME });
  }
});
