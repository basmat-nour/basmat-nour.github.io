/* Basmat Nour - service worker (offline support) */
const VERSION = 'basmat-nour-v7';
const CACHE = 'bn-' + VERSION;

const CORE = [
  './',
  'index.html',
  'about.html',
  'news.html',
  'jusoor.html',
  'poland.html',
  'ehna.html',
  'ach.html',
  'board.html',
  'jusoor-schedule.html',
  'index-en.html',
  'about-en.html',
  'news-en.html',
  'jusoor-en.html',
  'poland-en.html',
  'ehna-en.html',
  'ach-en.html',
  'board-en.html',
  'jusoor-schedule-en.html',
  'style.css',
  'pwa.js',
  'logo-basmat.png',
  'logo-jusoor.png',
  'nsa-400.woff',
  'icon-192-lockup.png',
  'icon-512-lockup.png',
  'icon-maskable-512-lockup.png',
  'apple-touch-icon-180.png',
  'favicon-32.png',
  'h3.jpg', 'h4.jpg', 'h5.jpg', 'h6.jpg', 'h7.jpg',
  'a1.jpg', 'a2.jpg', 'a8.jpg',
  'gov-solidarity.png', 'gov-youth.png',
  'sponsor-algood.jpg', 'sponsor-juhayna.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.all(CORE.map((url) =>
      cache.add(new Request(url, { cache: 'reload' })).catch(() => null)
    ));
    self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
    if (self.registration.navigationPreload) {
      try { await self.registration.navigationPreload.enable(); } catch (e) {}
    }
    await self.clients.claim();
  })());
});

const NET_TIMEOUT = 6000;

function timeout(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function networkFirst(event) {
  const request = event.request;
  const cache = await caches.open(CACHE);
  try {
    let preload = null;
    try { preload = await event.preloadResponse; } catch (e) {}
    const response = preload || await Promise.race([
      fetch(request),
      timeout(NET_TIMEOUT).then(() => { throw new Error('timeout'); })
    ]);
    if (response && response.ok) cache.put(request, response.clone());
    return response;
  } catch (e) {
    const cached = await cache.match(request, { ignoreSearch: true });
    if (cached) return cached;
    const shell = await cache.match('index.html');
    if (shell) return shell;
    return new Response(
      '<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><title>بصمة نور</title><body style="font-family:system-ui;padding:40px;text-align:center"><h1>لا يوجد اتصال بالإنترنت</h1><p>افتح الصفحة مرة واحدة وانت متصل، وبعدها هتشتغل أوفلاين.</p></body></html>',
      { headers: { 'Content-Type': 'text/html; charset=utf-8' }, status: 503 }
    );
  }
}

/* The web app manifest is always fetched from the network: a cached copy makes
   Chrome install or update the app with an old icon and an old splash screen. */
async function manifestNetworkFirst(request) {
  try {
    const response = await fetch(request, { cache: 'no-cache' });
    if (response) return response;
  } catch (e) {}
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request, { ignoreSearch: true });
  if (cached) return cached;
  return new Response('', { status: 504, statusText: 'offline' });
}

async function cacheFirst(request) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request, { ignoreSearch: true });
  if (cached) {
    fetch(request).then((r) => { if (r && r.ok) cache.put(request, r.clone()); }).catch(() => {});
    return cached;
  }
  try {
    const response = await fetch(request);
    if (response && response.ok) cache.put(request, response.clone());
    return response;
  } catch (e) {
    return new Response('', { status: 504, statusText: 'offline' });
  }
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // facebook embeds etc: leave to network

  if (request.destination === 'manifest' || url.pathname.endsWith('/manifest.webmanifest')) {
    event.respondWith(manifestNetworkFirst(request));
    return;
  }

  if (request.mode === 'navigate') {
    event.respondWith(networkFirst(event));
    return;
  }
  event.respondWith(cacheFirst(request));
});
