/* ===========================================================
   sw.js — Service Worker for カブ価トラッカー
   Strategy: Cache-First with Network Fallback
   =========================================================== */

const CACHE_NAME = 'kabu-tracker-v1.1.2';

/* キャッシュ対象ファイルリスト */
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './favicon.ico',
  './favicon.svg',
  './favicon-96x96.png',
  './apple-touch-icon.png',
  './web-app-manifest-192x192.png',
  './web-app-manifest-512x512.png'
];

/* ---- install: 全リソースを事前キャッシュ ---- */
self.addEventListener('install', function (event) {
  console.log('[SW] Install — caching assets');
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(ASSETS_TO_CACHE);
    }).then(function () {
      /* 待機をスキップして即座にアクティブにする */
      return self.skipWaiting();
    })
  );
});

/* ---- activate: 古いキャッシュを削除 ---- */
self.addEventListener('activate', function (event) {
  console.log('[SW] Activate — cleaning old caches');
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys
          .filter(function (key) { return key !== CACHE_NAME; })
          .map(function (key) {
            console.log('[SW] Deleting old cache:', key);
            return caches.delete(key);
          })
      );
    }).then(function () {
      /* 新しい SW をすぐに全クライアントに適用 */
      return self.clients.claim();
    })
  );
});

/* ---- fetch: Cache-First with Network Fallback ---- */
self.addEventListener('fetch', function (event) {
  /* POST や chrome-extension などは無視 */
  if (event.request.method !== 'GET') return;
  if (!event.request.url.startsWith('http')) return;

  event.respondWith(
    caches.match(event.request).then(function (cachedResponse) {
      if (cachedResponse) {
        /* キャッシュヒット: バックグラウンドで更新 */
        const fetchPromise = fetch(event.request).then(function (networkResponse) {
          if (networkResponse && networkResponse.status === 200) {
            caches.open(CACHE_NAME).then(function (cache) {
              cache.put(event.request, networkResponse.clone());
            });
          }
          return networkResponse;
        }).catch(function () { /* オフラインでもキャッシュで対応済み */ });

        return cachedResponse;
      }

      /* キャッシュミス: ネットワークから取得してキャッシュに追加 */
      return fetch(event.request).then(function (networkResponse) {
        if (networkResponse && networkResponse.status === 200) {
          const responseClone = networkResponse.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put(event.request, responseClone);
          });
        }
        return networkResponse;
      }).catch(function (error) {
        console.warn('[SW] Fetch failed, no cache available:', error);
        /* オフライン時にindex.htmlをフォールバック表示 */
        return caches.match('./index.html');
      });
    })
  );
});
