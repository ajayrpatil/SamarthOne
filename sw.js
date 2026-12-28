self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

self.addEventListener("fetch", (event) => {
  event.respondWith(
    fetch(event.request).catch(() =>
      new Response(
        "<!doctype html><html><body style='font-family:sans-serif;text-align:center;padding:40px'><h3>You are offline</h3><p>Please check your internet connection and reopen the app.</p></body></html>",
        { headers: { "Content-Type": "text/html" } }
      )
    )
  );
});