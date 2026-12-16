/* قطرة — service worker: بيخلي التطبيق يفتح من غير إنترنت + بيستقبل الإشعارات. */
const CACHE = 'qatra-v6';
const SHELL = [
    './',
    'index.html',
    'app.js',
    'style.css',
    'manifest.webmanifest',
    'adhan.mp3',
    'icon-192.png',
    'icon-512.png',
    'https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js',
    'https://www.gstatic.com/firebasejs/10.12.2/firebase-database-compat.js',
    'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js'
];

self.addEventListener('install', function (event) {
    event.waitUntil(
        caches.open(CACHE).then(function (cache) {
            return Promise.all(SHELL.map(function (url) {
                return cache.add(url).catch(function () { /* لو ملف مش موجود، كمّل */ });
            }));
        }).then(function () { return self.skipWaiting(); })
    );
});

self.addEventListener('activate', function (event) {
    event.waitUntil(
        caches.keys().then(function (keys) {
            return Promise.all(keys.filter(function (key) { return key !== CACHE; }).map(function (key) {
                return caches.delete(key);
            }));
        }).then(function () { return self.clients.claim(); })
    );
});

self.addEventListener('fetch', function (event) {
    if (event.request.method !== 'GET') return;
    event.respondWith(
        caches.match(event.request).then(function (cached) {
            /* بنرجّع المحفوظ فورًا، وبنحدّثه في الخلفية — فالملف الجديد بيوصل من غير ما يقطع الاستخدام */
            const fresh = fetch(event.request).then(function (response) {
                const copy = response.clone();
                caches.open(CACHE).then(function (cache) { cache.put(event.request, copy); }).catch(function () {});
                return response;
            }).catch(function () {
                return cached || caches.match('index.html');
            });
            return cached || fresh;
        })
    );
});

/* إشعارات: دي بتشتغل لما السيرفر يبعت push (محتاج VAPID + سيرفر).
   وكمان بنستخدمها لإشعارات التطبيق وهو فاتح. */
self.addEventListener('push', function (event) {
    let data = { title: 'قطرة', body: 'وقت الذكر' };
    try { if (event.data) data = event.data.json(); } catch (e) {}
    const options = {
        body: data.body || '',
        icon: 'icon-192.png',
        badge: 'icon-192.png',
        lang: 'ar',
        dir: 'rtl',
        tag: data.tag || 'qatra',
        renotify: true,
        requireInteraction: true,
        vibrate: [200, 100, 200],
        data: { url: data.url || './' }
    };
    event.waitUntil(self.registration.showNotification(data.title || 'قطرة', options));
});

/* لو المتصفح جدّد الاشتراك لوحده */
self.addEventListener('pushsubscriptionchange', function (event) {
    event.waitUntil(Promise.resolve());
});

self.addEventListener('notificationclick', function (event) {
    event.notification.close();
    const target = (event.notification.data && event.notification.data.url) || './';
    event.waitUntil(
        self.clients.matchAll({ type: 'window' }).then(function (list) {
            for (let i = 0; i < list.length; i++) {
                if ('focus' in list[i]) return list[i].focus();
            }
            return self.clients.openWindow(target);
        })
    );
});
