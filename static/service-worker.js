importScripts(
  "https://storage.googleapis.com/workbox-cdn/releases/6.0.2/workbox-sw.js"
);

workbox.setConfig({ debug: false });

// Cache images from this website only. Requests to other sites (such as the
// Meta Pixel, which sends its data as an image request) are left alone, so
// the service worker never blocks them.
workbox.routing.registerRoute(
  ({ request, url }) =>
    request.destination === "image" && url.origin === self.location.origin,
  new workbox.strategies.NetworkFirst()
);
