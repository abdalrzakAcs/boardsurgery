/* ============================================================
   convert.js — أداة تحويل فصول Sabiston (نص خام) إلى ملفات data
   ------------------------------------------------------------
   الفكرة: أنت تشغّل هالأداة على نسختك من الملف على جهازك.
   هي تقرأ مدى أسطر فصل واحد من pdf1.txt، تنظّف شوائب الـ PDF،
   تعيد ربط الأسطر المقطوعة، تقسّم الفصل لأقسام وفقرات،
   ثم تكتب ملف generated/chapter-<N>.js بصيغة window.LECTURE_DATA
   التي يفهمها index.html.

   الاستخدام:
     node convert.js 2            ← يحوّل الفصل 2
     node convert.js 2 11 12      ← يحوّل عدة فصول
     node convert.js --all        ← كل الفصول المعرّفة بالخريطة تحت

   ملاحظات:
   • الإنجليزي يُنقل كما هو من ملفك (تنظيف شوائب فقط).
   • العربي يُترك فاضي افتراضياً — عبّيه يدوياً أو فعّل translate() تحت
     (مثلاً عبر API تضيفه أنت). هكذا تبقى الترجمة من صنعك.
   • النقاط المفتاحية (mindmap) والكويز تُترك stubs لتعبّيها لاحقاً.
   • لإصلاح الأخطاء الإملائية الناتجة عن الـ OCR: أضف أزواج
     [نص خاطئ, نص صحيح] إلى FIXUPS تحت — تُطبَّق كاستبدال حرفي.
   • لتفعيل إعادة ربط الكلمات المقطوعة بدون شرطة (مثل "sur\ngery"→"surgery"):
       npm i an-array-of-english-words
     عندها تشتغل تلقائياً. بدونها يتم الربط بمسافة فقط.
   ============================================================ */

'use strict';
const fs = require('fs');
const path = require('path');

/* ---------- إعدادات ---------- */
const INPUT = path.join(__dirname, 'pdf1.txt');
const OUTDIR = path.join(__dirname, 'generated');

// خريطة الفصول لـ pdf1: رقم الفصل → [سطر البداية، سطر النهاية] (1-based، شامل)
// البداية = سطر فاتحة الفصل (رقم الفصل قبل OUTLINE). النهاية = قبل بداية الفصل التالي.
const CHAPTER_MAP = {
  2:  [645, 2515],   3:  [2516, 3365],  4:  [3366, 5246],  5:  [5247, 5984],
  6:  [5985, 7304],  7:  [7305, 8688],  8:  [8689, 9912],  9:  [9913, 11869],
  10: [11870, 13306],11: [13307, 15125],12: [15126, 16487],13: [16488, 17418],
  14: [17419, 19666],15: [19667, 21584],16: [21585, 22548],17: [22549, 23565],
  18: [23566, 25067],19: [25068, 29351],20: [29352, 33184],21: [33185, 34183],
  22: [34184, 36065],23: [36066, 39474],24: [39475, 40493],25: [40494, 41640],
  26: [41641, 44015],27: [44016, 45486],28: [45487, 47000]
};

// أسماء الملفات الناتجة كما في index.html (اختياري — وإلا chapter-N.js)
const SLUGS = {
  2:'surgical-simulation', 3:'certification', 4:'preop-risk', 5:'sdoh',
  6:'outcomes-research', 7:'quality-improvement', 8:'patient-reported-outcomes',
  9:'surgical-safety', 10:'robotic-surgery', 11:'laparoscopic-surgery',
  12:'endoscopy', 13:'telehealth', 14:'disparities', 15:'global-surgery',
  16:'ethics-professionalism', 17:'ergonomics', 18:'wellbeing',
  19:'preop-principles', 20:'anesthesia', 21:'prehab-rehab', 22:'eras',
  23:'wound-healing', 24:'microbiome', 25:'ssi', 26:'complications',
  27:'geriatric', 28:'pregnant'
};

// استبدالات حرفية لإصلاح شوائب OCR محددة (أضف ما تكتشفه). مثال:
//   ['In this .we', 'In this chapter we'],
//   ['P , .05', 'P < .05'],
const FIXUPS = [];

// أسطر تُحذف كشوائب (هيدر/فوتر/أرقام صفحات/عناوين جارية)
const DROP_PATTERNS = [
  /^Downloaded for /i,
  /For personal use only/i,
  /No other uses without permission/i,
  /Copyright ©/i,
  /All Rights Reserved/i,
  /Elsevier Inc\./i,
  /^SECTION\b/i,
  /^CHAPTER\b/i,
  /^PART\b/i,
  /^\s*\d+\s*$/,          // سطر رقم صفحة فقط
  /^e\d+\s*$/,            // علامات صفحات e9, e10...
  /^[.•\s]*$/        // سطر فارغ أو نقاط فقط
];

// نهاية متن الفصل (نتوقف عند قائمة المراجع)
const REF_CUTOFF = /^(SELECTED REFERENCES|REFERENCES)\s*$/i;

/* ---------- قائمة كلمات اختيارية لإعادة ربط الكلمات المقطوعة ---------- */
let WORDS = null;
try { WORDS = new Set(require('an-array-of-english-words')); } catch (e) {}
if (!WORDS) {
  try {
    const wf = path.join(__dirname, 'words.txt');
    if (fs.existsSync(wf)) WORDS = new Set(fs.readFileSync(wf, 'utf8').split(/\r?\n/));
  } catch (e) {}
}

/* ---------- أدوات مساعدة ---------- */
function applyFixups(s) {
  for (const [a, b] of FIXUPS) s = s.split(a).join(b);
  return s;
}
function isDrop(line) {
  return DROP_PATTERNS.some(re => re.test(line));
}
function isAllCapsHeading(line) {
  const t = line.trim();
  return /[A-Z]/.test(t) && t === t.toUpperCase() && /^[A-Z0-9 ,'’&\-/()]+$/.test(t) && t.length <= 70;
}
function norm(s) { return s.trim().replace(/\s+/g, ' ').toLowerCase(); }

// ربط سطرين ملتفّين داخل فقرة واحدة
function joinWrapped(prev, next) {
  if (/[-­]$/.test(prev)) return prev.replace(/[-­]$/, '') + next; // شرطة صريحة
  const m1 = prev.match(/([A-Za-z]+)$/), m2 = next.match(/^([A-Za-z]+)/);
  if (WORDS && m1 && m2) {
    const concat = (m1[1] + m2[1]).toLowerCase();
    if (WORDS.has(concat)) return prev + next; // كلمة واحدة قُطعت بلا شرطة
  }
  return prev + ' ' + next;
}

// HTML-escape لمحتوى النص قبل وضعه في القالب
function esc(s) {
  return s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
}

/* ---------- hook الترجمة (افتراضياً فاضي) ---------- */
// عبّيها يدوياً، أو صِل هنا API ترجمة تملكه. يجب أن تُعيد نصاً عربياً.
function translate(/* enText */) { return ''; }

/* ---------- تحليل فصل واحد ---------- */
function parseChapter(num) {
  const range = CHAPTER_MAP[num];
  if (!range) throw new Error('لا توجد خريطة للفصل ' + num);
  const all = fs.readFileSync(INPUT, 'utf8').split(/\r?\n/);
  return parseFromLines(num, all.slice(range[0] - 1, range[1])); // 1-based → 0-based
}

function parseFromLines(num, linesInput) {
  let lines = linesInput.slice();

  // قص المراجع
  const refIdx = lines.findIndex(l => REF_CUTOFF.test(l.trim()));
  if (refIdx !== -1) lines = lines.slice(0, refIdx);

  // موضع OUTLINE
  const outIdx = lines.findIndex(l => l.trim() === 'OUTLINE');
  if (outIdx === -1) throw new Error('لم يُعثر على OUTLINE في الفصل ' + num);

  // أول عنوان ALL-CAPS = بداية المتن
  let bodyStart = -1;
  for (let i = outIdx + 1; i < lines.length; i++) {
    if (isAllCapsHeading(lines[i])) { bodyStart = i; break; }
  }
  if (bodyStart === -1) throw new Error('لم تُعثر بداية المتن (عنوان ALL-CAPS) للفصل ' + num);

  // التمهيد = العنوان + المؤلفون + بنود المخطط
  const preamble = lines.slice(outIdx + 1, bodyStart)
    .map(l => l.trim()).filter(l => l && l !== '.');
  const body = lines.slice(bodyStart);

  // مجموعة عناوين المتن (من بنود المخطط + كل ALL-CAPS بالمتن)
  const bodyNorms = new Set(body.map(norm));
  // بنود المخطط = ذيل التمهيد الذي تتكرر سطوره بالمتن
  const outlineEntries = [];
  for (let i = preamble.length - 1; i >= 0; i--) {
    if (bodyNorms.has(norm(preamble[i]))) outlineEntries.unshift(preamble[i]);
    else break;
  }
  const titleAuthorLines = preamble.slice(0, preamble.length - outlineEntries.length);
  // المؤلفون = آخر سطر يحوي فاصلة/كلمة and ضمن مقدمة التمهيد
  let authorIdx = titleAuthorLines.length;
  for (let i = titleAuthorLines.length - 1; i >= 0; i--) {
    if (/[,]| and /.test(titleAuthorLines[i]) && /[A-Z]\.|[A-Z][a-z]+ [A-Z]/.test(titleAuthorLines[i])) { authorIdx = i; }
    else break;
  }
  const title = titleAuthorLines.slice(0, authorIdx).join(' ').replace(/\s+/g, ' ').trim();
  const authors = titleAuthorLines.slice(authorIdx).join(' ').replace(/\s+/g, ' ').trim();

  const headingSet = new Set(outlineEntries.map(norm));

  // تقسيم المتن لأقسام
  const sections = [];
  let cur = null;
  let para = [];
  const flushPara = () => {
    if (!para.length || !cur) { para = []; return; }
    let text = para.reduce((acc, ln) => acc ? joinWrapped(acc, ln) : ln, '');
    text = applyFixups(text).replace(/\s+/g, ' ').trim();
    if (text) cur.paras.push(text);
    para = [];
  };
  const isHeading = (raw) => {
    const t = raw.trim();
    if (!t) return false;
    return headingSet.has(norm(t)) || isAllCapsHeading(t);
  };

  for (const raw of body) {
    if (isDrop(raw)) { flushPara(); continue; }
    if (isHeading(raw)) {
      flushPara();
      cur = { title: raw.trim().replace(/\s+/g, ' '), paras: [] };
      sections.push(cur);
      continue;
    }
    if (!cur) { // متن قبل أول عنوان → قسم افتتاحي
      cur = { title: title || 'Introduction', paras: [] };
      sections.push(cur);
    }
    para.push(raw.trim());
  }
  flushPara();

  return { num, title, authors, sections: sections.filter(s => s.paras.length) };
}

/* ---------- توليد ملف JS ---------- */
function slugFor(num) { return SLUGS[num] || ('chapter-' + num); }
function idFor(i) { return 'sec-' + (i + 1); }

function buildJS(ch) {
  const slug = slugFor(ch.num);
  const secs = ch.sections.map((s, i) => ({
    id: idFor(i),
    titleEn: s.title,
    titleAr: translate(s.title),
    blocks: s.paras.map(p => ({ en: p, ar: translate(p) }))
  }));

  const tabs = secs.map(s =>
    `      { id: '${s.id}', icon: '📄', label: { en: ${JSON.stringify(s.titleEn)}, ar: ${JSON.stringify(s.titleAr)} } }`
  ).concat([`      { id: 'quiz', icon: '📝', label: { en: 'Question Bank', ar: 'بنك الأسئلة' } }`]).join(',\n');

  const sections = secs.map(s => {
    const blocks = s.blocks.map(b =>
      `          { type: 'paragraph', html: { en: \`${esc(b.en)}\`, ar: \`${esc(b.ar)}\` } }`
    ).join(',\n');
    return `      {\n        id: '${s.id}',\n        title: { en: ${JSON.stringify(s.titleEn)}, ar: ${JSON.stringify(s.titleAr)} },\n        blocks: [\n${blocks}\n        ]\n      }`;
  }).join(',\n');

  return `/* ============================================================
   فصل ${ch.num} — ${ch.title}
   المصدر: Sabiston Textbook of Surgery, 22nd ed., Chapter ${ch.num}
   ${ch.authors ? 'المؤلفون: ' + ch.authors + '\n   ' : ''}مُولَّد آلياً بواسطة convert.js — العربي/الكويز/الخريطة تُعبّأ يدوياً
   ============================================================ */
(function () {
  function B(en, ar) {
    return '<span class="i18n-en">' + en + '</span><span class="i18n-ar">' + ar + '</span>';
  }

  window.LECTURE_DATA = {
    meta: {
      pageTitle: ${JSON.stringify(ch.title + ' — البورد الجراحي')},
      title: ${JSON.stringify(ch.title)},
      brand: 'M Y · E X A M S',
      subtitle: ${JSON.stringify('Sabiston فصل ' + ch.num + (ch.authors ? ' · ' + ch.authors : ''))},
      metaItems: [
        { icon: '📖', text: 'فصل ${ch.num}' },
        { icon: '🌐', text: 'إنكليزي ↔ عربي' }
      ],
      footer: {
        brand: 'M Y · E X A M S',
        line1: 'منصة تحضير البورد الجراحي',
        line2: ${JSON.stringify('المصدر: Sabiston Textbook of Surgery, 22nd ed., Ch. ' + ch.num)}
      }
    },

    tabs: [
${tabs}
    ],

    keypoints: {
      center: { en: ${JSON.stringify(ch.title)}, ar: '' },
      branches: []
    },

    sections: [
${sections}
    ],

    quizMeta: { title: { en: 'Question Bank', ar: 'بنك الأسئلة' } },
    quiz: []
  };
})();
`;
}

/* ---------- التشغيل ---------- */
function run(nums) {
  if (!fs.existsSync(OUTDIR)) fs.mkdirSync(OUTDIR, { recursive: true });
  for (const n of nums) {
    try {
      const ch = parseChapter(n);
      const js = buildJS(ch);
      const out = path.join(OUTDIR, slugFor(n) + '.js');
      fs.writeFileSync(out, js, 'utf8');
      const blocks = ch.sections.reduce((a, s) => a + s.paras.length, 0);
      console.log(`✔ فصل ${n}: ${ch.sections.length} قسم · ${blocks} فقرة → generated/${slugFor(n)}.js`);
    } catch (e) {
      console.error(`✗ فصل ${n}: ${e.message}`);
    }
  }
  if (!WORDS) console.log('ⓘ لإعادة ربط الكلمات المقطوعة بلا شرطة: npm i an-array-of-english-words');
}

const args = process.argv.slice(2);
if (!args.length) {
  console.log('الاستخدام: node convert.js <رقم الفصل> [...]  |  node convert.js --all');
  process.exit(0);
}
const nums = args.includes('--all')
  ? Object.keys(CHAPTER_MAP).map(Number)
  : args.map(Number).filter(n => !isNaN(n));
run(nums);
