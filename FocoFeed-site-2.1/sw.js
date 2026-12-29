// Guarda a interface para o site abrir sem internet. Os vídeos vêm sempre do YouTube.
const CACHE = 'focofeed-b97949f5d47c'
const FILES = ["./","app.css","app.js","fonts.css","fonts/atkinson-hyperlegible-latin-400-normal.woff2","fonts/atkinson-hyperlegible-latin-700-normal.woff2","fonts/atkinson-hyperlegible-latin-ext-400-normal.woff2","fonts/atkinson-hyperlegible-latin-ext-700-normal.woff2","fonts/literata-latin-400-normal.woff2","fonts/literata-latin-600-normal.woff2","fonts/literata-latin-700-normal.woff2","fonts/literata-latin-ext-400-normal.woff2","fonts/literata-latin-ext-600-normal.woff2","fonts/literata-latin-ext-700-normal.woff2","fonts/schibsted-grotesk-latin-400-normal.woff2","fonts/schibsted-grotesk-latin-600-normal.woff2","fonts/schibsted-grotesk-latin-700-normal.woff2","fonts/schibsted-grotesk-latin-ext-400-normal.woff2","fonts/schibsted-grotesk-latin-ext-600-normal.woff2","fonts/schibsted-grotesk-latin-ext-700-normal.woff2","icon-180.png","icon-192.png","icon-512.png","icon-maskable.png","index.html","manifest.webmanifest","pip.html","pip.js"]

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()))
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((names) => Promise.all(names.filter((n) => n.startsWith('focofeed-') && n !== CACHE).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url)
  if (event.request.method !== 'GET' || url.origin !== self.location.origin) return
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((saved) => saved || fetch(event.request)),
  )
})
