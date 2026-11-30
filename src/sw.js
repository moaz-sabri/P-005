// Offline shell. __VERSION__ and __ASSETS__ are filled in by scripts/build.mjs.
const CACHE = "notes-__VERSION__";
const ASSETS = __ASSETS__;

self.addEventListener("install", e => e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(ASSETS.map(a => new Request(a, { cache: "reload" })))).then(() => self.skipWaiting())));

// "task-timer-" is the cache of Notes 1.x.
self.addEventListener("activate", e => e.waitUntil(
    caches.keys()
        .then(keys => Promise.all(keys.filter(k => /^(notes|task-timer)-/.test(k) && k !== CACHE).map(k => caches.delete(k))))
        .then(() => self.clients.claim())));

// Only this build's own files are answered from the cache.
self.addEventListener("fetch", e => {
    if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
    e.respondWith(caches.open(CACHE)
        .then(c => c.match(e.request, { ignoreSearch: true }))
        .then(hit => hit || fetch(e.request)));
});
