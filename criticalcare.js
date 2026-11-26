/* ============================================================
   العناية الجراحية المشدّدة (Surgical Critical Care) — تغطية شاملة كاملة
   المصدر: Sabiston Textbook of Surgery, 22nd ed., Chapter 46
   المؤلفون: Justin S. Hatchimonji, Seema Anandalwar, Niels D. Martin, Deborah M. Stein
   ------------------------------------------------------------
   تغطية كاملة لكل أقسام الفصل وكل حقيقة فيه — بلا حذف ولا اختصار —
   بصياغة منظّمة (نوطة/جداول) من إنشائي، لا نسخ حرفي. ثنائية اللغة.
   ============================================================ */
window.LECTURE_DATA = {
  meta: {
    pageTitle: 'العناية الجراحية المشدّدة (Surgical Critical Care) — تغطية كاملة — البورد الجراحي',
    brand: 'M Y · E X A M S',
    title: 'العناية الجراحية المشدّدة — تغطية كاملة',
    subtitle: 'Surgical Critical Care · Sabiston فصل 46 · Hatchimonji وآخرون · (وزن الامتحان 15%)',
    metaItems: [
      { icon: '🫀', text: 'فصل 46 — كامل' },
      { icon: '📊', text: 'كل الأجهزة والجداول' },
      { icon: '🌐', text: 'إنكليزي ↔ عربي' }
    ],
    footer: {
      brand: 'M Y · E X A M S',
      line1: 'منصة تحضير البورد الجراحي',
      line2: 'المصدر: Sabiston Textbook of Surgery, 22nd ed., Ch.46 — تغطية كاملة مُعاد صياغتها للأغراض التعليمية'
    }
  },

  tabs: [
    { id: 'intro',       icon: '📌', label: { en: 'Intro & Organization', ar: 'مقدمة وتنظيم العناية' } },
    { id: 'neuro',       icon: '🧠', label: { en: 'Pain, Sedation & Delirium', ar: 'الألم والتركين والهذيان' } },
    { id: 'cardiac',     icon: '🫀', label: { en: 'Cardiac Physiology & Arrhythmias', ar: 'الفيزيولوجيا واللانظميات' } },
    { id: 'shock',       icon: '🩸', label: { en: 'Shock & MI', ar: 'الصدمة واحتشاء العضلة' } },
    { id: 'resp',        icon: '🫁', label: { en: 'Respiratory & O₂', ar: 'التنفّس والأكسجة' } },
    { id: 'vent',        icon: '🌬️', label: { en: 'Mechanical Ventilation', ar: 'التهوية الآلية' } },
    { id: 'pulm',        icon: '🦠', label: { en: 'Pulmonary Pathology & ARDS', ar: 'أمراض الرئة وARDS' } },
    { id: 'gi',          icon: '🍽️', label: { en: 'Nutrition, Ulcer & Open Abdomen', ar: 'التغذية والقرحة والبطن المفتوح' } },
    { id: 'hepatic',     icon: '🟤', label: { en: 'Hepatic System', ar: 'الجهاز الكبدي' } },
    { id: 'renal',       icon: '💧', label: { en: 'Renal, Acid–Base & RRT', ar: 'الكلية والحمض–القلوي والديال' } },
    { id: 'heme',        icon: '🧬', label: { en: 'Hematologic', ar: 'الجهاز الدموي' } },
    { id: 'endocrine',   icon: '⚙️', label: { en: 'Endocrine', ar: 'الجهاز الصمّاوي' } },
    { id: 'id',          icon: '🦠', label: { en: 'Infections & Sepsis', ar: 'الأخماج والإنتان' } },
    { id: 'palliative',  icon: '🕊️', label: { en: 'Palliative & End of Life', ar: 'الملطّفة ونهاية الحياة' } },
    { id: 'quiz',        icon: '📝', label: { en: 'Question Bank', ar: 'بنك الأسئلة' } }
  ],

  keypoints: {
    center: { en: 'Surgical Critical Care (full)', ar: 'العناية المشدّدة (كامل)' },
    branches: [
      { icon: '🧠', title: { en: 'Pain/sedation/delirium', ar: 'الألم/التركين/الهذيان' }, items: [
        { en: 'Analgesia-first; light sedation to RASS; NON-benzo sedatives preferred (propofol, dexmedetomidine)', ar: 'التسكين أولاً؛ تركين خفيف وفق RASS؛ مهدّئات غير بنزوديازيبينية مفضّلة (بروبوفول، دكسميديتوميدين)' },
        { en: 'Daily sedation holidays; delirium → CAM-ICU; only nonpharmacologic prevention works', ar: 'إجازات تركين يومية؛ الهذيان → CAM-ICU؛ الوقاية غير الدوائية وحدها تنفع' }
      ]},
      { icon: '🩸', title: { en: 'Shock', ar: 'الصدمة' }, items: [
        { en: '4 classes: distributive, hypovolemic, cardiogenic, obstructive; norepinephrine first-line septic', ar: '4 أصناف: توزيعية، نقص حجم، قلبية، انسدادية؛ نورأدرينالين خط أول إنتاني' },
        { en: 'Neurogenic = warm shock; obstructive needs an intervention (decompress/drain/lyse)', ar: 'العصبية = صدمة دافئة؛ الانسدادية تحتاج تدخّلاً (تفجير/تفريغ/إذابة)' }
      ]},
      { icon: '🫁', title: { en: 'Ventilation & ARDS', ar: 'التهوية وARDS' }, items: [
        { en: 'ARDS (Berlin): bilateral infiltrates, P/F <300 (mild/mod/severe), ≤7 days, not cardiogenic', ar: 'ARDS (برلين): ارتشاحات ثنائية، P/F <300، ≤7 أيام، ليست قلبية' },
        { en: 'Vt 6–8 mL/kg, plateau ≤30; prone (early) reduces mortality; ECMO last resort', ar: 'حجم مدّي 6–8 مل/كغ، هضبة ≤30؛ الانبطاح المبكر يخفض الوفيات؛ ECMO ملاذ أخير' }
      ]},
      { icon: '💧', title: { en: 'Renal & acid–base', ar: 'الكلية والحمض–القلوي' }, items: [
        { en: 'AKI by KDIGO (Cr/UOP); CRRT for the hemodynamically unstable', ar: 'AKI بمعايير KDIGO (كرياتينين/بول)؛ CRRT لغير المستقرّ دموياً' },
        { en: 'AG = Na−Cl−HCO₃ (3–11); MUDPILES; compensation formulas', ar: 'الفجوة = Na−Cl−HCO₃ (3–11)؛ MUDPILES؛ صيغ التعويض' }
      ]},
      { icon: '🦠', title: { en: 'Sepsis & nosocomial', ar: 'الإنتان والإنتانات' }, items: [
        { en: 'Sepsis-3: infection + ΔSOFA ≥2; shock = pressors + lactate >2; abx within 1 h, 30 mL/kg', ar: 'Sepsis-3: عدوى + ΔSOFA ≥2؛ صدمة = رافعات + لاكتات >2؛ صادّات خلال ساعة، 30 مل/كغ' },
        { en: 'VAP/CLABSI/CAUTI/C.diff bundles; line risk: femoral>IJ>subclavian', ar: 'حزم VAP/CLABSI/CAUTI/C.diff؛ خطر الخط: فخذي>وداجي>تحت الترقوة' }
      ]},
      { icon: '🟤', title: { en: 'Hepatic & heme', ar: 'الكبدي والدموي' }, items: [
        { en: 'Portal HTN → ascites/SBP (>250 PMN)/varices/HRS; terlipressin+albumin for HRS-AKI', ar: 'فرط بابي → حبن/SBP (>250 عَدِلة)/دوالٍ/HRS؛ تيرليبريسين+ألبومين لـHRS-AKI' },
        { en: 'Restrictive transfusion Hb 7; HIT = 4Ts, stop heparin, start DTI; VTE prophylaxis', ar: 'نقل مقيّد Hb 7؛ HIT = 4Ts، أوقف الهيبارين، ابدأ DTI؛ وقاية خثار وريدي' }
      ]}
    ]
  },

  sections: [
    /* ===================== 1) المقدمة وتنظيم العناية ===================== */
    {
      id: 'intro',
      title: { en: 'Introduction & Organization of Critical Care', ar: 'المقدمة وتنظيم العناية المشدّدة' },
      intro: { en: 'Source: Sabiston 22e, Ch.46 — Introduction.', ar: 'المصدر: Sabiston ط22، فصل 46 — المقدمة.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Critical care offers a <strong>systems-based algorithm for organ support</strong> during critical illness. Surgical critical care layers onto this a specific understanding of surgical pathology and its unique elements, allowing <strong>earlier recognition and intervention</strong> in the critically ill or injured surgical patient. Surgical disease is further specialized into distinct populations — <strong>trauma, cardiac, neurologic, and "general" surgical</strong> — each with its own training pathways. Because care is best delivered system by system, this chapter is organized by organ system, with cross-system interplay noted where relevant.`,
            ar: `تقدّم العناية المشدّدة <strong>خوارزمية قائمة على الأجهزة لدعم الأعضاء</strong> أثناء المرض الحرج. وتضيف العناية الجراحية المشدّدة فهماً نوعياً للأمراض الجراحية وعناصرها الفريدة، مُتيحةً <strong>تعرّفاً وتدخّلاً أبكر</strong> لدى المريض الجراحي الحرج أو المصاب. وتتفرّع الأمراض الجراحية إلى فئات متمايزة — <strong>الرضّ، القلبي، العصبي، و«العام» الجراحي</strong> — لكلٍّ مساراته التدريبية. ولأنّ الرعاية تُقدَّم على نحو أفضل جهازاً جهازاً، نُظّم هذا الفصل حسب جهاز العضو، مع الإشارة إلى التداخل بين الأجهزة عند الاقتضاء.`
          }
        },
        {
          type: 'info-box', variant: 'success', hy: '★ الفريق متعدّد التخصّصات',
          html: {
            en: `A systems-based approach is most effective with a <strong>multidisciplinary team</strong>, each member supplying critical and complementary expertise. This team commonly includes (but is not limited to): <strong>pharmacy, respiratory therapy, nutritional support, advanced-practice nursing, social work, and case management</strong>. Although surgical intensivists have broad expertise, involving deeper-knowledge specialists is encouraged — frequent consultants include <strong>infectious diseases, nephrology, and palliative care</strong>.`,
            ar: `النهج القائم على الأجهزة أكثر فاعلية مع <strong>فريق متعدّد التخصّصات</strong>، يُسهم كل عضو فيه بخبرة جوهرية ومكمّلة. ويشمل هذا الفريق عادةً (لا حصراً): <strong>الصيدلة، المعالجة التنفّسية، الدعم التغذوي، التمريض المتقدّم، الخدمة الاجتماعية، وإدارة الحالة</strong>. ومع أنّ اختصاصيي العناية الجراحية ذوو خبرة واسعة، يُشجَّع إشراك اختصاصيين أعمق معرفةً — ومن أكثر المستشارين تكراراً: <strong>الأمراض الخمجية، أمراض الكلى، والرعاية الملطّفة</strong>.`
          }
        }
      ]
    },

    /* ===================== 2) العصبي: الألم والتركين والهذيان ===================== */
    {
      id: 'neuro',
      title: { en: 'Neurologic System — Pain, Sedation & Delirium', ar: 'الجهاز العصبي — الألم والتركين والهذيان' },
      intro: { en: 'Source: Sabiston 22e, Ch.46 — Neurologic System (Pain, Opioids/Nonopioids, Agitation, Delirium).', ar: 'المصدر: Sabiston ط22، فصل 46 — الجهاز العصبي (الألم، الأفيونيات/غير الأفيونية، الهياج، الهذيان).' },
      blocks: [
        {
          type: 'card', hy: '★ الألم وتقييمه',
          title: { en: 'Pain & its assessment', ar: 'الألم وتقييمه' },
          blocks: [
            { type: 'paragraph', html: {
              en: `The IASP redefined pain as "an unpleasant sensory and emotional experience associated with actual or potential tissue damage." ICU patients have many pain sources — obvious (procedures, endotracheal tubes, dressing changes) and overlooked (suctioning, turning, immobility itself). Proinflammatory cytokines (<strong>IL-1, IL-6</strong>) released after tissue injury sensitize the peripheral and central nervous systems, producing <strong>hyperalgesia/hypernociception</strong>. Up to <strong>50%</strong> of ICU patients report their pain was inadequately treated.`,
              ar: `أعادت الـIASP تعريف الألم بأنّه «تجربة حسّية وانفعالية مزعجة مرتبطة بأذية نسيجية فعلية أو محتملة». ولدى مرضى العناية مصادر ألم عديدة — ظاهرة (الإجراءات، الأنابيب الرغامية، تبديل الضمادات) ومُغفَلة (الشفط، التقليب، وعدم الحركة نفسه). والسيتوكينات الالتهابية (<strong>IL-1، IL-6</strong>) المُحرَّرة بعد الأذية تُحسّس الجهازين العصبيين المحيطي والمركزي، مُنتِجةً <strong>فرط ألم/فرط تحسّس للألم</strong>. وحتى <strong>50%</strong> من مرضى العناية يُفيدون بأنّ ألمهم عُولِج بشكل غير كافٍ.` }},
            { type: 'paragraph', html: {
              en: `Untreated pain harms: catecholamine surge → vasoconstriction + ↑myocardial O₂ demand; catabolic state worsens glycemic control; poor coughing/deep breathing → pneumonia & respiratory failure; and long-term anxiety, sleeplessness, and PTSD. Barriers: provider knowledge gaps and the misconception that <strong>sedation equals analgesia</strong>; patient inability to report pain and fear of seeming drug-seeking.`,
              ar: `الألم غير المُعالَج ضارّ: اندفاع كاتيكولامينات → تضيّق وعائي + ↑طلب الأكسجين القلبي؛ حالة هدمية تُسيء ضبط السكّر؛ سعال/تنفّس عميق رديء → ذات رئة وقصور تنفّسي؛ وعلى المدى البعيد قلق وأرق واضطراب كرب تالٍ للرض. والعوائق: ثغرات معرفية لدى المقدّمين والاعتقاد الخاطئ أنّ <strong>التركين يساوي التسكين</strong>؛ وعجز المريض عن التبليغ وخوفه من أن يُرى طالب مخدّرات.` }},
            { type: 'table', hy: '★ مقاييس الألم',
              caption: { en: 'Pain scales (verbal vs nonverbal)', ar: 'مقاييس الألم (لفظية مقابل غير لفظية)' },
              headers: [ { en: 'Setting', ar: 'الحالة' }, { en: 'Scales', ar: 'المقاييس' } ],
              rows: [
                [ { en: 'Patient can verbalize', ar: 'المريض يستطيع التعبير لفظياً' }, { en: 'Numerical Rating Scale (NRS 0–10/0–100) · Verbal Rating Scale (VRS: mild/moderate/severe) — comparable for acute pain', ar: 'مقياس التقدير العددي (NRS 0–10/0–100) · مقياس التقدير اللفظي (VRS: خفيف/متوسّط/شديد) — متكافئان في الألم الحاد' } ],
                [ { en: 'Cannot verbalize', ar: 'لا يستطيع التعبير لفظياً' }, { en: 'Wong-Baker FACES · Behavioral Pain Scale (BPS) · Critical-Care Pain Observation Tool (CPOT) — score ventilator compliance, limb movement/tension, facial expression', ar: 'وجوه Wong-Baker · مقياس الألم السلوكي (BPS) · أداة مراقبة ألم العناية (CPOT) — تُقيّم توافق المنفسة، حركة/توتّر الطرف، تعبير الوجه' } ]
              ]
            },
            { type: 'info-box', html: {
              en: `Vital signs help: <strong>tachycardia, hypertension, tachypnea</strong> are often the most obvious signs of uncontrolled pain. Behavioral scores are limited in dementia, cultural differences, or confounders; <strong>self-reported scales are preferred</strong> over behavioral scores head-to-head.`,
              ar: `العلامات الحيوية مُعينة: <strong>تسرّع القلب، ارتفاع الضغط، تسرّع التنفّس</strong> غالباً أوضح علامات الألم غير المضبوط. والمقاييس السلوكية محدودة في الخرف والفوارق الثقافية والمُربِكات؛ و<strong>المقاييس ذاتية التبليغ مفضّلة</strong> على السلوكية عند المقارنة المباشرة.` }}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ الأفيونيات',
          title: { en: 'Opioids', ar: 'الأفيونيات (Opioids)' },
          blocks: [
            { type: 'paragraph', html: {
              en: `"Narcotic" = a drug class producing sensory depression. Opioids act on three main receptors: <strong>MOP (μ), DOP (δ), KOP (κ)</strong> (up to 17 classes discovered). <strong>MOP agonism</strong> → analgesia + respiratory depression (midbrain activation of descending inhibitory neurons reduces nociceptive transmission to the thalamus). <strong>DOP</strong> → spinal analgesia + reduced gastric motility. <strong>KOP</strong> → diuresis + dysphoria. Class side effects: depressed consciousness/euphoria (addictive), respiratory depression, histamine release (pruritus, ↓SVR → hypotension), and GI dysmotility (constipation, nausea, vomiting).`,
              ar: `«المخدّر» = صنف دوائي يُحدِث إخماداً حسّياً. وتعمل الأفيونيات على ثلاثة مستقبلات رئيسية: <strong>MOP (μ)، DOP (δ)، KOP (κ)</strong> (اكتُشِف حتى 17 صنفاً). <strong>ناهضية MOP</strong> → تسكين + إخماد تنفّسي (تنشيط الدماغ المتوسط للعصبونات المثبّطة النازلة يقلّل نقل الألم للمهاد). <strong>DOP</strong> → تسكين شوكي + ↓حركية معدية. <strong>KOP</strong> → إدرار + خلل المزاج. وآثار الصنف الجانبية: إخماد وعي/نشوة (مُسبّبة للإدمان)، إخماد تنفّسي، تحرّر هيستامين (حكّة، ↓SVR → هبوط ضغط)، وخلل حركية هضمية (إمساك، غثيان، إقياء).` }},
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Morphine</strong> = the reference opioid; oral/IV/transdermal/sublingual. Low lipid solubility → slow BBB penetration → slow onset; half of oral dose lost to first-pass metabolism.', ar: '<strong>المورفين</strong> = الأفيوني المرجعي؛ فموي/وريدي/عبر الجلد/تحت اللسان. ذوبانية شحمية منخفضة → نفوذ بطيء عبر الحاجز الدماغي → بدء بطيء؛ ونصف الجرعة الفموية يُفقَد بالاستقلاب الأول.' },
              { en: '<strong>Fentanyl & remifentanil</strong> = 600× more lipid-soluble than morphine → rapid onset, lower hypotension risk (no histamine release). Remifentanil is rapidly metabolized (vs fentanyl, which is stored in fat) → drug of choice in the OR.', ar: '<strong>الفنتانيل والريميفنتانيل</strong> = أذوب شحمياً 600× من المورفين → بدء سريع، خطر هبوط أقل (بلا تحرّر هيستامين). والريميفنتانيل يُستقلَب بسرعة (بخلاف الفنتانيل الذي يُختزَن في الشحم) → دواء الخيار في غرفة العمليات.' },
              { en: '<strong>Tramadol</strong> = MOP agonist + serotonin-norepinephrine reuptake inhibitor (uniquely dual action).', ar: '<strong>الترامادول</strong> = ناهض MOP + مثبّط استرداد السيروتونين والنورأدرينالين (فعل مزدوج فريد).' },
              { en: 'Chronic opioid use → tolerance (higher dose needed) AND <strong>opioid-induced hyperalgesia</strong> (altered intracellular signaling, glial TLR4-mediated neuronal sensitization).', ar: 'الاستخدام المزمن → تحمّل (جرعة أعلى لازمة) و<strong>فرط ألم مُحدَث بالأفيونيات</strong> (تبدّل الإشارة داخل الخلية، تحسّس عصبوني عبر TLR4 الدبقي).' }
            ]},
            { type: 'table', hy: '★★ مكافئات المورفين والحرائك الدوائية (الجدول 46.1)',
              caption: { en: 'Opioid equivalence & pharmacokinetics — relative to ORAL morphine = 1 (Table 46.1)', ar: 'مكافئات الأفيونيات وحرائكها الدوائية — نسبةً إلى المورفين الفموي = 1 (الجدول 46.1)' },
              headers: [ { en: 'Opioid', ar: 'الأفيوني' }, { en: 'Equianalgesic factor (× oral morphine)', ar: 'معامل التكافؤ التسكيني (× المورفين الفموي)' }, { en: 'Onset (min)', ar: 'البدء (دقيقة)' }, { en: 'Peak effect (h)', ar: 'ذروة الأثر (سا)' }, { en: 'Half-life (h)', ar: 'نصف العمر (سا)' } ],
              rows: [
                [ { en: 'Oral morphine (reference)', ar: 'المورفين الفموي (المرجع)' }, { en: '1', ar: '1' }, { en: '20–30', ar: '20–30' }, { en: '1–1.5', ar: '1–1.5' }, { en: '2–4', ar: '2–4' } ],
                [ { en: 'IV morphine', ar: 'المورفين الوريدي' }, { en: '0.3 (≈3× more potent than oral)', ar: '0.3 (أقوى ~3× من الفموي)' }, { en: '5–10', ar: '5–10' }, { en: '1–1.5', ar: '1–1.5' }, { en: '1.5–3', ar: '1.5–3' } ],
                [ { en: 'Codeine (oral)', ar: 'الكوديين (فموي)' }, { en: '7 (much weaker → larger dose)', ar: '7 (أضعف بكثير → جرعة أكبر)' }, { en: '30–60', ar: '30–60' }, { en: '1–1.5', ar: '1–1.5' }, { en: '3', ar: '3' } ],
                [ { en: 'IV fentanyl', ar: 'الفنتانيل الوريدي' }, { en: '0.003 (≈100× IV morphine; most potent here)', ar: '0.003 (~100× المورفين الوريدي؛ الأقوى هنا)' }, { en: '0.08–0.25 (~1 min)', ar: '0.08–0.25 (~دقيقة)' }, { en: '~0.1 (≈5–7 min)', ar: '~0.1 (~5–7 دقائق)' }, { en: '0.5–1', ar: '0.5–1' } ],
                [ { en: 'Oral hydromorphone', ar: 'الهيدرومورفون الفموي' }, { en: '0.2 (≈5× oral morphine)', ar: '0.2 (~5× المورفين الفموي)' }, { en: '15–30', ar: '15–30' }, { en: '0.5–1', ar: '0.5–1' }, { en: '2–3', ar: '2–3' } ],
                [ { en: 'Oxycodone (oral)', ar: 'الأوكسيكودون (فموي)' }, { en: '0.5 (≈2× oral morphine)', ar: '0.5 (~2× المورفين الفموي)' }, { en: '30–60', ar: '30–60' }, { en: '1–1.5', ar: '1–1.5' }, { en: '3', ar: '3' } ],
                [ { en: 'Tramadol', ar: 'الترامادول' }, { en: '0.67 (weak; dual MOP + SNRI action)', ar: '0.67 (ضعيف؛ فعل مزدوج MOP + SNRI)' }, { en: '10–15 (onset; source fragment ambiguous — also lists 60)', ar: '10–15 (البدء؛ شذرة المصدر غامضة — تذكر 60 أيضاً)' }, { en: '2–3', ar: '2–3' }, { en: '6', ar: '6' } ]
              ]
            },
            { type: 'info-box', html: {
              en: `<strong>Reading the table:</strong> a <em>smaller</em> equianalgesic factor means a <em>more potent</em> drug (less is needed to equal oral morphine) — IV fentanyl (0.003) is the most potent and fastest-onset agent listed, whereas codeine (7) is the weakest. Use such conversions when rotating opioids or transitioning IV→oral, then reduce by ~25–50% for incomplete cross-tolerance.`,
              ar: `<strong>قراءة الجدول:</strong> المعامل <em>الأصغر</em> يعني دواءً <em>أقوى</em> (يلزم أقلّ لمعادلة المورفين الفموي) — فالفنتانيل الوريدي (0.003) الأقوى والأسرع بدءاً، بينما الكوديين (7) الأضعف. استخدم هذه التحويلات عند تدوير الأفيونيات أو الانتقال من الوريدي للفموي، ثم اخفض ~25–50% لعدم اكتمال التحمّل المتصالب.` }},
            { type: 'info-box', html: {
              en: `<strong>Three timing variables, not two:</strong> the source table tracks <em>onset</em>, <em>peak effect</em>, and <em>half-life</em> as separate data — peak-effect timing is a distinct, examinable number that tells you when to reassess a dose before redosing (oral and IV morphine, codeine, and oxycodone all peak around <strong>1–1.5 h</strong>, while IV fentanyl peaks within minutes). A short half-life with a delayed peak (or vice versa) changes how you titrate. One caveat: the tramadol row in the source fragment is scrambled (onset tokens of both "10–15" and "60" min appear); the faster <strong>10–15 min</strong> onset is the more plausible intended value, so treat the tramadol timing figures as approximate.`,
              ar: `<strong>ثلاثة متغيّرات زمنية لا اثنان:</strong> يتتبّع جدول المصدر <em>البدء</em> و<em>ذروة الأثر</em> و<em>نصف العمر</em> كبياناتٍ منفصلة — وتوقيت ذروة الأثر رقمٌ مستقلّ قابل للامتحان يُخبرك متى تُعيد تقييم الجرعة قبل تكرارها (المورفين الفموي والوريدي والكوديين والأوكسيكودون تبلغ ذروتها قرابة <strong>1–1.5 سا</strong>، بينما الفنتانيل الوريدي يبلغ ذروته خلال دقائق). ونصف عمر قصير مع ذروة متأخّرة (أو العكس) يغيّر طريقة المعايرة. وملاحظة: صفّ الترامادول في شذرة المصدر مُشوَّش (تظهر قيم بدء «10–15» و«60» دقيقة معاً)؛ والبدء الأسرع <strong>10–15 دقيقة</strong> هو القيمة المقصودة الأرجح، فعامِل أرقام توقيت الترامادول كتقريبية.` }},
            { type: 'info-box', variant: 'warning', html: {
              en: `<strong>Maintenance therapy:</strong> patients on methadone (synthetic agonist; curbs withdrawal/cravings) — start home dose ASAP, add analgesia for acute pain, change methadone dose only with an addiction specialist. Buprenorphine (potent partial MOP agonist; combined with naloxone = Suboxone) — continue standard dose (without naloxone) plus analgesics; despite theoretical competition, opioid requirements are similar with methadone or buprenorphine maintenance. <strong>Naloxone</strong> = nonselective antagonist (highest MOP affinity); IV/intranasal effect within 2 min; repeat doses needed (shorter half-life than many opioids).`,
              ar: `<strong>العلاج الصياني:</strong> مرضى الميثادون (ناهض صنعي؛ يكبح الانسحاب/الاشتهاء) — ابدأ الجرعة المنزلية بأسرع ما يمكن، أضِف تسكيناً للألم الحاد، ولا تُغيّر جرعة الميثادون إلّا مع اختصاصي إدمان. والبوبرينورفين (ناهض جزئي قوي لـMOP؛ مع نالوكسون = Suboxone) — أكمِل الجرعة المعيارية (بلا نالوكسون) مع مسكّنات؛ ورغم التنافس النظري، احتياجات الأفيونيات متشابهة مع صيانة الميثادون أو البوبرينورفين. <strong>النالوكسون</strong> = ضادّ غير انتقائي (أعلى ألفة لـMOP)؛ تأثير وريدي/أنفي خلال دقيقتين؛ وتلزم جرعات مكرّرة (عمر نصفي أقصر من كثير من الأفيونيات).` }}
          ]
        },
        {
          type: 'card', hy: '★ غير الأفيونية (متعدّدة الأنماط)',
          title: { en: 'Nonopioids — multimodal analgesia', ar: 'غير الأفيونية — التسكين متعدّد الأنماط' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>NSAIDs (ibuprofen, ketorolac):</strong> inhibit cyclooxygenase → ↓prostaglandins (inflammation) & thromboxanes (clotting). Ketorolac cuts opioid use up to <strong>50%</strong>; limit to ≤5 days (bleeding, kidney injury); reduce dose in elderly/low BMI.', ar: '<strong>مضادات الالتهاب اللاستيرويدية (إيبوبروفين، كيتورولاك):</strong> تثبّط الأكسجيناز الحلقي → ↓بروستاغلاندينات (التهاب) وثرومبوكسانات (تخثّر). والكيتورولاك يقلّل استخدام الأفيونيات حتى <strong>50%</strong>؛ يُحدَّد بـ≤5 أيام (نزف، أذية كلوية)؛ وتُخفَّض الجرعة لدى المسنّين/منخفضي BMI.' },
              { en: '<strong>Acetaminophen:</strong> inhibits cyclooxygenase without anti-inflammatory effect + central actions; excellent multimodal adjunct. Caution in liver disease / combination products (overdose → severe hepatic failure).', ar: '<strong>الباراسيتامول:</strong> يثبّط الأكسجيناز الحلقي دون أثر مضاد التهاب + أفعال مركزية؛ مُعِين ممتاز متعدّد الأنماط. حذرٌ في داء الكبد/المستحضرات المركّبة (فرط الجرعة → قصور كبدي شديد).' },
              { en: '<strong>Regional blocks / epidural:</strong> long-acting local anesthetic reduces opioids in the first 24–72 h; wears off with the anesthetic half-life; an epidural catheter gives continuous local ± opioid infusion.', ar: '<strong>الحصارات الناحية / فوق الجافية:</strong> مخدّر موضعي طويل الأمد يقلّل الأفيونيات في أول 24–72 سا؛ يزول مع العمر النصفي للمخدّر؛ وقثطار فوق الجافية يعطي تسريباً موضعياً مستمراً ± أفيوني.' },
              { en: '<strong>Neuropathic pain — gabapentin & pregabalin:</strong> bind a subunit of voltage-dependent Ca²⁺ channels (inhibitors); pregabalin is ≥2× more potent an analgesic than gabapentin.', ar: '<strong>الألم العصبي — غابابنتين وبريغابالين:</strong> يرتبطان بوحيدة من قنوات الكالسيوم المعتمدة على الجهد (مثبّطان)؛ والبريغابالين مسكّن أقوى بمرّتين على الأقل من الغابابنتين.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★★ الهياج والتركين',
          title: { en: 'Agitation & sedation', ar: 'الهياج والتركين' },
          blocks: [
            { type: 'paragraph', html: {
              en: `Agitation = a psychomotor disturbance with ↑motor and psychological activity, often anxiety-driven. Assess consciousness with the <strong>Glasgow Coma Scale (GCS, 3–15: eye, verbal, motor)</strong> globally, but in the ICU the most-used tool for sedation/agitation level is the <strong>Richmond Agitation-Sedation Scale (RASS)</strong> (validated, reliable). <strong>First steps are nonpharmacologic:</strong> reassurance, comfort, adequate analgesia, family visitation, sleep. Restraints only if harming self/others, reassessed daily (physical/psychological harm).`,
              ar: `الهياج = اضطراب نفسي-حركي مع ↑نشاط حركي ونفسي، غالباً مدفوع بالقلق. قيّم الوعي بـ<strong>مقياس غلاسكو للسبات (GCS، 3–15: عيني، لفظي، حركي)</strong> إجمالاً، لكن في العناية أكثر أداة استخداماً لمستوى التركين/الهياج هي <strong>مقياس ريتشموند للهياج–التركين (RASS)</strong> (مُتحقَّق، موثوق). و<strong>الخطوات الأولى غير دوائية:</strong> طمأنة، راحة، تسكين كافٍ، زيارة العائلة، نوم. والقيود فقط إن آذى نفسه/غيره، تُعاد مراجعتها يومياً (أذى جسدي/نفسي).` }},
            { type: 'table', hy: '★ مهدّئات العناية',
              caption: { en: 'ICU sedatives', ar: 'مهدّئات العناية' },
              headers: [ { en: 'Agent', ar: 'العامل' }, { en: 'Mechanism & notes', ar: 'الآلية والملاحظات' } ],
              rows: [
                [ { en: 'Benzodiazepines (midazolam, lorazepam, diazepam)', ar: 'بنزوديازيبينات (ميدازولام، لورازيبام، ديازيبام)' }, { en: 'Enhance GABA-A → sedation/anxiolysis/muscle relaxation. Midazolam = short-acting (high lipid solubility, rapid tissue uptake → limit infusions). PROMOTE delirium (esp. elderly). Guidelines favor NON-benzodiazepines (↓ventilation duration & ICU stay).', ar: 'تُعزّز GABA-A → تركين/مزيل قلق/إرخاء عضلي. الميدازولام = قصير المفعول (ذوبانية شحمية عالية، التقاط نسيجي سريع → حُدّ التسريب). تُعزّز الهذيان (خاصة المسنّين). والإرشادات تُفضّل غير البنزوديازيبينية (↓مدة التهوية والإقامة).' } ],
                [ { en: 'Propofol', ar: 'بروبوفول' }, { en: 'Potentiates (high dose: agonizes) GABA-A; NO analgesia; awakening ~15 min after stopping. Adverse: respiratory depression (monitored/ventilated only), vasodilation→hypotension, green urine (phenol), hypertriglyceridemia (lipid emulsion), and PRIS.', ar: 'يُعزّز (بجرعة عالية: يُناهض) GABA-A؛ بلا تسكين؛ الاستيقاظ ~15 دقيقة بعد الإيقاف. الضارّ: إخماد تنفّسي (للمراقَب/المُهوّى فقط)، توسّع وعائي→هبوط، بول أخضر (من مستقلَبات الفينول)، فرط ثلاثي غليسيريد (مستحلب شحمي)، وPRIS.' } ],
                [ { en: 'Dexmedetomidine', ar: 'دكسميديتوميدين' }, { en: 'α2-agonist → "cooperative sedation" (arousable, sleep/wake-like); sedative+amnestic+some analgesia; NO respiratory depression (use in non-intubated). Noninferior to midazolam/propofol with shorter ventilation. Dose-dependent hypotension & bradycardia.', ar: 'ناهض α2 → «تركين تعاوني» (قابل للإيقاظ، شبيه نوم/يقظة)؛ مهدّئ+مُنسٍّ+بعض التسكين؛ بلا إخماد تنفّسي (يُستخدَم لغير المنبَّب). غير أدنى من ميدازولام/بروبوفول مع تهوية أقصر. هبوط وبطء قلب معتمدان على الجرعة.' } ],
                [ { en: 'Clonidine', ar: 'كلونيدين' }, { en: 'Oral/transdermal α2-agonist; used to wean off benzodiazepines or dexmedetomidine.', ar: 'ناهض α2 فموي/عبر الجلد؛ يُستخدَم لفطام البنزوديازيبينات أو الدكسميديتوميدين.' } ]
              ]
            },
            { type: 'info-box', variant: 'danger', hy: '★ متلازمة تسريب البروبوفول (PRIS)',
              html: {
                en: `<strong>Propofol-related infusion syndrome (PRIS):</strong> risk factors are high dose <strong>(>4 mg/kg/h)</strong> over long duration <strong>(>48 h)</strong>. Features: <strong>lactic acidosis, rhabdomyolysis, acute renal failure, heart failure</strong> — mortality up to <strong>50%</strong>. Treatment: supportive care + stop propofol.`,
                ar: `<strong>متلازمة تسريب البروبوفول (PRIS):</strong> عوامل الخطر جرعة عالية <strong>(>4 ملغ/كغ/سا)</strong> لمدة طويلة <strong>(>48 سا)</strong>. الملامح: <strong>حُماض لبني، انحلال ربيدات، قصور كلوي حاد، قصور قلب</strong> — وفيات حتى <strong>50%</strong>. العلاج: رعاية داعمة + إيقاف البروبوفول.` }},
            { type: 'info-box', variant: 'success', html: {
              en: `<strong>Daily sedation holidays</strong> (interrupting sedative infusions until the patient is awake) reduce ventilation duration and ICU length of stay, and are now <strong>standard of care</strong> for mechanically ventilated ICU patients.`,
              ar: `<strong>إجازات التركين اليومية</strong> (إيقاف تسريب المهدّئات حتى يستيقظ المريض) تقلّل مدة التهوية والإقامة في العناية، وهي الآن <strong>معيار الرعاية</strong> للمرضى المُهوّين آلياً.` }}
          ]
        },
        {
          type: 'card', hy: '★★ الهذيان (Delirium)',
          title: { en: 'Delirium', ar: 'الهذيان' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Disturbance in attention with impaired cognition developing over a short period. Up to <strong>80%</strong> of mechanically ventilated patients develop it.', ar: 'اضطراب في الانتباه مع خلل إدراكي يتطوّر خلال مدة قصيرة. وحتى <strong>80%</strong> من المُهوّين آلياً يُصابون به.' },
              { en: 'Subtypes: <strong>hyperactive</strong> (restless, combative), <strong>hypoactive</strong> (lethargy, apathy — easily missed), <strong>mixed</strong> (fluctuating). Associated with longer stay and higher mortality.', ar: 'أنماطه: <strong>مفرط النشاط</strong> (تململ، عدوانية)، <strong>ناقص النشاط</strong> (خمول، لامبالاة — يُغفَل بسهولة)، <strong>مختلط</strong> (متذبذب). ويرتبط بإقامة أطول ووفيات أعلى.' },
              { en: 'Screen with the <strong>Confusion Assessment Method for the ICU (CAM-ICU)</strong> — reliable, validated, rapid.', ar: 'يُفحَص بـ<strong>طريقة تقييم التشوّش للعناية (CAM-ICU)</strong> — موثوقة، مُتحقَّقة، سريعة.' },
              { en: '<strong>No drug reliably prevents delirium.</strong> Antipsychotics (prophylactic or therapeutic) failed to cut delirium or ICU mortality in RCTs; a 2018 Cochrane review found no effect on severity/mortality. Dexmedetomidine vs placebo decreased delirium incidence without other outcome differences.', ar: '<strong>لا دواء يمنع الهذيان موثوقاً.</strong> مضادات الذهان (وقائية أو علاجية) أخفقت في تقليل الهذيان أو وفيات العناية في التجارب؛ ومراجعة Cochrane 2018 لم تجد أثراً على الشدّة/الوفيات. والدكسميديتوميدين مقابل الغُفل خفض حدوث الهذيان دون فروق نتائج أخرى.' },
              { en: 'Only proven prevention = <strong>nonpharmacologic</strong>: establish a sleep/wake cycle and frequent reorientation. Management combines treating the cause, pain control, sedation holidays, reorientation; antipsychotics often used for hyperactive delirium.', ar: 'الوقاية المُثبَتة الوحيدة = <strong>غير دوائية</strong>: ترسيخ دورة نوم/يقظة وإعادة توجيه متكرّرة. والتدبير يجمع معالجة السبب، ضبط الألم، إجازات التركين، إعادة التوجيه؛ ومضادات الذهان تُستخدَم غالباً للهذيان مفرط النشاط.' },
              { en: '<strong>Haloperidol</strong> (first-generation/typical) blocks CNS dopamine receptors; adverse: extrapyramidal reactions (rigidity, spasmodic movements) and neuroleptic malignant syndrome (severe rigidity + rhabdomyolysis). <strong>Atypicals</strong> use the same dopamine mechanism but cause fewer extrapyramidal symptoms.', ar: '<strong>الهالوبيريدول</strong> (جيل أول/نمطي) يحصر مستقبلات الدوبامين المركزية؛ الضارّ: تفاعلات خارج هرمية (تيبّس، حركات تشنّجية) والمتلازمة الخبيثة للصادّات العصبية (تيبّس شديد + انحلال ربيدات). و<strong>اللانمطية</strong> بالآلية الدوبامينية نفسها لكن أعراض خارج هرمية أقل.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 3) القلبي: الفيزيولوجيا واللانظميات ===================== */
    {
      id: 'cardiac',
      title: { en: 'Cardiovascular — Physiology & Arrhythmias', ar: 'القلبي الوعائي — الفيزيولوجيا واللانظميات' },
      intro: { en: 'Source: Sabiston 22e, Ch.46 — Cardiovascular System (Physiology, Arrhythmias).', ar: 'المصدر: Sabiston ط22، فصل 46 — الجهاز القلبي الوعائي (الفيزيولوجيا، اللانظميات).' },
      blocks: [
        {
          type: 'info-box', variant: 'info', hy: '★ كيف نُصنّف الخلل القلبي الوعائي',
          html: {
            en: `Because the cardiovascular system perfuses every organ, its dysfunction is usefully split into <strong>three problem areas: cardiac arrhythmias, cardiogenic shock, and myocardial ischemia</strong>. These arise from primary cardiac disease (heart failure, MI) but just as often from <strong>extracardiac</strong> processes — e.g., a pulmonary embolism overloading and failing the right heart, hyperthyroidism precipitating arrhythmias, and a raised metabolic demand outstripping coronary supply to cause ischemia.`,
            ar: `لأنّ الجهاز القلبي الوعائي يُروّي كل عضو، يُفيد تقسيم خلله إلى <strong>ثلاثة مجالات: اللانظميات القلبية، والصدمة القلبية، وإقفار العضلة القلبية</strong>. وتنشأ من داء قلبي أوّلي (قصور القلب، الاحتشاء) لكن بكثرة مماثلة من عمليات <strong>خارج قلبية</strong> — مثل صمّة رئوية تُحمّل القلب الأيمن وتُفشِله، فرط درق يُطلِق لانظميات، وارتفاع الطلب الاستقلابي يتجاوز الإمداد الإكليلي فيُحدِث إقفاراً.`
          }
        },
        {
          type: 'card', hy: '★★ فيزيولوجيا القلب وإيصال الأكسجين',
          title: { en: 'Cardiac physiology & oxygen delivery', ar: 'فيزيولوجيا القلب وإيصال الأكسجين' },
          blocks: [
            { type: 'paragraph', html: {
              en: `The heart is a <strong>two-pump circuit in sequence</strong>: all right-ventricular output to the pulmonary circulation must then be pumped by the left ventricle to the systemic circulation. Pulmonary pressures/resistance are far lower than systemic. Goal = supply oxygenated blood to tissues, quantified by <strong>oxygen delivery (DO₂)</strong>:`,
              ar: `القلب <strong>دارة مضختين بالتسلسل</strong>: كل نتاج البطين الأيمن إلى الدوران الرئوي يجب أن يُضَخّ بعدها بالبطين الأيسر إلى الدوران الجهازي. وضغوط/مقاومة الرئة أدنى بكثير من الجهازية. والهدف = إيصال دم مؤكسَج للنسج، يُقدَّر بـ<strong>إيصال الأكسجين (DO₂)</strong>:` }},
            { type: 'paragraph', html: {
              en: `<strong>DO₂ = CO × (Hgb × 1.3 × SaO₂ + 0.003 × PaO₂)</strong>. Note the primacy of <strong>hemoglobin and O₂ saturation</strong> and the trivial contribution of dissolved O₂. <strong>Cardiac output (CO)</strong> = blood flow per unit time (4–6 L/min in an average adult); <strong>cardiac index (CI)</strong> = CO per total body surface area.`,
              ar: `<strong>DO₂ = CO × (Hgb × 1.3 × SaO₂ + 0.003 × PaO₂)</strong>. لاحظ أوّلية <strong>الهيموغلوبين وإشباع الأكسجين</strong> وضآلة إسهام الأكسجين المنحلّ. و<strong>النتاج القلبي (CO)</strong> = الجريان الدموي بوحدة الزمن (4–6 ل/د لبالغ وسطي)؛ و<strong>المشعر القلبي (CI)</strong> = CO على مساحة سطح الجسم الكلية.` }},
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Vascular resistance & Ohm’s law:</strong> Pressure gradient = flow × resistance → (MAP − CVP) = CO × SVR (similarly for the pulmonary circuit). SVR faces the LV; PVR faces the RV.', ar: '<strong>المقاومة الوعائية وقانون أوم:</strong> مدروج الضغط = الجريان × المقاومة → (MAP − CVP) = CO × SVR (وكذلك للدارة الرئوية). الـSVR يواجه البطين الأيسر؛ والـPVR يواجه الأيمن.' },
              { en: 'Lower PVR means a smaller right-heart muscle/pressure; the <strong>right heart cannot maintain CO against large acute rises in PVR</strong> (low reserve) — dangerous in trauma pneumonectomy and acute PE (sudden ↑PVR + low preload → cardiovascular collapse).', ar: 'انخفاض PVR يعني عضلة/ضغطاً أيمن أصغر؛ و<strong>القلب الأيمن لا يحافظ على النتاج أمام ارتفاعات حادة كبيرة في PVR</strong> (احتياطي منخفض) — خطر في استئصال الرئة الرضّي والصمّة الرئوية الحادة (↑PVR مفاجئ + حمل قبلي منخفض → انهيار قلبي وعائي).' },
              { en: 'Myocardium is supplied <strong>mainly during diastole</strong> (systolic subendocardial retrograde flow; aortic leaflets partly cover the coronary ostia in systole). Implication for CPR: failure to allow full chest recoil reduces subendocardial supply.', ar: 'العضلة القلبية تُروى <strong>أساساً في الانبساط</strong> (جريان رجوعي تحت شغافي في الانقباض؛ وريقات الأبهر تغطي فوهتي الإكليليين جزئياً في الانقباض). ولذا في الإنعاش القلبي الرئوي: عدم السماح بارتداد الصدر الكامل يقلّل تروية تحت الشغاف.' },
              { en: 'Pacemakers: <strong>sinoatrial (SA) node</strong> (sympathetic T1–T4 → positive chronotropy; vagal parasympathetic → negative chronotropy). Escape pacemakers in order: atria → AV node → ventricles. As long as the SA node paces above intrinsic escape rates and impulses traverse the AV node, the SA node controls heart rate.', ar: 'النواظم: <strong>العقدة الجيبية الأذينية (SA)</strong> (الودّي T1–T4 → تسارع موجب؛ المبهمي اللاودّي → تسارع سالب). والنواظم الهاربة بالترتيب: الأذينان → العقدة الأذينية البطينية → البطينان. وما دامت الـSA تنظّم فوق المعدّلات الهاربة الذاتية وتعبر النبضات العقدة الأذينية البطينية، تتحكّم الـSA بمعدّل القلب.' }
            ]}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ تسرّعات فوق بطينية',
          title: { en: 'Supraventricular tachycardias', ar: 'التسرّعات فوق البطينية' },
          blocks: [
            { type: 'paragraph', html: {
              en: `<strong>Atrial fibrillation (AF):</strong> postoperative AF is common — <strong>8% of major surgery, 45% of cardiac/thoracic</strong>. Thromboembolism risk after AF following noncardiac surgery resembles nonvalvular AF; if AF persists <strong>>48 h</strong> postop, consider anticoagulation by <strong>CHA₂DS₂-VASc</strong> if bleeding risk is acceptable.`,
              ar: `<strong>الرجفان الأذيني (AF):</strong> AF التالي للجراحة شائع — <strong>8% من الجراحة الكبرى، 45% من القلبية/الصدرية</strong>. وخطر الانصمام الخثاري بعد AF عقب جراحة غير قلبية يشبه AF غير الصمّامي؛ وإن دام AF <strong>>48 سا</strong> بعد العمل، فكّر بتمييع وفق <strong>CHA₂DS₂-VASc</strong> إن كان خطر النزف مقبولاً.` }},
            { type: 'info-box', variant: 'info', html: {
              en: `<strong>Why the >48 h / CHA₂DS₂-VASc rule fills a gap:</strong> the <strong>2016 European Society of Cardiology (ESC)</strong> guidance recommends post-op AF anticoagulation specifically after <strong>cardiac surgery</strong> — it does <em>not</em> extend to other major <strong>non-cardiac</strong> procedures. That silence is exactly why, outside cardiac surgery, the chapter defaults to the duration-plus-stroke-risk approach above (AF persisting >48 h, then CHA₂DS₂-VASc weighed against bleeding risk) rather than a procedure-specific mandate.`,
              ar: `<strong>لماذا تسدّ قاعدة «>48 سا / CHA₂DS₂-VASc» فجوة:</strong> توصي إرشادات <strong>الجمعية الأوروبية لأمراض القلب (ESC) 2016</strong> بتمييع AF التالي للعمل تحديداً بعد <strong>الجراحة القلبية</strong> — ولا تمتدّ <em>إلى</em> سائر الإجراءات الكبرى <strong>غير القلبية</strong>. وهذا الصمت هو بالضبط سبب لجوء الفصل، خارج الجراحة القلبية، إلى نهج «المدّة + خطر السكتة» أعلاه (دوام AF >48 سا، ثم موازنة CHA₂DS₂-VASc مقابل خطر النزف) بدلاً من توصية خاصّة بالإجراء.` }},
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>AF with RVR — unstable</strong> → immediate synchronized electrocardioversion (true for any tachyarrhythmia causing instability). <strong>Stable</strong> → pharmacologic: amiodarone, β-blockers, calcium-channel blockers (CCBs). Amiodarone favored in heart failure (CCBs contraindicated in HF). Metoprolol had the greatest success (rate control without a 2nd agent); diltiazem gave faster rate control but more hypotension than amiodarone. Digoxin alone not recommended acutely (slow onset, lower success).', ar: '<strong>AF مع استجابة بطينية سريعة — غير مستقرّ</strong> → تقويم كهربائي متزامن فوري (يصحّ لأي تسرّع لانظمي مُحدِث عدم استقرار). و<strong>المستقرّ</strong> → دوائي: أميودارون، حاصرات بيتا، حاصرات قنوات الكالسيوم. ويُفضَّل الأميودارون في قصور القلب (حاصرات الكالسيوم مضادّ استطباب في القصور). والميتوبرولول حقّق أعلى نجاح (ضبط معدّل دون عامل ثانٍ)؛ والديلتيازيم أعطى ضبطاً أسرع لكن هبوطاً أكثر من الأميودارون. والديجوكسين وحده غير موصى به حادّاً (بدء بطيء، نجاح أقل).' },
              { en: '<strong>Cautions:</strong> safe cardioversion window may be as short as <strong>12 h</strong> (traditionally 48 h; beyond it → TEE to exclude LA clot or 4 weeks anticoagulation, except acute compromise). Amiodarone is especially prone to chemically cardiovert — use cautiously in longer-duration AF. In an accessory pathway (<strong>WPW</strong>) with pre-excited AF, <strong>CCBs, β-blockers, amiodarone, digoxin are CONTRAINDICATED</strong> (AV-node block → accessory-pathway tachycardia) → use <strong>ibutilide or procainamide</strong>.', ar: '<strong>محاذير:</strong> نافذة التقويم الآمن قد تقصر إلى <strong>12 سا</strong> (تقليدياً 48 سا؛ وبعدها → إيكو عبر المريء لاستبعاد خثرة أذينية أو 4 أسابيع تمييع، عدا الاختلال الحاد). والأميودارون مَيّال خاصةً للتقويم الكيميائي — يُستخدَم بحذر في AF الأطول. وفي مسار شاذّ (<strong>WPW</strong>) مع AF مُفرَط الإثارة، <strong>حاصرات الكالسيوم وبيتا والأميودارون والديجوكسين مضادّ استطباب</strong> (حصر العقدة → تسرّع المسار الشاذّ) → استخدم <strong>إيبوتيليد أو بروكاييناميد</strong>.' },
              { en: '<strong>Multifocal atrial tachycardia (MAT):</strong> most commonly associated with <strong>hypomagnesemia</strong> (also pulmonary insufficiency, hypokalemia, CAD). Empiric IV <strong>magnesium sulfate (6 mg push)</strong> often terminates it; correct hypomagnesemia then hypokalemia, then try β-blockers/CCBs.', ar: '<strong>التسرّع الأذيني متعدّد البؤر (MAT):</strong> يرتبط غالباً بـ<strong>نقص المغنيزيوم</strong> (وأيضاً القصور الرئوي، نقص البوتاسيوم، الداء الإكليلي). وحقن <strong>كبريتات المغنيزيوم الوريدي (6 ملغ)</strong> [هكذا وردت في المصدر؛ الجرعة المعتادة بالغرامات] غالباً يُنهيه؛ صحّح المغنيزيوم ثم البوتاسيوم، ثم جرّب حاصرات بيتا/الكالسيوم.' },
              { en: '<strong>Atrial flutter:</strong> same causes as AF; common after AF treated with amiodarone; unstable rhythm that may degenerate to AF or revert. Management resembles AF, but <strong>electrocardioversion is preferred</strong>. Ibutilide is FDA-approved for flutter conversion (superior to amiodarone/procainamide) but risks torsades (give IV magnesium alongside).', ar: '<strong>الرفرفة الأذينية:</strong> أسباب كأسباب AF؛ شائعة بعد علاج AF بالأميودارون؛ نظم غير مستقرّ قد يتدهور إلى AF أو يعود. والتدبير يشبه AF، لكن <strong>التقويم الكهربائي مفضّل</strong>. والإيبوتيليد مُعتمَد من FDA لتقويم الرفرفة (متفوّق على الأميودارون/البروكاييناميد) لكن يُخاطِر بالتواءات الذرى (أعطِ مغنيزيوم وريدياً معه).' },
              { en: '<strong>AV nodal reentrant tachycardia (AVNRT):</strong> most common other SVT; reentrant circuit. Vagal maneuvers reveal the underlying rhythm; <strong>adenosine, β-blockers, CCBs</strong> terminate it. Distinguish a paroxysmal SVT with block from VT (both can widen QRS): a history of heart disease/surgery favors VT; <strong>adenosine stops SVT but not VT</strong>; VT does not respond to β-blockers/CCBs.', ar: '<strong>تسرّع العقدة الأذينية البطينية العائد (AVNRT):</strong> أشيع التسرّعات فوق البطينية الأخرى؛ دارة عائدة. والمناورات المبهمية تكشف النظم الكامن؛ و<strong>الأدينوزين وحاصرات بيتا والكالسيوم</strong> تُنهيه. وميّز التسرّع فوق البطيني الانتيابي مع حصر عن التسرّع البطيني (كلاهما قد يوسّع QRS): قصة داء/جراحة قلبية تُرجّح البطيني؛ و<strong>الأدينوزين يوقف فوق البطيني لا البطيني</strong>؛ والبطيني لا يستجيب لحاصرات بيتا/الكالسيوم.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ تسرّعات بطينية وبطء القلب',
          title: { en: 'Ventricular tachycardia & bradycardia', ar: 'التسرّع البطيني وبطء القلب' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Monomorphic VT:</strong> rare in the young/no heart disease (usually CAD, one ischemic focus). Stable → lidocaine, amiodarone, procainamide (also adjuncts if defibrillation fails). Procainamide was superior to amiodarone for converting stable VT and treats AF-RVR/SVT/VT — reasonable when the rhythm is uncertain. Even "stable" VT can deteriorate suddenly → monitor closely.', ar: '<strong>التسرّع البطيني وحيد الشكل:</strong> نادر في الشباب/بلا داء قلبي (عادةً داء إكليلي، بؤرة إقفارية واحدة). المستقرّ → ليدوكائين، أميودارون، بروكاييناميد (وأيضاً كمُعينات إن فشل إزالة الرجفان). والبروكاييناميد تفوّق على الأميودارون في تقويم البطيني المستقرّ ويعالج AF-سريع/فوق بطيني/بطيني — معقول حين يكون النظم غير مؤكّد. وحتى البطيني «المستقرّ» قد يتدهور فجأة → راقب عن كثب.' },
              { en: '<strong>Polymorphic VT:</strong> multiple ectopic foci or, more commonly, global dysfunction = <strong>torsades de pointes</strong> (predisposed by prolonged QT). Many drugs prolong QT: antiarrhythmics (procainamide, lidocaine, ibutilide), antipsychotics (haloperidol), antiemetics (ondansetron). Treat with <strong>aggressive magnesium</strong> + unsynchronized cardioversion if unstable.', ar: '<strong>التسرّع البطيني متعدّد الأشكال:</strong> بؤر منتبذة متعدّدة أو، أشيع، خلل وظيفي شامل = <strong>التواءات الذرى</strong> (يُهيّئ لها QT مُطال). وأدوية كثيرة تُطيل QT: مضادات اللانظميات (بروكاييناميد، ليدوكائين، إيبوتيليد)، مضادات الذهان (هالوبيريدول)، مضادات الإقياء (أوندانسيترون). عالِج بـ<strong>مغنيزيوم مكثّف</strong> + تقويم غير متزامن إن كان غير مستقرّ.' },
              { en: '<strong>Bradycardia:</strong> may be physiologic/baseline (e.g., young trauma patients) — no need to treat if no compromise. But acute symptomatic bradycardia may signal severe pathology: spinal cord injury, MI, hypoxia, toxicology, severe sepsis. Acute support: atropine, epinephrine, pacing (temporary except SCI); priority = reverse the cause.', ar: '<strong>بطء القلب:</strong> قد يكون فيزيولوجياً/أساسياً (مثلاً مرضى الرضّ الشباب) — لا داعي للعلاج إن لم يوجد اختلال. لكن البطء العَرَضي الحاد قد يُنذِر بمرض شديد: أذية نخاع شوكي، احتشاء، نقص أكسجة، تسمّم، إنتان شديد. الدعم الحاد: أتروبين، أدرينالين، تنظيم (مؤقّت عدا أذية النخاع)؛ والأولوية = عكس السبب.' },
              { en: '<strong>Sinus bradycardia:</strong> normal in fit young; if from SCI (high cervical) → atropine + vasopressors (consider a chronotropic agent) for neurogenic shock; if from inferior-wall MI (SA-node involvement) → atropine. <strong>From dexmedetomidine</strong> → atropine/epinephrine INEFFECTIVE (α1-antagonist effect) → treat hypotension with vasopressors until the drug wears off ± pacing.', ar: '<strong>بطء جيبي:</strong> طبيعي في الشباب الأصحّاء؛ وإن كان من أذية نخاع (رقبية عالية) → أتروبين + رافعات ضغط (فكّر بعامل مُسارِع) للصدمة العصبية؛ وإن كان من احتشاء جدار سفلي (إصابة العقدة الجيبية) → أتروبين. و<strong>من الدكسميديتوميدين</strong> → الأتروبين/الأدرينالين غير فعّالين (أثر ضادّ α1) → عالِج الهبوط بالرافعات حتى يزول الدواء ± تنظيم.' },
              { en: '<strong>Junctional/ventricular bradycardia</strong> (profound AV-node dysfunction, no atrial activity): temporary pacing if CO falls; <strong>atropine ineffective</strong> (acts on the dysfunctional AV node).', ar: '<strong>بطء عُقدي/بطيني</strong> (خلل عميق في العقدة الأذينية البطينية، بلا فعالية أذينية): تنظيم مؤقّت إن هبط النتاج؛ و<strong>الأتروبين غير فعّال</strong> (يعمل على العقدة المختلّة).' }
            ]},
            { type: 'table', hy: '★ حصارات التوصيل الأذيني البطيني',
              caption: { en: 'AV conduction blocks', ar: 'حصارات التوصيل الأذيني البطيني' },
              headers: [ { en: 'Block', ar: 'الحصار' }, { en: 'ECG & management', ar: 'تخطيط القلب والتدبير' } ],
              rows: [
                [ { en: 'First-degree', ar: 'الدرجة الأولى' }, { en: 'PR >0.2 s (delay only); generally no treatment', ar: 'PR >0.2 ثا (تأخّر فقط)؛ عادةً بلا علاج' } ],
                [ { en: '2nd-degree Mobitz I (Wenckebach)', ar: 'الدرجة الثانية Mobitz I (Wenckebach)' }, { en: 'Progressive PR lengthening until a beat drops, then repeats; pacing per context/stability', ar: 'إطالة PR تدريجية حتى تسقط نبضة، ثم يتكرّر؛ تنظيم حسب السياق/الاستقرار' } ],
                [ { en: '2nd-degree Mobitz II', ar: 'الدرجة الثانية Mobitz II' }, { en: 'Constant PR, intermittently dropped beats; pacing per context/stability', ar: 'PR ثابت، نبضات ساقطة متقطّعة؛ تنظيم حسب السياق/الاستقرار' } ],
                [ { en: 'Third-degree (complete)', ar: 'الدرجة الثالثة (تامّ)' }, { en: 'No atrial–ventricular relationship; often requires pacing', ar: 'لا علاقة أذينية بطينية؛ غالباً يتطلّب تنظيماً' } ]
              ]
            }
          ]
        }
      ]
    },

    /* ===================== 4) الصدمة واحتشاء العضلة القلبية ===================== */
    {
      id: 'shock',
      title: { en: 'Shock & Myocardial Infarction', ar: 'الصدمة واحتشاء العضلة القلبية' },
      intro: { en: 'Source: Sabiston 22e, Ch.46 — Shock (4 classes) & Myocardial Infarction.', ar: 'المصدر: Sabiston ط22، فصل 46 — الصدمة (4 أصناف) واحتشاء العضلة القلبية.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Shock = circulatory failure causing end-organ dysfunction from reduced perfusion, indicated by <strong>rising lactate, altered mental status, falling urine output, and liver-enzyme elevation</strong>. It is classified into four categories: <strong>distributive, hypovolemic, cardiogenic, obstructive</strong>. Mixed forms make diagnosis and management challenging.`,
            ar: `الصدمة = قصور دوراني يُحدِث خللاً عضوياً نهائياً من نقص التروية، يدلّ عليه <strong>ارتفاع اللاكتات، تبدّل الحالة العقلية، هبوط الصبيب البولي، وارتفاع خمائر الكبد</strong>. وتُصنَّف إلى أربع فئات: <strong>توزيعية، نقص حجم، قلبية، انسدادية</strong>. والأشكال المختلطة تجعل التشخيص والتدبير تحدّياً.`
          }
        },
        {
          type: 'card', highlight: true, hy: '★★ الصدمة التوزيعية',
          title: { en: 'Distributive shock', ar: 'الصدمة التوزيعية' },
          blocks: [
            { type: 'paragraph', html: {
              en: `<strong>Neurogenic shock:</strong> loss of sympathetic tone after spinal cord injury → ↓vascular resistance ("warm" shock, peripheral vasodilation). Two variants: injuries <strong>below C5</strong> → reflex tachycardia; injuries <strong>C5 and above</strong> → bradycardia (heart lacks sympathetic innervation against ↑vagal tone). Treat with vasopressors; phenylephrine was traditional, but <strong>norepinephrine is increasingly used</strong>, especially in bradycardic patients.`,
              ar: `<strong>الصدمة العصبية:</strong> فقد المقوّية الودّية بعد أذية النخاع الشوكي → ↓المقاومة الوعائية (صدمة «دافئة»، توسّع وعائي محيطي). نمطان: إصابات <strong>تحت C5</strong> → تسرّع قلب انعكاسي؛ وإصابات <strong>C5 وأعلى</strong> → بطء قلب (القلب يفتقر للتعصيب الودّي أمام ↑المقوّية المبهمية). عالِج بالرافعات؛ والفينيليفرين كان تقليدياً، لكن <strong>النورأدرينالين يُستخدَم متزايداً</strong>، خاصةً في البطء القلبي.` }},
            { type: 'info-box', html: {
              en: `<strong>Neurogenic shock ≠ spinal shock.</strong> Spinal shock is NOT hemodynamic — it is the temporary loss of reflexes after SCI (most commonly the <strong>bulbocavernosus and cremasteric</strong> reflexes). They may co-occur but are distinct.`,
              ar: `<strong>الصدمة العصبية ≠ الصدمة الشوكية.</strong> الصدمة الشوكية ليست دمويةً — بل فقد مؤقّت للمنعكسات بعد أذية النخاع (أشيعها منعكسا <strong>الجَوْف الكهفي والمُشمِّر</strong>). قد يترافقان لكنهما متمايزان.` }},
            { type: 'paragraph', html: {
              en: `<strong>Septic shock:</strong> a dysregulated immune response to bacterial/fungal pathogens. Old definitions used <strong>SIRS</strong> (≥2 of: WBC, temperature, heart rate, respiratory rate) + suspected infection; these are outdated. Current (<strong>SOFA-based</strong>): organ dysfunction = ↑SOFA ≥2 represents sepsis; sepsis with hypotension despite fluids and/or serum lactate >2 (without hypovolemia) = septic shock. "<strong>qSOFA</strong>" (respiratory rate, altered mentation, low systolic BP) may screen, though the latest Surviving Sepsis Campaign recommends AGAINST qSOFA over SIRS/other criteria.`,
              ar: `<strong>الصدمة الإنتانية:</strong> استجابة مناعية مضطربة لمُمْرِضات جرثومية/فطرية. التعاريف القديمة استخدمت <strong>SIRS</strong> (≥2 من: الكريات البيض، الحرارة، معدّل القلب، معدّل التنفّس) + عدوى مشتبهة؛ وهي بائدة. والحالي (<strong>قائم على SOFA</strong>): الخلل العضوي = ↑SOFA ≥2 يمثّل إنتاناً؛ وإنتان مع هبوط رغم السوائل و/أو لاكتات مصل >2 (دون نقص حجم) = صدمة إنتانية. و«<strong>qSOFA</strong>» (معدّل التنفّس، تبدّل الوعي، ضغط انقباضي منخفض) قد يفرز، رغم أنّ أحدث حملة Surviving Sepsis توصي <strong>ضدّ</strong> qSOFA بدل SIRS/المعايير الأخرى.` }},
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>EGDT history:</strong> early goal-directed therapy (immediate lactate, empiric 2-L bolus, empiric antibiotics after cultures, titration to CVP & central venous O₂ sat, ± Swan-Ganz). Later RCTs showed little benefit of the bundle, and over-correcting every metric risks overresuscitation. The principle — metric-guided resuscitation to euvolemia — is still accepted; what changed are the volume measures.', ar: '<strong>تاريخ EGDT:</strong> العلاج الموجّه بالهدف المبكر (لاكتات فوري، دفعة 2 ل تجريبية، صادّات تجريبية بعد الزروع، معايرة وفق CVP وإشباع الأكسجين الوريدي المركزي، ± سوان-غانز). والتجارب اللاحقة أظهرت فائدة ضئيلة للحزمة، وتصحيح كل مقياس يُخاطِر بفرط الإنعاش. والمبدأ — إنعاش موجّه بالمقاييس نحو سواء الحجم — ما زال مقبولاً؛ وما تغيّر هو مقاييس الحجم.' },
              { en: '<strong>Surviving Sepsis 2021:</strong> crystalloid <strong>30 cc/kg in the first 3 h</strong>, target <strong>MAP 65 mmHg</strong>, lactate as a hypoperfusion/resuscitation guide. CVP is largely discredited (poor predictor of fluid responsiveness) → use dynamic parameters: passive leg raise, fluid challenges, pulse-pressure variation with mechanical ventilation. Clinical judgment still interprets endpoints.', ar: '<strong>Surviving Sepsis 2021:</strong> بلّوراني <strong>30 سم³/كغ في أول 3 سا</strong>، استهدف <strong>MAP 65 ملم زئبق</strong>، واللاكتات كدليل نقص تروية/إنعاش. والـCVP فقد مصداقيته إلى حدّ كبير (مُنبئ رديء لاستجابة السوائل) → استخدم مقاييس دينامية: رفع الساق المنفعل، تحدّيات السوائل، تغيّر ضغط النبض مع التهوية. والحكم السريري يبقى مفسّراً للمؤشّرات.' },
              { en: 'Pathophysiology = vasodilation + capillary leak (↑permeability), so vasoconstriction alone won’t reverse shock. <strong>Norepinephrine = vasopressor of choice</strong> (superior to others). Epinephrine if norepinephrine inadequate (esp. cardiogenic component) but may falsely elevate lactate. <strong>Phenylephrine is NOT first-line</strong> (higher in-hospital mortality in septic shock).', ar: 'الإمراض = توسّع وعائي + تسرّب شعري (↑نفوذية)، فالتضيّق الوعائي وحده لن يعكس الصدمة. <strong>النورأدرينالين = رافع الضغط المختار</strong> (متفوّق على غيره). والأدرينالين إن قصر النورأدرينالين (خاصةً مكوّن قلبي) لكنه قد يرفع اللاكتات زوراً. و<strong>الفينيليفرين ليس خط أول</strong> (وفيات داخل المستشفى أعلى في الصدمة الإنتانية).' },
              { en: 'When norepinephrine rises past ~<strong>5 mcg/min</strong>, add <strong>low-dose vasopressin 0.04 units/min</strong> (relative vasopressin deficiency in vasodilatory shock); high-dose vasopressin is NOT recommended. If still insufficient → add epinephrine (no clear benefit shown). Dobutamine augments perfusion if CO is low.', ar: 'حين يرتفع النورأدرينالين فوق ~<strong>5 مكغ/د</strong>، أضِف <strong>فازوبريسين منخفض الجرعة 0.04 وحدة/د</strong> (عوز فازوبريسين نسبي في الصدمة التوسّعية)؛ والجرعة العالية غير موصى بها. وإن بقي قاصراً → أضِف أدرينالين (دون فائدة واضحة). والدوبوتامين يعزّز التروية إن انخفض النتاج.' },
              { en: '<strong>Corticosteroids:</strong> Surviving Sepsis recommends low-dose steroids in <strong>vasopressor-dependent, volume-replete</strong> septic shock. The ADRENAL study showed no ↓90-day mortality but faster shock resolution and shorter initial ventilation.', ar: '<strong>القشرانيات السكرية:</strong> توصي Surviving Sepsis بستيرويدات منخفضة الجرعة في الصدمة الإنتانية <strong>المعتمدة على الرافعات والممتلئة حجماً</strong>. ودراسة ADRENAL لم تُظهِر ↓وفيات 90 يوماً لكن حلّاً أسرع للصدمة وتهوية بدئية أقصر.' },
              { en: '<strong>Other distributive:</strong> anaphylactic shock → first-line epinephrine (diphenhydramine does NOT manage airway and may cause hypotension; steroids take hours, unproven). Endocrine shock → severe myxedema coma (hypothyroidism) or Addisonian crisis (HPA suppression); until labs exclude Addison, treat myxedema coma with empiric steroids + levothyroxine + liothyronine.', ar: '<strong>توزيعية أخرى:</strong> الصدمة التأقية → خط أول أدرينالين (الديفنهيدرامين لا يدبّر الطريق الهوائي وقد يُحدِث هبوطاً؛ الستيرويدات تأخذ ساعات وغير مُثبَتة). والصدمة الصمّاوية → سبات وذمي مخاطي شديد (قصور درقي) أو أزمة أديسونية (كبت المحور)؛ وحتى تستبعد المخابر أديسون، عالِج السبات الوذمي المخاطي بستيرويدات تجريبية + ليفوثيروكسين + ليوثيرونين.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★★ نقص الحجم والنزفية',
          title: { en: 'Hypovolemic & hemorrhagic shock', ar: 'صدمة نقص الحجم والنزفية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Hypovolemic shock</strong> = ↑SVR + ↓CO (from ↓preload) → "cold shock" (cold, vasoconstricted extremities). From dehydration/fluid loss → straightforward crystalloid resuscitation.', ar: '<strong>صدمة نقص الحجم</strong> = ↑SVR + ↓CO (من ↓الحمل القبلي) → «صدمة باردة» (أطراف باردة متضيّقة). من التجفاف/فقد السوائل → إنعاش بلّوراني مباشر.' },
              { en: '<strong>Hemorrhagic shock</strong> → blood products are the resuscitative fluid of choice (crystalloid causes anemia & coagulopathy). Two strategies: empiric (massive transfusion protocol, MTP) or viscoelastic-guided (TEG/ROTEM). Empiric can use component therapy or whole blood + adjuncts (tranexamic acid, TXA).', ar: '<strong>الصدمة النزفية</strong> → المنتجات الدموية سائل الإنعاش المختار (البلّوراني يُحدِث فقر دم واعتلال تخثّر). استراتيجيتان: تجريبية (بروتوكول النقل الكتلي، MTP) أو موجّهة بالمرونة اللزجة (TEG/ROTEM). والتجريبية تستخدم العلاج بالمكوّنات أو الدم الكامل + مُعينات (حمض الترانيكساميك، TXA).' },
              { en: 'If component therapy: balanced <strong>1:1:1</strong> plasma (FFP) : pRBCs : platelets. Recent data suggest <strong>whole blood may be superior</strong> to component therapy, if available.', ar: 'إن استُخدمت المكوّنات: نسبة متوازنة <strong>1:1:1</strong> بلازما (FFP) : كريات حمر معبّأة : صفيحات. وبيانات حديثة تُرجّح أنّ <strong>الدم الكامل قد يتفوّق</strong> على العلاج بالمكوّنات، إن توفّر.' },
              { en: 'Viscoelastic testing (TEG/ROTEM) = dynamic clotting assay guiding which components/adjuncts (FFP, cryoprecipitate, platelets, TXA) help. Evidence: outcomes generally equal to empiric MTP until resuscitation exceeds a threshold — e.g., a 2013 study showed a mortality benefit (33.3% vs 54.1%) for TEG vs empiric MTP in penetrating trauma receiving >10 U pRBCs → EAST guideline endorses TEG in trauma/surgical/ICU patients.', ar: 'اختبار المرونة اللزجة (TEG/ROTEM) = مقايسة تخثّر دينامية توجّه أي المكوّنات/المُعينات (FFP، راسب بردي، صفيحات، TXA) تنفع. الدليل: النتائج متساوية عموماً مع MTP التجريبي حتى يتجاوز الإنعاش عتبة — مثلاً دراسة 2013 أظهرت فائدة وفيات (33.3% مقابل 54.1%) لـTEG مقابل MTP التجريبي في الرضّ النافذ المتلقّي >10 وحدات كريات حمر → وإرشاد EAST يُقرّ TEG في مرضى الرضّ/الجراحة/العناية.' },
              { en: 'Early vasopressors in hemorrhagic shock have minimal evidence but may be a necessary temporizing adjunct while giving blood; a "<strong>vasopressin-deficient</strong>" state may make vasopressin helpful.', ar: 'الرافعات المبكرة في الصدمة النزفية دليلها ضئيل لكنها قد تكون مُعيناً مؤقّتاً ضرورياً أثناء إعطاء الدم؛ وحالة «<strong>عوز الفازوبريسين</strong>» قد تجعل الفازوبريسين نافعاً.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★★ الصدمة القلبية',
          title: { en: 'Cardiogenic shock', ar: 'الصدمة القلبية' },
          blocks: [
            { type: 'paragraph', html: {
              en: `A "cold" shock from ↓CO due to intrinsic <strong>pump failure</strong> with compensatory vasoconstriction; most commonly from acute/chronic sequelae of coronary artery disease (also diastolic vs systolic, left vs right, valvular obstruction). Heart failure progresses in three stages: (1) filling pressure rises, contractility preserved at the cost of pulmonary congestion; (2) stroke volume falls but ↑heart rate preserves CO; (3) CO falls.`,
              ar: `صدمة «باردة» من ↓النتاج بسبب <strong>فشل المضخّة</strong> الذاتي مع تضيّق وعائي تعويضي؛ أشيعها من تتالي الداء الإكليلي الحاد/المزمن (وأيضاً انبساطي مقابل انقباضي، أيسر مقابل أيمن، انسداد صمّامي). وقصور القلب يتقدّم بثلاث مراحل: (1) يرتفع ضغط الامتلاء، وتُحفَظ القلوصية على حساب احتقان رئوي؛ (2) يهبط حجم الضربة لكن ↑معدّل القلب يحفظ النتاج؛ (3) يهبط النتاج.` }},
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Right heart failure:</strong> fluid boluses until euvolemia, then inodilators (dobutamine or milrinone). Use fluids judiciously — RV dilation bows the septum into the LV (interventricular interdependence) → ↓LV function. Inodilators dilate vessels (↓BP) and ↑contractility — ideal when CO low + SVR high but not if systemic BP is low → pair with a vasopressor (norepinephrine: inodilator titrated to CO, vasopressor to BP). AVOID vasopressors that raise PVR (phenylephrine); favor those that don’t (vasopressin — no pulmonary receptors).', ar: '<strong>قصور القلب الأيمن:</strong> دفعات سوائل حتى سواء الحجم، ثم موسّعات مقوّية (دوبوتامين أو ميلرينون). استخدم السوائل بحكمة — تمدّد البطين الأيمن يُحدِّب الحاجز نحو الأيسر (التعالق بين البطينين) → ↓وظيفة الأيسر. والموسّعات المقوّية توسّع الأوعية (↓الضغط) و↑القلوصية — مثالية حين انخفاض النتاج + ارتفاع SVR لكن ليس إن انخفض الضغط الجهازي → اقرنها برافع ضغط (نورأدرينالين: الموسّع المقوّي يُعاير للنتاج، والرافع للضغط). وتجنّب الرافعات التي ترفع PVR (فينيليفرين)؛ وفضّل التي لا ترفعه (فازوبريسين — بلا مستقبلات رئوية).' },
              { en: '<strong>Left heart failure:</strong> determine fluid status (weight, pedal edema, IVC ultrasound; arterial-waveform analysis tools may help). Diuretics historically given to all (assuming past the Starling inflection), but patients may be overloaded, hypovolemic, or euvolemic. By BP: hypertensive → nitroglycerin, nitroprusside, or nicardipine (↓afterload, forward flow, ↓myocardial O₂ demand; nitroprusside less preferred — coronary ischemia + cyanide toxicity). Normotensive → inodilators (vasodilators cautiously if BP maintained). Both BP & CO low → epinephrine or dopamine (but peripheral vasoconstriction can ↑afterload and worsen).', ar: '<strong>قصور القلب الأيسر:</strong> حدّد حالة السوائل (الوزن، وذمة القدم، إيكو الوريد الأجوف السفلي؛ وأدوات تحليل موجة الشريان قد تُعين). والمدرّات تاريخياً لكلّ المرضى (بافتراض تجاوز انعطاف Starling)، لكن قد يكونون محمّلين أو ناقصي حجم أو سواء. وبحسب الضغط: مرتفع → نتروغليسرين، نتروبروسيد، أو نيكارديبين (↓الحمل البعدي، جريان أمامي، ↓طلب الأكسجين؛ والنتروبروسيد أقل تفضيلاً — إقفار إكليلي + سُمّية سيانيد). وسوي الضغط → موسّعات مقوّية (وموسّعات بحذر إن حُفظ الضغط). والضغط والنتاج منخفضان → أدرينالين أو دوبامين (لكن التضيّق المحيطي قد ↑الحمل البعدي ويُسوِّئ).' },
              { en: 'Refractory cardiogenic shock has extremely high mortality → <strong>mechanical circulatory support</strong>: intra-aortic balloon pump, LVAD, or venoarterial (VA) ECMO; transfer to a capable center if not available in-house (possibly placing on support before transfer via a mobile unit).', ar: 'الصدمة القلبية العصيّة وفياتها عالية جداً → <strong>دعم دوراني آلي</strong>: مضخّة بالون داخل الأبهر، جهاز مساعدة البطين الأيسر، أو ECMO الوريدي الشرياني؛ وحوّل لمركز قادر إن لم يتوفّر داخلياً (وربما وضعه على الدعم قبل النقل عبر وحدة متنقّلة).' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'danger', hy: '★★ الصدمة الانسدادية',
          html: {
            en: `<strong>Obstructive shock</strong> etiologies: <strong>tension pneumothorax, cardiac tamponade, constrictive pericarditis, massive PE</strong>. Treatment is always <strong>interventional</strong> — remove the cause: needle decompression/thoracostomy tube (pneumothorax); pericardiocentesis, pericardial window, or thoracotomy/sternotomy (tamponade); heparinization + systemic or catheter-directed thrombolysis ± thrombectomy (PE). A high index of suspicion is required.`,
            ar: `<strong>الصدمة الانسدادية</strong> أسبابها: <strong>ريح صدرية ضاغطة، اندحاس قلبي، التهاب تامور عاصر، صمّة رئوية كتلية</strong>. والعلاج دائماً <strong>تداخلي</strong> — أزِل السبب: تفجير بالإبرة/أنبوب صدري (الريح الصدرية)؛ بزل التامور، نافذة تامورية، أو فتح صدر/قص (الاندحاس)؛ تهبين + إذابة خثرة جهازية أو موجّهة بقثطار ± استئصال خثرة (الصمّة). ويلزم مؤشّر اشتباه عالٍ.`
          }
        },
        {
          type: 'card', hy: '★★ احتشاء العضلة القلبية (MI)',
          title: { en: 'Myocardial infarction', ar: 'احتشاء العضلة القلبية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Perioperative ischemia/MI carry major morbidity and mortality. Lack of ischemic symptoms or ECG changes with a troponin rise is NOT reassuring — mortality stays high.', ar: 'الإقفار/الاحتشاء حول العملية يحملان مراضة ووفيات كبيرة. وغياب الأعراض الإقفارية أو تغيّرات التخطيط مع ارتفاع التروبونين ليس مطمئناً — تبقى الوفيات عالية.' },
              { en: '<strong>Type 1 MI</strong> = atherosclerotic plaque rupture → ischemia/infarction of supplied muscle → treat by <strong>revascularization</strong>. <strong>Type 2 MI</strong> = supply–demand mismatch ("demand ischemia") → treat by <strong>reducing cardiac O₂ demand</strong>.', ar: '<strong>الاحتشاء النمط 1</strong> = تمزّق لويحة عصيدية → إقفار/احتشاء العضلة المُرواة → عالِج بـ<strong>إعادة التوعية</strong>. و<strong>النمط 2</strong> = عدم توافق العرض–الطلب («إقفار طلبي») → عالِج بـ<strong>تقليل طلب الأكسجين القلبي</strong>.' },
              { en: 'Type 1 spectrum: <strong>STEMI</strong> (symptoms + enzyme rise + ST elevation), <strong>NSTEMI</strong> (same without ECG infarction evidence), <strong>unstable angina</strong> (ischemic symptoms without biomarker rise) — together = acute coronary syndrome.', ar: 'طيف النمط 1: <strong>STEMI</strong> (أعراض + ارتفاع خمائر + ارتفاع ST)، <strong>NSTEMI</strong> (المثل دون دليل احتشاء تخطيطي)، <strong>خناق غير مستقرّ</strong> (أعراض إقفارية دون ارتفاع واسمات) — معاً = المتلازمة الإكليلية الحادة.' },
              { en: 'Postop type 1 MI → <strong>percutaneous coronary intervention (PCI)</strong> (thrombolysis if timely PCI unavailable); NSTEMI intervention can be delayed up to 72 h in some cases. The decision is complicated by the risk of full anticoagulation postop — e.g., recent neurosurgery makes PCI’s anticoagulation unacceptable (stroke/hemorrhage death).', ar: 'احتشاء النمط 1 بعد العمل → <strong>تداخل إكليلي عبر الجلد (PCI)</strong> (إذابة خثرة إن تعذّر PCI في الوقت المناسب)؛ وتداخل NSTEMI يمكن تأجيله حتى 72 سا أحياناً. والقرار يُعقّده خطر التمييع الكامل بعد العمل — مثلاً جراحة عصبية حديثة تجعل تمييع PCI غير مقبول (سكتة/وفاة نزفية).' },
              { en: 'Manage complications: cardiogenic shock as above; nitroglycerin (SL/IV) for hypertension & chest pain — but <strong>distinguish right- vs left-sided MI</strong> (nitroglycerin in a presumed left MI that is actually a right MI drops preload → right-heart failure, catastrophic). Pain: any IV opiate (morphine) if nitroglycerin fails. Give aspirin + anticoagulation per protocol. <strong>β-blockers</strong> if no cardiogenic shock (cardioprotective) but avoid if hypotensive, ↓ejection fraction, or bradycardic. Keep a defibrillator immediately available for unstable arrhythmia.', ar: 'دبّر الاختلاطات: الصدمة القلبية كما سبق؛ والنتروغليسرين (تحت اللسان/وريدي) للارتفاع وألم الصدر — لكن <strong>ميّز الاحتشاء الأيمن عن الأيسر</strong> (نتروغليسرين في احتشاء مُفترَض أيسر هو في الحقيقة أيمن يُنقِص الحمل القبلي → قصور أيمن، كارثي). الألم: أي أفيوني وريدي (مورفين) إن فشل النتروغليسرين. أعطِ أسبرين + تمييع حسب البروتوكول. و<strong>حاصرات بيتا</strong> إن لم توجد صدمة قلبية (واقية للقلب) لكن تجنّبها إن كان هابط الضغط، أو ↓كسر القذف، أو بطيء القلب. وأبقِ مزيل رجفان متاحاً فوراً للانظمية غير المستقرّة.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 5) التنفّس والأكسجة (فيزيولوجيا، أكسجين، غير باضع) ===================== */
    {
      id: 'resp',
      title: { en: 'Respiratory Physiology, Oxygen & Noninvasive Support', ar: 'فيزيولوجيا التنفّس والأكسجين والدعم غير الباضع' },
      intro: { en: 'Source: Sabiston 22e, Ch.46 — Respiratory Physiology, Oxygen Therapy, NIV, HFNC, Intubation.', ar: 'المصدر: Sabiston ط22، فصل 46 — فيزيولوجيا التنفّس، الأكسجة، التهوية غير الباضعة، HFNC، التنبيب.' },
      blocks: [
        {
          type: 'info-box', variant: 'info', hy: '★ إطار قصور التنفّس الحاد',
          html: {
            en: `Respiratory failure requiring mechanical ventilation is a common face of critical illness. <strong>Acute respiratory failure</strong> stems from an inflammatory response producing <strong>alveolar collapse and interstitial edema</strong>, both yielding hypoxia. Care is fundamentally <strong>supportive</strong>, with a parallel goal of <strong>minimizing the complications of positive-pressure ventilation itself</strong> — making mastery of both airway management and the ventilator central to critical-care practice.`,
            ar: `قصور التنفّس المحتاج للتهوية الآلية وجهٌ شائع للمرض الحرج. و<strong>قصور التنفّس الحاد</strong> ينشأ من استجابة التهابية تُحدِث <strong>انخماصاً سنخياً ووذمة خلالية</strong>، وكلاهما يُنتِج نقص أكسجة. والرعاية في جوهرها <strong>داعمة</strong>، مع هدف موازٍ هو <strong>تقليل اختلاطات التهوية بالضغط الإيجابي نفسها</strong> — مما يجعل إتقان تدبير الطريق الهوائي والمنفسة معاً محورياً في ممارسة العناية المشدّدة.`
          }
        },
        {
          type: 'card', hy: '★★ فيزيولوجيا التنفّس وعدم توافق V/Q',
          title: { en: 'Respiratory physiology & V/Q mismatch', ar: 'فيزيولوجيا التنفّس وعدم توافق V/Q' },
          blocks: [
            { type: 'paragraph', html: {
              en: `Two linked processes: <strong>oxygenation</strong> (adding O₂ to blood; room-air FiO₂ ≈ 21%) and <strong>ventilation</strong> (clearing CO₂). Air travels mouth → trachea → bronchi → parenchyma (ventilation, "<strong>V</strong>") to meet pulmonary-arterial blood (perfusion, "<strong>Q</strong>") at the alveolar–capillary interface. Imbalance = <strong>V/Q mismatch</strong>. Extremes: <strong>shunt</strong> (perfusion without ventilation) and <strong>dead space</strong> (ventilation without perfusion).`,
              ar: `عمليتان مترابطتان: <strong>الأكسجة</strong> (إضافة الأكسجين للدم؛ FiO₂ هواء الغرفة ≈ 21%) و<strong>التهوية</strong> (تصفية CO₂). يسير الهواء فم → رغامى → قصبات → برانشيم (تهوية، «<strong>V</strong>») ليلتقي بدم الشريان الرئوي (إرواء، «<strong>Q</strong>») عند السطح السنخي–الشعري. والاختلال = <strong>عدم توافق V/Q</strong>. والطرفان: <strong>التحويلة</strong> (إرواء دون تهوية) و<strong>الحيّز الميت</strong> (تهوية دون إرواء).` }},
            { type: 'list', style: 'fancy', items: [
              { en: 'Some of each is normal: <strong><10%</strong> of CO does not participate in gas exchange, and <strong>20–30%</strong> of ventilation does not equilibrate with blood.', ar: 'بعضٌ من كلٍّ طبيعي: <strong><10%</strong> من النتاج لا يشارك بتبادل الغاز، و<strong>20–30%</strong> من التهوية لا يتوازن مع الدم.' },
              { en: '↑<strong>Shunt fraction</strong>: asthma, alveolar distention from pulmonary edema/pneumonia, atelectasis, or PE (excess CO through non-embolized regions).', ar: '↑<strong>كسر التحويلة</strong>: الربو، تمدّد سنخي من وذمة رئة/ذات رئة، انخماص، أو صمّة رئوية (نتاج زائد عبر مناطق غير مُصمَّة).' },
              { en: '<strong>Dead-space ventilation</strong>: alveolar–capillary destruction (emphysema), low CO, or alveolar overdistention during positive-pressure ventilation. "Physiologic dead space" = trachea & bronchi (no exchange).', ar: '<strong>تهوية الحيّز الميت</strong>: تخرّب السطح السنخي–الشعري (نُفاخ)، نتاج منخفض، أو تمدّد سنخي مفرط أثناء التهوية الإيجابية. و«الحيّز الميت الفيزيولوجي» = الرغامى والقصبات (بلا تبادل).' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ علاج الأكسجين',
          title: { en: 'Oxygen therapy', ar: 'علاج الأكسجين' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Oxygen is a <strong>drug</strong> with risks and benefits — use only when indicated.', ar: 'الأكسجين <strong>دواء</strong> بمنافع ومخاطر — استخدمه فقط عند الاستطباب.' },
              { en: 'In intubated/ventilated patients, target <strong>FiO₂ <50%</strong> if tolerated (safe, no pulmonary toxicity). FiO₂ could theoretically drop to 21%, but extubation usually occurs at <strong>30–40%</strong> (transitioning to another O₂-delivery mode).', ar: 'في المنبَّبين/المُهوّين، استهدف <strong>FiO₂ <50%</strong> إن تُحمِّل (آمن، بلا سُمّية رئوية). ويمكن نظرياً خفض FiO₂ إلى 21%، لكن نزع الأنبوب عادةً عند <strong>30–40%</strong> (مع الانتقال لنمط إيصال أكسجين آخر).' }
            ]}
          ]
        },
        {
          type: 'compare-grid', hy: '★★ الدعم غير الباضع',
          title: { en: 'Noninvasive support: NIV vs HFNC', ar: 'الدعم غير الباضع: التهوية غير الباضعة مقابل HFNC' },
          cards: [
            {
              title: { en: 'Noninvasive ventilation (CPAP/BIPAP)', ar: 'التهوية غير الباضعة (CPAP/BIPAP)' },
              items: [
                { en: '<strong>CPAP</strong> = one continuous set pressure; <strong>BIPAP</strong> = separate inspiratory (IPAP) & expiratory (EPAP) pressures. Both deliver PEEP; BIPAP adds pressure above PEEP.', ar: '<strong>CPAP</strong> = ضغط واحد مضبوط مستمرّ؛ <strong>BIPAP</strong> = ضغطان منفصلان شهيقي (IPAP) وزفيري (EPAP). كلاهما يعطي PEEP؛ والـBIPAP يضيف ضغطاً فوق PEEP.' },
                { en: 'BIPAP significantly benefits <strong>CHF pulmonary edema</strong> and suits <strong>hypercarbic</strong> insufficiency over CPAP. Use home sleep-apnea CPAP/BIPAP in hospital if indicated.', ar: 'الـBIPAP يفيد كثيراً <strong>وذمة الرئة بالقصور القلبي</strong> ويناسب القصور <strong>فرط الكربوني</strong> أكثر من CPAP. واستخدم CPAP/BIPAP المنزلي لانقطاع النفس النومي في المستشفى عند الاستطباب.' },
                { en: '<strong>Contraindications:</strong> altered mental status / inability to protect airway (large-volume emesis → aspiration & arrest). Relative contraindication: fresh esophageal/gastric/duodenal anastomoses (positive pressure → upper-GI insufflation; LES resting pressure >10 mmHg is usually not exceeded but can be reduced).', ar: '<strong>مضادات الاستطباب:</strong> تبدّل الوعي / عجز عن حماية الطريق (إقياء كبير → استنشاق وتوقّف). ومضادّ نسبي: مفاغرات مريئية/معدية/عفجية حديثة (الضغط الإيجابي → نفخ هضمي علوي؛ ضغط المعصرة المريئية السفلية الراحي >10 ملم زئبق لا يُتجاوَز عادةً لكنه قد ينخفض).' }
              ]
            },
            {
              title: { en: 'High-flow nasal cannula (HFNC)', ar: 'القنية الأنفية عالية الجريان (HFNC)' },
              items: [
                { en: 'Delivers up to <strong>100% FiO₂ via up to 60 L/min</strong> (regular NC maxes ~10 L/min). Benefit likely from rapid O₂ delivery (any positive pressure is mechanistically unlikely).', ar: 'تعطي حتى <strong>100% FiO₂ عبر حتى 60 ل/د</strong> (القنية العادية أقصاها ~10 ل/د). والفائدة على الأرجح من إيصال أكسجين سريع (أي ضغط إيجابي مستبعَد آلياً).' },
                { en: 'A 2015 trial (HFNC vs NC vs NIV in hypoxia): no difference in intubation rates but favorable <strong>90-day mortality</strong> for HFNC. A 2016 trial: lower 72-hour reintubation with HFNC vs conventional NC after extubation.', ar: 'تجربة 2015 (HFNC مقابل قنية مقابل غير باضعة في نقص الأكسجة): لا فرق في معدّلات التنبيب لكن <strong>وفيات 90 يوماً</strong> أفضل لـHFNC. وتجربة 2016: إعادة تنبيب 72 سا أقل مع HFNC مقابل القنية التقليدية بعد نزع الأنبوب.' }
              ]
            }
          ]
        },
        {
          type: 'card', hy: '★★ التنبيب واستطباباته',
          title: { en: 'Intubation & its indications', ar: 'التنبيب واستطباباته' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Three broad indications: <strong>(1) airway protection, (2) hypoxia, (3) hypercarbia.</strong>', ar: 'ثلاثة استطبابات عريضة: <strong>(1) حماية الطريق الهوائي، (2) نقص الأكسجة، (3) فرط الكربون.</strong>' },
              { en: '<strong>Airway protection:</strong> depressed mental status (the taught "GCS <8, intubate" is NOT evidence-based and has been questioned), or impending loss of patency from edema (hereditary angioedema, trauma, severe allergy, airway burns).', ar: '<strong>حماية الطريق:</strong> تثبّط الوعي (قاعدة «GCS <8، أنبِب» المُلقَّنة ليست مبنية على دليل وقد شُكّك بها)، أو فقد سالكية وشيك من وذمة (وذمة وعائية وراثية، رضّ، تحسّس شديد، حروق الطريق).' },
              { en: '<strong>Hypoxia:</strong> pneumonia, pulmonary contusion, severe pulmonary edema, ARDS. <strong>Hypercarbia/hypoventilation:</strong> opioid/sedative respiratory depression, exhaustion with ↑work of breathing, spinal cord injury. A high SCI (above C5) may present with delayed ventilatory failure (initial accessory-muscle compensation).', ar: '<strong>نقص الأكسجة:</strong> ذات رئة، كدمة رئوية، وذمة رئة شديدة، ARDS. و<strong>فرط الكربون/نقص التهوية:</strong> إخماد تنفّسي أفيوني/مهدّئ، إنهاك مع ↑عمل التنفّس، أذية نخاع شوكي. وأذية نخاع عالية (فوق C5) قد تتظاهر بقصور تهوية مؤجّل (تعويض عضلي إضافي أوّلي).' },
              { en: '<strong>Risk of intubation:</strong> in the already-unstable patient it can trigger hemodynamic collapse — from induction-agent hemodynamic shifts, transient procedural hypoxia, and positive-pressure ↓venous return. <strong>Resuscitate adequately before intubation</strong> and use vasopressors before/during if indicated.', ar: '<strong>خطر التنبيب:</strong> في المريض غير المستقرّ أصلاً قد يُطلِق انهياراً دموياً — من تحوّلات دموية لعوامل التحريض، نقص أكسجة إجرائي عابر، و↓العود الوريدي بالضغط الإيجابي. <strong>أنعِش جيداً قبل التنبيب</strong> واستخدم رافعات قبل/أثناء عند الاستطباب.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 6) التهوية الآلية: الأنماط والفطام ===================== */
    {
      id: 'vent',
      title: { en: 'Mechanical Ventilation — Modes, Weaning & Tracheostomy', ar: 'التهوية الآلية — الأنماط والفطام وفغر الرغامى' },
      intro: { en: 'Source: Sabiston 22e, Ch.46 — Standard & Advanced Modes, Extubation/Tracheostomy.', ar: 'المصدر: Sabiston ط22، فصل 46 — الأنماط المعيارية والمتقدّمة، نزع الأنبوب/فغر الرغامى.' },
      blocks: [
        {
          type: 'info-box', variant: 'success', hy: '★★ الإعدادات الأربعة الأساسية',
          html: {
            en: `Four basic parameters can be set in any mode: <strong>(1) "How big" a breath</strong> — tidal volume (volume control) or inspiratory pressure (pressure control). <strong>(2) "How often"</strong> — a respiratory rate (fully controlled) or only partial/intermittent control with the patient triggering breaths. <strong>(3) PEEP</strong> — nearly always some positive circuit pressure. <strong>(4) FiO₂.</strong>`,
            ar: `يمكن ضبط أربعة إعدادات أساسية في أي نمط: <strong>(1) «حجم» النفس</strong> — حجم مدّي (تحكّم بالحجم) أو ضغط شهيقي (تحكّم بالضغط). <strong>(2) «التواتر»</strong> — معدّل تنفّس (محكوم كلياً) أو تحكّم جزئي/متقطّع فقط مع تحريض المريض للأنفاس. <strong>(3) PEEP</strong> — يكاد دائماً يوجد بعض ضغط إيجابي في الدارة. <strong>(4) FiO₂.</strong>`
          }
        },
        {
          type: 'card', hy: '★★ الأنماط المعيارية',
          title: { en: 'Standard modes', ar: 'الأنماط المعيارية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Assist control (AC)</strong> — most common; set as volume control (VC, more common) or pressure control (PC). If the patient is apneic, they get exactly the set rate; if they trigger, each triggered breath is a <strong>"full" set breath</strong>. Choose VC to control minute ventilation (Vt × rate → CO₂ clearance) or PC to guard against barotrauma in poor compliance. Carefully monitor the "free" variable (peak/plateau pressures in VC; tidal volumes in PC).', ar: '<strong>التحكّم المساعد (AC)</strong> — الأشيع؛ يُضبَط كتحكّم بالحجم (VC، الأشيع) أو بالضغط (PC). إن كان المريض لا يتنفّس، يأخذ المعدّل المضبوط تماماً؛ وإن حرّض، فكل نفس مُحرَّض هو <strong>نفس «كامل» مضبوط</strong>. اختر VC للتحكّم بالتهوية الدقيقة (الحجم × المعدّل → تصفية CO₂) أو PC للوقاية من الرضّ الضغطي في المطاوعة الرديئة. وراقب بعناية المتغيّر «الحرّ» (الضغط الذروي/الهضبة في VC؛ والحجوم المدّية في PC).' },
              { en: '<strong>Peak vs plateau pressure:</strong> peak = dynamic airway pressure (flow × resistance) + alveolar pressure. The concern is alveolar pressure (barotrauma). For high peak pressures, first rule out ↑airway resistance (kinked tube, auto-PEEP/breath stacking), tension pneumothorax, asthma. An <strong>inspiratory hold</strong> zeroes airflow → isolates the <strong>plateau pressure</strong> (true alveolar/compliance reflection). Keep <strong>plateau <30 cmH₂O</strong> (lung-protective).', ar: '<strong>الضغط الذروي مقابل الهضبة:</strong> الذروي = ضغط الطريق الديناميكي (الجريان × المقاومة) + الضغط السنخي. والهمّ هو الضغط السنخي (الرضّ الضغطي). وللضغط الذروي العالي، استبعد أولاً ↑مقاومة الطريق (أنبوب منثنٍ، PEEP ذاتي/تراكم أنفاس)، ريح صدرية ضاغطة، ربو. و<strong>الحبس الشهيقي</strong> يُصفّر الجريان → يعزل <strong>ضغط الهضبة</strong> (انعكاس حقيقي للسنخ/المطاوعة). أبقِ <strong>الهضبة <30 سم ماء</strong> (واقٍ للرئة).' },
              { en: '<strong>Pressure-support ventilation (PSV)</strong> — directly analogous to BIPAP. Every breath is patient-triggered and supported by a set pressure with constant PEEP; <strong>no mandatory breaths</strong>. Excellent weaning tool.', ar: '<strong>تهوية دعم الضغط (PSV)</strong> — نظيرة مباشرة لـBIPAP. كل نفس مُحرَّض من المريض ومدعوم بضغط مضبوط مع PEEP ثابت؛ و<strong>بلا أنفاس إلزامية</strong>. أداة فطام ممتازة.' },
              { en: '<strong>SIMV</strong> = hybrid of AC and PSV. A fifth parameter (pressure support) is set for spontaneous breaths. Spontaneous breaths above the set rate get whatever the patient generates with the applied pressure support. If deeply sedated/high rate → SIMV ≈ VC; if rate set low → ≈ PSV (with ~2 sigh breaths/min). Advocates value the gradual wean between these; AC vs SIMV as the "default" is unit/practitioner specific.', ar: '<strong>SIMV</strong> = هجين AC وPSV. يُضبَط إعداد خامس (دعم ضغط) للأنفاس العفوية. والأنفاس العفوية فوق المعدّل المضبوط تأخذ ما يولّده المريض مع دعم الضغط المُطبَّق. إن كان مُركَّناً عميقاً/معدّل عالٍ → SIMV ≈ VC؛ وإن ضُبِط المعدّل منخفضاً → ≈ PSV (مع ~2 نفس تنهّد/د). والمناصرون يقدّرون الفطام التدريجي بينهما؛ واعتماد AC أو SIMV «افتراضياً» خاصّ بالوحدة/الممارس.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ الأنماط المتقدّمة',
          title: { en: 'Advanced modes', ar: 'الأنماط المتقدّمة' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>High-frequency oscillatory ventilation (HFOV):</strong> very low tidal volumes at a high rate; used as salvage/bridge to ECMO in severe ARDS. Despite physiologic appeal, <strong>clinical trials show no benefit</strong> (possible pediatric benefit, beyond scope).', ar: '<strong>التهوية التذبذبية عالية التواتر (HFOV):</strong> حجوم مدّية منخفضة جداً بمعدّل عالٍ؛ تُستخدَم إنقاذاً/جسراً لـECMO في ARDS الشديد. ورغم الجاذبية الفيزيولوجية، <strong>التجارب لا تُظهِر فائدة</strong> (فائدة أطفال محتملة، خارج النطاق).' },
              { en: '<strong>APRV & bilevel:</strong> two CPAP levels allowing mixed spontaneous + mandated breaths; minimize alveolar pressures → used in markedly reduced compliance (ARDS). APRV = high CPAP (P_high) for a longer time (T_high) falling to a lower pressure (P_low) for a shorter time (T_low) — useful in severely noncompliant lungs / large chest wall with frequent derecruitment. Bilevel is similar with a longer T_low. Opponents say AC with adjusted inspiratory/expiratory times (inverse-ratio ventilation) achieves similar results. A meta-analysis (~19 years) suggested a mortality benefit of APRV vs conventional modes in acute hypoxemic respiratory failure, without difference in rescue maneuvers/ECMO.', ar: '<strong>APRV والثنائي المستوى:</strong> مستويا CPAP يتيحان أنفاساً عفوية + إلزامية مختلطة؛ يقلّلان الضغوط السنخية → يُستخدَمان في مطاوعة منخفضة بشدّة (ARDS). وAPRV = CPAP عالٍ (P_high) لمدة أطول (T_high) يهبط لضغط أدنى (P_low) لمدة أقصر (T_low) — مفيد في رئات قليلة المطاوعة بشدّة / جدار صدري كبير مع فقد توظيف متكرّر. والثنائي مشابه بـT_low أطول. والمعارضون يقولون إنّ AC بتعديل أزمنة الشهيق/الزفير (تهوية النسبة العكسية) يحقّق نتائج مشابهة. ومراجعة شاملة (~19 سنة) رجّحت فائدة وفيات لـAPRV مقابل الأنماط التقليدية في القصور التنفّسي ناقص الأكسجة الحاد، دون فرق في مناورات الإنقاذ/ECMO.' },
              { en: '<strong>ECMO</strong> for entirely refractory hypoxemia: <strong>VA</strong> (concomitant cardiac dysfunction) or <strong>VV</strong> (isolated lung pathology/hypoxia). An inflow cannula carries blood from a central vein (usually common femoral) to an oxygenator (oxygenates + removes CO₂ by diffusion with "sweep gas"); blood returns via an outflow cannula — in <strong>VV</strong> to a central vein, specifically the <strong>common femoral or internal jugular</strong>, and in <strong>VA</strong> to an artery (common femoral, or the aorta in central cannulation). It is a "<strong>bridge</strong>" therapy. The landmark <strong>CESAR</strong> trial suggested a mortality benefit referring ARDS patients to ECMO centers (now a generally accepted indication).', ar: '<strong>ECMO</strong> لنقص الأكسجة العصيّ كلياً: <strong>شرياني وريدي (VA)</strong> (خلل قلبي مرافق) أو <strong>وريدي وريدي (VV)</strong> (أمراض رئة معزولة/نقص أكسجة). قثطار وارد يحمل الدم من وريد مركزي (عادةً الفخذي المشترك) إلى مؤكسِج (يؤكسج + يزيل CO₂ بالانتشار مع «غاز كسح»)؛ ويعود الدم عبر قثطار صادر — في <strong>VV</strong> إلى وريد مركزي، تحديداً <strong>الفخذي المشترك أو الوداجي الباطن</strong>، وفي <strong>VA</strong> إلى شريان (الفخذي المشترك، أو الأبهر في القثطرة المركزية). وهو علاج «<strong>جسر</strong>». وتجربة <strong>CESAR</strong> المِفصلية رجّحت فائدة وفيات بإحالة مرضى ARDS لمراكز ECMO (استطباب مقبول عموماً الآن).' }
            ]}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ نزع الأنبوب والفطام',
          title: { en: 'Extubation & weaning', ar: 'نزع الأنبوب والفطام' },
          blocks: [
            { type: 'paragraph', html: {
              en: `Unless instability prevents it, <strong>always be weaning</strong> — gradually reduce support while increasing the patient’s own work (e.g., transition VC → pressure-support, then slowly lower the pressure support). Two extubation questions: <strong>(1) Is the airway patent and protectable? (2) Can the patient oxygenate and ventilate?</strong>`,
              ar: `ما لم يمنع عدم الاستقرار، <strong>افطِم دائماً</strong> — قلّل الدعم تدريجياً مع زيادة عمل المريض (مثلاً انتقال VC → دعم ضغط، ثم خفض دعم الضغط ببطء). وسؤالان لنزع الأنبوب: <strong>(1) هل الطريق سالك وقابل للحماية؟ (2) هل يستطيع المريض الأكسجة والتهوية؟</strong>` }},
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Airway patency — cuff-leak test:</strong> after deflating the cuff, a loss of <strong>10–20%</strong> of ventilated volume should be seen; if not, airway swelling makes extubation perilous → IV steroids + reassess in 24 h (sometimes extubate anyway with reintubation precautions if persistent over days). The patient must protect the airway (assessed by GCS / following commands; inability is not absolute, esp. in neurosurgical patients — experienced clinicians decide).', ar: '<strong>سالكية الطريق — اختبار تسرّب الكفّة:</strong> بعد تفريغ الكفّة، يُتوقَّع فقد <strong>10–20%</strong> من الحجم المُهوّى؛ وإن لم يحدث، فالوذمة تجعل النزع خطراً → ستيرويدات وريدية + إعادة تقييم خلال 24 سا (وأحياناً يُنزَع رغم ذلك مع احتياطات إعادة التنبيب إن استمرّ أياماً). ويجب أن يحمي المريض طريقه (يُقيَّم بـGCS / اتّباع الأوامر؛ والعجز ليس مطلقاً، خاصةً في مرضى الجراحة العصبية — يقرّر الخبراء).' },
              { en: '<strong>Spontaneous breathing trial (SBT)</strong> = the best predictor of successful extubation; place on minimal PSV (e.g., <strong>PSV 7/15 at 40% FiO₂</strong>, essentially compensating for tube resistance; "minimal" varies with tube size).', ar: '<strong>تجربة التنفّس العفوي (SBT)</strong> = أفضل مُنبئ لنجاح النزع؛ ضعه على PSV أدنى (مثلاً <strong>PSV 7/15 عند 40% FiO₂</strong>، يعوّض أساساً مقاومة الأنبوب؛ و«الأدنى» يتغيّر بحجم الأنبوب).' },
              { en: '<strong>Rapid shallow breathing index (RSBI)</strong> = respiratory rate ÷ tidal volume (L) on pressure support; <strong>RSBI <105</strong> often predicts success, though a meta-analysis found only moderate sensitivity and poor specificity. Other predictors: respiratory rate <25, negative inspiratory force more negative than −20 cmH₂O, tidal volume >5 cc/kg, minute ventilation <10 L/min, vital capacity >10 cc/kg.', ar: '<strong>مشعر التنفّس السطحي السريع (RSBI)</strong> = معدّل التنفّس ÷ الحجم المدّي (ل) على دعم الضغط؛ و<strong>RSBI <105</strong> غالباً يتنبّأ بالنجاح، رغم أنّ مراجعة شاملة وجدت حساسية متوسّطة ونوعية رديئة فقط. ومنبئات أخرى: معدّل تنفّس <25، قوة شهيق سلبية أكثر سلبية من −20 سم ماء، حجم مدّي >5 سم³/كغ، تهوية دقيقة <10 ل/د، سعة حيوية >10 سم³/كغ.' },
              { en: '<strong>Tracheostomy:</strong> consider if prolonged intubation is likely; a common evaluation point is <strong>ventilator day 7</strong>. Early-tracheostomy advocates cite decreased sedation needs, decreased airway risk, and quicker liberation.', ar: '<strong>فغر الرغامى:</strong> فكّر به إن رُجِّح التنبيب المطوّل؛ ونقطة تقييم شائعة هي <strong>اليوم السابع للتهوية</strong>. ومناصرو الفغر المبكر يذكرون انخفاض حاجة التركين، انخفاض خطر الطريق، وتحرّراً أسرع.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 7) أمراض الرئة وARDS ===================== */
    {
      id: 'pulm',
      title: { en: 'Pulmonary Pathology — PE, Pneumonia/VAP & ARDS', ar: 'أمراض الرئة — الصمّة، ذات الرئة/VAP، وARDS' },
      intro: { en: 'Source: Sabiston 22e, Ch.46 — Pulmonary Pathology (PE, Pneumonia, VAP, ARDS).', ar: 'المصدر: Sabiston ط22، فصل 46 — أمراض الرئة (الصمّة، ذات الرئة، VAP، ARDS).' },
      blocks: [
        {
          type: 'card', hy: '★ الصمّة الرئوية',
          title: { en: 'Pulmonary embolism (PE)', ar: 'الصمّة الرئوية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Two mechanisms of harm: <strong>(1) ↑PVR ± right-heart strain</strong> and <strong>(2) ↑dead-space ventilation → hypoxia</strong>.', ar: 'آليتا ضرر: <strong>(1) ↑PVR ± إجهاد القلب الأيمن</strong> و<strong>(2) ↑تهوية الحيّز الميت → نقص أكسجة</strong>.' },
              { en: '<strong>Prevention is the best weapon:</strong> early ambulation, intermittent pneumatic compression, prophylactic low-level anticoagulation in at-risk groups (nearly all surgical patients).', ar: '<strong>الوقاية أفضل سلاح:</strong> تحريك مبكر، ضغط هوائي متقطّع، تمييع وقائي منخفض في الفئات المعرّضة (تقريباً كل المرضى الجراحيين).' },
              { en: 'Treatment: supplemental O₂ + systemic anticoagulation (heparin infusion or weight-based LMWH) to prevent clot propagation. Severe cases: intubation, catheter-directed thrombolysis, pulmonary embolectomy, or ECMO.', ar: 'العلاج: أكسجين + تمييع جهازي (تسريب هيبارين أو هيبارين منخفض الوزن حسب الوزن) لمنع امتداد الخثرة. والحالات الشديدة: تنبيب، إذابة خثرة موجّهة بقثطار، استئصال صمّة رئوية، أو ECMO.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★★ ذات الرئة وVAP',
          title: { en: 'Pneumonia & ventilator-associated pneumonia', ar: 'ذات الرئة وذات الرئة المرتبطة بالمنفسة' },
          blocks: [
            { type: 'paragraph', html: {
              en: `Pneumonia = a new infiltrate on chest radiograph + fever, leukocytosis, and/or purulent secretions — but these are common in the ICU, so the clinical diagnosis is harder than it appears. <strong>Community-acquired pneumonia (CAP):</strong> a β-lactam + a macrolide; severe disease (septic shock, ventilation, or empiric MRSA/Pseudomonas) warrants sputum + blood cultures.`,
              ar: `ذات الرئة = ارتشاح جديد على صورة الصدر + حمّى، كثرة كريات بيض، و/أو إفرازات قيحية — لكنها شائعة في العناية، فالتشخيص السريري أصعب مما يبدو. <strong>ذات الرئة المكتسبة مجتمعياً (CAP):</strong> بيتالاكتام + ماكروليد؛ والمرض الشديد (صدمة إنتانية، تهوية، أو علاج تجريبي لـMRSA/الزائفة) يستدعي زرع قشع + دم.` }},
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>VAP</strong> = pneumonia diagnosed after >48 h of mechanical ventilation (the term "hospital-acquired pneumonia" is being abandoned, but VAP remains distinct). Send <strong>bronchoalveolar-lavage cultures before therapy</strong>.', ar: '<strong>VAP</strong> = ذات رئة تُشخَّص بعد >48 سا من التهوية الآلية (مصطلح «ذات الرئة المكتسبة بالمستشفى» يُهجَر، لكن VAP يبقى متمايزاً). أرسِل <strong>زروع غسالة قصبية سنخية قبل العلاج</strong>.' },
              { en: 'High risk of multidrug-resistant organisms; patients with <strong>septic shock, ARDS, ≥5 hospitalization days, and/or RRT</strong> → broad-spectrum antibiotics until cultures allow targeting, total <strong>7 days</strong>. Without these risk factors → a single agent covering Pseudomonas, other gram-negative bacilli, and methicillin-sensitive S. aureus. Local resistance patterns vary — develop guidelines with an ICU pharmacist.', ar: 'خطر عالٍ لمتعدّدة المقاومة؛ ومرضى <strong>الصدمة الإنتانية، ARDS، ≥5 أيام استشفاء، و/أو الديال</strong> → صادّات واسعة الطيف حتى تسمح الزروع بالتوجيه، إجمالاً <strong>7 أيام</strong>. وبدون عوامل الخطر هذه → عامل واحد يغطّي الزائفة وعصيّات سلبية الغرام والمكوّرة العنقودية الذهبية الحسّاسة للميثيسيلين. وأنماط المقاومة المحلية تتباين — طوّر إرشادات مع صيدلي العناية.' },
              { en: '<strong>VAP prevention bundle:</strong> head of bed <strong>30–45°</strong>, daily chlorhexidine rinses, daily sedation interruptions. The ultimate prevention is liberation from the ventilator as early as safely possible.', ar: '<strong>حزمة الوقاية من VAP:</strong> رأس السرير <strong>30–45°</strong>، مضامض كلورهيكسيدين يومية، إيقاف تركين يومي. والوقاية القصوى هي التحرّر من المنفسة بأبكر ما يأمن.' }
            ]}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ متلازمة الضائقة التنفّسية الحادة (ARDS)',
          title: { en: 'ARDS', ar: 'متلازمة الضائقة التنفّسية الحادة' },
          blocks: [
            { type: 'paragraph', html: {
              en: `ARDS = an inflammatory lung response to inciting factors (<strong>blood transfusions, sepsis, severe pancreatitis, trauma, bleeding/hypotension</strong>), characterized by <strong>decreasing oxygenation and decreased compliance (ΔV/ΔP)</strong>.`,
              ar: `ARDS = استجابة رئوية التهابية لعوامل محرّضة (<strong>نقل دم، إنتان، التهاب بنكرياس شديد، رضّ، نزف/هبوط ضغط</strong>)، تتميّز بـ<strong>تناقص الأكسجة وانخفاض المطاوعة (ΔV/ΔP)</strong>.` }},
            { type: 'table', hy: '★★ تعريف برلين',
              caption: { en: 'Berlin definition', ar: 'تعريف برلين' },
              headers: [ { en: 'Criterion', ar: 'المعيار' }, { en: 'Detail', ar: 'التفصيل' } ],
              rows: [
                [ { en: 'Imaging', ar: 'التصوير' }, { en: 'Bilateral infiltrates on chest radiograph or CT', ar: 'ارتشاحات ثنائية على صورة الصدر أو الطبقي المحوري' } ],
                [ { en: 'Oxygenation (PaO₂/FiO₂)', ar: 'الأكسجة (PaO₂/FiO₂)' }, { en: '<300 mild · <200 moderate · <100 severe', ar: '<300 خفيف · <200 متوسّط · <100 شديد' } ],
                [ { en: 'Timing', ar: 'التوقيت' }, { en: 'A known clinical insult within 7 days before diagnosis', ar: 'مُحرّض سريري معروف خلال 7 أيام قبل التشخيص' } ],
                [ { en: 'Edema origin', ar: 'منشأ الوذمة' }, { en: 'Pulmonary edema NOT explained by heart failure / fluid overload (formerly a wedge pressure; now objective assessment, e.g., ultrasound)', ar: 'وذمة رئة لا تُفسَّر بقصور قلب / فرط حمل سائلي (سابقاً ضغط إسفيني؛ والآن تقييم موضوعي، مثل الإيكو)' } ]
              ]
            },
            { type: 'info-box', variant: 'success', hy: '★★ أهداف التهوية في ARDS',
              html: {
                en: `<strong>Ventilator goals (ARDS):</strong> tidal volume <strong>6–8 cc/kg</strong> · PaO₂ <strong>55–80 mmHg</strong> or SpO₂ <strong>88–95%</strong> · plateau pressure <strong>≤30 cmH₂O</strong> · pH <strong>7.30–7.45</strong>.`,
                ar: `<strong>أهداف المنفسة (ARDS):</strong> حجم مدّي <strong>6–8 سم³/كغ</strong> · PaO₂ <strong>55–80 ملم زئبق</strong> أو SpO₂ <strong>88–95%</strong> · ضغط هضبة <strong>≤30 سم ماء</strong> · pH <strong>7.30–7.45</strong>.` }},
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Adjuncts:</strong> diuresis/optimize fluid status (↓extrapulmonary edema) is a sensible first step. Deep sedation ± neuromuscular blockade prevents ventilator asynchrony (some argue this is unnecessary if sedation is deep enough).', ar: '<strong>المُعينات:</strong> الإدرار/تحسين حالة السوائل (↓وذمة خارج الرئة) خطوة أولى حكيمة. والتركين العميق ± الحصار العصبي العضلي يمنع لاتزامن المنفسة (يجادل بعضهم أنّه غير ضروري إن كان التركين كافياً عمقاً).' },
              { en: '<strong>Prone positioning</strong> is one of the few interventions shown to reduce mortality in an RCT — use cautiously, with experienced personnel, and <strong>early</strong> in the ARDS course (proning reduces access; turning a patient with many lines is not risk-free → close nursing/ancillary coordination).', ar: '<strong>الوضع الانبطاحي</strong> من التداخلات القليلة المُثبَتة لتقليل الوفيات في تجربة معشّاة — استخدمه بحذر، بكوادر خبيرة، و<strong>باكراً</strong> في مسار ARDS (الانبطاح يقلّل الوصول؛ وتقليب مريض بخطوط كثيرة ليس بلا خطر → تنسيق تمريضي/مساعد وثيق).' },
              { en: '<strong>ECMO</strong> = final option for refractory ARDS (CESAR: reduced mortality at ECMO centers; ~25% transferred for possible ECMO did not actually receive it). The more recent <strong>EOLIA</strong> trial found no significant ECMO benefit — but it was stopped early and the benefit remains unclear; institutional algorithms likely help.', ar: '<strong>ECMO</strong> = الخيار الأخير لـARDS العصيّ (CESAR: انخفاض وفيات في مراكز ECMO؛ ~25% ممن حُوّلوا لـECMO محتمل لم يتلقّوه فعلاً). وتجربة <strong>EOLIA</strong> الأحدث لم تجد فائدة ECMO معتدّاً بها — لكنها أُوقِفت باكراً والفائدة تبقى غير واضحة؛ والخوارزميات المؤسّسية على الأرجح تُعين.' },
              { en: '<strong>No mortality benefit (improve hypoxia only):</strong> steroids, inhaled nitric oxide, inhaled epoprostenol, HFOV, alternative modes, and inverse-ratio ventilation.', ar: '<strong>بلا فائدة وفيات (تحسّن نقص الأكسجة فقط):</strong> الستيرويدات، أكسيد النتريك المستنشق، إيبوبروستينول المستنشق، HFOV، الأنماط البديلة، وتهوية النسبة العكسية.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 8) الهضمي: التغذية والقرحة والبطن المفتوح ===================== */
    {
      id: 'gi',
      title: { en: 'GI — Nutrition, Stress-Ulcer Prophylaxis & the Open Abdomen', ar: 'الهضمي — التغذية والوقاية من القرحة الكربية والبطن المفتوح' },
      intro: { en: 'Source: Sabiston 22e, Ch.46 — Nutrition, Stress Ulcer Prophylaxis, The Open Abdomen.', ar: 'المصدر: Sabiston ط22، فصل 46 — التغذية، الوقاية من القرحة الكربية، البطن المفتوح.' },
      blocks: [
        {
          type: 'card', highlight: true, hy: '★★ احتياجات التغذية',
          title: { en: 'Nutritional requirements of the critically ill', ar: 'احتياجات التغذية لدى الحرج' },
          blocks: [
            { type: 'paragraph', html: {
              en: `Energy needs are higher than baseline because acute stressors (major trauma, surgery, burns, sepsis, CHF, respiratory failure) induce a <strong>hypermetabolic, catabolic state</strong> — ↑inflammation/cytokines, weight & lean-body-mass loss. With comorbidities, bed rest, and poor oral intake, demands often exceed intake → malnutrition, poor healing, more complications.`,
              ar: `الاحتياجات الطاقية أعلى من الأساس لأنّ المُجهِدات الحادة (رضّ كبير، جراحة، حروق، إنتان، قصور قلب، قصور تنفّسي) تُحدِث <strong>حالة فرط استقلابية هدمية</strong> — ↑التهاب/سيتوكينات، فقد وزن وكتلة عضلية. ومع المراضات والراحة بالسرير وضعف التناول الفموي، تتجاوز الحاجات التناول غالباً → سوء تغذية، شفاء رديء، اختلاطات أكثر.` }},
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>2021 ASPEN guidelines:</strong> feed <strong>12–25 kcal/kg/day</strong> — a shift DOWN from prior higher-calorie targets (recent evidence shows at least no harm from lower-calorie feeding; the TARGET trial of energy-dense vs routine enteral feeding).', ar: '<strong>إرشادات ASPEN 2021:</strong> غذِّ <strong>12–25 سعرة/كغ/يوم</strong> — تحوّل نزولاً عن الأهداف الأعلى سعرات السابقة (دليل حديث يُظهِر على الأقل عدم ضرر التغذية الأقل سعرات؛ تجربة TARGET للتغذية المعوية الكثيفة الطاقة مقابل الروتينية).' },
              { en: '<strong>Protein</strong> is proportionally higher and vital for wound healing, preserving lean body mass, and immune function — though recent evidence suggests high-protein feeding may not beat lower-protein supplementation (reflected in current ASPEN guidance).', ar: '<strong>البروتين</strong> أعلى نسبياً وحيوي لشفاء الجروح، حفظ الكتلة العضلية، والوظيفة المناعية — مع أنّ دليلاً حديثاً يُلمِّح أنّ التغذية عالية البروتين قد لا تتفوّق على المتمّمة الأقل بروتيناً (ينعكس في إرشاد ASPEN الحالي).' },
              { en: '<strong>Albumin, transferrin, prealbumin are NEGATIVE acute-phase reactants</strong> — they fall with stress/trauma (↑vascular permeability, reallocated hepatic protein synthesis). ASPEN recommends AGAINST using them as nutritional proxies; interpret with the clinical course.', ar: '<strong>الألبومين والترانسفيرين والبريألبومين كواشف طور حادّ سلبية</strong> — تنخفض مع الإجهاد/الرضّ (↑النفوذية الوعائية، إعادة توزيع التخليق البروتيني الكبدي). وتوصي ASPEN <strong>ضدّ</strong> استخدامها كبدائل تغذوية؛ فسّرها مع المسار السريري.' },
              { en: 'No single modality reliably measures nutritional status — use full physical exam, clinical judgment, and ancillary data for an individualized plan. (Enteral vs parenteral nutrition is covered in Ch.34.)', ar: 'لا وسيلة منفردة تقيس الحالة التغذوية موثوقاً — استخدم فحصاً سريرياً كاملاً، حكماً سريرياً، وبيانات مساعدة لخطة مفرّدة. (التغذية المعوية مقابل الوريدية في الفصل 34.)' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★★ الوقاية من القرحة الكربية',
          title: { en: 'Stress-ulcer prophylaxis', ar: 'الوقاية من القرحة الكربية' },
          blocks: [
            { type: 'paragraph', html: {
              en: `GI mucosa is highly sensitive to hemodynamic alterations: <strong>splanchnic hypoperfusion, mucosal ischemia, reperfusion injury, decreased mucosal protection</strong> → ulcerations that may bleed or perforate. Mechanical ventilation (esp. high PEEP / high tidal volumes) ↑intrathoracic pressure → ↓venous return/right-heart filling → ↓CO. Gastric ulcerations occur in up to <strong>90%</strong> after severe trauma/hypotension, but only a small percentage bleed clinically.`,
              ar: `مخاطية الهضم شديدة الحساسية للتبدّلات الدموية: <strong>نقص تروية حشوي، إقفار مخاطي، أذية إعادة تروية، نقص الحماية المخاطية</strong> → تقرّحات قد تنزف أو تنثقب. والتهوية الآلية (خاصةً PEEP عالٍ / حجوم مدّية عالية) ↑الضغط داخل الصدر → ↓العود الوريدي/امتلاء القلب الأيمن → ↓النتاج. والتقرّحات المعدية تحدث حتى <strong>90%</strong> بعد رضّ/هبوط شديد، لكن نسبة صغيرة فقط تنزف سريرياً.` }},
            { type: 'list', style: 'fancy', items: [
              { en: 'Two classic risk factors: <strong>mechanical ventilation >48 h</strong> and <strong>coagulopathy</strong>. Other considerations: ↑intracranial pressure (<strong>Cushing ulcer</strong>), burns (<strong>Curling ulcer</strong>), high-dose corticosteroids, chronic/high-dose NSAIDs, prior gastric ulcer/GI bleed.', ar: 'عاملا خطر كلاسيكيان: <strong>تهوية آلية >48 سا</strong> و<strong>اعتلال تخثّر</strong>. واعتبارات أخرى: ↑الضغط داخل القحف (<strong>قرحة كوشينغ</strong>)، الحروق (<strong>قرحة كرلنغ</strong>)، قشرانيات سكرية عالية الجرعة، مضادات التهاب لاستيرويدية مزمنة/عالية، وقرحة معدية/نزف هضمي سابق.' },
              { en: 'Main agents: <strong>PPIs</strong> and <strong>H2-receptor antagonists</strong> (and mucosal-protective agents). Risks of acid suppression: gastric/duodenal bacterial overgrowth, aspiration pneumonia, ↑C. difficile survival. The <strong>PEPTIC</strong> RCT: no difference in mortality, length of stay, or C. difficile between PPIs and H2-blockers, but a lower rate of clinically important upper-GI bleeding with PPIs (significant H2→PPI crossover noted).', ar: 'العوامل الرئيسية: <strong>مثبّطات المضخّة (PPIs)</strong> و<strong>ضادّات مستقبل الهستامين-2</strong> (وعوامل حماية مخاطية). ومخاطر كبت الحمض: فرط نموّ جرثومي معدي/عفجي، ذات رئة استنشاقية، ↑بقاء المطثّية العسيرة. وتجربة <strong>PEPTIC</strong>: لا فرق في الوفيات أو الإقامة أو المطثّية بين PPIs وضادّات H2، لكن معدّل نزف هضمي علوي مهمّ سريرياً أقل مع PPIs (مع عبور ملحوظ من H2 إلى PPI).' },
              { en: 'Controversy over near-universal prophylaxis given improved ICU care + early enteral feeding (mucosal maintenance) → less frequent use. Given the paucity of evidence outside ventilation, coagulopathy, neurotrauma, and new steroids/NSAIDs, restricting prophylaxis to these groups may be reasonable.', ar: 'جدل حول الوقاية شبه الشاملة مع تحسّن رعاية العناية + التغذية المعوية المبكرة (صيانة مخاطية) → استخدام أقل تكراراً. ونظراً لقلّة الدليل خارج التهوية واعتلال التخثّر والرضّ العصبي والستيرويدات/مضادات الالتهاب الجديدة، قد يكون قصر الوقاية على هذه الفئات معقولاً.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ البطن المفتوح',
          title: { en: 'The open abdomen', ar: 'البطن المفتوح' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Increasingly common in the ICU; results most commonly from <strong>damage-control surgery</strong> and <strong>abdominal compartment syndrome</strong>.', ar: 'يتزايد في العناية؛ ينجم أشيع عن <strong>جراحة السيطرة على الضرر</strong> و<strong>متلازمة الحجيرة البطنية</strong>.' },
              { en: '<strong>Damage-control surgery:</strong> a technique whereby critically ill patients needing urgent surgery — most often in trauma — are taken for an abbreviated initial operation to control bleeding and contamination, with definitive repair and abdominal closure delayed until physiology (acidosis, coagulopathy, hypothermia) is corrected in the ICU.', ar: '<strong>جراحة السيطرة على الضرر:</strong> أسلوب يُؤخَذ فيه المرضى الحرجون المحتاجون لجراحة عاجلة — غالباً في الرضّ — لعمل أوّلي مختصر للسيطرة على النزف والتلوّث، مع تأجيل الإصلاح النهائي وإغلاق البطن حتى تُصحَّح الفيزيولوجيا (الحُماض، اعتلال التخثّر، انخفاض الحرارة) في العناية.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 9) الجهاز الكبدي ===================== */
    {
      id: 'hepatic',
      title: { en: 'Hepatic System — Cirrhosis & its Sequelae', ar: 'الجهاز الكبدي — التشمّع وتتالياته' },
      intro: { en: 'Source: Sabiston 22e, Ch.46 — Hepatic System (Cirrhosis, Portal HTN, Ascites, SBP, Varices, TIPS, Encephalopathy, HRS, PPHT/HPS).', ar: 'المصدر: Sabiston ط22، فصل 46 — الجهاز الكبدي (التشمّع، فرط الضغط البابي، الحبن، SBP، الدوالي، TIPS، الاعتلال الدماغي، HRS، PPHT/HPS).' },
      blocks: [
        {
          type: 'card', hy: '★ التشمّع وتصنيف الخطورة',
          title: { en: 'Cirrhosis & risk scoring', ar: 'التشمّع وتصنيف الخطورة' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Postoperative mortality climbs steeply with Child-Pugh class: nonhepatic surgery <strong>~10% (class A) → 63% (class C)</strong>. <strong>APACHE II</strong> scores can predict ICU mortality in cirrhosis.', ar: 'الوفيات بعد الجراحة ترتفع بحدّة مع صنف Child-Pugh: الجراحة غير الكبدية <strong>~10% (صنف A) → 63% (صنف C)</strong>. ومشعر <strong>APACHE II</strong> يتنبّأ بوفيات العناية في التشمّع.' },
              { en: '<strong>MELD</strong> (originally for predicting post-TIPS mortality) now guides surgical risk and transplant listing using objective variables — <strong>INR, creatinine, bilirubin</strong>. <strong>Hyponatremia</strong> independently predicts 3-month waiting-list mortality (and ascites/renal dysfunction) → the <strong>MELD-Na</strong> score (adds sodium) is now used for transplant organ allocation.', ar: '<strong>MELD</strong> (أصلاً للتنبّؤ بوفيات ما بعد TIPS) يوجّه الآن الخطر الجراحي وإدراج الزرع بمتغيّرات موضوعية — <strong>INR، الكرياتينين، البيليروبين</strong>. و<strong>نقص الصوديوم</strong> يتنبّأ مستقلاً بوفيات قائمة الانتظار خلال 3 أشهر (والحبن/الخلل الكلوي) → ومشعر <strong>MELD-Na</strong> (يضيف الصوديوم) يُستخدَم الآن لتوزيع أعضاء الزرع.' },
              { en: '<strong>Why hyponatremia matters mechanistically:</strong> cirrhotic patients who are hyponatremic have been shown to have <strong>elevated renal-artery resistance, elevated renin and aldosterone, and a reduced MAP</strong> — the very derangements that drive both ascites formation and renal failure. This links the low sodium to worse physiology rather than it being a mere number. Reported surgical-mortality series likewise climb across Child classes (one series rising to roughly <strong>45% for class C</strong>), reinforcing that decompensated cirrhosis is a major operative risk.', ar: '<strong>لماذا يهمّ نقص الصوديوم آلياً:</strong> المرضى المتشمّعون مع نقص صوديوم تبيّن أنّ لديهم <strong>مقاومة شريانية كلوية مرتفعة، رينين وألدوستيرون مرتفعين، وMAP منخفضاً</strong> — وهي ذاتها الاضطرابات التي تدفع تشكّل الحبن والقصور الكلوي. وهذا يربط الصوديوم المنخفض بفيزيولوجيا أسوأ لا بمجرّد رقم. كما ترتفع سلاسل الوفيات الجراحية المُبلَّغة عبر أصناف Child (إحدى السلاسل تبلغ نحو <strong>45% للصنف C</strong>)، مما يؤكّد أنّ التشمّع المعاوض المفقود خطر عملياتي كبير.' }
            ]}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ فرط الضغط البابي والحبن وSBP',
          title: { en: 'Portal hypertension, ascites & SBP', ar: 'فرط الضغط البابي والحبن والتهاب الصِّفاق الجرثومي العفوي' },
          blocks: [
            { type: 'paragraph', html: {
              en: `<strong>Portal hypertension</strong> begins with altered hepatic architecture (↑portal resistance) + reduced sinusoidal nitric oxide (net portal vasoconstriction), while ↑splanchnic NO (shear stress, bacterial translocation) → splanchnic vasodilation → ↓effective circulating volume + ↑portal flow. The <strong>PREDESCI</strong> trial showed β-blockers reduce decompensation (esp. ascites) in clinically significant portal hypertension; <strong>carvedilol > propranolol</strong> (β1 ↓CO + β2 splanchnic vasoconstriction + α1 blockade → ↓hepatic venous pressure gradient) and is now the β-blocker of choice.`,
              ar: `<strong>فرط الضغط البابي</strong> يبدأ ببنية كبدية متبدّلة (↑مقاومة بابية) + نقص أكسيد النتريك الجيبي (تضيّق بابي صافٍ)، بينما ↑أكسيد النتريك الحشوي (إجهاد القصّ، الانتقال الجرثومي) → توسّع حشوي → ↓الحجم الدوراني الفعّال + ↑الجريان البابي. وتجربة <strong>PREDESCI</strong> أظهرت أنّ حاصرات بيتا تقلّل التعويض المفقود (خاصةً الحبن) في فرط الضغط البابي المهمّ سريرياً؛ و<strong>الكارفيديلول > البروبرانولول</strong> (β1 ↓النتاج + β2 تضيّق حشوي + حصر α1 → ↓مدروج الضغط الوريدي الكبدي) وهو الآن حاصر بيتا المختار.` }},
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Ascites:</strong> ↓effective volume → ↑catecholamines + RAAS → Na/water retention; splanchnic vasodilation + portal HTN preferentially retain volume in the splanchnic bed → ↑hydrostatic gradient → fluid into the peritoneum. Grades: <strong>1</strong> (ultrasound only), <strong>2</strong> (abdominal distension), <strong>3</strong> (tense abdomen + fluid wave). <strong>SAAG ≥1.1 g/dL</strong> indicates portal hypertension as the cause.', ar: '<strong>الحبن:</strong> ↓الحجم الفعّال → ↑كاتيكولامينات + RAAS → احتباس صوديوم/ماء؛ والتوسّع الحشوي + فرط البابي يحتجزان الحجم تفضيلياً في الفراش الحشوي → ↑المدروج الهيدروستاتيكي → سائل إلى الصفاق. الدرجات: <strong>1</strong> (إيكو فقط)، <strong>2</strong> (انتفاخ بطني)، <strong>3</strong> (بطن مشدود + موجة سائل). و<strong>SAAG ≥1.1 غ/دل</strong> يدلّ على فرط الضغط البابي كسبب.' },
              { en: '<strong>Ascites treatment:</strong> low-salt diet, sodium restriction, diuretics — <strong>furosemide</strong> (↓Na reabsorption in the thick ascending limb) + <strong>spironolactone</strong> (aldosterone’s role). For grade 3: large-volume paracentesis + volume expansion with <strong>25% albumin (6–8 g per L removed)</strong> to prevent post-paracentesis circulatory dysfunction (renal failure, ↑mortality).', ar: '<strong>علاج الحبن:</strong> حمية قليلة الملح، تقييد صوديوم، مدرّات — <strong>فوروسيميد</strong> (↓استرداد الصوديوم في الطرف الصاعد الثخين) + <strong>سبيرونولاكتون</strong> (دور الألدوستيرون). وللدرجة 3: بزل كبير الحجم + توسيع حجمي بـ<strong>ألبومين 25% (6–8 غ لكل لتر مُزال)</strong> لمنع الخلل الدوراني بعد البزل (قصور كلوي، ↑وفيات).' },
              { en: '<strong>Spontaneous bacterial peritonitis (SBP):</strong> bacterial translocation + peritoneal fluid; nonspecific signs ± abdominal pain/GI symptoms. Diagnosis: ascites neutrophil count <strong>>250 cells/mL</strong>. Treat: supportive care + broad-spectrum IV antibiotics (per local resistance). <strong>SBP prophylaxis</strong> (ciprofloxacin or TMP-SMX) for active GI bleed, prior SBP (may be lifelong), or ascites protein <1.5 g/dL.', ar: '<strong>التهاب الصِّفاق الجرثومي العفوي (SBP):</strong> انتقال جرثومي + سائل صفاقي؛ علامات غير نوعية ± ألم بطني/أعراض هضمية. التشخيص: عدد العَدِلات في الحبن <strong>>250 خلية/مل</strong>. العلاج: داعم + صادّات وريدية واسعة (حسب المقاومة المحلية). و<strong>الوقاية من SBP</strong> (سيبروفلوكساسين أو TMP-SMX) لنزف هضمي فعّال، SBP سابق (قد تكون مدى الحياة)، أو بروتين الحبن <1.5 غ/دل.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★★ الدوالي وTIPS والاعتلال الدماغي',
          title: { en: 'Varices, TIPS & hepatic encephalopathy', ar: 'الدوالي وTIPS والاعتلال الدماغي الكبدي' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Varices:</strong> portal pressures <strong>>12 mmHg</strong> reverse portal/splanchnic flow → varices (stomach, esophagus); rupture from wall tension → variceal hemorrhage. Initial therapy: restore plasma volume with blood, <strong>antibiotics for 7 days</strong> (prevent secondary infection), and a <strong>somatostatin analogue (octreotide) for 3–5 days</strong> (splanchnic vasoconstriction ↓portal inflow). Secure the airway, then stop bleeding.', ar: '<strong>الدوالي:</strong> ضغوط بابية <strong>>12 ملم زئبق</strong> تعكس الجريان البابي/الحشوي → دوالٍ (المعدة، المريء)؛ والتمزّق من توتّر الجدار → نزف دوالي. العلاج الأوّلي: استعادة حجم البلازما بالدم، <strong>صادّات لـ7 أيام</strong> (منع عدوى ثانوية)، و<strong>نظير سوماتوستاتين (أوكتريوتيد) لـ3–5 أيام</strong> (تضيّق حشوي ↓الوارد البابي). أمّن الطريق الهوائي، ثم أوقف النزف.' },
              { en: '<strong>Balloon tamponade (Sengstaken-Blakemore tube)</strong> = temporizing: insert through mouth/naris to ~50 cm, insufflate the gastric balloon with 100 cc air, confirm subdiaphragmatic position by radiograph, fill to full (~250 cc), apply tension at the GE junction; inflate the esophageal balloon for continued bleeding (leave ≤24–48 h; longer risks esophageal ischemia/perforation). <strong>Definitive: esophageal band ligation</strong> (or sclerotherapy if banding not feasible). Prevention: nonselective β-blockade + banding.', ar: '<strong>السدّ بالبالون (أنبوب Sengstaken-Blakemore)</strong> = إجراء مؤقّت: أدخِله عبر الفم/المنخر إلى ~50 سم، انفخ البالون المعدي بـ100 سم³ هواء، أكّد الموضع تحت الحجاب بالصورة، املأه كاملاً (~250 سم³)، طبّق شدّاً عند الملتقى المريئي المعدي؛ وانفخ البالون المريئي للنزف المستمرّ (اتركه ≤24–48 سا؛ والأطول يُخاطِر بإقفار/انثقاب مريئي). و<strong>النهائي: ربط الدوالي بالحلقات</strong> (أو التصليب إن تعذّر الربط). الوقاية: حصر بيتا غير انتقائي + ربط.' },
              { en: '<strong>TIPS</strong> (refractory ascites or recurrent variceal bleeding): right internal jugular access → hepatic venogram → stent connecting the high-resistance portal system to the low-resistance hepatic/systemic system (shunts blood away from the portal circulation). Contraindications: <strong>heart failure</strong> and advanced liver disease with <strong>MELD >18</strong>. Decreases mortality in severe bleeding/ascites/hepatorenal syndrome, but causes new/worsened hepatic encephalopathy in up to <strong>20%</strong> (ammonia bypasses the liver). Reserved for refractory cases or portal-vein thrombus.', ar: '<strong>TIPS</strong> (حبن عصيّ أو نزف دوالي معاود): وصول الوداجي الباطن الأيمن → تصوير وريدي كبدي → دعامة تصل الجهاز البابي عالي المقاومة بالجهاز الكبدي/الجهازي منخفض المقاومة (تحوّل الدم بعيداً عن الدوران البابي). مضادات الاستطباب: <strong>قصور القلب</strong> وداء كبدي متقدّم مع <strong>MELD >18</strong>. يقلّل الوفيات في النزف/الحبن/المتلازمة الكبدية الكلوية الشديدة، لكنه يُحدِث اعتلالاً دماغياً كبدياً جديداً/مُتفاقِماً حتى <strong>20%</strong> (الأمونيا تتخطّى الكبد). يُحتفَظ به للحالات العصيّة أو خثرة الوريد البابي.' },
              { en: '<strong>Hepatic encephalopathy:</strong> potentially reversible neuropsychiatric abnormality from hepatic dysfunction/portal shunting; <strong>ammonia</strong> (a bowel protein-degradation byproduct, normally urea-cycled by the liver) accumulates, crosses the BBB, is converted by astrocytes to glutamine → osmotic cellular swelling/damage. Features: lethargy, disorientation, asterixis; severe → depressed consciousness, stupor. Graded 0 (none) → 4 (coma); grade ≥2 in up to 40% of cirrhotics.', ar: '<strong>الاعتلال الدماغي الكبدي:</strong> شذوذ عصبي-نفسي قابل للعكس من خلل كبدي/تحويل بابي؛ تتراكم <strong>الأمونيا</strong> (ناتج تحلّل بروتيني معوي، يدوّرها الكبد عادةً في دورة البولة)، تعبر الحاجز الدماغي، وتحوّلها النجميات لغلوتامين → تورّم/أذية خلوية تناضحية. الملامح: خمول، توهان، رعاش خافق؛ والشديد → تثبّط وعي، ذهول. الدرجات 0 (لا شيء) → 4 (سبات)؛ والدرجة ≥2 حتى 40% من المتشمّعين.' },
              { en: '<strong>Encephalopathy treatment:</strong> reduce bowel ammonia production. <strong>Lactulose</strong> (nonabsorbable disaccharide, broken down by Lactobacillus to acidify the bowel → eradicates ammonia-producing gram-negative aerobes + ↓ammonia absorption) — EASL: titrate to 2–3 bowel movements/day for prophylaxis after overt encephalopathy. <strong>Rifaximin</strong> (eradicates ammonia-generating gram-negative bacilli) is an adjunct to lactulose.', ar: '<strong>علاج الاعتلال الدماغي:</strong> قلّل إنتاج الأمونيا المعوي. <strong>اللاكتولوز</strong> (سكّر ثنائي غير ممتصّ، تكسّره العصيّات اللبنية لتحمّض الأمعاء → يستأصل الهوائيات سلبية الغرام المنتجة للأمونيا + ↓امتصاص الأمونيا) — وEASL: عايِره لـ2–3 تبرّزات/يوم للوقاية بعد اعتلال صريح. و<strong>الريفاكسيمين</strong> (يستأصل العصيّات سلبية الغرام المولّدة للأمونيا) مُعِين للّاكتولوز.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★★ المتلازمة الكبدية الكلوية وPPHT/HPS',
          title: { en: 'Hepatorenal syndrome & portopulmonary HTN', ar: 'المتلازمة الكبدية الكلوية وفرط الضغط البابي الرئوي' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Hepatorenal syndrome (HRS):</strong> renal failure in cirrhosis, typically after sepsis/hyperinflammation → splanchnic vasodilation + ↓CO → renal arterial vasoconstriction → hypoperfusion + ↓GFR (proinflammatory cytokines may also induce renal microvascular dysfunction). Major criteria: renal dysfunction in cirrhosis, unexplained by other causes, NOT responsive to diuretic withdrawal + volume expansion. Typical urine: <strong>Na <10 mmol/L</strong>, urine osmolality > plasma (tubular function preserved).', ar: '<strong>المتلازمة الكبدية الكلوية (HRS):</strong> قصور كلوي في التشمّع، عادةً بعد إنتان/فرط التهاب → توسّع حشوي + ↓نتاج → تضيّق شرياني كلوي → نقص تروية + ↓GFR (السيتوكينات الالتهابية قد تُحدِث أيضاً خللاً وعائياً مجهرياً كلوياً). المعايير الكبرى: خلل كلوي في التشمّع، غير مُفسَّر بأسباب أخرى، لا يستجيب لسحب المدرّات + توسيع الحجم. والبول النموذجي: <strong>صوديوم <10 ملمول/ل</strong>، أوزمولالية البول > البلازما (الوظيفة الأنبوبية محفوظة).' },
              { en: 'Two types: <strong>HRS-AKI</strong> (formerly type 1) = rapid deterioration over 1–2 weeks; <strong>HRS-NAKI</strong> (formerly type 2) = gradual, diuretic-resistant, from refractory ascites. Management: a splanchnic vasoconstrictor (vasopressin analogue) + volume expander (albumin). <strong>Terlipressin</strong> (vasopressin analogue) is FDA-approved first-line for HRS-AKI, continued up to 14 days after creatinine returns to baseline; the <strong>CONFIRM</strong> trial showed ↑HRS reversal with terlipressin + albumin, but risk of <strong>respiratory failure</strong> (monitor oxygen). Nonresponders/ineligible → RRT, TIPS, or liver transplant.', ar: 'نمطان: <strong>HRS-AKI</strong> (سابقاً نمط 1) = تدهور سريع خلال 1–2 أسبوع؛ <strong>HRS-NAKI</strong> (سابقاً نمط 2) = تدريجي، مقاوم للمدرّات، من حبن عصيّ. التدبير: مضيّق وعائي حشوي (نظير فازوبريسين) + موسّع حجمي (ألبومين). و<strong>التيرليبريسين</strong> (نظير فازوبريسين) مُعتمَد من FDA خطاً أول لـHRS-AKI، يُستمَرّ حتى 14 يوماً بعد عودة الكرياتينين للأساس؛ وتجربة <strong>CONFIRM</strong> أظهرت ↑عكس HRS مع تيرليبريسين + ألبومين، لكن خطر <strong>قصور تنفّسي</strong> (راقب الأكسجين). وغير المستجيبين/غير المؤهّلين → ديال، TIPS، أو زرع كبد.' },
              { en: '<strong>Portopulmonary hypertension (PPHT):</strong> suspect with portal HTN + right-heart failure from ↑pulmonary artery pressures with NORMAL pulmonary occlusion pressure (excludes left-heart failure). Pathogenesis: pulmonary vasoconstriction from ↑endothelin-1 (not metabolized by the cirrhotic liver) + ↓prostacyclin. Grades by mean PAP: mild 25–35, moderate 35–45, severe ≥45. Treatment: endothelin-receptor antagonists (bosentan), PDE-5 inhibitors (sildenafil), prostacyclin analogues (epoprostenol). <strong>Severe PPHT (mean PAP ≥45) is an ABSOLUTE contraindication to liver transplant</strong>; MELD exception points are granted for moderate PPHT to prevent reaching that stage. Up to 60% on peri-/postop therapy can later discontinue PH meds, though PPHT-exception patients have worse 1-year post-transplant mortality.', ar: '<strong>فرط الضغط البابي الرئوي (PPHT):</strong> اشتبه به مع فرط بابي + قصور قلب أيمن من ↑ضغوط الشريان الرئوي مع ضغط انسداد رئوي <strong>طبيعي</strong> (يستبعد قصور القلب الأيسر). الإمراض: تضيّق وعائي رئوي من ↑إندوثيلين-1 (لا يستقلبه الكبد المتشمّع) + ↓بروستاسيكلين. الدرجات بمتوسّط PAP: خفيف 25–35، متوسّط 35–45، شديد ≥45. العلاج: ضادّات مستقبل الإندوثيلين (بوسنتان)، مثبّطات PDE-5 (سيلدينافيل)، نظائر البروستاسيكلين (إيبوبروستينول). و<strong>PPHT الشديد (متوسّط PAP ≥45) مضادّ استطباب مطلق لزرع الكبد</strong>؛ وتُمنَح نقاط استثناء MELD لـPPHT المتوسّط لمنع بلوغ تلك المرحلة. وحتى 60% على علاج حول/بعد العمل يمكنهم لاحقاً إيقاف أدوية فرط الضغط الرئوي، رغم أنّ مرضى استثناء PPHT لديهم وفيات أسوأ بعد سنة من الزرع.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 10) الكلية والحمض–القلوي والديال ===================== */
    {
      id: 'renal',
      title: { en: 'Renal — Physiology, Acid–Base, AKI & RRT', ar: 'الكلية — الفيزيولوجيا والحمض–القلوي وAKI والديال' },
      intro: { en: 'Source: Sabiston 22e, Ch.46 — Renal (Anatomy/Physiology, Acid-Base, AKI, RRT).', ar: 'المصدر: Sabiston ط22، فصل 46 — الكلية (التشريح/الفيزيولوجيا، الحمض–القلوي، AKI، الديال).' },
      blocks: [
        {
          type: 'card', hy: '★ التشريح والفيزيولوجيا',
          title: { en: 'Anatomy & physiology', ar: 'التشريح والفيزيولوجيا' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'The kidneys are <strong><0.5% of body weight but receive 25% of CO (6 L/day)</strong>. Contained in Gerota’s fascia; superficial→deep: fibrous capsule, cortex, medulla (pyramids + papilla → minor/major calyces → renal pelvis → ureter). The <strong>nephron</strong> (functional unit) has the glomerulus + tubules (afferent arteriole enters, efferent exits).', ar: 'الكليتان <strong><0.5% من وزن الجسم لكن تتلقّيان 25% من النتاج (6 ل/يوم)</strong>. محتواتان في لفافة جيروتا؛ من السطح للعمق: محفظة ليفية، قشرة، لُبّ (أهرام + حُليمة → كؤيسات صغرى/كبرى → حويضة → حالب). و<strong>النفرون</strong> (الوحدة الوظيفية) فيه الكبيبة + الأنابيب (الشُّرَين الوارد يدخل، والصادر يخرج).' },
              { en: 'Flow is directed to the cortex for filtration (cortical PO₂ 50 mmHg) and kept low in the medulla to preserve osmotic gradients (medullary PO₂ 10–20 mmHg). Despite wide perfusion-pressure swings (<strong>80–180 mmHg</strong>), renal blood flow/GFR are <strong>autoregulated</strong> by the afferent/efferent arterioles. <strong>Normal GFR ≈ 120 mL/min</strong> (determined by flow, hydrostatic/oncotic gradients, surface area, permeability).', ar: 'يُوجَّه الجريان للقشرة للترشيح (PO₂ قشري 50 ملم زئبق) ويُبقى منخفضاً في اللُّبّ لحفظ المداريج التناضحية (PO₂ لُبّي 10–20 ملم زئبق). ورغم تأرجح ضغط التروية الواسع (<strong>80–180 ملم زئبق</strong>)، الجريان الكلوي/GFR <strong>منظَّمان ذاتياً</strong> بالشُّرَينين الوارد/الصادر. و<strong>GFR طبيعي ≈ 120 مل/د</strong> (يحدّده الجريان، المداريج الهيدروستاتيكية/الجرمية، المساحة، النفوذية).' },
              { en: 'When perfusion falls, <strong>renin</strong> (juxtaglomerular cells of the afferent arteriole) → angiotensin I (liver) → angiotensin II (lungs) → <strong>efferent arteriole vasoconstriction</strong> → ↑glomerular hydrostatic pressure → maintains GFR. <strong>Prostaglandins</strong> dilate the afferent arteriole → ↑flow → ↑GFR.', ar: 'حين تهبط التروية، <strong>الرينين</strong> (الخلايا المجاورة للكبيبة في الشُّرَين الوارد) → أنجيوتنسين I (الكبد) → أنجيوتنسين II (الرئتان) → <strong>تضيّق الشُّرَين الصادر</strong> → ↑الضغط الهيدروستاتيكي الكبيبي → يحفظ GFR. و<strong>البروستاغلاندينات</strong> توسّع الشُّرَين الوارد → ↑الجريان → ↑GFR.' },
              { en: 'Tubular handling: proximal tubule reabsorbs almost all glucose/amino acids + ~65% Na & water. Loop of Henle: descending limb (aquaporins, passive water out) + thick ascending limb (water-impermeable, reabsorbs Na/Cl, builds the medullary gradient → <strong>countercurrent multiplier</strong>, up to 1200 mOsm/L). Distal tubule/collecting duct reabsorb ions; water only with <strong>ADH</strong> (inserts apical aquaporins). (Electrolytes — Ch.33.)', ar: 'التعامل الأنبوبي: الأنبوب القريب يمتصّ تقريباً كل الغلوكوز/الأحماض الأمينية + ~65% صوديوم وماء. عروة هنله: الطرف النازل (أكوابورينات، ماء سلبي للخارج) + الطرف الصاعد الثخين (لا ينفذ الماء، يمتصّ Na/Cl، يبني المدروج اللُّبّي → <strong>المضخّم المعاكس</strong>، حتى 1200 ملي أوسمول/ل). والأنبوب البعيد/القناة الجامعة يمتصّان الأيونات؛ والماء فقط مع <strong>ADH</strong> (يُدخِل أكوابورينات قمّية). (الشوارد — الفصل 33.)' }
            ]}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ تنظيم الحمض–القلوي',
          title: { en: 'Acid–base regulation', ar: 'تنظيم الحمض–القلوي' },
          blocks: [
            { type: 'paragraph', html: {
              en: `pH is regulated by respiratory and renal systems via the <strong>carbonic acid–bicarbonate buffer</strong> (CO₂ + H₂O ⇌ carbonic acid ⇌ HCO₃⁻ + H⁺, via carbonic anhydrase). The <strong>respiratory</strong> system alters pH within hours (CO₂ expired); the <strong>renal</strong> system over days (reabsorbs HCO₃⁻ — almost all in the proximal tubule — and excretes H⁺ as hydrogen ions or ammonium). Normal: <strong>pH 7.35–7.45, PaCO₂ 35–45, HCO₃⁻ 22–26</strong>.`,
              ar: `الـpH يُنظَّم بالجهازين التنفّسي والكلوي عبر <strong>عازلة حمض الكربون–البيكربونات</strong> (CO₂ + H₂O ⇌ حمض الكربون ⇌ HCO₃⁻ + H⁺، بأنهيدراز الكربون). والجهاز <strong>التنفّسي</strong> يغيّر pH خلال ساعات (CO₂ مُخرَج)؛ والجهاز <strong>الكلوي</strong> خلال أيام (يمتصّ HCO₃⁻ — تقريباً كله في الأنبوب القريب — ويطرح H⁺ كأيونات هدروجين أو أمونيوم). والطبيعي: <strong>pH 7.35–7.45، PaCO₂ 35–45، HCO₃⁻ 22–26</strong>.` }},
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Identifying the primary disorder:</strong> the direction of pH = the disorder (acidosis/alkalosis). If <strong>PaCO₂ and pH move oppositely</strong> → primary respiratory; if <strong>pH and HCO₃⁻ move together</strong> → primary metabolic; both → mixed. Compensation always moves toward normalizing pH; if measured compensation differs from expected, suspect a mixed disorder.', ar: '<strong>تحديد الاضطراب الأولي:</strong> اتجاه pH = الاضطراب (حُماض/قُلاء). إن <strong>تحرّك PaCO₂ وpH بعكسٍ</strong> → تنفّسي أولي؛ وإن <strong>تحرّك pH وHCO₃⁻ معاً</strong> → استقلابي أولي؛ وكلاهما → مختلط. والتعويض دائماً نحو تطبيع pH؛ وإن اختلف التعويض المقيس عن المتوقّع، فاشتبه باضطراب مختلط.' },
              { en: '<strong>Respiratory acidosis</strong> (hypoventilation → ↑PaCO₂): renal compensation ↑HCO₃⁻ reabsorption — acute ΔHCO₃⁻ = ΔPaCO₂ × 0.1; chronic × 0.4. <strong>Respiratory alkalosis</strong> (↑minute ventilation): acute ΔHCO₃⁻ = ΔPaCO₂ × 0.2; chronic × 0.4.', ar: '<strong>الحُماض التنفّسي</strong> (نقص تهوية → ↑PaCO₂): التعويض الكلوي ↑امتصاص HCO₃⁻ — الحادّ ΔHCO₃⁻ = ΔPaCO₂ × 0.1؛ والمزمن × 0.4. و<strong>القُلاء التنفّسي</strong> (↑التهوية الدقيقة): الحادّ ΔHCO₃⁻ = ΔPaCO₂ × 0.2؛ والمزمن × 0.4.' },
              { en: '<strong>Metabolic acidosis</strong> (primary ↓HCO₃⁻): from added acid buffered by HCO₃⁻ (creates an organic anion → <strong>anion-gap (AG) acidosis</strong>) or HCO₃⁻ loss/dilution (Cl⁻ rises → <strong>non-AG acidosis</strong>). <strong>AG = [Na⁺] − [Cl⁻] − [HCO₃⁻]</strong> (normal 3–11). Respiratory response: ΔPaCO₂ = 1.2 × ΔHCO₃.', ar: '<strong>الحُماض الاستقلابي</strong> (↓HCO₃⁻ أولي): من حمض مُضاف تعزله HCO₃⁻ (يخلق شاردة عضوية → <strong>حُماض فجوة شاردية (AG)</strong>) أو فقد/تمديد HCO₃⁻ (يرتفع Cl⁻ → <strong>حُماض بلا فجوة</strong>). و<strong>AG = [Na⁺] − [Cl⁻] − [HCO₃⁻]</strong> (الطبيعي 3–11). والاستجابة التنفّسية: ΔPaCO₂ = 1.2 × ΔHCO₃.' },
              { en: '<strong>AG acidosis = "MUDPILES":</strong> Methanol, Uremia, Diabetic ketoacidosis, Paracetamol, Isoniazid, Lactic acidosis, Ethanol/Ethylene glycol, Salicylates. <strong>Non-AG causes:</strong> diarrhea, normal-saline infusion, renal tubular acidosis. The <strong>delta gap</strong> = (normal AG − calculated AG) − (normal HCO₃⁻ − calculated HCO₃⁻): significantly positive (>16) → coexisting metabolic alkalosis; significantly negative (<−6) → coexisting non-AG acidosis. (Simplified — other buffers exist: phosphate, hemoglobin, plasma proteins.)', ar: '<strong>حُماض الفجوة = «MUDPILES»:</strong> ميثانول، بولينا، حماض كيتوني سكّري، باراسيتامول، إيزونيازيد، حُماض لبني، إيثانول/إيثيلين غليكول، ساليسيلات. و<strong>أسباب بلا فجوة:</strong> إسهال، تسريب ملحي سوي، حُماض أنبوبي كلوي. و<strong>دلتا الفجوة</strong> = (AG الطبيعي − AG المحسوب) − (HCO₃⁻ الطبيعي − HCO₃⁻ المحسوب): موجبة بوضوح (>16) → قُلاء استقلابي مرافق؛ سالبة بوضوح (<−6) → حُماض بلا فجوة مرافق. (مبسّط — توجد عازلات أخرى: فوسفات، هيموغلوبين، بروتينات بلازما.)' },
              { en: 'Mild acidosis is well tolerated and aids O₂ unloading from hemoglobin, but worsening acidosis impairs myocardial contractility and blunts catecholamine response. <strong>Metabolic alkalosis</strong> (↑HCO₃⁻): from H⁺ loss (GI), excess bicarbonate, low-bicarbonate fluid loss (diuretics), or contraction alkalosis (volume loss → RAAS → aldosterone ↑HCO₃⁻ reabsorption + ↑H⁺ excretion). Respiratory response: ΔPaCO₂ = 0.7 × ΔHCO₃.', ar: 'الحُماض الخفيف يُتحمَّل جيداً ويُعين تحرير الأكسجين من الهيموغلوبين، لكن تفاقمه يُضعِف القلوصية القلبية ويُخمِد استجابة الكاتيكولامين. و<strong>القُلاء الاستقلابي</strong> (↑HCO₃⁻): من فقد H⁺ (هضمي)، فائض بيكربونات، فقد سائل قليل البيكربونات (مدرّات)، أو قُلاء التقلّص (فقد حجم → RAAS → ألدوستيرون ↑امتصاص HCO₃⁻ + ↑طرح H⁺). والاستجابة التنفّسية: ΔPaCO₂ = 0.7 × ΔHCO₃.' }
            ]}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ الأذية الكلوية الحادة (AKI)',
          title: { en: 'Acute kidney injury (AKI)', ar: 'الأذية الكلوية الحادة' },
          blocks: [
            { type: 'info-box', variant: 'warning', hy: '★ تعريف AKI ومراحله',
              html: {
                en: `<strong>AKI definition (any of):</strong> serum creatinine ↑ <strong>≥3 mg/dL over 48 h</strong>, creatinine ↑ <strong>≥1.5× baseline over 7 days</strong>, or urine output <strong><0.5 cc/kg/h over 6 h</strong>. <strong>Stages:</strong> 1 = Cr 1.5–1.9× baseline; 2 = 2.0–2.9× baseline; 3 = ≥3× baseline OR initiation of RRT.`,
                ar: `<strong>تعريف AKI (أيٌّ مما يلي):</strong> كرياتينين مصل ↑ <strong>≥3 ملغ/دل خلال 48 سا</strong>، أو كرياتينين ↑ <strong>≥1.5× الأساس خلال 7 أيام</strong>، أو صبيب بولي <strong><0.5 سم³/كغ/سا خلال 6 سا</strong>. و<strong>المراحل:</strong> 1 = كرياتينين 1.5–1.9× الأساس؛ 2 = 2.0–2.9× الأساس؛ 3 = ≥3× الأساس أو بدء الديال.` }},
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>KDIGO prevention:</strong> ensure adequate volume resuscitation with <strong>crystalloids (not colloids)</strong>, avoid hypoglycemia and nephrotoxins, and give IV fluids with contrast if at high risk for contrast-induced nephropathy.', ar: '<strong>الوقاية بمعايير KDIGO:</strong> أمّن إنعاشاً حجمياً كافياً بـ<strong>بلّورانيات (لا غرويات)</strong>، تجنّب نقص السكّر والسموم الكلوية، وأعطِ سوائل وريدية مع التباين إن كان الخطر عالياً لاعتلال الكلية بالتباين.' },
              { en: '<strong>RRT is indicated</strong> for toxin removal or AKI with severe complications: <strong>hyperkalemia, acidosis, or fluid overload</strong>. On timing: a multinational RCT comparing early (within hours) vs standard-criteria RRT found <strong>no mortality difference</strong> and higher dialysis dependence + adverse events in the early group.', ar: '<strong>يُستطَب الديال</strong> لإزالة السموم أو AKI مع اختلاطات شديدة: <strong>فرط بوتاسيوم، حُماض، أو فرط حمل سائلي</strong>. وبخصوص التوقيت: تجربة معشّاة متعدّدة الدول قارنت المبكر (خلال ساعات) مقابل الديال بالمعايير المعيارية فوجدت <strong>لا فرق في الوفيات</strong> واعتماداً أعلى على الديال + أحداث ضائرة في المجموعة المبكرة.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★★ المعالجة بالاستبدال الكلوي (RRT)',
          title: { en: 'Renal replacement therapy (RRT)', ar: 'المعالجة بالاستبدال الكلوي' },
          blocks: [
            { type: 'paragraph', html: {
              en: `Broadly: <strong>hemodialysis</strong> (continuous vs intermittent) and <strong>peritoneal dialysis</strong>. <strong>CRRT is indicated for patients who cannot tolerate large hemodynamic changes.</strong> Basic flow: blood → pump → semipermeable-membrane filter (fluid/solutes removed as "effluent") → back to patient. Three removal mechanisms: <strong>ultrafiltration</strong> (fluid across a pressure gradient), <strong>convection</strong> ("solute drag" with high fluid flow), <strong>diffusion</strong> (solutes down a concentration gradient, requiring a dialysate).`,
              ar: `عموماً: <strong>الديال الدموي</strong> (مستمرّ مقابل متقطّع) و<strong>الديال الصفاقي</strong>. و<strong>CRRT يُستطَب لمن لا يحتملون تبدّلات دموية كبيرة.</strong> الجريان الأساسي: دم → مضخّة → مرشّح بغشاء نصف نفوذ (يُزال السائل/الذائبات كـ«راشح») → عودة للمريض. وثلاث آليات إزالة: <strong>الترشيح الفائق</strong> (سائل عبر مدروج ضغط)، <strong>الحمل</strong> («جرّ الذائبات» مع جريان سائل عالٍ)، <strong>الانتشار</strong> (ذائبات حسب مدروج التركيز، يتطلّب سائل ديال).` }},
            { type: 'table', hy: '★ أنماط الديال المستمرّ',
              caption: { en: 'Modalities of RRT', ar: 'أنماط المعالجة بالاستبدال الكلوي' },
              headers: [ { en: 'Mode', ar: 'النمط' }, { en: 'Mechanism', ar: 'الآلية' } ],
              rows: [
                [ 'SCUF', { en: 'Slow continuous ultrafiltration — ultrafiltration only; slow blood flow → little/no convection; removes FLUID', ar: 'ترشيح فائق بطيء مستمرّ — ترشيح فقط؛ جريان بطيء → حمل قليل/معدوم؛ يزيل السائل' } ],
                [ 'CVVH', { en: 'Continuous venovenous hemofiltration — high blood flow → fast ultrafiltration + convection (all molecule sizes, electrolyte/acid clearance); needs replacement fluid (pre-filter ↓clearance/↓clotting; post-filter ↑clearance/↑clotting; usually both)', ar: 'ترشيح دموي وريدي وريدي مستمرّ — جريان عالٍ → ترشيح سريع + حمل (كل الأحجام، تصفية شوارد/حمض)؛ يحتاج سائل تعويض (قبل المرشّح ↓التصفية/↓التخثّر؛ بعده ↑التصفية/↑التخثّر؛ غالباً كلاهما)' } ],
                [ 'CVVHD', { en: 'Continuous venovenous hemodialysis — adds dialysate → diffusion clearance; no large fluid loss → no replacement fluid needed', ar: 'ديال دموي وريدي وريدي مستمرّ — يضيف سائل ديال → تصفية بالانتشار؛ لا فقد سائل كبير → لا حاجة لسائل تعويض' } ],
                [ 'CVVHDF', { en: 'Continuous venovenous hemodiafiltration — a combination of all modes', ar: 'ترشيح-ديال دموي وريدي وريدي مستمرّ — مزيج كل الأنماط' } ],
                [ 'iHD', { en: 'Intermittent hemodialysis — diffusion (± fluid removal) at much higher blood flow over a shorter time → more hemodynamic fluctuation than CRRT', ar: 'ديال دموي متقطّع — انتشار (± إزالة سائل) بجريان أعلى بكثير لمدة أقصر → تذبذب دموي أكثر من CRRT' } ]
              ]
            }
          ]
        }
      ]
    },

    /* ===================== 11) الجهاز الدموي ===================== */
    {
      id: 'heme',
      title: { en: 'Hematologic — Transfusion, VET, HIT & VTE', ar: 'الدموي — النقل، اختبار المرونة، HIT، والخثار الوريدي' },
      intro: { en: 'Source: Sabiston 22e, Ch.46 — Hematologic System (Transfusion, Viscoelastic Testing, HIT, VTE).', ar: 'المصدر: Sabiston ط22، فصل 46 — الجهاز الدموي (النقل، الاختبار اللزج المرن، HIT، الخثار الوريدي).' },
      blocks: [
        {
          type: 'card', hy: '★★ استراتيجيات النقل',
          title: { en: 'Transfusion strategies', ar: 'استراتيجيات النقل' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Anemia is common (anemia of chronic disease + frequent phlebotomy; in the surgical ICU also trauma & GI bleeding). Evidence supports a <strong>restrictive strategy: transfuse to Hb 7 g/dL</strong>. A higher goal in GI bleed and TBI is NOT supported; the one population where <strong>Hb 8 g/dL</strong> may make sense is <strong>stable cardiovascular disease</strong>.', ar: 'فقر الدم شائع (فقر دم الداء المزمن + سحب دم متكرّر؛ وفي العناية الجراحية أيضاً الرضّ والنزف الهضمي). والدليل يدعم <strong>استراتيجية مقيّدة: انقل لهدف هيموغلوبين 7 غ/دل</strong>. وهدف أعلى في النزف الهضمي وأذية الدماغ الرضّية غير مدعوم؛ والفئة الوحيدة التي قد يصحّ فيها <strong>هيموغلوبين 8 غ/دل</strong> هي <strong>الداء القلبي الوعائي المستقرّ</strong>.' },
              { en: '<strong>Transfusion complications:</strong> allergic/anaphylactic reactions, fluid overload, iron overload, blood-borne infection transmission, transfusion-related acute lung injury (TRALI), immunosuppression, hypersensitivity, and life-threatening hemolysis from <strong>ABO incompatibility</strong>.', ar: '<strong>اختلاطات النقل:</strong> تفاعلات تحسّسية/تأقية، فرط حمل سائلي، فرط حمل حديد، نقل عدوى منقولة بالدم، أذية رئة حادة مرتبطة بالنقل (TRALI)، كبت مناعي، فرط حساسية، وانحلال دم مهدّد للحياة من <strong>عدم توافق ABO</strong>.' },
              { en: '<strong>A declining hemoglobin is a LATE sign of active bleeding.</strong> In trauma/suspected bleeding, transfuse based on clinical parameters (tachycardia, hypotension, lactate) and pursue hemostasis. Balance component therapy (consider whole blood if available); in massive transfusion, TEG may help.', ar: '<strong>انخفاض الهيموغلوبين علامة متأخّرة على النزف الفعّال.</strong> وفي الرضّ/النزف المشتبه، انقل وفق المعايير السريرية (تسرّع قلب، هبوط، لاكتات) واسعَ للإرقاء. ووازِن العلاج بالمكوّنات (فكّر بالدم الكامل إن توفّر)؛ وفي النقل الكتلي قد يُعين TEG.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ الاختبار اللزج المرن (VET: TEG/ROTEM)',
          title: { en: 'Viscoelastic testing (TEG/ROTEM)', ar: 'الاختبار اللزج المرن (TEG/ROTEM)' },
          blocks: [
            { type: 'paragraph', html: {
              en: `VET (TEG or ROTEM) assesses whole-blood clotting; devised in the 1950s but limited until the 1980s made it practical. Its advantage over conventional tests (PT/INR, PTT, platelet count, fibrinogen) is a <strong>real-time functional assay of clot formation, propagation, strength, and lysis</strong>. Classic TEG: a pin in a blood sample oscillates; as the clot slows it, a transducer traces the thromboelastogram (the newer TEG 6s vibrates the sample with a light detector).`,
              ar: `الاختبار اللزج المرن (TEG أو ROTEM) يقيّم تخثّر الدم الكامل؛ ابتُكِر في الخمسينيات لكنه ظلّ محدوداً حتى جعلته الثمانينيات عملياً. وميزته على الاختبارات التقليدية (PT/INR، PTT، عدد الصفيحات، الفيبرينوجين) أنّه <strong>مقايسة وظيفية آنية لتشكّل الخثرة وانتشارها وقوّتها وانحلالها</strong>. وTEG الكلاسيكي: دبّوس في عيّنة دم يتذبذب؛ وعندما تُبطئه الخثرة، يرسم محوّل المخطّط اللزج المرن (والأحدث TEG 6s يهزّ العيّنة مع كاشف ضوئي).` }},
            { type: 'table', hy: '★ معالم المخطّط اللزج المرن',
              caption: { en: 'Thromboelastogram parameters (Fig. 46.1)', ar: 'معالم المخطّط اللزج المرن (الشكل 46.1)' },
              headers: [ { en: 'Parameter', ar: 'المَعلَم' }, { en: 'Meaning → action', ar: 'المعنى → الإجراء' } ],
              rows: [
                [ { en: 'R time', ar: 'زمن R' }, { en: 'Time to clot formation; prolonged → give plasma (FFP)', ar: 'زمن تشكّل الخثرة؛ المُطال → أعطِ بلازما (FFP)' } ],
                [ { en: 'α angle', ar: 'زاوية α' }, { en: 'Clot propagation; low angle → give cryoprecipitate', ar: 'انتشار الخثرة؛ زاوية منخفضة → أعطِ راسب بردي' } ],
                [ { en: 'Maximum amplitude (MA)', ar: 'السعة العظمى (MA)' }, { en: 'Clot strength = platelet function; low → give platelets', ar: 'قوّة الخثرة = وظيفة الصفيحات؛ المنخفضة → أعطِ صفيحات' } ],
                [ { en: 'LY30', ar: 'LY30' }, { en: 'Thrombolysis (% width decrease at 30 min); high → give tranexamic acid', ar: 'انحلال الخثرة (% نقص العرض عند 30 دقيقة)؛ المرتفع → أعطِ حمض ترانيكساميك' } ]
              ]
            },
            { type: 'paragraph', html: {
              en: `ROTEM evolved from TEG with different parameters/reagents. Data in emergency-general-surgery patients are emerging; trauma data (esp. massive exsanguination) keep accumulating. VET may be <strong>most useful after hemorrhage control in the ICU</strong>, where residual clot dysfunction can be uncovered and treated. The <strong>2020 EAST guidelines conditionally recommend</strong> VET in bleeding trauma, surgical, and ICU patients with suspected coagulopathy.`,
              ar: `الـROTEM تطوّر عن TEG بمعالم/كواشف مختلفة. وبيانات مرضى جراحة الطوارئ العامة ناشئة؛ وبيانات الرضّ (خاصةً النزف الكتلي) تتراكم. وقد يكون الاختبار <strong>أنفع بعد السيطرة على النزف في العناية</strong>، حيث يُكشَف خلل الخثرة المتبقّي ويُعالَج. و<strong>إرشادات EAST 2020 توصي شرطياً</strong> به في مرضى الرضّ/الجراحة/العناية النازفين المشتبه باعتلال تخثّرهم.` }}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ قلّة الصفيحات بالهيبارين (HIT)',
          title: { en: 'Heparin-induced thrombocytopenia (HIT)', ar: 'قلّة الصفيحات المُحدَثة بالهيبارين' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'A life-threatening complication in <strong>1–5%</strong> of patients exposed to any heparin form. The patient makes platelet-activating <strong>IgG antibodies to the heparin–platelet-factor-4 (PF4) complex</strong>; these immune complexes release prothrombotic molecules (propagating platelet consumption); the reticuloendothelial system clears them → thrombocytopenia.', ar: 'اختلاط مهدّد للحياة في <strong>1–5%</strong> من المعرّضين لأي شكل هيبارين. ينتج المريض <strong>أضداد IgG مفعّلة للصفيحات ضدّ معقّد الهيبارين–عامل الصفيحات 4 (PF4)</strong>؛ وهذه المعقّدات المناعية تحرّر جزيئات مُخثِّرة (تُديم استهلاك الصفيحات)؛ والجهاز الشبكي البطاني يصفّيها → قلّة صفيحات.' },
              { en: 'Diagnosis needs classic clinical signs + appropriately timed heparin exposure → the "<strong>4 Ts score</strong>": Thrombocytopenia, Timing, Thrombosis/systemic events, oTher causes. Classic features: thrombocytopenia <strong>>50% drop</strong> (10% have a 30–50% drop); most suspicious timing <strong>5–10 days</strong> from exposure (faster if previously exposed); <strong>25–68% have a thrombotic event</strong> (may precede thrombocytopenia); consider other, more plausible causes.', ar: 'التشخيص يحتاج علامات سريرية كلاسيكية + تعرّضاً للهيبارين موقوتاً → «<strong>مشعر 4 Ts</strong>»: قلّة الصفيحات (Thrombocytopenia)، التوقيت (Timing)، الخثار/الأحداث الجهازية (Thrombosis)، وأسباب أخرى (oTher). والملامح الكلاسيكية: قلّة صفيحات <strong>هبوط >50%</strong> (10% لديهم هبوط 30–50%)؛ والتوقيت الأكثر اشتباهاً <strong>5–10 أيام</strong> من التعرّض (أسرع إن سبق التعرّض)؛ و<strong>25–68% لديهم حدث خثاري</strong> (قد يسبق قلّة الصفيحات)؛ وفكّر بأسباب أخرى أرجح.' },
              { en: '<strong>Laboratory:</strong> begin with <strong>ELISA</strong> (sensitive, not specific) — if negative, HIT is ruled out; if positive, confirm with the <strong>serotonin-release assay</strong> (gold standard, but less available, reference lab).', ar: '<strong>المخبر:</strong> ابدأ بـ<strong>ELISA</strong> (حسّاس، غير نوعي) — إن كان سلبياً، يُستبعَد HIT؛ وإن كان إيجابياً، أكّد بـ<strong>مقايسة تحرّر السيروتونين</strong> (المعيار الذهبي، لكنه أقل توفّراً، مخبر مرجعي).' },
              { en: '<strong>Management by 4 Ts:</strong> low probability → continue heparin, seek other causes. Intermediate/high → <strong>stop ALL heparin, start a direct thrombin inhibitor (DTI: argatroban or bivalirudin)</strong>, and test further. Although >40% of ICU patients develop thrombocytopenia, HIT is rarely the cause (incidence 0.02–0.45%); yet HIT mortality reaches 14.5–25%. With any clinical suspicion, avoid all heparin until a definitive diagnosis.', ar: '<strong>التدبير بمشعر 4 Ts:</strong> احتمال منخفض → أكمِل الهيبارين، ابحث عن أسباب أخرى. ومتوسّط/عالٍ → <strong>أوقف كل الهيبارين، ابدأ مثبّط ثرومبين مباشر (DTI: أرغاتروبان أو بيفاليرودين)</strong>، واختبر أكثر. ومع أنّ >40% من مرضى العناية يصابون بقلّة صفيحات، فـHIT نادراً سببها (حدوث 0.02–0.45%)؛ ومع ذلك وفيات HIT تبلغ 14.5–25%. ومع أي اشتباه سريري، تجنّب كل الهيبارين حتى التشخيص النهائي.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★★ الانصمام الخثاري الوريدي (VTE)',
          title: { en: 'Venous thromboembolism (VTE)', ar: 'الانصمام الخثاري الوريدي' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Critically ill patients have all of <strong>Virchow’s triad</strong> (endothelial injury, venous stasis, hypercoagulability) → high VTE risk; a preventable, common, often silent cause of death. All ICU admissions should be assessed and prophylaxed (ACCP guidelines). Delays >24 h in pharmacologic prophylaxis after ICU admission triple VTE formation after major trauma.', ar: 'المرضى الحرجون لديهم كل <strong>ثالوث فيرشو</strong> (أذية بطانية، ركود وريدي، فرط تخثّر) → خطر VTE عالٍ؛ سبب وفاة قابل للوقاية، شائع، غالباً صامت. وكل قبول للعناية يجب أن يُقيَّم ويُوقى (إرشادات ACCP). والتأخّر >24 سا في الوقاية الدوائية بعد القبول يُضاعِف تشكّل VTE ثلاثاً بعد الرضّ الكبير.' },
              { en: '<strong>Absolute contraindications to chemoprophylaxis:</strong> active bleeding/intracranial hemorrhage, coagulopathy, severe thrombocytopenia. <strong>Relative</strong> (case-by-case): recent GI bleed, recent surgery, moderate thrombocytopenia. At minimum provide <strong>mechanical prophylaxis (intermittent pneumatic compression)</strong> — promotes venous flow + activates tissue plasminogen/local fibrinolysis. When no absolute contraindication, chemoprophylaxis is preferred (superior to mechanical for DVT/PE prevention).', ar: '<strong>مضادات الاستطباب المطلقة للوقاية الدوائية:</strong> نزف فعّال/نزف داخل القحف، اعتلال تخثّر، قلّة صفيحات شديدة. و<strong>النسبية</strong> (حالة بحالة): نزف هضمي حديث، جراحة حديثة، قلّة صفيحات متوسّطة. وكحدّ أدنى وفّر <strong>وقاية ميكانيكية (ضغط هوائي متقطّع)</strong> — تعزّز الجريان الوريدي + تفعّل بلازمينوجين النسيج/الانحلال الفيبريني الموضعي. وعند غياب مضادّ مطلق، الوقاية الدوائية مفضّلة (متفوّقة على الميكانيكية للوقاية من DVT/PE).' },
              { en: '<strong>TBI</strong> is the most-discussed contraindication (fear of worsening hemorrhage), but evidence shows that in most cases — esp. mild TBI — <strong>early chemoprophylaxis (24–72 h)</strong> decreases thromboembolic events without ↑neurosurgical intervention/death. In patients needing neurosurgery on presentation, early prophylaxis was associated with ↑risk of repeat neurosurgery, but delays also ↑thromboembolic events → decide after trauma-surgeon + neurosurgeon discussion.', ar: '<strong>أذية الدماغ الرضّية</strong> هي مضادّ الاستطباب الأكثر نقاشاً (خوف تفاقم النزف)، لكنّ الدليل يُظهِر أنّه في معظم الحالات — خاصةً الخفيفة — <strong>الوقاية الدوائية المبكرة (24–72 سا)</strong> تقلّل الأحداث الخثارية دون ↑التداخل العصبي الجراحي/الوفاة. وفي المحتاجين لجراحة عصبية عند التظاهر، ارتبطت الوقاية المبكرة بـ↑خطر إعادة الجراحة العصبية، لكن التأخّر أيضاً ↑الأحداث الخثارية → قرّر بعد نقاش جرّاح الرضّ + جرّاح الأعصاب.' },
              { en: '<strong>LMWH > unfractionated heparin</strong> for DVT prevention but is renally excreted (consider in AKI/renal failure). Obesity and proinflammatory states (sepsis) raise prophylaxis-failure rates → <strong>anti-Xa-guided LMWH dosing</strong> is effective and increasingly mainstream. If chemoprophylaxis is contraindicated long-term, consider an <strong>IVC filter</strong> to prevent large DVT embolization / clinically significant PE.', ar: '<strong>الهيبارين منخفض الوزن > غير المجزّأ</strong> للوقاية من DVT لكنه يُطرَح كلوياً (راعِه في AKI/القصور الكلوي). والبدانة والحالات الالتهابية (الإنتان) ترفع معدّلات فشل الوقاية → <strong>جرعة الهيبارين منخفض الوزن الموجّهة بـanti-Xa</strong> فعّالة وتتزايد شيوعاً. وإن كانت الوقاية الدوائية مضادّة الاستطباب طويلاً، فكّر بـ<strong>مرشّح الوريد الأجوف السفلي</strong> لمنع انصمام DVT الكبير / PE المهمّ سريرياً.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 12) الجهاز الصمّاوي ===================== */
    {
      id: 'endocrine',
      title: { en: 'Endocrine — Glucose, Adrenal & Thyroid', ar: 'الصمّاوي — السكّر والكظر والدرق' },
      intro: { en: 'Source: Sabiston 22e, Ch.46 — Endocrine System (Glucose Control, CIRCI, Thyroid Dysfunction).', ar: 'المصدر: Sabiston ط22، فصل 46 — الجهاز الصمّاوي (ضبط السكّر، CIRCI، خلل الدرق).' },
      blocks: [
        {
          type: 'card', highlight: true, hy: '★★ ضبط السكّر',
          title: { en: 'Glucose control', ar: 'ضبط السكّر' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Stress hyperglycemia</strong> (hyperglycemia + insulin resistance in acute illness) occurs in up to <strong>50%</strong> of ICU patients — driven by ↑catecholamines/cortisol (↑hepatic gluconeogenesis) and inflammatory cytokines (insulin resistance). Some hyperglycemia may be protective (↑cell plasticity/ischemic resistance), but higher/chronic levels ↑morbidity and mortality.', ar: '<strong>فرط سكّر الإجهاد</strong> (فرط سكّر + مقاومة إنسولين في المرض الحاد) يحدث حتى <strong>50%</strong> من مرضى العناية — مدفوعاً بـ↑الكاتيكولامينات/الكورتيزول (↑استحداث السكّر الكبدي) والسيتوكينات الالتهابية (مقاومة إنسولين). وبعض فرط السكّر قد يكون واقياً (↑لدونة الخلية/مقاومة الإقفار)، لكن المستويات الأعلى/المزمنة ↑المراضة والوفيات.' },
              { en: 'The landmark <strong>NICE-SUGAR</strong> trial: tight control (81–108 mg/dL) had <strong>HIGHER mortality</strong> than a liberal target (<180 mg/dL), attributed to more hypoglycemia. Key principles: prevent severe hyperglycemia, prevent hypoglycemia, and (most importantly) prevent large glucose fluctuations. Current standard: some glucose control, <strong>target <180 mg/dL</strong>.', ar: 'تجربة <strong>NICE-SUGAR</strong> المِفصلية: الضبط المشدّد (81–108 ملغ/دل) كان <strong>أعلى وفياتٍ</strong> من الهدف المتساهل (<180 ملغ/دل)، يُعزى لنقص سكّر أكثر. والمبادئ الأساسية: امنع فرط السكّر الشديد، امنع نقص السكّر، و(الأهمّ) امنع تأرجح السكّر الكبير. والمعيار الحالي: بعض الضبط، <strong>استهدف <180 ملغ/دل</strong>.' },
              { en: '<strong>Continuous glucose monitors</strong> (the next frontier; emergency-approved during the pandemic) have NOT improved glycemic control (preventing hyperglycemia) but DO reduce hypoglycemia rates.', ar: '<strong>مراقبات السكّر المستمرّة</strong> (الحدود التالية؛ مُعتمَدة طوارئ أثناء الجائحة) لم تُحسّن ضبط السكّر (منع فرط السكّر) لكنها تقلّل معدّلات نقص السكّر.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★★ قصور الكظر في المرض الحرج (CIRCI)',
          title: { en: 'Critical-illness adrenal insufficiency (CIRCI)', ar: 'قصور الكظر المرتبط بالمرض الحرج' },
          blocks: [
            { type: 'paragraph', html: {
              en: `The stress response is run by the <strong>hypothalamic-pituitary-adrenal (HPA) axis</strong>: hypothalamic CRH → anterior-pituitary ACTH → adrenal-cortex cortisol (circadian, peaking in the early morning; cortisol negatively feeds back on hypothalamus/pituitary). Critical illness brings a <strong>loss of circadian rhythm, ↓cortisol synthesis/availability, tissue cortisol resistance, and inhibited ACTH</strong>. <strong>CIRCI</strong> = relative impairment of the HPA axis during critical illness.`,
              ar: `استجابة الإجهاد يديرها <strong>المحور الوطائي-النخامي-الكظري (HPA)</strong>: CRH وطائي → ACTH نخامي أمامي → كورتيزول قشر الكظر (نظمي يومي، ذروته في الصباح الباكر؛ والكورتيزول يثبّط الوطاء/النخامى رجعياً). والمرض الحرج يجلب <strong>فقد النظم اليومي، ↓تخليق/توفّر الكورتيزول، مقاومة نسيجية له، وتثبيط ACTH</strong>. و<strong>CIRCI</strong> = خلل نسبي في محور HPA أثناء المرض الحرج.` }},
            { type: 'list', style: 'fancy', items: [
              { en: 'Guidelines (low-quality evidence): start <strong>stress-dose steroids</strong> in septic shock not responsive to fluid + on moderate-to-high-dose vasopressors. Patients on chronic steroids for HPA-axis pathology also need stress-dose steroids (cannot mount a response); those on chronic steroids for non-HPA reasons get their home-equivalent dose ± a stress dose at provider discretion.', ar: 'الإرشادات (دليل منخفض الجودة): ابدأ <strong>ستيرويدات بجرعة إجهاد</strong> في الصدمة الإنتانية غير المستجيبة للسوائل + على رافعات بجرعة متوسّطة-عالية. والمرضى على ستيرويدات مزمنة لمرض محور HPA يحتاجون أيضاً جرعة إجهاد (لا يستطيعون الاستجابة)؛ ومن هم على ستيرويدات مزمنة لأسباب غير HPA يأخذون مكافئ جرعتهم المنزلية ± جرعة إجهاد حسب تقدير المقدّم.' },
              { en: 'Recommended course: <strong>"long and low" — IV hydrocortisone <400 mg/day for ≥3 days</strong>. Steroid effects on mortality in septic shock are mixed, but they may shorten shock duration. Guidelines suggest testing with a <strong>high-dose ACTH stimulation test</strong> (though not typically done in practice).', ar: 'المسار الموصى به: <strong>«طويل ومنخفض» — هيدروكورتيزون وريدي <400 ملغ/يوم لـ≥3 أيام</strong>. وآثار الستيرويد على وفيات الصدمة الإنتانية متباينة، لكنها قد تقصّر مدة الصدمة. والإرشادات تقترح الاختبار بـ<strong>اختبار تحفيز ACTH عالي الجرعة</strong> (رغم أنّه لا يُجرى عادةً عملياً).' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ خلل الدرق',
          title: { en: 'Thyroid dysfunction', ar: 'خلل الدرق' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Pituitary <strong>TSH</strong> → thyroid <strong>T4</strong> → activated <strong>T3</strong> (negative feedback on TSH). TSH is the most reliable thyroid test, BUT it is a <strong>negative acute-phase reactant</strong> — often falsely depressed/inaccurate in acute illness.', ar: 'الـ<strong>TSH</strong> النخامي → <strong>T4</strong> درقي → <strong>T3</strong> مُفعَّل (تلقيم راجع سالب على TSH). والـTSH أوثق اختبار درقي، لكنه <strong>كاشف طور حادّ سلبي</strong> — غالباً مُنخفِض زوراً/غير دقيق في المرض الحاد.' },
              { en: '<strong>Hyperthyroidism is split by where the problem sits:</strong> <strong>primary</strong> = the gland itself is overactive (excess thyroid hormone output, e.g., Graves), whereas <strong>secondary</strong> = the drive is abnormal, i.e., HPA-axis (hypothalamic–pituitary) dysfunction pushing the gland. Naming the level matters because it points the workup at the gland versus the pituitary/hypothalamus.', ar: '<strong>يُصنَّف فرط الدرق بحسب موقع الخلل:</strong> <strong>أولي</strong> = الغدة نفسها مفرطة النشاط (إنتاج زائد لهرمون الدرق، مثل غريفز)، بينما <strong>ثانوي</strong> = الحافز شاذّ، أي خلل في محور HPA (الوطائي–النخامي) يدفع الغدة. وتحديد المستوى مهمّ لأنه يوجّه الاستقصاء نحو الغدة مقابل النخامى/الوطاء.' },
              { en: '<strong>Thyroid storm:</strong> a rare hyperthyroid form (<0.2% of hospitalized patients) with <strong>40% mortality</strong>. Common causes: Graves disease, amiodarone-associated thyrotoxicosis, infection. Symptoms: hyperpyrexia, agitation/delirium, tachycardia, high-output heart failure. Treat: <strong>β-blockers (propranolol = drug of choice)</strong> for tachycardia/agitation + antithyroid drugs (methimazole or propylthiouracil).', ar: '<strong>العاصفة الدرقية:</strong> شكل فرط درقي نادر (<0.2% من المنوّمين) بوفيات <strong>40%</strong>. وأسباب شائعة: داء غريفز، فرط درق مرتبط بالأميودارون، عدوى. الأعراض: فرط حرارة، هياج/هذيان، تسرّع قلب، قصور قلب عالي النتاج. العلاج: <strong>حاصرات بيتا (البروبرانولول = الدواء المختار)</strong> للتسرّع/الهياج + أدوية مضادة للدرق (ميثيمازول أو بروبيل ثيويوراسيل).' },
              { en: '<strong>Hypothyroidism</strong> is rare in critical illness (autoimmune thyroiditis, HPA-axis dysfunction, drug-induced); symptoms: fatigue, muscle cramps, constipation; ↑risk of pericardial/pleural effusion (↑capillary permeability). A severe form is <strong>myxedema coma</strong> (hypothyroidism + depressed mental status) → treat with steroids (if adrenal insufficiency also suspected) + thyroid hormone supplementation.', ar: '<strong>قصور الدرق</strong> نادر في المرض الحرج (التهاب درق مناعي ذاتي، خلل محور HPA، دوائي المنشأ)؛ الأعراض: تعب، تشنّجات عضلية، إمساك؛ ↑خطر انصباب تاموري/جنبي (↑النفوذية الشعرية). وشكل شديد هو <strong>السبات الوذمي المخاطي</strong> (قصور درق + تثبّط وعي) → عالِج بستيرويدات (إن اشتُبه بقصور كظر أيضاً) + تعويض هرمون درقي.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 13) الأخماج والإنتان ===================== */
    {
      id: 'id',
      title: { en: 'Infectious Diseases — Sepsis & Nosocomial Infections', ar: 'الأخماج — الإنتان والإنتانات المُستشفَوية' },
      intro: { en: 'Source: Sabiston 22e, Ch.46 — Infectious Diseases (General Principles, Sepsis, Nosocomial: VAP, CLABSI, CAUTI, C. difficile).', ar: 'المصدر: Sabiston ط22، فصل 46 — الأخماج (مبادئ عامة، الإنتان، المُستشفَوية: VAP، CLABSI، CAUTI، المطثّية العسيرة).' },
      blocks: [
        {
          type: 'card', hy: '★ المبادئ العامة',
          title: { en: 'General principles', ar: 'المبادئ العامة' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Around <strong>50–60% of ICU patients</strong> develop a <strong>nosocomial infection</strong> (acquired during healthcare, not present at admission); mortality reaches <strong>35%</strong> and these account for almost half of hospital costs.', ar: 'نحو <strong>50–60% من مرضى العناية</strong> يصابون بـ<strong>عدوى مُستشفَوية</strong> (مُكتسَبة أثناء الرعاية، غير موجودة عند القبول)؛ والوفيات تبلغ <strong>35%</strong> وتمثّل نحو نصف تكاليف المستشفى.' },
              { en: 'Most common routes/locations: <strong>pulmonary, abdominal, genitourinary, bloodstream</strong> — commoner in the ICU due to invasive procedures + critical-illness immunosuppression. Common organisms: gram-positive (<strong>S. aureus</strong>) and gram-negative (<strong>P. aeruginosa, E. coli</strong>). Risk factors: ICU length of stay (<strong>risk doubles from 1 day to 1 week</strong>) and severe comorbidities.', ar: 'أشيع الطرق/المواقع: <strong>رئوية، بطنية، بولية تناسلية، دموية</strong> — أشيع في العناية بسبب الإجراءات الباضعة + كبت مناعة المرض الحرج. والجراثيم الشائعة: إيجابية الغرام (<strong>المكوّرة العنقودية الذهبية</strong>) وسلبية الغرام (<strong>الزائفة الزنجارية، الإشريكية القولونية</strong>). وعوامل الخطر: مدة الإقامة (<strong>الخطر يتضاعف من يوم إلى أسبوع</strong>) والمراضات الشديدة.' }
            ]}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ الإنتان (Sepsis)',
          title: { en: 'Sepsis', ar: 'الإنتان' },
          blocks: [
            { type: 'paragraph', html: {
              en: `Sepsis = <strong>infection + organ dysfunction</strong> from an unregulated immune/inflammatory response; the current definition is <strong>infection + a change in SOFA score >2 points</strong>. <strong>Septic shock</strong> adds cardiovascular dysfunction — hypotension despite fluid resuscitation + need for vasopressors. Pathophysiology likely involves simultaneous pro- and anti-inflammatory responses at differing intensities (explaining ↑risk of additional nosocomial infections during/after recovery). Shock arises from microcirculatory alterations, capillary leak, and vasodilation → a mismatch between (raised) tissue O₂ needs and O₂ delivery = <strong>distributive shock</strong>.`,
              ar: `الإنتان = <strong>عدوى + خلل وظيفي عضوي</strong> من استجابة مناعية/التهابية غير منظّمة؛ والتعريف الحالي <strong>عدوى + تغيّر في مشعر SOFA >2 نقطة</strong>. و<strong>الصدمة الإنتانية</strong> تضيف خللاً قلبياً وعائياً — هبوط رغم الإنعاش بالسوائل + حاجة لرافعات. والإمراض على الأرجح يشمل استجابتين مؤيّدة ومضادّة للالتهاب آنياً بشدّتين مختلفتين (يفسّر ↑خطر أخماج مُستشفَوية إضافية أثناء/بعد التعافي). والصدمة تنشأ من تبدّلات الدوران المجهري، التسرّب الشعري، والتوسّع الوعائي → عدم توافق بين حاجات النسج (المرتفعة) للأكسجين وإيصاله = <strong>صدمة توزيعية</strong>.` }},
            { type: 'info-box', variant: 'danger', hy: '★★ تحدّي التعرّف في العناية',
              html: {
                en: `Sepsis is <strong>harder to identify in ICU patients</strong> because objective findings may be altered by comorbidities: patients may not mount a WBC count, may not develop fever (e.g., on CRRT or ECMO), and may have many other reasons for respiratory failure, altered mental status, and lactic acidosis — all of which can mislead. <strong>Early recognition makes all the difference.</strong>`,
                ar: `الإنتان <strong>أصعب تعرّفاً في مرضى العناية</strong> لأنّ الموجودات الموضوعية قد تتبدّل بالمراضات: قد لا يرفعون كريات بيض، وقد لا تظهر حمّى (مثلاً على CRRT أو ECMO)، وقد توجد أسباب كثيرة أخرى للقصور التنفّسي وتبدّل الوعي والحُماض اللبني — وكلها قد يُضلّل. و<strong>التعرّف المبكر يصنع كل الفرق.</strong>` }},
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Surviving Sepsis (most recent):</strong> resuscitate with <strong>30 cc/kg balanced crystalloid</strong> targeting dynamic measures, start antimicrobials <strong>within 1 hour</strong> of sepsis recognition, and initiate vasopressors early.', ar: '<strong>Surviving Sepsis (الأحدث):</strong> أنعِش بـ<strong>30 سم³/كغ بلّوراني متوازن</strong> مستهدفاً مقاييس دينامية، ابدأ مضادات الميكروبات <strong>خلال ساعة</strong> من التعرّف على الإنتان، وابدأ الرافعات باكراً.' },
              { en: '<strong>Norepinephrine is first-line</strong> (↓mortality + less volume resuscitation needed), followed by vasopressin.', ar: '<strong>النورأدرينالين خط أول</strong> (↓الوفيات + حاجة أقل للإنعاش الحجمي)، يليه الفازوبريسين.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★★ الإنتانات المُستشفَوية',
          title: { en: 'Nosocomial infections', ar: 'الإنتانات المُستشفَوية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>VAP</strong> = a pulmonary parenchymal infection after <strong>>2 days of mechanical ventilation</strong>. Hard to tell if VAP independently predicts mortality or merely signals overall illness. <strong>Early-onset</strong> pneumonia → oropharyngeal flora; <strong>late-onset</strong> → multidrug-resistant pathogens. Diagnostic criteria: >2 days of ventilation, worsening oxygenation, purulent secretions, positive culture.', ar: '<strong>VAP</strong> = خمج برانشيم رئوي بعد <strong>>يومين من التهوية الآلية</strong>. ويصعب تحديد إن كان VAP يتنبّأ بالوفيات مستقلاً أم يدلّ فقط على شدّة المرض. و<strong>المبكر</strong> → نبيت بلعومي فموي؛ و<strong>المتأخّر</strong> → مُمْرِضات متعدّدة المقاومة. معايير التشخيص: >يومين تهوية، تدهور أكسجة، إفرازات قيحية، زرع إيجابي.' },
              { en: '<strong>VAP-prevention bundle (standard of care):</strong> head-of-bed <strong>30–45°</strong>, daily sedation holidays, daily spontaneous breathing trials, oral chlorhexidine wash, subglottic suctioning; indirect measures = peptic-ulcer + DVT prophylaxis. Bundles ↓VAP rates, mortality, and costs. <strong>Treatment ≈ 1 week</strong> of antibiotics (comparable to the old 14-day course).', ar: '<strong>حزمة الوقاية من VAP (معيار الرعاية):</strong> رأس السرير <strong>30–45°</strong>، إجازات تركين يومية، تجارب تنفّس عفوي يومية، غسل فموي بالكلورهيكسيدين، شفط تحت المزمار؛ والإجراءات غير المباشرة = وقاية القرحة الهضمية + DVT. والحزم ↓معدّلات VAP والوفيات والتكاليف. و<strong>العلاج ≈ أسبوع</strong> من الصادّات (مكافئ للمسار القديم 14 يوماً).' },
              { en: '<strong>CLABSI</strong> = a confirmed bloodstream infection in a patient with a central line without another source; skin flora travels along the catheter → colonizes → bloodstream (tunneled catheters have a cuff barrier → less prone). Mortality <strong>~15%</strong>. <strong>Prevention:</strong> aseptic insertion (hand hygiene, chlorhexidine skin prep, sterile draping), site choice by infection risk (<strong>femoral > internal jugular > subclavian</strong>), antibiotic-impregnated catheters, early removal (scheduled replacement does NOT reduce risk), chlorhexidine-impregnated dressings. Treat: antibiotics + prompt catheter removal (salvage only with very limited access or long-term catheters, using antimicrobial locks; duration depends on the organism).', ar: '<strong>CLABSI</strong> = خمج دم مؤكّد لدى مريض بخط مركزي دون مصدر آخر؛ نبيت الجلد يسير على القثطار → يستعمر → الدم (القثاطر المنفَّقة لها كفّة حاجزة → أقل عرضة). الوفيات <strong>~15%</strong>. <strong>الوقاية:</strong> إدخال معقّم (نظافة يدين، تحضير جلد بالكلورهيكسيدين، تغطية معقّمة)، اختيار الموقع حسب خطر العدوى (<strong>فخذي > وداجي باطن > تحت ترقوة</strong>)، قثاطر مشرّبة بالصادّات، إزالة مبكرة (الاستبدال المجدول لا يقلّل الخطر)، ضمادات مشرّبة بالكلورهيكسيدين. العلاج: صادّات + إزالة فورية للقثطار (الإنقاذ فقط مع وصول محدود جداً أو قثاطر طويلة الأمد، باستخدام أقفال مضادة للميكروبات؛ والمدة حسب الجرثوم).' },
              { en: '<strong>CAUTI</strong> = a UTI with a urinary catheter (or catheterization in the prior 48 h) — the <strong>most common nosocomial infection</strong>; main risk = catheter duration. Diagnosis (with symptoms): ≥10³ CFU/mL (IDSA) or ≥10⁵ CFU/mL (CDC). <strong>Pyuria does NOT distinguish CAUTI from asymptomatic bacteriuria, but its absence makes CAUTI highly unlikely.</strong> Prevention: remove the catheter ASAP, aseptic placement (intermittent catheterization may beat indwelling, e.g., in spinal-cord injury). Treat: remove/exchange the catheter (usually before antibiotics) + antibiotics for 7 days (prompt responders) to 14 days (delayed).', ar: '<strong>CAUTI</strong> = خمج بولي مع قثطار بولي (أو قثطرة خلال 48 سا سابقة) — <strong>أشيع عدوى مُستشفَوية</strong>؛ والخطر الرئيسي = مدة القثطار. التشخيص (مع أعراض): ≥10³ وحدة مستعمرة/مل (IDSA) أو ≥10⁵ (CDC). و<strong>البيلة القيحية لا تميّز CAUTI عن البيلة الجرثومية اللاعرضية، لكن غيابها يجعل CAUTI مستبعَداً جداً.</strong> الوقاية: انزع القثطار بأسرع ما يمكن، وضع معقّم (القثطرة المتقطّعة قد تتفوّق على المُقيمة، مثلاً في أذية النخاع). العلاج: انزع/بدّل القثطار (عادةً قبل الصادّات) + صادّات 7 أيام (سريعو الاستجابة) إلى 14 يوماً (المتأخّرون).' }
            ]}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ المطثّية العسيرة (C. difficile)',
          title: { en: 'Clostridioides difficile', ar: 'المطثّية العسيرة' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'A gram-positive anaerobe proliferating when the microbiome is altered (esp. during/after antibiotics); fecal-oral transmission (often via hospital personnel). Toxins inflame the bowel wall → raised mucosal plaques (<strong>pseudomembranes</strong>, in severe disease). Risk factors: antibiotic exposure, hospitalization, gastric acid suppression (PPIs). Primary symptom = watery diarrhea → can progress to shock, multiorgan failure, and <strong>toxic megacolon</strong>. Diagnosis: stool testing (most test both the bacteria and the cytotoxin).', ar: 'لاهوائية إيجابية الغرام تتكاثر عند اختلال الميكروبيوم (خاصةً أثناء/بعد الصادّات)؛ انتقال برازي-فموي (غالباً عبر كوادر المستشفى). والذيفانات تُلهِب جدار الأمعاء → لويحات مخاطية مرتفعة (<strong>أغشية كاذبة</strong>، في المرض الشديد). عوامل الخطر: التعرّض للصادّات، الاستشفاء، كبت حمض المعدة (PPIs). والعَرَض الأولي = إسهال مائي → قد يتقدّم لصدمة، فشل أعضاء متعدّد، و<strong>قولون ضخم سُمّي</strong>. التشخيص: فحص البراز (معظمها يختبر الجرثوم والذيفان الخلوي معاً).' },
              { en: '<strong>Severity:</strong> <em>nonsevere</em> = WBC <15,000 + Cr <1.5; <em>severe</em> = WBC ≥15,000 + Cr >1.5; <em>fulminant</em> = hemodynamic shock or megacolon. <strong>Treatment:</strong> oral vancomycin OR oral fidaxomicin; for severe disease or ileus add IV metronidazole or rectal vancomycin — usually <strong>10–14 days</strong>. Recurrences: same antibiotics (longer duration); chronic colonizers may need vancomycin prophylaxis during other antibiotics; <strong>fecal transplant</strong> for recurrent disease (changes the colonic microbiome).', ar: '<strong>الشدّة:</strong> <em>غير شديد</em> = كريات بيض <15,000 + كرياتينين <1.5؛ <em>شديد</em> = كريات بيض ≥15,000 + كرياتينين >1.5؛ <em>صاعق</em> = صدمة دموية أو قولون ضخم. <strong>العلاج:</strong> فانكومايسين فموي أو فيداكسومايسين فموي؛ وللشديد أو العلوص أضِف ميترونيدازول وريدي أو فانكومايسين شرجي — عادةً <strong>10–14 يوماً</strong>. والمعاودات: الصادّات نفسها (مدة أطول)؛ والمستعمِرون المزمنون قد يحتاجون وقاية بالفانكومايسين أثناء صادّات أخرى؛ و<strong>زرع البراز</strong> للمرض المعاود (يغيّر ميكروبيوم القولون).' },
              { en: '<strong>Surgery</strong> during acute infection: indicated for peritonitis, worsening shock, perforation, or toxic megacolon — delaying surgery in shock ↑mortality. Options: <strong>subtotal colectomy</strong> (current standard of care) or, in select patients without perforation/peritonitis, a <strong>loop ileostomy with colonic lavage + antegrade vancomycin enemas</strong> (originally: diagnostic laparoscopy for viability → loop ileostomy → infuse 8 L warmed polyethylene-glycol/electrolyte solution → postoperative antegrade vancomycin flushes [500 mg in 500 cc LR every 8 h × 10 days] via a Malecot catheter into the distal limb). This method reduces mortality and increases colonic preservation.', ar: '<strong>الجراحة</strong> أثناء العدوى الحادة: تُستطَب لالتهاب الصِّفاق، تفاقم الصدمة، الانثقاب، أو القولون الضخم السُّمّي — وتأخير الجراحة في الصدمة ↑الوفيات. الخيارات: <strong>استئصال قولون شبه كلّي</strong> (معيار الرعاية الحالي) أو، في مرضى منتقَين بلا انثقاب/التهاب صِفاق، <strong>فغر لفائفي عروي مع غسل قولوني + حقن فانكومايسين متقدّمة</strong> (أصلاً: تنظير بطن تشخيصي للحيوية → فغر لفائفي عروي → حقن 8 ل محلول بولي إيثيلين غليكول/شوارد دافئ → دفقات فانكومايسين متقدّمة بعد العمل [500 ملغ في 500 سم³ رينغر كل 8 سا × 10 أيام] عبر قثطار Malecot في الطرف البعيد). وهذه الطريقة تقلّل الوفيات وتزيد حفظ القولون.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 14) الرعاية الملطّفة ونهاية الحياة ===================== */
    {
      id: 'palliative',
      title: { en: 'Palliative Care & End of Life', ar: 'الرعاية الملطّفة ونهاية الحياة' },
      intro: { en: 'Source: Sabiston 22e, Ch.46 — Palliative Care and End of Life.', ar: 'المصدر: Sabiston ط22، فصل 46 — الرعاية الملطّفة ونهاية الحياة.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `As the population ages and ICU capabilities extend life, integrating <strong>palliative care</strong> is a crucial skill for the surgical intensivist. Palliative care is a <strong>patient- and family-centered approach focused on alleviating symptoms</strong>, including pain management and psychosocial support; its integration into ICU care is critical.`,
            ar: `مع شيخوخة السكان وامتداد قدرات العناية للحياة، يصبح دمج <strong>الرعاية الملطّفة</strong> مهارة جوهرية لاختصاصي العناية الجراحية. والرعاية الملطّفة <strong>نهج محوره المريض والعائلة يركّز على تخفيف الأعراض</strong>، بما فيه تدبير الألم والدعم النفسي-الاجتماعي؛ ودمجها في رعاية العناية أمر حاسم.`
          }
        },
        {
          type: 'info-box', variant: 'warning', hy: '★ تصحيح مفهوم خاطئ',
          html: {
            en: `<strong>Palliative care ≠ withdrawal of care.</strong> Although it often includes end-of-life care, equating the two is a common misconception (particularly among surgeons) that can delay early involvement of a palliative team. <strong>Elderly, frail, and comorbid patients</strong> especially benefit from early engagement.`,
            ar: `<strong>الرعاية الملطّفة ≠ سحب الرعاية.</strong> ومع أنّها غالباً تشمل رعاية نهاية الحياة، فإنّ مساواتهما اعتقاد خاطئ شائع (خاصةً بين الجرّاحين) قد يؤخّر إشراك فريق الرعاية الملطّفة باكراً. والمرضى <strong>المسنّون والواهنون وذوو المراضات</strong> يستفيدون خاصةً من الإشراك المبكر.`
          }
        },
        {
          type: 'list', style: 'fancy',
          items: [
            { en: 'Surgeons often struggle to give appropriate preoperative guidance to patients with severe surgical problems; despite efforts at better deliberation, insurmountable complications occur and families may face unexpected death in the surgical ICU.', ar: 'يصعب على الجرّاحين غالباً تقديم إرشاد ما قبل العمل المناسب لمرضى المشكلات الجراحية الشديدة؛ ورغم جهود التداول الأفضل، تحدث اختلاطات لا تُتجاوَز وقد تواجه العائلات وفاةً غير متوقّعة في العناية الجراحية.' },
            { en: 'When death is impending, the surgeon and intensivist should <strong>recognize it and address it frankly and transparently</strong> with patient and family. Done well, the family and team can reach a resolution serving the patient’s best interest.', ar: 'عند اقتراب الموت، على الجرّاح واختصاصي العناية <strong>التعرّف عليه ومعالجته بصراحة وشفافية</strong> مع المريض والعائلة. وإن أُحسِن ذلك، تصل العائلة والفريق لحلٍّ يخدم مصلحة المريض الفضلى.' },
            { en: 'Engaging local experts — <strong>palliative-care specialists and the hospital ethics committee</strong> — is beneficial and recommended; critical-care physicians are integral to these processes.', ar: 'إشراك الخبراء المحليين — <strong>اختصاصيي الرعاية الملطّفة ولجنة أخلاقيات المستشفى</strong> — مفيد وموصى به؛ وأطباء العناية المشدّدة جزء لا يتجزّأ من هذه العمليات.' }
          ]
        }
      ]
    }
  ],

  /* ===================== بنك الأسئلة ===================== */
  quizMeta: {
    title: 'بنك أسئلة — العناية الجراحية المشدّدة (Sabiston فصل 46)',
    intro: 'أسئلة بأسلوب البورد تغطّي كل أقسام الفصل. اختر الإجابة ليظهر التفسير.'
  },
  quiz: [
    {
      type: 'اختيار من متعدد', category: 'التركين',
      q: 'مريض في العناية على تسريب بروبوفول عالي الجرعة (>4 ملغ/كغ/سا) لأكثر من 48 ساعة، ظهر لديه حُماض لبني وانحلال ربيدات وقصور كلوي وقلبي. التشخيص الأرجح؟',
      options: [
        'المتلازمة الخبيثة للمضادّات الذهانية / للصادّات العصبية',
        'متلازمة تسريب البروبوفول (PRIS)',
        'فرط الحرارة الخبيث',
        'متلازمة السيروتونين'
      ],
      correct: 1,
      exp: 'PRIS: عوامل الخطر جرعة >4 ملغ/كغ/سا لمدة >48 سا؛ تتميّز بحُماض لبني، انحلال ربيدات، قصور كلوي وقلبي، ووفيات تصل 50%. العلاج: دعم + إيقاف البروبوفول.'
    },
    {
      type: 'اختيار من متعدد', category: 'التركين والهذيان',
      q: 'وفق إرشادات ACCM للألم والهياج والهذيان، أي مهدّئ يُفضَّل في المريض الحرج لأنّه يقصّر مدة التهوية ويقلّل الهذيان؟',
      options: [
        'ميدازولام (بنزوديازيبين)',
        'لورازيبام (بنزوديازيبين)',
        'دكسميديتوميدين (غير بنزوديازيبيني)',
        'ديازيبام (بنزوديازيبين)'
      ],
      correct: 2,
      exp: 'تُفضَّل المهدّئات غير البنزوديازيبينية (بروبوفول، دكسميديتوميدين)؛ فالبنزوديازيبينات تعزّز الهذيان خاصةً لدى المسنّين. والدكسميديتوميدين (ناهض α2) يعطي «تركيناً تعاونياً» بلا إخماد تنفّسي ويقصّر التهوية.'
    },
    {
      type: 'صح/خطأ', category: 'الهذيان',
      q: 'مضادات الذهان (وقائية أو علاجية) تُقلّل بشكل مُثبَت معدّل الهذيان ووفيات العناية.',
      options: ['صح', 'خطأ'],
      correct: 1,
      exp: 'خطأ. أخفقت مضادات الذهان في التجارب المعشّاة (ومراجعة Cochrane 2018) في تقليل الهذيان أو الوفيات. والوقاية الوحيدة المُثبَتة غير دوائية: دورة نوم/يقظة وإعادة توجيه متكرّرة. والفحص يكون بـCAM-ICU.'
    },
    {
      type: 'اختيار من متعدد', category: 'اللانظميات',
      q: 'مريض بمتلازمة Wolff-Parkinson-White ورجفان أذيني مع إثارة مسبقة. أيّ دواء يجب تجنّبه؟',
      options: [
        'بروكاييناميد',
        'إيبوتيليد',
        'ديلتيازيم (حاصر قنوات كالسيوم)',
        'تقويم كهربائي متزامن إن كان غير مستقرّ'
      ],
      correct: 2,
      exp: 'في WPW مع AF مُفرَط الإثارة، تُمنَع حاصرات قنوات الكالسيوم وحاصرات بيتا والأميودارون والديجوكسين (حصر العقدة الأذينية البطينية يُفاقم التسرّع عبر المسار الشاذّ). والمستطَب: إيبوتيليد أو بروكاييناميد (والتقويم الكهربائي إن كان غير مستقرّ).'
    },
    {
      type: 'اختيار من متعدد', category: 'الصدمة',
      q: 'مصاب بأذية نخاع رقبية عالية (فوق C5) لديه هبوط ضغط مع بطء قلب وأطراف دافئة. أي نوع صدمة، وما العلاج الأنسب؟',
      options: [
        'صدمة نقص حجم — بلّورانيات فقط',
        'صدمة عصبية «دافئة» — رافعات (نورأدرينالين) ± أتروبين',
        'صدمة قلبية — موسّعات مقوّية',
        'صدمة انسدادية — تفجير بالإبرة'
      ],
      correct: 1,
      exp: 'الصدمة العصبية (فقد المقوّية الودّية) = صدمة «دافئة»؛ والإصابة فوق C5 تُعطي بطء قلب. العلاج رافعات ضغط، والنورأدرينالين يُستخدَم متزايداً (± أتروبين للبطء). وهي تختلف عن الصدمة الشوكية (فقد منعكسات مؤقّت، غير دموي).'
    },
    {
      type: 'اختيار من متعدد', category: 'الصدمة الإنتانية',
      q: 'في الصدمة الإنتانية، متى يُضاف الفازوبريسين منخفض الجرعة (0.04 وحدة/د)؟',
      options: [
        'كخط أول بدل النورأدرينالين',
        'عندما يتجاوز النورأدرينالين ~5 مكغ/د',
        'فقط بعد الأدرينالين',
        'لا يُستخدَم في الإنتان'
      ],
      correct: 1,
      exp: 'النورأدرينالين خط أول؛ وعندما يرتفع فوق ~5 مكغ/د يُضاف فازوبريسين منخفض الجرعة 0.04 وحدة/د (عوز فازوبريسين نسبي في الصدمة التوسّعية). والجرعة العالية غير موصى بها.'
    },
    {
      type: 'اختيار من متعدد', category: 'الصدمة النزفية',
      q: 'في الصدمة النزفية بالعلاج بالمكوّنات، ما النسبة المتوازنة الموصى بها؟',
      options: [
        'بلازما : كريات حمر : صفيحات = 1:1:1',
        'بلّوراني فقط بكميات كبيرة',
        'كريات حمر فقط',
        'صفيحات : بلازما = 4:1'
      ],
      correct: 0,
      exp: 'نسبة 1:1:1 (بلازما/FFP : كريات حمر معبّأة : صفيحات). والبلّوراني يُحدِث فقر دم واعتلال تخثّر. وقد يتفوّق الدم الكامل إن توفّر؛ ويُعين TEG في النقل الكتلي.'
    },
    {
      type: 'اختيار من متعدد', category: 'التهوية',
      q: 'مريض ARDS. أي مجموعة إعدادات تمثّل أهداف التهوية الواقية الصحيحة؟',
      options: [
        'حجم مدّي 10–12 مل/كغ، ضغط هضبة 35',
        'حجم مدّي 6–8 مل/كغ، ضغط هضبة ≤30، SpO₂ 88–95%',
        'PEEP صفر، FiO₂ 100% دائماً',
        'حجم مدّي 4 مل/كغ، ضغط هضبة 45'
      ],
      correct: 1,
      exp: 'أهداف ARDS: حجم مدّي 6–8 سم³/كغ، ضغط هضبة ≤30 سم ماء، PaO₂ 55–80 (أو SpO₂ 88–95%)، وpH 7.30–7.45. والانبطاح المبكر يقلّل الوفيات؛ وECMO خيار أخير.'
    },
    {
      type: 'صح/خطأ', category: 'التهوية',
      q: 'تجربة التنفّس العفوي (SBT) هي أفضل مُنبئ بنجاح نزع الأنبوب.',
      options: ['صح', 'خطأ'],
      correct: 0,
      exp: 'صح. تحمّل SBT على دعم ضغط أدنى (مثل PSV 7/15 عند 40% FiO₂) أفضل مُنبئ للنجاح. ومشعر RSBI (<105) مُنبئ آخر لكن حساسيته متوسّطة ونوعيته رديئة.'
    },
    {
      type: 'اختيار من متعدد', category: 'الكبدي',
      q: 'مريض متشمّع بحبن وحمّى. بزل أظهر عدد عَدِلات 400 خلية/مل. التشخيص والعلاج؟',
      options: [
        'حبن بسيط — مدرّات فقط',
        'التهاب صِفاق جرثومي عفوي (SBP) — صادّات وريدية واسعة الطيف',
        'سرطان صِفاقي — كيماوي',
        'انثقاب أمعاء — جراحة فورية'
      ],
      correct: 1,
      exp: 'عَدِلات الحبن >250 خلية/مل تُشخّص SBP. العلاج: داعم + صادّات وريدية واسعة. والوقاية (سيبروفلوكساسين/TMP-SMX) لنزف هضمي فعّال، SBP سابق، أو بروتين حبن <1.5 غ/دل.'
    },
    {
      type: 'اختيار من متعدد', category: 'الكبدي',
      q: 'العلاج الخط الأول المُعتمَد للمتلازمة الكبدية الكلوية نمط AKI (HRS-AKI) هو:',
      options: [
        'فوروسيميد بجرعة عالية',
        'تيرليبريسين (نظير فازوبريسين) + ألبومين',
        'دوبامين «جرعة كلوية»',
        'تقييد سوائل شديد'
      ],
      correct: 1,
      exp: 'HRS-AKI: مضيّق وعائي حشوي (تيرليبريسين، مُعتمَد من FDA خط أول) + موسّع حجمي (ألبومين)؛ تجربة CONFIRM أظهرت ↑عكس HRS. حذرٌ من القصور التنفّسي. والبدائل: ديال، TIPS، أو زرع كبد.'
    },
    {
      type: 'اختيار من متعدد', category: 'الحمض–القلوي',
      q: 'مريض pH 7.30، HCO₃⁻ 14، Na 140، Cl 100. ما نوع الاضطراب الأولي وقيمة الفجوة الشاردية؟',
      options: [
        'قُلاء استقلابي، فجوة 40',
        'حُماض استقلابي بفجوة شاردية = 26',
        'حُماض تنفّسي، فجوة طبيعية',
        'قُلاء تنفّسي، فجوة 12'
      ],
      correct: 1,
      exp: 'pH وHCO₃⁻ منخفضان معاً → حُماض استقلابي أولي. الفجوة = Na − Cl − HCO₃ = 140 − 100 − 14 = 26 (>11) → حُماض فجوة شاردية (تذكّر MUDPILES).'
    },
    {
      type: 'اختيار من متعدد', category: 'الكلية',
      q: 'في مريض غير مستقرّ دموياً يحتاج معالجة استبدال كلوي، أي نمط هو الأنسب؟',
      options: [
        'الديال الدموي المتقطّع (iHD) لأنّه أسرع',
        'المعالجة المستمرّة (CRRT/CVVH) لتحمّله الدموي الأفضل',
        'الديال الصفاقي حصراً',
        'لا يوجد فرق بينها دموياً'
      ],
      correct: 1,
      exp: 'CRRT (مثل CVVH/CVVHD) مُستطَب لمن لا يحتملون تبدّلات دموية كبيرة؛ فجريانه البطيء المستمرّ يقلّل التذبذب مقابل iHD ذي الجريان العالي القصير المدة.'
    },
    {
      type: 'اختيار من متعدد', category: 'الدموي',
      q: 'مريض على هيبارين منذ 7 أيام، هبطت صفيحاته >50% مع خثار جديد. الخطوة الصحيحة؟',
      options: [
        'الاستمرار بالهيبارين ونقل صفيحات',
        'إيقاف كل أشكال الهيبارين والبدء بمثبّط ثرومبين مباشر (أرغاتروبان/بيفاليرودين)',
        'زيادة جرعة الهيبارين',
        'البدء بالوارفارين فوراً وحده'
      ],
      correct: 1,
      exp: 'الصورة توحي بـHIT (مشعر 4 Ts: قلّة صفيحات >50%، توقيت 5–10 أيام، خثار). عند احتمال متوسّط/عالٍ: أوقف كل الهيبارين وابدأ DTI، وأكّد بـELISA ثم مقايسة تحرّر السيروتونين. وتجنّب البدء بالوارفارين منفرداً باكراً.'
    },
    {
      type: 'اختيار من متعدد', category: 'الصمّاوي',
      q: 'وفق تجربة NICE-SUGAR، ما الاستراتيجية الأفضل لضبط السكّر في العناية؟',
      options: [
        'ضبط مشدّد 81–108 ملغ/دل',
        'هدف متساهل <180 ملغ/دل (مع تجنّب نقص السكّر والتأرجح)',
        'عدم ضبط السكّر إطلاقاً',
        'إبقاء السكّر >250 ملغ/دل'
      ],
      correct: 1,
      exp: 'NICE-SUGAR: الضبط المشدّد (81–108) رفع الوفيات بسبب نقص السكّر؛ والهدف <180 ملغ/دل أفضل. المبادئ: امنع فرط السكّر الشديد ونقص السكّر والتأرجح الكبير.'
    },
    {
      type: 'صح/خطأ', category: 'الأخماج',
      q: 'الرعاية الملطّفة مرادفة لسحب الرعاية عن المريض.',
      options: ['صح', 'خطأ'],
      correct: 1,
      exp: 'خطأ. الرعاية الملطّفة نهج محوره المريض والعائلة لتخفيف الأعراض، وليست مرادفة لسحب الرعاية (مفهوم خاطئ شائع بين الجرّاحين قد يؤخّر إشراك الفريق باكراً، خاصةً لدى المسنّين والواهنين).'
    }
  ]
};
