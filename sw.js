/* Hava & Radar: yalnızca uygulama kabuğunu önbelleğe alır; hava API yanıtlarını asla cache-first sunmaz. */
const CACHE_NAME = "hava-radar-shell-v3";
const SHELL = ["./", "./index.html", "./styles.css", "./core.js", "./wind.js", "./app.js", "./manifest.webmanifest", "./icon.svg"];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  if (url.pathname.endsWith("/sw.js")) return;
  event.respondWith(fetch(request).then(response => {
    if (response && response.ok && (request.mode === "navigate" || SHELL.some(path => url.pathname.endsWith(path.replace("./", ""))))) {
      const copy = response.clone();
      caches.open(CACHE_NAME).then(cache => cache.put(request, copy)).catch(() => {});
    }
    return response;
  }).catch(async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    if (request.mode === "navigate") return caches.match("./index.html");
    throw new Error("Çevrimdışı kaynak bulunamadı");
  }));
});
