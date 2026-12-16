/* ══════════════════════════════════════════════════════════════════════
   قطرة — نسخة ثابتة (static) ترفعها على GitHub Pages.
   ملف واحد فيه كل حاجة: البيانات، حساب المواقيت، التخزين، والواجهة.
   مفيش build ولا مكتبات — عربي RTL وموبايل أولًا.
   ══════════════════════════════════════════════════════════════════════ */

/* ---------- ١) الإعدادات: غيّر من هنا بس ---------- */
const APP_NAME = 'قطرة';
/* تاب المالك/الأدمن: بيظهر بس لصاحب التطبيق.
   الرقم مش مكتوب هنا بشكل صريح — محفوظ كبصمة SHA-256 للرقم بعد توحيد شكله. */
const ADMIN_PHONE_HASH = '543c6beeec1629f7f977e193dd643724dbb4a09951baf542bfd995c839686d02';

const CITIES = [
    { id: 'balsfoura', name: 'بلصفورة، سوهاج', lat: 26.52383, lng: 31.73772 },
    { id: 'sohag', name: 'سوهاج', lat: 26.5591, lng: 31.6957 },
    { id: 'tanta', name: 'طنطا', lat: 30.7885, lng: 31.0019 },
    { id: 'cairo', name: 'القاهرة', lat: 30.0444, lng: 31.2357 },
    { id: 'alex', name: 'الإسكندرية', lat: 31.2001, lng: 29.9187 },
    { id: 'mansoura', name: 'المنصورة', lat: 31.0409, lng: 31.3785 },
    { id: 'zagazig', name: 'الزقازيق', lat: 30.5877, lng: 31.502 },
    { id: 'asyut', name: 'أسيوط', lat: 27.1809, lng: 31.1837 },
];
const DEFAULT_CITY = 'balsfoura';

/* إشعارات الخلفية (Web Push): رابط سيرفر الإشعارات + المفتاح العام.
   المفتاح ده عام ومش سر — المفتاح الخاص بيبقى في السيرفر بس. */
const PUSH_API = ''; // مثال: 'https://qatra-push.example.workers.dev'
const PUSH_VAPID = 'BFAdiB1IiZUGZPes0fG3qAFOPqBT6xnJTPL9mN5hiq_MAETJVpLKSZtuOZw_jEJxWVXR0mcW_c3vRznAdbYpsw';

const TASBIH = [
    { value: 'subhan', label: 'سبحان الله' },
    { value: 'hamd', label: 'الحمد لله' },
    { value: 'akbar', label: 'الله أكبر' },
    { value: 'tahlil', label: 'لا إله إلا الله' },
    { value: 'istighfar', label: 'أستغفر الله' },
];

const MORNING = [
    { id: 'm1', text: 'أصبحنا وأصبح الملك لله، والحمد لله', target: 1 },
    { id: 'm2', text: 'اللهم بك أصبحنا وبك أمسينا وبك نحيا وبك نموت وإليك النشور', target: 1 },
    { id: 'm3', text: 'سبحان الله وبحمده', target: 100 },
    { id: 'm4', text: 'أستغفر الله وأتوب إليه', target: 100 },
];
const EVENING = [
    { id: 'e1', text: 'أمسينا وأمسى الملك لله، والحمد لله', target: 1 },
    { id: 'e2', text: 'اللهم بك أمسينا وبك أصبحنا وبك نحيا وبك نموت وإليك المصير', target: 1 },
    { id: 'e3', text: 'سبحان الله وبحمده', target: 100 },
    { id: 'e4', text: 'لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير', target: 10 },
];
const SLEEP = [
    { id: 'n1', text: 'باسمك اللهم أموت وأحيا', target: 1 },
    { id: 'n2', text: 'اللهم قني عذابك يوم تبعث عبادك', target: 3 },
    { id: 'n3', text: 'سبحان الله والحمد لله والله أكبر', target: 33 },
];
const WAKE = [
    { id: 'w1', text: 'الحمد لله الذي أحيانا بعد ما أماتنا وإليه النشور', target: 1 },
    { id: 'w2', text: 'لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير', target: 1 },
    { id: 'w3', text: 'أستغفر الله وأتوب إليه', target: 10 },
];
const POST_PRAYER = [
    { id: 'pp1', text: 'سبحان الله', target: 33 },
    { id: 'pp2', text: 'الحمد لله', target: 33 },
    { id: 'pp3', text: 'الله أكبر', target: 34 },
];
const SALAH_SEQ = [
    { id: 'ps1', text: 'أَسْتَغْفِرُ اللهَ', times: 3, ref: 'رواه مسلم 591' },
    { id: 'ps2', text: 'اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ', times: 1, ref: 'رواه مسلم 591' },
    { id: 'pp1', text: 'سُبْحَانَ اللهِ', times: 33, ref: 'رواه البخاري 843' },
    { id: 'pp2', text: 'الْحَمْدُ لِلَّهِ', times: 33, ref: 'رواه البخاري 843' },
    { id: 'pp3', text: 'اللهُ أَكْبَرُ', times: 34, ref: 'رواه البخاري 843' },
    { id: 'ps4', text: 'آيَةُ الْكُرْسِيّ', times: 1, ref: 'سورة البقرة 255 — تُقرأ بعد كل صلاة مكتوبة', verse: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ' },
    { id: 'ps3', text: 'لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ', times: 1, ref: 'رواه مسلم 597' },
];
const TASHAHHUD = [
    { id: 't1', text: 'اللهم صل على محمد وعلى آل محمد، كما صليت على إبراهيم وعلى آل إبراهيم، إنك حميد مجيد', target: 1 },
    { id: 't2', text: 'اللهم إني أعوذ بك من عذاب القبر، ومن عذاب جهنم، ومن فتنة المحيا والممات، ومن فتنة المسيح الدجال', target: 1 },
    { id: 't3', text: 'اللهم إني ظلمت نفسي ظلما كثيرا، ولا يغفر الذنوب إلا أنت، فاغفر لي مغفرة من عندك وارحمني', target: 1 },
];
const ISTIFTAH = [
    { id: 'i1', text: 'سبحانك اللهم وبحمدك، وتبارك اسمك، وتعالى جدك، ولا إله غيرك', target: 1 },
    { id: 'i2', text: 'اللهم باعد بيني وبين خطاياي كما باعدت بين المشرق والمغرب', target: 1 },
];
const RUKU = [
    { id: 'r1', text: 'سبحان ربي العظيم', target: 3 },
    { id: 'r2', text: 'سبحانك اللهم ربنا وبحمدك، اللهم اغفر لي', target: 3 },
];
const SUJUD = [
    { id: 's1', text: 'سبحان ربي الأعلى', target: 3 },
    { id: 's2', text: 'اللهم اغفر لي ذنبي كله، دقه وجله، وأوله وآخره، وعلانيته وسره', target: 1 },
];
const ADHKAR_SETS = {
    wake: { label: 'أذكار الاستيقاظ', icon: 'sunrise', items: WAKE },
    morning: { label: 'أذكار الصباح', icon: 'sun', items: MORNING },
    evening: { label: 'أذكار المساء', icon: 'moon', items: EVENING },
    sleep: { label: 'أذكار قبل النوم', icon: 'bed', items: SLEEP },
    post: { label: 'أذكار بعد الصلاة', icon: 'mosque', items: POST_PRAYER },
    tashahhud: { label: 'أذكار بعد التشهد', icon: 'hands', items: TASHAHHUD },
    istiftah: { label: 'دعاء الاستفتاح', icon: 'book', items: ISTIFTAH },
    ruku: { label: 'الدعاء عند الركوع', icon: 'bow', items: RUKU },
    sujud: { label: 'الدعاء عند السجود', icon: 'sujud', items: SUJUD },
};

const VERSES = [
    { text: 'فإن مع العسر يسرا', source: 'الشرح 5' },
    { text: 'واذكر ربك إذا نسيت', source: 'الكهف 24' },
    { text: 'إن الله مع الصابرين', source: 'البقرة 153' },
    { text: 'ومن يتوكل على الله فهو حسبه', source: 'الطلاق 3' },
    { text: 'ألا بذكر الله تطمئن القلوب', source: 'الرعد 28' },
    { text: 'فاذكروني أذكركم', source: 'البقرة 152' },
    { text: 'وهو معكم أين ما كنتم', source: 'الحديد 4' },
];
const HADITHS = [
    { text: 'إنما الأعمال بالنيات، وإنما لكل امرئ ما نوى', source: 'متفق عليه' },
    { text: 'الدين النصيحة', source: 'رواه مسلم' },
    { text: 'من كان يؤمن بالله واليوم الآخر فليقل خيرا أو ليصمت', source: 'متفق عليه' },
    { text: 'لا يؤمن أحدكم حتى يحب لأخيه ما يحب لنفسه', source: 'متفق عليه' },
    { text: 'الطهور شطر الإيمان', source: 'رواه مسلم' },
    { text: 'اتق الله حيثما كنت، وأتبع السيئة الحسنة تمحها، وخالق الناس بخلق حسن', source: 'رواه الترمذي' },
];

/* ---------- ٣ب) نصائح دينية: آيات وأحاديث بنصها ومصدرها ---------- */
const TIPS = [
    { kind: 'ayah', text: 'فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ', ref: 'البقرة 152' },
    { kind: 'ayah', text: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ', ref: 'الرعد 28' },
    { kind: 'ayah', text: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا', ref: 'الشرح 5' },
    { kind: 'ayah', text: 'وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنْتُمُ الْأَعْلَوْنَ إِنْ كُنْتُمْ مُؤْمِنِينَ', ref: 'آل عمران 139' },
    { kind: 'ayah', text: 'إِنَّ الصَّلَاةَ تَنْهَىٰ عَنِ الْفَحْشَاءِ وَالْمُنْكَرِ', ref: 'العنكبوت 45' },
    { kind: 'ayah', text: 'وَمَنْ يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ', ref: 'الطلاق 3' },
    { kind: 'ayah', text: 'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا', ref: 'البقرة 286' },
    { kind: 'ayah', text: 'لَئِنْ شَكَرْتُمْ لَأَزِيدَنَّكُمْ', ref: 'إبراهيم 7' },
    { kind: 'ayah', text: 'إِنَّ اللَّهَ مَعَ الصَّابِرِينَ', ref: 'البقرة 153' },
    { kind: 'hadith', text: 'إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى', ref: 'متفق عليه — البخاري 1، مسلم 1907' },
    { kind: 'hadith', text: 'مَا نَقَصَتْ صَدَقَةٌ مِنْ مَالٍ وَمَا زَادَ اللَّهُ عَبْدًا بِعَفْوٍ إِلاَّ عِزًّا', ref: 'رواه مسلم 2588' },
    { kind: 'hadith', text: 'وَمَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُت', ref: 'متفق عليه — البخاري 6018، مسلم 47' },
    { kind: 'hadith', text: 'وَالْكَلِمَةُ الطَّيِّبَةُ صَدَقَة', ref: 'متفق عليه — البخاري 2989، مسلم 1009' },
    { kind: 'hadith', text: 'الدِّينُ النَّصِيحَة', ref: 'رواه مسلم 55' },
    { kind: 'naseeha', text: 'خد عادة واحدة صغيرة والتزمها كل يوم، أحسن من خطة كبيرة بتوقف بعد أسبوع.', ref: 'نصيحة — مش حديث' },
    { kind: 'naseeha', text: 'لو فاتك وردك، ارجع له في نفس اليوم بأقل حاجة تقدر عليها، ومتسيبهوش لبكرة.', ref: 'نصيحة — مش حديث' },
    { kind: 'naseeha', text: 'قبل ما تبدأ أي عمل، جدّد النية لله. النية بتغيّر قيمة العمل كله.', ref: 'نصيحة — مش حديث' }
];

const SEASONS = {
    rajab: { id: 'rajab', name: 'رجب', theme: 'الزرع', line: 'رجب موسم الزرع: كل ذكر بذرة، والإناء بيشربها.', wird: { id: 's-rajab', text: 'أستغفر الله وأتوب إليه', target: 100 } },
    shaban: { id: 'shaban', name: 'شعبان', theme: 'السقي', line: 'شعبان موسم السقي: الإناء بيتملي شوية كل يوم.', wird: { id: 's-shaban', text: 'لا إله إلا الله', target: 100 } },
    ramadan: { id: 'ramadan', name: 'رمضان', theme: 'الحصاد', line: 'رمضان موسم الحصاد: الختمة والتراويح.', wird: { id: 's-ramadan', text: 'سبحان الله وبحمده', target: 100 } },
};
const OFF_SEASON = { id: 'off', name: 'بين المواسم', theme: '', line: 'رجب الزرع، شعبان السقي، رمضان الحصاد. كل موسم ليه واجهته وورده.' };

const STAGES = [
    { at: 0, name: 'الإناء فاضي' },
    { at: 10, name: 'قطرة' },
    { at: 50, name: 'بلل' },
    { at: 150, name: 'ربع الإناء' },
    { at: 400, name: 'نص الإناء' },
    { at: 1000, name: 'إناء مليان' },
];

/* ---------- ٢) حساب مواقيت الصلاة (بدون إنترنت وبدون API) ---------- */
/* طريقة الهيئة المصرية العامة للمساحة: الفجر 19.5°، العشاء 17.5°. */
const PRAYERS = [
    { key: 'fajr', name: 'الفجر', short: 'ف' },
    { key: 'sunrise', name: 'الشروق', short: 'ش' },
    { key: 'dhuhr', name: 'الظهر', short: 'ظ' },
    { key: 'asr', name: 'العصر', short: 'ع' },
    { key: 'maghrib', name: 'المغرب', short: 'م' },
    { key: 'isha', name: 'العشاء', short: 'ش' },
];
const PRAYER_ONLY = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
const D2R = Math.PI / 180;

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

function prayerTimes(date, lat, lng) {
    const tz = -date.getTimezoneOffset() / 60;
    const jd = julian(date.getFullYear(), date.getMonth() + 1, date.getDate()) - lng / (15 * 24);
    const sun = sunPosition(jd);
    const dhuhr = 12 + tz - lng / 15 - sun.equation;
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

function nextPrayer(now, lat, lng) {
    const today = prayerTimes(now, lat, lng);
    const nowMinutes = now.getHours() * 60 + now.getMinutes() + now.getSeconds() / 60;
    for (let i = 0; i < PRAYER_ONLY.length; i++) {
        const key = PRAYER_ONLY[i];
        if (today[key] > nowMinutes) {
            const at = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0);
            at.setMinutes(today[key]);
            return { key: key, name: PRAYERS.find((p) => p.key === key).name, minutes: today[key], tomorrow: false, at: at };
        }
    }
    const t = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    const tomorrow = prayerTimes(t, lat, lng);
    const at = new Date(t.getFullYear(), t.getMonth(), t.getDate(), 0, 0, 0);
    at.setMinutes(tomorrow.fajr);
    return { key: 'fajr', name: 'الفجر', minutes: tomorrow.fajr, tomorrow: true, at: at };
}

function countdownLabel(ms) {
    if (ms <= 0) return 'الأذان دلوقتي';
    const totalMinutes = Math.ceil(ms / 60000);
    const hours = Math.floor(totalMinutes / 60);
    const mins = totalMinutes % 60;
    if (hours > 0 && mins > 0) return 'باقي ' + hours + ' س ' + mins + ' د';
    if (hours > 0) return 'باقي ' + hours + ' س';
    return 'باقي ' + mins + ' د';
}

function todayLabel(date) {
    try {
        const g = new Intl.DateTimeFormat('ar-EG-u-nu-latn', { weekday: 'long', day: 'numeric', month: 'long' }).format(date);
        const h = new Intl.DateTimeFormat('ar-EG-u-ca-islamic-umalqura-nu-latn', { day: 'numeric', month: 'long' }).format(date);
        return g + ' · ' + h;
    } catch (e) {
        return '';
    }
}

function hijriParts(date) {
    try {
        const parts = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(date);
        const read = (type) => Number((parts.find((p) => p.type === type) || { value: '0' }).value);
        return { year: read('year'), month: read('month'), day: read('day') };
    } catch (e) {
        return { year: 0, month: 0, day: 0 };
    }
}

function daysToNextHijriMonth(date) {
    const month = hijriParts(date).month;
    if (!month) return 0;
    for (let step = 1; step <= 40; step++) {
        const probe = new Date(date.getFullYear(), date.getMonth(), date.getDate() + step);
        if (hijriParts(probe).month !== month) return step;
    }
    return 0;
}

/* ---------- ٣) الختمة ---------- */
const JUZ_PER_KHATMA = 30;
const PAGES_PER_JUZ = 20;

function dayIndexOf(startDay, today) {
    if (!startDay) return 0;
    const start = new Date(startDay + 'T00:00:00');
    const now = new Date(today + 'T00:00:00');
    if (isNaN(start.getTime()) || isNaN(now.getTime())) return 0;
    return Math.max(0, Math.round((now.getTime() - start.getTime()) / 86400000));
}

function juzForDay(index, perMonth) {
    const list = [];
    for (let step = 0; step < perMonth; step++) list.push(((index * perMonth + step) % JUZ_PER_KHATMA) + 1);
    return list;
}

function juzLabel(list) {
    if (!list.length) return '';
    if (list.length === 1) return 'الجزء ' + list[0];
    return 'الأجزاء ' + list.slice(0, -1).join(' و ') + ' و ' + list[list.length - 1];
}

function finishLabel(startDay, perMonth) {
    if (!startDay || perMonth <= 0) return '';
    const start = new Date(startDay + 'T00:00:00');
    if (isNaN(start.getTime())) return '';
    const finish = new Date(start.getTime());
    finish.setDate(finish.getDate() + JUZ_PER_KHATMA - 1);
    try {
        return new Intl.DateTimeFormat('ar-EG-u-nu-latn', { weekday: 'long', day: 'numeric', month: 'long' }).format(finish);
    } catch (e) {
        return '';
    }
}

/* ---------- ٣ب) القبلة والتقويم: حسابات مساعدة ---------- */
const KAABA = { lat: 21.4225, lng: 39.8262 };
const HIJRI_MONTHS = ['محرم', 'صفر', 'ربيع الأول', 'ربيع الآخر', 'جمادى الأولى', 'جمادى الآخرة', 'رجب', 'شعبان', 'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة'];

function qiblaBearing(lat, lng) {
    const dLng = (KAABA.lng - lng) * D2R;
    const la1 = lat * D2R;
    const la2 = KAABA.lat * D2R;
    const y = Math.sin(dLng) * Math.cos(la2);
    const x = Math.cos(la1) * Math.sin(la2) - Math.sin(la1) * Math.cos(la2) * Math.cos(dLng);
    return (Math.atan2(y, x) / D2R + 360) % 360;
}

function distanceKm(lat, lng) {
    const R = 6371;
    const dLat = (KAABA.lat - lat) * D2R;
    const dLng = (KAABA.lng - lng) * D2R;
    const a = Math.pow(Math.sin(dLat / 2), 2)
        + Math.cos(lat * D2R) * Math.cos(KAABA.lat * D2R) * Math.pow(Math.sin(dLng / 2), 2);
    return 2 * R * Math.asin(Math.sqrt(a));
}

function hijriLabel(date) {
    const parts = hijriParts(date);
    if (!parts.year) return '';
    return parts.day + ' ' + (HIJRI_MONTHS[parts.month - 1] || '') + ' ' + parts.year;
}

function hijriToGregorian(hy, hm, hd) {
    const epoch = Date.UTC(622, 6, 19);
    const days = (hy - 1) * 354.36707 + (hm - 1) * 29.5305882 + (hd - 1);
    let guess = new Date(epoch + days * 86400000);
    for (let i = 0; i < 14; i++) {
        const parts = hijriParts(guess);
        if (!parts.year) break;
        const diff = (parts.year - hy) * 354.367 + (parts.month - hm) * 29.5306 + (parts.day - hd);
        if (Math.abs(diff) < 0.5) break;
        guess = new Date(guess.getTime() - Math.round(diff) * 86400000);
    }
    return guess;
}

/* ---------- ٣ج) بوابة تاب المالك ---------- */
/* بتوحّد الرقم: تشيل المسافات والشرطات و+20 و0020 والصفر اللي في الأول */
function normalizePhone(value) {
    let digits = String(value || '').replace(/\D/g, '');
    if (digits.indexOf('00') === 0) digits = digits.slice(2);
    if (digits.indexOf('20') === 0 && digits.length > 10) digits = digits.slice(2);
    if (digits.charAt(0) === '0') digits = digits.slice(1);
    return digits;
}

let adminUnlocked = false;
let adminChecked = '';

function isAdmin() {
    return adminUnlocked === true;
}

function checkAdmin() {
    const normalized = normalizePhone(state.user && state.user.phone);
    if (normalized === adminChecked) return;
    adminChecked = normalized;
    if (!normalized || !window.crypto || !crypto.subtle) {
        adminUnlocked = false;
        return;
    }
    crypto.subtle.digest('SHA-256', new TextEncoder().encode(normalized)).then(function (buffer) {
        let hex = '';
        const bytes = new Uint8Array(buffer);
        for (let i = 0; i < bytes.length; i++) hex += bytes[i].toString(16).padStart(2, '0');
        const next = hex === ADMIN_PHONE_HASH;
        if (next !== adminUnlocked) {
            adminUnlocked = next;
            if (!next && tab === 'owner') tab = 'today';
            render();
        }
    }).catch(function () {
        adminUnlocked = false;
    });
}

/* ---------- ٤) الحالة والحسابات ---------- */
const STATE_KEY = 'qatra.state.v1';

const DEFAULT_STATE = {
    user: null,
    prayed: {},
    sadaqa: {},
    days: {},
    total: 0,
    city: DEFAULT_CITY,
    remind: 10,
    target: 33,
    dhikr: 'subhan',
    count: 0,
    adhkar: {},
    adhkarDay: '',
    perMonth: 1,
    khatmaStart: '',
    khatmaDone: {},
    prayerRemind: {},
    adhanSound: false,
};

function latn(value) {
    return String(value === undefined || value === null ? '' : value).replace(/[\u0660-\u0669]/g, function (digit) {
        return String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit));
    });
}

function dateKey(date) {
    return date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' + String(date.getDate()).padStart(2, '0');
}

let lastDayKey = dateKey(new Date());

/* لو التطبيق فاتح لآخر اليوم: نصفر العدادات اليومية ونبدّل النصائح لوحدنا. */
function ensureDay() {
    const todayK = dateKey(new Date());
    if (todayK === lastDayKey) return false;
    lastDayKey = todayK;
    const prefix = todayK + '|';
    Object.keys(state.adhkar || {}).forEach(function (key) {
        if (key.indexOf(prefix) !== 0) delete state.adhkar[key];
    });
    state.adhkarDay = todayK;
    state = Object.assign({}, state);
    saveLocal();
    return true;
}

function streakOf(days) {
    const cursor = new Date();
    let streak = 0;
    if (!days[dateKey(cursor)]) cursor.setDate(cursor.getDate() - 1);
    while (days[dateKey(cursor)]) {
        streak += 1;
        cursor.setDate(cursor.getDate() - 1);
    }
    return streak;
}

function dayOfYear(date) {
    const start = new Date(date.getFullYear(), 0, 0);
    return Math.floor((date.getTime() - start.getTime()) / 86400000);
}

function stageOf(total) {
    let index = 0;
    for (let i = 0; i < STAGES.length; i++) if (total >= STAGES[i].at) index = i;
    const current = STAGES[index];
    const next = STAGES[index + 1];
    return {
        index: index,
        name: current.name,
        next: next ? next.name : null,
        remaining: next ? next.at - total : 0,
        progress: next ? Math.max(0, Math.min(1, (total - current.at) / (next.at - current.at))) : 1,
    };
}

function seasonFor(date) {
    const month = hijriParts(date).month;
    if (month === 7) return { season: SEASONS.rajab, daysLeft: daysToNextHijriMonth(date), nextName: 'شعبان' };
    if (month === 8) return { season: SEASONS.shaban, daysLeft: daysToNextHijriMonth(date), nextName: 'رمضان' };
    if (month === 9) return { season: SEASONS.ramadan, daysLeft: 0, nextName: '' };
    if (month === 6) return { season: OFF_SEASON, daysLeft: daysToNextHijriMonth(date), nextName: 'رجب' };
    return { season: OFF_SEASON, daysLeft: 0, nextName: '' };
}

function keepRecent(map, days) {
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - days);
    const from = dateKey(cutoff);
    const kept = {};
    Object.keys(map).forEach((key) => {
        if (key >= from) kept[key] = map[key];
    });
    return kept;
}

function bump(state, amount) {
    const step = amount || 1;
    const today = dateKey(new Date());
    const days = Object.assign({}, state.days);
    days[today] = (days[today] || 0) + step;
    return Object.assign({}, state, { days: keepRecent(days, 60), total: state.total + step });
}

function togglePrayed(state, prayer) {
    const today = dateKey(new Date());
    const current = state.prayed[today] || [];
    const next = current.indexOf(prayer) >= 0 ? current.filter((item) => item !== prayer) : current.concat([prayer]);
    const prayed = Object.assign({}, state.prayed);
    prayed[today] = next;
    return Object.assign({}, state, { prayed: keepRecent(prayed, 60) });
}

function bumpSadaqa(state, delta) {
    const today = dateKey(new Date());
    const sadaqa = Object.assign({}, state.sadaqa);
    sadaqa[today] = Math.max(0, (sadaqa[today] || 0) + delta);
    return Object.assign({}, state, { sadaqa: keepRecent(sadaqa, 60) });
}

function prettyDate(key) {
    const date = new Date(key + 'T00:00:00');
    if (isNaN(date.getTime())) return key;
    try {
        return new Intl.DateTimeFormat('ar-EG-u-nu-latn', { day: 'numeric', month: 'long', year: 'numeric' }).format(date);
    } catch (e) {
        return key;
    }
}

function cityOf(state) {
    return CITIES.find((city) => city.id === state.city) || CITIES[0];
}

function todayVerses() {
    const index = dayOfYear(new Date());
    return { verse: VERSES[index % VERSES.length], hadith: HADITHS[index % HADITHS.length] };
}

/* ---------- ٥) التخزين: الجهاز + فايربيز (لو الكود اتحط) ---------- */
const FIREBASE = window.QATRA_FIREBASE || {};
const HAS_FIREBASE = typeof FIREBASE.databaseURL === 'string'
    && /^https?:\/\//.test(FIREBASE.databaseURL)
    && FIREBASE.databaseURL.indexOf('PASTE') === -1
    && typeof window.firebase !== 'undefined';

const UID_KEY = 'qatra.uid';
let state = loadLocal();
let uid = localStorage.getItem(UID_KEY) || '';
let dbRef = null;
let pushTimer = null;
let syncState = HAS_FIREBASE ? 'connecting' : 'local';
let syncMessage = '';

function loadLocal() {
    try {
        const raw = localStorage.getItem(STATE_KEY);
        if (!raw) return Object.assign({}, DEFAULT_STATE);
        const parsed = JSON.parse(raw);
        return Object.assign({}, DEFAULT_STATE, parsed);
    } catch (e) {
        return Object.assign({}, DEFAULT_STATE);
    }
}

function saveLocal() {
    try {
        localStorage.setItem(STATE_KEY, JSON.stringify(state));
    } catch (e) {
        /* التخزين مقفول في وضع التصفح الخاص — التطبيق بيكمل شغال في الذاكرة */
    }
}

function persist() {
    state.updatedAt = Date.now();
    saveLocal();
    if (typeof schedulePushSync === 'function') schedulePushSync();
    if (dbRef) {
        clearTimeout(pushTimer);
        pushTimer = setTimeout(pushRemote, 700);
    }
}

function pushRemote() {
    if (!dbRef) return;
    dbRef.set({
        name: (state.user && state.user.name) || '',
        phone: (state.user && state.user.phone) || '',
        state: state,
        updatedAt: state.updatedAt || Date.now(),
    }).catch(function () {
        syncState = 'error';
        syncMessage = 'مش قادر يكتب في قاعدة البيانات. اتأكد إن Anonymous مفعّل في Authentication وإن القواعد (Rules) زي الملف.';
        render();
    });
}

function initFirebase() {
    if (!HAS_FIREBASE) return;
    try {
        if (!firebase.apps.length) firebase.initializeApp(FIREBASE);
        const db = firebase.database();
        const bind = function (id) {
            uid = id;
            try { localStorage.setItem(UID_KEY, uid); } catch (e) {}
            dbRef = db.ref('users/' + uid);
            dbRef.on('value', function (snap) {
                const remote = snap.val();
                syncState = 'online';
                if (!remote || !remote.state) {
                    pushRemote();
                    return;
                }
                const remoteAt = remote.updatedAt || 0;
                if (remoteAt > (state.updatedAt || 0)) {
                    state = Object.assign({}, DEFAULT_STATE, remote.state);
                    state.updatedAt = remoteAt;
                    saveLocal();
                }
                render();
            }, function () {
                syncState = 'error';
                syncMessage = 'مش قادر يقرأ من قاعدة البيانات. اتأكد إن Anonymous مفعّل وإن القواعد مظبوطة.';
                render();
            });
        };
        if (firebase.auth) {
            firebase.auth().onAuthStateChanged(function (user) {
                if (user) bind(user.uid);
                else {
                    firebase.auth().signInAnonymously().catch(function () {
                        bind(uid || ('u-' + Math.random().toString(36).slice(2, 10)));
                    });
                }
            });
        } else {
            bind(uid || ('u-' + Math.random().toString(36).slice(2, 10)));
        }
    } catch (e) {
        syncState = 'error';
    }
}

/* ---------- ٦) مشهد الوعاء والخرز (SVG) ---------- */
const STRING_P0 = { x: 8, y: 16 };
const STRING_P1 = { x: 160, y: 40 };
const STRING_P2 = { x: 312, y: 16 };

function stringPoint(t) {
    const u = 1 - t;
    return {
        x: u * u * STRING_P0.x + 2 * u * t * STRING_P1.x + t * t * STRING_P2.x,
        y: u * u * STRING_P0.y + 2 * u * t * STRING_P1.y + t * t * STRING_P2.y,
    };
}

const PILE_ROWS = [{ capacity: 9, y: 124 }, { capacity: 6, y: 116.5 }];
const PILE_TOTAL = 15;

function pilePositions(count) {
    const spots = [];
    let left = count;
    PILE_ROWS.forEach(function (row) {
        const take = Math.max(0, Math.min(row.capacity, left));
        left -= take;
        const startX = 160 - ((take - 1) * 9) / 2;
        for (let i = 0; i < take; i++) spots.push({ cx: startX + i * 9, cy: row.y });
    });
    return spots;
}

function beadScene(total, target, progress, pulse) {
    const filled = Math.round(Math.max(0, Math.min(1, progress)) * PILE_TOTAL);
    let stringBeads = '';
    for (let i = 0; i < 15; i++) {
        const bead = stringPoint(0.05 + (i * 0.9) / 14);
        stringBeads += '<circle cx="' + bead.x.toFixed(1) + '" cy="' + bead.y.toFixed(1) + '" r="3.4" fill="url(#q-gold)" opacity="' + (0.78 + 0.18 * Math.sin(i * 1.7)).toFixed(2) + '"/>';
    }
    let pile = '';
    pilePositions(filled).forEach(function (bead) {
        pile += '<circle cx="' + bead.cx.toFixed(1) + '" cy="' + bead.cy + '" r="3.9" fill="url(#q-gold)"/>';
    });
    const falling = pulse
        ? '<g class="falling-bead"><circle cx="160" cy="42" r="5.2" fill="url(#q-gold)"/></g>'
        : '';
    return '<svg class="beads" viewBox="0 0 320 154" role="img" aria-label="' + total + ' ذكر، الهدف ' + target + '">'
        + '<defs>'
        + '<linearGradient id="q-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f9e7b6"/><stop offset="45%" stop-color="#dcb058"/><stop offset="100%" stop-color="#a87c28"/></linearGradient>'
        + '<linearGradient id="q-gold-soft" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f0d79a"/><stop offset="100%" stop-color="#b8892f"/></linearGradient>'
        + '<radialGradient id="q-glass" cx="0.38" cy="0.28" r="0.85"><stop offset="0%" stop-color="#ffffff" stop-opacity="0.22"/><stop offset="45%" stop-color="#ffe9bf" stop-opacity="0.07"/><stop offset="100%" stop-color="#1c0409" stop-opacity="0.35"/></radialGradient>'
        + '<linearGradient id="q-string" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#a87c28" stop-opacity="0.15"/><stop offset="50%" stop-color="#f0d79a" stop-opacity="0.9"/><stop offset="100%" stop-color="#a87c28" stop-opacity="0.15"/></linearGradient>'
        + '<radialGradient id="q-glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0%" stop-color="#f0d79a" stop-opacity="0.22"/><stop offset="100%" stop-color="#f0d79a" stop-opacity="0"/></radialGradient>'
        + '</defs>'
        + '<path d="M8 16 Q160 40 312 16" fill="none" stroke="url(#q-string)" stroke-width="1.4"/>'
        + stringBeads
        + falling
        + '<ellipse cx="160" cy="90" rx="74" ry="62" fill="url(#q-glow)"/>'
        + '<path d="M116 48 C104 80, 108 126, 160 132 C212 126, 216 80, 204 48 Z" fill="url(#q-glass)" stroke="url(#q-gold-soft)" stroke-width="2.8"/>'
        + '<path d="M128 62 C121 86, 125 112, 139 124" fill="none" stroke="#ffffff" stroke-opacity="0.18" stroke-width="3.4" stroke-linecap="round"/>'
        + pile
        + '<circle cx="160" cy="86" r="27" fill="#1c0409" fill-opacity="0.62"/>'
        + '<circle cx="160" cy="86" r="27" fill="none" stroke="url(#q-gold-soft)" stroke-width="1.5" opacity="0.75"/>'
        + '<text x="160" y="92" text-anchor="middle" font-size="36" font-weight="700" fill="#f9e7b6">' + total + '</text>'
        + '<text x="160" y="108" text-anchor="middle" font-size="11" fill="#e6c88c" opacity="0.85">من ' + target + '</text>'
        + '<ellipse cx="160" cy="48" rx="44" ry="8" fill="none" stroke="url(#q-gold-soft)" stroke-width="2.8"/>'
        + '<ellipse cx="160" cy="48" rx="44" ry="8" fill="#2b060e" fill-opacity="0.28"/>'
        + '<path d="M130 130 L190 130 L182 146 L138 146 Z" fill="url(#q-gold)" opacity="0.94"/>'
        + '<ellipse cx="160" cy="146" rx="22" ry="4" fill="#a87c28" opacity="0.45"/>'
        + '</svg>';
}

/* ---------- ٧) أجزاء الواجهة المشتركة ---------- */
function syncNote() {
    if (!HAS_FIREBASE) return 'النسخة دي بتحفظ على الجهاز بس — حط كود فايربيز في index.html عشان تتزامن.';
    if (syncState === 'error') return syncMessage || 'المزامنة واقفة دلوقتي.';
    if (syncState === 'online') return 'المزامنة شغالة — بياناتك محفوظة على الجهاز وفي قاعدة البيانات.';
    return 'بتتصل بقاعدة البيانات…';
}

function syncShort() {
    if (!HAS_FIREBASE) return 'على الجهاز';
    if (syncState === 'error') return 'مشكلة مزامنة';
    if (syncState === 'online') return 'متزامن';
    return 'بيتصل…';
}

function esc(text) {
    return String(text == null ? '' : text).replace(/[&<>"']/g, function (ch) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
}

const TAB_ICONS = {
    today: '<path d="M3 10.6 12 3.4l9 7.2"/><path d="M5.6 9.6V20h12.8V9.6"/><path d="M10 20v-4.6h4V20"/>',
    tasbih: '<circle cx="6.2" cy="15.2" r="1.9"/><circle cx="10.6" cy="12.4" r="1.9"/><circle cx="15" cy="9.6" r="1.9"/><circle cx="18.8" cy="6.6" r="1.9"/><path d="M4.4 18.8c2.2 1.6 4.6 1.8 7 .8"/>',
    adhkar: '<path d="M12 6.6C10.3 5.4 8 4.9 4.6 5.1v13c3.4-.2 5.6.3 7.4 1.5 1.8-1.2 4-1.7 7.4-1.5v-13C16 4.9 13.7 5.4 12 6.6Z"/><path d="M12 6.6v13"/>',
    quran: '<path d="M4 5.6h5.6a2.4 2.4 0 0 1 2.4 2.4v11.6a2.4 2.4 0 0 0-2.4-1.4H4Z"/><path d="M20 5.6h-5.6A2.4 2.4 0 0 0 12 8v11.6a2.4 2.4 0 0 1 2.4-1.4H20Z"/>',
    qibla: '<circle cx="12" cy="12" r="8.4"/><path d="M12 12l3.4-3.9"/><circle cx="12" cy="12" r="1.3"/>',
    calendar: '<rect x="3.6" y="5.2" width="16.8" height="15" rx="2.6"/><path d="M3.6 10.2h16.8"/><path d="M8.2 3.4v3.4M15.8 3.4v3.4"/>',
    khatma: '<path d="M4 7.4h6.6v12.2H4Z"/><path d="M13.4 7.4H20v12.2h-6.6Z"/><path d="M10.6 7.4 4 5.2M13.4 7.4 20 5.2"/>',
    salah: '<path d="M4.4 19.4h15.2"/><path d="M6.6 19.4c0-3 2.4-5.4 5.4-5.4s5.4 2.4 5.4 5.4"/><path d="M12 3.4v5.2"/><circle cx="12" cy="10.6" r="1.9"/>',
    tips: '<path d="M12 3.6a5.4 5.4 0 0 1 3.2 9.7c-.6.5-.9 1.1-.9 1.7v.6H9.7v-.6c0-.6-.3-1.2-.9-1.7A5.4 5.4 0 0 1 12 3.6Z"/><path d="M10 18.6h4"/><path d="M10.6 21h2.8"/>',
    profile: '<circle cx="12" cy="8.4" r="3.3"/><path d="M5.6 19.6c0-3.4 2.9-5.8 6.4-5.8s6.4 2.4 6.4 5.8"/>',
    owner: '<circle cx="12" cy="8.6" r="3.4"/><path d="M5.4 20c0-3.5 3-6 6.6-6s6.6 2.5 6.6 6"/>',
};


function hero(stateNow) {
    const season = seasonFor(new Date());
    const stage = stageOf(stateNow.total);
    const today = dateKey(new Date());
    const prayedToday = stateNow.prayed[today] || [];
    const streak = streakOf(stateNow.days);
    const target = stage.next ? stateNow.total + stage.remaining : Math.max(stateNow.total, 1);
    const progress = 1 - Math.exp(-stateNow.total / 220);
    const dots = PRAYER_ONLY.map(function (key) {
        const prayer = PRAYERS.find(function (p) { return p.key === key; });
        const on = prayedToday.indexOf(key) >= 0;
        return '<span class="dot' + (on ? ' on' : '') + '">' + prayer.short + '</span>';
    }).join('');
    return '<section class="hero">'
        + '<div class="hero-top">'
        + '<span class="season">موسم ' + esc(season.season.name) + (season.season.theme ? ' · ' + esc(season.season.theme) : '') + '</span>'
        + '<span class="season-next">' + (season.daysLeft && season.nextName ? 'باقي ' + season.daysLeft + ' يوم على ' + esc(season.nextName) : '') + '</span>'
        + '</div>'
        + beadScene(stateNow.total, target, progress, pulse)
        + '<div class="hero-row"><div class="hero-info">'
        + '<span class="stage">' + esc(stage.name) + '</span>'
        + '<span class="streak">' + (streak ? streak + ' يوم ورا بعض' : 'لسه مفيش ستريك') + '</span>'
        + '<div class="bar"><i style="width:' + Math.round(stage.progress * 100) + '%"></i></div>'
        + '<span class="hero-left">' + (stage.next ? 'باقي ' + stage.remaining + ' ذكر ويوصل ' + esc(stage.next) : 'الإناء مليان، ربنا يتقبل') + '</span>'
        + '</div><div class="dots">' + dots + '</div></div>'
        + '</section>';
}

/* ---------- ٨) شاشة التسجيل ---------- */
function signupView() {
    const season = seasonFor(new Date());
    return '<div class="head"><h1>' + esc(APP_NAME) + '</h1><span class="sub">مواقيت، سبحة، أذكار، وختمة — في مكان واحد.</span></div>'
        + '<section class="hero" style="text-align:center">'
        + beadScene(0, 10, 0, 0)
        + '<h2 style="position:relative;margin:4px 0 6px;font-size:24px;color:#f9e7b6">أهلاً بيك في ' + esc(APP_NAME) + '</h2>'
        + '<p style="position:relative;margin:0;font-size:13.5px;color:rgba(243,227,200,0.74);line-height:1.75">سجّل اسمك ورقم تليفونك، ونبدأ إناءك في موسم ' + esc(season.season.name) + '.</p>'
        + '</section>'
        + '<section class="card">'
        + '<div class="card-head"><span class="label">التسجيل</span></div>'
        + '<div class="field"><label for="f-name">الاسم</label><input id="f-name" type="text" autocomplete="name" placeholder="اسمك"></div>'
        + '<div class="field"><label for="f-phone">رقم التليفون</label><input id="f-phone" type="tel" inputmode="numeric" autocomplete="tel" placeholder="01xxxxxxxxx"></div>'
        + '<p class="error hidden" id="f-error"></p>'
        + '<button class="btn primary wide" data-act="signup">يلا نبدأ</button>'
        + '<p class="muted">بياناتك بتتحفظ على جهازك' + (HAS_FIREBASE ? ' وبتتزامن مع قاعدة البيانات' : '') + '. رقمك مش بيظهر لأي حد.</p>'
        + '</section>';
}

/* ---------- ٩) شاشة اليوم ---------- */
function askBlock(stateNow, now, times) {
    const today = dateKey(now);
    const prayedToday = stateNow.prayed[today] || [];
    for (let i = PRAYER_ONLY.length - 1; i >= 0; i--) {
        const key = PRAYER_ONLY[i];
        const at = times[key];
        const passed = now.getHours() * 60 + now.getMinutes() - at;
        const skipped = (stateNow.skipped || {})[today + '|' + key];
        if (passed >= 15 && passed <= 300 && prayedToday.indexOf(key) < 0 && !skipped) {
            const prayer = PRAYERS.find(function (p) { return p.key === key; });
            return '<section class="card">'
                + '<div class="card-head"><span class="label">سؤال سريع</span></div>'
                + '<h2>صليت ' + prayer.name + '؟</h2>'
                + '<p class="muted">أذانها كان ' + formatTime(at) + '</p>'
                + '<div class="chips"><button class="btn gold" data-act="ask" data-key="' + key + '" data-answer="yes">أيوه صلّيت</button>'
                + '<button class="btn ghost" data-act="ask" data-key="' + key + '" data-answer="no">لسه</button></div>'
                + '</section>';
        }
    }
    return '';
}

function todayView() {
    const now = new Date();
    const city = cityOf(state);
    const times = prayerTimes(now, city.lat, city.lng);
    const next = nextPrayer(now, city.lat, city.lng);
    const today = dateKey(now);
    const prayedToday = state.prayed[today] || [];
    const left = next.at.getTime() - now.getTime();
    const verse = todayVerses();

    const prayerRows = PRAYERS.map(function (prayer) {
        const isPrayer = prayer.key !== 'sunrise';
        const on = prayedToday.indexOf(prayer.key) >= 0;
        const remindOn = (state.prayerRemind || {})[prayer.key] !== false;
        const bell = isPrayer
            ? '<button class="bell' + (remindOn ? ' on' : '') + '" data-act="prem" data-key="' + prayer.key + '" aria-label="تنبيه ' + prayer.name + '">' + bellIcon(remindOn) + '</button>'
            : '';
        return '<div class="prayer-row">'
            + '<div><div class="prayer-name">' + prayer.name + '</div><div class="prayer-time">' + formatTime(times[prayer.key]) + '</div></div>'
            + '<div class="prayer-actions">' + bell
            + (isPrayer
                ? '<button class="check' + (on ? ' on' : '') + '" data-act="pray" data-key="' + prayer.key + '" aria-label="' + prayer.name + (on ? ': صلّيتها' : ': سجّلها') + '">✓</button>'
                : '<span class="check static" aria-hidden="true"></span>')
            + '</div></div>';
    }).join('');


    return '<div class="head">'
        + '<h1>' + esc(APP_NAME) + '</h1>'
        + '<span class="sub">' + esc(todayLabel(now)) + '</span>'
        + '</div>'
        + hero(state)
        + '<div class="card tight"><div class="card-head"><span class="label">' + (next.tomorrow ? 'فجر بكرة' : 'الصلاة الجاية') + '</span><span class="muted">' + esc(city.name) + '</span></div>'
        + '<div style="display:flex;align-items:baseline;justify-content:space-between;gap:12px">'
        + '<h2 style="font-size:21px">' + next.name + '</h2>'
        + '<span style="font-size:30px;font-weight:700;color:var(--gold-deep)">' + formatTime(next.minutes) + '</span>'
        + '</div>'
        + '<p class="muted">' + countdownLabel(left) + '</p>'
        + '<button class="btn primary wide" data-act="praynow">صلّ الآن</button></div>'
        + askBlock(state, now, times)
        + '<section class="card"><div class="card-head"><span class="label">صلوات النهاردة</span><span class="badge">' + prayedToday.length + ' من 5</span></div>'
        + prayerRows
        + '</section>'
        + sectionsGrid()
        + '<section class="card"><div class="card-head"><span class="label">عدّاد الصدقة</span><span class="muted">النهاردة ' + (state.sadaqa[today] || 0) + ' مرة</span></div>'
        + '<div class="chips"><button class="btn gold small" data-act="sadaqa" data-delta="1">+ صدقة</button><button class="btn ghost small" data-act="sadaqa" data-delta="-1">رجّع</button></div></section>'
        + '<section class="card"><div class="card-head"><span class="label">آية اليوم</span></div>'
        + '<p class="verse">' + esc(verse.verse.text) + '</p><span class="source">' + esc(verse.verse.source) + '</span>'
        + '<div style="height:1px;background:var(--hairline)"></div>'
        + '<div class="card-head"><span class="label">حديث اليوم</span></div>'
        + '<p class="verse" style="font-size:16px">' + esc(verse.hadith.text) + '</p><span class="source">' + esc(verse.hadith.source) + '</span></section>';
}

/* ---------- ١٠) شاشة السبحة ---------- */
/* ---------- ٩ب) شبكة الأقسام (بدل شريط التابات) ---------- */
const SECTIONS = [
    { id: 'salah', name: 'أذكار بعد الصلاة', meta: 'تسبيح وآية الكرسي', wide: true },
    { id: 'tasbih', name: 'السبحة', meta: '٣٣ قطرة والوعاء' },
    { id: 'adhkar', name: 'الأذكار', meta: 'وردك اليومي' },
    { id: 'quran', name: 'القرآن', meta: '١١٤ سورة وتلاوة' },
    { id: 'qibla', name: 'القبلة', meta: 'اتجاه الكعبة' },
    { id: 'calendar', name: 'التقويم', meta: 'هجري وميلادي' },
    { id: 'khatma', name: 'الختمة', meta: 'خطة الورد' },
    { id: 'tips', name: 'نصائح', meta: 'آيات وأحاديث' },
    { id: 'profile', name: 'الملف', meta: 'بياناتك والإعدادات' },
];

function sectionsGrid() {
    const items = SECTIONS.slice();
    if (isAdmin()) items.push({ id: 'owner', name: 'الإدارة', meta: 'إحصائياتك', wide: true });
    const prog = salahProgress();
    const percent = Math.round((prog.done / prog.total) * 100);
    return '<div class="grid">' + items.map(function (item) {
        const extra = item.id === 'salah'
            ? '<span class="grid-prog"><span class="mini-bar"><i style="width:' + percent + '%"></i></span><span class="grid-prog-n">' + latn(prog.done) + '/' + latn(prog.total) + '</span></span>'
            : '';
        return '<button class="grid-card' + (item.wide ? ' wide' : '') + '" data-act="tab" data-tab="' + item.id + '">'
            + '<span class="grid-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (TAB_ICONS[item.id] || '') + '</svg></span>'
            + '<span class="grid-name">' + item.name + '</span>'
            + '<span class="grid-meta">' + item.meta + '</span>'
            + extra
            + '<span class="grid-chev">‹</span>'
            + '</button>';
    }).join('') + '</div>';
}

/* ---------- ٩ج) شاشة الملف: بياناتك والإعدادات ---------- */
function profileView() {
    const me = state.user || { name: '', phone: '' };
    return '<div class="head"><h1>الملف</h1><span class="sub">' + esc(me.name) + (me.phone ? ' · ' + esc(me.phone) : '') + '</span></div>'
        + '<section class="card"><div class="card-head"><span class="label">المدينة</span><span class="badge">' + esc(cityOf(state).name) + '</span></div><div class="chips">'
        + CITIES.map(function (item) {
            return '<button class="chip' + (state.city === item.id ? ' active' : '') + '" data-act="city" data-id="' + item.id + '">' + esc(item.name) + '</button>';
        }).join('') + '</div>'
        + '<div class="card-head"><span class="label">تنبيه قبل الأذان</span></div><div class="chips">'
        + [0, 5, 10, 15].map(function (value) {
            return '<button class="chip' + (state.remind === value ? ' active' : '') + '" data-act="remind" data-value="' + value + '">' + (value === 0 ? 'مقفول' : value + (value > 10 ? ' دقيقة' : ' دقايق')) + '</button>';
        }).join('') + '</div></section>'
        + '<section class="card"><div class="card-head"><span class="label">أذان الحرم المكي</span>'
        + '<button class="chip' + (state.adhanSound ? ' active' : '') + '" data-act="adhan-toggle">' + (state.adhanSound ? 'لوحده' : 'مقفول') + '</button></div>'
        + '<div class="chips"><button class="btn gold small" data-act="adhan-play">▶ شغّل</button>'
        + '<button class="btn ghost small" data-act="adhan-stop">■ وقف</button></div></section>'
        + (pushReady()
            ? '<section class="card"><div class="card-head"><span class="label">إشعارات الخلفية</span>'
                + '<span class="badge">' + (pushOn() ? 'مفعّلة' : 'مقفولة') + '</span></div>'
                + '<div class="chips"><button class="btn gold small" data-act="push-on">فعّل</button>'
                + '<button class="btn ghost small" data-act="push-off">إيقاف</button></div></section>'
            : '')
        + '<section class="card tight"><div class="card-head"><span class="label">التطبيق</span><span class="badge">' + syncShort() + '</span></div>'
        + '<div class="chips"><button class="btn gold small" data-act="install">ثبّت على الشاشة</button>'
        + (pushReady() ? '<button class="btn ghost small" data-act="notify">فعّل الإشعارات</button>' : '')
        + '<button class="btn ghost small" data-act="wipe">امسح بياناتي</button></div></section>';
}

/* ---------- ١٠) شاشة السبحة: ٣٣ قطرة على حبل، والوعاء تحتها ---------- */
const ROUND = 33;
let dropAnim = null;
let roundFlash = 0;

function dropPos(t) {
    return { x: 12 + 296 * t, y: 22 + 70 * t * (1 - t) };
}

function pilePoint(index) {
    const rows = [7, 6, 5, 5, 4, 3, 3];
    let left = index;
    let row = 0;
    while (row < rows.length - 1 && left >= rows[row]) {
        left -= rows[row];
        row += 1;
    }
    const count = rows[row];
    return { x: 160 - ((count - 1) * 10.6) / 2 + left * 10.6, y: 205 - row * 9.6 };
}

const DROP_PATH = 'M0 -7.4 C3.1 -2.6 5 0.4 5 2.9 A5 5 0 1 1 -5 2.9 C-5 0.4 -3.1 -2.6 0 -7.4 Z';

function dropShape(x, y) {
    return '<g transform="translate(' + x.toFixed(1) + ',' + y.toFixed(1) + ')">'
        + '<path d="' + DROP_PATH + '" fill="url(#t-gold)" stroke="rgba(249,231,182,0.45)" stroke-width="0.6"/></g>';
}

function tasbihScene() {
    const inRound = (state.count || 0) % ROUND;
    const flying = dropAnim && Date.now() - dropAnim.at < 760;
    const flash = roundFlash && Date.now() - roundFlash < 1700;
    let shown = flying ? dropAnim.prevShown : inRound;
    if (flash) shown = ROUND;

    const pending = Math.max(0, ROUND - shown);
    let drops = '';
    for (let k = 0; k < pending; k++) {
        const point = dropPos((k + 0.5) / pending);
        if (flying && k === 0) {
            const to = pilePoint(shown);
            drops += '<g transform="translate(' + point.x.toFixed(1) + ',' + point.y.toFixed(1) + ')">'
                + '<g class="droplet-fly" style="--dx:' + (to.x - point.x).toFixed(1) + 'px;--dy:' + (to.y - point.y).toFixed(1) + 'px">'
                + '<path d="' + DROP_PATH + '" fill="url(#t-gold)"/></g></g>';
        } else {
            drops += dropShape(point.x, point.y);
        }
    }

    let beads = '';
    for (let i = 0; i < shown; i++) {
        const bead = pilePoint(i);
        beads += '<circle cx="' + bead.x.toFixed(1) + '" cy="' + bead.y.toFixed(1) + '" r="4.3" fill="url(#t-gold)"/>';
    }

    return '<svg viewBox="0 0 320 250" role="img" aria-label="حبل فيه ' + pending + ' قطرة، والوعاء فيه ' + shown + '">'
        + '<defs>'
        + '<linearGradient id="t-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f9e7b6"/><stop offset="45%" stop-color="#dcb058"/><stop offset="100%" stop-color="#a87c28"/></linearGradient>'
        + '<linearGradient id="t-gold-soft" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f0d79a"/><stop offset="100%" stop-color="#b8892f"/></linearGradient>'
        + '<linearGradient id="t-string" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#a87c28" stop-opacity="0.2"/><stop offset="50%" stop-color="#f0d79a" stop-opacity="0.9"/><stop offset="100%" stop-color="#a87c28" stop-opacity="0.2"/></linearGradient>'
        + '<radialGradient id="t-glass" cx="0.38" cy="0.24" r="0.85"><stop offset="0%" stop-color="#ffffff" stop-opacity="0.24"/><stop offset="45%" stop-color="#ffe9bf" stop-opacity="0.08"/><stop offset="100%" stop-color="#1c0409" stop-opacity="0.4"/></radialGradient>'
        + '<radialGradient id="t-glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0%" stop-color="#f0d79a" stop-opacity="0.22"/><stop offset="100%" stop-color="#f0d79a" stop-opacity="0"/></radialGradient>'
        + '</defs>'
        + '<path d="M12 22 Q160 92 308 22" fill="none" stroke="url(#t-string)" stroke-width="1.4"/>'
        + drops
        + '<ellipse cx="160" cy="172" rx="78" ry="52" fill="url(#t-glow)"/>'
        + '<path d="M116 128 C104 160, 108 206, 160 212 C212 206, 216 160, 204 128 Z" fill="url(#t-glass)" stroke="url(#t-gold-soft)" stroke-width="2.8"/>'
        + '<path d="M128 142 C121 166, 125 192, 139 204" fill="none" stroke="#ffffff" stroke-opacity="0.18" stroke-width="3.4" stroke-linecap="round"/>'
        + beads
        + '<ellipse cx="160" cy="128" rx="44" ry="8" fill="#2b060e" fill-opacity="0.32"/>'
        + '<ellipse cx="160" cy="128" rx="44" ry="8" fill="none" stroke="url(#t-gold-soft)" stroke-width="2.8"/>'
        + '<path d="M130 210 L190 210 L182 226 L138 226 Z" fill="url(#t-gold)" opacity="0.94"/>'
        + '<ellipse cx="160" cy="226" rx="22" ry="4" fill="#a87c28" opacity="0.45"/>'
        + '</svg>';
}

function tasbihView() {
    const dhikr = TASBIH.find(function (item) { return item.value === state.dhikr; }) || TASBIH[0];
    const today = dateKey(new Date());
    const todayForDhikr = state.adhkar[today + '|d-' + dhikr.value] || 0;
    const inRound = (state.count || 0) % ROUND;
    const rounds = Math.floor((state.count || 0) / ROUND) + 1;
    const flash = roundFlash && Date.now() - roundFlash < 1700;
    return '<div class="head"><h1>السبحة</h1><span class="sub">دوس على القطرة تنزل في الوعاء</span></div>'
        + '<section class="card tight"><div class="chips">' + TASBIH.map(function (item) {
            return '<button class="chip' + (state.dhikr === item.value ? ' active' : '') + '" data-act="dhikr" data-value="' + item.value + '">' + item.label + '</button>';
        }).join('') + '</div></section>'
        + '<section class="card scene"><button class="tasbih-scene" data-act="tap" aria-label="' + dhikr.label + '، الوعاء فيه ' + inRound + ' من ' + ROUND + '">'
        + tasbihScene()
        + '<span class="scene-num">' + (flash ? ROUND : inRound) + '</span>'
        + '<span class="scene-hint">' + (flash ? 'الجولة خلصت، ربنا يتقبل' : 'من ' + ROUND + ' · الجولة ' + rounds) + '</span>'
        + '</button></section>'
        + '<section class="card tight"><div class="stat-row">'
        + '<div><b>' + todayForDhikr + '</b><span>النهاردة</span></div>'
        + '<div><b>' + state.total + '</b><span>إجمالي الذكر</span></div>'
        + '<div><b>' + (streakOf(state.days) || 0) + '</b><span>أيام ورا بعض</span></div>'
        + '</div>'
        + '<div class="chips"><button class="btn ghost small" data-act="reset">صفّر العدّاد</button></div></section>';
}

/* ---------- ١١) شاشة الأذكار ---------- */
const ADHKAR_ICONS = {
    sunrise: '<path d="M3 18h18"/><path d="M7 18a5 5 0 0 1 10 0"/><path d="M12 4v3"/><path d="M5.6 8.6l1.8 1.8"/><path d="M18.4 8.6l-1.8 1.8"/>',
    sun: '<circle cx="12" cy="12" r="4.2"/><path d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M18.4 5.6l-1.6 1.6M7.2 16.8l-1.6 1.6"/>',
    moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/>',
    bed: '<path d="M3 18V8"/><path d="M3 14h18v4"/><path d="M3 11h9a4 4 0 0 1 4 4"/>',
    mosque: '<path d="M12 3c3 2.6 4.5 4.4 4.5 6.3A4.5 4.5 0 0 1 12 13.8a4.5 4.5 0 0 1-4.5-4.5C7.5 7.4 9 5.6 12 3Z"/><path d="M4 21v-6h16v6"/><path d="M9.5 21v-3.2h5V21"/>',
    hands: '<path d="M7 20c-1.4-2.2-2-4.4-2-6.6V9.4a1.6 1.6 0 0 1 3.2 0V12"/><path d="M17 20c1.4-2.2 2-4.4 2-6.6V9.4a1.6 1.6 0 0 0-3.2 0V12"/><path d="M9 20h6"/>',
    book: '<path d="M12 6.5C10.2 5.3 8 4.8 4.5 5v13c3.5-.2 5.7.3 7.5 1.5 1.8-1.2 4-1.7 7.5-1.5V5C16 4.8 13.8 5.3 12 6.5Z"/><path d="M12 6.5v13"/>',
    bow: '<circle cx="12" cy="6" r="2.2"/><path d="M12 8.4V13l5 4"/><path d="M12 13l-4 3"/>',
    sujud: '<circle cx="7" cy="9" r="2"/><path d="M9 11c2 1.6 4.6 2.4 7.6 2.4H20"/><path d="M4 18h16"/>',
};

function icon(kind, cls) {
    const body = ADHKAR_ICONS[kind] || ADHKAR_ICONS.sun;
    return '<svg viewBox="0 0 24 24" class="' + (cls || 'ic') + '" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + '</svg>';
}

function bellIcon(on) {
    return '<svg viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
        + '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.4 2.3H4.6L6 16.5Z"/>'
        + '<path d="M10 21a2 2 0 0 0 4 0"/>'
        + (on ? '' : '<line x1="4" y1="4" x2="20" y2="20"/>')
        + '</svg>';
}

function setProgress(set, day) {
    let done = 0;
    set.items.forEach(function (item) {
        if ((state.adhkar[day + '|' + item.id] || 0) >= item.target) done += 1;
    });
    return { done: done, total: set.items.length };
}

function adhkarListView(today) {
    let doneAll = 0;
    let totalAll = 0;
    const rows = Object.keys(ADHKAR_SETS).map(function (key) {
        const set = ADHKAR_SETS[key];
        const prog = setProgress(set, today);
        doneAll += prog.done;
        totalAll += prog.total;
        const pct = prog.total ? Math.round((prog.done / prog.total) * 100) : 0;
        return '<button class="set-row" data-act="adhkar-open" data-set="' + key + '">'
            + '<span class="set-icon">' + icon(set.icon) + '</span>'
            + '<span class="set-body">'
            + '<span class="set-name">' + esc(set.label) + '</span>'
            + '<span class="set-meta">قراءة اليوم ' + prog.done + '/' + prog.total + '</span>'
            + '<span class="mini-bar"><i style="width:' + pct + '%"></i></span>'
            + '</span>'
            + '<span class="set-chev">‹</span>'
            + '</button>';
    }).join('');
    const pctAll = totalAll ? Math.round((doneAll / totalAll) * 100) : 0;
    return '<div class="head"><h1>الأذكار</h1><span class="sub">قراءة اليوم ' + doneAll + ' من ' + totalAll + '</span></div>'
        + '<section class="card tight"><div class="card-head"><span class="label">إنجاز النهاردة</span><span class="badge">' + pctAll + '%</span></div>'
        + '<div class="bar"><i style="width:' + pctAll + '%"></i></div></section>'
        + '<section class="card"><div class="card-head"><span class="label">المجموعات</span><span class="badge">' + Object.keys(ADHKAR_SETS).length + ' مجموعات</span></div>'
        + '<div class="set-list">' + rows + '</div></section>';
}

function adhkarView() {
    const today = dateKey(new Date());
    const set = ADHKAR_SETS[adhkarSet];
    if (!set) return adhkarListView(today);
    const prog = setProgress(set, today);
    const items = set.items.map(function (item) {
        const count = state.adhkar[today + '|' + item.id] || 0;
        const done = count >= item.target;
        const percent = Math.min(100, Math.round((count / item.target) * 100));
        return '<div class="dhikr"><div class="dhikr-text">' + esc(item.text) + '</div>'
            + '<div class="dhikr-foot"><span class="dhikr-count">' + Math.min(count, item.target) + '/' + item.target + '</span>'
            + '<div class="mini-bar"><i style="width:' + percent + '%"></i></div>'
            + '<button class="btn ' + (done ? 'ghost' : 'gold') + ' small" data-act="adhkar" data-id="' + item.id + '">' + (done ? 'خلص ✓' : 'اذكر') + '</button></div></div>';
    }).join('');
    return '<div class="head"><button class="back" data-act="adhkar-back">‹ كل الأذكار</button>'
        + '<h1>' + esc(set.label) + '</h1><span class="sub">قراءة اليوم ' + prog.done + '/' + prog.total + '</span></div>'
        + '<section class="card">' + items + '</section>';
}

/* ---------- ١١ب) نصائح دينية (بتتغير كل يوم لوحدها) ---------- */
let tipsFilter = 'all';
let tipsAll = false;

function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
        a = (a + 0x6D2B79F5) >>> 0;
        let t = a;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

function dayNumber() {
    const now = new Date();
    return Math.floor(new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime() / 86400000);
}

/* نفس الاختيار لكل الناس في نفس اليوم، وبيتغير لوحده عند ١٢ بالليل. */
function dailyTips() {
    const want = { ayah: 3, hadith: 2, naseeha: 1 };
    const seed = dayNumber();
    const out = [];
    ['ayah', 'hadith', 'naseeha'].forEach(function (kind, gi) {
        const pool = TIPS.filter(function (tip) { return tip.kind === kind; });
        if (!pool.length) return;
        const rnd = mulberry32(seed * 97 + gi * 31 + 7);
        const order = pool.map(function (_, i) { return i; });
        for (let i = order.length - 1; i > 0; i--) {
            const j = Math.floor(rnd() * (i + 1));
            const tmp = order[i]; order[i] = order[j]; order[j] = tmp;
        }
        order.slice(0, Math.min(want[kind], pool.length)).forEach(function (i) { out.push(pool[i]); });
    });
    return out;
}

function tipsView() {
    const kinds = [
        { id: 'all', label: 'الكل' },
        { id: 'ayah', label: 'آيات' },
        { id: 'hadith', label: 'أحاديث' },
        { id: 'naseeha', label: 'نصائح' },
    ];
    const labelOf = { ayah: 'آية', hadith: 'حديث', naseeha: 'نصيحة' };
    const todaySet = dailyTips();
    const source = tipsAll ? TIPS : todaySet;
    const items = source.filter(function (tip) { return tipsFilter === 'all' || tip.kind === tipsFilter; });
    const cards = items.map(function (tip) {
        return '<div class="tip ' + tip.kind + '">'
            + '<span class="tip-kind">' + labelOf[tip.kind] + '</span>'
            + '<p class="tip-text">' + esc(tip.text) + '</p>'
            + '<span class="tip-ref">' + esc(tip.ref) + '</span></div>';
    }).join('');
    const sub = tipsAll
        ? 'كل النصائح · ' + TIPS.length + ' بمصادرها'
        : 'نصائح النهاردة · بتتغير لوحدها كل يوم ١٢ بالليل';
    return '<div class="head"><h1>نصائح دينية</h1><span class="sub">' + sub + '</span></div>'
        + '<section class="card tight"><div class="chips">' + kinds.map(function (kind) {
            return '<button class="chip' + (tipsFilter === kind.id ? ' active' : '') + '" data-act="tips-filter" data-kind="' + kind.id + '">' + kind.label + '</button>';
        }).join('') + '</div></section>'
        + '<section class="card">' + (cards || '<p class="muted">مفيش في التصنيف ده نهاردة.</p>') + '</section>'
        + '<section class="card tight"><button class="btn ghost wide" data-act="tips-all">'
        + (tipsAll ? 'رجّع نصائح النهاردة' : 'شوف كل الـ' + TIPS.length + ' نصيحة') + '</button></section>';
}

/* ---------- ١١ج) أذكار بعد الصلاة ---------- */
function salahCounts() {
    const today = dateKey(new Date());
    return SALAH_SEQ.map(function (item) {
        return Math.min(state.adhkar[today + '|' + item.id] || 0, item.times);
    });
}

function salahProgress() {
    const counts = salahCounts();
    const done = SALAH_SEQ.filter(function (item, i) { return counts[i] >= item.times; }).length;
    return { done: done, total: SALAH_SEQ.length };
}

function salahView() {
    const counts = salahCounts();
    const prog = salahProgress();
    const rows = SALAH_SEQ.map(function (item, i) {
        const count = counts[i];
        const done = count >= item.times;
        const percent = Math.min(100, Math.round((count / item.times) * 100));
        return '<div class="salah-row' + (done ? ' done' : '') + '">'
            + '<div class="salah-text">' + esc(item.text) + '</div>'
            + (item.verse ? '<p class="salah-verse">' + esc(item.verse) + '</p>' : '')
            + '<div class="salah-foot">'
            + '<span class="salah-count" dir="ltr">' + latn(count) + '/' + latn(item.times) + '</span>'
            + '<div class="mini-bar"><i style="width:' + percent + '%"></i></div>'
            + '<button class="btn ' + (done ? 'ghost' : 'gold') + ' small" data-act="salah" data-id="' + item.id + '">' + (done ? 'خلص ✓' : 'اذكر') + '</button>'
            + '</div>'
            + '<span class="tip-ref">' + esc(item.ref) + '</span></div>';
    }).join('');
    return '<div class="head"><h1>أذكار بعد الصلاة</h1><span class="sub">' + latn(prog.done) + ' من ' + latn(prog.total) + ' · بتبدأ من الأول كل يوم ١٢ بالليل</span></div>'
        + '<section class="card">' + rows + '</section>'
        + '<section class="card tight"><button class="btn ghost wide" data-act="salah-reset">ابدأ من الأول</button></section>';
}

/* ---------- ١٢) شاشة الختمة ---------- */
function khatmaView() {
    const today = dateKey(new Date());
    const start = state.khatmaStart || '';
    const perMonth = state.perMonth;
    const index = dayIndexOf(start, today);
    const juzList = perMonth > 0 && start ? juzForDay(index, perMonth) : [];
    const doneCount = Object.keys(state.khatmaDone || {}).filter(function (key) { return state.khatmaDone[key]; }).length;
    const percent = Math.min(100, Math.round((doneCount / JUZ_PER_KHATMA) * 100));
    const todayCard = juzList.length
        ? '<section class="card"><div class="card-head"><span class="label">ورد النهاردة</span><span class="badge">' + juzList.length + ' جزء</span></div>'
            + '<h2>' + esc(juzLabel(juzList)) + '</h2>'
            + '<p class="muted">حوالي ' + (juzList.length * PAGES_PER_JUZ) + ' صفحة · اليوم ' + (index + 1) + ' من الخطة</p>'
            + '<div class="chips">' + juzList.map(function (juz) {
                const done = state.khatmaDone && state.khatmaDone[juz];
                return '<button class="btn ' + (done ? 'ghost' : 'gold') + ' small" data-act="juzdone" data-juz="' + juz + '">' + (done ? 'الجزء ' + juz + ' خلص ✓' : 'خلصت الجزء ' + juz) + '</button>';
            }).join('') + '</div></section>'
        : '<section class="card"><div class="card-head"><span class="label">ورد النهاردة</span></div>'
            + '<p class="muted">اختار ختمة كام مرة في الشهر، والتطبيق هيقسّم عليك الورد لوحده.</p>'
            + '<button class="btn gold" data-act="startkhatma">ابدأ من النهاردة</button></section>';
    return '<div class="head"><h1>الختمة</h1><span class="sub">وردك من القرآن، مقسوم على أيام الشهر.</span></div>'
        + '<section class="card"><div class="card-head"><span class="label">عايز تختم كام مرة في الشهر؟</span></div><div class="chips">'
        + [0, 1, 2, 3].map(function (value) {
            return '<button class="chip' + (perMonth === value ? ' active' : '') + '" data-act="permonth" data-value="' + value + '">' + (value === 0 ? 'مقفول' : value === 1 ? 'مرة' : value === 2 ? 'مرتين' : 'تلاتة') + '</button>';
        }).join('') + '</div></section>'
        + todayCard
        + '<section class="card"><div class="card-head"><span class="label">الخطة</span><span class="badge">' + doneCount + ' من ' + JUZ_PER_KHATMA + ' جزء</span></div>'
        + '<div class="bar" style="background:rgba(36,26,23,0.08)"><i style="width:' + percent + '%"></i></div>'
        + '<p class="muted">' + (start ? 'بدأت ' + prettyDate(start) + (finishLabel(start, perMonth) ? ' · بتخلص ' + finishLabel(start, perMonth) : '') : 'لسه مبدأتش') + '</p>'
        + '</section>';
}

/* ---------- ١٣) شاشة المالك ---------- */
function ownerView() {
    const totalSadaqa = Object.keys(state.sadaqa || {}).reduce(function (sum, key) { return sum + state.sadaqa[key]; }, 0);
    const activeDays = Object.keys(state.days || {}).length;
    const doneJuz = Object.keys(state.khatmaDone || {}).filter(function (key) { return state.khatmaDone[key]; }).length;
    const khatmas = Math.floor(doneJuz / JUZ_PER_KHATMA);
    const rows = [
        { label: 'إجمالي الذكر', value: state.total },
        { label: 'أطول سلسلة', value: streakOf(state.days) + ' يوم' },
        { label: 'أيام فيها ذكر', value: activeDays },
        { label: 'أجزاء خلصت', value: doneJuz + ' من 30' },
        { label: 'ختمات كاملة', value: khatmas },
        { label: 'صدقات', value: totalSadaqa },
    ].map(function (row) {
        return '<div class="prayer-row"><span class="prayer-name">' + row.label + '</span><span class="prayer-time" style="font-size:15px;color:var(--ink);font-weight:600">' + row.value + '</span></div>';
    }).join('');
    const me = state.user || { name: '', phone: '' };
    return '<div class="head"><h1>الإدارة</h1><span class="sub">' + esc(me.name) + (me.phone ? ' · ' + esc(me.phone) : '') + '</span></div>'
        + '<section class="card"><div class="card-head"><span class="label">إحصائياتك</span></div>' + rows + '</section>'
        ;
}

/* ---------- ١٣ب) شاشة التقويم ---------- */
let calCursor = '';
let calSel = '';

function calMonthStart() {
    if (calCursor) {
        const bits = calCursor.split('-');
        return new Date(Number(bits[0]), Number(bits[1]) - 1, 1);
    }
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
}

function calendarView() {
    const first = calMonthStart();
    const year = first.getFullYear();
    const month = first.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const lead = new Date(year, month, 1).getDay();
    const todayK = dateKey(new Date());
    const selK = calSel || todayK;
    const selDate = new Date(selK + 'T00:00:00');
    const city = cityOf(state);
    const times = prayerTimes(selDate, city.lat, city.lng);
    const selHijri = hijriParts(selDate);
    let gMonth = '';
    try {
        gMonth = new Intl.DateTimeFormat('ar-EG-u-nu-latn', { month: 'long', year: 'numeric' }).format(first);
    } catch (e) {
        gMonth = (month + 1) + '/' + year;
    }
    const hMid = hijriParts(new Date(year, month, 15));
    const weekdays = ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'];

    let cells = '';
    for (let i = 0; i < lead; i++) cells += '<span class="cal-empty"></span>';
    for (let d = 1; d <= daysInMonth; d++) {
        const date = new Date(year, month, d);
        const key = dateKey(date);
        const h = hijriParts(date);
        const cls = 'cal-cell' + (key === selK ? ' sel' : '') + (key === todayK ? ' today' : '');
        cells += '<button class="' + cls + '" data-act="cal-day" data-key="' + key + '"><b>' + d + '</b><i>' + latn(h.day) + '</i></button>';
    }

    const prayerRows = PRAYERS.map(function (prayer) {
        return '<div class="prayer-row"><div><div class="prayer-name">' + prayer.name + '</div></div>'
            + '<div class="prayer-time">' + formatTime(times[prayer.key]) + '</div></div>';
    }).join('');

    const hYear = selHijri.year || 1447;
    const yearOptions = [hYear - 1, hYear, hYear + 1, hYear + 2].map(function (y) {
        return '<option value="' + y + '"' + (y === hYear ? ' selected' : '') + '>' + y + '</option>';
    }).join('');
    const monthOptions = HIJRI_MONTHS.map(function (name, index) {
        return '<option value="' + (index + 1) + '"' + (index + 1 === selHijri.month ? ' selected' : '') + '>' + name + '</option>';
    }).join('');
    let dayOptions = '';
    for (let d = 1; d <= 30; d++) {
        dayOptions += '<option value="' + d + '"' + (d === selHijri.day ? ' selected' : '') + '>' + d + '</option>';
    }

    return '<div class="head"><h1>التقويم</h1><span class="sub">' + esc(hijriLabel(selDate)) + '</span></div>'
        + '<section class="card">'
        + '<div class="cal-head"><button class="cal-nav" data-act="cal-prev" aria-label="الشهر اللي فات">›</button>'
        + '<div class="cal-title"><b>' + esc(gMonth) + '</b><span>' + esc(HIJRI_MONTHS[hMid.month - 1] || '') + ' · ' + hMid.year + '</span></div>'
        + '<button class="cal-nav" data-act="cal-next" aria-label="الشهر الجاي">‹</button></div>'
        + '<div class="cal-week">' + weekdays.map(function (w) { return '<span>' + w + '</span>'; }).join('') + '</div>'
        + '<div class="cal-grid">' + cells + '</div>'
        + '<div class="cal-sel"><span>' + esc(prettyDate(selK)) + '</span><span class="badge">' + esc(hijriLabel(selDate)) + '</span></div>'
        + '</section>'
        + '<section class="card"><div class="card-head"><span class="label">مواقيت الصلاة</span><span class="muted">' + esc(city.name) + '</span></div>'
        + prayerRows + '</section>'
        + '<section class="card"><div class="card-head"><span class="label">محوّل التاريخ</span></div>'
        + '<div class="field"><label for="conv-g">تاريخ ميلادي</label><input id="conv-g" type="date" value="' + selK + '"></div>'
        + '<button class="btn gold small" data-act="conv-g">حوّل الميلادي</button>'
        + '<div class="conv-row"><select id="conv-hd" aria-label="يوم هجري">' + dayOptions + '</select>'
        + '<select id="conv-hm" aria-label="شهر هجري">' + monthOptions + '</select>'
        + '<select id="conv-hy" aria-label="سنة هجرية">' + yearOptions + '</select></div>'
        + '<button class="btn gold small" data-act="conv-h">حوّل الهجري</button>'
        + '<div class="conv-out"><span>ميلادي: <b>' + esc(prettyDate(selK)) + '</b></span><span>هجري: <b>' + esc(hijriLabel(selDate)) + '</b></span></div>'
        + '</section>';
}

/* ---------- ١٣ج) شاشة القبلة ---------- */
let qiblaHeading = null;
let qiblaListening = false;

function onOrientation(event) {
    let heading = null;
    if (typeof event.webkitCompassHeading === 'number') heading = event.webkitCompassHeading;
    else if (typeof event.alpha === 'number') heading = (360 - event.alpha) % 360;
    if (heading === null) return;
    qiblaHeading = heading;
    const city = cityOf(state);
    const bearing = qiblaBearing(city.lat, city.lng);
    const needle = document.getElementById('qibla-needle');
    if (needle) needle.setAttribute('transform', 'rotate(' + ((bearing - heading + 360) % 360).toFixed(1) + ' 100 100)');
    const deg = document.getElementById('qibla-deg');
    if (deg) deg.textContent = Math.round(heading) + '°';
}

function startCompass() {
    const attach = function () {
        if (!qiblaListening) {
            window.addEventListener('deviceorientationabsolute', onOrientation, true);
            window.addEventListener('deviceorientation', onOrientation, true);
            qiblaListening = true;
        }
    };
    if (typeof DeviceOrientationEvent === 'undefined') {
        flash = 'الجهاز أو المتصفح ده مفيهوش بوصلة. استخدم زاوية القبلة من الشمال بالبوصلة العادية.';
        render();
        return;
    }
    if (typeof DeviceOrientationEvent.requestPermission === 'function') {
        DeviceOrientationEvent.requestPermission().then(function (result) {
            if (result === 'granted') {
                attach();
                flash = 'البوصلة شغالة — حط الموبايل أفقي ولف ببطء.';
            } else {
                flash = 'الإذن مرفوض. تقدر تفتحه من إعدادات المتصفح.';
            }
            render();
        }).catch(function () {
            flash = 'مش قادر أشغّل البوصلة على الجهاز ده.';
            render();
        });
        return;
    }
    attach();
    flash = 'البوصلة شغالة — حط الموبايل أفقي ولف ببطء.';
    render();
}

function qiblaView() {
    const city = cityOf(state);
    const bearing = qiblaBearing(city.lat, city.lng);
    const dist = Math.round(distanceKm(city.lat, city.lng));
    const hasHeading = qiblaHeading !== null;
    const rotation = hasHeading ? (bearing - qiblaHeading + 360) % 360 : bearing;
    let ticks = '';
    for (let i = 0; i < 72; i++) {
        const long = i % 6 === 0;
        ticks += '<line x1="100" y1="' + (long ? 11 : 14) + '" x2="100" y2="' + (long ? 21 : 18) + '" transform="rotate(' + (i * 5) + ' 100 100)"/>';
    }
    return '<div class="head"><h1>القبلة</h1><span class="sub">اتجاه الكعبة من ' + esc(city.name) + '</span></div>'
        + '<section class="card compass-card">'
        + '<div class="compass-wrap"><svg viewBox="0 0 200 200" class="compass" role="img" aria-label="بوصلة القبلة">'
        + '<circle cx="100" cy="100" r="96" class="c-ring"/>'
        + '<circle cx="100" cy="100" r="84" class="c-ring-2"/>'
        + '<g class="c-ticks">' + ticks + '</g>'
        + '<text x="100" y="42" class="c-letter">ش</text>'
        + '<text x="100" y="170" class="c-letter">ج</text>'
        + '<text x="168" y="107" class="c-letter">ق</text>'
        + '<text x="32" y="107" class="c-letter">غ</text>'
        + '<g id="qibla-needle" transform="rotate(' + rotation.toFixed(1) + ' 100 100)">'
        + '<polygon points="100,24 93,100 107,100" class="c-needle"/>'
        + '<circle cx="100" cy="29" r="6.5" class="c-kaaba"/>'
        + '</g>'
        + '<circle cx="100" cy="100" r="7" class="c-hub"/>'
        + '</svg></div>'
        + '<div class="compass-stats">'
        + '<div><b>' + Math.round(bearing) + '°</b><span>زاوية القبلة</span></div>'
        + '<div><b>' + dist + ' كم</b><span>المسافة لمكة</span></div>'
        + '<div><b id="qibla-deg">' + (hasHeading ? Math.round(qiblaHeading) + '°' : '—') + '</b><span>اتجاه الجهاز</span></div>'
        + '</div>'
        + (hasHeading
            ? '<p class="muted">لف الموبايل ببطء لحد ما السهم الذهبي يبقى لفوق، وبعدها ابقى في نفس الاتجاه.</p>'
            : '<button class="btn gold wide" data-act="qibla-on">شغّل البوصلة</button>'
                + '<p class="muted">مش لاقي بوصلة؟ القبلة على ' + Math.round(bearing) + '° من الشمال.</p>')
        + '</section>';
}

/* ---------- ١٣د) شاشة صلّ الآن ---------- */
function prayNowView() {
    const now = new Date();
    const city = cityOf(state);
    const next = nextPrayer(now, city.lat, city.lng);
    const left = next.at.getTime() - now.getTime();
    return '<div class="fullscreen" role="dialog" aria-label="صلّ الآن">'
        + '<div class="fs-top"><span class="fs-city">' + esc(city.name) + '</span>'
        + '<button class="fs-x" data-act="praynow-close" aria-label="إغلاق">✕</button></div>'
        + '<div class="fs-body">'
        + '<span class="fs-label">' + (next.tomorrow ? 'فجر بكرة' : 'الصلاة الجاية') + '</span>'
        + '<h1 class="fs-name">' + next.name + '</h1>'
        + '<div class="fs-time">' + formatTime(next.minutes) + '</div>'
        + '<div class="fs-count">' + countdownLabel(left) + '</div>'
        + '</div>'
        + '<div class="fs-actions"><button class="btn gold wide" data-act="praynow-done" data-key="' + next.key + '">صلّيت</button>'
        + '<button class="btn ghost wide" data-act="praynow-close">إغلاق</button></div>'
        + '</div>';
}

/* ---------- ١٣هـ) القرآن: النص محفوظ جوّه التطبيق (quran.json) والتلاوة من islamic.network ----------
   قبل كده كان النص بيتجاب من api.alquran.cloud سورة سورة، والـAPI ده بيحدد الطلبات
   بـ12 طلب في الثانية لكل IP ويرجّع 429 «API rate limit exceeded» من غير بيانات،
   فأغلب السور كانت بتفشل. النص دلوقتي جزء من التطبيق نفسه: بيفتح فورًا، بيشتغل
   من غير إنترنت، ومفيش أي طلب شبكة غير صوت التلاوة. */
const QURAN_DATA = 'quran.json';
const QURAN_AUDIO_128 = 'https://cdn.islamic.network/quran/audio/128/ar.alafasy/';
const QURAN_AUDIO_64 = 'https://cdn.islamic.network/quran/audio/64/ar.alafasy/';
let quranMode = 'surah';
let quranData = null;
let quranLoad = 'idle'; /* idle | loading | ready | failed */
let quranTries = 0;
let quranError = '';
let quranOpen = null;
let quranPlaying = 0;
let quranAudio = null;
let quranAudioTier = 128;
let quranAudioNote = '';
let quranFilter = '';

/* تحميل نص القرآن مرة واحدة (ملف جوّه الموقع، والـservice worker بيحفظه) */
function loadQuran() {
    if (quranLoad === 'loading' || quranLoad === 'ready') return;
    quranLoad = 'loading';
    quranError = '';
    quranTries += 1;
    let timer = null;
    let controller = null;
    const options = {};
    try {
        if (typeof AbortController === 'function') {
            controller = new AbortController();
            options.signal = controller.signal;
            timer = setTimeout(function () { try { controller.abort(); } catch (e) {} }, 25000);
        }
    } catch (e) {}
    fetch(QURAN_DATA, options).then(function (response) {
        if (!response || !response.ok) throw new Error('http ' + (response ? response.status : '0'));
        return response.json();
    }).then(function (data) {
        if (!data || !data.surahs || !data.surahs.length) throw new Error('empty');
        if (timer) clearTimeout(timer);
        quranData = data;
        quranLoad = 'ready';
        try { localStorage.removeItem('qatra.quran.surahs'); } catch (e) {}
        render();
    }).catch(function () {
        if (timer) clearTimeout(timer);
        /* محاولة تانية لوحدها قبل ما نطلع خطأ — أول تحميل بيبقى أبطأ من اللي بعده */
        if (quranTries < 2) {
            quranLoad = 'idle';
            setTimeout(function () { loadQuran(); }, 800);
            return;
        }
        quranLoad = 'failed';
        quranError = 'مش قادر أفتح نص القرآن. اتأكد من الإنترنت وجرّب تاني.';
        render();
    });
}

function surahByNumber(number) {
    if (!quranData) return null;
    for (let i = 0; i < quranData.surahs.length; i++) if (quranData.surahs[i].n === number) return quranData.surahs[i];
    return null;
}

/* رقم أول آية في السورة في المصحف كله — بيستخدمه مشغّل التلاوة */
function surahOffset(number) {
    if (!quranData) return 1;
    let first = 1;
    for (let i = 0; i < quranData.surahs.length; i++) {
        if (quranData.surahs[i].n === number) return first;
        first += quranData.surahs[i].c;
    }
    return 1;
}

function audioEl() {
    if (!quranAudio) {
        quranAudio = new Audio();
        quranAudio.preload = 'none';
        quranAudio.addEventListener('ended', function () {
            const list = quranOpen ? quranOpen.ayahs : [];
            let index = -1;
            for (let i = 0; i < list.length; i++) if (list[i].n === quranPlaying) index = i;
            if (index >= 0 && index + 1 < list.length) playAyah(list[index + 1].n);
            else {
                quranPlaying = 0;
                render();
            }
        });
        /* لو جودة 128 مش راضية تتحمّل، بنجرب 64 مرة واحدة، وبعدها بنقول للمستخدم */
        quranAudio.addEventListener('error', function () {
            if (!quranPlaying) return;
            if (quranAudioTier === 128) {
                quranAudioTier = 64;
                playAyah(quranPlaying, true);
                return;
            }
            quranAudioNote = 'التلاوة مش راضية تتحمّل. اتأكد من الإنترنت وجرّب تاني.';
            quranPlaying = 0;
            render();
        });
    }
    return quranAudio;
}

function playAyah(globalNumber, keepTier) {
    if (!keepTier) quranAudioTier = 128;
    quranPlaying = globalNumber;
    quranAudioNote = '';
    const audio = audioEl();
    audio.src = (quranAudioTier === 128 ? QURAN_AUDIO_128 : QURAN_AUDIO_64) + globalNumber + '.mp3';
    const started = audio.play();
    if (started && started.catch) {
        started.catch(function () {
            quranAudioNote = 'المتصفح منع التشغيل. دوس زرار التشغيل تاني.';
            quranPlaying = 0;
            render();
        });
    }
    render();
}

function stopAyah() {
    if (quranAudio) {
        try { quranAudio.pause(); } catch (e) {}
    }
    quranPlaying = 0;
    render();
}

function openSurah(number) {
    const surah = surahByNumber(number);
    if (!surah) {
        quranError = 'مش قادر أفتح السورة. جرّب تاني.';
        quranLoad = quranData ? 'ready' : 'failed';
        render();
        return;
    }
    stopAyah();
    quranAudioNote = '';
    const first = surahOffset(number);
    quranOpen = {
        title: surah.name,
        sub: surah.c + ' آية · ' + (surah.t === 'm' ? 'مدنية' : 'مكية'),
        kind: 'surah',
        number: surah.n,
        ayahs: surah.a.map(function (pair, index) {
            return { n: first + index, text: pair[0], numberInSurah: index + 1, juz: pair[1], surahName: surah.name };
        }),
    };
    render();
    window.scrollTo(0, 0);
}

function openJuz(number) {
    if (!quranData) return;
    stopAyah();
    quranAudioNote = '';
    const list = [];
    let global = 1;
    quranData.surahs.forEach(function (surah) {
        surah.a.forEach(function (pair, index) {
            if (pair[1] === number) {
                list.push({ n: global, text: pair[0], numberInSurah: index + 1, juz: pair[1], surahName: surah.name });
            }
            global += 1;
        });
    });
    if (!list.length) {
        quranError = 'مش قادر أفتح الجزء. جرّب تاني.';
        render();
        return;
    }
    quranOpen = {
        title: 'الجزء ' + number,
        sub: list.length + ' آية · من ' + list[0].surahName + ' إلى ' + list[list.length - 1].surahName,
        kind: 'juz',
        number: number,
        ayahs: list,
    };
    render();
    window.scrollTo(0, 0);
}

function quranReader() {
    const list = quranOpen;
    const playing = quranPlaying;
    const ayahs = list.ayahs.map(function (item) {
        const on = item.n === playing;
        return '<div class="ayah' + (on ? ' playing' : '') + '">'
            + '<div class="ayah-head"><span class="ayah-n">' + item.numberInSurah + '</span>'
            + '<span class="ayah-src">' + esc(item.surahName) + ' · جزء ' + item.juz + '</span>'
            + '<button class="ayah-play' + (on ? ' on' : '') + '" data-act="ayah" data-n="' + item.n + '" aria-label="تلاوة الآية">' + (on ? '⏸' : '▶') + '</button></div>'
            + '<p class="ayah-text">' + esc(item.text) + '</p></div>';
    }).join('');
    const note = quranAudioNote
        ? '<p class="muted">' + esc(quranAudioNote) + '</p>'
        : '<p class="muted">التلاوة بصوت مشاري العفاسي، آية آية، من غير ما تحتاج تحمّل حاجة.</p>';
    return '<div class="head"><button class="back" data-act="quran-back">‹ القرآن</button>'
        + '<h1>' + esc(list.title) + '</h1><span class="sub">' + esc(list.sub) + '</span></div>'
        + '<section class="card tight quran-bar"><div class="chips">'
        + '<button class="btn gold small" data-act="quran-playall">▶ شغّل من الأول</button>'
        + '<button class="btn ghost small" data-act="quran-stop">■ وقف</button>'
        + '</div>' + note + '</section>'
        + '<section class="card quran-body">' + ayahs + '</section>';
}

/* البحث في السور بيتجاهل التشكيل والهمزات، عشان «الكهف» تلاقي «سُورَةُ الكَهۡفِ» */
function plainArabic(text) {
    return String(text || '')
        .replace(/[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u0640\u08d3-\u08ff]/g, '')
        .replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627')
        .replace(/\u0649/g, '\u064a')
        .replace(/\u0629/g, '\u0647')
        .replace(/\s+/g, ' ')
        .trim();
}

function quranRows() {
    const surahs = quranData ? quranData.surahs : [];
    const needle = plainArabic(quranFilter);
    const rows = surahs.filter(function (surah) {
        if (!needle) return true;
        return plainArabic(surah.name).indexOf(needle) >= 0 || String(surah.n) === quranFilter;
    }).map(function (surah) {
        return '<button class="set-row" data-act="quran-open" data-n="' + surah.n + '">'
            + '<span class="set-icon surah-num">' + surah.n + '</span>'
            + '<span class="set-body"><span class="set-name">' + esc(surah.name) + '</span>'
            + '<span class="set-meta">' + surah.c + ' آية · ' + (surah.t === 'm' ? 'مدنية' : 'مكية') + '</span></span>'
            + '<span class="set-chev">‹</span></button>';
    }).join('');
    return rows || '<p class="muted">مفيش سورة بالاسم ده.</p>';
}

function quranView() {
    if (quranOpen) return quranReader();
    if (quranLoad === 'idle') loadQuran();
    const head = '<div class="head"><h1>القرآن</h1><span class="sub">114 سورة · نص عثماني وتلاوة</span></div>';
    if (quranLoad === 'loading') return head + '<section class="card"><p class="muted">بيحمّل…</p></section>';
    if (quranLoad === 'failed') {
        return head + '<section class="card"><p class="muted">' + esc(quranError || 'مش قادر أفتح نص القرآن. جرّب تاني.') + '</p>'
            + '<button class="btn gold small" data-act="quran-reload">جرّب تاني</button></section>';
    }
    const modes = '<section class="card tight"><div class="chips">'
        + '<button class="chip' + (quranMode === 'surah' ? ' active' : '') + '" data-act="quran-mode" data-mode="surah">سور</button>'
        + '<button class="chip' + (quranMode === 'juz' ? ' active' : '') + '" data-act="quran-mode" data-mode="juz">أجزاء</button>'
        + '</div></section>';
    if (quranMode === 'juz') {
        let chips = '';
        for (let i = 1; i <= 30; i++) chips += '<button class="chip" data-act="quran-juz" data-n="' + i + '">' + i + '</button>';
        return head + modes + '<section class="card"><div class="card-head"><span class="label">اختار الجزء</span></div><div class="chips">' + chips + '</div></section>';
    }
    return head + modes
        + '<section class="card tight"><div class="field">'
        + '<input id="q-search" type="search" placeholder="دوّر على سورة بالاسم أو الرقم" aria-label="بحث في السور" value="' + esc(quranFilter) + '"></div></section>'
        + '<section class="card"><div class="set-list" id="q-list">' + quranRows() + '</div></section>'
        + '<p class="muted">النص العثماني من مشروع تنزيل · التلاوة: مشاري العفاسي</p>';
}

/* ---------- ١٣و) صوت الأذان ---------- */
const ADHAN_SEQ = [
    { f: 440, d: 0.55 }, { f: 523, d: 0.45 }, { f: 587, d: 0.75 }, { f: 523, d: 0.5 }, { f: 440, d: 0.9 },
    { f: 392, d: 0.45 }, { f: 440, d: 0.45 }, { f: 523, d: 0.6 }, { f: 587, d: 0.9 }, { f: 523, d: 0.5 }, { f: 440, d: 1.3 },
    { f: 440, d: 0.45 }, { f: 494, d: 0.45 }, { f: 523, d: 0.6 }, { f: 494, d: 0.45 }, { f: 440, d: 0.8 },
    { f: 392, d: 0.5 }, { f: 349, d: 0.6 }, { f: 392, d: 0.5 }, { f: 440, d: 1.6 },
];
let adhanCtx = null;
let adhanOn = false;

/* صوت الأذان: تسجيل من المسجد الحرام (adhan.mp3) مع نغمة بديلة لو الملف مش قادر يشتغل */
const ADHAN_SRC = 'adhan.mp3';
let adhanAudio = null;

function adhanEl() {
    if (!adhanAudio) {
        adhanAudio = new Audio(ADHAN_SRC);
        adhanAudio.preload = 'auto';
        adhanAudio.addEventListener('ended', function () {
            adhanOn = false;
            render();
        });
        adhanAudio.addEventListener('error', function () {
            adhanAudio = null;
        });
    }
    return adhanAudio;
}

function playAdhan() {
    try {
        const audio = adhanEl();
        audio.currentTime = 0;
        const started = audio.play();
        if (started && started.catch) {
            started.catch(function () {
                playAdhanTone();
            });
        }
    } catch (e) {
        playAdhanTone();
    }
    adhanOn = true;
    render();
}

function stopAdhan() {
    if (adhanAudio) {
        try {
            adhanAudio.pause();
            adhanAudio.currentTime = 0;
        } catch (e) {}
    }
    stopAdhanTone();
    adhanOn = false;
    render();
}

function playAdhanTone() {
    try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) {
            flash = 'المتصفح ده مش بيدعم تشغيل الصوت.';
            render();
            return;
        }
        stopAdhan();
        adhanCtx = new Ctx();
        const ctx = adhanCtx;
        let t = ctx.currentTime + 0.15;
        ADHAN_SEQ.forEach(function (note) {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            const filter = ctx.createBiquadFilter();
            const lfo = ctx.createOscillator();
            const lfoGain = ctx.createGain();
            filter.type = 'lowpass';
            filter.frequency.value = 1700;
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(note.f, t);
            lfo.frequency.value = 5.4;
            lfoGain.gain.value = 3.2;
            lfo.connect(lfoGain);
            lfoGain.connect(osc.frequency);
            gain.gain.setValueAtTime(0.0001, t);
            gain.gain.exponentialRampToValueAtTime(0.2, t + 0.08);
            gain.gain.exponentialRampToValueAtTime(0.0001, t + note.d);
            osc.connect(filter);
            filter.connect(gain);
            gain.connect(ctx.destination);
            osc.start(t);
            lfo.start(t);
            osc.stop(t + note.d + 0.05);
            lfo.stop(t + note.d + 0.05);
            t += note.d + 0.06;
        });
        adhanOn = true;
        setTimeout(function () {
            if (adhanCtx === ctx) {
                adhanOn = false;
                render();
            }
        }, (t - ctx.currentTime + 0.3) * 1000);
    } catch (e) {
        adhanOn = false;
        flash = 'مش قادر أشغّل الصوت على الجهاز ده.';
    }
    render();
}

function stopAdhanTone() {
    if (adhanCtx) {
        try { adhanCtx.close(); } catch (e) {}
        adhanCtx = null;
    }
    adhanOn = false;
}

const ADHAN_KEY = 'qatra.adhan';

function checkAdhan() {
    if (!state.user || !state.adhanSound) return;
    const now = new Date();
    const city = cityOf(state);
    const times = prayerTimes(now, city.lat, city.lng);
    const minutes = now.getHours() * 60 + now.getMinutes() + now.getSeconds() / 60;
    let store = {};
    try { store = JSON.parse(localStorage.getItem(ADHAN_KEY) || '{}'); } catch (e) {}
    for (let i = 0; i < PRAYER_ONLY.length; i++) {
        const key = PRAYER_ONLY[i];
        const at = times[key];
        const marker = dateKey(now) + '|' + key;
        if (minutes >= at && minutes - at <= 2 && !store[marker] && (state.prayerRemind || {})[key] !== false) {
            store[marker] = 1;
            try { localStorage.setItem(ADHAN_KEY, JSON.stringify(store)); } catch (e) {}
            playAdhan();
            notify('الأذان دلوقتي', 'أذان ' + (PRAYERS.find(function (p) { return p.key === key; }) || {}).name + ' — ' + city.name);
        }
    }
}

/* ---------- ١٣ز) إشعارات الخلفية (Web Push عبر Cloudflare Worker) ---------- */
const PUSH_STATE_KEY = 'qatra.push';

function pushReady() {
    return !!PUSH_API
        && !!PUSH_VAPID
        && typeof navigator !== 'undefined'
        && 'serviceWorker' in navigator
        && 'PushManager' in window;
}

function pushOn() {
    return localStorage.getItem(PUSH_STATE_KEY) === 'on';
}

function urlBase64ToBytes(base64) {
    const padded = String(base64).replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (String(base64).length % 4)) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return bytes;
}

function pushBody(subscription) {
    const city = cityOf(state);
    const prayers = {};
    PRAYER_ONLY.forEach(function (key) {
        prayers[key] = (state.prayerRemind || {})[key] !== false;
    });
    let tz = 'Africa/Cairo';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || tz; } catch (e) {}
    return {
        subscription: typeof subscription.toJSON === 'function' ? subscription.toJSON() : subscription,
        lat: city.lat,
        lng: city.lng,
        city: city.name,
        tz: tz,
        prayers: prayers,
        remindBefore: state.remind || 0,
    };
}

function postJson(url, data) {
    return fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
}

async function enablePush() {
    if (!pushReady()) {
        flash = 'إشعارات الخلفية لسه مش متاحة — محتاجة السيرفر يتنشر الأول.';
        render();
        return;
    }
    if (!('Notification' in window)) {
        flash = 'المتصفح ده مش بيدعم الإشعارات.';
        render();
        return;
    }
    const permission = await Notification.requestPermission();
    if (permission !== 'granted') {
        flash = 'الإشعارات مرفوضة. تقدر تفتحها من إعدادات المتصفح.';
        render();
        return;
    }
    try {
        const registration = await navigator.serviceWorker.ready;
        const subscription = await registration.pushManager.subscribe({
            userVisibleOnly: true,
            applicationServerKey: urlBase64ToBytes(PUSH_VAPID),
        });
        await postJson(PUSH_API + '/subscribe', pushBody(subscription));
        localStorage.setItem(PUSH_STATE_KEY, 'on');
        flash = 'تمام — الإشعارات هتوصلك وقت الأذان والتطبيق مقفول.';
    } catch (e) {
        flash = 'مش قادر أشغّل إشعارات الخلفية على الجهاز ده.';
    }
    render();
}

async function disablePush() {
    try {
        const registration = await navigator.serviceWorker.ready;
        const subscription = await registration.pushManager.getSubscription();
        if (subscription) {
            if (PUSH_API) await postJson(PUSH_API + '/unsubscribe', { endpoint: subscription.endpoint }).catch(function () {});
            await subscription.unsubscribe();
        }
    } catch (e) {}
    localStorage.removeItem(PUSH_STATE_KEY);
    flash = 'إشعارات الخلفية اتوقفت.';
    render();
}

let pushSyncTimer = null;

function schedulePushSync() {
    if (!pushReady() || !pushOn()) return;
    clearTimeout(pushSyncTimer);
    pushSyncTimer = setTimeout(function () {
        navigator.serviceWorker.ready.then(function (registration) {
            return registration.pushManager.getSubscription();
        }).then(function (subscription) {
            if (!subscription) return;
            return postJson(PUSH_API + '/subscribe', pushBody(subscription));
        }).catch(function () {});
    }, 2500);
}

/* ---------- ١٤) الرسم ---------- */
const appEl = document.getElementById('app');
let tab = 'today';
try {
    const requestedTab = new URLSearchParams(location.search).get('tab');
    if (requestedTab && ['today', 'salah', 'tasbih', 'adhkar', 'tips', 'quran', 'qibla', 'calendar', 'khatma', 'profile', 'owner'].indexOf(requestedTab) >= 0) tab = requestedTab;
} catch (e) {}
try {
    const startTab = tab;
    history.replaceState({ tab: 'today' }, '');
    if (startTab !== 'today') history.pushState({ tab: startTab }, '');
} catch (e) {}
let adhkarSet = 'list';
let prayNow = false;
let pulse = 0;
let flash = '';

function render() {
    if (!appEl) return;
    ensureDay();
    if (state.user) checkAdmin();
    if (tab === 'owner' && !isAdmin()) tab = 'today';
    if (state.user && prayNow) {
        appEl.innerHTML = prayNowView();
        pulse = 0;
        return;
    }
    const body = !state.user ? signupView()
        : tab === 'tasbih' ? tasbihView()
            : tab === 'adhkar' ? adhkarView()
                : tab === 'salah' ? salahView()
                : tab === 'tips' ? tipsView()
                : tab === 'quran' ? quranView()
                    : tab === 'qibla' ? qiblaView()
                    : tab === 'calendar' ? calendarView()
                        : tab === 'khatma' ? khatmaView()
                            : tab === 'profile' ? profileView()
                                : tab === 'owner' ? ownerView()
                                    : todayView();
    const back = state.user && tab !== 'today'
        ? '<div class="sheet-bar"><button class="back" data-act="home">‹ كل الأقسام</button></div>'
        : '';
    appEl.innerHTML = (flash ? '<div class="note">' + esc(flash) + '</div>' : '') + back + body;
    pulse = 0;
}

/* ---------- ١٥) الأحداث ---------- */
function digitsOnly(value) {
    return String(value || '').replace(/\D/g, '');
}

function handleSignup() {
    const nameInput = document.getElementById('f-name');
    const phoneInput = document.getElementById('f-phone');
    const errorEl = document.getElementById('f-error');
    const name = (nameInput && nameInput.value || '').trim();
    const digits = digitsOnly(phoneInput && phoneInput.value);
    const fail = function (message) {
        if (errorEl) {
            errorEl.textContent = message;
            errorEl.classList.remove('hidden');
        }
    };
    if (name.length < 2) return fail('اكتب اسمك الأول.');
    const local = digits.replace(/^0/, '');
    if (!/^1[0125]\d{8}$/.test(local)) return fail('رقم التليفون مش مظبوط. اكتب 11 رقم يبدأوا بـ 01.');
    state.user = { name: name, phone: '+20' + local, joinedAt: new Date().toISOString() };
    persist();
    render();
}

document.addEventListener('click', function (event) {
    const el = event.target.closest('[data-act]');
    if (!el) return;
    const act = el.getAttribute('data-act');
    const today = dateKey(new Date());

    if (act === 'signup') {
        handleSignup();
        return;
    }
    if (act === 'home') {
        const st = history.state || {};
        if (st.tab && st.tab !== 'today') {
            try { history.back(); return; } catch (e) {}
        }
        tab = 'today';
        adhkarSet = 'list';
        flash = '';
        render();
        window.scrollTo(0, 0);
        return;
    }
    if (act === 'tips-filter') {
        tipsFilter = el.getAttribute('data-kind') || 'all';
        render();
        return;
    }
    if (act === 'tab') {
        const next = el.getAttribute('data-tab');
        if (!next || next === tab) return;
        tab = next;
        flash = '';
        render();
        window.scrollTo(0, 0);
        try { history.pushState({ tab: next }, ''); } catch (e) {}
        return;
    }
    if (act === 'tap') {
        const before = (state.count || 0) % ROUND;
        dropAnim = { idx: before, prevShown: before, at: Date.now() };
        state.count = (state.count || 0) + 1;
        if (state.count % ROUND === 0) {
            roundFlash = Date.now();
            setTimeout(function () { roundFlash = 0; render(); }, 1750);
        }
        setTimeout(function () { dropAnim = null; render(); }, 700);
        const key = today + '|d-' + (state.dhikr || 'subhan');
        state.adhkar[key] = (state.adhkar[key] || 0) + 1;
        state = bump(state, 1);
        pulse = Date.now();
        persist();
        render();
        return;
    }
    if (act === 'reset') {
        state.count = 0;
        persist();
        render();
        return;
    }
    if (act === 'dhikr') {
        state.dhikr = el.getAttribute('data-value');
        state.count = 0;
        persist();
        render();
        return;
    }
    if (act === 'target') {
        state.target = Number(el.getAttribute('data-value'));
        persist();
        render();
        return;
    }
    if (act === 'pray') {
        state = togglePrayed(state, el.getAttribute('data-key'));
        persist();
        render();
        return;
    }
    if (act === 'ask') {
        const key = el.getAttribute('data-key');
        if (el.getAttribute('data-answer') === 'yes') {
            state = togglePrayed(state, key);
        } else {
            state.skipped = Object.assign({}, state.skipped || {});
            state.skipped[today + '|' + key] = 1;
        }
        persist();
        render();
        return;
    }
    if (act === 'pp') {
        const id = el.getAttribute('data-id');
        const item = POST_PRAYER.find(function (entry) { return entry.id === id; });
        const key = today + '|' + id;
        const current = state.adhkar[key] || 0;
        if (current < item.target) {
            state.adhkar[key] = current + 1;
            state = bump(state, 1);
            pulse = Date.now();
        }
        persist();
        render();
        return;
    }
    if (act === 'salah') {
        const id = el.getAttribute('data-id');
        const item = SALAH_SEQ.find(function (entry) { return entry.id === id; });
        if (!item) return;
        const key = today + '|' + id;
        const current = state.adhkar[key] || 0;
        if (current < item.times) {
            state.adhkar[key] = current + 1;
            state = bump(state, 1);
            pulse = Date.now();
        }
        persist();
        render();
        return;
    }
    if (act === 'salah-reset') {
        const prefix = today + '|';
        SALAH_SEQ.forEach(function (item) { delete state.adhkar[prefix + item.id]; });
        persist();
        render();
        return;
    }
    if (act === 'tips-all') {
        tipsAll = !tipsAll;
        render();
        return;
    }
    if (act === 'sadaqa') {
        state = bumpSadaqa(state, Number(el.getAttribute('data-delta')));
        persist();
        render();
        return;
    }
    if (act === 'adhkar-tab') {
        adhkarSet = el.getAttribute('data-set');
        render();
        return;
    }
    if (act === 'adhkar') {
        const id = el.getAttribute('data-id');
        const set = ADHKAR_SETS[adhkarSet] || ADHKAR_SETS.morning;
        const item = set.items.find(function (entry) { return entry.id === id; });
        const key = today + '|' + id;
        const current = state.adhkar[key] || 0;
        if (item && current < item.target) {
            state.adhkar[key] = current + 1;
            state = bump(state, 1);
            pulse = Date.now();
        }
        persist();
        render();
        return;
    }
    if (act === 'permonth') {
        const value = Number(el.getAttribute('data-value'));
        state.perMonth = value;
        if (value > 0 && !state.khatmaStart) state.khatmaStart = today;
        persist();
        render();
        return;
    }
    if (act === 'startkhatma') {
        state.khatmaStart = today;
        if (!state.perMonth) state.perMonth = 1;
        persist();
        render();
        return;
    }
    if (act === 'juzdone') {
        const juz = Number(el.getAttribute('data-juz'));
        state.khatmaDone = Object.assign({}, state.khatmaDone || {});
        state.khatmaDone[juz] = state.khatmaDone[juz] ? 0 : 1;
        persist();
        render();
        return;
    }
    if (act === 'city') {
        state.city = el.getAttribute('data-id');
        persist();
        render();
        return;
    }
    if (act === 'remind') {
        state.remind = Number(el.getAttribute('data-value'));
        persist();
        render();
        return;
    }
    if (act === 'adhkar-open') {
        adhkarSet = el.getAttribute('data-set');
        flash = '';
        render();
        window.scrollTo(0, 0);
        return;
    }
    if (act === 'adhkar-back') {
        adhkarSet = 'list';
        render();
        window.scrollTo(0, 0);
        return;
    }
    if (act === 'prem') {
        const prayerKey = el.getAttribute('data-key');
        const map = Object.assign({}, state.prayerRemind || {});
        map[prayerKey] = map[prayerKey] === false;
        state.prayerRemind = map;
        persist();
        render();
        return;
    }
    if (act === 'praynow') {
        prayNow = true;
        render();
        return;
    }
    if (act === 'praynow-close') {
        prayNow = false;
        render();
        return;
    }
    if (act === 'praynow-done') {
        const prayerKey = el.getAttribute('data-key');
        const list = state.prayed[today] || [];
        if (list.indexOf(prayerKey) < 0) state = togglePrayed(state, prayerKey);
        prayNow = false;
        persist();
        render();
        return;
    }
    if (act === 'cal-prev' || act === 'cal-next') {
        const base = calMonthStart();
        const step = act === 'cal-next' ? 1 : -1;
        const moved = new Date(base.getFullYear(), base.getMonth() + step, 1);
        calCursor = moved.getFullYear() + '-' + String(moved.getMonth() + 1).padStart(2, '0');
        render();
        return;
    }
    if (act === 'cal-day') {
        calSel = el.getAttribute('data-key');
        render();
        return;
    }
    if (act === 'conv-g') {
        const input = document.getElementById('conv-g');
        if (input && input.value) {
            const picked = new Date(input.value + 'T00:00:00');
            calSel = input.value;
            calCursor = picked.getFullYear() + '-' + String(picked.getMonth() + 1).padStart(2, '0');
            render();
        }
        return;
    }
    if (act === 'conv-h') {
        const hd = Number((document.getElementById('conv-hd') || {}).value || 1);
        const hm = Number((document.getElementById('conv-hm') || {}).value || 1);
        const hy = Number((document.getElementById('conv-hy') || {}).value || 1447);
        const converted = hijriToGregorian(hy, hm, hd);
        calSel = dateKey(converted);
        calCursor = converted.getFullYear() + '-' + String(converted.getMonth() + 1).padStart(2, '0');
        render();
        return;
    }
    if (act === 'quran-mode') {
        quranMode = el.getAttribute('data-mode');
        render();
        return;
    }
    if (act === 'quran-open') {
        openSurah(Number(el.getAttribute('data-n')));
        return;
    }
    if (act === 'quran-juz') {
        openJuz(Number(el.getAttribute('data-n')));
        return;
    }
    if (act === 'quran-back') {
        stopAyah();
        quranOpen = null;
        quranError = '';
        quranAudioNote = '';
        render();
        window.scrollTo(0, 0);
        return;
    }
    if (act === 'quran-reload') {
        quranLoad = 'idle';
        quranTries = 0;
        quranError = '';
        render();
        return;
    }
    if (act === 'quran-find') {
        const input = document.getElementById('q-search');
        quranFilter = input ? input.value.trim() : '';
        render();
        return;
    }
    if (act === 'quran-playall') {
        if (quranOpen && quranOpen.ayahs.length) playAyah(quranOpen.ayahs[0].n);
        return;
    }
    if (act === 'quran-stop') {
        stopAyah();
        return;
    }
    if (act === 'ayah') {
        const number = Number(el.getAttribute('data-n'));
        if (quranPlaying === number) stopAyah();
        else playAyah(number);
        return;
    }
    if (act === 'push-on') {
        enablePush();
        return;
    }
    if (act === 'push-off') {
        disablePush();
        return;
    }
    if (act === 'adhan-play') {
        playAdhan();
        return;
    }
    if (act === 'adhan-stop') {
        stopAdhan();
        render();
        return;
    }
    if (act === 'adhan-toggle') {
        state.adhanSound = !state.adhanSound;
        persist();
        render();
        return;
    }
    if (act === 'qibla-on') {
        startCompass();
        return;
    }
    if (act === 'install') {
        askInstall();
        return;
    }
    if (act === 'notify') {
        askNotifications();
        return;
    }
    if (act === 'wipe') {
        if (window.confirm('هتمسح كل حاجة على الجهاز: الاسم والرقم والصلوات والأذكار. متأكد؟')) {
            state = Object.assign({}, DEFAULT_STATE);
            state.updatedAt = Date.now();
            saveLocal();
            if (dbRef) dbRef.remove().catch(function () {});
            render();
        }
    }
});

document.addEventListener('keydown', function (event) {
    if (event.key === 'Enter' && !state.user) {
        const active = document.activeElement;
        if (active && (active.id === 'f-name' || active.id === 'f-phone')) handleSignup();
    }
});

/* ---------- ١٦) PWA: التثبيت والإشعارات ---------- */
let deferredPrompt = null;
let swRegistration = null;

window.addEventListener('beforeinstallprompt', function (event) {
    event.preventDefault();
    deferredPrompt = event;
});

function askInstall() {
    if (deferredPrompt) {
        deferredPrompt.prompt();
        deferredPrompt = null;
        return;
    }
    flash = 'لو الزرار مش شغال: من متصفح الموبايل افتح القائمة (⋮) واختار «إضافة إلى الشاشة الرئيسية». على الآيفون: زرار المشاركة ← «إضافة إلى الشاشة الرئيسية».';
    render();
}

function askNotifications() {
    if (!('Notification' in window)) {
        flash = 'المتصفح ده مش بيدعم الإشعارات.';
        render();
        return;
    }
    Notification.requestPermission().then(function (permission) {
        if (permission === 'granted') {
            flash = 'الإشعارات اتفعّلت. هنبعتلك تنبيه قبل الأذان وانت فاتح التطبيق.';
            notify('الإشعارات شغالة ✓', 'هنبعتلك تنبيه قبل الأذان.');
        } else {
            flash = 'الإشعارات مقفولة. تقدر تفتحها من إعدادات المتصفح.';
        }
        render();
    });
}

function notify(title, body) {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    if (swRegistration && swRegistration.showNotification) {
        swRegistration.showNotification(title, { body: body, icon: 'icon-192.png', badge: 'icon-192.png', lang: 'ar', dir: 'rtl' });
    } else {
        try { new Notification(title, { body: body, icon: 'icon-192.png' }); } catch (e) {}
    }
}

const NOTIFIED_KEY = 'qatra.notified';

function checkReminders() {
    if (!state.user || !state.remind) return;
    const now = new Date();
    const city = cityOf(state);
    const next = nextPrayer(now, city.lat, city.lng);
    if ((state.prayerRemind || {})[next.key] === false) return;
    const msLeft = next.at.getTime() - now.getTime();
    if (msLeft <= 0 || msLeft > state.remind * 60000) return;
    let store = {};
    try { store = JSON.parse(localStorage.getItem(NOTIFIED_KEY) || '{}'); } catch (e) {}
    const key = dateKey(now) + '|' + next.key;
    if (store[key]) return;
    store[key] = 1;
    try { localStorage.setItem(NOTIFIED_KEY, JSON.stringify(store)); } catch (e) {}
    notify(next.name + ' بعد ' + state.remind + ' دقيقة', 'أذان ' + next.name + ' ' + formatTime(next.minutes) + ' — ' + city.name);
}

/* ---------- ١٦ب) بحث السور وهو بيكتب ---------- */
document.addEventListener('input', function (event) {
    if (!event.target || event.target.id !== 'q-search') return;
    quranFilter = String(event.target.value || '').trim();
    const box = document.getElementById('q-list');
    if (box) box.innerHTML = quranRows();
});

/* زرار الرجوع بتاع الموبايل: قسم ← الرئيسية، ومن الرئيسية يخرج من التطبيق. */
window.addEventListener('popstate', function (event) {
    const st = event.state || {};
    let next = st.tab || 'today';
    if (next === 'owner' && !isAdmin()) next = 'today';
    tab = next;
    if (next === 'today') { adhkarSet = 'list'; tipsAll = false; }
    flash = '';
    render();
    window.scrollTo(0, 0);
});

/* ---------- ١٧) التشغيل ---------- */
initFirebase();
render();

if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').then(function (registration) {
        swRegistration = registration;
    }).catch(function () {
        /* الملف بيشتغل عادي من غير service worker */
    });
}

setInterval(function () {
    if (ensureDay()) render();
}, 15000);

document.addEventListener('visibilitychange', function () {
    if (ensureDay()) render();
});

setInterval(function () {
    if (document.visibilityState !== 'visible') return;
    checkReminders();
    checkAdhan();
    if (state.user && tab === 'today') render();
}, 30000);
