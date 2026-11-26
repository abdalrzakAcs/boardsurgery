/* ============================================================
   انتانات النسج الرخوة الأولية (Primary Soft Tissue Infections) — تغطية شاملة كاملة
   المصدر: Sabiston Textbook of Surgery, 22nd ed., Chapter 35
   المؤلفتان: Rondi B. Gelbard & Rindi Uhlich
   ------------------------------------------------------------
   تغطية كاملة لكل أقسام الفصل وكل حقيقة فيه — بلا حذف ولا اختصار —
   بصياغة منظّمة (نوطة/جداول) من إنشائي، لا نسخ حرفي. ثنائية اللغة.
   ============================================================ */
window.LECTURE_DATA = {
  meta: {
    pageTitle: 'انتانات النسج الرخوة (Soft Tissue Infections) — تغطية كاملة — البورد الجراحي',
    brand: 'M Y · E X A M S',
    title: 'انتانات النسج الرخوة — تغطية كاملة',
    subtitle: 'Primary Soft Tissue Infections · Sabiston فصل 35 · Gelbard & Uhlich · (وزن الامتحان 5%)',
    metaItems: [
      { icon: '🧫', text: 'فصل 35 — كامل' },
      { icon: '📊', text: 'كل الأقسام والجداول' },
      { icon: '🌐', text: 'إنكليزي ↔ عربي' }
    ],
    footer: {
      brand: 'M Y · E X A M S',
      line1: 'منصة تحضير البورد الجراحي',
      line2: 'المصدر: Sabiston Textbook of Surgery, 22nd ed., Ch.35 — تغطية كاملة مُعاد صياغتها للأغراض التعليمية'
    }
  },

  tabs: [
    { id: 'intro',        icon: '📌', label: { en: 'Intro & Classification', ar: 'مقدمة وتصنيف' } },
    { id: 'nonnec',       icon: '🌡️', label: { en: 'Nonnecrotizing — Overview', ar: 'غير النخرية — عموميات' } },
    { id: 'nonnec-dx',    icon: '🔎', label: { en: 'Nonnecrotizing Workup', ar: 'تشخيص غير النخرية' } },
    { id: 'entities',     icon: '🦠', label: { en: 'Entities & Antibiotics', ar: 'الكيانات والصادّات' } },
    { id: 'nsti',         icon: '💀', label: { en: 'NSTI — Definition', ar: 'النخرية — التعريف' } },
    { id: 'nsti-types',   icon: '🧬', label: { en: 'NSTI Types & Toxins', ar: 'أنماط النخرية والذيفانات' } },
    { id: 'nsti-dx',      icon: '🧪', label: { en: 'NSTI Diagnosis & LRINEC', ar: 'تشخيص النخرية وLRINEC' } },
    { id: 'nsti-surgery', icon: '🔪', label: { en: 'Debridement', ar: 'التنضير الجراحي' } },
    { id: 'nsti-abx',     icon: '💉', label: { en: 'NSTI Antibiotics', ar: 'صادّات النخرية' } },
    { id: 'nsti-adjunct', icon: '🫧', label: { en: 'Adjuncts & Wound Care', ar: 'المساعِدات والعناية' } },
    { id: 'diabetic',     icon: '🦶', label: { en: 'Diabetic Foot & Pressure', ar: 'القدم السكرية والاضطجاع' } },
    { id: 'fungal',       icon: '🍄', label: { en: 'Fungal SSTIs', ar: 'الانتانات الفطرية' } },
    { id: 'quiz',         icon: '📝', label: { en: 'Question Bank', ar: 'بنك الأسئلة' } }
  ],

  keypoints: {
    center: { en: 'Soft Tissue Infections (full)', ar: 'انتانات النسج الرخوة (كامل)' },
    branches: [
      { icon: '🌡️', title: { en: 'Nonnecrotizing', ar: 'غير النخرية' }, items: [
        { en: '~10% of admitted patients; usually limited to subcutaneous level', ar: '~10% من المرضى المقبولين؛ تنحصر عادةً في مستوى تحت الجلد' },
        { en: 'Cellulitis → antibiotics; abscess → I&D (purulent cellulitis also needs drainage)', ar: 'التهاب خلوي → صادّات؛ خراج → شقّ وتفجير (والتهاب الخلوي القيحي يحتاج تفجيراً أيضاً)' }
      ]},
      { icon: '🦠', title: { en: 'Entities', ar: 'الكيانات' }, items: [
        { en: 'Erysipelas = upper dermis, sharp raised border (GAS); furuncle/carbuncle = follicle (S. aureus) → I&D', ar: 'الحُمرة = أدمة علوية، حافة حادّة مرتفعة (GAS)؛ دُمّل/جمرة = جريب (عنقودية) → شقّ وتفجير' },
        { en: 'Fluoroquinolones NO longer recommended; ≤5 days usually enough', ar: 'الفلوروكينولونات لم تَعُد موصى بها؛ و≤5 أيام تكفي عادةً' }
      ]},
      { icon: '💀', title: { en: 'NSTI hallmark', ar: 'سمة النخرية' }, items: [
        { en: 'Thrombosis of venules/arterioles → ischemia & necrosis below subcutaneous level', ar: 'خثار الوريدات/الشُرينات → إقفار ونخر تحت مستوى تحت الجلد' },
        { en: 'Up to 71% misdiagnosed initially; specific signs (crepitus/bullae/necrosis) in <40%', ar: 'حتى 71% تُشخَّص خطأً أولاً؛ والعلامات النوعية (فرقعة/فقاعات/نخر) في <40%' }
      ]},
      { icon: '🧬', title: { en: 'NSTI types', ar: 'أنماط النخرية' }, items: [
        { en: 'I = polymicrobial (most common); II = monomicrobial GAS (younger/healthy); III = Vibrio/Clostridium', ar: 'I = متعدّد الجراثيم (الأشيع)؛ II = مفرد GAS (أصغر/أصحّاء)؛ III = ضمّات/مطثيات' },
        { en: 'Fournier = perineum/genitalia/perianal fulminant NSTI', ar: 'Fournier = نخرية صاعقة في العِجان/التناسلية/حول الشرج' }
      ]},
      { icon: '🔪', title: { en: 'Treatment', ar: 'التدبير' }, items: [
        { en: 'Early, complete debridement = #1; surgery within 6 h cut mortality 50%', ar: 'تنضير مبكر وكامل = #1؛ الجراحة خلال 6 ساعات خفضت الوفيات 50%' },
        { en: 'Broad β-lactam + anti-MRSA + clindamycin (toxin); penicillin+clinda for GAS', ar: 'β-لاكتام واسع + مضاد MRSA + كليندامايسين (الذيفان)؛ بنسلين+كليندا للـGAS' }
      ]},
      { icon: '🦶', title: { en: 'Special hosts', ar: 'مرضى خاصون' }, items: [
        { en: 'Diabetic foot: polymicrobial; IWGDF/IDSA grading; osteomyelitis 6 wk if no resection', ar: 'القدم السكرية: متعدّدة؛ تصنيف IWGDF/IDSA؛ التهاب العظم 6 أسابيع إن لم يُستأصل' },
        { en: 'Fungal: punch biopsy = gold std; echinocandin (Candida), voriconazole (Aspergillus)', ar: 'الفطرية: خزعة بالثقب = المعيار الذهبي؛ إيكينوكاندين (Candida)، فوريكونازول (Aspergillus)' }
      ]}
    ]
  },

  sections: [
    /* ===================== 1) المقدمة والتصنيف ===================== */
    {
      id: 'intro',
      title: { en: 'Introduction & Classification of SSTIs', ar: 'المقدمة وتصنيف انتانات النسج الرخوة' },
      intro: { en: 'Source: Sabiston 22e, Ch.35 — Introduction.', ar: 'المصدر: Sabiston ط22، فصل 35 — المقدمة.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Skin and soft tissue infections (<strong>SSTIs</strong>) are a heterogeneous family that can involve any combination of <strong>epidermis, dermis, subcutaneous tissue, and fascia</strong>. The spectrum is wide: at the mild end sit cellulitis and simple abscesses (curable by drainage and/or oral antibiotics alone); at the severe end sit deep, often polymicrobial infections that demand operative source control. "<strong>Complicated</strong>" SSTIs — which also cover necrotizing infection, burn-wound infection, large/deep-space abscesses, and infected pressure ulcers — carry heavy morbidity, mortality, and cost, frequently meaning a long ICU stay and complex therapy. Without <strong>early recognition and effective source control</strong>, a dysregulated host response can progress to <strong>sepsis and life-threatening organ dysfunction</strong>, and disseminated infection becomes a major diagnostic and therapeutic challenge.`,
            ar: `انتانات الجلد والنسج الرخوة (<strong>SSTIs</strong>) عائلة غير متجانسة قد تصيب أيّ تركيبة من <strong>البشرة والأدمة والنسيج تحت الجلد واللفافة</strong>. والطيف واسع: في طرفه الخفيف الالتهاب الخلوي والخراجات البسيطة (تُشفى بالتفجير و/أو الصادّات الفموية وحدها)؛ وفي طرفه الشديد انتانات عميقة غالباً متعدّدة الجراثيم تتطلّب سيطرة جراحية على المصدر. والانتانات "<strong>المعقّدة</strong>" — التي تشمل أيضاً الإنتان النخري وانتان جرح الحرق والخراجات الكبيرة/عميقة الحيّز وقرحات الاضطجاع المُنتِنة — تحمل عبئاً ثقيلاً من المراضة والوفيات والكلفة، وغالباً تعني إقامة طويلة في العناية المشدّدة وعلاجات معقّدة. وبلا <strong>تعرّف باكر وسيطرة فعّالة على المصدر</strong>، قد تتقدّم استجابة المضيف المضطربة إلى <strong>إنتان دموي وخلل وظيفي عضوي مهدِّد للحياة</strong>، ويصير الانتان المنتشر تحدّياً تشخيصياً وعلاجياً كبيراً.`
          }
        },
        {
          type: 'card', hy: '★ أنظمة التصنيف عبر الزمن',
          title: { en: 'How SSTIs have been classified', ar: 'كيف صُنّفت انتانات النسج الرخوة' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Classifications are built on <strong>depth of infection, anatomic site, or clinical severity</strong>. Historically the split was simply <strong>uncomplicated vs complicated</strong>.', ar: 'تُبنى التصنيفات على <strong>عمق الانتان أو الموقع التشريحي أو شدّة العرض السريري</strong>. وتاريخياً كان التقسيم ببساطة <strong>غير معقّد مقابل معقّد</strong>.' },
              { en: 'The <strong>US FDA</strong> introduced "<strong>acute bacterial skin and skin-structure infections (ABSSSI)</strong>" as an umbrella for cellulitis, erysipelas, wound infection, and major cutaneous abscesses.', ar: 'أدخلت <strong>FDA الأمريكية</strong> مصطلح "<strong>الانتانات الجرثومية الحادة للجلد وبنيته (ABSSSI)</strong>" كمظلّة للالتهاب الخلوي والحُمرة وانتان الجرح والخراجات الجلدية الكبيرة.' },
              { en: 'In <strong>2018</strong>, the <strong>WSES</strong> (World Society of Emergency Surgery) and <strong>SIS-E</strong> (Surgical Infection Society–Europe) proposed grouping by <strong>anatomic site, presence/absence of purulence and necrosis, and the patient\'s clinical condition</strong>.', ar: 'في <strong>2018</strong>، اقترحت <strong>WSES</strong> (الجمعية العالمية لجراحة الطوارئ) و<strong>SIS-E</strong> (جمعية الانتان الجراحي–أوروبا) تجميعاً حسب <strong>الموقع التشريحي ووجود/غياب القيح والنخر وحالة المريض السريرية</strong>.' },
              { en: 'In <strong>2022</strong>, WSES, SIS-E, the <strong>Global Alliance for Infections in Surgery (GAIS)</strong>, the <strong>World Surgical Infection Society (WSIS)</strong>, and the <strong>AAST</strong> jointly issued a consensus document to standardize global SSTI care. This chapter concentrates on <strong>necrotizing and nonnecrotizing SSTIs</strong> plus a few infections in unique populations.', ar: 'في <strong>2022</strong>، أصدرت WSES وSIS-E و<strong>التحالف العالمي للانتانات في الجراحة (GAIS)</strong> و<strong>الجمعية العالمية للانتان الجراحي (WSIS)</strong> و<strong>AAST</strong> وثيقة توافقية مشتركة لتوحيد رعاية SSTIs عالمياً. ويركّز هذا الفصل على <strong>الانتانات النخرية وغير النخرية</strong> مع انتانات قليلة في مجموعات خاصة.' }
            ]}
          ]
        },
        {
          type: 'subheading', text: { en: 'The two pillars — and the one question that matters', ar: 'الركيزتان — والسؤال الوحيد الذي يهمّ' }
        },
        {
          type: 'info-box', variant: 'success', hy: '★★ الإطار الذهني للبورد',
          html: {
            en: `Strip every SSTI down to <strong>two questions</strong>: <strong>(1) Is there a focus that needs surgical source control</strong> (abscess to drain, necrotic tissue to excise)? and <strong>(2) what is the right antimicrobial?</strong> The single highest-yield distinction in this entire chapter is <strong>necrotizing vs nonnecrotizing</strong>, because it changes the answer to question 1 from "maybe" to "<strong>operate now</strong>." Antibiotics alone <em>never</em> cure a focus that requires drainage or debridement — <strong>source control is the rate-limiting step for survival</strong> in the severe end of the spectrum.`,
            ar: `جرّد كلّ انتان للنسج الرخوة إلى <strong>سؤالين</strong>: <strong>(1) هل ثمّة بؤرة تحتاج سيطرة جراحية على المصدر</strong> (خراج يُفجَّر، نسيج متموّت يُستأصَل)؟ و<strong>(2) ما الصاد المناسب؟</strong> وأعلى تمييز عائداً في الفصل كلّه هو <strong>نخري مقابل غير نخري</strong>، لأنّه يحوّل جواب السؤال الأول من «ربّما» إلى «<strong>اعمل الآن</strong>». والصادّات وحدها لا تشفي أبداً بؤرةً تحتاج تفجيراً أو تنضيراً — و<strong>السيطرة على المصدر هي الخطوة المحدِّدة للبقيا</strong> في الطرف الشديد من الطيف.`
          }
        },
        {
          type: 'card', hy: '★ طيف الشدّة ومفردات يجب ضبطها',
          title: { en: 'Severity spectrum & vocabulary you must nail', ar: 'طيف الشدّة ومفردات يجب إتقانها' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Anatomic depth ladder:</strong> epidermis → dermis → subcutaneous fat → (superficial then deep) fascia → muscle. Naming follows the deepest layer involved: <strong>impetigo/erysipelas</strong> (epidermis/upper dermis), <strong>cellulitis</strong> (deep dermis + subcutis), <strong>fasciitis</strong> (fascia), <strong>myositis/myonecrosis</strong> (muscle).', ar: '<strong>سلّم العمق التشريحي:</strong> بشرة → أدمة → شحم تحت الجلد → لفافة (سطحية ثم عميقة) → عضل. والتسمية تتبع أعمق طبقة مُصابة: <strong>قوباء/حُمرة</strong> (بشرة/أدمة علوية)، <strong>التهاب خلوي</strong> (أدمة عميقة + تحت الجلد)، <strong>التهاب لفافة</strong> (اللفافة)، <strong>التهاب/نخر عضلي</strong> (العضل).' },
              { en: '"<strong>Uncomplicated / nonpurulent</strong>" = antibiotics-treatable; "<strong>complicated</strong>" = necrotizing infection, burn-wound infection, large/deep-space abscess, infected pressure ulcer → operative source control + likely ICU.', ar: '«<strong>غير معقّد / غير قيحي</strong>» = قابل للعلاج بالصادّات؛ «<strong>معقّد</strong>» = انتان نخري، انتان جرح حرق، خراج كبير/عميق الحيّز، قرحة اضطجاع مُنتِنة → سيطرة جراحية على المصدر + عناية مشدّدة غالباً.' },
              { en: '<strong>Purulent vs nonpurulent</strong> is the practical branch point in nonnecrotizing disease: purulence → <strong>drain it + cover S. aureus/CA-MRSA</strong>; nonpurulent → <strong>streptococcal coverage, no drainage</strong>.', ar: '<strong>قيحي مقابل غير قيحي</strong> هو نقطة التفرّع العملية في المرض غير النخري: قيحي → <strong>فجّره + غطِّ العنقودية/CA-MRSA</strong>؛ غير قيحي → <strong>تغطية عقدية، بلا تفجير</strong>.' },
              { en: '<strong>Why morbidity is so high in complicated SSTI:</strong> a dysregulated host response → <strong>sepsis</strong> → organ dysfunction; disseminated infection then becomes a complex diagnostic/therapeutic problem with prolonged ICU stay and cost.', ar: '<strong>لماذا المراضة عالية في SSTI المعقّد:</strong> استجابة مضيف مضطربة → <strong>إنتان دموي</strong> → خلل وظيفي عضوي؛ ثم يصير الانتان المنتشر مشكلة تشخيصية/علاجية معقّدة بإقامة عناية مطوّلة وكلفة.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 2) غير النخرية — عموميات ===================== */
    {
      id: 'nonnec',
      title: { en: 'Nonnecrotizing SSTIs — Overview', ar: 'الانتانات غير النخرية — عموميات' },
      intro: { en: 'Source: Sabiston 22e, Ch.35 — Nonnecrotizing Soft Tissue Infections.', ar: 'المصدر: Sabiston ط22، فصل 35 — الانتانات غير النخرية.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Nonnecrotizing SSTIs hit roughly <strong>10% of hospitalized patients</strong> and are bread-and-butter problems for general surgeons. They are typically confined to the <strong>subcutaneous level</strong> and include <strong>erysipelas, impetigo, folliculitis, and simple & complex abscesses</strong>. The intact skin — normally colonized by many bacterial strains — is the body\'s first physical barrier against microbial invasion of the dermis and deeper layers.`,
            ar: `تصيب الانتانات غير النخرية نحو <strong>10% من المرضى المستشفَيين</strong> وهي من أكثر المشكلات شيوعاً أمام الجرّاح العام. وتنحصر عادةً في <strong>مستوى تحت الجلد</strong> وتشمل <strong>الحُمرة، القوباء (impetigo)، التهاب الجريبات، والخراجات البسيطة والمعقّدة</strong>. والجلد السليم — المُستعمَر طبيعياً بسلالات جرثومية عديدة — هو الحاجز الفيزيائي الأول للجسم ضدّ غزو الجراثيم للأدمة والطبقات الأعمق.`
          }
        },
        {
          type: 'info-box', variant: 'success', hy: '★ آلية الحدوث',
          html: {
            en: `Although SSTIs can arise by <strong>hematogenous spread</strong>, far more often the cause is a <strong>breached skin barrier</strong> (trauma, surgery, pressure, etc.) <strong>combined with weakened host defenses</strong> (diabetes, steroids, immunosuppressants). Both elements together typically tip the balance toward infection.`,
            ar: `مع أنّ هذه الانتانات قد تنشأ بالانتشار <strong>الدموي</strong>، إلا أنّ السبب الأشيع بكثير هو <strong>اختراق الحاجز الجلدي</strong> (رضّ، جراحة، ضغط، إلخ) <strong>مقترناً بضعف دفاعات المضيف</strong> (سكري، ستيرويدات، مثبّطات مناعة). واجتماع العاملين معاً هو ما يميل بالكفّة عادةً نحو الانتان.`
          }
        },
        {
          type: 'card', hy: '★ الحاجز الجلدي ولماذا ينهار',
          title: { en: 'The skin barrier — and the "two-hit" model', ar: 'الحاجز الجلدي — ونموذج «الضربتين»' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Intact skin is the <strong>primary physical barrier</strong>: it is normally colonized by many bacterial strains (commensal flora) that resist deeper invasion of the dermis and subcutis. Infection is not just "bacteria present" — it needs <strong>a way in</strong> plus <strong>a host that cannot clear it</strong>.', ar: 'الجلد السليم هو <strong>الحاجز الفيزيائي الأول</strong>: مُستعمَر طبيعياً بسلالات جرثومية عديدة (جراثيم متعايشة) تقاوم الغزو الأعمق للأدمة وتحت الجلد. والانتان ليس مجرّد «وجود جراثيم» — بل يحتاج <strong>منفذ دخول</strong> + <strong>مضيفاً عاجزاً عن إزالته</strong>.' },
              { en: '<strong>First hit (portal of entry):</strong> trauma, surgical incision, pressure/friction, maceration, tinea pedis fissures, IV catheters, bites, burns. <strong>Second hit (impaired defenses):</strong> diabetes, obesity, corticosteroids, chemotherapy/biologics, peripheral vascular disease, lymphedema, chronic kidney disease.', ar: '<strong>الضربة الأولى (منفذ الدخول):</strong> رضّ، شقّ جراحي، ضغط/احتكاك، تمعّر، شقوق سعفة القدم، قثاطر وريدية، عضّات، حروق. و<strong>الضربة الثانية (ضعف الدفاعات):</strong> سكري، بدانة، ستيرويدات قشرية، علاج كيميائي/بيولوجي، داء وعائي محيطي، وذمة لمفية، داء كلوي مزمن.' },
              { en: '<strong>Lower-limb predilection:</strong> dependency, venous insufficiency, lymphedema, and tinea pedis explain why cellulitis clusters in the legs; treating the macerated/fissured skin and the edema is part of preventing recurrence.', ar: '<strong>ميل الطرف السفلي:</strong> التدلّي، القصور الوريدي، الوذمة اللمفية، وسعفة القدم تفسّر تجمّع الالتهاب الخلوي في الساقين؛ ومعالجة الجلد المُتمعِّر/المُتشقِّق والوذمة جزء من الوقاية من النكس.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 3) تشخيص غير النخرية ===================== */
    {
      id: 'nonnec-dx',
      title: { en: 'Diagnostic Workup of Nonnecrotizing SSTI', ar: 'الاستقصاء التشخيصي للانتان غير النخري' },
      intro: { en: 'Source: Sabiston 22e, Ch.35 — Diagnostic Workup of Nonnecrotizing Soft Tissue Infection.', ar: 'المصدر: Sabiston ط22، فصل 35 — الاستقصاء التشخيصي للانتان غير النخري.' },
      blocks: [
        {
          type: 'info-box', variant: 'warning', hy: '★ القاعدة الذهبية',
          html: {
            en: `Diagnosis is <strong>predominantly clinical</strong>. Imaging is a useful <em>adjunct</em> depending on the patient and the resources available — but <strong>obtaining imaging must never delay operative intervention</strong>, especially in the acutely ill.`,
            ar: `التشخيص <strong>سريري بالدرجة الأولى</strong>. والتصوير <em>مساعِد</em> مفيد بحسب حالة المريض والموارد المتاحة — لكنّ <strong>إجراء التصوير يجب ألّا يؤخّر أبداً التدخّل الجراحي</strong>، خاصةً في المريض الحادّ المرض.`
          }
        },
        {
          type: 'table', hy: '★ وسائط التصوير للانتان غير النخري',
          caption: { en: 'Imaging options & roles', ar: 'خيارات التصوير وأدوارها' },
          headers: [ { en: 'Modality', ar: 'الوسيلة' }, { en: 'Strengths & limits', ar: 'النقاط والقيود' } ],
          rows: [
            [ { en: 'Plain radiograph', ar: 'صورة بسيطة' }, { en: 'Detects soft-tissue gas & foreign bodies; least sensitive overall', ar: 'تكشف الغاز والأجسام الغريبة في النسج؛ الأقل حساسيةً عموماً' } ],
            [ { en: 'Ultrasound (POCUS)', ar: 'إيكو (POCUS)' }, { en: 'Cheap, available; tells if there is a deeper component/abscess; more sensitive than plain films; SIS recommends it — changes management in up to 10%. Limits: can\'t assess deep structures, may underestimate extent', ar: 'رخيص، متوفّر؛ يبيّن وجود مكوّن أعمق/خراج؛ أكثر حساسيةً من الصورة البسيطة؛ توصي به SIS — يغيّر التدبير في حتى 10%. قيوده: لا يقيّم البنى العميقة وقد يقلّل تقدير الامتداد' } ],
            [ { en: 'CT (contrast)', ar: 'CT (مع تباين)' }, { en: 'Fast, available, interpretable; reaches deeper than US. Signs: skin thickening, fat stranding, edema, ± gas, thickened fascia; an abscess = ring-enhancing fluid collection', ar: 'سريع، متوفّر، قابل للتفسير؛ يصل أعمق من الإيكو. علاماته: ثخانة جلد، تخطّط شحمي، وذمة، ± غاز، لفافة مُثخَّنة؛ والخراج = تجمّع سائل مُعزِّز حلقياً' } ],
            [ { en: 'MRI (+ IV gadolinium)', ar: 'MRI (+ غادولينيوم وريدي)' }, { en: 'Best soft-tissue detail; more sensitive than CT for inflammation, fasciitis, myositis, necrosis. Limits: time-consuming, costly, not always available', ar: 'أفضل تفصيل للنسج الرخوة؛ أكثر حساسيةً من الـCT للالتهاب والتهاب اللفافة والعضل والنخر. قيوده: يستهلك وقتاً، مكلف، وليس دائم التوفّر' } ]
          ]
        },
        {
          type: 'card', hy: '★ متى نأخذ الزروع؟',
          title: { en: 'When cultures are (and are not) warranted', ar: 'متى تُستطبّ الزروع (ومتى لا)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'In a <strong>recurrent abscess</strong>: identify and remove any foreign material, and send <strong>bacterial cultures</strong> for species ID and susceptibility.', ar: 'في <strong>الخراج الناكس</strong>: حدِّد وانزع أيّ مادة غريبة، وأرسِل <strong>زروعاً جرثومية</strong> لتحديد النوع والحساسية.' },
              { en: 'Routine cultures, aspirates, or skin biopsies of <strong>cellulitis or erysipelas are NOT warranted</strong> — unless the patient is <strong>immunocompromised</strong> or shows signs of systemic illness.', ar: 'الزروع الروتينية أو الرشافات أو خزعات الجلد في <strong>الالتهاب الخلوي أو الحُمرة غير مُستطبّة</strong> — إلّا إن كان المريض <strong>منقوص المناعة</strong> أو ظهرت عليه علامات مرض جهازي.' },
              { en: 'Why low-yield: <strong>blood cultures are positive in <5%</strong> of cellulitis; <strong>biopsy yields organisms in up to 30%</strong> but bacterial concentrations are usually very low. As with NSTI, <strong>appropriate antibiotics + source control (when needed)</strong> are the pillars of cure.', ar: 'سبب ضعف العائد: <strong>زرع الدم إيجابي في <5%</strong> من الالتهاب الخلوي؛ و<strong>الخزعة تُظهر جراثيم في حتى 30%</strong> لكنّ التراكيز الجرثومية عادةً منخفضة جداً. وكما في النخرية، <strong>الصادّات المناسبة + السيطرة على المصدر (عند اللزوم)</strong> ركيزتا الشفاء.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'success', hy: '★ كيف يغيّر POCUS قرارك',
          html: {
            en: `Practical use of <strong>point-of-care ultrasound (POCUS)</strong> in an indurated, red, tender area: it answers "<strong>is there drainable fluid hiding under this cellulitis?</strong>" Finding an occult abscess flips management from antibiotics-only to <strong>I&D</strong> — this is the up-to-<strong>10%</strong> management change the SIS cites. It also spares you an unnecessary incision into a purely phlegmonous (non-fluid) area. <strong>Limits:</strong> it cannot read deep structures and can <strong>underestimate the true extent</strong>, so a negative scan in a sick patient does not reassure.`,
            ar: `الاستعمال العملي لـ<strong>إيكو نقطة الرعاية (POCUS)</strong> في منطقة متصلّبة حمراء مؤلمة: يجيب عن «<strong>هل ثمّة سائل قابل للتفجير مختبئ تحت هذا الالتهاب الخلوي؟</strong>» وإيجاد خراج خفيّ يقلب التدبير من صادّات-فقط إلى <strong>شقّ وتفجير</strong> — وهذا هو تغيير التدبير حتى <strong>10%</strong> الذي تذكره SIS. ويجنّبك أيضاً شقّاً غير ضروري في منطقة بلغمونية بحتة (بلا سائل). و<strong>قيوده:</strong> لا يقرأ البنى العميقة وقد <strong>يقلّل التقدير الحقيقي للامتداد</strong>، فالفحص السلبي في مريض متوعّك لا يطمئن.`
          }
        }
      ]
    },

    /* ===================== 4) الكيانات والصادّات ===================== */
    {
      id: 'entities',
      title: { en: 'Specific Entities & Antibiotic Therapy', ar: 'الكيانات النوعية والعلاج بالصادّات' },
      intro: { en: 'Source: Sabiston 22e, Ch.35 — Types & Treatment of Nonnecrotizing SSTI (erysipelas, furuncle/carbuncle, abscess, cellulitis).', ar: 'المصدر: Sabiston ط22، فصل 35 — أنماط وعلاج الانتان غير النخري (حُمرة، دُمّل/جمرة، خراج، التهاب خلوي).' },
      blocks: [
        {
          type: 'table', hy: '★★ التمييز بين الكيانات',
          caption: { en: 'Four nonnecrotizing entities at a glance', ar: 'أربعة كيانات غير نخرية بلمحة' },
          headers: [ { en: 'Entity', ar: 'الكيان' }, { en: 'Depth / lesion', ar: 'العمق / الآفة' }, { en: 'Organism', ar: 'الجرثوم' }, { en: 'Treatment core', ar: 'جوهر العلاج' } ],
          rows: [
            [ { en: 'Erysipelas', ar: 'الحُمرة' }, { en: 'Upper dermis; painful, RAISED plaque with SHARPLY demarcated border', ar: 'الأدمة العلوية؛ لويحة مؤلمة <strong>مرتفعة</strong> ذات حافة <strong>حادّة محدّدة</strong>' }, { en: 'Group A β-hemolytic strep (S. pyogenes) or other Streptococcus', ar: 'عقديات المجموعة A الحالّة للدم (S. pyogenes) أو عقدية أخرى' }, { en: 'Oral amoxicillin-clavulanate or cephalexin', ar: 'أموكسيسيلين-كلافولانات أو سيفاليكسين فموي' } ],
            [ { en: 'Furuncle ("boil")', ar: 'الدُمّل ("boil")' }, { en: 'Hair-follicle pus collection extending through dermis into subcutis', ar: 'تجمّع قيح في جريب الشعرة يمتدّ عبر الأدمة إلى تحت الجلد' }, { en: 'S. aureus', ar: 'العنقودية المذهبة' }, { en: 'Incision & drainage (I&D); antibiotics not routine', ar: 'شقّ وتفجير (I&D)؛ الصادّات ليست روتينية' } ],
            [ { en: 'Carbuncle', ar: 'الجمرة' }, { en: 'Coalescent lesion of MULTIPLE adjacent follicles; often nape of neck', ar: 'آفة مُتلاحمة من <strong>عدة</strong> جريبات متجاورة؛ غالباً مؤخّرة العنق' }, { en: 'S. aureus', ar: 'العنقودية المذهبة' }, { en: 'I&D; antibiotics only if extensive surrounding cellulitis', ar: 'شقّ وتفجير؛ صادّات فقط إن وُجد التهاب خلوي محيط واسع' } ],
            [ { en: 'Cutaneous abscess', ar: 'الخراج الجلدي' }, { en: 'Pus in dermis ± deeper; painful, fluctuant red nodule with swelling/erythema', ar: 'قيح في الأدمة ± أعمق؛ عقدة حمراء مؤلمة متموّجة مع تورّم/حُمامى' }, { en: 'Often S. aureus (incl. CA-MRSA)', ar: 'غالباً العنقودية المذهبة (incl. CA-MRSA)' }, { en: 'I&D without packing (immunocompetent)', ar: 'شقّ وتفجير دون حشو (سليم المناعة)' } ],
            [ { en: 'Cellulitis', ar: 'الالتهاب الخلوي' }, { en: 'Deeper dermis + subcutaneous fat; ill-defined erythema, warmth, lymphangitis, pain; mostly lower limbs', ar: 'أدمة أعمق + شحم تحت الجلد؛ حُمامى غير محدّدة، دفء، التهاب لمفي وعائي، ألم؛ غالباً الطرفان السفليان' }, { en: 'Streptococci & S. aureus (S. aureus drives most PURULENT cellulitis)', ar: 'عقديات وعنقودية مذهبة (والعنقودية تقود معظم الالتهاب الخلوي <strong>القيحي</strong>)' }, { en: 'Oral amox-clav / narrow β-lactam; purulent → also I&D', ar: 'أموكس-كلاف / β-لاكتام ضيّق فموي؛ والقيحي → شقّ وتفجير أيضاً' } ]
          ]
        },
        {
          type: 'card', hy: '★ تفاصيل الحُمرة والعلاج',
          title: { en: 'Erysipelas — regimens & MRSA risk', ar: 'الحُمرة — الأنظمة وخطر MRSA' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Outpatient: <strong>amoxicillin-clavulanate or cephalexin</strong>. No single antibiotic has proven superior. Inpatient: <strong>cefazolin or amoxicillin-clavulanate</strong>.', ar: 'إسعافي: <strong>أموكسيسيلين-كلافولانات أو سيفاليكسين</strong>. ولم يثبت تفوّق صادّ مفرد. وداخلي: <strong>سيفازولين أو أموكسيسيلين-كلافولانات</strong>.' },
              { en: '<strong>CA-MRSA risk factors:</strong> immunocompromise, contact with MRSA infection, colonization within the past year, ≥5 days of antibiotics in the past 90 days, or no response to first-line therapy. For these → <strong>TMP-SMZ, minocycline, or doxycycline</strong> are reasonable; but since they don\'t cover groups A & B strep, <strong>combination therapy may be needed</strong>.', ar: '<strong>عوامل خطر CA-MRSA:</strong> نقص المناعة، التماس مع انتان MRSA، استعمار خلال السنة الماضية، ≥5 أيام صادّات خلال 90 يوماً، أو عدم استجابة للخط الأول. ولهؤلاء → <strong>TMP-SMZ أو مينوسيكلين أو دوكسيسيكلين</strong> معقول؛ لكن لأنّها لا تغطّي عقديات A وB، <strong>قد يلزم علاج مشترك</strong>.' },
              { en: 'Severe β-lactam allergy (anaphylaxis) → substitute <strong>clindamycin</strong> (resistance rising). Systemic illness → IV agents covering both S. aureus and strep, ± <strong>vancomycin or linezolid</strong> for MRSA (CA-MRSA is rare here). <strong>Linezolid</strong> = high oral bioavailability + inhibits protein/toxin synthesis; <strong>daptomycin</strong> = rapid bactericidal vs gram-positives incl. MRSA.', ar: 'تحسّس β-لاكتام شديد (تأق) → استبدل بـ<strong>كليندامايسين</strong> (المقاومة ترتفع). والمرض الجهازي → عوامل وريدية تغطّي العنقودية والعقديات معاً، ± <strong>فانكومايسين أو لينزوليد</strong> للـMRSA (وهو نادر هنا). و<strong>اللينزوليد</strong> = توافر حيوي فموي عالٍ + يثبّط تركيب البروتين/الذيفان؛ و<strong>الدابتومايسين</strong> = مبيد سريع لإيجابيات الغرام بما فيها MRSA.' },
              { en: '<strong>Duration:</strong> 5 days clears most erysipelas; extend to 10 days if symptoms persist.', ar: '<strong>المدّة:</strong> 5 أيام تُزيل معظم الحُمرة؛ ومدِّد إلى 10 أيام إن استمرّت الأعراض.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ الدُمّل والجمرة',
          title: { en: 'Furuncles & carbuncles', ar: 'الدمامل والجمرات' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Both are superficial; <strong>treatment = I&D</strong>, and <strong>antibiotics are not routinely needed</strong> unless extensive surrounding cellulitis.', ar: 'كلاهما سطحي؛ و<strong>العلاج = شقّ وتفجير</strong>، و<strong>الصادّات ليست لازمة روتينياً</strong> إلّا مع التهاب خلوي محيط واسع.' },
              { en: '<strong>Recurrent furunculosis:</strong> best controlled by <strong>eradicating staph carriage</strong>. <strong>Mupirocin ointment in the anterior nares</strong> (for nasal colonizers) cuts recurrence by <strong>50%</strong>; <strong>daily clindamycin</strong> also reduces subsequent infections.', ar: '<strong>الدُمامل الناكسة:</strong> أفضل ضبطها بـ<strong>استئصال حمل العنقودية</strong>. و<strong>مرهم موبيروسين في فتحتي الأنف الأماميتين</strong> (لمستعمِري الأنف) يخفض النكس <strong>50%</strong>؛ و<strong>الكليندامايسين اليومي</strong> يقلّل الانتانات اللاحقة أيضاً.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ الخراج الجلدي والتفجير',
          title: { en: 'Cutaneous abscess & I&D', ar: 'الخراج الجلدي والتفجير' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'A <strong>simple abscess</strong> = localized erythema/induration, no deep extension, a single cavity (no multiloculation). In the immunocompetent, treat with <strong>I&D without packing</strong>. <strong>Ultrasound-guided aspiration alone is likely to fail.</strong>', ar: '<strong>الخراج البسيط</strong> = حُمامى/تصلّب موضّع، بلا امتداد عميق، جوف وحيد (بلا تعدّد حُجَيرات). وفي سليم المناعة، عالِج بـ<strong>شقّ وتفجير دون حشو</strong>. و<strong>الرشف الموجّه بالإيكو وحده يُرجَّح أن يفشل.</strong>' },
              { en: '<strong>Add antibiotics</strong> for: immunocompromise; multiple abscesses or any >5 cm; abscesses of the face, hand, genitalia, or other hard-to-drain sites; or failure to improve after I&D.', ar: '<strong>أضِف صادّات</strong> في: نقص المناعة؛ خراجات متعدّدة أو أيّ >5 سم؛ خراجات الوجه أو اليد أو التناسلية أو مواقع يصعب تفجيرها؛ أو عدم التحسّن بعد التفجير.' },
              { en: 'After drainage of a simple abscess → <strong>amox-clav, cephalexin, doxycycline, TMP-SMZ, or clindamycin × 5 days</strong> (up to 10 if needed). Deeper/severe purulent infections → <strong>vancomycin, linezolid, tigecycline, daptomycin, ceftaroline, or telavancin</strong>. Adding anti-MRSA therapy may reduce recurrence (data limited).', ar: 'بعد تفجير خراج بسيط → <strong>أموكس-كلاف أو سيفاليكسين أو دوكسيسيكلين أو TMP-SMZ أو كليندامايسين × 5 أيام</strong> (حتى 10 عند اللزوم). والانتانات القيحية الأعمق/الشديدة → <strong>فانكومايسين، لينزوليد، تيغيسيكلين، دابتومايسين، سيفتارولين، أو تيلافانسين</strong>. وإضافة علاج مضاد MRSA قد تقلّل النكس (الأدلّة محدودة).' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ الالتهاب الخلوي — العلاج والمدّة',
          title: { en: 'Cellulitis — regimens, duration, adjuncts', ar: 'الالتهاب الخلوي — الأنظمة والمدّة والمساعِدات' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Typical (nonpurulent) cellulitis: <strong>oral amox-clav or a narrow-spectrum β-lactam</strong> active vs strep for <strong>≤5 days</strong> (up to 10 if persistent). <strong>Purulent cellulitis requires I&D.</strong>', ar: 'الالتهاب الخلوي النموذجي (غير القيحي): <strong>أموكس-كلاف أو β-لاكتام ضيّق</strong> فعّال ضد العقديات لمدة <strong>≤5 أيام</strong> (حتى 10 إن استمرّ). و<strong>الالتهاب الخلوي القيحي يتطلّب شقاً وتفجيراً.</strong>' },
              { en: 'Inpatient/severe: <strong>cefazolin</strong>; for immunocompromised at risk of gram-negatives → <strong>piperacillin/tazobactam</strong>. β-lactam allergy → <strong>clindamycin</strong>. Routine MRSA cover is <strong>not</strong> needed for typical cellulitis in average-risk patients, but consider anti-CA-MRSA agents in <strong>purulent</strong> cellulitis.', ar: 'الداخلي/الشديد: <strong>سيفازولين</strong>؛ ولمنقوصي المناعة المعرّضين لسلبيات الغرام → <strong>بيبيراسيلين/تازوباكتام</strong>. وتحسّس β-لاكتام → <strong>كليندامايسين</strong>. وتغطية MRSA الروتينية <strong>غير</strong> لازمة في الالتهاب الخلوي النموذجي متوسّط الخطر، لكن فكّر بعوامل مضادة CA-MRSA في الالتهاب الخلوي <strong>القيحي</strong>.' },
              { en: '<strong>Avoid fluoroquinolones</strong> — withdrawn from recommendation due to severe, possibly irreversible harms: tendinitis/tendon rupture, peripheral neuropathy, CNS effects. <strong>Omadacycline</strong> (a tetracycline derivative) is noninferior to linezolid but is reserved for multidrug-resistant pathogens, not first line.', ar: '<strong>تجنّب الفلوروكينولونات</strong> — سُحبت من التوصية لأضرار شديدة قد تكون غير عكوسة: التهاب/تمزّق الأوتار، اعتلال عصبي محيطي، تأثيرات على الجهاز العصبي المركزي. و<strong>الأوماداسيكلين</strong> (مشتقّ تتراسيكلين) غير أدنى من اللينزوليد لكنه يُحفَظ للجراثيم متعدّدة المقاومة لا كخط أول.' },
              { en: '<strong>Route AND duration both fail to show a difference:</strong> the evidence finds <strong>no difference in clinical response rates by antibiotic route or by duration</strong> — so for typical (uncomplicated) cellulitis <strong>oral therapy is equivalent to IV</strong>, and no data support courses >5 days for better efficacy. Tailor to etiology, severity, comorbidities, and adequacy of source control. <strong>Adjuncts:</strong> treat macerated skin, keep skin hydrated, and use <strong>limb elevation + compression stockings</strong> to cut edema and prevent recurrences.', ar: '<strong>لا الطريق ولا المدّة يُظهران فرقاً:</strong> لا تجد الأدلّة <strong>فرقاً في معدّلات الاستجابة السريرية حسب طريق الصاد ولا حسب مدّته</strong> — فللالتهاب الخلوي النموذجي (غير المعقّد) يكون <strong>العلاج الفموي معادِلاً للوريدي</strong>، ولا أدلّة تدعم دورات >5 أيام لفعالية أفضل. فصّل وفق المسبّب والشدّة والأمراض المرافقة وكفاية السيطرة على المصدر. و<strong>المساعِدات:</strong> عالِج الجلد المُتمعِّر، حافظ على ترطيب الجلد، واستخدم <strong>رفع الطرف + الجوارب الضاغطة</strong> لتقليل الوذمة ومنع النكس.' }
            ]}
          ]
        },
        {
          type: 'subheading', text: { en: 'Impetigo & folliculitis — the most superficial members', ar: 'القوباء والتهاب الجريبات — الأكثر سطحية' }
        },
        {
          type: 'card', hy: '★ القوباء والتهاب الجريبات',
          title: { en: 'Impetigo & folliculitis (round out the list)', ar: 'القوباء والتهاب الجريبات (لإكمال القائمة)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Impetigo</strong> = a contagious, superficial epidermal infection (S. aureus and/or GAS) giving <strong>honey-colored crusts</strong>; nonbullous is commonest. Treat localized disease with <strong>topical mupirocin</strong>; widespread disease with oral anti-staph/strep agents. It belongs to the nonnecrotizing group listed alongside erysipelas, folliculitis, and abscesses.', ar: '<strong>القوباء</strong> = انتان بشروي سطحي مُعدٍ (عنقودية و/أو GAS) يعطي <strong>قشوراً عسلية اللون</strong>؛ وغير الفقاعية الأشيع. عالِج الموضّع بـ<strong>موبيروسين موضعي</strong>؛ والواسع بصادّات فموية مضادة للعنقودية/العقدية. وهي من المجموعة غير النخرية المذكورة مع الحُمرة والتهاب الجريبات والخراجات.' },
              { en: '<strong>Folliculitis</strong> = inflammation/infection confined to the hair follicle (papules/pustules pierced by a hair). Usually S. aureus; <em>hot-tub folliculitis</em> = Pseudomonas aeruginosa. Most cases resolve with hygiene ± topical therapy; deeper extension produces a <strong>furuncle</strong>.', ar: '<strong>التهاب الجريبات</strong> = التهاب/انتان محصور في جريب الشعرة (حطاطات/بثرات تخترقها شعرة). عادةً عنقودية؛ و<em>التهاب جريبات أحواض الماء الساخن</em> = الزائفة الزنجارية. ومعظمها يزول بالنظافة ± علاج موضعي؛ والامتداد الأعمق يُنتج <strong>دُمّلاً</strong>.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'warning', hy: '★★ بطاقة الصادّات السريعة',
          html: {
            en: `<strong>Cheat sheet — what each agent buys you:</strong> <strong>cephalexin / cefazolin / amoxicillin-clavulanate</strong> = strep + MSSA (first line, NO reliable MRSA). <strong>TMP-SMZ, doxycycline, minocycline</strong> = CA-MRSA but <em>weak/no</em> group A&B strep → may need to combine. <strong>Clindamycin</strong> = strep + staph + <em>toxin suppression</em>, but β-lactam-allergy fallback with <strong>rising resistance</strong>. <strong>Linezolid</strong> = MRSA, near-100% oral bioavailability, inhibits toxin/protein synthesis. <strong>Daptomycin</strong> = rapidly bactericidal MRSA (NOT for lung — inactivated by surfactant). <strong>Vancomycin</strong> = workhorse IV MRSA. <strong>Piperacillin-tazobactam</strong> = broad incl. gram-negatives/anaerobes/Pseudomonas (the immunocompromised cellulitis choice). <strong>Fluoroquinolones = off the list.</strong> <strong>Omadacycline</strong> = reserve for MDR.`,
            ar: `<strong>بطاقة سريعة — ماذا يشتري كلّ عامل:</strong> <strong>سيفاليكسين / سيفازولين / أموكسيسيلين-كلافولانات</strong> = عقدية + MSSA (خط أول، بلا تغطية MRSA موثوقة). و<strong>TMP-SMZ، دوكسيسيكلين، مينوسيكلين</strong> = CA-MRSA لكن <em>ضعيفة/معدومة</em> على عقديات A وB → قد تلزم المشاركة. و<strong>كليندامايسين</strong> = عقدية + عنقودية + <em>كبت الذيفان</em>، لكنه بديل عند تحسّس β-لاكتام مع <strong>مقاومة مرتفعة</strong>. و<strong>لينزوليد</strong> = MRSA، توافر فموي يقارب 100%، يثبّط الذيفان/البروتين. و<strong>دابتومايسين</strong> = مبيد سريع للـMRSA (ليس للرئة — يعطّله السطحيّ). و<strong>فانكومايسين</strong> = حصان MRSA الوريدي. و<strong>بيبيراسيلين-تازوباكتام</strong> = واسع يشمل سلبيات الغرام/اللاهوائيات/الزائفة (خيار التهاب الخلوي لمنقوص المناعة). و<strong>الفلوروكينولونات = خارج القائمة.</strong> و<strong>أوماداسيكلين</strong> = احتياطي لمتعدّدة المقاومة.`
          }
        }
      ]
    },

    /* ===================== 5) النخرية — التعريف ===================== */
    {
      id: 'nsti',
      title: { en: 'Necrotizing SSTIs — Definition & Epidemiology', ar: 'الانتانات النخرية — التعريف والوبائيات' },
      intro: { en: 'Source: Sabiston 22e, Ch.35 — Necrotizing Soft Tissue Infections (intro).', ar: 'المصدر: Sabiston ط22، فصل 35 — الانتانات النخرية للنسج الرخوة (مقدمة).' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `<strong>Necrotizing soft tissue infection (NSTI)</strong> is an all-encompassing label for any <strong>rapidly progressing</strong> infection involving any or all soft-tissue layers — dermis, subcutaneous tissue, superficial and deep fascia, and muscle. Its defining feature (vs nonnecrotizing disease) is <strong>thrombosis of venules and arterioles → ischemia and necrosis</strong> that usually extends <strong>beyond the subcutaneous layer</strong>. The umbrella includes <strong>necrotizing cellulitis, necrotizing fasciitis, necrotizing myositis, Fournier gangrene, Meleney streptococcal gangrene, and clostridial myonecrosis</strong>.`,
            ar: `<strong>الإنتان النخري للنسج الرخوة (NSTI)</strong> مصطلح جامع لأيّ انتان <strong>سريع التقدّم</strong> يصيب أيّاً من طبقات النسيج الرخو أو كلّها — الأدمة، تحت الجلد، اللفافة السطحية والعميقة، والعضل. وسمته المميِّزة (مقابل المرض غير النخري) هي <strong>خثار الوريدات والشُرينات → إقفار ونخر</strong> يمتدّ عادةً <strong>إلى ما بعد طبقة تحت الجلد</strong>. وتشمل المظلّة <strong>التهاب الخلايا النخري، التهاب اللفافة النخري، التهاب العضل النخري، غنغرينة Fournier، غنغرينة Meleney العقدية، والنخر العضلي المطثي</strong>.`
          }
        },
        {
          type: 'info-box', variant: 'danger', hy: '★ التوزّع والإنذار',
          html: {
            en: `NSTIs are most common in the <strong>extremities and abdominal wall</strong>, though any region can be affected; <strong>Fournier gangrene</strong> is the fulminant form of the <strong>perineum, genitalia, or perianal region</strong>. Whatever the site or layer, all NSTIs share <strong>rapid progression, tissue necrosis, and high rates of sepsis and death</strong>, demanding <strong>rapid surgery plus adjunctive therapy</strong>.`,
            ar: `الانتانات النخرية أشيع في <strong>الأطراف وجدار البطن</strong>، وإن كان أيّ موضع قد يُصاب؛ و<strong>غنغرينة Fournier</strong> هي الشكل الصاعق في <strong>العِجان أو الأعضاء التناسلية أو المنطقة حول الشرج</strong>. وأيّاً كان الموقع أو الطبقة، تشترك كلّ الانتانات النخرية في <strong>التقدّم السريع والنخر النسيجي ومعدّلات عالية من الإنتان والوفاة</strong>، فتتطلّب <strong>جراحة سريعة مع علاج مساعِد</strong>.`
          }
        },
        {
          type: 'card', hy: '★ الوبائيات وصعوبة التشخيص',
          title: { en: 'Incidence & diagnostic difficulty', ar: 'الإصابة وصعوبة التشخيص' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Early diagnosis hinges on a <strong>high index of suspicion</strong> — but NSTI is relatively rare, so clinicians are often unfamiliar with it.', ar: 'يعتمد التشخيص الباكر على <strong>درجة شكّ عالية</strong> — لكنّ النخرية نادرة نسبياً، فكثيراً ما يجهلها الأطباء.' },
              { en: 'US estimates historically cited <strong>1000–1500 cases/year</strong>, but these likely undercount (extrapolated from CDC GAS surveillance, which is only a fraction of NSTIs). A more recent National Inpatient Sample analysis estimated <strong>33,600 cases in 2018 (≈10.3 per 100,000)</strong>.', ar: 'قدّرت تقديرات أمريكية تاريخياً <strong>1000–1500 حالة/سنة</strong>، لكنّها أرجح أن تكون أقلّ من الواقع (مُستقرأة من ترصّد CDC للـGAS، وهي جزء فقط من النخرية). وتقدير أحدث من عيّنة المرضى الداخليين الوطنية قدّر <strong>33,600 حالة في 2018 (≈10.3 لكل 100,000)</strong>.' },
              { en: 'Case numbers seem to be <strong>rising</strong> — unclear if from greater awareness, an aging population, or better survival of immunosuppressed patients.', ar: 'أعداد الحالات تبدو في <strong>ارتفاع</strong> — وليس واضحاً إن كان لزيادة الوعي أو شيخوخة السكّان أو تحسّن بقيا منقوصي المناعة.' }
            ]}
          ]
        },
        {
          type: 'subheading', text: { en: 'The named NSTI entities (one umbrella, many faces)', ar: 'كيانات النخرية المُسمّاة (مظلّة واحدة، وجوه عديدة)' }
        },
        {
          type: 'table', hy: '★ مصطلحات تحت مظلّة NSTI',
          caption: { en: 'Terms grouped under "NSTI"', ar: 'مصطلحات مجموعة تحت «NSTI»' },
          headers: [ { en: 'Term', ar: 'المصطلح' }, { en: 'Deepest layer / hallmark', ar: 'أعمق طبقة / السمة' } ],
          rows: [
            [ { en: 'Necrotizing cellulitis', ar: 'التهاب خلوي نخري' }, { en: 'Necrosis of skin + subcutaneous fat', ar: 'نخر الجلد + الشحم تحت الجلد' } ],
            [ { en: 'Necrotizing fasciitis', ar: 'التهاب لفافة نخري' }, { en: 'Spreads along (superficial then deep) fascial planes; classic "finger-test" disease', ar: 'ينتشر على المستويات اللفافية (سطحية ثم عميقة)؛ مرض «اختبار الإصبع» الكلاسيكي' } ],
            [ { en: 'Necrotizing myositis', ar: 'التهاب عضلي نخري' }, { en: 'Muscle involvement (often GAS)', ar: 'إصابة العضل (غالباً GAS)' } ],
            [ { en: 'Fournier gangrene', ar: 'غنغرينة Fournier' }, { en: 'Fulminant NSTI of perineum / genitalia / perianal region', ar: 'نخرية صاعقة في العِجان / التناسلية / حول الشرج' } ],
            [ { en: 'Meleney streptococcal gangrene', ar: 'غنغرينة Meleney العقدية' }, { en: 'Progressive synergistic gangrene (postoperative, slowly spreading)', ar: 'غنغرينة تآزرية تقدّمية (بعد الجراحة، بطيئة الانتشار)' } ],
            [ { en: 'Clostridial myonecrosis (gas gangrene)', ar: 'النخر العضلي المطثي (غنغرينة غازية)' }, { en: 'Clostridium (alpha toxin); crepitus, now relatively uncommon', ar: 'مطثية (ذيفان ألفا)؛ فرقعة، صارت غير شائعة نسبياً' } ]
          ]
        },
        {
          type: 'info-box', variant: 'danger', hy: '★ لماذا الخثار = نخر',
          html: {
            en: `<strong>The unifying mechanism:</strong> bacterial enzymes and toxins trigger <strong>thrombosis of dermal/subcutaneous venules and arterioles</strong>. The resulting <strong>microvascular occlusion</strong> cuts perfusion → ischemia → necrosis that races <em>below</em> the skin along low-resistance fascial planes. This is exactly why the <strong>skin can look deceptively normal</strong> while the deep tissue is dying, why <strong>antibiotics cannot reach</strong> the thrombosed dead zone, and why <strong>only the scalpel</strong> removes the source.`,
            ar: `<strong>الآلية الموحِّدة:</strong> أنزيمات الجراثيم وذيفاناتها تُحدِث <strong>خثاراً في وريدات وشُرينات الأدمة/تحت الجلد</strong>. والانسداد <strong>الوعائي الدقيق</strong> الناتج يقطع التروية → إقفار → نخر يندفع <em>تحت</em> الجلد على المستويات اللفافية قليلة المقاومة. ولهذا تماماً <strong>قد يبدو الجلد طبيعياً خادعاً</strong> بينما النسيج العميق يموت، ولهذا <strong>لا تصل الصادّات</strong> للمنطقة الميتة المتخثّرة، ولهذا <strong>المشرط وحده</strong> يزيل المصدر.`
          }
        }
      ]
    },

    /* ===================== 6) أنماط النخرية والذيفانات ===================== */
    {
      id: 'nsti-types',
      title: { en: 'Clinical Manifestations & Types of NSTI', ar: 'التظاهرات السريرية وأنماط النخرية' },
      intro: { en: 'Source: Sabiston 22e, Ch.35 — Clinical Manifestations & Types of NSTI (Table 35.1 toxins).', ar: 'المصدر: Sabiston ط22، فصل 35 — التظاهرات وأنماط النخرية (جدول 35.1 الذيفانات).' },
      blocks: [
        {
          type: 'info-box', variant: 'danger', hy: '★★ معدّل سوء التشخيص',
          html: {
            en: `Up to <strong>71% of NSTIs are misdiagnosed at first evaluation</strong> → inadequate treatment and delayed source control → higher mortality. A key reason is the <strong>heterogeneous presentation</strong>.`,
            ar: `حتى <strong>71% من الانتانات النخرية تُشخَّص خطأً عند التقييم الأول</strong> → علاج ناقص وتأخّر السيطرة على المصدر → وفيات أعلى. وسبب رئيسي هو <strong>تباين العرض السريري</strong>.`
          }
        },
        {
          type: 'compare-grid',
          cards: [
            { variant: 'danger', title: { en: 'Fast & toxic phenotype', ar: 'النمط السريع السُّمّي' },
              blocks: [{ type: 'paragraph', html: {
                en: `NSTIs from <strong>GAS, Clostridium, and Vibrio</strong> tend to show <strong>rapid onset and progression</strong> — pain out of proportion to exam, cutaneous findings, and <strong>severe systemic toxicity → sepsis</strong>. Here the diagnosis is clearer and definitive treatment usually starts quickly without further testing.`,
                ar: `الانتانات الناجمة عن <strong>GAS والمطثيات والضمّات</strong> تميل إلى <strong>بدء وتقدّم سريعين</strong> — ألم لا يتناسب مع الفحص، موجودات جلدية، و<strong>تسمّم جهازي شديد → إنتان</strong>. وهنا يكون التشخيص أوضح ويبدأ العلاج الحاسم سريعاً عادةً دون فحوص إضافية.` } }] },
            { variant: 'warning', title: { en: 'Indolent phenotype', ar: 'النمط الخامل' },
              blocks: [{ type: 'paragraph', html: {
                en: `<strong>Polymicrobial</strong> NSTIs may be <strong>indolent</strong>, with ambiguous symptoms and <strong>no systemic toxicity</strong>. Patients may delay seeking care, and once they do, <strong>unnecessary imaging/testing can cause further delays</strong> and worse outcomes.`,
                ar: `الانتانات <strong>متعدّدة الجراثيم</strong> قد تكون <strong>خاملة</strong>، بأعراض ملتبسة و<strong>بلا تسمّم جهازي</strong>. وقد يتأخّر المرضى في طلب الرعاية، وحين يفعلون، قد يسبّب <strong>التصوير/الفحص غير الضروري مزيداً من التأخير</strong> ونتائج أسوأ.` } }] }
          ]
        },
        {
          type: 'table', hy: '★★ الأنماط الثلاثة للنخرية',
          caption: { en: 'Three categories of NSTI', ar: 'الفئات الثلاث للنخرية' },
          headers: [ { en: 'Type', ar: 'النمط' }, { en: 'Microbiology', ar: 'الجراثيم' }, { en: 'Typical host / clues', ar: 'المضيف النموذجي / المفاتيح' } ],
          rows: [
            [ { en: 'Type I (most common)', ar: 'النمط I (الأشيع)' }, { en: 'Polymicrobial: gram-positive + gram-negative + anaerobes', ar: 'متعدّد الجراثيم: إيجابي + سلبي غرام + لاهوائيات' }, { en: 'Immunocompromised or multiple comorbidities (diabetes, renal failure, PVD); microbial synergy → more insidious onset', ar: 'منقوص المناعة أو أمراض مرافقة متعدّدة (سكري، فشل كلوي، داء وعائي محيطي)؛ والتآزر الجرثومي → بدء أكثر خفاءً' } ],
            [ { en: 'Type II', ar: 'النمط II' }, { en: 'Monomicrobial: GAS (toxin-producing S. pyogenes) most isolated; MRSA in parts of the US', ar: 'مفرد الجرثوم: GAS (S. pyogenes المنتجة للذيفان) الأكثر عزلاً؛ وMRSA في أجزاء من أمريكا' }, { en: 'Younger, healthier patients; may report trauma, surgery, or IV drug use; exotoxins → T-cell activation + cytokine cascade → fulminant toxicity WITHOUT synergy', ar: 'مرضى أصغر وأصحّ؛ قد يذكرون رضّاً أو جراحة أو حقناً وريدياً للمخدّرات؛ والذيفانات الخارجية → تفعيل خلايا T + سيل سيتوكيني → تسمّم صاعق <strong>دون</strong> تآزر' } ],
            [ { en: 'Type III', ar: 'النمط III' }, { en: 'Vibrio vulnificus or Clostridium species (some lump these into type I)', ar: 'Vibrio vulnificus أو أنواع Clostridium (يضمّها بعضهم للنمط I)' }, { en: 'Classic clostridial myonecrosis now relatively uncommon; gram-negative & MDR infections reportedly increasing', ar: 'النخر العضلي المطثي الكلاسيكي صار غير شائع نسبياً؛ وانتانات سلبيات الغرام ومتعدّدة المقاومة في ازدياد مُبلَّغ' } ]
          ]
        },
        {
          type: 'table', hy: '★ الذيفانات الجرثومية وآثارها (جدول 35.1)',
          caption: { en: 'Bacterial toxins & their effects', ar: 'الذيفانات الجرثومية وآثارها' },
          headers: [ { en: 'Organism', ar: 'الجرثوم' }, { en: 'Toxic substance(s)', ar: 'المادة/المواد السُّمّية' }, { en: 'Effects', ar: 'الآثار' } ],
          rows: [
            [ { en: 'Clostridia', ar: 'المطثيات' }, { en: 'Alpha toxin', ar: 'الذيفان ألفا' }, { en: 'Tissue necrosis; cardiovascular collapse', ar: 'نخر نسيجي؛ انهيار قلبي وعائي' } ],
            [ { en: 'Streptococci & staphylococci', ar: 'العقديات والعنقوديات' }, { en: 'M-1 & M-3 proteins; exotoxins A, B, C; streptolysin O; superantigen', ar: 'بروتينات M-1 وM-3؛ ذيفانات خارجية A، B، C؛ ستربتوليزين O؛ مستضدّ فائق' }, { en: '↑ adhesion & escape from phagocytosis; endothelial damage → loss of microvascular integrity, tissue edema, impaired capillary flow; stimulate CD4 cells & macrophages → TNF-α, IL-1, IL-6; stimulate T cells → excessive cytokine; emesis', ar: '↑الالتصاق والإفلات من البلعمة؛ أذية بطانية → فقد سلامة الأوعية الدقيقة، وذمة نسيجية، اختلال الجريان الشعري؛ تحفّز خلايا CD4 والبلاعم → TNF-α، IL-1، IL-6؛ تحفّز خلايا T → سيتوكين مفرط؛ إقياء' } ],
            [ { en: 'Vibrio vulnificus', ar: 'Vibrio vulnificus' }, { en: 'Hemolysin; cytolysin; LPS (lipopolysaccharide)', ar: 'هيموليزين؛ سيتوليزين؛ LPS (عديد سكاريد دهني)' }, { en: 'Iron release; ↑ vascular permeability; endothelial apoptosis; hypotension; cytokine (TNF-α) release', ar: 'تحرّر الحديد؛ ↑النفوذية الوعائية؛ موت بطانة مبرمج؛ هبوط ضغط؛ تحرّر سيتوكين (TNF-α)' } ]
          ]
        },
        {
          type: 'info-box', variant: 'warning',
          html: {
            en: `Whatever the type or pathogen, <strong>every NSTI can become severe and mandates immediate surgery</strong>. Patient demographics and the organisms involved both shape why presentations vary in severity.`,
            ar: `أيّاً كان النمط أو الجرثوم، <strong>كلّ إنتان نخري قد يصير شديداً ويفرض جراحةً فورية</strong>. وكلّ من ديموغرافيا المريض والجراثيم المتورّطة يشكّلان سبب تباين شدّة العرض.`
          }
        },
        {
          type: 'card', hy: '★★ المفاتيح الوبائية والعلامات المبكرة',
          title: { en: 'Exposure clues & the earliest red flags', ar: 'مفاتيح التعرّض وأبكر العلامات الحمراء' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Pain out of proportion to exam</strong> is the classic earliest clue (Type II/GAS), often preceding any skin change. Other early red flags: <strong>rapidly advancing erythema, tense edema beyond the erythema, woody-hard induration, systemic toxicity that seems "too sick" for a simple cellulitis.</strong>', ar: '<strong>ألم لا يتناسب مع الفحص</strong> هو المفتاح المبكّر الكلاسيكي (النمط II/GAS)، وغالباً يسبق أيّ تغيّر جلدي. وعلامات حمراء مبكرة أخرى: <strong>حُمامى سريعة التمدّد، وذمة مشدودة تتجاوز الحُمامى، تصلّب خشبيّ، وتسمّم جهازي يبدو «أشدّ» من التهاب خلوي بسيط.</strong>' },
              { en: '<strong>Vibrio vulnificus:</strong> seawater exposure or raw/undercooked shellfish (oysters), especially in <strong>cirrhosis / iron overload / hemochromatosis</strong>; hemorrhagic bullae. <strong>Aeromonas hydrophila:</strong> fresh/brackish water, soil contamination, medicinal leeches. <strong>Clostridium:</strong> deep contaminated/penetrating trauma, IV drug use (skin-popping); crepitus from gas.', ar: '<strong>Vibrio vulnificus:</strong> تعرّض لماء البحر أو محار نيء/غير مطهوّ (المحّار)، خاصة في <strong>تشمّع الكبد / فرط الحديد / داء ترسّب الأصبغة الدموية</strong>؛ فقاعات نزفية. و<strong>Aeromonas hydrophila:</strong> ماء عذب/قليل الملوحة، تلوّث بالتربة، علقات طبية. و<strong>Clostridium:</strong> رضّ عميق ملوّث/نافذ، حقن وريدي للمخدّرات؛ فرقعة من الغاز.' },
              { en: '<strong>Why Type I is sneaky:</strong> microbial <strong>synergy</strong> (aerobe consumes O₂ → favors anaerobe; one organism\'s enzymes help another) drives an insidious, low-toxicity course in diabetic/immunocompromised hosts → easy to under-call. <strong>Why Type II is explosive:</strong> GAS/staph <strong>superantigens</strong> bypass normal antigen processing, activating huge numbers of T cells → cytokine storm → toxic shock <em>without</em> needing synergy.', ar: '<strong>لماذا النمط I ماكر:</strong> <strong>التآزر</strong> الجرثومي (الهوائي يستهلك O₂ → يُحابي اللاهوائي؛ أنزيمات جرثوم تخدم آخر) يقود مساراً خفيّاً قليل التسمّم في السكري/منقوص المناعة → سهل الاستهانة. و<strong>لماذا النمط II انفجاري:</strong> <strong>المستضدّات الفائقة</strong> للعقدية/العنقودية تتجاوز معالجة المستضدّ الطبيعية فتُفعّل أعداداً هائلة من خلايا T → عاصفة سيتوكينية → صدمة سُمّية <em>دون</em> حاجة للتآزر.' },
              { en: '<strong>Toxic shock syndrome (TSS) overlap:</strong> Type II NSTI can co-present with streptococcal/staphylococcal TSS (fever, hypotension, diffuse erythroderma, multiorgan failure). The toxins in Table 35.1 (M proteins, exotoxins A/B/C, streptolysin O, alpha toxin) explain both the local necrosis and the systemic collapse.', ar: '<strong>تداخل متلازمة الصدمة السُّمّية (TSS):</strong> قد يتزامن النمط II مع TSS العقدية/العنقودية (حمّى، هبوط ضغط، احمرار جلدي منتشر، فشل أعضاء متعدّد). والذيفانات في جدول 35.1 (بروتينات M، ذيفانات A/B/C، ستربتوليزين O، ذيفان ألفا) تفسّر النخر الموضعي والانهيار الجهازي معاً.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 7) تشخيص النخرية وLRINEC ===================== */
    {
      id: 'nsti-dx',
      title: { en: 'Diagnosis of NSTI — LRINEC, Imaging, Finger Test', ar: 'تشخيص النخرية — LRINEC والتصوير واختبار الإصبع' },
      intro: { en: 'Source: Sabiston 22e, Ch.35 — Diagnosis of NSTI (Table 35.2 LRINEC).', ar: 'المصدر: Sabiston ط22، فصل 35 — تشخيص النخرية (جدول 35.2 LRINEC).' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `In most cases the <strong>superficial cutaneous picture is underwhelming and masks the deep necrosis</strong>. Erythema, warmth, and pain are common but nonspecific (also seen in cellulitis). The findings that are <strong>more specific</strong> — <strong>crepitus, skin necrosis, bullae</strong> — appear in <strong><40% of cases</strong>, so their absence cannot exclude NSTI. Systemic signs (fever, hypotension, organ failure) should heighten suspicion, but a lack of obvious necrosis should NOT stop further investigation, including <strong>local wound exploration</strong> if needed.`,
            ar: `في معظم الحالات تكون <strong>الصورة الجلدية السطحية باهتة وتخفي النخر العميق</strong>. والحُمامى والدفء والألم شائعة لكنها غير نوعية (تُرى في الالتهاب الخلوي أيضاً). والموجودات <strong>الأكثر نوعية</strong> — <strong>الفرقعة، نخر الجلد، الفقاعات</strong> — تظهر في <strong><40% من الحالات</strong>، فغيابها لا ينفي النخرية. والعلامات الجهازية (حمّى، هبوط ضغط، فشل عضوي) ترفع الشكّ، لكنّ غياب النخر الواضح يجب ألّا يوقف الاستقصاء، بما فيه <strong>الاستكشاف الموضعي للجرح</strong> عند الحاجة.`
          }
        },
        {
          type: 'table', hy: '★★ مشعر LRINEC (جدول 35.2)',
          caption: { en: 'Laboratory Risk Indicator for Necrotizing Fasciitis (LRINEC)', ar: 'مشعر الخطر المخبري لالتهاب اللفافة النخري (LRINEC)' },
          headers: [ { en: 'Variable', ar: 'المتغيّر' }, { en: 'Cutoff', ar: 'العتبة' }, { en: 'Points', ar: 'النقاط' } ],
          rows: [
            [ { en: 'C-reactive protein', ar: 'البروتين الارتكاسي C' }, { en: '<150 / ≥150 mg/L', ar: '<150 / ≥150 mg/L' }, { en: '0 / 4', ar: '0 / 4' } ],
            [ { en: 'White blood cell count (per mm³)', ar: 'تعداد الكريات البيض (لكل مم³)' }, { en: '<15 / 15–25 / >25', ar: '<15 / 15–25 / >25' }, { en: '0 / 1 / 2', ar: '0 / 1 / 2' } ],
            [ { en: 'Hemoglobin', ar: 'الخضاب' }, { en: '>13.5 / 11.0–13.5 / <11 g/dL', ar: '>13.5 / 11.0–13.5 / <11 غ/دل' }, { en: '0 / 1 / 2', ar: '0 / 1 / 2' } ],
            [ { en: 'Serum sodium', ar: 'صوديوم المصل' }, { en: '≥135 / <135 mmol/L', ar: '≥135 / <135 mmol/L' }, { en: '0 / 2', ar: '0 / 2' } ],
            [ { en: 'Serum creatinine', ar: 'كرياتينين المصل' }, { en: '≤1.6 / >1.6 mg/dL (>141 µmol/L)', ar: '≤1.6 / >1.6 ملغ/دل (>141 ميكرومول/ل)' }, { en: '0 / 2', ar: '0 / 2' } ],
            [ { en: 'Serum glucose', ar: 'سكّر المصل' }, { en: '≤180 / >180 mg/dL (>10 mmol/L)', ar: '≤180 / >180 ملغ/دل (>10 ميلي مول/ل)' }, { en: '0 / 1', ar: '0 / 1' } ]
          ]
        },
        {
          type: 'table',
          caption: { en: 'LRINEC risk stratification', ar: 'تصنيف خطر LRINEC' },
          headers: [ { en: 'Risk category', ar: 'فئة الخطر' }, { en: 'Score (points)', ar: 'الدرجة (نقاط)' }, { en: 'Probability of NSTI', ar: 'احتمال النخرية' } ],
          rows: [
            [ { en: 'Low', ar: 'منخفض' }, '≤5', '<50%' ],
            [ { en: 'Intermediate', ar: 'متوسّط' }, '6–7', '50–75%' ],
            [ { en: 'High', ar: 'عالٍ' }, '≥8', '>75%' ]
          ]
        },
        {
          type: 'info-box', variant: 'success', hy: '★ كيف يُجمع LRINEC',
          html: {
            en: `<strong>How the score is built:</strong> each of the six labs contributes a tiered score, and every variable has a <strong>0-point "normal" tier</strong> (e.g., CRP <150, WBC <15, Hb >13.5, Na ≥135, creatinine ≤1.6, glucose ≤180) — so a fully normal panel scores <strong>0</strong>. The maximum possible total is <strong>13 points</strong> (CRP contributes the heaviest single weight at <strong>4</strong>). The original derivation flagged <strong>≥6</strong> as the alert threshold; this chapter's bands are <strong>≤5 low (&lt;50%), 6–7 intermediate (50–75%), ≥8 high (&gt;75%)</strong>. Remember the caveat: even a <strong>0–5 "low" score does not exclude NSTI</strong>.`,
            ar: `<strong>كيف تُبنى الدرجة:</strong> كلّ من المخابر الستّة يساهم بدرجة مُدرَّجة، ولكلّ متغيّر <strong>طبقة «طبيعية» بصفر نقطة</strong> (مثل CRP <150، كريات بيض <15، خضاب >13.5، صوديوم ≥135، كرياتينين ≤1.6، سكّر ≤180) — فاللوحة الطبيعية تماماً = <strong>0</strong>. والحدّ الأقصى الممكن <strong>13 نقطة</strong> (وCRP أثقل وزن مفرد بـ<strong>4</strong>). والاشتقاق الأصلي اعتبر <strong>≥6</strong> عتبة الإنذار؛ وعصابات هذا الفصل: <strong>≤5 منخفض (&lt;50%)، 6–7 متوسّط (50–75%)، ≥8 عالٍ (&gt;75%)</strong>. وتذكّر التحذير: حتى الدرجة «المنخفضة» 0–5 <strong>لا تنفي النخرية</strong>.`
          }
        },
        {
          type: 'info-box', variant: 'warning', hy: '★ حدود المشاعر والتصوير',
          html: {
            en: `Several calculators exist — <strong>FGSI</strong> (Fournier Gangrene Severity Index), <strong>UFGSI</strong> (Uludag FGSI), and <strong>LRINEC</strong>. Although LRINEC is the most widely used, studies show it <strong>lacks sensitivity to rule out NSTI</strong> and does not accurately predict outcomes. <strong>Imaging:</strong> soft-tissue gas appears on <strong><½ of plain films</strong> but is seen more readily on <strong>CT</strong>; inflammatory change, abnormal signal, fluid collections, or <strong>lack of fascial enhancement</strong> help (especially when clinical signs are absent/ambiguous). Still — <strong>do not obtain imaging if it delays definitive management</strong> in unstable patients, and <strong>negative imaging never rules out NSTI</strong>.`,
            ar: `توجد عدّة حاسبات — <strong>FGSI</strong> (مشعر شدّة غنغرينة Fournier)، <strong>UFGSI</strong> (Uludag FGSI)، و<strong>LRINEC</strong>. ومع أنّ LRINEC الأوسع استعمالاً، تُظهر الدراسات أنّه <strong>يفتقر للحساسية لنفي النخرية</strong> ولا يتنبّأ بدقّة بالمآل. <strong>التصوير:</strong> غاز النسج يظهر في <strong><نصف الصور البسيطة</strong> لكنه أوضح على <strong>CT</strong>؛ والتغيّر الالتهابي أو الإشارة الشاذة أو التجمّعات السائلة أو <strong>غياب تعزيز اللفافة</strong> يساعد (خاصة عند غياب/التباس العلامات السريرية). ومع ذلك — <strong>لا تُجرِ التصوير إن أخّر التدبير الحاسم</strong> في المريض غير المستقرّ، و<strong>التصوير السلبي لا ينفي النخرية أبداً</strong>.`
          }
        },
        {
          type: 'card', hy: '★★ الاستكشاف الجراحي واختبار الإصبع',
          title: { en: 'Local exploration, biopsy & the "finger test"', ar: 'الاستكشاف الموضعي والخزعة و«اختبار الإصبع»' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'When clinical exam + imaging remain inconclusive → perform a <strong>local exploration with a 2-cm full-thickness elliptical excision</strong> through skin, subcutaneous tissue, fascia, and muscle — bedside under local anesthesia or in the OR depending on site. <strong>One simple bedside cut does double duty:</strong> it both <strong>confirms (or refutes) NSTI</strong> and, if positive, becomes the <strong>trigger to convert to a formal OR debridement</strong>. The catch: the incision must be <strong>genuinely full-thickness and not too small</strong> — a shallow or undersized cut samples only partial layers and yields <strong>false-negatives by sampling error</strong>, falsely reassuring you out of an operation.', ar: 'حين يبقى الفحص + التصوير غير حاسمين → أجرِ <strong>استكشافاً موضعياً باستئصال إهليلجي كامل الثخانة بطول 2 سم</strong> عبر الجلد وتحت الجلد واللفافة والعضل — عند السرير بتخدير موضعي أو في غرفة العمليات حسب الموقع. و<strong>الشقّ السريري البسيط الواحد يؤدّي دورين:</strong> فهو <strong>يؤكّد النخرية أو ينفيها</strong>، وإن كان إيجابياً صار <strong>مُحفِّزاً للانتقال إلى تنضير رسمي في غرفة العمليات</strong>. والمحذور: يجب أن يكون الشقّ <strong>كامل الثخانة فعلاً وليس صغيراً جداً</strong> — فالشقّ الضحل أو الناقص الحجم يأخذ عيّنة من طبقات جزئية فقط فيعطي <strong>نتائج سلبية كاذبة من خطأ المعاينة</strong> تطمئنك زوراً وتصرفك عن الجراحة.' },
              { en: 'Inspect for <strong>gross necrosis, purulent fluid, grayish discoloration, or noncontractile muscle</strong> — but these pathognomonic findings appear in only <strong>~50%</strong> of cases. For equivocal macroscopic findings → <strong>full-thickness biopsy with fresh frozen section + Gram stain</strong>; avoid a small/superficial incision that samples only partial layers (false-negatives from sampling error).', ar: 'افحص بحثاً عن <strong>نخر عيانيّ، سائل قيحي، تلوّن رمادي، أو عضل غير منقبض</strong> — لكنّ هذه الموجودات المُمْرِضة تظهر في <strong>~50%</strong> فقط من الحالات. وللموجودات العيانية الملتبسة → <strong>خزعة كاملة الثخانة مع مقطع مجمّد طازج + صبغة غرام</strong>؛ وتجنّب الشقّ الصغير/السطحي الذي يأخذ عيّنة من طبقات جزئية فقط (نتائج سلبية كاذبة من خطأ المعاينة).' },
              { en: 'If pathology/frozen section is unavailable → the <strong>"push" or "finger" test</strong>: apply blunt finger pressure to the subcutaneous tissue at the incision margins; if the tissue <strong>dissects easily without resistance</strong>, that suggests NSTI → <strong>wide excisional debridement</strong> is indicated.', ar: 'إن لم يتوفّر التشريح المرضي/المقطع المجمّد → <strong>«اختبار الدفع» أو «اختبار الإصبع»</strong>: طبّق ضغطاً كليلاً بالإصبع على النسيج تحت الجلد عند حواف الشقّ؛ فإن <strong>انفصل النسيج بسهولة دون مقاومة</strong>، فهذا يوحي بالنخرية → يُستطبّ <strong>التنضير الاستئصالي الواسع</strong>.' },
              { en: 'Avoid superficial samples; instead send <strong>blood cultures + fluid & deep-tissue cultures</strong> to guide antibiotics. <strong>Metagenomic next-generation sequencing</strong> casts a wider net than routine microbiology — it picks up a <strong>broader range of pathogens (anaerobic bacteria, yeasts, viruses)</strong>, and its real edge is detecting <strong>organisms that are hard to grow in culture</strong>; it may eventually shift the microbiologic diagnosis for exactly those fastidious/difficult-to-culture bugs, but it is <strong>not yet ready for widespread use</strong>.', ar: 'تجنّب العيّنات السطحية؛ وبدلاً منها أرسِل <strong>زروع دم + زروع سائل ونسيج عميق</strong> لتوجيه الصادّات. و<strong>التسلسل الميتاجينومي للجيل التالي</strong> يلقي شبكةً أوسع من الفحص الجرثومي الروتيني — فيلتقط <strong>طيفاً أوسع من الجراثيم (لاهوائيات، خمائر، فيروسات)</strong>، وميزته الحقيقية كشف <strong>الجراثيم التي يصعب إنماؤها بالزرع</strong>؛ وقد يغيّر مستقبلاً التشخيص الجرثومي لتلك الجراثيم الصعبة الزرع تحديداً، لكنه <strong>غير جاهز بعد للاستعمال الواسع</strong>.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'warning', hy: '★ مثال محسوب على LRINEC',
          html: {
            en: `<strong>Worked example.</strong> A patient with CRP 200 mg/L (<strong>4</strong>), WBC 22,000 (<strong>1</strong>), Hb 10 g/dL (<strong>2</strong>), Na 132 mmol/L (<strong>2</strong>), creatinine 1.8 mg/dL (<strong>2</strong>), glucose 200 mg/dL (<strong>1</strong>) → total = <strong>12 → "high risk" (≥8, >75% probability)</strong>. <strong>BUT the trap:</strong> a LOW or "negative" score does <strong>NOT</strong> rule out NSTI (poor sensitivity), and a high score must never be used to <em>delay</em> the OR. Treat LRINEC as a <strong>rule-in nudge, never a rule-out</strong>.`,
            ar: `<strong>مثال محسوب.</strong> مريض CRP 200 ملغ/ل (<strong>4</strong>)، كريات بيض 22000 (<strong>1</strong>)، خضاب 10 غ/دل (<strong>2</strong>)، صوديوم 132 (<strong>2</strong>)، كرياتينين 1.8 ملغ/دل (<strong>2</strong>)، سكّر 200 ملغ/دل (<strong>1</strong>) → المجموع = <strong>12 → «خطر عالٍ» (≥8، احتمال >75%)</strong>. <strong>لكنّ الفخّ:</strong> الدرجة المنخفضة أو «السلبية» <strong>لا</strong> تنفي النخرية (حساسية ضعيفة)، والدرجة العالية يجب ألّا تُستعمَل لـ<em>تأخير</em> غرفة العمليات. اعتبر LRINEC <strong>دفعةً للإثبات، لا أداةً للنفي</strong>.`
          }
        },
        {
          type: 'card', hy: '★★ خوارزمية القرار التشخيصي',
          title: { en: 'A practical diagnostic algorithm', ar: 'خوارزمية قرار عملية' },
          blocks: [
            { type: 'ordered-list', items: [
              { en: '<strong>Hard signs present</strong> (crepitus, bullae, skin necrosis, gas on exam, septic shock with a soft-tissue source)? → <strong>straight to OR</strong>, no further testing.', ar: '<strong>علامات قاطعة موجودة</strong> (فرقعة، فقاعات، نخر جلد، غاز بالفحص، صدمة إنتانية بمصدر نسيجي رخو)؟ → <strong>مباشرةً لغرفة العمليات</strong>، بلا فحوص إضافية.' },
              { en: 'Hard signs absent but <strong>suspicion high</strong> and patient <strong>unstable</strong>? → resuscitate <em>and</em> proceed to surgical exploration in parallel; <strong>do not wait for imaging</strong>.', ar: 'العلامات القاطعة غائبة لكنّ <strong>الشكّ عالٍ</strong> والمريض <strong>غير مستقرّ</strong>؟ → أنعِش <em>وأجرِ</em> الاستكشاف الجراحي بالتوازي؛ <strong>لا تنتظر التصوير</strong>.' },
              { en: 'Suspicion present but patient <strong>stable / picture ambiguous</strong>? → labs (LRINEC adjunct) ± <strong>CT</strong> (best for gas/fascial change) — but <strong>negative imaging does not exclude</strong> NSTI.', ar: 'الشكّ موجود لكنّ المريض <strong>مستقرّ / الصورة ملتبسة</strong>؟ → تحاليل (LRINEC مساعِد) ± <strong>CT</strong> (الأفضل للغاز/تغيّر اللفافة) — لكنّ <strong>التصوير السلبي لا ينفي</strong> النخرية.' },
              { en: 'Still uncertain? → <strong>bedside/OR local exploration</strong>: 2-cm full-thickness elliptical incision → inspect for necrosis/"dishwater" fluid/noncontractile muscle → <strong>finger test</strong> (tissue separates without resistance) and/or <strong>frozen-section biopsy + Gram stain</strong>.', ar: 'ما زال غير مؤكّد؟ → <strong>استكشاف موضعي عند السرير/في غرفة العمليات</strong>: شقّ إهليلجي كامل الثخانة 2 سم → افحص بحثاً عن نخر/سائل عكِر بلون ماء غسيل الصحون (dishwater)/عضل غير منقبض → <strong>اختبار الإصبع</strong> (انفصال النسيج دون مقاومة) و/أو <strong>خزعة مقطع مجمّد + صبغة غرام</strong>.' },
              { en: 'Confirmed → <strong>wide excisional debridement now</strong> + broad antibiotics + ICU resuscitation. Send <strong>deep tissue & blood cultures</strong>, not superficial swabs.', ar: 'تأكّد → <strong>تنضير استئصالي واسع الآن</strong> + صادّات واسعة + إنعاش في العناية. وأرسِل <strong>زروع نسيج عميق ودم</strong>، لا مسحات سطحية.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 8) التنضير الجراحي ===================== */
    {
      id: 'nsti-surgery',
      title: { en: 'Treatment of NSTI — Surgical Debridement', ar: 'تدبير النخرية — التنضير الجراحي' },
      intro: { en: 'Source: Sabiston 22e, Ch.35 — Treatment of NSTI: Surgical Debridement.', ar: 'المصدر: Sabiston ط22، فصل 35 — تدبير النخرية: التنضير الجراحي.' },
      blocks: [
        {
          type: 'card', highlight: true, hy: '★★ التنضير = حجر الأساس',
          title: { en: 'Debridement is the cornerstone', ar: 'التنضير هو حجر الأساس' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Surgical debridement is the <strong>mainstay</strong>; <strong>early and complete</strong> debridement clearly improves outcome, and the most aggressive strategies carry the <strong>lowest mortality</strong>. One study: <strong>surgery within 6 hours of diagnosis cut mortality by 50%</strong>.', ar: 'التنضير الجراحي هو <strong>العماد</strong>؛ والتنضير <strong>الباكر والكامل</strong> يحسّن المآل بوضوح، والاستراتيجيات الأكثر شدّةً تحمل <strong>أقل وفيات</strong>. ودراسة واحدة: <strong>الجراحة خلال 6 ساعات من التشخيص خفضت الوفيات 50%</strong>.' },
              { en: 'Make a <strong>generous incision</strong>; let macroscopic findings guide extent; <strong>extend incisions as needed</strong> for full visualization and removal of all infected/necrotic tissue. <strong>Even questionable tissue is sharply removed</strong> at the first debridement; some surgeons excise a <strong>1–2 cm rim of normal-looking tissue</strong> for negative margins.', ar: 'أجرِ <strong>شقّاً سخياً</strong>؛ ودع الموجودات العيانية تحدّد المدى؛ و<strong>مدِّد الشقوق حسب الحاجة</strong> لرؤية كاملة وإزالة كلّ النسيج المُنتِن/المتموّت. و<strong>حتى النسيج المشكوك فيه يُزال حادّاً</strong> في التنضير الأول؛ ويستأصل بعض الجرّاحين <strong>هامشاً 1–2 سم من النسيج الطبيعي المظهر</strong> لحوافّ سلبية.' },
              { en: '<strong>Skin-sparing</strong> approaches may give better cosmetic/functional reconstruction <em>only if the skin is completely uninvolved</em> — but <strong>wide undermining is still required</strong> to clear all underlying necrosis. Some classify <strong>skin-viability zones</strong> to guide debridement.', ar: 'النُهج <strong>الموفّرة للجلد</strong> قد تعطي إعادة بناء تجميلية/وظيفية أفضل <em>فقط إن كان الجلد غير مُصاب إطلاقاً</em> — لكن يبقى <strong>التقويض الواسع لازماً</strong> لإزالة كلّ النخر تحته. ويصنّف بعضهم <strong>مناطق حيوية الجلد</strong> لتوجيه التنضير.' },
              { en: 'For <strong>extremity NSTI</strong>, <strong>amputation</strong> may be needed to reach healthy margins. Scores like the <strong>Amputation in Necrotizing Fasciitis (ANF) risk score</strong> exist but <strong>must not replace clinical judgment</strong> — <strong>intraoperative findings</strong> usually dictate when to amputate.', ar: 'في <strong>النخرية الطرفية</strong>، قد يلزم <strong>البتر</strong> لبلوغ حوافّ سليمة. وتوجد مشاعر مثل <strong>درجة خطر البتر في التهاب اللفافة النخري (ANF)</strong> لكن <strong>يجب ألّا تحلّ محلّ الحكم السريري</strong> — و<strong>الموجودات أثناء العمل</strong> هي ما يحدّد عادةً موعد البتر.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'danger', hy: '★ إعادة التنضير',
          html: {
            en: `After the index operation, manage in the <strong>ICU</strong> and perform <strong>interval re-debridements until no necrotic/infected tissue remains</strong>. There is <strong>no high-level evidence</strong> on timing/frequency: older data favor short-interval re-debridement, while newer findings suggest a <strong>single thorough debridement may suffice</strong> if all necrosis is removed at the index operation and bedside wound checks allow full evaluation. The authors let <strong>patient physiology and signs of ongoing ischemia</strong> dictate the need for further debridements.`,
            ar: `بعد العملية الأولى، دبّر في <strong>العناية المشدّدة</strong> وأجرِ <strong>تنضيرات متكرّرة حتى لا يبقى نسيج متموّت/مُنتِن</strong>. ولا <strong>دليل عالي المستوى</strong> على التوقيت/التواتر: تفضّل البيانات القديمة إعادة التنضير قصيرة الفاصل، بينما توحي الأحدث بأنّ <strong>تنضيراً واحداً شاملاً قد يكفي</strong> إن أُزيل كلّ النخر في العملية الأولى وأتاحت فحوص الجرح عند السرير تقييماً كاملاً. ويترك المؤلّفان <strong>فيزيولوجيا المريض وعلامات الإقفار المستمرّ</strong> لتحديد الحاجة لمزيد من التنضير.`
          }
        },
        {
          type: 'card', hy: '★ ماذا تبحث عنه ومتى تبتر',
          title: { en: 'Intraoperative targets & the amputation decision', ar: 'أهداف العمل ومتى يكون البتر' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Endpoint of debridement</strong> = back to <strong>bleeding, contractile, healthy-appearing tissue</strong>. Tell-tale diseased tissue: dull/gray fascia, "<strong>dishwater</strong>" gray non-purulent fluid, thrombosed vessels, noncontractile muscle, easy finger-dissection of subcutis off fascia.', ar: '<strong>نقطة نهاية التنضير</strong> = الوصول إلى <strong>نسيج نازف منقبض سليم المظهر</strong>. والنسيج المريض المُنبئ: لفافة باهتة/رمادية، سائل عكِر بلون <strong>ماء غسيل الصحون (dishwater)</strong> غير قيحي، أوعية متخثّرة، عضل غير منقبض، وانفصال تحت الجلد عن اللفافة بسهولة بالإصبع.' },
              { en: '<strong>First operation is the most important:</strong> remove even questionable tissue sharply; some excise a <strong>1–2 cm rim of normal-looking tissue</strong> for negative margins; extend incisions liberally for full exposure.', ar: '<strong>العملية الأولى هي الأهمّ:</strong> أزِل حتى النسيج المشكوك فيه حادّاً؛ ويستأصل بعضهم <strong>هامشاً 1–2 سم من النسيج الطبيعي المظهر</strong> لحوافّ سلبية؛ ومدِّد الشقوق بسخاء للرؤية الكاملة.' },
              { en: '<strong>Skin-sparing only if skin is truly uninvolved</strong> — and even then, <strong>wide undermining is mandatory</strong> to clear deep necrosis. <strong>Amputate</strong> an extremity when that is the only way to reach viable margins; the <strong>ANF score</strong> may inform but <strong>intraoperative findings + physiology</strong> decide.', ar: '<strong>توفير الجلد فقط إن كان الجلد غير مُصاب فعلاً</strong> — وحتى عندها، <strong>التقويض الواسع إلزامي</strong> لإزالة النخر العميق. و<strong>ابتر</strong> الطرف حين يكون ذلك السبيل الوحيد لبلوغ حوافّ حيّة؛ و<strong>درجة ANF</strong> قد تُرشِد لكنّ <strong>الموجودات أثناء العمل + الفيزيولوجيا</strong> هي الحاسمة.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 9) صادّات النخرية ===================== */
    {
      id: 'nsti-abx',
      title: { en: 'Antimicrobial Treatment of NSTI', ar: 'العلاج بالصادّات في النخرية' },
      intro: { en: 'Source: Sabiston 22e, Ch.35 — Antimicrobial Treatment (Table 35.3 & Fig. 35.5 PK/PD).', ar: 'المصدر: Sabiston ط22، فصل 35 — العلاج بالصادّات (جدول 35.3 وشكل 35.5 الحركية الدوائية).' },
      blocks: [
        {
          type: 'info-box', variant: 'success', hy: '★★ النظام التجريبي',
          html: {
            en: `Start <strong>broad-spectrum antibiotics covering gram-positive, gram-negative, anaerobes, AND MRSA the moment NSTI is suspected</strong>. No regimen is proven superior. Standard empiric therapy = a <strong>broad β-lactam (e.g., piperacillin-tazobactam)</strong> + an <strong>anti-MRSA agent (vancomycin, linezolid, or daptomycin)</strong>. <strong>Add clindamycin</strong> for its <strong>toxin-neutralizing</strong> effect against streptococcal and clostridial species. <strong>SIS & IDSA strongly recommend penicillin + clindamycin combination for GAS NSTI</strong> (with or without toxic shock syndrome).`,
            ar: `ابدأ <strong>صادّات واسعة الطيف تغطّي إيجابي وسلبي الغرام واللاهوائيات <em>و</em>MRSA لحظةَ الاشتباه بالنخرية</strong>. ولا نظام أثبت تفوّقه. والعلاج التجريبي القياسي = <strong>β-لاكتام واسع (مثل بيبيراسيلين-تازوباكتام)</strong> + <strong>عامل مضاد MRSA (فانكومايسين أو لينزوليد أو دابتومايسين)</strong>. و<strong>أضِف كليندامايسين</strong> لأثره <strong>المُعادِل للذيفان</strong> ضدّ العقديات والمطثيات. و<strong>توصي SIS وIDSA بقوّة بمشاركة بنسلين + كليندامايسين في نخرية GAS</strong> (مع أو دون متلازمة الصدمة السُّمّية).`
          }
        },
        {
          type: 'table', hy: '★★ خيارات الصادّات حسب الجرثوم (جدول 35.3)',
          caption: { en: 'Antibiotic options for NSTI (adult dosing)', ar: 'خيارات الصادّات للنخرية (جرعات البالغ)' },
          headers: [ { en: 'Bacteria isolated', ar: 'الجرثوم المعزول' }, { en: 'Agents', ar: 'العوامل' }, { en: 'Adult dose', ar: 'جرعة البالغ' } ],
          rows: [
            [ { en: 'Polymicrobial (strep, S. aureus, E. coli, Bacteroides)', ar: 'متعدّد (عقديات، عنقودية، إشريكية، باكتيرويدس)' }, { en: 'Piperacillin-tazobactam OR meropenem OR ceftriaxone + metronidazole OR cefotaxime + metronidazole — ALL with clindamycin', ar: 'بيبيراسيلين-تازوباكتام أو ميروبينيم أو سيفترياكسون + ميترونيدازول أو سيفوتاكسيم + ميترونيدازول — والكلّ مع كليندامايسين' }, { en: 'Pip-tazo 4.5 g q6h; meropenem 1–2 g q8h; ceftriaxone 2 g daily + metro 0.5 g q8h; cefotaxime 1–2 g q6–8h + metro 0.5 g q8h; clindamycin 600–900 mg q6–8h', ar: 'بيب-تازو 4.5غ كل 6سا؛ ميروبينيم 1–2غ كل 8سا؛ سيفترياكسون 2غ يومياً + ميترو 0.5غ كل 8سا؛ سيفوتاكسيم 1–2غ كل 6–8سا + ميترو 0.5غ كل 8سا؛ كليندامايسين 600–900ملغ كل 6–8سا' } ],
            [ { en: 'Monomicrobial GAS (S. pyogenes)', ar: 'مفرد GAS (S. pyogenes)' }, { en: 'Penicillin G OR ampicillin — with clindamycin', ar: 'بنسلين G أو أمبيسيلين — مع كليندامايسين' }, { en: 'Pen G 2–4 ×10⁶ units q4–6h; ampicillin 1–2 g q4–6h; clindamycin 600–900 mg q8h', ar: 'بنسلين G 2–4 ×10⁶ وحدة كل 4–6سا؛ أمبيسيلين 1–2غ كل 4–6سا؛ كليندامايسين 600–900ملغ كل 8سا' } ],
            [ { en: 'Clostridium spp.', ar: 'المطثيات' }, { en: 'Penicillin G OR ampicillin — with clindamycin', ar: 'بنسلين G أو أمبيسيلين — مع كليندامايسين' }, { en: 'Pen G 2–4 ×10⁶ units q4–6h; ampicillin 1–2 g q4–6h; clindamycin 600–900 mg q8h', ar: 'بنسلين G 2–4 ×10⁶ وحدة كل 4–6سا؛ أمبيسيلين 1–2غ كل 4–6سا؛ كليندامايسين 600–900ملغ كل 8سا' } ],
            [ { en: 'Aeromonas hydrophila', ar: 'Aeromonas hydrophila' }, { en: 'Doxycycline + ciprofloxacin (or ceftriaxone)', ar: 'دوكسيسيكلين + سيبروفلوكساسين (أو سيفترياكسون)' }, { en: 'Doxy 100 mg q12h; cipro 500 mg q12h; ceftriaxone 1–2 g daily', ar: 'دوكسي 100ملغ كل 12سا؛ سيبرو 500ملغ كل 12سا؛ سيفترياكسون 1–2غ يومياً' } ],
            [ { en: 'Vibrio vulnificus', ar: 'Vibrio vulnificus' }, { en: 'Doxycycline + cefotaxime (or ceftriaxone)', ar: 'دوكسيسيكلين + سيفوتاكسيم (أو سيفترياكسون)' }, { en: 'Doxy 100 mg q12h; cefotaxime 1–2 g q8h; ceftriaxone 1–2 g daily', ar: 'دوكسي 100ملغ كل 12سا؛ سيفوتاكسيم 1–2غ كل 8سا؛ سيفترياكسون 1–2غ يومياً' } ],
            [ { en: 'MRSA', ar: 'MRSA' }, { en: 'Linezolid OR clindamycin (if susceptible) OR vancomycin', ar: 'لينزوليد أو كليندامايسين (إن كان حسّاساً) أو فانكومايسين' }, { en: 'Linezolid 600 mg q12h; clindamycin 600–900 mg q8h; vancomycin 1 g q12h (trough 15–25 mg/mL) or 20–25 mg/kg bolus then 25–35 mg/kg/24h infusion', ar: 'لينزوليد 600ملغ كل 12سا؛ كليندامايسين 600–900ملغ كل 8سا؛ فانكومايسين 1غ كل 12سا (حضيض 15–25) أو جرعة 20–25ملغ/كغ ثم تسريب 25–35ملغ/كغ/24سا' } ],
            [ { en: 'ESBL Enterobacterales (E. coli, K. pneumoniae)', ar: 'معويات منتجة ESBL (إشريكية، كلبسيلة)' }, { en: 'Meropenem; tigecycline (NOT as monotherapy)', ar: 'ميروبينيم؛ تيغيسيكلين (ليس وحيداً)' }, { en: 'Meropenem 1–2 g q8h; tigecycline 50–100 mg q12h', ar: 'ميروبينيم 1–2غ كل 8سا؛ تيغيسيكلين 50–100ملغ كل 12سا' } ]
          ]
        },
        {
          type: 'card', hy: '★ مقاومة الجراثيم وحركية الدواء',
          title: { en: 'Resistance & altered pharmacokinetics', ar: 'المقاومة وتبدّل الحركية الدوائية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Carbapenems</strong> for resistant gram-negative bacilli should be guided by <strong>local antibiograms + individual risk</strong> (recent β-lactam exposure, hospital-acquired infection, prior ESBL infection). MDR organisms (<strong>ESBL E. coli / Klebsiella</strong>) are emerging globally, and <strong>anaerobes are often underappreciated in Fournier gangrene</strong>.', ar: '<strong>الكاربابينيمات</strong> لعصيّات سلبية الغرام المقاومة تُوجَّه بـ<strong>المضادات الحيوية المحلية + الخطر الفردي</strong> (تعرّض β-لاكتام حديث، انتان مكتسب بالمشفى، انتان ESBL سابق). والجراثيم متعدّدة المقاومة (<strong>ESBL إشريكية/كلبسيلة</strong>) في ظهور عالمي، و<strong>اللاهوائيات كثيراً ما يُستهان بها في غنغرينة Fournier</strong>.' },
              { en: '<strong>Drug delivery is impaired</strong> in NSTI by tissue necrosis and microvascular thrombosis. <strong>Septic "third spacing"</strong> (vasodilation + capillary leak) lowers plasma levels of <strong>hydrophilic antibiotics</strong> (β-lactams, glycopeptides, aminoglycosides — they distribute into the extracellular space). β-lactams act <strong>time-dependently</strong>, so efficacy depends on time that free drug stays above the MIC.', ar: '<strong>إيصال الدواء مُعاق</strong> في النخرية بنخر النسيج وخثار الأوعية الدقيقة. و<strong>احتجاز السوائل في الحيّز الثالث الإنتاني (third spacing)</strong> (توسّع وعائي + تسرّب شعري) يخفض المستويات البلازمية للصادّات <strong>المحبّة للماء</strong> (β-لاكتامات، غليكوببتيدات، أمينوغليكوزيدات — تتوزّع في الحيّز خارج الخلوي). والـβ-لاكتامات تعمل <strong>باعتماد الزمن</strong>، فتعتمد الفعالية على زمن بقاء الدواء الحرّ فوق MIC.' },
              { en: 'Therefore consider <strong>prolonged/continuous infusions, higher-frequency dosing, high loading doses, and therapeutic drug monitoring</strong> to hit bactericidal targets. <strong>De-escalate</strong> once the patient improves and cultures return.', ar: 'لذلك فكّر بـ<strong>تسريبات مطوّلة/مستمرّة وجرعات أعلى تواتراً وجرعات تحميل عالية ومراقبة دوائية علاجية</strong> لبلوغ الأهداف المبيدة. و<strong>أنقِص شدّة التغطية (de-escalation)</strong> فور تحسّن المريض وعودة الزروع.' },
              { en: '<strong>Duration:</strong> some suggest continuing until no further debridement is needed and the patient is stable ≥48 h. The 2021 SIS guideline states a <strong>shorter course (<7 days) appears equivalent to longer therapy and should be considered</strong> (figure 35.5: typically 48–72 h after the last surgery, median 7–14 days).', ar: '<strong>المدّة:</strong> يقترح بعضهم الاستمرار حتى لا يلزم مزيد من التنضير ويستقرّ المريض ≥48 سا. ويذكر دليل SIS 2021 أنّ <strong>الدورة الأقصر (<7 أيام) تبدو معادِلة للأطول وينبغي أخذها بالحسبان</strong> (الشكل 35.5: نموذجياً 48–72 سا بعد آخر جراحة، وسيط 7–14 يوماً).' }
            ]}
          ]
        },
        {
          type: 'subheading', text: { en: 'The empiric framework, decoded (Fig. 35.5)', ar: 'الإطار التجريبي مفكّكاً (الشكل 35.5)' }
        },
        {
          type: 'compare-grid',
          cards: [
            { variant: 'success', title: { en: 'Standard of care — what to start', ar: 'معيار الرعاية — بماذا تبدأ' },
              blocks: [{ type: 'list', style: 'fancy', items: [
                { en: '<strong>Broad-spectrum β-lactam</strong> (e.g., piperacillin-tazobactam) as the backbone.', ar: '<strong>β-لاكتام واسع</strong> (مثل بيبيراسيلين-تازوباكتام) كعمود فقري.' },
                { en: '<strong>Anti-MRSA agent</strong> (vancomycin / linezolid / daptomycin) per local ecology & risk.', ar: '<strong>عامل مضاد MRSA</strong> (فانكومايسين / لينزوليد / دابتومايسين) حسب البيئة المحلية والخطر.' },
                { en: '<strong>Clindamycin</strong> if GAS suspected — toxin/protein-synthesis suppression (the "antitoxinic" arm).', ar: '<strong>كليندامايسين</strong> عند الاشتباه بـGAS — كبت تركيب الذيفان/البروتين (الذراع «المضادة للذيفان»).' },
                { en: '<strong>Add an aminoglycoside if in shock</strong>; consider <strong>carbapenems</strong> for resistant gram-negatives by local antibiogram/risk.', ar: '<strong>أضِف أمينوغليكوزيداً إن كان في صدمة</strong>؛ وفكّر بـ<strong>الكاربابينيمات</strong> لسلبيات الغرام المقاومة حسب المضادات الحيوية المحلية/الخطر.' }
              ]}] },
            { variant: 'warning', title: { en: 'Optimize PK/PD — how to dose', ar: 'حسِّن الحركية/الديناميكا — كيف تجرّع' },
              blocks: [{ type: 'list', style: 'fancy', items: [
                { en: '<strong>High loading doses</strong> to overcome an expanded volume of distribution (third-spacing).', ar: '<strong>جرعات تحميل عالية</strong> لتجاوز حجم توزّع متوسّع (احتجاز السوائل في الحيّز الثالث / third spacing).' },
                { en: '<strong>Prolonged / continuous infusion</strong> of time-dependent β-lactams (maximize time > MIC).', ar: '<strong>تسريب مطوّل / مستمرّ</strong> للـβ-لاكتامات المعتمدة على الزمن (لتعظيم الزمن فوق MIC).' },
                { en: '<strong>Therapeutic drug monitoring</strong> (e.g., vancomycin) to hit bactericidal targets.', ar: '<strong>مراقبة دوائية علاجية</strong> (مثل الفانكومايسين) لبلوغ الأهداف المبيدة.' },
                { en: 'Ongoing research areas: <strong>biofilm-penetrating</strong> and <strong>intracellular-diffusing</strong> molecules, and broader <strong>antitoxinic</strong> agents.', ar: 'مجالات بحث جارية: جزيئات <strong>نافذة للأغشية الحيوية (biofilm)</strong> و<strong>منتشرة داخل الخلايا</strong>، وعوامل <strong>مضادة للذيفان</strong> أوسع.' }
              ]}] }
          ]
        },
        {
          type: 'info-box', variant: 'success', hy: '★ خفض التصعيد والمدّة',
          html: {
            en: `<strong>De-escalate</strong> the moment the patient improves and cultures return — narrow to the targeted regimen from Table 35.3. <strong>Optimal duration (Fig. 35.5):</strong> continue until source control is complete, then roughly <strong>48–72 h after the last operative debridement</strong>, for a <strong>median of 7–14 days</strong>; the 2021 SIS guideline favors the <strong>shorter (&lt;7-day) course</strong> when feasible. The driver of cure is the <strong>scalpel</strong>, not days of antibiotics.`,
            ar: `<strong>أنقِص شدّة التغطية (de-escalation)</strong> لحظة تحسّن المريض وعودة الزروع — وضيّق إلى النظام الموجّه من جدول 35.3. و<strong>المدّة المثلى (الشكل 35.5):</strong> استمرّ حتى تكتمل السيطرة على المصدر، ثم نحو <strong>48–72 سا بعد آخر تنضير جراحي</strong>، بوسيط <strong>7–14 يوماً</strong>؛ ويفضّل دليل SIS 2021 <strong>الدورة الأقصر (&lt;7 أيام)</strong> متى أمكن. ومحرّك الشفاء هو <strong>المشرط</strong>، لا أيام الصادّات.`
          }
        }
      ]
    },

    /* ===================== 10) المساعِدات والعناية بالجرح ===================== */
    {
      id: 'nsti-adjunct',
      title: { en: 'Adjunctive Therapy, Wound Care & Reconstruction', ar: 'العلاج المساعِد والعناية بالجرح وإعادة البناء' },
      intro: { en: 'Source: Sabiston 22e, Ch.35 — Adjuvant Therapy (Table 35.4 HBO) & Wound Care/Reconstruction.', ar: 'المصدر: Sabiston ط22، فصل 35 — العلاج المساعِد (جدول 35.4 الأكسجين عالي الضغط) والعناية/إعادة البناء.' },
      blocks: [
        {
          type: 'card', hy: '★ الإنعاش والدعم',
          title: { en: 'Resuscitation & ICU support', ar: 'الإنعاش والدعم في العناية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Beyond source control + antibiotics, <strong>early goal-directed resuscitation</strong> (fluids + vasopressors) is usually needed throughout the perioperative period, especially with sepsis/septic shock. <strong>Close ICU monitoring</strong> catches decompensation and organ failure early.', ar: 'إلى جانب السيطرة على المصدر + الصادّات، يلزم عادةً <strong>إنعاش باكر موجّه بالأهداف</strong> (سوائل + رافعات ضغط) طوال الفترة المحيطة بالجراحة، خاصة مع الإنتان/الصدمة الإنتانية. و<strong>المراقبة اللصيقة في العناية</strong> تكشف التدهور وفشل الأعضاء باكراً.' },
              { en: '<strong>Key timing rule:</strong> begin fluids and reverse coagulopathy immediately in shock, but <strong>do NOT wait to fully correct every abnormality before surgery</strong> — without adequate source control first, metabolic derangements are unlikely to fully reverse anyway.', ar: '<strong>قاعدة توقيت مهمّة:</strong> ابدأ السوائل وعكس اعتلال التخثّر فوراً في الصدمة، لكن <strong>لا تنتظر تصحيح كلّ خلل قبل الجراحة</strong> — فبدون سيطرة كافية على المصدر أولاً، يُستبعَد أصلاً أن تتراجع الاضطرابات الاستقلابية تماماً.' }
            ]}
          ]
        },
        {
          type: 'compare-grid',
          cards: [
            { variant: 'warning', title: { en: 'IVIG — rarely used now', ar: 'IVIG — نادر الاستعمال الآن' },
              blocks: [{ type: 'paragraph', html: {
                en: `<strong>IV immunoglobulin</strong> is thought to blunt the <strong>superantigen-driven cytokine cascade</strong> and toxic shock of strep/staph NSTI by neutralizing exotoxin superantigens. Early studies were promising, but <strong>subsequent randomized trials showed no clinical, functional, or survival benefit</strong> → it is <strong>rarely used today</strong>.`,
                ar: `يُعتقد أنّ <strong>الغلوبولين المناعي الوريدي</strong> يخفّف <strong>السيل السيتوكيني المُحرَّك بالمستضدّ الفائق</strong> والصدمة السُّمّية في نخرية العقديات/العنقوديات بمعادلة المستضدّات الفائقة الذيفانية. وكانت الدراسات الباكرة واعدة، لكنّ <strong>التجارب العشوائية اللاحقة لم تُظهر فائدة سريرية أو وظيفية أو في البقيا</strong> → فهو <strong>نادر الاستعمال اليوم</strong>.` } }] },
            { variant: 'warning', title: { en: 'HBO — not routine', ar: 'HBO — غير روتيني' },
              blocks: [{ type: 'paragraph', html: {
                en: `<strong>Hyperbaric oxygen (HBO)</strong> may boost O₂ delivery to hypoxic tissue, kill anaerobes, and improve leukocyte activity. Some retrospective studies linked it to <strong>lower mortality and fewer debridements</strong>; others found <strong>no mortality difference</strong>. It is not widely available, and <strong>evidence is insufficient to recommend routine use</strong>.`,
                ar: `<strong>الأكسجين عالي الضغط (HBO)</strong> قد يعزّز إيصال O₂ للنسيج ناقص التأكسج، ويقتل اللاهوائيات، ويحسّن نشاط الكريات البيض. وربطته بعض الدراسات الاستعادية بـ<strong>وفيات أقل وتنضيرات أقل</strong>؛ ووجدت أخرى <strong>لا فرق في الوفيات</strong>. وهو غير متوفّر على نطاق واسع، و<strong>الأدلّة غير كافية للتوصية باستعماله الروتيني</strong>.` } }] }
          ]
        },
        {
          type: 'table', hy: '★ الآثار المقترحة للأكسجين عالي الضغط (جدول 35.4)',
          caption: { en: 'Proposed beneficial effects of HBO', ar: 'الآثار النافعة المقترحة للأكسجين عالي الضغط' },
          headers: [ { en: 'Proposed effect', ar: 'الأثر المقترح' } ],
          rows: [
            [ { en: 'Inhibits growth of anaerobic organisms', ar: 'يثبّط نموّ الجراثيم اللاهوائية' } ],
            [ { en: 'Reduces clostridial toxin production', ar: 'يقلّل إنتاج الذيفان المطثي' } ],
            [ { en: 'Improves leukocyte bacterial killing', ar: 'يحسّن قتل الكريات البيض للجراثيم' } ],
            [ { en: 'Bactericidal & bacteriostatic effects on various organisms', ar: 'آثار مبيدة ومثبّطة على جراثيم متنوّعة' } ],
            [ { en: 'Enhances efficacy of certain antibiotics', ar: 'يعزّز فعالية بعض الصادّات' } ],
            [ { en: 'Modulates cytokine levels', ar: 'يعدّل مستويات السيتوكينات' } ],
            [ { en: 'Decreases tissue edema', ar: 'يقلّل الوذمة النسيجية' } ],
            [ { en: 'Increases collagen formation', ar: 'يزيد تشكّل الكولاجين' } ]
          ]
        },
        {
          type: 'info-box',
          html: {
            en: `Other immune modulators — e.g., <strong>reltecimod</strong>, a <strong>CD28 T-lymphocyte receptor mimetic</strong> — may improve SOFA (Sequential Organ Failure Assessment) scores, but lack of clinical benefit or change in hospital resource use means <strong>no widespread acceptance currently</strong>.`,
            ar: `معدِّلات مناعية أخرى — مثل <strong>reltecimod</strong>، وهو <strong>محاكٍ لمستقبِل CD28 على اللمفاويات T</strong> — قد تحسّن درجات SOFA (تقييم فشل الأعضاء التتابعي)، لكن غياب الفائدة السريرية أو تغيّر استهلاك موارد المشفى يعني <strong>عدم قبول واسع حالياً</strong>.`
          }
        },
        {
          type: 'card', hy: '★ العناية بالجرح وإعادة البناء',
          title: { en: 'Wound care & reconstruction', ar: 'العناية بالجرح وإعادة البناء' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Manage wounds with <strong>wet-to-dry gauze changed 1–2× daily</strong>; changes can be cumbersome and painful, often needing extra <strong>analgesia or sedation</strong>. For <strong>perineal NSTI</strong>, a <strong>diverting loop colostomy</strong> may be needed to keep the fecal stream off the wounds.', ar: 'دبّر الجروح بـ<strong>شاش رطب-إلى-جاف يُبدَّل 1–2 مرّة يومياً</strong>؛ وقد تكون التبديلات مرهقة ومؤلمة، وتحتاج غالباً <strong>تسكيناً أو تركيناً</strong> إضافياً. وفي <strong>النخرية العِجانية</strong>، قد يلزم <strong>فغر قولون حلقي محوِّل</strong> لإبعاد المجرى البرازي عن الجروح.' },
              { en: 'Once the acute infection resolves and no more debridement is needed → <strong>negative-pressure (vacuum) dressings</strong> for several weeks aid <strong>dermotraction</strong> and prepare the bed for <strong>autografting or dermal matrix</strong>. NPWT (± continuous irrigation instillation) can <strong>augment perfusion, cut edema and bioburden, and speed healing</strong>.', ar: 'فور زوال الانتان الحاد وعدم الحاجة لمزيد من التنضير → <strong>ضمادات الضغط السلبي (الشفط)</strong> لعدّة أسابيع تساعد على <strong>تقريب حوافّ الجرح (dermotraction)</strong> وتهيّئ القاع لـ<strong>التطعيم الذاتي أو مطرس أدمي</strong>. والعلاج بالضغط السلبي (± تقطير ريّ مستمرّ) قد <strong>يعزّز التروية ويقلّل الوذمة والحمل الجرثومي ويسرّع الالتئام</strong>.' },
              { en: '<strong>Delay extensive reconstruction</strong> of soft-tissue defects until the patient recovers from the acute episode.', ar: '<strong>أجِّل إعادة البناء الواسعة</strong> لعيوب النسج الرخوة حتى يتعافى المريض من النوبة الحادّة.' },
              { en: '<strong>Long-term:</strong> NSTI causes major morbidity — chronic pain, poor function, reduced quality of life — plus complications of critical illness (VAP and other nosocomial infections, AKI, thromboembolism). Best managed at centers with <strong>critical care, wound care, nutrition, and physical/occupational therapy</strong>; consider <strong>early transfer</strong>.', ar: '<strong>على المدى البعيد:</strong> تسبّب النخرية مراضة كبيرة — ألم مزمن، وظيفة سيّئة، جودة حياة متدنّية — مع اختلاطات المرض الحرج (ذات رئة المنفسة وانتانات مستشفوية أخرى، أذية كلوية حادّة، انصمام خثاري). وأفضل تدبيرها في مراكز ذات <strong>عناية حرجة وعناية بالجروح وتغذية ومعالجة فيزيائية/مهنية</strong>؛ وفكّر بـ<strong>التحويل الباكر</strong>.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 11) القدم السكرية وقرحات الاضطجاع ===================== */
    {
      id: 'diabetic',
      title: { en: 'Diabetic Foot Infections & Pressure Injuries', ar: 'انتانات القدم السكرية وإصابات الاضطجاع' },
      intro: { en: 'Source: Sabiston 22e, Ch.35 — Diabetic Foot Infections (Tables 35.5–35.6) & Infected Pressure Injuries.', ar: 'المصدر: Sabiston ط22، فصل 35 — انتانات القدم السكرية (جدولا 35.5–35.6) وإصابات الاضطجاع المُنتِنة.' },
      blocks: [
        {
          type: 'card', highlight: true, hy: '★★ عبء القدم السكرية',
          title: { en: 'Burden & pathophysiology of DFIs', ar: 'عبء وإمراض انتانات القدم السكرية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Foot complications are a leading global cause of disability. <strong>Up to one-third of people with diabetes develop a foot ulcer</strong>, and <strong>over half of these become infected</strong>. <strong>Diabetic foot ulcers (DFUs) are an independent risk factor for premature death.</strong>', ar: 'مضاعفات القدم سبب عالمي رئيسي للعجز. و<strong>حتى ثلث مرضى السكري يصابون بقرحة قدم</strong>، و<strong>أكثر من نصفها يتلوّث</strong>. و<strong>قرحات القدم السكرية (DFUs) عامل خطر مستقلّ للوفاة المبكرة.</strong>' },
              { en: 'DFUs usually start with a <strong>break in the skin</strong>. Predisposers: cardiovascular & renal disease, microvascular injury, malnutrition. <strong>Autonomic neuropathy</strong> adds blood shunting around capillaries, loss of sweat/oil glands, and a blunted response to noxious stimuli → more ulceration & infection. Diabetic foot infections (DFIs) range from <strong>cellulitis to gangrene</strong>.', ar: 'تبدأ DFUs عادةً بـ<strong>انكسار في الجلد</strong>. والمُهيِّئات: داء قلبي وعائي وكلوي، أذية وعائية دقيقة، سوء تغذية. و<strong>الاعتلال العصبي اللاإرادي</strong> يضيف تحويل الدم حول الشعريّات وفقد الغدد العرقية/الدهنية وتبلّد الاستجابة للمنبّهات المؤذية → مزيد من التقرّح والانتان. وتتراوح انتانات القدم السكرية (DFIs) من <strong>التهاب خلوي إلى غنغرينة</strong>.' },
              { en: '<strong>Recurrence:</strong> even among DFIs that heal, <strong>~50% recur within a year and >90% within 10 years</strong>. <strong>Up to 15% of DFUs progress to osteomyelitis</strong>, many ultimately needing lower-extremity amputation. After a <strong>major amputation, 5-year survival falls from 70% to 43%</strong> (worsening cardiorenal disease + impaired mobility).', ar: '<strong>النكس:</strong> حتى DFIs التي تشفى، <strong>~50% تنكس خلال سنة و>90% خلال 10 سنوات</strong>. و<strong>حتى 15% من DFUs تتقدّم لالتهاب عظم ونقي</strong>، وكثير منها ينتهي ببتر طرف سفلي. وبعد <strong>البتر الكبير، تهبط بقيا الخمس سنوات من 70% إلى 43%</strong> (تفاقم الداء القلبي الكلوي + ضعف الحركة).' },
              { en: '<strong>Microbiology:</strong> usually <strong>polymicrobial</strong> — staphylococci, streptococci, pseudomonas, anaerobes; <strong>gas-producing gram-negatives</strong> appear in deeper, more severe infection.', ar: '<strong>الجراثيم:</strong> عادةً <strong>متعدّدة</strong> — عنقوديات، عقديات، زائفات، لاهوائيات؛ و<strong>سلبيات الغرام المنتجة للغاز</strong> تظهر في الانتان الأعمق الأشدّ.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ تصنيف وتشخيص القدم السكرية',
          title: { en: 'Classification & diagnosis', ar: 'التصنيف والتشخيص' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'The <strong>six-grade Wagner system</strong> (ulcer depth + degree of necrosis) is common but <strong>does not account for peripheral neuropathy or PVD</strong>, so it cannot reliably separate infectious from ischemic lesions. A validated alternative is the <strong>IWGDF/IDSA</strong> classification (Table 35.5).', ar: 'نظام <strong>Wagner السداسي الدرجات</strong> (عمق القرحة + درجة النخر) شائع لكنه <strong>لا يأخذ الاعتلال العصبي المحيطي أو الداء الوعائي بالحسبان</strong>، فلا يفصل بثقة بين الآفات الانتانية والإقفارية. والبديل المُتحقَّق هو تصنيف <strong>IWGDF/IDSA</strong> (جدول 35.5).' },
              { en: 'Diagnosis is <strong>clinical</strong>; <strong>no single lab</strong> confirms or excludes a DFI, though <strong>CRP and ESR</strong> support the diagnosis in equivocal cases. <strong>Colony counts are unreliable</strong> for distinguishing infected from noninfected DFUs (no consistent defining value).', ar: 'التشخيص <strong>سريري</strong>؛ و<strong>لا تحليل مفرد</strong> يؤكّد أو ينفي DFI، وإن كان <strong>CRP وESR</strong> يدعمان التشخيص في الحالات الملتبسة. و<strong>أعداد المستعمرات غير موثوقة</strong> للتمييز بين DFUs المُنتِنة وغير المُنتِنة (لا قيمة مُحدِّدة ثابتة).' },
              { en: '<strong>Imaging:</strong> plain films show foreign bodies & soft-tissue gas (but acute osteomyelitis/bone erosion may be invisible early); <strong>CT</strong> finds deeper abscesses; <strong>MRI</strong> enables earlier osteomyelitis diagnosis. <strong>Cultures:</strong> sample <strong>deep tissue, not superficial swabs</strong> (avoid detecting harmless colonization); for suspected osteomyelitis, <strong>bone cultures</strong> confirm and guide therapy. Newer hyperspectral/infrared-thermography tools are not yet widespread.', ar: '<strong>التصوير:</strong> الصور البسيطة تُظهر الأجسام الغريبة وغاز النسج (لكن التهاب العظم الحادّ/تآكل العظم قد يكون غير مرئي باكراً)؛ و<strong>CT</strong> يجد الخراجات الأعمق؛ و<strong>MRI</strong> يتيح تشخيص التهاب العظم أبكر. و<strong>الزروع:</strong> خذ عيّنة من <strong>النسيج العميق لا من المسحات السطحية</strong> (تجنّب كشف استعمار غير ضارّ)؛ ولالتهاب العظم المشتبه، <strong>زروع العظم</strong> تؤكّد وتوجّه العلاج. والأدوات الأحدث (تصوير فائق الطيف/حراري تحت أحمر) ليست واسعة الانتشار بعد.' }
            ]}
          ]
        },
        {
          type: 'table', hy: '★ تصنيف IWGDF/IDSA لشدّة انتان القدم (جدول 35.5)',
          caption: { en: 'IWGDF/IDSA severity classification of DFI', ar: 'تصنيف IWGDF/IDSA لشدّة انتان القدم السكرية' },
          headers: [ { en: 'Clinical picture', ar: 'الصورة السريرية' }, { en: 'Grade', ar: 'الدرجة' } ],
          rows: [
            [ { en: 'No systemic/local signs of infection', ar: 'لا علامات انتان جهازية/موضعية' }, { en: '1 / Uninfected', ar: '1 / غير مُنتِن' } ],
            [ { en: 'Infected: ≥2 of — local swelling/induration; erythema >0.5 but <2 cm around wound; tenderness/pain; warmth; purulent discharge (no other cause)', ar: 'مُنتِن: ≥2 من — تورّم/تصلّب موضعي؛ حُمامى >0.5 و<2 سم حول الجرح؛ إيلام/ألم؛ دفء؛ نزّ قيحي (بلا سبب آخر)' }, { en: '2 / Mild', ar: '2 / خفيف' } ],
            [ { en: 'No systemic signs but: erythema ≥2 cm from margin, and/or deeper than skin/subcutis (tendon, muscle, joint, bone)', ar: 'بلا علامات جهازية لكن: حُمامى ≥2 سم من الحافة، و/أو أعمق من الجلد/تحت الجلد (وتر، عضل، مفصل، عظم)' }, { en: '3 / Moderate (add "(O)" if osteomyelitis)', ar: '3 / متوسّط (أضِف "(O)" مع التهاب العظم)' } ],
            [ { en: 'Foot infection + systemic (SIRS) signs: ≥2 of — temp >38 or <36°C; HR >90; RR >20 or PaCO₂ <32 mmHg; WBC >12,000 or <4,000 or >10% bands', ar: 'انتان قدم + علامات جهازية (SIRS): ≥2 من — حرارة >38 أو <36°م؛ نبض >90؛ تنفّس >20 أو PaCO₂ <32 ملم زئبق؛ كريات بيض >12000 أو <4000 أو >10% أشكال عصوية (bands) ناقصة النضج' }, { en: '4 / Severe (add "(O)" if osteomyelitis)', ar: '4 / شديد (أضِف "(O)" مع التهاب العظم)' } ]
          ]
        },
        {
          type: 'card', hy: '★★ علاج انتان القدم السكرية',
          title: { en: 'Treatment of DFIs', ar: 'علاج انتانات القدم السكرية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Core measures: <strong>euglycemia</strong>, a <strong>moist wound environment</strong>, <strong>systemic antibiotics</strong> for cellulitis/osteomyelitis, <strong>debriding necrotic tissue</strong>, and <strong>offloading</strong> with orthotics. <strong>Debriding calluses</strong> lowers peak plantar pressure → fewer ulcers.', ar: 'التدابير الأساسية: <strong>سواء سكر الدم</strong>، <strong>بيئة جرح رطبة</strong>، <strong>صادّات جهازية</strong> للالتهاب الخلوي/العظم، <strong>تنضير النسيج المتموّت</strong>، و<strong>إزاحة الحمل</strong> بأجهزة تقويمية. و<strong>تنضير الثفنات</strong> يخفض ذروة الضغط الأخمصي → قرحات أقل.' },
              { en: '<strong>Urgent surgical debridement</strong> for severe/necrotizing infection, deep abscess, compartment syndrome, or limb ischemia — resect all diseased soft tissue, muscle, and bone back to healthy margins. <strong>Early debridement → fewer major amputations + better healing.</strong>', ar: '<strong>تنضير جراحي عاجل</strong> للانتان الشديد/النخري، الخراج العميق، متلازمة الحجيرة، أو إقفار الطرف — استأصل كلّ النسيج الرخو والعضل والعظم المريض حتى حوافّ سليمة. و<strong>التنضير الباكر → بتر كبير أقل + التئام أفضل.</strong>' },
              { en: '<strong>Antibiotics (Table 35.6):</strong> target aerobic gram-positives (β-hemolytic strep & staph) for <strong>1–2 weeks</strong> (extend if persistent). Because perfusion is poor, drug penetration is reduced and <strong>longer courses</strong> are common in moderate-severe disease. <strong>Osteomyelitis: 6-week course if no bone resection/amputation.</strong> If predisposing conditions persist, infection may recur at the same site. <strong>Follow-up ≥1 year</strong> before declaring remission; if it persists, reconsider the diagnosis.', ar: '<strong>الصادّات (جدول 35.6):</strong> استهدف إيجابيات الغرام الهوائية (عقديات حالّة للدم وعنقوديات) لمدة <strong>1–2 أسبوع</strong> (مدِّد إن استمرّ). ولأنّ التروية رديئة، يقلّ نفاذ الدواء وتشيع <strong>الدورات الأطول</strong> في المرض المتوسّط-الشديد. و<strong>التهاب العظم: دورة 6 أسابيع إن لم يُجرَ استئصال عظم/بتر.</strong> وإن بقيت العوامل المُهيِّئة، قد ينكس الانتان بالموضع نفسه. و<strong>المتابعة ≥سنة</strong> قبل إعلان الهدأة؛ وإن استمرّ، أعِد النظر في التشخيص.' },
              { en: '<strong>Perfusion & oxygen:</strong> <strong>TCOMs</strong> (transcutaneous oxygen measurements) risk-stratify; since a transcutaneous oxygen tension of <strong>≥40 mmHg</strong> is needed for normal wound healing, patients below that may benefit from HBO. <strong>Keep the two roles separate:</strong> HBO has been studied to <strong>accelerate DFU healing and lower amputation risk</strong>, yet its <strong>role in controlling the infection itself is unknown</strong> — so it is <strong>not recommended</strong> for diabetic soft-tissue/bone infection even though it may still help the wound heal. In PVD, <strong>revascularization</strong> may help (bypasses often fail over time). Management is <strong>interdisciplinary</strong> (endocrinology, general & vascular surgery, podiatry, pharmacy, dietetics, ID, wound care).', ar: '<strong>التروية والأكسجين:</strong> <strong>TCOMs</strong> (قياسات الأكسجين عبر الجلد) تصنّف الخطر؛ ولأنّ توتّر أكسجين عبر الجلد <strong>≥40 ملم زئبق</strong> لازم لالتئام الجرح الطبيعي، قد يستفيد من هم دونه من HBO. و<strong>افصِل الدورين:</strong> دُرِس HBO لـ<strong>تسريع التئام DFU وخفض خطر البتر</strong>، لكنّ <strong>دوره في ضبط الانتان نفسه مجهول</strong> — لذا فهو <strong>غير موصى به</strong> لانتان النسيج الرخو/العظم السكري وإن كان قد يساعد الجرح على الالتئام. وفي الداء الوعائي المحيطي، قد تفيد <strong>إعادة التوعية</strong> (والمجازات تفشل غالباً مع الزمن). والتدبير <strong>متعدّد التخصّصات</strong> (غدد، جراحة عامة ووعائية، قدم، صيدلة، تغذية، أمراض إنتانية، عناية بالجروح).' }
            ]}
          ]
        },
        {
          type: 'table', hy: '★★ نوع ومدّة صادّات القدم السكرية (جدول 35.6)',
          caption: { en: 'Type & duration of antibiotic therapy for DFIs', ar: 'نوع ومدّة العلاج بالصادّات لانتانات القدم السكرية' },
          headers: [ { en: 'Scenario', ar: 'السيناريو' }, { en: 'Route & target', ar: 'الطريق والهدف' }, { en: 'Example agents', ar: 'أمثلة العوامل' }, { en: 'Duration', ar: 'المدّة' } ],
          rows: [
            [ { en: 'Skin/soft tissue — Class 2 (mild)', ar: 'جلد/نسيج رخو — صنف 2 (خفيف)' }, { en: 'Oral; GPC ± MRSA', ar: 'فموي؛ مكوّرات إيجابية ± MRSA' }, { en: 'Oxacillin or cephalexin; clindamycin, TMP-SMZ, doxycycline, amox-clav or ampicillin-sulbactam; linezolid (if recent abx)', ar: 'أوكساسيلين أو سيفاليكسين؛ كليندامايسين، TMP-SMZ، دوكسيسيكلين، أموكس-كلاف أو أمبيسيلين-سولباكتام؛ لينزوليد (إن كانت صادّات حديثة)' }, { en: '1–2 weeks (≈10 days after surgical debridement)', ar: '1–2 أسبوع (≈10 أيام بعد التنضير الجراحي)' } ],
            [ { en: 'Skin/soft tissue — Class 3/4 (moderate/severe)', ar: 'جلد/نسيج رخو — صنف 3/4 (متوسّط/شديد)' }, { en: 'Oral or initially IV; GPC ± GNR, Pseudomonas, anaerobes, MRSA, ESBL', ar: 'فموي أو وريدي بدئياً؛ مكوّرات إيجابية ± عصيّات سلبية، زائفة، لاهوائيات، MRSA، ESBL' }, { en: 'Amox-clav/ampicillin-sulbactam, cefuroxime, cefotaxime, ceftriaxone; ticarcillin-clav, pip-tazo, carbapenem; vancomycin, linezolid, daptomycin, TMP-SMZ; fluoroquinolone or aminoglycoside (if resistant GNR risk)', ar: 'أموكس-كلاف/أمبيسيلين-سولباكتام، سيفوروكسيم، سيفوتاكسيم، سيفترياكسون؛ تيكارسيلين-كلاف، بيب-تازو، كاربابينيم؛ فانكومايسين، لينزوليد، دابتومايسين، TMP-SMZ؛ فلوروكينولون أو أمينوغليكوزيد (مع خطر عصيّات سلبية مقاومة)' }, { en: '2–4 weeks', ar: '2–4 أسابيع' } ],
            [ { en: 'Bone/joint — bone resected (no residual infection)', ar: 'عظم/مفصل — استُؤصل العظم (بلا انتان متبقٍّ)' }, { en: 'Oral or initially IV', ar: 'فموي أو وريدي بدئياً' }, { en: '(directed therapy)', ar: '(علاج موجّه)' }, { en: '2–5 days', ar: '2–5 أيام' } ],
            [ { en: 'Bone/joint — soft-tissue infection debrided', ar: 'عظم/مفصل — انتان نسيج رخو مُنضَّر' }, { en: 'Oral or initially IV', ar: 'فموي أو وريدي بدئياً' }, { en: '(directed therapy)', ar: '(علاج موجّه)' }, { en: '1–2 weeks', ar: '1–2 أسبوع' } ],
            [ { en: 'Bone/joint — positive bone-margin culture/histology after resection', ar: 'عظم/مفصل — زرع/نسيج حافة عظم إيجابي بعد الاستئصال' }, { en: 'Oral or initially IV', ar: 'فموي أو وريدي بدئياً' }, { en: '(directed therapy)', ar: '(علاج موجّه)' }, { en: '3 weeks', ar: '3 أسابيع' } ],
            [ { en: 'Bone/joint — NO surgery or dead bone remaining', ar: 'عظم/مفصل — بلا جراحة أو عظم ميت متبقٍّ' }, { en: 'Oral or initially IV', ar: 'فموي أو وريدي بدئياً' }, { en: '(directed therapy)', ar: '(علاج موجّه)' }, { en: '6 weeks', ar: '6 أسابيع' } ]
          ]
        },
        {
          type: 'info-box', variant: 'warning', hy: '★★ منطق مدّة التهاب العظم',
          html: {
            en: `<strong>The board pattern to memorize:</strong> antibiotic duration in diabetic-foot osteomyelitis is driven by <strong>how much infected bone is left behind</strong>. <strong>Clean resection</strong> (margins negative) → treat it like a soft-tissue infection (<strong>2–5 days</strong>). <strong>Residual dead/infected bone or no surgery</strong> → full <strong>6 weeks</strong>. Positive bone-margin culture after resection sits in between (<strong>3 weeks</strong>). The principle: <strong>you cannot sterilize avascular dead bone with antibiotics</strong> — resection shortens therapy, retention lengthens it.`,
            ar: `<strong>النمط الامتحاني للحفظ:</strong> مدّة الصادّات في التهاب عظم القدم السكرية تحكمها <strong>كمّية العظم المُنتِن المتبقّي</strong>. <strong>استئصال نظيف</strong> (حواف سلبية) → عالِجه كانتان نسيج رخو (<strong>2–5 أيام</strong>). و<strong>عظم ميت/مُنتِن متبقٍّ أو بلا جراحة</strong> → <strong>6 أسابيع</strong> كاملة. وزرع حافة العظم الإيجابي بعد الاستئصال في الوسط (<strong>3 أسابيع</strong>). والمبدأ: <strong>لا يمكنك تعقيم عظم ميت لا وعائي بالصادّات</strong> — الاستئصال يقصّر العلاج، والإبقاء يطيله.`
          }
        },
        {
          type: 'card', hy: '★ متى تُضاف العوامل الخاصة (حواشي جدول 35.6)',
          title: { en: 'Conditional drug triggers in DFI therapy (Table 35.6 footnotes)', ar: 'مُحفِّزات إضافة العوامل في علاج القدم السكرية (حواشي جدول 35.6)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'The drug menus in Table 35.6 are <strong>conditional, not a fixed cocktail</strong> — the same scenario gives a first-line β-lactam <strong>only "if no complicating features,"</strong> and you escalate based on specific triggers.', ar: 'قوائم الأدوية في جدول 35.6 <strong>شرطية لا خلطة ثابتة</strong> — فالسيناريو نفسه يعطي β-لاكتام خط أول <strong>فقط «إن لم تُوجد ملامح مُعقِّدة»</strong>، وتُصعِّد بحسب مُحفِّزات نوعية.' },
              { en: '<strong>Cover MRSA</strong> (add/substitute <strong>doxycycline, TMP-SMZ, vancomycin, linezolid, or daptomycin</strong>) when there are <strong>MRSA risk factors</strong>; reach for <strong>linezolid</strong> specifically when there is <strong>recent antibiotic exposure</strong>.', ar: '<strong>غطِّ MRSA</strong> (أضِف/استبدِل <strong>دوكسيسيكلين، TMP-SMZ، فانكومايسين، لينزوليد، أو دابتومايسين</strong>) عند وجود <strong>عوامل خطر MRSA</strong>؛ واختر <strong>لينزوليد</strong> تحديداً عند <strong>تعرّض حديث للصادّات</strong>.' },
              { en: 'Reserve a <strong>carbapenem</strong> for <strong>recent antibiotics, a macerated ulcer, a warm climate, or an ischemic limb / necrosis / gas-forming infection</strong>. Add a <strong>fluoroquinolone or aminoglycoside</strong> only when there are <strong>risk factors for resistant gram-negative rods (GNR)</strong>.', ar: 'احفظ <strong>الكاربابينيم</strong> لـ<strong>الصادّات الحديثة، القرحة المُتمعِّرة، المناخ الحارّ، أو الطرف الإقفاري / النخر / الانتان المُكوِّن للغاز</strong>. وأضِف <strong>فلوروكينولوناً أو أمينوغليكوزيداً</strong> فقط مع <strong>عوامل خطر العصيّات سلبية الغرام المقاومة (GNR)</strong>.' },
              { en: '<strong>β-lactam allergy/intolerance</strong> shifts the mild-disease menu toward <strong>clindamycin, TMP-SMZ, or doxycycline</strong>. And the "1–2 weeks" for mild skin/soft-tissue disease is counted as <strong>~10 days following surgical debridement</strong>.', ar: '<strong>تحسّس/عدم تحمّل β-لاكتام</strong> يحوّل قائمة المرض الخفيف نحو <strong>كليندامايسين أو TMP-SMZ أو دوكسيسيكلين</strong>. و«1–2 أسبوع» للمرض الجلدي/الرخو الخفيف تُحسَب كـ<strong>~10 أيام بعد التنضير الجراحي</strong>.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ قرحات الاضطجاع المُنتِنة',
          title: { en: 'Infected deep tissue & pressure injuries', ar: 'النسج العميقة وإصابات الاضطجاع المُنتِنة' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Pressure ulcers</strong> (bedsores, decubitus, pressure injuries) = localized tissue necrosis when soft tissue is compressed between a <strong>bony prominence (sacrum, heels, greater trochanters)</strong> and an external surface for a prolonged period → impeded capillary flow → ischemia and tissue damage. Predisposers: <strong>limited mobility, poor nutrition, unrelieved pressure/friction</strong>. They are an ideal niche for colonization, especially when exposed to fecal contamination.', ar: '<strong>قرحات الاضطجاع</strong> (تقرّحات الفراش، الانضغاطية، إصابات الضغط) = نخر نسيجي موضّع حين يُضغَط النسيج الرخو بين <strong>بروز عظمي (العجز، الكعبان، المدوّران الكبيران)</strong> وسطح خارجي لمدة طويلة → إعاقة الجريان الشعري → إقفار وأذية نسيجية. والمُهيِّئات: <strong>قلّة الحركة، سوء التغذية، الضغط/الاحتكاك غير المُزال</strong>. وهي موضع مثالي للاستعمار، خاصة عند التعرّض للتلوّث البرازي.' },
              { en: 'Necrotic tissue further fuels bacterial growth and blocks reepithelialization. <strong>Treatment = drain abscesses + sharp excisional debridement of all devitalized tissue until granulation appears.</strong> For <strong>noninfected</strong> wounds, <strong>enzymatic, mechanical (hydrotherapy, high-pressure irrigation, wet-to-dry), or autolytic</strong> debridement can be used (slower). <strong>Autolytic</strong> debridement keeps a moist environment so endogenous wound enzymes "auto-digest" nonviable tissue.', ar: 'النسيج المتموّت يغذّي نموّ الجراثيم ويعيق تجدّد الظهارة (re-epithelialization). و<strong>العلاج = تفجير الخراجات + تنضير استئصالي حادّ لكلّ نسيج فاقد الحيوية حتى يظهر النسيج الحبيبي.</strong> وللجروح <strong>غير المُنتِنة</strong>، يُستعمَل التنضير <strong>الأنزيمي أو الميكانيكي (علاج مائي، ريّ عالي الضغط، رطب-إلى-جاف) أو الذاتي</strong> (أبطأ). والتنضير <strong>الذاتي</strong> يحافظ على بيئة رطبة فتقوم أنزيمات الجرح الداخلية بـ«هضم» النسيج غير الحيّ ذاتياً.' },
              { en: '<strong>Dressings:</strong> transparent films, hydrogels, alginates, and hydrocolloids are equally effective (alone or combined). <strong>Hydrogels</strong> = deeper wounds with minimal exudate; <strong>alginates & foams</strong> = heavier exudate (absorptive); <strong>hydrocolloids</strong> = retain moisture, good for autolytic debridement. Any open ulcer is superficially contaminated with environmental flora — <strong>prevent added contamination</strong> near the fecal stream (ischial/sacral ulcers). <strong>Systemic antibiotics only with clinical infection</strong> (cellulitis, underlying osteomyelitis, or sepsis).', ar: '<strong>الضمادات:</strong> الأغشية الشفّافة والهلاميات والألجينات والغرويات المائية متساوية الفعالية (وحدها أو مجتمعة). و<strong>الهلاميات</strong> = جروح أعمق بنزّ قليل؛ و<strong>الألجينات والرغاوي</strong> = نزّ أغزر (ماصّة)؛ و<strong>الغرويات المائية</strong> = تحافظ على الرطوبة، جيّدة للتنضير الذاتي. وأيّ قرحة مفتوحة ملوّثة سطحياً بالجراثيم البيئية — <strong>امنع التلوّث الإضافي</strong> قرب المجرى البرازي (القرحات الإسكية/العجزية). و<strong>الصادّات الجهازية فقط مع انتان سريري</strong> (التهاب خلوي، التهاب عظم كامن، أو إنتان دموي).' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'warning', hy: '★ استعمار مقابل انتان',
          html: {
            en: `<strong>The recurring board trap across DFUs and pressure ulcers:</strong> every open chronic wound is <strong>colonized</strong> — a positive superficial swab does NOT mean infection and does NOT justify antibiotics. <strong>Infection is a clinical diagnosis</strong> (spreading erythema, purulence, warmth, pain, systemic SIRS). Sample <strong>deep tissue or bone</strong>, not the surface, and reserve <strong>systemic antibiotics for clinical infection</strong>. Treating colonization just breeds resistance.`,
            ar: `<strong>الفخّ الامتحاني المتكرّر في قرحات القدم السكرية والاضطجاع:</strong> كلّ جرح مزمن مفتوح <strong>مُستعمَر</strong> — والمسحة السطحية الإيجابية لا تعني انتاناً ولا تبرّر الصادّات. و<strong>الانتان تشخيص سريري</strong> (حُمامى منتشرة، قيح، دفء، ألم، SIRS جهازي). خذ عيّنة من <strong>النسيج العميق أو العظم</strong> لا من السطح، واحفظ <strong>الصادّات الجهازية للانتان السريري</strong>. ومعالجة الاستعمار تولّد المقاومة فقط.`
          }
        }
      ]
    },

    /* ===================== 12) الانتانات الفطرية ===================== */
    {
      id: 'fungal',
      title: { en: 'Fungal Skin & Soft Tissue Infections', ar: 'الانتانات الفطرية للجلد والنسج الرخوة' },
      intro: { en: 'Source: Sabiston 22e, Ch.35 — Fungal Skin and Soft Tissue Infections (diagnosis & treatment).', ar: 'المصدر: Sabiston ط22، فصل 35 — الانتانات الفطرية للجلد والنسج (التشخيص والعلاج).' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Fungal SSTIs are a complex, often <strong>underappreciated</strong> source of morbidity and mortality. <strong>Primary</strong> fungal SSTIs can strike <strong>immunocompetent</strong> hosts, especially after <strong>trauma</strong>; <strong>secondary opportunistic</strong> fungal SSTIs usually affect the <strong>immunodeficient</strong> and carry higher mortality. Highest-risk patients: <strong>autoimmune/rheumatologic disease, hemodialysis, chemotherapy, or immunosuppression for organ/stem-cell transplant</strong>; also <strong>TPN, critical illness, prolonged mechanical ventilation, and chronic indwelling catheters</strong>. They are classified by <strong>invasiveness</strong>: local cutaneous mycoses (epidermis) → deep subcutaneous mycoses (penetrate dermis) → disseminated multiorgan infection.`,
            ar: `الانتانات الفطرية للنسج الرخوة مصدر معقّد <strong>كثيراً ما يُستهان به</strong> للمراضة والوفيات. والانتانات الفطرية <strong>الأولية</strong> قد تصيب المضيف <strong>سليم المناعة</strong>، خاصة بعد <strong>الرضّ</strong>؛ والانتانات الفطرية <strong>الثانوية الانتهازية</strong> تصيب عادةً <strong>منقوص المناعة</strong> وتحمل وفيات أعلى. وأعلى المرضى خطراً: <strong>داء مناعي ذاتي/رثوي، تحال دموي، علاج كيميائي، أو كبت مناعة لزرع عضو/خلايا جذعية</strong>؛ وأيضاً <strong>التغذية الوريدية الكاملة، المرض الحرج، التهوية الآلية المطوّلة، والقثاطر المُقامة المزمنة</strong>. وتُصنَّف حسب <strong>الغزو</strong>: فطار جلدي موضعي (البشرة) → فطار تحت جلدي عميق (يخترق الأدمة) → انتان منتشر متعدّد الأعضاء.`
          }
        },
        {
          type: 'info-box', variant: 'success', hy: '★ تشخيص الفطار',
          html: {
            en: `Early diagnosis + accurate pathogen ID is vital (resistance is rising). Take a thorough history (exposures, travel, PMH) and note <strong>lesion morphology</strong>. <strong>Sterile punch biopsy (6-mm punch excision) of skin & soft tissue is the GOLD STANDARD</strong> for identifying the pathogen, though <strong>molecular tests (real-time PCR)</strong> increasingly speed up species ID. <strong>Histopathology</strong> gives a presumptive diagnosis while cultures are pending; fungal antigen tests — <strong>galactomannan (Aspergillus)</strong> and <strong>1,3-β-D-glucan (Candida & Aspergillus)</strong> — can support it. Imaging/biopsy of noncutaneous sites may be needed in systemic infection.`,
            ar: `التشخيص الباكر + تحديد الجرثوم الدقيق حيويّ (المقاومة ترتفع). خذ قصة شاملة (تعرّضات، سفر، سوابق مرضية) ولاحظ <strong>شكل الآفة</strong>. و<strong>الخزعة بالثقب المعقّمة (استئصال بثقب 6 مم) للجلد والنسج الرخوة هي المعيار الذهبي</strong> لتحديد الجرثوم، وإن كانت <strong>الاختبارات الجزيئية (PCR آني)</strong> تسرّع تحديد النوع بشكل متزايد. و<strong>التشريح المرضي النسيجي</strong> يعطي تشخيصاً مبدئياً ريثما تظهر الزروع؛ واختبارات المستضدّ الفطري — <strong>غالاكتومانان (Aspergillus)</strong> و<strong>1,3-β-D-غلوكان (Candida وAspergillus)</strong> — تدعمه. وقد يلزم تصوير/خزعة لمواقع غير جلدية في الانتان الجهازي.`
          }
        },
        {
          type: 'table', hy: '★★ العوامل الممرضة الفطرية وعلاجها',
          caption: { en: 'Key fungal pathogens & treatment', ar: 'العوامل الفطرية الرئيسية وعلاجها' },
          headers: [ { en: 'Pathogen', ar: 'الجرثوم' }, { en: 'Clinical notes', ar: 'ملاحظات سريرية' }, { en: 'Treatment', ar: 'العلاج' } ],
          rows: [
            [ { en: 'Candida', ar: 'Candida' }, { en: 'Normally colonizes GI tract; overgrowth when competing flora is disturbed → superficial mucosal infection (immunocompetent) or disseminated candidiasis (neutropenic). Rarely causes NSTIs needing aggressive debridement', ar: 'يستعمر الأنبوب الهضمي طبيعياً؛ ويفرط نموّه عند اضطراب الجراثيم المنافِسة → انتان مخاطي سطحي (سليم المناعة) أو داء مبيضات منتشر (قلّة عَدِلات). ونادراً يسبّب نخريات تحتاج تنضيراً واسعاً' }, { en: 'Echinocandin (caspofungin, micafungin, anidulafungin) → de-escalate to azole (fluconazole) when possible; amphotericin B if azole/echinocandin intolerance or resistance (toxicity-limited). Duration ~2 weeks after clearance (negative blood cultures)', ar: 'إيكينوكاندين (كاسبوفنجين، ميكافنجين، أنيدولافنجين) → خفّض لآزول (فلوكونازول) متى أمكن؛ أمفوتيريسين B عند عدم تحمّل/مقاومة الآزول/الإيكينوكاندين (محدود بالسمّية). والمدّة ~أسبوعان بعد الزوال (زروع دم سلبية)' } ],
            [ { en: 'Cryptococcus', ar: 'Cryptococcus' }, { en: 'Encapsulated yeast; opportunistic in immunocompromised via inhaled spores → spread from lungs to CNS, secondarily to skin. Primary cutaneous form less common', ar: 'خميرة مغلّفة؛ انتهازية في منقوص المناعة عبر استنشاق الأبواغ → انتشار من الرئتين للجهاز العصبي المركزي ثم ثانوياً للجلد. والشكل الجلدي الأولي أقل شيوعاً' }, { en: 'Primary cutaneous → fluconazole; disseminated → systemic therapy', ar: 'الجلدي الأولي → فلوكونازول؛ والمنتشر → علاج جهازي' } ],
            [ { en: 'Aspergillus', ar: 'Aspergillus' }, { en: 'Common opportunist in immunocompromised; cutaneous form usually secondary (hematogenous spread or direct skin invasion). Primary cutaneous can hit immunocompetent hosts, usually with severe burns or trauma', ar: 'انتهازي شائع في منقوص المناعة؛ والشكل الجلدي عادةً ثانوي (انتشار دموي أو غزو جلدي مباشر). والجلدي الأولي قد يصيب سليم المناعة، عادةً مع حروق شديدة أو رضّ' }, { en: 'Voriconazole (up to 12 weeks) + aggressive surgical debridement', ar: 'فوريكونازول (حتى 12 أسبوعاً) + تنضير جراحي واسع' } ],
            [ { en: 'Mucormycosis', ar: 'الفُطار العفني (Mucormycosis)' }, { en: 'Less common; via direct contact with soil/decaying vegetation or inhaled spores. Rhino-orbito-cerebral & pulmonary forms commoner; CUTANEOUS form in up to 22% of infected — esp. poorly controlled diabetes, neutropenia, or trauma', ar: 'أقل شيوعاً؛ عبر تماس مباشر مع التربة/النبات المتحلّل أو استنشاق الأبواغ. والشكلان الأنفي-الحجاجي-الدماغي والرئوي أشيع؛ والشكل <strong>الجلدي</strong> في حتى 22% من المصابين — خاصة السكري سيّئ الضبط، قلّة العَدِلات، أو الرضّ' }, { en: 'Antifungals + expeditious, aggressive debridement of infected tissue', ar: 'مضادات فطرية + تنضير عاجل وواسع للنسيج المُنتِن' } ]
          ]
        },
        {
          type: 'card', hy: '★ الإطار: أوّلي/ثانوي وسليم/منقوص المناعة',
          title: { en: 'Primary vs secondary, and host status', ar: 'أوّلي مقابل ثانوي، وحالة المضيف' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Primary fungal SSTI</strong> = the skin/soft tissue is the entry site — can hit the <strong>immunocompetent</strong>, classically after <strong>trauma or burns</strong> (e.g., primary cutaneous aspergillosis, traumatic mucormycosis). <strong>Secondary/opportunistic</strong> = hematogenous or contiguous spread to skin in the <strong>immunodeficient</strong>; higher mortality.', ar: '<strong>الفطار الأوّلي للنسج الرخوة</strong> = الجلد/النسيج الرخو هو موضع الدخول — قد يصيب <strong>سليم المناعة</strong>، كلاسيكياً بعد <strong>رضّ أو حروق</strong> (مثل داء الرشاشيات الجلدي الأوّلي، الفطار العفني الرضّي). و<strong>الثانوي/الانتهازي</strong> = انتشار دموي أو بالتماس للجلد في <strong>منقوص المناعة</strong>؛ ووفياته أعلى.' },
              { en: '<strong>Invasiveness ladder:</strong> local cutaneous mycoses (epidermis) → deep subcutaneous mycoses (penetrate dermis) → disseminated multiorgan disease — the same depth logic as bacterial SSTIs.', ar: '<strong>سلّم الغزو:</strong> فطار جلدي موضعي (البشرة) → فطار تحت جلدي عميق (يخترق الأدمة) → مرض منتشر متعدّد الأعضاء — بنفس منطق العمق في الانتانات الجرثومية.' },
              { en: '<strong>Highest-risk hosts to flag on exams:</strong> autoimmune/rheumatologic disease, hemodialysis, chemotherapy, organ/stem-cell transplant immunosuppression; plus TPN, critical illness, prolonged mechanical ventilation, and chronic indwelling catheters.', ar: '<strong>أعلى المضيفين خطراً للإشارة في الامتحان:</strong> داء مناعي ذاتي/رثوي، تحال دموي، علاج كيميائي، كبت مناعة لزرع عضو/خلايا جذعية؛ إضافةً للتغذية الوريدية الكاملة، المرض الحرج، التهوية الآلية المطوّلة، والقثاطر المُقامة المزمنة.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'success', hy: '★★ بطاقة مضادات الفطور',
          html: {
            en: `<strong>Match drug to bug (high-yield):</strong> invasive <strong>Candida</strong> → start an <strong>echinocandin</strong> (caspofungin/micafungin/anidulafungin), de-escalate to <strong>fluconazole</strong>; treat ~<strong>2 weeks after clearance</strong> (negative blood cultures). <strong>Aspergillus</strong> → <strong>voriconazole</strong> (up to 12 weeks) <em>plus aggressive surgical debridement</em>. <strong>Mucormycosis</strong> → antifungals (amphotericin B-based) <em>plus</em> urgent wide debridement and reversing the predisposition (control diabetes/neutropenia). <strong>Cryptococcus</strong> (primary cutaneous) → fluconazole; disseminated → systemic therapy. <strong>Amphotericin B</strong> is the broad fallback but is <strong>toxicity-limited</strong>. Pearl: the <strong>molds (Aspergillus, Mucorales) mandate surgery</strong>; yeasts often do not.`,
            ar: `<strong>طابِق الدواء بالجرثوم (عالي العائد):</strong> <strong>Candida</strong> الغازية → ابدأ <strong>إيكينوكاندين</strong> (كاسبوفنجين/ميكافنجين/أنيدولافنجين)، ثم خفّض لـ<strong>فلوكونازول</strong>؛ وعالِج ~<strong>أسبوعين بعد الزوال</strong> (زروع دم سلبية). و<strong>Aspergillus</strong> → <strong>فوريكونازول</strong> (حتى 12 أسبوعاً) <em>مع تنضير جراحي واسع</em>. و<strong>الفطار العفني</strong> → مضادات فطرية (مبنية على أمفوتيريسين B) <em>مع</em> تنضير واسع عاجل وعكس المُهيِّئ (ضبط السكري/قلّة العَدِلات). و<strong>Cryptococcus</strong> (الجلدي الأوّلي) → فلوكونازول؛ والمنتشر → علاج جهازي. و<strong>أمفوتيريسين B</strong> هو البديل الواسع لكنه <strong>محدود بالسمّية</strong>. ولؤلؤة: <strong>العفنيات (Aspergillus، Mucorales) تفرض الجراحة</strong>؛ والخمائر غالباً لا.`
          }
        }
      ]
    }
  ],

  quizMeta: { title: 'بنك أسئلة — انتانات النسج الرخوة (كامل)', intro: 'أسئلة شاملة على كامل فصل 35. اختر الإجابة ليظهر التفسير.' },
  quiz: [
    {
      type: 'اختيار من متعدد', category: 'التصنيف',
      q: 'المصطلح الذي أدخلته FDA الأمريكية ليشمل الالتهاب الخلوي والحُمرة وانتان الجرح والخراجات الجلدية الكبيرة هو:',
      options: ['NSTI', 'ABSSSI', 'SIRS', 'LRINEC'],
      correct: 1,
      exp: 'ABSSSI = الانتانات الجرثومية الحادة للجلد وبنيته (acute bacterial skin and skin-structure infections)، وهي مظلّة FDA للالتهاب الخلوي والحُمرة وانتان الجرح والخراجات الكبيرة.'
    },
    {
      type: 'اختيار من متعدد', category: 'الكيانات',
      q: 'ما الذي يميّز الحُمرة (erysipelas) عن الالتهاب الخلوي (cellulitis)؟',
      options: [
        'حواف غير محدّدة وعمق أكبر',
        'إصابة الأدمة العلوية مع حافة حادّة محدّدة ولويحة مرتفعة',
        'تموّج (fluctuance) دائماً',
        'سببها العنقودية المذهبة حصراً'
      ],
      correct: 1,
      exp: 'الحُمرة تصيب الأدمة العلوية وتعطي لويحة مرتفعة ذات حافة حادّة محدّدة بوضوح، وسببها الأشيع عقديات المجموعة A. أما الالتهاب الخلوي فأعمق وحوافّه غير محدّدة.'
    },
    {
      type: 'اختيار من متعدد', category: 'الكيانات',
      q: 'الجمرة (carbuncle) التي تظهر غالباً في مؤخّرة العنق هي:',
      options: [
        'انتان جريب شعرة وحيد',
        'آفة التهابية متلاحمة من عدة جريبات متجاورة (عنقودية مذهبة)',
        'تجمّع لمفي',
        'حُمرة سطحية'
      ],
      correct: 1,
      exp: 'الجمرة = اندماج انتان عدة جريبات متجاورة بنزّ قيحي، غالباً مؤخّرة العنق، سببها العنقودية المذهبة. وعلاجها شقّ وتفجير، والصادّات فقط مع التهاب خلوي محيط واسع.'
    },
    {
      type: 'اختيار من متعدد', category: 'الكيانات',
      q: 'لماذا لم تَعُد الفلوروكينولونات موصى بها في علاج الانتانات غير النخرية؟',
      options: [
        'لضعف فعاليتها على العقديات فقط',
        'لأنها مكلفة جداً',
        'لمخاطرها الشديدة وربما غير العكوسة (التهاب/تمزّق الأوتار، اعتلال عصبي محيطي، تأثيرات على الجهاز العصبي المركزي)',
        'لأنها تُعطى وريدياً فقط'
      ],
      correct: 2,
      exp: 'سُحبت الفلوروكينولونات من التوصية بسبب آثارها الجانبية الشديدة وربما غير العكوسة: التهاب وتمزّق الأوتار، اعتلال عصبي محيطي، وتأثيرات على الجهاز العصبي المركزي.'
    },
    {
      type: 'اختيار من متعدد', category: 'الالتهاب الخلوي',
      q: 'مريض سليم المناعة لديه التهاب خلوي قيحي (purulent cellulitis). أيّ مبدأ صحيح؟',
      options: [
        'صادّات فموية وحدها كافية دائماً',
        'يتطلّب شقّاً وتفجيراً (I&D)، مع التفكير بتغطية CA-MRSA',
        'يُعالَج بفلوروكينولون فموي',
        'لا يحتاج أيّ علاج'
      ],
      correct: 1,
      exp: 'الالتهاب الخلوي القيحي يتطلّب شقّاً وتفجيراً (تقوده العنقودية المذهبة)، ويُفكَّر بمضادات CA-MRSA. أما التغطية الروتينية للـMRSA فغير لازمة في الالتهاب الخلوي النموذجي غير القيحي متوسّط الخطر.'
    },
    {
      type: 'اختيار من متعدد', category: 'النخرية',
      q: 'السمة الإمراضية المميِّزة للإنتان النخري (NSTI) مقارنةً بالانتانات غير النخرية هي:',
      options: [
        'تجمّع قيح موضّع متموّج',
        'خثار الوريدات والشُرينات → إقفار ونخر يمتدّ تحت طبقة تحت الجلد',
        'إصابة البشرة فقط',
        'حافة حادّة محدّدة'
      ],
      correct: 1,
      exp: 'NSTI تتميّز بخثار الوريدات والشُرينات المؤدّي إلى إقفار ونخر يمتدّ عادةً إلى ما بعد طبقة تحت الجلد، مع تقدّم سريع ومعدّلات عالية من الإنتان والوفاة.'
    },
    {
      type: 'صح/خطأ', category: 'النخرية',
      q: 'العلامات النوعية للإنتان النخري (الفرقعة، نخر الجلد، الفقاعات) موجودة في أكثر من 90% من الحالات، فغيابها ينفي التشخيص.',
      options: ['صح', 'خطأ'],
      correct: 1,
      exp: 'خطأ. هذه العلامات النوعية تظهر في <40% من الحالات فقط، فغيابها لا ينفي النخرية. والصورة الجلدية السطحية غالباً باهتة وتخفي النخر العميق، وحتى 71% تُشخَّص خطأً أولاً.'
    },
    {
      type: 'اختيار من متعدد', category: 'أنماط النخرية',
      q: 'النمط II من الإنتان النخري يتميّز بأنه:',
      options: [
        'متعدّد الجراثيم في مريض سكري مسنّ',
        'مفرد الجرثوم (عقديات المجموعة A المنتجة للذيفان)، وقد يصيب شباباً أصحّاء',
        'ناجم دائماً عن Vibrio vulnificus',
        'لا يسبّب تسمّماً جهازياً أبداً'
      ],
      correct: 1,
      exp: 'النمط II مفرد الجرثوم، أشيعه عقديات المجموعة A المنتجة للذيفان (وأحياناً MRSA)، يصيب مرضى أصغر وأصحّ، وذيفاناته الخارجية تُحدِث تفعيل خلايا T وسيلاً سيتوكينياً يقود تسمّماً صاعقاً دون حاجة للتآزر.'
    },
    {
      type: 'اختيار من متعدد', category: 'التشخيص',
      q: 'بخصوص مشعر LRINEC في تشخيص التهاب اللفافة النخري، أيّ عبارة صحيحة؟',
      options: [
        'حساسيته ممتازة وينفي التشخيص بأمان',
        'يفتقر للحساسية لنفي النخرية ولا يتنبّأ بدقّة بالمآل، ولا يجوز أن يؤخّر الجراحة',
        'يعتمد فقط على البروتين الارتكاسي C',
        'درجة ≥8 تعني خطراً منخفضاً'
      ],
      correct: 1,
      exp: 'رغم انتشاره، أظهرت الدراسات أنّ LRINEC يفتقر للحساسية لنفي النخرية ولا يتنبّأ بدقّة بالمآل. متغيّراته: CRP، الكريات البيض، الخضاب، الصوديوم، الكرياتينين، السكر. ودرجة ≥8 = خطر عالٍ (>75%).'
    },
    {
      type: 'اختيار من متعدد', category: 'التشخيص',
      q: '«اختبار الإصبع» (finger/push test) في تقييم النخرية يُعتبر موحياً بالتشخيص عندما:',
      options: [
        'يقاوم النسيج تحت الجلد الانفصال بشدّة',
        'ينفصل النسيج تحت الجلد بسهولة دون مقاومة عند الضغط الكليل',
        'يظهر نزف غزير فوري',
        'يكون الجلد طبيعي اللون'
      ],
      correct: 1,
      exp: 'في اختبار الإصبع يُطبَّق ضغط كليل على النسيج تحت الجلد عند حواف الشقّ؛ فإن انفصل بسهولة دون مقاومة، فهذا يوحي بالنخرية ويستطبّ التنضير الاستئصالي الواسع.'
    },
    {
      type: 'اختيار من متعدد', category: 'التدبير',
      q: 'أهمّ محدّد للبقيا في الإنتان النخري، وما أظهرته إحدى الدراسات عن توقيت الجراحة:',
      options: [
        'اختيار الصاد المثالي؛ لا أثر للتوقيت',
        'التنضير الجراحي المبكر والكامل؛ الجراحة خلال 6 ساعات من التشخيص خفضت الوفيات 50%',
        'الأكسجين عالي الضغط؛ خلال 24 ساعة',
        'الغلوبولين المناعي الوريدي؛ خلال 12 ساعة'
      ],
      correct: 1,
      exp: 'التنضير الجراحي المبكر والكامل هو العماد وأهمّ محدّد للبقيا؛ وأظهرت دراسة أنّ الجراحة خلال 6 ساعات من التشخيص خفضت الوفيات بنسبة 50%.'
    },
    {
      type: 'اختيار من متعدد', category: 'الصادّات',
      q: 'لماذا يُضاف الكليندامايسين إلى النظام التجريبي في الإنتان النخري؟',
      options: [
        'لتغطية سلبيات الغرام المقاومة',
        'لخاصيّته المُعادِلة للذيفان ضد العقديات والمطثيات',
        'لأنه مضاد فطري',
        'لأنه يخفض سكر الدم'
      ],
      correct: 1,
      exp: 'يُضاف الكليندامايسين لقدرته على معادلة الذيفان (يثبّط تركيب البروتين) ضد العقديات والمطثيات. وتوصي SIS وIDSA بقوّة بمشاركة بنسلين + كليندامايسين في نخرية عقديات المجموعة A.'
    },
    {
      type: 'اختيار من متعدد', category: 'الصادّات',
      q: 'لماذا قد تكون مستويات الصادّات المحبّة للماء (β-لاكتامات، غليكوببتيدات، أمينوغليكوزيدات) منخفضة في المريض الإنتاني بالنخرية؟',
      options: [
        'بسبب فرط امتصاصها معوياً',
        'بسبب احتجاز السوائل في الحيّز الثالث (third spacing) (توسّع وعائي وتسرّب شعري) الذي يخفض مستوياتها البلازمية في الحيّز خارج الخلوي',
        'لأنها تُفرَز بالعرق',
        'لأنها لا تذوب في الماء'
      ],
      correct: 1,
      exp: 'في الصدمة الإنتانية يحدث توسّع وعائي وتسرّب شعري (احتجاز السوائل في الحيّز الثالث / third spacing) يخفض المستويات البلازمية للصادّات المحبّة للماء التي تتوزّع في الحيّز خارج الخلوي، فقد تلزم تسريبات مطوّلة/مستمرّة وجرعات تحميل عالية ومراقبة دوائية.'
    },
    {
      type: 'اختيار من متعدد', category: 'المساعِدات',
      q: 'بخصوص الغلوبولين المناعي الوريدي (IVIG) في الإنتان النخري، الوضع الحالي هو:',
      options: [
        'علاج خط أول إلزامي لكل الحالات',
        'نادر الاستعمال؛ التجارب العشوائية اللاحقة لم تُظهر فائدة سريرية أو وظيفية أو في البقيا',
        'يُستعمَل بدل التنضير الجراحي',
        'فعّال فقط في النمط I'
      ],
      correct: 1,
      exp: 'رغم وعود الدراسات الباكرة بأنّ IVIG يعادل المستضدّات الفائقة الذيفانية، فشلت التجارب العشوائية اللاحقة في إظهار فائدة سريرية أو وظيفية أو في البقيا، فصار نادر الاستعمال اليوم.'
    },
    {
      type: 'اختيار من متعدد', category: 'النخرية العِجانية',
      q: 'في الإنتان النخري العِجاني (غنغرينة Fournier)، قد يُلجَأ إلى أيّ إجراء لحماية الجروح من التلوّث؟',
      options: [
        'قثطرة بولية فقط',
        'فغر قولون حلقي محوِّل (diverting loop colostomy)',
        'مفاغرة معوية فورية',
        'تجنّب أيّ جراحة'
      ],
      correct: 1,
      exp: 'في النخرية العِجانية قد يلزم فغر قولون حلقي محوِّل لإبعاد المجرى البرازي ومنع تلوّث الجروح. وبعد زوال الانتان، تساعد ضمادات الضغط السلبي على تحضير القاع للتطعيم.'
    },
    {
      type: 'اختيار من متعدد', category: 'القدم السكرية',
      q: 'بخصوص علاج التهاب العظم والنقي في القدم السكرية عندما لا يُجرى استئصال عظم أو بتر، المدّة النموذجية للصادّات هي:',
      options: ['3 أيام', 'أسبوع واحد', '6 أسابيع', 'يوم واحد'],
      correct: 2,
      exp: 'يتطلّب التهاب العظم في القدم السكرية دورة صادّات ~6 أسابيع إن لم يُجرَ استئصال عظم/بتر. وانتانات القدم متعدّدة الجراثيم عادةً، والتنضير الباكر يقلّل البتر الكبير. وتلزم متابعة ≥سنة قبل إعلان الهدأة.'
    },
    {
      type: 'اختيار من متعدد', category: 'الفطرية',
      q: 'المعيار الذهبي لتحديد العامل الممرض في الانتانات الفطرية للجلد والنسج الرخوة هو:',
      options: [
        'زرع الدم',
        'الخزعة بالثقب المعقّمة (6 مم) للجلد والنسج الرخوة',
        'صورة بسيطة',
        'مستوى البروتين الارتكاسي C'
      ],
      correct: 1,
      exp: 'الخزعة بالثقب المعقّمة (استئصال بثقب 6 مم) هي المعيار الذهبي لتحديد الجرثوم الفطري؛ وتدعمها الاختبارات الجزيئية (PCR آني) والتشريح النسيجي ومستضدّات مثل غالاكتومانان (Aspergillus) و1,3-β-D-غلوكان.'
    },
    {
      type: 'اختيار من متعدد', category: 'الفطرية',
      q: 'العلاج الأوّلي النموذجي للمبيضات (Candida) الغازية، مع إمكانية خفض التصعيد لاحقاً، هو:',
      options: [
        'فلوكونازول دائماً كخط أول',
        'إيكينوكاندين (كاسبوفنجين/ميكافنجين/أنيدولافنجين) ثم خفض لآزول عند الإمكان',
        'فوريكونازول 12 أسبوعاً',
        'أمفوتيريسين B كخط أول لكل الحالات'
      ],
      correct: 1,
      exp: 'يبدأ علاج المبيضات الغازية غالباً بإيكينوكاندين ثم يُخفَّض لآزول (فلوكونازول) عند الإمكان؛ ويُحفَظ أمفوتيريسين B لعدم التحمّل/المقاومة (محدود بالسمّية). أما فوريكونازول فهو علاج Aspergillus.'
    },
    {
      type: 'اختيار من متعدد', category: 'المبادئ',
      q: 'المبدأ الأهمّ الذي يحكم نجاة المريض في الطرف الشديد من طيف انتانات النسج الرخوة هو:',
      options: [
        'اختيار الصاد الأوسع طيفاً دائماً',
        'السيطرة الجراحية على المصدر (تفجير الخراج / تنضير النسيج المتموّت)؛ فالصادّات وحدها لا تشفي بؤرة تحتاج تدخّلاً',
        'البدء بالأكسجين عالي الضغط مبكراً',
        'تأجيل الجراحة حتى تتحسّن المخابر'
      ],
      correct: 1,
      exp: 'السيطرة على المصدر هي الخطوة المحدِّدة للبقيا في SSTI المعقّد. والصادّات لا تصل البؤرة المتخثّرة/الميتة ولا تشفي خراجاً يحتاج تفجيراً؛ وأعلى تمييز عائد هو نخري مقابل غير نخري لأنه يحوّل القرار إلى «اعمل الآن».'
    },
    {
      type: 'اختيار من متعدد', category: 'الكيانات',
      q: 'آفة بشروية سطحية مُعدية بقشور عسلية اللون، سببها العنقودية و/أو العقدية، وعلاج الموضّع منها بالموبيروسين الموضعي. هذه هي:',
      options: ['الحُمرة', 'القوباء (impetigo)', 'الجمرة', 'الخراج الجلدي'],
      correct: 1,
      exp: 'القوباء انتان بشروي سطحي مُعدٍ يعطي قشوراً عسلية اللون (غير الفقاعية الأشيع)، سببها العنقودية و/أو عقديات المجموعة A؛ يُعالَج الموضّع بموبيروسين موضعي والواسع بصادّات فموية.'
    },
    {
      type: 'اختيار من متعدد', category: 'الكيانات',
      q: 'التهاب الجريبات الناجم عن التعرّض لأحواض الماء الساخن (hot-tub folliculitis) سببه عادةً:',
      options: [
        'العنقودية المذهبة',
        'الزائفة الزنجارية (Pseudomonas aeruginosa)',
        'عقديات المجموعة A',
        'المبيضات'
      ],
      correct: 1,
      exp: 'التهاب جريبات أحواض الماء الساخن سببه الزائفة الزنجارية. وعموماً معظم التهاب الجريبات سببه العنقودية المذهبة، والامتداد الأعمق للجريب يُنتج دُمّلاً.'
    },
    {
      type: 'اختيار من متعدد', category: 'أنماط النخرية',
      q: 'مريض مصاب بتشمّع الكبد تناول محاراً نيئاً وتعرّض لماء البحر، ثم ظهرت لديه فقاعات نزفية وانتان نخري سريع. الجرثوم الأرجح:',
      options: [
        'Clostridium perfringens',
        'Vibrio vulnificus',
        'عقديات المجموعة A',
        'Aeromonas hydrophila'
      ],
      correct: 1,
      exp: 'Vibrio vulnificus يرتبط بماء البحر والمحار النيء، وخطره يرتفع كثيراً في تشمّع الكبد/فرط الحديد، ويعطي فقاعات نزفية. وعلاجه دوكسيسيكلين + سيفوتاكسيم (أو سيفترياكسون). أما Aeromonas فيرتبط بالماء العذب والعلقات.'
    },
    {
      type: 'صح/خطأ', category: 'أنماط النخرية',
      q: 'في النمط I (متعدّد الجراثيم)، يقود التآزر الجرثومي إلى عرض أكثر خفاءً، بينما في النمط II تُحدِث المستضدّات الفائقة تسمّماً صاعقاً دون حاجة للتآزر.',
      options: ['صح', 'خطأ'],
      correct: 0,
      exp: 'صح. النمط I متعدّد الجراثيم يعتمد على التآزر (الهوائي يستهلك O₂ فيُحابي اللاهوائي) فيكون خفيّاً في السكري/منقوص المناعة؛ والنمط II تقوده المستضدّات الفائقة للعقدية/العنقودية فتُفعّل خلايا T بكثافة وتُحدِث عاصفة سيتوكينية وصدمة سُمّية دون تآزر.'
    },
    {
      type: 'اختيار من متعدد', category: 'التشخيص',
      q: 'مريض لديه صدمة إنتانية بمصدر نسيج رخو + فرقعة وفقاعات ونخر جلدي واضح. الخطوة الأصحّ:',
      options: [
        'طلب MRI عاجل قبل أيّ قرار',
        'الذهاب مباشرةً لغرفة العمليات للتنضير دون فحوص إضافية، مع الإنعاش بالتوازي',
        'بدء صادّات فموية ومراقبة 24 ساعة',
        'حساب LRINEC وانتظار النتيجة قبل الجراحة'
      ],
      correct: 1,
      exp: 'وجود علامات قاطعة (فرقعة، فقاعات، نخر، غاز، صدمة بمصدر رخو) يستوجب الذهاب مباشرةً لغرفة العمليات مع الإنعاش بالتوازي؛ والتصوير يجب ألّا يؤخّر التدبير الحاسم، والتصوير السلبي لا ينفي النخرية.'
    },
    {
      type: 'اختيار من متعدد', category: 'الصادّات',
      q: 'لماذا قد نلجأ إلى التسريب المطوّل/المستمرّ وجرعات التحميل العالية للـβ-لاكتامات في نخرية المريض الإنتاني؟',
      options: [
        'لأنها مبيدة معتمدة على التركيز فقط',
        'لأنها معتمدة على الزمن (الفعالية بزمن بقاء الدواء الحرّ فوق MIC)، ولأنّ احتجاز السوائل في الحيّز الثالث (third spacing) وحجم التوزّع المتوسّع يخفضان مستوياتها',
        'لتقليل عدد جرعات التمريض فقط',
        'لأنها تُفرَز عبر الجلد المتموّت'
      ],
      correct: 1,
      exp: 'الـβ-لاكتامات معتمدة على الزمن، ففعاليتها بزمن بقاء الدواء الحرّ فوق MIC. ومع احتجاز السوائل في الحيّز الثالث (third spacing) وتوسّع حجم التوزّع في الإنتان تنخفض المستويات البلازمية، فتفيد جرعات التحميل العالية والتسريب المطوّل/المستمرّ والمراقبة الدوائية.'
    },
    {
      type: 'اختيار من متعدد', category: 'القدم السكرية',
      q: 'بحسب جدول 35.6، إذا استُؤصل العظم المُنتِن في القدم السكرية بحوافّ سليمة (بلا انتان متبقٍّ)، فالمدّة النموذجية للصادّات هي:',
      options: ['6 أسابيع', '3 أسابيع', '2–5 أيام', 'سنة كاملة'],
      correct: 2,
      exp: 'مع استئصال نظيف للعظم تُعامَل الحالة كانتان نسيج رخو فتكفي 2–5 أيام. وزرع حافة العظم الإيجابي بعد الاستئصال = 3 أسابيع، وبلا جراحة أو مع عظم ميت متبقٍّ = 6 أسابيع. والمبدأ: لا يُعقَّم العظم الميت اللاوعائي بالصادّات.'
    },
    {
      type: 'صح/خطأ', category: 'القدم السكرية',
      q: 'مسحة سطحية إيجابية من قرحة قدم سكرية مزمنة تكفي وحدها لتشخيص الانتان وبدء الصادّات الجهازية.',
      options: ['صح', 'خطأ'],
      correct: 1,
      exp: 'خطأ. كلّ جرح مزمن مفتوح مُستعمَر، والمسحة السطحية الإيجابية لا تعني انتاناً. والانتان تشخيص سريري؛ تؤخَذ العيّنات من النسيج العميق/العظم لا السطح، وتُحفَظ الصادّات الجهازية للانتان السريري (التهاب خلوي، عظم كامن، إنتان).'
    },
    {
      type: 'اختيار من متعدد', category: 'الفطرية',
      q: 'العلاج النموذجي لداء الرشاشيات الجلدي (Aspergillus)، الذي قد يصيب سليم المناعة بعد حروق/رضّ شديد، هو:',
      options: [
        'فلوكونازول قصير المدّة وحده',
        'فوريكونازول (حتى 12 أسبوعاً) مع تنضير جراحي واسع',
        'إيكينوكاندين وحده',
        'مراقبة دون علاج'
      ],
      correct: 1,
      exp: 'يُعالَج Aspergillus بفوريكونازول (حتى 12 أسبوعاً) مع تنضير جراحي واسع. والعفنيات (Aspergillus والفطار العفني) تفرض الجراحة عادةً، بخلاف كثير من الخمائر. والفطار العفني (mucormycosis) يصيب الجلد في حتى 22% من المصابين خاصة السكري سيّئ الضبط.'
    },
    {
      type: 'اختيار من متعدد', category: 'التشخيص',
      q: 'مريض مشتبه بالتهاب اللفافة النخري لديه مخابر طبيعية تماماً (CRP <150، كريات بيض <15، خضاب >13.5، صوديوم ≥135، كرياتينين ≤1.6، سكّر ≤180). ما درجة LRINEC، وماذا تعني؟',
      options: [
        'الدرجة = 6؛ خطر متوسّط ويُستبعَد التشخيص',
        'الدرجة = 0؛ لكنّ الدرجة المنخفضة لا تنفي النخرية',
        'الدرجة = 13؛ خطر عالٍ',
        'لا يمكن حسابها دون تصوير'
      ],
      correct: 1,
      exp: 'لكلّ متغيّر من الستّة طبقةٌ «طبيعية» بصفر نقطة، فاللوحة الطبيعية تماماً = 0 (والحدّ الأقصى الممكن 13، وCRP أثقل وزن بـ4). لكنّ التحذير الجوهري: حتى الدرجة المنخفضة (0–5) لا تنفي النخرية لضعف حساسية المشعر، فلا يجوز أن يؤخّر الاستكشاف الجراحي عند الشكّ العالي.'
    },
    {
      type: 'اختيار من متعدد', category: 'القدم السكرية',
      q: 'بحسب حواشي جدول 35.6، متى يُحجَز الكاربابينيم في علاج انتان القدم السكرية؟',
      options: [
        'لكل الحالات الخفيفة كخط أول',
        'فقط مع صادّات حديثة، قرحة مُتمعِّرة، مناخ حارّ، أو طرف إقفاري/نخر/انتان مُكوِّن للغاز',
        'فقط عند تحسّس البنسلين',
        'لا يُستعمَل الكاربابينيم في القدم السكرية إطلاقاً'
      ],
      correct: 1,
      exp: 'قوائم جدول 35.6 شرطية: يُحفَظ الكاربابينيم لـ(صادّات حديثة، قرحة مُتمعِّرة، مناخ حارّ، أو طرف إقفاري/نخر/مُكوِّن للغاز). وتُضاف تغطية MRSA مع عوامل خطره (ويُختار لينزوليد عند تعرّض حديث للصادّات)، ويُضاف فلوروكينولون/أمينوغليكوزيد فقط مع خطر العصيّات سلبية الغرام المقاومة.'
    }
  ]
};
