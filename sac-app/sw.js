/* 공개 미리보기 종료 — 기존 SAC 전용 서비스 워커·캐시(vsac-*) 해제용 */
self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    try {
      const keys = await caches.keys();
      await Promise.all(
        keys.filter((k) => /^vsac-/i.test(k)).map((k) => caches.delete(k))
      );
    } catch (e) {}
    try {
      await self.registration.unregister();
    } catch (e) {}
  })());
});
