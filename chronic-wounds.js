/* ============================================================
   الجروح المزمنة ومعالجتها — Management of Chronic Wounds
   المصدر: Sabiston Textbook of Surgery, 22nd ed., Chapter 45 — Management of Chronic Wounds
   المؤلفون: Franco-Mesa, Torres, Branski & Phillips
   ------------------------------------------------------------
   تغطية كاملة لكل أقسام الفصل وكل حقيقة فيه — بلا حذف ولا اختصار —
   بصياغة منظّمة (نوطة/جداول) من إنشائي، لا نسخ حرفي. ثنائية اللغة.
   ============================================================ */
window.LECTURE_DATA = {
  meta: {
    pageTitle: 'الجروح المزمنة (Chronic Wounds) — تغطية كاملة — البورد الجراحي',
    brand: 'M Y · E X A M S',
    title: 'الجروح المزمنة ومعالجتها — تغطية كاملة',
    subtitle: 'Management of Chronic Wounds · Sabiston فصل 45 · Franco-Mesa, Torres, Branski & Phillips · (ضمن وزن 5%)',
    metaItems: [
      { icon: '🩹', text: 'فصل 45 — كامل' },
      { icon: '📊', text: 'كل الأقسام والجداول' },
      { icon: '🌐', text: 'إنكليزي ↔ عربي' }
    ],
    footer: {
      brand: 'M Y · E X A M S',
      line1: 'منصة تحضير البورد الجراحي',
      line2: 'المصدر: Sabiston Textbook of Surgery, 22nd ed., Ch.45 (Franco-Mesa, Torres, Branski & Phillips) — تغطية كاملة مُعاد صياغتها للأغراض التعليمية'
    }
  },

  tabs: [
    { id: 'injury',     icon: '🧬', label: { en: 'Injury & Repair', ar: 'الأذية والإصلاح' } },
    { id: 'phases',     icon: '🔄', label: { en: 'Healing Phases', ar: 'أطوار الالتئام' } },
    { id: 'ecm',        icon: '🕸️', label: { en: 'Extracellular Matrix', ar: 'المطرس خارج الخلوي' } },
    { id: 'abnormal',   icon: '⚠️', label: { en: 'Abnormal Healing', ar: 'الالتئام الشاذ' } },
    { id: 'scars',      icon: '🩻', label: { en: 'Hypertrophic Scars & Keloids', ar: 'الندبات الضخامية والجُدرة' } },
    { id: 'chronic',    icon: '🕒', label: { en: 'Chronic Nonhealing Wounds', ar: 'الجروح المزمنة' } },
    { id: 'causes',     icon: '🚭', label: { en: 'Causes of Impaired Healing', ar: 'أسباب ضعف الالتئام' } },
    { id: 'micro',      icon: '🦠', label: { en: 'Microbiology & Biofilm', ar: 'الجراثيم والأغشية الحيوية' } },
    { id: 'dressings',  icon: '🧴', label: { en: 'Dressings', ar: 'الضمادات' } },
    { id: 'adjuncts',   icon: '🧪', label: { en: 'HBO · NPWT · Skin Substitutes', ar: 'الأكسجين · NPWT · بدائل الجلد' } },
    { id: 'energy',     icon: '⚡', label: { en: 'Gene/Stem & Energy Therapy', ar: 'الجينات/الخلايا والطاقة' } },
    { id: 'ulcers',     icon: '🦵', label: { en: 'Pressure · Venous · Ischemic', ar: 'ضغطية · وريدية · إقفارية' } },
    { id: 'horizons',   icon: '🔭', label: { en: 'New Horizons', ar: 'آفاق جديدة' } },
    { id: 'quiz',       icon: '📝', label: { en: 'Question Bank', ar: 'بنك الأسئلة' } }
  ],

  keypoints: {
    center: { en: 'Chronic Wounds (full)', ar: 'الجروح المزمنة (كامل)' },
    branches: [
      { icon: '🔄', title: { en: 'Phases & ECM', ar: 'الأطوار والمطرس' }, items: [
        { en: 'Repair (not regeneration): inflammation → proliferation → maturation/remodeling', ar: 'إصلاح (لا تجدّد): التهاب → تكاثر → نضج/إعادة تشكّل' },
        { en: 'Scar tensile strength only ~30% of normal skin; gains plateau ~1 year', ar: 'متانة الندبة ~30% فقط من الجلد الطبيعي؛ تستقرّ نحو سنة' },
        { en: 'Collagen I dominates skin (~80%); MMPs degrade ECM, TIMPs inhibit them', ar: 'الكولاجين I يسود الجلد (~80%)؛ MMPs تحلّل المطرس وTIMPs تثبّطها' }
      ]},
      { icon: '🩻', title: { en: 'Scars vs keloids', ar: 'ندبة مقابل جُدرة' }, items: [
        { en: 'Hypertrophic = within wound, type III collagen, may regress', ar: 'ضخامية = ضمن الجرح، كولاجين III، قد تتراجع' },
        { en: 'Keloid = beyond borders, type I+III, rarely regresses', ar: 'جُدرة = تتجاوز الحدود، كولاجين I+III، نادراً تتراجع' },
        { en: 'Intralesional triamcinolone = first-line injectable', ar: 'تريامسينولون داخل الآفة = الحقن الخط الأول' }
      ]},
      { icon: '🕒', title: { en: 'Chronic wound', ar: 'الجرح المزمن' }, items: [
        { en: 'Fails orderly repair over 3 months; stalled in inflammation', ar: 'يفشل بالإصلاح المنتظم خلال 3 أشهر؛ عالق بالالتهاب' },
        { en: '↑IL-1, IL-6, TNF-α; ↑MMPs/ROS; ↓growth factors (PDGF, VEGF)', ar: '↑IL-1، IL-6، TNF-α؛ ↑MMPs/ROS؛ ↓عوامل النمو (PDGF، VEGF)' },
        { en: 'Wound PO₂ 5–20 mmHg (vs 35–50 healthy)', ar: 'PO₂ الجرح 5–20 ملم زئبق (مقابل 35–50 السليم)' }
      ]},
      { icon: '🚭', title: { en: 'Impaired healing', ar: 'ضعف الالتئام' }, items: [
        { en: 'Smoking ↓wound flow 30–40%; stop 4–6 wk pre-op', ar: 'التدخين ↓جريان الجرح 30–40%؛ التوقّف 4–6 أسابيع قبل الجراحة' },
        { en: 'Diabetes: ~15% develop DFU; precedes >80% of LE amputations', ar: 'السكري: ~15% يطوّرون DFU؛ يسبق >80% من بتر الطرف السفلي' },
        { en: 'Albumin <2.0 g/dL delays healing & promotes dehiscence', ar: 'ألبومين <2.0 غ/دل يؤخّر الالتئام ويعزّز التفزّر' }
      ]},
      { icon: '🧴', title: { en: 'Treatment', ar: 'العلاج' }, items: [
        { en: 'Moist occlusive dressing → epithelializes 2× vs dry', ar: 'ضماد رطب ساتر → يُبشّر 2× مقابل الجاف' },
        { en: 'NPWT: removes edema, ↑flow, granulation; HBO: TcPO₂-guided', ar: 'NPWT: يزيل الوذمة ويرفع الجريان والتحبّب؛ HBO: موجّه بـTcPO₂' },
        { en: 'Skin substitutes (epidermal/dermal/bilayer); revascularize before HBO', ar: 'بدائل الجلد (بَشَرية/أدمية/مزدوجة)؛ إعادة التروية قبل HBO' }
      ]},
      { icon: '🦵', title: { en: 'Ulcer types', ar: 'أنواع القرحات' }, items: [
        { en: 'Pressure: bony prominences, pressure >32 mmHg → ischemia', ar: 'ضغطية: نتوءات عظمية، ضغط >32 ملم زئبق → إقفار' },
        { en: 'Venous: valve incompetence/pump failure → compression', ar: 'وريدية: قصور صمامات/فشل مضخة → ضغط' },
        { en: 'Ischemic: toes/lateral foot, low ABI → urgent vascular referral', ar: 'إقفارية: أصابع/جانب القدم، ABI منخفض → إحالة وعائية عاجلة' }
      ]}
    ]
  },

  sections: [
    /* ===================== 1) الأذية والإصلاح ===================== */
    {
      id: 'injury',
      title: { en: 'Tissue Injury & the Response of Repair', ar: 'أذية النسيج واستجابة الإصلاح' },
      intro: { en: 'Source: Sabiston 22e, Ch.45 (Franco-Mesa, Torres, Branski & Phillips) — Tissue Injury and Response.', ar: 'المصدر: Sabiston ط22، فصل 45 (Franco-Mesa, Torres, Branski & Phillips) — أذية النسيج والاستجابة.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Wound care has stayed one of medicine's hardest problems from the earliest descriptions (~2200 BCE) to today; despite progress, the fine details of healing — especially in chronic wounds — remain incompletely understood. <strong>Repair</strong> aims to restore mechanical integrity, re-seal barriers against fluid loss and infection, and re-establish blood and lymphatic flow — but it sacrifices a perfect rebuild for a return to function. <strong>Regeneration</strong> (flawless restoration of the original architecture) is possible only in the embryo, in lower organisms, or in select tissues such as <strong>bone and liver</strong>.`,
            ar: `بقيت العناية بالجروح من أصعب مسائل الطب من أقدم الأوصاف (~2200 ق.م) حتى اليوم؛ ورغم التقدّم، تبقى تفاصيل الالتئام — خاصة في الجروح المزمنة — غير مفهومة تماماً. يهدف <strong>الإصلاح</strong> إلى استعادة السلامة الميكانيكية، وإعادة إغلاق الحواجز ضد فقد السوائل والإنتان، وإعادة تأسيس الجريان الدموي واللمفي — لكنه يضحّي بالبناء المثالي مقابل العودة إلى الوظيفة. أما <strong>التجدّد</strong> (الاستعادة التامة للبنية الأصلية) فممكن فقط في الجنين، أو الكائنات الدنيا، أو نسج مختارة مثل <strong>العظم والكبد</strong>.`
          }
        },
        {
          type: 'info-box', variant: 'success', hy: '★ القاعدة الأساس',
          html: {
            en: `Repair universally proceeds through <strong>three stages: inflammation → proliferation → maturation (including remodeling)</strong>. <strong>Acute wounds</strong> complete all three promptly. <strong>Chronic wounds stall in the inflammatory phase and fail to progress.</strong> All three phases can run simultaneously and overlap in their processes.`,
            ar: `يسير الإصلاح عالمياً عبر <strong>ثلاثة أطوار: التهاب → تكاثر → نضج (يشمل إعادة التشكّل)</strong>. و<strong>الجروح الحادة</strong> تُكمل الثلاثة بسرعة. أما <strong>الجروح المزمنة فتعلق في الطور الالتهابي وتفشل في التقدّم.</strong> ويمكن للأطوار الثلاثة أن تجري معاً وتتداخل في عملياتها.`
          }
        },
        {
          type: 'paragraph',
          html: {
            en: `Within a single large wound (e.g., a pressure sore), different regions sit in different phases at once: the <strong>eschar or fibrinous exudate</strong> reflects the inflammatory phase, the <strong>granulation tissue</strong> belongs to the proliferative phase, and the <strong>contracting/advancing edge</strong> represents the maturational phase.`,
            ar: `داخل جرح كبير واحد (مثل قرحة الضغط)، تكون مناطق مختلفة في أطوار مختلفة آنياً: <strong>الجَلَبة (eschar/الخشكريشة) أو النضحة الفيبرينية</strong> تعكس الطور الالتهابي، و<strong>النسيج الحبيبي</strong> ينتمي للطور التكاثري، و<strong>الحافة المتقلّصة/المتقدّمة</strong> تمثّل الطور النضجي.`
          }
        }
      ]
    },

    /* ===================== 2) أطوار الالتئام ===================== */
    {
      id: 'phases',
      title: { en: 'The Wound-Healing Phases', ar: 'أطوار التئام الجرح' },
      intro: { en: 'Source: Sabiston 22e, Ch.45 (Franco-Mesa, Torres, Branski & Phillips) — Wound-Healing Phases (Figs 45.1–45.3).', ar: 'المصدر: Sabiston ط22، فصل 45 (Franco-Mesa, Torres, Branski & Phillips) — أطوار الالتئام (أشكال 45.1–45.3).' },
      blocks: [
        {
          type: 'table', hy: '★★ الأطوار الأربعة والخلايا الغالبة',
          caption: { en: 'Phases, timing & dominant cells', ar: 'الأطوار والتوقيت والخلايا الغالبة' },
          headers: [ { en: 'Phase', ar: 'الطور' }, { en: 'Timing', ar: 'التوقيت' }, { en: 'Key events', ar: 'الأحداث الرئيسة' } ],
          rows: [
            [ { en: 'Inflammatory', ar: 'الالتهابي' }, { en: '1–3 days (neutrophils peak day 2, macrophages day 3)', ar: '1–3 أيام (العَدِلات ذروة يوم 2، البلاعم يوم 3)' }, { en: 'Hemostasis then inflammation: ↑vascular permeability, chemotaxis, cytokine/growth-factor secretion; stop bleeding, seal surface, clear necrosis/debris/bacteria', ar: 'إرقاء ثم التهاب: ↑النفوذية الوعائية، انجذاب كيميائي، إفراز سيتوكينات/عوامل نمو؛ إيقاف النزف، إغلاق السطح، تنظيف النخر/الحطام/الجراثيم' } ],
            [ { en: 'Proliferative', ar: 'التكاثري' }, { en: '~2 weeks (fibroblasts predominate; lymphocytes peak day 7)', ar: '~أسبوعان (الأرومات الليفية تسود؛ اللمفاويات ذروة يوم 7)' }, { en: 'Granulation tissue = capillary bed + fibroblasts + macrophages + loose collagen/fibronectin/hyaluronic acid; angiogenesis, fibroplasia, epithelialization', ar: 'نسيج حبيبي = سرير شعري + أرومات ليفية + بلاعم + كولاجين/فيبرونكتين/حمض هيالوروني رخو؛ تولّد أوعية، تكوّن ليفي، تبشّر' } ],
            [ { en: 'Maturational', ar: 'النضجي' }, { en: 'Actin from day 6, high ~15 days, gone by 4 wk (apoptosis)', ar: 'الأكتين من يوم 6، عالٍ ~15 يوماً، يزول بـ4 أسابيع (موت مبرمج)' }, { en: 'Wound contraction by centripetal pull; fibroblasts → myofibroblasts expressing α-smooth-muscle actin (stress fibers)', ar: 'تقلّص الجرح بشدّ مركزي؛ أرومات ليفية → أرومات عضلية ليفية تعبّر عن أكتين العضلات الملساء من نوع ألفا (α-SMA) ضمن ألياف الإجهاد' } ],
            [ { en: 'Remodeling', ar: 'إعادة التشكّل' }, { en: 'Strength rises 1–6 wk, plateaus up to 1 year', ar: 'القوة ترتفع 1–6 أسابيع، تستقرّ حتى سنة' }, { en: 'Fibroblasts & capillaries regress; cross-linking from ~day 21 → stronger but brittle scar; tensile strength only 30% of normal', ar: 'تتراجع الأرومات والشعريات؛ تشابك من ~يوم 21 → ندبة أقوى لكن قصِفة؛ المتانة 30% فقط من الطبيعي' } ]
          ]
        },
        {
          type: 'card', hy: '★★ تفاصيل الإرقاء: إنتغرينات الصفيحات وحبيباتها',
          title: { en: 'Hemostasis up close: platelet integrins & granules', ar: 'الإرقاء عن قرب: إنتغرينات الصفيحات وحبيباتها' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Platelets are activated when injury exposes subendothelial type IV and type V collagen; they then adhere through a panel of surface integrins — the key fibrinogen receptor <strong>GPIIb-IIIa (αIIbβ3)</strong> plus α2β1 (binds collagen), α6β1 (laminin), α5β1 (fibronectin), and αvβ3 (vitronectin). Stable adhesion also requires <strong>von Willebrand factor (vWF) and factor VIII</strong> bridging the platelet to the matrix.', ar: 'تُفعَّل الصفيحات حين تكشف الأذية كولاجين تحت البطانة من النوعين IV وV؛ ثم تلتصق عبر مجموعة من الإنتغرينات السطحية — مستقبل الفيبرينوجين الرئيس <strong>GPIIb-IIIa (αIIbβ3)</strong> إضافةً إلى α2β1 (يرتبط بالكولاجين)، وα6β1 (لامينين)، وα5β1 (فيبرونكتين)، وαvβ3 (فيترونكتين). ويتطلّب الالتصاق المستقرّ أيضاً <strong>عامل فون ويلبراند (vWF) والعامل VIII</strong> اللذين يجسران الصفيحة إلى المطرس.' },
              { en: 'Activated platelets degranulate two distinct stores. <strong>Alpha granules</strong> release the growth factors and adhesion proteins that launch repair: <strong>PDGF, TGF-β, IGF-1, fibronectin, fibrinogen, thrombospondin, and vWF</strong>. <strong>Dense bodies (dense granules)</strong> release small mediators, notably <strong>serotonin</strong>. Platelets also generate <strong>thromboxane A₂ and prostaglandin F2α</strong>, reinforcing vasoconstriction and further platelet aggregation.', ar: 'الصفيحات المُفعَّلة تُفرِغ مخزنين متمايزين. <strong>الحبيبات ألفا</strong> تطلق عوامل النمو وبروتينات الالتصاق التي تطلق الإصلاح: <strong>PDGF، TGF-β، IGF-1، الفيبرونكتين، الفيبرينوجين، الثرومبوسبوندين، وvWF</strong>. و<strong>الأجسام الكثيفة (الحبيبات الكثيفة)</strong> تطلق وسائط صغيرة، أبرزها <strong>السيروتونين</strong>. كما تولّد الصفيحات <strong>ثرومبوكسان A₂ وبروستاغلاندين F2α</strong>، فيعزّزان التضيّق الوعائي ومزيداً من تجمّع الصفيحات.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ تفاصيل التقلّص والأرومات العضلية الليفية',
          title: { en: 'Contraction & myofibroblasts', ar: 'التقلّص والأرومات العضلية الليفية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Contraction = centripetal movement of the full thickness of surrounding skin, reducing disorganized scar; driven by a complex, not-fully-understood interaction of ECM and fibroblasts.', ar: 'التقلّص = حركة مركزية للثخانة الكاملة للجلد المحيط، تقلّل الندبة غير المنتظمة؛ يقوده تفاعل معقّد غير مفهوم تماماً بين المطرس والأرومات الليفية.' },
              { en: 'Stimulated fibroblasts (myofibroblasts) develop cytoplasmic actin-myosin complexes; tension from attempted contraction further stimulates these structures.', ar: 'الأرومات المُنبّهة (العضلية الليفية) تكوّن معقّدات أكتين-ميوزين هيولية؛ والتوتّر من محاولة التقلّص يزيد تنبيه هذه البنى.' },
              { en: 'Inhibiting microtubules (colchicine) or microfilaments (cytochalasin D) → minimal gel contraction. Fibroblasts align along tension lines and round up when tension is removed.', ar: 'تثبيط الأنيبيبات (كولشيسين) أو الخييطات (سيتوكالازين D) → تقلّص هلامي أدنى. وتصطفّ الأرومات على خطوط التوتّر وتستدير عند إزالته.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'warning', hy: '★ ضعف التثبيت في الجلد الملتئم',
          html: {
            en: `An increase in breaking strength begins ~<strong>day 21</strong>, mostly from cross-linking — which also makes the scar more brittle and less elastic. The healed epidermal-dermal interface <strong>lacks rete pegs</strong> (the undulating epidermal projections into papillary dermis); losing this anchorage makes the neoepidermis fragile and prone to <strong>avulsion after minor trauma</strong>.`,
            ar: `تبدأ زيادة قوة الكسر نحو <strong>اليوم 21</strong>، معظمها من التشابك — الذي يجعل الندبة أيضاً أقصف وأقل مرونة. والوصل البَشَري-الأدمي الملتئم <strong>يفتقر إلى الوتدات الشبكية (rete pegs)</strong> (نتوءات البشرة المتموّجة داخل الأدمة الحليمية)؛ وفقد هذا التثبيت يجعل البشرة الجديدة هشّة وعرضة لـ<strong>القلع بعد رضّ بسيط</strong>.`
          }
        },
        {
          type: 'card', hy: '★ متّصل الالتئام (شكل 45.6) وأدوار MSC بكل طور (شكل 45.1)',
          title: { en: 'The healing continuum & MSC roles per phase', ar: 'متّصل الالتئام وأدوار الخلايا الجذعية الميزانشيمية بكل طور' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'The wound-healing continuum (Fig 45.6) can be read as an ordered eight-step cascade overlapping the three classic phases: (1) stop bleeding (hemostasis) → (2) chemotaxis → (3) epithelial migration → (4) proliferation → (5) maturation → (6) contraction → (7) scarring → (8) remodeling of the scar.', ar: 'يمكن قراءة متّصل التئام الجرح (شكل 45.6) كشلّال مرتّب من ثماني خطوات يتراكب مع الأطوار الثلاثة الكلاسيكية: (1) إيقاف النزف (إرقاء) → (2) انجذاب كيميائي → (3) هجرة ظهارية → (4) تكاثر → (5) نضج → (6) تقلّص → (7) تندّب → (8) إعادة تشكّل الندبة.' },
              { en: 'Mesenchymal stem cells (MSCs) contribute distinctly in each phase (Fig 45.1). <strong>Inflammation (1–3 days):</strong> regulate inflammation, suppress TNF, produce IL-10 and IL-4, and block T-cell proliferation. <strong>Proliferation (~2 weeks):</strong> produce VEGF, HGF and PDGF and recruit keratinocytes, dermal fibroblasts and host stem cells. <strong>Remodeling (up to 2 years):</strong> produce TGF-β3 and KGF, regulate collagen deposition, and balance MMPs/TIMP.', ar: 'الخلايا الجذعية الميزانشيمية (MSCs) تُسهم بشكل متمايز في كل طور (شكل 45.1). <strong>الالتهاب (1–3 أيام):</strong> تنظّم الالتهاب، تكبت TNF، تنتج IL-10 وIL-4، وتمنع تكاثر اللمفاويات T. <strong>التكاثر (~أسبوعان):</strong> تنتج VEGF وHGF وPDGF وتجنّد الخلايا القرنية والأرومات الأدمية وخلايا المضيف الجذعية. <strong>إعادة التشكّل (حتى سنتين):</strong> تنتج TGF-β3 وKGF، وتنظّم ترسّب الكولاجين، وتوازن MMPs/TIMP.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 3) المطرس خارج الخلوي ===================== */
    {
      id: 'ecm',
      title: { en: 'The Extracellular Matrix (ECM)', ar: 'المطرس خارج الخلوي (ECM)' },
      intro: { en: 'Source: Sabiston 22e, Ch.45 (Franco-Mesa, Torres, Branski & Phillips) — Extracellular Matrix (Fig 45.4).', ar: 'المصدر: Sabiston ط22، فصل 45 (Franco-Mesa, Torres, Branski & Phillips) — المطرس خارج الخلوي (شكل 45.4).' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Most healing steps occur in or interact directly with the ECM, which is both a scaffold stabilizing tissue structure and an active regulator of cell behavior. Its macromolecules are (1) <strong>glycosaminoglycans (GAGs)</strong> — polysaccharide chains usually linked to protein as <strong>proteoglycans</strong> — and (2) <strong>fibrous proteins</strong>: collagen, elastin, fibronectin, and laminin.`,
            ar: `تحدث معظم خطوات الالتئام في المطرس أو تتفاعل معه مباشرة، وهو سقالة تثبّت بنية النسيج ومنظّم فعّال لسلوك الخلايا في آن. وجزيئاته الكبيرة هي (1) <strong>غليكوزأمينوغليكان (GAGs)</strong> — سلاسل سكّرية مرتبطة عادةً ببروتين كـ<strong>بروتيوغليكان</strong> — و(2) <strong>بروتينات ليفية</strong>: كولاجين، إيلاستين، فيبرونكتين، ولامينين.`
          }
        },
        {
          type: 'card', hy: '★ GAGs والبروتيوغليكان',
          title: { en: 'GAGs & proteoglycans', ar: 'الـGAGs والبروتيوغليكان' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'GAGs = unbranched chains of repeating disaccharides (a sulfated amino sugar — N-acetylglucosamine or N-acetylgalactosamine — plus a uronic acid). The uronic-acid partner is itself one of two specific sugar acids: <strong>glucuronic acid or iduronic acid</strong> (naming the uronic component, not leaving it generic). Four types: hyaluronan, chondroitin/dermatan sulfate, heparan sulfate, keratan sulfate.', ar: 'الـGAGs = سلاسل غير متفرّعة من ثنائيات سكّر متكرّرة (سكّر أميني مكبرت — N-أسيتيل غلوكوزأمين أو N-أسيتيل غالاكتوزأمين — مع حمض يوروني). والجزء اليوروني نفسه هو أحد حمضين سكّريين محدّدين: <strong>حمض الغلوكورونيك (glucuronic) أو حمض الإيدورونيك (iduronic)</strong> (أي تسمية المكوّن اليوروني بدقّة لا تركه عاماً). أربعة أنواع: هيالورونان، كوندرويتين/ديرماتان سلفات، هيباران سلفات، كيراتان سلفات.' },
              { en: 'Highly negatively charged (sulfate/carboxyl) → attract osmotically active cations (Na⁺) → draw water in → porous hydrated gels giving the turgor that resists compression. GAGs are usually <10% of fibrous-protein weight.', ar: 'شديدة الشحنة السالبة (سلفات/كربوكسيل) → تجذب شوارد موجبة تناضحية (Na⁺) → تسحب الماء → هلامات مسامية مماهة تمنح الانتفاخ المقاوم للانضغاط. والـGAGs عادةً <10% من وزن البروتينات الليفية.' },
              { en: 'Proteoglycans = diverse glycoproteins; their core proteins + GAG chains provide hydrated space and form gels of varying pore size/charge density to regulate movement of cells and molecules.', ar: 'البروتيوغليكان = بروتينات سكّرية متنوّعة؛ بروتيناتها اللبّية + سلاسل GAG تمنح حيّزاً مماهاً وتشكّل هلامات متفاوتة المسام/كثافة الشحنة لتنظيم حركة الخلايا والجزيئات.' },
              { en: 'In connective tissue these proteoglycan molecules aggregate into a gel-like <strong>ground substance</strong>. Its heavy hydration is functionally double-edged: it lets the matrix <strong>resist compressive load</strong> AND, at the same time, stay porous enough to permit the <strong>rapid diffusion of nutrients, metabolites, and hormones between the blood and the tissue cells</strong>. Within this ground substance the two fibrous proteins divide the mechanical labor — <strong>collagen organizes and strengthens</strong> the matrix, while <strong>elastin lends it resilience</strong> (recoil).', ar: 'في النسيج الضامّ تتجمّع جزيئات البروتيوغليكان هذه في مادة أساسية هلامية القوام تُسمّى <strong>المادة الأرضية (ground substance)</strong>. وماهتها العالية ذات حدّين وظيفياً: فهي تتيح للمطرس <strong>مقاومة حِمل الانضغاط</strong>، وفي الوقت ذاته تبقى مساميةً بما يكفي للسماح بـ<strong>الانتشار السريع للمغذّيات والنواتج الاستقلابية والهرمونات بين الدم وخلايا النسيج</strong>. وداخل هذه المادة الأرضية يتقاسم البروتينان الليفيان العمل الميكانيكي — فـ<strong>الكولاجين ينظّم المطرس ويقوّيه</strong>، بينما <strong>الإيلاستين يمنحه المطاوعة/المرونة</strong> (الارتداد).' }
            ]}
          ]
        },
        {
          type: 'table', hy: '★★ الكولاجين — أنواع ومعطيات',
          caption: { en: 'Collagen facts', ar: 'حقائق الكولاجين' },
          headers: [ { en: 'Item', ar: 'البند' }, { en: 'Detail', ar: 'التفصيل' } ],
          rows: [
            [ { en: 'Share of body protein', ar: 'نسبة بروتين الجسم' }, { en: '25% of total protein mass in mammals; ≥20 collagen types', ar: '25% من كتلة البروتين الكلية في الثدييات؛ ≥20 نوع كولاجين' } ],
            [ { en: 'Main connective-tissue types', ar: 'أنواع النسيج الضام الرئيسة' }, { en: 'I, II, III, V, XI; type I is most common (principal in skin & bone)', ar: 'I، II، III، V، XI؛ النوع I الأشيع (الأساسي في الجلد والعظم)' } ],
            [ { en: 'Adult skin composition', ar: 'تركيب جلد البالغ' }, { en: '~80% type I, ~20% type III; newborns have relatively more type III', ar: '~80% نوع I، ~20% نوع III؛ والولدان لديهم نوع III أكثر نسبياً' } ],
            [ { en: 'Other groups', ar: 'مجموعات أخرى' }, { en: 'IX & XII fibril-associated; IV & VII network-forming (IV = basal lamina mesh)', ar: 'IX وXII مرتبطة بالليفات؛ IV وVII شبكية (IV = شبكة الصفيحة القاعدية)' } ],
            [ { en: 'Synthesis ↑', ar: 'تخليق ↑' }, { en: 'Vitamin C, TGF-β, IGF-1, IGF-2', ar: 'فيتامين C، TGF-β، IGF-1، IGF-2' } ],
            [ { en: 'Synthesis ↓', ar: 'تخليق ↓' }, { en: 'IFN (↓type I procollagen mRNA); glucocorticoids (↓procollagen gene transcription)', ar: 'IFN (↓mRNA بروكولاجين النوع I)؛ القشرانيات السكرية (↓نسخ مورّثة البروكولاجين)' } ],
            [ { en: 'Genetic disorders', ar: 'اضطرابات وراثية' }, { en: 'Osteogenesis imperfecta (proα1 deletion → fragile bone); Ehlers-Danlos (type III → fragile skin/vessels, hypermobile joints)', ar: 'تكوّن العظم الناقص (حذف proα1 → عظم هشّ)؛ Ehlers-Danlos (نوع III → جلد/أوعية هشّة، مفاصل مفرطة الحركة)' } ]
          ]
        },
        {
          type: 'card', hy: '★ الألياف المرنة والفيبرونكتين واللامينين',
          title: { en: 'Elastic fibers · fibronectin · laminin', ar: 'الألياف المرنة · الفيبرونكتين · اللامينين' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Elastic fibers:</strong> mostly elastin (very hydrophobic, ~750 aa) on a microfibril scaffold; give skin/vessels/lungs recoil. Elastin is made early in life, then stable with turnover near the lifespan; ages by progressive degradation (tortuous, frayed, porous). Elastin deficiency → arterial intimal hyperplasia; fibrillin mutation → Marfan syndrome (aortic rupture risk).', ar: '<strong>الألياف المرنة:</strong> أغلبها إيلاستين (شديد كره الماء، ~750 حمضاً أمينياً) على سقالة دقيقة الليفات؛ تمنح الجلد/الأوعية/الرئة الارتداد. يُصنع الإيلاستين باكراً في الحياة ثم يثبت بدوران قريب من العمر؛ ويشيخ بتفكّك تدريجي (متعرّج، مهترئ، مسامي). نقص الإيلاستين → فرط تنسّج بطانة الشريان؛ طفرة الفيبريلين → متلازمة Marfan (خطر تمزّق الأبهر).' },
              { en: '<strong>Fibronectin:</strong> soluble plasma form aids clotting, healing, phagocytosis; insoluble fibrillar form assembles on cell surfaces coupled to intracellular actin stress fibers (via integrins), generating tension.', ar: '<strong>الفيبرونكتين:</strong> الشكل البلازمي المنحلّ يعين الإرقاء والالتئام والبلعمة؛ والشكل الليفي غير المنحلّ يتجمّع على سطوح الخلايا مقترناً بألياف إجهاد أكتين داخلية (عبر الإنتغرينات) مولّداً توتّراً.' },
              { en: '<strong>Laminin/basal lamina:</strong> thin (40–120 nm) ECM mat; acts as molecular filter (kidney glomerulus), selective cell barrier (blocks fibroblasts but not macrophages/lymphocytes), migration scaffold, and key to regeneration where it survives. Laminins = three chains (α, β, γ); mice lacking laminin-γ1 die in embryogenesis.', ar: '<strong>اللامينين/الصفيحة القاعدية:</strong> حصيرة مطرس رقيقة (40–120 نانومتر)؛ تعمل مرشّحاً جزيئياً (كبيبة الكلية)، وحاجزاً خلوياً انتقائياً (تمنع الأرومات لا البلاعم/اللمفاويات)، وسقالة هجرة، ومفتاحاً للتجدّد حيث تبقى. واللامينينات = ثلاث سلاسل (α، β، γ)؛ والفئران الفاقدة للامينين-γ1 تموت في التخلّق.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'danger', hy: '★★ MMPs / TIMP والتحلّل البروتيني',
          html: {
            en: `Matrix turnover is tightly balanced. Cytokine-stimulated fibroblasts upregulate <strong>matrix metalloproteinases (MMPs)</strong>; collagenolytic <strong>MMP-1 is induced by IL-1 and downregulated by TGF-β</strong>. Plasminogen→plasmin and procollagenase→collagenase drive matrix degradation and cell migration. <strong>Protease inhibitors — tissue inhibitors of metalloproteinase (TIMP)</strong> — bind and block these enzymes. Proteolysis aids migration by clearing a path, exposing binding sites, enabling detachment, and releasing pro-migratory signals. TGF-β added to fibrin sealant reverses its inhibitory effect (improves migration, clears sealant, suppresses MMP-9 gelatinase, boosts ECM synthesis). The same matrix proteolysis is exploited in <strong>tumor metastasis</strong> (loss of integrin-mediated anchorage).`,
            ar: `دوران المطرس متوازن بدقّة. والأرومات المُنبّهة بالسيتوكينات تزيد <strong>معدنيات البروتياز للمطرس (MMPs)</strong>؛ و<strong>MMP-1 الحالّ للكولاجين يُحرَّض بـIL-1 ويُثبَّط بـTGF-β</strong>. وتحويل البلازمينوجين→بلازمين والبروكولاجيناز→كولاجيناز يقود تحلّل المطرس وهجرة الخلايا. و<strong>مثبّطات البروتياز — مثبّطات النسيج للمعدنيات (TIMP)</strong> — ترتبط بهذه الأنزيمات وتحجبها. ويعين التحلّل البروتيني الهجرة بفتح مسار، وكشف مواقع ارتباط، وتمكين الانفصال، وإطلاق إشارات محرّضة للهجرة. وإضافة TGF-β لصمغ الفيبرين تعكس تأثيره المثبّط (تحسّن الهجرة، تصفّي الصمغ، تكبت جيلاتيناز MMP-9، تعزّز تخليق المطرس). والتحلّل ذاته يُستغلّ في <strong>الانتقال الورمي</strong> (فقد التثبيت بالإنتغرينات).`
          }
        },
        {
          type: 'card', hy: '★ نضج مطرس الجرح والإنتغرينات',
          title: { en: 'Maturation of the wound matrix & integrin signaling', ar: 'نضج مطرس الجرح وإشارة الإنتغرينات' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'The wound matrix matures in a defined ORDER (Fig 45.4): the early <strong>provisional matrix</strong> — a migration scaffold of fibrin, fibrinogen, fibronectin, and vitronectin — is laid down first; GAGs and proteoglycans are synthesized next to support deposition/remodeling; and <strong>collagen</strong> (the dominant scar protein) accumulates last. Attachment proteins (fibrin, fibronectin) link the matrix to cells by binding cell-surface integrin receptors.', ar: 'ينضج مطرس الجرح بترتيب محدّد (شكل 45.4): يُوضَع أولاً <strong>المطرس المؤقّت</strong> — سقالة هجرة من فيبرين وفيبرينوجين وفيبرونكتين وفيترونكتين؛ ثم تُخلَّق الـGAGs والبروتيوغليكان لدعم الترسّب/إعادة التشكّل؛ وأخيراً يتراكم <strong>الكولاجين</strong> (بروتين الندبة الغالب). وبروتينات الالتصاق (فيبرين، فيبرونكتين) تربط المطرس بالخلايا عبر مستقبلات الإنتغرين السطحية.' },
              { en: 'Growth-factor stimulation of fibroblasts <strong>upregulates integrin receptors</strong>; ligand binding clusters integrins into <strong>focal adhesion sites</strong>. Integrin-mediated signaling is tuned by the extracellular divalent cations <strong>Mg²⁺, Mn²⁺, and Ca²⁺</strong> (probably by inducing conformational change in the integrins). This sets up the <strong>dynamic, reciprocal</strong> fibroblast↔ECM dialogue: matrix composition reshapes how cytokines act on the cell, and the cell in turn remodels the matrix.', ar: 'تنبيه الأرومات بعوامل النمو <strong>يرفع مستقبلات الإنتغرين</strong>؛ وارتباط اللجين يجمّع الإنتغرينات في <strong>مواقع التصاق بؤرية</strong>. وإشارة الإنتغرين تُضبَط بالشوارد ثنائية التكافؤ خارج الخلوية <strong>Mg²⁺ وMn²⁺ وCa²⁺</strong> (غالباً بإحداث تبدّل تشكّلي في الإنتغرين). وهذا يؤسّس حوار <strong>التبادلية الديناميكية (dynamic reciprocity)</strong> بين الأرومة والمطرس: تركيب المطرس يعيد تشكيل طريقة تأثير السيتوكينات في الخلية، والخلية بدورها تعيد تشكيل المطرس.' },
              { en: 'Fibrin sealant (a plasma derivative mimicking the final coagulation step) has ~<strong>10× the fibrin concentration of plasma</strong>, giving a more airtight/waterproof seal — but it can act as a mechanical barrier to early cell-mediated healing, which TGF-β supplementation reverses (↑tensile strength vs sutured wounds).', ar: 'صمغ الفيبرين (مشتقّ بلازمي يحاكي الخطوة الأخيرة للتخثّر) يحوي ~<strong>10 أضعاف تركيز فيبرين البلازما</strong>، فيعطي إغلاقاً أكثر إحكاماً للهواء وأكثر مقاومةً لتسرّب الماء — لكنه قد يعمل حاجزاً ميكانيكياً أمام الالتئام الخلوي الباكر، وهو ما تعكسه إضافة TGF-β (↑متانة الشدّ مقابل الجروح المخيطة).' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 4) الالتئام الشاذ ===================== */
    {
      id: 'abnormal',
      title: { en: 'Abnormal Wound Healing — Overview', ar: 'الالتئام الشاذ للجرح — نظرة عامة' },
      intro: { en: 'Source: Sabiston 22e, Ch.45 (Franco-Mesa, Torres, Branski & Phillips) — Abnormal Wound Healing (Box 45.1).', ar: 'المصدر: Sabiston ط22، فصل 45 (Franco-Mesa, Torres, Branski & Phillips) — الالتئام الشاذ (Box 45.1).' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Healing is shaped by intrinsic and extrinsic factors. The amount of tissue lost, the foreign material/bacterial load, and the duration of exposure to toxic factors all lengthen recovery. Intrinsic factors — age, chronic disease (atherosclerosis, cardiac or renal failure), medications, genetics, and wound location — also matter. When normal repair fails, it diverges into one of <strong>two pathways</strong>: (1) <strong>excessive scar</strong> = hypertrophic scar or keloid, or (2) a <strong>persistent stagnant inflammatory state</strong> = an ulcerative chronic wound.`,
            ar: `يتشكّل الالتئام بعوامل داخلية وخارجية. وكمية النسيج المفقود، وحمل المواد الغريبة/الجراثيم، ومدة التعرّض للعوامل السامّة، كلها تطيل التعافي. والعوامل الداخلية — العمر، المرض المزمن (تصلّب شرايين، فشل قلبي أو كلوي)، الأدوية، الوراثة، وموقع الجرح — مهمّة أيضاً. وحين يفشل الإصلاح الطبيعي يتفرّع إلى <strong>أحد مسارين</strong>: (1) <strong>ندبة مفرطة</strong> = ندبة ضخامية أو جُدرة، أو (2) <strong>حالة التهابية راكدة مستمرة</strong> = جرح مزمن متقرّح.`
          }
        },
        {
          type: 'list', style: 'fancy', hy: '★ Box 45.1 — عوامل تثبّط الالتئام',
          items: [
            { en: 'Hypoxia · Ischemia', ar: 'نقص الأكسجة · الإقفار' },
            { en: 'Diabetes', ar: 'السكري' },
            { en: 'Ionizing radiation', ar: 'الإشعاع المؤيّن' },
            { en: 'Aging', ar: 'الشيخوخة' },
            { en: 'Malnutrition — vitamin deficiencies (A, C) and mineral deficiencies (zinc, iron)', ar: 'سوء التغذية — عوز الفيتامينات (A، C) وعوز المعادن (الزنك، الحديد)' },
            { en: 'Exogenous drugs', ar: 'الأدوية الخارجية' },
            { en: 'Infection', ar: 'الإنتان' }
          ]
        }
      ]
    },

    /* ===================== 5) الندبات الضخامية والجُدرة ===================== */
    {
      id: 'scars',
      title: { en: 'Hypertrophic Scars & Keloids', ar: 'الندبات الضخامية والجُدرة (Keloids)' },
      intro: { en: 'Source: Sabiston 22e, Ch.45 (Franco-Mesa, Torres, Branski & Phillips) — Hypertrophic Scars and Keloids, prevention, treatments, novel therapies (Tables 45.1–45.2).', ar: 'المصدر: Sabiston ط22، فصل 45 (Franco-Mesa, Torres, Branski & Phillips) — الندبات الضخامية والجُدرة، الوقاية، العلاجات، العلاجات الحديثة (جداول 45.1–45.2).' },
      blocks: [
        {
          type: 'compare-grid', hy: '★★ ضخامية مقابل جُدرة',
          caption: { en: 'Hypertrophic scar vs keloid', ar: 'الندبة الضخامية مقابل الجُدرة' },
          cards: [
            { title: { en: 'Hypertrophic scar', ar: 'الندبة الضخامية' }, blocks: [
              { type: 'list', style: 'fancy', items: [
                { en: 'Raised but stays WITHIN the original wound borders', ar: 'مرتفعة لكنها تبقى ضمن حدود الجرح الأصلي' },
                { en: 'Typical sites (Table 45.1) = high-tension areas: back, chest, shoulders, elbows and other joints', ar: 'مواقع نموذجية (جدول 45.1) = مناطق عالية التوتّر: الظهر، الصدر، الكتفان، المرفقان والمفاصل الأخرى' },
                { en: 'Frequently regresses spontaneously (reversible)', ar: 'كثيراً تتراجع عفوياً (عكوسة)' },
                { en: 'Well-organized, wavy type III collagen', ar: 'كولاجين III منظّم متموّج' },
                { en: 'Islands of fibroblast aggregates, small vessels, collagen throughout dermis', ar: 'جزر من تجمّعات أرومات ليفية وأوعية صغيرة وكولاجين عبر الأدمة' },
                { en: 'Often preventable; regresses when tension/growth-factor stimuli removed', ar: 'غالباً يمكن منعها؛ تتراجع بإزالة محرّضات التوتّر/عوامل النمو' }
              ]}
            ]},
            { title: { en: 'Keloid', ar: 'الجُدرة' }, blocks: [
              { type: 'list', style: 'fancy', items: [
                { en: 'Grows BEYOND the original wound borders; rarely regresses', ar: 'تنمو خارج حدود الجرح الأصلي؛ نادراً تتراجع' },
                { en: 'Typical sites (Table 45.1): earlobes, shoulders, chest, back, cheeks, knees', ar: 'مواقع نموذجية (جدول 45.1): شحمتا الأذن، الكتفان، الصدر، الظهر، الخدّان، الركبتان' },
                { en: 'More prevalent in darkly pigmented skin (15–20% of African Americans, Asians, Hispanics); commoner in females', ar: 'أشيع في البشرة الداكنة (15–20% من الأفارقة الأمريكيين والآسيويين واللاتينيين)؛ وأكثر في الإناث' },
                { en: 'Disorganized type I AND type III collagen bundles; in BOTH lesions bundles are stretched & aligned in the plane of the epidermis (vs randomly arrayed, relaxed bundles in a normal scar)', ar: 'حزم كولاجين I وIII غير منظّمة؛ وفي الآفتين معاً تكون الحزم ممطوطة ومصطفّة في مستوى البشرة (مقابل حزم عشوائية مرتخية في الندبة الطبيعية)' },
                { en: 'Thick acellular node-like structures in deep dermis; ↑macrophages (Th2 pathway) secreting TGF constantly', ar: 'بنى عقدية لا خلوية ثخينة في الأدمة العميقة؛ ↑بلاعم (مسار Th2) تفرز TGF باستمرار' },
                { en: 'Genetically predisposed, switched on irreversibly by growth factors; no proven prevention', ar: 'استعداد وراثي، تُفعَّل لاعكوسياً بعوامل النمو؛ لا وقاية مثبتة' }
              ]}
            ]}
          ]
        },
        {
          type: 'card', hy: '★ مواقع وآلية الجُدرة',
          title: { en: 'Keloid sites, mediators & MMP profile', ar: 'مواقع الجُدرة ووسائطها ونمط MMP' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Common above the clavicles, trunk, upper limbs, face; rare on palms, soles, genitalia. Often hyperpigmented with life-limiting pruritus (many dermal mast cells). Frequently refractory to medical & surgical therapy.', ar: 'شائعة فوق الترقوتين، الجذع، الطرفين العلويين، الوجه؛ نادرة على الراحتين والأخمصين والتناسلية. وغالباً مفرطة التصبّغ مع حكّة منهكة (كثرة الخلايا البدينة الأدمية). وكثيراً عصيّة على العلاج الطبي والجراحي.' },
              { en: 'Inheritance can be autosomal dominant/recessive or X-linked; SNPs associated. Pathways: apoptosis, endocytosis, cytokine–receptor interaction, MAPK signaling, tenascin C, jun proto-oncogene, TGF-β, VEGF.', ar: 'الوراثة قد تكون جسمية سائدة/متنحّية أو مرتبطة بـX؛ مع تعدّد أشكال نوكليوتيدية مفردة. والمسارات: موت مبرمج، إدخال خلوي، تفاعل سيتوكين-مستقبل، إشارة MAPK، تيناسين C، جين jun، TGF-β، VEGF.' },
              { en: 'In keloids/hypertrophic scars: collagen synthesis ↑ while degradation ↓; MMP-1 (collagenase) & MMP-9 (early gelatinase) decreased, but MMP-2 (late-remodeling gelatinase) markedly elevated. Anti–TGF-β antibodies reduce fibrosis.', ar: 'في الجُدرة/الندبات الضخامية: تخليق الكولاجين ↑ بينما التحلّل ↓؛ MMP-1 (كولاجيناز) وMMP-9 (جيلاتيناز باكر) منخفضان، لكن MMP-2 (جيلاتيناز إعادة التشكّل المتأخّر) مرتفع بوضوح. وأضداد TGF-β تقلّل التليّف.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ الوقاية من الندبات',
          title: { en: 'Prevention of adverse scarring', ar: 'الوقاية من الندبات الضارّة' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Tension relief: scars perpendicular to muscle fibers / Langer lines stay flatter & narrower; parallel/high-tension sites (deltoid, sternum) scar worse. Wound edges reapproximate when perpendicular but gape when parallel.', ar: 'تخفيف التوتّر: الندبات العمودية على ألياف العضل/خطوط Langer تبقى أبسط وأضيق؛ والمواقع الموازية/عالية التوتّر (الدالية، القصّ) تتندّب أسوأ. وتتقارب حواف الجرح عمودياً وتتفاغر موازياً.' },
              { en: 'Pressure therapy: garments/bandages/adhesives 24–30 mmHg as soon as tolerated, worn 6–12 months → ↓cytokine response, ↓collagen, regulates dermal-fibroblast apoptosis via mechanoreceptors (may ↓vessel O₂ tension → ↓myofibroblasts).', ar: 'المعالجة الضاغطة: ملابس/ضمادات/لواصق 24–30 ملم زئبق حالما تُحتمل، تُلبس 6–12 شهراً → ↓استجابة السيتوكين، ↓كولاجين، تنظّم موت الأرومات الأدمية عبر مستقبلات ميكانيكية (قد ↓توتّر O₂ الوعائي → ↓أرومات عضلية ليفية).' },
              { en: 'Hydration & occlusion: scar tissue evaporates water faster (>1 year to recover); moisturizers & moisture-retentive dressings ↓thickness/itch. Silicone sheets/tape reduce evaporative loss, hydrate stratum corneum, passively stabilize & ↓edge tension. Sunscreen hydrates and blocks UV-driven pigmentation. Start early, right after initial healing.', ar: 'الترطيب والإطباق: نسيج الندبة يبخّر الماء أسرع (>سنة للتعافي)؛ والمرطّبات والضمادات الحاجزة للرطوبة ↓الثخانة/الحكّة. وصفائح/شرائط السيليكون تقلّل الفقد التبخّري وترطّب الطبقة المتقرّنة وتثبّت سلبياً و↓توتّر الحواف. والواقي الشمسي يرطّب ويحجب التصبّغ بالأشعة فوق البنفسجية. ابدأ باكراً فور الالتئام الأولي.' }
            ]}
          ]
        },
        {
          type: 'table', hy: '★★ علاجات الندبات الضخامية والجُدرة',
          caption: { en: 'Treatment categories (noninvasive · injectable · surgical)', ar: 'فئات العلاج (غير راضّ · حقن · جراحي)' },
          headers: [ { en: 'Category', ar: 'الفئة' }, { en: 'Options & evidence', ar: 'الخيارات والدليل' } ],
          rows: [
            [ { en: 'Noninvasive', ar: 'غير راضّ' }, { en: 'First-line silicone sheeting + pressure garments. Early linear hypertrophy at 6 wk–3 mo → pressure; after 6 mo → continue silicone. Imiquimod (immune-modulating cream) & verapamil studied but data conflicting.', ar: 'الخط الأول صفائح سيليكون + ملابس ضاغطة. الضخامة الخطية الباكرة 6 أسابيع–3 أشهر → ضغط؛ وبعد 6 أشهر → متابعة السيليكون. إيميكويمود (كريم معدّل مناعي) وفيراباميل دُرسا لكن البيانات متضاربة.' } ],
            [ { en: 'Injectable (first-line)', ar: 'حقن (الخط الأول)' }, { en: 'Intralesional corticosteroid = triamcinolone acetonide 10–40 mg/mL into papillary dermis every 2–4 wk until flat; the ONLY noninvasive option with guideline-grade evidence. Response 50–100%, recurrence up to 50%. Adverse: skin atrophy, hypopigmentation, telangiectasia, pain. Adjuncts: 5-FU (pyrimidine analogue → fibroblast apoptosis), bleomycin (proapoptotic/antiproliferative), verapamil.', ar: 'قشراني داخل الآفة = تريامسينولون أسيتونيد 10–40 ملغ/مل في الأدمة الحليمية كل 2–4 أسابيع حتى تستوي؛ الخيار غير الراضّ <strong>الوحيد</strong> بدليل بمستوى الإرشادات. الاستجابة 50–100%، النكس حتى 50%. الآثار: ضمور جلد، نقص تصبّغ، توسّع شعيرات، ألم. مساعدات: 5-FU (نظير بيريميدين → موت أرومات)، بليومايسين (محرّض موت/مضاد تكاثر)، فيراباميل.' } ],
            [ { en: 'Surgical', ar: 'جراحي' }, { en: 'Cryotherapy (best for small lesions, ~75% regression by 2nd session). Scar revision for persistent linear hypertrophy >1 yr (resection + undermining, subcut sutures, Z-plasty, taping/silicone). Contracture across a joint → Z-plasty/graft/flap (neck & axilla best with flaps). Large scars → serial excision/tissue expansion. Keloid excision alone recurs 50–100% → add immediate electron-beam/brachytherapy (cuts recurrence 50–95%; the Ogawa protocol of 15 Gy×2 d for high-risk regions such as the chest and 8 Gy×1 d for the earlobe drops recurrence to &lt;10%). Laser (pulsed-dye, fractional CO₂, Er:YAG) reserved for last.', ar: 'التبريد (الأفضل للآفات الصغيرة، ~75% تراجع بالجلسة الثانية). تصحيح الندبة للضخامة الخطية المستمرة >سنة (استئصال + تقويض، خياطة تحت الجلد، Z-plasty، لصق/سيليكون). والتقفّع عبر مفصل → Z-plasty/طعم/شريحة (الرقبة والإبط الأفضل بالشرائح). والندبات الكبيرة → استئصال متسلسل/توسيع نسيجي. واستئصال الجُدرة وحده ينكس 50–100% → أضف إشعاعاً إلكترونياً/قريباً فورياً (يخفض النكس 50–95%؛ بروتوكول Ogawa أي 15 Gy×يومين للمناطق عالية الخطورة كالصدر و8 Gy×يوم لشحمة الأذن يخفض النكس إلى أقل من 10%). والليزر (نبضي صبغي، CO₂ جزئي، Er:YAG) يُترك أخيراً.' } ]
          ]
        },
        {
          type: 'info-box', variant: 'success', hy: '★ علاجات حديثة',
          html: {
            en: `<strong>Novel therapies:</strong> Interferon (IFN-α/-γ) shrinks keloids but recurrence stays >50% (best as adjuvant). Botulinum toxin at the periphery limits muscle tension → outcomes comparable to corticosteroids. ACE inhibitors (captopril, enalapril) modulate collagen via renin-angiotensin (better for recent scars). Mitomycin (↓fibroblast proliferation — conflicting data). Bleomycin (0.1 mL with steroid after monotherapy failure; 70.8% complete resolution in one study); mechanistically it does more than trigger apoptosis — it <strong>inhibits DNA synthesis and blocks the cross-linking of collagen fibers through the lysyl-oxidase enzyme</strong>, directly curbing the dense collagen of the scar. MSC therapy (animal models only). Fat grafting (adipose-derived stem cells — very limited evidence). No single best therapy exists.`,
            ar: `<strong>علاجات حديثة:</strong> الإنترفيرون (IFN-α/-γ) يصغّر الجُدرة لكن النكس يبقى >50% (الأفضل كمساعد). وذيفان الوشيقية (توكسين البوتولينوم) محيطياً يحدّ توتّر العضل → نتائج تشبه القشرانيات. ومثبّطات ACE (كابتوبريل، إينالابريل) تعدّل الكولاجين عبر الرينين-أنجيوتنسين (أفضل للندبات الحديثة). والميتومايسين (↓تكاثر الأرومات — بيانات متضاربة). والبليومايسين (0.1 مل مع ستيرويد بعد فشل العلاج الوحيد؛ 70.8% زوال تام في دراسة)؛ وآليّاً لا يقتصر على تحريض الموت المبرمج — بل <strong>يثبّط تخليق الـDNA ويمنع تشابك ألياف الكولاجين عبر أنزيم lysyl-oxidase</strong>، فيكبح مباشرةً الكولاجين الكثيف في الندبة. وعلاج MSC (نماذج حيوانية فقط). وتطعيم الدهن (خلايا جذعية شحمية — دليل محدود جداً). ولا يوجد علاج أمثل وحيد.`
          }
        },
        {
          type: 'table', hy: '★★ جدول 45.2 — معدّلات الاستجابة والنكس للخيارات',
          caption: { en: 'Table 45.2 — response & recurrence rates by modality (keloids/hypertrophic scars)', ar: 'جدول 45.2 — معدّلات الاستجابة والنكس بحسب الطريقة (الجُدرة/الندبات الضخامية)' },
          headers: [ { en: 'Modality', ar: 'الطريقة' }, { en: 'Response %', ar: 'الاستجابة %' }, { en: 'Recurrence %', ar: 'النكس %' }, { en: 'Notes', ar: 'ملاحظات' } ],
          rows: [
            [ { en: 'Preventive silicone sheeting (post-surgery)', ar: 'صفائح سيليكون وقائية (بعد الجراحة)' }, { en: '0–75', ar: '0–75' }, { en: '25–36', ar: '25–36' }, { en: 'Tolerated by children; expensive; avoid on open wounds', ar: 'محتملة عند الأطفال؛ مكلفة؛ تُتجنّب على الجروح المفتوحة' } ],
            [ { en: 'Postsurgical intralesional corticosteroid (triamcinolone 10–40 mg/mL q6wk) — PREVENTION row', ar: 'قشراني داخل الآفة بعد الجراحة (تريامسينولون 10–40 ملغ/مل كل 6 أسابيع) — صفّ الوقاية' }, { en: 'NA', ar: 'غير متاح' }, { en: '0–100 (mean 50)', ar: '0–100 (وسطي 50)' }, { en: 'Acceptance & safety; may hypopigment, atrophy, telangiectasia', ar: 'قبول وأمان؛ قد ينقص التصبّغ، ضمور، توسّع شعيرات' } ],
            [ { en: 'Postsurgical topical imiquimod 5% cream (Aldara)', ar: 'إيميكويمود موضعي 5% بعد الجراحة (Aldara)' }, { en: 'NA', ar: 'غير متاح' }, { en: '28', ar: '28' }, { en: 'May hyperpigment/irritate (case study)', ar: 'قد يفرط التصبّغ/يهيّج (دراسة حالة)' } ],
            [ { en: 'Postsurgical 5-FU + triamcinolone + pulsed-dye laser (best outcomes)', ar: 'بعد الجراحة 5-FU + تريامسينولون + ليزر نبضي صبغي (أفضل النتائج)' }, { en: '70 @12 wk', ar: '70 عند 12 أسبوعاً' }, { en: 'NA', ar: 'غير متاح' }, { en: 'Effective; hyperpigmentation, ulceration', ar: 'فعّال؛ فرط تصبّغ، تقرّح' } ],
            [ { en: 'Post-surgical radiation therapy', ar: 'إشعاع بعد الجراحة' }, { en: '80–100', ar: '80–100' }, { en: '<10', ar: '<10' }, { en: 'First-line; local growth inhibition', ar: 'خط أول؛ تثبيط نموّ موضعي' } ],
            [ { en: 'Intralesional corticosteroid (triamcinolone 10–40 mg/mL q6wk)', ar: 'قشراني داخل الآفة (تريامسينولون 10–40 ملغ/مل كل 6 أسابيع)' }, { en: '50–100', ar: '50–100' }, { en: '9–50', ar: '9–50' }, { en: 'Inexpensive; multiple injections; atrophy, telangiectasia', ar: 'رخيص؛ حقن متعدّدة؛ ضمور، توسّع شعيرات' } ],
            [ { en: 'Silicone elastomer sheeting', ar: 'صفائح إيلاستومر سيليكون' }, { en: '50–100', ar: '50–100' }, { en: 'NA', ar: 'غير متاح' }, { en: 'Tolerated by children; poor study design', ar: 'محتملة عند الأطفال؛ تصميم دراسات ضعيف' } ],
            [ { en: 'Pressure dressing (24–30 mmHg, 6–12 mo)', ar: 'ضماد ضاغط (24–30 ملم زئبق، 6–12 شهراً)' }, { en: '90–100', ar: '90–100' }, { en: 'NA', ar: 'غير متاح' }, { en: 'Inexpensive; hard schedule; poor adherence', ar: 'رخيص؛ جدول صعب؛ التزام ضعيف' } ],
            [ { en: 'Cryotherapy', ar: 'التبريد' }, { en: '50–76', ar: '50–76' }, { en: 'NA', ar: 'غير متاح' }, { en: 'Small lesions; hypopigmentation, pain', ar: 'آفات صغيرة؛ نقص تصبّغ، ألم' } ],
            [ { en: 'Surgical excision alone', ar: 'استئصال جراحي وحده' }, { en: 'NA', ar: 'غير متاح' }, { en: '50–100', ar: '50–100' }, { en: 'Needs immediate post-op adjuvant to prevent regrowth', ar: 'يحتاج مساعداً فورياً بعد الجراحة لمنع النموّ' } ],
            [ { en: 'Cryotherapy + intralesional corticosteroid', ar: 'تبريد + قشراني داخل الآفة' }, { en: '84', ar: '84' }, { en: 'NA', ar: 'غير متاح' }, { en: 'Combines both benefits; may hypopigment', ar: 'يجمع الفائدتين؛ قد ينقص التصبّغ' } ],
            [ { en: 'Triple-keloid therapy (surgery + steroid + silicone)', ar: 'ثلاثي الجُدرة (جراحة + ستيرويد + سيليكون)' }, { en: '88 @13 mo', ar: '88 عند 13 شهراً' }, { en: '12.5 @13 mo', ar: '12.5 عند 13 شهراً' }, { en: 'Tedious, time-intensive, expensive', ar: 'مُضنٍ، يستهلك وقتاً، مكلف' } ],
            [ { en: 'Verapamil 2.5 mg/mL + excision + silicone', ar: 'فيراباميل 2.5 ملغ/مل + استئصال + سيليكون' }, { en: '54 @18 mo', ar: '54 عند 18 شهراً' }, { en: 'NA', ar: 'غير متاح' }, { en: 'Repeated injections; limited experience', ar: 'حقن متكرّرة؛ خبرة محدودة' } ],
            [ { en: '5-Fluorouracil 50 mg/mL (intralesional, 2–3×/wk)', ar: '5-فلورويوراسيل 50 ملغ/مل (داخل الآفة، 2–3×/أسبوع)' }, { en: '88', ar: '88' }, { en: '0', ar: '0' }, { en: 'Effective; hyperpigmentation, ulceration', ar: 'فعّال؛ فرط تصبّغ، تقرّح' } ],
            [ { en: 'Bleomycin tattooing 1.5 IU/mL', ar: 'وشم بليومايسين 1.5 وحدة/مل' }, { en: '88–92', ar: '88–92' }, { en: 'NA', ar: 'غير متاح' }, { en: 'May cause pulmonary fibrosis, cutaneous reactions', ar: 'قد يسبّب تليّفاً رئوياً وارتكاسات جلدية' } ],
            [ { en: 'Pulsed-dye laser (alone)', ar: 'ليزر نبضي صبغي (وحده)' }, { en: 'NA', ar: 'غير متاح' }, { en: 'NA', ar: 'غير متاح' }, { en: 'Needs specialist; expensive; variable/controversial results', ar: 'يحتاج اختصاصياً؛ مكلف؛ نتائج متغيّرة/مثيرة للجدل' } ],
            [ { en: 'Interferon-α2b 1.5 M IU (post-op, bid ×4 d)', ar: 'إنترفيرون-α2b 1.5 مليون وحدة (بعد الجراحة، مرتين/يوم ×4 أيام)' }, { en: '30–50', ar: '30–50' }, { en: '8–19', ar: '8–19' }, { en: 'Expensive; pruritus, pigment change, pain', ar: 'مكلف؛ حكّة، تبدّل تصبّغ، ألم' } ],
            [ { en: 'Radiation therapy alone', ar: 'إشعاع وحده' }, { en: '56 (mean)', ar: '56 (وسطي)' }, { en: 'NA', ar: 'غير متاح' }, { en: 'Local growth inhibition; may cause cancer, hyperpigmentation, paresthesias', ar: 'تثبيط نموّ موضعي؛ قد يسبّب سرطاناً، فرط تصبّغ، مذل' } ],
            [ { en: 'Onion-extract topical gels (Mederma)', ar: 'هلامات خلاصة البصل الموضعية (Mederma)' }, { en: 'NA', ar: 'غير متاح' }, { en: 'NA', ar: 'غير متاح' }, { en: 'Limited alone; better combined with silicone sheeting', ar: 'محدود وحده؛ أفضل مع صفائح السيليكون' } ]
          ]
        }
      ]
    },

    /* ===================== 6) الجروح المزمنة ===================== */
    {
      id: 'chronic',
      title: { en: 'Chronic Nonhealing Wounds', ar: 'الجروح المزمنة غير الملتئمة' },
      intro: { en: 'Source: Sabiston 22e, Ch.45 (Franco-Mesa, Torres, Branski & Phillips) — Chronic Nonhealing Wounds (Figs 45.6–45.8).', ar: 'المصدر: Sabiston ط22، فصل 45 (Franco-Mesa, Torres, Branski & Phillips) — الجروح المزمنة غير الملتئمة (أشكال 45.6–45.8).' },
      blocks: [
        {
          type: 'info-box', variant: 'warning', hy: '★ التعريف والوبائيات',
          html: {
            en: `<strong>Definition:</strong> a wound that fails to proceed through orderly, timely repair to anatomic & functional integrity over <strong>3 months</strong>. <strong>Worldwide prevalence ≈ 2.2/1000</strong> (chronic leg ulcers 1.51/1000). In the US per year: <strong>1.6 million diabetic foot ulcers</strong>, up to <strong>2 million venous-insufficiency leg ulcers</strong>, and <strong>2–3 million pressure ulcers</strong> (immobility). Numbers are rising with aging and atherosclerosis risk factors (diabetes, CVD, smoking). They reduce quality of life and cause psychological harm and social isolation.`,
            ar: `<strong>التعريف:</strong> جرح يفشل في المرور بإصلاح منتظم في وقته إلى سلامة تشريحية ووظيفية خلال <strong>3 أشهر</strong>. <strong>الانتشار العالمي ≈ 2.2/1000</strong> (قرحات الساق المزمنة 1.51/1000). وفي أمريكا سنوياً: <strong>1.6 مليون قرحة قدم سكرية</strong>، حتى <strong>2 مليون قرحة ساق من القصور الوريدي</strong>، و<strong>2–3 مليون قرحة ضغط</strong> (عدم الحركة). والأرقام ترتفع مع الشيخوخة وعوامل خطر التصلّب (سكري، قلبي وعائي، تدخين). وتقلّل جودة الحياة وتسبّب أذى نفسياً وعزلة اجتماعية.`
          }
        },
        {
          type: 'info-box', variant: 'info', hy: '★ المقام الوبائي «المُعرَّض للخطر»',
          html: {
            en: `A useful complementary US figure to memorize alongside the incidence numbers above is the very large <strong>at-risk denominator</strong>: roughly <strong>3–4 million people are AT RISK of developing diabetic ulcers</strong> (a susceptibility pool, not just established ulcers), while up to <strong>2 million develop chronic venous leg ulcers</strong> and <strong>2–3 million develop pressure ulcers</strong> each year. The headline distinction worth remembering is that the <strong>"3–4 million at-risk diabetic"</strong> denominator captures susceptibility, whereas the ~1.6 million DFU figure above captures established ulcers.`,
            ar: `رقم أمريكي مكمّل مفيد للحفظ إلى جانب أرقام الإصابة أعلاه هو المقام الكبير جداً <strong>«المُعرَّض للخطر»</strong>: نحو <strong>3–4 ملايين شخص مُعرَّضون لخطر الإصابة بقرحات سكرية</strong> (مجموعة قابلية للإصابة، لا قرحات متشكّلة فقط)، بينما حتى <strong>2 مليون يطوّرون قرحات ساق وريدية مزمنة</strong> و<strong>2–3 ملايين يطوّرون قرحات ضغطية</strong> سنوياً. والفارق الجدير بالحفظ أن المقام <strong>«3–4 ملايين مُعرَّض للسكري»</strong> يعكس القابلية للإصابة، بينما رقم ~1.6 مليون قرحة قدم سكرية أعلاه يعكس القرحات المتشكّلة.`
          }
        },
        {
          type: 'card', highlight: true, hy: '★★ إمراض الجرح المزمن',
          title: { en: 'Pathophysiology — the hostile wound environment', ar: 'الإمراض — البيئة العدائية للجرح' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Chronic wound fluid has higher IL-1, IL-6, and TNF-α than acute fluid; these fall as the wound heals. TNF-α is inversely related to key growth factors (EGF, PDGF).', ar: 'سائل الجرح المزمن أعلى في IL-1 وIL-6 وTNF-α من الحاد؛ وتنخفض مع التئام الجرح. وTNF-α عكسي مع عوامل النمو الرئيسة (EGF، PDGF).' },
              { en: 'Strong proinflammatory stimuli: bacterial colonization, necrotic tissue, foreign bodies, local hypoxia. Edema widens inter-capillary distance → less O₂ diffusion to cells.', ar: 'محرّضات التهابية قوية: استعمار جرثومي، نسيج نخري، أجسام غريبة، نقص أكسجة موضعي. والوذمة توسّع المسافة بين الشعريات → أكسجين أقل ينتشر للخلايا.' },
              { en: 'High bacterial counts → PMNs release reactive oxygen species (ROS) and proteases → highly pro-oxidant environment. Disturbed oxidant balance is the likely key to amplifying/persisting inflammation. ROS (superoxide, hydroxyl radicals, H₂O₂) activate transcription factors → more IL-1/IL-6/TNF-α and MMPs/serine proteases.', ar: 'أعداد جرثومية عالية → العَدِلات تطلق أنواع أكسجين فعّالة (ROS) وبروتيازات → بيئة شديدة الأكسدة. واختلال توازن الأكسدة هو المفتاح المرجّح لتضخيم/إدامة الالتهاب. والـROS (سوبر أكسيد، جذور هيدروكسيل، H₂O₂) تفعّل عوامل نسخ → مزيد من IL-1/IL-6/TNF-α وMMPs/بروتيازات سيرينية.' },
              { en: 'MMP excess: gelatinases (MMP-2, -9), collagenases (MMP-1, -8), stromelysins (MMP-3, -10, -11), MT1-MMP all upregulated in chronic venous ulcers; proinflammatory cytokines also ↓TIMP → relative MMP excess. α1-proteinase inhibitor, α2-macroglobulin, fibronectin, vitronectin, PDGF & VEGF are degraded/inactivated.', ar: 'فائض MMP: جيلاتينازات (MMP-2، -9)، كولاجينازات (MMP-1، -8)، ستروميلايزينات (MMP-3، -10، -11)، MT1-MMP كلها مرتفعة في القرحات الوريدية المزمنة؛ والسيتوكينات الالتهابية أيضاً ↓TIMP → فائض MMP نسبي. وتتحلّل/تُعطّل مثبّط البروتياز α1 وα2-ماكروغلوبولين والفيبرونكتين والفيترونكتين وPDGF وVEGF.' },
              { en: 'Other mechanisms: peripheral keratinocyte hyperproliferation inhibits fibroblast/keratinocyte migration; fibroblasts become senescent (altered shape, slow proliferation, unresponsive to growth factors); ↓CD4:CD8 ratio (important in diabetic ulcers); reduced FGF, EGF, TGF-β.', ar: 'آليات أخرى: فرط تكاثر الخلايا القرنية المحيطية يثبّط هجرة الأرومات/الخلايا القرنية؛ والأرومات تصبح هرمة (شكل متبدّل، تكاثر بطيء، لا تستجيب لعوامل النمو)؛ و↓نسبة CD4:CD8 (مهمّة في القرحات السكرية)؛ ونقص FGF وEGF وTGF-β.' },
              { en: 'Cellular drivers (Fig 45.7): recruited neutrophils & macrophages persist and adopt a pro-inflammatory secretory profile — macrophages skew toward the <strong>M1 phenotype over M2</strong>. These incoming cells are the main protease source, notably <strong>cathepsin G, urokinase-type plasminogen activator (uPA), and neutrophil elastase</strong> (on top of the MMP burden). Bacterial products (formyl-methionyl peptides, extracellular adherence proteins) further amplify the inflammatory loop.', ar: 'محرّكات خلوية (شكل 45.7): العَدِلات والبلاعم المجنَّدة تستمرّ وتتبنّى نمط إفراز التهابي — والبلاعم تنحاز نحو <strong>النمط M1 على M2</strong>. وهذه الخلايا الوافدة هي مصدر البروتيازات الرئيس، خصوصاً <strong>كاثيبسين G، ومفعّل البلازمينوجين نمط اليوروكيناز (uPA)، وإيلاستاز العَدِلات</strong> (فوق حمل الـMMP). ومنتجات الجراثيم (ببتيدات فورميل-ميثيونيل، بروتينات التصاق خارجية) تزيد تضخيم الحلقة الالتهابية.' },
              { en: 'Of the whole protease panel, Fig 45.7 singles out a specific cluster of matrix metalloproteinases as the <strong>most significant deleterious influences on a chronic wound: MMP-1, MMP-2, MMP-3, MMP-9, and MMP-13</strong>. Note this Fig 45.7 set foregrounds <strong>MMP-13</strong> and is not identical to the broader MMP list quoted from the venous-ulcer literature (gelatinases MMP-2/-9, collagenases MMP-1/-8, stromelysins MMP-3/-10/-11, MT1-MMP) — memorize the five-member Fig 45.7 cluster as the "worst offenders" for the board.', ar: 'من بين لوحة البروتيازات كاملة، يفرد شكل 45.7 عنقوداً محدّداً من معدنيات البروتياز بوصفه <strong>أشدّ المؤثّرات ضرراً على الجرح المزمن: MMP-1 وMMP-2 وMMP-3 وMMP-9 وMMP-13</strong>. ولاحظ أن مجموعة شكل 45.7 هذه تُبرز <strong>MMP-13</strong> وليست مطابقة للقائمة الأوسع المنقولة من أدبيات القرحة الوريدية (جيلاتينازات MMP-2/-9، كولاجينازات MMP-1/-8، ستروميلايزينات MMP-3/-10/-11، MT1-MMP) — احفظ عنقود شكل 45.7 الخماسي بوصفه «أسوأ المتسبّبين» للبورد.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'danger', hy: '★★ قرحة Marjolin',
          html: {
            en: `Chronically inflamed wounds can undergo <strong>malignant transformation</strong>. Squamous cell carcinoma arising in a chronic burn scar was first described by <strong>Jean Nicolas Marjolin</strong>; today any chronic wound that degenerates is a <strong>Marjolin ulcer</strong>. Chronic osteomyelitis, pressure sores, venous stasis ulcers, and hidradenitis can also transform. <strong>Biopsy any clinically atypical chronic wound.</strong> Wounds may first show <strong>pseudoepitheliomatous hyperplasia</strong> (premalignant) — that finding mandates further biopsies to exclude SCC, which may already exist elsewhere in the wound.`,
            ar: `الجروح المزمنة الالتهابية قد تتحوّل <strong>خبيثاً</strong>. والسرطانة شائكة الخلايا الناشئة في ندبة حرق مزمنة وصفها أولاً <strong>Jean Nicolas Marjolin</strong>؛ واليوم أي جرح مزمن يتنكّس هو <strong>قرحة Marjolin</strong>. والتهاب العظم والنقي المزمن وقرحات الضغط وقرحات الركودة الوريدية والتهاب الغدد العرقية القيحي قد تتحوّل أيضاً. <strong>خذ خزعة من أي جرح مزمن شاذ سريرياً.</strong> وقد يُظهر الجرح أولاً <strong>فرط تنسّج ظهاري كاذب (pseudoepitheliomatous hyperplasia)</strong> (سابق للخباثة) — وهذا يوجب خزعات إضافية لاستبعاد السرطانة الشائكة التي قد توجد أصلاً في مكان آخر من الجرح.`
          }
        }
      ]
    },

    /* ===================== 7) أسباب ضعف الالتئام ===================== */
    {
      id: 'causes',
      title: { en: 'Causes of Abnormal Wound Healing', ar: 'أسباب الالتئام الشاذ' },
      intro: { en: 'Source: Sabiston 22e, Ch.45 (Franco-Mesa, Torres, Branski & Phillips) — Causes of Abnormal Wound Healing (hypoxia, smoking, diabetes, radiation, aging, malnutrition, drugs; Table 45.3).', ar: 'المصدر: Sabiston ط22، فصل 45 (Franco-Mesa, Torres, Branski & Phillips) — أسباب الالتئام الشاذ (نقص أكسجة، تدخين، سكري، إشعاع، شيخوخة، سوء تغذية، أدوية؛ جدول 45.3).' },
      blocks: [
        {
          type: 'card', hy: '★★ نقص الأكسجة والتدخين',
          title: { en: 'Hypoxia, anemia & smoking', ar: 'نقص الأكسجة وفقر الدم والتدخين' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'O₂ is essential for collagen: glycolytic energy can start synthesis, but molecular O₂ is needed for post-translational hydroxylation of prolyl/lysyl residues (triple-helix formation & cross-linking). <strong>Mild hypoxia actually stimulates angiogenesis</strong>, yet fibril assembly still proceeds poorly when PO₂ <40 mmHg — so several O₂-dependent repair steps halt or slow in hypoxia.', ar: 'الأكسجين ضروري للكولاجين: طاقة التحلّل السكّري قد تبدأ التخليق، لكن الأكسجين الجزيئي لازم لهدركة البقايا البرولينية/اللايسينية بعد الترجمة (تكوين اللولب الثلاثي والتشابك). و<strong>نقص الأكسجة الخفيف يحفّز فعلاً تولّد الأوعية</strong>، ومع ذلك يتعثّر تجميع الليفات حين PO₂ <40 ملم زئبق — فتتوقّف أو تبطؤ عدة خطوات إصلاح معتمدة على الأكسجين.' },
              { en: 'Chronic wound PO₂ is only 5–20 mmHg vs 35–50 mmHg in healthy tissue; periphery may be optimal while center stays hypoxic. Most repair steps are O₂-dependent.', ar: 'PO₂ الجرح المزمن 5–20 ملم زئبق فقط مقابل 35–50 في النسيج السليم؛ وقد تكون الحافة مثلى بينما يبقى المركز ناقص الأكسجة. ومعظم خطوات الإصلاح تعتمد على الأكسجين.' },
              { en: 'Anemia delays healing beyond simple hypoperfusion: shock models show ↓WBC infiltration, angiogenesis, fibroblast & collagen production.', ar: 'فقر الدم يؤخّر الالتئام أبعد من مجرّد نقص التروية: نماذج الصدمة تُظهر ↓ارتشاح الكريات البيض، تولّد الأوعية، إنتاج الأرومات والكولاجين.' },
              { en: 'Smoking → peripheral vasoconstriction & 30–40% ↓wound blood flow; serum CO inhibits oxidative metabolism enzymes; nicotine inhibits platelet prostacyclin (→ adhesion, microvascular thrombosis, ischemia) and impairs endothelial/fibroblast function, NO synthase, VEGF, collagen, vitamin C. In animals, <strong>nicotine cessation for 14 days before flap surgery</strong> gave outcomes similar to controls, but most clinicians still advise <strong>complete smoking cessation 4–6 weeks before</strong> elective surgery.', ar: 'التدخين → تضيّق وعائي محيطي و↓جريان الجرح 30–40%؛ وCO المصلي يثبّط أنزيمات الاستقلاب التأكسدي؛ والنيكوتين يثبّط بروستاسيكلين الصفيحات (→ التصاق، خثار وعائي مجهري، إقفار) ويُضعف وظيفة البطانة/الأرومات، NO سنثاز، VEGF، الكولاجين، فيتامين C. وفي الحيوان، <strong>إيقاف النيكوتين 14 يوماً قبل جراحة الشريحة</strong> أعطى نتائج مشابهة للشواهد، لكن معظم السريريين ما زالوا ينصحون بـ<strong>إيقاف التدخين تماماً 4–6 أسابيع قبل</strong> الجراحة الانتقائية.' }
            ]}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ السكري وضعف الالتئام',
          title: { en: 'Diabetes mellitus', ar: 'الداء السكري' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Large-vessel occlusion + microangiopathy → ischemia & infection; sensory neuropathy → repeated unrelieved-pressure trauma. Thickened capillary basement membrane ↓perfusion; VEGF upregulation in response to hypoxia is impaired in diabetic cells.', ar: 'انسداد الأوعية الكبيرة + اعتلال الأوعية الدقيقة → إقفار وإنتان؛ والاعتلال العصبي الحسّي → رضّ متكرّر من ضغط غير مخفّف. وثخانة الغشاء القاعدي الشعري ↓التروية؛ ورفع VEGF استجابةً لنقص الأكسجة معطوب في الخلايا السكرية.' },
              { en: 'Impaired immunity: attenuated inflammatory response, impaired chemotaxis & bacterial killing, impaired lymphocyte/leukocyte function → susceptible to infection (which further strains the tenuous blood supply).', ar: 'مناعة معطوبة: استجابة التهابية مضعَّفة، انجذاب كيميائي وقتل جرثومي معطوبان، وظيفة لمفاوية/كرية بيضاء معطوبة → عرضة للإنتان (الذي يزيد الضغط على الإمداد الدموي الهشّ).' },
              { en: 'Collagen: ↑degradation, ↓deposition; brittle from glycosylation; glycation ↓fibroblast-matrix focal adhesions → ↓fibroblast migration. AGEs induce TNF-α/IL-1 and interfere with synthesis. High glucose alters keratinocyte morphology/differentiation. Growth factors degraded fast (insulin-degrading enzyme activity correlates with HbA1c).', ar: 'الكولاجين: ↑تحلّل، ↓ترسّب؛ قصِف من التسكّر (glycation)؛ والتسكّر ↓ارتباطات الأرومة-المطرس البؤرية → ↓هجرة الأرومات. ونواتج التسكّر المتقدّمة (AGEs) تحرّض TNF-α/IL-1 وتعيق التخليق. والغلوكوز المرتفع يبدّل شكل/تمايز الخلايا القرنية. وعوامل النمو تتحلّل سريعاً (نشاط أنزيم تحليل الإنسولين يرتبط بـHbA1c).' },
              { en: 'Phase-specific defects: the <strong>early</strong> healing phase is impaired by decreased chemotaxis, phagocytosis, bacterial killing and <strong>reduced heat-shock-protein expression</strong>; the <strong>late inflammatory</strong> phases are characterized by altered leukocyte infiltration and elevated wound-fluid IL-6.', ar: 'عيوب نوعية بحسب الطور: الطور <strong>الباكر</strong> يتعطّل بنقص الانجذاب الكيميائي والبلعمة وقتل الجراثيم و<strong>نقص تعبير بروتين الصدمة الحرارية</strong>؛ والأطوار <strong>الالتهابية المتأخّرة</strong> تتميّز بارتشاح كريات بيض متبدّل وارتفاع IL-6 في سائل الجرح.' },
              { en: 'Resident cells become senescent. ~15% of diabetics develop a DFU; DFUs precede >80% of diabetes-related lower-limb amputations. ↓IGF-1 & TGF-β; unstable HIF-1α dysregulates VEGF/angiogenesis. Epigenetic (microRNA) changes derange inflammation.', ar: 'الخلايا المقيمة تصبح هرمة. ~15% من السكريين يطوّرون قرحة قدم سكرية؛ وهذه تسبق >80% من بتر الطرف السفلي المرتبط بالسكري. و↓IGF-1 وTGF-β؛ وHIF-1α غير المستقرّ يُخلّ بـVEGF/تولّد الأوعية. وتغيّرات لاجينية (microRNA) تُخلّ بالالتهاب.' }
            ]}
          ]
        },
        {
          type: 'table', hy: '★ إشعاع · شيخوخة · سوء تغذية · أدوية',
          caption: { en: 'Other causes of impaired healing', ar: 'أسباب أخرى لضعف الالتئام' },
          headers: [ { en: 'Cause', ar: 'السبب' }, { en: 'Mechanism & key facts', ar: 'الآلية والحقائق الرئيسة' } ],
          rows: [
            [ { en: 'Ionizing radiation', ar: 'الإشعاع المؤيّن' }, { en: 'Hits rapidly dividing cells (G2–M); injures keratinocytes/fibroblasts → impaired epithelialization & granulation; endothelial injury → endarteritis, atrophy, fibrosis. Early: erythema, dry desquamation, hyperpigmentation, hair loss. Late: atrophy, dryness, telangiectasia, fibrosis, ulceration. ↓NO & ↓MMP-1 but ↑MMP-2/-12/-13; keratin shift from high-molecular keratins 1/10 to low-molecular keratins 5/14. A defining molecular signature of an irradiated NONHEALING ulcer is a broad <strong>fall in keratinocyte/fibroblast growth factors — TGF-α, TGF-β1, FGF-1, FGF-2, KGF, VEGF, and HGF</strong> — which strips the wound of its proliferative and angiogenic drive. HBO & autologous fat grafting can help (Table 45.3). Full phase-by-phase mediator profile is in Table 45.3 below.', ar: 'يصيب الخلايا سريعة الانقسام (G2–M)؛ يؤذي الخلايا القرنية/الأرومات → تبشّر وتحبّب معطوبان؛ وأذية بطانية → التهاب باطنة شريان، ضمور، تليّف. باكراً: حُمامى، تقشّر جاف، فرط تصبّغ، تساقط شعر. متأخّراً: ضمور، جفاف، توسّع شعيرات، تليّف، تقرّح. و↓NO و↓MMP-1 لكن ↑MMP-2/-12/-13؛ وتحوّل الكيراتين من الكيراتينات عالية الوزن 1/10 إلى منخفضة الوزن 5/14. والبصمة الجزيئية المميّزة للقرحة المُشعَّعة <strong>غير الملتئمة</strong> هي هبوط واسع في <strong>عوامل نمو الخلايا القرنية/الأرومات — TGF-α وTGF-β1 وFGF-1 وFGF-2 وKGF وVEGF وHGF</strong> — ما يجرّد الجرح من دافعه التكاثري والمولّد للأوعية. وقد يفيد HBO وتطعيم الدهن الذاتي (جدول 45.3). والملف الكامل للوسائط بحسب الطور في جدول 45.3 أدناه.' } ],
            [ { en: 'Aging', ar: 'الشيخوخة' }, { en: 'More dehiscence/delayed healing. Fewer Langerhans cells/melanocytes, flatter dermal-epidermal junction; keratinocyte turnover +50%; fewer fibroblasts/macrophages/mast cells, ↓vascularity, ↓collagen/GAGs. The aging-dermis collagen defect is explicitly <strong>two-fold: a QUANTITATIVE imbalance</strong> (collagen production no longer keeps pace with its degradation) <strong>plus a QUALITATIVE alteration</strong> of the collagen that remains — fewer of the tightly packed ropelike bundles and greater disorganization. Also ↓elasticity; immunosenescence; ↓sebum & vitamin D3. ↓FGF-2 & VEGF.', ar: 'تفزّر/تأخّر التئام أكثر. وخلايا Langerhans/ميلانينية أقل، وصل أدمي-بَشَري أبسط؛ ودوران الخلايا القرنية +50%؛ وأرومات/بلاعم/بدينات أقل، ↓أوعية، ↓كولاجين/GAGs. وخلل كولاجين الأدمة الهرمة <strong>مزدوج بوضوح: اختلال كمّي (quantitative)</strong> (إنتاج الكولاجين لم يعد يجاري تحلّله) <strong>إضافةً إلى تبدّل نوعي (qualitative)</strong> في الكولاجين المتبقّي — حُزَم حبليّة متراصّة أقل ودرجة لا تنظّم أكبر. كذلك ↓مرونة؛ شيخوخة مناعية؛ ↓زهم وفيتامين D3. و↓FGF-2 وVEGF.' } ],
            [ { en: 'Malnutrition', ar: 'سوء التغذية' }, { en: 'Protein catabolism delays healing/promotes dehiscence, esp. albumin <2.0 g/dL (reversible with protein). Vit C: delayed healing after ~3 mo deprivation (give 10 mg/day, ≤2000 mg/day). Vit A: needed for monocyte activation, fibronectin, TGF-β receptors; counteracts glucocorticoids. Vit K: prothrombin & factors VII/IX/X (antibiotics impede). Zinc: cofactor for RNA/DNA polymerase (deficiency rare — large burns, polytrauma, cirrhosis). Iron: cofactor proline→hydroxyproline (debated). An oral supplement of arginine, proline, vitamins A/C/E, zinc, and selenium (Mehl) significantly reduced chronic-wound surface area. Systemic > topical supplementation.', ar: 'تقويض البروتين يؤخّر الالتئام/يعزّز التفزّر، خاصة ألبومين <2.0 غ/دل (عكوس بالبروتين). فيتامين C: تأخّر التئام بعد ~3 أشهر حرمان (أعطِ 10 ملغ/يوم، ≤2000 ملغ/يوم). فيتامين A: لازم لتفعيل الوحيدات، الفيبرونكتين، مستقبلات TGF-β؛ يعاكس القشرانيات. فيتامين K: بروثرومبين وعوامل VII/IX/X (الصادّات تعيقه). الزنك: عامل مرافق لبوليميراز RNA/DNA (العوز نادر — حروق كبيرة، رضّ متعدّد، تشمّع). الحديد: عامل مرافق برولين→هيدروكسي برولين (مُختلَف عليه). ومكمّل فموي من أرجينين وبرولين وفيتامينات A/C/E وزنك وسيلينيوم (Mehl) قلّل مساحة الجرح المزمن بوضوح. والتدعيم الجهازي > الموضعي.' } ],
            [ { en: 'Drugs', ar: 'الأدوية' }, { en: 'Chemotherapy (doxorubicin, nitrogen mustard, cyclophosphamide, methotrexate, BCNU) ↓mesenchymal proliferation, platelets, inflammatory cells, growth factors — worst if preoperative. Tamoxifen ↓proliferation (dose-dependent, via ↓TGF-β). Glucocorticoids ↓fibroblast proliferation & collagen → less granulation (reversible by vitamin A; effect is time/dose related). High-dose NSAIDs may delay healing; therapeutic doses unlikely to.', ar: 'الكيماوي (دوكسوروبيسين، خردل النتروجين، سيكلوفوسفاميد، ميثوتركسات، BCNU) ↓تكاثر الميزانشيم، الصفيحات، الخلايا الالتهابية، عوامل النمو — أسوأ قبل الجراحة. والتاموكسيفين ↓التكاثر (متعلّق بالجرعة، عبر ↓TGF-β). والقشرانيات ↓تكاثر الأرومات والكولاجين → تحبّب أقل (عكوس بفيتامين A؛ الأثر متعلّق بالزمن/الجرعة). وجرعات NSAIDs العالية قد تؤخّر الالتئام؛ والجرعات العلاجية غالباً لا.' } ]
          ]
        },
        {
          type: 'table', hy: '★ جدول 45.3 — الوسائط المتبدّلة في الجرح المُشعَّع بحسب الطور',
          caption: { en: 'Table 45.3 — mediators altered in the irradiated wound, by healing phase', ar: 'جدول 45.3 — الوسائط المتبدّلة في الجرح المُشعَّع بحسب طور الالتئام' },
          headers: [ { en: 'Phase', ar: 'الطور' }, { en: 'Factors altered after radiation', ar: 'العوامل المتبدّلة بعد الإشعاع' } ],
          rows: [
            [ { en: 'Inflammation', ar: 'الالتهاب' }, { en: 'TGF-β, VEGF, IL-1, IL-8, TNF-α, and interferon (IFN) are the mediators perturbed in this phase.', ar: 'تتبدّل في هذا الطور الوسائط: TGF-β، VEGF، IL-1، IL-8، TNF-α، والإنترفيرون (IFN).' } ],
            [ { en: 'Proliferation', ar: 'التكاثر' }, { en: 'On top of the inflammatory mediators, the growth factors EGF, FGF, PDGF, and nitric oxide (NO) are involved.', ar: 'إضافةً إلى وسائط الالتهاب، تشترك عوامل النمو EGF وFGF وPDGF وأكسيد النتريك (NO).' } ],
            [ { en: 'Remodeling', ar: 'إعادة التشكّل' }, { en: 'The matrix metalloproteinases MMP-1, MMP-2, MMP-12, and MMP-13 and their inhibitor TIMP dominate this phase; net MMP-2/-12/-13 rise with reduced MMP-1 underlies the impaired remodeling of irradiated tissue.', ar: 'تسود هذا الطور معدنيات البروتياز MMP-1 وMMP-2 وMMP-12 وMMP-13 ومثبّطها TIMP؛ والارتفاع الصافي في MMP-2/-12/-13 مع انخفاض MMP-1 يفسّر اختلال إعادة تشكّل النسيج المُشعَّع.' } ]
          ]
        }
      ]
    },

    /* ===================== 8) الجراثيم والأغشية الحيوية ===================== */
    {
      id: 'micro',
      title: { en: 'Microbiology of Chronic Wounds', ar: 'جراثيم الجروح المزمنة' },
      intro: { en: 'Source: Sabiston 22e, Ch.45 (Franco-Mesa, Torres, Branski & Phillips) — Microbiology of Chronic Wounds.', ar: 'المصدر: Sabiston ط22، فصل 45 (Franco-Mesa, Torres, Branski & Phillips) — جراثيم الجروح المزمنة.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Intact epithelium normally blocks infection; chronic wounds arise in people with impaired healing (type 2 diabetes, obesity, aging) where infection finds opportunity. The <strong>International Wound Infection Institute</strong> defines wound infection as invasion and proliferation of microorganisms to a degree that provokes a local and/or systemic host response. Locally, microbes damage tissue and further deplete the already-low PO₂.`,
            ar: `الظهارة السليمة تمنع الإنتان عادةً؛ والجروح المزمنة تنشأ لدى مَن لديهم التئام معطوب (سكري نوع 2، بدانة، شيخوخة) حيث يجد الإنتان فرصته. و<strong>المعهد الدولي لإنتان الجروح (International Wound Infection Institute)</strong> يعرّف إنتان الجرح بأنه غزو وتكاثر الأحياء الدقيقة لدرجة تستثير استجابة مضيفية موضعية و/أو جهازية. وموضعياً تؤذي الجراثيم النسيج وتستنزف أكثر الـPO₂ المنخفض أصلاً.`
          }
        },
        {
          type: 'compare-grid', hy: '★ عوالق مقابل غشاء حيوي',
          caption: { en: 'Planktonic bacteria vs biofilm', ar: 'الجراثيم العالقة مقابل الغشاء الحيوي' },
          cards: [
            { title: { en: 'Planktonic', ar: 'عالقة (Planktonic)' }, blocks: [
              { type: 'list', style: 'fancy', items: [
                { en: 'Free-floating, unicellular organisms', ar: 'كائنات وحيدة الخلية حرّة الطفو' },
                { en: 'The classic single-bacterium image under the microscope', ar: 'الصورة الكلاسيكية للجرثومة المفردة تحت المجهر' }
              ]}
            ]},
            { title: { en: 'Biofilm', ar: 'غشاء حيوي (Biofilm)' }, blocks: [
              { type: 'list', style: 'fancy', items: [
                { en: 'Heterogeneous microbial colonies in an exopolysaccharide matrix that adheres to surfaces — bacteria exist predominantly this way', ar: 'مستعمرات ميكروبية متغايرة في مطرس عديد سكاريد خارجي يلتصق بالسطوح — والجراثيم توجد غالباً هكذا' },
                { en: 'Expanded 5-step life cycle (P. aeruginosa): reversible OR irreversible attachment → maturation phase 1 (cell clusters) → phase 2 (microcolonies) → dispersion (matrix degradation → spread & colonize new sites)', ar: 'دورة حياة موسّعة بخمس خطوات (الزنجارية): التصاق عكوس أو لاعكوس → نضج طور 1 (عناقيد خلوية) → طور 2 (مستعمرات دقيقة) → تشتّت (تحلّل المطرس → انتشار واستعمار مواقع جديدة)' }
              ]}
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'warning', hy: '★ ممرضات الجروح المزمنة',
          html: {
            en: `Skin bacteria come mainly from <strong>Acinetobacteria, Bacteroidetes, Firmicutes, Proteobacteria</strong>; anaerobes prefer intertriginous sites (groin, axillae, between digits). Chronic-wound infection is typically <strong>polymicrobial</strong> and shaped by the patient's condition and wound nature. Common pathogens: <strong>Staphylococcus aureus</strong>, coagulase-negative staphylococci, <strong>Streptococcus</strong> spp., <strong>Pseudomonas aeruginosa</strong>, and <strong>Enterococcus faecalis</strong>.`,
            ar: `جراثيم الجلد تأتي أساساً من <strong>Acinetobacteria وBacteroidetes وFirmicutes وProteobacteria</strong>؛ واللاهوائيات تفضّل المناطق المتثنّية (الإربة، الإبط، بين الأصابع). وإنتان الجرح المزمن عادةً <strong>متعدّد الجراثيم</strong> ويتشكّل بحالة المريض وطبيعة الجرح. والممرضات الشائعة: <strong>المكوّرة العنقودية الذهبية</strong>، عنقوديات سلبية الكوآغولاز، <strong>المكوّرة العقدية</strong>، <strong>الزائفة الزنجارية</strong>، و<strong>المكوّرة المعوية البرازية</strong>.`
          }
        }
      ]
    },

    /* ===================== 9) الضمادات ===================== */
    {
      id: 'dressings',
      title: { en: 'Wound Dressings', ar: 'ضمادات الجروح' },
      intro: { en: 'Source: Sabiston 22e, Ch.45 (Franco-Mesa, Torres, Branski & Phillips) — Treatment / Wound Dressings (Boxes 45.2; Tables 45.4–45.5).', ar: 'المصدر: Sabiston ط22، فصل 45 (Franco-Mesa, Torres, Branski & Phillips) — العلاج/الضمادات (Box 45.2؛ جداول 45.4–45.5).' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Chronic-wound management depends on <strong>etiology</strong>; therapies are slow, labor-intensive, and costly, with no guarantee of healing unless all local and systemic factors are corrected (global chronic-wound market ~$13 B in 2022, projected ~$21 B by 2030). Topical growth factors initially looked promising but almost universally failed — presumed degraded by wound-fluid proteases — proving that replacing one element is not enough; many factors must be synchronized ("dynamic reciprocity," Fig 45.9). Healing is best in a <strong>moist, clean, warm</strong> environment.`,
            ar: `يعتمد تدبير الجرح المزمن على <strong>السبب</strong>؛ والعلاجات بطيئة وكثيفة العمل ومكلفة، بلا ضمان للالتئام ما لم تُصحَّح كل العوامل الموضعية والجهازية (سوق الجروح المزمنة العالمي ~13 مليار$ في 2022، متوقّع ~21 مليار$ بحلول 2030). وعوامل النمو الموضعية بدت واعدة أولاً لكنها فشلت شبه عالمياً — يُرجّح تحلّلها ببروتيازات سائل الجرح — مثبتةً أن استبدال عنصر واحد لا يكفي؛ بل يجب مزامنة عوامل كثيرة («التبادلية الديناميكية»، شكل 45.9). والالتئام أفضل في بيئة <strong>رطبة نظيفة دافئة</strong>.`
          }
        },
        {
          type: 'card', hy: '★ الإطباق والامتصاص',
          title: { en: 'Two core concepts: occlusion & absorption', ar: 'مفهومان جوهريان: الإطباق والامتصاص' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Epithelialization under a moist occlusive dressing is TWICE that of a wound left to dry. Occlusion gives a mildly acidic pH and low O₂ tension → favors fibroblast proliferation and granulation.', ar: 'التبشّر تحت ضماد رطب ساتر ضِعف الجرح المتروك ليجفّ. والإطباق يمنح pH حمضياً خفيفاً وتوتّر O₂ منخفضاً → يفضّل تكاثر الأرومات والتحبّب.' },
              { en: 'But high-exudate or high-bacterial-count wounds need an ABSORPTIVE dressing that prevents skin maceration and reduces bacterial load. A pure occlusive dressing WITHOUT bactericidal properties allows bacterial overgrowth and worsens infection.', ar: 'لكن الجروح غزيرة النضح أو عالية العدّ الجرثومي تحتاج ضماداً <strong>ماصّاً</strong> يمنع تعطّن الجلد ويقلّل الحمل الجرثومي. والضماد الساتر المحض <strong>بلا</strong> خاصية مبيدة للجراثيم يسمح بفرط نموّها ويزيد الإنتان.' },
              { en: 'Box 45.2 — ideal dressing: creates moist environment, removes excess exudate, prevents desiccation, allows gas exchange, impermeable to microbes, thermally insulating, prevents particulate contamination, nontoxic to host cells, gives mechanical protection, nontraumatic, easy to use, cost-effective. No single dressing does all — match the dressing to the wound.', ar: 'Box 45.2 — الضماد المثالي: يخلق بيئة رطبة، يزيل النضح الزائد، يمنع الجفاف، يسمح بتبادل الغازات، كتيم للميكروبات، عازل حرارياً، يمنع التلوّث الجزيئي، غير سامّ لخلايا المضيف، يمنح حماية ميكانيكية، غير راضّ، سهل الاستعمال، اقتصادي. ولا ضماد واحد يحقّقها كلها — طابق الضماد مع الجرح.' }
            ]}
          ]
        },
        {
          type: 'table', hy: '★★ أصناف الضمادات الأربعة (جدول 45.4)',
          caption: { en: 'Four dressing classes', ar: 'الأصناف الأربعة للضمادات' },
          headers: [ { en: 'Class', ar: 'الصنف' }, { en: 'Composition / function', ar: 'التركيب/الوظيفة' }, { en: 'Examples & notes', ar: 'أمثلة وملاحظات' } ],
          rows: [
            [ { en: 'Nonadherent fabrics', ar: 'أقمشة غير لاصقة' }, { en: 'Fine-mesh gauze + supplement (occlusive / antibacterial); protection & moisture', ar: 'شاش ناعم النسج + إضافة (ساترة/مضادة للجراثيم)؛ حماية ورطوبة' }, { en: 'Adaptic, Mepitel, Telfa, Vaseline gauze, Xeroform, Xeroflo. Two grades: hydrophobic/MORE occlusive (Scarlet Red, Xeroform, Telfa, Vaseline gauze) vs LESS occlusive, prone to fluid drainage into outer layers (Xeroflo, Mepitel, Adaptic). Scarlet Red (impregnated with O-tolylazo-O-tolylazo-β-naphthol — the tolylazo unit appears twice in the full dye name — for graft donor sites). Xeroform: 3% bismuth tribromophenate, masks odor, active vs S. aureus & E. coli', ar: 'Adaptic، Mepitel، Telfa، شاش فازلين، Xeroform، Xeroflo. درجتان: كارهة للماء/أكثر سَتراً (Scarlet Red، Xeroform، Telfa، شاش فازلين) مقابل أقلّ سَتراً وعرضة لتسرّب السائل إلى الطبقات الخارجية (Xeroflo، Mepitel، Adaptic). وScarlet Red (مشرّب بـO-تولِيلآزو-O-تولِيلآزو-β-نفثول — ووحدة التولِيلآزو ترد مرّتين في الاسم الكامل للصبغة — لمواقع أخذ الطعم). وXeroform: 3% بزموت ثلاثي البروموفينات، يخفي الرائحة، فعّال ضد S. aureus وE. coli' } ],
            [ { en: 'Occlusive — films', ar: 'ساترة — أغشية' }, { en: 'Clear polyurethane membranes + acrylic adhesive; insulation, moisture, bacterial barrier', ar: 'أغشية بولي يوريتان شفافة + لاصق أكريليك؛ عزل، رطوبة، حاجز جرثومي' }, { en: 'Bioocclusive, Opsite, Tegaderm. Waterproof; permeable to O₂/CO₂/vapor; allow wound visualization; nonabsorptive (can leak); need intact peri-wound skin; removal may strip new epithelium', ar: 'Bioocclusive، Opsite، Tegaderm. كتيمة للماء؛ نفوذة للـO₂/CO₂/البخار؛ تتيح رؤية الجرح؛ غير ماصّة (قد ترشح)؛ تحتاج جلداً محيطياً سليماً؛ ونزعها قد يقشر البشرة الجديدة' } ],
            [ { en: 'Occlusive — hydrocolloids', ar: 'ساترة — غرويات مائية' }, { en: 'Gelatin/pectin/CMC matrix; absorbs exudate, swells, liquefies to moist gel; promotes angiogenesis & granulation', ar: 'مطرس جيلاتين/بكتين/CMC؛ يمتصّ النضح، ينتفخ، يتميّع لهلام رطب؛ يعزّز تولّد الأوعية والتحبّب' }, { en: 'Comfeel, Duoderm, Tegasorb. Wafers/paste/powder; more protection but bulkier, may limit function', ar: 'Comfeel، Duoderm، Tegasorb. رقائق/معجون/مسحوق؛ حماية أكثر لكن أضخم، قد تحدّ الوظيفة' } ],
            [ { en: 'Absorptive — gauze / foams', ar: 'ماصّة — شاش/رغوات' }, { en: 'Wide-mesh gauze (loses effect when saturated; can debride if in contact). Foams = hydrophobic polyurethane sheets', ar: 'شاش واسع النسج (يفقد فعاليته بالتشبّع؛ يمكنه التنضير بالتماس). والرغوات = صفائح بولي يوريتان كارهة للماء' }, { en: 'Allevyn, Lyofoam, Curafoam — comfortable, conform, nonadherent; but healing slower than under occlusives (wicks cytokines / ↓keratinocyte migration). Leg ulcers exude ~12 g/10 cm²/24 h', ar: 'Allevyn، Lyofoam، Curafoam — مريحة، تتشكّل، غير لاصقة؛ لكن الالتئام أبطأ من تحت الساترات (تسحب السيتوكينات/↓هجرة الخلايا القرنية). وقرحات الساق تنضح ~12 غ/10 سم²/24 سا' } ],
            [ { en: 'Alginates', ar: 'ألجينات' }, { en: 'Cellulose-like polysaccharide from calcium alginate (seaweed); highly absorbent → hydrophilic gel with exudate; hemostatic', ar: 'عديد سكاريد شبيه السللوز من ألجينات الكالسيوم (طحالب)؛ شديد الامتصاص → هلام محبّ للماء مع النضح؛ مرقئ' }, { en: 'Kaltostat, Sorbsan, Curasorb. Occlusive yet easily removed; ropes/ribbons/pads', ar: 'Kaltostat، Sorbsan، Curasorb. ساترة لكن سهلة النزع؛ حبال/أشرطة/وسائد' } ],
            [ { en: 'Hydrogels', ar: 'هلامات مائية' }, { en: 'Polyethylene-oxide/CMC polymer + 70–90% water; rehydrate dry wounds, little absorption, facilitate autolytic debridement; "smart" stimuli-responsive variants', ar: 'بوليمر أكسيد إيثيلين متعدّد/CMC + 70–90% ماء؛ يرطّب الجروح الجافة، امتصاص قليل، يسهّل التنضير الذاتي؛ وأنواع «ذكية» مستجيبة للمنبّهات' }, { en: 'Intrasite, Purilon, Tegagel. Soothing/cooling; gels/sheets/impregnated gauze. Drawback: exudate accumulation → microbial contamination. Respond to pH, ROS, glucose, temperature, light (Table 45.5)', ar: 'Intrasite، Purilon، Tegagel. مهدّئة/مبرّدة؛ هلامات/صفائح/شاش مشرّب. العيب: تراكم النضح → تلوّث ميكروبي. تستجيب للـpH وROS والغلوكوز والحرارة والضوء (جدول 45.5)' } ],
            [ { en: 'Biologic occlusive', ar: 'ساترة حيوية' }, { en: 'Allograft, xenograft, amnion, skin substitutes', ar: 'طعم مثلي، طعم غيري، سَلَى، بدائل جلد' }, { en: 'Allograft (between humans) & xenograft (e.g., pigskin) are TEMPORARY — rejected if left too long. Amnion (human placenta) is an effective biologic dressing. Originally for burns, now used for all etiologies', ar: 'الطعم المثلي (بين البشر) والغيري (مثل جلد الخنزير) <strong>مؤقّتان</strong> — يُرفَضان إن تُركا طويلاً. والسَّلَى (مشيمة بشرية) ضماد حيوي فعّال. كانت للحروق، والآن لكل الأسباب' } ],
            [ { en: 'Creams/ointments/solutions', ar: 'كريمات/مراهم/محاليل' }, { en: 'Antibacterials & enzymatics; use when infection signs OR culture >10⁵ organisms/g tissue', ar: 'مضادات جراثيم وأنزيمات؛ تُستخدم عند علامات الإنتان أو زرع >10⁵ عضوية/غ نسيج' }, { en: 'See dedicated table below', ar: 'انظر الجدول المخصّص أدناه' } ]
          ]
        },
        {
          type: 'table', hy: '★ مضادات الجراثيم والأنزيمات الموضعية',
          caption: { en: 'Topical antibacterials & enzymatic debriders', ar: 'مضادات الجراثيم والمنضّرات الأنزيمية الموضعية' },
          headers: [ { en: 'Agent', ar: 'العامل' }, { en: 'Spectrum / key note', ar: 'الطيف/الملاحظة' } ],
          rows: [
            [ { en: 'Acetic acid', ar: 'حمض الخل' }, { en: 'Gram-negative (Pseudomonas); impairs wound healing', ar: 'سلبيات الغرام (الزائفة)؛ يُضعف الالتئام' } ],
            [ { en: "Dakin's solution", ar: 'محلول داكين' }, { en: 'Broad spectrum; toxic to fibroblasts', ar: 'طيف واسع؛ سامّ للأرومات الليفية' } ],
            [ { en: 'Iodine-containing (Iodosorb/Betadine)', ar: 'حاوية يود (Iodosorb/Betadine)' }, { en: 'Broad antibacterial & antifungal; toxic to fibroblasts, impairs healing', ar: 'مضاد جراثيم وفطور واسع؛ سامّ للأرومات، يُضعف الالتئام' } ],
            [ { en: 'Silver nitrate', ar: 'نترات الفضة' }, { en: 'Broad; slows epithelialization, hyponatremia, stains black', ar: 'واسع؛ يبطّئ التبشّر، نقص صوديوم، يصبغ بالأسود' } ],
            [ { en: 'Mafenide acetate (Sulfamylon)', ar: 'أسيتات المافينيد (Sulfamylon)' }, { en: 'Broad; penetrates eschar, painful, inhibits reepithelialization, carbonic anhydrase inhibitor', ar: 'واسع؛ يخترق الجَلَبة، مؤلم، يثبّط إعادة التبشّر، مثبّط أنهيدراز الكربون' } ],
            [ { en: 'Silver sulfadiazine (Silvadene)', ar: 'سلفاديازين الفضة (Silvadene)' }, { en: 'Broad antibacterial/antifungal/antiviral; transient neutropenia; accelerates partial-thickness epithelialization; common for burns', ar: 'واسع مضاد جراثيم/فطور/فيروسات؛ قلة عَدِلات عابرة؛ يسرّع تبشّر الجزئي الثخانة؛ شائع للحروق' } ],
            [ { en: 'Acticoat', ar: 'Acticoat' }, { en: 'Silver-impregnated occlusive; antibacterial activity lasts 3 days', ar: 'ساتر مشرّب بالفضة؛ فعالية مضادة للجراثيم تدوم 3 أيام' } ],
            [ { en: 'Antibacterial ointments', ar: 'مراهم مضادة للجراثيم' }, { en: 'Bacitracin (Gram+), neomycin (Gram−), polymyxin B (Gram−); Polysporin/Neosporin/triple-abx. Neosporin ↑reepithelialization 25% vs no dressing', ar: 'باسيتراسين (موجب)، نيومايسين (سالب)، بوليميكسين B (سالب)؛ Polysporin/Neosporin/ثلاثي الصادّ. وNeosporin ↑إعادة التبشّر 25% مقابل بلا ضماد' } ],
            [ { en: 'Enzymatic debriders', ar: 'منضّرات أنزيمية' }, { en: 'Sutilains (B. subtilis — digests denatured collagen); collagenase/Santyl (C. histolyticum — digests denatured AND native collagen); papain (vegetable pepsin — needs sulfhydryl cofactor; urea doubles its action). Can be painful; may remove healthy granulation/epithelium', ar: 'سوتيلينات (B. subtilis — يهضم الكولاجين المتمسّخ)؛ كولاجيناز/Santyl (C. histolyticum — يهضم المتمسّخ والأصلي)؛ بابائين (ببسين نباتي — يحتاج عامل سلفهيدريل مرافق؛ واليوريا تضاعف فعله). قد تكون مؤلمة؛ وقد تزيل تحبّباً/بشرةً سليمة' } ]
          ]
        },
        {
          type: 'table', hy: '★ اختيار الضماد بحسب نوع الجرح (النظيف غير المُنتن)',
          caption: { en: 'Dressing options for noninfected clean wounds (by wound type)', ar: 'خيارات الضماد للجروح النظيفة غير المُنتنة (بحسب نوع الجرح)' },
          headers: [ { en: 'Wound type', ar: 'نوع الجرح' }, { en: 'Reasonable dressing options', ar: 'خيارات الضماد المعقولة' } ],
          rows: [
            [ { en: 'Closed incisional wound', ar: 'جرح شقّي مغلق' }, { en: 'A simple three-layer dressing (contact layer + absorptive layer + securing layer), a topical ointment, or an occlusive film/hydrocolloid.', ar: 'ضماد بسيط من ثلاث طبقات (طبقة تماس + طبقة ماصّة + طبقة تثبيت)، أو مرهم موضعي، أو غشاء/غروي مائي ساتر.' } ],
            [ { en: 'Partial-thickness wound or skin-graft donor site', ar: 'جرح جزئي الثخانة أو موضع أخذ طعم جلدي' }, { en: 'May be left without a dressing, or covered with impregnated (nonadherent) gauze, a cream, or an occlusive dressing.', ar: 'يمكن تركه دون ضماد، أو تغطيته بشاش مشرّب (غير لاصق)، أو كريم، أو ضماد ساتر.' } ],
            [ { en: 'Full-thickness wound / pressure sore', ar: 'جرح كامل الثخانة / قرحة ضغط' }, { en: 'Alginates and hydrogels are only rarely applicable here; more useful are Silvadene (silver sulfadiazine), wet-to-dry dressings, and negative-pressure wound therapy (VAC).', ar: 'الألجينات والهلامات المائية نادراً ما تنطبق هنا؛ والأنفع هو Silvadene (سلفاديازين الفضة)، والضمادات الرطبة-إلى-الجافة (wet-to-dry)، والعلاج بالضغط السلبي (VAC).' } ]
          ]
        }
      ]
    },

    /* ===================== 10) HBO · NPWT · بدائل الجلد ===================== */
    {
      id: 'adjuncts',
      title: { en: 'HBO · NPWT · Tissue Replacements', ar: 'الأكسجين عالي الضغط · NPWT · بدائل النسج' },
      intro: { en: 'Source: Sabiston 22e, Ch.45 (Franco-Mesa, Torres, Branski & Phillips) — Hyperbaric Oxygen, Negative-Pressure Therapy, Tissue Replacements (Figs 45.10–45.11; Table 45.6).', ar: 'المصدر: Sabiston ط22، فصل 45 (Franco-Mesa, Torres, Branski & Phillips) — الأكسجين عالي الضغط، العلاج بالضغط السلبي، بدائل النسج (أشكال 45.10–45.11؛ جدول 45.6).' },
      blocks: [
        {
          type: 'card', highlight: true, hy: '★★ الأكسجين عالي الضغط (HBO)',
          title: { en: 'Hyperbaric oxygen therapy (HBO)', ar: 'المعالجة بالأكسجين عالي الضغط (HBO)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Uses O₂ as a drug + the chamber as a delivery system to raise target PO₂. Revascularization is a prerequisite — evaluate vascular supply first. Indications include severe anemia, CO/cyanide poisoning, air/gas embolism, decompression sickness, flap/graft salvage, crush injury, <strong>traumatic brain injury, acute thermal burns</strong>, necrotizing fasciitis, refractory osteomyelitis, osteoradionecrosis, chronic/hypoxic/radiation wounds — with recent evidence extending to <strong>cancer, COVID-19, and chronic diabetic ulcers</strong>.', ar: 'يستخدم O₂ كدواء + الحجرة كنظام إيصال لرفع PO₂ الهدف. وإعادة التروية شرط مسبق — قيّم الإمداد الوعائي أولاً. والاستطبابات تشمل فقر الدم الشديد، تسمّم CO/السيانيد، صمّة هواء/غاز، داء الغطس، إنقاذ الشريحة/الطعم، رضّ السحق، <strong>الأذية الدماغية الرضّية، الحروق الحرارية الحادة</strong>، التهاب اللفافة الناخر، التهاب العظم العصيّ، النخر العظمي الإشعاعي، والجروح المزمنة/ناقصة الأكسجة/الإشعاعية — مع دليل حديث يمتدّ إلى <strong>السرطان وكوفيد-19 والقرحات السكرية المزمنة</strong>.' },
              { en: 'Monitoring = transcutaneous O₂ pressure (TcPO₂): room-air wound TcPO₂ <35 mmHg = hypoxic wound; in-chamber TcPO₂ ≥200 mmHg suggests likely benefit. Protocol: 100% O₂, 90–120 min/session, once daily, 5–6×/week, as an adjunct; expect improvement after 15–20 treatments. The pressure used for hypoxic wounds spans a wider window than the 1.9–2.5 atm cited for the mechanism — sessions are typically given anywhere from <strong>1.9 up to 3.0 atm</strong>, so 3.0 atm is the effective upper bound of the treatment protocol.', ar: 'المراقبة = ضغط O₂ عبر الجلد (TcPO₂): في هواء الغرفة TcPO₂ للجرح <35 ملم زئبق = جرح ناقص أكسجة؛ وداخل الحجرة TcPO₂ ≥200 ملم زئبق يرجّح الفائدة. البروتوكول: O₂ 100%، 90–120 دقيقة/جلسة، مرة يومياً، 5–6×/أسبوع، كعلاج مساعد؛ وتوقّع تحسّناً بعد 15–20 جلسة. ونافذة الضغط المستعملة للجروح ناقصة الأكسجة أوسع من قيمة 1.9–2.5 ضغط جوي المذكورة للآلية — إذ تُعطى الجلسات عادةً في أي مدى من <strong>1.9 حتى 3.0 ضغط جوي</strong>، فيكون 3.0 ضغط جوي هو الحدّ الأعلى الفعلي لبروتوكول المعالجة.' },
              { en: 'Mechanism: 100% O₂ at 1.9–2.5 atm raises tissue PO₂ up to 10× normal; high PaO₂ supplies metabolic needs even without hemoglobin; effect persists 2–4 h post-session → induces eNOS, stimulates angiogenesis & granulation, is bactericidal, ↓ROS & proinflammatory cytokines, ↑matrix synthesis. (Ischemia/PO₂ <30 mmHg is the most common cause of healing failure.)', ar: 'الآلية: O₂ 100% عند 1.9–2.5 ضغط جوي يرفع PO₂ النسيج حتى 10× الطبيعي؛ وPaO₂ المرتفع يغطّي الحاجات الاستقلابية حتى دون خضاب؛ والأثر يدوم 2–4 سا بعد الجلسة → يحرّض eNOS، يحفّز تولّد الأوعية والتحبّب، مبيد للجراثيم، ↓ROS والسيتوكينات الالتهابية، ↑تخليق المطرس. (والإقفار/PO₂ <30 ملم زئبق هو أشيع سبب لفشل الالتئام.)' },
              { en: 'Evidence: meta-analyses show HBO + standard care ↑DFU healing rate, ↓healing time, ↓major amputation (no change in minor amputation); helps venous ulcers, PAD, and rare ulcers (vasculitis, livedoid vasculopathy, calciphylaxis, pyoderma gangrenosum). Head-to-head, HBO achieved <strong>greater chronic-DFU improvement than low-intensity laser irradiation (LILI)</strong>. NOT primary therapy for uncomplicated diabetic/ischemic ulcers.', ar: 'الدليل: التحليلات الجامعة تُظهر HBO + الرعاية القياسية ↑معدّل التئام DFU، ↓زمن الالتئام، ↓البتر الكبير (دون تغيّر في البتر الصغير)؛ ويفيد القرحات الوريدية وداء الشرايين المحيطي والقرحات النادرة (التهاب الأوعية، اعتلال وعائي شبكي، التكلّس الدفاعي، تقيّح الجلد الغنغريني). وبالمقارنة المباشرة، حقّق HBO <strong>تحسّناً في DFU المزمنة أكبر من الليزر منخفض الشدّة (LILI)</strong>. وليس علاجاً أولياً للقرحات السكرية/الإقفارية غير المعقّدة.' },
              { en: 'In irradiated wounds, a Cochrane review found HBO improved outcomes after radiation to the <strong>head, neck, anus, and rectum</strong> and reduced <strong>osteoradionecrosis after tooth extraction</strong> (though based on small, underpowered studies). The European Consensus Conference on Hyperbaric Medicine indicates HBO for <strong>open fractures with crush injury, osteoradionecrosis of the mandible, soft-tissue radionecrosis (e.g., cystitis, proctitis), DFUs, and femoral-head necrosis</strong>.', ar: 'في الجروح الإشعاعية، وجدت مراجعة Cochrane أن HBO حسّن النتائج بعد الإشعاع على <strong>الرأس والعنق والشرج والمستقيم</strong> وقلّل <strong>النخر العظمي الإشعاعي بعد قلع الأسنان</strong> (وإن استند إلى دراسات صغيرة ضعيفة القوة). ومؤتمر الإجماع الأوروبي لطب الضغط العالي يستطبّ HBO لـ<strong>الكسور المفتوحة مع رضّ السحق، والنخر العظمي الإشعاعي للفكّ السفلي، والنخر الإشعاعي للنسيج الرخو (مثل التهاب المثانة والمستقيم)، وقرحات القدم السكرية، ونخر رأس الفخذ</strong>.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'danger', hy: '★ مضاعفات وموانع HBO',
          html: {
            en: `<strong>Complications</strong> stem from pressure and oxygen: middle-ear barotrauma (most common), pneumothorax (esp. tension — rare but life-threatening), CNS O₂ toxicity (grand-mal–like convulsions), pulmonary O₂ toxicity (tracheobronchitis → ARDS), ocular O₂ toxicity (transient myopia/hyperopia). Adverse effects rise above 2.0 ATA for ≥10 sessions; monitor glucose in DFU patients (hypoglycemia). <strong>Absolute contraindications:</strong> (1) uncontrolled pneumothorax, (2) current/recent bleomycin or doxorubicin (cardiopulmonary toxicity), (3) disulfiram (↑O₂-toxicity risk). <strong>Relative:</strong> obstructive lung disease, blebs/bullae, recent thoracic surgery, airway/sinus infection. Cost ~$15,000–40,000; CMS reimburses select acute (gas gangrene, acute peripheral ischemia, crush, necrotizing infection, soft-tissue radionecrosis) and chronic (graft preservation, failed-standard-care diabetic LE wounds, refractory osteomyelitis) indications.`,
            ar: `<strong>المضاعفات</strong> من الضغط والأكسجين: رضّ الأذن الوسطى الضغطي (الأشيع)، ريح صدرية (خاصة الضاغطة — نادرة لكن مهدّدة للحياة)، سُمّية أكسجين عصبية مركزية (اختلاجات شبيهة بالصرع الكبير)، سُمّية أكسجين رئوية (التهاب رغامى قصبات → ARDS)، سُمّية أكسجين عينية (قصر بصر ومدّ بصر عابران). وترتفع الآثار فوق 2.0 ATA لـ≥10 جلسات؛ راقب الغلوكوز في مرضى DFU (نقص سكر). <strong>الموانع المطلقة:</strong> (1) ريح صدرية غير مضبوطة، (2) بليومايسين/دوكسوروبيسين حالياً/حديثاً (سُمّية قلبية رئوية)، (3) ديسلفيرام (↑خطر سُمّية الأكسجين). <strong>النسبية:</strong> داء رئوي ساد، فقاعات/حويصلات، جراحة صدرية حديثة، إنتان طريق هوائي/جيوب. التكلفة ~15,000–40,000$؛ وCMS تعوّض استطبابات حادة مختارة (غنغرينة غازية، إقفار محيطي حاد، سحق، إنتان ناخر، نخر إشعاعي للنسيج الرخو) ومزمنة (حفظ الطعم، جروح الطرف السفلي السكرية الفاشلة على الرعاية القياسية، التهاب عظم عصيّ).`
          }
        },
        {
          type: 'card', highlight: true, hy: '★★ العلاج بالضغط السلبي (NPWT)',
          title: { en: 'Negative-pressure–assisted wound therapy (NPWT)', ar: 'العلاج بالجرح المُعان بالضغط السلبي (NPWT)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Applies uniform subatmospheric pressure + removes extracellular fluid → removes edema, ↑local blood flow, stimulates granulation. Usable on acute, subacute & chronic wounds; can replace surgery in very ill patients. Beats saline wet-to-moist dressings on wound-depth improvement, with faster healing & fewer complications.', ar: 'يطبّق ضغطاً موحّداً دون الجوّي + يزيل السائل خارج الخلوي → يزيل الوذمة، ↑الجريان الموضعي، يحفّز التحبّب. يُستخدم على الجروح الحادة وتحت الحادة والمزمنة؛ وقد يحلّ محلّ الجراحة في المرضى شديدي الاعتلال. ويتفوّق على الضمادات الملحية الرطبة في تحسّن عمق الجرح، مع التئام أسرع ومضاعفات أقل.' },
              { en: 'Mechanisms (Normandin): drainage of inflammatory fluid, environment stabilization, macrodeformation (3D reduction of surface area), microdeformation (cytoskeletal forces → gene transcription). Up to 5× ↑cutaneous blood flow; ↑capillary caliber & endothelial proliferation; shear forces + ion gradient → cellular proliferation/angiogenesis/granulation.', ar: 'الآليات (Normandin): تصريف السائل الالتهابي، تثبيت البيئة، تشوّه عياني (تقليص ثلاثي الأبعاد للمساحة)، تشوّه دقيق (قوى هيكل خلوي → نسخ جيني). وحتى 5× ↑الجريان الجلدي؛ ↑قطر الشعريات وتكاثر البطانة؛ وقوى القصّ + تدرّج الشوارد → تكاثر/تولّد أوعية/تحبّب خلوي.' },
              { en: 'Molecular effect in DFUs: ↓IL-1β, TNF-α, MMP-1, MMP-9 and ↑VEGF, TGF-β1, TIMP-1 vs advanced dressings → normalizes the wound environment. RCTs/meta-analyses show faster ulcer-size reduction, more granulation, higher complete-healing rates, fewer complications, shorter stays (also for stage III/IV pressure injuries).', ar: 'الأثر الجزيئي في DFU: ↓IL-1β وTNF-α وMMP-1 وMMP-9 و↑VEGF وTGF-β1 وTIMP-1 مقابل الضمادات المتقدّمة → يطبّع بيئة الجرح. والتجارب/التحليلات الجامعة تُظهر تقليصاً أسرع لحجم القرحة، تحبّباً أكثر، معدّلات التئام تام أعلى، مضاعفات أقل، إقامة أقصر (وكذلك لإصابات الضغط درجة III/IV).' },
              { en: 'RCT-proven clinical benefits also include ↓wound volume/size, accelerated wound-bed preparation, <strong>improved graft take, decreased drainage time</strong> for acute wounds, fewer complications, enhanced response to first-line treatment, <strong>increased patient survival</strong>, and decreased cost — with gains in diabetic, ischemic, and complex vascular/abdominal/gynecologic/oncologic wounds (with or without contamination).', ar: 'الفوائد السريرية المثبتة بالتجارب تشمل أيضاً ↓حجم/حجم الجرح، تحضير أسرع لقاع الجرح، <strong>تحسّن أخذ الطعم، ونقص زمن التصريف</strong> للجروح الحادة، مضاعفات أقل، استجابة أفضل للخط الأول، <strong>زيادة بقيا المريض</strong>، وخفض التكلفة — مع مكاسب في الجروح السكرية والإقفارية والوعائية/البطنية/النسائية/الورمية المعقّدة (بتلوّث أو دونه).' },
              { en: 'closed-incision NPWT (ciNPWT) on closed surgical incisions ↓surgical-site infections (no significant change in dehiscence/hematoma). Variants: NPWT with instillation (periodic sterile fluid — saline/Dakin — to remove thick exudate), portable VAC, single-use disposable devices, and cheaper noncommercial options (wall-suction gauze "GSUC", Redon drains, AquaVac) with comparable efficacy. Reports of ~78% ↓hospital stay & ~76% ↓cost (US wound-management burden >$10 billion/year), and efficacy now allows <strong>at-home NPWT for Medicare home-health patients</strong>.', ar: 'NPWT للشق المغلق (ciNPWT) على الشقوق الجراحية المغلقة ↓إنتانات موضع الجراحة (دون تغيّر مهمّ في التفزّر/الورم الدموي). والأنواع: NPWT بالتقطير (سائل عقيم دوري — ملحي/داكين — لإزالة النضح الثخين)، VAC محمول، أجهزة أحادية الاستخدام، وخيارات غير تجارية أرخص (شاش بشفط جداري «GSUC»، نَزّاحات Redon، AquaVac) بفعالية مقاربة. وتقارير ~78% ↓إقامة و~76% ↓تكلفة (عبء تدبير الجروح في أمريكا >10 مليار$/سنة)، وفعاليته تتيح الآن <strong>NPWT منزلياً لمرضى Medicare ذوي الرعاية المنزلية</strong>.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★★ بدائل النسج/الجلد (جدول 45.6)',
          title: { en: 'Tissue replacements & skin substitutes', ar: 'بدائل النسج/الجلد' },
          blocks: [
            { type: 'paragraph', html: {
              en: `Tissue engineering (NSF 1987) builds biologic substitutes to restore/maintain/improve function — skin made of cells, ECM, or both, driven by autograft limitations (donor-site morbidity, pain, scarring, limited sites). Venous, diabetic & pressure ulcers form <strong>90% of all chronic wounds</strong>. Substitutes act as protective dressings (limit colonization & fluid loss) AND stimulate healing (Fig 45.11). >70 products exist; classified by 5 features: <strong>cellularity, material, layering, replaced region, permanence</strong>. Acellular = immunologically inert, long shelf life; cellular = more demanding but preserved viable cells aid healing. <strong>Allograft</strong> = human-derived (placenta, amnion, foreskin, donated dermis); <strong>xenograft</strong> = animal (bovine, porcine, ovine, fish).`,
              ar: `هندسة النسج (NSF 1987) تبني بدائل حيوية لاستعادة/صون/تحسين الوظيفة — جلد من خلايا أو مطرس أو كليهما، مدفوعةً بحدود الطعم الذاتي (اعتلال موضع الأخذ، ألم، تندّب، مواقع محدودة). والقرحات الوريدية والسكرية والضغطية تشكّل <strong>90% من كل الجروح المزمنة</strong>. والبدائل تعمل ضماداً واقياً (تحدّ الاستعمار وفقد السوائل) <strong>و</strong>تحفّز الالتئام (شكل 45.11). ويوجد >70 منتجاً؛ تُصنَّف بخمس سمات: <strong>الخلوية، المادة، الطبقية، المنطقة المُستبدَلة، الديمومة</strong>. واللاخلوي = خامل مناعياً، عمر تخزين طويل؛ والخلوي = أكثر تطلّباً لكن خلاياه الحيّة المحفوظة تعين الالتئام. <strong>الطعم المثلي</strong> = بشري (مشيمة، سَلَى، قلفة، أدمة متبرّع بها)؛ <strong>الغيري</strong> = حيواني (بقري، خنزيري، خروفي، سمكي).` }
            },
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Epidermal</strong> (expanded patient keratinocytes; barrier only; fragile, contract, shear-sensitive; need a carrier). Table 45.6 lists the cellular epidermal examples as <strong>Epicel, Epidex, and MySkin</strong>: Epicel (cultured epidermal autograft, sheets), Epidex (keratinocyte-based epidermal equivalent), MySkin (sprayed solution).', ar: '<strong>بَشَري</strong> (خلايا قرنية مُوسَّعة من المريض؛ حاجز فقط؛ هشّ، يتقلّص، حسّاس للقصّ؛ يحتاج حاملاً). ويُدرج جدول 45.6 الأمثلة البَشَرية الخلوية على أنها <strong>Epicel وEpidex وMySkin</strong>: Epicel (طعم بَشَري مزروع ذاتي، صفائح)، Epidex (مكافئ بَشَري قائم على الخلايا القرنية)، MySkin (محلول رذاذي).' },
              { en: '<strong>Dermal</strong> (3D matrix scaffold, mostly acellular, high macroporosity for migration/revascularization): AlloDerm (acellular cadaveric dermis — breast reconstruction), Integra (bovine tendon + shark GAGs — covers joint capsule/bone/tendon), Kerecis (North-Atlantic cod fish — proteoglycans, collagen, elastin, omega-3), NovoSorb BTM (synthetic biodegradable polyurethane foam + nonbiodegradable sealing membrane; 2-stage: integrate vascularized neodermis over weeks, then remove membrane + STSG; NOT for infected/necrotic wounds needing debridement).', ar: '<strong>أدمي</strong> (سقالة مطرس ثلاثية الأبعاد، غالباً لاخلوي، مسامية عالية للهجرة/إعادة التوعية): AlloDerm (أدمة جثثية لاخلوية — ترميم الثدي)، Integra (وتر بقري + GAGs قرش — يغطّي محفظة المفصل/العظم/الوتر)، Kerecis (سمك القدّ شمال الأطلسي — بروتيوغليكان، كولاجين، إيلاستين، أوميغا-3)، NovoSorb BTM (رغوة بولي يوريتان صنعية قابلة للتحلّل + غشاء إغلاق غير متحلّل؛ مرحلتان: دمج أدمة جديدة موعّاة عبر أسابيع، ثم نزع الغشاء + طعم جزئي الثخانة؛ <strong>ليس</strong> للجروح المُنتنة/الناخرة المحتاجة للتنضير).' },
              { en: '<strong>Bilayer</strong> (most complex, best at inducing angiogenesis): Biobrane (acellular — silicone + nylon mesh + porcine collagen), StrataGraft (allogeneic cellularized — human fibroblasts in collagen gel; phase III in burns 2021; ↓required autografting), <strong>Apligraf</strong> (living, bilayered construct = neonatal [human] dermal fibroblasts on a collagen matrix; a TEMPORARY cover, in contrast to permanent substitutes), plus OrCel, TheraSkin, SkinTE. One sourcing nuance flagged by an asterisk in Table 45.6: <strong>Apligraf and OrCel are NOT purely human — they are both human AND animal derived</strong> (the human cells sit on an animal-collagen scaffold), so they count as dual-source products rather than allografts proper. The best substitute is determined by the specific wound & patient, not by head-to-head superiority.', ar: '<strong>مزدوج الطبقة</strong> (الأعقد، الأفضل في تحريض تولّد الأوعية): Biobrane (لاخلوي — سيليكون + شبكة نايلون + كولاجين خنزيري)، StrataGraft (خلوي مثلي — أرومات ليفية بشرية في هلام كولاجين؛ المرحلة III في الحروق 2021؛ ↓الحاجة للتطعيم الذاتي)، <strong>Apligraf</strong> (بناء حيّ مزدوج الطبقة = أرومات أدمية وليدية [بشرية] على مطرس كولاجين؛ غطاء <strong>مؤقّت</strong>، خلافاً للبدائل الدائمة)، إضافةً إلى OrCel وTheraSkin وSkinTE. ودقّة في المصدر يفردها جدول 45.6 بنجمة: <strong>Apligraf وOrCel ليسا بشريَّين محضَين — بل مشتقّان من البشر والحيوان معاً</strong> (الخلايا البشرية على سقالة كولاجين حيواني)، فيُعدّان منتجَين مزدوجَي المصدر لا طُعماً مثلياً خالصاً. والبديل الأمثل يحدّده الجرح والمريض النوعيان لا التفوّق المباشر.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'success', hy: '★ الطعم الجلدي جزئي الثخانة',
          html: {
            en: `<strong>Split-thickness skin grafting (STSG)</strong> — native epidermis + partial dermis harvested and transferred to a prepared bed — is strongly effective for acute burns and chronic nonhealing wounds. It covers the wound, excludes pathogens, and supplies ECM, keratinocytes/fibroblasts, and bioactive molecules ("dynamic reciprocity," Fig 45.9). When autograft is unavailable, biologic substitutes (cadaveric allograft, porcine/bovine xenograft) give temporary cover but lack durability (no host integration → rejection, rare disease transfer).`,
            ar: `<strong>الطعم الجلدي جزئي الثخانة (STSG)</strong> — بشرة أصلية + أدمة جزئية تُؤخذ وتُنقل إلى قاع محضّر — فعّال بقوة للحروق الحادة والجروح المزمنة غير الملتئمة. يغطّي الجرح، يستبعد الممرضات، ويوفّر المطرس والخلايا القرنية/الأرومات والجزيئات الفعّالة («التبادلية الديناميكية»، شكل 45.9). وعند غياب الطعم الذاتي، تمنح البدائل الحيوية (طعم جثثي مثلي، طعم خنزيري/بقري غيري) غطاءً مؤقّتاً لكنها تفتقر للديمومة (لا اندماج مع المضيف → رفض، نقل مرض نادر).`
          }
        }
      ]
    },

    /* ===================== 11) الجينات/الخلايا والطاقة ===================== */
    {
      id: 'energy',
      title: { en: 'Bioengineering: Gene/Stem Cell & Energy-Based Therapy', ar: 'الهندسة الحيوية: الجينات/الخلايا والعلاج بالطاقة' },
      intro: { en: 'Source: Sabiston 22e, Ch.45 (Franco-Mesa, Torres, Branski & Phillips) — Gene & Stem Cell Therapy; Electrical Therapy (ES, ultrasound, vibration; Table 45.7).', ar: 'المصدر: Sabiston ط22، فصل 45 (Franco-Mesa, Torres, Branski & Phillips) — العلاج الجيني والخلوي؛ العلاج الكهربائي (تحفيز، أمواج فوق صوتية، اهتزاز؛ جدول 45.7).' },
      blocks: [
        {
          type: 'card', hy: '★ الخلايا الجذعية والإكسوزومات',
          title: { en: 'Stem cells & exosomes', ar: 'الخلايا الجذعية والإكسوزومات' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Somatic cells gave only barrier function; single/bilayer keratinocyte-fibroblast constructs were cumbersome, for large wounds. MSCs are superior — differentiate into epidermal & dermal lineages and expand widely; enhance healing by direct differentiation + signaling. Meta-analysis: autologous bone/peripheral-blood/adipose MSCs improve microvascular regeneration in diabetic & PAD lower-limb wounds, especially when given intramuscularly.', ar: 'الخلايا الجسمية أعطت وظيفة حاجزية فقط؛ وبنى الخلايا القرنية-الأرومات أحادية/مزدوجة الطبقة كانت مرهقة، للجروح الكبيرة. والـMSCs أفضل — تتمايز لسلالات بَشَرية وأدمية وتتوسّع بكثرة؛ وتعزّز الالتئام بالتمايز المباشر + الإشارة. والتحليل الجامع: MSCs ذاتية من العظم/الدم المحيطي/الشحم تحسّن التجدّد الوعائي الدقيق في جروح الطرف السفلي السكرية وداء الشرايين، خاصة عضلياً.' },
              { en: 'MSCs are a source of exosomes (cell transport/communication; mostly from adipose, bone marrow, umbilical cord, placental MSCs) that regulate all healing phases: inflammatory → anti-inflammatory (↓TNF-α, NO, COX-2; modulate immune-cell microRNA via negative feedback); proliferative → ↑cell proliferation, ↓apoptosis, ↑growth factors (incl. angiogenic); remodeling → promote collagen/elastin formation & organization. Human data are scant (few clinical trials).', ar: 'الـMSCs مصدر للإكسوزومات (نقل/تواصل خلوي؛ غالباً من شحمية ونقي عظم وحبل سرّي ومشيمة) تنظّم كل أطوار الالتئام: الالتهابي → مضاد التهاب (↓TNF-α، NO، COX-2؛ تعدّل microRNA الخلايا المناعية بتغذية راجعة سالبة)؛ التكاثري → ↑تكاثر، ↓موت مبرمج، ↑عوامل نمو (منها المولّدة للأوعية)؛ إعادة التشكّل → تعزّز تكوين/تنظيم الكولاجين والإيلاستين. والبيانات البشرية شحيحة (تجارب سريرية قليلة).' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'success', hy: '★ العلاج الجيني',
          html: {
            en: `<strong>Gene therapy:</strong> zinc-finger nucleases, TALEN, and CRISPR enable gene editing. Genetically engineered somatic & mesenchymal cells correct gene mutations in chronic skin disorders; autologous stem cells are modified and transplanted to restore skin-layer function — applied in <strong>epidermolysis bullosa (EB)</strong> and recessive dystrophic EB (RDEB).`,
            ar: `<strong>العلاج الجيني:</strong> نوكلياز إصبع الزنك، وTALEN، وCRISPR تتيح التحرير الجيني. والخلايا الجسمية والميزانشيمية المهندَسة وراثياً تصحّح الطفرات في اضطرابات الجلد المزمنة؛ والخلايا الجذعية الذاتية تُعدَّل وتُزرع لاستعادة وظيفة طبقات الجلد — وطُبّق في <strong>انحلال البشرة الفقاعي (EB)</strong> والـEB ضموري الشكل المتنحّي (RDEB).`
          }
        },
        {
          type: 'table', hy: '★ العلاج بالطاقة (جدول 45.7)',
          caption: { en: 'Electrical stimulation · ultrasound · vibration', ar: 'التحفيز الكهربائي · الأمواج فوق الصوتية · الاهتزاز' },
          headers: [ { en: 'Modality', ar: 'الطريقة' }, { en: 'Mechanisms & evidence', ar: 'الآليات والدليل' } ],
          rows: [
            [ { en: 'Electrical stimulation (ES)', ar: 'التحفيز الكهربائي (ES)' }, { en: 'Wounds carry a DC electrical gradient. ES alters gene expression → chemokines/cytokines/collagen (via polyamines, PI3K/PTEN, KCNJ15/Kir4.2). Effects: ↑blood flow (sensory-nerve vasodilation), cell recruitment (neutrophils/macrophages/lymphocytes/fibroblasts), remodeling (fibroblast migration, collagen organization), antibacterial (negative pole), muscle stimulation. Direct or pulsatile (mono-/biphasic). Meta-analysis (20 RCTs, ~5 h/wk): moderate-certainty ↑pressure-ulcers healed; adverse = redness/discomfort. Trend → miniature self-powered nanogenerators (TENG/PENG).', ar: 'الجروح تحمل تدرّجاً كهربائياً مستمراً. وES يبدّل التعبير الجيني → كيموكينات/سيتوكينات/كولاجين (عبر بولي أمينات، PI3K/PTEN، KCNJ15/Kir4.2). الآثار: ↑جريان دموي (توسّع وعائي بالعصب الحسّي)، تجنيد خلايا (عَدِلات/بلاعم/لمفاويات/أرومات)، إعادة تشكّل (هجرة أرومات، تنظيم كولاجين)، مضاد جراثيم (القطب السالب)، تحفيز عضلي. مستمر أو نابض (أحادي/ثنائي الطور). تحليل جامع (20 تجربة، ~5 سا/أسبوع): يقين متوسّط ↑شفاء قرحات الضغط؛ والآثار = احمرار/انزعاج. والاتجاه → مولّدات نانوية ذاتية الطاقة مصغّرة (TENG/PENG).' } ],
            [ { en: 'Ultrasound', ar: 'الأمواج فوق الصوتية' }, { en: 'Microstreaming & cavitation (protects healthy tissue, degrades nonviable); alters membranes & signaling → ↑macrophage activity & collagen. Low (30–40 kHz) & high (1–3 MHz) frequency raise surface temp 39–41°C → vasodilation; 5–10 min after a coupling fluid. High-intensity contact US ↓nonhealed DFUs & ↑area reduction. Ultrasound debridement disrupts biofilm via gas bubbles (50 nm–10 µm; nanobubbles at low gas). Targeted microbubble destruction + antibiotics (e.g., vancomycin) significantly ↓biofilm bacteria.', ar: 'تيّار دقيق وتكهّف (يحمي السليم، يحلّل غير الحيّ)؛ يبدّل الأغشية والإشارة → ↑نشاط البلاعم والكولاجين. تردّد منخفض (30–40 كيلوهرتز) وعالٍ (1–3 ميغاهرتز) يرفع حرارة السطح 39–41°م → توسّع وعائي؛ 5–10 دقائق بعد وسط سائل. والـUS التماسي عالي الشدّة ↓DFU غير الملتئمة و↑تقليص المساحة. والتنضير بالأمواج يفكّك الغشاء الحيوي بفقاعات غاز (50 نانومتر–10 ميكرومتر؛ نانوفقاعات عند الغاز المنخفض). وتدمير الفقاعات الدقيقة الموجّه + الصادّات (مثل فانكومايسين) ↓جراثيم الغشاء الحيوي بوضوح.' } ],
            [ { en: 'Vibration therapy (VT)', ar: 'العلاج بالاهتزاز (VT)' }, { en: 'Neuromuscular response to vibration. Low-intensity vibration (LIV) is the common setting; sessions 20–30 min, once daily, 5–7×/wk. Mouse LIV 45 Hz: ↓neutrophils & TNF-α (day 7), ↑collagen & wound closure (day 14); 45 Hz/peak 0.3 → ↑angiogenesis/reepithelialization/granulation. Local VT alters plantar-skin blood flow. DFU study (47 Hz, 15 min/day, 12 wk after standard care): faster healing (25 vs 33 days). Promising but small samples — not yet standard.', ar: 'استجابة عصبية عضلية للاهتزاز. والاهتزاز منخفض الشدّة (LIV) هو الإعداد الشائع؛ جلسات 20–30 دقيقة، مرة يومياً، 5–7×/أسبوع. وفي الفأر LIV 45 هرتز: ↓عَدِلات وTNF-α (يوم 7)، ↑كولاجين وإغلاق الجرح (يوم 14)؛ و45 هرتز/ذروة 0.3 → ↑تولّد أوعية/إعادة تبشّر/تحبّب. والـVT الموضعي يبدّل جريان الجلد الأخمصي. ودراسة DFU (47 هرتز، 15 دقيقة/يوم، 12 أسبوعاً بعد الرعاية القياسية): التئام أسرع (25 مقابل 33 يوماً). واعد لكن بعيّنات صغيرة — ليس قياسياً بعد.' } ]
          ]
        }
      ]
    },

    /* ===================== 12) القرحات: ضغطية · وريدية · إقفارية ===================== */
    {
      id: 'ulcers',
      title: { en: 'Special Considerations: Pressure, Venous & Ischemic Ulcers', ar: 'اعتبارات خاصة: القرحات الضغطية والوريدية والإقفارية' },
      intro: { en: 'Source: Sabiston 22e, Ch.45 (Franco-Mesa, Torres, Branski & Phillips) — Special Considerations in Ulcer Management.', ar: 'المصدر: Sabiston ط22، فصل 45 (Franco-Mesa, Torres, Branski & Phillips) — اعتبارات خاصة في تدبير القرحات.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Chronic wounds fail the normal repair sequence, prolonging healing and impeding restored anatomy/function. The three commonest types are <strong>pressure, venous, and ischemic (arterial) ulcers</strong>. The universal cornerstone is <strong>identifying and addressing the triggering factor</strong>, plus local wound care, nutrition optimization, and environmental precautions.`,
            ar: `الجروح المزمنة تفشل في تسلسل الإصلاح الطبيعي، فتطيل الالتئام وتعيق استعادة التشريح/الوظيفة. والأنواع الثلاثة الأشيع هي <strong>القرحات الضغطية والوريدية والإقفارية (الشريانية)</strong>. وحجر الأساس العام هو <strong>تحديد العامل المحرّض ومعالجته</strong>، مع العناية الموضعية بالجرح، وتحسين التغذية، والاحتياطات البيئية.`
          }
        },
        {
          type: 'card', highlight: true, hy: '★★ القرحات الضغطية',
          title: { en: 'Pressure ulcers', ar: 'القرحات الضغطية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'From prolonged pressure over bony prominences (sacrum, ischium, heels); common in the elderly and the immobile. Sustained weight-bearing raises tissue pressure above capillary perfusion pressure (32 mmHg) → restricts O₂ delivery.', ar: 'من ضغط مطوّل فوق النتوءات العظمية (العجز، الإسك، الكعبان)؛ شائعة في المسنّين وغير المتحرّكين. والتحميل المستمرّ يرفع ضغط النسيج فوق ضغط التروية الشعرية (32 ملم زئبق) → يقيّد إيصال الأكسجين.' },
              { en: 'Worsened by shear, friction, moisture, malnutrition, and impaired blood supply. Prevention is paramount: identify at-risk patients and start contact/pressure precautions (e.g., turning schedule).', ar: 'تتفاقم بالقصّ والاحتكاك والرطوبة وسوء التغذية وضعف الإمداد الدموي. والوقاية الأهمّ: حدّد المعرّضين وابدأ احتياطات التماس/الضغط (مثل جدول التقليب).' },
              { en: 'Treatment: reduce modifiable factors — adequate protein (malnutrition), reduce immobility (treat underlying condition + physical therapy), correct hypoperfusion. Once all are addressed, persistent lesions may need local/regional fasciocutaneous or musculocutaneous flap closure.', ar: 'العلاج: قلّل العوامل القابلة للتعديل — بروتين كافٍ (سوء التغذية)، تقليل عدم الحركة (علاج السبب الكامن + معالجة فيزيائية)، تصحيح نقص التروية. وبعد معالجتها جميعاً، قد تحتاج الآفات المستمرّة إغلاقاً بشريحة لفافية جلدية أو عضلية جلدية موضعية/إقليمية.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ القرحات الوريدية',
          title: { en: 'Venous ulcers', ar: 'القرحات الوريدية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'The most common chronic leg ulcer. From incompetent venous valves + calf-muscle-pump failure → capillary-wall distention and macromolecule leakage → limited O₂ delivery. Associated with tortuous varices, dermatitis, and brown (hemosiderin) pigment discoloration.', ar: 'أشيع قرحة ساق مزمنة. من صمامات وريدية غير كفؤة + فشل مضخة عضلة الساق → تمدّد جدار الشعريات وتسرّب الجزيئات الكبيرة → إيصال أكسجين محدود. وترافقها دوالٍ متعرّجة، التهاب جلد، وتلوّن بنّي (هيموسيدرين).' },
              { en: 'Treatment is bimodal: address the underlying venous insufficiency (joint effort with a vascular specialist) + local wound care. Compression stockings and leg elevation are temporizing measures; local care follows general chronic-wound principles.', ar: 'العلاج ثنائي: معالجة القصور الوريدي الكامن (جهد مشترك مع اختصاصي وعائي) + عناية موضعية. والجوارب الضاغطة ورفع الساق إجراءات مؤقّتة؛ والعناية الموضعية تتبع مبادئ الجرح المزمن العامة.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★★ القرحات الإقفارية/الشريانية',
          title: { en: 'Ischemic (arterial) ulcers', ar: 'القرحات الإقفارية (الشريانية)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Develop where circulation is poor — toes, lateral feet, malleolus, pretibial area — typically from atherosclerotic disease. Risk factors: diabetes, hypertension, advanced age, hyperlipidemia, smoking.', ar: 'تنشأ حيث التروية رديئة — الأصابع، جانب القدم الوحشي، الكعب، المنطقة قبل الظنبوبية — عادةً من داء التصلّب العصيدي. وعوامل الخطر: سكري، فرط ضغط، عمر متقدّم، فرط شحوم، تدخين.' },
              { en: 'Clinical: well-demarcated, deep, pale, poor granulation, ischemic borders; surrounding skin atrophy, hair loss, delayed capillary refill, decreased ankle-brachial index (ABI).', ar: 'سريرياً: محدّدة جيداً، عميقة، شاحبة، تحبّب رديء، حواف إقفارية؛ مع ضمور جلد محيط، تساقط شعر، عَود شعري متأخّر، وانخفاض مشعر الكاحل-العضد (ABI).' },
              { en: 'Refer urgently to vascular surgery to assess revascularization and monitor chronic limb-threatening ischemia. Severity = wound grade + ischemia level + infection presence; patient factors guide the revascularization type and antithrombotic/lipid-lowering/antihypertensive therapy. Local care is the same as any chronic wound, but these will NOT heal without adequate perfusion.', ar: 'أحِل عاجلاً لجراحة الأوعية لتقييم إعادة التروية ومراقبة الإقفار المزمن المهدّد للطرف. والشدّة = درجة الجرح + مستوى الإقفار + وجود الإنتان؛ وعوامل المريض توجّه نوع إعادة التروية والعلاج المضاد للخثار/الخافض للشحوم/الخافض للضغط. والعناية الموضعية كأي جرح مزمن، لكنها <strong>لن</strong> تلتئم دون تروية كافية.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 13) آفاق جديدة ===================== */
    {
      id: 'horizons',
      title: { en: 'New Horizons', ar: 'آفاق جديدة' },
      intro: { en: 'Source: Sabiston 22e, Ch.45 (Franco-Mesa, Torres, Branski & Phillips) — New Horizons (nanotechnology, 3D printing, telemedicine), with supplementary notes on scarless fetal wound healing.', ar: 'المصدر: Sabiston ط22، فصل 45 (Franco-Mesa, Torres, Branski & Phillips) — آفاق جديدة (تقنية النانو، الطباعة ثلاثية الأبعاد، التطبيب عن بُعد)، مع ملاحظات تكميلية عن التئام الجرح الجنيني بلا ندبة.' },
      blocks: [
        {
          type: 'card', highlight: true, hy: '★★ التئام الجرح الجنيني بلا ندبة — أرقام قابلة للاختبار',
          title: { en: 'Scarless fetal wound healing — testable thresholds', ar: 'التئام الجرح الجنيني بلا ندبة — عتبات قابلة للاختبار' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Early in gestation the fetus heals <strong>without a scar</strong>, but only below a wound-size ceiling that shrinks as the fetus matures: scarless healing occurs up to about <strong>6–10 mm at 60–70 days</strong> gestation, falling to roughly <strong>4–6 mm at 80–90 days</strong>. The switch from scarless to scar-forming repair happens at the <strong>start of the third trimester</strong>.', ar: 'باكراً في الحمل يلتئم الجنين <strong>بلا ندبة</strong>، لكن فقط دون سقف لحجم الجرح يتناقص مع نضج الجنين: يحدث الالتئام بلا ندبة حتى نحو <strong>6–10 ملم في اليوم 60–70</strong> من الحمل، ويهبط إلى نحو <strong>4–6 ملم في اليوم 80–90</strong>. والتحوّل من الالتئام بلا ندبة إلى المُكوِّن للندبة يقع عند <strong>بداية الثلث الثالث</strong> من الحمل.' },
              { en: 'Mechanistic correlates: the enzyme <strong>prolyl hydroxylase</strong> (needed for collagen cross-linking) has high fetal activity that <strong>drops to adult levels after 20 weeks</strong>; <strong>α-smooth-muscle actin–expressing myofibroblasts and visible scar appear only after ~100 days</strong> of gestation (they are absent at 75 days), paralleling the loss of scarless healing.', ar: 'الروابط الآلية: أنزيم <strong>برولين هيدروكسيلاز</strong> (اللازم لتشابك الكولاجين) نشاطه الجنيني عالٍ ثم <strong>يهبط إلى مستويات البالغ بعد 20 أسبوعاً</strong>؛ و<strong>الأرومات العضلية الليفية المعبِّرة عن أكتين العضل الأملس α والندبة المرئية لا تظهر إلا بعد ~100 يوم</strong> من الحمل (وهي غائبة في اليوم 75)، بالتوازي مع فقدان الالتئام بلا ندبة.' },
              { en: 'A circulating cell population described as <strong>"small dot" cells is about 20× more abundant in fetal blood than in postnatal blood</strong> — one of the cellular differences thought to underpin the fetal regenerative (scarless) phenotype.', ar: 'تعداد خلوي جوّال يُوصَف بخلايا <strong>«النقطة الصغيرة» (small dot) أوفر بنحو 20 ضعفاً في دم الجنين منه في الدم بعد الولادة</strong> — وهو أحد الفروق الخلوية المرجّح أنها تدعم النمط الجنيني التجدّدي (بلا ندبة).' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ تقنية النانو',
          title: { en: 'Nanotechnology', ar: 'تقنية النانو' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Nanomaterials (organic: chitosan, collagen, dendrimers; inorganic: silver, titanium, copper) have a high surface-area-to-volume ratio → high localized drug delivery with fewer side effects; many are biodegradable. They act either by intrinsic healing properties or as drug-delivery vehicles.', ar: 'المواد النانوية (عضوية: شيتوزان، كولاجين، دندريمرات؛ لاعضوية: فضة، تيتانيوم، نحاس) ذات نسبة عالية للمساحة السطحية/الحجم → إيصال دوائي موضعي عالٍ بآثار أقل؛ وكثير منها قابل للتحلّل. وتعمل إما بخواص التئامية ذاتية أو كنواقل دوائية.' },
              { en: 'Examples: carbon nanotubules induce platelet aggregation (prothrombotic — rapid hemostasis); chitosan-based materials accelerate proliferation & remodeling (synergistic emergent properties); silver/gold/copper nanoparticles in a polymer matrix are antibacterial and accelerate healing in diabetic rat models. Positive effects mostly in vitro / animal studies, best when combined synergistically.', ar: 'أمثلة: أنيبيبات الكربون النانوية تحرّض تجمّع الصفيحات (مولّد للخثار — إرقاء سريع)؛ ومواد الشيتوزان تسرّع التكاثر وإعادة التشكّل (خواص ناشئة تآزرية)؛ وجسيمات الفضة/الذهب/النحاس النانوية في مطرس بوليمري مضادة للجراثيم وتسرّع الالتئام في نماذج الجرذ السكري. والآثار الإيجابية غالباً مخبرية/حيوانية، وأفضلها بالدمج التآزري.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ الطباعة ثلاثية الأبعاد',
          title: { en: '3D-printed scaffolds', ar: 'سقالات الطباعة ثلاثية الأبعاد' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Unlike premade dressings, 3D-printed scaffolds adjust size, dimension, material, O₂ penetration, and drug release — flexible coverage for complex wounds and a vehicle for cells/proteins/genes/drugs. Layer-by-layer printing gives full control of geometry, porosity, degradability, cell ingrowth, and nutrient transport → maximally individualized, resembling autologous tissue.', ar: 'بخلاف الضمادات الجاهزة، تضبط سقالات الطباعة ثلاثية الأبعاد الحجم والأبعاد والمادة ونفوذ الأكسجين وإطلاق الدواء — تغطية مرنة للجروح المعقّدة ووسيلة للخلايا/البروتينات/الجينات/الأدوية. والطباعة طبقةً طبقة تمنح تحكّماً كاملاً بالهندسة والمسامية والتحلّل ونموّ الخلايا ونقل المغذّيات → تفريد أقصى يشبه النسيج الذاتي.' },
              { en: 'Bioink (collagen, polymers, cells) provides support/structure to the new matrix. Combined with nanotechnology, healing mechanisms are enhanced. Example: a 3D-printed hydrogel scaffold (decellularized small-intestine submucosa + mesoporous bioactive glass + exosomes) accelerated healing via ↑angiogenesis and organized ECM deposition in diabetic rats.', ar: 'الحبر الحيوي (كولاجين، بوليمرات، خلايا) يمنح الدعم/البنية للمطرس الجديد. وبدمجه مع النانو تتعزّز آليات الالتئام. مثال: سقالة هلام مطبوعة ثلاثية الأبعاد (تحت مخاطية أمعاء دقيقة منزوعة الخلايا + زجاج فعّال مسامي + إكسوزومات) سرّعت الالتئام بـ↑تولّد الأوعية وترسّب مطرس منظّم في الجرذان السكرية.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'success', hy: '★ التطبيب عن بُعد',
          html: {
            en: `<strong>Telemedicine</strong> expanded with COVID-19 and suits chronic-wound patients (high comorbidity, heavy in-person regimens): faster clinical assessment, less travel/scheduling/cost, with safety and efficacy comparable to conventional care. Modes: <strong>synchronous</strong> (real-time) or <strong>asynchronous</strong> (image upload to the EMR). Providers favor <strong>blended care</strong> (in-person + remote digital monitoring) over purely virtual; it rests on image assessment, phone/video consults, and text-based information. Example: <strong>Project ECHO</strong> (telementoring partnerships between specialists and providers in underserved/rural communities). Future wound care will be ever more individualized while reducing cost.`,
            ar: `<strong>التطبيب عن بُعد</strong> توسّع مع كوفيد-19 ويناسب مرضى الجروح المزمنة (اعتلالات مرافقة عالية، أنظمة حضورية مرهقة): تقييم سريري أسرع، وأقلّ سفراً/جدولةً/تكلفةً، بأمان وفعالية مقاربين للرعاية التقليدية. والأنماط: <strong>متزامن</strong> (آني) أو <strong>لامتزامن</strong> (رفع صور إلى السجل الطبي). ويفضّل المقدّمون <strong>الرعاية المدمجة</strong> (حضوري + مراقبة رقمية عن بُعد) على المحض الافتراضي؛ وترتكز على تقييم الصور والاستشارات الهاتفية/المرئية والمعلومات النصّية. مثال: <strong>مشروع ECHO</strong> (شراكات إرشاد عن بُعد بين الاختصاصيين والمقدّمين في المجتمعات المحرومة/الريفية). ومستقبل العناية بالجروح سيكون أكثر تفريداً مع خفض التكلفة.`
          }
        }
      ]
    }
  ],

  /* ===================== بنك الأسئلة ===================== */
  quizMeta: {
    title: 'بنك أسئلة — الجروح المزمنة',
    intro: 'أسئلة عالية العائد على نمط البورد، مغطّية لكل أقسام الفصل 45 (Management of Chronic Wounds — Franco-Mesa, Torres, Branski & Phillips). اختر الإجابة ليظهر التفسير.'
  },
  quiz: [
    {
      type: 'اختيار من متعدد', category: 'الأطوار والإصلاح',
      q: 'ما الفرق الجوهري بين «الإصلاح (repair)» و«التجدّد (regeneration)»؟',
      options: [
        'لا فرق، المصطلحان مترادفان',
        'الإصلاح يعيد البنية الأصلية تماماً، والتجدّد يترك ندبة',
        'التجدّد يعيد البنية الأصلية تماماً ويحدث فقط جنينياً أو في نسج كالعظم والكبد، أما الإصلاح فيضحّي بالبناء المثالي مقابل الوظيفة',
        'الإصلاح يحدث في الكائنات الدنيا فقط'
      ],
      correct: 2,
      exp: 'التجدّد = استعادة تامة للبنية الأصلية، ممكن فقط في الجنين أو الكائنات الدنيا أو نسج مختارة (العظم، الكبد). أما الإصلاح فيضحّي بالبناء المثالي مقابل العودة إلى الوظيفة (ينتج ندبة).'
    },
    {
      type: 'اختيار من متعدد', category: 'الأطوار والإصلاح',
      q: 'الجرح المزمن يبقى عالقاً في أي طور من أطوار الالتئام؟',
      options: ['التكاثري', 'النضجي', 'الالتهابي', 'إعادة التشكّل'],
      correct: 2,
      exp: 'الجروح الحادة تكمل الأطوار الثلاثة بسرعة، أما الجروح المزمنة فتعلق في الطور الالتهابي وتفشل في التقدّم.'
    },
    {
      type: 'اختيار من متعدد', category: 'الأطوار والإصلاح',
      q: 'بالمقارنة مع الجلد غير المجروح، متانة الشدّ (tensile strength) في الندبة الناضجة تبلغ نحو:',
      options: ['10%', '30%', '70%', '100%'],
      correct: 1,
      exp: 'تبلغ متانة الندبة ~30% فقط من الجلد الطبيعي. وتزداد القوة بسرعة خلال 1–6 أسابيع ثم تستقرّ حتى نحو سنة، ومعظم الزيادة من التشابك (cross-linking) بدءاً من ~اليوم 21.'
    },
    {
      type: 'اختيار من متعدد', category: 'المطرس خارج الخلوي',
      q: 'النوع الأكثر شيوعاً من الكولاجين في جلد البالغ هو:',
      options: ['النوع III (~80%)', 'النوع I (~80%)', 'النوع IV', 'النوع VII'],
      correct: 1,
      exp: 'جلد البالغ ~80% كولاجين النوع I و~20% النوع III (والولدان لديهم نوع III أكثر نسبياً). والنوع I هو الأشيع والأساسي في الجلد والعظم.'
    },
    {
      type: 'صح/خطأ', category: 'المطرس خارج الخلوي',
      q: 'في الجروح المزمنة يحدث فائض نسبي في نشاط معدنيات البروتياز (MMPs) مع نقص مثبّطاتها (TIMP)، مما يحلّل المطرس وعوامل النمو.',
      options: ['صح', 'خطأ'],
      correct: 0,
      exp: 'صح. السيتوكينات الالتهابية تحرّض MMPs وتخفض TIMP → فائض MMP نسبي يحلّل المطرس (الفيبرونكتين، الفيترونكتين) وعوامل النمو (PDGF، VEGF)، مما يديم مزمنية الجرح.'
    },
    {
      type: 'اختيار من متعدد', category: 'الندبات والجُدرة',
      q: 'أيٌّ من التالي يميّز الجُدرة (keloid) عن الندبة الضخامية؟',
      options: [
        'تبقى ضمن حدود الجرح وتتراجع عفوياً',
        'تتجاوز حدود الجرح الأصلي ونادراً تتراجع، وفيها كولاجين I وIII غير منظّم',
        'تحتوي كولاجين III منظّماً فقط',
        'أشيع في البشرة الفاتحة'
      ],
      correct: 1,
      exp: 'الجُدرة تنمو خارج حدود الجرح ونادراً تتراجع، وفيها حزم كولاجين I وIII غير منظّمة، وأشيع في البشرة الداكنة. أما الضخامية فتبقى ضمن الحدود، كولاجين III منظّم، وقد تتراجع عفوياً.'
    },
    {
      type: 'اختيار من متعدد', category: 'الندبات والجُدرة',
      q: 'العلاج الحقني «الخط الأول» للندبة الضخامية والجُدرة، وهو الخيار غير الراضّ الوحيد المدعوم بدليل إرشادي، هو:',
      options: ['حقن البليومايسين', 'حقن 5-فلورويوراسيل', 'حقن التريامسينولون داخل الآفة (10–40 ملغ/مل)', 'حقن الفيراباميل'],
      correct: 2,
      exp: 'القشراني داخل الآفة (تريامسينولون أسيتونيد 10–40 ملغ/مل كل 2–4 أسابيع) هو الخط الأول والخيار غير الراضّ الوحيد بدليل بمستوى الإرشادات (استجابة 50–100%، نكس حتى 50%). و5-FU والبليومايسين والفيراباميل مساعدات.'
    },
    {
      type: 'اختيار من متعدد', category: 'الجرح المزمن',
      q: 'حسب التعريف، يُسمّى الجرح مزمناً إذا فشل في الالتئام المنتظم خلال مدة:',
      options: ['أسبوعين', '3 أشهر', 'سنة', '6 أشهر'],
      correct: 1,
      exp: 'الجرح المزمن هو الذي يفشل في المرور بإصلاح منتظم في وقته إلى سلامة تشريحية ووظيفية خلال 3 أشهر (وفق تعريف الفصل).'
    },
    {
      type: 'اختيار من متعدد', category: 'الجرح المزمن',
      q: 'الضغط الجزئي للأكسجين (PO₂) في الجروح المزمنة يكون نموذجياً:',
      options: ['5–20 ملم زئبق (مقابل 35–50 في النسيج السليم)', '35–50 ملم زئبق', '60–80 ملم زئبق', 'أعلى من النسيج السليم'],
      correct: 0,
      exp: 'PO₂ الجرح المزمن منخفض (5–20 ملم زئبق) مقابل 35–50 في النسيج السليم. وتجميع ليفات الكولاجين يتعثّر حين PO₂ <40 ملم زئبق، وهو ما يفسّر دور نقص الأكسجة في تأخّر الالتئام.'
    },
    {
      type: 'صح/خطأ', category: 'الجرح المزمن',
      q: 'الجرح المزمن غير الملتئم ذو الحواف الشاذة قد يُخفي قرحة Marjolin (سرطانة شائكة الخلايا)، ويجب أخذ خزعة منه.',
      options: ['صح', 'خطأ'],
      correct: 0,
      exp: 'صح. الجروح المزمنة الالتهابية قد تتحوّل خبيثاً (سرطانة شائكة الخلايا = قرحة Marjolin). وقد يسبقها فرط تنسّج كاذب الظهارة (سابق للخباثة)، لذا الخزعة ضرورية لأي جرح مزمن شاذ سريرياً.'
    },
    {
      type: 'اختيار من متعدد', category: 'أسباب ضعف الالتئام',
      q: 'كم تقريباً ينخفض الجريان الدموي للجرح بسبب التدخين، ومتى يُنصح بإيقافه قبل الجراحة الانتقائية؟',
      options: [
        'لا تأثير للتدخين على الجريان',
        '↓30–40% من الجريان، والإيقاف 4–6 أسابيع قبل الجراحة',
        '↓10%، والإيقاف يوم واحد',
        '↑الجريان، ولا حاجة للإيقاف'
      ],
      correct: 1,
      exp: 'التدخين يسبّب تضيّقاً وعائياً محيطياً و↓30–40% من جريان الجرح؛ والنيكوتين يعزّز خثار الأوعية الدقيقة ويُضعف وظيفة البطانة/الأرومات وVEGF. ويُنصح بإيقافه 4–6 أسابيع قبل الجراحة الانتقائية.'
    },
    {
      type: 'اختيار من متعدد', category: 'أسباب ضعف الالتئام',
      q: 'بخصوص القدم السكرية، أيُّ العبارات صحيح؟',
      options: [
        'نحو 5% من السكريين يطوّرون قرحة قدم، وهي نادراً تؤدي للبتر',
        'نحو 15% من السكريين يطوّرون قرحة قدم سكرية، وهي تسبق >80% من بتر الطرف السفلي المرتبط بالسكري',
        'السكري يحسّن الالتئام بزيادة VEGF',
        'الكولاجين في السكري يكون أكثر مرونة'
      ],
      correct: 1,
      exp: '~15% من السكريين يطوّرون قرحة قدم سكرية (DFU)، وهي تسبق >80% من بتر الطرف السفلي المرتبط بالسكري. والسكري يُضعف رفع VEGF استجابةً لنقص الأكسجة، ويجعل الكولاجين قصِفاً بالغلوزة.'
    },
    {
      type: 'اختيار من متعدد', category: 'أسباب ضعف الالتئام',
      q: 'مستوى ألبومين المصل الذي يؤخّر الالتئام ويعزّز تفزّر الجرح هو أقل من:',
      options: ['4.0 غ/دل', '3.5 غ/دل', '2.0 غ/دل', '1.0 غ/دل'],
      correct: 2,
      exp: 'تقويض البروتين يؤخّر الالتئام ويعزّز التفزّر، خاصة حين الألبومين <2.0 غ/دل، ويمكن عكسه بمكمّلات البروتين. والتدعيم الجهازي أكثر فعالية من الموضعي.'
    },
    {
      type: 'اختيار من متعدد', category: 'الضمادات',
      q: 'مقارنةً بالجرح المتروك ليجفّ، التبشّر (epithelialization) تحت الضماد الرطب الساتر يكون أسرع بمقدار:',
      options: ['متساوٍ', 'الضعف (2×)', 'النصف', 'أبطأ بكثير'],
      correct: 1,
      exp: 'التبشّر تحت ضماد رطب ساتر = ضِعف الجرح المتروك ليجفّ. والإطباق يمنح pH حمضياً خفيفاً وتوتّر أكسجين منخفضاً يفضّلان تكاثر الأرومات والتحبّب. لكن الجروح غزيرة النضح تحتاج ضماداً ماصّاً.'
    },
    {
      type: 'اختيار من متعدد', category: 'الضمادات',
      q: 'منضّر أنزيمي موضعي مشتقّ من Clostridium histolyticum يهضم الكولاجين المتمسّخ والأصلي معاً هو:',
      options: ['البابائين (papain)', 'الكولاجيناز (Santyl)', 'السوتيلينات (Sutilains)', 'سلفاديازين الفضة'],
      correct: 1,
      exp: 'الكولاجيناز (Santyl) من C. histolyticum يهضم الكولاجين المتمسّخ والأصلي. أما السوتيلينات (من B. subtilis) فتهضم المتمسّخ فقط، والبابائين (ببسين نباتي) يحتاج عامل سلفهيدريل مرافق (واليوريا تضاعف فعله).'
    },
    {
      type: 'اختيار من متعدد', category: 'الأكسجين والضغط السلبي',
      q: 'قبل البدء بالأكسجين عالي الضغط (HBO) لجرح مزمن، الشرط المسبق الأهم هو:',
      options: [
        'رفع الضغط فوق 3 ضغط جوي دائماً',
        'تأكيد/تأمين التروية الوعائية (إعادة التروية) للهدف',
        'إيقاف كل الصادّات',
        'البدء فقط إذا كان TcPO₂ في هواء الغرفة >35 ملم زئبق'
      ],
      correct: 1,
      exp: 'إعادة التروية شرط مسبق لـHBO — يجب تقييم/تأمين الإمداد الوعائي أولاً. ومراقبة TcPO₂: جرح ناقص الأكسجة إذا <35 ملم زئبق في هواء الغرفة، واحتمال فائدة إذا TcPO₂ داخل الحجرة ≥200 ملم زئبق.'
    },
    {
      type: 'صح/خطأ', category: 'الأكسجين والضغط السلبي',
      q: 'العلاج الحالي/الحديث بالبليومايسين أو الدوكسوروبيسين يُعدّ مضاد استطباب مطلق للأكسجين عالي الضغط (HBO).',
      options: ['صح', 'خطأ'],
      correct: 0,
      exp: 'صح. الموانع المطلقة لـHBO: (1) ريح صدرية غير مضبوطة، (2) العلاج الحالي/الحديث بالبليومايسين أو الدوكسوروبيسين (سُمّية قلبية رئوية)، (3) الديسلفيرام (↑خطر سُمّية الأكسجين).'
    },
    {
      type: 'اختيار من متعدد', category: 'الأكسجين والضغط السلبي',
      q: 'أي من التالي ليس من آليات العلاج بالضغط السلبي (NPWT)؟',
      options: [
        'إزالة الوذمة وزيادة الجريان الدموي الموضعي',
        'التشوّه العياني (macrodeformation) والتشوّه الدقيق (microdeformation)',
        'رفع المطرس وعوامل النمو بزيادة MMP-1 وMMP-9',
        'تحفيز تكوّن النسيج الحبيبي'
      ],
      correct: 2,
      exp: 'NPWT يزيل الوذمة، يرفع الجريان، يحفّز التحبّب، ويعمل بالتشوّه العياني والدقيق. وجزيئياً في DFU: يخفض IL-1β وTNF-α وMMP-1 وMMP-9 ويرفع VEGF وTGF-β1 وTIMP-1 (أي ينظّم MMP لا يرفعها).'
    },
    {
      type: 'اختيار من متعدد', category: 'بدائل الجلد',
      q: 'بديل أدمي لاخلوي مكوّن من وتر بقري وGAGs من القرش، طُوّر أصلاً للحروق ويُستخدم لتغطية مناطق غير قابلة للتطعيم (محفظة المفصل، العظم، الوتر)، هو:',
      options: ['Biobrane', 'Integra', 'Epicel', 'AlloDerm'],
      correct: 1,
      exp: 'Integra بديل أدمي لاخلوي من وتر بقري + GAGs قرش، طُوّر للحروق ويغطّي المناطق غير القابلة للتطعيم. وBiobrane مزدوج الطبقة، وEpicel طعم بَشَري مزروع، وAlloDerm أدمة جثثية لاخلوية.'
    },
    {
      type: 'اختيار من متعدد', category: 'القرحات',
      q: 'القرحات الضغطية تنشأ حين يتجاوز ضغط النسيج فوق النتوءات العظمية ضغط التروية الشعرية البالغ:',
      options: ['12 ملم زئبق', '32 ملم زئبق', '60 ملم زئبق', '90 ملم زئبق'],
      correct: 1,
      exp: 'التحميل المستمرّ يرفع ضغط النسيج فوق ضغط التروية الشعرية (32 ملم زئبق) → يقيّد إيصال الأكسجين فوق النتوءات (العجز، الإسك، الكعبان). والوقاية (تقليب، تخفيف ضغط) أهمّ من العلاج.'
    },
    {
      type: 'اختيار من متعدد', category: 'القرحات',
      q: 'مريض لديه قرحة عميقة شاحبة محدّدة جيداً على جانب القدم الوحشي مع ضمور جلد، تساقط شعر، وABI منخفض. التدبير الأنسب:',
      options: [
        'المعالجة الضاغطة القوية فوراً',
        'إحالة عاجلة لجراحة الأوعية لتقييم إعادة التروية',
        'رفع الساق فقط',
        'البدء بالأكسجين عالي الضغط دون تقييم وعائي'
      ],
      correct: 1,
      exp: 'هذه قرحة إقفارية (شريانية): عميقة شاحبة محدّدة، ضمور وتساقط شعر وABI منخفض. التدبير: إحالة عاجلة لجراحة الأوعية لتقييم إعادة التروية ومراقبة الإقفار المهدّد للطرف؛ ولن تلتئم دون تروية كافية. والضغط مضاد استطباب في الإقفار.'
    },
    {
      type: 'اختيار من متعدد', category: 'الجراثيم',
      q: 'بخصوص الأغشية الحيوية (biofilm) في الجروح المزمنة، أي العبارات صحيح؟',
      options: [
        'الجراثيم توجد غالباً كعوالق مفردة لا كأغشية حيوية',
        'الغشاء الحيوي مستعمرات متغايرة ضمن مطرس عديد سكاريد خارجي يلتصق بالسطوح',
        'إنتان الجرح المزمن عادةً وحيد الجرثوم',
        'الغشاء الحيوي يرفع PO₂ الموضعي'
      ],
      correct: 1,
      exp: 'الجراثيم توجد غالباً كأغشية حيوية: مستعمرات متغايرة في مطرس عديد سكاريد خارجي يمنحها الالتصاق. وإنتان الجرح المزمن عادةً متعدّد الجراثيم (S. aureus، الزائفة، العقديات، المعوية البرازية)، والاستقلاب الميكروبي يستنزف PO₂ الموضعي.'
    },
    {
      type: 'صح/خطأ', category: 'العلاج بالطاقة',
      q: 'في القرحات الوريدية تكون المعالجة الضاغطة من الإجراءات المؤقّتة، والعلاج ثنائي: معالجة القصور الوريدي الكامن + العناية الموضعية بالجرح.',
      options: ['صح', 'خطأ'],
      correct: 0,
      exp: 'صح. القرحة الوريدية (الأشيع) من قصور الصمامات وفشل مضخة الساق. والعلاج ثنائي: معالجة القصور الوريدي (بالتعاون مع اختصاصي وعائي) + عناية موضعية؛ والجوارب الضاغطة ورفع الساق إجراءات مؤقّتة.'
    },
    {
      type: 'اختيار من متعدد', category: 'المطرس خارج الخلوي',
      q: 'ما المكوّنات الرئيسة للمطرس المؤقّت (provisional matrix) الذي يُوضَع أولاً كسقالة لهجرة الخلايا في الجرح الباكر؟',
      options: [
        'الكولاجين النوع I فقط',
        'فيبرين، فيبرينوجين، فيبرونكتين، وفيترونكتين',
        'الإيلاستين واللامينين',
        'هيالورونان وكيراتان سلفات حصراً'
      ],
      correct: 1,
      exp: 'المطرس المؤقّت = فيبرين + فيبرينوجين + فيبرونكتين + فيترونكتين (سقالة هجرة باكرة). ثم تُخلَّق الـGAGs/البروتيوغليكان، وأخيراً يتراكم الكولاجين (بروتين الندبة الغالب). وبروتينات الالتصاق (فيبرين، فيبرونكتين) تربط المطرس بالخلايا عبر مستقبلات الإنتغرين، التي تُضبَط إشارتها بالشوارد ثنائية التكافؤ Mg²⁺ وMn²⁺ وCa²⁺.'
    },
    {
      type: 'اختيار من متعدد', category: 'الندبات والجُدرة',
      q: 'بحسب جدول 45.2، أي خيار «خط أول» يحقّق أعلى معدّل استجابة (80–100%) وأدنى نكس (<10%) في تدبير الجُدرة بعد الاستئصال؟',
      options: [
        'صفائح السيليكون وحدها',
        'الإشعاع بعد الجراحة',
        'هلام خلاصة البصل (Mederma)',
        'الاستئصال الجراحي وحده'
      ],
      correct: 1,
      exp: 'الإشعاع بعد الجراحة (خط أول): استجابة 80–100% ونكس <10% (تثبيط نموّ موضعي). أما الاستئصال وحده فنكسه 50–100%، وصفائح السيليكون وخلاصة البصل أضعف. ولهذا يُتبَع استئصال الجُدرة بإشعاع إلكتروني/قريب فوري.'
    },
    {
      type: 'صح/خطأ', category: 'بدائل الجلد',
      q: 'Apligraf بديل جلدي حيّ مزدوج الطبقة (أرومات أدمية وليدية على مطرس كولاجين) ويُعدّ غطاءً مؤقّتاً لا دائماً.',
      options: ['صح', 'خطأ'],
      correct: 0,
      exp: 'صح. Apligraf = بناء حيّ مزدوج الطبقة من أرومات أدمية وليدية في مطرس كولاجين، وهو غطاء مؤقّت (خلافاً للبدائل الدائمة). والبدائل تُصنَّف بخمس سمات: الخلوية، المادة، الطبقية، المنطقة المُستبدَلة، الديمومة.'
    }
  ]
};
