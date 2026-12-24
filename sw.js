/* GitHub Pages 子目录兼容：把代码里遗留的 /xxx 根路径请求转到当前站点目录。 */
const base = new URL(self.registration.scope).pathname;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith(base)) return;
  if (!url.pathname.startsWith('/')) return;
  const fixed = new URL(base + url.pathname.slice(1) + url.search, url.origin);
  event.respondWith(fetch(fixed.toString(), { credentials: 'same-origin' }));
});
