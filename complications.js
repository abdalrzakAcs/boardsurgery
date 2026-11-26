/* ============================================================
   المضاعفات الجراحية — نظرة عامة وتصنيف — Surgical Complications: Overview & Grading
   المصدر: Sabiston Textbook of Surgery, 22nd ed., Chapter 26
   المؤلفون: Fariba Abbassi, Milo A. Puhan, Pierre-Alain Clavien
   ------------------------------------------------------------
   تغطية كاملة لكل أقسام الفصل وكل حقيقة فيه — بلا حذف ولا اختصار —
   بصياغة منظّمة (نوطة/جداول) من إنشائي، لا نسخ حرفي. ثنائية اللغة.
   ============================================================ */
window.LECTURE_DATA = {
  meta: {
    pageTitle: 'المضاعفات الجراحية — تغطية كاملة — البورد الجراحي',
    brand: 'M Y · E X A M S',
    title: 'المضاعفات الجراحية — نظرة عامة وتصنيف',
    subtitle: 'Surgical Complications · Sabiston فصل 26 · Abbassi, Puhan & Clavien · (ضمن وزن 10%)',
    metaItems: [
      { icon: '⚠️', text: 'فصل 26 — كامل' },
      { icon: '📊', text: 'كل الأقسام والجداول' },
      { icon: '🌐', text: 'إنكليزي ↔ عربي' }
    ],
    footer: {
      brand: 'M Y · E X A M S',
      line1: 'منصة تحضير البورد الجراحي',
      line2: 'المصدر: Sabiston Textbook of Surgery, 22nd ed., Ch.26 — تغطية كاملة مُعاد صياغتها للأغراض التعليمية'
    }
  },

  tabs: [
    { id: 'burden',     icon: '🌍', label: { en: 'Burden & Quality', ar: 'العبء والجودة' } },
    { id: 'grading',    icon: '🗂️', label: { en: 'Grading & CCI', ar: 'التصنيف وCCI' } },
    { id: 'reporting',  icon: '📋', label: { en: 'Reporting & Education', ar: 'الإبلاغ والتعليم' } },
    { id: 'thermal',    icon: '🌡️', label: { en: 'Thermal / Hypothermia', ar: 'الحرارة/انخفاضها' } },
    { id: 'fever',      icon: '🔥', label: { en: 'Postop Fever & CRBSI', ar: 'الحمّى وإنتان القثطار' } },
    { id: 'resp',       icon: '🫁', label: { en: 'Respiratory', ar: 'تنفّسية' } },
    { id: 'vte',        icon: '🩸', label: { en: 'VTE (DVT/PE)', ar: 'الخثار الوريدي' } },
    { id: 'cardiac',    icon: '❤️', label: { en: 'Cardiac', ar: 'قلبية' } },
    { id: 'renal',      icon: '🫘', label: { en: 'Renal & Urinary', ar: 'كلوية وبولية' } },
    { id: 'gi1',        icon: '🩻', label: { en: 'Ileus · Obstruction · Bleed', ar: 'علّوص · انسداد · نزف' } },
    { id: 'gi2',        icon: '🦠', label: { en: 'C. difficile', ar: 'المطثية العسيرة' } },
    { id: 'gi3',        icon: '🔗', label: { en: 'Leak · Fistula · POPF', ar: 'تسريب · ناسور · بنكرياسي' } },
    { id: 'bdi',        icon: '🟢', label: { en: 'Bile Duct Injury', ar: 'أذية الطريق الصفراوي' } },
    { id: 'neuro',      icon: '🧠', label: { en: 'Delirium', ar: 'الهذيان' } },
    { id: 'quiz',       icon: '📝', label: { en: 'Question Bank', ar: 'بنك الأسئلة' } }
  ],

  sections: [
    /* ===================== 1) العبء العالمي وتحسين الجودة ===================== */
    {
      id: 'burden',
      title: { en: 'Global Burden & Improving Surgical Quality', ar: 'العبء العالمي وتحسين جودة الجراحة' },
      intro: { en: 'Source: Sabiston 22e, Ch.26 — Introduction, Global Burden, Improving Quality.', ar: 'المصدر: Sabiston ط22، فصل 26 — المقدمة، العبء العالمي، تحسين الجودة.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Surgical complications are not merely a bedside problem — they are a worldwide public-health burden. They drain patients and families, strain health systems, and cost economies heavily. The price tag has two parts: <strong>direct costs</strong> (longer admissions, extra procedures, more resource use) and <strong>indirect costs</strong> (lost productivity, caregiver load, lasting disability). In wealthy nations like the United States the extra yearly spend runs into the billions; in low- and middle-income countries the problem is magnified by scarce resources, so a complication that would be routine elsewhere can be catastrophic where facilities and trained staff are few.`,
            ar: `المضاعفات الجراحية ليست مشكلة سريرية فحسب — بل عبء صحي عام عالمي. تُنهك المرضى والعائلات، وتُثقل النظم الصحية، وتُكلّف الاقتصادات كثيراً. وللكلفة شقّان: <strong>كلفة مباشرة</strong> (إقامات أطول، إجراءات إضافية، استهلاك موارد أكبر) و<strong>كلفة غير مباشرة</strong> (فقد إنتاجية، عبء مُقدّم الرعاية، عجز دائم). وفي الدول الغنية كالولايات المتحدة يبلغ الإنفاق الإضافي السنوي مليارات الدولارات؛ وفي الدول منخفضة ومتوسطة الدخل تتضخّم المشكلة بسبب شحّ الموارد، فالمضاعفة الروتينية في مكانٍ قد تكون كارثية حيث تقلّ المنشآت والكوادر المدرّبة.`
          }
        },
        {
          type: 'card', hy: '★ تحسين الجودة و«قطف الكرز»',
          title: { en: 'Improving quality: cherry-picking, case-mix & benchmarking', ar: 'تحسين الجودة: قطف الكرز، مزيج الحالات، والمعايرة' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Tying money to complications can tempt providers to pick low-risk patients — <strong>"cherry-picking"</strong> — and to avoid hard cases (<strong>risk aversion</strong>).', ar: 'ربط المال بالمضاعفات قد يُغري بانتقاء المرضى منخفضي الخطر — <strong>«قطف الكرز»</strong> — وتجنّب الحالات الصعبة (<strong>النفور من الخطر</strong>).' },
              { en: 'So any comparison between centers must be <strong>adjusted for case mix</strong> (the proportion of low- vs high-risk patients), or the numbers mislead.', ar: 'لذا أي مقارنة بين المراكز يجب أن <strong>تُعدَّل وفق مزيج الحالات</strong> (نسبة منخفضي الخطر إلى مرتفعيه)، وإلا ضلّلت الأرقام.' },
              { en: '<strong>Benchmarking</strong> (borrowed from economics) estimates the <em>best achievable</em> outcome — not the average — by pooling data from international reference centers on an ideal low-risk <strong>benchmark cohort</strong>; those best results become the benchmark values.', ar: '<strong>المعايرة (benchmarking)</strong> (مستعارة من الاقتصاد) تُقدّر <em>أفضل نتيجة قابلة للتحقيق</em> — لا المتوسط — بجمع بيانات من مراكز مرجعية دولية على <strong>فوج معايرة</strong> مثالي منخفض الخطر؛ وتُعتمد تلك النتائج الأفضل قيماً مرجعية.' },
              { en: 'Other tools: <strong>risk-adjusted administrative datasets (e.g., Vizient)</strong> compare observed vs expected complications across hospitals/departments; the ACS <strong>NSQIP</strong> collects patient-level data and reports institution-specific, risk-adjusted surgical outcomes.', ar: 'أدوات أخرى: <strong>قواعد بيانات إدارية مُعدَّلة للخطر (مثل Vizient)</strong> تقارن المضاعفات المُلاحَظة بالمتوقّعة بين المشافي/الأقسام؛ وبرنامج <strong>NSQIP</strong> التابع للكلية الأمريكية للجراحين يجمع بيانات على مستوى المريض ويُبلّغ نتائج جراحية خاصة بكل مؤسسة ومُعدَّلة للخطر.' }
            ]}
          ]
        },
        {
          type: 'info-box',
          html: {
            en: 'In the literature, the <strong>incidence of postoperative complications</strong> has long been one of the most-used markers of surgical quality — yet "complication" had <strong>no standard definition until the early 1990s</strong>.',
            ar: 'في الأدبيات، ظلّ <strong>معدّل حدوث المضاعفات بعد العملية</strong> طويلاً من أكثر مؤشّرات جودة الجراحة استخداماً — مع أن «المضاعفة» <strong>لم يكن لها تعريف موحّد حتى مطلع التسعينيات</strong>.'
          }
        }
      ]
    },

    /* ===================== 2) التعريف والتصنيف ===================== */
    {
      id: 'grading',
      title: { en: 'Defining & Grading Complications', ar: 'تعريف المضاعفات وتصنيفها' },
      intro: { en: 'Source: Sabiston 22e, Ch.26 — Definition & Grading (Tables 26.1–26.2, Box 26.1).', ar: 'المصدر: Sabiston ط22، فصل 26 — التعريف والتصنيف (جداول 26.1–26.2، Box 26.1).' },
      blocks: [
        {
          type: 'card', hy: '★ النتائج الضارّة الثلاث (Clavien 1992)',
          title: { en: 'Three categories of adverse postoperative events', ar: 'الفئات الثلاث للأحداث الضارّة بعد العملية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Failure to cure:</strong> the intended goal was not reached (e.g., no curative margin on a malignant tumor).', ar: '<strong>الفشل في الشفاء:</strong> لم يُبلَغ الهدف المقصود (مثل غياب الحافة الشافية في ورم خبيث).' },
              { en: '<strong>Sequelae:</strong> an unfavorable event that is inherent to the procedure itself (e.g., disability that unavoidably follows an amputation).', ar: '<strong>التبعات (sequelae):</strong> حدث غير مؤاتٍ ملازم للإجراء نفسه (مثل العجز الذي يلي البتر حتماً).' },
              { en: '<strong>Complications:</strong> every other unfavorable incident.', ar: '<strong>المضاعفات:</strong> كل حدثٍ غير مؤاتٍ آخر.' }
            ]},
            { type: 'paragraph', html: {
              en: `<strong>Before 1990</strong>, several attempts were made to categorize surgical complications, but <strong>none achieved widespread acceptance or popularity</strong>. Clavien et al. coined the umbrella term <strong>"adverse outcome"</strong> in 1992 (based on complications, failure to cure, and sequelae), and in the same year introduced the <strong>T92 system</strong>, which grades severity by the <em>therapy required</em> to treat the complication. In 2004 Clavien & Dindo revised T92 into the <strong>Clavien-Dindo Classification</strong> (five grades, two subdivided). A five-year re-evaluation had surgeons from seven international centers grade scenarios and reach <strong>&gt;90% agreement</strong>.`,
              ar: `<strong>قبل 1990</strong> بُذلت عدّة محاولات لتصنيف المضاعفات الجراحية، لكن <strong>لم تنل أيٌّ منها قبولاً أو رواجاً واسعاً</strong>. ثم صاغ Clavien وزملاؤه مصطلح <strong>«النتيجة الضارّة»</strong> الجامع عام 1992 (مبنياً على المضاعفات والفشل في الشفاء والتبعات)، وفي العام نفسه قدّموا <strong>نظام T92</strong> الذي يُدرّج الشدّة وفق <em>العلاج اللازم</em> لمعالجة المضاعفة. وفي 2004 نقّح Clavien وDindo نظام T92 إلى <strong>تصنيف Clavien-Dindo</strong> (خمس درجات، اثنتان مُقسّمتان). وأعاد تقييمٌ بعد خمس سنوات أن صنّف جرّاحون من سبعة مراكز دولية سيناريوهات وبلغوا <strong>توافقاً &gt;90%</strong>.`
            }}
          ]
        },
        {
          type: 'table', hy: '★★ تصنيف Clavien–Dindo (جدول 26.1)',
          caption: { en: 'The Clavien-Dindo Classification', ar: 'تصنيف Clavien–Dindo' },
          headers: [ { en: 'Grade', ar: 'الدرجة' }, { en: 'Definition (graded by therapy needed)', ar: 'التعريف (يُدرّج وفق العلاج اللازم)' } ],
          rows: [
            [ 'I', { en: 'Any deviation from the normal course needing NO drug/surgical/endoscopic/radiologic treatment. Allowed: antiemetics, antipyretics, analgesics, diuretics, electrolytes, physiotherapy — and wound infections opened at the bedside.', ar: 'أي انحراف عن السير الطبيعي لا يحتاج علاجاً دوائياً/جراحياً/تنظيرياً/شعاعياً. المسموح: مضادات قياء، خوافض حرارة، مسكّنات، مدرّات، شوارد، علاج فيزيائي — وفتح إنتانات الجرح عند السرير.' } ],
            [ 'II', { en: 'Needs pharmacologic treatment with drugs OTHER than those allowed for grade I. Blood transfusions and total parenteral nutrition are included here.', ar: 'يحتاج علاجاً دوائياً بأدوية غير المسموحة في الدرجة I. ويُدرَج هنا نقل الدم والتغذية الوريدية الكاملة.' } ],
            [ 'III', { en: 'Needs surgical, endoscopic, or radiologic intervention. — IIIa: not under general anesthesia. — IIIb: under general anesthesia.', ar: 'يحتاج تدخّلاً جراحياً أو تنظيرياً أو شعاعياً. — IIIa: دون تخدير عام. — IIIb: تحت تخدير عام.' } ],
            [ 'IV', { en: 'Life-threatening complication (incl. CNS events — brain hemorrhage, ischemic stroke, subarachnoid bleed, but NOT TIAs) needing intermediate-care/ICU. — IVa: single-organ dysfunction (incl. dialysis). — IVb: multiorgan dysfunction.', ar: 'مضاعفة مهدِّدة للحياة (تشمل أحداث الجهاز العصبي المركزي — نزف دماغي، سكتة إقفارية، نزف تحت العنكبوتية، لكن لا النوب الإقفارية العابرة) تحتاج رعاية متوسطة/عناية مشدّدة. — IVa: خلل عضو واحد (يشمل التحال). — IVb: خلل أعضاء متعدّد.' } ],
            [ 'V', { en: 'Death of the patient.', ar: 'وفاة المريض.' } ]
          ]
        },
        {
          type: 'card', hy: '★ أنظمة بديلة (Accordion · MSKCC · JCOG)',
          title: { en: 'Other grading systems', ar: 'أنظمة تصنيف أخرى' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Accordion Severity Grading (Strasberg, 2009):</strong> broader coverage in a <em>contracted</em> (4 levels: mild / moderate / severe / death) and <em>expanded</em> (6 levels) version — the difference is that the severe tier splits into three (invasive procedure without GA / operation under GA / organ-system failure); the expanded form is for complex operations (e.g., pancreatic, esophageal resections). Level definitions mirror Clavien-Dindo: <strong>mild</strong> = only minor bedside procedures (IV lines, urinary catheters, NG tubes, drainage of wound infections) plus the grade-I drugs/physiotherapy; <strong>moderate</strong> = drugs beyond those (e.g., antibiotics), blood transfusion, or TPN; <strong>severe</strong> = endoscopic/interventional/reoperation ± organ failure; then death (defined as 100-day and in-hospital). It extended the recording window to <strong>100 days</strong> after surgery.', ar: '<strong>تصنيف Accordion للشدّة (Strasberg، 2009):</strong> تغطية أوسع بنسخة <em>مُقلّصة</em> (4 مستويات: خفيف / متوسّط / شديد / وفاة) و<em>موسّعة</em> (6 مستويات) — الفرق أن المستوى الشديد ينقسم إلى ثلاثة (إجراء توغّلي دون تخدير عام / عملية تحت تخدير عام / فشل جهاز عضوي)؛ والنسخة الموسّعة للعمليات المعقّدة (مثل استئصالات البنكرياس والمريء). وتعريفات المستويات تماثل Clavien-Dindo: <strong>الخفيف</strong> = إجراءات صغرى عند السرير فقط (خطوط وريدية، قثاطر بولية، أنابيب أنفية معدية، تفجير إنتانات الجرح) مع أدوية الدرجة I والعلاج الفيزيائي؛ <strong>المتوسّط</strong> = أدوية أبعد منها (مثل الصادّات)، نقل دم، أو تغذية وريدية كاملة؛ <strong>الشديد</strong> = تنظيري/تداخلي/إعادة جراحة ± فشل عضوي؛ ثم الوفاة (مُعرّفة بوفاة 100 يوم وداخل المستشفى). ومدّ نافذة التسجيل إلى <strong>100 يوم</strong> بعد العملية.' },
              { en: '<strong>MSKCC Surgical Secondary Events System:</strong> a Clavien-Dindo modification organized by <em>organ system</em> and for oncologic procedures; key difference is grade IV — MSKCC (2001) counts <strong>chronic disability</strong> as grade IV, whereas Clavien-Dindo (2004) defines grade IV as a life-threatening complication needing ICU.', ar: '<strong>نظام MSKCC للأحداث الثانوية الجراحية:</strong> تعديل لـClavien-Dindo منظَّم حسب <em>الجهاز العضوي</em> وللإجراءات الورمية؛ والفرق الجوهري في الدرجة IV — فـMSKCC (2001) يَعدّ <strong>العجز المزمن</strong> درجة IV، بينما يُعرّف Clavien-Dindo (2004) الدرجة IV بأنها مضاعفة مهدِّدة للحياة تحتاج عناية مشدّدة.' },
              { en: '<strong>JCOG Postoperative Criteria (2011):</strong> representatives of nine specialties built detailed criteria for grading each complication, consistent with Clavien-Dindo, listing <strong>72 surgical adverse events</strong> for straightforward classification.', ar: '<strong>معايير JCOG بعد العملية (2011):</strong> وضع ممثّلو تسعة اختصاصات معايير مفصّلة لتدريج كل مضاعفة، متّسقة مع Clavien-Dindo، تُعدِّد <strong>72 حدثاً جراحياً ضارّاً</strong> لتصنيف مباشر.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'success', hy: '★★ مشعر المضاعفات الشامل (CCI)',
          html: {
            en: `A drawback of all the above: they need extensive tabulation and many studies report only the <strong>most severe</strong> complication, ignoring minor ones. The <strong>Comprehensive Complication Index® (CCI®)</strong> — built on Clavien-Dindo — fixes this by summing <strong>every</strong> complication a patient has into ONE number from <strong>0 (none) to 100 (death)</strong>, capturing both the count and the severity. It even let patients weight complications. The CCI® is validated across independent cohorts, <strong>correlates strongly with cost</strong>, and is a highly sensitive endpoint for randomized trials (a free web calculator exists). The most significant refinement to date came in <strong>2024</strong>: an expert core group issued detailed recommendations on how to count and rate complications in long-standing tricky scenarios.`,
            ar: `عيب كل ما سبق: تحتاج جدولة مكثّفة، وكثير من الدراسات تُبلّغ <strong>أشدّ</strong> مضاعفة فقط متجاهلةً الطفيفة. و<strong>مشعر المضاعفات الشامل® (CCI®)</strong> — المبني على Clavien-Dindo — يحلّ ذلك بجمع <strong>كل</strong> مضاعفات المريض في رقم واحد من <strong>0 (لا شيء) إلى 100 (وفاة)</strong>، فيعكس العدد والشدّة معاً. حتى إنه سمح للمرضى بترجيح المضاعفات. وهو مُتحقَّق عبر أفواج مستقلّة، و<strong>يرتبط بقوّة بالكلفة</strong>، ونقطة نهاية شديدة الحساسية للتجارب العشوائية (ويتوفّر حاسبة ويب مجانية). وأهمّ تنقيح حتى الآن جاء في <strong>2024</strong>: أصدرت مجموعة خبراء توصيات مفصّلة لكيفية عدّ المضاعفات وتقييمها في السيناريوهات الشائكة المزمنة.`
          }
        },
        {
          type: 'table', hy: '★★ تطبيق عملي: سيناريوهات Clavien–Dindo وCCI® (Box 26.1)',
          caption: { en: 'Worked clinical scenarios — how CD grade & CCI® are assigned', ar: 'سيناريوهات سريرية محلولة — كيف تُسنَد درجة CD ومشعر CCI®' },
          headers: [ { en: 'Scenario (events)', ar: 'السيناريو (الأحداث)' }, { en: 'CD grade(s)', ar: 'درجة (درجات) CD' }, { en: 'CCI®', ar: 'CCI®' } ],
          rows: [
            [ { en: 'Post-cholecystectomy: retained CBD stone removed by ERCP', ar: 'بعد استئصال مرارة: حصاة جامعة متبقّية أُزيلت بـERCP' }, { en: 'IIIa (choledocholithiasis)', ar: 'IIIa (حصاة الجامعة)' }, '26.2' ],
            [ { en: 'After appendectomy (perforated): DVT on full anticoagulation + paralytic ileus needing prokinetics & parenteral nutrition', ar: 'بعد استئصال زائدة (مثقوبة): خثار وريدي عميق على تمييع كامل + علّوص شللي يحتاج مُحرّكات وتغذية وريدية' }, { en: 'II (DVT) + II (ileus)', ar: 'II (خثار) + II (علّوص)' }, '29.6' ],
            [ { en: 'Sigmoid resection (diverticulitis): intra-abdominal abscess treated by re-laparotomy', ar: 'استئصال سيني (التهاب رتوج): خراج داخل بطني عُولج بإعادة فتح بطن' }, { en: 'IIIb (abscess)', ar: 'IIIb (خراج)' }, '33.7' ],
            [ { en: 'Right hemi-liver resection (HCC): infected biloma drained percutaneously, then pneumothorax needing chest drain, then bedside-relieved wound seroma', ar: 'استئصال نصف كبد أيمن (سرطانة خلوية كبدية): تجمّع صفراوي مُنتِن فُجِّر عبر الجلد، ثم استرواح صدر احتاج مفجّراً، ثم ورم مصلي للجرح أُفرِغ عند السرير' }, { en: 'IIIa (biloma) + IIIa (pneumothorax) + I (seroma)', ar: 'IIIa (تجمّع صفراوي) + IIIa (استرواح) + I (ورم مصلي)' }, '38.1' ],
            [ { en: 'Right hemihepatectomy: severe liver failure → encephalopathy + transient dialysis-requiring kidney failure (ICU), plus a UTI treated with antibiotics', ar: 'استئصال نصف كبد أيمن: فشل كبدي شديد → اعتلال دماغي + فشل كلوي عابر يحتاج تحال (عناية)، مع إنتان بولي عُولج بالصادّات' }, { en: 'IVb (multiorgan failure) + II (UTI)', ar: 'IVb (فشل أعضاء متعدّد) + II (إنتان بولي)' }, '50.7' ],
            [ { en: 'Whipple (pancreatic cancer): hepaticojejunostomy leak → relaparotomy + reconstruction, then anuric kidney failure needing hemofiltration (ICU), then portal vein thrombosis on anticoagulation', ar: 'ويبل (سرطان بنكرياس): تسريب مفاغرة كبدية صائمية → إعادة فتح بطن + إعادة بناء، ثم فشل كلوي انقطاعي يحتاج ترشيحاً دموياً (عناية)، ثم خثار وريد بابي على تمييع' }, { en: 'IIIb (relaparotomy) + IVa (anuric kidney failure) + II (PVT)', ar: 'IIIb (إعادة فتح بطن) + IVa (فشل كلوي انقطاعي) + II (خثار بابي)' }, '58.1' ]
          ]
        },
        {
          type: 'info-box',
          html: {
            en: `<strong>Reading the scenarios (board logic):</strong> the <em>Clavien-Dindo</em> grade is assigned to <strong>each</strong> complication by the most invasive therapy it required (e.g., percutaneous drain = IIIa, reoperation = IIIb, ICU single-organ = IVa, ICU multiorgan = IVb). The <em>CCI®</em> then fuses all of a patient's events into one 0–100 figure — note how two grade-II events (DVT + ileus, CCI 29.6) outweigh a single isolated grade-IIIa (CCI 26.2), showing the index rewards counting <strong>every</strong> complication, not just the worst.`,
            ar: `<strong>قراءة السيناريوهات (منطق البورد):</strong> تُسنَد درجة <em>Clavien-Dindo</em> لـ<strong>كل</strong> مضاعفة وفق أكثر علاج توغّلاً احتاجته (مثلاً: مفجّر عبر الجلد = IIIa، إعادة جراحة = IIIb، عناية بعضو واحد = IVa، عناية متعدّدة الأعضاء = IVb). ثم يدمج <em>CCI®</em> كل أحداث المريض في رقم واحد 0–100 — ولاحظ كيف يتفوّق حدثان من الدرجة II (خثار + علّوص، CCI 29.6) على حدثٍ مفرد معزول من الدرجة IIIa (CCI 26.2)، ما يُظهر أن المشعر يكافئ عدّ <strong>كل</strong> مضاعفة لا الأسوأ فقط.`
          }
        }
      ]
    },

    /* ===================== 3) الإبلاغ والتعليم ===================== */
    {
      id: 'reporting',
      title: { en: 'Reporting Guidelines & Education', ar: 'إرشادات الإبلاغ والتعليم' },
      intro: { en: 'Source: Sabiston 22e, Ch.26 — Guidelines for Proper Reporting & Education.', ar: 'المصدر: Sabiston ط22، فصل 26 — إرشادات الإبلاغ الصحيح والتعليم.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Good patient care depends on standardized outcome measures, especially when comparing competing treatments or providers. The historic lack of accepted surgical endpoints produced inconsistent, arbitrary, often clinically meaningless assessments — opening the door to biased interpretation and stalling quality improvement. A major <strong>2022 international effort</strong> brought together patients, payers, and policymakers to build standardized outcome-reporting guidelines; an independent jury published the core framework in <strong>Nature Medicine</strong>.`,
            ar: `الرعاية الجيّدة تعتمد على مقاييس نتائج موحّدة، خاصةً عند مقارنة علاجات أو مقدّمي رعاية متنافسين. وقد أنتج غياب نقاط النهاية الجراحية المقبولة تاريخياً تقييمات متضاربة واعتباطية وغالباً بلا معنى سريري — ففتح الباب للتفسير المنحاز وعرقل تحسين الجودة. وجمع <strong>جهدٌ دولي كبير عام 2022</strong> المرضى والدافعين وصنّاع السياسات لبناء إرشادات موحّدة للإبلاغ عن النتائج؛ ونشرت هيئة محكّمين مستقلّة الإطار الأساسي في مجلة <strong>Nature Medicine</strong>.`
          }
        },
        {
          type: 'ordered-list', hy: '★ توصيات إطار 2022 الستّ (Nature Medicine)',
          items: [
            { en: 'Collect outcome parameters at multiple, standardized time points — perioperatively and postoperatively.', ar: 'جمع مؤشّرات النتائج في نقاط زمنية متعدّدة وموحّدة — حول العملية وبعدها.' },
            { en: 'Routinely use patient-reported outcomes.', ar: 'الاستخدام الروتيني للنتائج المُبلَّغة من المريض.' },
            { en: 'Assess BOTH global and individual morbidity using the Clavien-Dindo Classification and the CCI®.', ar: 'تقييم المراضة الكلية والفردية معاً باستخدام تصنيف Clavien-Dindo وCCI®.' },
            { en: 'Define benchmarks and compare results between centers and over time.', ar: 'تحديد قيم مرجعية ومقارنة النتائج بين المراكز وعبر الزمن.' },
            { en: 'Appoint a "data quality guarantor" at each institution.', ar: 'تعيين «ضامن جودة البيانات» في كل مؤسسة.' },
            { en: 'Follow the <strong>TRACK</strong> principle when results are unfavorable: Transparency, Respect, Accountability, Continuity, and Kindness.', ar: 'اتّباع مبدأ <strong>TRACK</strong> عند النتائج غير المؤاتية: الشفافية، الاحترام، المساءلة، الاستمرارية، واللطف.' }
          ]
        },
        {
          type: 'info-box',
          html: {
            en: `The same year saw the <strong>CONSORT-Outcomes 2022 Extension</strong>, integrating outcome-reporting standards into clinical trials. Broader reporting guidelines — <strong>CONSORT</strong> (for RCTs) and <strong>PRISMA</strong> (for systematic reviews & meta-analyses) — markedly improve reporting when journals adopt and enforce them; a similar push is now needed specifically for surgical-outcome reporting.`,
            ar: `وشهد العام نفسه <strong>امتداد CONSORT-Outcomes 2022</strong>، الذي يدمج معايير الإبلاغ عن النتائج في التجارب السريرية. وإرشادات الإبلاغ الأوسع — <strong>CONSORT</strong> (للتجارب العشوائية) و<strong>PRISMA</strong> (للمراجعات المنهجية والتحاليل البعدية) — تحسّن الإبلاغ بوضوح حين تتبنّاها المجلات وتُلزِم بها؛ والحاجة قائمة الآن لدفعةٍ مماثلة خاصّة بالإبلاغ عن النتائج الجراحية.`
          }
        },
        {
          type: 'card', hy: '★ تعليم الجيل القادم',
          title: { en: 'Education & quality-improvement training', ar: 'التعليم والتدريب على تحسين الجودة' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Beyond practicing evidence-based surgery ourselves, we must teach the next generation best practices and quality improvement to cut complication rates.', ar: 'إلى جانب ممارستنا للجراحة المبنية على الدليل، علينا تعليم الجيل القادم أفضل الممارسات وتحسين الجودة لخفض معدّلات المضاعفات.' },
              { en: 'The ACGME built the <strong>Clinical Learning Environment Review (CLER)</strong> program to give teaching hospitals feedback on patient safety, healthcare quality, care transitions, supervision, duty hours, fatigue management, and professionalism.', ar: 'أنشأ ACGME برنامج <strong>مراجعة بيئة التعلّم السريري (CLER)</strong> لتزويد المشافي التعليمية بتغذية راجعة حول سلامة المريض وجودة الرعاية وانتقالات الرعاية والإشراف وساعات العمل وإدارة الإرهاق والمهنية.' },
              { en: 'The ACS created the <strong>Quality In-Training Initiative</strong> (a detailed QI curriculum for residents); together with the <strong>Milestones</strong> project requiring resident engagement in the Improvement-of-Care domain, these help trainees build the skills to improve quality and reduce complications.', ar: 'وأنشأت ACS <strong>مبادرة الجودة أثناء التدريب</strong> (منهج مفصّل لتحسين الجودة للمقيمين)؛ ومع مشروع <strong>Milestones</strong> الذي يستلزم انخراط المقيم في مجال تحسين الرعاية، تساعد هذه على بناء مهارات تحسين الجودة وتقليل المضاعفات.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 4) تنظيم الحرارة (انخفاض الحرارة) ===================== */
    {
      id: 'thermal',
      title: { en: 'Thermal Regulation — Hypothermia', ar: 'تنظيم الحرارة — انخفاض الحرارة' },
      intro: { en: 'Source: Sabiston 22e, Ch.26 — Specific Complications: Thermal Regulation.', ar: 'المصدر: Sabiston ط22، فصل 26 — مضاعفات نوعية: تنظيم الحرارة.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Keeping the patient normothermic matters: even small drops in core temperature trigger metabolic changes that produce cellular and tissue dysfunction. <strong>Hypothermia = core temperature &lt;35°C</strong>, and is graded <strong>mild (32–35°C), moderate (28–32°C), severe (&lt;28°C)</strong>. The body's two main defenses — <strong>vasoconstriction and shivering</strong> — are both blunted in the perioperative period (muscle relaxants impair shivering preoperatively). Heat is lost intraoperatively from large exposed fields, anesthetic effects on heat production, cool rooms, vasoconstriction, and shivering, and hypothermia can set in during any stage of surgery.`,
            ar: `إبقاء المريض سويّ الحرارة مهم: حتى الانخفاضات الطفيفة في الحرارة المركزية تُطلِق تغيّرات استقلابية تُنتج خللاً خلوياً ونسيجياً. <strong>انخفاض الحرارة = حرارة مركزية &lt;35°م</strong>، ويُدرّج إلى <strong>خفيف (32–35°م)، متوسّط (28–32°م)، شديد (&lt;28°م)</strong>. ودفاعا الجسم الرئيسيان — <strong>التضيّق الوعائي والارتعاد</strong> — يُكبَتان في فترة العمل الجراحي (مُرخيات العضل تُضعف الارتعاد قبل العملية). وتُفقد الحرارة أثناء العملية من الحقول المكشوفة الواسعة، وتأثير المخدّر في إنتاج الحرارة، وبرودة الغرف، والتضيّق الوعائي، والارتعاد، وقد يبدأ الانخفاض في أي مرحلة من الجراحة.`
          }
        },
        {
          type: 'table', hy: '★ عوامل خطر انخفاض الحرارة حول العملية',
          caption: { en: 'Risk factors for perioperative heat loss', ar: 'عوامل خطر فقد الحرارة حول العملية' },
          headers: [ { en: 'Category', ar: 'الفئة' }, { en: 'Factors', ar: 'العوامل' } ],
          rows: [
            [ { en: 'Patient', ar: 'المريض' }, { en: 'Elderly · burn injuries', ar: 'المسنّون · إصابات الحروق' } ],
            [ { en: 'Procedure', ar: 'الإجراء' }, { en: 'Open surgery · prolonged surgery (&gt;4 h) · increased evaporative loss from serosal surfaces', ar: 'الجراحة المفتوحة · الجراحة المطوّلة (&gt;4 سا) · زيادة الفقد التبخّري من السطوح المصلية' } ],
            [ { en: 'Environment / fluids', ar: 'البيئة/السوائل' }, { en: 'Cool operating rooms · room-temperature fluid infusion', ar: 'غرف عمليات باردة · تسريب سوائل بحرارة الغرفة' } ],
            [ { en: 'Anesthesia', ar: 'التخدير' }, { en: 'Cutaneous vasodilatation from anesthetic agents · muscle relaxants impairing shivering', ar: 'توسّع وعائي جلدي من المخدّرات · مُرخيات العضل تُضعف الارتعاد' } ]
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ أذية الأعضاء من انخفاض الحرارة',
          title: { en: 'How hypothermia harms organ systems', ar: 'كيف يؤذي انخفاض الحرارة الأجهزة العضوية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Cardiovascular:</strong> cardiac depression, myocardial ischemia, dysrhythmias, peripheral vasoconstriction, impaired tissue O₂ delivery, blunted catecholamine response, hypotension. Below <strong>32°C</strong>, blood pressure and cardiac output fall significantly. The pathognomonic ECG signs are <strong>J-point elevation and the Osborn wave</strong> (notch/deflection at the QRS-ST junction).', ar: '<strong>قلبي وعائي:</strong> تثبيط قلبي، إقفار عضلة قلبية، اضطراب نظم، تضيّق وعائي محيطي، ضعف إيصال O₂ للنسج، استجابة باهتة للكاتيكولامينات، هبوط ضغط. وتحت <strong>32°م</strong> يهبط الضغط والنتاج القلبي بوضوح. والعلامتان المُمرضيّتان في تخطيط القلب هما <strong>ارتفاع نقطة J وموجة Osborn</strong> (شَقّ/انحراف عند وصل QRS-ST).' },
              { en: '<strong>Immune:</strong> even mild core hypothermia causes immune dysfunction — impaired granulocyte chemotaxis & phagocytosis, macrophage dysfunction, reduced antibody production. With lower tissue O₂ tension, abnormal collagen deposition, and poor wound healing, this raises <strong>infection susceptibility</strong>.', ar: '<strong>مناعي:</strong> حتى انخفاض الحرارة المركزية الخفيف يُحدث خللاً مناعياً — ضعف انجذاب وبلعمة المحبّبات، خلل البلاعم، تراجع إنتاج الأضداد. ومع انخفاض توتّر O₂ النسيجي، وترسّب الكولاجين الشاذ، ورداءة التئام الجرح، ترتفعُ <strong>القابليةُ للإنتان</strong>.' },
              { en: '<strong>Coagulation:</strong> hypothermia induces coagulopathy by weakening hemostatic-enzyme function and causing platelet sequestration → increased bleeding risk.', ar: '<strong>تخثّري:</strong> يُحدث انخفاض الحرارة اعتلال تخثّر بإضعاف وظيفة أنزيمات الإرقاء واحتجاز الصفيحات → زيادة خطر النزف.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'success', hy: '★ الوقاية والمراقبة',
          html: {
            en: `At-risk patients should be monitored frequently with <strong>continuous temperature monitoring</strong> and every effort made to maintain normothermia — anesthesia, cool rooms, and evaporative cooling during skin prep make most surgical patients vulnerable. Common warming measures: <strong>raise ambient room temperature, give warmed IV fluids, cover with blankets, and use forced-air warming devices.</strong>`,
            ar: `يُراقَب المرضى المعرّضون بتواتر مع <strong>مراقبة حرارية مستمرّة</strong> وبذل كل جهد للحفاظ على سواء الحرارة — فالتخدير وبرودة الغرف والتبريد التبخّري أثناء تحضير الجلد تجعل معظم المرضى عرضةً. وإجراءات التدفئة الشائعة: <strong>رفع حرارة الغرفة، إعطاء سوائل وريدية مُدفّأة، التغطية بالبطانيات، واستخدام أجهزة التدفئة بالهواء المدفوع.</strong>`
          }
        }
      ]
    },

    /* ===================== 5) الحمّى بعد العملية + إنتان القثطار ===================== */
    {
      id: 'fever',
      title: { en: 'Postoperative Fever & CRBSI', ar: 'الحمّى بعد العملية وإنتان مجرى الدم المرتبط بالقثطار' },
      intro: { en: 'Source: Sabiston 22e, Ch.26 — Postoperative Fever (Table 26.3) & catheter-related bloodstream infection.', ar: 'المصدر: Sabiston ط22، فصل 26 — الحمّى بعد العملية (جدول 26.3) وإنتان مجرى الدم المرتبط بالقثطار.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Fever = a rise above the normal core temperature. Postoperative fevers split into <strong>infectious</strong> and <strong>noninfectious (SIRS)</strong> causes. Most are transient bumps from systemic inflammatory stimuli — a normal response to injury (including surgery) — but fever can also be the first sign of life-threatening infection. <strong>Timing is the key clue:</strong> a fever in the <strong>first 48 hours</strong> is most likely from proinflammatory mediators driving a febrile inflammatory response (<strong>SIRS</strong>), whereas a fever at <strong>≥72 hours</strong> is more likely <strong>infection</strong>. Because either mechanism can cause a fever at any point, pinning down the exact cause can be clinically hard.`,
            ar: `الحمّى = ارتفاع فوق الحرارة المركزية الطبيعية. وتنقسم الحمّيات بعد العملية إلى أسباب <strong>إنتانية</strong> و<strong>غير إنتانية (SIRS)</strong>. ومعظمها ارتفاعات عابرة من محرّضات التهابية جهازية — استجابة طبيعية للأذية (بما فيها الجراحة) — لكن الحمّى قد تكون أول علامة على إنتان مهدِّد للحياة. و<strong>التوقيت هو المفتاح:</strong> حمّى في <strong>أول 48 ساعة</strong> أرجحها من وسائط مُحرِّضة للالتهاب تقود استجابة التهابية حموية (<strong>SIRS</strong>)، بينما حمّى عند <strong>≥72 ساعة</strong> أرجحها <strong>إنتان</strong>. ولأن أيّ آلية قد تُسبّب حمّى في أي وقت، فقد يصعب سريرياً تحديد السبب الدقيق.`
          }
        },
        {
          type: 'compare-grid', hy: '★★ أسباب الحمّى — إنتانية مقابل غير إنتانية (جدول 26.3)',
          cards: [
            { variant: 'malignant', title: { en: 'Infectious causes', ar: 'أسباب إنتانية' },
              blocks: [{ type: 'list', style: 'fancy', items: [
                { en: 'Wound/soft-tissue infection · pneumonia · tracheobronchitis · UTI · bacteremia · device-related infections · endocarditis', ar: 'إنتان جرح/نسيج رخو · ذات رئة · التهاب رغامى قصبي · إنتان بولي · تجرثم دم · إنتانات مرتبطة بالأجهزة · التهاب شغاف' },
                { en: 'Abscess · peritonitis · empyema · acalculous cholecystitis · pseudomembranous colitis · perineal infections', ar: 'خراج · التهاب صفاق · دبيلة · التهاب مرارة لاحصوي · التهاب قولون غشائي كاذب · إنتانات عجانية' },
                { en: 'Sinusitis · pharyngitis · parotitis · meningitis · osteomyelitis · decubitus ulcers · hepatitis · fungal sepsis · retained foreign body', ar: 'التهاب جيوب · بلعوم · نكفة · سحايا · نقي عظم · قرحات استلقاء · التهاب كبد · إنتان فطري · جسم أجنبي متروك' }
              ]}]
            },
            { variant: 'benign', title: { en: 'Noninfectious causes', ar: 'أسباب غير إنتانية' },
              blocks: [{ type: 'list', style: 'fancy', items: [
                { en: 'SIRS · atelectasis · drug reaction · transfusion reaction · allergic reaction · withdrawal syndromes', ar: 'SIRS · انخماص · ارتكاس دوائي · ارتكاس نقل دم · ارتكاس تحسّسي · متلازمات سحب' },
                { en: 'Pulmonary embolus · myocardial infarction · thrombophlebitis · dehydration · pancreatitis · acute hepatic necrosis', ar: 'صمّة رئوية · احتشاء عضلة قلبية · التهاب وريد خثري · تجفاف · التهاب بنكرياس · نخر كبدي حاد' },
                { en: 'Adrenal insufficiency · hyperthyroidism · pheochromocytoma · lymphoma/hepatoma · head injury · subarachnoid hemorrhage · retroperitoneal or solid-organ hematoma', ar: 'قصور كظر · فرط درق · ورم القواتم · لمفوما/ورم كبدي · رضّ رأس · نزف تحت العنكبوتية · ورم دموي خلف الصفاق أو في عضو صلب' }
              ]}]
            }
          ]
        },
        {
          type: 'info-box', variant: 'warning',
          html: {
            en: `In the postoperative period the most common <strong>infectious</strong> causes are <strong>wound infections, UTIs, and pneumonia</strong>. Prolonged IV access, bladder catheterization, and endotracheal intubation are ongoing infection risks.`,
            ar: `في فترة ما بعد العملية، أشيع الأسباب <strong>الإنتانية</strong> هي <strong>إنتانات الجرح والإنتانات البولية وذات الرئة</strong>. والوصول الوريدي المطوّل وقثطرة المثانة والتنبيب الرغامي مخاطر إنتان مستمرّة.`
          }
        },
        {
          type: 'card', highlight: true, hy: '★★ إنتان مجرى الدم المرتبط بالقثطار (CRBSI)',
          title: { en: 'Catheter-related bloodstream infection (CRBSI)', ar: 'إنتان مجرى الدم المرتبط بالقثطار (CRBSI)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'CRBSI is the <strong>most common cause of nosocomial bacteremia and septicemia</strong>; early diagnosis and treatment are vital to limit morbidity and mortality.', ar: 'CRBSI هو <strong>أشيع سبب لتجرثم الدم وتسمّم الدم المكتسَبين في المستشفى</strong>؛ والتشخيص والعلاج الباكران ضروريان للحدّ من المراضة والوفيات.' },
              { en: 'Route of contamination depends on duration: <strong>short-term (&lt;10 days)</strong> infections are <strong>extraluminal</strong>, from skin flora at the insertion site (preventable); <strong>long-term (&gt;10 days)</strong> infections are <strong>endoluminal</strong> and can propagate to sepsis with multiorgan failure.', ar: 'طريق التلوّث يعتمد على المدّة: إنتانات <strong>قصيرة الأمد (&lt;10 أيام)</strong> <strong>خارج اللمعة</strong>، من جراثيم جلد موضع الإدخال (يمكن الوقاية منها)؛ وإنتانات <strong>طويلة الأمد (&gt;10 أيام)</strong> <strong>داخل اللمعة</strong> وقد تتفاقم إلى إنتان مع فشل أعضاء متعدّد.' },
              { en: 'Common organisms: <strong>staphylococci (S. aureus and coagulase-negative), enterococci, aerobic gram-negative bacilli, and fungi (e.g., Candida albicans).</strong>', ar: 'الجراثيم الشائعة: <strong>المكوّرات العنقودية (المذهّبة وسالبة المخثّرة)، المكوّرات المعوية، العصيّات سالبة الغرام الهوائية، والفطريات (مثل المبيضّة البيضاء).</strong>' },
              { en: 'Diagnosis needs ≥1 positive blood culture from a peripheral vein, clinical infection signs (fever, chills, hypotension), and no other source for the BSI besides the catheter. Antibiotics are usually started empirically. Recurrent bacteremia despite parenteral therapy is driven by giving antibiotics <em>through</em> the retained catheter and by <strong>biofilm</strong> formation; severe sepsis and metastatic infection (e.g., infective endocarditis) prolong the course.', ar: 'يحتاج التشخيص زرع دم إيجابياً ≥1 من وريد محيطي، وعلامات إنتان سريرية (حمّى، قشعريرة، هبوط ضغط)، وغياب مصدر آخر للإنتان عدا القثطار. وتُبدأ الصادّات تجريبياً عادةً. وتجرثم الدم المتكرّر رغم العلاج الوريدي يقوده إعطاء الصادّات <em>عبر</em> القثطار المتبقّي وتشكّل <strong>الغشاء الحيوي (biofilm)</strong>؛ والإنتان الشديد والإنتان النقيلي (مثل التهاب الشغاف الإنتاني) يُطيلان المسار.' },
              { en: 'Catheters should be <strong>removed</strong> in any CRBSI with local/systemic inflammation or in immunocompromised patients.', ar: 'يجب <strong>نزع</strong> القثاطر في أي CRBSI مع التهاب موضعي/جهازي أو لدى منقوصي المناعة.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 6) المضاعفات التنفّسية ===================== */
    {
      id: 'resp',
      title: { en: 'Respiratory Complications', ar: 'المضاعفات التنفّسية' },
      intro: { en: 'Source: Sabiston 22e, Ch.26 — Respiratory (atelectasis, aspiration pneumonitis/pneumonia).', ar: 'المصدر: Sabiston ط22، فصل 26 — تنفّسية (انخماص، التهاب رئة استنشاقي/ذات رئة استنشاقية).' },
      blocks: [
        {
          type: 'card', hy: '★ اعتبارات عامة و ICOUGH',
          title: { en: 'General considerations & prevention (ICOUGH)', ar: 'اعتبارات عامة والوقاية (ICOUGH)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Surgery (especially thoracic & abdominal) and anesthesia <strong>decrease functional residual capacity (FRC)</strong>. Most tolerate this, but patients with underlying lung disease (COPD, emphysema, smokers) are prone to complications.', ar: 'الجراحة (خاصة الصدرية والبطنية) والتخدير <strong>تُنقص السعة المتبقية الوظيفية (FRC)</strong>. ومعظم المرضى يتحمّلون ذلك، لكن أصحاب الأمراض الرئوية الكامنة (COPD، نُفاخ، مدخّنون) عرضةٌ للمضاعفات.' },
              { en: 'Identify "high-risk" patients before surgery: preoperative pulmonary function testing, tobacco cessation, sleep studies, and optimization (preop BiPAP, bronchodilators) reduce risk.', ar: 'حدّد المرضى «مرتفعي الخطر» قبل الجراحة: اختبار وظائف الرئة قبل العملية، الإقلاع عن التبغ، دراسات النوم، والتحسين (BiPAP قبل العملية، موسّعات قصبات) تُقلّل الخطر.' },
              { en: 'The <strong>ICOUGH</strong> protocol cuts pulmonary complications: <strong>I</strong>ncentive spirometry, <strong>C</strong>oughing & deep breathing, <strong>O</strong>ral care (brushing/mouthwash), <strong>U</strong>nderstanding (patient/staff education), <strong>G</strong>etting out of bed ≥3×/day, <strong>H</strong>ead-of-bed elevation. Multimodal pain control and judicious regional analgesia (e.g., thoracic epidurals) also help.', ar: 'بروتوكول <strong>ICOUGH</strong> يقلّل المضاعفات الرئوية: مقياس التنفّس التحفيزي، السعال والتنفّس العميق، العناية الفموية (تفريش/غسول)، الفهم (تثقيف المريض/الكادر)، النهوض من السرير ≥3 مرّات/يوم، رفع رأس السرير. وضبط الألم متعدّد الأنماط والتسكين الناحي الحصيف (مثل فوق الجافية الصدري) يساعدان أيضاً.' }
            ]}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ الانخماص — أشيع مضاعفة تنفّسية',
          title: { en: 'Atelectasis', ar: 'الانخماص' },
          blocks: [
            { type: 'paragraph', html: {
              en: `Partial/complete alveolar collapse — the <strong>most common postoperative respiratory complication</strong> and the <strong>most common cause of early postoperative fever</strong>. Predisposers: general anesthesia and upper-abdominal/thoracic surgery (altering diaphragm function for days); mechanisms include <strong>decreased lung compliance (reduced FRC)</strong> plus accumulated endobronchial secretions → <strong>V/Q mismatch and shunt</strong> that tracks with the degree of collapse. Anesthesia, cigarettes, morbid obesity, and preexisting lung disease impair mucociliary clearance and cough.`,
              ar: `انخماص سنخي جزئي/كامل — <strong>أشيع مضاعفة تنفّسية بعد العملية</strong> و<strong>أشيع سبب للحمّى الباكرة بعد العملية</strong>. عوامل التهيّؤ: التخدير العام وجراحة البطن العلوي/الصدر (تُبدّل وظيفة الحجاب أياماً)؛ والآليات تشمل <strong>نقص مطاوعة الرئة (انخفاض FRC)</strong> مع تراكم المفرزات داخل القصبات → <strong>عدم تطابق التهوية/التروية وتحويلة</strong> يوازي درجة الانخماص. والتخدير والسجائر والبدانة المرضية والمرض الرئوي السابق تُضعف التصفية المخاطية الهدبية والسعال.`
            }},
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Presentation:</strong> may cause early fever; tachypnea; decreased O₂ saturation ± accessory-muscle use. Exam: breath sounds absent/reduced or "bronchial." CXR may show loss of a hemidiaphragm, air bronchograms, or reduced lung volume with tracheal deviation toward the collapsed side (severe).', ar: '<strong>التظاهر:</strong> قد يُسبّب حمّى باكرة؛ تسرّع تنفّس؛ انخفاض إشباع O₂ ± استخدام العضلات الإضافية. الفحص: أصوات تنفّس غائبة/منخفضة أو «قصبية». وصورة الصدر قد تُظهر فقد نصف الحجاب الأيسر، أو قصبات هوائية، أو نقص حجم الرئة مع انحراف الرغامى نحو الجهة المنخمصة (في الشديد).' },
              { en: '<strong>Reverse it in the first 24–48 h:</strong> early mobilization, deep breathing (five sequential breaths held 5–6 s), incentive spirometry, coughing, chest physiotherapy, bronchodilators, hydration, and tracheal suctioning. Optimal pain control = multimodal (acetaminophen + NSAIDs + opioids as needed) or regional blocks.', ar: '<strong>عالِجه في أول 24–48 ساعة:</strong> تحريك باكر، تنفّس عميق (خمسة أنفاس متتالية تُحبَس 5–6 ثوانٍ)، مقياس تنفّس تحفيزي، سعال، علاج فيزيائي صدري، موسّعات قصبات، إماهة، ومصّ رغامي. وأفضل ضبط للألم = متعدّد الأنماط (باراسيتامول + مضادات التهاب لاستيرويدية + أفيونات عند الحاجة) أو حصارات ناحية.' }
            ]}
          ]
        },
        {
          type: 'compare-grid', hy: '★★ التهاب الرئة الاستنشاقي مقابل ذات الرئة الاستنشاقية',
          cards: [
            { variant: 'benign', title: { en: 'Aspiration pneumonitis (Mendelson)', ar: 'التهاب الرئة الاستنشاقي (Mendelson)' },
              blocks: [{ type: 'paragraph', html: {
                en: `Acute inflammatory lung injury from aspirating usually-<strong>sterile, acidic gastric contents</strong> (critical <strong>pH 2.5</strong>). Managed <strong>supportively</strong> — no antibiotics needed in most cases (aspirate is sterile). Often <strong>rapid onset, self-limiting</strong>; most radiographic changes clear within 48 h. Early parenchymal changes (airspace edema, hemorrhage, hyaline membrane) resemble ARDS, from neutrophil activation and cytokine release. The pathogenesis and outcome of gastric aspiration hinge on <strong>three factors: the nature of the aspirated matter, the volume and pH of the gastric acid, and the patient's immunologic status</strong> — the more acidic (pH &lt;2.5) and voluminous (&gt;20 mL) the aspirate, the worse the damage.`,
                ar: `أذية رئوية التهابية حادة من استنشاق <strong>محتوى معدي عقيم حمضي</strong> عادةً (الـ<strong>pH الحرج 2.5</strong>). يُدبَّر <strong>داعماً</strong> — لا حاجة لصادّات في معظم الحالات (المستنشَق عقيم). وغالباً <strong>بدء سريع، محدّد ذاتياً</strong>؛ ومعظم التغيّرات الشعاعية تزول خلال 48 ساعة. والتغيّرات المتنية الباكرة (وذمة، نزف، غشاء هياليني) تشبه ARDS، من تفعيل العَدِلات وتحرّر السيتوكينات. ويتوقّف إمراض الاستنشاق المعدي ونتيجته على <strong>ثلاثة عوامل: طبيعة المادة المستنشَقة، وحجم حمض المعدة ودرجة حموضته (pH)، والحالة المناعية للمريض</strong> — وكلّما زادت حموضة (pH &lt;2.5) وكمية (&gt;20 مل) المستنشَق، اشتدّ الضرر.`
              }}]
            },
            { variant: 'malignant', title: { en: 'Aspiration pneumonia', ar: 'ذات الرئة الاستنشاقية' },
              blocks: [{ type: 'paragraph', html: {
                en: `An infectious complication (often of enteral nutrition) — from contamination of the aspirate or aspirating colonized oropharyngeal secretions. <strong>Requires antibiotics.</strong> Older patients are at higher risk (pharyngeal dysmotility, reflux, poor oral hygiene). Common organisms: <strong>E. coli, Klebsiella, Staphylococcus, Pseudomonas, Bacteroides.</strong> Empiric agents (fluoroquinolones, piperacillin/tazobactam, or ceftriaxone) are advised in small-bowel obstruction/ileus and for pneumonitis that fails to resolve within 48 h.`,
                ar: `مضاعفة إنتانية (غالباً للتغذية المعوية) — من تلوّث المستنشَق أو استنشاق مفرزات بلعومية مُستعمَرة. <strong>تحتاج صادّات.</strong> والمسنّون أكثر عرضةً (خلل حركة بلعومية، جزر، رداءة نظافة فموية). الجراثيم الشائعة: <strong>الإشريكية القولونية، الكلبسيلة، العنقودية، الزائفة، العصوانيات.</strong> وتُنصح أدوية تجريبية (فلوروكينولونات، بيبيراسيلين/تازوباكتام، أو سيفترياكسون) في انسداد الأمعاء الدقيقة/العلّوص ولالتهاب الرئة الذي لا يزول خلال 48 ساعة.`
              }}]
            }
          ]
        },
        {
          type: 'info-box', variant: 'warning', hy: '★ ناهضات GLP-1 والاستنشاق',
          html: {
            en: `<strong>Risk factors for aspiration:</strong> emergency surgery, chronic debilitating disease, oropharyngeal/airway instrumentation, small-bowel obstruction, autonomic neuropathy with delayed gastric emptying (DGE), impaired consciousness (anesthesia, seizure, trauma, alcohol, overdose, stroke), and DGE-causing drugs — notably <strong>GLP-1 receptor agonists</strong>. The ASA fasting task force advises holding <strong>daily GLP-1 agonists the day before</strong> and <strong>weekly agonists the week before</strong> surgery; if not held, treat the patient with <strong>"full-stomach" precautions</strong>. Earliest, most reliable sign of aspiration = <strong>hypoxia</strong>; clinical/radiographic changes appear over 24–36 h. Beyond hypoxia, the usual bedside picture of gastric aspiration includes <strong>fever, cough, rales (crackles), wheezing, and diminished breath sounds</strong> on auscultation, with new <strong>infiltrates on chest radiograph</strong>. Prevent by reducing gastric volume, minimizing regurgitation, protecting the airway: NPO ≥2 h before sedation/anesthesia, delay extubation until awake with protective reflexes, gastric decompression, and rapid-sequence induction with cricoid pressure (not 100% effective). Prophylactic H2 blockers/PPIs favorably reduce gastric pH in high-risk patients but are not fully reliable. Treatment when aspiration occurs: supportive O₂, airway suctioning, gastric decompression, bronchoscopy for particulate retrieval, and mechanical ventilation with PEEP in severe cases.`,
            ar: `<strong>عوامل خطر الاستنشاق:</strong> جراحة إسعافية، مرض موهن مزمن، تجهيز بلعومي/هوائي، انسداد أمعاء دقيقة، اعتلال عصبي ذاتي مع تأخّر إفراغ معدي (DGE)، اضطراب وعي (تخدير، اختلاج، رضّ، كحول، جرعة زائدة، سكتة)، وأدوية تُحدث DGE — أبرزها <strong>ناهضات مستقبل GLP-1</strong>. وتنصح فرقة ASA للصيام بإيقاف <strong>ناهضات GLP-1 اليومية قبل العملية بيوم</strong> و<strong>الأسبوعية بأسبوع</strong>؛ وإن لم تُوقَف فعامِل المريض بـ<strong>احتياطات «المعدة الممتلئة»</strong>. وأبكر وأوثق علامة للاستنشاق = <strong>نقص الأكسجة</strong>؛ والتغيّرات السريرية/الشعاعية تظهر خلال 24–36 ساعة. وإلى جانب نقص الأكسجة، تشمل الصورة السريرية المعتادة للاستنشاق المعدي عند الفحص <strong>الحمّى والسعال والخراخر (rales) والوزيز (wheezing) ونقص أصوات التنفّس</strong>، مع ظهور <strong>ارتشاحات جديدة على صورة الصدر</strong>. والوقاية بتقليل حجم المعدة، تقليل القلس، وحماية الطريق الهوائي: صيام ≥2 ساعة قبل التركين/التخدير، تأخير نزع الأنبوب حتى الاستيقاظ مع منعكسات واقية، تخفيف ضغط المعدة، وتحريض متسلسل سريع مع ضغط حلقي (ليس فعّالاً 100%). والوقاية بحاصرات H2/PPIs تُنقص pH المعدة لدى مرتفعي الخطر لكنها غير موثوقة تماماً. والعلاج عند حدوث الاستنشاق: O₂ داعم، مصّ الطريق الهوائي، تخفيف ضغط المعدة، تنظير قصبي لاستخراج الجسيمات، وتهوية آلية مع PEEP في الحالات الشديدة.`
          }
        }
      ]
    },

    /* ===================== 7) الخثار الوريدي (DVT/PE) ===================== */
    {
      id: 'vte',
      title: { en: 'Venous Thromboembolism (DVT & PE)', ar: 'الانصمام الخثاري الوريدي (الخثار العميق والصمّة الرئوية)' },
      intro: { en: 'Source: Sabiston 22e, Ch.26 — Venous Thromboembolism.', ar: 'المصدر: Sabiston ط22، فصل 26 — الانصمام الخثاري الوريدي.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `VTE = <strong>deep vein thrombosis (DVT)</strong> + <strong>pulmonary embolism (PE)</strong>. A DVT is a clot in the deep veins of the upper or lower limbs; fresh thrombi are loosely attached and can break off and embolize through the venous system into the pulmonary vasculature. These emboli get coated with fibrin and platelets, mechanically obstructing pulmonary flow → <strong>pulmonary hypertension and acute right-ventricular strain</strong>. VTE raises postoperative morbidity/mortality but is far less dangerous when caught early and treated. Risk follows <strong>Virchow's triad</strong>.`,
            ar: `VTE = <strong>خثار وريدي عميق (DVT)</strong> + <strong>صمّة رئوية (PE)</strong>. والـDVT خثرة في الأوردة العميقة للطرفين العلويين أو السفليين؛ والخثرات الحديثة مرتبطة بضعف وقد تنفصل وتنصمّ عبر الجملة الوريدية إلى الأوعية الرئوية. وتُكسى هذه الصمّات بالفيبرين والصفيحات فتسدّ الجريان الرئوي ميكانيكياً → <strong>فرط توتّر رئوي وإجهاد بطين أيمن حاد</strong>. ويرفع VTE المراضة/الوفيات بعد العملية لكنه أقل خطراً بكثير حين يُكتشَف باكراً ويُعالَج. ويتبع الخطر <strong>ثالوث Virchow</strong>.`
          }
        },
        {
          type: 'table', hy: '★ عوامل خطر VTE (ثالوث Virchow)',
          caption: { en: 'Conditions raising clot risk', ar: 'الحالات الرافعة لخطر الخثار' },
          headers: [ { en: 'Group', ar: 'المجموعة' }, { en: 'Risk factors', ar: 'عوامل الخطر' } ],
          rows: [
            [ { en: 'Patient/host', ar: 'المريض/المضيف' }, { en: 'Increased age · obesity · frailty · malignancy · nephrotic syndrome · varicose veins · inflammatory bowel disease · inherited hypercoagulable states · prior VTE', ar: 'تقدّم العمر · بدانة · هشاشة · خباثة · متلازمة كلائية · دوالٍ · داء أمعاء التهابي · حالات فرط تخثّر موروثة · سابقة VTE' } ],
            [ { en: 'Situational', ar: 'ظرفي' }, { en: 'Long-distance travel (&gt;4 h) · prolonged immobilization · trauma · pregnancy · contraceptive use · indwelling venous catheters', ar: 'سفر طويل (&gt;4 سا) · شلل حركي مطوّل · رضّ · حمل · استعمال موانع حمل · قثاطر وريدية مُقامة' } ]
          ]
        },
        {
          type: 'card', hy: '★ التظاهر والتشخيص',
          title: { en: 'Presentation & diagnosis', ar: 'التظاهر والتشخيص' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>DVT:</strong> may be asymptomatic if small/nonobstructing; many have unilateral or bilateral limb swelling, warmth, and localized tenderness.', ar: '<strong>DVT:</strong> قد يكون لا عرضياً إن كان صغيراً/غير ساد؛ وكثير من المرضى لديهم تورّم طرف أحادي أو ثنائي، حرارة، وإيلام موضعي.' },
              { en: '<strong>PE:</strong> most common symptom is dyspnea/shortness of breath; variability depends on clot size/location and underlying cardiopulmonary function. <strong>Massive PE</strong> → severe hypotension, unconsciousness, and/or cardiac arrest. Other features: anxiety, cough, pleuritic or dull chest pain, hemoptysis, syncope; exam may show tachycardia, low-grade fever, loud P2, or poor perfusion.', ar: '<strong>PE:</strong> أشيع عرض ضيق النفس؛ ويعتمد التباين على حجم/موقع الخثرة والوظيفة القلبية الرئوية الكامنة. و<strong>الصمّة الكتلية</strong> → هبوط ضغط شديد، فقد وعي، و/أو سكتة قلبية. وملامح أخرى: قلق، سعال، ألم صدري جنبي أو كليل، نفث دم، غشي؛ وقد يُظهر الفحص تسرّع قلب، حمّى خفيفة، P2 عالياً، أو رداءة تروية.' },
              { en: '<strong>Pretest scoring:</strong> the <strong>Wells criteria</strong> sort patients into "likely"/"unlikely". <strong>D-dimer</strong> (a fibrin breakdown product) rises in VTE but is nonspecific and <strong>not useful after recent surgery or trauma</strong>. These are sensitive screens but not specific — never diagnose VTE on them alone; <strong>confirm with imaging</strong>.', ar: '<strong>تسجيل قبل الاختبار:</strong> <strong>معايير Wells</strong> تصنّف المرضى إلى «مرجّح»/«غير مرجّح». و<strong>الد-دايمر</strong> (ناتج تحلّل الفيبرين) يرتفع في VTE لكنه غير نوعي و<strong>غير مفيد بعد جراحة أو رضّ حديثين</strong>. وهذه أدوات مسح حسّاسة لكن غير نوعية — لا تشخّص VTE بها وحدها؛ <strong>أكّد بالتصوير</strong>.' },
              { en: '<strong>Imaging:</strong> venous duplex ultrasonography is the test of choice for DVT (vein incompressibility, visible thrombus with enlargement, abnormal spectral/color Doppler). <strong>CT pulmonary angiography</strong> is the procedure of choice for PE.', ar: '<strong>التصوير:</strong> تخطيط الصدى المزدوج الوريدي هو الاختيار للـDVT (عدم انضغاط الوريد، خثرة مرئية مع تضخّم، دوبلر طيفي/لوني شاذ). و<strong>تصوير الأوعية الرئوية بالطبقي المحوري</strong> هو الاختيار للـPE.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'success', hy: '★★ الوقاية من VTE',
          html: {
            en: `Risk-stratify surgical patients for prophylaxis. Pharmacologic prophylaxis is generally "low risk" for bleeding, but assess the risk-benefit carefully in <strong>high-bleeding-risk</strong> situations: active GI bleeding, intracranial hemorrhage, liver disease, bleeding disorder, thrombocytopenia, recent head trauma, or spinal injury/surgery. <strong>Modalities — pharmacologic:</strong> low-molecular-weight heparin (LMWH), unfractionated heparin (UFH), fondaparinux; <strong>mechanical:</strong> intermittent pneumatic compression, foot pumps, graduated compression stockings. Choose based on the individual's VTE and bleeding risk.`,
            ar: `صنّف المرضى الجراحيين حسب الخطر للوقاية. والوقاية الدوائية عموماً «منخفضة الخطر» للنزف، لكن قيّم الموازنة بعناية في حالات <strong>ارتفاع خطر النزف</strong>: نزف هضمي فعّال، نزف داخل القحف، مرض كبدي، اضطراب نزف، نقص صفيحات، رضّ رأس حديث، أو إصابة/جراحة شوكية. <strong>الأنماط — دوائية:</strong> هيبارين منخفض الوزن الجزيئي (LMWH)، هيبارين غير مجزّأ (UFH)، فوندابارينوكس؛ <strong>ميكانيكية:</strong> ضغط هوائي متقطّع، مضخّات قدم، جوارب ضاغطة متدرّجة. واختَر بحسب خطر VTE والنزف لدى الفرد.`
          }
        },
        {
          type: 'card', highlight: true, hy: '★★ تدبير الصمّة الرئوية حسب الخطورة',
          title: { en: 'Managing suspected PE by severity', ar: 'تدبير الصمّة الرئوية المشتبهة حسب الشدّة' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>High mortality risk:</strong> hypotension, RV failure on echo/CT, elevated cardiac biomarkers, and PE Severity Index class III+. First priority = maintain hemodynamics & ventilation; be ready for cardiac life support. May need intubation, mechanical ventilation, and vasopressors. <strong>Give IV fluids cautiously</strong> — extra volume worsens right-heart failure. Care in the ICU; start parenteral anticoagulation immediately unless strongly contraindicated; <strong>norepinephrine (Levophed) is the vasopressor of choice</strong>.', ar: '<strong>خطر وفاة مرتفع:</strong> هبوط ضغط، فشل بطين أيمن بالإيكو/الطبقي، ارتفاع واسمات قلبية، ومشعر شدّة PE صنف III+. الأولوية الأولى = حفظ الديناميكا والتهوية؛ والاستعداد للإنعاش القلبي. وقد يحتاج تنبيباً وتهوية آلية ورافعات ضغط. و<strong>أعطِ السوائل الوريدية بحذر</strong> — فالحجم الزائد يُفاقم فشل القلب الأيمن. والرعاية في العناية المشدّدة؛ وابدأ مميّع الدم الوريدي فوراً ما لم يُمنَع بقوّة؛ و<strong>النورإبينفرين (Levophed) هو رافع الضغط المختار</strong>.' },
              { en: 'For obstructing PE with severe pulmonary hypertension/RV failure consider: <strong>fibrinolytics</strong> (streptokinase, urokinase, rTPA), <strong>catheter-directed therapy</strong>, or <strong>surgical embolectomy</strong>. <strong>ECMO</strong> gives hemodynamic + oxygenation support and is considered in potentially reversible patients to stabilize before embolectomy.', ar: 'وللصمّة السادّة مع فرط توتّر رئوي شديد/فشل بطين أيمن، فكّر بـ<strong>حالّات الفيبرين</strong> (ستربتوكيناز، يوروكيناز، rTPA)، أو <strong>العلاج الموجّه بالقثطار</strong>، أو <strong>استئصال الصمّة جراحياً</strong>. و<strong>ECMO</strong> يُوفّر دعماً ديناميكياً وأكسجة ويُنظَر فيه للمرضى القابلين للانعكاس لتثبيتهم قبل استئصال الصمّة.' },
              { en: '<strong>Most PEs are less severe and stable:</strong> manage like DVT with therapeutic anticoagulation, transitioning to long-term anticoagulants for usually <strong>6 months</strong>. Routine fibrinolytics outweigh benefit in most and should be reserved for hemodynamically unstable patients deteriorating despite anticoagulation and aggressive support.', ar: '<strong>معظم الصمّات أخفّ ومستقرّة:</strong> دبّرها كالـDVT بمميّع علاجي، مع الانتقال إلى مميّعات طويلة الأمد عادةً <strong>6 أشهر</strong>. والاستعمال الروتيني لحالّات الفيبرين تفوق مضارّه منافعه في معظم المرضى، ويُحجَز للمرضى غير المستقرّين ديناميكياً المتدهورين رغم التمييع والدعم المكثّف.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 8) المضاعفات القلبية ===================== */
    {
      id: 'cardiac',
      title: { en: 'Cardiac Complications', ar: 'المضاعفات القلبية' },
      intro: { en: 'Source: Sabiston 22e, Ch.26 — Perioperative MI (Box 26.2) & postoperative arrhythmias.', ar: 'المصدر: Sabiston ط22، فصل 26 — احتشاء حول العملية (Box 26.2) واضطرابات النظم بعد العملية.' },
      blocks: [
        {
          type: 'card', highlight: true, hy: '★★ الإقفار/الاحتشاء حول العملية (PMI)',
          title: { en: 'Perioperative myocardial ischemia/infarction (PMI)', ar: 'الإقفار/الاحتشاء العضلي القلبي حول العملية (PMI)' },
          blocks: [
            { type: 'paragraph', html: {
              en: `An important, potentially severe complication of noncardiac surgery. Classically, acute MI is diagnosed by raised cardiac enzymes <em>plus</em> ischemic symptoms, ECG changes, or imaging — but <strong>65% of PMI patients have NO ischemic symptoms</strong> (POISE trial), so most are <strong>silent/atypical</strong>, and cardiac biomarkers may be the only abnormality. Most PMI occurs <strong>within 48 hours</strong> of surgery.`,
              ar: `مضاعفة مهمّة وقد تكون شديدة للجراحة غير القلبية. وكلاسيكياً يُشخَّص الاحتشاء الحاد بارتفاع الأنزيمات القلبية <em>مع</em> أعراض إقفارية أو تغيّرات تخطيطية أو تصوير — لكن <strong>65% من مرضى PMI بلا أعراض إقفارية</strong> (تجربة POISE)، فمعظمها <strong>صامت/لانمطي</strong>، وقد تكون الواسمات القلبية الشذوذ الوحيد. ويحدث معظم PMI <strong>خلال 48 ساعة</strong> من الجراحة.`
            }},
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Two mechanisms:</strong> (type I) classic plaque rupture & coronary thrombosis occluding supply; (type II) <strong>oxygen supply-demand imbalance</strong> perioperatively. Surgical stress activates the sympathetic system → ↑catecholamines → coronary vasoconstriction and ↑myocardial O₂ demand; inflammation, hypercoagulability, platelet activation, tachycardia, and hypertension stress coronary vessels and can rupture pre-existing plaque. Imbalance triggers: hypoxia, hypothermia, hypotension, hypertension, tachycardia, bleeding, anemia.', ar: '<strong>آليتان:</strong> (النمط I) تمزّق لويحة كلاسيكي وخثار إكليلي يسدّ الإمداد؛ (النمط II) <strong>اختلال توازن العرض والطلب للأكسجين</strong> حول العملية. والإجهاد الجراحي يُفعّل الودّي → ↑كاتيكولامينات → تضيّق إكليلي و↑طلب O₂؛ والالتهاب وفرط التخثّر وتفعيل الصفيحات وتسرّع القلب وارتفاع الضغط تُجهد الأوعية الإكليلية وقد تُمزّق لويحة سابقة. ومُحرّضات الاختلال: نقص أكسجة، انخفاض حرارة، هبوط/ارتفاع ضغط، تسرّع قلب، نزف، فقر دم.' },
              { en: '<strong>Who is at risk (patient-level profile):</strong> the cardiac-complication risk concentrates in patients with underlying <strong>coronary artery disease</strong>, a <strong>recent MI or coronary stent</strong>, a <strong>recent stroke</strong>, <strong>peripheral arterial disease</strong>, <strong>diabetes</strong>, <strong>hyperlipidemia</strong>, current <strong>smoking</strong>, a <strong>family history</strong> of heart disease, and <strong>hypertension</strong>. Screen for these preoperatively to flag candidates for closer monitoring.', ar: '<strong>مَن المعرّض (الملف الفردي للمريض):</strong> يتركّز خطر المضاعفات القلبية لدى المرضى ذوي <strong>الداء الإكليلي</strong> الكامن، أو <strong>احتشاء/دعامة إكليلية حديثة</strong>، أو <strong>سكتة حديثة</strong>، أو <strong>داء شرياني محيطي</strong>، أو <strong>سكري</strong>، أو <strong>فرط شحوم الدم</strong>، أو <strong>تدخين</strong> حالي، أو <strong>قصة عائلية</strong> لداء قلبي، أو <strong>فرط ضغط</strong>. وافحص هذه قبل العملية لتمييز المرشّحين لمراقبة أوثق.' },
              { en: '<strong>Symptomatic presentation:</strong> substernal chest pain/pressure radiating to the left shoulder/neck; arrhythmia, tachycardia, sweating, dyspnea, signs of heart failure, hypoxia, acidosis, cardiogenic shock, cardiac arrest. Measure cardiac biomarkers and obtain an ECG; changes range from ST elevation, ST depression, T-wave inversion, to Q waves.', ar: '<strong>التظاهر العرضي:</strong> ألم/ضغط خلف القص ينتشر للكتف/العنق الأيسر؛ اضطراب نظم، تسرّع قلب، تعرّق، ضيق نفس، علامات قصور قلب، نقص أكسجة، حُماض، صدمة قلبية، سكتة. وقِس الواسمات القلبية وخُذ تخطيطاً؛ والتغيّرات تتراوح من ارتفاع ST، انخفاض ST، انقلاب T، إلى موجات Q.' },
              { en: 'Once myocardium is damaged, <strong>median time from PMI to death ≈ 12 days</strong>. Treat by type: <strong>type I</strong> → aggressive aspirin (watch bleeding) + statin, consider angiography, secondary prevention with β-blockers and ACE inhibitors; <strong>type II</strong> → optimize hemodynamics and oxygenation, possible angiography on follow-up. Severe MI can cause <strong>cardiogenic shock or arrest</strong>, free rupture of cardiac wall/septum, acute mitral regurgitation from chordae rupture, and complete heart block — mortality in this group is up to <strong>70%</strong>.', ar: 'وحالما يتأذّى العضل، <strong>الوسيط من PMI للوفاة ≈ 12 يوماً</strong>. عالِج حسب النمط: <strong>النمط I</strong> → أسبرين مكثّف (راقب النزف) + ستاتين، فكّر بتصوير الأوعية، ووقاية ثانوية بحاصرات بيتا ومثبّطات ACE؛ <strong>النمط II</strong> → حسّن الديناميكا والأكسجة، وتصوير أوعية محتمل في المتابعة. والاحتشاء الشديد قد يُسبّب <strong>صدمة قلبية أو سكتة</strong>، تمزّق جدار/حاجز القلب، قلس تاجي حاد من تمزّق الأوتار، وإحصار قلبي تام — والوفيات في هذه الفئة تصل <strong>70%</strong>.' }
            ]}
          ]
        },
        {
          type: 'info-box', hy: '★ مشعر الخطر القلبي المنقّح (RCRI) — Box 26.2',
          html: {
            en: `<strong>Cardiac risk stratification — Revised Cardiac Risk Index (RCRI):</strong> patients with <strong>≥2 risk factors</strong> are elevated risk. The six independent predictors: <strong>(1) high-risk surgery</strong> (intraperitoneal, intrathoracic, suprainguinal vascular); <strong>(2)</strong> history of ischemic heart disease; <strong>(3)</strong> history of congestive heart failure; <strong>(4)</strong> history of cerebrovascular disease; <strong>(5)</strong> insulin therapy for diabetes; <strong>(6)</strong> preoperative serum creatinine &gt;2 mg/dL. Get an ECG within 3 months before surgery; assess LV function if there is unexplained dyspnea or a change in functional class.`,
            ar: `<strong>تصنيف الخطر القلبي — مشعر الخطر القلبي المنقّح (RCRI):</strong> المرضى ذوو <strong>≥2 عامل خطر</strong> مرتفعو الخطر. والمنبئات الستّة المستقلّة: <strong>(1) جراحة مرتفعة الخطر</strong> (داخل الصفاق، داخل الصدر، وعائية فوق الأربية)؛ <strong>(2)</strong> سابقة داء قلبي إقفاري؛ <strong>(3)</strong> سابقة قصور قلب احتقاني؛ <strong>(4)</strong> سابقة داء وعائي دماغي؛ <strong>(5)</strong> علاج بالإنسولين للسكري؛ <strong>(6)</strong> كرياتينين مصل قبل العملية &gt;2 ملغ/دل. وخُذ تخطيطاً خلال 3 أشهر قبل الجراحة؛ وقيّم وظيفة البطين الأيسر إن وُجد ضيق نفس غير مفسّر أو تغيّر في الصنف الوظيفي.`
          }
        },
        {
          type: 'card', hy: '★ الأدوية حول العملية والـDAPT',
          title: { en: 'Perioperative medications & DAPT timing', ar: 'الأدوية حول العملية وتوقيت العلاج المضادّ للصفيحات الثنائي' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Perioperative <strong>β-blockers reduce MI risk</strong>: continue them in patients already taking them; consider starting them several days before surgery in high-risk patients (<strong>RCRI ≥3</strong>). Continue <strong>aspirin and statins</strong> perioperatively in coronary-disease patients. Correct anemia to optimize O₂ delivery.', ar: '<strong>حاصرات بيتا حول العملية تُقلّل خطر الاحتشاء</strong>: تابعها لمن يتناولها أصلاً؛ وفكّر ببدئها قبل الجراحة بأيام لدى مرتفعي الخطر (<strong>RCRI ≥3</strong>). وتابِع <strong>الأسبرين والستاتينات</strong> حول العملية في مرضى الداء الإكليلي. وصحّح فقر الدم لتحسين إيصال O₂.' },
              { en: 'After PCI ± stents, patients take <strong>dual antiplatelet therapy (DAPT)</strong> (aspirin + a P2Y12 inhibitor). <strong>Thrombotic risk is low after: 4 weeks (balloon angioplasty), 6 months (bare-metal stents), 1 year (drug-eluting stents).</strong> Postpone elective surgery during high-thrombotic-risk windows; perioperative DAPT decisions must weigh thrombosis vs hemorrhage (use guidelines + surgeon judgment).', ar: 'بعد PCI ± الدعامات، يأخذ المرضى <strong>علاجاً مضادّاً للصفيحات ثنائياً (DAPT)</strong> (أسبرين + مثبّط P2Y12). و<strong>الخطر الخثاري منخفض بعد: 4 أسابيع (رأب بالبالون)، 6 أشهر (دعامات معدنية عارية)، سنة (دعامات مُطلِقة للدواء).</strong> وأجّل الجراحة الاختيارية خلال نوافذ الخطر الخثاري المرتفع؛ وقرارات DAPT حول العملية يجب أن توازن الخثار مقابل النزف (إرشادات + حكم الجرّاح).' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★★ اضطرابات النظم بعد العملية',
          title: { en: 'Postoperative arrhythmias', ar: 'اضطرابات النظم بعد العملية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Arise from direct cardiac disturbance or underlying structural disease (valvular, ischemia, scarring), or from surgical stress/anesthesia. Patients with postop arrhythmias have longer stays and higher mortality. <strong>Risk factors:</strong> increasing age, male sex, prior arrhythmia, valvular disease, hypertension, prior stroke, chronic lung disease, obesity. <strong>Triggers:</strong> acid-base/electrolyte abnormalities, pain, PMI, heart failure, hypoxia, infection/bacteremia/sepsis, medications — and <strong>β-blocker withdrawal</strong> (catecholamine surge).', ar: 'تنشأ من اضطراب قلبي مباشر أو مرض بنيوي كامن (صمّامي، إقفار، تندّب)، أو من إجهاد جراحي/تخدير. ومرضى اضطراب النظم بعد العملية لديهم إقامات أطول ووفيات أعلى. <strong>عوامل الخطر:</strong> تقدّم العمر، ذكورة، سابقة لانظمية، داء صمّامي، فرط ضغط، سابقة سكتة، داء رئوي مزمن، بدانة. <strong>المُحرّضات:</strong> شذوذ حمضي-قلوي/شاردي، ألم، PMI، قصور قلب، نقص أكسجة، إنتان/تجرثم دم/إنتان، أدوية — و<strong>سحب حاصرات بيتا</strong> (طفرة كاتيكولامينات).' },
              { en: 'Most postop dysrhythmias are <strong>transient with no hemodynamic compromise</strong> (nothing felt, or palpitations). If persistent/severe → low-output signs: chest pain, pulmonary edema, confusion, desaturation, hypotension, low urine output, even arrest. Tachydysrhythmias shorten diastole and coronary flow → may trigger ischemia. Work up with <strong>12-lead ECG</strong> and hemodynamic monitoring. The two most common are <strong>atrial fibrillation and atrial flutter</strong>, usually within <strong>3 days</strong> of surgery.', ar: 'معظم اضطرابات النظم بعد العملية <strong>عابرة بلا اضطراب ديناميكي</strong> (لا شيء، أو خفقان). وإن استمرّت/اشتدّت → علامات نتاج منخفض: ألم صدري، وذمة رئة، تخليط، نقص إشباع، هبوط ضغط، قلّة بول، حتى سكتة. وتسرّعات النظم تُقصّر الانبساط والجريان الإكليلي → قد تُحرّض إقفاراً. وافحص بـ<strong>تخطيط 12 مسرى</strong> ومراقبة ديناميكية. وأشيعها <strong>الرجفان الأذيني والرفرفة الأذينية</strong>، عادةً خلال <strong>3 أيام</strong> من الجراحة.' },
              { en: '<strong>Atrial fibrillation Tx (like new-onset):</strong> if hemodynamically stable → rate control with β-blockers, calcium-channel blockers, or digoxin. Chemical cardioversion may be considered to cut thromboembolism risk if onset &lt;48 h; if ≥48 h or unknown, anticoagulate (clot risk rises with time). The <strong>CHA₂DS₂-VASc</strong> score guides anticoagulation — routine if <strong>≥2</strong>. Antiarrhythmics to convert AF: amiodarone, flecainide, dofetilide, propafenone, ibutilide (rate control usually first). Electrical cardioversion ± anticoagulation for rapid AF with hemodynamic compromise; simultaneously correct precipitants (infection, sepsis, acid-base/electrolytes, anemia).', ar: '<strong>علاج الرجفان الأذيني (كالحديث البدء):</strong> إن كان مستقرّاً ديناميكياً → ضبط معدّل بحاصرات بيتا أو حاصرات قنوات الكالسيوم أو الديجوكسين. وقد يُنظَر بتقويم نظم كيميائي لخفض خطر الانصمام إن كان البدء &lt;48 ساعة؛ وإن كان ≥48 ساعة أو مجهولاً، ميّع (خطر الخثرة يرتفع مع الزمن). ومشعر <strong>CHA₂DS₂-VASc</strong> يوجّه التمييع — روتينياً إن كان <strong>≥2</strong>. ومضادّات اللانظمية لتقويم الرجفان: أميودارون، فليكاينيد، دوفيتيليد، بروبافينون، إيبوتيليد (ضبط المعدّل أولاً عادةً). وتقويم النظم الكهربائي ± التمييع للرجفان السريع مع اضطراب ديناميكي؛ مع تصحيح المُرسِّبات آنياً (إنتان، تعفّن دم، حمضي-قلوي/شوارد، فقر دم).' },
              { en: '<strong>Narrow-complex SVT</strong> (e.g., AV-nodal reentry): vagal maneuvers (carotid sinus massage only if no stroke risk from carotid disease), IV adenosine, or cardioversion if compromised. <strong>Bradyarrhythmias:</strong> sinus bradycardia is most common, plus AV blocks; treat symptomatic cases with atropine, aminophylline, or cardiac pacing.', ar: '<strong>تسرّع فوق بطيني ضيّق المركّب</strong> (مثل عَود دخول العقدة الأذينية البطينية): مناورات مبهمية (تدليك الجيب السباتي فقط إن لم يكن هناك خطر سكتة من داء سباتي)، أدينوزين وريدي، أو تقويم نظم إن وُجد اضطراب. <strong>بطء النظم:</strong> بطء الجيب أشيعها، مع الإحصارات الأذينية البطينية؛ عالِج الأعراضية بالأتروبين أو الأمينوفيلين أو التنظيم القلبي.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 9) المضاعفات الكلوية والبولية ===================== */
    {
      id: 'renal',
      title: { en: 'Renal & Urinary Complications', ar: 'المضاعفات الكلوية والبولية' },
      intro: { en: 'Source: Sabiston 22e, Ch.26 — Acute Kidney Injury (Tables 26.4–26.5) & Urinary Retention (Table 26.6).', ar: 'المصدر: Sabiston ط22، فصل 26 — الأذية الكلوية الحادة (جداول 26.4–26.5) واحتباس البول (جدول 26.6).' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `<strong>Acute kidney injury (AKI)</strong> (formerly acute renal failure) = a rapid fall in the kidney's ability to clear waste. It is common after major surgery and raises morbidity/mortality. Diagnostic criteria evolved: <strong>RIFLE (2004) → AKIN (2007) → KDIGO (2012)</strong>, all using serum creatinine and urine output. Higher KDIGO stages mean worse outcomes, more death, and greater need for renal replacement therapy (RRT). Pathophysiology is <strong>prerenal, renal, or postrenal</strong>.`,
            ar: `<strong>الأذية الكلوية الحادة (AKI)</strong> (سابقاً القصور الكلوي الحاد) = هبوط سريع في قدرة الكلية على تصفية الفضلات. شائعة بعد الجراحة الكبرى وترفع المراضة/الوفيات. وتطوّرت المعايير: <strong>RIFLE (2004) → AKIN (2007) → KDIGO (2012)</strong>، وكلّها تستخدم كرياتينين المصل والصبيب البولي. والمراحل الأعلى في KDIGO تعني نتائج أسوأ ووفيات أكثر وحاجة أكبر للعلاج البديل الكلوي (RRT). والإمراض <strong>قبل كلوي أو كلوي أو بعد كلوي</strong>.`
          }
        },
        {
          type: 'table', hy: '★★ تعريف ومراحل AKI (KDIGO 2012 — جدول 26.4)',
          caption: { en: 'KDIGO definition & staging of AKI', ar: 'تعريف KDIGO ومراحل AKI' },
          headers: [ { en: 'Item', ar: 'البند' }, { en: 'Serum creatinine', ar: 'كرياتينين المصل' }, { en: 'Urine output', ar: 'الصبيب البولي' } ],
          rows: [
            [ { en: 'Definition (any one)', ar: 'التعريف (أيّ واحد)' }, { en: '↑ ≥0.3 mg/dL within 48 h OR ↑ to ≥1.5× baseline within prior 7 days', ar: '↑ ≥0.3 ملغ/دل خلال 48 سا أو ↑ إلى ≥1.5× الأساس خلال 7 أيام سابقة' }, { en: '&lt;0.5 mL/kg/h for 6 h', ar: '&lt;0.5 مل/كغ/سا لمدة 6 سا' } ],
            [ { en: 'Stage 1', ar: 'المرحلة 1' }, { en: '1.5–1.9× baseline OR ≥0.3 mg/dL increase', ar: '1.5–1.9× الأساس أو ارتفاع ≥0.3 ملغ/دل' }, { en: '&lt;0.5 mL/kg/h for 6–12 h', ar: '&lt;0.5 مل/كغ/سا لمدة 6–12 سا' } ],
            [ { en: 'Stage 2', ar: 'المرحلة 2' }, { en: '2.0–2.9× baseline', ar: '2.0–2.9× الأساس' }, { en: '&lt;0.5 mL/kg/h for ≥12 h', ar: '&lt;0.5 مل/كغ/سا لمدة ≥12 سا' } ],
            [ { en: 'Stage 3', ar: 'المرحلة 3' }, { en: '3× baseline OR ↑ to ≥4.0 mg/dL OR start of RRT OR (age &lt;18) eGFR &lt;35 mL/min/1.73 m²', ar: '3× الأساس أو ↑ إلى ≥4.0 ملغ/دل أو بدء RRT أو (عمر &lt;18) eGFR &lt;35 مل/د/1.73 م²' }, { en: '&lt;0.3 mL/kg/h for ≥24 h OR anuria ≥12 h', ar: '&lt;0.3 مل/كغ/سا لمدة ≥24 سا أو انقطاع بول ≥12 سا' } ]
          ]
        },
        {
          type: 'card', hy: '★ أسباب AKI الثلاثة',
          title: { en: 'Causes: prerenal / renal / postrenal', ar: 'الأسباب: قبل كلوي / كلوي / بعد كلوي' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Prerenal (hypoperfusion)</strong> — a key surgical cause: intravascular volume loss (bleeding, dehydration), drugs affecting RAAS or afferent/efferent arteriolar tone, and vasodilation from inflammation, sepsis, or anesthetics.', ar: '<strong>قبل كلوي (نقص تروية)</strong> — سبب جراحي مهم: فقد حجم داخل وعائي (نزف، تجفاف)، أدوية تؤثّر في RAAS أو توتّر الشُّرَين الوارد/الصادر، وتوسّع وعائي من التهاب أو إنتان أو مخدّرات.' },
              { en: '<strong>Renal (intrinsic)</strong> — direct nephrotoxins (NSAIDs, aminoglycosides, amphotericin B); <strong>rhabdomyolysis</strong> (crush/ischemic limbs) where myoglobin injures via renal vasoconstriction, tubular cast formation, and tubular-cell injury by free oxygen radicals (most important). <strong>Contrast media are among the most common causes of AKI in surgical patients.</strong>', ar: '<strong>كلوي (جوهري)</strong> — سموم كلوية مباشرة (مضادات التهاب لاستيرويدية، أمينوغليكوزيدات، أمفوتيريسين B)؛ و<strong>انحلال الربيدات</strong> (أطراف مسحوقة/مقفرة) حيث يؤذي الميوغلوبين بتضيّق وعائي كلوي وتشكّل قوالب أنبوبية وأذية الخلية الأنبوبية بالجذور الأكسجينية الحرّة (الأهمّ). و<strong>المواد الظليلة من أشيع أسباب AKI في المرضى الجراحيين.</strong>' }
            ]},
            { type: 'paragraph', html: {
              en: `<strong>Monitoring:</strong> follow urine output (easily and continuously via indwelling catheter) and serum creatinine. An acute drop in urine output (<strong>&lt;0.5 mL/kg/h</strong>) is useful for diagnosis/prevention, though limited in hyperglycemia, osmotic diuresis, nonoliguric AKI, and postrenal obstruction. Late signs (as nitrogenous waste accumulates / fluid overloads): nausea, vomiting, fatigue, uremic confusion, asterixis, uremic pericardial rub, abnormal bleeding; with volume overload — peripheral edema, dyspnea, pulmonary infiltrates suggesting CHF. Use <strong>Table 26.5 labs</strong> (urine osmolality, urinary Na, FENa, urine/plasma creatinine & urea) to separate prerenal vs renal vs postrenal.`,
              ar: `<strong>المراقبة:</strong> تابِع الصبيب البولي (بسهولة وباستمرار عبر قثطار مُقام) وكرياتينين المصل. وهبوط الصبيب الحادّ (<strong>&lt;0.5 مل/كغ/سا</strong>) مفيد للتشخيص/الوقاية، رغم محدوديته في فرط السكر والإدرار التناضحي وAKI غير قليل البول والانسداد بعد الكلوي. والعلامات المتأخّرة (مع تراكم الفضلات الآزوتية/فرط الحمل): غثيان، إقياء، تعب، تخليط بولي، رُجفة خافقة، احتكاك تأموري بولي، نزف شاذ؛ ومع فرط الحجم — وذمة محيطية، ضيق نفس، ارتشاحات رئوية توحي بقصور قلب احتقاني. واستخدم <strong>تحاليل جدول 26.5</strong> (أسمولية البول، صوديوم البول، FENa، كرياتينين ويوريا البول/البلازما) للتمييز بين قبل كلوي وكلوي وبعد كلوي.`
            }}
          ]
        },
        {
          type: 'table',
          caption: { en: 'Diagnostic evaluation of AKI (Table 26.5)', ar: 'التقييم التشخيصي للـAKI (جدول 26.5)' },
          headers: [ { en: 'Parameter', ar: 'المؤشّر' }, { en: 'Prerenal', ar: 'قبل كلوي' }, { en: 'Renal', ar: 'كلوي' }, { en: 'Postrenal', ar: 'بعد كلوي' } ],
          rows: [
            [ { en: 'Urine osmolality', ar: 'أسمولية البول' }, '&gt;500 mOsm/L', { en: '= plasma', ar: '= البلازما' }, { en: 'Variable', ar: 'متغيّر' } ],
            [ { en: 'Urinary sodium', ar: 'صوديوم البول' }, '&lt;20 mOsm/L', '&gt;50 mOsm/L', '&gt;50 mOsm/L' ],
            [ { en: 'FENa', ar: 'FENa' }, '&lt;1%', '&gt;3%', { en: 'Variable', ar: 'متغيّر' } ],
            [ { en: 'Urine/plasma creatinine', ar: 'كرياتينين البول/البلازما' }, '&gt;40', '&lt;20', '&lt;20' ],
            [ { en: 'Urine/plasma urea', ar: 'يوريا البول/البلازما' }, '&gt;8', '&lt;3', { en: 'Variable', ar: 'متغيّر' } ],
            [ { en: 'Urine/plasma osmolality', ar: 'أسمولية البول/البلازما' }, '&lt;1.5', '&gt;1.5', { en: 'Variable', ar: 'متغيّر' } ]
          ]
        },
        {
          type: 'info-box', variant: 'success', hy: '★ الوقاية من AKI وضغط التروية',
          html: {
            en: `<strong>Best strategy = identify high-risk patients and prevent AKI.</strong> Risk factors: age, obesity, high ASA class, preexisting renal disease, diabetes, hypertension. Prevention: optimize volume status and hemoglobin before surgery; aggressively resuscitate patients with vomiting/diarrhea/anorexia/bowel prep/bleeding (hypovolemia → prerenal AKI); adjust nephrotoxic drugs in those with CKD or prior AKI. <strong>Maintain renal perfusion</strong> — MAP &lt;60 mmHg raises AKI risk, so keep MAP &gt;65 mmHg (or 75–80 mmHg in hypertensives); keep intraoperative urine output ≥0.5 mL/kg/h; consider invasive monitoring (central venous catheter or arterial line) in selected cases. <strong>Volume is a double-edged sword:</strong> hypovolemia causes prerenal AKI, but <em>too much</em> volume also reduces renal blood flow by raising intra-abdominal pressure and causing renal congestion — so assess <strong>volume responsiveness</strong> to steer therapy (this is hardest in heart failure or baseline renal insufficiency). <strong>Contrast-induced AKI:</strong> volume expansion is the most beneficial measure (isotonic saline or sodium bicarbonate, started 6–12 h before and continued 4–12 h after); acetylcysteine/vitamin C/bicarbonate to reduce reactive oxygen species remain controversial. Once AKI develops, there is <strong>no specific treatment</strong> — maintain perfusion, avoid further injury; diuretics only to prevent volume overload (don't delay RRT if indicated); vasopressors as needed. Severe AKI → RRT (prevents death from volume overload, electrolyte imbalance, uremia; no standard timing).`,
            ar: `<strong>أفضل استراتيجية = تحديد مرتفعي الخطر والوقاية من AKI.</strong> عوامل الخطر: العمر، البدانة، صنف ASA المرتفع، مرض كلوي سابق، سكري، فرط ضغط. والوقاية: تحسين الحجم والهيموغلوبين قبل الجراحة؛ إنعاش حثيث لمرضى الإقياء/الإسهال/القهم/تحضير الأمعاء/النزف (نقص الحجم → AKI قبل كلوي)؛ وتعديل الأدوية الكلوية السميّة لمرضى الداء الكلوي المزمن أو AKI السابق. و<strong>حافظ على تروية الكلية</strong> — فضغط شرياني وسطي &lt;60 ملم زئبق يرفع خطر AKI، فأبقِ MAP &gt;65 ملم زئبق (أو 75–80 لدى مرتفعي الضغط)؛ وأبقِ الصبيب البولي أثناء العملية ≥0.5 مل/كغ/سا. <strong>AKI المُحرَّض بالمادة الظليلة:</strong> توسيع الحجم هو الأنفع (ملحي متساوي التوتّر أو بيكربونات الصوديوم، يُبدأ 6–12 سا قبل ويُتابع 4–12 سا بعد)؛ وأسيتيل سيستئين/فيتامين C/بيكربونات لخفض الجذور الأكسجينية لا تزال جدلية. وحالما يحدث AKI، <strong>لا علاج نوعي</strong> — حافظ على التروية وتجنّب أذية إضافية؛ والمدرّات فقط لمنع فرط الحجم (لا تؤخّر RRT إن استُطبّ)؛ ورافعات الضغط عند الحاجة. وAKI الشديد → RRT (يمنع الوفاة من فرط الحجم واختلال الشوارد والتبوّل الدموي؛ بلا توقيت معياري).`
          }
        },
        {
          type: 'card', hy: '★ احتباس البول بعد العملية',
          title: { en: 'Postoperative urinary retention', ar: 'احتباس البول بعد العملية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'No standardized definition; common; = inability to spontaneously empty the bladder after surgery. Bladder capacity ≈ <strong>500 mL</strong>; overstretching the wall causes muscular ischemia and reduces sensation/contractility. Anything that disrupts the micturition reflex, overdistends the bladder, or obstructs outflow can cause it.', ar: 'لا تعريف معياري؛ شائع؛ = عجز عن إفراغ المثانة تلقائياً بعد الجراحة. وسعة المثانة ≈ <strong>500 مل</strong>؛ وفرط تمطيط الجدار يُحدث إقفاراً عضلياً ويُنقص الإحساس/التقلّصية. وأي شيء يُعطّل منعكس التبوّل أو يُفرط تمدّد المثانة أو يسدّ المخرج قد يُسبّبه.' },
              { en: '<strong>Risk factors (Table 26.6):</strong> age (neuronal degeneration/passage narrowing); male sex (narrower outflow); spinal/epidural anesthesia (affects micturition reflex); high intraoperative IV fluid & long operation (rapid bladder filling); anticholinergic/opioid medications; comorbidities (BPH, neurogenic bladder, DM, neurologic disorders); surgery type (colorectal, spine, hernia).', ar: '<strong>عوامل الخطر (جدول 26.6):</strong> العمر (تنكّس عصبوني/تضيّق الممرّ)؛ الذكورة (مخرج أضيق)؛ التخدير الشوكي/فوق الجافية (يؤثّر في منعكس التبوّل)؛ كثرة السوائل الوريدية أثناء العملية وطول العملية (امتلاء مثانة سريع)؛ أدوية مضادّة كولينية/أفيونية؛ أمراض مرافقة (ضخامة بروستات حميدة، مثانة عصبية، سكري، اضطرابات عصبية)؛ نوع الجراحة (قولونية مستقيمية، عمود فقري، فتق).' },
              { en: '<strong>Presentation:</strong> lower-abdominal fullness, suprapubic pain/discomfort, palpable bladder; rarely a massively distended bladder triggers a vasovagal reflex (bradycardia, arrhythmia, hypotension, asystole). Some have no symptoms and present with <strong>overflow incontinence</strong>. Untreated → UTI, longer stay; chronic retention can permanently damage the detrusor → bladder stone, hydronephrosis, incontinence, renal insufficiency.', ar: '<strong>التظاهر:</strong> امتلاء أسفل البطن، ألم/انزعاج فوق العانة، مثانة مجسوسة؛ ونادراً تُحرّض مثانة ممتدّة بشدّة منعكساً مبهمياً وعائياً (بطء قلب، لانظمية، هبوط ضغط، توقّف الانقباض (اللاانقباض)). وبعضهم بلا أعراض ويتظاهر بـ<strong>سلس فيضي</strong>. وإن أُهمل → إنتان بولي، إقامة أطول؛ والاحتباس المزمن قد يُتلف العضلة الدافعة دائماً → حصاة مثانة، موه كلية، سلس، قصور كلوي.' },
              { en: '<strong>Prevention/management:</strong> evaluate risk factors, minimize surgical damage, control pain, manage fluids, monitor voiding — most should void within <strong>6–8 h</strong> after surgery. When suspected, estimate bladder volume by ultrasound; <strong>≥500 mL needs intervention</strong> (usually urinary catheterization; suprapubic tube if urethral stricture/trauma).', ar: '<strong>الوقاية/التدبير:</strong> قيّم عوامل الخطر، قلّل الأذية الجراحية، اضبط الألم، دبّر السوائل، راقب التبوّل — ومعظمهم يجب أن يتبوّلوا خلال <strong>6–8 ساعات</strong> بعد الجراحة. وعند الاشتباه، قدّر حجم المثانة بالصدى؛ و<strong>≥500 مل يحتاج تدخّلاً</strong> (عادةً قثطرة بولية؛ وأنبوب فوق العانة إن وُجد تضيّق/رضّ إحليلي).' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 10) الهضمية: علّوص · انسداد · نزف ===================== */
    {
      id: 'gi1',
      title: { en: 'GI: Ileus, Bowel Obstruction & Bleeding', ar: 'الهضمية: العلّوص والانسداد والنزف' },
      intro: { en: 'Source: Sabiston 22e, Ch.26 — Postoperative Ileus, Bowel Obstruction, GI Bleeding.', ar: 'المصدر: Sabiston ط22، فصل 26 — العلّوص والانسداد المعوي والنزف الهضمي بعد العملية.' },
      blocks: [
        {
          type: 'info-box', hy: '★ عودة الحركة المعوية الطبيعية بعد البطن',
          html: {
            en: `<strong>Normal return of motility after abdominal surgery:</strong> the <strong>small bowel</strong> regains contractile activity within several hours, the <strong>stomach</strong> in 24–48 hours, and the <strong>colon</strong> recovers last, at 3–5 days.`,
            ar: `<strong>العودة الطبيعية للحركة بعد جراحة البطن:</strong> تستعيد <strong>الأمعاء الدقيقة</strong> نشاطها التقلّصي خلال ساعات، و<strong>المعدة</strong> خلال 24–48 ساعة، ويتعافى <strong>القولون</strong> أخيراً عند 3–5 أيام.`
          }
        },
        {
          type: 'compare-grid', hy: '★★ العلّوص مقابل الانسداد الميكانيكي',
          cards: [
            { variant: 'benign', title: { en: 'Postoperative ileus', ar: 'العلّوص بعد العملية' },
              blocks: [{ type: 'paragraph', html: {
                en: `Intolerance of oral intake from disrupted, uncoordinated propulsive motility after abdominal OR non-abdominal surgery — <strong>with NO mechanical element</strong>. Classed as <strong>physiologic or paralytic</strong> by etiology/timing/extent; duration tracks with surgery type and degree of surgical trauma (minimally invasive surgery → less stress → less ileus). <strong>Multifactorial pathophysiology:</strong> neurogenic (enteric & CNS), inflammatory, enteric hormones/neuropeptides, electrolyte disturbances, and opioids → impaired neuromuscular function, contractility, motility, relative hypoxemia, and bowel edema. Hallmark = delayed bowel movement / passage of flatus; symptoms: distension, bloating, diffuse persistent pain, nausea, vomiting, no flatus, oral-diet intolerance; exam: distended tympanic abdomen with absent/sluggish bowel sounds. <strong>Tenderness/rebound must be investigated</strong> for more serious causes. Physiologic ileus is self-limiting/conservative; for paralytic ileus, treat the cause (electrolytes, intra-abdominal process like pancreatitis), plus IV fluids, early ambulation, and often an NG tube.`,
                ar: `عدم تحمّل الإقامة الفموية من حركة دافعة مُعطّلة وغير منسّقة بعد جراحة بطنية أو غير بطنية — <strong>بلا عنصر ميكانيكي</strong>. يُصنّف <strong>فيزيولوجياً أو شللياً</strong> حسب السبب/التوقيت/الامتداد؛ والمدّة توازي نوع الجراحة ودرجة الرضّ الجراحي (الجراحة طفيفة التوغّل → إجهاد أقل → علّوص أقل). <strong>إمراض متعدّد العوامل:</strong> عصبي (معوي ومركزي)، التهابي، هرمونات/ببتيدات معوية، اضطرابات شاردية، وأفيونات → ضعف الوظيفة العصبية العضلية والتقلّصية والحركية، نقص أكسجة نسبي، ووذمة معوية. والعلامة المميّزة = تأخّر التغوّط/إخراج الريح؛ والأعراض: انتفاخ، نفخة، ألم منتشر مستمر، غثيان، إقياء، انقطاع ريح، عدم تحمّل الحمية الفموية؛ والفحص: بطن منتفخ طبلي مع أصوات معوية غائبة/خاملة. و<strong>الإيلام/الإيلام الارتدادي يجب استقصاؤه</strong> لأسباب أخطر. والعلّوص الفيزيولوجي محدّد ذاتياً/محافظ؛ وللشللي عالِج السبب (شوارد، عملية داخل بطنية كالتهاب البنكرياس)، مع سوائل وريدية، تحريك باكر، وغالباً أنبوب أنفي معدي.`
              }}]
            },
            { variant: 'malignant', title: { en: 'Mechanical bowel obstruction', ar: 'الانسداد المعوي الميكانيكي' },
              blocks: [{ type: 'paragraph', html: {
                en: `<strong>Early postoperative</strong> = within the first <strong>6 weeks</strong>. <strong>Adhesions cause &gt;90%</strong> (less likely: internal herniation, intra-abdominal abscess, intramural hematoma, intussusception, anastomotic edema/leak); more common after pelvic surgery (colorectal, gynecologic). Classify: intrinsic/extrinsic; partial/complete; proximal (pylorus–proximal jejunum) / intermediate / distal (distal ileum–ileocecal valve). With <strong>partial</strong>, contents still pass slowly; <strong>complete</strong> = fully occluded (can be simple, closed-loop, or strangulated). <strong>Presentation:</strong> intermittent/colicky pain, distension, obstipation, nausea, vomiting. Proximal → severe crampy pain in short paroxysms (30 s–2 min, crescendo/decrescendo), early prominent bilious vomiting; distal → episodes farther apart and longer (minutes), delayed feculent vomiting. <strong>Strangulation</strong> = fever, tachycardia, leukocytosis, and pain out of proportion to exam. <strong>Closed-loop</strong> (incarcerated hernia or torsion) → rapid acute presentation, high ischemia risk. Bowel sounds may be high-pitched with metallic rushes/groans.`,
                ar: `<strong>الباكر بعد العملية</strong> = خلال أول <strong>6 أسابيع</strong>. و<strong>الالتصاقات تُسبّب &gt;90%</strong> (الأقل ترجيحاً: فتق داخلي، خراج داخل بطني، ورم دموي داخل الجدار، انغلاف، وذمة/تسريب مفاغرة)؛ وأشيع بعد جراحة الحوض (قولونية مستقيمية، نسائية). التصنيف: جوهري/خارجي؛ جزئي/كامل؛ قريب (البواب–الصائم القريب)/متوسّط/بعيد (اللفائفي البعيد–الصمّام اللفائفي الأعوري). ومع <strong>الجزئي</strong> تمرّ المحتويات ببطء؛ و<strong>الكامل</strong> = انسداد تام (قد يكون بسيطاً أو حلقة مغلقة أو مختنقاً). <strong>التظاهر:</strong> ألم متقطّع/ماغص، انتفاخ، احتباس برازي، غثيان، إقياء. والقريب → ألم ماغص شديد بنوب قصيرة (30 ثا–دقيقتان، تصاعد/تناقص)، إقياء صفراوي باكر بارز؛ والبعيد → نوب متباعدة وأطول (دقائق)، إقياء برازي متأخّر. و<strong>الاختناق</strong> = حمّى، تسرّع قلب، ارتفاع كريات بيض، وألم غير متناسب مع الفحص. و<strong>الحلقة المغلقة</strong> (فتق مختنق أو التواء) → تظاهر حاد سريع، خطر إقفار عالٍ. وقد تكون الأصوات المعوية عالية النبرة باندفاعات معدنية.`
              }}]
            }
          ]
        },
        {
          type: 'card', hy: '★ تصوير وتدبير الانسداد',
          title: { en: 'Imaging & management of obstruction', ar: 'تصوير وتدبير الانسداد' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>CT</strong> identifies a focal obstruction site; mechanical obstruction usually shows a clearly defined <strong>transition point</strong> (dilated proximal, decompressed distal). CT may reveal the cause (hernia, mass, inflammatory lesion, intussusception), closed-loop obstruction, and a <strong>mesenteric swirl</strong> (internal hernia). <strong>IV contrast</strong> shows vascular patency — decreased bowel-wall enhancement suggests ischemia; <strong>enteral contrast</strong> helps tell partial from complete.', ar: '<strong>الطبقي المحوري</strong> يحدّد موضع انسداد بؤري؛ والانسداد الميكانيكي عادةً يُظهر <strong>نقطة انتقال</strong> واضحة (تمدّد قريب، انضغاط بعيد). وقد يكشف السبب (فتق، كتلة، آفة التهابية، انغلاف)، وانسداد الحلقة المغلقة، و<strong>دوّامة مساريقية</strong> (فتق داخلي). و<strong>المادة الظليلة الوريدية</strong> تُظهر سلامة الأوعية — ونقص تعزيز جدار الأمعاء يوحي بإقفار؛ و<strong>المادة الظليلة المعوية</strong> تساعد على تمييز الجزئي من الكامل.' },
              { en: '<strong>Initial management:</strong> fluid resuscitation, stop opioids, NG decompression (luminal distension causes mucosal ischemia). Use patient-controlled epidural analgesia or NSAIDs instead of opioids for pain.', ar: '<strong>التدبير الأولي:</strong> إنعاش بالسوائل، إيقاف الأفيونات، تخفيف ضغط أنفي معدي (تمدّد اللمعة يُحدث إقفاراً مخاطياً). واستخدم التسكين فوق الجافية بتحكّم المريض أو مضادات الالتهاب اللاستيرويدية بدل الأفيونات للألم.' },
              { en: '<strong>Nonoperative trial</strong> is appropriate for most <em>partial</em> early obstruction without deterioration and showing improvement in 12–24 h. Algorithm: NG decompression → water-soluble contrast down the NG tube → plain films at 8 and 24 h. <strong>Contrast in cecum by 8 h</strong> → remove NG, start liquids; <strong>no cecal contrast by 24 h</strong> → early surgery. <strong>Contraindications to nonoperative care:</strong> suspected ischemia, closed-loop obstruction, strangulated hernia, perforation. <strong>Immediate surgery</strong> for complete/high-grade partial obstruction with fever, tachycardia, worsening leukocytosis, peritonitis, perforation, or strangulation.', ar: '<strong>التجربة غير الجراحية</strong> مناسبة لمعظم الانسداد <em>الجزئي</em> الباكر دون تدهور ومع تحسّن خلال 12–24 ساعة. الخوارزمية: تخفيف ضغط أنفي معدي → مادة ظليلة منحلّة بالماء عبر الأنبوب → صور بسيطة عند 8 و24 ساعة. و<strong>وصول الظليل للأعور خلال 8 ساعات</strong> → انزع الأنبوب وابدأ السوائل؛ و<strong>عدم وصوله خلال 24 ساعة</strong> → جراحة باكرة. <strong>مضادّات استطباب العلاج غير الجراحي:</strong> اشتباه إقفار، حلقة مغلقة، فتق مختنق، انثقاب. و<strong>جراحة فورية</strong> للانسداد الكامل/الجزئي شديد الدرجة مع حمّى، تسرّع قلب، ارتفاع كريات بيض متفاقم، التهاب صفاق، انثقاب، أو اختناق.' },
              { en: 'Simple/open-loop obstruction (no vascular compromise) can be decompressed proximally via emesis/NG tube. If a large segment is threatened or viability is unclear, the surgeon may leave the abdomen open and return to the OR in 24–48 h for reassessment.', ar: 'الانسداد البسيط/مفتوح الحلقة (بلا اضطراب وعائي) يمكن تخفيف ضغطه قريباً بالإقياء/الأنبوب الأنفي المعدي. وإن كان قطعة كبيرة مهدّدة أو الحيوية غير واضحة، فقد يترك الجرّاح البطن مفتوحاً ويعود للعمليات خلال 24–48 ساعة لإعادة التقييم.' }
            ]}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ النزف الهضمي بعد العملية',
          title: { en: 'Postoperative GI bleeding (UGIB vs LGIB)', ar: 'النزف الهضمي بعد العملية (علوي مقابل سفلي)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>UGIB</strong> = hemorrhage <strong>proximal to the ligament of Treitz</strong> — causes: peptic ulcer disease (most common nonvariceal cause), stress erosions, Mallory-Weiss tear, gastric varices. <strong>LGIB</strong> = distal to the ligament — colonic causes: arteriovenous malformations, diverticulosis, post-polypectomy/colectomy (diverticular and post-polypectomy are the most common LGIB sources); small-bowel LGIB (less common): AVMs, ulcerated small-bowel tumors, Meckel diverticula.', ar: '<strong>النزف العلوي</strong> = نزف <strong>قريب من رباط Treitz</strong> — الأسباب: داء القرحة الهضمية (أشيع سبب لا دوالي)، تآكلات إجهادية، تمزّق Mallory-Weiss، دوالٍ معدية. <strong>النزف السفلي</strong> = بعيد عن الرباط — أسباب قولونية: تشوّهات شريانية وريدية، رتوج، بعد استئصال سليلة/قولون (الرتجي وبعد استئصال السليلة أشيع مصادر النزف السفلي)؛ والسفلي من الأمعاء الدقيقة (أقل شيوعاً): تشوّهات وعائية، أورام أمعاء دقيقة متقرّحة، رتج Meckel.' },
              { en: 'Persistent hemorrhage needs reoperation in <strong>2%–5%</strong>. Stress gastritis is common in the critically ill → consider PPI/H2-blocker/sucralfate prophylaxis (keep intraluminal <strong>pH &gt;3.5</strong>). After recent intestinal surgery, suspect the <strong>anastomotic site</strong>; after aortic surgery, suspect an <strong>aortoenteric fistula</strong>. Mallory-Weiss tears (GE-junction mucosal lacerations from forceful emesis, often alcoholic patients) and liver disease/portal hypertension (variceal) are key history clues.', ar: 'النزف المستمر يحتاج إعادة جراحة في <strong>2%–5%</strong>. والتهاب المعدة الإجهادي شائع في الحرجين → فكّر بوقاية بـPPI/حاصر H2/سكرالفات (أبقِ <strong>pH اللمعة &gt;3.5</strong>). وبعد جراحة معوية حديثة، اشتبه بـ<strong>موضع المفاغرة</strong>؛ وبعد جراحة أبهرية، اشتبه بـ<strong>ناسور أبهري معوي</strong>. وتمزّقات Mallory-Weiss (تمزّقات مخاطية في وصل المريء-المعدة من إقياء عنيف، غالباً كحوليون) ومرض الكبد/فرط التوتّر البابي (دوالي) مفاتيح قصّة مهمة.' },
              { en: '<strong>Presentation/dx:</strong> hematemesis, melena, or hematochezia. UGIB usually → hematemesis/melena, but brisk UGIB can cause hematochezia (redder blood = faster bleed). <strong>Flexible endoscopy</strong> is the standard for localizing & controlling bleeding in the stable patient when UGIB is likely; for LGIB also consider upper endoscopy/gastric aspiration to exclude an upper source. Tachycardia, hypoxemia, or hypotension → immediate resuscitation. Serial blood counts and coagulation studies (PT, PTT, bleeding time) every 6 h, corrected by transfusion.', ar: '<strong>التظاهر/التشخيص:</strong> قياء دموي، تغوّط أسود، أو تغوّط دموي. والعلوي عادةً → قياء دموي/تغوّط أسود، لكن العلوي الغزير قد يُسبّب تغوّطاً دموياً (دم أحمر = نزف أسرع). و<strong>التنظير المرن</strong> هو المعيار لتحديد ومراقبة النزف في المريض المستقرّ حين يُرجّح العلوي؛ وللسفلي فكّر أيضاً بتنظير علوي/رشف معدي لاستبعاد مصدر علوي. وتسرّع القلب أو نقص الأكسجة أو الهبوط الضغطي → إنعاش فوري. وتعدادات دم وتحاليل تخثّر متسلسلة (PT، PTT، زمن نزف) كل 6 ساعات، تُصحَّح بالنقل.' },
              { en: '<strong>UGIB therapy:</strong> endoscopy (thermal coagulation, hemoclips, band ligation ± epinephrine injection). Rebleeding after endoscopic control in <strong>15%–20%</strong> (risk: age &gt;65, malignancy, NSAIDs) — repeat endoscopy preferred over surgery; if it fails again → angiography with transarterial embolization, then surgery if that fails. <strong>Stress ulcers</strong> (superficial lesions usually confined to the mucosa of the stomach and proximal duodenum) typically heal without sequelae, but <strong>rarely deep penetration or perforation can cause peritonitis</strong>. Keep intraluminal <strong>pH &gt;3.5</strong>; prophylaxis with <strong>H2 blockers, PPIs, sucralfate, and anticholinergics</strong> decreases bleeding. Intractable bleeding may need endoscopic electrocautery/heater probe, angiographic vasopressin/Gelfoam, or surgery (gastrostomy with oversewing, subtotal/total gastrectomy).', ar: '<strong>علاج النزف العلوي:</strong> تنظير (تخثير حراري، مشابك إرقاء، ربط بحلقات ± حقن أدرينالين). وإعادة النزف بعد السيطرة التنظيرية في <strong>15%–20%</strong> (الخطر: عمر &gt;65، خباثة، مضادات التهاب لاستيرويدية) — وتكرار التنظير مفضّل على الجراحة؛ وإن فشل ثانيةً → تصوير أوعية مع إصمام عبر شرياني، ثم جراحة إن فشل. و<strong>القرحات الإجهادية</strong> (آفات سطحية محصورة عادةً في مخاطية المعدة والاثناعشري القريب) تلتئم غالباً بلا تبعات، لكن <strong>نادراً قد يُسبّب التغلغل العميق أو الانثقاب التهاب صفاق</strong>. وأبقِ <strong>pH اللمعة &gt;3.5</strong>؛ والوقاية بـ<strong>حاصرات H2 وPPIs والسكرالفات ومضادات الكولين</strong> تُنقص النزف. والنزف المستعصي قد يحتاج تخثيراً تنظيرياً/مسباراً حرارياً، أو فازوبريسين/جيلفوم تصويرياً، أو جراحة (فغر معدة مع خياطة فوقية، استئصال معدة جزئي/كلّي).' },
              { en: '<strong>LGIB localization:</strong> combine CT angiography, tagged-RBC scintigraphy, video capsule endoscopy, and colonoscopy (exclude UGIB first). Stable + tolerates prep → colonoscopy; active bleeding → CT angiography; suspected small-bowel → video capsule. Tagged-RBC scintigraphy is highly accurate (75%) even for intermittent/delayed (&gt;48 h) bleeding. Angiography with selective embolization treats active LGIB (>90% success, &lt;8% bowel-ischemia risk). Anoscopy/rigid proctoscopy localizes colorectal/coloanal/ileoanal anastomotic bleeding.', ar: '<strong>تحديد النزف السفلي:</strong> اجمع تصوير الأوعية الطبقي، ومسحاً وميضياً بكريات حمر موسومة، وتنظيراً بالكبسولة، وتنظير قولون (استبعد العلوي أولاً). والمستقرّ المتحمّل للتحضير → تنظير قولون؛ والنزف الفعّال → تصوير أوعية طبقي؛ والمشتبه بالأمعاء الدقيقة → كبسولة فيديو. والمسح الوميضي بالكريات الموسومة دقيق جداً (75%) حتى للنزف المتقطّع/المتأخّر (&gt;48 ساعة). وتصوير الأوعية مع الإصمام الانتقائي يعالج النزف السفلي الفعّال (نجاح >90%، خطر إقفار أمعاء &lt;8%). وتنظير الشرج/المستقيم الصلب يحدّد نزف المفاغرة القولونية المستقيمية/القولونية الشرجية/اللفائفية الشرجية.' },
              { en: '<strong>Variceal bleeding</strong> (esp. decompensated cirrhosis with ascites/encephalopathy) → high mortality. <strong>Aggressive fluids can worsen portal pressure → pulmonary edema/ascites.</strong> Start vasopressors to lower portal pressure (octreotide, vasopressin); targets: Hgb &gt;8 g/dL, SBP 90–100 mmHg, HR &lt;100, CVP 1–5 mmHg. Endoscopic variceal ligation or sclerotherapy; <strong>TIPS</strong> can be lifesaving when ligation fails; nonselective β-blockers prevent long-term rebleeding; repeat banding every 10–14 days to eradicate varices. Mallory-Weiss bleeding and early anastomotic bleeding usually self-limit; if not, transfuse 4–6 units and repair in the OR (oversew/resect with new anastomosis or end stoma); low colorectal anastomotic hemorrhage → transanal suture ligation.', ar: '<strong>نزف الدوالي</strong> (خاصة التشمّع اللامعاوض مع حبن/اعتلال دماغي) → وفيات عالية. و<strong>السوائل الحثيثة قد تُفاقم الضغط البابي → وذمة رئة/حبن.</strong> ابدأ رافعات ضغط لخفض الضغط البابي (أوكتريوتيد، فازوبريسين)؛ الأهداف: هيموغلوبين &gt;8 غ/دل، ضغط انقباضي 90–100 ملم زئبق، نبض &lt;100، ضغط وريدي مركزي 1–5 ملم زئبق. وربط الدوالي تنظيرياً أو معالجة تصلّبية؛ و<strong>TIPS</strong> قد يُنقذ الحياة حين يفشل الربط؛ وحاصرات بيتا غير الانتقائية تمنع إعادة النزف بعيدة الأمد؛ وتكرار الربط كل 10–14 يوماً لاستئصال الدوالي. ونزف Mallory-Weiss والنزف المفاغري الباكر يتوقّفان ذاتياً غالباً؛ وإن لم يتوقّفا، انقل 4–6 وحدات وأصلِح في العمليات (خياطة فوقية/استئصال مع مفاغرة جديدة أو فغر طرفي)؛ ونزف المفاغرة القولونية المستقيمية المنخفضة → ربط خيطي عبر الشرج.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 11) المطثية العسيرة (C. difficile) ===================== */
    {
      id: 'gi2',
      title: { en: 'Clostridioides difficile Colitis', ar: 'التهاب القولون بالمطثية العسيرة' },
      intro: { en: 'Source: Sabiston 22e, Ch.26 — C. difficile colitis.', ar: 'المصدر: Sabiston ط22، فصل 26 — التهاب القولون بالمطثية العسيرة.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `<strong>C. difficile</strong> (formerly Clostridium difficile) is a gram-positive, anaerobic, toxin-producing, spore-forming bacillus. Its <strong>spores resist heat, acid, and antibiotics</strong> and spread fecal-orally. The normal gut microbiota suppresses it; <strong>C. difficile infection (CDI)</strong> occurs when antibiotics disrupt that flora (or spores germinate), letting it overgrow. Disease comes from <strong>enterotoxin A and cytotoxin B</strong>, which damage epithelium, impair cell function, and drive local inflammation; some hypervirulent strains have toxin-gene mutations → more toxin. CDI is the <strong>most common cause of nosocomial diarrhea</strong> (though not all colonized patients are symptomatic).`,
            ar: `<strong>المطثية العسيرة</strong> (سابقاً Clostridium difficile) عصيّة إيجابية الغرام، لاهوائية، مُنتِجة للذيفان، مُشكِّلة للأبواغ. و<strong>أبواغها تقاوم الحرارة والحمض والصادّات</strong> وتنتشر برازياً فموياً. والنبيت المعوي الطبيعي يكبتها؛ و<strong>عدوى المطثية (CDI)</strong> تحدث حين تُخِلّ الصادّات بذلك النبيت (أو تنبت الأبواغ)، فتفرط نموّاً. والمرض من <strong>الذيفان المعوي A والذيفان الخلوي B</strong> اللذين يُتلفان الظهارة ويُضعفان وظيفة الخلية ويقودان الالتهاب الموضعي؛ وبعض السلالات شديدة الضراوة لديها طفرات في جين الذيفان → ذيفان أكثر. وCDI هو <strong>أشيع سبب للإسهال المكتسَب في المستشفى</strong> (رغم أن ليس كل المُستعمَرين عرَضيّون).`
          }
        },
        {
          type: 'card', hy: '★ عوامل الخطر والتظاهر',
          title: { en: 'Risk factors & presentation', ar: 'عوامل الخطر والتظاهر' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Risk factors:</strong> antibiotic exposure, age &gt;65, hospitalization, inflammatory bowel disease, GI surgery, immunosuppression. <strong>Nearly all antibiotics</strong> are implicated — even those used to treat it (vancomycin, metronidazole); prolonged or multiple antibiotics raise risk. Surgical patients are at risk (often elderly, hospitalized, comorbid, relatively immunosuppressed).', ar: '<strong>عوامل الخطر:</strong> التعرّض للصادّات، عمر &gt;65، استشفاء، داء أمعاء التهابي، جراحة هضمية، كبت مناعي. و<strong>تقريباً كل الصادّات</strong> متورّطة — حتى المستخدمة لعلاجها (فانكومايسين، مترونيدازول)؛ والصادّات المطوّلة أو المتعدّدة ترفع الخطر. والمرضى الجراحيون معرّضون (غالباً مسنّون، مُستشفون، ذوو أمراض مرافقة، منقوصو مناعة نسبياً).' },
              { en: '<strong>Spectrum:</strong> from asymptomatic to mild-moderate diarrhea to life-threatening fulminant colitis. The <strong>distal colon</strong> is most often affected (but any segment, or diffuse). Most develop watery diarrhea during/shortly after antibiotics, but it can appear weeks later. Other symptoms: abdominal pain, fever, weakness, anorexia, nausea, vomiting. Severe CDI → marked dehydration, distension, ileus, toxic megacolon, bowel ischemia, perforation, peritonitis, renal failure, sepsis, shock, death. <strong>Fulminant CDI = hypotension, shock, ileus, and toxic megacolon</strong> (higher mortality).', ar: '<strong>الطيف:</strong> من لا عرضي إلى إسهال خفيف-متوسّط إلى التهاب قولون صاعق مهدِّد للحياة. و<strong>القولون البعيد</strong> أكثر تأثّراً (لكن أي قطعة، أو منتشر). ومعظمهم يُصابون بإسهال مائي أثناء/بُعيد الصادّات، لكنه قد يظهر بعد أسابيع. وأعراض أخرى: ألم بطني، حمّى، وهن، قهم، غثيان، إقياء. وCDI الشديد → تجفاف واضح، انتفاخ، علّوص، تضخّم قولون سمّي، إقفار معوي، انثقاب، التهاب صفاق، فشل كلوي، إنتان، صدمة، وفاة. و<strong>CDI الصاعق = هبوط ضغط وصدمة وعلّوص وتضخّم قولون سمّي</strong> (وفيات أعلى).' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ التشخيص',
          title: { en: 'Diagnosis', ar: 'التشخيص' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Stool-test patients with <strong>≥3 unexplained loose/watery stools in 24 h</strong>. Labs detect free <strong>toxin (A, B)</strong> by enzyme immunoassay, or the organism by common antigen, toxin genes, cells, or spores; send fresh stool promptly.', ar: 'افحص براز المرضى ذوي <strong>≥3 برازات رخوة/مائية غير مفسّرة خلال 24 ساعة</strong>. والتحاليل تكشف <strong>الذيفان الحرّ (A، B)</strong> بالمقايسة المناعية الأنزيمية، أو العضوية بمستضدّ مشترك أو جينات ذيفان أو خلايا أو أبواغ؛ وأرسل برازاً طازجاً فوراً.' },
              { en: 'Bedside <strong>flexible/rigid proctoscopy</strong> in critically ill patients needing urgent surgery shows <strong>white-to-yellow pseudomembranes (~2 cm)</strong> separated by normal mucosa. Abdominal x-ray may show a dilated edematous colon or toxic megacolon; <strong>CT with oral contrast</strong> evaluates toxic megacolon (<strong>cecal diameter &gt;12 cm, colon &gt;6 cm</strong>) or perforation. Blood tests in severe cases: marked leukocytosis, metabolic acidosis, high lactate, AKI, hypoalbuminemia.', ar: 'و<strong>تنظير المستقيم المرن/الصلب</strong> عند السرير في الحرجين المحتاجين جراحة عاجلة يُظهر <strong>أغشية كاذبة بيضاء-صفراء (~2 سم)</strong> يفصلها مخاط طبيعي. وصورة البطن قد تُظهر قولوناً متمدّداً وذمياً أو تضخّماً سمّياً؛ و<strong>الطبقي مع ظليل فموي</strong> يقيّم التضخّم السمّي (<strong>قطر الأعور &gt;12 سم، القولون &gt;6 سم</strong>) أو الانثقاب. وتحاليل الدم في الشديد: ارتفاع كريات بيض واضح، حُماض استقلابي، لاكتات مرتفع، AKI، نقص ألبومين.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'warning', hy: '★★ احتياطات العزل والعلاج',
          html: {
            en: `<strong>Prevention/isolation:</strong> contact precautions — single room with separate toilet, encourage handwashing/showers. Providers (and visitors) wear gowns and gloves and <strong>wash hands with soap and water</strong> (spores resist alcohol-based solutions); clean rooms with <strong>sporicidal solutions</strong> after discharge. <strong>Treatment:</strong> stop the inciting antibiotic ASAP and give IV fluids; treat only <strong>symptomatic</strong> patients (don't let testing delay treatment if suspicion is high). <strong>Drugs of choice: vancomycin or fidaxomicin.</strong> Initial episode: <strong>vancomycin 125 mg PO QID</strong> or <strong>fidaxomicin 200 mg PO BID × 10 days</strong>; metronidazole 500 mg PO TID × 10 days is an alternative in less severe cases if the others aren't available. <strong>Fulminant CDI:</strong> vancomycin 500 mg PO QID + IV metronidazole 500 mg TID, plus vancomycin enemas (500 mg in 100 mL NS). <strong>Surgery</strong> for peritonitis, perforation, ischemia, abdominal compartment syndrome, worsening acidosis/sepsis/shock despite resuscitation, or clinical worsening despite medical therapy: classically <strong>total abdominal colectomy with ileostomy</strong>; more recently <strong>laparoscopic loop ileostomy + colonic lavage</strong> (8 L PEG and antegrade vancomycin flushes — 500 mg in 500 mL LR q8h — with IV metronidazole × 10 days). Colectomy is still needed for refractory cases / salvage of lavage non-responders.`,
            ar: `<strong>الوقاية/العزل:</strong> احتياطات التماس — غرفة مفردة بمرحاض منفصل، وتشجيع غسل اليدين/الاستحمام. ويرتدي المقدّمون (والزوّار) عباءات وقفازات و<strong>يغسلون الأيدي بالماء والصابون</strong> (الأبواغ تقاوم المحاليل الكحولية)؛ وتُنظَّف الغرف بـ<strong>محاليل قاتلة للأبواغ</strong> بعد الخروج. <strong>العلاج:</strong> أوقِف الصادّ المُحرِّض بأسرع وقت وأعطِ سوائل وريدية؛ وعالِج <strong>الأعراضيين</strong> فقط (ولا تدع الاختبار يؤخّر العلاج إن كان الاشتباه عالياً). <strong>أدوية الخيار: فانكومايسين أو فيداكسومايسين.</strong> النوبة الأولى: <strong>فانكومايسين 125 ملغ فموياً 4 مرّات/يوم</strong> أو <strong>فيداكسومايسين 200 ملغ فموياً مرّتين/يوم × 10 أيام</strong>؛ ومترونيدازول 500 ملغ فموياً 3 مرّات/يوم × 10 أيام بديل في الأخفّ إن لم يتوفّر الآخران. <strong>CDI الصاعق:</strong> فانكومايسين 500 ملغ فموياً 4 مرّات/يوم + مترونيدازول وريدي 500 ملغ 3 مرّات/يوم، مع حقن شرجية فانكومايسين (500 ملغ في 100 مل ملحي). و<strong>الجراحة</strong> لالتهاب الصفاق، الانثقاب، الإقفار، متلازمة الحجيرة البطنية، تفاقم الحُماض/الإنتان/الصدمة رغم الإنعاش، أو التدهور السريري رغم العلاج الدوائي: كلاسيكياً <strong>استئصال قولون كلّي مع فغر لفائفي</strong>؛ وحديثاً <strong>فغر لفائفي عروي تنظيري + غسل قولوني</strong> (8 ل PEG وغسلات فانكومايسين متقدّمة — 500 ملغ في 500 مل رينغر كل 8 سا — مع مترونيدازول وريدي × 10 أيام). ويبقى استئصال القولون لازماً للحالات المستعصية/إنقاذ غير المستجيبين للغسل.`
          }
        }
      ]
    },

    /* ===================== 12) تسريب المفاغرة · النواسير المعوية · الناسور البنكرياسي ===================== */
    {
      id: 'gi3',
      title: { en: 'Anastomotic Leak, Fistulas & POPF', ar: 'تسريب المفاغرة والنواسير والناسور البنكرياسي' },
      intro: { en: 'Source: Sabiston 22e, Ch.26 — Anastomotic Leak (Table 26.7), Intestinal Fistulas, Postoperative Pancreatic Fistula.', ar: 'المصدر: Sabiston ط22، فصل 26 — تسريب المفاغرة (جدول 26.7)، النواسير المعوية، الناسور البنكرياسي بعد العملية.' },
      blocks: [
        {
          type: 'card', highlight: true, hy: '★★ تسريب المفاغرة',
          title: { en: 'Anastomotic leak', ar: 'تسريب المفاغرة' },
          blocks: [
            { type: 'paragraph', html: {
              en: `Successful intestinal anastomosis needs three things: <strong>meticulous technique, good blood supply, and no tension</strong>. Technical causes of early leak: gaps in the suture line, misplaced sutures, stapler misfiring, enterotomy, or a tear near the suture line. For elective surgery, optimize patient factors beforehand: smoking cessation, correcting protein malnutrition, and replacing deficient nutrients (protein, zinc, copper) and vitamins (A, C, E); risk-stratify and optimize significant cardiac/pulmonary disease.`,
              ar: `المفاغرة المعوية الناجحة تحتاج ثلاثة: <strong>تقنية دقيقة، تروية دموية جيّدة، وغياب الشدّ</strong>. والأسباب التقنية للتسريب الباكر: فجوات في خطّ الخياطة، غرز في غير محلّها، إخفاق الكبّاسة، فتح أمعاء، أو تمزّق قرب خط الخياطة. وللجراحة الاختيارية، حسّن عوامل المريض مسبقاً: الإقلاع عن التدخين، تصحيح سوء التغذية البروتيني، وتعويض العناصر الناقصة (بروتين، زنك، نحاس) والفيتامينات (A، C، E)؛ وصنّف وحسّن المرض القلبي/الرئوي الكبير.`
            }},
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Risk factors (Table 26.7) — definitive:</strong> technical aspects, blood supply, tension on suture line, airtight/watertight anastomosis, location in the GI tract (pancreaticoenteric; colorectal — above vs below the peritoneal reflection), local factors (septic environment, fluid collection), bowel factors (radiotherapy, compromised distal lumen, Crohn disease), and stapler factors (forceful extraction, tears from anvil/gun insertion, failure to close). <strong>Implicated:</strong> mechanical bowel prep, drains, advanced malignancy, shock/coagulopathy, emergency surgery, blood transfusion, malnutrition, obesity, sex, smoking, steroids, neoadjuvant therapy, and vitamin C/iron/zinc/cysteine deficiency.', ar: '<strong>عوامل الخطر (جدول 26.7) — قطعية:</strong> الجوانب التقنية، التروية الدموية، الشدّ على خط الخياطة، إحكام المفاغرة للهواء/الماء، الموقع في الأنبوب الهضمي (بنكرياسي معوي؛ قولوني مستقيمي — فوق مقابل تحت الانعكاس الصفاقي)، عوامل موضعية (بيئة إنتانية، تجمّع سائل)، عوامل معوية (علاج شعاعي، لمعة بعيدة مُختلّة، داء كرون)، وعوامل الكبّاسة (سحب عنيف، تمزّقات من إدخال السندان/المسدّس، إخفاق الإغلاق). <strong>مُتورّطة:</strong> تحضير الأمعاء الميكانيكي، المفجّرات، خباثة متقدّمة، صدمة/اعتلال تخثّر، جراحة إسعافية، نقل دم، سوء تغذية، بدانة، الجنس، تدخين، ستيرويدات، علاج مُساعد جديد، ونقص فيتامين C/الحديد/الزنك/السيستئين.' },
              { en: '<strong>Presentation</strong> varies by location, leak size, contamination spread, and timing. Common with intra-abdominal leaks: fever, tachycardia, increasing abdominal pain, elevated WBC, decreased urine output, shortness of breath. Early/severe leaks → sepsis and multiorgan failure if contents spread peritoneally; late/subtle leaks → vague pain, prolonged ileus, delayed return of bowel function (abscess "walled off"). May present as drainage of intestinal contents from drains or as SSIs with enterocutaneous fistulas at the incision. <strong>Have a high index of suspicion</strong> — delays worsen outcomes.', ar: '<strong>التظاهر</strong> يتباين حسب الموقع وحجم التسريب وانتشار التلوّث والتوقيت. والشائع مع التسريبات داخل البطن: حمّى، تسرّع قلب، ألم بطني متزايد، ارتفاع كريات بيض، نقص صبيب بولي، ضيق نفس. والتسريبات الباكرة/الشديدة → إنتان وفشل أعضاء متعدّد إن انتشرت المحتويات صفاقياً؛ والمتأخّرة/الخفيّة → ألم مبهم، علّوص مطوّل، تأخّر عودة وظيفة الأمعاء (خراج «محتوى»). وقد تتظاهر بنزّ محتويات معوية من المفجّرات أو كإنتان موضع جراحي مع ناسور معوي جلدي عند الشقّ. و<strong>ليكن اشتباهك عالياً</strong> — فالتأخير يُسوّئ النتائج.' },
              { en: '<strong>Workup:</strong> CBC, CRP, procalcitonin may rise but are nonspecific. Imaging: water-soluble contrast studies (best for proximal GI or distal colorectal anastomoses) and CT with oral/rectal contrast (often does NOT show frank contrast leakage, but local inflammation — stranding, thickened bowel, large fluid &gt;300 mL around the anastomosis ± free air — raises concern). IR sampling/drainage can confirm and sometimes treat a small/contained leak.', ar: '<strong>الاستقصاء:</strong> تعداد دم، CRP، بروكالسيتونين قد ترتفع لكنها غير نوعية. والتصوير: دراسات ظليلة منحلّة بالماء (الأفضل للمفاغرات الهضمية القريبة أو القولونية المستقيمية البعيدة) والطبقي مع ظليل فموي/شرجي (غالباً لا يُظهر تسرّب ظليل صريح، لكن الالتهاب الموضعي — تخطّط، أمعاء مثخّنة، سائل كبير &gt;300 مل حول المفاغرة ± هواء حرّ — يرفع القلق). ورشف/تفجير الأشعّة التداخلية قد يؤكّد وأحياناً يعالج تسريباً صغيراً/محتوى.' },
              { en: '<strong>Management spectrum (by clinical state):</strong> from drainage + bowel rest + antibiotics, to laparotomy with repair/resection/proximal diversion/ostomy. Obvious leak with peritonitis or severe sepsis → immediate exploratory laparotomy or diagnostic laparoscopy. Asymptomatic radiographic leak → may need no treatment. Localized abscess, non-toxic → abscess drainage + broad-spectrum antibiotics ± bowel rest. Small leaks (&lt;1 cm) with healthy tissue/minimal inflammation → simple repair + drainage. Severe peritonitis/edema/sepsis → diverting stoma. Low colorectal leak with localized inflammation → pelvic drains + diverting loop ileostomy. A proximal diverting stoma <strong>does not prevent</strong> a leak but mitigates its impact by diverting the fecal stream; pelvic anastomotic breakdown (often ischemic) → takedown with complete fecal diversion (colostomy/ileostomy).', ar: '<strong>طيف التدبير (حسب الحالة السريرية):</strong> من تفجير + إراحة أمعاء + صادّات، إلى فتح بطن مع إصلاح/استئصال/تحويل قريب/فغر. والتسريب الواضح مع التهاب صفاق أو إنتان شديد → فتح بطن استكشافي فوري أو تنظير بطن تشخيصي. والتسريب الشعاعي اللاعرضي → قد لا يحتاج علاجاً. والخراج الموضعي غير السمّي → تفجير خراج + صادّات واسعة ± إراحة أمعاء. والتسريبات الصغيرة (&lt;1 سم) بنسيج سليم/التهاب أدنى → إصلاح بسيط + تفجير. والتهاب الصفاق/الوذمة/الإنتان الشديد → فغر محوّل. والتسريب القولوني المستقيمي المنخفض مع التهاب موضعي → مفجّرات حوضية + فغر لفائفي عروي محوّل. والفغر المحوّل القريب <strong>لا يمنع</strong> التسريب لكن يُخفّف أثره بتحويل التيار البرازي؛ وانهيار المفاغرة الحوضية (غالباً إقفاري) → إزالتها مع تحويل برازي تامّ (فغر قولون/لفائفي).' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ النواسير المعوية (ECF)',
          title: { en: 'Intestinal fistulas (incl. enterocutaneous)', ar: 'النواسير المعوية (بما فيها المعوي الجلدي)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'A fistula = abnormal communication between two epithelialized surfaces. GI fistulas arise from the intestinal wall or biliary/pancreatic ducts and connect to organs/intestine (<strong>internal</strong>) or the abdominal wall (<strong>external</strong>). <strong>75%–85% are iatrogenic/traumatic</strong> (faulty technique, handling injury, adhesiolysis, fascial closure, percutaneous drainage). Classified internal, external, or mixed (≥2 hollow viscera + cutaneous connection, almost always with an abscess).', ar: 'الناسور = اتصال شاذ بين سطحين مُظهّرين. والنواسير الهضمية تنشأ من جدار الأمعاء أو القنوات الصفراوية/البنكرياسية وتتصل بالأعضاء/الأمعاء (<strong>داخلي</strong>) أو جدار البطن (<strong>خارجي</strong>). و<strong>75%–85% علاجية المنشأ/رضّية</strong> (تقنية خاطئة، أذية مناولة، تحرير التصاقات، إغلاق لفافي، تفجير عبر الجلد). وتُصنّف داخلية أو خارجية أو مختلطة (≥2 حشاء أجوف + اتصال جلدي، وغالباً دائماً مع خراج).' },
              { en: '<strong>ECFs</strong> (external) are the most common type — usually from prior abdominal surgery complications (anastomotic leak, bowel injury, iatrogenic injury, exposure to large defects or prosthetic mesh). The <strong>ileum is the most common ECF site</strong>. <strong>Proximal ECFs (small bowel) = high output; distal (colon) = low output.</strong> Colocutaneous fistulas also occur with diverticulitis, cancer, IBD, appendicitis, radiation. Aortoenteric fistulas = erosion of prosthetic aortic grafts into adjacent viscera (usually duodenum). <strong>24-hour output is the most important determinant</strong> of physiologic impact (fluid/electrolytes) and guides management.', ar: '<strong>النواسير المعوية الجلدية (ECF)</strong> (خارجية) أشيع نوع — عادةً من مضاعفات جراحة بطنية سابقة (تسريب مفاغرة، أذية أمعاء، أذية علاجية، تعرّض لعيوب كبيرة أو شبكة صنعية). و<strong>اللفائفي أشيع موقع لـECF</strong>. و<strong>النواسير القريبة (أمعاء دقيقة) = عالية الصبيب؛ والبعيدة (قولون) = منخفضة الصبيب.</strong> والنواسير القولونية الجلدية تحدث أيضاً مع التهاب الرتوج والسرطان وداء الأمعاء الالتهابي والتهاب الزائدة والإشعاع. والنواسير الأبهرية المعوية = تآكل طعوم أبهرية صنعية في الحشى المجاور (عادةً الاثناعشري). و<strong>صبيب 24 ساعة هو أهمّ محدِّد</strong> للأثر الفيزيولوجي (سوائل/شوارد) ويوجّه التدبير.' },
              { en: '<strong>Presentation:</strong> may be delayed return of bowel function with controlled enteric drainage from a drain and minimal infection signs — but <strong>sepsis is the most common complication</strong> (fever, tachycardia, high WBC, purulent leakage, then enteric contents from the incision). ECF diagnosis is usually obvious (enteric drainage through skin/vagina); internal fistulas (e.g., colovesical) are subtler and need imaging/endoscopy. <strong>Nonhealing predictors:</strong> large adjacent abscess, fistula tract &lt;2 cm long, enteral defect &gt;1 cm, certain origins (stomach, lateral duodenum, ligament of Treitz, ileum), concurrent pancreatic fistula, malnutrition, or adjacent infection.', ar: '<strong>التظاهر:</strong> قد يكون تأخّر عودة وظيفة الأمعاء مع نزّ معوي مضبوط من مفجّر وعلامات إنتان أدنى — لكن <strong>الإنتان أشيع مضاعفة</strong> (حمّى، تسرّع قلب، ارتفاع كريات بيض، نزّ قيحي، ثم محتويات معوية من الشقّ). وتشخيص ECF عادةً واضح (نزّ معوي عبر الجلد/المهبل)؛ والنواسير الداخلية (مثل القولوني المثاني) أخفى وتحتاج تصويراً/تنظيراً. <strong>منبئات عدم الالتئام:</strong> خراج مجاور كبير، مسار ناسور &lt;2 سم طولاً، عيب معوي &gt;1 سم، مناشئ معيّنة (المعدة، الاثناعشري الجانبي، رباط Treitz، اللفائفي)، ناسور بنكرياسي مرافق، سوء تغذية، أو إنتان مجاور.' },
              { en: '<strong>Diagnosis imaging:</strong> CT abdomen/pelvis (drain concerning collections); diagnosis made when oral contrast leaks or enteric contents drain. Also fistulogram (external) or upper/lower GI series (internal) — fistulograms give length/origin, predicting spontaneous closure. <strong>Prevention:</strong> healthy bowel for anastomosis, preop mechanical bowel prep, preop intraluminal/systemic antibiotics, sound anastomotic technique, nutritional optimization.', ar: '<strong>تصوير التشخيص:</strong> طبقي بطن/حوض (تفجير التجمّعات المقلقة)؛ ويُشخَّص حين يتسرّب الظليل الفموي أو تُفجَّر محتويات معوية. وأيضاً تصوير الناسور (خارجي) أو سلسلة هضمية علوية/سفلية (داخلي) — وتصوير الناسور يعطي الطول/المنشأ ويتنبّأ بالإغلاق التلقائي. <strong>الوقاية:</strong> أمعاء سليمة للمفاغرة، تحضير أمعاء ميكانيكي قبل العملية، صادّات داخل اللمعة/جهازية قبل العملية، تقنية مفاغرة سليمة، تحسين تغذوي.' },
              { en: '<strong>Treatment goals:</strong> control sepsis, prevent fluid/electrolyte depletion, manage drainage, protect skin, and enhance healing via nutrition (TPN + enteral feeding as tolerated). After sepsis control: NPO, NG decompression, ± PPIs/H2 blockers to cut gastric secretions. <strong>Octreotide (somatostatin analogue)</strong> may reduce output and healing time; <strong>infliximab</strong> (anti-TNF-α) helps closure in Crohn disease. Measure basal output, then trial enteral feeding — if output jumps, make NPO and start TPN. Low-output/colonic fistulas benefit from enteral nutrition (faster closure, less pneumonia, better barrier function, less recurrence), but enteral feeding usually needs ≥122 cm of bowel; high-output/complex cases often need long-term TPN.', ar: '<strong>أهداف العلاج:</strong> ضبط الإنتان، منع نضوب السوائل/الشوارد، تدبير النزّ، حماية الجلد، وتعزيز الالتئام بالتغذية (تغذية وريدية كاملة + معوية بحسب التحمّل). وبعد ضبط الإنتان: صيام، تخفيف ضغط أنفي معدي، ± PPIs/حاصرات H2 لخفض المفرزات المعدية. و<strong>أوكتريوتيد (نظير سوماتوستاتين)</strong> قد يُنقص الصبيب وزمن الالتئام؛ و<strong>إنفليكسيماب</strong> (مضادّ TNF-α) يساعد الإغلاق في داء كرون. قِس الصبيب القاعدي، ثم جرّب التغذية المعوية — وإن قفز الصبيب، فصِم وابدأ تغذية وريدية كاملة. والنواسير منخفضة الصبيب/القولونية تستفيد من التغذية المعوية (إغلاق أسرع، ذات رئة أقل، وظيفة حاجزة أفضل، نكس أقل)، لكن التغذية المعوية تحتاج عادةً ≥122 سم أمعاء؛ والحالات عالية الصبيب/المعقّدة غالباً تحتاج تغذية وريدية طويلة الأمد.' },
              { en: '<strong>Wound care:</strong> enteric spillage severely excoriates skin — output &gt;500 mL/day usually needs a pouch system; &lt;50 mL/day can be managed with dressings/skin barriers (stomahesives, fibrin sealants, wound systems, negative-pressure wound therapy). <strong>Surgery timing:</strong> most spontaneous closures happen in the first 4 weeks, so give at least <strong>8 weeks</strong> before considering surgery. Indications for surgery: persistent drainage, sepsis, or abscess. Delay until intra-abdominal and systemic conditions are optimized — peritoneal reaction peaks at 10–21 days and lasts ≥6–8 weeks; sometimes delaying 3–6 months lets inflammation subside and the patient be optimized. Surgery is technically demanding: resect the tract + surrounding skin, extensive adhesiolysis, examine all bowel to exclude distal pathology, resect fistula + end-to-end anastomosis (diverting ostomies for low rectal fistulas); many need abdominal wall reconstruction (component separation, bioabsorbable mesh, acellular dermal prostheses).', ar: '<strong>العناية بالجرح:</strong> الانسكاب المعوي يُسحّج الجلد بشدّة — والصبيب &gt;500 مل/يوم عادةً يحتاج نظام كيس؛ و&lt;50 مل/يوم يُدبَّر بضمادات/حواجز جلدية (لواصق فغر، صموغ فيبرين، أنظمة جروح، علاج جرح بالضغط السلبي). <strong>توقيت الجراحة:</strong> معظم الإغلاقات التلقائية في أول 4 أسابيع، فامنح ≥<strong>8 أسابيع</strong> قبل التفكير بالجراحة. واستطبابات الجراحة: نزّ مستمر، إنتان، أو خراج. وأخّرها حتى تتحسّن الحالة داخل البطن والجهازية — فالارتكاس الصفاقي يبلغ ذروته عند 10–21 يوماً ويدوم ≥6–8 أسابيع؛ وأحياناً يدع التأخير 3–6 أشهر الالتهاب يهدأ والمريض يُحسَّن. والجراحة شاقّة تقنياً: استئصال المسار + الجلد المحيط، تحرير التصاقات واسع، فحص كل الأمعاء لاستبعاد آفة بعيدة، استئصال الناسور + مفاغرة نهاية لنهاية (فغرات محوّلة للنواسير المستقيمية المنخفضة)؛ وكثيرون يحتاجون إعادة بناء جدار البطن (فصل المكوّنات، شبكة قابلة للامتصاص حيوياً، بدائل أدمية لاخلوية).' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ الناسور البنكرياسي بعد العملية (POPF)',
          title: { en: 'Postoperative pancreatic fistula (POPF)', ar: 'الناسور البنكرياسي بعد العملية (POPF)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Occurs after pancreaticoduodenectomy (<strong>10%–15%</strong>) and mid/distal pancreatectomy (<strong>20%–30%</strong>), plus percutaneous drainage (esp. ductal disconnection syndrome), left renal/adrenal surgery, splenic surgery, and splenic-flexure mobilization. It is serious — it can cascade into delayed gastric emptying, abdominal infections, false aneurysms, and bleeding; <strong>postoperative pancreatic hemorrhage (PPH)</strong> is the most fatal (3%–20% of patients; mortality up to 20%–50%).', ar: 'يحدث بعد استئصال البنكرياس والاثناعشري (<strong>10%–15%</strong>) واستئصال البنكرياس المتوسّط/البعيد (<strong>20%–30%</strong>)، إضافةً للتفجير عبر الجلد (خاصة متلازمة انفصال القناة)، جراحة الكلية/الكظر اليسرى، جراحة الطحال، وتحرير الثنية الطحالية. وهو خطير — قد يتسلسل إلى تأخّر إفراغ معدي، إنتانات بطنية، أمّهات دم كاذبة، ونزف؛ و<strong>النزف البنكرياسي بعد العملية (PPH)</strong> أفتكها (3%–20% من المرضى؛ وفيات تصل 20%–50%).' },
              { en: '<strong>ISGPF grading:</strong> <strong>Grade A</strong> = biochemical leak, no clinical impact. <strong>Grade B</strong> = clinical impact requiring changed management (therapeutic agents, less-invasive treatments, or percutaneous/endoscopic/angiographic intervention). <strong>Grade C</strong> = leads to reoperation, single/multiple organ failure, or death. The factor most consistently predictive of grade C = <strong>soft glandular texture</strong>; others: male sex, small duct (&lt;3 mm), BMI ≥25, preop albumin &lt;3.0 g/mL, high intraoperative blood loss, operative time ≥480 min.', ar: '<strong>تصنيف ISGPF:</strong> <strong>الدرجة A</strong> = تسريب كيميائي حيوي بلا أثر سريري. <strong>الدرجة B</strong> = أثر سريري يستلزم تغيير التدبير (عوامل علاجية، علاجات أقل توغّلاً، أو تدخّل عبر الجلد/تنظيري/تصويري وعائي). <strong>الدرجة C</strong> = تؤدّي لإعادة جراحة أو فشل عضو مفرد/متعدّد أو وفاة. وأكثر عامل يتنبّأ بالدرجة C باطّراد = <strong>قوام غدّي رخو</strong>؛ وأخرى: ذكورة، قناة صغيرة (&lt;3 مم)، BMI ≥25، ألبومين قبل العملية &lt;3.0 غ/مل، فقد دم كبير أثناء العملية، زمن عملية ≥480 دقيقة.' },
              { en: '<strong>Anastomotic technique matters:</strong> &gt;50 pancreaticojejunostomy (PJ) methods exist. The most used: end-to-end invagination PJ (intact stump inserted into jejunum) and end-to-side duct-to-mucosa PJ (challenging in narrow ducts/soft pancreas). Recent data favor the <strong>Blumgart anastomosis</strong> (combining duct-to-mucosa with end-to-side invagination) — superior in reducing grade C POPF, reoperation, and 90-day mortality. PJ stenting (external vs internal) remains controversial.', ar: '<strong>تقنية المفاغرة مهمّة:</strong> توجد &gt;50 طريقة لمفاغرة البنكرياس-الصائم (PJ). والأكثر استخداماً: PJ انغماسية نهاية لنهاية (إدخال الجذمور السليم في الصائم) وPJ قناة-لمخاطية نهاية لجانب (صعبة في القنوات الضيّقة/البنكرياس الرخو). والبيانات الحديثة تُفضّل <strong>مفاغرة Blumgart</strong> (تجمع القناة-للمخاطية مع الانغماس نهاية لجانب) — أفضل في تقليل POPF درجة C وإعادة الجراحة ووفيات 90 يوماً. ووضع دعامة في PJ (خارجية مقابل داخلية) يبقى جدلياً.' },
              { en: '<strong>Treatment by grade:</strong> conservative usually suffices for A and B (nutritional support, somatostatin analogues, adequate drainage). Grades B and C may need interventional (endoscopic/percutaneous) therapy, and some need reoperation. Adequate <strong>drainage</strong> is fundamental (routine abdominal, percutaneous CT/US-guided, or internal via endoscopic-ultrasound duct stenting); combined with nutrition, antibiotics, and secretion inhibition, most recover without complications. Persistent fistula, bleeding, abscess, sepsis, or critical conditions after nonsurgical management → surgery: debridement and open drainage, completion pancreatectomy, revision of the anastomosis, Roux-en-Y fistula-tract jejunostomy, or bridge stent technique.', ar: '<strong>العلاج حسب الدرجة:</strong> المحافظ يكفي عادةً للـA وB (دعم تغذوي، نظائر سوماتوستاتين، تفجير كافٍ). والدرجتان B وC قد تحتاجان علاجاً تداخلياً (تنظيري/عبر الجلد)، وبعضها يحتاج إعادة جراحة. والتفجير الكافي أساسي (بطني روتيني، عبر الجلد بتوجيه طبقي/صدى، أو داخلي عبر دعامة قناة بالصدى التنظيري)؛ ومع التغذية والصادّات وكبت الإفراز، يتعافى معظمهم بلا مضاعفات. والناسور المستمرّ أو النزف أو الخراج أو الإنتان أو الحالات الحرجة بعد التدبير غير الجراحي → جراحة: تنضير وتفجير مفتوح، استئصال بنكرياس متمّم، مراجعة المفاغرة، فغر صائمي لمسار الناسور بطريقة Roux-en-Y، أو تقنية الدعامة الجسرية.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 13) أذية الطريق الصفراوي (BDI) ===================== */
    {
      id: 'bdi',
      title: { en: 'Bile Duct Injuries', ar: 'أذيات الطريق الصفراوي' },
      intro: { en: 'Source: Sabiston 22e, Ch.26 — Bile Duct Injuries (Strasberg classification, Table 26.8).', ar: 'المصدر: Sabiston ط22، فصل 26 — أذيات الطريق الصفراوي (تصنيف Strasberg، جدول 26.8).' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Bile duct injury (BDI) is the <strong>most common severe, problematic complication of gallbladder surgery</strong>. A major BDI during cholecystectomy is uncommon (~<strong>3/1000</strong>), but these often-preventable injuries can be devastating with high morbidity/mortality. Rates vary by approach: <strong>open cholecystectomy &lt;0.2%; laparoscopic 0.2%–0.8%</strong>. The classic mechanism is <strong>misidentifying the common bile duct (CBD) as the cystic duct</strong> during laparoscopic cholecystectomy.`,
            ar: `أذية الطريق الصفراوي (BDI) هي <strong>أشيع مضاعفة شديدة ومُشكِلة لجراحة المرارة</strong>. والأذية الكبرى أثناء استئصال المرارة غير شائعة (~<strong>3/1000</strong>)، لكن هذه الأذيات القابلة للوقاية غالباً قد تكون مدمّرة بمراضة/وفيات عالية. والمعدّلات تتباين حسب المقاربة: <strong>الاستئصال المفتوح &lt;0.2%؛ التنظيري 0.2%–0.8%</strong>. والآلية الكلاسيكية هي <strong>الخلط بين القناة الجامعة (CBD) والقناة المرارية</strong> أثناء الاستئصال التنظيري.`
          }
        },
        {
          type: 'card', hy: '★ عوامل الخطر والوقاية',
          title: { en: 'Risk factors & prevention', ar: 'عوامل الخطر والوقاية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Risk factors</strong> (patient, local, learning-curve): variable/anomalous biliary anatomy (a short wide cystic duct, or one running parallel to the common hepatic duct, brings cystic and CBD into close approximation); aberrant/distorted anatomy from inflammation; excessive cephalad fundic retraction; excessive cautery; tenting of the common duct from excessive lateral infundibular retraction (→ tear); severe obesity, prior hepatobiliary surgery, or underlying liver disease (impair visualization).', ar: '<strong>عوامل الخطر</strong> (مريض، موضعي، منحنى تعلّم): تشريح صفراوي متغيّر/شاذ (قناة مرارية قصيرة عريضة، أو موازية للقناة الكبدية المشتركة، تُقرّب المرارية والجامعة)؛ تشريح شاذ/مشوّه من الالتهاب؛ سحب قعر مفرط نحو الرأس؛ كيّ مفرط؛ شدّ القناة الجامعة من سحب وحشي مفرط للقمع (→ تمزّق)؛ بدانة شديدة، جراحة كبدية صفراوية سابقة، أو مرض كبدي كامن (تُضعف الرؤية).' },
              { en: '<strong>Prevention:</strong> most surgeons use the <strong>"critical view of safety"</strong>; intraoperative cholangiography helps identify biliary anatomy; <strong>indocyanine green near-infrared fluorescence imaging</strong> visualizes the biliary tract in real time to help avoid injury.', ar: '<strong>الوقاية:</strong> معظم الجرّاحين يستخدمون <strong>«المنظر الحرج للأمان»</strong>؛ وتصوير الأقنية أثناء العملية يساعد على تحديد التشريح الصفراوي؛ و<strong>التصوير بالفلورة بالأشعّة تحت الحمراء القريبة بالإندوسيانين الأخضر</strong> يُظهر الطريق الصفراوي آنياً للمساعدة على تجنّب الأذية.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ الكشف والتشخيص',
          title: { en: 'Detection & diagnosis', ar: 'الكشف والتشخيص' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Less than one-third</strong> of iatrogenic BDIs are detected intraoperatively. If found intraoperatively, the surgeon must judge whether they have the training/staff/resources to manage it. If proceeding → cholangiography to delineate anatomy and plan; if they cannot safely repair → <strong>no further dissection/conversion</strong>, just drain and transfer to an experienced center (placing a cholangiogram catheter into the injury, if easy, helps the next team).', ar: '<strong>أقل من ثلث</strong> أذيات الطريق الصفراوي العلاجية تُكتشَف أثناء العملية. وإن اكتُشفت أثناءها، فعلى الجرّاح أن يحكم إن كان لديه التدريب/الكادر/الموارد لتدبيرها. وإن تابع → تصوير أقنية لتحديد التشريح والتخطيط؛ وإن تعذّر الإصلاح الآمن → <strong>لا مزيد من التشريح/التحويل</strong>، فقط فجّر وحوّل لمركز خبير (ووضع قثطار تصوير أقنية في الأذية، إن سهُل، يساعد الفريق التالي).' },
              { en: '<strong>Most BDIs are diagnosed late.</strong> Patients often present nonspecifically: vague abdominal pain, nausea/vomiting, low-grade fever (from uncontrolled bile leak into the peritoneum). Some present with sepsis from bile peritonitis, jaundice, or an intra-abdominal abscess. Ligation/early stricture → cholangitis and jaundice; excessive cautery/laser near the common duct → strictures manifesting as recurrent cholangitis, obstructive jaundice, or secondary biliary cirrhosis. <strong>Cholangiography is the gold standard</strong>; HIDA scan screens for bile leaks; ultrasound and CT detect fluid collections and ductal dilatation.', ar: '<strong>معظم أذيات الطريق الصفراوي تُشخَّص متأخّرة.</strong> ويتظاهر المرضى غالباً بشكل غير نوعي: ألم بطني مبهم، غثيان/إقياء، حمّى خفيفة (من تسرّب صفراوي غير مضبوط للصفاق). وبعضهم بإنتان من التهاب صفاق صفراوي، يرقان، أو خراج داخل بطني. والربط/التضيّق الباكر → التهاب أقنية صفراوية ويرقان؛ والكيّ/الليزر المفرط قرب القناة الجامعة → تضيّقات تتظاهر بالتهاب أقنية متكرّر، يرقان انسدادي، أو تشمّع صفراوي ثانوي. و<strong>تصوير الأقنية هو المعيار الذهبي</strong>؛ ومسح HIDA يفحص تسرّبات الصفراء؛ والصدى والطبقي يكشفان التجمّعات والتوسّع القنوي.' }
            ]}
          ]
        },
        {
          type: 'table', hy: '★★ تصنيف Strasberg لأذية الطريق الصفراوي (جدول 26.8)',
          caption: { en: 'Strasberg classification of bile duct injury', ar: 'تصنيف Strasberg لأذية الطريق الصفراوي' },
          headers: [ { en: 'Type', ar: 'النمط' }, { en: 'Definition', ar: 'التعريف' } ],
          rows: [
            [ 'A', { en: 'Leak from the cystic duct or small ducts in the gallbladder/liver bed', ar: 'تسريب من القناة المرارية أو قنيّات صغيرة في سرير المرارة/الكبد' } ],
            [ 'B', { en: 'Occlusion of an aberrant right hepatic duct', ar: 'انسداد قناة كبدية يمنى شاذّة' } ],
            [ 'C', { en: 'Transection (without ligation) of an aberrant right hepatic duct → leakage', ar: 'قطع (دون ربط) قناة كبدية يمنى شاذّة → تسريب' } ],
            [ 'D', { en: 'Lateral injury to a bile duct involving &lt;50% of the circumference', ar: 'أذية جانبية لقناة صفراوية تشمل &lt;50% من المحيط' } ],
            [ 'E', { en: 'Strictures of the common hepatic duct (subdivided by proximal extent):', ar: 'تضيّقات القناة الكبدية المشتركة (مُقسّمة حسب الامتداد القريب):' } ],
            [ 'E1', { en: 'Common-duct stump &gt;2 cm', ar: 'جذمور القناة الجامعة &gt;2 سم' } ],
            [ 'E2', { en: 'Common-duct stump &lt;2 cm', ar: 'جذمور القناة الجامعة &lt;2 سم' } ],
            [ 'E3', { en: 'Stricture at the confluence', ar: 'تضيّق عند الملتقى' } ],
            [ 'E4', { en: 'Confluence destroyed → separation of right & left hepatic ducts', ar: 'تدمير الملتقى → انفصال القناتين الكبديتين اليمنى واليسرى' } ],
            [ 'E5', { en: 'Aberrant right hepatic duct injury + concomitant common-hepatic-duct stricture', ar: 'أذية قناة كبدية يمنى شاذّة + تضيّق مرافق للقناة الكبدية المشتركة' } ]
          ]
        },
        {
          type: 'card', hy: '★ العلاج حسب نمط Strasberg',
          title: { en: 'Treatment by Strasberg type', ar: 'العلاج حسب نمط Strasberg' },
          blocks: [
            { type: 'paragraph', html: {
              en: `Treatment ranges from simple drainage to full biliary reconstruction; regardless of timing, <strong>refer all cases to specialized centers</strong>.`,
              ar: `يتراوح العلاج من تفجير بسيط إلى إعادة بناء صفراوية كاملة؛ وبغضّ النظر عن التوقيت، <strong>حوّل كل الحالات لمراكز متخصّصة</strong>.`
            }},
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Type A:</strong> monitor a previously placed drain for spontaneous closure; endoscopic stenting across the lesion seals the leak and reduces pressure; exploration/washout if peritonitis or worsening sepsis.', ar: '<strong>النمط A:</strong> راقب مفجّراً موضوعاً مسبقاً لإغلاق تلقائي؛ والدعامة التنظيرية عبر الآفة تسدّ التسريب وتُخفّض الضغط؛ واستكشاف/غسل إن وُجد التهاب صفاق أو إنتان متفاقم.' },
              { en: '<strong>Type B</strong> (minimal pain, mildly elevated LFTs): manage conservatively/monitor; if cholangitis from obstruction → drain the segment (percutaneous transhepatic cholangiogram with a biliary drain, or hepaticojejunostomy); segmental resection if significant atrophy. <strong>Type C:</strong> similar — percutaneous drainage for spontaneous closure and to prevent biliary peritonitis; hepaticojejunostomy or hepatectomy rarely.', ar: '<strong>النمط B</strong> (ألم أدنى، ارتفاع خفيف بوظائف الكبد): دبّر محافظاً/راقب؛ وإن وُجد التهاب أقنية من انسداد → فجّر القطعة (تصوير أقنية عبر الكبد عبر الجلد مع مفجّر صفراوي، أو مفاغرة كبدية صائمية)؛ واستئصال قطعي إن وُجد ضمور مهمّ. <strong>النمط C:</strong> مشابه — تفجير عبر الجلد للإغلاق التلقائي ومنع التهاب الصفاق الصفراوي؛ ومفاغرة كبدية صائمية أو استئصال كبد نادراً.' },
              { en: '<strong>Type D</strong> (partial CBD injury): small injuries without devascularization → close with a drain left in place + endoscopic sphincterotomy and stent; if devascularized → repair with a drain (anticipating leak); endoscopic stenting + IR drain is an alternative (esp. postoperative injuries). <strong>Type E</strong> (identified at injury): repair end-to-end with a T-tube (external) or Y-tube (into duodenum); if a tension-free anastomosis is impossible → <strong>Roux-en-Y hepaticojejunostomy</strong> (preferred reconstruction); with friable tissue/dense adhesions where hepaticojejunostomy is not feasible → a pedicled omental patch as a temporary repair pending definitive reconstruction.', ar: '<strong>النمط D</strong> (أذية جزئية للقناة الجامعة): الأذيات الصغيرة دون نقص تروية → أغلِق مع ترك مفجّر + بضع مصرّة تنظيري ودعامة؛ وإن وُجد نقص تروية → أصلِح مع مفجّر (توقّعاً للتسريب)؛ والدعامة التنظيرية + مفجّر الأشعّة التداخلية بديل (خاصة الأذيات بعد العملية). <strong>النمط E</strong> (مُكتشَف عند الأذية): أصلِح نهاية لنهاية مع أنبوب T (خارجي) أو أنبوب Y (إلى الاثناعشري)؛ وإن تعذّرت مفاغرة بلا شدّ → <strong>مفاغرة كبدية صائمية Roux-en-Y</strong> (الإعادة المفضّلة)؛ ومع نسيج هشّ/التصاقات كثيفة يتعذّر فيها المفاغرة الكبدية الصائمية → رقعة ثربية معنقَلة كإصلاح مؤقّت بانتظار إعادة بناء نهائية.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 14) المضاعفات العصبية — الهذيان ===================== */
    {
      id: 'neuro',
      title: { en: 'Neurologic Complications — Postoperative Delirium', ar: 'المضاعفات العصبية — الهذيان بعد العملية' },
      intro: { en: 'Source: Sabiston 22e, Ch.26 — Neurologic Complications: Postoperative Delirium.', ar: 'المصدر: Sabiston ط22، فصل 26 — المضاعفات العصبية: الهذيان بعد العملية.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Delirium = acute mental dysfunction with a wide range of neuropsychiatric symptoms: <strong>disturbed consciousness and changed cognition</strong> (memory deficit, disorientation, language/perceptual disturbance) that develops <strong>over a short time, fluctuates through the day</strong>, and is not explained by preexisting dementia or neurodegeneration. It is especially common in the elderly and multifactorial. <strong>Postoperative delirium (POD) incidence is 15%–53%</strong> in elderly surgical patients and is a major source of morbidity.`,
            ar: `الهذيان = خلل عقلي حاد بطيف واسع من الأعراض العصبية النفسية: <strong>اضطراب وعي وتغيّر إدراك</strong> (عجز ذاكرة، تشوّش توجّه، اضطراب لغة/إدراك حسّي) يتطوّر <strong>خلال وقت قصير، ويتموّج عبر اليوم</strong>، ولا يُفسَّر بخرف سابق أو تنكّس عصبي. وهو شائع خاصةً لدى المسنّين ومتعدّد العوامل. و<strong>معدّل الهذيان بعد العملية (POD) 15%–53%</strong> لدى المسنّين الجراحيين، وهو مصدر مراضة كبير.`
          }
        },
        {
          type: 'card', hy: '★ الإمراض وعوامل الخطر',
          title: { en: 'Pathogenesis & risk factors', ar: 'الإمراض وعوامل الخطر' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Hypotheses:</strong> neuroinflammation (infection or surgical stress), altered blood-brain-barrier permeability, poor cerebral perfusion, neuroendocrine/neurotransmitter imbalance (especially cholinergic), cerebral atrophy, and reduced cognitive reserve in the elderly.', ar: '<strong>الفرضيات:</strong> التهاب عصبي (إنتان أو إجهاد جراحي)، تبدّل نفوذية الحاجز الدموي الدماغي، رداءة تروية دماغية، اختلال عصبي صمّاوي/ناقلات عصبية (خاصة الكولينرجي)، ضمور دماغي، ونقص الاحتياطي المعرفي لدى المسنّين.' },
              { en: '<strong>Patient-related:</strong> advanced age (&gt;65), multiple comorbidities, malnutrition, polypharmacy, prior cerebral infarction, chronic renal/hepatic disease, depression, anxiety. <strong>Environment/interventions:</strong> hospital noise, sleep disruption (light/dark cycle, waking for vitals/meds), the ICU, and devices (NG tubes, drains, Foley catheters, endotracheal tubes). <strong>Other contributors:</strong> pain, infection, hypoxia, dehydration, anemia, emotional/physical stress, sleep deprivation, anticholinergics and benzodiazepines, and physical restraints.', ar: '<strong>متعلّقة بالمريض:</strong> تقدّم العمر (&gt;65)، أمراض مرافقة متعدّدة، سوء تغذية، تعدّد أدوية، احتشاء دماغي سابق، داء كلوي/كبدي مزمن، اكتئاب، قلق. <strong>البيئة/التداخلات:</strong> ضجيج المستشفى، اضطراب النوم (دورة الضوء/الظلام، الإيقاظ للعلامات/الأدوية)، العناية المشدّدة، والأجهزة (أنابيب أنفية معدية، مفجّرات، قثاطر فولي، أنابيب رغامية). <strong>مساهمون آخرون:</strong> ألم، إنتان، نقص أكسجة، تجفاف، فقر دم، إجهاد عاطفي/جسدي، حرمان نوم، مضادات كولينية وبنزوديازيبينات، وقيود جسدية.' },
              { en: '<strong>Onset/types:</strong> POD mostly appears <strong>within 5 days</strong> postoperatively; symptoms are acute, fluctuate over 24 h, and are often reversible (sleep alteration: daytime drowsiness, nighttime insomnia; psychomotor changes with lucid intervals). It can be <strong>hyperactive</strong> (agitation, anger, restlessness, verbal/physical aggression, mood lability), <strong>hypoactive</strong> (lethargy, inattention, flat mood, somnolence, decreased response — more common and more often missed), or both.', ar: '<strong>البدء/الأنماط:</strong> POD يظهر غالباً <strong>خلال 5 أيام</strong> بعد العملية؛ والأعراض حادّة، تتموّج خلال 24 ساعة، وغالباً قابلة للانعكاس (تبدّل نوم: نعاس نهاري، أرق ليلي؛ تغيّرات حركية نفسية مع فترات صحو). وقد يكون <strong>مفرط النشاط</strong> (هياج، غضب، تململ، عدوانية لفظية/جسدية، تقلّب مزاج)، أو <strong>ناقص النشاط</strong> (خمول، قلّة انتباه، مزاج مسطّح، نعاس، نقص استجابة — أشيع وأكثر فواتاً)، أو كليهما.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'success', hy: '★★ الوقاية',
          html: {
            en: `Some risk factors are fixed (age, operation type, anesthetic choice), but many are <strong>modifiable</strong>: correct nutrition, anemia, volume status, and hydration before surgery; <strong>avoid anticholinergics and benzodiazepines</strong> unless high-risk for alcohol withdrawal or severe anxiety; prevent deep sedation (EEG-guided anesthesia depth, or dexmedetomidine for light ICU sedation); ensure adequate multimodal analgesia (add non-opioids when possible); remove physical restraints (Foley, ET tubes, drains) and leave the ICU as soon as possible; routinely check responsiveness/arouse patients on rounds (especially elderly) to catch hypoactive cases; minimize sleep disturbance and adjust the room (access to windows for circadian rhythm); involve family in daily care and encourage early mobilization.`,
            ar: `بعض عوامل الخطر ثابتة (العمر، نوع العملية، اختيار المخدّر)، لكن كثيراً منها <strong>قابل للتعديل</strong>: صحّح التغذية وفقر الدم والحجم والإماهة قبل الجراحة؛ و<strong>تجنّب مضادات الكولين والبنزوديازيبينات</strong> ما لم يكن خطر سحب الكحول أو القلق الشديد عالياً؛ امنع التركين العميق (عمق تخدير موجّه بـEEG، أو ديكسميديتوميدين للتركين الخفيف في العناية)؛ أمّن تسكيناً متعدّد الأنماط كافياً (أضِف غير الأفيونات حين أمكن)؛ انزع القيود الجسدية (فولي، أنابيب رغامية، مفجّرات) وغادِر العناية بأسرع وقت؛ افحص الاستجابة/أيقظ المرضى روتينياً في الجولات (خاصة المسنّين) لالتقاط الحالات ناقصة النشاط؛ قلّل اضطراب النوم وعدّل الغرفة (وصول لنوافذ للإيقاع اليوماوي)؛ وأشرِك العائلة في الرعاية اليومية وشجّع التحريك الباكر.`
          }
        },
        {
          type: 'card', hy: '★ التدبير عند حدوث الهذيان',
          title: { en: 'Management once delirium occurs', ar: 'التدبير عند حدوث الهذيان' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Ensure patient/staff safety and do a comprehensive assessment (exam, labs) to find treatable causes: <strong>MI, stroke, seizure, electrolyte imbalance, hypoxia, hypothermia, hypoglycemia, acidosis</strong>.', ar: 'أمّن سلامة المريض/الكادر وأجرِ تقييماً شاملاً (فحص، تحاليل) لإيجاد أسباب قابلة للعلاج: <strong>احتشاء، سكتة، اختلاج، اختلال شوارد، نقص أكسجة، انخفاض حرارة، نقص سكر، حُماض</strong>.' },
              { en: 'Absent a treatable medical cause, <strong>non-pharmacologic interventions are preferred</strong>: cognitive reorientation, reducing sleep disturbance, optimizing nutrition/fluids/oxygenation, providing hearing and vision aids, and more.', ar: 'في غياب سبب طبّي قابل للعلاج، <strong>التداخلات غير الدوائية مفضّلة</strong>: إعادة توجيه معرفي، تقليل اضطراب النوم، تحسين التغذية/السوائل/الأكسجة، توفير معينات سمع وبصر، وغيرها.' },
              { en: '<strong>Reserve drugs</strong> for patients unresponsive to non-pharmacologic measures or hyperactive patients at risk of harming self/others/caregivers. <strong>Antipsychotics</strong> (haloperidol, olanzapine, quetiapine) for hyperactive POD; <strong>gabapentin</strong> to prevent alcohol withdrawal; <strong>benzodiazepines</strong> to treat alcohol/benzodiazepine withdrawal. Use the smallest dose, titrate as needed, for the shortest duration; monitor closely and follow up after discharge to assess cognition.', ar: '<strong>احجز الأدوية</strong> لمن لا يستجيب للتدابير غير الدوائية أو لمفرطي النشاط المهدِّدين لأنفسهم/غيرهم/المقدّمين. و<strong>مضادات الذهان</strong> (هالوبيريدول، أولانزابين، كويتيابين) للهذيان مفرط النشاط؛ و<strong>غابابنتين</strong> لمنع سحب الكحول؛ و<strong>البنزوديازيبينات</strong> لعلاج سحب الكحول/البنزوديازيبينات. واستخدم أصغر جرعة، عيّرها حسب الحاجة، ولأقصر مدّة؛ وراقب عن كثب وتابِع بعد الخروج لتقييم الإدراك.' }
            ]}
          ]
        }
      ]
    }
  ],

  /* ===== أهم النقاط (مراجعة سريعة) — تظهر في كل النسخ ===== */
  keypoints: {
    center: { en: 'Surgical Complications — Key Points', ar: 'المضاعفات الجراحية — أهم النقاط' },
    branches: [
      { icon: '🗂️', title: { en: 'Grading & CCI', ar: 'التصنيف وCCI' }, items: [
        { en: 'Clavien-Dindo: I basic Rx · II drugs (incl. transfusion/TPN) · III intervention (IIIa no GA / IIIb GA) · IV ICU (IVa single / IVb multiorgan) · V death', ar: 'Clavien-Dindo: I علاج أساسي · II أدوية (يشمل نقل دم/تغذية وريدية) · III تدخّل (IIIa دون تخدير عام / IIIb مع) · IV عناية مشدّدة (IVa عضو مفرد / IVb متعدّد) · V وفاة' },
        { en: 'CCI® sums ALL complications into one 0–100 score; Accordion extends recording to 100 days', ar: 'CCI® يجمع كل المضاعفات في درجة 0–100؛ وAccordion يمدّ التسجيل إلى 100 يوم' }
      ]},
      { icon: '🔥', title: { en: 'Fever & lines', ar: 'الحمّى والخطوط' }, items: [
        { en: 'Fever <48 h = inflammatory/SIRS; ≥72 h = infection. Atelectasis = most common early-fever cause', ar: 'حمّى <48 سا = التهابية/SIRS؛ ≥72 سا = إنتان. والانخماص أشيع سبب للحمّى الباكرة' },
        { en: 'CRBSI = most common nosocomial bacteremia; <10 d extraluminal, >10 d endoluminal; remove line if inflamed/immunocompromised', ar: 'CRBSI أشيع تجرثم دم مستشفوي؛ <10 أيام خارج اللمعة، >10 داخلها؛ انزع الخط إن التهب/مع نقص مناعة' }
      ]},
      { icon: '🫁', title: { en: 'Respiratory & VTE', ar: 'تنفّسية وخثار' }, items: [
        { en: 'Pneumonitis (sterile acid, pH 2.5) = supportive; pneumonia = antibiotics. Hold GLP-1 agonists pre-op', ar: 'التهاب رئة (حمض عقيم، pH 2.5) = داعم؛ ذات رئة = صادّات. أوقِف ناهضات GLP-1 قبل العملية' },
        { en: 'DVT → venous duplex; PE → CT pulmonary angiography; D-dimer useless after surgery', ar: 'DVT → صدى مزدوج وريدي؛ PE → طبقي أوعية رئوية؛ الد-دايمر عديم الفائدة بعد الجراحة' }
      ]},
      { icon: '❤️', title: { en: 'Cardiac', ar: 'قلبية' }, items: [
        { en: '65% of PMI is silent (POISE); RCRI ≥2 = elevated risk; continue β-blockers/aspirin/statin', ar: '65% من الاحتشاء حول العملية صامت (POISE)؛ RCRI ≥2 خطر مرتفع؛ تابِع حاصرات بيتا/أسبرين/ستاتين' },
        { en: 'Postop AF within 3 days: rate control; anticoagulate if onset ≥48 h or CHA₂DS₂-VASc ≥2', ar: 'الرجفان الأذيني بعد العملية خلال 3 أيام: ضبط معدّل؛ ميّع إن كان البدء ≥48 سا أو CHA₂DS₂-VASc ≥2' }
      ]},
      { icon: '🩻', title: { en: 'GI & renal', ar: 'هضمية وكلوية' }, items: [
        { en: 'Ileus = no transition point (colon recovers last, 3–5 d); obstruction = transition point, adhesions >90%', ar: 'علّوص = بلا نقطة انتقال (القولون يتعافى أخيراً 3–5 أيام)؛ انسداد = نقطة انتقال، الالتصاقات >90%' },
        { en: 'Anastomotic leak POD 5–7 (tachycardia/fever/pain); AKI by KDIGO; keep MAP >65', ar: 'تسريب المفاغرة اليوم 5–7 (تسرّع قلب/حمّى/ألم)؛ AKI بمعايير KDIGO؛ أبقِ MAP >65' }
      ]},
      { icon: '🧠', title: { en: 'C. diff · BDI · delirium', ar: 'المطثية · BDI · هذيان' }, items: [
        { en: 'C. diff: soap-and-water (spores resist alcohol); vancomycin or fidaxomicin first-line', ar: 'المطثية: ماء وصابون (الأبواغ تقاوم الكحول)؛ فانكومايسين أو فيداكسومايسين خط أول' },
        { en: 'BDI: critical view of safety; Strasberg E → Roux-en-Y hepaticojejunostomy. Delirium <5 d, hypoactive often missed', ar: 'BDI: المنظر الحرج للأمان؛ Strasberg E → مفاغرة كبدية صائمية Roux-en-Y. الهذيان <5 أيام، وناقص النشاط يُفات غالباً' }
      ]}
    ]
  },

  /* ===================== بنك الأسئلة ===================== */
  quizMeta: {
    title: 'بنك أسئلة — المضاعفات الجراحية (Sabiston فصل 26)',
    intro: 'أسئلة عالية العائد تغطّي كامل الفصل. اختر الإجابة ليظهر التفسير.'
  },
  quiz: [
    {
      type: 'اختيار من متعدد', category: 'التصنيف',
      q: 'مضاعفة بعد العملية احتاجت تدخّلاً تنظيرياً دون تخدير عام. ما درجة Clavien–Dindo؟',
      options: ['الدرجة II', 'الدرجة IIIa', 'الدرجة IIIb', 'الدرجة IVa'],
      correct: 1,
      exp: 'الدرجة IIIa = تدخّل جراحي/تنظيري/شعاعي دون تخدير عام. وIIIb مع تخدير عام، وII علاج دوائي، وIVa خلل عضو واحد مهدِّد للحياة.'
    },
    {
      type: 'اختيار من متعدد', category: 'التصنيف',
      q: 'أيّ العبارات يصف مشعر المضاعفات الشامل (CCI®) بدقّة؟',
      options: [
        'يأخذ بأشدّ مضاعفة فقط ويهمل الطفيفة',
        'يجمع كل مضاعفات المريض في درجة واحدة من 0 إلى 100',
        'يصنّف المضاعفات حسب الجهاز العضوي فقط',
        'بديل عن تصنيف Clavien–Dindo ولا يعتمد عليه'
      ],
      correct: 1,
      exp: 'CCI® مبني على Clavien–Dindo ويجمع كل المضاعفات في درجة واحدة 0 (لا شيء) إلى 100 (وفاة)، فيعكس العدد والشدّة معاً بدل أسوأ حدث فقط.'
    },
    {
      type: 'اختيار من متعدد', category: 'الحرارة',
      q: 'العلامتان المُمرضيّتان (pathognomonic) لانخفاض الحرارة على تخطيط القلب هما:',
      options: [
        'موجات T مدبّبة وتطاول PR',
        'ارتفاع نقطة J وموجة Osborn',
        'انخفاض ST وموجات U',
        'تطاول QT المعزول'
      ],
      correct: 1,
      exp: 'ارتفاع نقطة J وموجة Osborn (شَقّ/انحراف عند وصل QRS-ST) مُمرضيّتان لانخفاض الحرارة. وتحت 32°م يهبط الضغط والنتاج القلبي بوضوح.'
    },
    {
      type: 'اختيار من متعدد', category: 'الحمّى',
      q: 'حمّى تظهر في الساعة 24 بعد العملية (خلال أول 48 ساعة). السبب الأرجح:',
      options: [
        'إنتان جرثومي مؤكّد',
        'وسائط مُحرِّضة للالتهاب (SIRS)',
        'تسريب مفاغرة',
        'خراج داخل بطني'
      ],
      correct: 1,
      exp: 'الحمّى خلال أول 48 ساعة أرجحها من وسائط مُحرِّضة للالتهاب تقود استجابة حموية (SIRS)؛ أما الحمّى عند ≥72 ساعة فأرجحها إنتان.'
    },
    {
      type: 'صح/خطأ', category: 'الخطوط الوريدية',
      q: 'إنتان مجرى الدم المرتبط بالقثطار قصير الأمد (<10 أيام) يكون عادةً خارج اللمعة من جراثيم جلد موضع الإدخال، ويمكن الوقاية منه.',
      options: ['صح', 'خطأ'],
      correct: 0,
      exp: 'صح. الـCRBSI قصير الأمد (<10 أيام) خارج اللمعة من النبيت الجلدي عند موضع الإدخال (قابل للوقاية)؛ بينما طويل الأمد (>10 أيام) داخل اللمعة وقد يقود لإنتان وفشل أعضاء متعدّد.'
    },
    {
      type: 'اختيار من متعدد', category: 'تنفّسية',
      q: 'مريض استنشق محتوى معدياً حمضياً عقيماً (pH ~2). ما التدبير الأنسب لالتهاب الرئة الاستنشاقي (Mendelson)؟',
      options: [
        'صادّات واسعة الطيف فوراً لكل الحالات',
        'علاج داعم (أكسجين، مصّ، دعم تنفّسي) دون صادّات روتينية',
        'تنظير قصبي علاجي إجباري لكل مريض',
        'كورتيكوستيرويدات جرعة عالية'
      ],
      correct: 1,
      exp: 'التهاب الرئة الاستنشاقي (المحتوى عقيم حمضي) يُدبَّر داعماً غالباً دون صادّات؛ أما ذات الرئة الاستنشاقية (إنتانية) فتحتاج صادّات. ونقص الأكسجة أبكر وأوثق علامة.'
    },
    {
      type: 'اختيار من متعدد', category: 'تنفّسية',
      q: 'حسب توجيهات ASA، متى تُوقَف ناهضات مستقبل GLP-1 الأسبوعية قبل الجراحة الاختيارية؟',
      options: ['لا حاجة لإيقافها', 'قبل العملية بيوم', 'قبل العملية بأسبوع', 'صباح العملية فقط'],
      correct: 2,
      exp: 'اليومية تُوقَف قبل العملية بيوم، والأسبوعية بأسبوع. وإن لم تُوقَف، يُعامَل المريض باحتياطات «المعدة الممتلئة» لخطر الاستنشاق من تأخّر الإفراغ المعدي.'
    },
    {
      type: 'اختيار من متعدد', category: 'خثار',
      q: 'الاختيار التصويري الأمثل لتشخيص الصمّة الرئوية (PE) هو:',
      options: [
        'الصدى المزدوج الوريدي',
        'تصوير الأوعية الرئوية بالطبقي المحوري (CTPA)',
        'الد-دايمر',
        'صورة صدر بسيطة'
      ],
      correct: 1,
      exp: 'CTPA هو الاختيار للـPE. والصدى المزدوج الوريدي للـDVT. والد-دايمر حسّاس لكن غير نوعي وعديم الفائدة بعد الجراحة أو الرضّ.'
    },
    {
      type: 'اختيار من متعدد', category: 'قلبية',
      q: 'حسب تجربة POISE، أيّ عبارة صحيحة عن الاحتشاء العضلي القلبي حول العملية (PMI)؟',
      options: [
        'دائماً يترافق بألم صدري نموذجي',
        'نحو 65% من المرضى بلا أعراض إقفارية (صامت)',
        'لا يحدث خلال أول 48 ساعة',
        'لا قيمة للواسمات القلبية فيه'
      ],
      correct: 1,
      exp: 'نحو 65% من PMI صامت بلا أعراض إقفارية (POISE)؛ ومعظمه خلال 48 ساعة، وقد تكون الواسمات القلبية الشذوذ الوحيد. والوسيط من PMI للوفاة ~12 يوماً.'
    },
    {
      type: 'اختيار من متعدد', category: 'قلبية',
      q: 'في مشعر الخطر القلبي المنقّح (RCRI)، كم عدد عوامل الخطر التي تُعتبر عندها المخاطرة مرتفعة؟',
      options: ['عامل واحد', 'عاملان أو أكثر', 'ثلاثة عوامل بالضبط', 'أربعة عوامل أو أكثر'],
      correct: 1,
      exp: 'المرضى ذوو ≥2 عامل خطر مرتفعو الخطر. والعوامل الستّة: جراحة مرتفعة الخطر، داء قلبي إقفاري، قصور قلب، داء وعائي دماغي، علاج بالإنسولين، وكرياتينين >2 ملغ/دل.'
    },
    {
      type: 'اختيار من متعدد', category: 'كلوية',
      q: 'لتقليل خطر الأذية الكلوية الحادة حول العملية، ما هدف الضغط الشرياني الوسطي (MAP) أثناء التخدير عموماً؟',
      options: ['>45 ملم زئبق', '>55 ملم زئبق', '>65 ملم زئبق', 'لا أهمية للضغط الشرياني الوسطي'],
      correct: 2,
      exp: 'ضغط شرياني وسطي <60 ملم زئبق يرفع خطر AKI، فيُبقى MAP >65 ملم زئبق (أو 75–80 لدى مرتفعي الضغط)، مع صبيب بولي أثناء العملية ≥0.5 مل/كغ/سا.'
    },
    {
      type: 'اختيار من متعدد', category: 'هضمية',
      q: 'ما الذي يميّز العِلّوص بعد العملية عن الانسداد الميكانيكي على التصوير؟',
      options: [
        'العِلّوص يُظهر نقطة انتقال واضحة',
        'العِلّوص غازات منتشرة بلا نقطة انتقال؛ والانسداد له نقطة انتقال',
        'الانسداد الميكانيكي لا يُظهر نقطة انتقال أبداً',
        'لا فرق تصويري بينهما'
      ],
      correct: 1,
      exp: 'العِلّوص توقّف وظيفي بغازات منتشرة بلا نقطة انتقال (والقولون يتعافى أخيراً 3–5 أيام)؛ والانسداد الميكانيكي له نقطة انتقال، وسببه الأشيع الالتصاقات (>90% في الباكر).'
    },
    {
      type: 'اختيار من متعدد', category: 'هضمية',
      q: 'مريض بعد استئصال قولون في اليوم السادس: تسرّع قلب غير مفسّر، حمّى، ألم بطني متزايد، وارتفاع كريات بيض. أهمّ تشخيص يجب استبعاده:',
      options: ['عِلّوص فيزيولوجي', 'تسريب المفاغرة', 'احتباس بول', 'انخماص'],
      correct: 1,
      exp: 'تسريب المفاغرة يتظاهر عادةً اليوم 5–7 بحمّى وتسرّع قلب وألم متزايد وارتفاع كريات بيض ونقص صبيب بولي. والاشتباه العالي ضروري لأن التأخير يُسوّئ النتائج.'
    },
    {
      type: 'صح/خطأ', category: 'هضمية/إنتان',
      q: 'في عدوى المطثية العسيرة، يكفي تعقيم اليدين بالمحاليل الكحولية لأن أبواغها حسّاسة للكحول.',
      options: ['صح', 'خطأ'],
      correct: 1,
      exp: 'خطأ. أبواغ المطثية العسيرة تقاوم الكحول، فيجب غسل اليدين بالماء والصابون والتنظيف بمحاليل قاتلة للأبواغ. وأدوية الخيار فانكومايسين أو فيداكسومايسين.'
    },
    {
      type: 'اختيار من متعدد', category: 'صفراوي',
      q: 'أذية الطريق الصفراوي من نمط Strasberg E (تضيّق القناة الكبدية المشتركة) عند تعذّر مفاغرة بلا شدّ، الإعادة المفضّلة هي:',
      options: [
        'خياطة أوّلية بسيطة فقط',
        'مفاغرة كبدية صائمية Roux-en-Y',
        'استئصال مرارة معاد',
        'دعامة تنظيرية وحدها بشكل نهائي'
      ],
      correct: 1,
      exp: 'في نمط E، عند تعذّر مفاغرة نهاية لنهاية بلا شدّ، تكون مفاغرة Roux-en-Y الكبدية الصائمية الخيار المفضّل. والوقاية تعتمد على «المنظر الحرج للأمان» وتصوير الأقنية.'
    },
    {
      type: 'اختيار من متعدد', category: 'عصبية',
      q: 'أيّ نمط من الهذيان بعد العملية يُفات تشخيصه غالباً، ومتى يظهر الهذيان عادةً؟',
      options: [
        'النمط مفرط النشاط؛ خلال 5 أيام',
        'النمط ناقص النشاط (خمول/قلّة انتباه)؛ خلال 5 أيام',
        'النمط مفرط النشاط؛ بعد أسبوعين',
        'النمط ناقص النشاط؛ خلال ساعة من العملية'
      ],
      correct: 1,
      exp: 'الهذيان ناقص النشاط (خمول، قلّة انتباه، نعاس) أشيع وأكثر فواتاً من مفرط النشاط. ويظهر الهذيان غالباً خلال 5 أيام بعد العملية، ويتموّج خلال 24 ساعة وغالباً قابل للانعكاس.'
    },
    {
      type: 'اختيار من متعدد', category: 'التصنيف',
      q: 'مريض بعد استئصال كبد: تجمّع صفراوي مُنتِن فُجِّر عبر الجلد. ما درجة Clavien–Dindo لهذا الحدث (كما في سيناريوهات Box 26.1)؟',
      options: ['الدرجة I', 'الدرجة II', 'الدرجة IIIa', 'الدرجة IIIb'],
      correct: 2,
      exp: 'التفجير عبر الجلد تدخّل شعاعي دون تخدير عام = الدرجة IIIa. ولو احتاج إعادة فتح بطن (تحت تخدير عام) لكان IIIb. وتُسنَد الدرجة لكل مضاعفة على حدة وفق أكثر علاج توغّلاً احتاجته.'
    },
    {
      type: 'صح/خطأ', category: 'التصنيف',
      q: 'مريضان: الأول لديه مضاعفة وحيدة من الدرجة IIIa، والثاني لديه مضاعفتان من الدرجة II. مشعر CCI® للأول دائماً أعلى لأن درجته أشدّ.',
      options: ['صح', 'خطأ'],
      correct: 1,
      exp: 'خطأ. CCI® يجمع كل المضاعفات لا الأسوأ فقط؛ ففي سيناريوهات Box 26.1 بلغ حدثان من الدرجة II (خثار + علّوص) CCI 29.6، متجاوزاً حدثاً مفرداً من الدرجة IIIa (CCI 26.2). فتعدّد المضاعفات الأخفّ قد يفوق مضاعفة وحيدة أشدّ.'
    },
    {
      type: 'اختيار من متعدد', category: 'تنفّسية',
      q: 'إمراض الاستنشاق المعدي ونتيجته يعتمدان على ثلاثة عوامل. أيّ مجموعة تذكرها بدقّة؟',
      options: [
        'طبيعة المادة المستنشَقة، وعمر المريض، ونوع التخدير',
        'طبيعة المادة المستنشَقة، وحجم حمض المعدة ودرجة حموضته، والحالة المناعية للمريض',
        'حجم المعدة، وزمرة الدم، وضغط الطريق الهوائي',
        'درجة الحموضة فقط دون أي عامل آخر'
      ],
      correct: 1,
      exp: 'تعتمد شدّة الأذية على طبيعة المادة المستنشَقة، وحجم حمض المعدة ودرجة حموضته (pH)، والحالة المناعية للمريض. وكلّما زادت الحموضة (pH <2.5) والكمية (>20 مل)، اشتدّ الضرر؛ ونقص الأكسجة أبكر علامة.'
    },
    {
      type: 'صح/خطأ', category: 'هضمية',
      q: 'القرحات الإجهادية آفات سطحية تلتئم غالباً بلا تبعات، لكنها نادراً قد تتغلغل بعمق أو تنثقب فتُسبّب التهاب صفاق.',
      options: ['صح', 'خطأ'],
      correct: 0,
      exp: 'صح. القرحات الإجهادية محصورة عادةً في مخاطية المعدة والاثناعشري القريب وتلتئم بلا تبعات، لكن نادراً قد يُسبّب التغلغل العميق أو الانثقاب التهاب صفاق. والوقاية بإبقاء pH اللمعة >3.5 (حاصرات H2، PPIs، سكرالفات، مضادات كولين).'
    }
  ]
};
