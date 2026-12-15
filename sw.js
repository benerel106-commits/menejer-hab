/* ЭМЦ · Менежер & ХАБ туслах: апп хэлбэр (offline хуудас) */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(function () {
    return new Response('<meta charset="utf-8"><body style="font-family:Arial;padding:24px">' +
      '<h3>Интернэт алга байна 📶</h3><p>Сүлжээ сэргэмэгц дахин нээгээрэй.</p></body>',
      { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }));
});
