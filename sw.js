/* 電波がなくても「おはよう」を開けるようにする仕組み（Service Worker）
   ファイルを更新したら VERSION の数字を1つ上げてください。 */
const VERSION = 4;
const CACHE = 'ohayo-v' + VERSION;
const FILES = [
  './', 'index.html', 'manifest.webmanifest',
  'lang/ja.js', 'lang/en.js',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('ohayo-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* まずネットから最新を取り、つながらないときは保存しておいたものを使う */
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then(res => {
        if (res.ok || res.type === 'opaque') {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(e.request).then(r => r || caches.match('index.html')))
  );
});
