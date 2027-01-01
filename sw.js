// Service worker: działanie offline. Pliki lokalne – najpierw sieć (świeże dane), potem pamięć podręczna.
const V = "trener-v3", FILES = ["./", "index.html", "css/style.css", "js/sources.js", "js/data.js", "js/media.js", "js/engine.js", "js/trainers.js", "js/weekly.js", "js/journal.js", "js/app.js", "img/ai-1.jpg", "img/gry-1.jpg", "img/gry-2.jpg", "img/iluzja-1.jpg", "img/iluzja-2.jpg", "img/klamstwa-1.jpg", "img/klamstwa-2.jpg", "img/liczenie-1.jpg", "img/liczenie-2.jpg", "img/negocjacje-1.jpg", "img/negocjacje-2.jpg", "img/pies-1.jpg", "img/pies-2.jpg", "img/psychologia-1.jpg", "img/psychologia-2.jpg", "img/rodzicielstwo-1.jpg", "img/rodzicielstwo-2.jpg", "img/schematy-1.jpg", "img/schematy-2.jpg", "img/storytelling-1.jpg", "img/storytelling-2.jpg", "img/zonglowanie-1.jpg", "img/zonglowanie-2.jpg", "icon.svg", "icon-180.png", "manifest.webmanifest"];
importScripts("js/engine.js","js/weekly.js");
self.addEventListener("install", e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => /^trener-v\d+$/.test(x) && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(V).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
