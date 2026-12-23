/*
 * Service worker of Trường An Phong Hoa Lục.
 * pwa/serviceWorkerPlugin.ts fills in the two placeholders at build time and writes dist/sw.js.
 *
 * - Page: network first, so a new release shows on the next launch; the saved copy is used offline.
 * - Built JS/CSS (all HSK lesson text): saved on install, one cache per release. A new worker waits until
 *   the old tabs are closed, so an open page never loses the chunks it still has to load.
 * - Comic pictures: saved as they are viewed, refreshed in the background, oldest dropped first.
 * - /api (AI), Firebase, audio and range requests are never touched.
 */
const VERSION = '__SW_VERSION__';
const PRECACHE = __SW_PRECACHE__;

const SHELL_CACHE = `ta-shell-${VERSION}`;
const IMAGE_CACHE = 'ta-images-v1';
const FONT_CACHE = 'ta-fonts-v1';
const MAX_IMAGES = 240;
const MAX_FONTS = 160;
const PAGE_TIMEOUT_MS = 4000;

const precached = new Set(PRECACHE);

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((cache) => cache.addAll(PRECACHE.map((url) => new Request(url, { cache: 'no-cache' }))))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keep = new Set([SHELL_CACHE, IMAGE_CACHE, FONT_CACHE]);
      const names = await caches.keys();
      await Promise.all(names.filter((n) => n.startsWith('ta-') && !keep.has(n)).map((n) => caches.delete(n)));
      await self.clients.claim();
    })()
  );
});

function cacheRuleFor(url) {
  if (url.origin === self.location.origin) {
    return /^\/assets\/.+\.(?:webp|png|jpe?g|svg|avif)$/i.test(url.pathname) ? [IMAGE_CACHE, MAX_IMAGES] : null;
  }
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') return [FONT_CACHE, MAX_FONTS];
  return null;
}

async function save(cacheName, limit, request, response) {
  try {
    const cache = await caches.open(cacheName);
    await cache.put(request, response);
    const keys = await cache.keys();
    await Promise.all(keys.slice(0, Math.max(0, keys.length - limit)).map((key) => cache.delete(key)));
  } catch {
    // Storage full or blocked: the page still gets its response from the network.
  }
}

async function openPage(request) {
  const network = fetch(request);
  network.catch(() => {});
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error('timeout')), PAGE_TIMEOUT_MS);
  });
  try {
    return await Promise.race([network, timeout]);
  } catch {
    const shell = await (await caches.open(SHELL_CACHE)).match('/index.html', { ignoreVary: true });
    return shell || network;
  } finally {
    clearTimeout(timer);
  }
}

async function fromShell(request) {
  const hit = await (await caches.open(SHELL_CACHE)).match(request, { ignoreVary: true });
  return hit || fetch(request);
}

function cachedThenRefresh(event, [cacheName, limit]) {
  const { request } = event;
  const cached = caches.open(cacheName).then((cache) => cache.match(request, { ignoreVary: true }));
  const refreshed = Promise.all([cached, fetch(request)]).then(async ([old, response]) => {
    const etag = response.headers.get('etag');
    const unchanged = old && etag && old.headers.get('etag') === etag;
    if (response.ok && !unchanged) await save(cacheName, limit, request, response.clone());
    return response;
  });
  event.waitUntil(refreshed.catch(() => {}));
  return cached.then((hit) => hit || refreshed);
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || request.headers.has('range')) return;
  const url = new URL(request.url);
  const sameOrigin = url.origin === self.location.origin;
  if (sameOrigin && /^\/(?:api|__)\//.test(url.pathname)) return;

  if (request.mode === 'navigate') {
    if (sameOrigin) event.respondWith(openPage(request));
    return;
  }
  if (sameOrigin && precached.has(url.pathname)) {
    event.respondWith(fromShell(request));
    return;
  }
  const rule = cacheRuleFor(url);
  if (rule) event.respondWith(cachedThenRefresh(event, rule));
});

// The first visit loads its pictures and fonts before this worker is in control.
// The page sends their addresses once so that the very first lesson also opens offline.
self.addEventListener('message', (event) => {
  if (event.data?.type !== 'warm' || !Array.isArray(event.data.urls)) return;
  event.waitUntil(
    Promise.all(
      event.data.urls.slice(0, MAX_IMAGES).map(async (href) => {
        try {
          const url = new URL(href);
          const rule = cacheRuleFor(url);
          if (!rule || precached.has(url.pathname)) return;
          const [cacheName, limit] = rule;
          if (await (await caches.open(cacheName)).match(url.href, { ignoreVary: true })) return;
          const response = await fetch(url.href);
          if (response.ok) await save(cacheName, limit, url.href, response);
        } catch {
          // Best effort.
        }
      })
    )
  );
});
