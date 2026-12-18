const CACHE = "atc-weather-v10";
const ASSETS = ["./index.html", "./style.css", "./app.js", "./icon-192.png"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (/aviationweather|open-meteo|rainviewer|simbrief|googleapis|gstatic|jsdelivr|unpkg|tile.openstreetmap/.test(url.hostname)) {
    e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
    return;
  }
  e.respondWith(
    caches.match(e.request).then((c) => c || fetch(e.request).catch(() => caches.match("./index.html")))
  );
});
