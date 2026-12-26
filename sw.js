const CACHE = "dash-v2";
self.addEventListener("install", e => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  const key = url.origin + url.pathname;
  // 화면은 저장된 것을 쓰지 않고 바뀌었는지 매번 물어본다. GitHub Pages는 10분까지 옛 화면을 쓰라고 하기 때문이다
  const ask = e.request.mode === "navigate" ? fetch(e.request.url, {cache: "no-cache"}) : fetch(e.request);
  e.respondWith(ask.then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(key, copy)); }
    return res;
  }).catch(() => caches.match(key)));
});
