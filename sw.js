self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open("wagi-cache-v1").then((cache) =>
      cache.addAll(["index.html", "about.html", "services.html", "payments.html", "contact.html", "css/style.css", "js/script.js"])
    )
  );
});

self.addEventListener("fetch", (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});