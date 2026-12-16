/* قطرة — service worker: بيخلي التطبيق يفتح من غير إنترنت + بيستقبل الإشعارات.
   قاعدة مهمة: مفيش رد فاشل بيتحفظ. قبل كده أي رد غلط (زي 429 من API) كان بيتخزن
   وبيفضل يترجع للأبد، فالحاجة اللي فشلت مرة كانت بتفضل فاشلة حتى والنت شغال. */
const CACHE = 'qatra-v9';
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
/* ملفات الكود: الشبكة الأول عشان أي تعديل يوصل فورًا، والكاش بديل لو النت وقع. */
const NETWORK_FIRST = /(^|\/)(index\.html|app\.js|style\.css)$/;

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

function remember(request, response) {
    if (!response || !response.ok) return;
    const copy = response.clone();
    caches.open(CACHE).then(function (cache) { cache.put(request, copy); }).catch(function () {});
}


/* الشبكة الأول، بس من غير ما نعلّق التطبيق: لو الشبكة اتأخرت أكتر من ٢.٥ ثانية
   بنفتح من المحفوظ فورًا، والتحديث بيكمل في الخلفية للمرة الجاية. */
function networkFirst(request) {
    return new Promise(function (resolve) {
        let settled = false;
        const done = function (response) {
            if (settled) return;
            settled = true;
            resolve(response);
        };
        const timer = setTimeout(function () {
            caches.match(request).then(function (cached) {
                if (cached) done(cached);
            });
        }, 2500);
        fetch(request, { cache: 'no-cache' }).then(function (response) {
            clearTimeout(timer);
            remember(request, response);
            done(response);
        }).catch(function () {
            clearTimeout(timer);
            caches.match(request).then(function (cached) {
                if (cached) return done(cached);
                if (request.mode === 'navigate') {
                    return caches.match('index.html').then(function (page) {
                        done(page || Response.error());
                    });
                }
                done(Response.error());
            });
        });
    });
}

self.addEventListener('fetch', function (event) {
    if (event.request.method !== 'GET') return;
    const url = new URL(event.request.url);

    /* حاجات برة الموقع (صوت التلاوة، سكريبتات فايربيز): المحفوظ لو موجود، وإلا الشبكة.
       مش بنحفظ أي حاجة هنا، عشان أي رد فاشل ما يقفلش الصوت أو السكريبت للأبد. */
    if (url.origin !== self.location.origin) {
        event.respondWith(
            caches.match(event.request).then(function (cached) {
                return cached || fetch(event.request);
            })
        );
        return;
    }

    if (NETWORK_FIRST.test(url.pathname)) {
        event.respondWith(networkFirst(event.request));
        return;
    }

    event.respondWith(
        caches.match(event.request).then(function (cached) {
            const fresh = fetch(event.request).then(function (response) {
                remember(event.request, response);
                return response;
            }).catch(function () {
                return cached || Response.error();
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
