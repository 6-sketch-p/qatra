# قطرة — نسخة جاهزة للنشر على GitHub Pages

دي نسخة **ثابتة** (static) من التطبيق: HTML + CSS + JavaScript، من غير أي build ولا مكتبات محتاجة تثبيت. ترفعها على GitHub وتشغّلها على Pages في ٥ دقايق.

## الملفات

| الملف | إيه ده |
| --- | --- |
| `index.html` | الصفحة، وفي أولها **كود فايربيز** اللي هتحط فيه بياناتك |
| `app.js` | كل التطبيق: المواقيت، السبحة، الأذكار، الختمة، والتخزين |
| `style.css` | الألوان والتصميم (نبيتي وذهبي) |
| `manifest.webmanifest` | ملف PWA عشان يتثبت على الشاشة الرئيسية |
| `sw.js` | service worker: يشتغل من غير إنترنت + يستقبل الإشعارات |
| `icon-192.png` / `icon-512.png` / `icon-maskable-512.png` | أيقونات التطبيق |
| `firebase-rules.json` | قواعد قاعدة البيانات — تنسخها زي ما هي في فايربيز |

---

## ١) ارفع الملفات على GitHub Pages

1. اعمل ريبو جديد اسمه `qatra` (Public).
2. ارفع كل ملفات الفولدر ده في **جذر الريبو** (مش جوه فولدر).
3. من الريبو: **Settings → Pages**.
4. تحت **Build and deployment**: اختار `Deploy from a branch`، والبرانش `main`، والفولدر `/ (root)`، واضغط **Save**.
5. استنى دقيقة، واللينك هيبقى: `https://USERNAME.github.io/qatra/`

> كل المسارات في الملفات نسبية (`app.js` مش `/app.js`)، فالتطبيق بيشتغل من أي فولدر أو دومين.

---

## ٢) اربطه بفايربيز (Realtime Database)

1. افتح [console.firebase.google.com](https://console.firebase.google.com) واعمل مشروع جديد.
2. من القائمة: **Build → Realtime Database → Create Database**، واختار أقرب منطقة (زي `europe-west1`)، وابدأ في **Test mode** مؤقتًا.
3. من **Project settings (⚙️) → Your apps → Web app** (`</>`): سجّل تطبيق، وهيديك كود فيه `apiKey` و `appId` وغيرهم. وانسخ كمان **databaseURL** من صفحة Realtime Database (زي `https://PROJECT-default-rtdb.europe-west1.firebasedatabase.app`).
4. افتح `index.html`، وفي أول الملف هتلاقي البلوك ده — حط القيم مكان `PASTE`:

```js
window.QATRA_FIREBASE = {
  apiKey: "PASTE_API_KEY",
  authDomain: "PASTE.firebaseapp.com",
  databaseURL: "https://PASTE-default-rtdb.firebaseio.com",
  projectId: "PASTE",
  storageBucket: "PASTE.appspot.com",
  messagingSenderId: "PASTE",
  appId: "PASTE"
};
```

5. **مهم:** من **Authentication → Sign-in method** فعّل **Anonymous**. التطبيق بيعمل دخول مجهول تلقائيًا، وكل مستخدم بيشوف بياناته هو بس.
6. من **Realtime Database → Rules**: امسح اللي موجود والصق محتوى `firebase-rules.json`:

```json
{
  "rules": {
    "users": {
      "$uid": {
        ".read": "auth != null && auth.uid === $uid",
        ".write": "auth != null && auth.uid === $uid"
      }
    }
  }
}
```

كده كل مستخدم يقدر يقرأ ويكتب **تحت اسمه هو بس**. من غير الخطوة دي القاعدة هتفضل مفتوحة للكل (Test mode) وده خطر.

**شكل البيانات:** كل مستخدم له عقدة واحدة:

```
users/
  {uid}/
    name: "يوسف"
    phone: "+201123543649"
    updatedAt: 1765840000000
    state/
      total: 165
      prayed/  "2026-12-15": ["fajr","dhuhr","asr"]
      days/    "2026-12-15": 33
      adhkar/  "2026-12-15|m1": 1
      khatmaDone/ "1": 1
      sadaqa/  "2026-12-15": 2
      city, remind, target, dhikr, count, perMonth, khatmaStart, user
```

المزامنة: التطبيق بيحفظ على الجهاز فورًا، وبعدين بيبعت لفايربيز. لو الجهاز فتح على نسخة أحدث من القاعدة، بياخدها.

---

## ٣) الإشعارات: إيه اللي ممكن فعلاً

| النوع | شغال من غير سيرفر؟ | التفاصيل |
| --- | --- | --- |
| إشعار والتطبيق **فاتح** (تنبيه قبل الأذان، إشعار «صليت؟») | ✅ أيوه | `sw.js` بيعرض الإشعار، والتطبيق بيفحص الوقت كل ٣٠ ثانية. ده اللي متظبط دلوقتي. |
| إشعار والتطبيق **مقفول** (Push حقيقي) | ❌ لأ | محتاج سيرفر صغير يبعت Push بـ VAPID، أو Firebase Cloud Functions + FCM. الـ `sw.js` جاهز يستقبل (`push` event)، بس محتاج اللي يبعته. |
| إشعار على **آيفون** | ⚠️ بشروط | لازم المستخدم يضيف التطبيق على الشاشة الرئيسية الأول (iOS 16.4+). |

### لو عايز Push حقيقي (اختياري)

أقصر طريق من غير ما تدفع:

1. اعمل مفتاح VAPID:
   ```bash
   npx web-push generate-vapid-keys
   ```
2. حط المفتاح العام في `app.js` (جنب `subscribe`)، وخزّن الاشتراك في فايربيز تحت `users/{uid}/push`.
3. اعمل Cloudflare Worker مجاني عليه Cron كل ٥ دقايق: بيقرأ المستخدمين، بيحسب ميعاد الأذان، وبيبعت `web-push` للمشتركين.
4. أو أسهل: Firebase Cloud Functions (خطة Blaze، والاستخدام الصغير بيكاد يكون مجاني) + FCM.

من غير أي حاجة من دي، الإشعارات هتشتغل وانت فاتح التطبيق — وده كفاية لنسخة أولى.

---

## ٤) تعديلات سريعة

- **اسم التطبيق:** أول سطر في `app.js`: `const APP_NAME = 'قطرة';` + نفس الاسم في `index.html` و `manifest.webmanifest`.
- **الألوان:** أول البلوك في `style.css` (`--burgundy` و `--gold`).
- **المدن:** مصفوفة `CITIES` في `app.js` (الإحداثيات lat/lng).
- **الرقم في تاب المالك:** `const OWNER = { name: '...', phone: '...' }`. **النسخة دي عامة** — متحطش رقمك الحقيقي لو اللينك هيتشارك.
- **طريقة المواقيت:** الهيئة المصرية العامة للمساحة (الفجر 19.5°، العشاء 17.5°) جوه `prayerTimes()`.

## ٥) تجربة سريعة على الكمبيوتر

```bash
cd qatra
python3 -m http.server 8000
# افتح http://localhost:8000
```

لازم سيرفر (مش دبل كليك على `index.html`) عشان الـ service worker والـ manifest يشتغلوا.
