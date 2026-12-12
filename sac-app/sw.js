/* VERTEX SAC 학생선수 진단 — 오프라인 서비스 워커 (v0.2.2 / r3) */
const VERSION = "vsac-0.2.2-r3";
const CORE = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./pwa.js",
  "./offline.html",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-180.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    // 한 파일이 실패해도 나머지는 담는다(아이콘 등 부가 자산 때문에 설치가 통째로 깨지지 않게)
    await Promise.all(CORE.map(async (url) => {
      try { await cache.add(new Request(url, { cache: "reload" })); } catch (e) {}
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});

async function cachedShell() {
  const cache = await caches.open(VERSION);
  return (await cache.match("./index.html")) || (await cache.match("./")) || (await cache.match("./offline.html"));
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;   // 외부 요청은 손대지 않는다

  // 화면 이동: 네트워크 우선(3.5초) → 캐시된 앱 → 오프라인 안내
  if (req.mode === "navigate") {
    event.respondWith((async () => {
      const cache = await caches.open(VERSION);
      try {
        const fresh = await Promise.race([
          fetch(req),
          new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), 3500))
        ]);
        if (fresh && fresh.ok) cache.put("./index.html", fresh.clone());
        return fresh;
      } catch (e) {
        return (await cachedShell()) || Response.error();
      }
    })());
    return;
  }

  // 그 밖의 자산: 캐시 우선 + 백그라운드 갱신
  event.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const hit = await cache.match(req, { ignoreSearch: true });
    const network = fetch(req).then((res) => {
      if (res && res.ok) cache.put(req, res.clone());
      return res;
    }).catch(() => null);
    return hit || (await network) || Response.error();
  })());
});
