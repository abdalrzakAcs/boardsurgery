/* ============================================================
   مبادئ ما قبل وأثناء العمل الجراحي (Preoperative & Operative Principles)
   المصدر: Sabiston Textbook of Surgery, 22nd ed., Chapter 19
   المؤلفون: Moneme, Tsung, Adams & Zaydfudim
   ------------------------------------------------------------
   تغطية شاملة عميقة لكل أقسام الفصل وكل حقيقة فيه — بلا حذف ولا اختصار —
   بصياغة منظّمة (نوطة/جداول) من إنشائي، لا نسخ حرفي. ثنائية اللغة.
   ============================================================ */
window.LECTURE_DATA = {
  meta: {
    pageTitle: 'مبادئ ما قبل وأثناء الجراحة — تغطية كاملة — البورد الجراحي',
    brand: 'M Y · E X A M S',
    title: 'مبادئ ما قبل وأثناء العمل الجراحي — تغطية كاملة',
    subtitle: 'Preoperative & Operative Principles · Sabiston فصل 19 · Moneme, Tsung, Adams & Zaydfudim',
    metaItems: [
      { icon: '📋', text: 'فصل 19 — كامل ومعمّق' },
      { icon: '🩺', text: 'كل الأقسام والجداول والأرقام' },
      { icon: '🌐', text: 'إنكليزي ↔ عربي' }
    ],
    footer: {
      brand: 'M Y · E X A M S',
      line1: 'منصة تحضير البورد الجراحي',
      line2: 'المصدر: Sabiston Textbook of Surgery, 22nd ed., Ch.19 — تغطية كاملة مُعاد صياغتها للأغراض التعليمية'
    }
  },

  tabs: [
    { id: 'evaluation', icon: '🤝', label: { en: 'Surgical Evaluation', ar: 'التقييم الجراحي' } },
    { id: 'geriatric',  icon: '👴', label: { en: 'Geriatric Assessment', ar: 'تقييم المسنّ' } },
    { id: 'cardiac',    icon: '❤️', label: { en: 'Cardiovascular', ar: 'القلبي الوعائي' } },
    { id: 'pulmonary',  icon: '🫁', label: { en: 'Pulmonary', ar: 'الرئوي' } },
    { id: 'renalhep',   icon: '🫘', label: { en: 'Renal & Hepatobiliary', ar: 'الكلوي والكبدي' } },
    { id: 'heme',       icon: '🩸', label: { en: 'Hematologic', ar: 'الدموي' } },
    { id: 'endo',       icon: '🦋', label: { en: 'Endocrine & Nutrition', ar: 'الصمّاوي والتغذية' } },
    { id: 'protocols',  icon: '💊', label: { en: 'Preop Protocols', ar: 'بروتوكولات التحضير' } },
    { id: 'or',         icon: '🏥', label: { en: 'The Operating Room', ar: 'غرفة العمليات' } },
    { id: 'energy',     icon: '⚡', label: { en: 'Energy & Staplers', ar: 'الطاقة والخوّازات' } },
    { id: 'instability',icon: '🚨', label: { en: 'Intraoperative Instability', ar: 'عدم الاستقرار' } },
    { id: 'outpatient', icon: '🚪', label: { en: 'Outpatient Surgery', ar: 'الجراحة النهارية' } },
    { id: 'quiz',       icon: '📝', label: { en: 'Question Bank', ar: 'بنك الأسئلة' } }
  ],

  keypoints: {
    center: { en: 'Preoperative & Operative Principles', ar: 'مبادئ ما قبل وأثناء الجراحة' },
    branches: [
      { icon: '🎯', title: { en: 'Evaluation', ar: 'التقييم' }, items: [
        { en: '3 surgical objectives: prevention · control · palliation; Occam\'s razor', ar: '٣ أهداف جراحية: وقاية · سيطرة · تلطيف؛ موسى أوكام' },
        { en: 'ASA I–VI (+E); NSQIP SRC = 20 variables, 18 outcomes; informed consent 6 elements', ar: 'ASA I–VI (+E)؛ حاسبة NSQIP = 20 متغيّراً، 18 مخرجاً؛ الموافقة 6 عناصر' }
      ]},
      { icon: '❤️', title: { en: 'Cardiac risk', ar: 'الخطر القلبي' }, items: [
        { en: 'RCRI (6 factors); functional capacity ≥4 METs → proceed', ar: 'مشعر RCRI (٦ عوامل)؛ السعة ≥4 METs → تابِع' },
        { en: 'Delay elective: 14d balloon · 30d BMS · 6mo DES (min 3mo)', ar: 'أجّل الانتقائي: 14ي بالون · 30ي BMS · 6أشهر DES (حد أدنى 3)' }
      ]},
      { icon: '🫁', title: { en: 'Pulmonary', ar: 'الرئوي' }, items: [
        { en: 'PPCs ~6% post-abdominal; stop smoking ≥4wk; ARISCAT (7 factors)', ar: 'PPCs ~6% بعد البطن؛ أوقف التدخين ≥4أسابيع؛ ARISCAT (7 عوامل)' },
        { en: 'STOP-BANG ≥5 → high OSA risk; CHF > COPD as predictor', ar: 'STOP-BANG ≥5 → خطر OSA عالٍ؛ قصور القلب > COPD كمنبئ' }
      ]},
      { icon: '🩸', title: { en: 'Heme & liver', ar: 'الدموي والكبد' }, items: [
        { en: 'Transfuse Hgb <7 (cardiac <8); warfarin stop 5d; DOAC 24–48h', ar: 'انقل Hgb <7 (قلبي <8)؛ وارفارين أوقف 5ي؛ DOAC 24–48سا' },
        { en: 'Child-Pugh / MELD; MELD>20 → >50% mortality; cirrhosis A/B/C ≈10/20/60%', ar: 'Child-Pugh / MELD؛ MELD>20 → وفيات >50%؛ تشمّع A/B/C ≈10/20/60%' }
      ]},
      { icon: '💊', title: { en: 'Protocols & OR', ar: 'البروتوكولات والغرفة' }, items: [
        { en: 'Antibiotic ≤60 min before incision, stop ≤24h; fasting 2/6/8h', ar: 'صاد ≤60 دقيقة قبل الشق، يُوقف ≤24سا؛ صيام 2/6/8سا' },
        { en: 'Normothermia >36°C; chlorhexidine-alcohol; clip not shave', ar: 'تطبيع الحرارة >36°م؛ كلورهيكسيدين-كحول؛ قصّ لا حلق' }
      ]},
      { icon: '🚨', title: { en: 'Instability', ar: 'عدم الاستقرار' }, items: [
        { en: 'MH → dantrolene 2.5 mg/kg; first sign ↑end-tidal CO₂', ar: 'فرط الحرارة الخبيث → دانترولين 2.5 ملغ/كغ؛ أبكر علامة ↑CO₂ نهاية الزفير' },
        { en: 'Gas embolus → terminate source, supine CPR; hemorrhage = blood products not crystalloid', ar: 'صمّة غازية → أوقف المصدر، إنعاش بالاستلقاء؛ نزف = منتجات دم لا بلّوراني' }
      ]}
    ]
  },

  sections: [
    /* ===================== 1) التقييم الجراحي ===================== */
    {
      id: 'evaluation',
      title: { en: 'Principles of Surgical Evaluation', ar: 'مبادئ التقييم الجراحي' },
      intro: { en: 'Source: Sabiston 22e, Ch.19 — Patient-Surgeon Relationship, Surgical Objectives, Triage, Risk Assessment, Informed Consent.', ar: 'المصدر: Sabiston ط22، فصل 19 — علاقة المريض-الجرّاح، الأهداف الجراحية، الفرز، تقييم الخطر، الموافقة المستنيرة.' },
      blocks: [
        {
          type: 'subheading', text: { en: 'Patient–Surgeon Relationship', ar: 'علاقة المريض-الجرّاح' }
        },
        {
          type: 'paragraph',
          html: {
            en: `The cornerstone of the relationship is <strong>clear, precise, unambiguous communication</strong> establishing mutual expectations and trust. The first encounter usually arises from a new diagnosis (professional referral or self-referral). The history & physical — whether elective or urgent/emergent — should first aim to <strong>confirm or refute the suspected diagnosis</strong>; reviewing relevant labs and imaging lets the experienced surgeon mentally re-create the clinical context preceding presentation. Further management is driven by the <strong>differential diagnosis</strong>: when the differential contains items of <em>equipoise</em> that demand distinct treatments, additional investigations are warranted to distinguish them.`,
            ar: `حجر الأساس هو <strong>التواصل الواضح الدقيق غير الملتبس</strong> الذي يُرسي التوقّعات المتبادلة والثقة. واللقاء الأول ينشأ عادةً من تشخيص جديد (إحالة مهنية أو ذاتية). والقصة والفحص — انتقائياً كان أم عاجلاً/إسعافياً — يجب أن يهدفا أولاً إلى <strong>تأكيد أو نفي التشخيص المشتبه</strong>؛ ومراجعة الفحوص والتصوير ذات الصلة تتيح للجرّاح الخبير أن يُعيد ذهنياً بناء السياق السريري السابق للمراجعة. والتدبير اللاحق يقوده <strong>التشخيص التفريقي</strong>: فحين يحوي التفريقي بنوداً <em>متكافئة</em> تتطلّب علاجات متمايزة، تُستطبّ استقصاءات إضافية للتمييز بينها.` }
        },
        {
          type: 'info-box', variant: 'success', hy: '★ موسى أوكام',
          html: {
            en: `<strong>Occam's razor (parsimony)</strong> governs surgical diagnosis: pursue only studies with a <strong>high likelihood of producing actionable results</strong>. Avoid tests with a <strong>near-perfect pretest probability</strong> (they add nothing) and tests <strong>unlikely to alter treatment</strong>. Once the diagnosis is secured, define the <em>objective</em> and <em>urgency</em> of potential surgical therapy.`,
            ar: `<strong>موسى أوكام (مبدأ الاقتصاد)</strong> يحكم التشخيص الجراحي: اطلب فقط الفحوص ذات <strong>الاحتمال العالي بإنتاج نتائج قابلة للتنفيذ</strong>. وتجنّب الفحوص ذات <strong>الاحتمال القبلي شبه المؤكّد</strong> (لا تُضيف شيئاً) والفحوص التي <strong>يُستبعَد أن تُغيّر العلاج</strong>. وحالما يُؤمَّن التشخيص، حدّد <em>هدف</em> و<em>إلحاح</em> العلاج الجراحي المحتمل.` }
        },
        {
          type: 'subheading', text: { en: 'The Three Surgical Objectives', ar: 'الأهداف الجراحية الثلاثة' }
        },
        {
          type: 'table', hy: '★ الأهداف الجراحية الثلاثة',
          caption: { en: 'Disease prevention vs control vs palliation', ar: 'وقاية مقابل سيطرة مقابل تلطيف' },
          headers: [ { en: 'Objective', ar: 'الهدف' }, { en: 'Meaning', ar: 'المعنى' }, { en: 'Examples', ar: 'أمثلة' } ],
          rows: [
            [ { en: 'Disease prevention', ar: 'الوقاية من المرض' }, { en: 'Preempt a disease process before it manifests', ar: 'استباق المرض قبل ظهوره' }, { en: 'Prophylactic mastectomy/colectomy/pancreatectomy/thyroidectomy for heritable cancer; endarterectomy for asymptomatic carotid stenosis; appendectomy during Ladd procedure (malrotation)', ar: 'استئصال ثدي/قولون/بنكرياس/درق وقائي للسرطانات الوراثية؛ استئصال باطنة السباتي اللاعرضي؛ استئصال زائدة ضمن إجراء Ladd (سوء الدوران)' } ],
            [ { en: 'Disease control', ar: 'السيطرة على المرض' }, { en: 'Address an ongoing process; partial/complete resolution expected', ar: 'معالجة عملية جارية؛ يُتوقّع زوال جزئي/كامل' }, { en: 'Resection for malignancy; cholecystectomy for acute cholecystitis; enterolysis for bowel obstruction; bypass for vascular occlusion; knee replacement for arthritis', ar: 'استئصال خباثة؛ استئصال مرارة في التهابها الحاد؛ تحرير أمعاء لانسداد؛ مجازة لانسداد وعائي؛ استبدال ركبة للفصال' } ],
            [ { en: 'Symptom palliation', ar: 'تلطيف الأعراض' }, { en: 'Improve quality of life rather than cure', ar: 'تحسين جودة الحياة لا الشفاء' }, { en: 'Proximal decompression for malignant bowel obstruction; gastrojejunostomy for unresectable pancreatic cancer with gastric outlet obstruction', ar: 'تخفيف ضغط قريب لانسداد أمعاء خبيث؛ مفاغرة معدية صائمية لسرطان بنكرياس غير قابل للاستئصال مع انسداد مخرج المعدة' } ]
          ]
        },
        {
          type: 'paragraph',
          html: {
            en: `Achieving a <strong>joint understanding of objectives and expectations</strong> improves satisfaction and outcomes. <strong>Inadequate communication of an operation's objective precludes informed consent</strong> and can have dramatic negative implications for perioperative decision-making.`,
            ar: `تحقيق <strong>فهم مشترك للأهداف والتوقّعات</strong> يُحسّن الرضا والمخرجات. و<strong>التواصل الناقص لهدف العملية يُبطل الموافقة المستنيرة</strong> وقد تكون له تداعيات سلبية جسيمة على قرارات حول العمل الجراحي.` }
        },
        {
          type: 'subheading', text: { en: 'Elective, Urgent & Emergent Indications', ar: 'الاستطبابات: انتقائي، عاجل، إسعافي' }
        },
        {
          type: 'table', hy: '★ فرز الاستطباب',
          caption: { en: 'Triage of surgical urgency', ar: 'فرز إلحاح الجراحة' },
          headers: [ { en: 'Category', ar: 'الفئة' }, { en: 'Definition & timing', ar: 'التعريف والتوقيت' } ],
          rows: [
            [ { en: 'Elective', ar: 'انتقائي' }, { en: 'Preoperative evaluation completed in a separate encounter, then scheduled. NSQIP excludes inpatients, ED referrals, and direct clinic transfers from "elective"', ar: 'اكتمل التقييم قبل الجراحي في لقاء منفصل ثم جُدوِل. ويستثني NSQIP المرضى الداخليين وإحالات الطوارئ والتحويلات المباشرة من العيادة من «الانتقائي»' } ],
            [ { en: 'Urgent', ar: 'عاجل' }, { en: 'Ill-defined middle category. New TACS (WSES, 2023, Delphi-validated): ideal time to surgery between immediate and within 4 days of diagnosis (old TACS 2013 used 48 h)', ar: 'فئة وسطى غير محدّدة جيداً. تصنيف TACS الجديد (WSES، 2023، مُتحقَّق بـDelphi): الوقت المثالي بين الفوري وخلال 4 أيام من التشخيص (TACS القديم 2013 استخدم 48 ساعة)' } ],
            [ { en: 'Emergent', ar: 'إسعافي' }, { en: 'Ongoing acute process with risk of rapid deterioration; delay threatens outcome. In NSQIP, emergency cases show superior mortality-prediction accuracy AND higher observed-to-expected ratios', ar: 'عملية حادة جارية مع خطر تدهور سريع؛ التأخير يهدّد النتيجة. وفي NSQIP تُظهر الحالات الإسعافية دقّة أعلى في تنبّؤ الوفيات ونسبة ملاحَظ:متوقَّع أعلى' } ]
          ]
        },
        {
          type: 'paragraph',
          html: {
            en: `<strong>Recognizing urgency is one of the first steps</strong> of preoperative evaluation because it shapes subsequent decision-making, counseling, investigatory testing, and perioperative management. Accurate categorization also matters for quality reporting.`,
            ar: `<strong>التعرّف على الإلحاح من أوائل خطوات</strong> التقييم قبل الجراحي لأنه يُشكّل القرارات اللاحقة والتوجيه والاستقصاء والتدبير حول العمل الجراحي. والتصنيف الدقيق مهمّ أيضاً لتقارير الجودة.` }
        },
        {
          type: 'subheading', text: { en: 'Risk Assessment — ASA & NSQIP', ar: 'تقييم الخطر — ASA وNSQIP' }
        },
        {
          type: 'paragraph',
          html: {
            en: `Risk assessment impacts <strong>the decision to operate, choice of operation, perioperative management, and goals-of-care discussions</strong>. It lets prohibitively high-risk patients be protected from inappropriate operations and borderline-risk patients be medically optimized; it also guides resource allocation (monitoring, ICU, consultations) and enables risk-adjusted multi-institutional comparisons.`,
            ar: `يؤثّر تقييم الخطر في <strong>قرار الجراحة واختيار العملية والتدبير حول العمل ومناقشات أهداف الرعاية</strong>. ويتيح حماية المرضى ذوي الخطورة العالية المانعة (prohibitively high risk) من إجراء عمليات غير مناسبة، وتحسين المرضى الحدّيين طبياً؛ كما يوجّه توزيع الموارد (المراقبة، العناية المركّزة، الاستشارات) ويُمكّن المقارنات متعدّدة المؤسّسات المعدّلة للخطر.` }
        },
        {
          type: 'table', hy: '★★ تصنيف ASA للحالة الفيزيائية',
          caption: { en: 'ASA Physical Status (Table 19.1) — introduced 1941', ar: 'تصنيف ASA للحالة الفيزيائية (جدول 19.1) — قُدِّم 1941' },
          headers: [ { en: 'Class', ar: 'الصنف' }, { en: 'Definition', ar: 'التعريف' }, { en: 'Adult examples', ar: 'أمثلة بالغين' } ],
          rows: [
            [ 'ASA I', { en: 'Normal healthy patient', ar: 'مريض سليم طبيعي' }, { en: 'Healthy, nonsmoking, no/minimal alcohol', ar: 'سليم، غير مدخّن، كحول معدوم/قليل' } ],
            [ 'ASA II', { en: 'Mild systemic disease, no functional limitation', ar: 'مرض جهازي خفيف بلا تحديد وظيفي' }, { en: 'Current smoker, social drinker, pregnancy, obesity BMI 30–40, well-controlled DM/HTN, mild lung disease', ar: 'مدخّن حالي، شارب اجتماعي، حمل، بدانة BMI 30–40، سكري/ضغط مضبوط، داء رئوي خفيف' } ],
            [ 'ASA III', { en: 'Severe systemic disease, substantive functional limitation', ar: 'مرض جهازي شديد مع تحديد وظيفي جوهري' }, { en: 'Poorly controlled DM/HTN, COPD, morbid obesity BMI ≥40, active hepatitis, alcohol dependence, pacemaker, moderate ↓EF, ESRD on dialysis, MI/CVA/TIA/CAD >3 months ago', ar: 'سكري/ضغط سيّئ الضبط، COPD، بدانة مرضية BMI ≥40، التهاب كبد فعّال، اعتماد كحول، ناظمة، ↓EF متوسّط، ESRD على تحال، MI/CVA/TIA/CAD منذ >3 أشهر' } ],
            [ 'ASA IV', { en: 'Severe disease, constant threat to life', ar: 'مرض شديد، تهديد دائم للحياة' }, { en: 'MI/CVA/TIA/CAD <3 months; ongoing ischemia or severe valve dysfunction; severe ↓EF; shock; sepsis; DIC; ESRD not on regular dialysis', ar: 'MI/CVA/TIA/CAD منذ <3 أشهر؛ إقفار مستمر أو خلل صمّامي شديد؛ ↓EF شديد؛ صدمة؛ إنتان؛ DIC؛ ESRD بلا تحال منتظم' } ],
            [ 'ASA V', { en: 'Moribund; not expected to survive without operation', ar: 'محتضر؛ لا يُتوقّع بقاؤه دون العملية' }, { en: 'Ruptured AAA/thoracic aneurysm, massive trauma, intracranial bleed with mass effect, ischemic bowel + cardiac pathology/MODS', ar: 'تمزّق أمّ دم أبهرية/صدرية، رضّ هائل، نزف داخل قحف مع أثر كتلة، أمعاء إقفارية + مرض قلبي/فشل أعضاء متعدّد' } ],
            [ 'ASA VI', { en: 'Declared brain-dead; organs removed for donation', ar: 'موت دماغي معلَن؛ تُؤخذ الأعضاء للتبرّع' }, { en: '"E" suffix = emergency (delay → significant ↑threat to life/body part). ASA VE ≈ ~20% early mortality', ar: 'لاحقة "E" = إسعافي (التأخير → ↑تهديد كبير للحياة/العضو). ASA VE ≈ ~20% وفيات باكرة' } ]
          ]
        },
        {
          type: 'card', hy: '★ حاسبة NSQIP للخطر الجراحي (SRC)',
          title: { en: 'ACS NSQIP Surgical Risk Calculator', ar: 'حاسبة ACS NSQIP للخطر الجراحي' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Developed <strong>2013</strong> from >500 NSQIP hospitals; uses <strong>20 preoperative patient-level variables</strong> + CPT-coded procedure risk; recalibrated <strong>2016</strong> (now >5 million cases, 874 hospitals; free at riskcalculator.facs.org).', ar: 'طُوِّرت <strong>2013</strong> من >500 مستشفى NSQIP؛ تستخدم <strong>20 متغيّراً قبل جراحياً على مستوى المريض</strong> + خطر الإجراء برموز CPT؛ أُعيدت معايرتها <strong>2016</strong> (الآن >5 ملايين حالة، 874 مستشفى؛ مجانية على riskcalculator.facs.org).' },
              { en: 'Reports <strong>18 specific/composite 30-day outcomes</strong>: serious complication, any complication, pneumonia, cardiac complication, SSI, UTI, VTE, renal failure, colon ileus, colon anastomotic leak, readmission, return to OR, death, discharge to nursing/rehab, predicted length of stay, plus 3 "T" CPT-linked (vascular lower-extremity wound, pancreatectomy delayed gastric emptying, proctectomy ileus).', ar: 'تُصدِر <strong>18 مخرجاً نوعياً/مركّباً خلال 30 يوماً</strong>: اختلاط خطير، أي اختلاط، ذات رئة، اختلاط قلبي، انتان موضع جراحة، انتان بولي، خثار وريدي، فشل كلوي، عِلّوص قولوني، تسرّب مفاغرة قولونية، إعادة قبول، عودة للعمليات، وفاة، خروج لتمريض/تأهيل، طول إقامة متوقّع، إضافةً لـ3 مخرجات "T" مرتبطة بـCPT (جرح وعائي بالطرف السفلي، تأخّر إفراغ معدي بعد استئصال بنكرياس، عِلّوص بعد استئصال مستقيم).' },
              { en: 'Discrimination is strong (c-statistic >0.75 for all; <strong>>0.9 for 30-day mortality</strong>). A pediatric SRC exists (~200,000 cases, 67 hospitals, 382 CPT codes). It is designed for <strong>counseling/consent only</strong> — it does NOT account for intraoperative findings and cannot replace institution/surgeon-specific data.', ar: 'التمييز قوي (c-statistic >0.75 للجميع؛ <strong>>0.9 لوفيات 30 يوماً</strong>). وتوجد حاسبة أطفال (~200,000 حالة، 67 مستشفى، 382 رمز CPT). وهي مصمّمة <strong>للتوجيه/الموافقة فقط</strong> — لا تحسب الموجودات أثناء العمل ولا تُغني عن بيانات المؤسّسة/الجرّاح.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'info',
          html: {
            en: `<strong>Risk-tool taxonomy:</strong> ① <strong>categorical scales</strong> — easy, subjective (e.g., ASA PS); ② <strong>risk scores</strong> — combine several multivariable-chosen predictors for one outcome (e.g., MELD); ③ <strong>prediction models</strong> — advanced statistics on large datasets (e.g., NSQIP SRC). Very-low-risk outpatient procedures carry death risk <strong>< 1 in 50,000</strong>; high-risk operations in critically ill patients can routinely exceed <strong>20% mortality</strong>.`,
            ar: `<strong>تصنيف أدوات الخطر:</strong> ① <strong>مقاييس فئوية</strong> — سهلة، ذاتية (مثل ASA PS)؛ ② <strong>درجات خطر</strong> — تجمع عدّة منبئات مختارة متعدّدة المتغيّرات لمخرج واحد (مثل MELD)؛ ③ <strong>نماذج تنبّؤ</strong> — إحصاء متقدّم على بيانات ضخمة (مثل NSQIP SRC). والإجراءات النهارية منخفضة الخطر جداً خطر وفاتها <strong>أقل من 1:50,000</strong>؛ والعمليات عالية الخطورة لدى الحرجين قد تتجاوز روتينياً <strong>20% وفيات</strong>.` }
        },
        {
          type: 'subheading', text: { en: 'Informed Consent', ar: 'الموافقة المستنيرة' }
        },
        {
          type: 'paragraph',
          html: {
            en: `Surgeons have an <strong>ethical obligation</strong> to pursue informed consent. It requires comprehensive, transparent communication of perioperative risks and benefits, understanding the patient's <strong>goals of care</strong>, and <strong>shared decision-making</strong> with patient and family. The surgeon must thoroughly grasp the technical operation, the most probable perioperative course, and potential pitfalls — avoiding technical jargon. The greatest impediment is the <strong>knowledge gap</strong>; decision aids, visual/written materials, and risk calculators improve patient knowledge and satisfaction.`,
            ar: `على الجرّاحين <strong>التزام أخلاقي</strong> بالسعي للموافقة المستنيرة. وهي تتطلّب تواصلاً شاملاً شفافاً لمخاطر وفوائد حول العمل، وفهم <strong>أهداف رعاية</strong> المريض، و<strong>قراراً مشتركاً</strong> مع المريض والعائلة. وعلى الجرّاح أن يستوعب تماماً العملية تقنياً والمسار الأرجح والمزالق المحتملة — مع تجنّب المصطلحات التقنية. وأكبر عائق هو <strong>فجوة المعرفة</strong>؛ وأدوات القرار والمواد المرئية/المكتوبة وحاسبات الخطر تُحسّن معرفة المريض ورضاه.` }
        },
        {
          type: 'ordered-list', hy: '★ العناصر الستة لمناقشة الموافقة',
          items: [
            { en: 'The disease diagnosis', ar: 'تشخيص المرض' },
            { en: 'The proposed procedure', ar: 'الإجراء المقترح' },
            { en: 'Procedure-related risks', ar: 'المخاطر المتعلّقة بالإجراء' },
            { en: 'Likelihood of success of the procedure', ar: 'احتمال نجاح الإجراء' },
            { en: 'Mental capacity of the patient', ar: 'الأهلية العقلية للمريض' },
            { en: 'Alternative treatment options (including no treatment)', ar: 'خيارات العلاج البديلة (بما فيها عدم العلاج)' }
          ]
        }
      ]
    },

    /* ===================== 2) تقييم المسنّ ===================== */
    {
      id: 'geriatric',
      title: { en: 'Assessment of Geriatric Surgical Patients', ar: 'تقييم المريض المسنّ الجراحي' },
      intro: { en: 'Source: Sabiston 22e, Ch.19 — CGA, cognition/delirium, depression, medications, frailty, counseling.', ar: 'المصدر: Sabiston ط22، فصل 19 — التقييم الشيخوخي الشامل، الإدراك/الهذيان، الاكتئاب، الأدوية، الهشاشة، التوجيه.' },
      blocks: [
        {
          type: 'info-box', variant: 'info', hy: '★ لماذا المسنّون مختلفون',
          html: {
            en: `Adults >65 will rise from <strong>13% to ~23% of the US population by 2030</strong>. Geriatric patients already account for <strong>>40% of hospital days</strong>, <strong>one-third of inpatient procedures</strong>, and <strong>~half of inpatient charges</strong>. <strong>Chronologic age alone is an inaccurate marker of surgical risk</strong> — a combination of age, comorbidities, and functional/cognitive decline defines the "geriatric" patient.`,
            ar: `سيرتفع البالغون >65 من <strong>13% إلى ~23% من سكان أمريكا بحلول 2030</strong>. ويشكّل المسنّون أصلاً <strong>>40% من أيام الاستشفاء</strong>، و<strong>ثلث الإجراءات الداخلية</strong>، و<strong>~نصف الفواتير الداخلية</strong>. و<strong>العمر الزمني وحده مؤشّر غير دقيق للخطر الجراحي</strong> — فمزيج العمر والأمراض المرافقة والتدهور الوظيفي/الإدراكي يُعرّف المريض «المسنّ».` }
        },
        {
          type: 'paragraph',
          html: {
            en: `The <strong>comprehensive geriatric assessment (CGA)</strong> — first used in the 1980s–90s in medical inpatient/long-term outpatient settings — is a multidomain review (medical, mental health, functional capacity, social, environmental). It improved independent living, physical function, and long-term mortality; the most effective programs <strong>directly affect medical-care recommendations</strong>. The <strong>ACS NSQIP/AGS framework (Table 19.4)</strong> refocuses the CGA on operative/perioperative themes. A recent systematic review found CGA reduces procedural cancellation, surgical complications, and length of stay.`,
            ar: `<strong>التقييم الشيخوخي الشامل (CGA)</strong> — استُخدم أولاً في الثمانينيات–التسعينيات في المرضى الداخليين/العيادات طويلة الأمد — هو مراجعة متعدّدة الجوانب (طبية، صحة نفسية، سعة وظيفية، اجتماعية، بيئية). حسّن العيش المستقلّ والوظيفة الجسدية والوفيات بعيدة المدى؛ وأفعل البرامج هي التي <strong>تؤثّر مباشرةً في توصيات الرعاية الطبية</strong>. وإطار <strong>ACS NSQIP/AGS (جدول 19.4)</strong> يُعيد تركيز التقييم على المواضيع الجراحية/حول العمل. ووجدت مراجعة منهجية حديثة أنه يُقلّل إلغاء الإجراءات والاختلاطات الجراحية وطول الإقامة.` }
        },
        {
          type: 'card', hy: '★ قائمة ACS NSQIP/AGS للتقييم قبل الجراحة',
          title: { en: 'ACS NSQIP/AGS preoperative checklist', ar: 'قائمة ACS NSQIP/AGS قبل الجراحة' },
          blocks: [
            { type: 'ordered-list', items: [
              { en: 'Assess cognition & capacity to understand the anticipated surgery', ar: 'قيّم الإدراك والأهلية لفهم الجراحة المتوقّعة' },
              { en: 'Screen for depression', ar: 'افحص للاكتئاب' },
              { en: 'Identify risk factors for postoperative delirium', ar: 'حدّد عوامل خطر الهذيان بعد الجراحة' },
              { en: 'Screen for alcohol & other substance abuse/dependence', ar: 'افحص لتعاطي/إدمان الكحول والمواد' },
              { en: 'Perform preoperative cardiac evaluation per ACC/AHA algorithm', ar: 'أجرِ تقييماً قلبياً حسب خوارزمية ACC/AHA' },
              { en: 'Identify pulmonary complication risk factors & prevent them', ar: 'حدّد عوامل الخطر الرئوية واتّقِها' },
              { en: 'Document functional status & history of falls', ar: 'وثّق الحالة الوظيفية وقصة السقوط' },
              { en: 'Determine baseline frailty score', ar: 'حدّد درجة الهشاشة الأساسية' },
              { en: 'Assess nutritional status; intervene if at severe nutritional risk', ar: 'قيّم الحالة التغذوية؛ وتدخّل إن كان الخطر التغذوي شديداً' },
              { en: 'Take a detailed medication history; adjust perioperatively; watch polypharmacy', ar: 'خذ قصة دوائية مفصّلة؛ وعدّل حول العمل؛ وراقب تعدّد الأدوية' },
              { en: 'Determine treatment goals & expectations vs possible outcomes', ar: 'حدّد أهداف العلاج والتوقّعات مقابل المخرجات الممكنة' },
              { en: 'Determine family & social support system', ar: 'حدّد نظام الدعم العائلي والاجتماعي' },
              { en: 'Order appropriate elderly-focused preoperative diagnostics', ar: 'اطلب فحوصاً قبل جراحية مناسبة موجّهة للمسنّين' }
            ]}
          ]
        },
        {
          type: 'subheading', text: { en: 'Cognitive Impairment & Delirium', ar: 'الخلل الإدراكي والهذيان' }
        },
        {
          type: 'paragraph',
          html: {
            en: `<strong>Nearly 1 in 5 elderly patients have dementia or cognitive impairment.</strong> The framework recommends routine neurocognitive screening for any geriatric patient <strong>without a pre-existing diagnosis</strong>. The <strong>Mini-Cog</strong> (3-item recall + clock draw) is favored: strong evidence base, fast (<strong>~3 minutes</strong>), tests attention/executive function. Scoring: 1 point per recalled word (0–3) + 2 points for a normal clock (0 or 2); <strong>total 0–2 suggests impairment, 3–5 suggests no impairment</strong>. Positive findings → refer to primary care/mental-health/geriatric specialist. Establishing impairment early has direct implications for communication, decision-making capacity, and consent.`,
            ar: `<strong>نحو 1 من 5 مسنّين لديه خرف أو خلل إدراكي.</strong> ويوصي الإطار بفحص عصبي-إدراكي روتيني لأي مسنّ <strong>بلا تشخيص مسبق</strong>. ويُفضَّل <strong>Mini-Cog</strong> (استرجاع 3 كلمات + رسم ساعة): قاعدة أدلة قوية، سريع (<strong>~3 دقائق</strong>)، يختبر الانتباه/الوظيفة التنفيذية. التنقيط: نقطة لكل كلمة مُستَرجَعة (0–3) + نقطتان لساعة طبيعية (0 أو 2)؛ و<strong>المجموع 0–2 يوحي بخلل، و3–5 يوحي بلا خلل</strong>. والإيجابي → إحالة لطبيب أساسي/صحة نفسية/اختصاصي مسنّين. والكشف الباكر له تداعيات مباشرة على التواصل وأهلية القرار والموافقة.` }
        },
        {
          type: 'info-box', variant: 'danger', hy: '★★ الهذيان بعد الجراحة',
          html: {
            en: `Cognitive impairment <strong>strongly predicts postoperative delirium</strong>, which has an incidence near <strong>50% among geriatric patients</strong>. Delirium profoundly impacts length of stay, long-term cognition, cost, and mortality. Because evidence-based <em>treatments</em> are few, focus on <strong>identifying risk factors and prevention</strong>: avoid "second-hit" insults (high-risk medications, sleep-cycle disruption), hold high-risk drugs preoperatively, provide hearing aids, preserve day/night cycle, and enlist family for reorientation.`,
            ar: `الخلل الإدراكي <strong>منبئ قوي بالهذيان بعد الجراحة</strong>، وحدوثه قرابة <strong>50% لدى المسنّين</strong>. والهذيان يؤثّر بعمق في طول الإقامة والإدراك بعيد المدى والتكلفة والوفيات. ولأن <em>العلاجات</em> المبنية على الأدلة قليلة، رُكّز على <strong>تحديد عوامل الخطر والوقاية</strong>: تجنّب صدمات «الضربة الثانية» (أدوية عالية الخطورة، تعطيل دورة النوم)، وأوقِف الأدوية عالية الخطورة قبل العملية، ووفّر سماعات أذن، واحفظ دورة الليل/النهار، واستعِن بالعائلة لإعادة التوجيه.` }
        },
        {
          type: 'table', hy: '★ عوامل خطر الهذيان (جدول 19.5)',
          caption: { en: 'Risk factors for postoperative delirium (AGS)', ar: 'عوامل خطر الهذيان بعد الجراحة (AGS)' },
          headers: [ { en: 'Category', ar: 'الفئة' }, { en: 'Risk factors', ar: 'عوامل الخطر' } ],
          rows: [
            [ { en: 'Patient baseline', ar: 'أساس المريض' }, { en: 'Age >65, cognitive impairment, severe illness/comorbidity, hearing/vision impairment, depression, alcohol use, poor functional status, poor nutrition', ar: 'عمر >65، خلل إدراكي، مرض شديد/أمراض مرافقة، خلل سمع/بصر، اكتئاب، كحول، حالة وظيفية سيّئة، تغذية سيّئة' } ],
            [ { en: 'Acute/physiologic', ar: 'حادّ/فيزيولوجي' }, { en: 'Current hip fracture, infection, inadequately controlled pain, sleep deprivation, renal insufficiency, anemia, hypoxia/hypercarbia, dehydration, hyper-/hyponatremia & electrolyte abnormalities', ar: 'كسر ورك حالي، انتان، ألم غير مضبوط، حرمان نوم، قصور كلوي، فقر دم، نقص أكسجة/فرط كربون، تجفاف، فرط/نقص صوديوم واضطرابات شاردية' } ],
            [ { en: 'Iatrogenic/procedural', ar: 'علاجي المنشأ/إجرائي' }, { en: 'Immobilization, polypharmacy & psychotropics (benzodiazepines, anticholinergics, antihistamines, antipsychotics), urinary retention/constipation risk, urinary catheter, aortic procedures', ar: 'تثبيت، تعدّد أدوية ونفسية التأثير (بنزوديازيبينات، مضادات كولين، مضادات هيستامين، مضادات ذهان)، خطر احتباس بولي/إمساك، قثطرة بولية، إجراءات أبهرية' } ]
          ]
        },
        {
          type: 'subheading', text: { en: 'Depression & Medication Management', ar: 'الاكتئاب وتدبير الأدوية' }
        },
        {
          type: 'list', style: 'fancy',
          items: [
            { en: '<strong>Depression:</strong> high comorbidity burden, female sex, prior depression, sleep disturbance, low functional status, disability, and living alone raise risk. Preoperative depressive symptoms → <strong>more frequent and longer postoperative delirium</strong>, a lower pain threshold, and predict chronic postoperative pain; after CABG, depression/anxiety raise coronary recurrence and mortality. Screen with the <strong>PHQ-2</strong> (pragmatic); positive → referral. Optimal management is multidisciplinary (psychiatric medications + cognitive behavioral therapy).', ar: '<strong>الاكتئاب:</strong> عبء الأمراض المرافقة، الجنس الأنثوي، اكتئاب سابق، اضطراب نوم، حالة وظيفية متدنّية، إعاقة، والعيش وحيداً ترفع الخطر. والأعراض الاكتئابية قبل العملية → <strong>هذيان أكثر تكراراً وأطول</strong>، عتبة ألم أدنى، وتنبّؤ بألم مزمن؛ وبعد CABG يرفع الاكتئاب/القلق نكس الإكليلي والوفيات. افحص بـ<strong>PHQ-2</strong> (عملي)؛ والإيجابي → إحالة. والتدبير الأمثل متعدّد التخصّصات (أدوية نفسية + علاج سلوكي معرفي).' },
            { en: '<strong>Medication management:</strong> obtain a comprehensive history including OTC drugs, eye drops, vitamins, and herbals. Account for altered drug metabolism/clearance to avoid adverse reactions, inappropriate dosing, and polypharmacy. The <strong>AGS Beers Criteria (2015)</strong> flags drugs with high-risk adverse profiles, common interactions, impaired renal/hepatic clearance, perioperative sedation, and delirium predisposition; <strong>benzodiazepines are categorically contraindicated</strong> (↑cognitive impairment, delirium, falls).', ar: '<strong>تدبير الأدوية:</strong> خذ قصة شاملة تشمل الأدوية بلا وصفة، القطرات العينية، الفيتامينات، والأعشاب. واحسب تغيّر الاستقلاب/التصفية لتجنّب التفاعلات الضارّة والجرعات غير المناسبة وتعدّد الأدوية. و<strong>معايير Beers (AGS 2015)</strong> تُعلّم الأدوية ذات الملامح الضارّة عالية الخطورة، والتداخلات الشائعة، وضعف التصفية الكلوية/الكبدية، والتركين حول العمل، والاستعداد للهذيان؛ و<strong>البنزوديازيبينات مضادّ استطباب قاطع</strong> (↑خلل إدراكي، هذيان، سقوط).' }
          ]
        },
        {
          type: 'subheading', text: { en: 'Functional Status & Frailty', ar: 'الحالة الوظيفية والهشاشة' }
        },
        {
          type: 'paragraph',
          html: {
            en: `Functional limitations predict perioperative complications, <strong>failure to rescue</strong>, longer stay, discharge to a facility, and mortality <em>even after minor procedures</em>. The functional-dependence/mortality link exists over age 60 but is <strong>magnified over 80</strong>. Simple screens: history of falls, or the operational <strong>frailty phenotype</strong> (shrinkage, weakness, exhaustion, low physical activity, slow walking). The <strong>ADLs</strong> (bathing, dressing, toileting, transferring, continence, feeding) and <strong>IADLs</strong> (telephone, shopping, food prep, housekeeping, laundry, transportation, medication management, finances) grade basic vs higher-level function. The patient's living situation/support system shapes postoperative disposition and recovery.`,
            ar: `القيود الوظيفية تتنبّأ بالاختلاطات حول العمل، و<strong>الفشل في الإنقاذ</strong>، وإقامة أطول، وخروج لمؤسّسة، والوفيات <em>حتى بعد الإجراءات الصغرى</em>. وصلة التبعية الوظيفية/الوفيات موجودة فوق 60 لكنها <strong>تتضخّم فوق 80</strong>. فحوص بسيطة: قصة سقوط، أو <strong>نمط الهشاشة</strong> الإجرائي (انكماش، ضعف، إنهاك، نشاط بدني منخفض، مشي بطيء). و<strong>نشاطات الحياة اليومية ADLs</strong> (استحمام، لباس، تبرّز، انتقال، تحكّم، تغذية) و<strong>IADLs</strong> (هاتف، تسوّق، تحضير طعام، تدبير منزل، غسيل، نقل، تدبير أدوية، مالية) تُصنّف الوظيفة الأساسية مقابل العليا. ووضع المعيشة/الدعم يُشكّل المآل والتعافي بعد الجراحة.` }
        },
        {
          type: 'info-box', variant: 'warning', hy: '★★ الهشاشة أقوى من العمر',
          html: {
            en: `<strong>Frailty</strong> (AGS): a syndrome of decreased physiologic reserve + weakness, fatigue, weight loss, decreased balance, low physical activity, slowed motor processing, social withdrawal, cognitive changes, and vulnerability to stressors. It predicts major complications and early mortality across cardiothoracic, orthopedic, otolaryngologic, and elective cancer surgery. In a large NSQIP study, the <strong>frailty index was more strongly associated with postoperative cardiac arrest and death than ASA class or history of MI</strong>. Measured by exhaustive scales (CGA) or pragmatic tests: the <strong>Timed Up & Go (TUG)</strong> = time to rise from a chair, walk 3 m, turn, and sit; <strong>TUG >20 s → 50% risk of major complications</strong> in patients >70 (vs 14% if ≤20 s). Gait speed alone outperformed several extensive scales in predicting cardiac-surgery mortality.`,
            ar: `<strong>الهشاشة</strong> (AGS): متلازمة نقص احتياطي فيزيولوجي + ضعف، تعب، نقص وزن، اختلال توازن، نشاط بدني منخفض، تباطؤ المعالجة الحركية، انسحاب اجتماعي، تغيّرات إدراكية، وقابلية للشدّات. تتنبّأ بالاختلاطات الكبرى والوفيات الباكرة عبر الجراحة القلبية-الصدرية والعظمية والأذنية والسرطانية الانتقائية. وفي دراسة NSQIP كبيرة كان <strong>مشعر الهشاشة أقوى ارتباطاً بتوقّف القلب والوفاة بعد الجراحة من صنف ASA أو قصة احتشاء</strong>. ويُقاس بمقاييس مستفيضة (CGA) أو اختبارات عملية: <strong>Timed Up & Go (TUG)</strong> = زمن النهوض من كرسي، المشي 3 أمتار، الالتفاف، والجلوس؛ و<strong>TUG >20 ثانية → خطر 50% للاختلاطات الكبرى</strong> فوق 70 سنة (مقابل 14% إن ≤20 ثانية). وسرعة المشي وحدها تفوّقت على عدّة مقاييس مستفيضة في تنبّؤ وفيات الجراحة القلبية.` }
        },
        {
          type: 'subheading', text: { en: 'Patient Counseling', ar: 'توجيه المريض' }
        },
        {
          type: 'paragraph',
          html: {
            en: `Counseling is integrated into consent: the patient must hold <strong>clear, realistic expectations</strong> of the likely course and complications. For older patients, conduct the discussion <strong>with the anticipated support system</strong> (spouse, adult children, home nurse) — even more vital if cognition is impaired. Regardless of baseline state, strongly recommend that elderly patients facing elective surgery arrange an <strong>advance directive</strong> and designate a <strong>healthcare proxy/surrogate decision-maker</strong>, prominently documented in the chart.`,
            ar: `التوجيه جزء من الموافقة: يجب أن يحمل المريض <strong>توقّعات واضحة واقعية</strong> للمسار المرجَّح والاختلاطات. وللمسنّين، أجرِ النقاش <strong>بحضور نظام الدعم المتوقّع</strong> (الزوج، الأبناء البالغون، ممرض منزلي) — وهو أهمّ إن كان الإدراك مختلاً. وأياً كانت الحالة الأساسية، يوصى بشدّة أن يُرتّب المسنّ المقبل على جراحة انتقائية <strong>توجيهاً مسبقاً</strong> وأن يُعيّن <strong>وكيلاً صحياً/صانع قرار بديلاً</strong>، يُوثّق بوضوح في الملف.` }
        }
      ]
    },

    /* ===================== 3) القلبي الوعائي ===================== */
    {
      id: 'cardiac',
      title: { en: 'Cardiovascular Evaluation', ar: 'التقييم القلبي الوعائي' },
      intro: { en: 'Source: Sabiston 22e, Ch.19 — Systems Approach: Cardiovascular System (ACC/AHA 2014).', ar: 'المصدر: Sabiston ط22، فصل 19 — مقاربة الأجهزة: القلبي الوعائي (ACC/AHA 2014).' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `<strong>Preoperative cardiac intervention to reduce noncardiac-surgery risk is rarely needed</strong> — only when indicated for the patient's baseline condition itself. The goal of cardiology evaluation is <strong>NOT to provide "clearance"</strong> but to characterize the cardiac risk profile and management options. The overarching principle: <strong>obtain supplemental testing only when it has a reasonable likelihood of changing management</strong> (delaying surgery, revascularization, medical optimization, modified monitoring, or referral).`,
            ar: `<strong>التدخّل القلبي قبل الجراحي لخفض خطر الجراحة غير القلبية نادراً ما يلزم</strong> — فقط حين يُستطبّ لحالة المريض الأساسية نفسها. وهدف تقييم القلبية <strong>ليس منح «تصريح»</strong> بل توصيف ملف الخطر القلبي وخيارات التدبير. والمبدأ الحاكم: <strong>اطلب فحصاً إضافياً فقط حين يُرجّح أن يُغيّر التدبير</strong> (تأجيل، إعادة تروية، تحسين دوائي، تعديل مراقبة، أو إحالة).` }
        },
        {
          type: 'table', hy: '★ تصنيف خطر العملية القلبي (ESC/ESA)',
          caption: { en: '30-day risk of cardiac events by procedure (Table 19.2)', ar: 'خطر الأحداث القلبية خلال 30 يوماً حسب الإجراء (جدول 19.2)' },
          headers: [ { en: 'Risk', ar: 'الخطر' }, { en: 'Examples', ar: 'أمثلة' } ],
          rows: [
            [ { en: 'Low <1%', ar: 'منخفض <1%' }, { en: 'Superficial, breast, dental, thyroid, eye, reconstructive, asymptomatic carotid (CEA/CAS), minor gynecologic/orthopedic/urologic (e.g., TURP), endoscopic/cataract/ambulatory', ar: 'سطحي، ثدي، أسنان، درق، عين، ترميمي، سباتي لاعرضي (CEA/CAS)، نسائي/عظمي/بولي صغير (مثل TURP)، تنظيري/ساد/نهاري' } ],
            [ { en: 'Intermediate 1–5%', ar: 'متوسّط 1–5%' }, { en: 'Intraperitoneal (splenectomy, hiatal hernia, cholecystectomy), symptomatic carotid, peripheral angioplasty, EVAR, head & neck, major neuro/ortho (hip & spine), major urologic/gynecologic, renal transplant, nonmajor intrathoracic', ar: 'داخل صفاقي (استئصال طحال، فتق حجابي، استئصال مرارة)، سباتي عرضي، رأب شرايين محيطية، EVAR، رأس وعنق، عصبي/عظمي كبير (ورك وعمود)، بولي/نسائي كبير، زرع كلية، داخل صدري غير كبير' } ],
            [ { en: 'High >5%', ar: 'عالٍ >5%' }, { en: 'Aortic & major vascular, open lower-limb revascularization/amputation/thromboembolectomy, duodenopancreatic, liver resection/bile-duct, esophagectomy, perforated-bowel repair, adrenal resection, total cystectomy, pneumonectomy, pulmonary/liver transplant', ar: 'أبهري ووعائي كبير، إعادة تروية/بتر/استخراج خثرة بالطرف السفلي مفتوح، عفجي بنكرياسي، استئصال كبد/قناة صفراوية، استئصال مريء، إصلاح أمعاء مثقوبة، استئصال كظر، استئصال مثانة كلي، استئصال رئة، زرع رئة/كبد' } ]
          ]
        },
        {
          type: 'table', hy: '★★ مشعر RCRI — احفظه',
          caption: { en: 'Revised Cardiac Risk Index (RCRI, Lee 1999) — 1 point each', ar: 'مشعر الخطر القلبي المنقّح (RCRI، Lee 1999) — نقطة لكل عامل' },
          headers: [ { en: '#', ar: '#' }, { en: 'Risk factor', ar: 'عامل الخطر' } ],
          rows: [
            [ '1', { en: 'High-risk type of surgery (intraperitoneal, intrathoracic, suprainguinal vascular)', ar: 'جراحة عالية الخطورة (داخل صفاقية، داخل صدرية، وعائية فوق إربية)' } ],
            [ '2', { en: 'Ischemic heart disease', ar: 'داء قلبي إقفاري' } ],
            [ '3', { en: 'History of congestive heart failure', ar: 'قصة قصور قلب احتقاني' } ],
            [ '4', { en: 'History of cerebrovascular disease', ar: 'قصة داء وعائي دماغي' } ],
            [ '5', { en: 'Insulin therapy for diabetes', ar: 'معالجة السكري بالإنسولين' } ],
            [ '6', { en: 'Preoperative creatinine >2.0 mg/dL', ar: 'كرياتينين قبل الجراحة >2.0 ملغ/دل' } ]
          ]
        },
        {
          type: 'info-box', variant: 'info',
          html: {
            en: `Patients with <strong>0, 1, 2, or ≥3</strong> factors fall into RCRI classes <strong>I, II, III, IV</strong>. The RCRI has moderate discrimination but is easy and objective; ACC/AHA also endorse the NSQIP SRC as an alternative/supplement.`,
            ar: `المرضى بـ<strong>0، 1، 2، أو ≥3</strong> عوامل يقعون في أصناف RCRI <strong>I، II، III، IV</strong>. والمشعر تمييزه متوسّط لكنه سهل وموضوعي؛ ويعتمد ACC/AHA أيضاً حاسبة NSQIP بديلاً/مكمّلاً.` }
        },
        {
          type: 'card', hy: '★★ مقاربة ACC/AHA المتدرّجة 2014',
          title: { en: 'ACC/AHA 2014 stepwise approach', ar: 'مقاربة ACC/AHA المتدرّجة 2014' },
          blocks: [
            { type: 'ordered-list', items: [
              { en: '<strong>Urgency:</strong> any <strong>emergent</strong> operation → proceed, using risk factors to guide monitoring/management.', ar: '<strong>الإلحاح:</strong> أي عملية <strong>إسعافية</strong> → تابِع، مستخدماً عوامل الخطر لتوجيه المراقبة/التدبير.' },
              { en: '<strong>Acute coronary syndrome:</strong> for urgent/elective surgery, assess for ACS → if suspected, refer to cardiology.', ar: '<strong>المتلازمة الإكليلية الحادة:</strong> في العاجل/الانتقائي، قيّم لـACS → وإن اشتُبه، أحِل للقلبية.' },
              { en: '<strong>Combine surgical + clinical risk with functional capacity (METs):</strong> patients with <strong>≥4 METs without cardiac symptoms proceed</strong> with elective/urgent surgery. Any low-risk operation — even with <4 METs — needs no further testing.', ar: '<strong>اجمع الخطر الجراحي + السريري مع السعة الوظيفية (METs):</strong> المرضى بـ<strong>≥4 METs بلا أعراض قلبية يتابعون</strong> الانتقائي/العاجل. وأي عملية منخفضة الخطر — حتى مع <4 METs — لا تحتاج فحصاً إضافياً.' }
            ]},
            { type: 'paragraph', html: {
              en: `<strong>1 MET</strong> = self-care (eat, dress, toilet), walk indoors, walk a block at 2–3 mph, light housework. <strong>4 METs</strong> = climb a flight of stairs/walk uphill, walk 4 mph, run a short distance, scrub floors, golf/bowling/doubles tennis. <strong>>10 METs</strong> = strenuous sports (swimming, singles tennis, basketball, skiing).`,
              ar: `<strong>1 MET</strong> = العناية بالذات (أكل، لباس، حمّام)، المشي داخلياً، مشي مربّع سكني بسرعة 2–3 ميل/سا، أعمال منزلية خفيفة. <strong>4 METs</strong> = صعود طابق/منحدر، مشي 4 ميل/سا، ركض مسافة قصيرة، فرك أرضيات، غولف/بولينغ/تنس زوجي. <strong>>10 METs</strong> = رياضات مجهِدة (سباحة، تنس فردي، كرة سلة، تزلّج).`
            }}
          ]
        },
        {
          type: 'list', style: 'fancy',
          items: [
            { en: '<strong>Preoperative testing:</strong> for non-low-risk operations, a <strong>12-lead ECG</strong> is indicated with known coronary disease, arrhythmia, PAD, or cerebrovascular disease (and may be considered even in asymptomatic patients, except low-risk operations). <strong>Echocardiography</strong> is reasonable for dyspnea of unknown origin or progressive HF, or known LV dysfunction without assessment within 1 year / with changed symptoms. <strong>Exercise testing with imaging</strong> for elevated-risk patients with poor (<4 METs) or unknown capacity AND ≥3 risk factors; if unable to exercise → pharmacologic stress (dobutamine stress echo or stress myocardial perfusion imaging). <strong>All tests only if results could change management.</strong>', ar: '<strong>الفحص قبل الجراحي:</strong> للعمليات غير المنخفضة الخطر، يُستطبّ <strong>ECG 12-مسرى</strong> مع داء إكليلي معروف، لانظمية، PAD، أو داء وعائي دماغي (ويمكن النظر فيه حتى بلا أعراض، عدا العمليات المنخفضة الخطر). و<strong>الإيكو</strong> معقول لزلّة غير مفسّرة أو قصور قلب متقدّم، أو خلل بطين أيسر معروف بلا تقييم خلال سنة / مع تغيّر أعراض. و<strong>اختبار الجهد مع التصوير</strong> لمرتفعي الخطر بسعة سيّئة (<4 METs) أو مجهولة و≥3 عوامل خطر؛ وإن تعذّر الجهد → جهد دوائي (إيكو جهد بالدوبوتامين أو تصوير تروية عضلية بالجهد). و<strong>كل الفحوص فقط إن غيّرت النتائج التدبير.</strong>' }
          ]
        },
        {
          type: 'subheading', text: { en: 'Surgery After Coronary Revascularization', ar: 'الجراحة بعد إعادة التروية الإكليلية' }
        },
        {
          type: 'info-box', variant: 'danger', hy: '★★ تأخير الجراحة بعد الدعامات',
          html: {
            en: `<strong>Revascularization solely to reduce perioperative risk is NOT indicated</strong> — only if recommended by baseline guidelines. Delay elective noncardiac surgery: <strong>minimum 14 days after balloon angioplasty</strong>, <strong>30 days after bare-metal stent (BMS)</strong>, and <strong>ideally 6 months after drug-eluting stent (DES)</strong> because of dual antiplatelet therapy (DAPT). Surgery with DAPT interruption may be considered <strong>after 90 days post-DES</strong> if the risk of further delay exceeds stent-thrombosis/ischemia risk. Direct surgeon–cardiologist communication is imperative.`,
            ar: `<strong>إعادة التروية لمجرّد خفض خطر حول العمل غير مُستطبّة</strong> — فقط إن أوصت بها الإرشادات الأساسية. أجّل الجراحة غير القلبية الانتقائية: <strong>حدّ أدنى 14 يوماً بعد رأب البالون</strong>، و<strong>30 يوماً بعد الدعامة المعدنية العارية (BMS)</strong>، و<strong>مثالياً 6 أشهر بعد الدعامة الدوائية (DES)</strong> بسبب العلاج المضاد للصفيحات الثنائي (DAPT). ويمكن النظر بجراحة مع إيقاف DAPT <strong>بعد 90 يوماً من DES</strong> إن فاق خطر مزيد التأخير خطرَ خثار الدعامة/الإقفار. والتواصل المباشر جرّاح–قلبية ضروري.` }
        },
        {
          type: 'card', hy: '★ مدّة DAPT حسب نوع الداء الإكليلي (Fig. 19.6)',
          title: { en: 'ACC/AHA DAPT duration stratified by CAD subtype', ar: 'مدّة DAPT الموصى بها حسب نوع الداء القلبي الإكليلي' },
          blocks: [
            { type: 'table',
              caption: { en: 'Class I / IIb recommendations by clinical scenario', ar: 'توصيات الصنف I / IIb حسب السيناريو السريري' },
              headers: [ { en: 'Scenario', ar: 'السيناريو' }, { en: 'Recommended DAPT (aspirin + a P2Y12 inhibitor)', ar: 'DAPT الموصى به (أسبرين + مثبّط P2Y12)' } ],
              rows: [
                [ { en: 'Stable ischemic heart disease (SIHD) after BMS', ar: 'داء قلبي إقفاري مستقرّ (SIHD) بعد BMS' }, { en: 'Minimum 1 month; clopidogrel — minimum 14 days and ideally ≥12 months (Class I ≥1 mo; IIb continuation)', ar: 'حدّ أدنى شهر؛ كلوبيدوغريل — حدّ أدنى 14 يوماً ومثالياً ≥12 شهراً (صنف I ≥شهر؛ IIb للاستمرار)' } ],
                [ { en: 'SIHD after DES', ar: 'SIHD بعد DES' }, { en: 'Clopidogrel for ≥6 months; may extend beyond 6 months (Class IIb)', ar: 'كلوبيدوغريل لـ≥6 أشهر؛ ويمكن تمديده بعد 6 أشهر (صنف IIb)' } ],
                [ { en: 'Post–acute coronary syndrome (ACS), medically treated or after PCI', ar: 'بعد متلازمة إكليلية حادّة (ACS)، علاج دوائي أو بعد PCI' }, { en: 'Clopidogrel, prasugrel, or ticagrelor for ≥12 months (Class I); continuation beyond 12 months is Class IIb', ar: 'كلوبيدوغريل أو براسوغريل أو تيكاغريلور لـ≥12 شهراً (صنف I)؛ والاستمرار بعد 12 شهراً صنف IIb' } ],
                [ { en: 'After CABG', ar: 'بعد CABG' }, { en: 'Aspirin indefinitely; add a P2Y12 inhibitor for 12 months if CABG followed an ACS', ar: 'أسبرين بلا أمد؛ وأضِف مثبّط P2Y12 لمدّة 12 شهراً إن كان CABG بعد ACS' } ]
              ]
            },
            { type: 'paragraph', html: {
              en: `Prasugrel and ticagrelor are favored over clopidogrel after ACS; <strong>prasugrel is contraindicated with a prior stroke/TIA</strong>. When non-deferrable surgery forces early P2Y12 interruption, continue aspirin whenever feasible and restart the P2Y12 inhibitor as soon as hemostasis allows.`,
              ar: `يُفضَّل براسوغريل وتيكاغريلور على كلوبيدوغريل بعد ACS؛ و<strong>براسوغريل مضادّ استطباب مع سابقة سكتة/TIA</strong>. وحين تفرض جراحة لا تؤجَّل إيقاف P2Y12 باكراً، تابِع الأسبرين متى أمكن وأعِد مثبّط P2Y12 حالما يسمح الإرقاء.`
            }}
          ]
        },
        {
          type: 'list', style: 'fancy',
          items: [
            { en: '<strong>Other high-risk cardiac patients:</strong> moderate-severe left-sided HF, right-sided HF and/or pulmonary hypertension (PA pressure >25 mm Hg), or severe aortic stenosis (valve area <1 cm²) carry markedly increased death risk → multidisciplinary risk-benefit discussion. When cardiac function cannot be improved, elective-operation risk may exceed benefit → consider nonoperative management.', ar: '<strong>مرضى قلبيون آخرون عالو الخطورة:</strong> قصور أيسر متوسط-شديد، قصور أيمن و/أو فرط ضغط رئوي (ضغط الشريان الرئوي >25 ملم زئبق)، أو تضيّق أبهري شديد (مساحة الصمّام <1 سم²) يرتفع خطر الوفاة لديهم ارتفاعاً ملحوظاً → نقاش متعدّد التخصّصات للمنفعة/الخطر. وحين يتعذّر تحسين الوظيفة القلبية، قد يفوق خطر الانتقائي منفعته → فكّر بالتدبير غير الجراحي.' },
            { en: '<strong>Perioperative medications:</strong> <strong>continue β-blockers</strong> already established (β-blockade reduces cardiac events but data on mortality benefit are sparse, and it causes bradycardia/hypotension/stroke). β-blockers <strong>may be initiated</strong> for intermediate/high-risk ischemia or ≥3 RCRI factors, but <strong>start &gt;1 day before surgery</strong> (titrate to HR 60–80; never start high-dose on the day of surgery per POISE). <strong>Continue statins</strong>; <strong>start a statin</strong> before high-risk/vascular surgery if not already taking one.', ar: '<strong>أدوية حول العمل:</strong> <strong>تابِع حاصرات بيتا</strong> القائمة (تُقلّل الأحداث القلبية لكن أدلّة فائدتها على الوفيات شحيحة، وتُسبّب بطء قلب/هبوط ضغط/سكتة). ويمكن <strong>بدؤها</strong> للإقفار المتوسّط/العالي أو ≥3 عوامل RCRI، لكن <strong>ابدأ قبل العملية بأكثر من يوم</strong> (عاير لنبض 60–80؛ ولا تبدأ جرعة عالية يوم العملية حسب POISE). و<strong>تابِع الستاتينات</strong>؛ و<strong>ابدأ ستاتيناً</strong> قبل الجراحة عالية الخطورة/الوعائية إن لم يكن يتناوله.' },
            { en: '<strong>Antiplatelets:</strong> aspirin monotherapy is safe in the vast majority of general/cardiovascular operations. Unless bleeding risk outweighs stent thrombosis, continue DAPT within the first 4 weeks after BMS and 6 months after DES. If a P2Y12 inhibitor (clopidogrel/prasugrel/ticagrelor) must be stopped, continue aspirin if possible and restart the P2Y12 inhibitor ASAP postoperatively.', ar: '<strong>مضادات الصفيحات:</strong> الأسبرين وحده آمن في الغالبية العظمى من العمليات العامّة/القلبية الوعائية. وما لم يفُق خطر النزف خطرَ خثار الدعامة، تابِع DAPT خلال أول 4 أسابيع بعد BMS و6 أشهر بعد DES. وإن وجب إيقاف مثبّط P2Y12 (كلوبيدوغريل/براسوغريل/تيكاغريلور)، تابِع الأسبرين إن أمكن وأعِد المثبّط بأسرع وقت بعد العملية.' }
          ]
        }
      ]
    },

    /* ===================== 4) الرئوي ===================== */
    {
      id: 'pulmonary',
      title: { en: 'Pulmonary Evaluation', ar: 'التقييم الرئوي' },
      intro: { en: 'Source: Sabiston 22e, Ch.19 — Systems Approach: Pulmonary System (ARISCAT, STOP-BANG, OHS).', ar: 'المصدر: Sabiston ط22، فصل 19 — مقاربة الأجهزة: الرئوي (ARISCAT، STOP-BANG، متلازمة نقص التهوية).' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `<strong>Postoperative pulmonary complications (PPCs) occur in ~6% of patients after major abdominal operations</strong> and raise mortality, ICU admission, and length of stay. Risk is higher within <strong>4 weeks of COVID-19</strong> (drops between 4–8 weeks; equivalent to non-COVID after 8 weeks). Major PPC categories: <strong>pneumonia/infection, respiratory failure needing prolonged ventilation, COPD exacerbation, and lobar/parenchymal collapse</strong> ± effusion. The ACP gave risk-assessment guidance (2006); the <strong>ARISCAT study (2010)</strong> added an objective scale.`,
            ar: `<strong>الاختلاطات الرئوية بعد الجراحة (PPCs) تحدث في ~6% بعد عمليات البطن الكبرى</strong> وترفع الوفيات والقبول في العناية وطول الإقامة. والخطر أعلى خلال <strong>4 أسابيع من COVID-19</strong> (يهبط بين 4–8 أسابيع؛ ويعادل غير المصابين بعد 8 أسابيع). والفئات الكبرى: <strong>ذات رئة/انتان، قصور تنفّسي يحتاج تهوية مطوّلة، تفاقم COPD، وانخماص فصّي/برانشيمي</strong> ± انصباب. وأعطى ACP توجيهاً (2006)؛ وأضافت <strong>دراسة ARISCAT (2010)</strong> مقياساً موضوعياً.` }
        },
        {
          type: 'compare-grid',
          cards: [
            { title: { en: 'Patient-related risk factors', ar: 'عوامل الخطر المتعلّقة بالمريض' }, variant: 'warning', blocks: [
              { type: 'list', style: 'fancy', items: [
                { en: 'Age >50 years', ar: 'العمر >50 سنة' },
                { en: 'ASA class ≥II', ar: 'صنف ASA ≥II' },
                { en: 'Functional dependence', ar: 'تبعية وظيفية' },
                { en: 'Hypoalbuminemia <3.5 g/dL', ar: 'نقص ألبومين <3.5 غ/دل' },
                { en: 'COPD', ar: 'COPD' },
                { en: 'Heart failure — CHF (esp. with pulmonary HTN) is a STRONGER predictor than severe COPD', ar: 'قصور القلب — CHF (خاصة مع فرط ضغط رئوي) منبئ أقوى من COPD الشديد' },
                { en: 'Active smoking (moderate ↑risk)', ar: 'تدخين فعّال (↑خطر متوسّط)' },
                { en: 'OSA & obesity hypoventilation syndrome (obesity itself NOT clearly linked)', ar: 'انقطاع نفس نومي ومتلازمة نقص التهوية البدانية (البدانة نفسها غير مرتبطة بوضوح)' }
              ]}
            ]},
            { title: { en: 'Procedure-related risk factors', ar: 'عوامل الخطر المتعلّقة بالإجراء' }, variant: 'danger', blocks: [
              { type: 'list', style: 'fancy', items: [
                { en: 'Vascular, thoracic, abdominal, neurosurgery, head & neck', ar: 'وعائي، صدري، بطني، عصبي، رأس وعنق' },
                { en: 'General anesthesia (higher risk than regional → prefer regional when possible)', ar: 'تخدير عام (أعلى خطراً من الناحي → فضّل الناحي متى أمكن)' },
                { en: 'Procedure duration >3 hours', ar: 'مدة الإجراء >3 ساعات' },
                { en: 'Emergency surgery', ar: 'جراحة إسعافية' },
                { en: 'Closer incision to the diaphragm → higher PPC likelihood', ar: 'الشق الأقرب للحجاب → احتمال PPC أعلى' }
              ]}
            ]}
          ]
        },
        {
          type: 'table', hy: '★ مشعر ARISCAT (جدول 19.9)',
          caption: { en: 'ARISCAT 7-factor risk score', ar: 'درجة خطر ARISCAT بسبعة عوامل' },
          headers: [ { en: 'Predictor', ar: 'المنبئ' }, { en: 'Points', ar: 'النقاط' } ],
          rows: [
            [ { en: 'Age 51–80 / >80', ar: 'العمر 51–80 / >80' }, '3 / 16' ],
            [ { en: 'Preoperative SpO₂ 91–95% / ≤90%', ar: 'SpO₂ قبل الجراحة 91–95% / ≤90%' }, '8 / 24' ],
            [ { en: 'Respiratory infection in the last month', ar: 'انتان تنفّسي في الشهر الأخير' }, '17' ],
            [ { en: 'Preoperative anemia (≤10 g/dL)', ar: 'فقر دم قبل الجراحة (≤10 غ/دل)' }, '11' ],
            [ { en: 'Surgical incision: upper abdominal / intrathoracic', ar: 'الشق: بطني علوي / داخل صدري' }, '15 / 24' ],
            [ { en: 'Duration of surgery >2–3 h / >3 h', ar: 'مدة الجراحة >2–3 سا / >3 سا' }, '16 / 23' ],
            [ { en: 'Emergency procedure', ar: 'إجراء إسعافي' }, '8' ]
          ]
        },
        {
          type: 'info-box', variant: 'info',
          html: {
            en: `<strong>ARISCAT risk intervals:</strong> low <strong>&lt;26 points (PPC ~0.7–1.6%)</strong>, intermediate <strong>26–44 (~6–13%)</strong>, high <strong>≥45 (~43–45%)</strong>. ARISCAT is the simplest index but may <strong>overestimate</strong> (its PPC definition counts minor events like small effusions and bronchospasm). Other indices: the <strong>Arozullah index</strong> (veteran-derived, targets respiratory failure, >12 factors, cumbersome) and the <strong>Gupta calculators</strong> (NSQIP-derived, respiratory failure & pneumonia).`,
            ar: `<strong>فترات خطر ARISCAT:</strong> منخفض <strong>&lt;26 نقطة (PPC ~0.7–1.6%)</strong>، متوسّط <strong>26–44 (~6–13%)</strong>، عالٍ <strong>≥45 (~43–45%)</strong>. وARISCAT أبسط مشعر لكنه قد <strong>يبالغ بالتقدير</strong> (تعريفه للـPPC يحسب أحداثاً صغرى كانصبابات بسيطة وتشنّج قصبي). ومشعرات أخرى: <strong>مشعر Arozullah</strong> (مشتقّ من المحاربين، يستهدف القصور التنفّسي، >12 عاملاً، مرهق) و<strong>حاسبات Gupta</strong> (مشتقّة من NSQIP، للقصور التنفّسي وذات الرئة).` }
        },
        {
          type: 'list', style: 'fancy',
          items: [
            { en: '<strong>Evaluation & testing:</strong> begin with a focused history & physical. <strong>Spirometry</strong> is indicated to estimate residual lung volume before lung resection and for suspected undiagnosed COPD; spirometry + CXR are considered for known COPD/asthma when it is unclear whether the patient is at optimal baseline. <strong>Do NOT use these as routine screening</strong> in low-risk patients or when results won\'t change decisions — <strong>there is no spirometric threshold that strictly contraindicates nonthoracic surgery</strong>. Routine CXR may be indicated in patients >50 undergoing high-risk surgery. Pulse oximetry is low-cost and suitable for routine screening (it is part of ARISCAT).', ar: '<strong>التقييم والفحص:</strong> ابدأ بقصة وفحص مركّزين. <strong>قياس التنفّس</strong> يُستطبّ لتقدير حجم الرئة المتبقّي قبل استئصال الرئة وللاشتباه بـCOPD غير مشخّص؛ ويُنظر بقياس التنفّس + صورة الصدر في COPD/الربو المعروف حين يلتبس بلوغ المريض أساسه الأمثل. و<strong>لا تستخدمها فحصاً روتينياً</strong> لمنخفضي الخطر أو حين لا تُغيّر النتائج القرار — <strong>ولا توجد عتبة قياس تنفّس تمنع قطعياً الجراحة غير الصدرية</strong>. وقد تُستطبّ صورة الصدر الروتينية فوق 50 سنة في الجراحة عالية الخطورة. ومقياس التأكسج رخيص ومناسب للفحص الروتيني (جزء من ARISCAT).' },
            { en: '<strong>Imaging for cancer staging:</strong> a chest radiograph is also obtained in some patients for <strong>preoperative staging before resection of abdominal/gastrointestinal neoplasms</strong> — but <strong>CT has largely replaced plain x-ray as the staging modality of choice for most malignancies</strong>.', ar: '<strong>التصوير لتحديد مرحلة السرطان:</strong> تُؤخذ صورة الصدر أيضاً عند بعض المرضى <strong>لتحديد المرحلة قبل استئصال أورام البطن/السبيل الهضمي</strong> — لكن <strong>الـCT حلّ إلى حدّ كبير محلّ الأشعة البسيطة كوسيلة التحديد المفضّلة لمعظم الخباثات</strong>.' }
          ]
        },
        {
          type: 'subheading', text: { en: 'OSA & Obesity Hypoventilation Syndrome', ar: 'انقطاع النفس النومي ومتلازمة نقص التهوية البدانية' }
        },
        {
          type: 'card', hy: '★ استبيان STOP-BANG',
          title: { en: 'STOP-BANG (8 items) for OSA', ar: 'استبيان STOP-BANG (8 بنود) لانقطاع النفس النومي' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Yes/no: ① <strong>S</strong>noring, ② daytime <strong>T</strong>iredness, ③ <strong>O</strong>bserved stopped/interrupted breathing in sleep, ④ high blood <strong>P</strong>ressure, ⑤ <strong>B</strong>MI >35, ⑥ <strong>A</strong>ge >50, ⑦ <strong>N</strong>eck circumference >40 cm, ⑧ male <strong>G</strong>ender.', ar: 'نعم/لا: ① <strong>S</strong> شخير، ② <strong>T</strong> تعب نهاري، ③ <strong>O</strong> ملاحظة توقّف/تقطّع التنفّس في النوم، ④ <strong>P</strong> ارتفاع ضغط، ⑤ <strong>B</strong> BMI >35، ⑥ <strong>A</strong> عمر >50، ⑦ <strong>N</strong> محيط عنق >40 سم، ⑧ <strong>G</strong> جنس ذكري.' },
              { en: '<strong>≥5 positive answers = high risk for moderate-severe OSA.</strong> If elective surgery is planned → consider a sleep study; if positive → preoperative <strong>CPAP</strong> fitting/optimization. Urgent/emergent cases manage OSA postoperatively.', ar: '<strong>≥5 إجابات إيجابية = خطر عالٍ لـOSA متوسط-شديد.</strong> وإن خُطّط لجراحة انتقائية → فكّر بدراسة نوم؛ والإيجابية → تركيب/تحسين <strong>CPAP</strong> قبل العملية. والحالات العاجلة/الإسعافية يُدبَّر OSA فيها بعد العملية.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'warning',
          html: {
            en: `<strong>Obesity hypoventilation syndrome (OHS):</strong> BMI >30 + awake PaCO₂ >45 mm Hg (hypercapnia not due to lung disease, drugs, or neurologic disorder). Highest hypoventilation risk at <strong>BMI >50</strong>. General anesthesia and opioids exacerbate it perioperatively → consider postoperative <strong>capnography</strong>, OSA screening, and CPAP to cut respiratory-failure/death risk.`,
            ar: `<strong>متلازمة نقص التهوية البدانية (OHS):</strong> BMI >30 + PaCO₂ يقظةً >45 ملم زئبق (فرط كربون ليس بسبب داء رئوي أو أدوية أو اضطراب عصبي). وأعلى خطر نقص تهوية عند <strong>BMI >50</strong>. والتخدير العام والأفيونات يفاقمانها حول العمل → فكّر بـ<strong>قياس الكربون</strong> بعد العملية، وفحص OSA، وCPAP لخفض خطر القصور التنفّسي/الوفاة.` }
        },
        {
          type: 'subheading', text: { en: 'Optimization & Smoking Cessation', ar: 'التحسين وإيقاف التدخين' }
        },
        {
          type: 'list', style: 'fancy',
          items: [
            { en: '<strong>Smoking cessation at least 4 weeks before surgery reduces complications.</strong> (Very short-term cessation may transiently increase secretions but remains beneficial.) Optimize/treat COPD and asthma (bronchodilators, steroids), use incentive spirometry and lung-expansion maneuvers, and screen/treat OSA with CPAP.', ar: '<strong>إيقاف التدخين قبل العملية بأربعة أسابيع على الأقل يُقلّل الاختلاطات.</strong> (والإيقاف القصير جداً قد يزيد المفرزات مؤقتاً لكنه يبقى مفيداً.) وحسّن/عالِج COPD والربو (موسّعات قصبية، ستيرويدات)، واستخدم التنفّس التحفيزي ومناورات تمدّد الرئة، وافحص/عالِج OSA بـCPAP.' }
          ]
        }
      ]
    },

    /* ===================== 5) الكلوي والكبدي ===================== */
    {
      id: 'renalhep',
      title: { en: 'Renal & Hepatobiliary Evaluation', ar: 'التقييم الكلوي والكبدي الصفراوي' },
      intro: { en: 'Source: Sabiston 22e, Ch.19 — Systems Approach: Renal & Hepatobiliary Systems (CTP, MELD-Na, PHLF).', ar: 'المصدر: Sabiston ط22، فصل 19 — مقاربة الأجهزة: الكلوي والكبدي الصفراوي (CTP، MELD-Na، فشل الكبد بعد الاستئصال).' },
      blocks: [
        {
          type: 'subheading', text: { en: 'Renal System', ar: 'الجهاز الكلوي' }
        },
        {
          type: 'paragraph',
          html: {
            en: `Patients with chronic renal insufficiency — especially on hemodialysis — have substantially greater perioperative morbidity/mortality: <strong>greater pressor requirements, longer mechanical ventilation, longer ICU/hospital stay</strong>. The drivers are <strong>high concurrent cardiac disease, fluid/electrolyte disturbance, uremia-mediated bleeding diathesis, and poor blood-pressure control</strong>. <strong>CKD is a consistent predictor of death and cardiac arrest.</strong> Because renal insufficiency is itself an RCRI factor, cardiac testing follows ACC/AHA.`,
            ar: `مرضى القصور الكلوي المزمن — خاصة على التحال الدموي — مراضتهم/وفياتهم حول العمل أعلى بكثير: <strong>حاجة أكبر للرافعات، تهوية آلية أطول، إقامة أطول في العناية/المستشفى</strong>. والدوافع: <strong>داء قلبي مرافق عالٍ، اضطراب سوائل/شوارد، أهبة نزفية يوريمية، وضبط ضغط سيّئ</strong>. و<strong>الداء الكلوي المزمن منبئ ثابت بالوفاة وتوقّف القلب.</strong> ولأن القصور الكلوي عامل RCRI بحدّ ذاته، يتبع الفحص القلبي ACC/AHA.` }
        },
        {
          type: 'list', style: 'fancy',
          items: [
            { en: '<strong>Staging-based testing:</strong> stage 1–2 CKD with >4 METs undergoing low/intermediate-risk surgery → no extra studies. Stage 3–5 or high-risk surgery → ECG, CBC, chemistry/electrolytes, urinalysis; echocardiography if volume-overloaded despite optimal CKD management.', ar: '<strong>الفحص حسب المرحلة:</strong> CKD مرحلة 1–2 مع >4 METs في جراحة منخفضة/متوسّطة → بلا فحوص إضافية. والمرحلة 3–5 أو الجراحة عالية الخطورة → ECG، تعداد دم، كيمياء/شوارد، تحليل بول؛ وإيكو إن كان محمّلاً حجماً رغم التدبير الأمثل.' },
            { en: '<strong>Dialysis timing:</strong> ideally the <strong>day before</strong> (or day of) surgery, targeting near-normal electrolytes and euvolemia (near dry weight). <strong>A normal potassium is a prerequisite</strong> for elective/urgent surgery in CKD — intraoperative options to counter hyperkalemia are limited and <strong>hyperkalemia can cause intraoperative death</strong>. (For peritoneal dialysis, some experts increase the volume/frequency for the week before surgery, but <strong>this practice lacks objective supporting data</strong>.)', ar: '<strong>توقيت التحال:</strong> مثالياً <strong>اليوم السابق</strong> (أو يوم) العملية، مستهدفاً شوارد شبه طبيعية وسواء حجم (قرب الوزن الجاف). و<strong>البوتاسيوم الطبيعي شرط</strong> للجراحة الانتقائية/العاجلة في CKD — فخيارات مواجهة فرط البوتاسيوم أثناء العمل محدودة، و<strong>قد يُسبّب فرطُ البوتاسيوم الموتَ أثناء العمل</strong>. (وفي التحال البريتواني، يزيد بعض الخبراء حجمه/تواتره للأسبوع السابق للعملية، لكن <strong>هذه الممارسة تفتقر لبيانات موضوعية داعمة</strong>.)' },
            { en: '<strong>Residual renal function</strong> (in those recently started on dialysis) is critical for solute clearance/fluid balance in the first year and confers a survival benefit → preserve it: maintain euvolemia, avoid intra-/postoperative hypotension, and avoid nephrotoxins (NSAIDs, aminoglycosides, amphotericin B, contrast). Consider <strong>holding diuretics, ACE-inhibitors, and ARBs</strong> perioperatively (variable hemodynamics), then resume early (they preserve long-term GFR). Patients <strong>without</strong> residual function on dialysis can tolerate nephrotoxins.', ar: '<strong>الوظيفة الكلوية المتبقّية</strong> (لمن بدأ التحال حديثاً) حرجة لتصفية المُذابات/توازن السوائل في السنة الأولى وتمنح فائدة بقيا → احفظها: حافظ على سواء الحجم، وتجنّب هبوط الضغط أثناء/بعد العمل، وتجنّب السموم الكلوية (NSAIDs، أمينوغليكوزيدات، أمفوتيريسين B، تباين). وفكّر بـ<strong>إيقاف المدرّات ومثبّطات ACE وARBs</strong> حول العمل (هيموديناميكا متقلّبة)، ثم استأنفها باكراً (تحفظ GFR بعيد المدى). والمرضى <strong>دون</strong> وظيفة متبقّية على التحال يتحمّلون السموم الكلوية.' },
            { en: '<strong>Renal anemia:</strong> common; after addressing causes, start erythropoietin/darbepoetin; if Hgb stays low → iron studies and check for erythropoiesis-stimulating-agent (ESA) resistance. <strong>Uremic platelet dysfunction</strong> (count is normal): have <strong>desmopressin (DDAVP)</strong> ready and give it for medical bleeding; cryoprecipitate/platelet transfusion if needed.', ar: '<strong>فقر الدم الكلوي:</strong> شائع؛ بعد معالجة الأسباب، ابدأ إريثروبويتين/داربيبويتين؛ وإن بقي Hgb منخفضاً → دراسات حديد وتحرٍّ عن مقاومة العوامل المنشّطة للتكوّن الحمراوي (ESA). و<strong>خلل الصفيحات اليوريمي</strong> (العدد طبيعي): جهّز <strong>ديزموبريسين (DDAVP)</strong> وأعطِه للنزف الطبي؛ وراسب قرّي/نقل صفيحات عند اللزوم.' }
          ]
        },
        {
          type: 'subheading', text: { en: 'Hepatobiliary System', ar: 'الجهاز الكبدي الصفراوي' }
        },
        {
          type: 'paragraph',
          html: {
            en: `Impaired liver function elevates surgical/anesthesia risk. <strong>Acute or fulminant hepatitis and alcoholic hepatitis are contraindications to elective surgery.</strong> By contrast, patients with <strong>fibrosis WITHOUT cirrhosis can usually tolerate elective surgery with low morbidity</strong>, though anesthetic-agent modifications may be needed. History clues: injectable drug use, heavy alcohol, tattoos, multiple STDs, long-standing obesity, familial liver disease. Exam of long-standing cirrhosis: jaundice, ascites, gynecomastia, spider telangiectasias, caput medusae, icterus, splenomegaly, fluid wave. Many anesthetics undergo hepatic metabolism (propofol, ketamine, etomidate, benzodiazepines, opioids); nondepolarizing neuromuscular blockers are tricky (↑volume of distribution but slower elimination). <strong>Cirrhosis raises mortality across all major elective surgery</strong> (odds ratios ~3.4 for cholecystectomy to ~8.0 for CABG). Routine liver-function testing is NOT recommended without clinical evidence of liver disease.`,
            ar: `الخلل الكبدي يرفع خطر الجراحة/التخدير. و<strong>التهاب الكبد الحاد أو الصاعق والتهاب الكبد الكحولي مضادّات استطباب للجراحة الانتقائية.</strong> وبالمقابل، مرضى <strong>التليّف دون تشمّع يتحمّلون عادةً الجراحة الانتقائية بمراضة منخفضة</strong>، وإن قد تلزم تعديلات على عوامل التخدير. ومن مفاتيح القصة: استخدام حقن، كحول كثيف، وشوم، أمراض منقولة جنسياً متعدّدة، بدانة مزمنة، داء كبدي عائلي. وفحص التشمّع المزمن: يرقان، حبن، تثدٍّ، أوعية عنكبوتية، رأس الميدوزا، يرقان صلبة، ضخامة طحال، موجة سائلة. وكثير من المخدّرات يُستقلب كبدياً (بروبوفول، كيتامين، إيتوميدات، بنزوديازيبينات، أفيونات)؛ والحاصرات العصبية العضلية غير المزيلة للاستقطاب صعبة (↑حجم توزّع لكن إطراح أبطأ). و<strong>التشمّع يرفع الوفيات عبر كل جراحة انتقائية كبرى</strong> (نسب أرجحية ~3.4 لاستئصال المرارة إلى ~8.0 لـCABG). والفحص الكبدي الروتيني غير موصى به بلا دليل سريري على داء كبدي.` }
        },
        {
          type: 'table', hy: '★★ Child-Turcotte-Pugh (جدول 19.10)',
          caption: { en: 'CTP scoring (1/2/3 points each) → class A/B/C', ar: 'تنقيط CTP (1/2/3 لكل بند) → صنف A/B/C' },
          headers: [ { en: 'Variable', ar: 'المتغيّر' }, '1', '2', '3' ],
          rows: [
            [ { en: 'Encephalopathy', ar: 'اعتلال دماغي' }, { en: 'None', ar: 'لا يوجد' }, { en: 'Grade 1–2', ar: 'درجة 1–2' }, { en: 'Grade 3–4', ar: 'درجة 3–4' } ],
            [ { en: 'Ascites', ar: 'حبن' }, { en: 'Absent', ar: 'غائب' }, { en: 'Slight', ar: 'طفيف' }, { en: 'Moderate', ar: 'متوسّط' } ],
            [ { en: 'Albumin (g/L)', ar: 'ألبومين (غ/ل)' }, '>3.5', '2.8–3.5', '<2.8' ],
            [ { en: 'INR', ar: 'INR' }, '<1.7', '1.7–2.3', '>2.3' ],
            [ { en: 'Bilirubin (mg/dL)', ar: 'بيليروبين (ملغ/دل)' }, '<2', '2–3', '>3' ],
            [ { en: 'Bilirubin — cholestatic (PBC/PSC) alternate scale', ar: 'بيليروبين — مقياس بديل للركودي (PBC/PSC)' }, '<4', '4–10', '>10' ]
          ]
        },
        {
          type: 'info-box', variant: 'warning', hy: '★★ وفيات CTP والاستئصال الكبدي',
          html: {
            en: `<strong>CTP class:</strong> A = 5–6 points (well-compensated), B = 7–9 (significant compromise), C = 10–15 (decompensated). Historical 1-yr survival: A 100%, B 80%, C 45%. Broad <strong>abdominal-operation mortality ≈ 10% / 20% / 60% for A / B / C</strong>. <strong>History:</strong> the original Child-Turcotte score estimated the risk of <em>portosystemic shunting for variceal bleeding</em>; Pugh later modified it to <strong>add prothrombin time and remove nutritional status</strong>. CTP still includes subjective items (ascites, encephalopathy). <strong>MELD</strong> uses only objective measures — bilirubin, creatinine, INR — and has supplanted CTP. <strong>30-day mortality: MELD &lt;8 ≈ 6%; MELD &gt;20 ≈ &gt;50%.</strong> Note MELD <strong>fails to accurately predict mortality in ~15–20% of cirrhotics</strong>. MELD-Na (2008) adds sodium (set Na 125–137); UNOS adopted MELD-Na for liver-allocation in 2016 (with exceptions: HCC, hepatopulmonary syndrome, portopulmonary HTN, familial amyloid polyneuropathy, primary hyperoxaluria, cystic fibrosis, hilar cholangiocarcinoma, early post-transplant hepatic-artery thrombosis). MELD/CTP predictive utility may be greater for urgent than elective operations.`,
            ar: `<strong>صنف CTP:</strong> A = 5–6 نقاط (معاوَض جيداً)، B = 7–9 (تدهور مهمّ)، C = 10–15 (لا معاوَض). معدّلات البقيا التاريخية لمدّة سنة (historical 1-year survival): A 100%، B 80%، C 45%؛ والبقيا التاريخية لمدّة سنتين: A 85%، B 60%، C 35%. و<strong>وفيات عمليات البطن الواسعة ≈ 10% / 20% / 60% لـ A / B / C</strong>. <strong>تاريخياً:</strong> درجة Child-Turcotte الأصلية قدّرت خطر <em>المجازة البابية الجهازية لنزف الدوالي</em>؛ ثم عدّلها Pugh ليُضيف <strong>زمن البروثرومبين ويحذف الحالة التغذوية</strong>. ولا يزال CTP يضمّ بنوداً ذاتية (حبن، اعتلال دماغي). و<strong>MELD</strong> يستخدم قياسات موضوعية فقط — بيليروبين، كرياتينين، INR — وحلّ محلّ CTP. و<strong>وفيات 30 يوماً: MELD &lt;8 ≈ 6%؛ MELD &gt;20 ≈ &gt;50%.</strong> ولاحظ أن MELD <strong>يعجز عن التنبّؤ الدقيق بالوفيات في ~15–20% من المشمّعين</strong>. وMELD-Na (2008) يضيف الصوديوم (يُضبط Na 125–137)؛ واعتمد UNOS الـMELD-Na لتوزيع الكبد 2016 (باستثناءات: HCC، متلازمة كبدية رئوية، فرط ضغط بابي رئوي، اعتلال أعصاب نشواني عائلي، فرط أكسالات أولي، تليّف كيسي، سرطان أقنية صفراوية سُرّي، خثار شريان كبدي باكر بعد الزرع). والفائدة التنبّؤية لـMELD/CTP قد تكون أكبر في العاجل من الانتقائي.` }
        },
        {
          type: 'table', hy: '★ MELD-Na ووفيات 3 أشهر (جدول 19.11)',
          caption: { en: 'MELD-Na score vs 3-month mortality risk', ar: 'درجة MELD-Na مقابل خطر وفيات 3 أشهر' },
          headers: [ { en: 'MELD score', ar: 'درجة MELD' }, { en: '3-month mortality', ar: 'وفيات 3 أشهر' } ],
          rows: [
            [ '<17', '<2%' ],
            [ '17–20', '3–4%' ],
            [ '21–22', '7–10%' ],
            [ '23–26', '14–15%' ],
            [ '27–31', '27–32%' ],
            [ '>32', '65–66%' ]
          ]
        },
        {
          type: 'info-box', variant: 'info', hy: '★ معادلة MELD-Na',
          html: {
            en: `<strong>MELD-Na</strong> = MELD + 1.32 × (137 − Na) − [0.033 × MELD × (137 − Na)]. <strong>Sodium bounds: values below 125 mmol/L are set to 125, and values above 137 mmol/L are set to 137.</strong> Adding sodium (2008) corrected MELD's failure to predict mortality in the lowest-sodium cirrhotics.`,
            ar: `<strong>MELD-Na</strong> = MELD + 1.32 × (137 − Na) − [0.033 × MELD × (137 − Na)]. <strong>حدود الصوديوم: القيم دون 125 مليمول/ل تُضبط إلى 125، والقيم فوق 137 مليمول/ل تُضبط إلى 137.</strong> وإضافة الصوديوم (2008) صحّحت عجز MELD عن التنبّؤ بالوفيات في المشمّعين الأخفض صوديوماً.` }
        },
        {
          type: 'list', style: 'fancy',
          items: [
            { en: '<strong>Cirrhosis-specific surgical issues:</strong> abdominal-wall hernias and biliary disease are common. Poorly controlled ascites predisposes to hernias; <strong>emergency hernia repair for leaking ascites carries higher morbidity/mortality</strong> → control/reduce ascites first (preoperative diuresis or paracentesis), and close the abdominal wall <strong>with suture (no mesh)</strong>. Laparoscopic cholecystectomy beats open in cirrhosis. Operative risk rises with CTP B/C and <strong>MELD >18–20</strong>. Decompensated patients (CTP C / high MELD) awaiting transplant benefit from <strong>hernia repair after transplant</strong> and/or delaying cholecystectomy to the time of transplant.', ar: '<strong>قضايا جراحية خاصة بالتشمّع:</strong> فتوق جدار البطن وداء صفراوي شائعان. والحبن غير المضبوط يهيّئ للفتوق؛ و<strong>إصلاح الفتق الإسعافي لحبن مُسرِّب مراضته/وفياته أعلى</strong> → اضبط/قلّل الحبن أولاً (إدرار قبل العملية أو بزل)، وأغلق جدار البطن <strong>بالخيط (بلا شبكة)</strong>. واستئصال المرارة بالتنظير يتفوّق على المفتوح في التشمّع. ويرتفع الخطر مع CTP B/C و<strong>MELD >18–20</strong>. والمرضى اللامعاوَضون (CTP C / MELD عالٍ) المنتظرون الزرع يستفيدون من <strong>إصلاح الفتق بعد الزرع</strong> و/أو تأجيل استئصال المرارة لوقت الزرع.' },
            { en: '<strong>Posthepatectomy liver failure (PHLF) & residual volume:</strong> the <strong>"50-50 criteria"</strong> = PT <50% of normal (INR >1.7) + bilirubin >2.9 mg/dL on postoperative day 5 → up to <strong>50% mortality</strong>. Adequate residual liver volume is <strong>~20% without cirrhosis</strong> and <strong>~40% with compensated cirrhosis</strong>; most commonly estimated by CT/MRI volumetry (accounting for resected volume and BSA), though several <strong>predictive equations</strong> using metrics such as total liver volume, thoracic width, liver height, sex, and body weight have been proposed.', ar: '<strong>فشل الكبد بعد الاستئصال (PHLF) والحجم المتبقّي:</strong> <strong>«معيار 50-50»</strong> = PT <50% من الطبيعي (INR >1.7) + بيليروبين >2.9 ملغ/دل في اليوم 5 بعد العملية → حتى <strong>50% وفيات</strong>. والحجم الكبدي المتبقّي الكافي <strong>~20% بلا تشمّع</strong> و<strong>~40% مع تشمّع معاوَض</strong>؛ يُقدَّر غالباً بقياس الحجم بالـCT/MRI (مع حساب الحجم المستأصَل ومساحة الجسم)، وإن اقتُرحت عدّة <strong>معادلات تنبّؤية</strong> تستخدم مقاييس كحجم الكبد الكلي وعرض الصدر وارتفاع الكبد والجنس ووزن الجسم.' },
            { en: '<strong>Optimization:</strong> assess synthetic function (PT, albumin, fibrinogen) plus creatinine & bilirubin for MELD. Note <strong>PT does not directly correlate with bleeding risk in cirrhosis</strong> — elevated PT/INR cirrhotics can be hypercoagulable. Treat ascites (reduce dehiscence/herniation), and supplement nutrition (including fat-soluble vitamins) when weight loss/hypoalbuminemia is present. Impaired synthesis may artificially lower urea/creatinine.', ar: '<strong>التحسين:</strong> قيّم الوظيفة الاصطناعية (PT، ألبومين، فيبرينوجين) مع الكرياتينين والبيليروبين لـMELD. ولاحظ أن <strong>PT لا يرتبط مباشرةً بخطر النزف في التشمّع</strong> — فالمشمّعون بـPT/INR مرتفع قد يكونون مفرطي التخثّر. وعالِج الحبن (يقلّل التفزّر/الفتق)، وكمّل التغذية (بما فيها الفيتامينات المنحلّة بالدسم) عند نقص الوزن/الألبومين. وضعف الاصطناع قد يخفض اليوريا/الكرياتينين زيفاً.' }
          ]
        }
      ]
    },

    /* ===================== 6) الدموي ===================== */
    {
      id: 'heme',
      title: { en: 'Hematologic System', ar: 'الجهاز الدموي' },
      intro: { en: 'Source: Sabiston 22e, Ch.19 — Anemia/transfusion, inherited coagulopathy, antiplatelets, anticoagulation, DOACs.', ar: 'المصدر: Sabiston ط22، فصل 19 — فقر الدم/النقل، اعتلال التخثّر الوراثي، مضادات الصفيحات، التمييع، DOACs.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `<strong>Bleeding and thromboembolism are among the most worrisome — and preventable — operative complications.</strong> Take a thorough hematologic history & physical: symptoms of anemia (fatigue, pallor, hematochezia, dyspnea, palpitations), coagulopathy (petechiae, bleeding diathesis, medications), and hypercoagulability (thrombosis, edema). Examine vitals, hepato-/splenomegaly, lymphadenopathy, skin tone, extremity edema, and rectal bleeding. Reconcile baseline medications carefully; liver and kidney function also affect bleeding and VTE-prophylaxis decisions.`,
            ar: `<strong>النزف والانصمام الخثاري من أكثر الاختلاطات الجراحية إقلاقاً — وأقبلها للوقاية.</strong> خذ قصة وفحصاً دمويين شاملين: أعراض فقر الدم (تعب، شحوب، تغوّط دموي، زلّة، خفقان)، اعتلال التخثّر (نقاط نزفية، أهبة نزفية، أدوية)، وفرط التخثّر (خثار، وذمة). افحص الحيويات، ضخامة الكبد/الطحال، اعتلال العقد، لون الجلد، وذمة الأطراف، ونزف المستقيم. وطابِق الأدوية الأساسية بعناية؛ ووظيفة الكبد والكلية تؤثّران في قرارات النزف ووقاية الخثار الوريدي.` }
        },
        {
          type: 'subheading', text: { en: 'Anemia & Transfusion Thresholds', ar: 'فقر الدم وعتبات النقل' }
        },
        {
          type: 'paragraph',
          html: {
            en: `Chronic anemia is one of the commonest preoperative findings (nutritional, cancer, renal, inflammatory, infectious, heritable). Because oxygen-delivery reserve far exceeds tissue utilization, hemoglobin well below normal is generally tolerated by healthy patients. Practice has shifted from liberal to <strong>restrictive transfusion</strong> (AABB 2016, >12,000 patients across 31 trials).`,
            ar: `فقر الدم المزمن من أشيع الموجودات قبل الجراحة (تغذوي، سرطان، كلوي، التهابي، انتاني، وراثي). ولأن احتياطي توصيل الأكسجين يفوق بكثير استهلاك النسج، يتحمّل الأصحّاء خضاباً أدنى من الطبيعي بكثير. وتحوّلت الممارسة من النقل السخيّ إلى <strong>النقل التقييدي</strong> (AABB 2016، >12,000 مريض عبر 31 تجربة).` }
        },
        {
          type: 'table', hy: '★★ عتبات نقل الدم',
          caption: { en: 'Hemoglobin transfusion triggers by scenario', ar: 'محرّضات نقل الخضاب حسب الحالة' },
          headers: [ { en: 'Scenario', ar: 'الحالة' }, { en: 'Threshold', ar: 'العتبة' }, { en: 'Evidence', ar: 'الدليل' } ],
          rows: [
            [ { en: 'Most stable, asymptomatic inpatients (incl. critically ill)', ar: 'معظم المرضى المستقرّين اللاعرضيين (بما فيهم الحرجون)' }, { en: 'Hgb ≤7 g/dL', ar: 'Hgb ≤7 غ/دل' }, { en: 'TRICC; TRISS (septic shock); GI bleeding (lower 30-day mortality)', ar: 'TRICC؛ TRISS (صدمة إنتانية)؛ نزف هضمي (وفيات 30 يوماً أقل)' } ],
            [ { en: 'Cardiovascular disease / cardiac surgery', ar: 'داء قلبي وعائي / جراحة قلبية' }, { en: 'Consider Hgb 8 g/dL', ar: 'فكّر بـHgb 8 غ/دل' }, { en: 'TRICS III (7.5 vs 8.5–9.5 no difference); FOCUS (8 vs 10 no worse, hip fracture)', ar: 'TRICS III (7.5 مقابل 8.5–9.5 لا فرق)؛ FOCUS (8 مقابل 10 ليس أسوأ، كسر ورك)' } ],
            [ { en: 'Acutely bleeding / hemodynamically unstable / massive trauma', ar: 'نزف حاد / عدم استقرار هيموديناميكي / رضّ هائل' }, { en: 'Empiric / massive transfusion protocol', ar: 'تجريبي / بروتوكول النقل الكتلي' }, { en: 'Lab-based triggers unrealistic; closer to hypovolemic shock', ar: 'المحرّضات المخبرية غير واقعية؛ أقرب للصدمة نقص الحجم' } ]
          ]
        },
        {
          type: 'table', hy: '★ مخاطر نقل الكريات الحمر (جدول 19.12)',
          caption: { en: 'Approximate risk per RBC unit', ar: 'الخطر التقريبي لكل وحدة كريات حمر' },
          headers: [ { en: 'Adverse event', ar: 'الحدث الضار' }, { en: 'Approx. risk / unit', ar: 'الخطر التقريبي/وحدة' } ],
          rows: [
            [ { en: 'Febrile reaction', ar: 'تفاعل حروري' }, '1:60' ],
            [ { en: 'Transfusion-associated circulatory overload (TACO)', ar: 'حمل دوراني مرتبط بالنقل (TACO)' }, '1:100' ],
            [ { en: 'Allergic reaction', ar: 'تفاعل تحسّسي' }, '1:250' ],
            [ { en: 'Transfusion-related acute lung injury (TRALI)', ar: 'أذية رئة حادة مرتبطة بالنقل (TRALI)' }, '1:12,000' ],
            [ { en: 'Hepatitis C (HCV) transmission', ar: 'انتقال التهاب الكبد C (HCV)' }, '1:1,149,000' ],
            [ { en: 'Hepatitis B (HBV) transmission', ar: 'انتقال التهاب الكبد B (HBV)' }, { en: '1:843,000 – 1:1,208,000', ar: '1:843,000 – 1:1,208,000' } ],
            [ { en: 'HIV transmission', ar: 'انتقال HIV' }, '1:1,467,000' ],
            [ { en: 'Fatal hemolytic reaction', ar: 'تفاعل انحلالي مميت' }, '1:1,972,000' ]
          ]
        },
        {
          type: 'info-box', variant: 'info',
          html: {
            en: `<strong>Footnote (Table 19.12):</strong> the febrile-reaction risk depends on leukoreduction timing — about <strong>1:91 with pre-storage</strong> leukoreduction vs <strong>1:46 with post-storage</strong> leukoreduction. Viral-transmission risks are now extremely low owing to nucleic-acid testing of the blood supply.`,
            ar: `<strong>حاشية (جدول 19.12):</strong> يعتمد خطر التفاعل الحروري على توقيت إزالة الكريّات البيض — نحو <strong>1:91 مع الإزالة قبل التخزين</strong> مقابل <strong>1:46 مع الإزالة بعد التخزين</strong>. وأصبحت مخاطر الانتقال الفيروسي منخفضة جداً بفضل اختبار الحمض النووي للمخزون الدموي.` }
        },
        {
          type: 'subheading', text: { en: 'Inherited Coagulopathy', ar: 'اعتلال التخثّر الوراثي' }
        },
        {
          type: 'paragraph',
          html: {
            en: `<strong>Routine preoperative bleeding-diathesis screening is discouraged</strong> — workup is guided by a bleeding-risk history (frequent nosebleeds, menorrhagia, intraarticular bleeds, hereditary disease, prior procedural bleeding, anticoagulant/antiplatelet use). Exam: epistaxis, gingival bleeding, cutaneous petechiae suggest <em>platelet/collagen disorders</em>; hemarthrosis, deep hematomas, large palpable ecchymoses suggest <em>factor deficiency</em>. If the history/exam indicates risk → CBC with platelets, PT/INR, aPTT, creatinine, hepatic panel; refer hereditary disorders to hematology. <strong>Spontaneous bleeding generally needs platelet count below 30,000/µL.</strong>`,
            ar: `<strong>الفحص الروتيني لأهبة النزف قبل العملية غير محبّذ</strong> — والاستقصاء توجّهه قصة خطر النزف (رعاف متكرّر، غزارة طمث، نزف داخل مفصلي، داء وراثي، نزف إجرائي سابق، استخدام مضادات تخثّر/صفيحات). الفحص: رعاف، نزف لثوي، نقاط نزفية جلدية توحي بـ<em>اضطرابات صفيحات/كولاجين</em>؛ ونزف مفصلي، أورام دموية عميقة، كدمات كبيرة مجسوسة توحي بـ<em>عوز عامل</em>. وإن دلّت القصة/الفحص على خطر → تعداد دم مع صفيحات، PT/INR، aPTT، كرياتينين، لوحة كبدية؛ وأحِل الوراثية للدمويات. و<strong>النزف العفوي يحتاج عادةً صفيحات دون 30,000/ميكرولتر.</strong>` }
        },
        {
          type: 'table', hy: '★ تفسير PT/aPTT في النزف الوراثي',
          caption: { en: 'Coagulation test pattern → likely defect', ar: 'نمط فحوص التخثّر → الخلل المرجَّح' },
          headers: [ { en: 'Pattern', ar: 'النمط' }, { en: 'Likely defect', ar: 'الخلل المرجَّح' } ],
          rows: [
            [ { en: 'Isolated ↑aPTT', ar: '↑aPTT منعزل' }, { en: 'Factor VIII (hemophilia A), IX (hemophilia B), or XI deficiency — A & B are X-linked recessive & commonest', ar: 'عوز العامل VIII (الناعور A)، IX (الناعور B)، أو XI — A وB مرتبطان بـX متنحٍّ وأشيع' } ],
            [ { en: 'Isolated ↑PT', ar: '↑PT منعزل' }, { en: 'Factor VII deficiency (rare), if no drug/cirrhosis contributor', ar: 'عوز العامل VII (نادر)، إن لم يوجد دواء/تشمّع' } ],
            [ { en: 'Both ↑PT & ↑aPTT', ar: 'ارتفاع PT وaPTT معاً' }, { en: 'Common-pathway defect (factors II, V, X, fibrinogen). Inherited rare → seek acquired causes: vitamin K deficiency, supratherapeutic warfarin, hepatic insufficiency, DIC', ar: 'خلل المسار المشترك (العوامل II، V، X، فيبرينوجين). والوراثي نادر → ابحث عن أسباب مكتسبة: عوز فيتامين K، وارفارين فوق علاجي، قصور كبدي، DIC' } ],
            [ { en: 'Normal PT/aPTT + bleeding', ar: 'PT/aPTT طبيعي + نزف' }, { en: 'Thrombocytopenia/platelet dysfunction (vWD = commonest, Bernard-Soulier, Glanzmann; acquired: cirrhosis, MDS, uremia, aspirin/P2Y12/NSAIDs), OR factor XIII deficiency, OR vascular/connective-tissue disorder', ar: 'نقص/خلل صفيحات (vWD الأشيع، Bernard-Soulier، Glanzmann؛ مكتسب: تشمّع، MDS، يوريميا، أسبرين/P2Y12/NSAIDs)، أو عوز العامل XIII، أو اضطراب وعائي/نسيج ضامّ' } ]
          ]
        },
        {
          type: 'card', hy: '★ سلسلة الفحوص التأكيدية (Fig. 19.5)',
          title: { en: 'Confirmatory work-up after the screening pattern', ar: 'سلسلة الفحوص التأكيدية بعد النمط المبدئي' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Suspected von Willebrand disease →</strong> measure <strong>vWF antigen, vWF activity (ristocetin cofactor, vWF:RCo), factor VIII level, vWF multimer analysis,</strong> and <strong>ristocetin-induced platelet aggregation (RIPA)</strong> — together these classify type 1 vs 2 (2A/2B/2M) vs 3.', ar: '<strong>اشتباه داء فون فيلبراند →</strong> قِس <strong>مستضدّ vWF، نشاط vWF (عامل الريستوسيتين المساعد vWF:RCo)، مستوى العامل VIII، تحليل متعدّدات أشكال vWF،</strong> و<strong>تكدّس الصفيحات المحرّض بالريستوسيتين (RIPA)</strong> — وتُصنّف معاً النمط 1 مقابل 2 (2A/2B/2M) مقابل 3.' },
              { en: '<strong>Suspected intrinsic platelet disorder →</strong> obtain a <strong>platelet count, peripheral-smear morphology, platelet aggregometry,</strong> and (for rare disorders) <strong>electron microscopy</strong>.', ar: '<strong>اشتباه خلل صفيحات ذاتي →</strong> اطلب <strong>تعداد صفيحات، ومورفولوجيا اللطاخة المحيطية، وقياس تكدّس الصفيحات (aggregometry)،</strong> و(للاضطرابات النادرة) <strong>المجهر الإلكتروني</strong>.' },
              { en: '<strong>Prolonged PT and aPTT together →</strong> after excluding factor deficiency, perform a <strong>mixing study</strong> and a <strong>lupus-anticoagulant screen</strong> (correction on mixing suggests factor deficiency; failure to correct suggests an inhibitor/antiphospholipid antibody).', ar: '<strong>تطاوُل PT وaPTT معاً →</strong> بعد استبعاد عوز العامل، أجرِ <strong>دراسة المزج (mixing study)</strong> و<strong>مسح المضادّ الذؤابي (lupus anticoagulant)</strong> (التصحيح بالمزج يوحي بعوز عامل؛ وعدم التصحيح يوحي بمثبّط/ضدّ فوسفولبيدي).' },
              { en: '<strong>Bleeding despite normal coagulation & platelet studies →</strong> consider a <strong>rare fibrinolytic disorder</strong> (e.g., α2-antiplasmin or PAI-1 deficiency) and a <strong>vascular/connective-tissue evaluation</strong>; in children with unexplained bruising, also consider a <strong>child-abuse (nonaccidental injury) work-up</strong>.', ar: '<strong>نزف رغم طبيعية فحوص التخثّر والصفيحات →</strong> فكّر في <strong>اضطراب انحلال فيبريني نادر</strong> (مثل عوز α2-antiplasmin أو PAI-1) و<strong>تقييم وعائي/نسيج ضامّ</strong>؛ وفي الأطفال ذوي الكدمات غير المفسّرة، فكّر أيضاً في <strong>تقييم إساءة معاملة الطفل (الأذية غير العَرَضية)</strong>.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ تدبير الناعور وداء فون فيلبراند',
          title: { en: 'Hemophilia & von Willebrand disease', ar: 'الناعور وداء فون فيلبراند' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Hemophilia A (factor VIII):</strong> mild (VIII >5%) responds to <strong>DDAVP</strong> on surgery day (raises VIII up to 5-fold within 90 min); measure levels and redose daily/BID — watch for <strong>hyponatremia</strong> (serious in the elderly). Severe → <strong>factor concentrate within 10–20 min of incision</strong> (minimize repeat dosing to reduce inhibitor development). <strong>Up to 25% of severe hemophilia A develop factor-VIII inhibitors</strong> → screen 1 week preop if prior treatments; if present, use bypassing agents (activated recombinant factor VIIa or activated PCC).', ar: '<strong>الناعور A (العامل VIII):</strong> الخفيف (VIII >5%) يستجيب لـ<strong>DDAVP</strong> يوم العملية (يرفع VIII حتى 5 أضعاف خلال 90 دقيقة)؛ قِس المستويات وأعِد الجرعة يومياً/مرّتين — واحذر <strong>نقص الصوديوم</strong> (خطير عند المسنّين). والشديد → <strong>مركّز عامل خلال 10–20 دقيقة من الشق</strong> (قلّل تكرار الجرعات لتقليل تطوّر المثبّطات). و<strong>حتى 25% من الناعور A الشديد يطوّرون مثبّطات للعامل VIII</strong> → افحص قبل أسبوع إن سبق العلاج؛ وعند وجودها استخدم عوامل تجاوز (عامل VIIa مأشوب مفعّل أو PCC مفعّل).' },
              { en: '<strong>Hemophilia B (factor IX):</strong> does NOT respond to DDAVP → even mild forms need factor replacement before and after major surgery.', ar: '<strong>الناعور B (العامل IX):</strong> لا يستجيب لـDDAVP → حتى الأشكال الخفيفة تحتاج تعويض عامل قبل وبعد الجراحة الكبرى.' },
              { en: '<strong>von Willebrand disease (vWF carries factor VIII):</strong> Type 1 (partial deficiency, commonest) responds to DDAVP 1 hour before incision (vWF is an acute-phase reactant → stays elevated postop). Type 2 (qualitative: 2A, 2B, 2M) — DDAVP gives partial response in 2A/2M but is <strong>contraindicated in 2B</strong> (causes thrombocytopenia). Type 3 (complete deficiency) does NOT respond → <strong>vWF concentrate is the treatment of choice for all type 3 and most type 2</strong>.', ar: '<strong>داء فون فيلبراند (vWF يحمل العامل VIII):</strong> النمط 1 (عوز جزئي، الأشيع) يستجيب لـDDAVP قبل الشق بساعة (vWF كاشف طور حاد → يبقى مرتفعاً بعد العملية). النمط 2 (نوعي: 2A، 2B، 2M) — DDAVP يعطي استجابة جزئية في 2A/2M لكنه <strong>مضادّ استطباب في 2B</strong> (يسبّب نقص صفيحات). النمط 3 (عوز كامل) لا يستجيب → <strong>مركّز vWF هو العلاج الأمثل لكل النمط 3 ومعظم النمط 2</strong>.' }
            ]}
          ]
        },
        {
          type: 'table', hy: '★ تعويض vWF حول العمل (جدول 19.13)',
          caption: { en: 'Recombinant vWF replacement & target trough levels (vWD)', ar: 'تعويض vWF المأشوب ومستويات الحضيض المستهدفة (داء فون فيلبراند)' },
          headers: [ { en: 'Setting', ar: 'السياق' }, { en: 'Loading dose', ar: 'جرعة التحميل' }, { en: 'Target levels', ar: 'المستويات المستهدفة' } ],
          rows: [
            [ { en: 'Major surgery', ar: 'جراحة كبرى' }, { en: 'rVWF 40–60 IU/kg (infuse 12–24 h preop, ± extra rVWF/FVIII 1–2 h preop)', ar: 'rVWF 40–60 وحدة/كغ (تسريب 12–24 سا قبل العملية، ± rVWF/FVIII إضافي 1–2 سا قبلها)' }, { en: 'Preop FVIII:C ≥60 IU/dL (within 3 h of start); keep FVIII:C & VWF:RCo >50 IU/dL for 72 h, then >30 IU/dL', ar: 'FVIII:C قبل العملية ≥60 وحدة/دل (خلال 3 سا من البدء)؛ أبقِ FVIII:C وVWF:RCo >50 وحدة/دل لـ72 سا، ثم >30 وحدة/دل' } ],
            [ { en: 'Minor surgery / dental / invasive procedures', ar: 'جراحة صغرى / أسنان / إجراءات راضّة' }, { en: 'rVWF 40–60 IU/kg', ar: 'rVWF 40–60 وحدة/كغ' }, { en: 'Preop FVIII:C ≥30 IU/dL (within 3 h); keep FVIII:C >30 & VWF:RCo ≥30 IU/dL for 72 h', ar: 'FVIII:C قبل العملية ≥30 وحدة/دل (خلال 3 سا)؛ أبقِ FVIII:C >30 وVWF:RCo ≥30 وحدة/دل لـ72 سا' } ]
          ]
        },
        {
          type: 'subheading', text: { en: 'Antiplatelet & Anticoagulation Management', ar: 'تدبير مضادات الصفيحات والتمييع' }
        },
        {
          type: 'list', style: 'fancy',
          items: [
            { en: '<strong>Antiplatelets:</strong> chronic low-dose aspirin with NO prior stent → continue perioperatively if bleeding risk is low. Avoid elective surgery requiring DAPT interruption <strong>within 30 days of BMS or 6 months of DES</strong> (may reduce to 3 months post-DES if delay risk > thrombosis risk). For urgent surgery within 4 weeks of BMS/DES → continue DAPT unless life-threatening bleeding risk. <strong>POISE-2:</strong> starting aspirin de novo for perioperative cardiac protection gives NO benefit on death/MI and increases major bleeding.', ar: '<strong>مضادات الصفيحات:</strong> أسبرين مزمن منخفض الجرعة بلا دعامة سابقة → تابِع حول العمل إن كان خطر النزف منخفضاً. وتجنّب الجراحة الانتقائية المتطلّبة إيقاف DAPT <strong>خلال 30 يوماً من BMS أو 6 أشهر من DES</strong> (يمكن خفضه لـ3 أشهر بعد DES إن فاق خطر التأخير خطرَ الخثار). وللجراحة العاجلة خلال 4 أسابيع من BMS/DES → تابِع DAPT ما لم يكن خطر نزف مهدّد للحياة. و<strong>POISE-2:</strong> بدء الأسبرين حديثاً للوقاية القلبية حول العمل بلا فائدة على الوفاة/الاحتشاء ويزيد النزف الكبير.' },
            { en: '<strong>Warfarin (half-life 36–42 h):</strong> stop <strong>5 days before</strong> elective surgery (no extra PT/INR needed); check INR 1–2 days preop if stopped <5 days or recent INR >4.5. If INR >1.5 → oral vitamin K or FFP. Because warfarin takes 4–5 days to re-therapeutic, restarting within 24 h postop still leaves ~8–9 subtherapeutic days.', ar: '<strong>الوارفارين (عمر النصف 36–42 سا):</strong> أوقِف <strong>5 أيام قبل</strong> العملية الانتقائية (لا حاجة لـPT/INR إضافي)؛ افحص INR قبل 1–2 يوم إن أُوقف <5 أيام أو كان INR حديثاً >4.5. وإن كان INR >1.5 → فيتامين K فموي أو بلازما طازجة. ولأن الوارفارين يحتاج 4–5 أيام ليعود علاجياً، فإعادته خلال 24 سا بعد العملية تترك ~8–9 أيام دون المستوى العلاجي.' },
            { en: '<strong>Bridging:</strong> reserved for <strong>very high thromboembolic risk</strong> — recent ischemic stroke, acute arterial embolism, <strong>mechanical heart valve</strong>, CHA₂DS₂-VASc 7–8, or high-risk VTE. <strong>BRIDGE trial: forgoing LMWH bridging in atrial fibrillation does NOT increase arterial thromboembolism and decreases major bleeding</strong> → don\'t bridge routine AF. When bridging: stop <strong>unfractionated heparin 4–6 h</strong> and <strong>LMWH 24 h</strong> before surgery; resume therapeutic LMWH 48–72 h postop (high-bleeding-risk ops) or 24 h (minor). Patients at exceptionally high clotting risk should not have elective surgery until risk is optimized — e.g., recent ischemic stroke, or inadequately anticoagulated atrial fibrillation with <strong>CHA₂DS₂-VASc >1 (males) or >2 (females)</strong>; very-low-bleeding-risk operations (e.g., many cutaneous) can proceed without interruption.', ar: '<strong>الجسر:</strong> محصور بـ<strong>الخطر الخثاري العالي جداً</strong> — سكتة إقفارية حديثة، انصمام شرياني حاد، <strong>صمّام قلبي ميكانيكي</strong>، CHA₂DS₂-VASc 7–8، أو خثار وريدي عالي الخطر. و<strong>تجربة BRIDGE: ترك الجسر بـLMWH في الرجفان الأذيني لا يزيد الانصمام الشرياني ويُقلّل النزف الكبير</strong> → لا تجسر الرجفان الروتيني. وعند الجسر: أوقِف <strong>الهيبارين غير المجزّأ 4–6 سا</strong> و<strong>LMWH 24 سا</strong> قبل العملية؛ وأعِد LMWH العلاجي 48–72 سا بعد العملية (عمليات عالية النزف) أو 24 سا (الصغرى). والمرضى عالو خطر التخثّر استثنائياً يؤجَّل انتقائيّهم حتى يُحسَّن الخطر — مثل سكتة إقفارية حديثة، أو رجفان أذيني غير مُمَيَّع كفايةً مع <strong>CHA₂DS₂-VASc >1 (ذكور) أو >2 (إناث)</strong>؛ والعمليات منخفضة النزف جداً (مثل كثير من الجلدية) تتابع بلا إيقاف.' }
          ]
        },
        {
          type: 'table', hy: '★★ مضادات التخثّر الفموية (جدول 19.14)',
          caption: { en: 'Oral anticoagulants — PAUSE-trial timing', ar: 'مضادات التخثّر الفموية — توقيت تجربة PAUSE' },
          headers: [ { en: 'Drug', ar: 'الدواء' }, { en: 'Mechanism / clearance', ar: 'الآلية / التصفية' }, { en: 'Half-life', ar: 'عمر النصف' }, { en: 'Preop hold', ar: 'الإيقاف قبل العملية' }, { en: 'Reversal', ar: 'العكس' } ],
          rows: [
            [ { en: 'Warfarin', ar: 'وارفارين' }, { en: 'Vitamin K–dependent factors / hepatic', ar: 'عوامل معتمدة على فيتامين K / كبدي' }, '36–42 h', '5 days', { en: 'Vitamin K, FFP, 4-factor PCC', ar: 'فيتامين K، بلازما، PCC رباعي' } ],
            [ { en: 'Dabigatran', ar: 'دابيغاتران' }, { en: 'Direct thrombin inhibitor / RENAL', ar: 'مثبّط ثرومبين مباشر / كلوي' }, '12–17 h', { en: '1–2 d (2 d if renal impairment/high-risk)', ar: '1–2 ي (يومان مع قصور كلوي/خطر عالٍ)' }, { en: 'Idarucizumab 5 g IV', ar: 'إيداروسيزوماب 5 غ وريدي' } ],
            [ { en: 'Rivaroxaban', ar: 'ريفاروكسابان' }, { en: 'Factor Xa inhibitor / renal + hepatic (CYP3A4)', ar: 'مثبّط العامل Xa / كلوي + كبدي (CYP3A4)' }, '5–9 h', { en: '24 h low-risk / 48 h high-risk', ar: '24 سا منخفض / 48 سا عالٍ' }, { en: 'Andexanet alfa', ar: 'أندكسانيت ألفا' } ],
            [ { en: 'Apixaban', ar: 'أبيكسابان' }, { en: 'Factor Xa inhibitor / renal + hepatic (CYP3A4)', ar: 'مثبّط العامل Xa / كلوي + كبدي (CYP3A4)' }, '8–12 h', { en: '24 h low-risk / 48 h high-risk', ar: '24 سا منخفض / 48 سا عالٍ' }, { en: 'Andexanet alfa', ar: 'أندكسانيت ألفا' } ],
            [ { en: 'Edoxaban (Savaysa)', ar: 'إيدوكسابان (Savaysa)' }, { en: 'Factor Xa inhibitor / renal + hepatic', ar: 'مثبّط العامل Xa / كلوي + كبدي' }, { en: 'Rapid onset', ar: 'بدء سريع' }, { en: '24 h low-risk / 48 h high-risk', ar: '24 سا منخفض / 48 سا عالٍ' }, { en: 'Andexanet alfa', ar: 'أندكسانيت ألفا' } ]
          ]
        },
        {
          type: 'info-box', variant: 'info',
          html: {
            en: `<strong>DOAC advantages over warfarin:</strong> rapid onset (<4 h), short half-life (shorter interruption), no routine drug-level monitoring. Resume 1–2 days postop. The four agents are the direct thrombin inhibitor <strong>dabigatran</strong> and the direct factor Xa inhibitors <strong>rivaroxaban, apixaban, and edoxaban (Savaysa)</strong>. Dabigatran is monitored by dilute thrombin time / LC-MS/MS; Xa inhibitors by chromogenic anti-Xa assay. <strong>Factor Xa inhibitors are CYP3A4 + P-glycoprotein substrates</strong> — drugs inhibiting both (classic: ketoconazole) profoundly amplify anticoagulation. Other interactions: amiodarone, SSRIs, cimetidine (inhibitors); carbamazepine, phenytoin, rifampin (inducers). <strong>Idarucizumab</strong> (2015) reverses dabigatran; <strong>andexanet alfa</strong> (2018) reverses Xa inhibitors (400–800 mg bolus + infusion).`,
            ar: `<strong>مزايا DOAC على الوارفارين:</strong> بدء سريع (<4 سا)، عمر نصف قصير (إيقاف أقصر)، لا مراقبة روتينية لمستوى الدواء. تُستأنف بعد 1–2 يوم. والعوامل الأربعة هي مثبّط الثرومبين المباشر <strong>دابيغاتران</strong> ومثبّطات العامل Xa المباشرة <strong>ريفاروكسابان وأبيكسابان وإيدوكسابان (Savaysa)</strong>. ويُراقَب الدابيغاتران بزمن الثرومبين المخفّف / LC-MS/MS؛ ومثبّطات Xa بمقايسة anti-Xa اللونية. و<strong>مثبّطات العامل Xa ركائز لـCYP3A4 + البروتين السكري P (P-glycoprotein)</strong> — والأدوية المثبّطة لكليهما (الكلاسيكي: كيتوكونازول) تُضخّم التمييع بشدّة. وتداخلات أخرى: أميودارون، SSRIs، سيميتيدين (مثبّطات)؛ كاربامازيبين، فينيتوين، ريفامبين (محرّضات). و<strong>الإيداروسيزوماب</strong> (2015) يعكس الدابيغاتران؛ و<strong>أندكسانيت ألفا</strong> (2018) يعكس مثبّطات Xa (حقنة 400–800 ملغ + تسريب).` }
        }
      ]
    },

    /* ===================== 7) الصمّاوي والتغذية ===================== */
    {
      id: 'endo',
      title: { en: 'Endocrine System, Nutrition & Obesity', ar: 'الجهاز الصمّاوي والتغذية والبدانة' },
      intro: { en: 'Source: Sabiston 22e, Ch.19 — Diabetes, metabolic syndrome, thyroid, adrenal/steroids, neoplastic endocrinopathies, nutrition, obesity.', ar: 'المصدر: Sabiston ط22، فصل 19 — السكري، المتلازمة الاستقلابية، الدرق، الكظر/الستيرويد، الاعتلالات الصمّاوية الورمية، التغذية، البدانة.' },
      blocks: [
        {
          type: 'subheading', text: { en: 'Diabetes Mellitus', ar: 'الداء السكري' }
        },
        {
          type: 'paragraph',
          html: {
            en: `<strong>~11% of the US population has diabetes.</strong> Chronic sequelae affect cardiovascular, renal, and neurologic systems. Preoperative workup: ECG and electrolytes (long-term effects on myocardium, conduction, renal function), and <strong>HbA1c</strong> for glycemic control. Perioperative glucose target is ~<strong>140–180 mg/dL</strong> (avoid tight control/hypoglycemia). Endocrinology consultation helps with complex regimens or poor control.`,
            ar: `<strong>~11% من سكان أمريكا مصابون بالسكري.</strong> والعقابيل المزمنة تطال القلبي الوعائي والكلوي والعصبي. والاستقصاء قبل الجراحي: ECG وشوارد (آثار طويلة الأمد على العضلة القلبية والتوصيل والكلية)، و<strong>HbA1c</strong> لضبط السكر. وهدف السكر حول العمل ~<strong>140–180 ملغ/دل</strong> (تجنّب الضبط الصارم/نقص السكر). واستشارة الغدد تفيد في الأنظمة المعقّدة أو الضبط السيّئ.` }
        },
        {
          type: 'table', hy: '★★ ضبط أدوية السكري يوم العملية',
          caption: { en: 'Perioperative diabetes medication adjustments', ar: 'تعديلات أدوية السكري حول العمل' },
          headers: [ { en: 'Medication', ar: 'الدواء' }, { en: 'Day-of-surgery adjustment', ar: 'تعديل يوم العملية' } ],
          rows: [
            [ { en: 'Long-acting insulin (glargine, detemir)', ar: 'إنسولين طويل الأمد (غلارجين، ديتيمير)' }, { en: 'Give as scheduled', ar: 'أعطِ حسب الجدول' } ],
            [ { en: 'Intermediate-acting (NPH, zinc insulins)', ar: 'متوسّط الأمد (NPH، إنسولينات الزنك)' }, { en: 'Half dose the morning of surgery; resume full dose with normal diet', ar: 'نصف الجرعة صباح العملية؛ أعِد الكاملة مع الحمية الطبيعية' } ],
            [ { en: 'Short-acting (regular, lispro, glulisine, aspart)', ar: 'قصير الأمد (نظامي، ليسبرو، غلوليزين، أسبارت)' }, { en: 'Hold; not given the morning of surgery', ar: 'أوقِف؛ لا يُعطى صباح العملية' } ],
            [ { en: 'Premixed (70/30, 50/50)', ar: 'مخلوط مسبقاً (70/30، 50/50)' }, { en: '↓20% the night before, ↓50% the morning of surgery', ar: '↓20% الليلة السابقة، ↓50% صباح العملية' } ],
            [ { en: 'Insulin pump', ar: 'مضخّة إنسولين' }, { en: 'Set to basal infusion rate; reprogram once normal diet established', ar: 'اضبط على معدّل الأساس؛ أعِد البرمجة بعد عودة الحمية' } ],
            [ { en: 'Sulfonylureas (glyburide, glipizide, glimepiride) & metformin', ar: 'سلفونيل يوريا (غليبوريد، غليبيزيد، غليميبيريد) وميتفورمين' }, { en: 'Withhold the day of surgery', ar: 'أوقِف يوم العملية' } ],
            [ { en: 'DPP-4 inhibitors (gliptins)', ar: 'مثبّطات DPP-4 (غليبتينات)' }, { en: 'Give the morning of surgery', ar: 'أعطِ صباح العملية' } ],
            [ { en: 'SGLT2 inhibitors', ar: 'مثبّطات SGLT2' }, { en: 'Hold 3–4 days before (euglycemic DKA, hypovolemia, UTI risk)', ar: 'أوقِف 3–4 أيام قبل (حماض كيتوني سويّ السكر، نقص حجم، خطر انتان بولي)' } ],
            [ { en: 'GLP-1 agonists', ar: 'ناهضات GLP-1' }, { en: 'Hold 1 week before surgery', ar: 'أوقِف قبل العملية بأسبوع' } ]
          ]
        },
        {
          type: 'info-box', variant: 'info', hy: '★ المتلازمة الاستقلابية',
          html: {
            en: `<strong>Metabolic syndrome</strong> (insulin-resistance syndrome / syndrome X) affects ~22% of the US population — diagnosed by <strong>any 3 of 5</strong>: ① abdominal obesity (waist ≥102 cm men / ≥88 cm women), ② fasting glucose >100 mg/dL (or on therapy), ③ BP >130/85 (or on therapy), ④ HDL <40 men / <50 women, ⑤ triglycerides >150 (or on a statin). It increases delayed wound healing, postoperative infections, and cardiovascular complications → meticulous BP and glucose control.`,
            ar: `<strong>المتلازمة الاستقلابية</strong> (متلازمة مقاومة الإنسولين / متلازمة X) تصيب ~22% من سكان أمريكا — تُشخّص بـ<strong>أي 3 من 5</strong>: ① بدانة بطنية (خصر ≥102 سم رجال / ≥88 سم نساء)، ② سكر صائم >100 ملغ/دل (أو على علاج)، ③ ضغط >130/85 (أو على علاج)، ④ HDL <40 رجال / <50 نساء، ⑤ شحوم ثلاثية >150 (أو على ستاتين). وترفع تأخّر التئام الجرح والانتانات بعد العملية والاختلاطات القلبية الوعائية → اضبط الضغط والسكر بدقّة.` }
        },
        {
          type: 'subheading', text: { en: 'Thyroid & Adrenocortical Systems', ar: 'الجهازان الدرقي والكظري' }
        },
        {
          type: 'list', style: 'fancy',
          items: [
            { en: '<strong>Thyroid:</strong> a thyroid panel + TSH identifies endocrinopathy. <strong>Hyperthyroid patients are suppressed before thyroid surgery</strong>, and <strong>nonthyroid elective surgery is delayed until hyperthyroidism is addressed</strong>. Asymptomatic hypothyroidism can start replacement at any time perioperatively; <strong>symptomatic hypothyroidism</strong> (fatigue, weight gain, heat dysregulation; affects electrolytes, coagulation, myocardial conduction) requires <strong>delaying elective surgery until corrected</strong>.', ar: '<strong>الدرق:</strong> لوحة درقية + TSH تكشف الاعتلال. و<strong>مفرطو الدرق يُثبَّطون قبل جراحة الدرق</strong>، و<strong>الجراحة الانتقائية غير الدرقية تُؤجَّل حتى معالجة فرط الدرق</strong>. وقصور الدرق اللاعرضي يمكن بدء تعويضه في أي وقت حول العمل؛ و<strong>قصور الدرق العرضي</strong> (تعب، زيادة وزن، اختلال تنظيم الحرارة؛ يؤثّر في الشوارد والتخثّر والتوصيل القلبي) يتطلّب <strong>تأجيل الجراحة الانتقائية حتى التصحيح</strong>.' },
            { en: '<strong>Functional adrenal/paraganglioma tumors</strong> (pheochromocytoma, functional adrenocortical carcinoma, functional paraganglioma) overproduce catecholamines → life-threatening perioperatively. Test all adrenal neoplasms for hormone production; achieve <strong>α- and β-adrenergic blockade before the planned operation</strong>. <strong>Avoid urgent operations without sufficient adrenergic blockade.</strong>', ar: '<strong>أورام الكظر/الورم جانب العقدي (paraganglioma) الوظيفية</strong> (ورم القواتم، سرطانة قشر كظر وظيفية، ورم جانب عقدي (paraganglioma) وظيفي) تُفرط إنتاج الكاتيكولامينات → مهدّدة للحياة حول العمل. افحص كل أورام الكظر للإفراز الهرموني؛ وحقّق <strong>حصاراً ألفا وبيتا أدرينرجياً قبل العملية المخطّطة</strong>. و<strong>تجنّب العمليات العاجلة بلا حصار أدرينرجي كافٍ.</strong>' }
          ]
        },
        {
          type: 'card', hy: '★★ ستيرويد الشدّة ومحور HPA',
          title: { en: 'Steroids & HPA-axis suppression', ar: 'الستيرويدات وكبت محور HPA' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>~1% of the US population uses glucocorticoids.</strong> Not all need high-dose stress steroids. <strong>Low-dose users (prednisone ≤5 mg/day) continue baseline dosing.</strong> Those on higher doses for ≥3 weeks can be tested with a <strong>morning cortisol</strong>: <strong>&lt;5 µg/dL → needs replacement; &gt;10 µg/dL → continue normal dose; 5–10 µg/dL → low-dose ACTH stimulation test</strong> (lack of response = adrenal insufficiency → physiologic replacement).', ar: '<strong>~1% من سكان أمريكا يستخدمون الستيرويدات.</strong> وليس الجميع يحتاج ستيرويد شدّة عالي الجرعة. و<strong>مستخدمو الجرعة المنخفضة (بريدنيزون ≤5 ملغ/يوم) يتابعون جرعتهم الأساسية.</strong> ومن على جرعات أعلى لـ≥3 أسابيع يُختبَرون بـ<strong>كورتيزول صباحي</strong>: <strong>&lt;5 ميكروغ/دل → يحتاج تعويضاً؛ &gt;10 ميكروغ/دل → تابِع الجرعة الطبيعية؛ 5–10 ميكروغ/دل → اختبار تحريض ACTH منخفض الجرعة</strong> (غياب الاستجابة = قصور كظر → تعويض فيزيولوجي).' },
              { en: 'Consensus alternative — dose by <strong>surgical stress grade</strong>: <strong>Grade I (minor):</strong> continue daily dose + 25 mg hydrocortisone IV at induction if NPO. <strong>Grade II (moderate):</strong> daily dose + 25–50 mg at induction + 15–25 mg q6h until tolerating PO. <strong>Grade III (major):</strong> daily dose + 50 mg at induction + 25 mg q6h day 1, then 15 mg q6h until PO. <strong>Adrenal crisis:</strong> 100 mg hydrocortisone IV then 50 mg q6h + IV fluids (D5 if hypoglycemic), then taper.', ar: 'بديل توافقي — الجرعة حسب <strong>درجة الشدّة الجراحية</strong>: <strong>الدرجة I (صغرى):</strong> تابِع الجرعة اليومية + 25 ملغ هيدروكورتيزون وريدي عند الحثّ إن كان صائماً. <strong>الدرجة II (متوسّطة):</strong> الجرعة اليومية + 25–50 ملغ عند الحثّ + 15–25 ملغ كل 6 سا حتى تحمّل الفم. <strong>الدرجة III (كبرى):</strong> الجرعة اليومية + 50 ملغ عند الحثّ + 25 ملغ كل 6 سا يوم 1، ثم 15 ملغ كل 6 سا حتى الفم. <strong>أزمة الكظر:</strong> 100 ملغ هيدروكورتيزون وريدي ثم 50 ملغ كل 6 سا + سوائل وريدية (D5 إن نقص السكر)، ثم خفّض.' }
            ]}
          ]
        },
        {
          type: 'list', style: 'fancy',
          items: [
            { en: '<strong>Neoplastic endocrinopathies:</strong> functional pancreatic neoplasms secrete gastrin/insulin/glucagon/VIP. <strong>Carcinoid:</strong> clinically significant serotonin production is rare and usually requires liver metastases (→ carcinoid syndrome: flushing, diarrhea; diagnose via urinary <strong>5-HIAA</strong>). Symptomatic carcinoid or carcinoid liver metastases → <strong>somatostatin analogue (octreotide/octreotide LAR/lanreotide) before any operation</strong> to suppress hormone; long-standing carcinoid → evaluate for <strong>carcinoid heart disease</strong> (tricuspid regurgitation, pulmonic stenosis/regurgitation) and address valve disease before tumor surgery. Perioperative octreotide (preoperative infusion or large pre-induction dose) is imperative — intraoperative cardiovascular instability may require ongoing high-dose octreotide. <strong>SIADH</strong> (small cell lung cancer, other lung tumors, neurosurgery/trauma) → maintain euvolemia and correct sodium.', ar: '<strong>الاعتلالات الصمّاوية الورمية:</strong> أورام البنكرياس الوظيفية تُفرز غاسترين/إنسولين/غلوكاغون/VIP. و<strong>السرطاوي (carcinoid):</strong> إنتاج السيروتونين المهمّ سريرياً نادر ويتطلّب عادةً نقائل كبدية (→ متلازمة سرطاوية: توهّج، إسهال؛ تُشخّص بـ<strong>5-HIAA</strong> البولي). والسرطاوي العرضي أو نقائله الكبدية → <strong>نظير سوماتوستاتين (أوكتريوتيد/أوكتريوتيد LAR/لانريوتيد) قبل أي عملية</strong> لكبح الهرمون؛ والسرطاوي المزمن → قيّم <strong>داء القلب السرطاوي</strong> (قلس مثلّث الشرف، تضيّق/قلس رئوي) وعالِج الصمّام قبل جراحة الورم. وأوكتريوتيد حول العمل (تسريب قبل العملية أو جرعة كبيرة قبل الحثّ) ضروري — وعدم الاستقرار القلبي أثناء العمل قد يتطلّب أوكتريوتيد عالي الجرعة مستمراً. و<strong>SIADH</strong> (سرطان رئة صغير الخلايا، أورام رئة أخرى، جراحة أعصاب/رضّ) → حافظ على سواء الحجم وصحّح الصوديوم.' }
          ]
        },
        {
          type: 'subheading', text: { en: 'Nutrition Assessment', ar: 'تقييم التغذية' }
        },
        {
          type: 'paragraph',
          html: {
            en: `Surgery/trauma causes a transient <strong>catabolic state</strong> with rapid energy/protein consumption; perioperative malnutrition → impaired wound healing, infection, electrolyte abnormalities, organ dysfunction. Screen with weight-loss/chronic-illness history, dietary history, and exam (BMI, temporal wasting, edema, muscle mass, skin turgor, petechiae/ecchymoses, pressure ulcers). The most-used tool is the <strong>NRS-2002</strong>; a <strong>score ≥3 means nutritionally at risk → initiate a nutrition care plan</strong> (add 1 point if age >70).`,
            ar: `الجراحة/الرضّ تسبّب <strong>حالة تقويضية</strong> عابرة باستهلاك سريع للطاقة/البروتين؛ وسوء التغذية حول العمل → التئام معطّل، انتان، اضطرابات شاردية، خلل أعضاء. افحص بقصة نقص الوزن/المرض المزمن، والقصة الغذائية، والفحص (BMI، هزال صدغي، وذمة، كتلة عضلية، مرونة جلد، نقاط نزفية/كدمات، قرحات ضغط). وأكثر الأدوات استخداماً <strong>NRS-2002</strong>؛ و<strong>الدرجة ≥3 تعني خطراً تغذوياً → ابدأ خطّة رعاية تغذوية</strong> (أضِف نقطة إن كان العمر >70).` }
        },
        {
          type: 'subheading', text: { en: 'NRS-2002 internal scoring grid (Table 19.15)', ar: 'شبكة تنقيط NRS-2002 الداخلية (جدول 19.15)' }
        },
        {
          type: 'paragraph',
          html: {
            en: `The final NRS-2002 score is the <strong>sum of two component scores</strong> (impaired nutritional status + disease severity, each 0–3), plus <strong>1 age point if &gt;70 years</strong>. Each component is graded by its single worst qualifying feature.`,
            ar: `الدرجة النهائية لـNRS-2002 هي <strong>حاصل جمع مكوّنين</strong> (تدهور الحالة التغذوية + شدّة المرض، كلٌّ منهما 0–3)، إضافةً إلى <strong>نقطة عمرية واحدة إن تجاوز العمر 70 سنة</strong>. ويُصنَّف كل مكوّن بأسوأ صفة مؤهِّلة فيه.` }
        },
        {
          type: 'table', hy: '★★ شبكة NRS-2002: تدهور الحالة التغذوية',
          caption: { en: 'NRS-2002 — impaired nutritional-status component (0–3)', ar: 'NRS-2002 — مكوّن تدهور الحالة التغذوية (0–3)' },
          headers: [ { en: 'Score', ar: 'الدرجة' }, { en: 'Qualifying criteria (any one)', ar: 'المعايير المؤهِّلة (أيٌّ منها)' } ],
          rows: [
            [ { en: '0 — absent', ar: '0 — غائب' }, { en: 'Normal nutritional status', ar: 'حالة تغذوية طبيعية' } ],
            [ { en: '1 — mild', ar: '1 — خفيف' }, { en: 'Weight loss >5% over 3 months, OR food intake 50–75% of normal in the preceding week', ar: 'نقص وزن >5% خلال 3 أشهر، أو تناوُل غذائي 50–75% من الطبيعي في الأسبوع السابق' } ],
            [ { en: '2 — moderate', ar: '2 — متوسّط' }, { en: 'Weight loss >5% over 2 months, OR BMI 18.5–20.5 plus impaired general condition, OR intake 25–60% of normal', ar: 'نقص وزن >5% خلال شهرين، أو BMI 18.5–20.5 مع تدهور الحالة العامة، أو تناوُل 25–60% من الطبيعي' } ],
            [ { en: '3 — severe', ar: '3 — شديد' }, { en: 'Weight loss >5% over 1 month (~>15% over 3 months), OR BMI <18.5 plus impaired general condition, OR intake 0–25% of normal', ar: 'نقص وزن >5% خلال شهر (~>15% خلال 3 أشهر)، أو BMI <18.5 مع تدهور الحالة العامة، أو تناوُل 0–25% من الطبيعي' } ]
          ]
        },
        {
          type: 'table', hy: '★★ شبكة NRS-2002: شدّة المرض',
          caption: { en: 'NRS-2002 — disease-severity (metabolic stress) component (0–3)', ar: 'NRS-2002 — مكوّن شدّة المرض (الشدّة الاستقلابية) (0–3)' },
          headers: [ { en: 'Score', ar: 'الدرجة' }, { en: 'Representative conditions', ar: 'حالات تمثيلية' } ],
          rows: [
            [ { en: '0 — absent', ar: '0 — غائب' }, { en: 'Normal nutritional requirements', ar: 'احتياجات تغذوية طبيعية' } ],
            [ { en: '1 — mild', ar: '1 — خفيف' }, { en: 'Hip fracture; chronic disease with an acute complication — cirrhosis, COPD, chronic hemodialysis, diabetes, oncology', ar: 'كسر ورك؛ مرض مزمن مع اختلاط حادّ — تشمّع، COPD، تحال دموي مزمن، سكري، أورام' } ],
            [ { en: '2 — moderate', ar: '2 — متوسّط' }, { en: 'Major abdominal surgery, stroke, severe pneumonia, hematologic malignancy', ar: 'جراحة بطنية كبرى، سكتة دماغية، ذات رئة شديدة، خباثة دموية' } ],
            [ { en: '3 — severe', ar: '3 — شديد' }, { en: 'Head injury, bone-marrow transplant, ICU patients with APACHE II >10', ar: 'أذية رأس، زرع نقي عظم، مرضى عناية مركّزة بـAPACHE II >10' } ]
          ]
        },
        {
          type: 'info-box', variant: 'info',
          html: {
            en: `<strong>Care-plan combinations:</strong> the two component scores add together (e.g., a moderate-malnutrition patient undergoing major abdominal surgery scores 2 + 2 = 4; a mild-malnutrition COPD patient scores 1 + 1 = 2). A <strong>total ≥3 (after adding the age point)</strong> triggers a formal nutrition care plan; a total <3 prompts weekly rescreening.`,
            ar: `<strong>تركيبات خطّة الرعاية:</strong> تُجمع درجتا المكوّنين معاً (مثلاً مريض سوء تغذية متوسّط يخضع لجراحة بطنية كبرى = 2 + 2 = 4؛ ومريض COPD بسوء تغذية خفيف = 1 + 1 = 2). والمجموع <strong>≥3 (بعد إضافة نقطة العمر)</strong> يستوجب خطّة رعاية تغذوية رسمية؛ والمجموع <3 يستدعي إعادة فحص أسبوعية.` }
        },
        {
          type: 'table', hy: '★ مؤشّرات البروتين المصلية',
          caption: { en: 'Serum protein markers — half-lives & caveats', ar: 'مؤشّرات البروتين المصلية — أعمار النصف والمحاذير' },
          headers: [ { en: 'Marker', ar: 'المؤشّر' }, { en: 'Half-life', ar: 'عمر النصف' }, { en: 'Notes', ar: 'ملاحظات' } ],
          rows: [
            [ { en: 'Albumin', ar: 'ألبومين' }, { en: '~20 days', ar: '~20 يوماً' }, { en: '<strong>Albumin <3.5 = strong predictor of early postop morbidity/mortality</strong> (VA study); reflects chronic status; NEGATIVE acute-phase protein', ar: '<strong>ألبومين <3.5 = منبئ قوي بالمراضة/الوفيات الباكرة</strong> (دراسة VA)؛ يعكس الحالة المزمنة؛ بروتين طور حاد سلبي' } ],
            [ { en: 'Prealbumin', ar: 'بريألبومين' }, { en: '~2 days', ar: '~يومان' }, { en: 'Reflects more recent nutrition; also a negative acute-phase protein', ar: 'يعكس تغذية أحدث؛ أيضاً بروتين طور حاد سلبي' } ],
            [ { en: 'Transferrin', ar: 'ترانسفيرين' }, { en: '~8–9 days', ar: '~8–9 أيام' }, { en: 'Negative acute-phase protein; must also account for serum iron', ar: 'بروتين طور حاد سلبي؛ يجب حساب حديد المصل أيضاً' } ]
          ]
        },
        {
          type: 'info-box', variant: 'warning',
          html: {
            en: `<strong>Caution:</strong> during acute stress/inflammation, increased acute-phase-protein production <strong>lowers both albumin and prealbumin</strong>, making them less reliable perioperatively.`,
            ar: `<strong>تنبيه:</strong> أثناء الشدّة/الالتهاب الحاد، يؤدّي ازدياد إنتاج بروتينات الطور الحاد إلى <strong>خفض الألبومين والبريألبومين معاً</strong>، فيقلّ الاعتماد عليهما حول العمل.` }
        },
        {
          type: 'card', hy: '★★ دعم التغذية: المعوي مفضّل',
          title: { en: 'Nutrition supplementation', ar: 'دعم التغذية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>The enteral route is preferred</strong> in most situations: parenteral nutrition needs special venous access (infection-prone), ↑hyperglycemia, and often lacks immune-bolstering glutamine and omega-3s. The intestinal mucosa is a barrier producing intraluminal IgA; during starvation it becomes prone to <strong>bacterial translocation</strong> — enteral feeding maintains this barrier.', ar: '<strong>الطريق المعوي مفضّل</strong> في معظم الحالات: فالتغذية الوريدية تحتاج وصولاً وريدياً خاصاً (عرضة للانتان)، و↑فرط سكر، وكثيراً ما تفتقر للغلوتامين والأوميغا-3 المعزّزَين للمناعة. والمخاطية المعوية حاجز يُنتج IgA داخل اللمعة؛ وأثناء الصيام تصبح عرضة لـ<strong>الانتقال الجرثومي</strong> — والتغذية المعوية تحفظ هذا الحاجز.' },
              { en: '<strong>Prehabilitation:</strong> the 1991 VA TPN Cooperative — preoperative TPN caused MORE overall infectious complications, BUT <strong>severely malnourished patients had fewer noninfectious complications</strong> → reserve preoperative nutrition for severe malnutrition (NRS-2002). <strong>Do NOT delay surgery for nutrition in mildly malnourished patients.</strong>', ar: '<strong>إعادة التأهيل:</strong> تعاونية VA TPN 1991 — التغذية الوريدية قبل العملية سبّبت اختلاطات انتانية إجمالية أكثر، لكن <strong>الناقصون تغذوياً بشدّة قلّت اختلاطاتهم غير الانتانية</strong> → احفظ التغذية قبل العملية لسوء التغذية الشديد (NRS-2002). و<strong>لا تؤجّل الجراحة للتغذية في الناقصين بشكل خفيف.</strong>' },
              { en: '<strong>Postoperative feeding:</strong> start <strong>early enteral feeding (within 24 h)</strong> — a key ERAS element; do NOT wait for objective bowel function. Few true contraindications: obstruction, intestinal ischemia, bowel discontinuity, high-output fistulas, severe malabsorption (mechanical ventilation, vasopressors, open abdomen are NOT contraindications). Reserve postoperative parenteral nutrition only when >7 days of nonfunctional GI tract is expected, or >5–7 days since demonstrated preoperative malnutrition.', ar: '<strong>التغذية بعد العملية:</strong> ابدأ <strong>التغذية المعوية الباكرة (خلال 24 سا)</strong> — عنصر ERAS أساسي؛ ولا تنتظر دليلاً موضوعياً على عمل الأمعاء. ومضادات الاستطباب الحقيقية قليلة: انسداد، إقفار معوي، انقطاع الأمعاء، نواسير عالية الجريان، سوء امتصاص شديد (التهوية الآلية، الرافعات، البطن المفتوح ليست مضادّ استطباب). واحفظ التغذية الوريدية بعد العملية فقط حين يُتوقّع >7 أيام من سبيل هضمي غير وظيفي، أو >5–7 أيام منذ ثبوت سوء التغذية قبل العملية.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'info', hy: '★ البدانة',
          html: {
            en: `<strong>Obesity classes:</strong> class I (BMI 30–34.9), II (35–39.9), III (≥40). All raise pulmonary, cardiovascular, thromboembolic, and infectious complications, longer operative times, and longer stay — largely via comorbidities (cardiovascular disease, OSA, OHS, metabolic syndrome, hypertension, diabetes). The AHA recommends preoperative <strong>ECG and chest radiograph for BMI >40 with a heart-failure risk factor or poor exercise tolerance</strong>. Use the <strong>STOP-BANG</strong> questionnaire to screen for OSA and anticipate a difficult airway.`,
            ar: `<strong>أصناف البدانة:</strong> الصنف I (BMI 30–34.9)، II (35–39.9)، III (≥40). وكلّها ترفع الاختلاطات الرئوية والقلبية الوعائية والخثارية والانتانية، وأزمنة عمل أطول، وإقامة أطول — أساساً عبر الأمراض المرافقة (داء قلبي وعائي، OSA، OHS، متلازمة استقلابية، ارتفاع ضغط، سكري). ويوصي AHA بـ<strong>ECG وصورة صدر قبل العملية لـBMI >40 مع عامل خطر قصور قلب أو تحمّل جهد سيّئ</strong>. واستخدم استبيان <strong>STOP-BANG</strong> لفحص OSA وتوقّع الطريق الهوائي الصعب.` }
        }
      ]
    },

    /* ===================== 8) بروتوكولات التحضير ===================== */
    {
      id: 'protocols',
      title: { en: 'Preoperative Considerations & Care Protocols', ar: 'اعتبارات وبروتوكولات التحضير' },
      intro: { en: 'Source: Sabiston 22e, Ch.19 — Recovery pathways (ERAS), antibiotic prophylaxis, medication review, fasting.', ar: 'المصدر: Sabiston ط22، فصل 19 — مسارات التعافي (ERAS)، الصاد الوقائي، مراجعة الأدوية، الصيام.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `The <strong>day-of-surgery evaluation</strong> is a final readiness check: query interval clinical changes, re-review medications (timing of last doses — especially anticoagulants/antiplatelets), <strong>re-verify informed consent</strong>, and review perioperative orders (notably antibiotic and VTE prophylaxis) with the surgery and anesthesia teams.`,
            ar: `<strong>تقييم يوم العملية</strong> فحص جاهزية أخير: استفسر عن التغيّرات السريرية الفاصلة، أعِد مراجعة الأدوية (توقيت آخر الجرعات — خاصة مضادات التخثّر/الصفيحات)، و<strong>أعِد التحقّق من الموافقة المستنيرة</strong>، وراجِع أوامر حول العمل (خاصة الصاد ووقاية الخثار الوريدي) مع فريقَي الجراحة والتخدير.` }
        },
        {
          type: 'card', hy: '★ مسارات التعافي (ERAS)',
          title: { en: 'Patient recovery pathways (ERAS)', ar: 'مسارات تعافي المريض (ERAS)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Best-studied recovery pathways; introduced late 1990s–early 2000s, <strong>first in colorectal surgery</strong>, now across abdominal/thoracic/gynecologic/orthopedic subspecialties. They are granular, specifying exact medication timing and patient expectations.', ar: 'أكثر مسارات التعافي دراسةً؛ قُدِّمت أواخر التسعينيات–أوائل الألفينيات، <strong>أولاً في جراحة القولون والمستقيم</strong>، والآن عبر تخصّصات البطن/الصدر/النسائية/العظمية. وهي تفصيلية تحدّد توقيت الأدوية وتوقّعات المريض بدقّة.' },
              { en: '<strong>Preoperative:</strong> patient education, optimize concurrent conditions, minimize prolonged fasting, routine antiemetic prophylaxis, opioid-sparing analgesia. <strong>Intraoperative:</strong> normothermia, lung-protective ventilation, antibiotic prophylaxis, avoid volume overload. <strong>Postoperative:</strong> early ambulation, early enteral feeding, opioid-sparing analgesia, VTE prophylaxis.', ar: '<strong>قبل العملية:</strong> تثقيف المريض، تحسين الحالات المرافقة، تقليل الصيام المطوّل، وقاية روتينية من القياء، تسكين موفّر للأفيونات. <strong>أثناء العملية:</strong> تطبيع الحرارة، تهوية واقية للرئة، صاد وقائي، تجنّب الحمل الحجمي. <strong>بعد العملية:</strong> تحريك باكر، تغذية معوية باكرة، تسكين موفّر للأفيونات، وقاية خثار وريدي.' },
              { en: 'Multidisciplinary buy-in (surgeons, anesthesiologists, nurses) is vital. Early metric improvements (infections, pain, length of stay) are common, but long-term sustained effects are sometimes elusive → standardized compliance/outcome reporting is recommended.', ar: 'القبول متعدّد التخصّصات (جرّاحون، تخدير، تمريض) حيوي. والتحسّن الباكر في المؤشّرات (انتانات، ألم، طول إقامة) شائع، لكن الأثر المستدام بعيد المدى أحياناً مراوغ → يوصى بتقارير امتثال/مخرجات موحّدة.' }
            ]}
          ]
        },
        {
          type: 'subheading', text: { en: 'Antibiotic Prophylaxis', ar: 'الصاد الوقائي' }
        },
        {
          type: 'paragraph',
          html: {
            en: `SSIs are among the commonest nosocomial infections (↑mortality and length of stay), classified as <strong>superficial</strong> (skin/subcutaneous), <strong>deep incisional</strong> (fascia/muscle), or <strong>organ-space</strong>. Two simplest actionable measures: <strong>appropriate antibiotic selection</strong> and <strong>administration within 1 hour of incision</strong>. (CDC wound classification — clean, clean-contaminated, contaminated, dirty-infected — has limited predictive utility and is frequently misclassified.)`,
            ar: `انتانات موضع الجراحة من أشيع الانتانات المستشفوية (↑وفيات وطول إقامة)، وتُصنّف <strong>سطحية</strong> (جلد/تحت جلد)، أو <strong>عميقة شقّية</strong> (لفافة/عضل)، أو <strong>حيّز عضوي</strong>. وأبسط تدبيرين عمليين: <strong>اختيار صاد مناسب</strong> و<strong>إعطاؤه خلال ساعة من الشق</strong>. (وتصنيف الجرح CDC — نظيف، نظيف-ملوّث، ملوّث، قذر-منتن — فائدته التنبّؤية محدودة وكثيراً ما يُصنّف خطأً.)` }
        },
        {
          type: 'table', hy: '★ تصنيف الجرح (CDC، جدول 19.16)',
          caption: { en: 'CDC wound classification', ar: 'تصنيف الجرح حسب CDC' },
          headers: [ { en: 'Class', ar: 'الصنف' }, { en: 'Definition', ar: 'التعريف' } ],
          rows: [
            [ { en: 'Clean', ar: 'نظيف' }, { en: 'Uninfected, no inflammation; respiratory/alimentary/genital/uninfected-urinary tracts NOT entered', ar: 'غير منتن، بلا التهاب؛ لم تُدخَل السبل التنفّسية/الهضمية/التناسلية/البولية غير المنتنة' } ],
            [ { en: 'Clean-contaminated', ar: 'نظيف-ملوّث' }, { en: 'Those tracts entered under controlled conditions without unusual contamination (biliary, appendix, vagina, oropharynx — no infection/major break)', ar: 'دخول تلك السبل بظروف مضبوطة بلا تلوّث غير معتاد (صفراوي، زائدة، مهبل، بلعوم فموي — بلا انتان/خرق كبير)' } ],
            [ { en: 'Contaminated', ar: 'ملوّث' }, { en: 'Open fresh accidental wounds; major sterile-technique breaks or gross GI spillage; acute nonpurulent inflammation', ar: 'جروح عرضية حديثة مفتوحة؛ خروقات تعقيم كبيرة أو انسكاب هضمي جسيم؛ التهاب حادّ غير قيحي' } ],
            [ { en: 'Dirty-infected', ar: 'قذر-منتن' }, { en: 'Old trauma with devitalized tissue; existing clinical infection or perforated viscera (organisms present preoperatively)', ar: 'رضّ قديم بنسيج ميت؛ انتان سريري قائم أو أحشاء مثقوبة (الجراثيم موجودة قبل العملية)' } ]
          ]
        },
        {
          type: 'info-box', variant: 'danger', hy: '★★ مبادئ الصاد الوقائي',
          html: {
            en: `<strong>① Agent:</strong> target expected flora. Clean cases → skin flora (<em>S. aureus</em>, coagulase-negative staph) → <strong>cefazolin</strong> for most (low cost, good spectrum/duration); add gram-negative & enterococcal coverage for clean-contaminated abdominal/biliary/cardiac cases; <strong>vancomycin</strong> if MRSA-colonized. <strong>② Timing:</strong> first dose <strong>within 60 minutes before incision</strong> (within 120 min for vancomycin/fluoroquinolones — longer infusion). <strong>③ Redosing:</strong> after ~<strong>2 half-lives</strong> (e.g., cefazolin q4h) or blood loss >1500 mL. <strong>④ Duration:</strong> most clean/clean-contaminated need no postoperative dosing; when used, limit to <strong>&lt;24 hours</strong>. <strong>Exception: cardiothoracic surgery</strong> — Surgical Infection Society & STS allow prophylaxis up to <strong>48 hours</strong> (reduces sternal wound infection). Weight-based dosing for obesity.`,
            ar: `<strong>① العامل:</strong> استهدف الجراثيم المتوقّعة. الحالات النظيفة → جراثيم الجلد (<em>المكوّرة الذهبية</em>، عنقوديات سلبية الكواغولاز) → <strong>سيفازولين</strong> لمعظمها (كلفة منخفضة، طيف/مدّة جيدة)؛ أضِف تغطية سلبيات الغرام والمكوّرات المعوية للحالات النظيفة-الملوّثة البطنية/الصفراوية/القلبية؛ و<strong>فانكومايسين</strong> إن كان مستعمَراً بـMRSA. <strong>② التوقيت:</strong> الجرعة الأولى <strong>خلال 60 دقيقة قبل الشق</strong> (خلال 120 دقيقة للفانكومايسين/الفلوروكينولونات — تسريب أطول). <strong>③ إعادة الجرعة:</strong> بعد ~<strong>نصفَي عمر</strong> (مثل سيفازولين كل 4 سا) أو نزف >1500 مل. <strong>④ المدّة:</strong> معظم النظيفة/النظيفة-الملوّثة لا تحتاج جرعة بعد العملية؛ وعند الاستخدام، حُدّها بـ<strong>&lt;24 ساعة</strong>. <strong>استثناء: الجراحة القلبية-الصدرية</strong> — جمعية انتان الجراحة وSTS تجيزان الوقاية حتى <strong>48 ساعة</strong> (تُقلّل انتان جرح القصّ). وجرعة حسب الوزن في البدانة.` }
        },
        {
          type: 'table', hy: '★ جرعات وإعادة جرعات شائعة (جدول 19.18)',
          caption: { en: 'Common prophylaxis doses & redosing intervals', ar: 'جرعات الوقاية وفترات إعادتها الشائعة' },
          headers: [ { en: 'Antibiotic', ar: 'الصاد' }, { en: 'Adult dose', ar: 'جرعة البالغ' }, { en: 'Redose interval', ar: 'فترة إعادة الجرعة' } ],
          rows: [
            [ { en: 'Cefazolin', ar: 'سيفازولين' }, { en: '2 g (3 g if ≥120 kg)', ar: '2 غ (3 غ إن ≥120 كغ)' }, '4 h' ],
            [ { en: 'Cefoxitin', ar: 'سيفوكسيتين' }, '2 g', '2 h' ],
            [ { en: 'Cefotetan', ar: 'سيفوتيتان' }, '2 g', '6 h' ],
            [ { en: 'Ampicillin-sulbactam', ar: 'أمبيسيلين-سلباكتام' }, '3 g', '2 h' ],
            [ { en: 'Clindamycin', ar: 'كليندامايسين' }, '900 mg', '6 h' ],
            [ { en: 'Vancomycin', ar: 'فانكومايسين' }, '15 mg/kg', { en: 'NA (long t½ 4–8 h)', ar: 'لا ينطبق (عمر النصف طويل 4–8 سا)' } ],
            [ { en: 'Metronidazole', ar: 'ميترونيدازول' }, '500 mg', { en: 'NA (t½ 6–8 h)', ar: 'لا ينطبق (عمر النصف 6–8 سا)' } ],
            [ { en: 'Gentamicin', ar: 'جنتامايسين' }, { en: '5 mg/kg single dose (dosing weight)', ar: '5 ملغ/كغ جرعة واحدة (وزن الجرعة)' }, { en: 'NA', ar: 'لا ينطبق' } ],
            [ { en: 'Ampicillin', ar: 'أمبيسيلين' }, '2 g', '2 h' ],
            [ { en: 'Cefuroxime', ar: 'سيفوروكسيم' }, '1.5 g', '4 h' ],
            [ { en: 'Cefotaxime', ar: 'سيفوتاكسيم' }, '1 g', '3 h' ],
            [ { en: 'Ceftriaxone', ar: 'سيفترياكسون' }, '2 g', { en: 'NA (t½ 5.4–10.9 h)', ar: 'لا ينطبق (عمر النصف 5.4–10.9 سا)' } ],
            [ { en: 'Aztreonam', ar: 'أزتريونام' }, '2 g', '4 h' ],
            [ { en: 'Piperacillin-tazobactam', ar: 'بيبيراسيلين-تازوباكتام' }, '3.375 g', '2 h' ],
            [ { en: 'Ciprofloxacin', ar: 'سيبروفلوكساسين' }, '400 mg', { en: 'NA', ar: 'لا ينطبق' } ],
            [ { en: 'Levofloxacin', ar: 'ليفوفلوكساسين' }, '500 mg', { en: 'NA', ar: 'لا ينطبق' } ],
            [ { en: 'Moxifloxacin', ar: 'موكسيفلوكساسين' }, '400 mg', { en: 'NA', ar: 'لا ينطبق' } ],
            [ { en: 'Ertapenem', ar: 'إرتابينيم' }, '1 g', { en: 'NA', ar: 'لا ينطبق' } ],
            [ { en: 'Fluconazole', ar: 'فلوكونازول' }, '400 mg', { en: 'NA (t½ ~30 h)', ar: 'لا ينطبق (عمر النصف ~30 سا)' } ]
          ]
        },
        {
          type: 'info-box', variant: 'info', hy: '★ أدلّة توقيت الجرعة الأولى',
          html: {
            en: `<strong>Timing evidence:</strong> early-1990s data suggested the lowest wound-infection rate when antibiotics were given <strong>within 2 hours before incision</strong> (vs earlier or postoperative dosing). The later <strong>Trial to Reduce Antimicrobial Prophylaxis Errors (TRAPE)</strong> refined this, finding the lowest infection risk when the dose was given <strong>within 30 minutes of incision, or 31–60 minutes before incision</strong> — supporting the current "within 60 minutes" standard.`,
            ar: `<strong>أدلّة التوقيت:</strong> بيانات أوائل التسعينيات أوحت بأدنى معدّل انتان جرح حين يُعطى الصاد <strong>خلال ساعتين قبل الشق</strong> (مقابل جرعة أبكر أو بعد العملية). ثم نقّحت ذلك <strong>تجربة تقليل أخطاء الوقاية الميكروبية (TRAPE)</strong>، فوجدت أدنى خطر انتان حين تُعطى الجرعة <strong>خلال 30 دقيقة من الشق، أو 31–60 دقيقة قبل الشق</strong> — بما يدعم معيار «خلال 60 دقيقة» الحالي.` }
        },
        {
          type: 'info-box', variant: 'info',
          html: {
            en: `<strong>Colorectal prophylaxis:</strong> for most patients, combine <strong>mechanical bowel preparation + oral neomycin + oral erythromycin base (or oral metronidazole)</strong> in addition to IV prophylaxis. Cefazolin + metronidazole, cefoxitin, or cefotetan are common IV choices.`,
            ar: `<strong>وقاية القولون والمستقيم:</strong> لمعظم المرضى، اجمع <strong>تحضير الأمعاء الميكانيكي + نيومايسين فموي + إريثرومايسين قاعدي فموي (أو ميترونيدازول فموي)</strong> إضافةً للوقاية الوريدية. وسيفازولين + ميترونيدازول، أو سيفوكسيتين، أو سيفوتيتان خيارات وريدية شائعة.` }
        },
        {
          type: 'table', hy: '★ صادّات وقائية حسب الإجراء (جدول 19.17)',
          caption: { en: 'Procedure-specific recommended agents & beta-lactam-allergy alternatives (Table 19.17)', ar: 'العوامل الموصى بها حسب الإجراء وبدائل تحسّس البيتالاكتام (جدول 19.17)' },
          headers: [ { en: 'Procedure', ar: 'الإجراء' }, { en: 'Preferred agent(s)', ar: 'العامل المفضّل' }, { en: 'Beta-lactam-allergy alternative', ar: 'بديل تحسّس البيتالاكتام' } ],
          rows: [
            [ { en: 'Cardiac', ar: 'قلبي' }, { en: 'Cefazolin or cefuroxime', ar: 'سيفازولين أو سيفوروكسيم' }, { en: 'Clindamycin or vancomycin (± aminoglycoside)', ar: 'كليندامايسين أو فانكومايسين (± أمينوغليكوزيد)' } ],
            [ { en: 'Vascular', ar: 'وعائي' }, { en: 'Cefazolin', ar: 'سيفازولين' }, { en: 'Clindamycin or vancomycin', ar: 'كليندامايسين أو فانكومايسين' } ],
            [ { en: 'Neurosurgery / craniotomy', ar: 'جراحة أعصاب / حجّ قحف' }, { en: 'Cefazolin', ar: 'سيفازولين' }, { en: 'Clindamycin or vancomycin', ar: 'كليندامايسين أو فانكومايسين' } ],
            [ { en: 'Cesarean delivery', ar: 'ولادة قيصرية' }, { en: 'Cefazolin', ar: 'سيفازولين' }, { en: 'Clindamycin + aminoglycoside', ar: 'كليندامايسين + أمينوغليكوزيد' } ],
            [ { en: 'Appendectomy (uncomplicated)', ar: 'استئصال زائدة (غير معقّد)' }, { en: 'Cefoxitin, cefotetan, OR cefazolin + metronidazole', ar: 'سيفوكسيتين، سيفوتيتان، أو سيفازولين + ميترونيدازول' }, { en: 'Clindamycin + aminoglycoside/aztreonam/fluoroquinolone, OR metronidazole + aminoglycoside/fluoroquinolone', ar: 'كليندامايسين + أمينوغليكوزيد/أزتريونام/فلوروكينولون، أو ميترونيدازول + أمينوغليكوزيد/فلوروكينولون' } ],
            [ { en: 'Head & neck (clean-contaminated)', ar: 'رأس وعنق (نظيف-ملوّث)' }, { en: 'Cefazolin + metronidazole, OR ampicillin-sulbactam', ar: 'سيفازولين + ميترونيدازول، أو أمبيسيلين-سلباكتام' }, { en: 'Clindamycin', ar: 'كليندامايسين' } ],
            [ { en: 'Thoracic (noncardiac)', ar: 'صدري (غير قلبي)' }, { en: 'Cefazolin or ampicillin-sulbactam', ar: 'سيفازولين أو أمبيسيلين-سلباكتام' }, { en: 'Clindamycin or vancomycin', ar: 'كليندامايسين أو فانكومايسين' } ],
            [ { en: 'Bariatric / hepatobiliary', ar: 'سمنة / كبدي صفراوي' }, { en: 'Cefazolin (hepatobiliary may add gram-negative/anaerobe cover)', ar: 'سيفازولين (الكبدي الصفراوي قد يضيف تغطية سلبيات الغرام/اللاهوائيات)' }, { en: 'Clindamycin or metronidazole + aminoglycoside/fluoroquinolone', ar: 'كليندامايسين أو ميترونيدازول + أمينوغليكوزيد/فلوروكينولون' } ],
            [ { en: 'Solid-organ transplant', ar: 'زرع عضو صلب' }, { en: 'Procedure-specific (e.g., piperacillin-tazobactam; antifungal fluconazole for selected liver/pancreas grafts)', ar: 'حسب الإجراء (مثل بيبيراسيلين-تازوباكتام؛ ومضاد فطري فلوكونازول لطعوم كبد/بنكرياس منتقاة)' }, { en: 'Per transplant protocol (vancomycin ± aztreonam/aminoglycoside)', ar: 'حسب بروتوكول الزرع (فانكومايسين ± أزتريونام/أمينوغليكوزيد)' } ]
          ]
        },
        {
          type: 'info-box', variant: 'info',
          html: {
            en: `<strong>Oral colorectal-prep agent doses:</strong> erythromycin base <strong>1 g</strong>, metronidazole <strong>1 g</strong>, and neomycin <strong>1 g</strong> orally (only ~3% of neomycin is systemically absorbed). <strong>Gentamicin dosing weight</strong> for obese patients: DW = IBW + 0.4 × (actual weight − IBW).`,
            ar: `<strong>جرعات عوامل تحضير القولون الفموية:</strong> إريثرومايسين قاعدي <strong>1 غ</strong>، ميترونيدازول <strong>1 غ</strong>، ونيومايسين <strong>1 غ</strong> فموياً (يُمتصّ جهازياً نحو 3% فقط من النيومايسين). و<strong>وزن جرعة الجنتامايسين</strong> في البدينين: DW = الوزن المثالي IBW + 0.4 × (الوزن الفعلي − IBW).` }
        },
        {
          type: 'subheading', text: { en: 'Review of Medications', ar: 'مراجعة الأدوية' }
        },
        {
          type: 'list', style: 'fancy',
          items: [
            { en: 'Goal: minimize disruption of baseline homeostasis while limiting bleeding and drug-drug interactions. In general, <strong>continue cardiac drugs and inhalers the morning of surgery</strong>; give parenteral substitutes postoperatively to avoid therapeutic lapse and withdrawal (e.g., rebound hypertension). Discontinue bleeding-risk drugs preoperatively based on half-life. Review institutional timing for holding antiplatelets/anticoagulants before <strong>epidural/spinal/regional</strong> blockade.', ar: 'الهدف: تقليل تعطيل التوازن الأساسي مع تحديد النزف وتداخلات الأدوية. عموماً، <strong>تابِع الأدوية القلبية والبخّاخات صباح العملية</strong>؛ وأعطِ بدائل حقنية بعد العملية لتجنّب الانقطاع العلاجي والانسحاب (مثل ارتفاع الضغط الارتدادي). وأوقِف أدوية خطر النزف قبل العملية حسب عمر النصف. وراجِع توقيت المؤسّسة لإيقاف مضادات الصفيحات/التخثّر قبل الحصار <strong>فوق الجافية/الشوكي/الناحي</strong>.' },
            { en: '<strong>Underreported agents:</strong> herbals, vitamins, oral contraceptives, hormonal therapies. <strong>Estrogen and tamoxifen → hold 4 weeks preoperatively (thromboembolic risk).</strong>', ar: '<strong>عوامل قليلة الإبلاغ:</strong> أعشاب، فيتامينات، مانعات حمل فموية، علاجات هرمونية. و<strong>الإستروجين والتاموكسيفين → أوقِف قبل العملية بـ4 أسابيع (خطر خثاري).</strong>' }
          ]
        },
        {
          type: 'table', hy: '★ الأعشاب حول العمل (جدول 19.19)',
          caption: { en: 'Herbal medicines — perioperative concerns & hold times', ar: 'الأعشاب — مخاوف حول العمل وأزمنة الإيقاف' },
          headers: [ { en: 'Herb', ar: 'العشبة' }, { en: 'Concern', ar: 'المخاوف' }, { en: 'Hold before surgery', ar: 'الإيقاف قبل العملية' } ],
          rows: [
            [ { en: 'Ephedra', ar: 'الإيفيدرا' }, { en: 'MI/stroke from tachycardia/HTN; arrhythmias; hemodynamic instability; MAOI interaction', ar: 'احتشاء/سكتة من تسرّع القلب/الضغط؛ لانظميات؛ عدم استقرار؛ تداخل مع مثبّطات MAO' }, { en: '≥24 hours', ar: '≥24 ساعة' } ],
            [ { en: 'Garlic', ar: 'الثوم' }, { en: '↑Bleeding (inhibits platelet aggregation, may be irreversible)', ar: '↑نزف (يثبّط تكدّس الصفيحات، قد لا يُعكَس)' }, { en: '≥7 days', ar: '≥7 أيام' } ],
            [ { en: 'Ginkgo', ar: 'الجنكة' }, { en: '↑Bleeding (inhibits platelet-activating factor)', ar: '↑نزف (يثبّط عامل تنشيط الصفيحات)' }, { en: '≥36 hours', ar: '≥36 ساعة' } ],
            [ { en: 'Ginseng', ar: 'الجينسنغ' }, { en: 'Hypoglycemia; ↑bleeding; ↓warfarin effect', ar: 'نقص سكر؛ ↑نزف؛ ↓تأثير الوارفارين' }, { en: '≥7 days', ar: '≥7 أيام' } ],
            [ { en: 'Kava', ar: 'الكاوا' }, { en: '↑Sedative effect of anesthetics; addiction/withdrawal', ar: '↑تأثير المخدّرات المركّن؛ إدمان/انسحاب' }, { en: '≥24 hours', ar: '≥24 ساعة' } ],
            [ { en: "St. John's wort", ar: 'عشبة القدّيس يوحنا' }, { en: 'Induces CYP450 → ↓cyclosporine/warfarin/steroids/protease inhibitors/digoxin', ar: 'يحرّض CYP450 → ↓سيكلوسبورين/وارفارين/ستيرويد/مثبّطات بروتياز/ديجوكسين' }, { en: '≥5 days', ar: '≥5 أيام' } ],
            [ { en: 'Echinacea / Valerian', ar: 'الإكيناسيا / الناردين' }, { en: 'Echinacea: immune effects, ↓immunosuppressant efficacy. Valerian: ↑sedation/anesthetic requirement', ar: 'الإكيناسيا: آثار مناعية، ↓فعالية مثبّطات المناعة. الناردين: ↑تركين/حاجة مخدّر' }, { en: 'Echinacea: no firm time; Valerian: no data', ar: 'الإكيناسيا: بلا وقت محدّد؛ الناردين: لا بيانات' } ]
          ]
        },
        {
          type: 'subheading', text: { en: 'Preoperative Fasting (ASA 2023)', ar: 'الصيام قبل الجراحة (ASA 2023)' }
        },
        {
          type: 'paragraph',
          html: {
            en: `Fasting limits gastric volume at induction to reduce <strong>bronchopulmonary aspiration</strong> — though evidence shows the traditional long fast is not required. <strong>Clear liquids — including carbohydrate supplementation — are permissible up to 2 hours</strong> before elective general anesthesia/sedation. The ASA does <strong>NOT</strong> routinely recommend GI stimulants, antacids, antiemetics, or anticholinergics to reduce aspiration risk or shorten the fasting period.`,
            ar: `الصيام يحدّ حجم المعدة عند الحثّ لخفض <strong>الاستنشاق القصبي الرئوي</strong> — رغم أن الأدلة تُظهر أن الصيام الطويل التقليدي غير لازم. و<strong>السوائل الصافية — بما فيها التحميل بالكربوهيدرات — مسموحة حتى ساعتين</strong> قبل التخدير العام/التركين الانتقائي. ولا يوصي ASA <strong>روتينياً</strong> بمنبّهات هضمية أو مضادات حموضة أو مضادات قياء أو مضادات كولين لخفض خطر الاستنشاق أو تقصير مدة الصيام.` }
        },
        {
          type: 'table', hy: '★★ إرشادات الصيام (جدول 19.20)',
          caption: { en: 'Minimum fasting periods before general anesthesia', ar: 'أدنى فترات الصيام قبل التخدير العام' },
          headers: [ { en: 'Ingested material', ar: 'المتناول' }, { en: 'Minimum fast', ar: 'أدنى صيام' } ],
          rows: [
            [ { en: 'Clear liquids', ar: 'سوائل صافية' }, { en: '2 hours', ar: 'ساعتان' } ],
            [ { en: 'Breast milk', ar: 'حليب الأم' }, { en: '4 hours', ar: '4 ساعات' } ],
            [ { en: 'Infant formula', ar: 'حليب صناعي' }, { en: '6 hours', ar: '6 ساعات' } ],
            [ { en: 'Nonhuman milk', ar: 'حليب غير بشري' }, { en: '6 hours', ar: '6 ساعات' } ],
            [ { en: 'Light meal', ar: 'وجبة خفيفة' }, { en: '6 hours', ar: '6 ساعات' } ],
            [ { en: 'Fried foods & meat (heavy/full meal)', ar: 'مقليات ولحوم (وجبة دسمة/كاملة)' }, { en: '8 hours', ar: '8 ساعات' } ]
          ]
        }
      ]
    },

    /* ===================== 9) غرفة العمليات ===================== */
    {
      id: 'or',
      title: { en: 'The Operating Room', ar: 'غرفة العمليات' },
      intro: { en: 'Source: Sabiston 22e, Ch.19 — OR preparation, time-out/WHO checklist, normothermia, skin prep, hemostasis, wound closure, adhesives.', ar: 'المصدر: Sabiston ط22، فصل 19 — تجهيز الغرفة، الوقفة/قائمة WHO، تطبيع الحرارة، تحضير الجلد، الإرقاء، إغلاق الجرح، اللواصق.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `OR preparation is as critical as patient selection: ensure systems resources (temperature control, presurgical cleaning, anesthesia/pathology/consultative services, video-endoscopy access, blood products) and surgical equipment (instrument sets, staplers, energy devices). Verify medications (analgesics, fluids, blood, antibiotics, anticoagulants, vasoactives) and the availability of <strong>experienced surgeon partners and backup</strong> before every operation. Position the patient securely, minimizing pressure points — obese and lithotomy-position patients risk <strong>extremity compartment syndrome, peripheral nerve injuries, and pressure ulcers</strong> in long cases. Use fluid-impermeable drapes/gowns.`,
            ar: `تجهيز الغرفة بأهمية اختيار المريض: أمّن موارد الأنظمة (ضبط الحرارة، التنظيف قبل الجراحي، خدمات التخدير/التشريح المرضي/الاستشارات، وصول التنظير الفيديوي، منتجات الدم) والتجهيزات الجراحية (أطقم الأدوات، الخوّازات، أجهزة الطاقة). وتحقّق من الأدوية (مسكّنات، سوائل، دم، صادّات، مضادات تخثّر، رافعات حركية) وتوفّر <strong>شركاء جرّاحين خبيرين ودعم احتياطي</strong> قبل كل عملية. وضع المريض بأمان مع تقليل نقاط الضغط — فالبدينون ومرضى وضعية الحَصاة (lithotomy) معرّضون لخطر <strong>متلازمة حجيرة الطرف، أذيات الأعصاب المحيطية، وقرحات الضغط</strong> في الحالات الطويلة. واستخدم ستائر/أردية كاتمة للسوائل.` }
        },
        {
          type: 'info-box', variant: 'success', hy: '★ الوقفة وقائمة WHO',
          html: {
            en: `Communication among surgery/anesthesia/nursing improves focus and enables anticipation. The <strong>preoperative time-out</strong> standardizes immediate preparation. The <strong>WHO Surgical Safety Checklist</strong> has 3 phases: <strong>before induction</strong> (confirm identity/site/procedure/consent, mark site, anesthesia & pulse-oximeter check, allergy/airway-aspiration risk); <strong>before incision</strong> (team introductions; confirm patient/procedure/site; <strong>antibiotic given within last 60 min</strong>; review critical events, anticipated blood loss, sterility, imaging); <strong>before leaving OR</strong> (confirm procedure name; instrument/sponge/needle counts; specimen labeling read aloud; equipment issues; recovery concerns). Best practice uses <strong>closed-loop communication</strong>.`,
            ar: `التواصل بين الجراحة/التخدير/التمريض يُحسّن التركيز ويُمكّن التحسّب. و<strong>الوقفة قبل الجراحة</strong> توحّد التحضير المباشر. و<strong>قائمة WHO للسلامة الجراحية</strong> ثلاث مراحل: <strong>قبل الحثّ</strong> (تأكيد الهوية/الموضع/الإجراء/الموافقة، وسم الموضع، فحص التخدير ومقياس التأكسج، خطر التحسّس/الطريق الهوائي-الاستنشاق)؛ <strong>قبل الشق</strong> (تعارف الفريق؛ تأكيد المريض/الإجراء/الموضع؛ <strong>إعطاء الصاد خلال آخر 60 دقيقة</strong>؛ مراجعة الأحداث الحرجة، النزف المتوقّع، التعقيم، التصوير)؛ <strong>قبل مغادرة الغرفة</strong> (تأكيد اسم الإجراء؛ عدّ الأدوات/الإسفنج/الإبر؛ قراءة وسم العيّنة بصوت عالٍ؛ مشاكل التجهيزات؛ مخاوف التعافي). وأفضل ممارسة تستخدم <strong>التواصل ذو الحلقة المغلقة (closed-loop)</strong>.` }
        },
        {
          type: 'info-box', variant: 'info', hy: '★ تفاصيل عملية في قائمة WHO',
          html: {
            en: `Two specific items in the "before incision" sign-in deserve emphasis: <strong>if anticipated blood loss is &gt;500 mL (or &gt;7 mL/kg in children)</strong>, the team confirms adequate <strong>IV access (two large-bore lines or central access)</strong> and a <strong>fluid/transfusion plan</strong>; and the team explicitly asks <strong>"Is the essential imaging displayed?"</strong>. The day-of-surgery sign-out itemizes the procedure name, the instrument/sponge/needle counts, specimen labeling read aloud, equipment problems, and key recovery concerns — rather than treating them as a single summary check.`,
            ar: `بندان محدّدان في مرحلة «قبل الشق» يستحقّان التأكيد: <strong>إن كان النزف المتوقّع &gt;500 مل (أو &gt;7 مل/كغ عند الأطفال)</strong>، يؤكّد الفريق توفّر <strong>منفذ وريدي كافٍ (خطّان كبيرا العيار أو منفذ مركزي)</strong> و<strong>خطّة سوائل/نقل دم</strong>؛ ويسأل الفريق صراحةً: <strong>«هل التصوير الأساسي معروض؟»</strong>. وقائمة الخروج يوم العملية تُفصِّل اسم الإجراء وعدّ الأدوات/الإسفنج/الإبر وقراءة وسم العيّنة بصوت عالٍ ومشاكل التجهيزات ومخاوف التعافي الرئيسية — لا كفحص موجز واحد.` }
        },
        {
          type: 'subheading', text: { en: 'Maintenance of Normothermia', ar: 'الحفاظ على تطبيع الحرارة' }
        },
        {
          type: 'paragraph',
          html: {
            en: `Thermoregulation is integrated by the hypothalamus and spinal cord; core temperature is normally <strong>36–38°C</strong>. General anesthesia lowers the cold-response threshold (volatile/IV anesthetics impair thermoregulation, paralytics block shivering, vasoconstriction is downregulated); regional neuraxial anesthesia further blunts control — <strong>effects are roughly additive</strong>. Large-cavity (abdominal/thoracic) exposure adds heat loss. Risk is higher in the <strong>elderly, females, and malnourished</strong> during long operations.`,
            ar: `ينظّم التحرّر الحراري الوطاءُ والنخاع الشوكي؛ والحرارة المركزية طبيعياً <strong>36–38°م</strong>. والتخدير العام يخفض عتبة الاستجابة للبرد (المخدّرات الطيّارة/الوريدية تُعيق التنظيم، والمرخيات تحصر الارتعاد، والتقبّض الوعائي يُخفَّض)؛ والتخدير الناحي المحوري يثبّط التنظيم أكثر — و<strong>الآثار تقريباً تجمّعية</strong>. وتعرّض الجوف الكبير (بطني/صدري) يزيد فقد الحرارة. والخطر أعلى في <strong>المسنّين والإناث والناقصين تغذوياً</strong> أثناء العمليات الطويلة.` }
        },
        {
          type: 'list', style: 'fancy',
          items: [
            { en: '<strong>Consequences of hypothermia:</strong> impaired platelet aggregation & coagulation cascade → ~<strong>20% more operative blood loss</strong>; vasoconstriction ↓incision oxygenation → ↑wound infection; prolonged anesthetic action and impaired correction of acidosis/electrolytes.', ar: '<strong>عواقب انخفاض الحرارة:</strong> ضعف تكدّس الصفيحات وشلال التخثّر → ~<strong>20% نزف عملي أكثر</strong>؛ تقبّض وعائي ↓أكسجة الشق → ↑انتان الجرح؛ إطالة مفعول المخدّر وضعف تصحيح الحماض/الشوارد.' },
            { en: '<strong>Monitoring:</strong> best/most pragmatic site = <strong>distal esophagus</strong> (intubated); sublingual, axillary, and bladder correlate well; <strong>skin, forehead, external ear canal, and rectal correlate poorly</strong>. Hypothermia is most drastic within the <strong>first hour</strong> (anesthesia-induced vasodilation) → rewarming is most critical then.', ar: '<strong>المراقبة:</strong> أفضل المواضع وأكثرها عمليةً = <strong>المريء البعيد</strong> (المنبّب)؛ وتحت اللسان والإبط والمثانة تتوافق جيداً؛ و<strong>الجلد والجبهة وقناة الأذن الخارجية والمستقيم تتوافق بشكل سيّئ</strong>. والانخفاض أشدّ خلال <strong>الساعة الأولى</strong> (توسّع وعائي بالتخدير) → إعادة التدفئة أحرج حينها.' },
            { en: '<strong>Rewarming:</strong> passive insulation (blankets/sheets) cuts cutaneous loss ~30%; raising room temperature mitigates loss but can\'t raise core temperature practically. <strong>Active forced-air warming is the most common</strong> (easy, effective, low cost). <strong>Counterintuitively, IV fluid warming is relatively ineffective</strong> (infused-fluid temperature can\'t much exceed core) — but ambient-temperature fluids <strong>cool</strong> the patient, so prewarm any infusion >1 L/h.', ar: '<strong>إعادة التدفئة:</strong> العزل السلبي (بطّانيات/شراشف) يقلّل الفقد الجلدي ~30%؛ ورفع حرارة الغرفة يخفّف الفقد لكن لا يرفع الحرارة المركزية عملياً. و<strong>التدفئة الفعّالة بالهواء القسري الأشيع</strong> (سهلة، فعّالة، رخيصة). و<strong>على عكس الشائع، تدفئة السوائل الوريدية قليلة الفعالية نسبياً</strong> (حرارة السائل المسرَّب لا تتجاوز المركزية كثيراً) — لكن سوائل حرارة الغرفة <strong>تبرّد</strong> المريض، فسخّن مسبقاً أي تسريب >1 ل/سا.' }
          ]
        },
        {
          type: 'subheading', text: { en: 'Preoperative Skin Preparation', ar: 'تحضير الجلد قبل الجراحة' }
        },
        {
          type: 'info-box', variant: 'danger', hy: '★★ تحضير الجلد',
          html: {
            en: `SSIs are >20% of hospital-acquired infections; commensal skin bacteria (staphylococci, <em>Pseudomonas</em>) cause most superficial SSIs. CDC application technique: ① cover a <strong>wide area</strong> including all potential incision sites, ② <strong>concentric-circle motion</strong>, ③ dedicated applicator, ④ <strong>allow the solution to dry</strong>. <strong>Remove hair only with a clipper — shaving raises SSI risk</strong> (microabrasions). Solutions: povidone-iodine (Betadine), chlorhexidine-alcohol (ChloraPrep), iodine povacrylex + isopropyl alcohol (DuraPrep). <strong>Avoid alcohol-containing solutions on mucosa.</strong> A multi-institutional RCT in clean-contaminated surgery found <strong>lower SSI with chlorhexidine-alcohol vs povidone-iodine (9.5% vs 16.1%)</strong>; overall, an <strong>alcohol-based prep appears optimal</strong> (Cochrane 2015 favored alcohol-containing products, low evidence quality).`,
            ar: `انتانات موضع الجراحة >20% من المستشفوية؛ وجراثيم الجلد المتعايشة (عنقوديات، <em>الزائفة</em>) تسبّب معظم السطحية. وتقنية CDC للتطبيق: ① غطِّ <strong>مساحة واسعة</strong> تشمل كل مواضع الشق المحتملة، ② <strong>حركة دوائر متّحدة المركز</strong>، ③ مطبّق مخصّص، ④ <strong>دع المحلول يجفّ</strong>. و<strong>أزِل الشعر بالقصّاصة فقط — الحلاقة ترفع خطر الانتان</strong> (سحجات دقيقة). المحاليل: بوفيدون-اليود (بيتادين)، كلورهيكسيدين-كحول (ChloraPrep)، يود بوفاكريلكس + كحول إيزوبروبيلي (DuraPrep). و<strong>تجنّب المحاليل الكحولية على المخاطيات.</strong> ووجدت تجربة عشوائية متعدّدة المؤسّسات في الجراحة النظيفة-الملوّثة <strong>انتاناً أقل مع كلورهيكسيدين-كحول مقابل بوفيدون-يود (9.5% مقابل 16.1%)</strong>؛ وعموماً <strong>المحضّر الكحولي يبدو الأمثل</strong> (كوكرين 2015 فضّل المنتجات الكحولية، بجودة دليل منخفضة).` }
        },
        {
          type: 'subheading', text: { en: 'Hemostasis', ar: 'الإرقاء' }
        },
        {
          type: 'list', style: 'fancy',
          items: [
            { en: 'Meticulous dissection and knowledge of anatomy minimize blood loss — bleeding obscures the field, prolongs operating time, increases hemodynamic stress, induces coagulopathy, and complicates resuscitation; for certain cancers, <strong>perioperative transfusion is associated with ↑recurrence and ↓survival</strong>.', ar: 'التشريح الدقيق ومعرفة التشريح يقلّلان فقد الدم — فالنزف يحجب الحقل، يطيل زمن العمل، يزيد الإجهاد الهيموديناميكي، يحرّض اعتلال التخثّر، ويعقّد الإنعاش؛ وفي بعض السرطانات <strong>يرتبط نقل الدم حول العمل بـ↑نكس و↓بقيا</strong>.' },
            { en: 'Capillaries and small veins can be controlled with monopolar electrocautery alone, but <strong>vessels >1 mm — including all named vessels — need ties, clips, staples, bipolar cautery, or ultrasonic devices</strong>; larger vessels may need <strong>suture ligation</strong> (prevents tie/clip dislodgement). Vessels are traditionally ligated with permanent suture, but <strong>absorbable suture has NOT increased bleeding/reoperation</strong>. On vessel-sealing burst-pressure testing, <strong>endoloops approximate hand-ties</strong>, while stapler vascular loads tolerate lower — but still supraphysiologic — burst pressures.', ar: 'الشعريات والأوردة الصغيرة تُضبط بالكي الأحادي وحده، لكن <strong>الأوعية >1 ملم — بما فيها كل الأوعية المسمّاة — تحتاج رباطات أو مشابك أو دبابيس أو كي ثنائي أو أجهزة فوق صوتية</strong>؛ والأكبر قد تحتاج <strong>ربطاً بالخيط</strong> (يمنع انزلاق الرباط/المشبك). وتُربط الأوعية تقليدياً بخيط دائم، لكن <strong>الخيط الماصّ لم يزِد النزف/إعادة العمل</strong>. وفي اختبار ضغط الانفجار للحم الأوعية، <strong>تقارب العُرى (endoloops) الربط اليدوي</strong>، بينما تتحمّل حشوات الخوّاز الوعائية ضغوط انفجار أدنى — لكنها فوق فيزيولوجية.' },
              { en: '<strong>Burst-pressure device comparison (Fig. 19.9):</strong> ex-vivo porcine-carotid testing ranks the seal strength of common methods — Ethibond hand-tie, endoclip, endoloop, Enseal, Endopath stapler, Harmonic Scalpel, JustRight, LigaSure, and the proximate linear cutter. Burst pressures vary widely by device but the strongest seals approach <strong>~5000 mm Hg</strong>; <strong>all clinically used methods exceed physiologic arterial/venous pressures by a wide margin</strong>, so the practical choice is driven by vessel size, access, and thermal-spread tolerance rather than by raw burst pressure.', ar: '<strong>مقارنة ضغط الانفجار بين الأجهزة (Fig. 19.9):</strong> يرتّب اختبارُ السباتي الخنزيري خارج الجسم قوّةَ اللحام لطرائق شائعة — ربط Ethibond اليدوي، المشبك التنظيري (endoclip)، العروة (endoloop)، Enseal، خوّاز Endopath، المِشرط التوافقي (Harmonic)، JustRight، LigaSure، والقاطعة الخطية proximate. وتتفاوت ضغوط الانفجار بشدّة بين الأجهزة لكن أقوى اللحامات تقارب <strong>~5000 ملم زئبق</strong>؛ و<strong>كل الطرائق المستخدمة سريرياً تتجاوز الضغوط الشريانية/الوريدية الفيزيولوجية بهامش واسع</strong>، فالاختيار العملي يحكمه حجم الوعاء وسهولة الوصول وتحمّل الانتشار الحراري لا قيمةُ ضغط الانفجار بحدّ ذاتها.' }
          ]
        },
        {
          type: 'subheading', text: { en: 'Wound Closure', ar: 'إغلاق الجرح' }
        },
        {
          type: 'compare-grid',
          cards: [
            { title: { en: 'Primary closure', ar: 'الإغلاق الأولي' }, variant: 'success', blocks: [
              { type: 'list', style: 'fancy', items: [
                { en: 'For clean & clean-contaminated incisions', ar: 'للشقوق النظيفة والنظيفة-الملوّثة' },
                { en: 'Permanent or dissolvable suture; running or interrupted', ar: 'خيط دائم أو ماصّ؛ مستمرّ أو متقطّع' },
                { en: 'Permanent sutures best for malnourished/debilitated patients or expected early outpatient follow-up', ar: 'الخيوط الدائمة أفضل للناقصين تغذوياً/المنهَكين أو متابعة نهارية (خارجية) باكرة متوقّعة' },
                { en: 'Dissolvable subcuticular → cosmetic, no suture removal', ar: 'ماصّ تحت أدمي → تجميلي، بلا نزع غرز' },
                { en: 'Vertical mattress distributes tension over two depths for high-tension incisions', ar: 'الغرزة الرأسية المرتّبة توزّع التوتّر على عمقين للشقوق عالية التوتّر' },
                { en: 'Running across layers controls ascites better; interrupted allows intermittent packing for high-SSI-risk wounds', ar: 'المستمرّ عبر الطبقات يضبط الحبن أفضل؛ والمتقطّع يتيح حشواً متقطّعاً للجروح عالية خطر الانتان' }
              ]}
            ]},
            { title: { en: 'Delayed primary & secondary', ar: 'الأولي المؤجّل والثانوي' }, variant: 'warning', blocks: [
              { type: 'list', style: 'fancy', items: [
                { en: 'Delayed primary closure for selected contaminated operations, usually days 2–5', ar: 'إغلاق أولي مؤجّل لعمليات ملوّثة منتقاة، عادةً الأيام 2–5' },
                { en: 'May reduce SSI vs primary (but trials are heterogeneous)', ar: 'قد يقلّل الانتان مقابل الأولي (لكن التجارب غير متجانسة)' },
                { en: 'Heavily contaminated dirty wounds left open → secondary intention with serial packing', ar: 'الجروح القذرة الشديدة التلوّث تُترك مفتوحة → نيّة ثانوية بحشو متسلسل' },
                { en: 'Negative-pressure (vacuum) device helps outpatient open-wound management', ar: 'جهاز الضغط السلبي (الشفط) يساعد تدبير الجرح المفتوح نهارياً (خارج المستشفى)' },
                { en: 'Temporary abdominal closure (non-adherent bridge) for second-look, compartment-syndrome threat, or content monitoring; achieve delayed primary fascial closure within 7–10 days', ar: 'الإغلاق البطني المؤقت (جسر غير لاصق) للنظرة الثانية، تهديد متلازمة الحجيرة، أو مراقبة المحتويات؛ وحقّق إغلاقاً لفافياً أولياً مؤجّلاً خلال 7–10 أيام' }
              ]}
            ]}
          ]
        },
        {
          type: 'list', style: 'fancy',
          items: [
            { en: '<strong>Adhesion-prevention barrier agents</strong> (oxidized regenerated cellulose, polytetrafluoroethylene, hyaluronic acid–carboxymethylcellulose) are applied to raw viscera and degenerate into gelatin postoperatively; gynecologic meta-analysis showed low-quality evidence of efficacy over no treatment, with unclear relative efficacy. Bioprosthetic dermal matrices (ADM) are an option for fascial bridging but lack large series, with possible recurrent hernia/laxity on longer follow-up.', ar: '<strong>عوامل حاجزة لمنع الالتصاقات</strong> (سيللوز مؤكسد متجدّد، بولي تترافلوروإيثيلين، حمض هيالورونيك–كربوكسي ميثيل سيللوز) تُطبَّق على الأحشاء العارية وتتحلّل إلى جيلاتين بعد العملية؛ وأظهرت ميتا-تحليل نسائية دليلاً منخفض الجودة على الفعالية مقابل اللاعلاج، مع فعالية نسبية غير واضحة. وقوالب الأدمة الحيوية (ADM) خيار للجسر اللفافي لكنها تفتقر للسلاسل الكبيرة، مع احتمال فتق/ارتخاء ناكس على المتابعة الأطول.' }
          ]
        },
        {
          type: 'subheading', text: { en: 'Surgical Adhesives', ar: 'اللواصق الجراحية' }
        },
        {
          type: 'list', style: 'fancy',
          items: [
            { en: '<strong>Cyanoacrylate tissue adhesives</strong> (Dermabond/octylcyanoacrylate, Indermil, Histoacryl/butylcyanoacrylate): water-impermeable, low infection rate, improved cosmesis. Used alone for small incisions (ER/outpatient) or over subcuticular/dermal absorbable closure for larger ones; a meta-analysis found <strong>no significant difference vs sutures</strong> in dehiscence, infection, or cosmesis.', ar: '<strong>لواصق السيانوأكريلات النسيجية</strong> (Dermabond/أوكتيل سيانوأكريلات، Indermil، Histoacryl/بوتيل سيانوأكريلات): كاتمة للماء، انتانها منخفض، تجميلها أفضل. تُستخدم وحدها للشقوق الصغيرة (طوارئ/نهاري) أو فوق إغلاق ماصّ تحت أدمي/أدمي للأكبر؛ ووجدت ميتا-تحليل <strong>عدم فرق مهمّ مقابل الغرز</strong> في التفزّر أو الانتان أو التجميل.' },
            { en: '<strong>Fibrin sealant</strong> (blood-bank–derived thrombin + fibrinogen) is both adhesive and hemostatic — replicates the final clotting step and <strong>works regardless of the patient\'s intrinsic pathway</strong>. RCTs found it superior to manual compression alone for anastomotic hemorrhage after PTFE vascular grafts. Approved as an adjunct for GI anastomoses but not widely adopted (conflicting benefit). Other uses: perianal fistulae (avoids continence impact but inferior durability) and bronchopleural fistulae.', ar: '<strong>صمغ الفيبرين</strong> (ثرومبين + فيبرينوجين من بنك الدم) لاصق ومُرقئ معاً — يحاكي الخطوة الأخيرة للتخثّر و<strong>يعمل بغضّ النظر عن المسار الداخلي للمريض</strong>. ووجدت تجارب عشوائية أنه يتفوّق على الضغط اليدوي وحده لنزف المفاغرة بعد طعوم PTFE الوعائية. ومُعتمَد مساعِداً للمفاغرات الهضمية لكنه ليس واسع التبنّي (فائدة متضاربة). واستخدامات أخرى: النواسير حول الشرجية (يتجنّب أثر التحكّم لكن متانته أدنى) والنواسير القصبية الجنبية.' }
          ]
        }
      ]
    },

    /* ===================== 10) أجهزة الطاقة والخوّازات ===================== */
    {
      id: 'energy',
      title: { en: 'Surgical Devices, Energy Sources & Staplers', ar: 'الأجهزة الجراحية ومصادر الطاقة والخوّازات' },
      intro: { en: 'Source: Sabiston 22e, Ch.19 — Electrosurgery, ultrasonic dissectors, ablation, other energy, staplers.', ar: 'المصدر: Sabiston ط22، فصل 19 — الجراحة الكهربائية، المُشرّحات فوق الصوتية، الإبادة (ablation)، طاقات أخرى، الخوّازات.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Energy devices direct focused energy for dissection/division, coagulation, or ablation/cytotoxicity. <strong>Diathermy</strong> — first described by <strong>Karl Franz in 1909</strong> — uses high-frequency electric currents to generate heat and penetrate tissue. Modern electrosurgery was introduced by <strong>William Bovie (1914–1927)</strong> and popularized by Cushing's 1928 report of 500 neurosurgical procedures. <strong>"Electrocautery"</strong> strictly means thermal conduction via a probe heated by direct current (like a soldering iron); <strong>"electrosurgery"</strong> means an alternating radiofrequency current completed through the patient's tissue — but the terms are used interchangeably.`,
            ar: `أجهزة الطاقة توجّه طاقة مركّزة للتشريح/التقسيم أو التخثير أو الإبادة (ablation)/السمّية الخلوية. و<strong>الإنفاذ الحراري (diathermy)</strong> — وصفه أولاً <strong>Karl Franz عام 1909</strong> — يستخدم تيارات كهربائية عالية التردّد لتوليد الحرارة واختراق النسيج. والجراحة الكهربائية الحديثة قدّمها <strong>William Bovie (1914–1927)</strong> وشاعها تقرير Cushing 1928 لـ500 عملية عصبية. و<strong>«الكي الكهربائي»</strong> يعني حصراً توصيلاً حرارياً عبر مسبار مُسخَّن بتيار مستمرّ (كمكواة لحام)؛ و<strong>«الجراحة الكهربائية»</strong> تعني تياراً ترددياً متناوباً يُكمَل عبر نسيج المريض — لكن المصطلحين يُستخدمان بالتبادل.` }
        },
        {
          type: 'table', hy: '★ أحادي مقابل ثنائي القطب',
          caption: { en: 'Monopolar vs bipolar electrosurgery', ar: 'الجراحة الكهربائية أحادية مقابل ثنائية القطب' },
          headers: [ { en: 'Type', ar: 'النوع' }, { en: 'Key points', ar: 'النقاط المفتاحية' } ],
          rows: [
            [ { en: 'Monopolar', ar: 'أحادي القطب' }, { en: 'Generator + small active electrode (focused thermal conversion) + large return "pad" (dissipates energy). CUT = continuous waveform (cuts with little thermal spread, minimal coagulation); COAG = intermittent waveform (current <10% of activation time → lower energy, GREATER thermal spread, dehydration & vessel thrombosis); BLEND = partial coagulative cut', ar: 'مولّد + مسرى فعّال صغير (تحويل حراري مركّز) + لصاقة عودة كبيرة (تبدّد الطاقة). القطع (CUT) = موجة مستمرّة (يقطع بانتشار حراري قليل، تخثير أدنى)؛ التخثير (COAG) = موجة متقطّعة (التيار <10% من زمن التفعيل → طاقة أقل، انتشار حراري أكبر، جفاف وخثار وعائي)؛ المزج (BLEND) = قطع تخثيري جزئي' } ],
            [ { en: 'Bipolar', ar: 'ثنائي القطب' }, { en: 'Both electrodes in one device; tissue between them completes the circuit — NO grounding pad, minimal thermal spread. Compressing tissue excludes blood → better heat delivery. Best for precise coagulation near vital structures; SAFE with implanted electronic devices (no current through the patient)', ar: 'كلا المسريين في جهاز واحد؛ والنسيج بينهما يُكمل الدارة — بلا لصاقة تأريض، انتشار حراري أدنى. وضغط النسيج يستبعد الدم → توصيل حرارة أفضل. الأفضل للتخثير الدقيق قرب البنى الحيوية؛ وآمن مع الأجهزة الإلكترونية المُغرَسة/المزروعة في الجسم (لا تيار عبر المريض)' } ]
          ]
        },
        {
          type: 'list', style: 'fancy',
          items: [
            { en: '<strong>Bipolar fusion (vessel-sealing) devices</strong> (LigaSure, Enseal): apply uniform compression and monitor <strong>tissue impedance</strong> to adjust energy, minimizing thermal spread and sealing vessels <strong>up to 7 mm</strong>; collagen/elastin denaturation + cross-linking forms a natural sealant, then an internal blade divides it.', ar: '<strong>أجهزة الالتحام ثنائية القطب (لحم الأوعية)</strong> (LigaSure، Enseal): تطبّق ضغطاً منتظماً وتراقب <strong>ممانعة النسيج</strong> لتعديل الطاقة، فتقلّل الانتشار الحراري وتلحم أوعية <strong>حتى 7 ملم</strong>؛ وتمسّخ الكولاجين/الإيلاستين + تشابكهما يُشكّل لاصقاً طبيعياً، ثم تقسّمه شفرة داخلية.' },
            { en: '<strong>Saline-cooled radiofrequency dissectors</strong> (TissueLink, Aquamantys): a saline irrigation stream keeps the contact surface <strong>&lt;105°C</strong>, preventing dense eschar (which limits coagulation and risks delayed hemorrhage) — used in solid-organ parenchyma (liver/kidney); divide the capsule first (Bovie) to prevent sub-capsular steam buildup.', ar: '<strong>مُشرّحات الترددات الراديوية المبرّدة بالملحي</strong> (TissueLink، Aquamantys): تيّار غسل ملحي يبقي سطح التماس <strong>&lt;105°م</strong>، فيمنع الجَلَبة الكثيفة (التي تحدّ التخثير وتخطر بنزف متأخّر) — يُستخدم في برانشيم الأعضاء الصلبة (كبد/كلية)؛ اقسم المحفظة أولاً (Bovie) لمنع تراكم البخار تحت المحفظة.' }
          ]
        },
        {
          type: 'card', hy: '★ المُشرّحات فوق الصوتية',
          title: { en: 'Ultrasonic dissectors', ar: 'المُشرّحات فوق الصوتية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Harmonic Scalpel:</strong> transduces high-frequency ultrasonic energy through a metallic jaw into <strong>mechanical vibration</strong> — vibration of one blade against a static blade vaporizes & coagulates (compressing tissue ↑coagulation). <strong>High energy = rapid cutting; low energy = coagulation.</strong> It divides tissue WITHOUT a separate cutting blade and passes no electrical current through the patient.', ar: '<strong>المِشرط التوافقي (Harmonic):</strong> يحوّل طاقة فوق صوتية عالية التردّد عبر فكّ معدني إلى <strong>اهتزاز ميكانيكي</strong> — واهتزاز شفرة ضدّ شفرة ساكنة يبخّر ويُخثّر (وضغط النسيج ↑التخثير). و<strong>الطاقة العالية = قطع سريع؛ المنخفضة = تخثير.</strong> ويقسّم النسيج <strong>بلا</strong> شفرة قطع منفصلة ولا يمرّر تياراً كهربائياً عبر المريض.' },
              { en: '<strong>CUSA (Cavitron Ultrasonic Surgical Aspirator):</strong> a hollow titanium tip vibrates longitudinally to fragment tissue — <strong>hepatocytes (high water content) are susceptible; blood vessels & bile ducts (low water) are selectively spared</strong> → a precise dissection plane. It has NO vessel-sealing capability (used with adjunct hemostasis; the tip can connect to a monopolar circuit for ablation).', ar: '<strong>CUSA (الشافط الجراحي فوق الصوتي):</strong> طرف تيتانيوم مجوّف يهتزّ طولياً لتفتيت النسيج — <strong>خلايا الكبد (عالية المحتوى المائي) قابلة للتفتيت/عُرضة له؛ والأوعية والأقنية الصفراوية (منخفضة المحتوى المائي) تُجنَّب انتقائياً</strong> → مستوى تشريح دقيق. ولا قدرة له على لحم الأوعية (يُستخدم مع إرقاء مساعد؛ ويمكن وصل طرفه بدارة أحادية للإبادة (ablation)).' },
              { en: '(Note: <strong>extracorporeal shock wave lithotripsy</strong> is the classic therapeutic ultrasound — acoustic shock waves shatter stones; now mainly urologic & pancreatic-duct stones, effective for smaller stones <2 cm with lower density.)', ar: '(ملاحظة: <strong>تفتيت الحصى بالموجة الصادمة خارج الجسم</strong> هو فوق الصوت العلاجي الكلاسيكي — موجات صوتية صادمة تحطّم الحصى؛ والآن أساساً للحصى البولية والقناة البنكرياسية، فعّال للحصى الأصغر <2 سم وأقل كثافة.)' }
            ]}
          ]
        },
        {
          type: 'table', hy: '★ تقنيات الإبادة (ablation): RFA مقابل MWA',
          caption: { en: 'Ablation: radiofrequency vs microwave', ar: 'الإبادة (ablation): الترددات الراديوية مقابل الموجات الدقيقة' },
          headers: [ { en: 'Feature', ar: 'الميزة' }, { en: 'RFA', ar: 'RFA' }, { en: 'Microwave (MWA)', ar: 'الموجات الدقيقة (MWA)' } ],
          rows: [
            [ { en: 'Mechanism', ar: 'الآلية' }, { en: 'High-frequency alternating current → kinetic/thermal energy → denaturation & coagulation', ar: 'تيار متناوب عالي التردّد → طاقة حركية/حرارية → تمسّخ وتخثير' }, { en: 'Microwave radiation oscillates polar (water) molecules → frictional heat → coagulative necrosis', ar: 'إشعاع دقيق يُذبذب جزيئات قطبية (ماء) → حرارة احتكاكية → نخر تخثّري' } ],
            [ { en: 'Grounding pad', ar: 'لصاقة تأريض' }, { en: 'Required (like electrosurgery); metallic clips/implants may contraindicate', ar: 'مطلوبة (كالجراحة الكهربائية)؛ المشابك/الزرعات المعدنية قد تمنع' }, { en: 'NOT needed; safe with metallic clips/implants', ar: 'غير مطلوبة؛ آمنة مع المشابك/الزرعات المعدنية' } ],
            [ { en: 'Limitations', ar: 'القيود' }, { en: 'Eschar insulates & limits radius; "heat sink" near vessels; tumors up to 3 cm (+0.5 cm margin)', ar: 'الجَلَبة تعزل وتحدّ النصف القطر؛ «مَصرف حراري» قرب الأوعية؛ أورام حتى 3 سم (+هامش 0.5 سم)' }, { en: 'Larger, more homogeneous ablation zone; attenuated heat sink; faster — rising as preferred for liver/kidney tumors', ar: 'منطقة إئتصال أكبر وأكثر تجانساً؛ مصرف حراري مخفّف؛ أسرع — يصعد كمفضّل لأورام الكبد/الكلية' } ]
          ]
        },
        {
          type: 'list', style: 'fancy',
          items: [
            { en: '<strong>Argon beam coagulator (ABC, 1989):</strong> NOT a laser — an adaptation of monopolar electrosurgery. A focused jet of argon gas (a strong conductor) carries radiofrequency current to tissue; advantages over conventional electrosurgery = faster activity, shallower penetration, faster heat dispersion, and the gas jet physically <strong>disperses blood</strong> to promote coagulation/reduce eschar. Best for <strong>solid-organ surface hemostasis</strong> (spleen, liver, kidney, lung, peritoneum). Ineffective for larger vessels (shallow); <strong>direct targeting of central veins can cause cardiac arrest from argon gas embolism</strong> → keep flow low, use an angled approach, avoid large veins communicating with the right atrium.', ar: '<strong>مُخثّر شعاع الأرغون (ABC، 1989):</strong> ليس ليزراً — تكييف للجراحة الكهربائية الأحادية. نفثة غاز أرغون مركّزة (تصبح موصّلاً جيداً للتيار) تحمل تياراً ترددياً للنسيج؛ ومزاياه على الجراحة التقليدية = نشاط أسرع، اختراق أسطح، تبدّد حرارة أسرع، والنفثة <strong>تُبدّد الدم</strong> فيزيائياً لتعزيز التخثير/تقليل الجَلَبة. الأفضل لـ<strong>إرقاء سطح الأعضاء الصلبة</strong> (طحال، كبد، كلية، رئة، صفاق). وغير فعّال للأوعية الكبيرة (سطحي)؛ و<strong>الاستهداف المباشر للأوردة المركزية قد يسبّب توقّف قلب من صمّة غاز الأرغون</strong> → أبقِ الجريان منخفضاً، واستخدم مقاربة مائلة، وتجنّب الأوردة الكبيرة المتّصلة بالأذين الأيمن.' }
          ]
        },
        {
          type: 'subheading', text: { en: 'Surgical Staplers', ar: 'الخوّازات الجراحية' }
        },
        {
          type: 'table', hy: '★ أنواع الخوّازات وارتفاع الدبّوس',
          caption: { en: 'Stapler types & staple heights', ar: 'أنواع الخوّازات وارتفاعات الدبّوس' },
          headers: [ { en: 'Stapler', ar: 'الخوّاز' }, { en: 'Function', ar: 'الوظيفة' } ],
          rows: [
            [ { en: 'Linear cutting (GIA)', ar: 'القاطعة الخطية (GIA)' }, { en: 'Closes, transects & reconstructs variable-thickness tissue (gastrointestinal anastomosis)', ar: 'تُغلق وتقطع وتُعيد بناء نسيج متغيّر السماكة (مفاغرة هضمية)' } ],
            [ { en: 'Linear noncutting (TA)', ar: 'الخطية غير القاطعة (TA)' }, { en: 'Tissue closure WITHOUT division (thoracoabdominal)', ar: 'إغلاق النسيج <strong>بلا</strong> قطع (صدري بطني)' } ],
            [ { en: 'Circular cutting (EEA)', ar: 'الدائرية القاطعة (EEA)' }, { en: 'Luminal end-to-end anastomosis & transection of hollow viscera of variable diameter', ar: 'مفاغرة لمعية طرف-لطرف وقطع أحشاء مجوّفة متغيّرة القطر' } ],
            [ { en: 'Small staples (open 2 mm / closed 1 mm)', ar: 'دبابيس صغيرة (مفتوح 2 ملم / مغلق 1 ملم)' }, { en: 'Vascular closure/transection', ar: 'إغلاق/قطع وعائي' } ],
            [ { en: 'Large staples (open 4.5 mm / closed 2 mm)', ar: 'دبابيس كبيرة (مفتوح 4.5 ملم / مغلق 2 ملم)' }, { en: 'Thicker tissue (stomach, pancreas); intermediate heights exist', ar: 'نسيج أسمك (معدة، بنكرياس)؛ وتوجد ارتفاعات متوسّطة' } ]
          ]
        },
        {
          type: 'info-box', variant: 'warning',
          html: {
            en: `<strong>Staple-height/load must match tissue thickness</strong> — too small risks ischemia/leak from over-compression; too large risks bleeding from incomplete closure. The first stapler was invented in <strong>Budapest (1907–08)</strong>; it was then refined and popularized for alimentary-tract surgery in the Soviet Union during the 1940s–50s (a Soviet model was brought to the US in 1958 — early staplers were hand-made, non-interchangeable, and hand-loaded); modern disposable interchangeable cartridges of various staple heights were developed in the US in the 1960s–70s.`,
            ar: `<strong>يجب أن يطابق ارتفاع الدبّوس/الحشوة سماكة النسيج</strong> — فالصغير جداً يخطر بالإقفار/التسرّب من فرط الضغط؛ والكبير جداً يخطر بالنزف من إغلاق ناقص. وأول خوّاز اخترع في <strong>بودابست (1907–08)</strong>؛ ثمّ طُوِّر وشاع لجراحة السبيل الهضمي في الاتحاد السوفييتي خلال الأربعينيات–الخمسينيات (ووصل طرازٌ سوفييتي إلى أمريكا عام 1958 — وكانت الخوّازات الأولى مصنوعةً يدوياً وغير قابلة للتبديل وتُحشى يدوياً)؛ والحشوات الحديثة القابلة للتبديل والاستهلاك بارتفاعات متنوّعة طُوِّرت في أمريكا في الستينيات–السبعينيات.` }
        },
        {
          type: 'info-box', variant: 'info', hy: '★ الجراحة الروبوتية',
          html: {
            en: `<strong>Robotic-assisted laparoscopy</strong> offers superior visualization, enhanced mechanical capabilities, better surgeon ergonomics, and full instrument articulation vs conventional laparoscopy. Limitations: <strong>high acquisition/maintenance cost, longer setup/anesthesia time, specialized training, and lack of tactile feedback</strong>.`,
            ar: `<strong>التنظير البطني بمساعدة الروبوت</strong> يوفّر رؤية أفضل، قدرات ميكانيكية معزّزة، بيئة عمل أفضل للجرّاح، وتمفصلاً كاملاً للأدوات مقابل التنظير التقليدي. والقيود: <strong>كلفة اقتناء/صيانة عالية، زمن تجهيز/تخدير أطول، تدريب متخصّص، وغياب التغذية الراجعة اللمسية</strong>.` }
        }
      ]
    },

    /* ===================== 11) عدم الاستقرار أثناء العمل ===================== */
    {
      id: 'instability',
      title: { en: 'Potential Causes of Intraoperative Instability', ar: 'الأسباب المحتملة لعدم الاستقرار أثناء العمل' },
      intro: { en: 'Source: Sabiston 22e, Ch.19 — Malignant hyperthermia, gas embolus, MI/PE/pneumothorax, hemorrhage.', ar: 'المصدر: Sabiston ط22، فصل 19 — فرط الحرارة الخبيث، الصمّة الغازية، MI/PE/ريح صدرية، النزف.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `With appropriate patient selection and preparation, untoward OR events should be rare — but managing them requires anticipation. This section covers common, potentially deadly causes of intraoperative instability.`,
            ar: `مع الانتقاء والتحضير المناسبين، يجب أن تكون أحداث الغرفة غير المرغوبة نادرة — لكن تدبيرها يتطلّب التحسّب. ويغطّي هذا القسم الأسباب الشائعة والقاتلة المحتملة لعدم الاستقرار أثناء العمل.` }
        },
        {
          type: 'card', highlight: true, hy: '★★ فرط الحرارة الخبيث (MH)',
          title: { en: 'Malignant hyperthermia (MH)', ar: 'فرط الحرارة الخبيث (MH)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'An acute hypermetabolic episode triggered by <strong>volatile halogenated anesthetics (sevoflurane, isoflurane, etc.) and the depolarizing paralytic succinylcholine</strong>. Onset: any time during general anesthesia or <strong>up to 60 minutes after</strong> cessation. Manifestations: fever/hyperthermia, tachycardia, tachypnea, ↑exhaled CO₂, rhabdomyolysis, and metabolic disarray (hyperkalemia, acidosis). <strong>The earliest harbinger = an increase in end-tidal CO₂ despite increased minute ventilation.</strong>', ar: 'نوبة فرط استقلاب حادّة يُحرّضها <strong>المخدّرات الهالوجينية الطيّارة (سيفوفلوران، إيزوفلوران، إلخ) والمرخي المزيل للاستقطاب السكسينيل كولين</strong>. البدء: أي وقت أثناء التخدير العام أو <strong>حتى 60 دقيقة بعد</strong> التوقّف. والتظاهرات: حمّى/فرط حرارة، تسرّع قلب، تسرّع تنفّس، ↑CO₂ المزفور، انحلال ربيدات، واضطراب استقلابي (فرط بوتاسيوم، حماض). و<strong>أبكر نذير = ارتفاع CO₂ نهاية الزفير رغم زيادة التهوية الدقيقة.</strong>' },
              { en: '<strong>Prevalence ~1:10,000 to 1:250,000</strong> anesthetics (much higher in genetically at-risk individuals). Several mutations predispose — most commonly <strong>RYR1</strong> — mostly <strong>autosomal dominant with incomplete penetrance</strong>.', ar: '<strong>الانتشار ~1:10,000 إلى 1:250,000</strong> تخدير (أعلى بكثير في المعرّضين وراثياً). وعدّة طفرات تهيّئ — أشيعها <strong>RYR1</strong> — وأغلبها <strong>صبغي جسدي سائد بنفوذ ناقص</strong>.' },
              { en: '<strong>Treatment:</strong> immediately stop volatile gases, give <strong>IV dantrolene 2.5 mg/kg</strong> (redose every 10–15 min for ongoing fever/acidosis/rigidity), and cool the body by any route. Supportive: treat arrhythmias, hyperkalemia, acidosis; ICU management/observation. <strong>Mortality has fallen from 60–80% decades ago to &lt;5% today.</strong>', ar: '<strong>العلاج:</strong> أوقِف الغازات الطيّارة فوراً، أعطِ <strong>دانترولين وريدي 2.5 ملغ/كغ</strong> (أعِد الجرعة كل 10–15 دقيقة للحمّى/الحماض/التيبّس المستمرّ)، وبرّد الجسم بأي طريق. ودعمياً: عالِج اللانظميات وفرط البوتاسيوم والحماض؛ تدبير/مراقبة في العناية. و<strong>هبطت الوفيات من 60–80% قبل عقود إلى &lt;5% اليوم.</strong>' }
            ]}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ الصمّة الغازية (هواء/CO₂)',
          title: { en: 'Gas embolus (air & CO₂)', ar: 'الصمّة الغازية (هواء وCO₂)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Air embolus</strong> is a potentially fatal complication of vascular operations (planned venotomy/great-vessel repair); <strong>CO₂ embolus</strong> complicates laparoscopic/robotic operations (unplanned insufflation into the venous circulation). In both, the first manifestations are an <strong>abrupt decrease in end-tidal CO₂ and cardiovascular collapse</strong>.', ar: '<strong>الصمّة الهوائية</strong> اختلاط قاتل محتمل لعمليات الأوعية (بَضْع وريدي مُخطَّط له / إصلاح وعاء كبير)؛ و<strong>صمّة CO₂</strong> تعقّد العمليات التنظيرية/الروبوتية (نفخ غير مخطّط في الدوران الوريدي). وفي كليهما، أوّل التظاهرات <strong>هبوط مفاجئ في CO₂ نهاية الزفير وانهيار قلبي وعائي</strong>.' },
              { en: '<strong>Management:</strong> ① <strong>terminate the gas–vascular access</strong>; ② start CPR (pharmacologic + mechanical) — best chance of ROSC. <strong>Intraoperative transesophageal echocardiography</strong> confirms the diagnosis and measures right-heart gas; if right-heart vascular access exists, attempt <strong>air aspiration</strong>. The <strong>left lateral decubitus position should ONLY be used in the absence of cardiovascular collapse</strong> (meaningful chest compressions require the patient supine); Trendelenburg may help. Patients with a <strong>patent foramen ovale</strong> risk LV-function collapse and cerebral gas embolus. <strong>Mortality ~20%.</strong>', ar: '<strong>التدبير:</strong> ① <strong>أنهِ الوصول بين الغاز والوعاء</strong>؛ ② ابدأ الإنعاش القلبي الرئوي (دوائي + ميكانيكي) — أفضل فرصة لعودة الدوران. و<strong>إيكو عبر المريء أثناء العمل</strong> يؤكّد التشخيص ويقيس غاز القلب الأيمن؛ وإن وُجد وصول وعائي للقلب الأيمن، حاول <strong>شفط الهواء</strong>. و<strong>وضعية الاضطجاع الجانبي الأيسر تُستخدم فقط بغياب الانهيار القلبي الوعائي</strong> (الضغطات الصدرية الفعّالة تتطلّب الاستلقاء على الظهر)؛ وقد يساعد ترندلنبرغ. والمرضى ذوو <strong>الثقبة البيضية السالكة</strong> يخطرون بانهيار وظيفة البطين الأيسر وصمّة دماغية غازية. و<strong>الوفيات ~20%.</strong>' }
            ]}
          ]
        },
        {
          type: 'list', style: 'fancy',
          items: [
            { en: '<strong>Myocardial infarction (MI):</strong> rare in elective general surgery, higher in urgent/emergent/trauma. Signs: tachycardia, hypotension, <strong>ECG changes/dysrhythmias</strong> (harbingers of ischemia); new profound ST elevation is diagnostic; troponin corroborates in stable patients. With suspected MI + hemodynamic instability → <strong>abort nonemergent operations</strong>.', ar: '<strong>احتشاء العضلة القلبية (MI):</strong> نادر في الجراحة العامّة الانتقائية، أعلى في العاجل/الإسعافي/الرضّي. العلامات: تسرّع قلب، هبوط ضغط، <strong>تغيّرات ECG/لانظميات</strong> (نُذُر الإقفار)؛ وارتفاع ST العميق الجديد تشخيصي؛ والتروبونين يؤكّد في المستقرّين. ومع MI مشتبه + عدم استقرار → <strong>أجهِض العمليات غير الإسعافية</strong>.' },
            { en: '<strong>Pulmonary embolus (PE):</strong> rarely suspected without instability — consider with significant tachycardia, hypotension, <strong>hypoxia despite high FiO₂</strong>, and/or cardiovascular collapse. TEE rapidly evaluates for <strong>right-ventricular dilatation/"right heart strain"</strong> (absent → significant PE unlikely; present → consider RH failure from MI, PE, or pneumothorax). Treatment (anticoagulation vs directed/mechanical thrombolysis) depends on clinical picture; with instability → terminate elective operations.', ar: '<strong>الصمّة الرئوية (PE):</strong> نادراً ما يُشتبه بها بلا عدم استقرار — فكّر بها مع تسرّع قلب مهمّ، هبوط ضغط، <strong>نقص أكسجة رغم FiO₂ عالٍ</strong>، و/أو انهيار قلبي. والإيكو عبر المريء يقيّم بسرعة <strong>توسّع البطين الأيمن/«إجهاد القلب الأيمن»</strong> (غيابه → PE مهمّة مستبعدة؛ وجوده → فكّر بقصور أيمن من MI أو PE أو ريح صدرية). والعلاج (تمييع مقابل حالّ خثرة موجّه/ميكانيكي) يتبع الصورة السريرية؛ ومع عدم الاستقرار → أنهِ العمليات الانتقائية.' },
            { en: '<strong>Pneumothorax:</strong> multifactorial — central-venous access (iatrogenic lung injury), high ventilator volume/pressure (esp. with mainstem intubation), diaphragmatic injury, high laparoscopic insufflation pressures. <strong>Tension</strong> physiology raises mediastinal pressures and impedes venous return → instability. Diagnose by chest auscultation and/or intraabdominal diaphragm inspection; <strong>tube thoracostomy</strong> in patients with absent breath sounds/bulging diaphragm should produce symptomatic improvement — then the elective operation may proceed.', ar: '<strong>الريح الصدرية:</strong> متعدّدة العوامل — وصول وريدي مركزي (أذية رئة علاجية)، حجم/ضغط مهواة عالٍ (خاصة مع تنبيب الجذع)، أذية حجاب، ضغوط نفخ تنظيري عالية. وفيزيولوجيا <strong>الضغط</strong> ترفع ضغوط المنصف وتعيق العود الوريدي → عدم استقرار. شخّص بالإصغاء الصدري و/أو معاينة الحجاب داخل البطن؛ و<strong>فغر الصدر بالأنبوب</strong> في المرضى بغياب الأصوات التنفّسية/انتفاخ الحجاب يجب أن يُحدِث تحسّناً عرضياً — ثم قد تتابع العملية الانتقائية.' }
          ]
        },
        {
          type: 'card', hy: '★★ النزف والسيطرة الوعائية',
          title: { en: 'Hemorrhage & vascular control', ar: 'النزف والسيطرة الوعائية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Major vascular injury → rapid, hard-to-control blood loss that immediately compromises exposure; next steps focus on <strong>vascular control</strong>. For arterial injury, <strong>direct compression and proximal control</strong> are usually the best first steps (compression, proximal isolation/clamping, then repair).', ar: 'الأذية الوعائية الكبرى → فقد دم سريع صعب الضبط يُعيق التعرّض فوراً؛ والخطوات التالية تركّز على <strong>السيطرة الوعائية</strong>. وللأذية الشريانية، <strong>الضغط المباشر والسيطرة القريبة</strong> عادةً أفضل البدايات (ضغط، عزل/تكليب قريب، ثم إصلاح).' },
              { en: 'When compression is impossible or the artery can\'t be dissected → <strong>supraceliac aortic compression</strong>: caudal stomach retraction, brief left-lobe liver mobilization, division of the gastrohepatic ligament, and compression of the aorta (just left of the esophagus) against the vertebrae; for hands-free control, incise the peritoneum, separate the right crural limbs to expose the thoracic aorta, and apply an aortic clamp. <strong>Endovascular balloon occlusion of the aorta (REBOA)</strong> is an option with femoral access. For major venous injury, <strong>compress the venotomy + direct suture repair</strong> (proximal & distal venous compression aids visualization).', ar: 'حين يتعذّر الضغط أو لا يمكن تشريح الشريان → <strong>ضغط الأبهر فوق الجذع البطني</strong>: سحب المعدة ذيلياً، تحريك وجيز للفصّ الكبدي الأيسر، قطع الرباط المعدي الكبدي، وضغط الأبهر (يسار المريء مباشرةً) على الفقرات؛ وللسيطرة بلا يدين، اشقّ الصفاق، افصل ساقي الحجاب الأيمن لكشف الأبهر الصدري، وطبّق ملقطاً أبهرياً. و<strong>إغلاق الأبهر بالبالون داخل الأوعية (REBOA)</strong> خيار مع وصول فخذي. وللأذية الوريدية الكبرى، <strong>اضغط البضع الوريدي + أصلِح بالخيط المباشر</strong> (الضغط الوريدي القريب والبعيد يساعد الرؤية).' },
              { en: '<strong>Damage control:</strong> with multiple bleeding sites, coagulopathy (from hypothermia, prolonged bleeding, sepsis, or acidosis), and instability, definitive control may be impractical → <strong>resuscitate with blood and blood products (NOT crystalloid)</strong> + temporary abdominal packing, then ongoing ICU resuscitation; achieve delayed definitive hemostasis later (return to OR or angiographic embolization). This trauma-established approach applies to nontrauma intraoperative hemorrhage too.', ar: '<strong>السيطرة على الأذى:</strong> مع مواقع نزف متعدّدة، اعتلال تخثّر (من انخفاض الحرارة، النزف المطوّل، الإنتان، أو الحماض)، وعدم استقرار، قد تكون السيطرة النهائية غير عملية → <strong>أنعِش بالدم ومنتجاته (لا بالبلّوراني)</strong> + حشو بطني مؤقت، ثم إنعاش مستمرّ في العناية؛ وحقّق إرقاءً نهائياً مؤجّلاً لاحقاً (عودة للغرفة أو إصمام بالتصوير الوعائي). وهذه المقاربة المثبّتة في الرضوح تنطبق على نزف العمل غير الرضّي أيضاً.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 12) الجراحة النهارية ===================== */
    {
      id: 'outpatient',
      title: { en: 'Outpatient (Ambulatory) Surgery', ar: 'الجراحة النهارية (جراحة اليوم الواحد)' },
      intro: { en: 'Source: Sabiston 22e, Ch.19 — Outpatient Surgery (selection, exclusions, discharge support).', ar: 'المصدر: Sabiston ط22، فصل 19 — الجراحة النهارية (الانتقاء، الاستثناءات، دعم الخروج).' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Outpatient surgical volume has risen dramatically — driven by better risk assessment/perioperative management, lower cost, patient satisfaction, and ambulatory surgery centers (which expand access <strong>without increasing postoperative mortality or unanticipated admission</strong>). Surgeons must set indications <strong>independent of the operative setting</strong> and resist physician-induced demand. Outpatient surgery reduces time off work and improves recovery perception, but patient/case selection demands caution.`,
            ar: `ارتفع حجم الجراحة النهارية بشكل كبير — مدفوعاً بتحسّن تقييم الخطر/التدبير حول العمل، وانخفاض الكلفة، ورضا المريض، ومراكز الجراحة النهارية (التي توسّع الوصول <strong>دون زيادة الوفيات بعد العملية أو القبول غير المتوقّع</strong>). وعلى الجرّاحين ضبط الاستطبابات <strong>بمعزل عن مكان العملية</strong> ومقاومة الطلب الذي يولّده الطبيب نفسه (physician-induced demand). والجراحة النهارية تقلّل التغيّب عن العمل وتحسّن إدراك التعافي، لكن انتقاء المريض/الحالة يتطلّب حذراً.` }
        },
        {
          type: 'list', style: 'fancy',
          items: [
            { en: '<strong>Appropriate cases:</strong> only <strong>low-risk and some intermediate-risk operations</strong> — e.g., elective orthopedic/plastic procedures not needing hospitalization, inguinal herniorrhaphy, elective cholecystectomy, superficial excisions, several head-and-neck and orthopedic operations. <strong>Goals of preoperative assessment:</strong> ① judge appropriateness for the outpatient setting, ② direct testing/risk stratification, ③ reduce day-of-surgery cancellations.', ar: '<strong>الحالات المناسبة:</strong> فقط <strong>العمليات منخفضة الخطر وبعض المتوسّطة</strong> — مثل الإجراءات العظمية/التجميلية الانتقائية بلا حاجة لاستشفاء، فتق إربي، استئصال مرارة انتقائي، استئصالات سطحية، وعدّة عمليات رأس وعنق وعظمية. <strong>أهداف التقييم قبل الجراحي:</strong> ① الحكم على ملاءمة الإطار النهاري، ② توجيه الفحص/تصنيف الخطر، ③ تقليل إلغاءات يوم العملية.' },
            { en: '<strong>Who assesses:</strong> physician (reliable/comprehensive but costliest), advanced practice provider (NP/PA), nurse, or standardized questionnaires (cheap but rely on patient self-perception). With nurse/questionnaire assessments → <strong>reassess on the day of surgery</strong> by a surgeon or anesthesiologist. ASA I–II patients undergoing low-risk operations may be assessed the day before or the morning of surgery; <strong>higher-risk patients need a dedicated preoperative anesthesia clinic</strong> with enough lead time for further testing. Risk factors for unplanned admission/early mortality: <strong>advanced age, recent prior hospitalization, and operation invasiveness</strong>.', ar: '<strong>من يقيّم:</strong> طبيب (موثوق/شامل لكنه الأغلى)، مقدّم ممارسة متقدّمة (NP/PA)، ممرض، أو استبيانات موحّدة (رخيصة لكنها تعتمد على إدراك المريض الذاتي). ومع تقييم الممرض/الاستبيان → <strong>أعِد التقييم يوم العملية</strong> بجرّاح أو طبيب تخدير. ومرضى ASA I–II في العمليات منخفضة الخطر قد يُقيَّمون اليوم السابق أو صباح العملية؛ و<strong>مرتفعو الخطر يحتاجون عيادة تخدير قبل جراحية مخصّصة</strong> مع مهلة كافية للفحص الإضافي. وعوامل خطر القبول غير المخطّط/الوفاة الباكرة: <strong>العمر المتقدّم، استشفاء حديث سابق، وغزو العملية</strong>.' }
          ]
        },
        {
          type: 'table', hy: '★ معايير استثناء الجراحة النهارية',
          caption: { en: 'Organ-system exclusion criteria for outpatient surgery', ar: 'معايير الاستثناء حسب الجهاز للجراحة النهارية' },
          headers: [ { en: 'System', ar: 'الجهاز' }, { en: 'Exclusion criteria', ar: 'معايير الاستثناء' } ],
          rows: [
            [ { en: 'General/obesity', ar: 'عامّ/بدانة' }, { en: 'Significant unoptimized cardiopulmonary comorbidity; obesity ↑bronchospasm/hypoventilation/airway risk (not strictly prohibited), but severe class III obesity BMI >60 = absolute exclusion', ar: 'أمراض قلبية رئوية مهمّة غير مُحسَّنة؛ البدانة ↑خطر تشنّج قصبي/نقص تهوية/طريق هوائي (ليست ممنوعة قطعاً)، لكن البدانة الشديدة الصنف III بـBMI >60 = استثناء مطلق' } ],
            [ { en: 'Cardiac', ar: 'قلبي' }, { en: 'Unstable angina, at-risk myocardium, cardiomyopathy, moderate-severe HF, severe pulmonary hypertension or valvular disease', ar: 'خناق غير مستقرّ، عضلة معرّضة، اعتلال عضلة قلبية، قصور متوسّط-شديد، فرط ضغط رئوي شديد أو داء صمّامي' } ],
            [ { en: 'Pulmonary', ar: 'رئوي' }, { en: 'Noncompliant OSA, STOP-BANG ≥5 with anticipated postoperative opioids, severe/poorly controlled asthma, cystic fibrosis, home oxygen', ar: 'OSA غير ملتزم، STOP-BANG ≥5 مع أفيونات متوقّعة بعد العملية، ربو شديد/سيّئ الضبط، تليّف كيسي، أكسجين منزلي' } ],
            [ { en: 'Hematologic/renal', ar: 'دموي/كلوي' }, { en: 'Coagulation disorders needing postoperative factor/procoagulant infusion; ESRD + additional organ dysfunction, wrong dialysis-to-surgery interval, or uncertain K / K >5.5', ar: 'اضطرابات تخثّر تحتاج تسريب عامل/مُخثّر بعد العملية؛ ESRD + خلل عضوي إضافي، فترة تحال-عملية خاطئة، أو بوتاسيوم غير مؤكّد / K >5.5' } ],
            [ { en: 'Other', ar: 'أخرى' }, { en: 'Complicated pregnancy or fetus >21 weeks; muscular dystrophy; highly contagious airborne infection (e.g., TB); high hemorrhage risk. Chronic reflux, difficult airway, or poorly controlled diabetes → only at centers able to admit', ar: 'حمل مُعقَّد أو جنين >21 أسبوعاً؛ حثل عضلي؛ انتان هوائي شديد العدوى (مثل السلّ)؛ خطر نزف عالٍ. والقلس المزمن، الطريق الهوائي الصعب، أو السكري سيّئ الضبط → فقط في مراكز قادرة على القبول' } ]
          ]
        },
        {
          type: 'info-box', variant: 'success', hy: '★ دعم ما بعد الخروج',
          html: {
            en: `Outpatient candidates need <strong>adequate post-discharge support</strong>: after sedation, the patient must <strong>NOT be responsible for transportation</strong> and must have a <strong>responsible adult to take them home and stay overnight</strong>. Ideally, emergency-care facilities should be accessible near the residence. <strong>Absence of these resources should prompt consideration of elective postoperative hospitalization for observation.</strong>`,
            ar: `مرشّحو الجراحة النهارية يحتاجون <strong>دعماً كافياً بعد الخروج</strong>: بعد التركين، يجب ألّا <strong>يكون المريض مسؤولاً عن النقل</strong>، ويجب أن يكون لديه <strong>بالغ مسؤول يأخذه للمنزل ويبيت معه</strong>. ومثالياً، يجب أن تكون مرافق الرعاية الإسعافية قريبة من السكن. و<strong>غياب هذه الموارد ينبغي أن يدفع للنظر في استشفاء انتقائي بعد العملية للمراقبة.</strong>` }
        }
      ]
    }
  ],

  quizMeta: { title: 'بنك أسئلة — مبادئ ما قبل وأثناء الجراحة (كامل)', intro: 'أسئلة شاملة على كامل فصل 19. اختر الإجابة ليظهر التفسير.' },
  quiz: [
    {
      type: 'اختيار من متعدد', category: 'التقييم',
      q: 'استئصال القولون الوقائي في متلازمة سرطان قولوني وراثية يندرج تحت أي هدف جراحي؟',
      options: ['السيطرة على المرض', 'الوقاية من المرض', 'تلطيف الأعراض', 'التشخيص'],
      correct: 1,
      exp: 'الأهداف الجراحية الثلاثة: الوقاية (استئصال وقائي في السرطانات الوراثية، استئصال باطنة السباتي اللاعرضي)، السيطرة (استئصال خباثة قائمة، استئصال مرارة)، والتلطيف (تخفيف ضغط/مجازة لانسداد خبيث).'
    },
    {
      type: 'اختيار من متعدد', category: 'التقييم',
      q: 'مريضة بتمزّق أمّ دم أبهرية صدرية ومتعدّد فشل الأعضاء، لا يُتوقّع بقاؤها دون العملية الطارئة. ما صنف ASA؟',
      options: ['ASA II', 'ASA III', 'ASA IV', 'ASA VE'],
      correct: 3,
      exp: 'المريض المحتضر الذي لا يُتوقّع بقاؤه دون العملية = ASA V، وإضافة "E" (إسعافي) تجعله VE. وASA VE يقابل ~20% وفيات باكرة.'
    },
    {
      type: 'اختيار من متعدد', category: 'التقييم',
      q: 'حاسبة ACS NSQIP للخطر الجراحي (SRC) العامّة تستند إلى كم متغيّراً قبل جراحياً على مستوى المريض؟',
      options: ['6 متغيّرات', '10 متغيّرات', '20 متغيّراً', '50 متغيّراً'],
      correct: 2,
      exp: 'حاسبة NSQIP SRC (2013، معاد معايرتها 2016) تستخدم 20 متغيّراً قبل جراحياً + خطر الإجراء برموز CPT، وتُصدِر 18 مخرجاً خلال 30 يوماً (c-statistic >0.9 للوفيات). وهي للموافقة/التوجيه ولا تحسب موجودات أثناء العمل.'
    },
    {
      type: 'اختيار من متعدد', category: 'المسنّ',
      q: 'أقوى منبئ مستقل بالاختلاطات والوفيات عند المريض المسنّ الجراحي — أكثر من العمر الزمني — هو:',
      options: ['الطول', 'الهشاشة (frailty)', 'فصيلة الدم', 'لون العينين'],
      correct: 1,
      exp: 'الهشاشة (تُقاس بسرعة المشي، Timed Up & Go، قوة القبضة، ADLs) أقوى ارتباطاً بتوقّف القلب والوفاة من صنف ASA أو قصة احتشاء في دراسة NSQIP. وTUG >20 ثانية → خطر 50% للاختلاطات الكبرى فوق 70 سنة.'
    },
    {
      type: 'اختيار من متعدد', category: 'المسنّ',
      q: 'أي فحص إدراكي سريع (≈3 دقائق) يوصي به إطار ACS NSQIP/AGS لفحص المسنّ قبل الجراحة؟',
      options: ['MMSE الكامل', 'Mini-Cog (استرجاع 3 كلمات + رسم ساعة)', 'PHQ-2', 'STOP-BANG'],
      correct: 1,
      exp: 'Mini-Cog سريع (~3 دقائق)، قاعدة أدلة قوية، يختبر الانتباه/الوظيفة التنفيذية. المجموع 0–2 يوحي بخلل، و3–5 لا خلل. أما PHQ-2 فللاكتئاب، وSTOP-BANG لانقطاع النفس النومي.'
    },
    {
      type: 'صح/خطأ', category: 'المسنّ',
      q: 'البنزوديازيبينات مضادّ استطباب فئوي عند المسنّين حسب معايير Beers لأنها تزيد الخلل الإدراكي والهذيان والسقوط.',
      options: ['صح', 'خطأ'],
      correct: 0,
      exp: 'صح. معايير Beers (AGS 2015) تُعلّم الأدوية عالية الخطورة؛ والبنزوديازيبينات مضادّ استطباب قاطع لأنها تزيد الخلل الإدراكي والهذيان والسقوط والمخرجات الضارّة عند المسنّين.'
    },
    {
      type: 'اختيار من متعدد', category: 'القلبي',
      q: 'أيٌّ ليس من عوامل مشعر الخطر القلبي المنقّح (RCRI)؟',
      options: ['داء قلبي إقفاري', 'سكري معالَج بالإنسولين', 'كرياتينين >2.0 ملغ/دل', 'التدخين الحالي'],
      correct: 3,
      exp: 'عوامل RCRI الستة: جراحة عالية الخطورة، داء قلبي إقفاري، قصور قلب، داء وعائي دماغي، سكري على إنسولين، وكرياتينين >2.0. التدخين عامل خطر رئوي لا ضمن RCRI.'
    },
    {
      type: 'اختيار من متعدد', category: 'القلبي',
      q: 'مريض يصعد طابقاً من الدرج بلا أعراض قبل جراحة غير قلبية انتقائية. ماذا يعني ذلك حسب مقاربة ACC/AHA؟',
      options: [
        'سعة وظيفية ≥4 METs — يمكن المتابعة دون فحص قلبي إضافي عادةً',
        'يحتاج قسطرة إكليلية فوراً',
        'يجب إلغاء العملية',
        'يحتاج إيكو قلب إجبارياً'
      ],
      correct: 0,
      exp: 'صعود طابق/منحدر = ≥4 METs؛ وتحقيقها بلا أعراض قلبية يسمح بالمتابعة دون اختبار جهد إضافي حسب مقاربة ACC/AHA المتدرّجة 2014.'
    },
    {
      type: 'اختيار من متعدد', category: 'القلبي',
      q: 'مريض وُضعت له دعامة دوائية (DES) إكليلية. متى يُفضَّل إجراء الجراحة الانتقائية غير القلبية؟',
      options: ['فوراً', 'بعد 14 يوماً', 'بعد 6 أشهر مثالياً (حدّ أدنى 3 أشهر إن لزم)', 'بعد 5 سنوات'],
      correct: 2,
      exp: 'يُؤجَّل الانتقائي مثالياً 6 أشهر بعد DES (حدّ أدنى 3 أشهر/90 يوماً إن فاق خطر التأخير خطر خثار الدعامة)؛ و30 يوماً بعد BMS، و14 يوماً بعد رأب البالون.'
    },
    {
      type: 'اختيار من متعدد', category: 'الرئوي',
      q: 'أيٌّ منبئ أقوى للاختلاطات الرئوية بعد الجراحة؟',
      options: ['COPD الشديد', 'قصور القلب الاحتقاني (خاصة مع فرط الضغط الرئوي)', 'البدانة وحدها', 'الجنس الأنثوي'],
      correct: 1,
      exp: 'قصور القلب الاحتقاني — خاصة المترافق مع فرط الضغط الرئوي — منبئ أقوى بالاختلاطات الرئوية من COPD الشديد. والبدانة وحدها غير مرتبطة بوضوح (لكن OSA وOHS مرتبطان).'
    },
    {
      type: 'اختيار من متعدد', category: 'الرئوي',
      q: 'استبيان STOP-BANG لفحص انقطاع النفس النومي — كم عدد العوامل الإيجابية الذي يُعدّ خطراً عالياً؟',
      options: ['عاملان', '3 عوامل', '≥5 عوامل', '8 عوامل'],
      correct: 2,
      exp: '≥5 إجابات إيجابية من 8 (شخير، تعب، ملاحظة توقّف التنفّس، ارتفاع ضغط، BMI >35، عمر >50، محيط عنق >40 سم، جنس ذكري) = خطر عالٍ لـOSA متوسط-شديد → فكّر بدراسة نوم وتركيب CPAP قبل الانتقائي.'
    },
    {
      type: 'اختيار من متعدد', category: 'الكبدي',
      q: 'تقدير وفيات عمليات البطن الواسعة حسب صنف Child-Turcotte-Pugh A/B/C هو تقريباً:',
      options: ['1% / 5% / 10%', '10% / 20% / 60%', '5% / 10% / 20%', '20% / 40% / 80%'],
      correct: 1,
      exp: 'وفيات عمليات البطن الواسعة ≈ 10% / 20% / 60% لـ CTP A / B / C. وMELD >20 يقابل وفيات 30 يوماً >50%، وMELD <8 ≈ 6%. والتشمّع اللامعاوَض → أجّل الانتقائي.'
    },
    {
      type: 'اختيار من متعدد', category: 'الكبدي',
      q: '«معيار 50-50» المنبئ بفشل الكبد بعد الاستئصال (PHLF) في اليوم الخامس بعد العملية يعني:',
      options: [
        'PT <50% من الطبيعي (INR >1.7) + بيليروبين >2.9 ملغ/دل',
        'ألبومين <5 + صفيحات <50',
        'كرياتينين >5 + صوديوم <130',
        'INR <1.5 + بيليروبين <2'
      ],
      correct: 0,
      exp: 'معيار 50-50 = PT <50% من الطبيعي (INR >1.7) + بيليروبين >2.9 ملغ/دل في اليوم 5 بعد العملية → حتى 50% وفيات. والحجم الكبدي المتبقّي الكافي ~20% بلا تشمّع و~40% مع تشمّع معاوَض.'
    },
    {
      type: 'اختيار من متعدد', category: 'الدموي',
      q: 'عتبة نقل الكريات الحمر لمعظم المرضى المستقرّين اللاعرضيين (بما فيهم الحرجون) هي:',
      options: ['Hgb ≤10 غ/دل', 'Hgb ≤9 غ/دل', 'Hgb ≤7 غ/دل', 'Hgb ≤5 غ/دل'],
      correct: 2,
      exp: 'النقل التقييدي عند Hgb ≤7 غ/دل (تجارب TRICC، TRISS، ونزف الهضمي). والاستثناء: الداء القلبي/الجراحة القلبية قد تبرّر عتبة 8 غ/دل (TRICS III، FOCUS).'
    },
    {
      type: 'اختيار من متعدد', category: 'الدموي',
      q: 'متى يُستطبّ الجسر بالهيبارين/LMWH عند إيقاف الوارفارين قبل الجراحة؟',
      options: [
        'لكل المرضى دائماً',
        'فقط للخطر الخثاري العالي جداً (صمّام ميكانيكي، سكتة حديثة، CHA₂DS₂-VASc 7–8)',
        'لا يُستطبّ أبداً',
        'فقط لمرضى الرجفان الأذيني الروتيني'
      ],
      correct: 1,
      exp: 'الجسر فقط للخطر الخثاري العالي جداً (صمّام ميكانيكي، سكتة إقفارية حديثة، انصمام شرياني حاد، CHA₂DS₂-VASc 7–8، VTE عالي الخطر). وتجربة BRIDGE: ترك الجسر في الرجفان الأذيني الروتيني لا يزيد الانصمام ويُقلّل النزف.'
    },
    {
      type: 'اختيار من متعدد', category: 'الدموي',
      q: 'مريض على دابيغاتران (مثبّط ثرومبين مباشر) يحتاج جراحة. العامل النوعي لعكسه هو:',
      options: ['أندكسانيت ألفا', 'إيداروسيزوماب (Idarucizumab)', 'فيتامين K', 'بروتامين'],
      correct: 1,
      exp: 'الإيداروسيزوماب (2015) عاكس نوعي للدابيغاتران (5 غ وريدي). أما أندكسانيت ألفا فيعكس مثبّطات العامل Xa (ريفاروكسابان/أبيكسابان). والدابيغاتران تصفيته كلوية (عمر النصف 12–17 سا).'
    },
    {
      type: 'اختيار من متعدد', category: 'الصمّاوي',
      q: 'مثبّطات SGLT2 يجب إيقافها قبل الجراحة لتجنّب الحماض الكيتوني سويّ السكر. متى؟',
      options: ['صباح العملية فقط', '3–4 أيام قبل الجراحة', 'أسبوعان قبل', 'لا داعي لإيقافها'],
      correct: 1,
      exp: 'مثبّطات SGLT2 تُوقَف 3–4 أيام قبل الجراحة (خطر الحماض الكيتوني سويّ السكر، نقص الحجم، الانتان البولي). والميتفورمين والسلفونيل يوريا يُوقَفان يوم العملية، وناهضات GLP-1 قبل أسبوع.'
    },
    {
      type: 'اختيار من متعدد', category: 'الصمّاوي',
      q: 'الهدف الموصى به لسكر الدم حول العمل الجراحي هو:',
      options: ['80–110 ملغ/دل (ضبط صارم)', '140–180 ملغ/دل', '200–250 ملغ/دل', 'لا يهم'],
      correct: 1,
      exp: 'الهدف ~140–180 ملغ/دل؛ الضبط الصارم (80–110) يزيد نقص السكر دون فائدة. وأعطِ جرعة شدّة من الستيرويد حسب درجة الشدّة الجراحية لمستخدمي الستيرويد المزمن (>5 ملغ بريدنيزون لـ≥3 أسابيع، أو كورتيزول صباحي <5 ميكروغ/دل).'
    },
    {
      type: 'اختيار من متعدد', category: 'التغذية',
      q: 'بخصوص دعم التغذية حول العمل الجراحي، أي العبارات صحيحة؟',
      options: [
        'التغذية الوريدية مفضّلة دائماً على المعوية',
        'التغذية المعوية مفضّلة، والمعوية الباكرة (خلال 24 سا) عنصر أساسي في ERAS',
        'يجب الانتظار لعلامات عمل الأمعاء قبل أي تغذية معوية',
        'البطن المفتوح مضادّ استطباب مطلق للتغذية المعوية'
      ],
      correct: 1,
      exp: 'التغذية المعوية مفضّلة (تحفظ حاجز المخاطية وتمنع الانتقال الجرثومي)؛ والباكرة خلال 24 سا عنصر ERAS ولا تنتظر دليلاً موضوعياً على عمل الأمعاء. والتهوية الآلية والرافعات والبطن المفتوح ليست مضادّ استطباب.'
    },
    {
      type: 'اختيار من متعدد', category: 'البروتوكولات',
      q: 'التوقيت الصحيح للصاد الوقائي الجراحي (سيفازولين) هو:',
      options: [
        'خلال 60 دقيقة قبل الشق، ويُوقَف خلال 24 ساعة',
        'بعد الشق بساعة',
        'يُستمرّ 7 أيام بعد العملية',
        'عند الإغلاق فقط'
      ],
      correct: 0,
      exp: 'الصاد خلال 60 دقيقة قبل الشق (120 دقيقة للفانكومايسين/الفلوروكينولون)، مع إعادة جرعة بعد نصفَي عمر (سيفازولين كل 4 سا) أو نزف >1500 مل، وإيقافه خلال 24 ساعة (الاستثناء: القلبية-الصدرية حتى 48 ساعة).'
    },
    {
      type: 'اختيار من متعدد', category: 'البروتوكولات',
      q: 'حسب إرشادات الصيام (ASA 2023)، كم ساعة صيام للسوائل الصافية وكم للوجبة الدسمة (لحوم/مقليات)؟',
      options: ['ساعتان / 8 ساعات', '4 ساعات / 6 ساعات', '6 ساعات / 12 ساعة', 'ساعة / 4 ساعات'],
      correct: 0,
      exp: 'السوائل الصافية (مع تحميل كربوهيدرات): ساعتان. حليب الأم 4 ساعات، الحليب الصناعي/غير البشري/الوجبة الخفيفة 6 ساعات، والمقليات/اللحوم (الوجبة الدسمة) 8 ساعات.'
    },
    {
      type: 'اختيار من متعدد', category: 'غرفة العمليات',
      q: 'بخصوص تحضير الجلد قبل الجراحة، أي عبارة صحيحة؟',
      options: [
        'الحلاقة بالشفرة أفضل من القصّ',
        'الكلورهيكسيدين-كحول أفضل من بوفيدون-اليود لمعظم الجلد (انتان أقل: 9.5% مقابل 16.1%)',
        'بوفيدون-اليود دائماً الأفضل',
        'يُستخدم المحضّر الكحولي على المخاطيات بأمان'
      ],
      correct: 1,
      exp: 'الكلورهيكسيدين-كحول أفضل (تجربة عشوائية: انتان 9.5% مقابل 16.1%)؛ يُقصّ الشعر ولا يُحلَق (الشفرات تُحدِث سحجات تزيد الانتان)؛ ويجب تجنّب الكحول على المخاطيات وترك المحضّر يجفّ.'
    },
    {
      type: 'صح/خطأ', category: 'غرفة العمليات',
      q: 'تدفئة السوائل الوريدية طريقة فعّالة جداً لرفع الحرارة المركزية للمريض المنخفض الحرارة.',
      options: ['صح', 'خطأ'],
      correct: 1,
      exp: 'خطأ. على عكس الشائع، تدفئة السوائل الوريدية قليلة الفعالية (حرارة السائل لا تتجاوز المركزية كثيراً)؛ والأفعل هو التدفئة بالهواء القسري. لكن سوائل حرارة الغرفة تبرّد المريض، فيُسخَّن مسبقاً أي تسريب >1 ل/سا. والأفضل لقياس الحرارة المركزية = المريء البعيد.'
    },
    {
      type: 'اختيار من متعدد', category: 'أجهزة الطاقة',
      q: 'أي جهاز يلحم الأوعية حتى 7 ملم بمراقبة ممانعة النسيج وضغط منتظم؟',
      options: [
        'الكي الأحادي القطب وحده',
        'أجهزة الالتحام ثنائية القطب (LigaSure / Enseal)',
        'مُخثّر شعاع الأرغون',
        'CUSA'
      ],
      correct: 1,
      exp: 'أجهزة الالتحام ثنائية القطب (LigaSure، Enseal) تراقب ممانعة النسيج وتطبّق ضغطاً منتظماً، فتلحم أوعية حتى 7 ملم. الأحادي وحده يضبط الشعريات/الأوردة الصغيرة فقط؛ وCUSA لا قدرة له على لحم الأوعية؛ والأرغون لإرقاء سطحي.'
    },
    {
      type: 'اختيار من متعدد', category: 'أجهزة الطاقة',
      q: 'أي تقنية إئتصال لا تحتاج لصاقة تأريض وآمنة مع المشابك/الزرعات المعدنية، وتعطي منطقة إئتصال أكبر وأكثر تجانساً؟',
      options: ['الإبادة بالترددات الراديوية (RFA)', 'الإبادة بالموجات الدقيقة (MWA)', 'مُخثّر شعاع الأرغون', 'الكي الأحادي'],
      correct: 1,
      exp: 'الإبادة بالموجات الدقيقة (MWA) لا تحتاج لصاقة تأريض (آمنة مع المعدن)، وتعطي منطقة أكبر/أكثر تجانساً، ومصرفاً حرارياً مخفّفاً، وأسرع — لذا تصعد كمفضّلة لأورام الكبد/الكلية. أما RFA فيحتاج لصاقة وتحدّه الجَلَبة و«المَصرف الحراري» قرب الأوعية.'
    },
    {
      type: 'اختيار من متعدد', category: 'عدم الاستقرار',
      q: 'أبكر وأحسّ علامة لفرط الحرارة الخبيث (MH) أثناء التخدير هي:',
      options: ['ارتفاع الحرارة', 'ارتفاع CO₂ نهاية الزفير رغم زيادة التهوية الدقيقة', 'هبوط الضغط', 'بطء القلب'],
      correct: 1,
      exp: 'ارتفاع end-tidal CO₂ رغم زيادة التهوية هو أبكر نذير (الحرارة علامة متأخّرة). المُحرّضات: المخدّرات الهالوجينية الطيّارة والسكسينيل كولين (غالباً طفرة RYR1، صبغي سائد بنفوذ ناقص). العلاج: إيقاف المُحرّض + دانترولين 2.5 ملغ/كغ + تبريد.'
    },
    {
      type: 'اختيار من متعدد', category: 'عدم الاستقرار',
      q: 'مريض أثناء تنظير بطني يُصاب بهبوط ضغط مفاجئ وانخفاض حادّ في CO₂ نهاية الزفير وانهيار قلبي وعائي. ما التدبير الأول؟',
      options: [
        'وضعه فوراً في الاضطجاع الجانبي الأيسر',
        'إنهاء مصدر دخول الغاز وبدء الإنعاش القلبي الرئوي بالاستلقاء على الظهر',
        'رفع الرأس 90 درجة',
        'زيادة ضغط النفخ'
      ],
      correct: 1,
      exp: 'هذه صمّة CO₂. التدبير: إنهاء الوصول بين الغاز والوعاء + إنعاش قلبي رئوي (الضغطات الفعّالة تتطلّب الاستلقاء على الظهر). والاضطجاع الجانبي الأيسر يُستخدم فقط بغياب الانهيار القلبي. والإيكو عبر المريء يؤكّد ويقيس الغاز، والشفط ممكن عبر خط مركزي. الوفيات ~20%.'
    },
    {
      type: 'اختيار من متعدد', category: 'عدم الاستقرار',
      q: 'في النزف الجراحي الكبير مع اعتلال تخثّر وعدم استقرار (سيطرة على الأذى)، الإنعاش يكون بـ:',
      options: [
        'البلّوراني (crystalloid) فقط',
        'الدم ومنتجات الدم (وليس البلّوراني) + حشو مؤقت ثم إنعاش في العناية',
        'محلول ملحي مفرط التوتّر',
        'لا إنعاش حتى السيطرة الكاملة'
      ],
      correct: 1,
      exp: 'مبادئ السيطرة على الأذى: أنعِش بالدم ومنتجاته (لا بالبلّوراني) + حشو بطني مؤقت ثم إنعاش مستمرّ في العناية، وحقّق إرقاءً نهائياً مؤجّلاً (عودة للغرفة أو إصمام). والسيطرة الشريانية تبدأ بالضغط المباشر والسيطرة القريبة (± ضغط الأبهر فوق الجذع البطني/REBOA).'
    },
    {
      type: 'اختيار من متعدد', category: 'النهارية',
      q: 'أيٌّ يُعدّ استثناءً مطلقاً للجراحة النهارية (جراحة اليوم الواحد)؟',
      options: [
        'بدانة الصنف I (BMI 32)',
        'البدانة الشديدة الصنف III بـ BMI >60',
        'ASA II مضبوط',
        'فتق إربي بسيط'
      ],
      correct: 1,
      exp: 'البدانة الشديدة الصنف III بـBMI >60 = استثناء مطلق. والبدانة الأخفّ ترفع الخطر لكنها ليست ممنوعة قطعاً. ومرضى ASA I–III المضبوطون في عمليات منخفضة الخطر مع مرافق مسؤول ودعم منزلي مناسبون عادةً.'
    },
    {
      type: 'صح/خطأ', category: 'النهارية',
      q: 'بعد التركين، يمكن للمريض الخاضع لجراحة نهارية قيادة سيارته بنفسه إلى المنزل إذا شعر بأنه بخير.',
      options: ['صح', 'خطأ'],
      correct: 1,
      exp: 'خطأ. بعد التركين يجب ألّا يكون المريض مسؤولاً عن النقل، ويجب أن يرافقه بالغ مسؤول يأخذه للمنزل ويبيت معه. وغياب هذا الدعم يدفع للنظر في استشفاء انتقائي للمراقبة.'
    },
    {
      type: 'اختيار من متعدد', category: 'الكبدي',
      q: 'أي تعديل أدخله Pugh على درجة Child-Turcotte الأصلية؟',
      options: [
        'أضاف الصوديوم وحذف البيليروبين',
        'أضاف زمن البروثرومبين (PT) وحذف الحالة التغذوية',
        'أضاف الكرياتينين وحذف الحبن',
        'أضاف الـINR وحذف الاعتلال الدماغي'
      ],
      correct: 1,
      exp: 'درجة Child-Turcotte الأصلية قدّرت خطر المجازة البابية الجهازية لنزف الدوالي؛ ثم عدّلها Pugh ليُضيف زمن البروثرومبين (PT) ويحذف الحالة التغذوية. وبنود CTP الحالية: اعتلال دماغي، حبن، ألبومين، INR، بيليروبين.'
    },
    {
      type: 'اختيار من متعدد', category: 'الدموي',
      q: 'أيٌّ من مضادات التخثّر الفموية المباشرة (DOACs) التالية هو مثبّط مباشر للعامل Xa؟',
      options: ['دابيغاتران (Pradaxa)', 'وارفارين (Coumadin)', 'إيدوكسابان (Savaysa)', 'الهيبارين'],
      correct: 2,
      exp: 'الـDOACs الأربعة: دابيغاتران (مثبّط ثرومبين مباشر)، وريفاروكسابان وأبيكسابان وإيدوكسابان/Savaysa (مثبّطات العامل Xa المباشرة). والوارفارين يثبّط العوامل المعتمدة على فيتامين K وليس DOAC. ومثبّطات Xa تُعكَس بأندكسانيت ألفا، والدابيغاتران بالإيداروسيزوماب.'
    }
  ]
};
