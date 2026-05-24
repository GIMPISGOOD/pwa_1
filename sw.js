// 缓存的名称和要缓存的资源列表
const CACHE_NAME = 'my-note-v1';
const urlsToCache = [
  'index.html',
  'style.css',
  'app.js',
  'manifest.json' // 如果不需要离线访问 manifest 可省略，但建议加上
];

// 安装事件：提前把所有文件缓存起来
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('缓存成功');
        return cache.addAll(urlsToCache);
      })
  );
});

// 拦截网络请求，优先用缓存
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // 缓存里有就直接返回，否则去网络取
        return response || fetch(event.request);
      })
  );
});