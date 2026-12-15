/*
 * Service worker – học offline.
 * - File tĩnh (JS/CSS/font đã băm tên, dữ liệu nét chữ): lấy trong bộ nhớ trước, không có mới tải.
 * - Trang: luôn lấy bản mới khi có mạng và lưu lại; mất mạng thì mở bản đã lưu, không có thì trang /offline.
 * - Không đụng tới yêu cầu gửi dữ liệu (server action, đăng nhập, API).
 * Đổi VERSION khi đổi cách lưu; tên cache trang phải khớp PAGES_CACHE trong src/lib/offline.ts.
 */
const VERSION = "v1";
const STATIC_CACHE = `ntt-static-${VERSION}`;
const PAGES_CACHE = `ntt-pages-${VERSION}`;
/** Trang /offline để riêng: không bị xoá khi đăng xuất, không bị cắt bớt khi bộ nhớ đầy. */
const SHELL_CACHE = `ntt-shell-${VERSION}`;
const OFFLINE_URL = "/offline";
const MAX_PAGES = 120;
const MAX_STATIC = 600;

/** Trang có thông tin riêng tư hoặc chỉ dùng khi có mạng – không lưu. */
const NO_STORE = [/^\/admin/, /^\/api\//, /^\/dang-nhap/, /^\/dang-ky/, /^\/quen-mat-khau/, /^\/dat-lai-mat-khau/, /^\/nang-cap/, /^\/huy-nhac-hoc/, /^\/tai-khoan/];
const ASSET_RE = /\/_next\/static\/[^"'\s\\)]+/g;

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      // Lưu sẵn trang /offline cùng file JS/CSS của nó
      try {
        const res = await fetch(OFFLINE_URL, { cache: "reload" });
        if (res.ok) {
          const html = await res.clone().text();
          await (await caches.open(SHELL_CACHE)).put(OFFLINE_URL, res);
          const statics = await caches.open(STATIC_CACHE);
          await Promise.all([...new Set(html.match(ASSET_RE) ?? [])].map((u) => statics.add(u).catch(() => undefined)));
        }
      } catch {
        // cài lại ở lần sau
      }
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keep = [STATIC_CACHE, PAGES_CACHE, SHELL_CACHE];
      for (const key of await caches.keys()) if (key.startsWith("ntt-") && !keep.includes(key)) await caches.delete(key);
      await self.clients.claim();
    })(),
  );
});

async function trim(cacheName, max) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  for (const key of keys.slice(0, Math.max(0, keys.length - max))) await cache.delete(key);
}

async function cacheFirst(request) {
  const cache = await caches.open(STATIC_CACHE);
  const hit = await cache.match(request, { ignoreVary: true });
  if (hit) return hit;
  const res = await fetch(request);
  if (res.ok) {
    await cache.put(request, res.clone());
    void trim(STATIC_CACHE, MAX_STATIC);
  }
  return res;
}

async function staleWhileRevalidate(request) {
  const cache = await caches.open(STATIC_CACHE);
  const hit = await cache.match(request, { ignoreVary: true });
  const fresh = fetch(request)
    .then((res) => {
      if (res.ok) void cache.put(request, res.clone());
      return res;
    })
    .catch(() => undefined);
  return hit ?? (await fresh) ?? Response.error();
}

/** Trang /offline: lấy bản mới khi có mạng (để khớp bản build mới), lưu vào SHELL_CACHE. */
async function offlinePage(request) {
  const cache = await caches.open(SHELL_CACHE);
  try {
    const res = await fetch(request);
    if (res.ok) {
      await cache.put(OFFLINE_URL, res.clone());
      const html = await res.clone().text();
      const statics = await caches.open(STATIC_CACHE);
      for (const u of new Set(html.match(ASSET_RE) ?? [])) if (!(await statics.match(u))) await statics.add(u).catch(() => undefined);
    }
    return res;
  } catch {
    return (await cache.match(OFFLINE_URL, { ignoreVary: true })) || Response.error();
  }
}

function isHtml(res) {
  return (res.headers.get("content-type") || "").includes("text/html");
}

async function page(request, url) {
  const cache = await caches.open(PAGES_CACHE);
  try {
    const res = await fetch(request);
    if (res.ok && !res.redirected && isHtml(res) && !NO_STORE.some((re) => re.test(url.pathname))) {
      await cache.put(url.href, res.clone());
      void trim(PAGES_CACHE, MAX_PAGES);
    }
    return res;
  } catch {
    return (
      (await cache.match(url.href, { ignoreVary: true })) ||
      (await cache.match(url.href, { ignoreVary: true, ignoreSearch: true })) ||
      (await (await caches.open(SHELL_CACHE)).match(OFFLINE_URL, { ignoreVary: true })) ||
      Response.error()
    );
  }
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/hanzi/")) {
    event.respondWith(cacheFirst(request));
  } else if (url.pathname.startsWith("/audio/") || url.pathname.startsWith("/icon/") || url.pathname === "/manifest.webmanifest") {
    event.respondWith(staleWhileRevalidate(request));
  } else if (url.pathname === OFFLINE_URL) {
    event.respondWith(offlinePage(request));
  } else if (request.mode === "navigate") {
    event.respondWith(page(request, url));
  }
  // Còn lại (dữ liệu chuyển trang RSC, API, ảnh…) đi thẳng ra mạng như bình thường.
});
