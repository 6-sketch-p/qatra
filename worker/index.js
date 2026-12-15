/**
 * قطرة — سيرفر إشعارات الصلاة (Cloudflare Worker)
 *
 * بيشتغل لوحده من غير أي خدمة تانية:
 *   - بيستقبل اشتراك Web Push من التطبيق ويحفظه في Workers KV.
 *   - كل دقيقة بيحسب مواقيت الصلاة بنفس معادلة التطبيق (الهيئة المصرية العامة للمساحة)
 *     في التوقيت بتاع المشترك، وبيبعت إشعار وقت الأذان.
 *   - بيحترم اختيار المستخدم لكل صلاة، ومدة التنبيه قبل الأذان.
 *
 * الأسرار (بتتحط كـ Worker secrets، مش في الكود):
 *   VAPID_PRIVATE  = مفتاح VAPID الخاص (JSON/JWK)
 *   VAPID_PUBLIC   = مفتاح VAPID العام (base64url)
 *   VAPID_SUBJECT  = mailto:... أو رابط
 * والـ KV: SUBS
 */

const D2R = Math.PI / 180;
const PRAYERS = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
const NAMES = { fajr: 'الفجر', dhuhr: 'الظهر', asr: 'العصر', maghrib: 'المغرب', isha: 'العشاء' };

const fix = (v, base) => v - base * Math.floor(v / base);

function julian(year, month, day) {
    let y = year;
    let m = month;
    if (m <= 2) {
        y -= 1;
        m += 12;
    }
    const a = Math.floor(y / 100);
    const b = 2 - a + Math.floor(a / 4);
    return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + b - 1524.5;
}

function sunPosition(jd) {
    const d = jd - 2451545.0;
    const g = fix(357.529 + 0.98560028 * d, 360);
    const q = fix(280.459 + 0.98564736 * d, 360);
    const l = fix(q + 1.915 * Math.sin(g * D2R) + 0.02 * Math.sin(2 * g * D2R), 360);
    const e = 23.439 - 0.00000036 * d;
    const ra = fix(Math.atan2(Math.cos(e * D2R) * Math.sin(l * D2R), Math.cos(l * D2R)) / D2R, 360) / 15;
    return { declination: Math.asin(Math.sin(e * D2R) * Math.sin(l * D2R)) / D2R, equation: q / 15 - ra };
}

/** مواقيت اليوم بالدقايق من منتصف الليل المحلي — نفس كود التطبيق بالظبط */
function prayerMinutes(year, month, day, lat, lng, tzHours) {
    const jd = julian(year, month, day) - lng / (15 * 24);
    const sun = sunPosition(jd);
    const dhuhr = 12 + tzHours - lng / 15 - sun.equation;
    const latR = lat * D2R;
    const declR = sun.declination * D2R;
    const span = (angle) => {
        const x = (-Math.sin(angle * D2R) - Math.sin(declR) * Math.sin(latR)) / (Math.cos(declR) * Math.cos(latR));
        return Math.acos(Math.max(-1, Math.min(1, x))) / D2R / 15;
    };
    const asrAngle = -Math.atan(1 / (1 + Math.tan(Math.abs(latR - declR)))) / D2R;
    const raw = {
        fajr: dhuhr - span(19.5),
        sunrise: dhuhr - span(0.833),
        dhuhr: dhuhr,
        asr: dhuhr + span(asrAngle),
        maghrib: dhuhr + span(0.833),
        isha: dhuhr + span(17.5),
    };
    const out = {};
    Object.keys(raw).forEach((key) => {
        out[key] = Math.ceil(fix(raw[key], 24) * 60);
    });
    return out;
}

function formatTime(minutes) {
    const total = ((minutes % 1440) + 1440) % 1440;
    const hours24 = Math.floor(total / 60);
    const mins = total % 60;
    const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
    return hours12 + ':' + String(mins).padStart(2, '0') + ' ' + (hours24 < 12 ? 'ص' : 'م');
}

/** الوقت الحالي في توقيت المشترك: التاريخ المحلي + الدقايق + فرق التوقيت بالساعات */
function localNow(timeZone, now) {
    const dtf = new Intl.DateTimeFormat('en-US', {
        timeZone,
        hour12: false,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
    });
    const parts = {};
    for (const part of dtf.formatToParts(now)) parts[part.type] = part.value;
    const hour = Number(parts.hour) % 24;
    const asUTC = Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day), hour, Number(parts.minute), Number(parts.second));
    return {
        year: Number(parts.year),
        month: Number(parts.month),
        day: Number(parts.day),
        minutes: hour * 60 + Number(parts.minute) + Number(parts.second) / 60,
        offsetHours: (asUTC - now.getTime()) / 3600000,
    };
}

/* ---------- تشفير Web Push (aes128gcm) ---------- */
function b64urlToBytes(value) {
    const text = String(value).replace(/-/g, '+').replace(/_/g, '/');
    const padded = text + '='.repeat((4 - (text.length % 4)) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return bytes;
}

function bytesToB64url(bytes) {
    let binary = '';
    const view = new Uint8Array(bytes);
    for (let i = 0; i < view.length; i++) binary += String.fromCharCode(view[i]);
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function concatBytes(...arrays) {
    const total = arrays.reduce((sum, item) => sum + item.length, 0);
    const out = new Uint8Array(total);
    let offset = 0;
    for (const item of arrays) {
        out.set(item, offset);
        offset += item.length;
    }
    return out;
}

async function hkdf(salt, ikm, info, length) {
    const key = await crypto.subtle.importKey('raw', ikm, 'HKDF', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt, info }, key, length * 8);
    return new Uint8Array(bits);
}

async function encryptPushPayload(subscription, payloadText) {
    const uaPublic = b64urlToBytes(subscription.keys.p256dh);
    const authSecret = b64urlToBytes(subscription.keys.auth);
    const localKeys = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']);
    const localPublic = new Uint8Array(await crypto.subtle.exportKey('raw', localKeys.publicKey));
    const uaKey = await crypto.subtle.importKey('raw', uaPublic, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
    const shared = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: uaKey }, localKeys.privateKey, 256));

    const info = concatBytes(new TextEncoder().encode('WebPush: info\0'), uaPublic, localPublic);
    const ikm = await hkdf(authSecret, shared, info, 32);
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const cek = await hkdf(salt, ikm, new TextEncoder().encode('Content-Encoding: aes128gcm\0'), 16);
    const nonce = await hkdf(salt, ikm, new TextEncoder().encode('Content-Encoding: nonce\0'), 12);

    const record = concatBytes(new TextEncoder().encode(payloadText), new Uint8Array([2]));
    const aesKey = await crypto.subtle.importKey('raw', cek, 'AES-GCM', false, ['encrypt']);
    const ciphertext = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: nonce }, aesKey, record));

    const recordSize = new Uint8Array(4);
    new DataView(recordSize.buffer).setUint32(0, 4096);
    return concatBytes(salt, recordSize, new Uint8Array([localPublic.length]), localPublic, ciphertext);
}

async function vapidToken(env, endpoint) {
    const audience = new URL(endpoint).origin;
    const header = { typ: 'JWT', alg: 'ES256' };
    const payload = {
        aud: audience,
        exp: Math.floor(Date.now() / 1000) + 12 * 3600,
        sub: env.VAPID_SUBJECT || 'mailto:admin@example.com',
    };
    const encode = (object) => bytesToB64url(new TextEncoder().encode(JSON.stringify(object)));
    const signingInput = encode(header) + '.' + encode(payload);
    const key = await crypto.subtle.importKey('jwk', JSON.parse(env.VAPID_PRIVATE), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
    const signature = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, new TextEncoder().encode(signingInput));
    return signingInput + '.' + bytesToB64url(signature);
}

async function sendPush(env, subscription, payload) {
    const token = await vapidToken(env, subscription.endpoint);
    const body = await encryptPushPayload(subscription, JSON.stringify(payload));
    const response = await fetch(subscription.endpoint, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/octet-stream',
            'Content-Encoding': 'aes128gcm',
            'Content-Length': String(body.length),
            TTL: '3600',
            Urgency: 'high',
            Authorization: 'vapid t=' + token + ', k=' + env.VAPID_PUBLIC,
        },
        body,
    });
    return { status: response.status, gone: response.status === 404 || response.status === 410 };
}

/* ---------- تخزين الاشتراكات ---------- */
async function subKey(endpoint) {
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(endpoint));
    return 'sub:' + bytesToB64url(new Uint8Array(digest)).slice(0, 32);
}

const CORS = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
};

function json(data, status) {
    return new Response(JSON.stringify(data), {
        status: status || 200,
        headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8' }, CORS),
    });
}

export default {
    async fetch(request, env) {
        const url = new URL(request.url);
        if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });

        if (url.pathname === '/health') {
            const list = await env.SUBS.list({ limit: 1000 });
            return json({ ok: true, subscriptions: list.keys.length, time: new Date().toISOString() });
        }

        if (url.pathname === '/vapid') {
            return json({ key: env.VAPID_PUBLIC });
        }

        if (url.pathname === '/subscribe' && request.method === 'POST') {
            let body;
            try {
                body = await request.json();
            } catch (error) {
                return json({ ok: false, error: 'bad_json' }, 400);
            }
            const subscription = body && body.subscription;
            if (!subscription || !subscription.endpoint || !subscription.keys || !subscription.keys.p256dh || !subscription.keys.auth) {
                return json({ ok: false, error: 'missing_subscription' }, 400);
            }
            const record = {
                subscription: {
                    endpoint: subscription.endpoint,
                    keys: { p256dh: subscription.keys.p256dh, auth: subscription.keys.auth },
                },
                lat: Number(body.lat),
                lng: Number(body.lng),
                city: String(body.city || ''),
                tz: String(body.tz || 'Africa/Cairo'),
                prayers: body.prayers || {},
                remindBefore: Number(body.remindBefore || 0),
                updatedAt: Date.now(),
            };
            if (!isFinite(record.lat) || !isFinite(record.lng)) return json({ ok: false, error: 'missing_location' }, 400);
            const key = await subKey(subscription.endpoint);
            await env.SUBS.put(key, JSON.stringify(record));
            return json({ ok: true, key });
        }

        if (url.pathname === '/unsubscribe' && request.method === 'POST') {
            let body;
            try {
                body = await request.json();
            } catch (error) {
                return json({ ok: false, error: 'bad_json' }, 400);
            }
            if (!body || !body.endpoint) return json({ ok: false, error: 'missing_endpoint' }, 400);
            await env.SUBS.delete(await subKey(body.endpoint));
            return json({ ok: true });
        }

        return json({ ok: true, service: 'qatra-push' });
    },

    async scheduled(event, env) {
        const now = new Date(event && event.scheduledTime ? event.scheduledTime : Date.now());
        const list = await env.SUBS.list({ limit: 1000 });
        for (const entry of list.keys) {
            const record = await env.SUBS.get(entry.name, 'json');
            if (!record || !record.subscription) continue;
            let local;
            try {
                local = localNow(record.tz || 'Africa/Cairo', now);
            } catch (error) {
                local = localNow('Africa/Cairo', now);
            }
            const times = prayerMinutes(local.year, local.month, local.day, record.lat, record.lng, local.offsetHours);
            for (const prayer of PRAYERS) {
                if (record.prayers && record.prayers[prayer] === false) continue;
                const lead = Number(record.remindBefore || 0);
                const due = times[prayer] - lead;
                const diff = local.minutes - due;
                if (diff < -0.25 || diff > 1.25) continue;
                const marker = 'sent:' + entry.name + ':' + local.year + '-' + local.month + '-' + local.day + ':' + prayer;
                if (await env.SUBS.get(marker)) continue;
                await env.SUBS.put(marker, '1', { expirationTtl: 172800 });
                const title = lead > 0 ? NAMES[prayer] + ' بعد ' + lead + ' دقيقة' : 'أذان ' + NAMES[prayer];
                const body = NAMES[prayer] + ' ' + formatTime(times[prayer]) + (record.city ? ' — ' + record.city : '');
                try {
                    const result = await sendPush(env, record.subscription, {
                        title,
                        body,
                        url: './?tab=today',
                        tag: prayer,
                    });
                    if (result.gone) await env.SUBS.delete(entry.name);
                } catch (error) {
                    /* اشتراك بايظ — منسيبوش يعطّل الباقي */
                }
            }
        }
    },
};

export { prayerMinutes, localNow, formatTime, sendPush, encryptPushPayload, vapidToken, subKey };
