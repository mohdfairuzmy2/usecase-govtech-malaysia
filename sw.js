const CACHE_NAME = 'govtech-usecase-v4';

const PRECACHE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/style.css',
  './js/data.js',
  './js/locale-en.js',
  './js/agency-display.js',
  './js/i18n.js',
  './js/app.js',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png'
];

const NETWORK_FIRST = [
  '/',
  '/index.html',
  '/css/style.css',
  '/js/data.js',
  '/js/locale-en.js',
  '/js/agency-display.js',
  '/js/i18n.js',
  '/js/app.js',
  '/manifest.webmanifest'
];

function pathKey(url) {
  const path = new URL(url).pathname.replace(/\/$/, '') || '/';
  const base = path.replace(/^\/usecase-govtech-malaysia/, '') || '/';
  return base.startsWith('/') ? base : `/${base}`;
}

function isNetworkFirst(request) {
  if (request.mode === 'navigate') return true;
  return NETWORK_FIRST.some(entry => pathKey(request.url).endsWith(entry.replace(/^\./, '')));
}

async function networkFirst(request) {
  try {
    const response = await fetch(request);
    if (response && response.status === 200 && response.type === 'basic') {
      const cache = await caches.open(CACHE_NAME);
      await cache.put(request, response.clone());
    }
    return response;
  } catch {
    return caches.match(request);
  }
}

async function staleWhileRevalidate(request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request);

  const network = fetch(request)
    .then(response => {
      if (response && response.status === 200 && response.type === 'basic') {
        cache.put(request, response.clone());
      }
      return response;
    })
    .catch(() => null);

  return cached || network;
}

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', event => {
  if (event.data === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  if (isNetworkFirst(event.request)) {
    event.respondWith(networkFirst(event.request));
    return;
  }

  event.respondWith(staleWhileRevalidate(event.request));
});
