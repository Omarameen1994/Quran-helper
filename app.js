/* ============================================================
   مُحفِّظ - منطق التطبيق الكامل
   ============================================================ */

const TOTAL_QURAN_AYAHS = 6236;

/* ---------- بيانات السور ---------- */
const SURAHS = [
  {n:1,name:"الفاتحة",ayahs:7,type:"makki"},{n:2,name:"البقرة",ayahs:286,type:"madani"},
  {n:3,name:"آل عمران",ayahs:200,type:"madani"},{n:4,name:"النساء",ayahs:176,type:"madani"},
  {n:5,name:"المائدة",ayahs:120,type:"madani"},{n:6,name:"الأنعام",ayahs:165,type:"makki"},
  {n:7,name:"الأعراف",ayahs:206,type:"makki"},{n:8,name:"الأنفال",ayahs:75,type:"madani"},
  {n:9,name:"التوبة",ayahs:129,type:"madani"},{n:10,name:"يونس",ayahs:109,type:"makki"},
  {n:11,name:"هود",ayahs:123,type:"makki"},{n:12,name:"يوسف",ayahs:111,type:"makki"},
  {n:13,name:"الرعد",ayahs:43,type:"madani"},{n:14,name:"إبراهيم",ayahs:52,type:"makki"},
  {n:15,name:"الحجر",ayahs:99,type:"makki"},{n:16,name:"النحل",ayahs:128,type:"makki"},
  {n:17,name:"الإسراء",ayahs:111,type:"makki"},{n:18,name:"الكهف",ayahs:110,type:"makki"},
  {n:19,name:"مريم",ayahs:98,type:"makki"},{n:20,name:"طه",ayahs:135,type:"makki"},
  {n:21,name:"الأنبياء",ayahs:112,type:"makki"},{n:22,name:"الحج",ayahs:78,type:"madani"},
  {n:23,name:"المؤمنون",ayahs:118,type:"makki"},{n:24,name:"النور",ayahs:64,type:"madani"},
  {n:25,name:"الفرقان",ayahs:77,type:"makki"},{n:26,name:"الشعراء",ayahs:227,type:"makki"},
  {n:27,name:"النمل",ayahs:93,type:"makki"},{n:28,name:"القصص",ayahs:88,type:"makki"},
  {n:29,name:"العنكبوت",ayahs:69,type:"makki"},{n:30,name:"الروم",ayahs:60,type:"makki"},
  {n:31,name:"لقمان",ayahs:34,type:"makki"},{n:32,name:"السجدة",ayahs:30,type:"makki"},
  {n:33,name:"الأحزاب",ayahs:73,type:"madani"},{n:34,name:"سبأ",ayahs:54,type:"makki"},
  {n:35,name:"فاطر",ayahs:45,type:"makki"},{n:36,name:"يس",ayahs:83,type:"makki"},
  {n:37,name:"الصافات",ayahs:182,type:"makki"},{n:38,name:"ص",ayahs:88,type:"makki"},
  {n:39,name:"الزمر",ayahs:75,type:"makki"},{n:40,name:"غافر",ayahs:85,type:"makki"},
  {n:41,name:"فصلت",ayahs:54,type:"makki"},{n:42,name:"الشورى",ayahs:53,type:"makki"},
  {n:43,name:"الزخرف",ayahs:89,type:"makki"},{n:44,name:"الدخان",ayahs:59,type:"makki"},
  {n:45,name:"الجاثية",ayahs:37,type:"makki"},{n:46,name:"الأحقاف",ayahs:35,type:"makki"},
  {n:47,name:"محمد",ayahs:38,type:"madani"},{n:48,name:"الفتح",ayahs:29,type:"madani"},
  {n:49,name:"الحجرات",ayahs:18,type:"madani"},{n:50,name:"ق",ayahs:45,type:"makki"},
  {n:51,name:"الذاريات",ayahs:60,type:"makki"},{n:52,name:"الطور",ayahs:49,type:"makki"},
  {n:53,name:"النجم",ayahs:62,type:"makki"},{n:54,name:"القمر",ayahs:55,type:"makki"},
  {n:55,name:"الرحمن",ayahs:78,type:"madani"},{n:56,name:"الواقعة",ayahs:96,type:"makki"},
  {n:57,name:"الحديد",ayahs:29,type:"madani"},{n:58,name:"المجادلة",ayahs:22,type:"madani"},
  {n:59,name:"الحشر",ayahs:24,type:"madani"},{n:60,name:"الممتحنة",ayahs:13,type:"madani"},
  {n:61,name:"الصف",ayahs:14,type:"madani"},{n:62,name:"الجمعة",ayahs:11,type:"madani"},
  {n:63,name:"المنافقون",ayahs:11,type:"madani"},{n:64,name:"التغابن",ayahs:18,type:"madani"},
  {n:65,name:"الطلاق",ayahs:12,type:"madani"},{n:66,name:"التحريم",ayahs:12,type:"madani"},
  {n:67,name:"الملك",ayahs:30,type:"makki"},{n:68,name:"القلم",ayahs:52,type:"makki"},
  {n:69,name:"الحاقة",ayahs:52,type:"makki"},{n:70,name:"المعارج",ayahs:44,type:"makki"},
  {n:71,name:"نوح",ayahs:28,type:"makki"},{n:72,name:"الجن",ayahs:28,type:"makki"},
  {n:73,name:"المزمل",ayahs:20,type:"makki"},{n:74,name:"المدثر",ayahs:56,type:"makki"},
  {n:75,name:"القيامة",ayahs:40,type:"makki"},{n:76,name:"الإنسان",ayahs:31,type:"madani"},
  {n:77,name:"المرسلات",ayahs:50,type:"makki"},{n:78,name:"النبأ",ayahs:40,type:"makki"},
  {n:79,name:"النازعات",ayahs:46,type:"makki"},{n:80,name:"عبس",ayahs:42,type:"makki"},
  {n:81,name:"التكوير",ayahs:29,type:"makki"},{n:82,name:"الانفطار",ayahs:19,type:"makki"},
  {n:83,name:"المطففين",ayahs:36,type:"makki"},{n:84,name:"الانشقاق",ayahs:25,type:"makki"},
  {n:85,name:"البروج",ayahs:22,type:"makki"},{n:86,name:"الطارق",ayahs:17,type:"makki"},
  {n:87,name:"الأعلى",ayahs:19,type:"makki"},{n:88,name:"الغاشية",ayahs:26,type:"makki"},
  {n:89,name:"الفجر",ayahs:30,type:"makki"},{n:90,name:"البلد",ayahs:20,type:"makki"},
  {n:91,name:"الشمس",ayahs:15,type:"makki"},{n:92,name:"الليل",ayahs:21,type:"makki"},
  {n:93,name:"الضحى",ayahs:11,type:"makki"},{n:94,name:"الشرح",ayahs:8,type:"makki"},
  {n:95,name:"التين",ayahs:8,type:"makki"},{n:96,name:"العلق",ayahs:19,type:"makki"},
  {n:97,name:"القدر",ayahs:5,type:"makki"},{n:98,name:"البينة",ayahs:8,type:"madani"},
  {n:99,name:"الزلزلة",ayahs:8,type:"madani"},{n:100,name:"العاديات",ayahs:11,type:"makki"},
  {n:101,name:"القارعة",ayahs:11,type:"makki"},{n:102,name:"التكاثر",ayahs:8,type:"makki"},
  {n:103,name:"العصر",ayahs:3,type:"makki"},{n:104,name:"الهمزة",ayahs:9,type:"makki"},
  {n:105,name:"الفيل",ayahs:5,type:"makki"},{n:106,name:"قريش",ayahs:4,type:"makki"},
  {n:107,name:"الماعون",ayahs:7,type:"makki"},{n:108,name:"الكوثر",ayahs:3,type:"makki"},
  {n:109,name:"الكافرون",ayahs:6,type:"makki"},{n:110,name:"النصر",ayahs:3,type:"madani"},
  {n:111,name:"المسد",ayahs:5,type:"makki"},{n:112,name:"الإخلاص",ayahs:4,type:"makki"},
  {n:113,name:"الفلق",ayahs:5,type:"makki"},{n:114,name:"الناس",ayahs:6,type:"makki"}
];

/* ---------- بدايات الأجزاء (30 جزءاً) ---------- */
const JUZ_STARTS = [
  {s:1,a:1},   {s:2,a:142}, {s:2,a:253}, {s:3,a:93},  {s:4,a:24},
  {s:4,a:148}, {s:5,a:82},  {s:6,a:111}, {s:7,a:88},  {s:8,a:41},
  {s:9,a:93},  {s:11,a:6},  {s:12,a:53}, {s:15,a:1},  {s:17,a:1},
  {s:18,a:75}, {s:21,a:1},  {s:23,a:1},  {s:25,a:21}, {s:27,a:56},
  {s:29,a:46}, {s:33,a:31}, {s:36,a:28}, {s:39,a:32}, {s:41,a:47},
  {s:46,a:1},  {s:51,a:31}, {s:58,a:1},  {s:67,a:1},  {s:78,a:1}
];
const QURAN_END = { s: 114, a: 6 };

/* ---------- الحالة العامة ---------- */
const State = {
  // قارئ
  currentSurah: null,
  currentAyahs: [],          // كل آيات النطاق
  pages: [],                 // مصفوفة من الصفحات [[ayah,...],...]
  currentPageIdx: 0,
  ayahFrom: 1,
  ayahTo: 1,
  selectedAyahKey: null,     // "surah:ayah" للآية المختارة للتقييم
  selectedAyahText: '',      // نص الآية المختارة
  mode: 'show-all',
  oneWordIdx: 0,

  // الصوت
  reciter: 'Alafasy_128kbps',
  audioPlaying: false,
  audioCurrent: 0,           // الفهرس داخل currentAyahs (متجاوز الصفحات)
  loopAudio: false,
  followAudio: true,

  // التقييمات
  ratings: {},               // { "1:1": "mastered"|"good"|"forgot", ... }

  // الإعدادات
  settings: {
    fontSize: 34,
    lineHeight: 220,
    pageSize: 8,
    showAyahNumbers: true,
    showBismillah: true,
    theme: 'light'
  }
};

/* ---------- التخزين ---------- */
const Storage = {
  K_RATINGS: 'muhaffidh_ratings_v2',
  K_SETTINGS: 'muhaffidh_settings_v2',
  K_QURAN_PARTIAL: 'muhaffidh_quran_partial_v2', // كاش لكل سورة (مع بيانات الأرباع)
  K_QURAN_FULL: 'muhaffidh_quran_full_v2',       // المصحف كاملاً (مع بيانات الأرباع)
  K_WIRD: 'muhaffidh_wird_v3',
  K_SEARCH: 'muhaffidh_search_v1',

  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { console.warn('storage', k, e); return false; } },
  rm(k) { localStorage.removeItem(k); }
};

/* ---------- مساعدات ---------- */
function toArabicNum(n) { return String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]); }
function ayahKey(s, a) { return `${s}:${a}`; }
function escapeHtml(s) { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function dateKey(d) {
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}

/* تطبيع النص العربي للبحث/المقارنة */
function normalizeArabic(s) {
  return String(s)
    .replace(/[ً-ٰٟۖ-ۭ]/g, '') // التشكيل والعلامات
    .replace(/ـ/g, '')
    .replace(/[إأآٱ]/g, 'ا')
    .replace(/[ىئ]/g, 'ي')
    .replace(/ؤ/g, 'و')
    .replace(/ة/g, 'ه')
    .replace(/\s+/g, ' ')
    .trim();
}

/* إزالة البسملة من بداية أول آية */
const BASMALA_RE = /^\s*(?:بِسْمِ|بسم)\s+(?:ٱللَّهِ?|الله)\s+(?:ٱلرَّحْمَ?ٰنِ?|الرحمن|الرحمٰن)\s+(?:ٱلرَّحِيمِ?|الرحيم)[\s۝ۚۖۗۘۙۤ]*/u;
function stripBasmala(t) { return t.replace(BASMALA_RE, '').trim(); }

/* ---------- جالب القرآن ---------- */
const QuranAPI = {
  partialCache: null,
  fullCache: null,

  _initCaches() {
    if (!this.partialCache) this.partialCache = Storage.get(Storage.K_QURAN_PARTIAL, {});
    if (!this.fullCache) this.fullCache = Storage.get(Storage.K_QURAN_FULL, null);
  },

  async fetchSurah(num) {
    this._initCaches();
    if (this.fullCache && this.fullCache[num-1]) return this.fullCache[num-1].ayahs;
    if (this.partialCache[num]) return this.partialCache[num];

    setStatus(`جاري تحميل سورة ${SURAHS[num-1].name}...`);
    try {
      const res = await fetch(`https://api.alquran.cloud/v1/surah/${num}/quran-uthmani`);
      const json = await res.json();
      if (json.code !== 200) throw new Error('failed');
      const ayahs = json.data.ayahs.map((a, i) => ({
        number: a.numberInSurah,
        text: (i === 0 && num !== 1 && num !== 9) ? stripBasmala(a.text) : a.text,
        page: a.page || 0,
        juz: a.juz || 0,
        hizbQuarter: a.hizbQuarter || 0
      }));
      this.partialCache[num] = ayahs;
      Storage.set(Storage.K_QURAN_PARTIAL, this.partialCache);
      setStatus('');
      return ayahs;
    } catch (e) {
      setStatus('فشل الاتصال — تحقق من الإنترنت', 'error');
      throw e;
    }
  },

  async fetchFullQuran() {
    this._initCaches();
    if (this.fullCache && this.fullCache.length === 114) return this.fullCache;

    setStatus('جاري تحميل المصحف كاملاً (مرة واحدة فقط)...');
    showToast('تحميل المصحف الكامل... قد يستغرق لحظات');
    try {
      const res = await fetch('https://api.alquran.cloud/v1/quran/quran-uthmani');
      const json = await res.json();
      if (json.code !== 200) throw new Error('failed');
      const surahs = json.data.surahs.map((s, si) => ({
        n: si + 1,
        name: SURAHS[si].name,
        ayahs: s.ayahs.map((a, ai) => ({
          number: a.numberInSurah,
          text: (ai === 0 && si !== 0 && si !== 8) ? stripBasmala(a.text) : a.text,
          page: a.page || 0,
          juz: a.juz || 0,
          hizbQuarter: a.hizbQuarter || 0
        }))
      }));
      this.fullCache = surahs;
      Storage.set(Storage.K_QURAN_FULL, surahs);
      setStatus('');
      return surahs;
    } catch (e) {
      setStatus('فشل تحميل المصحف الكامل', 'error');
      throw e;
    }
  }
};

/* ============================================================
   التهيئة
   ============================================================ */
function init() {
  loadState();
  applySettings();
  populateAllDropdowns();
  bindEvents();
  routeView('reader');
  refreshRatedCounters();
  refreshWird();
}

function loadState() {
  Object.assign(State.settings, Storage.get(Storage.K_SETTINGS, {}));
  State.ratings = Storage.get(Storage.K_RATINGS, {});
}

function saveSettings() { Storage.set(Storage.K_SETTINGS, State.settings); }
function saveRatings() { Storage.set(Storage.K_RATINGS, State.ratings); }

function applySettings() {
  document.documentElement.style.setProperty('--ayah-font-size', State.settings.fontSize + 'px');
  document.documentElement.style.setProperty('--ayah-line-height', State.settings.lineHeight / 100);
  document.documentElement.dataset.theme = State.settings.theme;

  const set = (id, v) => { const el = document.getElementById(id); if (el) { if (el.type === 'checkbox') el.checked = v; else el.value = v; } };
  set('font-size-range', State.settings.fontSize);
  set('line-height-range', State.settings.lineHeight);
  set('page-size-range', State.settings.pageSize);
  set('theme-toggle', State.settings.theme === 'dark');
  set('show-ayah-numbers', State.settings.showAyahNumbers);
  set('show-bismillah', State.settings.showBismillah);
}

/* ============================================================
   التنقل بين الواجهات
   ============================================================ */
function routeView(viewName) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById('view-' + viewName)?.classList.add('active');
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.view === viewName));
  if (viewName === 'review') renderReviewList();
  if (viewName === 'stats') renderStats();
  if (viewName === 'wird') refreshWird();
  if (viewName === 'search') restoreSearch();
}

/* ============================================================
   القوائم المنسدلة
   ============================================================ */
function populateAllDropdowns() {
  const fillSurah = (sel, withCount = true) => {
    sel.innerHTML = '';
    if (withCount) sel.appendChild(new Option('— اختر سورة —', ''));
    SURAHS.forEach(s => sel.appendChild(new Option(`${s.n}. ${s.name}${withCount ? ` (${s.ayahs} آية)` : ''}`, s.n)));
  };

  fillSurah(document.getElementById('surah-select'));
  fillSurah(document.getElementById('quiz-surah'), false);
  document.getElementById('quiz-surah').value = '78';

  // Quiz - قوائم الأجزاء (1-30)
  const fillJuz = (sel) => {
    sel.innerHTML = '';
    for (let i = 1; i <= 30; i++) sel.appendChild(new Option(`الجزء ${i}`, i));
  };
  fillJuz(document.getElementById('quiz-juz'));
  document.getElementById('quiz-juz').value = '30';
  fillJuz(document.getElementById('qr-juz-from'));
  fillJuz(document.getElementById('qr-juz-to'));
  document.getElementById('qr-juz-from').value = '1';
  document.getElementById('qr-juz-to').value = '30';

  // Quiz reveal
  fillSurah(document.getElementById('qr-from'), false);
  fillSurah(document.getElementById('qr-to'), false);
  document.getElementById('qr-from').value = '1';
  document.getElementById('qr-to').value = '114';

  // Wird
  fillSurah(document.getElementById('wird-start-surah'), false);
  document.getElementById('wird-start-surah').value = '1';
  populateWirdAyahDropdown(1);
  fillSurah(document.getElementById('wird-start-surah-only'), false);
  document.getElementById('wird-start-surah-only').value = '1';
}

function populateAyahDropdowns(surahNum) {
  const meta = SURAHS[surahNum - 1];
  const from = document.getElementById('ayah-from');
  const to = document.getElementById('ayah-to');
  from.innerHTML = ''; to.innerHTML = '';
  for (let i = 1; i <= meta.ayahs; i++) {
    from.appendChild(new Option(i, i));
    to.appendChild(new Option(i, i));
  }
  from.value = 1;
  to.value = Math.min(meta.ayahs, 7);
}

function populateWirdAyahDropdown(surahNum) {
  const meta = SURAHS[surahNum - 1];
  const sel = document.getElementById('wird-start-ayah');
  sel.innerHTML = '';
  for (let i = 1; i <= meta.ayahs; i++) sel.appendChild(new Option(i, i));
}

/* ============================================================
   تحميل المقطع وتقسيمه لصفحات
   ============================================================ */
async function loadCurrentRange(fullSurah = false) {
  const surahSel = document.getElementById('surah-select');
  if (!surahSel.value) { showToast('اختر سورة أولاً', 'error'); return; }

  const surahNum = parseInt(surahSel.value);
  const meta = SURAHS[surahNum - 1];
  const from = fullSurah ? 1 : parseInt(document.getElementById('ayah-from').value);
  const to = fullSurah ? meta.ayahs : parseInt(document.getElementById('ayah-to').value);

  if (to < from) { showToast('نهاية المقطع قبل بدايته', 'error'); return; }

  if (fullSurah) {
    document.getElementById('ayah-from').value = 1;
    document.getElementById('ayah-to').value = meta.ayahs;
  }

  try {
    const ayahs = await QuranAPI.fetchSurah(surahNum);
    State.currentSurah = surahNum;
    State.currentAyahs = ayahs.filter(a => a.number >= from && a.number <= to);
    State.ayahFrom = from;
    State.ayahTo = to;
    State.currentPageIdx = 0;
    State.oneWordIdx = 0;
    paginateAyahs();
    renderMushaf();
    updateReaderInfo();
  } catch (e) { console.error(e); }
}

function paginateAyahs() {
  const ps = State.settings.pageSize;
  const pages = [];
  for (let i = 0; i < State.currentAyahs.length; i += ps) {
    pages.push(State.currentAyahs.slice(i, i + ps));
  }
  State.pages = pages.length ? pages : [[]];
}

function updateReaderInfo() {
  if (!State.currentSurah) return;
  const meta = SURAHS[State.currentSurah - 1];
  document.getElementById('reader-info').textContent =
    `سورة ${meta.name} — الآيات ${toArabicNum(State.ayahFrom)} - ${toArabicNum(State.ayahTo)}`;
  const totalPages = State.pages.length;
  document.getElementById('page-indicator').textContent =
    totalPages > 1 ? `صفحة ${toArabicNum(State.currentPageIdx + 1)} / ${toArabicNum(totalPages)}` : '';
}

/* ============================================================
   عرض المصحف التفاعلي
   ============================================================ */
function renderMushaf() {
  const page = document.getElementById('mushaf-page');
  if (!State.currentAyahs.length) { return; }
  const meta = SURAHS[State.currentSurah - 1];
  const currentPage = State.pages[State.currentPageIdx] || [];

  let html = '';
  if (State.currentPageIdx === 0) {
    html += `<div class="surah-header">
      <span class="surah-name">سورة ${meta.name}</span>
      <span class="surah-meta">${meta.type === 'makki' ? 'مكية' : 'مدنية'} — ${toArabicNum(meta.ayahs)} آية</span>
    </div>`;
    if (State.settings.showBismillah && State.currentSurah !== 1 && State.currentSurah !== 9 && State.ayahFrom === 1) {
      html += `<div class="bismillah">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>`;
    }
  }

  html += '<div class="ayah-flow">';
  currentPage.forEach((ayah, idx) => { html += renderAyah(ayah, idx); });
  html += '</div>';

  page.innerHTML = html;
  attachReaderHandlers();

  if (State.mode === 'one-word') {
    const all = document.querySelectorAll('.word');
    State.oneWordIdx = 0;
    revealOneWord(0);
  }
}

function renderAyah(ayah, idxOnPage) {
  const words = ayah.text.split(/\s+/).filter(Boolean);
  const k = ayahKey(State.currentSurah, ayah.number);
  const rating = State.ratings[k];
  const ratedClass = rating ? `rated-${rating}` : '';
  const selectedClass = State.selectedAyahKey === k ? 'selected' : '';

  let wordsHtml;
  if (State.mode === 'first-letter') {
    // أول حرف فقط من بداية الآية، باقي الكلمات تختفي تماماً
    wordsHtml = words.map((w, i) => {
      if (i === 0) {
        const first = w.substring(0, 1);
        const rest = w.substring(1);
        return `<span class="word" data-word="${i}"><span class="letter-vis">${escapeHtml(first)}</span><span class="letter-hid">${escapeHtml(rest)}</span></span>`;
      }
      return `<span class="word hidden" data-word="${i}">${escapeHtml(w)}</span>`;
    }).join(' ');
  } else {
    wordsHtml = words.map((w, i) => {
      let cls = ['word'];
      switch (State.mode) {
        case 'hide-all': cls.push('hidden'); break;
        case 'first-word': if (i > 0) cls.push('hidden'); break;
        case 'one-word': cls.push('hidden'); break;
        case 'hide-evens': if (idxOnPage % 2 === 1) cls.push('hidden'); break;
        case 'blur': cls.push('blur'); break;
      }
      return `<span class="${cls.join(' ')}" data-word="${i}">${escapeHtml(w)}</span>`;
    }).join(' ');
  }

  const numHtml = State.settings.showAyahNumbers
    ? `<span class="ayah-number" data-ayah-num="${ayah.number}">${toArabicNum(ayah.number)}</span>`
    : '';

  return `<span class="ayah ${ratedClass} ${selectedClass}" data-ayah-num="${ayah.number}">${wordsHtml}${numHtml}</span> `;
}

function attachReaderHandlers() {
  document.querySelectorAll('.word').forEach(el => {
    el.addEventListener('click', () => {
      // كشف الكلمة
      el.classList.remove('hidden', 'blur', 'dim');
      const hid = el.querySelector('.letter-hid');
      if (hid) hid.classList.remove('letter-hid');
      el.classList.add('revealed');
      setTimeout(() => el.classList.remove('revealed'), 600);

      // اختيار الآية للتقييم
      const ayahEl = el.closest('.ayah');
      if (ayahEl) selectAyahForRating(parseInt(ayahEl.dataset.ayahNum));
    });
  });

  document.querySelectorAll('.ayah-number').forEach(el => {
    el.addEventListener('click', e => {
      e.stopPropagation();
      const num = parseInt(el.dataset.ayahNum);
      selectAyahForRating(num);
    });
  });
}

/* ============================================================
   أوضاع الإخفاء
   ============================================================ */
function applyMode() { renderMushaf(); }

function revealOneWord(globalIdx) {
  const all = document.querySelectorAll('.word');
  all.forEach((w, i) => w.classList.toggle('hidden', i !== globalIdx));
}

function nextWordReveal() {
  // إن كنا في وضع كلمة واحدة: انقل المؤشر
  if (State.mode === 'one-word') {
    const all = document.querySelectorAll('.word');
    if (State.oneWordIdx + 1 >= all.length) {
      // حاول الانتقال للصفحة التالية
      if (State.currentPageIdx + 1 < State.pages.length) {
        State.currentPageIdx++;
        renderMushaf();
        updateReaderInfo();
        State.oneWordIdx = 0;
        revealOneWord(0);
      } else {
        showToast('انتهت الصفحات', '');
      }
      return;
    }
    State.oneWordIdx++;
    revealOneWord(State.oneWordIdx);
    return;
  }

  // غير ذلك: اكشف أول كلمة مخفية
  const hidden = document.querySelector('.word.hidden, .word.blur, .word.dim');
  const hidLetter = document.querySelector('.letter-hid');

  if (hidden) {
    hidden.classList.remove('hidden', 'blur', 'dim');
    hidden.classList.add('revealed');
    setTimeout(() => hidden.classList.remove('revealed'), 600);
  } else if (hidLetter) {
    hidLetter.classList.remove('letter-hid');
  } else if (State.currentPageIdx + 1 < State.pages.length) {
    // الصفحة الحالية مكشوفة كلها → الانتقال للصفحة التالية
    State.currentPageIdx++;
    renderMushaf();
    updateReaderInfo();
    showToast(`صفحة ${toArabicNum(State.currentPageIdx + 1)}`);
  } else {
    showToast('انتهى المقطع', '');
  }
}

function nextAyahReveal() {
  const ayahs = document.querySelectorAll('.ayah');
  for (const ayah of ayahs) {
    const hidden = ayah.querySelectorAll('.word.hidden, .word.blur, .letter-hid');
    if (hidden.length) {
      hidden.forEach(w => {
        w.classList.remove('hidden', 'blur', 'letter-hid');
        if (w.classList.contains('word')) {
          w.classList.add('revealed');
          setTimeout(() => w.classList.remove('revealed'), 600);
        }
      });
      return;
    }
  }
  // كل الصفحة مكشوفة → الصفحة التالية
  if (State.currentPageIdx + 1 < State.pages.length) {
    State.currentPageIdx++;
    renderMushaf();
    updateReaderInfo();
  }
}

function showHint() {
  const target = document.querySelector('.word.hidden, .word.blur, .letter-hid');
  if (target) {
    target.classList.remove('hidden', 'blur', 'letter-hid');
    if (target.classList.contains('word')) {
      target.classList.add('revealed');
      setTimeout(() => target.classList.remove('revealed'), 800);
    }
  }
}

/* ============================================================
   التلاوة الصوتية
   ============================================================ */
const AudioPlayer = {
  audio: null,
  init() { this.audio = document.getElementById('ayah-audio'); },
  url(s, a, r) { return `https://everyayah.com/data/${r}/${String(s).padStart(3,'0')}${String(a).padStart(3,'0')}.mp3`; },
  playSequence(startIdx) {
    if (!State.currentAyahs.length) { showToast('لا توجد آيات محملة', 'error'); return; }
    State.audioCurrent = Math.max(0, startIdx || 0);
    State.audioPlaying = true;
    this._playOne();
  },
  _playOne() {
    if (!State.audioPlaying) return;
    if (State.audioCurrent >= State.currentAyahs.length) {
      if (State.loopAudio) State.audioCurrent = 0;
      else { State.audioPlaying = false; this._clearHighlight(); return; }
    }
    const ayah = State.currentAyahs[State.audioCurrent];
    this.audio.src = this.url(State.currentSurah, ayah.number, State.reciter);
    if (State.followAudio) {
      // أوصل الصفحة للآية الجارية
      const targetPage = Math.floor(State.audioCurrent / State.settings.pageSize);
      if (targetPage !== State.currentPageIdx) {
        State.currentPageIdx = targetPage;
        renderMushaf(); updateReaderInfo();
      }
      this._highlight(ayah.number);
    }
    this.audio.play().catch(() => { State.audioPlaying = false; showStatus('تعذر تشغيل التلاوة', 'error'); });
    this.audio.onended = () => { State.audioCurrent++; this._playOne(); };
  },
  pause() { this.audio?.pause(); State.audioPlaying = false; },
  resume() { if (this.audio?.src) { this.audio.play(); State.audioPlaying = true; } },
  stop() { if (this.audio) { this.audio.pause(); this.audio.currentTime = 0; } State.audioPlaying = false; State.audioCurrent = 0; this._clearHighlight(); },
  _highlight(ayahNum) {
    document.querySelectorAll('.ayah').forEach(a => a.classList.toggle('current-audio', parseInt(a.dataset.ayahNum) === ayahNum));
  },
  _clearHighlight() { document.querySelectorAll('.ayah.current-audio').forEach(a => a.classList.remove('current-audio')); }
};

/* ============================================================
   التقييم: اختيار الآية وتسجيل الدرجة
   ============================================================ */
function selectAyahForRating(ayahNum) {
  const ayah = State.currentAyahs.find(a => a.number === ayahNum);
  if (!ayah) return;
  State.selectedAyahKey = ayahKey(State.currentSurah, ayahNum);
  State.selectedAyahText = ayah.text;
  updateRateDisplay();
  // علّم الآية بصرياً
  document.querySelectorAll('.ayah').forEach(a => a.classList.toggle('selected', parseInt(a.dataset.ayahNum) === ayahNum));
  // فعّل أزرار التقييم
  document.querySelectorAll('#view-reader .rate-btn').forEach(b => b.disabled = false);
}

function updateRateDisplay() {
  const display = document.getElementById('rate-display');
  if (!State.selectedAyahKey) {
    display.innerHTML = '<p class="rate-empty">— لم تختر آية بعد —</p>';
    document.getElementById('rate-current-status').textContent = '';
    document.querySelectorAll('#view-reader .rate-btn').forEach(b => { b.disabled = true; b.classList.remove('active'); });
    return;
  }
  const [s, a] = State.selectedAyahKey.split(':').map(Number);
  const meta = SURAHS[s - 1];
  const current = State.ratings[State.selectedAyahKey];
  display.innerHTML = `
    <div class="rate-meta-line">سورة ${meta.name} — الآية ${toArabicNum(a)}</div>
    <div>${escapeHtml(State.selectedAyahText)}</div>
  `;
  document.querySelectorAll('#view-reader .rate-btn').forEach(b => {
    b.disabled = false;
    b.classList.toggle('active', current === b.dataset.rate);
  });
  const labels = { mastered: '✓ متقن', good: '● جيد', forgot: '✗ نسيت' };
  document.getElementById('rate-current-status').textContent = current ? `التقييم الحالي: ${labels[current]}` : 'لم يصنَّف بعد';
}

function rateSelectedAyah(rating) {
  if (!State.selectedAyahKey) return;
  State.ratings[State.selectedAyahKey] = rating;
  saveRatings();
  updateRateDisplay();
  // حدّث الخط أسفل الآية في العرض
  const [s, a] = State.selectedAyahKey.split(':').map(Number);
  document.querySelectorAll('.ayah').forEach(el => {
    if (parseInt(el.dataset.ayahNum) === a) {
      el.classList.remove('rated-mastered', 'rated-good', 'rated-forgot');
      el.classList.add(`rated-${rating}`);
    }
  });
  refreshRatedCounters();
  const labels = { mastered: 'متقن', good: 'جيد', forgot: 'نسيت' };
  showToast(`تم — ${labels[rating]}`, rating === 'mastered' ? 'success' : '');
}

/* ============================================================
   تبويب المراجعة (الآيات المصنّفة)
   ============================================================ */
let currentReviewFilter = 'all';

function refreshRatedCounters() {
  const counts = { mastered: 0, good: 0, forgot: 0 };
  Object.values(State.ratings).forEach(r => { if (counts[r] !== undefined) counts[r]++; });
  document.getElementById('cnt-mastered').textContent = toArabicNum(counts.mastered);
  document.getElementById('cnt-good').textContent = toArabicNum(counts.good);
  document.getElementById('cnt-forgot').textContent = toArabicNum(counts.forgot);
  document.getElementById('cnt-all').textContent = toArabicNum(counts.mastered + counts.good + counts.forgot);
}

async function renderReviewList() {
  const list = document.getElementById('review-list');
  const keys = Object.keys(State.ratings)
    .filter(k => currentReviewFilter === 'all' || State.ratings[k] === currentReviewFilter)
    .sort((a, b) => {
      const [sa, aa] = a.split(':').map(Number);
      const [sb, ab] = b.split(':').map(Number);
      return sa - sb || aa - ab;
    });

  if (!keys.length) {
    list.innerHTML = `<p class="empty-msg">لا توجد آيات في هذا التصنيف.</p>`;
    return;
  }

  list.innerHTML = `<p class="empty-msg">جاري تحميل النصوص...</p>`;

  // اجلب النصوص (من الكاش غالباً)
  const items = [];
  for (const k of keys) {
    const [s, a] = k.split(':').map(Number);
    try {
      const ayahs = await QuranAPI.fetchSurah(s);
      const ayah = ayahs.find(x => x.number === a);
      items.push({ key: k, surah: s, ayah: a, text: ayah ? ayah.text : '— تعذر التحميل —', rating: State.ratings[k] });
    } catch (e) {
      items.push({ key: k, surah: s, ayah: a, text: '— تعذر التحميل —', rating: State.ratings[k] });
    }
  }

  list.innerHTML = items.map(it => {
    const meta = SURAHS[it.surah - 1];
    const labels = { mastered: '✓ متقن', good: '● جيد', forgot: '✗ نسيت' };
    return `<div class="review-item rated-${it.rating}" data-key="${it.key}">
      <div class="review-meta">
        <span>سورة ${meta.name} — الآية ${toArabicNum(it.ayah)}</span>
        <span>${labels[it.rating]}</span>
      </div>
      <div class="review-text">${escapeHtml(it.text)}</div>
      <div class="review-actions-row">
        <button class="open-reader" data-act="open">📖 افتح في القارئ</button>
        ${it.rating !== 'mastered' ? '<button class="move-mastered" data-act="mastered">انقل لـ متقن</button>' : ''}
        ${it.rating !== 'good' ? '<button class="move-good" data-act="good">انقل لـ جيد</button>' : ''}
        ${it.rating !== 'forgot' ? '<button class="move-forgot" data-act="forgot">انقل لـ نسيت</button>' : ''}
        <button class="remove-rate" data-act="remove">🗑️ إزالة</button>
      </div>
    </div>`;
  }).join('');

  list.querySelectorAll('.review-item').forEach(item => {
    const k = item.dataset.key;
    item.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        const act = btn.dataset.act;
        if (act === 'open') openInReader(k);
        else if (act === 'remove') {
          delete State.ratings[k];
          saveRatings(); refreshRatedCounters(); renderReviewList();
        } else {
          State.ratings[k] = act;
          saveRatings(); refreshRatedCounters(); renderReviewList();
        }
      });
    });
  });
}

async function openInReader(key) {
  const [s, a] = key.split(':').map(Number);
  document.getElementById('surah-select').value = s;
  populateAyahDropdowns(s);
  document.getElementById('ayah-from').value = a;
  document.getElementById('ayah-to').value = Math.min(a + 4, SURAHS[s - 1].ayahs);
  routeView('reader');
  await loadCurrentRange();
  selectAyahForRating(a);
}

/* جلب آيات نطاق متصل عبر السور (لقوائم مسطّحة في الاختبار) */
async function gatherAyahsRange(fromS, fromA, toS, toA) {
  const out = [];
  for (let s = fromS; s <= toS; s++) {
    if (s < 1 || s > 114) continue;
    let ayahs;
    try { ayahs = await QuranAPI.fetchSurah(s); }
    catch { continue; }
    const startA = (s === fromS) ? fromA : 1;
    const endA = (s === toS) ? toA : SURAHS[s - 1].ayahs;
    for (const a of ayahs) {
      if (a.number >= startA && a.number <= endA) {
        out.push({ surah: s, ayah: a.number, text: a.text });
      }
    }
  }
  return out;
}

/* ============================================================
   تبويب الاختبار - الوضع 1: الكتابة
   ============================================================ */
const QuizWrite = {
  ayahs: [],          // قائمة مسطحة [{surah, ayah, text}]
  currentIdx: 0,
  correct: 0,
  wrong: 0,
  awaitingNext: false,
  countdownTimer: null,

  async start() {
    this.correct = 0; this.wrong = 0;
    document.getElementById('quiz-card').hidden = false;
    document.getElementById('quiz-correct').textContent = '0';
    document.getElementById('quiz-wrong').textContent = '0';

    const activeScope = document.querySelector('.qscope-btn.active[data-target="quiz-write"]');
    const scope = activeScope ? activeScope.dataset.scope : 'surah';

    try {
      if (scope === 'surah') {
        const num = parseInt(document.getElementById('quiz-surah').value);
        const arr = await QuranAPI.fetchSurah(num);
        this.ayahs = arr.map(a => ({ surah: num, ayah: a.number, text: a.text }));
      } else {
        const juzNum = parseInt(document.getElementById('quiz-juz').value);
        const r = juzRange(juzNum);
        showToast('جاري تحضير آيات الجزء...', '');
        this.ayahs = await gatherAyahsRange(r.fromS, r.fromA, r.toS, r.toA);
      }
      this.next();
    } catch (e) { showToast('تعذر التحميل', 'error'); }
  },

  next() {
    this.awaitingNext = false;
    this._cancelCountdown();
    document.getElementById('quiz-feedback').textContent = '';
    document.getElementById('quiz-feedback').className = 'quiz-feedback';
    document.getElementById('quiz-input').value = '';
    document.getElementById('quiz-input').disabled = false;
    document.getElementById('quiz-check').hidden = false;
    document.getElementById('quiz-skip').hidden = false;
    document.getElementById('quiz-next').hidden = true;
    if (this.ayahs.length < 2) { showToast('السورة قصيرة جداً', 'error'); return; }
    this.currentIdx = Math.floor(Math.random() * (this.ayahs.length - 1));
    document.getElementById('quiz-prompt').textContent = this.ayahs[this.currentIdx].text;
    document.getElementById('quiz-input').focus();
  },

  check() {
    if (this.awaitingNext) return;
    const userInput = normalizeArabic(document.getElementById('quiz-input').value);
    if (!userInput) return;
    const next = this.ayahs[this.currentIdx + 1];
    const expected = normalizeArabic(next.text);
    const userWords = userInput.split(/\s+/).slice(0, 3);
    const expectedStart = expected.split(/\s+/).slice(0, 3).join(' ');
    const userStart = userWords.join(' ');
    const ok = expectedStart.startsWith(userStart) || expected.startsWith(userStart);
    const fb = document.getElementById('quiz-feedback');
    if (ok) {
      this.correct++;
      document.getElementById('quiz-correct').textContent = toArabicNum(this.correct);
      fb.className = 'quiz-feedback success';
      fb.innerHTML = `✓ أحسنت! الآية: <span class="ans-correct">${escapeHtml(next.text)}</span>`;
    } else {
      this.wrong++;
      document.getElementById('quiz-wrong').textContent = toArabicNum(this.wrong);
      fb.className = 'quiz-feedback error';
      fb.innerHTML = `✗ ليس صحيحاً. الصواب: <span class="ans-correct">${escapeHtml(next.text)}</span>`;
    }
    this._postAnswer();
  },

  skip() {
    if (this.awaitingNext) return;
    const next = this.ayahs[this.currentIdx + 1];
    const fb = document.getElementById('quiz-feedback');
    fb.className = 'quiz-feedback';
    fb.innerHTML = `الآية التالية: <span class="ans-correct">${escapeHtml(next.text)}</span>`;
    this._postAnswer();
  },

  _postAnswer() {
    this.awaitingNext = true;
    document.getElementById('quiz-input').disabled = true;
    document.getElementById('quiz-check').hidden = true;
    document.getElementById('quiz-skip').hidden = true;

    const advanceMode = document.getElementById('quiz-advance-mode').value;
    if (advanceMode === 'auto') {
      const sec = Math.max(1, parseInt(document.getElementById('quiz-delay').value) || 3);
      let remaining = sec;
      document.getElementById('quiz-countdown').textContent = `السؤال التالي بعد ${toArabicNum(remaining)} ثانية...`;
      this.countdownTimer = setInterval(() => {
        remaining--;
        if (remaining <= 0) {
          this._cancelCountdown();
          this.next();
        } else {
          document.getElementById('quiz-countdown').textContent = `السؤال التالي بعد ${toArabicNum(remaining)} ثانية...`;
        }
      }, 1000);
    } else {
      document.getElementById('quiz-next').hidden = false;
      document.getElementById('quiz-countdown').textContent = '';
    }
  },

  _cancelCountdown() {
    if (this.countdownTimer) { clearInterval(this.countdownTimer); this.countdownTimer = null; }
    document.getElementById('quiz-countdown').textContent = '';
  }
};

/* ============================================================
   تبويب الاختبار - الوضع 2: التسميع مع الكشف
   ============================================================ */
const QuizReveal = {
  fromS: 0, toS: 113,
  startLines: 1,
  hideMeta: false,
  mode: 'random',
  passNumber: 1,
  questionsList: [],
  unmasteredQueue: [],
  qIndex: 0,
  current: null,
  doneCount: 0,
  revealedTotal: 0,
  notMasteredCount: 0,
  initialTotal: 0,
  startTime: 0,
  elapsedTimer: null,
  full: null,

  async start() {
    document.getElementById('qr-error').textContent = '';
    const activeScope = document.querySelector('.qscope-btn.active[data-target="quiz-reveal"]');
    const scope = activeScope ? activeScope.dataset.scope : 'surah';

    if (scope === 'juz') {
      const jFrom = parseInt(document.getElementById('qr-juz-from').value);
      const jTo = parseInt(document.getElementById('qr-juz-to').value);
      if (jTo < jFrom) { document.getElementById('qr-error').textContent = 'الجزء الأخير قبل الأول'; return; }
      const rFrom = juzRange(jFrom);
      const rTo = juzRange(jTo);
      this.fromS = rFrom.fromS - 1;
      this.fromA = rFrom.fromA;
      this.toS = rTo.toS - 1;
      this.toA = rTo.toA;
    } else {
      this.fromS = parseInt(document.getElementById('qr-from').value) - 1;
      this.toS = parseInt(document.getElementById('qr-to').value) - 1;
      this.fromA = 1;
      this.toA = SURAHS[this.toS].ayahs;
    }
    if (this.toS < this.fromS) { document.getElementById('qr-error').textContent = 'النطاق غير صحيح'; return; }

    const total = Math.max(1, Math.min(500, parseInt(document.getElementById('qr-count').value) || 10));
    this.startLines = Math.max(1, Math.min(5, parseInt(document.getElementById('qr-start-lines').value) || 1));
    this.mode = document.getElementById('qr-mode').value;
    this.hideMeta = document.getElementById('qr-hide-meta').checked;

    document.getElementById('qr-error').textContent = '⏳ جاري تحميل المصحف...';
    try { this.full = await QuranAPI.fetchFullQuran(); }
    catch (e) { document.getElementById('qr-error').textContent = 'تعذر تحميل المصحف'; return; }
    document.getElementById('qr-error').textContent = '';

    const list = this._planQuestions(total);
    if (!list.length) { document.getElementById('qr-error').textContent = 'لا توجد آيات صالحة في هذا النطاق'; return; }

    Object.assign(this, {
      passNumber: 1,
      questionsList: list,
      unmasteredQueue: [],
      qIndex: 0,
      doneCount: 0,
      revealedTotal: 0,
      notMasteredCount: 0,
      initialTotal: list.length,
      startTime: Date.now()
    });

    document.getElementById('quiz-reveal-setup').hidden = true;
    document.getElementById('qr-result').hidden = true;
    document.getElementById('qr-stage').hidden = false;
    this._buildQuestion(); this._render(); this._startTimer();
  },

  _gatherPositions() {
    const flat = [];
    for (let s = this.fromS; s <= this.toS; s++) {
      const surah = this.full[s];
      // اضبط حدود الآيات داخل السورة (1-indexed → 0-indexed)
      const startAyah0 = (s === this.fromS) ? Math.max(0, this.fromA - 1) : 0;
      const endAyah0 = (s === this.toS) ? Math.min(surah.ayahs.length - 1, this.toA - 1) : surah.ayahs.length - 1;
      const maxStart = endAyah0 - this.startLines + 1;
      for (let a = startAyah0; a <= maxStart; a++) {
        flat.push({ sIndex: s, startA: a });
      }
    }
    return flat;
  },

  _planQuestions(count) {
    const flat = this._gatherPositions();
    if (!flat.length) return [];
    let result;
    if (count >= flat.length) {
      result = flat.slice();
    } else {
      result = [];
      const step = flat.length / count;
      for (let i = 0; i < count; i++) {
        const lo = Math.floor(i * step);
        const hi = Math.floor((i + 1) * step);
        const range = Math.max(1, hi - lo);
        const idx = lo + Math.floor(Math.random() * range);
        result.push(flat[Math.min(idx, flat.length - 1)]);
      }
    }
    if (this.mode === 'random') {
      for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
      }
    }
    return result;
  },

  _buildQuestion() {
    const q = this.questionsList[this.qIndex];
    if (!q) return;
    const surah = this.full[q.sIndex];
    const lines = [];
    for (let i = 0; i < this.startLines; i++) {
      const a = surah.ayahs[q.startA + i];
      if (!a) break;
      lines.push({ sIndex: q.sIndex, aIndex: q.startA + i, ayah: a, visible: true, isStart: true });
    }
    this.current = { sIndex: q.sIndex, startA: q.startA, lines };
  },

  _render() {
    if (!this.current) return;
    const total = this.questionsList.length;
    document.getElementById('qr-idx').textContent = toArabicNum(this.qIndex + 1);
    document.getElementById('qr-tot').textContent = toArabicNum(total);
    document.getElementById('qr-progress-bar').style.width = ((this.qIndex / Math.max(1, total)) * 100) + '%';

    if (this.passNumber > 1) {
      document.getElementById('qr-round-pill').hidden = false;
      document.getElementById('qr-round').textContent = toArabicNum(this.passNumber);
      document.getElementById('qr-round-left').textContent = toArabicNum(total - this.qIndex);
    } else {
      document.getElementById('qr-round-pill').hidden = true;
    }

    const startAyah = this.current.lines[0].ayah;
    document.getElementById('qr-meta').textContent = this.hideMeta
      ? '—'
      : `سورة ${this.full[this.current.sIndex].name} — الآية ${toArabicNum(startAyah.number)}`;

    const stage = document.getElementById('qr-stage-text');
    stage.innerHTML = this.current.lines.map(ln => {
      const cls = 'ayah-line' + (ln.isStart ? ' first' : '') + (ln.visible ? '' : ' qr-hidden');
      return `<div class="${cls}">${escapeHtml(ln.ayah.text)} <span class="num">${toArabicNum(ln.ayah.number)}</span></div>`;
    }).join('');

    document.getElementById('qr-revealed').textContent = toArabicNum(this.current.lines.filter(l => !l.isStart && l.visible).length);
    document.getElementById('qr-done').textContent = toArabicNum(this.doneCount);
    document.getElementById('qr-queue').textContent = toArabicNum(this.unmasteredQueue.length);
  },

  revealNext() {
    if (!this.current) return;
    const cur = this.current;
    const hidIdx = cur.lines.findIndex(l => !l.visible);
    if (hidIdx !== -1) { cur.lines[hidIdx].visible = true; this.revealedTotal++; this._render(); return; }
    const last = cur.lines[cur.lines.length - 1];
    let nS = last.sIndex, nA = last.aIndex + 1;
    if (nA >= this.full[nS].ayahs.length) {
      if (nS + 1 <= this.toS) { nS++; nA = 0; }
      else { showToast('انتهى نطاق الاختبار', ''); return; }
    }
    // تأكد ألا نتجاوز توأ في آخر سورة
    if (nS === this.toS && nA + 1 > this.toA) { showToast('انتهى نطاق الاختبار', ''); return; }
    cur.lines.push({ sIndex: nS, aIndex: nA, ayah: this.full[nS].ayahs[nA], visible: true, isStart: false });
    this.revealedTotal++; this._render();
  },

  hideLast() {
    if (!this.current) return;
    const cur = this.current;
    for (let i = cur.lines.length - 1; i >= 0; i--) {
      if (!cur.lines[i].isStart && cur.lines[i].visible) { cur.lines[i].visible = false; this._render(); return; }
    }
  },

  reveal5() { for (let i = 0; i < 5; i++) this.revealNext(); },

  answer(mastered) {
    if (!this.current) return;
    this.doneCount++;
    if (!mastered) {
      this.notMasteredCount++;
      this.unmasteredQueue.push(this.questionsList[this.qIndex]);
    }
    // قيّد التقييم في تبويب المراجعة أيضاً
    const startAyah = this.current.lines[0].ayah;
    const surah = this.full[this.current.sIndex];
    const k = ayahKey(surah.n, startAyah.number);
    if (!State.ratings[k]) {
      State.ratings[k] = mastered ? 'mastered' : 'forgot';
      saveRatings(); refreshRatedCounters();
    }

    this.qIndex++;
    if (this.qIndex >= this.questionsList.length) {
      if (!this.unmasteredQueue.length) { this.end(); return; }
      this.passNumber++;
      this.questionsList = this.unmasteredQueue;
      this.unmasteredQueue = [];
      this.qIndex = 0;
      showToast(`جولة مراجعة ${toArabicNum(this.passNumber)}`, '');
    }
    this._buildQuestion(); this._render();
  },

  end() {
    if (this.elapsedTimer) { clearInterval(this.elapsedTimer); this.elapsedTimer = null; }
    document.getElementById('qr-stage').hidden = true;
    document.getElementById('qr-result').hidden = false;
    const sec = Math.floor((Date.now() - this.startTime) / 1000);
    const avg = this.doneCount ? (this.revealedTotal / this.doneCount).toFixed(1) : 0;
    document.getElementById('qr-final-stats').innerHTML =
      `<span>المدة: <b>${toArabicNum(sec)}</b> ث</span>` +
      `<span>الأسئلة الأصلية: <b>${toArabicNum(this.initialTotal)}</b></span>` +
      `<span>إجمالي الإجابات: <b>${toArabicNum(this.doneCount)}</b></span>` +
      `<span>جولات المراجعة: <b>${toArabicNum(Math.max(0, this.passNumber - 1))}</b></span>` +
      `<span>«لم أتقن»: <b>${toArabicNum(this.notMasteredCount)}</b></span>` +
      `<span>متوسط الكشف: <b>${avg}</b></span>`;
  },

  restart() {
    document.getElementById('quiz-reveal-setup').hidden = false;
    document.getElementById('qr-stage').hidden = true;
    document.getElementById('qr-result').hidden = true;
  },

  _startTimer() {
    if (this.elapsedTimer) clearInterval(this.elapsedTimer);
    this.elapsedTimer = setInterval(() => {
      const sec = Math.floor((Date.now() - this.startTime) / 1000);
      document.getElementById('qr-elapsed').textContent = toArabicNum(sec);
    }, 1000);
  }
};

/* ============================================================
   تبويب البحث
   ============================================================ */
const Search = {
  lastQuery: '',
  lastResults: [],

  async perform(query) {
    if (!query || !query.trim()) { this.clear(); return; }
    document.getElementById('search-status').textContent = '⏳ جاري التحميل والبحث...';
    let full;
    try { full = await QuranAPI.fetchFullQuran(); }
    catch (e) { document.getElementById('search-status').textContent = '✗ تعذر تحميل المصحف'; return; }

    const norm = normalizeArabic(query);
    const tokens = norm.split(/\s+/).filter(t => t.length > 0);
    const results = [];
    full.forEach(surah => {
      surah.ayahs.forEach(a => {
        const txt = normalizeArabic(a.text);
        let allMatch = tokens.every(t => txt.includes(t));
        if (allMatch) results.push({ surah: surah.n, ayah: a.number, text: a.text, score: 1 });
      });
    });
    this.lastQuery = query;
    this.lastResults = results;
    Storage.set(Storage.K_SEARCH, { query });
    this._render(query);
  },

  _render(query) {
    const status = document.getElementById('search-status');
    const list = document.getElementById('search-results');
    status.textContent = `${toArabicNum(this.lastResults.length)} نتيجة لـ «${query}»`;
    if (!this.lastResults.length) { list.innerHTML = '<p class="empty-msg">لا توجد نتائج. جرّب كلمة أقصر.</p>'; return; }

    const tokens = normalizeArabic(query).split(/\s+/).filter(Boolean);

    list.innerHTML = this.lastResults.slice(0, 500).map(r => {
      const meta = SURAHS[r.surah - 1];
      // تظليل الكلمات المطابقة (بشكل تقريبي على النص الأصلي)
      let highlighted = escapeHtml(r.text);
      tokens.forEach(t => {
        // ابحث في النص المطبَّع عن المطابقة لتحديد المكان، ثم ظلّل في الأصلي
        const orig = r.text;
        const normFull = normalizeArabic(orig);
        const idx = normFull.indexOf(t);
        if (idx !== -1) {
          // طريقة بسيطة: نظلل أول كلمة تشبه t في النص الأصلي
          const words = orig.split(/\s+/);
          for (let wi = 0; wi < words.length; wi++) {
            if (normalizeArabic(words[wi]).includes(t)) {
              words[wi] = `<<MARK>>${escapeHtml(words[wi])}<<ENDMARK>>`;
              break;
            }
          }
          highlighted = words.join(' ').replace(/<<MARK>>/g, '<mark>').replace(/<<ENDMARK>>/g, '</mark>');
        }
      });

      return `<div class="search-item" data-s="${r.surah}" data-a="${r.ayah}">
        <div class="search-item-meta">سورة <b>${meta.name}</b> — الآية <b>${toArabicNum(r.ayah)}</b> (${r.surah}:${r.ayah})</div>
        <div class="search-item-text">${highlighted}</div>
      </div>`;
    }).join('');

    list.querySelectorAll('.search-item').forEach(it => {
      it.addEventListener('click', () => openInReader(`${it.dataset.s}:${it.dataset.a}`));
    });

    if (this.lastResults.length > 500) {
      list.insertAdjacentHTML('beforeend', `<p class="empty-msg">عُرضت أول 500 نتيجة من ${toArabicNum(this.lastResults.length)}.</p>`);
    }
  },

  restore() {
    const saved = Storage.get(Storage.K_SEARCH, null);
    if (saved && saved.query) {
      document.getElementById('search-input').value = saved.query;
      this.perform(saved.query);
    }
  },

  clear() {
    document.getElementById('search-input').value = '';
    document.getElementById('search-status').textContent = '';
    document.getElementById('search-results').innerHTML = '';
    this.lastQuery = ''; this.lastResults = [];
    Storage.rm(Storage.K_SEARCH);
  }
};

function restoreSearch() { Search.restore(); }

/* ============================================================
   تبويب الإحصائيات
   ============================================================ */
function renderStats() {
  refreshRatedCounters();
  const counts = { mastered: 0, good: 0, forgot: 0 };
  Object.values(State.ratings).forEach(r => { if (counts[r] !== undefined) counts[r]++; });

  document.getElementById('stat-mastered').textContent = toArabicNum(counts.mastered);
  document.getElementById('stat-good').textContent = toArabicNum(counts.good);
  document.getElementById('stat-forgot').textContent = toArabicNum(counts.forgot);

  document.getElementById('stat-mastered-sub').textContent = `من ${toArabicNum(TOTAL_QURAN_AYAHS)} آية`;
  const remaining = Math.max(0, TOTAL_QURAN_AYAHS - counts.mastered);
  document.getElementById('stat-forgot-sub').textContent = `من ${toArabicNum(remaining)} آية متبقية`;

  renderHeatmap();
}

function renderHeatmap() {
  const grid = document.getElementById('heatmap');
  grid.innerHTML = '';
  SURAHS.forEach(s => {
    let m = 0, g = 0, f = 0;
    for (let a = 1; a <= s.ayahs; a++) {
      const r = State.ratings[ayahKey(s.n, a)];
      if (r === 'mastered') m++;
      else if (r === 'good') g++;
      else if (r === 'forgot') f++;
    }
    const total = s.ayahs;
    const mP = m / total, gP = g / total, fP = f / total;

    let cls = 'heat-cell';
    // اللون الغالب
    if (m + g + f === 0) {
      // فارغ
    } else if (m >= g && m >= f) {
      if (mP > 0.7) cls += ' heat-mastered-4';
      else if (mP > 0.4) cls += ' heat-mastered-3';
      else if (mP > 0.15) cls += ' heat-mastered-2';
      else cls += ' heat-mastered-1';
    } else if (f >= g) {
      if (fP > 0.5) cls += ' heat-forgot-3';
      else if (fP > 0.2) cls += ' heat-forgot-2';
      else cls += ' heat-forgot-1';
    } else {
      if (gP > 0.5) cls += ' heat-good-3';
      else if (gP > 0.2) cls += ' heat-good-2';
      else cls += ' heat-good-1';
    }

    const cell = document.createElement('div');
    cell.className = cls;
    cell.textContent = s.n;
    cell.title = `${s.name} — متقن: ${m}، جيد: ${g}، نسيت: ${f} من ${total}`;
    cell.addEventListener('click', () => {
      document.getElementById('surah-select').value = s.n;
      populateAyahDropdowns(s.n);
      routeView('reader');
    });
    grid.appendChild(cell);
  });
}

/* ============================================================
   تبويب الورد اليومي - 4 وحدات: آيات / أجزاء / أرباع / سور
   ============================================================ */
const WIRD_CHUNK = 20; // عدد الآيات المعروضة دفعةً واحدة

function defaultWird() {
  return {
    unitType: 'ayahs',
    perDay: 5,
    cursor: {
      ayahs: { surah: 1, ayah: 1 },
      juz: 1,
      rub: 1,
      surah: 1
    },
    lastDate: '',
    todayHeader: '',     // ترويسة اليوم (الجزء/الربع/السورة)
    allAyahs: [],        // كل آيات اليوم {surah, ayah, done}
    currentIdx: 0
  };
}

/* تأكد من سلامة بنية الورد عند الترقية */
function ensureWirdShape(w) {
  if (!w || !w.cursor) return defaultWird();
  if (!w.cursor.ayahs) w.cursor.ayahs = { surah: 1, ayah: 1 };
  if (!w.cursor.juz) w.cursor.juz = 1;
  if (!w.cursor.rub) w.cursor.rub = 1;
  if (!w.cursor.surah) w.cursor.surah = 1;
  if (!w.unitType) w.unitType = 'ayahs';
  if (!w.perDay) w.perDay = 5;
  if (!w.allAyahs) w.allAyahs = [];
  if (typeof w.todayHeader !== 'string') w.todayHeader = '';
  // ترحيل من بنية items القديمة إن وجدت
  if (w.items && Array.isArray(w.items) && w.items.length && !w.allAyahs.length) {
    w.allAyahs = w.items.flatMap(it => {
      if (it.key) {
        const [s, a] = it.key.split(':').map(Number);
        return [{ surah: s, ayah: a, done: !!it.done }];
      }
      if (it.surah && it.ayah) return [{ surah: it.surah, ayah: it.ayah, done: !!it.done }];
      return [];
    });
    delete w.items;
  }
  return w;
}

/* حدود الجزء N (1..30) */
function juzRange(juzNum) {
  const start = JUZ_STARTS[juzNum - 1];
  const next = JUZ_STARTS[juzNum];
  if (!next) return { fromS: start.s, fromA: start.a, toS: QURAN_END.s, toA: QURAN_END.a };
  // نهاية الجزء = ما قبل بداية التالي
  let endS = next.s, endA = next.a - 1;
  if (endA < 1) { endS = endS - 1; endA = SURAHS[endS - 1].ayahs; }
  return { fromS: start.s, fromA: start.a, toS: endS, toA: endA };
}

/* احسب بدايات الأرباع 240 من بيانات المصحف الكامل (cached) */
let _rubStartsCache = null;
async function getRubStarts() {
  if (_rubStartsCache && _rubStartsCache.length === 240) return _rubStartsCache;
  const full = await QuranAPI.fetchFullQuran();
  const starts = new Array(240).fill(null);
  let lastQ = 0;
  full.forEach(surah => {
    surah.ayahs.forEach(a => {
      if (a.hizbQuarter && a.hizbQuarter !== lastQ && !starts[a.hizbQuarter - 1]) {
        starts[a.hizbQuarter - 1] = { s: surah.n, a: a.number };
        lastQ = a.hizbQuarter;
      }
    });
  });
  _rubStartsCache = starts;
  return starts;
}

function rubRange(rubNum, starts) {
  const start = starts[rubNum - 1];
  if (!start) return null;
  const next = starts[rubNum];
  if (!next) return { fromS: start.s, fromA: start.a, toS: QURAN_END.s, toA: QURAN_END.a };
  let endS = next.s, endA = next.a - 1;
  if (endA < 1) { endS = endS - 1; endA = SURAHS[endS - 1].ayahs; }
  return { fromS: start.s, fromA: start.a, toS: endS, toA: endA };
}

/* وسّع نطاقاً (fromS:fromA → toS:toA) إلى قائمة آيات بسيطة */
function expandRangeToAyahs(fromS, fromA, toS, toA) {
  const out = [];
  for (let s = fromS; s <= toS; s++) {
    if (s < 1 || s > 114) continue;
    const startA = (s === fromS) ? fromA : 1;
    const endA = (s === toS) ? toA : SURAHS[s - 1].ayahs;
    for (let a = startA; a <= endA; a++) out.push({ surah: s, ayah: a, done: false });
  }
  return out;
}

/* توليد عناصر اليوم: ترويسة + قائمة آيات مفصّلة (لكل الأنواع) */
async function generateWirdItems(w) {
  let header = '';
  let allAyahs = [];
  const c = w.cursor;

  if (w.unitType === 'ayahs') {
    // وضع الآيات: استخدم perDay
    let s = c.ayahs.surah, a = c.ayahs.ayah;
    for (let i = 0; i < w.perDay; i++) {
      if (s > 114) break;
      allAyahs.push({ surah: s, ayah: a, done: false });
      a++;
      if (a > SURAHS[s - 1].ayahs) { s++; a = 1; }
    }
    c.ayahs = { surah: s, ayah: a };
    header = ''; // لا ترويسة في وضع الآيات

  } else if (w.unitType === 'juz') {
    if (c.juz > 30) return { header, allAyahs };
    const r = juzRange(c.juz);
    const fromMeta = SURAHS[r.fromS - 1];
    const toMeta = SURAHS[r.toS - 1];
    header = `📚 الجزء <b>${toArabicNum(c.juz)}</b> من 30
      <span class="small">من سورة <b>${fromMeta.name}</b> الآية <b>${toArabicNum(r.fromA)}</b> — إلى سورة <b>${toMeta.name}</b> الآية <b>${toArabicNum(r.toA)}</b></span>`;
    allAyahs = expandRangeToAyahs(r.fromS, r.fromA, r.toS, r.toA);
    c.juz++;

  } else if (w.unitType === 'rub') {
    if (c.rub > 240) return { header, allAyahs };
    let starts;
    try { starts = await getRubStarts(); }
    catch (e) { showToast('تعذر تحميل بيانات الأرباع — تأكد من الإنترنت', 'error'); return { header, allAyahs }; }
    const r = rubRange(c.rub, starts);
    if (!r) return { header, allAyahs };
    const hizb = Math.floor((c.rub - 1) / 4) + 1;
    const quarter = ((c.rub - 1) % 4) + 1;
    const fromMeta = SURAHS[r.fromS - 1];
    const toMeta = SURAHS[r.toS - 1];
    header = `🟫 الربع <b>${toArabicNum(quarter)}</b> من الحزب <b>${toArabicNum(hizb)}</b> (الترتيب العام: ${toArabicNum(c.rub)} / 240)
      <span class="small">من سورة <b>${fromMeta.name}</b> الآية <b>${toArabicNum(r.fromA)}</b> — إلى سورة <b>${toMeta.name}</b> الآية <b>${toArabicNum(r.toA)}</b></span>`;
    allAyahs = expandRangeToAyahs(r.fromS, r.fromA, r.toS, r.toA);
    c.rub++;

  } else if (w.unitType === 'surah') {
    if (c.surah > 114) return { header, allAyahs };
    const meta = SURAHS[c.surah - 1];
    header = `📖 سورة <b>${meta.name}</b> كاملة
      <span class="small">${meta.type === 'makki' ? 'مكية' : 'مدنية'} — ${toArabicNum(meta.ayahs)} آية</span>`;
    allAyahs = expandRangeToAyahs(c.surah, 1, c.surah, meta.ayahs);
    c.surah++;
  }

  return { header, allAyahs };
}

async function refreshWird() {
  let w = Storage.get(Storage.K_WIRD, defaultWird());
  w = ensureWirdShape(w);

  // املأ الواجهة من القيم المحفوظة
  document.getElementById('wird-per-day').value = w.perDay;
  document.querySelectorAll('.wtype-btn').forEach(b => b.classList.toggle('active', b.dataset.wtype === w.unitType));
  showWirdStartFields(w.unitType);

  document.getElementById('wird-start-surah').value = w.cursor.ayahs.surah;
  populateWirdAyahDropdown(w.cursor.ayahs.surah);
  document.getElementById('wird-start-ayah').value = w.cursor.ayahs.ayah;
  document.getElementById('wird-start-juz').value = w.cursor.juz;
  document.getElementById('wird-start-rub').value = w.cursor.rub;
  document.getElementById('wird-start-surah-only').value = w.cursor.surah;

  const today = dateKey(new Date());
  // أعد التوليد إذا تغيّر اليوم أو كانت القائمة فارغة
  if (w.lastDate !== today || !w.allAyahs.length) {
    const result = await generateWirdItems(w);
    w.todayHeader = result.header;
    w.allAyahs = result.allAyahs;
    w.currentIdx = 0;
    w.lastDate = today;
    Storage.set(Storage.K_WIRD, w);
  }

  await renderWird(w);
}

function showWirdStartFields(type) {
  document.querySelectorAll('.wird-start-fields').forEach(el => {
    el.hidden = el.dataset.showFor !== type;
  });
  // أخفِ "العدد يومياً" لغير وضع الآيات
  const wrap = document.getElementById('wird-per-day-wrap');
  if (wrap) wrap.hidden = (type !== 'ayahs');
}

async function renderWird(w) {
  const cont = document.getElementById('wird-content');
  if (!w.allAyahs || !w.allAyahs.length) {
    cont.innerHTML = '<p class="wird-empty">لا توجد آيات. اضبط الإعدادات أعلاه واضغط حفظ.</p>';
    document.getElementById('wird-progress').textContent = '';
    return;
  }

  const total = w.allAyahs.length;
  const doneCount = w.allAyahs.filter(x => x.done).length;
  document.getElementById('wird-progress').textContent = `${toArabicNum(doneCount)} / ${toArabicNum(total)} آية`;

  // ترويسة اليوم (إن وجدت)
  const headerHtml = w.todayHeader ? `<div class="wird-day-header">${w.todayHeader}</div>` : '';

  // كل الآيات اكتملت → زر ورد جديد
  if (doneCount === total) {
    cont.innerHTML = `${headerHtml}
      <div class="wird-finish">
        🎉 أحسنت! أنهيت ورد اليوم كاملاً.
        <div style="margin-top:14px"><button class="btn btn-primary" id="wird-next-batch">توليد ورد جديد الآن</button></div>
      </div>
    `;
    document.getElementById('wird-next-batch').addEventListener('click', generateNextBatch);
    return;
  }

  // الآية الحالية
  if (!w.allAyahs[w.currentIdx] || w.allAyahs[w.currentIdx].done) {
    const i = w.allAyahs.findIndex(x => !x.done);
    w.currentIdx = i === -1 ? 0 : i;
    Storage.set(Storage.K_WIRD, w);
  }
  const cur = w.allAyahs[w.currentIdx];
  const meta = SURAHS[cur.surah - 1];

  let text = '...';
  try {
    const ayahs = await QuranAPI.fetchSurah(cur.surah);
    const found = ayahs.find(x => x.number === cur.ayah);
    if (found) text = found.text;
  } catch (e) { text = '— تعذر التحميل —'; }

  // المجموعة الحالية (نافذة من 20 آية حول currentIdx)
  const chunkStart = Math.floor(w.currentIdx / WIRD_CHUNK) * WIRD_CHUNK;
  const chunkEnd = Math.min(chunkStart + WIRD_CHUNK, total);
  const chunkItems = w.allAyahs.slice(chunkStart, chunkEnd);
  const totalChunks = Math.ceil(total / WIRD_CHUNK);
  const currentChunk = Math.floor(chunkStart / WIRD_CHUNK) + 1;

  const chunkInfo = totalChunks > 1
    ? `<div class="wird-chunk-info">المجموعة ${toArabicNum(currentChunk)} من ${toArabicNum(totalChunks)} — تعرض الآيات ${toArabicNum(chunkStart + 1)} إلى ${toArabicNum(chunkEnd)} من إجمالي ${toArabicNum(total)}</div>`
    : '';

  cont.innerHTML = `
    ${headerHtml}
    <div class="wird-current">
      <div class="wird-current-meta">سورة ${meta.name} — الآية ${toArabicNum(cur.ayah)} (${toArabicNum(w.currentIdx + 1)} من ${toArabicNum(total)})</div>
      <div class="wird-current-text">${escapeHtml(text)}</div>
      <div class="wird-current-actions">
        <button class="btn btn-primary" id="wird-done-btn">✓ تم</button>
        <button class="btn btn-ghost" id="wird-open-btn">📖 افتح في القارئ</button>
        <button class="btn btn-ghost" id="wird-listen-btn">▶ استماع</button>
      </div>
    </div>
    ${chunkInfo}
    ${renderWirdChunkList(chunkItems, chunkStart, w.currentIdx)}
  `;

  document.getElementById('wird-done-btn').addEventListener('click', markWirdDone);
  document.getElementById('wird-open-btn').addEventListener('click', () => {
    document.getElementById('surah-select').value = cur.surah;
    populateAyahDropdowns(cur.surah);
    document.getElementById('ayah-from').value = cur.ayah;
    document.getElementById('ayah-to').value = Math.min(cur.ayah + 4, meta.ayahs);
    routeView('reader');
    loadCurrentRange(false);
  });
  document.getElementById('wird-listen-btn').addEventListener('click', () => {
    AudioPlayer.audio.src = AudioPlayer.url(cur.surah, cur.ayah, State.reciter);
    AudioPlayer.audio.play().catch(() => showToast('تعذر التشغيل', 'error'));
  });
}

function renderWirdChunkList(chunkItems, chunkOffset, currentIdx) {
  return `<div class="wird-list">${
    chunkItems.map((it, i) => {
      const idx = chunkOffset + i;
      const cls = it.done ? 'done' : (idx === currentIdx ? 'current' : '');
      const status = it.done ? '✓ تم' : (idx === currentIdx ? '◀ الحالية' : 'في الانتظار');
      const m = SURAHS[it.surah - 1];
      return `<div class="wird-row ${cls}">
        <span class="row-meta">${toArabicNum(idx + 1)}. سورة ${m.name} — الآية ${toArabicNum(it.ayah)}</span>
        <span class="row-status">${status}</span>
      </div>`;
    }).join('')
  }</div>`;
}

function markWirdDone() {
  let w = Storage.get(Storage.K_WIRD, defaultWird());
  w = ensureWirdShape(w);
  if (!w.allAyahs[w.currentIdx]) return;
  w.allAyahs[w.currentIdx].done = true;
  const nextIdx = w.allAyahs.findIndex((x, i) => i > w.currentIdx && !x.done);
  if (nextIdx !== -1) w.currentIdx = nextIdx;
  Storage.set(Storage.K_WIRD, w);
  renderWird(w);
}

async function generateNextBatch() {
  let w = Storage.get(Storage.K_WIRD, defaultWird());
  w = ensureWirdShape(w);
  const result = await generateWirdItems(w);
  w.todayHeader = result.header;
  w.allAyahs = result.allAyahs;
  w.currentIdx = 0;
  Storage.set(Storage.K_WIRD, w);
  renderWird(w);
  showToast('تم توليد ورد جديد', 'success');
}

async function saveWirdConfig() {
  let w = Storage.get(Storage.K_WIRD, defaultWird());
  w = ensureWirdShape(w);

  // النوع المختار
  const activeBtn = document.querySelector('.wtype-btn.active');
  w.unitType = activeBtn ? activeBtn.dataset.wtype : 'ayahs';
  w.perDay = Math.max(1, Math.min(50, parseInt(document.getElementById('wird-per-day').value) || 5));

  // حدّث المؤشر بناء على النوع
  if (w.unitType === 'ayahs') {
    w.cursor.ayahs = {
      surah: parseInt(document.getElementById('wird-start-surah').value) || 1,
      ayah: parseInt(document.getElementById('wird-start-ayah').value) || 1
    };
  } else if (w.unitType === 'juz') {
    w.cursor.juz = Math.max(1, Math.min(30, parseInt(document.getElementById('wird-start-juz').value) || 1));
  } else if (w.unitType === 'rub') {
    w.cursor.rub = Math.max(1, Math.min(240, parseInt(document.getElementById('wird-start-rub').value) || 1));
  } else if (w.unitType === 'surah') {
    w.cursor.surah = parseInt(document.getElementById('wird-start-surah-only').value) || 1;
  }

  w.lastDate = '';
  Storage.set(Storage.K_WIRD, w);
  await refreshWird();
  showToast('تم الحفظ وتوليد ورد جديد', 'success');
}

/* ============================================================
   تصدير / استيراد / مسح
   ============================================================ */
function exportData() {
  const data = {
    ratings: State.ratings,
    settings: State.settings,
    wird: Storage.get(Storage.K_WIRD, null),
    exported: new Date().toISOString()
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `muhaffidh-${dateKey(new Date())}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('تم التصدير', 'success');
}

function importData(file) {
  const reader = new FileReader();
  reader.onload = e => {
    try {
      const data = JSON.parse(e.target.result);
      if (data.ratings) { State.ratings = data.ratings; saveRatings(); }
      if (data.settings) { Object.assign(State.settings, data.settings); saveSettings(); applySettings(); }
      if (data.wird) Storage.set(Storage.K_WIRD, data.wird);
      refreshRatedCounters();
      showToast('تم الاستيراد بنجاح', 'success');
    } catch (err) { showToast('ملف غير صالح', 'error'); }
  };
  reader.readAsText(file);
}

function resetData() {
  if (!confirm('هل أنت متأكد؟ سيتم مسح كل التقييمات والورد. لا يمكن التراجع.')) return;
  Storage.rm(Storage.K_RATINGS);
  Storage.rm(Storage.K_WIRD);
  Storage.rm(Storage.K_SEARCH);
  State.ratings = {};
  refreshRatedCounters();
  refreshWird();
  showToast('تم المسح', 'success');
}

/* ============================================================
   مساعدات الواجهة
   ============================================================ */
function setStatus(msg, kind) {
  const bar = document.getElementById('status-bar');
  if (!bar) return;
  bar.textContent = msg;
  bar.style.color = kind === 'error' ? 'var(--red)' : 'var(--ink-mute)';
}
function showStatus(msg, kind) { setStatus(msg, kind); }
function showToast(msg, kind) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = 'toast show ' + (kind || '');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => t.classList.remove('show'), 2400);
}

/* ============================================================
   ربط الأحداث
   ============================================================ */
function bindEvents() {
  AudioPlayer.init();

  // التنقل
  document.querySelectorAll('.nav-btn').forEach(b => b.addEventListener('click', () => routeView(b.dataset.view)));

  // اختيار السورة
  document.getElementById('surah-select').addEventListener('change', e => { if (e.target.value) populateAyahDropdowns(parseInt(e.target.value)); });
  document.getElementById('load-range-btn').addEventListener('click', () => loadCurrentRange(false));
  document.getElementById('full-surah-btn').addEventListener('click', () => loadCurrentRange(true));

  // الأوضاع
  document.querySelectorAll('.mode-btn').forEach(b => {
    b.addEventListener('click', () => {
      document.querySelectorAll('.mode-btn').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      State.mode = b.dataset.mode;
      applyMode();
    });
  });
  document.getElementById('reveal-next-word').addEventListener('click', nextWordReveal);
  document.getElementById('reveal-next-ayah').addEventListener('click', nextAyahReveal);
  document.getElementById('hint-btn').addEventListener('click', showHint);

  // التنقل بين الصفحات
  document.getElementById('next-page-btn').addEventListener('click', () => {
    if (State.currentPageIdx + 1 < State.pages.length) { State.currentPageIdx++; renderMushaf(); updateReaderInfo(); }
  });
  document.getElementById('prev-page-btn').addEventListener('click', () => {
    if (State.currentPageIdx > 0) { State.currentPageIdx--; renderMushaf(); updateReaderInfo(); }
  });

  // الصوت
  document.getElementById('reciter-select').addEventListener('change', e => State.reciter = e.target.value);
  document.getElementById('audio-play').addEventListener('click', () => AudioPlayer.playSequence(0));
  document.getElementById('audio-pause').addEventListener('click', () => AudioPlayer.pause());
  document.getElementById('audio-stop').addEventListener('click', () => AudioPlayer.stop());
  document.getElementById('audio-repeat').addEventListener('click', () => { AudioPlayer.stop(); AudioPlayer.playSequence(0); });
  document.getElementById('follow-audio').addEventListener('change', e => State.followAudio = e.target.checked);
  document.getElementById('loop-audio').addEventListener('change', e => State.loopAudio = e.target.checked);

  // التقييم
  document.querySelectorAll('#view-reader .rate-btn').forEach(b => {
    b.addEventListener('click', () => { if (!b.disabled) rateSelectedAyah(b.dataset.rate); });
  });

  // الإعدادات
  document.getElementById('font-size-range').addEventListener('input', e => { State.settings.fontSize = parseInt(e.target.value); applySettings(); saveSettings(); });
  document.getElementById('line-height-range').addEventListener('input', e => { State.settings.lineHeight = parseInt(e.target.value); applySettings(); saveSettings(); });
  document.getElementById('page-size-range').addEventListener('input', e => {
    State.settings.pageSize = parseInt(e.target.value); saveSettings();
    if (State.currentAyahs.length) { paginateAyahs(); State.currentPageIdx = 0; renderMushaf(); updateReaderInfo(); }
  });
  document.getElementById('theme-toggle').addEventListener('change', e => { State.settings.theme = e.target.checked ? 'dark' : 'light'; applySettings(); saveSettings(); });
  document.getElementById('show-ayah-numbers').addEventListener('change', e => { State.settings.showAyahNumbers = e.target.checked; saveSettings(); if (State.currentAyahs.length) renderMushaf(); });
  document.getElementById('show-bismillah').addEventListener('change', e => { State.settings.showBismillah = e.target.checked; saveSettings(); if (State.currentAyahs.length) renderMushaf(); });

  // المراجعة
  document.querySelectorAll('.filter-btn').forEach(b => {
    b.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      currentReviewFilter = b.dataset.filter;
      renderReviewList();
    });
  });

  // الاختبار - تبويبات (وضع الاختبار)
  document.querySelectorAll('.qmode-btn').forEach(b => {
    b.addEventListener('click', () => {
      document.querySelectorAll('.qmode-btn').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      const m = b.dataset.qmode;
      document.getElementById('quiz-write').hidden = m !== 'write';
      document.getElementById('quiz-reveal').hidden = m !== 'reveal';
    });
  });

  // تبويبات نطاق الاختبار (بالسورة / بالجزء) - يعمل لكل وضع منفصلاً
  document.querySelectorAll('.qscope-btn').forEach(b => {
    b.addEventListener('click', () => {
      const target = b.dataset.target; // quiz-write أو quiz-reveal
      const scope = b.dataset.scope;
      // فعّل/أزل من نفس المجموعة فقط
      document.querySelectorAll(`.qscope-btn[data-target="${target}"]`).forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      // أظهر الحقول المناسبة
      if (target === 'quiz-write') {
        document.querySelectorAll('.qw-scope-surah').forEach(el => el.hidden = scope !== 'surah');
        document.querySelectorAll('.qw-scope-juz').forEach(el => el.hidden = scope !== 'juz');
      } else {
        document.querySelectorAll('.qr-scope-surah').forEach(el => el.hidden = scope !== 'surah');
        document.querySelectorAll('.qr-scope-juz').forEach(el => el.hidden = scope !== 'juz');
      }
    });
  });

  // الوضع 1 (الكتابة)
  document.getElementById('quiz-start').addEventListener('click', () => QuizWrite.start());
  document.getElementById('quiz-check').addEventListener('click', () => QuizWrite.check());
  document.getElementById('quiz-skip').addEventListener('click', () => QuizWrite.skip());
  document.getElementById('quiz-next').addEventListener('click', () => QuizWrite.next());
  document.getElementById('quiz-input').addEventListener('keydown', e => { if (e.key === 'Enter') QuizWrite.check(); });
  document.getElementById('quiz-advance-mode').addEventListener('change', e => {
    document.getElementById('quiz-delay-wrap').style.opacity = e.target.value === 'auto' ? '1' : '0.4';
  });

  // الوضع 2 (التسميع)
  document.getElementById('qr-start').addEventListener('click', () => QuizReveal.start());
  document.getElementById('qr-next').addEventListener('click', () => QuizReveal.revealNext());
  document.getElementById('qr-hide').addEventListener('click', () => QuizReveal.hideLast());
  document.getElementById('qr-five').addEventListener('click', () => QuizReveal.reveal5());
  document.getElementById('qr-mastered').addEventListener('click', () => QuizReveal.answer(true));
  document.getElementById('qr-not-mastered').addEventListener('click', () => QuizReveal.answer(false));
  document.getElementById('qr-end').addEventListener('click', () => QuizReveal.end());
  document.getElementById('qr-restart').addEventListener('click', () => QuizReveal.restart());

  // البحث
  document.getElementById('search-btn').addEventListener('click', () => Search.perform(document.getElementById('search-input').value));
  document.getElementById('search-clear').addEventListener('click', () => Search.clear());
  document.getElementById('search-input').addEventListener('keydown', e => { if (e.key === 'Enter') Search.perform(e.target.value); });

  // الإحصائيات
  document.getElementById('export-data').addEventListener('click', exportData);
  document.getElementById('import-data').addEventListener('click', () => document.getElementById('import-file').click());
  document.getElementById('import-file').addEventListener('change', e => { if (e.target.files[0]) importData(e.target.files[0]); });
  document.getElementById('reset-data').addEventListener('click', resetData);

  // الورد
  document.getElementById('wird-save').addEventListener('click', saveWirdConfig);
  document.getElementById('wird-start-surah').addEventListener('change', e => populateWirdAyahDropdown(parseInt(e.target.value)));
  document.querySelectorAll('.wtype-btn').forEach(b => {
    b.addEventListener('click', () => {
      document.querySelectorAll('.wtype-btn').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      showWirdStartFields(b.dataset.wtype);
    });
  });

  // اختصارات
  document.addEventListener('keydown', e => {
    const tag = e.target.tagName;
    if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
    if (document.querySelector('.view.active').id !== 'view-reader') return;
    if (e.key === 'ArrowLeft') { if (State.currentPageIdx + 1 < State.pages.length) { State.currentPageIdx++; renderMushaf(); updateReaderInfo(); } }
    else if (e.key === 'ArrowRight') { if (State.currentPageIdx > 0) { State.currentPageIdx--; renderMushaf(); updateReaderInfo(); } }
    else if (e.key === ' ') { e.preventDefault(); nextWordReveal(); }
    else if (e.key === 'h' || e.key === 'H') showHint();
  });
}

/* ============================================================
   انطلق!
   ============================================================ */
document.addEventListener('DOMContentLoaded', init);
