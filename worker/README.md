# qatra-push — سيرفر إشعارات الصلاة

Cloudflare Worker واحد بيعمل كل حاجة:

- بيستقبل اشتراك Web Push من التطبيق (`POST /subscribe`) ويحفظه في Workers KV.
- كل دقيقة (Cron Trigger) بيحسب مواقيت الصلاة بنفس معادلة التطبيق
  (الهيئة المصرية العامة للمساحة: الفجر 19.5°، العشاء 17.5°) في توقيت المشترك.
- وقت الأذان بيبعت إشعار Web Push موقّع بـ VAPID ومشفّر (aes128gcm).
- بيحترم اختيار كل مستخدم لكل صلاة، وعدد دقايق التنبيه قبل الأذان.
- لو الاشتراك بقى غير صالح (404/410) بيتمسح لوحده.

## المسارات

| المسار | الوظيفة |
| --- | --- |
| `POST /subscribe` | `{subscription, lat, lng, city, tz, prayers, remindBefore}` |
| `POST /unsubscribe` | `{endpoint}` |
| `GET /health` | عدد الاشتراكات |
| `GET /vapid` | المفتاح العام |

## الأسرار (مش في الريبو)

```bash
npx wrangler secret put VAPID_PRIVATE   # مفتاح VAPID الخاص (JWK JSON)
npx wrangler secret put VAPID_PUBLIC    # المفتاح العام base64url
npx wrangler secret put VAPID_SUBJECT   # mailto:you@example.com
```

## النشر

```bash
npx wrangler kv namespace create SUBS   # يحط الـ id في wrangler.toml
npx wrangler deploy
```

بعد النشر، رابط الـ Worker بيتحط في `PUSH_API` جوه `app.js`، والمفتاح العام في `PUSH_VAPID`.

## ملاحظات

- الخطة المجانية بتسمح بـ Cron كل دقيقة و100 ألف قراءة KV في اليوم — كفاية لعدد كبير من المشتركين.
- الإشعار بيتبعت مرة واحدة لكل صلاة في اليوم (علامة `sent:` في KV بتمنع التكرار).
- المستخدم لازم يفتح التطبيق مرة ويضغط «فعّل إشعارات الخلفية» عشان يشترك.
