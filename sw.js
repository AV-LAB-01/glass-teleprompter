const CACHE_NAME = 'glass-teleprompter-v4-' + self.registration.scope;
const ASSETS = [
  './', './index.html', './demo.html', './manifest.json', './teleprompter-utils.js',
  './icon-192.png', './icon-512.png', './marketing.html', './privacy-policy.html', './terms.html',
  ...['en', 'es', 'fr', 'de', 'ja', 'ko', 'zh', 'pt', 'it', 'ar'].map(code => './locales/' + code + '.json')
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(CACHE_NAME).then(async cache => {
    const cached = await cache.match(e.request);
    const fetched = fetch(e.request).then(async res => {
      if (res.status === 200) await cache.put(e.request, res.clone()).catch(() => {});
      return res;
    }).catch(() => cached || Response.error());
    e.waitUntil(fetched.then(() => {}));
    return cached || fetched;
  }));
});
