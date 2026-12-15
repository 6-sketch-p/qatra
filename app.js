/* ══════════════════════════════════════════════════════════════════════
   قطرة — نسخة ثابتة (static) ترفعها على GitHub Pages.
   ملف واحد فيه كل حاجة: البيانات، حساب المواقيت، التخزين، والواجهة.
   مفيش build ولا مكتبات — عربي RTL وموبايل أولًا.
   ══════════════════════════════════════════════════════════════════════ */

/* ---------- ١) الإعدادات: غيّر من هنا بس ---------- */
const APP_NAME = 'قطرة';
const OWNER = { name: 'يوسف', phone: '01000000000' }; // ← حط رقمك (النسخة دي عامة، متحطش رقمك الحقيقي لو اللينك هيتشارك)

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
const ADHKAR_SETS = {
    morning: { label: 'الصبح', items: MORNING },
    evening: { label: 'المسا', items: EVENING },
    sleep: { label: 'النوم', items: SLEEP },
    wake: { label: 'الاستيقاظ', items: WAKE },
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
};

function dateKey(date) {
    return date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' + String(date.getDate()).padStart(2, '0');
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

function esc(text) {
    return String(text == null ? '' : text).replace(/[&<>"']/g, function (ch) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
}

function tabsBar() {
    const items = [
        { id: 'today', label: 'اليوم' },
        { id: 'tasbih', label: 'السبحة' },
        { id: 'adhkar', label: 'الأذكار' },
        { id: 'khatma', label: 'الختمة' },
        { id: 'owner', label: 'المالك' },
    ];
    return '<nav class="tabs" aria-label="أقسام التطبيق">' + items.map(function (item) {
        return '<button class="tab' + (tab === item.id ? ' active' : '') + '" data-act="tab" data-tab="' + item.id + '" aria-current="' + (tab === item.id ? 'page' : 'false') + '">' + item.label + '</button>';
    }).join('') + '</nav>';
}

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
        + '<div class="hero-note">' + esc(season.season.line) + '</div>'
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
    const postTotal = POST_PRAYER.reduce(function (sum, item) {
        return sum + ((state.adhkar[today + '|' + item.id] || 0) >= item.target ? 1 : 0);
    }, 0);

    const prayerRows = PRAYERS.map(function (prayer) {
        const isPrayer = prayer.key !== 'sunrise';
        const on = prayedToday.indexOf(prayer.key) >= 0;
        return '<div class="prayer-row">'
            + '<div><div class="prayer-name">' + prayer.name + '</div><div class="prayer-time">' + formatTime(times[prayer.key]) + '</div></div>'
            + (isPrayer
                ? '<button class="check' + (on ? ' on' : '') + '" data-act="pray" data-key="' + prayer.key + '" aria-label="' + prayer.name + (on ? ': صلّيتها' : ': سجّلها') + '">✓</button>'
                : '<span class="check static" aria-hidden="true"></span>')
            + '</div>';
    }).join('');

    const postChips = POST_PRAYER.map(function (item) {
        const count = state.adhkar[today + '|' + item.id] || 0;
        return '<button class="chip' + (count >= item.target ? ' active' : '') + '" data-act="pp" data-id="' + item.id + '">' + item.text + ' · ' + Math.min(count, item.target) + '/' + item.target + '</button>';
    }).join('');

    return '<div class="head">'
        + '<h1>' + esc(APP_NAME) + '</h1>'
        + '<span class="next-line">' + (next.tomorrow ? 'فجر بكرة ' : '') + next.name + ' ' + formatTime(next.minutes) + ' · ' + countdownLabel(left) + '</span>'
        + '<span class="sub">' + esc(todayLabel(now)) + '</span>'
        + '</div>'
        + hero(state)
        + '<div class="card tight"><div class="card-head"><span class="label">' + (next.tomorrow ? 'فجر بكرة' : 'الصلاة الجاية') + '</span><span class="muted">' + esc(city.name) + '</span></div>'
        + '<div style="display:flex;align-items:baseline;justify-content:space-between;gap:12px">'
        + '<h2 style="font-size:21px">' + next.name + '</h2>'
        + '<span style="font-size:30px;font-weight:700;color:var(--gold-deep)">' + formatTime(next.minutes) + '</span>'
        + '</div>'
        + '<p class="muted">' + countdownLabel(left) + '</p></div>'
        + askBlock(state, now, times)
        + '<section class="card"><div class="card-head"><span class="label">صلوات النهاردة</span><span class="badge">' + prayedToday.length + ' من 5</span></div>'
        + prayerRows
        + '<p class="muted">' + (prayedToday.length >= 5 ? 'الخمسة كاملين، ربنا يتقبل.' : 'فاضل ' + (5 - prayedToday.length) + ' من الخمسة.') + '</p></section>'
        + '<section class="card"><div class="card-head"><span class="label">تسبيح بعد الصلاة</span><span class="badge">' + postTotal + ' من 3</span></div>'
        + '<div class="chips">' + postChips + '</div></section>'
        + '<section class="card"><div class="card-head"><span class="label">عدّاد الصدقة</span><span class="muted">النهاردة ' + (state.sadaqa[today] || 0) + ' مرة</span></div>'
        + '<div class="chips"><button class="btn gold small" data-act="sadaqa" data-delta="1">+ صدقة</button><button class="btn ghost small" data-act="sadaqa" data-delta="-1">رجّع</button></div></section>'
        + '<section class="card"><div class="card-head"><span class="label">آية اليوم</span></div>'
        + '<p class="verse">' + esc(verse.verse.text) + '</p><span class="source">' + esc(verse.verse.source) + '</span>'
        + '<div style="height:1px;background:var(--hairline)"></div>'
        + '<div class="card-head"><span class="label">حديث اليوم</span></div>'
        + '<p class="verse" style="font-size:16px">' + esc(verse.hadith.text) + '</p><span class="source">' + esc(verse.hadith.source) + '</span></section>'
        + '<section class="card"><div class="card-head"><span class="label">المدينة</span></div><div class="chips">'
        + CITIES.map(function (item) {
            return '<button class="chip' + (state.city === item.id ? ' active' : '') + '" data-act="city" data-id="' + item.id + '">' + esc(item.name) + '</button>';
        }).join('') + '</div>'
        + '<div class="card-head"><span class="label">تنبيه قبل الأذان</span></div><div class="chips">'
        + [0, 5, 10, 15].map(function (value) {
            return '<button class="chip' + (state.remind === value ? ' active' : '') + '" data-act="remind" data-value="' + value + '">' + (value === 0 ? 'مقفول' : value + ' دقيقة') + '</button>';
        }).join('') + '</div>'
        + '<p class="muted">التنبيه بيظهر وانت فاتح التطبيق. الإشعارات في الخلفية محتاجة سيرفر (شرحها في README).</p></section>'
        + '<section class="card tight"><div class="card-head"><span class="label">التطبيق</span></div>'
        + '<div class="install"><span>ثبّت ' + esc(APP_NAME) + ' على الشاشة الرئيسية ويفتح من غير إنترنت.</span><button class="btn gold small" data-act="install">ثبّت</button></div>'
        + '<button class="btn small" data-act="notify">فعّل إشعارات الموبايل</button>'
        + '<p class="muted">' + syncNote() + '</p></section>';
}

/* ---------- ١٠) شاشة السبحة ---------- */
function tasbihView() {
    const dhikr = TASBIH.find(function (item) { return item.value === state.dhikr; }) || TASBIH[0];
    const target = state.target;
    const progress = target > 0 ? (state.count % target) / target : 0;
    const circumference = 2 * Math.PI * 46;
    const dash = (progress * circumference).toFixed(1) + ' ' + circumference.toFixed(1);
    const today = dateKey(new Date());
    const todayForDhikr = state.adhkar[today + '|d-' + dhikr.value] || 0;
    return '<div class="head"><h1>السبحة</h1><span class="sub">كل ذكر بينزّل خرزة في الوعاء.</span></div>'
        + '<section class="card"><div class="card-head"><span class="label">عدّاد الذكر</span><span class="badge">النهاردة ' + todayForDhikr + '</span></div>'
        + '<h2>' + dhikr.label + '</h2>'
        + '<div class="chips">' + TASBIH.map(function (item) {
            return '<button class="chip' + (state.dhikr === item.value ? ' active' : '') + '" data-act="dhikr" data-value="' + item.value + '">' + item.label + '</button>';
        }).join('') + '</div></section>'
        + '<section class="card"><div class="tap-wrap"><button class="tap" data-act="tap" aria-label="' + dhikr.label + '، العدّاد ' + state.count + '">'
        + '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" stroke-dasharray="' + dash + '"/></svg>'
        + '<span class="tap-count">' + state.count + '</span><span class="tap-hint">دوس</span>'
        + '</button></div>'
        + '<div class="card-head"><span class="muted">' + (target > 0 ? state.count + ' من ' + target : 'مفتوح — ' + state.count) + '</span>'
        + '<button class="btn ghost small" data-act="reset">صفر العدّاد</button></div>'
        + '<div class="card-head"><span class="label">الهدف</span></div>'
        + '<div class="chips">'
        + [33, 100, 0].map(function (value) {
            return '<button class="chip' + (state.target === value ? ' active' : '') + '" data-act="target" data-value="' + value + '">' + (value === 0 ? 'مفتوح' : value) + '</button>';
        }).join('') + '</div></section>'
        + '<section class="card"><div class="card-head"><span class="label">إجمالي الذكر</span><span class="badge">' + state.total + '</span></div>'
        + '<p class="muted">كل ذكر بتقوله بيتحسب في الإجمالي وفي سلسلة الأيام، وبيظهر في الوعاء اللي فوق.</p></section>';
}

/* ---------- ١١) شاشة الأذكار ---------- */
function adhkarView() {
    const today = dateKey(new Date());
    const set = ADHKAR_SETS[adhkarSet] || ADHKAR_SETS.morning;
    const items = set.items.map(function (item) {
        const count = state.adhkar[today + '|' + item.id] || 0;
        const done = count >= item.target;
        const percent = Math.min(100, Math.round((count / item.target) * 100));
        return '<div class="dhikr"><div class="dhikr-text">' + esc(item.text) + '</div>'
            + '<div class="dhikr-foot"><span class="dhikr-count">' + Math.min(count, item.target) + ' من ' + item.target + '</span>'
            + '<div class="mini-bar"><i style="width:' + percent + '%"></i></div>'
            + '<button class="btn ' + (done ? 'ghost' : 'gold') + ' small" data-act="adhkar" data-id="' + item.id + '">' + (done ? 'خلص ✓' : 'اذكر') + '</button></div></div>';
    }).join('');
    return '<div class="head"><h1>الأذكار</h1><span class="sub">أذكار الصبح والمسا والنوم والاستيقاظ.</span></div>'
        + '<section class="card"><div class="card-head"><span class="label">الوقت</span></div><div class="chips">'
        + Object.keys(ADHKAR_SETS).map(function (key) {
            return '<button class="chip' + (adhkarSet === key ? ' active' : '') + '" data-act="adhkar-tab" data-set="' + key + '">' + ADHKAR_SETS[key].label + '</button>';
        }).join('') + '</div></section>'
        + '<section class="card">' + items + '</section>'
        + '<p class="muted" style="padding:0 4px">عدّادات الأذكار بتتصفّر لوحدها مع يوم جديد.</p>';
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
        + '<p class="muted">الورد مقسوم على 30 جزء، والجزء حوالي ' + PAGES_PER_JUZ + ' صفحة. لو غيّرت الخطة، الحساب بيبدأ من أول يوم تاني.</p></section>';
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
    return '<div class="head"><h1>المالك</h1><span class="sub">' + esc(OWNER.name) + ' · ' + esc(OWNER.phone) + '</span></div>'
        + '<section class="card"><div class="card-head"><span class="label">أرقامك</span></div>' + rows + '</section>'
        + '<section class="card tight"><div class="card-head"><span class="label">التطبيق</span></div>'
        + '<div class="install"><span>ثبّت التطبيق على الشاشة الرئيسية.</span><button class="btn gold small" data-act="install">ثبّت</button></div>'
        + '<button class="btn small" data-act="notify">فعّل إشعارات الموبايل</button>'
        + '<p class="muted">' + syncNote() + '</p>'
        + '<button class="btn ghost small" data-act="wipe">امسح كل بياناتي من الجهاز</button></section>';
}

/* ---------- ١٤) الرسم ---------- */
const appEl = document.getElementById('app');
let tab = 'today';
try {
    const requestedTab = new URLSearchParams(location.search).get('tab');
    if (requestedTab && ['today', 'tasbih', 'adhkar', 'khatma', 'owner'].indexOf(requestedTab) >= 0) tab = requestedTab;
} catch (e) {}
let adhkarSet = 'morning';
let pulse = 0;
let flash = '';

function render() {
    if (!appEl) return;
    const body = !state.user ? signupView()
        : tab === 'tasbih' ? tasbihView()
            : tab === 'adhkar' ? adhkarView()
                : tab === 'khatma' ? khatmaView()
                    : tab === 'owner' ? ownerView()
                        : todayView();
    appEl.innerHTML = (flash ? '<div class="note">' + esc(flash) + '</div>' : '') + body + (state.user ? tabsBar() : '');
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
    if (act === 'tab') {
        tab = el.getAttribute('data-tab');
        flash = '';
        render();
        window.scrollTo(0, 0);
        return;
    }
    if (act === 'tap') {
        state.count = (state.count || 0) + 1;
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
    if (document.visibilityState !== 'visible') return;
    checkReminders();
    if (state.user && tab === 'today') render();
}, 30000);
