/* MCDC حج — service worker.
   Caches ONLY static app-shell files. Never caches API responses, uploads or medical data. */
const CACHE = 'mcdc-shell-v17';
const SHELL = ['./', './index.html', './manifest.webmanifest', './assets/css/app.css', './assets/vendor/qrcode.js',
  './assets/js/data.js', './assets/js/core.js', './assets/js/i18n-data.js', './assets/js/mobile.js', './assets/js/views1.js', './assets/js/views2.js', './assets/js/views3.js', './assets/js/views4.js', './assets/js/idcards.js', './assets/js/livemap.js', './assets/js/apps.js', './assets/js/tour.js', './assets/js/boot.js', './assets/js/theme.js',
  './assets/fonts/cairo-arabic.woff2', './assets/fonts/cairo-latin.woff2', './assets/fonts/cairo-latin-ext.woff2',
  './assets/icons/icon.svg', './assets/icons/icon-192.png', './assets/icons/icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  // never cache API / health / uploads paths (future backend)
  if (/\/(api|health|uploads|documents)\//.test(url.pathname)) return;
  if (url.origin === location.origin) {
    // network-first: always fresh when online, cached shell when offline
    e.respondWith(fetch(e.request).then(res => { const cp = res.clone(); if (res.ok) caches.open(CACHE).then(c => c.put(e.request, cp)); return res; }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
  } else if (url.host.includes('fonts.')) {
    e.respondWith(caches.open(CACHE).then(c => c.match(e.request).then(r => r || fetch(e.request).then(res => { c.put(e.request, res.clone()); return res; }))));
  }
});
