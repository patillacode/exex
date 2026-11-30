// Stale-while-revalidate: instant/offline loads, and the next load picks up new deploys.
const CACHE = "exex-v2";
const SHELL = [
  "/",
  "/static/css/app.css",
  "/static/js/main.js",
  "/static/js/game.js",
  "/static/js/audio.js",
  "/static/words.json",
  "/static/fonts/bricolage-grotesque-latin.woff2",
  "/static/fonts/bricolage-grotesque-latin-ext.woff2",
  "/static/images/favicon.svg",
  "/static/icons/icon-192.png",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin || url.pathname === "/health") return;
  e.respondWith(
    caches.open(CACHE).then(async (c) => {
      const hit = await c.match(e.request);
      const net = fetch(e.request, { cache: "no-cache" }).then((r) => {
        if (r.ok) c.put(e.request, r.clone());
        return r;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
