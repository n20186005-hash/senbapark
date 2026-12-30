const CACHE = 'senba-park-v1';

const KAIRAKUEN_PATHS = new Set([
  '/nearby/kairakuen',
  '/nearby/kairakuen/',
  '/nearby/kairakuen.html',
  '/nearby/kairakuen/index.html',
]);

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  if (url.origin === self.location.origin && KAIRAKUEN_PATHS.has(url.pathname)) {
    event.respondWith(
      fetch(event.request, { cache: 'no-store' }).catch(() => new Response(
        '偕楽園の最新の入園案内を取得できませんでした。通信環境を確認してから、もう一度お試しください。',
        {
          status: 503,
          headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
        }
      ))
    );
    return;
  }

  event.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const cached = await cache.match(event.request);
      const fetched = fetch(event.request)
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            cache.put(event.request, response.clone());
          }
          return response;
        })
        .catch(() => cached);
      return cached || fetched;
    })
  );
});
