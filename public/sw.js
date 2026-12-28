// Eta service worker — offline-capable PWA shell.
// Same-origin only: never touches Supabase, Pi SDK, Google Translate or the
// Hacker News radar (cross-origin requests pass straight through).
const CACHE = "eta-cache-v1"
const PRECACHE = ["/", "/manifest.webmanifest", "/icon.svg"]

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()),
  )
})

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener("fetch", (event) => {
  const { request } = event
  if (request.method !== "GET") return
  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return // leave cross-origin alone

  // App navigations: network-first with an offline fallback to the cached shell.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((res) => {
          const copy = res.clone()
          caches.open(CACHE).then((c) => c.put("/", copy))
          return res
        })
        .catch(() => caches.match(request).then((m) => m || caches.match("/"))),
    )
    return
  }

  // Static assets: cache-first, then network (and cache the result).
  const isAsset = url.pathname.startsWith("/_next/") || /\.(css|js|svg|png|jpe?g|webp|woff2?)$/.test(url.pathname)
  if (!isAsset) return
  event.respondWith(
    caches.match(request).then((cached) =>
      cached ||
      fetch(request).then((res) => {
        if (res.ok) {
          const copy = res.clone()
          caches.open(CACHE).then((c) => c.put(request, copy))
        }
        return res
      }),
    ),
  )
})
