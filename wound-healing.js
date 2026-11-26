/* ============================================================
   التئام الجروح (Wound Healing) — تغطية شاملة كاملة
   المصدر: Sabiston Textbook of Surgery, 22nd ed., Chapter 23
   المؤلفان: Jadie Y. Moon & Katherine A. Gallagher
   ------------------------------------------------------------
   تغطية كاملة لكل أقسام الفصل وكل حقيقة فيه — بلا حذف ولا اختصار —
   بصياغة منظّمة (نوطة/جداول) من إنشائي، لا نسخ حرفي. ثنائية اللغة.
   ============================================================ */
window.LECTURE_DATA = {
  meta: {
    pageTitle: 'التئام الجروح (Wound Healing) — تغطية كاملة — البورد الجراحي',
    brand: 'M Y · E X A M S',
    title: 'التئام الجروح — تغطية كاملة',
    subtitle: 'Wound Healing · Sabiston فصل 23 · Moon & Gallagher · (ضمن وزن 5%)',
    metaItems: [
      { icon: '🩹', text: 'فصل 23 — كامل' },
      { icon: '📊', text: 'كل الأقسام والجداول' },
      { icon: '🌐', text: 'إنكليزي ↔ عربي' }
    ],
    footer: {
      brand: 'M Y · E X A M S',
      line1: 'منصة تحضير البورد الجراحي',
      line2: 'المصدر: Sabiston Textbook of Surgery, 22nd ed., Ch.23 — تغطية كاملة مُعاد صياغتها للأغراض التعليمية'
    }
  },

  tabs: [
    { id: 'overview',    icon: '📌', label: { en: 'Injury & Phases', ar: 'الإصابة والمراحل' } },
    { id: 'hemostasis',  icon: '🩸', label: { en: 'Hemostasis', ar: 'الإرقاء' } },
    { id: 'inflammation',icon: '🔥', label: { en: 'Inflammatory Phase', ar: 'الطور الالتهابي' } },
    { id: 'cytokines',   icon: '🧬', label: { en: 'Cytokines & Growth Factors', ar: 'السيتوكينات وعوامل النمو' } },
    { id: 'cells-inflam',icon: '⚪', label: { en: 'Inflammatory Cells', ar: 'الخلايا الالتهابية' } },
    { id: 'proliferation',icon: '🌱', label: { en: 'Proliferative Phase', ar: 'الطور التكاثري' } },
    { id: 'cells-prolif',icon: '🔬', label: { en: 'Proliferative Cells & Barrier', ar: 'خلايا التكاثر والحاجز' } },
    { id: 'matrix',      icon: '🧱', label: { en: 'Matrix, Collagen & Remodeling', ar: 'المطرس والكولاجين والتشكّل' } },
    { id: 'abnormal',    icon: '⚠️', label: { en: 'Scars & Keloids', ar: 'الندبات والجدرات' } },
    { id: 'chronic',     icon: '🕳️', label: { en: 'Chronic & Diabetic Wounds', ar: 'الجروح المزمنة والسكرية' } },
    { id: 'factors',     icon: '⚖️', label: { en: 'Impairing Factors', ar: 'العوامل المعيقة' } },
    { id: 'dressings',   icon: '🧴', label: { en: 'Dressings & Therapies', ar: 'الضمادات والعلاجات' } },
    { id: 'fetal',       icon: '👶', label: { en: 'Fetal Healing & Engineering', ar: 'الالتئام الجنيني والهندسة' } },
    { id: 'quiz',        icon: '📝', label: { en: 'Question Bank', ar: 'بنك الأسئلة' } }
  ],

  keypoints: {
    center: { en: 'Wound Healing (full)', ar: 'التئام الجروح (كامل)' },
    branches: [
      { icon: '🔄', title: { en: 'Four phases', ar: 'المراحل الأربع' }, items: [
        { en: 'Hemostasis → inflammation → proliferation → maturation; all may overlap simultaneously', ar: 'إرقاء → التهاب → تكاثر → نضج؛ وقد تتداخل كلها معاً في آن' },
        { en: 'Cell peaks: neutrophils day 2, macrophages day 3, lymphocytes day 7, fibroblasts dominate proliferation', ar: 'ذرى الخلايا: عَدِلات يوم 2، بلاعم يوم 3، لمفاويات يوم 7، الأرومات الليفية تسود التكاثر' }
      ]},
      { icon: '🦠', title: { en: 'Macrophage = key', ar: 'البلعم = المفتاح' }, items: [
        { en: 'Orchestrates healing via cytokines; M1 (inflammatory) → M2 (reparative); PMNs NOT essential', ar: 'ينظّم الالتئام بالسيتوكينات؛ M1 (التهابي) → M2 (إصلاحي)؛ العَدِلات غير ضرورية' },
        { en: 'PDGF-BB = only FDA-approved growth factor; TGF-β = most potent fibroplasia stimulant', ar: 'PDGF-BB = عامل النمو الوحيد المعتمَد من FDA؛ TGF-β = أقوى محفّز للتليّف' }
      ]},
      { icon: '🧱', title: { en: 'Collagen', ar: 'الكولاجين' }, items: [
        { en: 'Skin = 80% type I + 20% type III (adult); early wound/fetal = more type III', ar: 'الجلد = 80% نمط I + 20% نمط III (بالغ)؛ الجرح المبكر/الجنيني = نمط III أكثر' },
        { en: 'Vitamin C needed for proline/lysine hydroxylation; lag phase 3–5 days', ar: 'فيتامين C ضروري لهدرلة البرولين/الليزين؛ طور الكمون 3–5 أيام' }
      ]},
      { icon: '💪', title: { en: 'Tensile strength', ar: 'قوة الشدّ' }, items: [
        { en: 'Scar reaches only ~30% of unwounded skin; rises after ~day 21 (cross-linking)', ar: 'الندبة تبلغ ~30% فقط من الجلد السليم؛ ترتفع بعد ~اليوم 21 (الترابط التشابكي)' },
        { en: 'Increases weeks 1–6 then plateaus up to 1 year; brittle, less elastic', ar: 'تزداد بالأسابيع 1–6 ثم تستقرّ حتى سنة؛ هشّة أقل مرونة' }
      ]},
      { icon: '⚠️', title: { en: 'Abnormal', ar: 'الشاذ' }, items: [
        { en: 'Keloid: beyond borders, rarely regresses, 15–20% in darker skin; hypertrophic: within borders, regresses', ar: 'الجدرة: تتجاوز الحدود، نادراً تتراجع، 15–20% بالبشرة الداكنة؛ الضخامية: ضمن الحدود وتتراجع' },
        { en: 'Chronic = fails to heal in 3 months; ↑MMPs/proteases, ↓growth factors', ar: 'المزمن = يفشل بالالتئام خلال 3 أشهر؛ ↑MMPs/بروتيازات، ↓عوامل نمو' }
      ]},
      { icon: '🩺', title: { en: 'Therapies', ar: 'العلاجات' }, items: [
        { en: 'Moist occlusive dressing doubles epithelialization; NPWT removes edema, ↑granulation', ar: 'الضماد الساتر الرطب يضاعف التظهّر؛ NPWT يزيل الوذمة ويزيد التحبّب' },
        { en: 'HBO (100% O₂ at 1.9–2.5 atm) for hypoxic wounds; fetal heals scarlessly (↑HA, ↓TGF-β)', ar: 'HBO (O₂ 100% عند 1.9–2.5 جو) للجروح ناقصة الأكسجة؛ الجنين يلتئم بلا ندبة (↑HA، ↓TGF-β)' }
      ]}
    ]
  },

  sections: [
    /* ===================== 1) الإصابة والمراحل ===================== */
    {
      id: 'overview',
      title: { en: 'Tissue Injury & the Four Healing Phases', ar: 'إصابة النسيج والمراحل الأربع للالتئام' },
      intro: { en: 'Source: Sabiston 22e, Ch.23 — Tissue Injury and Response / Wound-Healing Phases.', ar: 'المصدر: Sabiston ط22، فصل 23 — إصابة النسيج والاستجابة / مراحل التئام الجرح.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `After any injury the body works to restore homeostasis: it must reseal the barrier against fluid loss and infection and re-establish normal blood and lymphatic flow. <strong>Every healthy wound passes through the same basic, ordered steps</strong>, and the repair must move through them in a coordinated, timely way. The <strong>four phases are hemostasis, inflammation, proliferation, and maturation</strong>. In one large wound (e.g., a pressure sore) all phases can be seen at once — the eschar/fibrinous exudate marks inflammation, the granulation tissue marks proliferation, and the contracting/advancing edge marks maturation. The phases <strong>overlap and may run simultaneously</strong>. If orderly progression fails (as in diabetes or other chronic states), a wound can <strong>stall in one phase indefinitely</strong> and never advance along the cascade — this is the essence of a chronic wound.`,
            ar: `بعد أي إصابة يسعى الجسم لاستعادة الاستتباب: إعادة إغلاق الحاجز ضدّ فقد السوائل والإنتان، وإعادة تأسيس الجريان الدموي واللمفي الطبيعي. و<strong>كل جرح سليم يمرّ بالخطوات الأساسية المرتّبة نفسها</strong>، ويجب أن يتقدّم عبرها بتناسق وفي توقيتها. و<strong>المراحل الأربع هي الإرقاء، الالتهاب، التكاثر، والنضج</strong>. وفي جرح واحد كبير (مثل قرحة الاضطجاع) قد تُرى كل المراحل معاً — فالجَلَبة/النضحة الفيبرينية تدلّ على الالتهاب، والنسيج الحُبيبي يدلّ على التكاثر، والحافة المتقلّصة/المتقدّمة تدلّ على النضج. والمراحل <strong>متداخلة وقد تجري في آن واحد</strong>. وإن فشل التقدّم المرتّب (كما في السكري أو الحالات المزمنة الأخرى) قد <strong>يتوقّف الجرح في مرحلة واحدة إلى أجل غير محدّد</strong> ولا يتقدّم — وهذا جوهر الجرح المزمن.`
          }
        },
        {
          type: 'table', hy: '★★ المراحل الأربع والتوقيت — احفظها',
          caption: { en: 'The four phases of wound healing', ar: 'المراحل الأربع لالتئام الجرح' },
          headers: [ { en: 'Phase', ar: 'المرحلة' }, { en: 'Timing', ar: 'التوقيت' }, { en: 'Hallmark', ar: 'السِّمة المميّزة' } ],
          rows: [
            [ { en: 'Hemostasis', ar: 'الإرقاء' }, { en: 'Immediate (seconds–minutes)', ar: 'فوري (ثوانٍ–دقائق)' }, { en: 'Vasoconstriction, platelet plug, fibrin clot — stops bleeding & seals surface', ar: 'تقبّض وعائي، سدادة صفيحية، خثرة فيبرين — توقف النزف وتُغلق السطح' } ],
            [ { en: 'Inflammation', ar: 'الالتهاب' }, { en: 'Onset within hours; peaks days 1–3', ar: 'يبدأ خلال ساعات؛ ذروته اليوم 1–3' }, { en: '↑Vascular permeability, chemotaxis of neutrophils then macrophages, cytokine release', ar: '↑النفوذية الوعائية، انجذاب العَدِلات ثم البلاعم، إطلاق سيتوكينات' } ],
            [ { en: 'Proliferation', ar: 'التكاثر' }, { en: '~Day 4 to ~3 weeks', ar: '~اليوم 4 إلى ~3 أسابيع' }, { en: 'Granulation tissue: angiogenesis, fibroplasia, epithelialization, contraction', ar: 'نسيج حُبيبي: تولّد أوعية، تليّف، تظهّر بشري، تقلّص' } ],
            [ { en: 'Maturation / remodeling', ar: 'النضج / إعادة التشكّل' }, { en: 'Weeks to >1 year', ar: 'أسابيع إلى >سنة' }, { en: 'Collagen III replaced by I, cross-linking, ↑strength, capillary regression', ar: 'استبدال الكولاجين III بـI، ترابط تشابكي، ↑القوة، تراجع الشعيرات' } ]
          ]
        },
        {
          type: 'info-box', variant: 'success', hy: '★ ذرى الخلايا (Fig 23.2)',
          html: {
            en: `<strong>Time course of wound cells:</strong> neutrophils predominate first and <strong>peak at day 2</strong>; <strong>macrophages peak at day 3</strong> (and become the dominant inflammatory cell); <strong>lymphocytes appear later, peaking at day 7</strong>; <strong>fibroblasts are the predominant cell of the proliferative phase</strong>. Memorize this sequence — it is a classic exam figure.`,
            ar: `<strong>التسلسل الزمني لخلايا الجرح:</strong> العَدِلات تسود أولاً و<strong>ذروتها اليوم 2</strong>؛ و<strong>البلاعم ذروتها اليوم 3</strong> (وتصبح الخلية الالتهابية المسيطرة)؛ و<strong>اللمفاويات تظهر لاحقاً وذروتها اليوم 7</strong>؛ و<strong>الأرومات الليفية هي الخلية السائدة في الطور التكاثري</strong>. احفظ هذا التسلسل — فهو شكل امتحاني كلاسيكي.`
          }
        }
      ]
    },

    /* ===================== 2) الإرقاء ===================== */
    {
      id: 'hemostasis',
      title: { en: 'Hemostasis', ar: 'الإرقاء' },
      intro: { en: 'Source: Sabiston 22e, Ch.23 — Hemostasis (platelets, clot, granule contents).', ar: 'المصدر: Sabiston ط22، فصل 23 — الإرقاء (الصفيحات، الخثرة، محتويات الحبيبات).' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Hemostasis happens at once after injury and is immediately followed by inflammation. Its job is to <strong>limit damage</strong> by stopping bleeding, sealing the wound surface, and clearing necrotic tissue, debris, and bacteria — mediated mainly by <strong>platelets and coagulation factors</strong>. Vessel injury triggers intense local <strong>arteriolar and capillary vasoconstriction</strong>, then vasodilatation with increased permeability. Erythrocytes and platelets adhere to the damaged endothelium and plug the capillaries, arresting hemorrhage.`,
            ar: `يحدث الإرقاء فوراً بعد الإصابة ويتبعه الالتهاب مباشرةً. ومهمّته <strong>الحدّ من الأذية</strong> بإيقاف النزف وإغلاق سطح الجرح وإزالة النسيج الميت والحطام والجراثيم — بوساطة <strong>الصفيحات وعوامل التخثّر</strong> أساساً. تُحدِث أذية الوعاء <strong>تقبّضاً شديداً في الشرينات والشعيرات</strong>، ثم توسّعاً وعائياً مع زيادة النفوذية. وتلتصق الكريات الحمر والصفيحات بالبطانة المتأذّية وتسدّ الشعيرات، فيتوقّف النزف.`
          }
        },
        {
          type: 'card', hy: '★ التصاق الصفيحات وتفعيلها',
          title: { en: 'Platelet adhesion & activation', ar: 'التصاق الصفيحات وتفعيلها' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Adhesion is mediated by high-affinity glycoprotein receptors and the integrin <strong>GPIIb-IIIa (αIIbβ3)</strong>; platelets also bind collagen (α2β1), laminin (α6β1), fibronectin (α5β1), and vitronectin (αvβ3).', ar: 'يتوسّط الالتصاق مستقبلات بروتين سكري عالية الشغف والإنتغرين <strong>GPIIb-IIIa (αIIbβ3)</strong>؛ وترتبط الصفيحات أيضاً بالكولاجين (α2β1) واللامينين (α6β1) والفيبرونكتين (α5β1) والفيترونكتين (αvβ3).' },
              { en: 'Activation occurs when platelets bind exposed <strong>type IV and type V collagen</strong> from damaged endothelium → aggregation. The initial platelet-collagen contact requires <strong>von Willebrand factor VIII</strong> (made by megakaryocytes & endothelial cells).', ar: 'يحدث التفعيل عند ارتباط الصفيحات بـ<strong>الكولاجين النمطين IV وV</strong> المكشوفين من البطانة المتأذّية → تكدّس. والتماس الأولي صفيحة–كولاجين يتطلّب <strong>عامل فون ويلبراند VIII</strong> (تصنعه الخلايا النواءة والبطانية).' },
              { en: 'Conformational change triggers intracellular signaling and release of bioactive proteins from <strong>two stores: alpha granules and dense bodies</strong>.', ar: 'يُطلق التغيّر التوافقي إشارات داخل خلوية وتحرير بروتينات فعّالة من <strong>مخزنين: الحبيبات ألفا والأجسام الكثيفة</strong>.' }
            ]}
          ]
        },
        {
          type: 'table', hy: '★★ محتويات حبيبات الصفيحات',
          caption: { en: 'Platelet granule contents', ar: 'محتويات حبيبات الصفيحات' },
          headers: [ { en: 'Store', ar: 'المخزن' }, { en: 'Contents & effect', ar: 'المحتويات والأثر' } ],
          rows: [
            [ { en: 'Alpha granules', ar: 'الحبيبات ألفا' }, { en: 'PDGF, TGF-β, IGF-1, fibronectin, fibrinogen, thrombospondin, von Willebrand factor (storage organelles)', ar: 'PDGF، TGF-β، IGF-1، فيبرونكتين، فيبرينوجين، ثرومبوسبوندين، عامل فون ويلبراند (عُضيّات تخزين)' } ],
            [ { en: 'Dense bodies', ar: 'الأجسام الكثيفة' }, { en: 'Vasoactive amines (e.g., serotonin) → vasodilatation + ↑vascular permeability', ar: 'أمينات وعائية (مثل السيروتونين) → توسّع وعائي + ↑نفوذية وعائية' } ],
            [ { en: 'Mast cells (on endothelium)', ar: 'الخلايا البدينة (على البطانة)' }, { en: 'Release histamine & serotonin → ↑endothelial permeability → plasma leak to extracellular space', ar: 'تُحرّر هيستامين وسيروتونين → ↑نفوذية بطانية → تسرّب البلازما للحيّز خارج الخلوي' } ]
          ]
        },
        {
          type: 'paragraph',
          html: {
            en: `Activated platelet membrane phospholipids bind <strong>factor V</strong>, enabling interaction with factor X; membrane-bound <strong>prothrombinase</strong> is generated and amplifies thrombin production exponentially. <strong>Thrombin</strong> then activates more platelets and converts <strong>fibrinogen → fibrin</strong>; fibrin strands trap red cells to form the clot and seal the wound. The resulting lattice is the <strong>scaffold</strong> for incoming endothelial cells, inflammatory cells, and fibroblasts. <strong>Thromboxane A2 and prostaglandin F2α</strong> (from arachidonic-acid breakdown of cell membranes) further drive platelet aggregation and vasoconstriction — useful to limit injury, but they can also cause local ischemia that damages more membranes and releases yet more thromboxane A2/PGF2α.`,
            ar: `ترتبط فوسفوليبيدات غشاء الصفيحة المُفعَّلة بـ<strong>العامل V</strong> فتُتيح التفاعل مع العامل X؛ ويتولّد <strong>البروثرومبيناز</strong> المرتبط بالغشاء فيضاعف إنتاج الثرومبين أُسّياً. ثم يُفعِّل <strong>الثرومبين</strong> مزيداً من الصفيحات ويحوّل <strong>الفيبرينوجين → فيبرين</strong>؛ وخيوط الفيبرين تحبس الكريات الحمر لتشكّل الخثرة وتُغلق الجرح. والشبكة الناتجة هي <strong>السقالة</strong> للخلايا البطانية والالتهابية والأرومات الليفية الوافدة. و<strong>ثرومبوكسان A2 وبروستاغلاندين F2α</strong> (من تحلّل أغشية الخلايا في مسار حمض الأراكيدونيك) يزيدان تكدّس الصفيحات والتقبّض الوعائي — وهذا يحدّ من الأذية، لكنه قد يُحدِث إقفاراً موضعياً يؤذي أغشية أكثر فيحرّر مزيداً منهما.`
          }
        }
      ]
    },

    /* ===================== 3) الطور الالتهابي والكيموكينات ===================== */
    {
      id: 'inflammation',
      title: { en: 'Inflammatory Phase & Chemokines', ar: 'الطور الالتهابي والكيموكينات' },
      intro: { en: 'Source: Sabiston 22e, Ch.23 — Inflammatory Phase / Chemokines.', ar: 'المصدر: Sabiston ط22، فصل 23 — الطور الالتهابي / الكيموكينات.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `The inflammatory phase is defined by <strong>increased vascular permeability</strong>, chemotaxis of cells into the wound, secretion of cytokines/growth factors, and activation of the migrating cells. Histamine and serotonin make the capillary bed permeable; <strong>complement C5a and leukotriene B4</strong> promote neutrophil adherence and chemoattraction. The combination of intense vasodilatation + permeability produces the four classic clinical signs of inflammation: <strong>rubor (redness), tumor (swelling), calor (heat), and dolor (pain)</strong>. Local swelling is worsened by fibrin deposition trapping in lymphatic vessels.`,
            ar: `يتحدّد الطور الالتهابي بـ<strong>زيادة النفوذية الوعائية</strong>، وانجذاب الخلايا إلى الجرح، وإفراز السيتوكينات/عوامل النمو، وتفعيل الخلايا المهاجرة. الهيستامين والسيروتونين يجعلان السرير الشعري نفوذاً؛ و<strong>المتمّمة C5a وليكوترين B4</strong> يعزّزان التصاق العَدِلات وانجذابها. واجتماع التوسّع الوعائي الشديد + النفوذية يُنتج العلامات السريرية الأربع الكلاسيكية للالتهاب: <strong>الحُمرة (rubor)، الورم (tumor)، الحرارة (calor)، والألم (dolor)</strong>. ويتفاقم التورّم الموضعي بترسّب الفيبرين المنحبس في الأوعية اللمفية.`
          }
        },
        {
          type: 'info-box', hy: '★ تجنيد العَدِلات على البطانة',
          html: {
            en: `Several converging signals make the endothelium "sticky" for neutrophils. In the presence of thrombin, endothelial cells that encounter <strong>leukotrienes C4 and D4</strong> release <strong>platelet-aggregating factor (PAF)</strong>, which further boosts neutrophil adhesion. In parallel, <strong>monocytes and endothelial cells secrete IL-1 and TNF-α</strong>, and these mediators reinforce endothelial–neutrophil adherence (TNF-α also upregulates the surface adhesion molecules that bring immune cells and endothelium together). The net effect — ↑capillary permeability plus chemotactic factors — drives the diapedesis of neutrophils into the inflamed wound.`,
            ar: `تتضافر إشارات عدّة لجعل البطانة «لاصقة» للعَدِلات. فبوجود الثرومبين، تُحرّر الخلايا البطانية المتعرّضة لـ<strong>ليكوترينات C4 وD4</strong> ما يُسمّى <strong>عامل تكدّس الصفيحات (platelet-aggregating factor، PAF)</strong> الذي يزيد التصاق العَدِلات أكثر. وبالتوازي، <strong>تُفرِز الوحيدات والخلايا البطانية IL-1 وTNF-α</strong>، وهذان الوسيطان يعزّزان التصاق البطانة–العَدِلة (وTNF-α يرفع أيضاً جزيئات الالتصاق السطحية التي تقرّب الخلايا المناعية من البطانة). والحصيلة — ↑نفوذية الشعيرات مع عوامل الانجذاب — تدفع انسلال العَدِلات إلى الجرح الملتهب.`
          }
        },
        {
          type: 'table', hy: '★ الكيموكينات الرئيسية في الجرح',
          caption: { en: 'Key wound chemokines (CXC / CC / C families bind G-protein-coupled CXCR/CCR receptors)', ar: 'الكيموكينات الرئيسية في الجرح (عائلات CXC/CC/C ترتبط بمستقبلات CXCR/CCR المقترنة بالبروتين G)' },
          headers: [ { en: 'Chemokine', ar: 'الكيموكين' }, { en: 'Source & role', ar: 'المصدر والدور' } ],
          rows: [
            [ { en: 'MCP-1 (CCL2)', ar: 'MCP-1 (CCL2)' }, { en: 'Induced in keratinocytes; potent chemoattractant for monocytes/macrophages, T cells, mast cells. Sustained in chronic wounds → prolonged PMN/macrophage presence', ar: 'يُحرَّض في الخلايا القرنية؛ جاذب قوي للوحيدات/البلاعم واللمفاويات T والخلايا البدينة. يستمرّ في الجروح المزمنة → وجود مطوّل للعَدِلات/البلاعم' } ],
            [ { en: 'CXCL1 (GRO-α)', ar: 'CXCL1 (GRO-α)' }, { en: 'Potent PMN chemotactic regulator; ↑ in acute wounds; aids reepithelialization', ar: 'منظّم انجذاب قوي للعَدِلات؛ ↑ في الجروح الحادة؛ يساعد التظهّر البشري' } ],
            [ { en: 'IL-8 (CXCL8)', ar: 'IL-8 (CXCL8)' }, { en: '↑ in acute & chronic wounds; aids reepithelialization; induces leukocyte MMPs (remodeling); strong PMN chemoattractant. LOW in fetal wounds → less inflammation, scarless healing', ar: '↑ في الجروح الحادة والمزمنة؛ يساعد التظهّر؛ يحرّض MMPs الكريات البيض (التشكّل)؛ جاذب قوي للعَدِلات. منخفض في الجروح الجنينية → التهاب أقل والتئام بلا ندبة' } ],
            [ { en: 'CXCL10', ar: 'CXCL10' }, { en: 'From keratinocytes in response to IFN-γ; ↑ in acute wounds & chronic inflammation. IMPAIRS healing — ↑inflammation, recruits lymphocytes, ↓reepithelialization/angiogenesis, blocks fibroblast migration', ar: 'من الخلايا القرنية استجابةً لـIFN-γ؛ ↑ في الجروح الحادة والالتهاب المزمن. يُضعِف الالتئام — ↑التهاب، يجذب اللمفاويات، ↓التظهّر/التولّد الوعائي، يمنع هجرة الأرومات الليفية' } ],
            [ { en: 'SDF-1 (CXCL12)', ar: 'SDF-1 (CXCL12)' }, { en: 'From endothelium, myofibroblasts, keratinocytes; recruits lymphocytes, promotes angiogenesis; chemoattractant for endothelial cells & marrow progenitors; ↑keratinocyte proliferation → reepithelialization', ar: 'من البطانة والأرومات الليفية العضلية والخلايا القرنية؛ يجذب اللمفاويات ويعزّز التولّد الوعائي؛ جاذب للخلايا البطانية وسلائف النقي؛ ↑تكاثر الخلايا القرنية → تظهّر بشري' } ]
          ]
        }
      ]
    },

    /* ===================== 4) السيتوكينات وعوامل النمو ===================== */
    {
      id: 'cytokines',
      title: { en: 'Cytokines & Growth Factors', ar: 'السيتوكينات وعوامل النمو' },
      intro: { en: 'Source: Sabiston 22e, Ch.23 — macrophage-secreted cytokines & growth factors (Fig 23.3).', ar: 'المصدر: Sabiston ط22، فصل 23 — السيتوكينات وعوامل النمو التي تفرزها البلاعم (الشكل 23.3).' },
      blocks: [
        {
          type: 'info-box', variant: 'warning', hy: '★★ نقطة عالية العائد',
          html: {
            en: `<strong>PDGF-BB is the ONLY growth-factor preparation FDA-approved</strong> and the most clinically studied. <strong>TGF-β is the most potent stimulant of fibroplasia.</strong> Memorize both — they are favorite board facts.`,
            ar: `<strong>PDGF-BB هو عامل النمو الوحيد المعتمَد من FDA</strong> والأكثر دراسةً سريرياً. و<strong>TGF-β هو أقوى محفّز للتليّف (fibroplasia).</strong> احفظ كليهما — فهما من حقائق البورد المفضّلة.`
          }
        },
        {
          type: 'table', hy: '★★ السيتوكينات الالتهابية',
          caption: { en: 'Proinflammatory cytokines', ar: 'السيتوكينات الالتهابية' },
          headers: [ { en: 'Cytokine', ar: 'السيتوكين' }, { en: 'Timing / source', ar: 'التوقيت / المصدر' }, { en: 'Key actions', ar: 'الأفعال الرئيسية' } ],
          rows: [
            [ { en: 'IL-1', ar: 'IL-1' }, { en: 'Acute-phase; monocytes/endothelium', ar: 'طور حاد؛ وحيدات/بطانة' }, { en: '↑Collagenase, cartilage/bone degradation, neutrophil activation, chemotaxis; ↑fibroblast/keratinocyte growth & collagen. Elevated in chronic non-healing wounds (maladaptive if it persists beyond week 1)', ar: '↑كولاجيناز، تحلّل غضروف/عظم، تفعيل عَدِلات، انجذاب؛ ↑نمو الأرومات الليفية/الخلايا القرنية والكولاجين. مرتفع في الجروح المزمنة (يصبح ضارّاً إن استمرّ بعد الأسبوع 1)' } ],
            [ { en: 'TNF-α', ar: 'TNF-α' }, { en: 'Detected <12 h, peaks 72 h; macrophages (after microbial products)', ar: 'يُكشف <12 سا، ذروته 72 سا؛ بلاعم (بعد منتجات ميكروبية)' }, { en: 'Crucial initiator; ↑adhesion molecules, hemostasis, permeability, endothelial proliferation, fever, collagenase, PDGF/IL-1 release. EXCESS → multiorgan failure; high in non-healing venous ulcers', ar: 'مُطلِق حاسم؛ ↑جزيئات التصاق، إرقاء، نفوذية، تكاثر بطاني، حمّى، كولاجيناز، تحرير PDGF/IL-1. الإفراط → فشل أعضاء متعدّد؛ مرتفع في القرحات الوريدية غير الملتئمة' } ],
            [ { en: 'IL-6', ar: 'IL-6' }, { en: 'Detected <12 h, persists >1 wk; monocytes/macrophages, PMNs, fibroblasts', ar: 'يُكشف <12 سا، يستمرّ >أسبوع؛ وحيدات/بلاعم، عَدِلات، أرومات ليفية' }, { en: 'Stem-cell growth, B/T-cell activation, hepatic acute-phase proteins; potent fibroblast proliferation stimulus. DECREASED in aging fibroblasts & fetal wounds', ar: 'نمو خلايا جذعية، تفعيل B/T، بروتينات الطور الحاد الكبدية؛ محفّز قوي لتكاثر الأرومات الليفية. منخفض في الأرومات الهرِمة والجروح الجنينية' } ],
            [ { en: 'IL-8', ar: 'IL-8' }, { en: 'Peaks first 24 h; macrophages & fibroblasts', ar: 'ذروته أول 24 سا؛ بلاعم وأرومات ليفية' }, { en: '↑PMN & monocyte chemotaxis, PMN degranulation, endothelial adhesion molecules', ar: '↑انجذاب العَدِلات والوحيدات، تحبّب العَدِلات، جزيئات التصاق بطانية' } ],
            [ { en: 'IFN-γ', ar: 'IFN-γ' }, { en: 'T lymphocytes & macrophages', ar: 'لمفاويات T وبلاعم' }, { en: 'Activates macrophages/PMNs, ↑cytotoxicity, ↓wound contraction, aids remodeling. Used for hypertrophic/keloid scars (slows collagen production & cross-linking, ↑MMP-1); impairs reepithelialization & strength dose-dependently', ar: 'يفعّل البلاعم/العَدِلات، ↑سمّية خلوية، ↓تقلّص الجرح، يساعد التشكّل. يُستخدَم للندبات الضخامية/الجدرات (يبطّئ إنتاج الكولاجين والترابط، ↑MMP-1)؛ يُضعِف التظهّر والقوة بشكل معتمد على الجرعة' } ]
          ]
        },
        {
          type: 'card', hy: '★★ عوامل النمو الرئيسية',
          title: { en: 'PDGF & TGF families', ar: 'عائلتا PDGF وTGF' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>PDGF</strong> (macrophage-secreted) stimulates collagen & proteoglycan synthesis; 3 isoforms — PDGF-AA, -AB, -BB. <strong>PDGF-BB is the only FDA-approved growth factor.</strong>', ar: '<strong>PDGF</strong> (تفرزه البلاعم) يحفّز تصنيع الكولاجين والبروتيوغليكان؛ 3 أنماط — PDGF-AA و-AB و-BB. و<strong>PDGF-BB هو عامل النمو الوحيد المعتمَد من FDA.</strong>' },
              { en: '<strong>TGF-α</strong> (from activated monocytes) stimulates epidermal growth & angiogenesis. <strong>TGF-β</strong> (platelets, fibroblasts, monocytes) has ≥3 isoforms (β1, β2, β3); drives fibroblast migration/maturation & ECM synthesis. <strong>TGF-β1</strong> is key in collagen metabolism & GI anastomotic healing and accelerates healing in normal, steroid-impaired, and irradiated animals.', ar: '<strong>TGF-α</strong> (من الوحيدات المفعَّلة) يحفّز النمو البشروي والتولّد الوعائي. و<strong>TGF-β</strong> (صفيحات، أرومات ليفية، وحيدات) له ≥3 أنماط (β1، β2، β3)؛ يقود هجرة/نضج الأرومات وتصنيع المطرس. و<strong>TGF-β1</strong> محوري في استقلاب الكولاجين والتئام المفاغرات الهضمية ويُسرّع الالتئام في الحيوانات الطبيعية والمكبوتة بالستيرويد والمشعّعة.' },
              { en: '<strong>TGF-β = most potent fibroplasia stimulant</strong>; implicated in fibrogenic diseases (scleroderma, interstitial pulmonary fibrosis). ↑TGF-β1 mRNA in keloids & hypertrophic scars. <strong>β1/β2 promote fibrosis & scarring; β3 may LIMIT scarring.</strong> Fetal wounds have a paucity of TGF-β → scarless repair.', ar: '<strong>TGF-β = أقوى محفّز للتليّف</strong>؛ متورّط في أمراض ليفية (تصلّب الجلد، التليّف الرئوي الخلالي). ↑mRNA لـTGF-β1 في الجدرات والندبات الضخامية. و<strong>β1/β2 يعزّزان التليّف والتندّب؛ وβ3 قد يحدّ من التندّب.</strong> والجروح الجنينية قليلة TGF-β → التئام بلا ندبة.' }
            ]}
          ]
        },
        {
          type: 'info-box', hy: '★ أنماط البلاعم M1 / M2',
          html: {
            en: `<strong>Macrophage phenotypes (a continuum):</strong> <strong>M1 (classically activated)</strong> by LPS & IFN-γ → release TNF-α, NO, IL-6 (host defense at the cost of collateral tissue damage). <strong>M2 (alternatively activated)</strong> by IL-4 & IL-13 → suppress inflammation/adaptive immunity; key for wound healing, angiogenesis, antiparasitic defense (but linked to allergy, asthma, fibrosis via Th2/IL-4/IL-10). <strong>Inflammatory phase needs M1</strong> (debris scavenging, pathogen killing); <strong>proliferative phase is M2-dominant</strong>. A disturbed M1↔M2 balance drives abnormal healing. Macrophage depletion before injury impairs reepithelialization, granulation, angiogenesis, cytokine production, and myofibroblast contraction — but depletion 9 days after injury has no effect (macrophages not needed late).`,
            ar: `<strong>أنماط البلاعم (طيف متّصل):</strong> <strong>M1 (التفعيل الكلاسيكي)</strong> بـLPS وIFN-γ → يُحرّر TNF-α وNO وIL-6 (دفاع مضيف على حساب أذية نسيجية جانبية). و<strong>M2 (التفعيل البديل)</strong> بـIL-4 وIL-13 → يكبت الالتهاب/المناعة التكيّفية؛ محوري للالتئام والتولّد الوعائي والدفاع ضدّ الطفيليات (لكنه مرتبط بالحساسية والربو والتليّف عبر Th2/IL-4/IL-10). و<strong>الطور الالتهابي يحتاج M1</strong> (كنس الحطام وقتل الممرضات)؛ و<strong>الطور التكاثري يسيطر فيه M2</strong>. واختلال توازن M1↔M2 يقود الالتئام الشاذ. واستنزاف البلاعم قبل الإصابة يُضعِف التظهّر والتحبّب والتولّد الوعائي وإنتاج السيتوكينات وتقلّص الأرومات العضلية — لكن استنزافها بعد 9 أيام لا أثر له (لا تُحتاج متأخّراً).`
          }
        }
      ]
    },

    /* ===================== 5) الخلايا الالتهابية ===================== */
    {
      id: 'cells-inflam',
      title: { en: 'Cells of the Inflammatory Phase', ar: 'خلايا الطور الالتهابي' },
      intro: { en: 'Source: Sabiston 22e, Ch.23 — PMNs/neutrophils & macrophages.', ar: 'المصدر: Sabiston ط22، فصل 23 — العَدِلات والبلاعم.' },
      blocks: [
        {
          type: 'card', hy: '★ العَدِلات (PMNs)',
          title: { en: 'Polymorphonuclear cells / neutrophils', ar: 'العَدِلات (PMNs)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Recruited by ↑permeability + chemotactic factors → diapedesis into the wound; they release lysosomal contents (elastase, proteases) into the ECM to ease migration. Movement needs sequential adhesive/deadhesive interactions of <strong>β1 & β2 integrins</strong> with ECM (fibronectin); four motility phases: adhesion, spreading, contractility/traction, retraction.', ar: 'تُجنَّد بـ↑النفوذية + عوامل الانجذاب → انسلال إلى الجرح؛ وتُحرّر محتويات الجُسيمات الحالّة (إيلاستاز، بروتيازات) في المطرس لتسهيل الهجرة. والحركة تحتاج تفاعلات لاصقة/مزيلة للالتصاق متعاقبة لـ<strong>الإنتغرينات β1 وβ2</strong> مع المطرس (فيبرونكتين)؛ وأربعة أطوار للحركة: التصاق، انبساط، تقلّص/جرّ، انكماش.' },
              { en: 'The chemotaxin signals through receptors on the PMN surface (signal transduction). Bacterial tripeptides such as <strong>N-formyl-methionyl-leucyl-phenylalanine (fMLP)</strong> bind and raise cyclic AMP, but at maximal receptor occupancy superoxide output peaks instead. Functional activation after entry into the wound can switch on new surface antigens, ↑cytotoxicity, and ↑cytokine output.', ar: 'يُرسِل الجاذب الكيميائي إشاراته عبر مستقبلات على سطح العَدِلة (تنبيغ إشاري). والثلاثيات الببتيدية الجرثومية مثل <strong>N-فورميل-ميثيونيل-ليوسيل-فينيل ألانين (fMLP)</strong> ترتبط وترفع AMP الحلقي، لكن عند الإشغال الأقصى للمستقبل يبلغ إنتاج الفائق أكسيد ذروته بدلاً من ذلك. والتفعيل الوظيفي بعد الدخول للجرح قد يُشغِّل مستضدّات سطحية جديدة و↑سمّية خلوية و↑إفراز سيتوكينات.' },
              { en: 'Recognize opsonized bacteria via receptors for <strong>IgG (Fc) and complement C3b/C3bi (CR1, CR3)</strong> → phagocytosis. When stimulated they express more CR1/CR3. They generate free oxygen radicals via NADPH: O₂⁻ → (superoxide dismutase) → H₂O₂ → (myeloperoxidase) → hypochlorous acid; iron-catalyzed H₂O₂ + O₂⁻ → hydroxyl radical (OH·) — bactericidal but toxic to neutrophils & viable tissue.', ar: 'تتعرّف الجراثيم المُطهّاة عبر مستقبلات <strong>IgG (Fc) والمتمّمة C3b/C3bi (CR1، CR3)</strong> → بلعمة. وعند التحفيز تُبدي مزيداً من CR1/CR3. وتولّد جذوراً أكسجينية حرّة عبر NADPH: O₂⁻ ← (ديسموتاز الفائق) ← H₂O₂ ← (ميلوبيروكسيداز) ← حمض هيبوكلوروز؛ وبتحفيز الحديد H₂O₂ + O₂⁻ ← جذر هيدروكسيل (OH·) — مبيد للجراثيم لكنه سامّ للعَدِلات والنسيج الحيّ.' },
              { en: '<strong>Each PMN survives ≤24 h</strong>; migration stops within days once contamination is controlled, then macrophages replace them. <strong>PMNs are NOT essential for healing</strong> — macrophages can take over phagocytosis/antimicrobial roles, and sterile incisions heal normally without them. Persistent contamination → sustained PMN influx → prolonged inflammation, tissue destruction, abscess, possible systemic infection.', ar: '<strong>كل عَدِلة تعيش ≤24 سا</strong>؛ وتتوقّف الهجرة خلال أيام بعد ضبط التلوّث، ثم تحلّ البلاعم محلّها. و<strong>العَدِلات غير ضرورية للالتئام</strong> — فالبلاعم تتولّى البلعمة/الدور المضاد للجراثيم، والشقوق المعقّمة تلتئم طبيعياً بدونها. والتلوّث المستمرّ → تدفّق عَدِلات متواصل → التهاب مطوّل، تخريب نسيج، خراج، وإنتان جهازي محتمل.' }
            ]}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ البلاعم — الخلية المفتاحية',
          title: { en: 'Macrophages — the orchestrator', ar: 'البلاعم — المنظّم الرئيسي' },
          blocks: [
            { type: 'paragraph', html: {
              en: `<strong>Macrophages are critical for wound healing</strong> — they orchestrate cytokine release and drive nearly every downstream process. They begin the inflammatory phase in an inflammatory phenotype, then shift to a reparative one toward its end. <strong>Monocyte-derived macrophages appear within 48 h</strong>; meanwhile tissue-resident macrophages (already in skin) drive the initial response. As neutrophils disappear, macrophages become the dominant cell and induce PMN apoptosis.`,
              ar: `<strong>البلاعم حاسمة لالتئام الجرح</strong> — تنظّم تحرير السيتوكينات وتقود تقريباً كل عملية تالية. تبدأ الطور الالتهابي بنمط التهابي ثم تتحوّل لإصلاحي قرب نهايته. و<strong>البلاعم المشتقّة من الوحيدات تظهر خلال 48 سا</strong>؛ بينما البلاعم المقيمة في النسيج (الموجودة أصلاً في الجلد) تقود الاستجابة الأولية. ومع زوال العَدِلات تصبح البلاعم الخلية المسيطرة وتُحرّض موتها المبرمج.` }},
            { type: 'list', style: 'fancy', items: [
              { en: 'Monocyte chemoattractants: bacterial products, C5a, thrombin, fibronectin, collagen, TGF-β, PDGF-BB. Integrin–ECM (fibrin/fibronectin) interaction transforms monocytes into wound macrophages (↑phagocytosis; mRNA for EGR2, c-fos). Receptors for IgG, C3b (CR1/CR3), fibronectin enable recognition/phagocytosis.', ar: 'جاذبات الوحيدات: منتجات جرثومية، C5a، ثرومبين، فيبرونكتين، كولاجين، TGF-β، PDGF-BB. وتفاعل الإنتغرين–المطرس (فيبرين/فيبرونكتين) يحوّل الوحيدات إلى بلاعم جرح (↑بلعمة؛ mRNA لـEGR2 وc-fos). ومستقبلات IgG وC3b (CR1/CR3) والفيبرونكتين تتيح التعرّف/البلعمة.' },
              { en: 'LPS activates monocytes to release free radicals & cytokines that mediate angiogenesis/fibroplasia; IL-2 potentiates free-radical & bactericidal activity. Activated macrophages produce <strong>nitric oxide (NO)</strong>. Phospholipase induction → thromboxane A2, PGF2α, leukotrienes B4/C4, 15- & 5-HETE; <strong>leukotriene B4</strong> is a potent neutrophil chemotaxin.', ar: 'LPS يفعّل الوحيدات لتحرير جذور حرّة وسيتوكينات تتوسّط التولّد الوعائي/التليّف؛ وIL-2 يعزّز نشاط الجذور والإبادة الجرثومية. والبلاعم المفعَّلة تنتج <strong>أكسيد النيتريك (NO)</strong>. وتحريض الفوسفوليباز → ثرومبوكسان A2، PGF2α، ليكوترينات B4/C4، 15- و5-HETE؛ و<strong>ليكوترين B4</strong> جاذب قوي للعَدِلات.' },
              { en: 'Macrophages release <strong>MMPs (MMP-1, -2, -3, -9)</strong> that degrade the ECM — essential for clearing foreign material, cell movement, and ECM turnover; this is cyclic-AMP–dependent and <strong>blocked by NSAIDs or glucocorticoids</strong>. Colchicine and retinoic acid also decrease collagenase production.', ar: 'تُحرّر البلاعم <strong>MMPs (MMP-1، -2، -3، -9)</strong> التي تحلّل المطرس — وهي أساسية لإزالة المواد الأجنبية وحركة الخلايا وتجديد المطرس؛ معتمدة على AMP الحلقي و<strong>تُثبَّط بمضادات الالتهاب اللاستيرويدية أو القشرانيات</strong>. والكولشيسين وحمض الريتينويك يُنقصان إنتاج الكولاجيناز أيضاً.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 6) الطور التكاثري والتولّد الوعائي ===================== */
    {
      id: 'proliferation',
      title: { en: 'Proliferative Phase & Angiogenesis', ar: 'الطور التكاثري والتولّد الوعائي' },
      intro: { en: 'Source: Sabiston 22e, Ch.23 — Proliferative Phase / Angiogenesis.', ar: 'المصدر: Sabiston ط22، فصل 23 — الطور التكاثري / التولّد الوعائي.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `As hemostasis and inflammation resolve, the wound is rebuilt through <strong>angiogenesis, fibroplasia, and epithelialization</strong>. The hallmark is <strong>granulation tissue</strong> — a capillary bed plus fibroblasts, macrophages, and a loose mesh of collagen, fibronectin, and hyaluronic acid. Growth factors that boost granulation/fibroplasia (by adenoviral transfer, topical, or subcutaneous delivery) include <strong>PDGF, TGF-β, KGF, VEGF, and EGF</strong>.`,
            ar: `مع انحسار الإرقاء والالتهاب، يُعاد بناء الجرح عبر <strong>التولّد الوعائي والتليّف والتظهّر البشري</strong>. والسِّمة المميّزة هي <strong>النسيج الحُبيبي</strong> — سرير شعري مع أرومات ليفية وبلاعم وشبكة رخوة من الكولاجين والفيبرونكتين وحمض الهيالورونيك. وعوامل النمو التي تعزّز التحبّب/التليّف (بالنقل الفيروسي الغدّي أو الموضعي أو تحت الجلد) تشمل <strong>PDGF وTGF-β وKGF وVEGF وEGF</strong>.`
          }
        },
        {
          type: 'card', hy: '★ آلية التولّد الوعائي',
          title: { en: 'Angiogenesis — new vessel formation', ar: 'التولّد الوعائي — تشكّل أوعية جديدة' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'After injury the endothelium contacts soluble factors and adhering blood cells, which <strong>upregulate surface adhesion molecules such as VCAM-1 (vascular cell adhesion molecule-1)</strong>. Activated endothelial cells then degrade the basement membrane of postcapillary venules → migrate through the gap → divide to form tubules/lumina → basement-membrane redeposition → capillary maturation. Matrix-degrading enzymes (plasmin, MMPs) open the path; migration is promoted by <strong>FGF, PDGF, TGF-β</strong>.', ar: 'بعد الإصابة تتماسّ البطانة مع عوامل ذائبة وخلايا دم ملتصقة، فترتفع <strong>جزيئات الالتصاق السطحية مثل VCAM-1 (جزيء التصاق الخلية الوعائية-1)</strong>. ثم تحلّل الخلايا البطانية المفعَّلة الغشاء القاعدي للوُرَيدات بعد الشعرية → تهاجر عبر الفجوة → تنقسم لتشكّل أنابيب/لمعات → إعادة ترسيب الغشاء القاعدي → نضج الشعيرة. والإنزيمات الحالّة للمطرس (بلازمين، MMPs) تفتح المسار؛ والهجرة تعزّزها <strong>FGF وPDGF وTGF-β</strong>.' },
              { en: 'Endothelial adhesion molecules: integrin <strong>αvβ3</strong> binds fibrin/fibronectin/fibrinogen (migration along provisional matrix); <strong>PECAM-1</strong> modulates cell-cell contact; β1 integrins stabilize contacts/tight junctions. Some new capillaries differentiate into arterioles/venules; others involute & undergo apoptosis (ingested by macrophages).', ar: 'جزيئات الالتصاق البطانية: الإنتغرين <strong>αvβ3</strong> يرتبط بالفيبرين/الفيبرونكتين/الفيبرينوجين (هجرة على المطرس المؤقّت)؛ و<strong>PECAM-1</strong> ينظّم التماس بين الخلايا؛ والإنتغرينات β1 تثبّت التماسّات/الوصلات المُحكَمة. وبعض الشعيرات الجديدة تتمايز لشُرينات/وُرَيدات؛ وأخرى تضمر وتخضع للموت المبرمج (تبتلعها البلاعم).' }
            ]}
          ]
        },
        {
          type: 'table', hy: '★★ المنظّمات الوعائية (VEGF, FGF)',
          caption: { en: 'Angiogenic regulators', ar: 'منظّمات التولّد الوعائي' },
          headers: [ { en: 'Factor', ar: 'العامل' }, { en: 'Notes', ar: 'ملاحظات' } ],
          rows: [
            [ { en: 'VEGF (PDGF family)', ar: 'VEGF (عائلة PDGF)' }, { en: 'Potent; from keratinocytes, macrophages, endothelium, platelets, fibroblasts. Induced by cell disruption & hypoxia. Family: A, B, C, D, E + placental GF. VEGF-A binds Flt-1 (VEGFR-1, vessel organization) & KDR (VEGFR-2, endothelial chemotaxis/proliferation). Restores angiogenesis in diabetic ischemic limbs but exogenous VEGF can cause leak/disorganized vessels', ar: 'قوي؛ من الخلايا القرنية والبلاعم والبطانة والصفيحات والأرومات الليفية. يُحرَّض بتمزّق الخلايا ونقص الأكسجة. العائلة: A، B، C، D، E + عامل النمو المشيمي. وVEGF-A يرتبط بـFlt-1 (VEGFR-1، تنظيم الأوعية) وKDR (VEGFR-2، انجذاب/تكاثر بطاني). يستعيد التولّد الوعائي في أطراف السكري المُقفِرة لكن VEGF الخارجي قد يسبّب تسرّباً/أوعية فوضوية' } ],
            [ { en: 'VEGF-C / PlGF', ar: 'VEGF-C / PlGF' }, { en: 'VEGF-C: mainly from macrophages, important in inflammatory phase (via VEGFR-3, also VEGFR-2 → ↑permeability); accelerates healing in diabetic mice. Placental GF: ↑after wounding, works synergistically with VEGF', ar: 'VEGF-C: أساساً من البلاعم، مهمّ في الطور الالتهابي (عبر VEGFR-3، وأيضاً VEGFR-2 → ↑نفوذية)؛ يُسرّع الالتئام في فئران السكري. وعامل النمو المشيمي: ↑بعد الجرح، يعمل تآزرياً مع VEGF' } ],
            [ { en: 'FGF-1 & FGF-2', ar: 'FGF-1 وFGF-2' }, { en: 'Acidic & basic FGF from disrupted parenchyma; early angiogenesis stimulants. <strong>FGF-2 gives the initial stimulus in the first 3 days; VEGF takes over days 4–7</strong> (dose-dependent)', ar: 'FGF الحمضي والقاعدي من النسيج المتمزّق؛ محفّزات باكرة للتولّد الوعائي. <strong>FGF-2 يعطي التحفيز الأولي في أول 3 أيام؛ وVEGF يتولّى الأيام 4–7</strong> (معتمد على الجرعة)' } ],
            [ { en: 'TNF-α & HIF-1', ar: 'TNF-α وHIF-1' }, { en: 'TNF-α chemotactic for endothelium, promotes tube formation, may act via inducing HIF-1; regulates hypoxia-responsive genes (iNOS, VEGF). Positive NO↔VEGF interaction (each enhances the other)', ar: 'TNF-α جاذب للبطانة، يعزّز تشكّل الأنبوب، قد يعمل بتحريض HIF-1؛ ينظّم جينات الاستجابة لنقص الأكسجة (iNOS، VEGF). وتفاعل إيجابي NO↔VEGF (كلٌّ يعزّز الآخر)' } ],
            [ { en: 'Others', ar: 'أخرى' }, { en: 'TGF-α & EGF stimulate endothelial proliferation; TGF-β signals fibroblasts to make FGFs; angiogenin, IL-8, lactic acid, fibronectin, hyaluronic acid, collagen all promote angiogenesis. <strong>Heparin</strong> stimulates capillary endothelial migration and binds a whole group of angiogenic factors with high affinity', ar: 'TGF-α وEGF يحفّزان التكاثر البطاني؛ TGF-β يُشير للأرومات الليفية لصنع FGFs؛ وأنجيوجينين وIL-8 وحمض اللبن والفيبرونكتين وحمض الهيالورونيك والكولاجين تعزّز التولّد الوعائي. و<strong>الهيبارين</strong> يحفّز هجرة البطانة الشعرية ويرتبط بمجموعة كاملة من عوامل التولّد الوعائي بشغف عالٍ' } ]
          ]
        }
      ]
    },

    /* ===================== 7) خلايا التكاثر والحاجز الجلدي ===================== */
    {
      id: 'cells-prolif',
      title: { en: 'Proliferative Cells, Barrier & Epithelialization', ar: 'خلايا التكاثر والحاجز والتظهّر البشري' },
      intro: { en: 'Source: Sabiston 22e, Ch.23 — lymphocytes, fibroblasts, keratinocytes, skin barrier & reepithelialization.', ar: 'المصدر: Sabiston ط22، فصل 23 — اللمفاويات، الأرومات الليفية، الخلايا القرنية، الحاجز الجلدي وإعادة التظهّر.' },
      blocks: [
        {
          type: 'card', hy: '★ اللمفاويات',
          title: { en: 'Lymphocytes', ar: 'اللمفاويات' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>T cells appear by day 5, peak day 7</strong>. B cells mainly downregulate inflammation as the wound closes. Lymphocytes stimulate fibroblasts (IL-2, fibroblast-activating factor) but also secrete inhibitory cytokines (TGF-β, TNF-α, IFN-γ).', ar: '<strong>الخلايا T تظهر باليوم 5 وذروتها اليوم 7</strong>. والخلايا B أساساً تخفّض الالتهاب مع إغلاق الجرح. واللمفاويات تحفّز الأرومات الليفية (IL-2، عامل تفعيل الأرومات) لكنها تفرز أيضاً سيتوكينات مثبّطة (TGF-β، TNF-α، IFN-γ).' },
              { en: 'T cells produce <strong>IFN-γ</strong>, which makes macrophages release TNF-α & IL-1, decreases prostaglandin synthesis, suppresses collagen synthesis, and inhibits macrophage exodus. IFN-γ is an important mediator of <strong>chronic non-healing wounds</strong>. Drugs that suppress T-cell function (<strong>steroids, cyclosporine, tacrolimus</strong>) impair healing — likely by inhibiting the proliferative phase.', ar: 'الخلايا T تنتج <strong>IFN-γ</strong> الذي يجعل البلاعم تُحرّر TNF-α وIL-1، ويُنقص تصنيع البروستاغلاندين، ويكبت تصنيع الكولاجين، ويمنع خروج البلاعم. وIFN-γ وسيط مهمّ في <strong>الجروح المزمنة غير الملتئمة</strong>. والأدوية الكابتة لوظيفة الخلايا T (<strong>الستيرويدات، السيكلوسبورين، التاكروليموس</strong>) تُضعِف الالتئام — غالباً بتثبيط الطور التكاثري.' }
            ]}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ الأرومات الليفية وطور الكمون',
          title: { en: 'Fibroblasts & the lag phase', ar: 'الأرومات الليفية وطور الكمون' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Differentiate from resting mesenchymal cells locally (they do NOT arrive by diapedesis). After macrophage/platelet cytokine stimulation, the G0-arrested fibroblast replicates. Platelet TGF-β stimulates proliferation indirectly (by releasing PDGF); fibroblasts can self-stimulate (autocrine FGF-2). They need EGF/IGF-1 to keep proliferating but do NOT need growth factors to survive.', ar: 'تتمايز من خلايا مَتوسّطة ساكنة موضعياً (لا تصل بالانسلال). وبعد تحفيز سيتوكينات البلاعم/الصفيحات، تتكاثر الأرومة المتوقّفة في G0. وTGF-β الصفيحي يحفّز التكاثر بشكل غير مباشر (بتحرير PDGF)؛ والأرومات تحفّز نفسها ذاتياً (FGF-2). وتحتاج EGF/IGF-1 لمواصلة التكاثر لكنها لا تحتاج عوامل نمو للبقاء.' },
              { en: 'Primary function = <strong>synthesize collagen</strong> (begins during the cellular phase of inflammation). The delay before collagen appears — generally <strong>3–5 days (the "lag phase")</strong> — reflects the time for mesenchymal cells to differentiate. Chemoattractants for fibroblasts: PDGF, TGF-β, C5 fragments, thrombin, TNF-α, eicosanoids, elastin fragments, leukotriene B4, collagen/fibronectin fragments.', ar: 'الوظيفة الأساسية = <strong>تصنيع الكولاجين</strong> (يبدأ خلال الطور الخلوي للالتهاب). والتأخّر قبل ظهور الكولاجين — عموماً <strong>3–5 أيام («طور الكمون»)</strong> — يعكس زمن تمايز الخلايا المتوسّطة. وجاذبات الأرومات: PDGF، TGF-β، شُدف C5، ثرومبين، TNF-α، إيكوسانويدات، شُدف إيلاستين، ليكوترين B4، شُدف كولاجين/فيبرونكتين.' },
              { en: 'Collagen synthesis rate declines after 4 weeks, eventually balancing destruction by collagenase (MMP-1) → wound enters collagen maturation (months–years). Glycoprotein/mucopolysaccharide levels fall and new capillaries regress, changing the wound’s appearance and increasing its strength.', ar: 'يتراجع معدّل تصنيع الكولاجين بعد 4 أسابيع، ويتوازن أخيراً مع تحطيمه بالكولاجيناز (MMP-1) → يدخل الجرح نضج الكولاجين (أشهر–سنوات). وتنخفض مستويات البروتين السكري/عديد السكاريد المخاطي وتتراجع الشعيرات الجديدة، فيتغيّر مظهر الجرح وتزداد قوته.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ الخلايا القرنية (Keratinocytes)',
          title: { en: 'Keratinocytes — active immune cells', ar: 'الخلايا القرنية — خلايا مناعية نشطة' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Not passive — they express pattern-recognition receptors (PRRs) & cytokine receptors, detect PAMPs (LPS, viral RNA/DNA), and secrete antimicrobial peptides (AMPs) and cytokines. After injury they secrete type I IFNs (IFN-α, IFN-β, IFN-ε): <strong>IFN-ε initiates early inflammation and polarizes wound macrophages toward M1</strong>.', ar: 'ليست سلبية — تُبدي مستقبلات تمييز الأنماط (PRRs) ومستقبلات سيتوكينات، تكشف PAMPs (LPS، RNA/DNA فيروسي)، وتفرز ببتيدات مضادة للجراثيم (AMPs) وسيتوكينات. وبعد الإصابة تفرز IFN من النمط I (IFN-α، IFN-β، IFN-ε): <strong>وIFN-ε يبدأ الالتهاب الباكر ويستقطب بلاعم الجرح نحو M1</strong>.' },
              { en: 'Release IL-1, IL-6, IL-8, TNF-α (recruit immune cells); IL-7 & IL-15 (T-cell growth factors); CXCL1 & CXCL5 (recruit neutrophils/macrophages on mechanical injury); CCL20 (adaptive immune cells). They also communicate via extracellular vesicles/exosomes (miRNA) influencing macrophage M1↔M2 plasticity. Overproduction → dysregulated inflammation & poor healing (e.g., diabetic wounds).', ar: 'تُحرّر IL-1 وIL-6 وIL-8 وTNF-α (تجنيد خلايا مناعية)؛ وIL-7 وIL-15 (عوامل نمو الخلايا T)؛ وCXCL1 وCXCL5 (تجنيد العَدِلات/البلاعم عند الأذية الميكانيكية)؛ وCCL20 (خلايا المناعة التكيّفية). وتتواصل أيضاً عبر حُويصلات خارج خلوية/إكسوزومات (miRNA) تؤثّر في مرونة البلاعم M1↔M2. والإفراط → التهاب مختلّ والتئام رديء (مثل الجروح السكرية).' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'success', hy: '★ الحاجز وإعادة التظهّر',
          html: {
            en: `<strong>Skin barrier:</strong> tight epithelial junctions provide impermeability; the basement-membrane zone anchors epidermis to dermis via (1) <strong>lamina lucida</strong> (laminin + heparan sulfate), (2) <strong>lamina densa</strong> (type IV collagen), (3) <strong>anchoring fibrils</strong> (type IV collagen); the basal layer attaches by <strong>hemidesmosomes</strong>. <strong>Reepithelialization begins within hours.</strong> Keratinocytes at the basal layer/dermal appendages detach, migrate, proliferate, differentiate, and stratify. Migrating cells dissect eschar from viable tissue, driven by integrins and by epidermal <strong>collagenase (MMP-1) + plasminogen activator</strong>; cells move in a "leapfrog/tumbling" fashion until edges meet. <strong>If the basement-membrane zone is intact, epithelialization is faster</strong>; if not, it is repaired first. EGF, TGF-α, and KGF stimulate the process (topical KGF-2 accelerates it in young & aged animals).`,
            ar: `<strong>الحاجز الجلدي:</strong> الوصلات الظهارية المُحكَمة تمنح عدم النفوذية؛ ومنطقة الغشاء القاعدي ترسو البشرة بالأدمة عبر (1) <strong>الصفيحة الرائقة</strong> (لامينين + هيباران سلفات)، (2) <strong>الصفيحة الكثيفة</strong> (كولاجين نمط IV)، (3) <strong>الليفيات المرساة</strong> (كولاجين نمط IV)؛ والطبقة القاعدية ترتبط بـ<strong>أنصاف الديسموسومات</strong>. و<strong>تبدأ إعادة التظهّر خلال ساعات.</strong> والخلايا القرنية في الطبقة القاعدية/ملحقات الأدمة تنفصل وتهاجر وتتكاثر وتتمايز وتتطبّق. والخلايا المهاجرة تشقّ الجَلَبة عن النسيج الحيّ، مدفوعةً بالإنتغرينات وبـ<strong>الكولاجيناز البشروي (MMP-1) + مفعّل البلازمينوجين</strong>؛ وتتحرّك بنمط «القفز/التدحرج» حتى تلتقي الحواف. و<strong>إن كانت منطقة الغشاء القاعدي سليمة كان التظهّر أسرع</strong>؛ وإلا تُصلَح أولاً. وEGF وTGF-α وKGF تحفّز العملية (وKGF-2 الموضعي يُسرّعها في الحيوانات الفتية والمسنّة).`
          }
        }
      ]
    },

    /* ===================== 8) المطرس والكولاجين وإعادة التشكّل ===================== */
    {
      id: 'matrix',
      title: { en: 'ECM, Collagen, Contraction & Remodeling', ar: 'المطرس والكولاجين والتقلّص وإعادة التشكّل' },
      intro: { en: 'Source: Sabiston 22e, Ch.23 — Maturational/Remodeling Phase (ECM, collagen, elastin, GAGs, contraction, tensile strength).', ar: 'المصدر: Sabiston ط22، فصل 23 — طور النضج/إعادة التشكّل (المطرس، الكولاجين، الإيلاستين، GAGs، التقلّص، قوة الشدّ).' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `The ECM is both a scaffold and an active regulator of cell behavior. Cells make its two macromolecule classes: (1) <strong>GAGs/proteoglycans</strong> (form a hydrated gel ground substance — resists compression, lets nutrients diffuse) and (2) <strong>fibrous proteins</strong> (collagen organizes/strengthens; elastin gives resilience; fibronectin/laminin are adhesive). The wound matrix changes over time (Fig 23.5): the <strong>provisional matrix</strong> (fibrin, fibrinogen, fibronectin, vitronectin) is laid first, then GAGs/proteoglycans, then collagens (the predominant scar protein) as the end result. <strong>Fibronectin + type III collagen form the early matrix; type I collagen accumulates later, tracking the rise in wound-breaking strength.</strong>`,
            ar: `المطرس سقالة ومنظّم فعّال لسلوك الخلايا معاً. والخلايا تصنع فئتي جزيئاته الكبيرة: (1) <strong>GAGs/البروتيوغليكانات</strong> (تشكّل مادة أساسية هلامية مُمَيّهة — تقاوم الضغط وتسمح بانتشار المغذّيات) و(2) <strong>البروتينات الليفية</strong> (الكولاجين ينظّم/يقوّي؛ الإيلاستين يمنح المرونة؛ الفيبرونكتين/اللامينين لاصقان). ويتغيّر مطرس الجرح مع الوقت (الشكل 23.5): يُوضَع <strong>المطرس المؤقّت</strong> (فيبرين، فيبرينوجين، فيبرونكتين، فيترونكتين) أولاً، ثم GAGs/البروتيوغليكانات، ثم الكولاجينات (بروتين الندبة السائد) كنتيجة نهائية. و<strong>الفيبرونكتين + الكولاجين نمط III يشكّلان المطرس المبكر؛ والكولاجين نمط I يتراكم لاحقاً متتبّعاً ارتفاع قوة تمزّق الجرح.</strong>`
          }
        },
        {
          type: 'info-box', hy: '★ التبادلية الديناميكية أرومة↔مطرس + مثال الفيبرين السدّي',
          html: {
            en: `<strong>Fibroblast–ECM signaling is reciprocal:</strong> growth-factor stimulation upregulates integrin receptors, and ligand binding clusters integrins into <strong>focal adhesions</strong>. The extracellular divalent cations <strong>Mg²⁺, Mn²⁺, and Ca²⁺</strong> tune this integrin signaling, probably by inducing conformational changes in the integrins. ECM composition feeds back on the cell: collagenolytic <strong>MMP-1 is induced by IL-1 and downregulated by TGF-β</strong>; plasminogen→plasmin and procollagenase→collagenase activation degrades matrix and frees cells to migrate (the same matrix modulation lets neoplastic cells lose anchorage and metastasize). <strong>Clinical example:</strong> commercial <strong>fibrin sealant</strong> (≈10× the fibrin of plasma → airtight/waterproof seal) can act as a mechanical barrier that inhibits early cell-mediated repair, but <strong>supplementing it with TGF-β reverses that inhibition and raises tensile strength above sutured wounds</strong> — via better cell migration, faster sealant clearance, suppression of gelatinase (MMP-9), and enhanced ECM synthesis.`,
            ar: `<strong>الإشارات بين الأرومة الليفية والمطرس متبادلة:</strong> تحفيز عوامل النمو يرفع مستقبلات الإنتغرين، وارتباط الربيطة يحشد الإنتغرينات في <strong>تماسّات بؤرية</strong>. والكاتيونات ثنائية التكافؤ خارج الخلوية <strong>Mg²⁺ وMn²⁺ وCa²⁺</strong> تضبط هذه الإشارة، غالباً بإحداث تغيّرات توافقية في الإنتغرينات. وتركيب المطرس يرتدّ على الخلية: <strong>MMP-1 الحالّ للكولاجين يُحرَّض بـIL-1 ويُخفَّض بـTGF-β</strong>؛ وتفعيل البلازمينوجين→بلازمين والبروكولاجيناز→كولاجيناز يحلّل المطرس ويحرّر الخلايا للهجرة (وتعديل المطرس ذاته يتيح للخلايا الورمية فقد التثبيت والانتقال). <strong>مثال سريري:</strong> <strong>الفيبرين السدّي</strong> التجاري (≈10× فيبرين البلازما → ختم كتيم/مقاوم للماء) قد يعمل حاجزاً ميكانيكياً يثبّط الإصلاح الخلوي الباكر، لكن <strong>تدعيمه بـTGF-β يعكس هذا التثبيط ويرفع قوة الشدّ فوق الجروح المخيطة</strong> — عبر هجرة خلوية أفضل، إزالة أسرع للسدّ، كبت الجيلاتيناز (MMP-9)، وتعزيز تصنيع المطرس.`
          }
        },
        {
          type: 'table', hy: '★★ أنماط الكولاجين',
          caption: { en: 'Collagen types (≥20 exist; 25% of total mammalian protein)', ar: 'أنماط الكولاجين (≥20 نمطاً؛ 25% من بروتين الثدييات الكلي)' },
          headers: [ { en: 'Type', ar: 'النمط' }, { en: 'Location / role', ar: 'الموقع / الدور' } ],
          rows: [
            [ { en: 'Type I', ar: 'النمط I' }, { en: 'Principal collagen of skin & bone; most common (fibrillar). Skin = ~80% type I + 20% type III in adults', ar: 'الكولاجين الرئيسي للجلد والعظم؛ الأشيع (ليفي). الجلد = ~80% نمط I + 20% نمط III في البالغين' } ],
            [ { en: 'Type III', ar: 'النمط III' }, { en: 'Greater in newborns & early wound healing; fibrillar', ar: 'أكثر في حديثي الولادة والالتئام المبكر؛ ليفي' } ],
            [ { en: 'Types I, II, III, V, XI', ar: 'الأنماط I، II، III، V، XI' }, { en: 'Main constituents of connective tissue', ar: 'المكوّنات الرئيسية للنسيج الضامّ' } ],
            [ { en: 'Types IX, XII', ar: 'الأنماط IX، XII' }, { en: 'Fibril-associated; on fibril surface, link fibrils to each other & to ECM', ar: 'مرتبطة بالليفيات؛ على سطح الليفيات، تربطها ببعضها وبالمطرس' } ],
            [ { en: 'Type IV', ar: 'النمط IV' }, { en: 'Network-forming; meshlike, major part of mature basal lamina (interrupted helix → bends)', ar: 'مكوِّن للشبكة؛ شبكي، جزء رئيسي من الصفيحة القاعدية الناضجة (لولب متقطّع → ينثني)' } ],
            [ { en: 'Type VII', ar: 'النمط VII' }, { en: 'Network-forming; dimers form anchoring fibrils attaching basal lamina to connective tissue (abundant in skin)', ar: 'مكوِّن للشبكة؛ ثنائياته تشكّل ليفيات مرساة تربط الصفيحة القاعدية بالنسيج الضامّ (وفير في الجلد)' } ],
            [ { en: 'Type XVII', ar: 'النمط XVII' }, { en: 'Transmembrane; found in hemidesmosomes', ar: 'عابر للغشاء؛ في أنصاف الديسموسومات' } ],
            [ { en: 'Type XVIII', ar: 'النمط XVIII' }, { en: 'In basal laminae of blood vessels; cleavage of its C-terminus yields endostatin (angiogenesis inhibitor, anticancer)', ar: 'في الصفائح القاعدية للأوعية؛ ويُنتج قطع طرفه C الإندوستاتين (مثبّط للتولّد الوعائي، مضاد سرطان)' } ]
          ]
        },
        {
          type: 'card', hy: '★★ تصنيع الكولاجين وفيتامين C',
          title: { en: 'Collagen synthesis & vitamin C', ar: 'تصنيع الكولاجين وفيتامين C' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Proline-rich, glycine-rich triple helix: 3 α-chains. Pro-α chains made on ribosomes → ER; some prolines/lysines undergo <strong>hydroxylation</strong> (→ hydroxyproline/hydroxylysine) → stable triple helix via interchain H-bonds → procollagen. After secretion, proteases cleave propeptides → monomers self-assemble into fibrils. <strong>Covalent cross-linking of lysines provides tensile strength</strong> (very high in tendon; basketweave in skin to resist multidirectional stress).', ar: 'لولب ثلاثي غنيّ بالبرولين والغليسين: 3 سلاسل α. سلاسل بِرو-α تُصنع على الريبوسومات → الشبكة الهيولية؛ وبعض البرولينات/الليزينات تخضع لـ<strong>الهدرلة</strong> (→ هيدروكسي برولين/ليزين) → لولب ثلاثي مستقرّ بروابط هيدروجينية بين السلاسل → بروكولاجين. وبعد الإفراز، تقصّ البروتيازات الببتيدات الطليعية → مونومرات تتجمّع ذاتياً لليفيات. و<strong>الترابط التشابكي التساهمي لليزينات يمنح قوة الشدّ</strong> (عالية جداً في الوتر؛ ونسيج سلّوي في الجلد لمقاومة الإجهاد متعدّد الاتجاهات).' },
              { en: '<strong>Vitamin C (ascorbic acid) deficiency (scurvy)</strong> prevents proline hydroxylation → unstable helices from defective pro-α chains → gradual loss of preexisting collagen → fragile vessels & loose teeth. <strong>↑Collagen synthesis: vitamin C, TGF-β, IGF-1, IGF-2. ↓Collagen synthesis: IFN-γ (↓type I procollagen mRNA) and glucocorticoids (↓procollagen gene transcription).</strong>', ar: '<strong>عوز فيتامين C (حمض الأسكوربيك) (الإسقربوط)</strong> يمنع هدرلة البرولين → لوالب غير مستقرّة من سلاسل بِرو-α معيبة → فقد تدريجي للكولاجين الموجود → أوعية هشّة وأسنان مُتخلخِلة. و<strong>↑تصنيع الكولاجين: فيتامين C، TGF-β، IGF-1، IGF-2. و↓تصنيع الكولاجين: IFN-γ (↓mRNA بروكولاجين النمط I) والقشرانيات (↓نسخ جين البروكولاجين).</strong>' },
              { en: 'Genetic collagen disorders: <strong>osteogenesis imperfecta</strong> (deletion of one procollagen α1 allele → weak, easily fractured bones); <strong>Ehlers-Danlos syndrome</strong> (type III collagen mutations → fragile skin/vessels, hypermobile joints).', ar: 'اضطرابات الكولاجين الوراثية: <strong>تكوّن العظم الناقص</strong> (حذف أليل α1 للبروكولاجين → عظام ضعيفة سهلة الكسر)؛ و<strong>متلازمة إهلرز-دانلوس</strong> (طفرات الكولاجين نمط III → جلد/أوعية هشّة، مفاصل مفرطة الحركة).' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ الإيلاستين، GAGs، الصفيحة القاعدية',
          title: { en: 'Elastin, GAGs/proteoglycans & basal lamina', ar: 'الإيلاستين وGAGs والصفيحة القاعدية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Elastin</strong> (highly hydrophobic, 750 aa): soluble tropoelastin secreted → lysine cross-links → elastic network; hydrophobic segments give elasticity, alanine/lysine-rich α-helices cross-link. Sheathed by microfibrils (fibrillin — essential for fiber integrity). Made early in life, then stable (turnover ~lifespan). <strong>↑Elastin: IGF-1, TGF-β; ↓elastin: glucocorticoids & basic FGF.</strong> Elastin deficiency → arterial intimal hyperplasia; <strong>fibrillin mutation → Marfan syndrome (aortic rupture risk).</strong>', ar: '<strong>الإيلاستين</strong> (شديد الكره للماء، 750 حمضاً أمينياً): تروبوإيلاستين ذائب يُفرَز → ترابطات ليزين → شبكة مرنة؛ المقاطع الكارهة للماء تمنح المرونة، واللوالب الغنية بالألانين/الليزين تترابط. ومُغلَّف بليفيات دقيقة (فيبريللين — ضروري لسلامة الليف). يُصنع باكراً في الحياة ثم يستقرّ (دوران ~مدى الحياة). و<strong>↑الإيلاستين: IGF-1، TGF-β؛ و↓الإيلاستين: القشرانيات وFGF القاعدي.</strong> وعوز الإيلاستين → فرط تنسّج بطانة الشريان؛ و<strong>طفرة الفيبريللين → متلازمة مارفان (خطر تمزّق الأبهر).</strong>' },
              { en: '<strong>GAGs</strong> (unbranched disaccharide chains, highly negatively charged): 4 types — (1) hyaluronan, (2) chondroitin/dermatan sulfate, (3) heparan sulfate, (4) keratan sulfate. Negative charge attracts Na⁺ → draws water → turgor to resist compression. <strong>Hyaluronan</strong> (simplest, non-sulfated, NOT protein-linked): prevalent in fetal tissue → implicated in <strong>scarless fetal healing</strong>; facilitates cell migration; degraded by hyaluronidase when migration ends.', ar: '<strong>GAGs</strong> (سلاسل ثنائي سكاريد غير متفرّعة، شديدة الشحنة السالبة): 4 أنماط — (1) هيالورونان، (2) كوندرويتين/ديرماتان سلفات، (3) هيباران سلفات، (4) كيراتان سلفات. والشحنة السالبة تجذب Na⁺ → تجذب الماء → احتقان يقاوم الضغط. و<strong>الهيالورونان</strong> (الأبسط، غير مكبرَت، غير مرتبط ببروتين): سائد في النسيج الجنيني → متورّط في <strong>الالتئام الجنيني بلا ندبة</strong>؛ يسهّل هجرة الخلايا؛ ويُحلَّل بالهيالورونيداز عند انتهاء الهجرة.' },
              { en: '<strong>Proteoglycans</strong> (core protein + GAGs): provide hydrated space, form gels regulating cell/molecule movement (e.g., perlecan in glomerular basal lamina — ↓in diabetic albuminuria); bind/modulate growth factors & proteases. <strong>Syndecans</strong> (transmembrane) act as coreceptors in focal adhesions with fibronectin. <strong>Fibronectin</strong>: soluble plasma form (↑clotting/healing/phagocytosis) + insoluble fibrillar form (ECM-deposited; coupled to actin stress fibers → tension).', ar: '<strong>البروتيوغليكانات</strong> (بروتين أساسي + GAGs): توفّر حيّزاً مُمَيّهاً، تشكّل هلامات تنظّم حركة الخلايا/الجزيئات (مثل البيرليكان في الصفيحة القاعدية الكُبيبية — ↓في بيلة الألبومين السكرية)؛ تربط/تعدّل عوامل النمو والبروتيازات. و<strong>السينديكانات</strong> (عابرة للغشاء) مستقبلات مساعدة في التماسّات البؤرية مع الفيبرونكتين. و<strong>الفيبرونكتين</strong>: شكل بلازمي ذائب (↑تخثّر/التئام/بلعمة) + شكل ليفي غير ذائب (يُرسَّب في المطرس؛ مقترن بألياف الأكتين الإجهادية → توتّر).' },
              { en: '<strong>Basal lamina</strong> (40–120 nm): separates cells/epithelia from connective tissue; in skin tethered by anchoring fibrils (basal lamina + collagen = basement membrane). Acts as a molecular filter, selective cell barrier, migration scaffold, and regeneration template. Contains type IV collagen, perlecan, laminin, nidogen (nidogen + perlecan bridge type IV collagen & laminin networks); receptors include integrins & dystroglycan.', ar: '<strong>الصفيحة القاعدية</strong> (40–120 نانومتر): تفصل الخلايا/الظهارات عن النسيج الضامّ؛ وفي الجلد تُربَط بليفيات مرساة (صفيحة قاعدية + كولاجين = الغشاء القاعدي). تعمل مرشّحاً جزيئياً، حاجزاً خلوياً انتقائياً، سقالة هجرة، وقالب تجدّد. تحوي كولاجين نمط IV، بيرليكان، لامينين، نيدوجين (النيدوجين + البيرليكان يجسران شبكتي كولاجين IV واللامينين)؛ والمستقبلات تشمل الإنتغرينات والديستروغليكان.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ تحلّل المطرس وتقلّص الجرح',
          title: { en: 'ECM degradation & wound contraction', ar: 'تحلّل المطرس وتقلّص الجرح' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Regulated ECM turnover is essential. Secreted proteases (<strong>MMPs, serine proteases</strong>) degrade ECM to clear a path, expose binding sites, aid detachment, and release migration-promoting signals. Tightly regulated: many secreted as inactive precursors, activated only when/where needed; cell-surface receptors localize them; <strong>TIMPs (tissue inhibitors of metalloproteinase)</strong> block their activity. (Same matrix modulation appears in tumor metastasis.)', ar: 'تجديد المطرس المنظَّم أساسي. والبروتيازات المُفرَزة (<strong>MMPs، بروتيازات سيرينية</strong>) تحلّل المطرس لفتح مسار، كشف مواقع ربط، تسهيل الانفصال، وتحرير إشارات معزّزة للهجرة. ومنظَّمة بإحكام: كثير منها يُفرَز كسلائف غير فعّالة، تُفعَّل فقط حيث/متى تُحتاج؛ ومستقبلات السطح توطّنها؛ و<strong>TIMPs (مثبّطات النسيج للمعدنية)</strong> تحجب نشاطها. (ويظهر تعديل المطرس نفسه في النقائل الورمية.)' },
              { en: '<strong>Wound contraction</strong> = centripetal movement of full-thickness surrounding skin (reduces disorganized scar). <strong>Contracture</strong> = pathologic constriction/loss of function (e.g., scar crossing a joint, ectropion of eyelid/mouth) when excess scar exceeds normal contraction. Driven by <strong>myofibroblasts</strong> — stimulated fibroblasts expressing <strong>α-smooth-muscle actin in stress fibers</strong> (appears day 6, persists ~15 days, gone by 4 weeks → apoptosis). Colchicine (blocks microtubules) and cytochalasin D (blocks microfilaments) abolish contraction; placing the stimulated cell in a <strong>fibroblast-populated collagen lattice</strong> makes it contract even faster. The actin microfilaments line up along the cell’s long axis and attach to ECM via dense bodies; the <strong>fibronexus</strong> is the trans-membrane junction that physically links the intracellular cytoskeleton to the extracellular matrix. Myofibroblasts abound in fibrotic disease (cirrhosis, renal/pulmonary fibrosis, Dupuytren contracture, desmoplasia).', ar: '<strong>تقلّص الجرح</strong> = حركة مركزية للجلد المحيط كامل الثخانة (يُقلّل الندبة الفوضوية). و<strong>التقفّع</strong> = تضيّق مرضي/فقد وظيفة (مثل ندبة تعبر مفصلاً، شتر جفن/فم) حين تتجاوز الندبة الزائدة التقلّص الطبيعي. تقوده <strong>الأرومات الليفية العضلية</strong> — أرومات مُحفَّزة تُبدي <strong>أكتين العضل الأملس α في ألياف إجهادية</strong> (يظهر اليوم 6، يدوم ~15 يوماً، يزول بـ4 أسابيع → موت مبرمج). والكولشيسين (يثبّط الأنيبيبات) وسيتوكالازين D (يثبّط الخييطات الدقيقة) يُلغيان التقلّص؛ ووضع الخلية المُحفَّزة في <strong>شبكة كولاجين مأهولة بالأرومات الليفية</strong> يجعلها تتقلّص أسرع. وخييطات الأكتين تصطفّ على المحور الطولي للخلية وترتبط بالمطرس عبر أجسام كثيفة؛ و<strong>الفيبرونكسوس (fibronexus)</strong> هو الوصلة العابرة للغشاء التي تربط الهيكل الخلوي الداخلي بالمطرس خارج الخلوي فيزيائياً. وتكثر الأرومات العضلية في الأمراض الليفية (تشمّع، تليّف كلوي/رئوي، تقفّع دوبويتران، تفاعل صَلِب).' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'warning', hy: '★★ قوة الشدّ — احفظ الأرقام',
          html: {
            en: `As fibroblasts decrease, the dense capillary network regresses. <strong>Wound strength rises rapidly within 1–6 weeks, then plateaus up to 1 year.</strong> Compared with unwounded skin, <strong>scar tensile strength is only ~30%</strong>. A breaking-strength increase occurs after ~<strong>day 21</strong>, mostly from cross-linking — but cross-linking also makes the scar <strong>more brittle and less elastic</strong> than normal skin. The healed epidermodermal interface lacks <strong>rete pegs</strong>, so the neoepidermis is fragile and prone to avulsion after minor trauma.`,
            ar: `مع نقص الأرومات الليفية تتراجع الشبكة الشعرية الكثيفة. و<strong>ترتفع قوة الجرح بسرعة خلال 1–6 أسابيع، ثم تستقرّ حتى سنة.</strong> ومقارنةً بالجلد السليم، <strong>قوة شدّ الندبة ~30% فقط</strong>. وتحدث زيادة قوة التمزّق بعد ~<strong>اليوم 21</strong>، أساساً من الترابط التشابكي — لكن الترابط يجعل الندبة أيضاً <strong>أهشّ وأقلّ مرونة</strong> من الجلد الطبيعي. والوصلة البشرية-الأدمية الملتئمة تفتقر لـ<strong>الرواسي الشبكية (rete pegs)</strong>، فالبشرة الجديدة هشّة وعرضة للانخلاع بعد رضّ بسيط.`
          }
        }
      ]
    },

    /* ===================== 9) الندبات الضخامية والجدرات ===================== */
    {
      id: 'abnormal',
      title: { en: 'Hypertrophic Scars & Keloids', ar: 'الندبات الضخامية والجدرات' },
      intro: { en: 'Source: Sabiston 22e, Ch.23 — Abnormal Wound Healing / Hypertrophic Scars & Keloids (Box 23.1, Table 23.1).', ar: 'المصدر: Sabiston ط22، فصل 23 — الالتئام الشاذ / الندبات الضخامية والجدرات (Box 23.1، جدول 23.1).' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Both are <strong>proliferative scars with excessive net collagen deposition</strong>. Intrinsic factors impairing repair include age, diabetes, chemotherapy, atherosclerosis, obesity, and smoking. The distinction is high-yield and below.`,
            ar: `كلاهما <strong>ندبة تكاثرية مع ترسّب كولاجين صافٍ مفرط</strong>. والعوامل الذاتية المُضعِفة للالتئام تشمل العمر، السكري، العلاج الكيميائي، التصلّب العصيدي، البدانة، والتدخين. والتمييز عالي العائد ومذكور أدناه.`
          }
        },
        {
          type: 'table', hy: '★★ الجدرة مقابل الندبة الضخامية',
          caption: { en: 'Keloid vs hypertrophic scar', ar: 'الجدرة مقابل الندبة الضخامية' },
          headers: [ { en: 'Feature', ar: 'الميزة' }, { en: 'Hypertrophic scar', ar: 'ندبة ضخامية' }, { en: 'Keloid', ar: 'جدرة' } ],
          rows: [
            [ { en: 'Borders', ar: 'الحدود' }, { en: 'Stays WITHIN original wound', ar: 'تبقى ضمن الجرح الأصلي' }, { en: 'Grows BEYOND wound borders', ar: 'تنمو خارج حدود الجرح' } ],
            [ { en: 'Course', ar: 'السير' }, { en: 'Frequently regresses spontaneously (reversible)', ar: 'تتراجع تلقائياً غالباً (قابلة للعكس)' }, { en: 'Rarely regresses; unpredictable, often refractory', ar: 'نادراً تتراجع؛ غير متوقّعة، غالباً عنيدة' } ],
            [ { en: 'Epidemiology', ar: 'الوبائيات' }, { en: 'Often after burns / insufficient resurfacing / prolonged inflammation', ar: 'غالباً بعد الحروق / تغطية ناقصة / التهاب مطوّل' }, { en: '15–20% of Blacks, Asians, Hispanics; genetic/multigenetic susceptibility', ar: '15–20% من السود والآسيويين واللاتينيين؛ قابلية وراثية/متعدّدة الجينات' } ],
            [ { en: 'Typical sites', ar: 'المواقع النمطية' }, { en: 'Flexor surfaces, across muscle-parallel scars', ar: 'سطوح العطف، ندبات موازية للعضل' }, { en: 'Above clavicles, trunk, upper extremities, face (sternum/earlobe/shoulder)', ar: 'فوق الترقوتين، الجذع، الطرفان العلويان، الوجه (القص/شحمة الأذن/الكتف)' } ],
            [ { en: 'Histology — collagen', ar: 'النسيج — الكولاجين' }, { en: 'Well-organized type III; islands of fibroblasts + small vessels + collagen throughout dermis', ar: 'نمط III منظّم جيداً؛ جزر من أرومات ليفية + أوعية صغيرة + كولاجين عبر الأدمة' }, { en: 'Disorganized type I + III bundles; thick acellular nodules in deep dermis, paucity of central cells', ar: 'حُزَم نمط I + III فوضوية؛ عُقيدات لاخلوية ثخينة في عمق الأدمة، قلة خلايا مركزية' } ],
            [ { en: 'Drivers', ar: 'المحرّكات' }, { en: 'Skin tension + stimulatory growth factors (reversible when removed)', ar: 'شدّ الجلد + عوامل نمو محفّزة (يُعكَس بزوالها)' }, { en: 'Genetically predisposed, irreversibly switched on by TGF-β; ↑collagen synthesis, ↓degradation', ar: 'استعداد وراثي، يُشغَّل لا رجعياً بـTGF-β؛ ↑تصنيع كولاجين، ↓تحلّل' } ]
          ]
        },
        {
          type: 'info-box', hy: '★ MMPs والإجهاد الميكانيكي',
          html: {
            en: `In these scars, <strong>MMP-1 (collagenase) and MMP-9 (gelatinase, early repair) are DECREASED, while MMP-2 (gelatinase, late remodeling) is significantly ELEVATED</strong>. Blocking TGF-β with antibodies decreases scar fibrosis. <strong>Increased mechanical stress at the wound bed promotes hypertrophic scarring</strong> via mechanotransduction. Scars <strong>perpendicular to underlying muscle fibers</strong> are flatter/narrower (edges reapproximate on contraction), whereas <strong>parallel</strong> scars gape → more tension and scar — so elective incisions are oriented to minimize tension.`,
            ar: `في هذه الندبات، <strong>MMP-1 (كولاجيناز) وMMP-9 (جيلاتيناز، إصلاح مبكر) منخفضان، بينما MMP-2 (جيلاتيناز، تشكّل متأخّر) مرتفع بوضوح</strong>. وحجب TGF-β بالأضداد يُنقص تليّف الندبة. و<strong>زيادة الإجهاد الميكانيكي في قاع الجرح تعزّز التندّب الضخامي</strong> عبر التنبيغ الميكانيكي. والندبات <strong>العمودية على ألياف العضل</strong> أكثر تسطّحاً/ضيقاً (تتقارب الحواف عند التقلّص)، بينما <strong>الموازية</strong> تتفاغر → توتّر وندبة أكثر — لذا تُوجّه الشقوق الانتقائية لتقليل التوتّر.`
          }
        },
        {
          type: 'info-box', hy: '★ وراثة الجدرة وأهداف جزيئية',
          html: {
            en: `Keloid susceptibility is <strong>genetic and multigenetic</strong> — familial heritability, concordance in twins, and high prevalence in specific ethnic groups. Implicated pathways include <strong>apoptosis, endocytosis, cytokine–cytokine-receptor interaction, the MAPK (mitogen-activated protein kinase) signaling pathway, tenascin C, the jun proto-oncogene, and growth factors (TGF-β, VEGF)</strong>. Proposed prevention/therapeutic molecular targets include the <strong>Fos proto-oncogene (FOS) and EGR1 transcription factors</strong>. There is currently <strong>no proven method to prevent keloid formation</strong>, and keloids are frequently refractory to both medical and surgical intervention.`,
            ar: `قابلية الجدرة <strong>وراثية ومتعدّدة الجينات</strong> — توريث عائلي، توافق في التوائم، وانتشار عالٍ في مجموعات عرقية محدّدة. والمسارات المتورّطة تشمل <strong>الموت المبرمج، الإدخال الخلوي (endocytosis)، تفاعل سيتوكين–مستقبل سيتوكين، مسار MAPK (كيناز البروتين المُفعَّل بالميتوجين)، التيناسين C، الجين الورمي الأوّلي jun، وعوامل النمو (TGF-β، VEGF)</strong>. والأهداف الجزيئية المقترَحة للوقاية/العلاج تشمل <strong>الجين الورمي الأوّلي Fos (FOS) وعوامل النسخ EGR1</strong>. ولا توجد حالياً <strong>طريقة مثبَتة للوقاية من تشكّل الجدرة</strong>، والجدرات كثيراً ما تكون عنيدة على التدخّل الدوائي والجراحي معاً.`
          }
        },
        {
          type: 'compare-grid', hy: '★ الوقاية والعلاج',
          cards: [
            { variant: 'benign', title: { en: 'Prevention (3 strategies)', ar: 'الوقاية (3 استراتيجيات)' },
              blocks: [{ type: 'list', style: 'fancy', items: [
                { en: '<strong>Tension relief, hydration/occlusion, taping/pressure garments</strong> — start soon after closure. Post-surgical taping for 3 months. Highest adverse-scarring risk: wounds running <strong>perpendicular to Langer (relaxed skin-tension) lines</strong>, wounds closed under excessive tension, and certain sites — the <strong>deltoid and sternal regions</strong>.', ar: '<strong>تخفيف التوتّر، الترطيب/الإغلاق، اللصق/ألبسة الضغط</strong> — تبدأ بعد الإغلاق بقليل. ولصق ما بعد الجراحة 3 أشهر. وأعلى خطر للتندّب السيّئ: الجروح <strong>العمودية على خطوط لانغر (خطوط توتّر الجلد المُرتخية)</strong>، والجروح المُغلَقة بتوتّر مفرط، ومواقع معيّنة — منطقتا <strong>الدالية والقصّ</strong>.' },
                { en: 'Silicone sheets/gels reduce thickness, itching, discomfort, improve appearance (scar evaporates water faster — may take >1 year to normalize). Pressure garments prophylactically for wide wounds (e.g., burns) taking >2–3 weeks — apply as soon as tolerated (↓collagen I & III as early as 1 week). Typical pressure-dressing regimen: <strong>24–30 mmHg worn for 6–12 months</strong> (response ~90–100%; main limitation is poor adherence to the schedule).', ar: 'صفائح/هلامات السيليكون تُنقص الثخانة والحكّة والإزعاج وتحسّن المظهر (الندبة تبخّر الماء أسرع — قد تحتاج >سنة للتطبيع). وألبسة الضغط وقائياً للجروح الواسعة (مثل الحروق) التي تحتاج >2–3 أسابيع — تُطبَّق حال التحمّل (↓كولاجين I وIII خلال أسبوع). والنظام النمطي لضماد الضغط: <strong>24–30 ملم زئبق لمدة 6–12 شهراً</strong> (الاستجابة ~90–100%؛ والقيد الأساسي ضعف الالتزام بالجدول).' },
                { en: 'Avoid sun + use SPF 50+ for 1 year postoperatively → ↓hyperpigmentation.', ar: 'تجنّب الشمس + SPF 50+ لسنة بعد الجراحة → ↓فرط التصبّغ.' }
              ] }] },
            { variant: 'acute', title: { en: 'Hypertrophic scar treatment', ar: 'علاج الندبة الضخامية' },
              blocks: [{ type: 'list', style: 'fancy', items: [
                { en: 'Pressure therapy at 6 weeks–3 months; silicone after 6 months as long as needed. Mechanism: ↓oxygen tension → ↓myofibroblast proliferation & collagen + regulates fibroblast apoptosis via mechanoreceptors.', ar: 'علاج بالضغط عند 6 أسابيع–3 أشهر؛ والسيليكون بعد 6 أشهر بقدر الحاجة. الآلية: ↓توتّر الأكسجين → ↓تكاثر الأرومات العضلية والكولاجين + ينظّم موت الأرومات عبر مستقبلات ميكانيكية.' },
                { en: '<strong>Intralesional corticosteroids (triamcinolone 10–40 mg/mL) into papillary dermis q2–4 wk until flat</strong> — the only evidence-based non-invasive option (50–100% respond; up to 50% recur). Adverse: skin atrophy, hypopigmentation, telangiectasias, injection pain. Adjuncts: bleomycin, 5-FU, verapamil, losartan 5% ointment, laser (pulsed dye + CO₂).', ar: '<strong>كورتيكوستيرويد داخل الآفة (تريامسينولون 10–40 ملغ/مل) في الأدمة الحليمية كل 2–4 أسابيع حتى التسطّح</strong> — الخيار اللاباضع الوحيد المسنود بالبيّنات (50–100% يستجيبون؛ حتى 50% ينكسون). الأذيات: ضمور جلد، نقص تصبّغ، توسّع شعيرات، ألم حقن. ومساعدات: بليومايسين، 5-FU، فيراباميل، مرهم لوسارتان 5%، ليزر (صبغة نبضية + CO₂).' },
                { en: 'Surgical revision for permanent linear scars after 1 year (excision + primary closure ± Z-plasty + taping/silicone). Contractures across joints → surgery (Z-plasty, graft, flap). Functional impairment → early surgery (flaps for neck/axilla burn contractures).', ar: 'تصحيح جراحي للندبات الخطية الدائمة بعد سنة (استئصال + إغلاق أولي ± رأب Z + لصق/سيليكون). والتقفّعات عبر المفاصل → جراحة (رأب Z، طعم، شريحة). والقصور الوظيفي → جراحة مبكرة (شرائح لتقفّعات حروق العنق/الإبط).' }
              ] }] },
            { variant: 'malignant', title: { en: 'Keloid treatment', ar: 'علاج الجدرة' },
              blocks: [{ type: 'list', style: 'fancy', items: [
                { en: 'First line: intralesional corticosteroids + silicone + pressure. Intralesional 5-FU, bleomycin, verapamil per protocol (triamcinolone + 5-FU combined > each alone).', ar: 'الخط الأول: كورتيكوستيرويد داخل الآفة + سيليكون + ضغط. و5-FU وبليومايسين وفيراباميل داخل الآفة حسب البروتوكول (تريامسينولون + 5-FU معاً > كلٌّ وحده).' },
                { en: '<strong>Excision ALONE → 50–100% recurrence</strong> (and possible enlargement). Refractory after 12 months → excision + adjuvant. <strong>Immediate postop electron-beam irradiation/brachytherapy cuts recurrence by 50–95%.</strong> Excision + triamcinolone vs radiation: recurrence 15.4% vs 14%. Excision + intraoperative PRP + postop radiation → 6% recurrence (ear keloids).', ar: '<strong>الاستئصال وحده → نكس 50–100%</strong> (وتضخّم محتمل). والعنيدة بعد 12 شهراً → استئصال + علاج مساعد. و<strong>التشعيع بالحزمة الإلكترونية/المعالجة الكثبية فور الجراحة يخفض النكس 50–95%.</strong> واستئصال + تريامسينولون مقابل إشعاع: نكس 15.4% مقابل 14%. واستئصال + PRP أثناء العمل + إشعاع بعده → نكس 6% (جدرات الأذن).' },
                { en: 'Other (limited evidence): cryotherapy, imiquimod, tacrolimus, sirolimus, doxorubicin, TGF-β, EGF, losartan, retinoic acid, tamoxifen, botulinum toxin A, onion extract, tension-offloading devices. No single best therapy exists.', ar: 'أخرى (بيّنة محدودة): تجميد، إيميكويمود، تاكروليموس، سيروليموس، دوكسوروبيسين، TGF-β، EGF، لوسارتان، حمض ريتينويك، تاموكسيفين، توكسين بوتولينوم A، خلاصة بصل، أجهزة تخفيف التوتّر. ولا يوجد علاج أمثل وحيد.' }
              ] }] }
          ]
        },
        {
          type: 'table', hy: '★ أرقام الاستجابة/النكس لكل طريقة (تفصيل جدول 23.1)',
          caption: { en: 'Per-modality response & recurrence figures for keloid/scar therapy (Table 23.1 detail)', ar: 'أرقام الاستجابة والنكس لكل طريقة في علاج الجدرة/الندبة (تفصيل جدول 23.1)' },
          headers: [ { en: 'Modality', ar: 'الطريقة' }, { en: 'Response / recurrence', ar: 'الاستجابة / النكس' } ],
          rows: [
            [ { en: 'Cryotherapy', ar: 'العلاج بالتجميد' }, { en: 'Response ~50–76%', ar: 'استجابة ~50–76%' } ],
            [ { en: 'Bleomycin tattooing (1.5 IU/mL)', ar: 'وشم البليومايسين (1.5 وحدة/مل)' }, { en: 'Response ~92%, recurrence ~88%', ar: 'استجابة ~92%، نكس ~88%' } ],
            [ { en: 'Intralesional 5-FU (50 mg/mL, 2–3×/wk)', ar: '5-FU داخل الآفة (50 ملغ/مل، 2–3×/أسبوع)' }, { en: 'Response ~88%, recurrence ~0%', ar: 'استجابة ~88%، نكس ~0%' } ],
            [ { en: 'Verapamil 2.5 mg/mL + perilesional excision + silicone', ar: 'فيراباميل 2.5 ملغ/مل + استئصال حول الآفة + سيليكون' }, { en: '~54% improvement at 18 months', ar: '~54% تحسّن عند 18 شهراً' } ],
            [ { en: 'Postsurgical IFN-α2b (1.5 million IU bid × 4 days)', ar: 'IFN-α2b بعد الجراحة (1.5 مليون وحدة مرتين يومياً × 4 أيام)' }, { en: 'Response ~30–50%, recurrence ~8–19%', ar: 'استجابة ~30–50%، نكس ~8–19%' } ],
            [ { en: 'Triple therapy (surgery + steroid + silicone)', ar: 'علاج ثلاثي (جراحة + ستيرويد + سيليكون)' }, { en: 'Response ~88%, recurrence ~12.5% at 13 months', ar: 'استجابة ~88%، نكس ~12.5% عند 13 شهراً' } ],
            [ { en: 'Imiquimod 5%', ar: 'إيميكويمود 5%' }, { en: 'Recurrence ~28%', ar: 'نكس ~28%' } ],
            [ { en: 'Preventive silicone sheeting', ar: 'صفائح سيليكون وقائية' }, { en: 'Response ~0–75%, recurrence ~25–36%', ar: 'استجابة ~0–75%، نكس ~25–36%' } ],
            [ { en: 'Radiation alone', ar: 'الإشعاع وحده' }, { en: 'Mean recurrence ~56%', ar: 'متوسّط النكس ~56%' } ]
          ]
        }
      ]
    },

    /* ===================== 10) الجروح المزمنة والسكرية ===================== */
    {
      id: 'chronic',
      title: { en: 'Chronic & Diabetic Wounds', ar: 'الجروح المزمنة والسكرية' },
      intro: { en: 'Source: Sabiston 22e, Ch.23 — Chronic Nonhealing Wounds / Nonhealing Diabetic Wounds (Fig 23.8–23.9).', ar: 'المصدر: Sabiston ط22، فصل 23 — الجروح المزمنة غير الملتئمة / الجروح السكرية (الشكل 23.8–23.9).' },
      blocks: [
        {
          type: 'info-box', variant: 'danger', hy: '★★ تعريف الجرح المزمن والأرقام',
          html: {
            en: `<strong>Chronic wound = fails to progress through orderly, timely repair to anatomic/functional integrity within 3 months.</strong> US annual burden: <strong>3–4 million</strong> at risk of diabetic ulcers, up to <strong>2 million</strong> develop venous-insufficiency leg ulcers, <strong>2–3 million</strong> develop pressure ulcers (immobility). Numbers are rising (aging population, ↑diabetes/smoking). They impose huge economic burden and reduce quality of life/social isolation.`,
            ar: `<strong>الجرح المزمن = يفشل في التقدّم عبر إصلاح مرتّب وفي توقيته إلى السلامة التشريحية/الوظيفية خلال 3 أشهر.</strong> العبء السنوي بأمريكا: <strong>3–4 ملايين</strong> معرّضون لقرحات سكرية، حتى <strong>2 مليون</strong> يطوّرون قرحات ساق وريدية، و<strong>2–3 ملايين</strong> يطوّرون قرحات اضطجاع (عدم الحركة). والأعداد ترتفع (شيخوخة، ↑سكري/تدخين). وتفرض عبئاً اقتصادياً ضخماً وتُنقص جودة الحياة/عزلة اجتماعية.`
          }
        },
        {
          type: 'card', hy: '★ إمراض الجرح المزمن',
          title: { en: 'Pathophysiology of chronicity', ar: 'إمراض المزمنية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Stalled phases with deranged mediator levels. <strong>Chronic wound fluid has higher IL-1, IL-6, TNF-α</strong> than acute fluid (fall as the wound heals); inverse relationship between TNF-α and EGF/PDGF. Powerful proinflammatory stimuli: bacterial colonization, necrotic tissue, foreign bodies, localized hypoxia. Edema ↑ + ↑inter-capillary distance → ↓oxygen diffusion.', ar: 'أطوار متوقّفة مع مستويات وسائط مضطربة. و<strong>سائل الجرح المزمن أعلى في IL-1 وIL-6 وTNF-α</strong> من السائل الحادّ (تنخفض مع الالتئام)؛ وعلاقة عكسية بين TNF-α وEGF/PDGF. ومحفّزات التهابية قوية: استعمار جرثومي، نسيج ميت، أجسام أجنبية، نقص أكسجة موضعي. ووذمة ↑ + ↑المسافة بين الشعيرات → ↓انتشار الأكسجين.' },
              { en: 'High bacterial counts → host PMNs make reactive oxygen species (superoxide, hydroxyl radical, H₂O₂) + proteases → <strong>pro-oxidant, protease-rich environment</strong>. ROS activate transcription factors → ↑proinflammatory cytokines (IL-1, IL-6, TNF-α) + MMPs/serine proteases. Disturbed oxidant balance is the likely key factor perpetuating inflammation.', ar: 'أعداد جرثومية عالية → عَدِلات المضيف تصنع أنواع أكسجين فعّالة (فائق أكسيد، جذر هيدروكسيل، H₂O₂) + بروتيازات → <strong>بيئة مؤكسِدة غنية بالبروتيازات</strong>. وROS تفعّل عوامل النسخ → ↑سيتوكينات التهابية (IL-1، IL-6، TNF-α) + MMPs/بروتيازات سيرينية. واختلال توازن المؤكسِدات هو العامل المفتاح المرجّح لإدامة الالتهاب.' },
              { en: 'Unbalanced ECM turnover overwhelms protection: <strong>MMPs upregulated</strong> (gelatinases MMP-2/-9, collagenases MMP-1/-8, stromelysins MMP-3/-10/-11, MT1-MMP in chronic venous ulcers) while <strong>TIMPs reduced</strong> → relative MMP excess; protease inhibitors (α1-PI, α2-macroglobulin) and ECM (fibronectin, vitronectin) inactivated; growth factors (FGF, EGF, TGF-β, PDGF, VEGF) degraded/trapped. Lower CD4/CD8 ratio; senescent resident cells; keratinocyte hyperproliferation at periphery inhibits migration.', ar: 'تجديد مطرس غير متوازن يطغى على الحماية: <strong>MMPs مرتفعة</strong> (جيلاتينازات MMP-2/-9، كولاجينازات MMP-1/-8، ستروميلايزينات MMP-3/-10/-11، MT1-MMP في القرحات الوريدية المزمنة) بينما <strong>TIMPs منخفضة</strong> → فائض MMP نسبي؛ ومثبّطات البروتياز (α1-PI، α2-ماكروغلوبولين) والمطرس (فيبرونكتين، فيترونكتين) مُعطَّلة؛ وعوامل النمو (FGF، EGF، TGF-β، PDGF، VEGF) مُحلَّلة/محبوسة. ونسبة CD4/CD8 أدنى؛ وخلايا مقيمة هرِمة؛ وفرط تكاثر الخلايا القرنية محيطياً يثبّط الهجرة.' },
              { en: 'Although activated keratinocytes, fibroblasts, and endothelial cells all raise protease output, the <strong>incoming neutrophils and macrophages are regarded as the principal protease source</strong> — notably <strong>cathepsin G, urokinase-type plasminogen activator, and neutrophil elastase</strong>. Proinflammatory cytokines simultaneously induce MMP expression and depress TIMP, widening the protease–inhibitor imbalance. <strong>Bacterial components — formyl-methionyl peptides and extracellular adherence proteins — further upregulate the inflammatory response</strong>, helping lock the wound into its hostile, protease-rich state.', ar: 'رغم أن الخلايا القرنية والأرومات الليفية والبطانية المفعَّلة جميعها ترفع إنتاج البروتياز، إلا أن <strong>العَدِلات والبلاعم الوافدة تُعدّ المصدر الأساسي للبروتياز</strong> — وخاصة <strong>الكاثيبسين G، ومفعّل البلازمينوجين النمط اليوروكينازي (urokinase)، وإيلاستاز العَدِلات</strong>. والسيتوكينات الالتهابية في آنٍ تُحرّض تعبير MMP وتُخفِّض TIMP، فيتّسع اختلال البروتياز–المثبّط. و<strong>المكوّنات الجرثومية — ببتيدات الفورميل-ميثيونيل والبروتينات اللاصقة خارج الخلوية — ترفع الاستجابة الالتهابية أكثر</strong>، فتساعد في إقفال الجرح ضمن حالته العدائية الغنية بالبروتياز.' }
            ]}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ الجرح السكري',
          title: { en: 'Nonhealing diabetic wounds', ar: 'الجروح السكرية غير الملتئمة' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Triple insult: <strong>large-vessel occlusion + microangiopathy (end-organ)</strong> → ischemia/infection; <strong>sensory neuropathy</strong> → repeated trauma, unrelieved pressure. Tissue hypoxia (↓dorsal-foot transcutaneous O₂); thickened capillary basement membrane ↓perfusion; ↑perivascular albumin (capillary leak). <strong>VEGF upregulation impaired</strong> — diabetic cells fail to ↑VEGF in response to hypoxia.', ar: 'إهانة ثلاثية: <strong>انسداد الأوعية الكبيرة + اعتلال الأوعية الدقيقة في الأعضاء الهدفية (end-organ)</strong> → إقفار/إنتان؛ و<strong>اعتلال عصبي حسّي</strong> → رضّ متكرّر، ضغط غير مُزال. ونقص أكسجة نسيجي (↓O₂ عبر الجلد لظهر القدم)؛ وغشاء قاعدي شعري مثخّن ↓التروية؛ و↑ألبومين حول وعائي (تسرّب شعري). و<strong>تحريض VEGF معطَّل</strong> — خلايا السكري تفشل في ↑VEGF استجابةً لنقص الأكسجة.' },
              { en: 'Susceptible to infection (attenuated inflammation, impaired chemotaxis/phagocytosis/bacterial killing, plus <strong>reduced heat-shock-protein expression</strong> that cripples the early healing phase). Collagen: ↑degradation, ↓deposition, brittle from ECM glycosylation; glycation ↓fibroblast-matrix focal adhesions → ↓migration. <strong>Hyperglycemia → advanced glycation end-products → ↑TNF-α/IL-1, interferes with collagen synthesis</strong>; abnormal keratinocyte differentiation. Growth factors degraded fast by <strong>insulin-degrading enzyme</strong> (activity correlates with HbA1c). ↑MMP/↓TIMP pattern. Epigenetic/miRNA alterations derange inflammation.', ar: 'عرضة للإنتان (التهاب مُضعَف، انجذاب/بلعمة/قتل جرثومي مختلّ). الكولاجين: ↑تحلّل، ↓ترسّب، هشّ من غلكزة المطرس؛ والغلكجة ↓تماسّات الأرومة-المطرس البؤرية → ↓هجرة. و<strong>فرط السكر → نواتج غلكجة نهائية متقدّمة → ↑TNF-α/IL-1، يعيق تصنيع الكولاجين</strong>؛ وتمايز قرني شاذّ. وعوامل النمو تُحلَّل بسرعة بـ<strong>الإنزيم الحالّ للإنسولين</strong> (نشاطه يرتبط بـHbA1c). ونمط ↑MMP/↓TIMP. وتبدّلات جينية فوقية/miRNA تُربك الالتهاب.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'danger', hy: '★ تحوّل خبيث (قرحة Marjolin)',
          html: {
            en: `<strong>Chronically inflamed wounds can undergo neoplastic transformation.</strong> Squamous cell carcinoma in chronic burn scars = <strong>Marjolin ulcer</strong> (originally described by Marjolin). Also at risk: chronic osteomyelitis, pressure sores, venous stasis ulcers, hidradenitis. <strong>Biopsy clinically atypical chronic wounds.</strong> Pseudoepitheliomatous hyperplasia (premalignant) on biopsy → take more biopsies to exclude SCC already present elsewhere in the wound.`,
            ar: `<strong>الجروح المزمنة الملتهبة قد تتحوّل خباثةً.</strong> سرطانة الخلايا الحرشفية في ندبات الحروق المزمنة = <strong>قرحة Marjolin</strong> (وصفها Marjolin أصلاً). والمعرّضون أيضاً: التهاب العظم والنقي المزمن، قرحات الاضطجاع، قرحات الركودة الوريدية، التهاب الغدد العرقية القيحي. و<strong>خذ خزعة من الجروح المزمنة غير النمطية سريرياً.</strong> وفرط التنسّج شبيه الظهارة (سابق للخباثة) في الخزعة → خزعات إضافية لاستبعاد سرطانة حرشفية موجودة في مكان آخر من الجرح.`
          }
        }
      ]
    },

    /* ===================== 11) العوامل المعيقة للالتئام ===================== */
    {
      id: 'factors',
      title: { en: 'Factors That Impair Healing', ar: 'العوامل المعيقة للالتئام' },
      intro: { en: 'Source: Sabiston 22e, Ch.23 — Other Causes of Abnormal Wound Healing (Box 23.1; hypoxia, smoking, radiation, aging, malnutrition, drugs).', ar: 'المصدر: Sabiston ط22، فصل 23 — أسباب أخرى للالتئام الشاذ (Box 23.1؛ نقص الأكسجة، التدخين، الإشعاع، الشيخوخة، سوء التغذية، الأدوية).' },
      blocks: [
        {
          type: 'list', style: 'fancy', hy: '★ صندوق العوامل المثبّطة (Box 23.1)',
          items: [
            { en: '<strong>Infection · ischemia (circulation, respiration) · local tension · diabetes mellitus · ionizing radiation · advanced age · malnutrition.</strong>', ar: '<strong>الإنتان · الإقفار (الدوران، التنفّس) · التوتّر الموضعي · الداء السكري · الإشعاع المؤيّن · تقدّم العمر · سوء التغذية.</strong>' },
            { en: '<strong>Vitamin deficiencies: vitamin C, vitamin A. Mineral deficiencies: zinc, iron.</strong>', ar: '<strong>عوز الفيتامينات: فيتامين C، فيتامين A. عوز المعادن: زنك، حديد.</strong>' },
            { en: '<strong>Exogenous drugs: doxorubicin (Adriamycin), glucocorticosteroids</strong> (and other chemotherapeutics).', ar: '<strong>أدوية خارجية: دوكسوروبيسين (أدرياميسين)، قشرانيات سكرية</strong> (وكيميائيات علاجية أخرى).' }
          ]
        },
        {
          type: 'card', hy: '★★ نقص الأكسجة والتدخين',
          title: { en: 'Hypoxia & smoking', ar: 'نقص الأكسجة والتدخين' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Molecular O₂ is essential for collagen.</strong> Glycolytic energy can start collagen synthesis, but O₂ is critical for posttranslational <strong>prolyl/lysyl hydroxylation</strong> (triple-helix formation & cross-linking). Mild hypoxia stimulates angiogenesis, but fibril assembly proceeds poorly when <strong>pO₂ <40 mmHg</strong>. The wound periphery may have optimal pO₂ while the center stays hypoxic.', ar: '<strong>الأكسجين الجزيئي أساسي للكولاجين.</strong> وطاقة التحلّل السكري قد تبدأ التصنيع، لكن O₂ حاسم لـ<strong>هدرلة البرولين/الليزين</strong> بعد الترجمة (تشكّل اللولب الثلاثي والترابط). ونقص الأكسجة الخفيف يحفّز التولّد الوعائي، لكن تجميع الليفيات يتعثّر حين <strong>pO₂ <40 ملم زئبق</strong>. وقد يكون pO₂ أمثلَ في محيط الجرح بينما يبقى المركز ناقصَ الأكسجة.' },
              { en: '<strong>Smoking → peripheral vasoconstriction + 30–40% ↓wound blood flow.</strong> ↑Serum CO inhibits oxidative metabolism enzymes; <strong>nicotine inhibits platelet prostacyclin → ↑platelet adhesion → thrombotic microvascular occlusion/ischemia</strong>. Tobacco inhibits endothelial/fibroblast function, NO synthase, VEGF, fibroblast proliferation, collagen synthesis, and vitamin C. Recommend <strong>complete cessation 4–6 weeks</strong> before elective surgery (animal data: 14 days nicotine cessation before flap surgery ≈ controls).', ar: '<strong>التدخين → تقبّض وعائي محيطي + ↓جريان دم الجرح 30–40%.</strong> و↑CO المصل يثبّط إنزيمات الاستقلاب التأكسدي؛ و<strong>النيكوتين يثبّط بروستاسيكلين الصفيحات → ↑التصاق الصفيحات → انسداد وعائي مجهري خثاري/إقفار</strong>. والتبغ يثبّط وظيفة البطانة/الأرومات، سينثاز NO، VEGF، تكاثر الأرومات، تصنيع الكولاجين، وفيتامين C. ويُنصح بـ<strong>إيقاف تامّ 4–6 أسابيع</strong> قبل الجراحة الانتقائية (بيانات حيوانية: إيقاف النيكوتين 14 يوماً قبل جراحة الشريحة ≈ الشواهد).' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ الإشعاع المؤيّن',
          title: { en: 'Ionizing radiation (Table 23.2)', ar: 'الإشعاع المؤيّن (جدول 23.2)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Greatest effect on rapidly dividing cells in <strong>G2–M</strong>. Injures keratinocytes/fibroblasts → impaired epithelialization & granulation; endothelial injury → <strong>endarteritis, atrophy, fibrosis, delayed repair</strong>. Early: erythema, dry desquamation, hyperpigmentation, hair loss. Late: atrophy, dryness, telangiectasia, dyschromia, fibrosis, ulceration.', ar: 'أعظم أثر على الخلايا سريعة الانقسام في <strong>G2–M</strong>. يؤذي الخلايا القرنية/الأرومات → تظهّر وتحبّب مختلّان؛ وأذية بطانية → <strong>التهاب باطنة الشريان، ضمور، تليّف، إصلاح متأخّر</strong>. باكراً: حُمامى، توسّف جافّ، فرط تصبّغ، فقد شعر. ومتأخّراً: ضمور، جفاف، توسّع شعيرات، خلل تصبّغ، تليّف، تقرّح.' },
              { en: 'By phase (Table 23.2): <strong>Inflammation</strong> — TGF-β, VEGF, IL-1, IL-8, TNF-α, IFN-γ overexpressed → uncontrolled matrix/fibrosis. <strong>Proliferation</strong> — TGF-β, VEGF, EGF, FGF, PDGF, NO affected (↓NO → impaired strength). <strong>Remodeling</strong> — MMP-1/-2/-12/-13 & TIMP dysregulated (↓MMP-1 → inadequate reconstitution). Keratinins shift K1/K10 → K5/K14. Treatment: standard wound care, NPWT, nutrition, optimized blood/O₂; <strong>HBO</strong> for osteoradionecrosis (↑capillary density, neovascularization); adipose-derived stem cells (experimental).', ar: 'حسب الطور (جدول 23.2): <strong>الالتهاب</strong> — TGF-β، VEGF، IL-1، IL-8، TNF-α، IFN-γ مفرطة → مطرس/تليّف غير مضبوط. <strong>التكاثر</strong> — TGF-β، VEGF، EGF، FGF، PDGF، NO متأثّرة (↓NO → قوة مختلّة). <strong>التشكّل</strong> — MMP-1/-2/-12/-13 وTIMP مضطربة (↓MMP-1 → إعادة بناء ناقصة). والكيراتينات تنتقل K1/K10 → K5/K14. العلاج: عناية قياسية، NPWT، تغذية، تحسين الدم/O₂؛ و<strong>HBO</strong> لنخر العظم الإشعاعي (↑كثافة شعرية، توعية جديدة)؛ وخلايا جذعية شحمية (تجريبي).' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ الشيخوخة',
          title: { en: 'Aging', ar: 'الشيخوخة' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Older patients: <strong>delayed healing + ↑dehiscence</strong>. Epidermis: fewer Langerhans cells/melanocytes, flattened dermal-epidermal junction, ↓keratinocyte proliferation (turnover +50%). Dermis: fewer fibroblasts/macrophages/mast cells, ↓vascularity, less collagen/GAGs, qualitative collagen disorganization, ↓elasticity (altered elastin).', ar: 'المسنّون: <strong>التئام متأخّر + ↑تفزّر</strong>. البشرة: خلايا لانغرهانس/خلايا صباغية أقلّ، تسطّح الوصلة الأدمية-البشرية، ↓تكاثر قرني (الدوران +50%). الأدمة: أرومات/بلاعم/خلايا بدينة أقلّ، ↓توعية، كولاجين/GAGs أقلّ، فوضى كولاجين نوعية، ↓مرونة (إيلاستين متبدّل).' },
              { en: '↓Light touch/pressure receptors + dermal atrophy → ↑mechanical injury. <strong>Immunosenescence</strong> (↓Langerhans/fibroblast activity) → ↑chronic wounds. Microvascular disturbance → ischemic ulcers. ↓Sebum & vitamin D3. Animal: ↓reepithelialization, collagen synthesis, angiogenesis, FGF-2/VEGF; impaired macrophage/B-cell activity. Antiaging agents (metformin, resveratrol via AMPK) may help.', ar: '↓مستقبلات اللمس الخفيف/الضغط + ضمور أدمي → ↑أذية ميكانيكية. و<strong>شيخوخة المناعة</strong> (↓نشاط لانغرهانس/الأرومات) → ↑جروح مزمنة. واضطراب وعائي مجهري → قرحات إقفارية. و↓زهم وفيتامين D3. حيوانياً: ↓تظهّر، تصنيع كولاجين، توعية، FGF-2/VEGF؛ ونشاط بلاعم/خلايا B مختلّ. وعوامل مضادة للشيخوخة (ميتفورمين، ريسفيراترول عبر AMPK) قد تساعد.' }
            ]}
          ]
        },
        {
          type: 'table', hy: '★★ سوء التغذية والفيتامينات والمعادن',
          caption: { en: 'Malnutrition, vitamins & minerals', ar: 'سوء التغذية والفيتامينات والمعادن' },
          headers: [ { en: 'Nutrient', ar: 'العنصر' }, { en: 'Role & deficiency effect', ar: 'الدور وأثر العوز' } ],
          rows: [
            [ { en: 'Protein', ar: 'البروتين' }, { en: 'Catabolism delays healing & promotes dehiscence, especially when <strong>serum albumin <2.0 g/dL</strong>; reversible with protein supplements', ar: 'التقويض يؤخّر الالتئام ويعزّز انفتاح الجرح (تفزُّره)، خاصة حين <strong>ألبومين المصل <2.0 غ/دل</strong>؛ يُعكَس بمكمّلات البروتين' } ],
            [ { en: 'Vitamin C', ar: 'فيتامين C' }, { en: 'Cofactor for collagen hydroxylation. Delayed healing 3 months after deprivation; reverse with <strong>10 mg/day (≤2000 mg/day)</strong>', ar: 'عامل مساعد لهدرلة الكولاجين. التئام متأخّر بعد 3 أشهر من الحرمان؛ يُعكَس بـ<strong>10 ملغ/يوم (≤2000 ملغ/يوم)</strong>' } ],
            [ { en: 'Vitamin A', ar: 'فيتامين A' }, { en: 'Deficiency impedes monocyte activation & fibronectin deposition, impairs TGF-β receptors. <strong>Directly counteracts glucocorticoids</strong> (and destabilizes lysosomal membranes)', ar: 'العوز يعيق تفعيل الوحيدات وترسّب الفيبرونكتين، ويُضعِف مستقبلات TGF-β. و<strong>يضادّ القشرانيات مباشرةً</strong> (ويزعزع أغشية الجُسيمات الحالّة)' } ],
            [ { en: 'Vitamin K', ar: 'فيتامين K' }, { en: 'Needed for prothrombin & factors VII, IX, X. Metabolism impeded by antibiotics → check clotting before surgery in chronic/recurrent infection', ar: 'ضروري للبروثرومبين والعوامل VII، IX، X. واستقلابه يُعاق بالصادّات → افحص التخثّر قبل الجراحة في الإنتان المزمن/المتكرّر' } ],
            [ { en: 'Zinc', ar: 'الزنك' }, { en: 'Cofactor for RNA & DNA polymerase. Deficiency impairs early healing but is rare (except large burns, severe polytrauma, hepatic cirrhosis)', ar: 'عامل مساعد لبوليميراز RNA وDNA. العوز يُضعِف الالتئام المبكر لكنه نادر (عدا الحروق الكبيرة، الرضّ المتعدّد الشديد، تشمّع الكبد)' } ],
            [ { en: 'Iron', ar: 'الحديد' }, { en: 'Ferrous ion is a cofactor for proline→hydroxyproline, but iron-deficiency anemia is a <strong>debatable/conflicting</strong> cause of delayed healing', ar: 'أيون الحديدوز عامل مساعد لتحويل البرولين→هيدروكسي برولين، لكن فقر الدم بعوز الحديد سبب <strong>مُختلَف عليه/متناقض</strong> لتأخّر الالتئام' } ]
          ]
        },
        {
          type: 'card', hy: '★ الأدوية',
          title: { en: 'Drugs', ar: 'الأدوية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Chemotherapeutics</strong> (doxorubicin, nitrogen mustard, cyclophosphamide, methotrexate, BCNU) are potent wound inhibitors — ↓mesenchymal proliferation, platelet/inflammatory counts, growth-factor availability (worst if given preoperatively). <strong>Tamoxifen</strong> ↓cellular proliferation & breaking strength (dose-dependent; possibly via ↓TGF-β).', ar: '<strong>الكيميائيات العلاجية</strong> (دوكسوروبيسين، خردل النيتروجين، سيكلوفوسفاميد، ميثوتركسات، BCNU) مثبّطات قوية للجرح — ↓تكاثر متوسّط، أعداد صفيحات/خلايا التهابية، توفّر عوامل النمو (أسوأ قبل الجراحة). و<strong>التاموكسيفين</strong> ↓التكاثر الخلوي وقوة التمزّق (معتمد على الجرعة؛ ربما عبر ↓TGF-β).' },
              { en: '<strong>Glucocorticosteroids</strong> impair fibroblast proliferation & collagen synthesis → ↓granulation; stabilize lysosomal membranes; inhibit keratinocyte migration (via Wnt-like phospholipase/PKC cascade). <strong>Diminished breaking strength is time- & dose-related — and reversible by vitamin A.</strong> High-dose NSAIDs may delay healing, but therapeutic doses likely have no effect.', ar: '<strong>القشرانيات السكرية</strong> تُضعِف تكاثر الأرومات وتصنيع الكولاجين → ↓تحبّب؛ وتثبّت أغشية الجُسيمات الحالّة؛ وتثبّط هجرة الخلايا القرنية (عبر سلسلة شبيهة بـWnt فوسفوليباز/PKC). و<strong>نقص قوة التمزّق مرتبط بالزمن والجرعة — ويُعكَس بفيتامين A.</strong> وجرعات NSAID العالية قد تؤخّر الالتئام، لكن الجرعات العلاجية غالباً بلا أثر.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 12) الضمادات والعلاجات ===================== */
    {
      id: 'dressings',
      title: { en: 'Dressings, HBO & Negative-Pressure Therapy', ar: 'الضمادات وHBO والمعالجة بالضغط السلبي' },
      intro: { en: 'Source: Sabiston 22e, Ch.23 — Wound Dressings (Box 23.2–23.3, Table 23.3), HBO & NPWT.', ar: 'المصدر: Sabiston ط22، فصل 23 — ضمادات الجروح (Box 23.2–23.3، جدول 23.3)، HBO وNPWT.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Wound healing is most successful in a <strong>moist, clean, warm</strong> environment. Lister introduced antiseptic dressings in 1867 (carbolic-acid-soaked gauze). The <strong>ideal dressing (Box 23.2)</strong>: creates a moist environment, removes excess exudate, prevents desiccation, allows gas exchange, impermeable to microbes, thermally insulating, prevents particulate contamination, non-toxic to host cells, mechanically protective, atraumatic, easy to use, cost-effective. No single dressing does all — match the dressing to the wound. Two key concepts: <strong>occlusion and absorption</strong>.`,
            ar: `يكون الالتئام أنجح في بيئة <strong>رطبة نظيفة دافئة</strong>. وأدخل Lister الضمادات المطهّرة 1867 (شاش منقوع بحمض الكربوليك). و<strong>الضماد المثالي (Box 23.2)</strong>: يُحدِث بيئة رطبة، يزيل النضحة الزائدة، يمنع الجفاف، يسمح بتبادل الغازات، غير نفوذ للميكروبات، عازل حرارياً، يمنع التلوّث الجُسيمي، غير سامّ لخلايا المضيف، حامٍ ميكانيكياً، غير راضّ، سهل الاستخدام، اقتصادي. ولا ضماد واحد يفعل كل هذا — طابق الضماد مع الجرح. ومفهومان رئيسيان: <strong>الإغلاق والامتصاص</strong>.`
          }
        },
        {
          type: 'info-box', variant: 'success', hy: '★★ الإغلاق يضاعف التظهّر',
          html: {
            en: `<strong>Epithelialization under a moist occlusive dressing is TWICE that of an uncovered, drying wound.</strong> Occlusion provides a mildly acidic pH + low O₂ tension → favors fibroblast proliferation & granulation. BUT high-exudate or high-bacterial wounds need <strong>absorptive, bactericidal</strong> dressings (prevent maceration); a pure occlusive dressing without bactericidal action would allow bacterial overgrowth & worsen infection. Topical antibacterials are indicated with clinical infection or <strong>>10⁵ organisms/gram</strong> of tissue.`,
            ar: `<strong>التظهّر تحت ضماد ساتر رطب ضِعف الجرح المكشوف الجافّ.</strong> والإغلاق يوفّر pH حمضياً خفيفاً + توتّر O₂ منخفض → يحبّذ تكاثر الأرومات والتحبّب. لكن الجروح غزيرة النضح أو عالية الجراثيم تحتاج ضمادات <strong>ماصّة مبيدة للجراثيم</strong> (تمنع النقع)؛ والضماد الساتر الصرف بلا فعل مبيد يسمح بفرط نموّ جرثومي ويُسوِّئ الإنتان. والمضادات الموضعية تُستطبّ مع إنتان سريري أو <strong>>10⁵ عضية/غرام</strong> نسيج.`
          }
        },
        {
          type: 'table', hy: '★ أصناف الضمادات الأربعة (جدول 23.3)',
          caption: { en: 'Four dressing classes', ar: 'أصناف الضمادات الأربعة' },
          headers: [ { en: 'Class', ar: 'الصنف' }, { en: 'Examples & notes', ar: 'أمثلة وملاحظات' } ],
          rows: [
            [ { en: 'Nonadherent fabrics', ar: 'أقمشة غير لاصقة' }, { en: 'Fine-mesh gauze + supplement. Scarlet red (used on graft donor sites in burns); Xeroform (3% bismuth tribromophenate in petrolatum — masks odor, antimicrobial vs S. aureus & E. coli). Vaseline gauze, Telfa, Adaptic, Mepitel', ar: 'شاش ناعم الشبكة + إضافة. سكارلت ريد (على مواقع مانح الطعم في الحروق)؛ زيروفورم (3% بزموت ثلاثي البروموفينات في الفازلين — يخفي الرائحة، مضاد جراثيم ضدّ S. aureus وE. coli). شاش فازلين، تيلفا، أدابتيك، ميبيتل' } ],
            [ { en: 'Absorptive', ar: 'ماصّة' }, { en: 'For high exudate (leg ulcers can produce 12 g/10 cm²/24 h). Wide-mesh gauze (oldest, loses effect when saturated, can debride); foam dressings (absorbent, nonadherent). Healing may be slower than under occlusive (wicking of cytokines)', ar: 'لغزارة النضح (قرحات الساق قد تنتج 12 غ/10 سم²/24 سا). شاش واسع الشبكة (الأقدم، يفقد فعله عند التشبّع، يُنضِّر)؛ ضمادات إسفنجية (ماصّة، غير لاصقة). والالتئام قد يكون أبطأ من الساتر (سحب السيتوكينات)' } ],
            [ { en: 'Occlusive — nonbiologic', ar: 'ساترة — لاحيوية' }, { en: 'Films (Tegaderm, Opsite — waterproof, gas-permeable, nonabsorptive); hydrocolloids (DuoDERM — gelatin/pectin/CMC); alginates (calcium-alginate from seaweed → soluble Na salt gel); hydrogels (Vigilon — 80% water, rehydrate dry wounds)', ar: 'أغشية (تيغاديرم، أوبسايت — كتيمة، نفوذة للغاز، غير ماصّة)؛ هيدروكولويد (دوديرم — جيلاتين/بكتين/CMC)؛ ألجينات (ألجينات الكالسيوم من الأعشاب → هلام ملح Na ذائب)؛ هيدروجيل (فيجيلون — 80% ماء، ترطّب الجروح الجافة)' } ],
            [ { en: 'Occlusive — biologic', ar: 'ساترة — حيوية' }, { en: 'Allograft/homograft (cadaver skin — temporary, rejected if left long), xenograft (pigskin), amnion (human placenta). Skin substitutes: Integra, AlloDerm, Apligraf, Biobrane, TransCyte', ar: 'طعم مثلي (جلد جثّة — مؤقّت، يُرفَض إن تُرك طويلاً)، طعم غيري (جلد خنزير)، سَلَى (مشيمة بشرية). وبدائل الجلد: Integra، AlloDerm، Apligraf، Biobrane، TransCyte' } ],
            [ { en: 'Creams/ointments/solutions', ar: 'كريمات/مراهم/محاليل' }, { en: 'Antibacterials: acetic acid (anti-Pseudomonas, impairs healing), Dakin solution (toxic to fibroblasts), silver nitrate (slows epithelialization, hyponatremia, stains black), mafenide/Sulfamylon (penetrates eschar, carbonic-anhydrase inhibitor, painful, inhibits reepithelialization), silver sulfadiazine/Silvadene (transient neutropenia, accelerates partial-thickness epithelialization). Enzymatic debriders: collagenase (Santyl), papain, sutilains. Neosporin ↑reepithelialization ~25% vs no dressing', ar: 'مضادات جراثيم: حمض الخلّ (ضدّ الزوائف، يُضعِف الالتئام)، محلول داكين (سامّ للأرومات)، نترات الفضة (تبطّئ التظهّر، نقص صوديوم الدم، تُصبغ الملابس باللون الأسود)، مافينيد/Sulfamylon (يخترق الجَلَبة، مثبّط أنهيدراز الكربون، مؤلم، يثبّط التظهّر)، سلفاديازين الفضة/Silvadene (قلة عَدِلات عابرة، يُسرّع تظهّر الجزئي الثخانة). ومُنضِّرات إنزيمية: كولاجيناز (Santyl)، بابائين، سوتيلاينات. ونيوسبورين ↑التظهّر ~25% مقابل بلا ضماد' } ]
          ]
        },
        {
          type: 'info-box', hy: '★ تفاصيل دقيقة لأصناف الضمادات',
          html: {
            en: `A few fine points worth memorizing. <strong>Acticoat</strong> is a silver-impregnated occlusive dressing whose antibacterial action lasts about <strong>3 days</strong>. <strong>Iodine-containing antibacterials</strong> (Iodosorb, Iodoflex, Betadine) are broad-spectrum but <strong>toxic to fibroblasts and impair healing</strong>. Among enzymatic debriders, adding <strong>urea roughly doubles the action of papain</strong>, and papain itself requires a <strong>sulfhydryl-group cofactor</strong> to work. Crucially, <strong>collagenase digests both denatured AND native collagen</strong>, whereas <strong>sutilains and papain digest only denatured collagen</strong>.`,
            ar: `بضع نقاط دقيقة تستحقّ الحفظ. <strong>Acticoat</strong> ضماد ساتر مُشبَّع بالفضة يدوم فعله المضاد للجراثيم نحو <strong>3 أيام</strong>. ومضادات الجراثيم الحاوية على اليود (Iodosorb وIodoflex وBetadine) واسعة الطيف لكنها <strong>سامّة للأرومات الليفية وتُضعِف الالتئام</strong>. وبين المُنضِّرات الإنزيمية، تُضاعف <strong>إضافة اليوريا فعل البابائين تقريباً</strong>، والبابائين نفسه يحتاج <strong>عاملاً مساعداً من زمرة السلفهيدريل</strong> ليعمل. والأهمّ أن <strong>الكولاجيناز يهضم الكولاجين المُمسَّخ والأصلي معاً</strong>، بينما <strong>السوتيلاينات والبابائين يهضمان الكولاجين المُمسَّخ فقط</strong>.`
          }
        },
        {
          type: 'card', hy: '★ الطعوم وبدائل الجلد والوراثة الفوقية',
          title: { en: 'Grafts, skin substitutes & epigenetics', ar: 'الطعوم وبدائل الجلد والوراثة الفوقية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Topical growth factors on chronic wounds <strong>almost universally failed</strong> (degraded by wound-fluid proteases) — proof that replacing one element is not enough. <strong>Split-thickness skin grafting</strong> (native epidermis + partial dermis) has strong evidence (burns, chronic wounds): excludes bacteria, supplies ECM, cells, and bioactive molecules → "dynamic reciprocity." Biologic substitutes (cadaveric allograft, porcine/bovine xenograft) give temporary cover but are not durable (no host integration, rejection, disease transfer risk).', ar: 'عوامل النمو الموضعية على الجروح المزمنة <strong>فشلت تقريباً عالمياً</strong> (تُحلَّل ببروتيازات سائل الجرح) — دليل أن استبدال عنصر واحد لا يكفي. و<strong>التطعيم الجلدي جزئي الثخانة</strong> (بشرة + أدمة جزئية) مسنود بقوة (حروق، جروح مزمنة): يستبعد الجراثيم، يوفّر مطرساً وخلايا وجزيئات فعّالة → «تبادلية ديناميكية». والبدائل الحيوية (طعم جثّة، طعم خنزير/بقر) تغطّي مؤقّتاً لكنها غير دائمة (لا اندماج مضيفي، رفض، خطر نقل مرض).' },
              { en: '<strong>Epigenetics</strong> (heritable transcription changes without DNA mutation): histone modification, DNA modification, ATP-dependent remodeling. Histone methylation regulates macrophage polarization — <strong>MLL1 (H3K4me3)</strong> opens chromatin → proinflammatory cytokines (M1); <strong>Setdb2 (H3K9me3)</strong> silences inflammation; <strong>JMJD3 (removes H3K27me3)</strong> ↑IL-6/TNF-α/IL-1β. Dysregulation impairs M1→M2 transition (diabetic wounds). <strong>DNA methylation</strong> (DNMT1, DNMT3b) generally represses transcription and can push macrophages to M1.', ar: '<strong>الوراثة الفوقية</strong> (تغيّرات نسخ موروثة بلا طفرة DNA): تعديل الهيستون، تعديل DNA، إعادة تشكيل معتمد على ATP. ومثيلة الهيستون تنظّم استقطاب البلاعم — <strong>MLL1 (H3K4me3)</strong> يفتح الكروماتين → سيتوكينات التهابية (M1)؛ و<strong>Setdb2 (H3K9me3)</strong> يُخمِد الالتهاب؛ و<strong>JMJD3 (يزيل H3K27me3)</strong> ↑IL-6/TNF-α/IL-1β. والاختلال يُضعِف انتقال M1→M2 (جروح السكري). و<strong>مثيلة DNA</strong> (DNMT1، DNMT3b) عموماً تكبت النسخ وقد تدفع البلاعم لـM1.' },
              { en: '<strong>Upstream regulators & STING:</strong> Setdb2 sits downstream of a <strong>type-I-interferon / JAK / STAT</strong> axis — in diabetes the drop in type-I IFN lowers Setdb2, de-repressing inflammatory genes; Setdb2 additionally modulates uric-acid production (which is elevated in type-2 diabetes). Conversely, <strong>JMJD3 activates STING</strong>, raising type-I IFN, and is itself upregulated in type-2-diabetic wounds. These upstream controls (type-I-IFN/JAK/STAT, STING, the uric-acid link) help explain why the histone-methylation marks become deranged in diabetic healing.', ar: '<strong>المنظّمات الأعلى وSTING:</strong> يقع Setdb2 أسفل محور <strong>إنترفيرون النمط الأول / JAK / STAT</strong> — ففي السكري يخفض هبوط إنترفيرون النمط الأول مستوى Setdb2 فيُحرَّر كبت الجينات الالتهابية؛ كما يعدّل Setdb2 إنتاج حمض اليوريك (المرتفع في السكري من النمط الثاني). وبالمقابل <strong>يفعّل JMJD3 مسار STING</strong> فيرفع إنترفيرون النمط الأول، وهو نفسه مرتفع التعبير في جروح السكري من النمط الثاني. وهذه الضوابط الأعلى (إنترفيرون النمط الأول/JAK/STAT، STING، صلة حمض اليوريك) تساعد في تفسير اختلال علامات مثيلة الهيستون في الالتئام السكري.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★★ الأكسجين عالي الضغط (HBO)',
          title: { en: 'Hyperbaric oxygen therapy', ar: 'المعالجة بالأكسجين عالي الضغط' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Wound ischemia is the most common cause of healing failure.</strong> HBO uses O₂ as a drug: inhale <strong>100% O₂ at 1.9–2.5 atm</strong> → ↑tissue pO₂ up to 10× normal (enough to supply tissue even without hemoglobin); effect lasts 2–4 h post-session, induces endothelial NO synthase & angiogenesis. Ischemia/hypoxia (pO₂ <30 mmHg) impairs fibroblast proliferation, collagen synthesis, epithelialization.', ar: '<strong>إقفار الجرح أشيع سبب لفشل الالتئام.</strong> وHBO يستخدم O₂ كدواء: استنشاق <strong>O₂ 100% عند 1.9–2.5 جو</strong> → ↑pO₂ النسيجي حتى 10× الطبيعي (يكفي لتغذية النسيج حتى بلا خضاب)؛ والأثر يدوم 2–4 سا بعد الجلسة، ويحرّض سينثاز NO البطاني والتولّد الوعائي. والإقفار/نقص الأكسجة (pO₂ <30 ملم زئبق) يُضعِف تكاثر الأرومات وتصنيع الكولاجين والتظهّر.' },
              { en: 'Revascularize first (essential prerequisite). <strong>tcpO₂ <35 mmHg in room air = hypoxic wound; in-chamber tcpO₂ ≥200 mmHg suggests HBO benefit.</strong> Protocol: 1.9–2.5 atm, 90–120 min, once daily, 5–6×/week, adjunctive; improvement expected after 15–20 treatments. Indications: diabetic/radiation wounds, refractory venous ulcers (selected), osteoradionecrosis, compromised grafts/flaps. Cost $15,000–$40,000 — NOT first-line for uncomplicated ulcers.', ar: 'أعِد التوعية أولاً (شرط أساسي). و<strong>tcpO₂ <35 ملم زئبق بهواء الغرفة = جرح ناقص الأكسجة؛ وtcpO₂ داخل الحجرة ≥200 ملم زئبق يوحي بفائدة HBO.</strong> البروتوكول: 1.9–2.5 جو، 90–120 دقيقة، مرة يومياً، 5–6×/أسبوع، مساعد؛ والتحسّن متوقّع بعد 15–20 جلسة. الاستطبابات: جروح سكرية/إشعاعية، قرحات وريدية عنيدة (منتقاة)، نخر عظم إشعاعي، طعوم/شرائح مهدّدة. التكلفة 15,000–40,000$ — ليس خط أول للقرحات غير المعقّدة.' },
              { en: '<strong>Complications:</strong> middle-ear barotrauma (MOST common, up to TM perforation); pneumothorax (esp. tension — rare but life-threatening); brain O₂ toxicity (grand-mal-like convulsions); pulmonary O₂ toxicity (tracheobronchitis → ARDS); transient myopia. <strong>Absolute contraindications:</strong> uncontrolled pneumothorax, current/recent bleomycin or doxorubicin (cardiopulmonary toxicity), disulfiram (↑O₂-toxicity risk).', ar: '<strong>الاختلاطات:</strong> رضّ ضغطي للأذن الوسطى (الأشيع، حتى ثقب الطبلة)؛ ريح صدرية (خاصة ضاغطة — نادرة لكنها مهدّدة للحياة)؛ سمّية O₂ دماغية (تشنّجات تشبه الصرع الكبير)؛ سمّية O₂ رئوية (التهاب رغامى قصبي → ARDS)؛ حسر بصر عابر. و<strong>مضادات استطباب مطلقة:</strong> ريح صدرية غير مضبوطة، بليومايسين أو دوكسوروبيسين حالي/حديث (سمّية قلبية رئوية)، ديسولفيرام (↑خطر سمّية O₂).' },
              { en: '<strong>Evidence & guidelines:</strong> the <strong>DAMO2CLES</strong> multicenter RCT showed better limb salvage, healing, and amputation-free survival at 12 months, though the gains did not reach statistical significance. The <strong>Thistlethwaite</strong> double-blind RCT in chronic venous ulcers found HBO can help refractory healing but stressed careful patient selection and a trial of conventional wound care (≈4 weeks) first. A <strong>Cochrane 2016</strong> review reported HBO benefit for irradiated head/neck and anorectal wounds and a lower rate of osteoradionecrosis after dental extraction. The <strong>2016 European consensus</strong> listed indications including open fractures with crush injury, mandibular osteoradionecrosis, soft-tissue radionecrosis (radiation cystitis/proctitis), diabetic foot ulcers, and femoral-head necrosis.', ar: '<strong>البيّنات والإرشادات:</strong> أظهرت التجربة المعشّاة متعدّدة المراكز <strong>DAMO2CLES</strong> تحسّناً في إنقاذ الطرف والالتئام والبقيا الخالية من البتر عند 12 شهراً، لكن المكاسب لم تبلغ الدلالة الإحصائية. وتجربة <strong>Thistlethwaite</strong> المزدوجة التعمية في القرحات الوريدية المزمنة وجدت أن HBO قد يساعد الالتئام العنيد، مع التأكيد على دقّة انتقاء المريض وتجربة العناية التقليدية بالجرح (~4 أسابيع) أولاً. ومراجعة <strong>Cochrane 2016</strong> أفادت بفائدة HBO للجروح المشعّعة في الرأس/العنق والشرجية المستقيمية، وبانخفاض نخر العظم الإشعاعي بعد قلع الأسنان. وأدرج <strong>الإجماع الأوروبي 2016</strong> استطبابات منها الكسور المفتوحة مع رضّ ساحق، ونخر الفكّ السفلي الإشعاعي، ونخر الأنسجة الرخوة الإشعاعي (التهاب المثانة/المستقيم الشعاعي)، وقرحات القدم السكرية، ونخر رأس الفخذ.' }
            ]}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ المعالجة بالضغط السلبي (NPWT)',
          title: { en: 'Negative-pressure wound therapy (VAC)', ar: 'المعالجة بالضغط السلبي (VAC)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Described by <strong>Argenta & associates (1997)</strong>: subatmospheric pressure removes chronic edema, ↑local blood flow (reportedly 5×), and stimulates granulation. Works on acute, subacute, and chronic wounds; beats saline wet-to-moist for chronic wound depth; faster healing, fewer complications.', ar: 'وصفها <strong>Argenta وزملاؤه (1997)</strong>: الضغط دون الجوي يزيل الوذمة المزمنة، ↑الجريان الموضعي (يُذكَر 5×)، ويحفّز التحبّب. يعمل على الجروح الحادة وتحت الحادة والمزمنة؛ يتفوّق على الرطب-إلى-الرطب الملحي في عمق الجرح المزمن؛ التئام أسرع واختلاطات أقلّ.' },
              { en: 'Mechanisms (not fully defined): exudate removal + moisture; ↑capillary caliber, endothelial proliferation, angiogenesis; <strong>microstrain & macrostrain</strong> → ↑cellular proliferation, ↑microvessel density. Alters wound fluid — removes deleterious proteinases/cytokines (MMP-1, -2, -9, TNF-α). Karam RCT (diabetic ulcers): NPWT ↓IL-1β/TNF-α/MMP-1/MMP-9 and ↑VEGF/TGF-β1/TIMP-1 vs standard care. NOTE: despite better healing, NPWT can ↑bacterial counts.', ar: 'الآليات (غير محدّدة تماماً): إزالة النضحة + الرطوبة؛ ↑قطر الشعيرة، التكاثر البطاني، التولّد الوعائي؛ و<strong>إجهاد مجهري وكبير</strong> → ↑تكاثر خلوي، ↑كثافة أوعية مجهرية. ويبدّل سائل الجرح — يزيل بروتيازات/سيتوكينات ضارّة (MMP-1، -2، -9، TNF-α). وتجربة Karam (قرحات سكرية): NPWT ↓IL-1β/TNF-α/MMP-1/MMP-9 و↑VEGF/TGF-β1/TIMP-1 مقابل العناية القياسية. ملاحظة: رغم الالتئام الأفضل قد يرفع NPWT أعداد الجراثيم.' },
              { en: 'RCT-proven benefits: ↓wound volume/size, faster bed prep & granulation, ↑graft take, ↓drainage time, fewer complications, ↑survival, ↓cost (reports of 78% ↓hospital stay, 76% ↓cost). <strong>NPWT with instillation</strong> (saline or dilute Dakin) clears thick exudate/infectious products (saline ≈ antiseptic in one RCT). Portable/single-use disposable devices suit outpatient incisional NPWT and low-exudate wounds.', ar: 'فوائد مثبَتة بتجارب معشّاة: ↓حجم/حجم الجرح، تحضير قاع وتحبّب أسرع، ↑أخذ الطعم، ↓زمن النزح، اختلاطات أقلّ، ↑بقيا، ↓تكلفة (تقارير 78% ↓إقامة، 76% ↓تكلفة). و<strong>NPWT بالتقطير</strong> (ملحي أو داكين مخفّف) ينظّف النضحة الثخينة/المنتجات الإنتانية (الملحي ≈ المطهّر في تجربة). وأجهزة محمولة/أحادية الاستخدام تناسب NPWT الشقّي الإسعافي والجروح قليلة النضح.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 13) الالتئام الجنيني والهندسة النسيجية ===================== */
    {
      id: 'fetal',
      title: { en: 'Fetal Healing, Tissue Engineering & New Horizons', ar: 'الالتئام الجنيني والهندسة النسيجية والآفاق الجديدة' },
      intro: { en: 'Source: Sabiston 22e, Ch.23 — Fetal Wound Healing (Table 23.4), Tissue Engineering, Gene/Stem Cell Therapy, New Horizons.', ar: 'المصدر: Sabiston ط22، فصل 23 — الالتئام الجنيني (جدول 23.4)، الهندسة النسيجية، العلاج الجيني/بالخلايا الجذعية، الآفاق الجديدة.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `<strong>Fetal skin heals rapidly without scarring or inflammation</strong> and regenerates dermal appendages — unlike adult wounds (which lose hair follicles/glands and lay densely packed collagen perpendicular to the surface; fetal/uninjured skin keeps a reticular pattern). Fetal wounds reepithelialize faster with less neovascularization and faster strength gain. <strong>Repair depends on gestational age & wound size</strong>: the scarless threshold is ~6–10 mm at 60–70-day gestation and ~4–6 mm at 80–90-day gestation; larger wounds → myofibroblasts → scar. <strong>The transition from scarless to scarring repair occurs at the start of the third trimester.</strong> Healing speed: fetus > neonate > adult.`,
            ar: `<strong>جلد الجنين يلتئم بسرعة بلا تندّب ولا التهاب</strong> ويجدّد ملحقات الأدمة — بخلاف جروح البالغ (التي تفقد الأجربة الشعرية/الغدد وتضع كولاجيناً متراصّاً عمودياً على السطح؛ بينما الجلد الجنيني/السليم يحفظ نمطاً شبكياً). وجروح الجنين تتظهّر أسرع بتوعية أقلّ وكسب قوة أسرع. و<strong>الإصلاح يعتمد على العمر الحملي وحجم الجرح</strong>: عتبة اللاتندّب ~6–10 ملم بعمر 60–70 يوماً و~4–6 ملم بعمر 80–90 يوماً؛ والجروح الأكبر → أرومات عضلية → ندبة. و<strong>الانتقال من إصلاح بلا ندبة إلى إصلاح بندبة يحدث بداية الثلث الثالث.</strong> سرعة الالتئام: الجنين > الوليد > البالغ.`
          }
        },
        {
          type: 'table', hy: '★★ مقارنة الجنيني بعد الولادي (جدول 23.4)',
          caption: { en: 'Fetal (regenerative) vs postnatal (scarring) healing', ar: 'الجنيني (تجدّدي) مقابل بعد الولادي (تندّبي)' },
          headers: [ { en: 'Parameter', ar: 'العامل' }, { en: 'Fetal', ar: 'جنيني' }, { en: 'Postnatal', ar: 'بعد ولادي' } ],
          rows: [
            [ { en: 'Phenotype', ar: 'النمط الظاهري' }, { en: 'Regenerative (scarless)', ar: 'تجدّدي (بلا ندبة)' }, { en: 'Scar formation', ar: 'تشكّل ندبة' } ],
            [ { en: 'bFGF / PDGF', ar: 'bFGF / PDGF' }, { en: 'Lower', ar: 'أقلّ' }, { en: 'Higher', ar: 'أعلى' } ],
            [ { en: 'VEGF', ar: 'VEGF' }, { en: 'Higher', ar: 'أعلى' }, { en: 'Lower', ar: 'أقلّ' } ],
            [ { en: 'TGF-β1 / TGF-β2', ar: 'TGF-β1 / TGF-β2' }, { en: 'Low', ar: 'منخفض' }, { en: 'High', ar: 'مرتفع' } ],
            [ { en: 'TGF-β3', ar: 'TGF-β3' }, { en: 'High (anti-scar)', ar: 'مرتفع (مضاد ندبة)' }, { en: 'Low', ar: 'منخفض' } ],
            [ { en: 'Inflammatory cells', ar: 'خلايا التهابية' }, { en: 'Minimal', ar: 'ضئيلة' }, { en: 'High (leukocytes, macrophages, mast cells)', ar: 'عالية (كريات بيض، بلاعم، خلايا بدينة)' } ],
            [ { en: 'IL-6 / IL-8 (proinflam.)', ar: 'IL-6 / IL-8 (التهابية)' }, { en: 'Low', ar: 'منخفض' }, { en: 'High', ar: 'مرتفع' } ],
            [ { en: 'IL-10 (anti-inflam.)', ar: 'IL-10 (مضاد التهاب)' }, { en: 'High', ar: 'مرتفع' }, { en: 'Low', ar: 'منخفض' } ],
            [ { en: 'Collagen histology', ar: 'نسيج الكولاجين' }, { en: 'Fine, reticular weave', ar: 'نسيج شبكي رفيع' }, { en: 'Thick, ropelike bundles', ar: 'حُزَم ثخينة حبلية' } ],
            [ { en: 'Type III collagen', ar: 'كولاجين نمط III' }, { en: 'High, immediate deposition', ar: 'مرتفع، ترسّب فوري' }, { en: 'Low, delayed', ar: 'منخفض، متأخّر' } ],
            [ { en: 'Cross-linking', ar: 'الترابط التشابكي' }, { en: 'Low', ar: 'منخفض' }, { en: 'High', ar: 'مرتفع' } ],
            [ { en: 'Hyaluronan', ar: 'الهيالورونان' }, { en: 'High, persistent, high MW; ↑HA receptors', ar: 'مرتفع، مستمرّ، وزن جزيئي عالٍ؛ ↑مستقبلات HA' }, { en: 'Low, transient, low MW', ar: 'منخفض، عابر، وزن جزيئي منخفض' } ],
            [ { en: 'Myofibroblast (day 14)', ar: 'أرومة عضلية (يوم 14)' }, { en: 'Absent', ar: 'غائبة' }, { en: 'Present', ar: 'موجودة' } ],
            [ { en: 'MSCs / "dot" cells', ar: 'خلايا جذعية مَتوسّطة / «نقطية»' }, { en: 'High / present', ar: 'عالية / موجودة' }, { en: 'Lower / absent', ar: 'أقلّ / غائبة' } ]
          ]
        },
        {
          type: 'card', hy: '★ آليات الالتئام الجنيني',
          title: { en: 'Why fetal wounds are scarless', ar: 'لماذا جروح الجنين بلا ندبة' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Extrinsic:</strong> sterile, hyaluronic-acid-rich amniotic fluid → ↓inflammation; ↑HA + ↑HA receptors → permissive environment facilitating fibroblast movement → faster, more efficient healing. <strong>Intrinsic (more critical):</strong> fetal fibroblasts have ↑prolyl hydroxylase (falls to adult levels after 20 weeks) and higher collagen production; collagen types I, III, V, VI appear earlier with a higher III:I ratio.', ar: '<strong>خارجي:</strong> سائل سَلَوي معقّم غنيّ بحمض الهيالورونيك → ↓التهاب؛ و↑HA + ↑مستقبلاته → بيئة مُتاحة تسهّل حركة الأرومات → التئام أسرع وأكفأ. و<strong>داخلي (الأهمّ):</strong> أرومات الجنين لديها ↑هيدروكسيلاز البرولين (يهبط لمستوى البالغ بعد 20 أسبوعاً) وإنتاج كولاجين أعلى؛ والكولاجين I، III، V، VI يظهر أبكر بنسبة III:I أعلى.' },
              { en: 'After 20 weeks: collagen synthesis ↓ to adult levels, degradation ↑ (↑MMP-1/-3/-9 correlates with scar onset). ECM: fetal tenascin (fibronectin inhibitor) rises earlier & returns to normal faster → rapid migration/epithelialization. <strong>Reduced inflammation</strong> (lack of neutrophils, ↓immunoglobulins, paucity/delayed macrophages — more macrophages correlate with more scarring).', ar: 'بعد 20 أسبوعاً: تصنيع الكولاجين ↓لمستوى البالغ، والتحلّل ↑ (↑MMP-1/-3/-9 يرتبط ببدء الندبة). المطرس: التيناسين الجنيني (مثبّط فيبرونكتين) يرتفع أبكر ويعود طبيعياً أسرع → هجرة/تظهّر سريع. و<strong>التهاب مُخفَّض</strong> (غياب العَدِلات، ↓غلوبولينات مناعية، قلة/تأخّر البلاعم — ومزيد البلاعم يرتبط بمزيد التندّب).' },
              { en: '<strong>↓TGF-β & FGF-2</strong> in fetal wounds (TGF-β production may be blunted by low fetal O₂ tension → ↓scar; differential isoform expression matters). <strong>Wnt signaling</strong> (embryogenesis + multiple healing phases) links to TGF-β → scarring when dysfunctional. PDGF disappears faster. <strong>α-SMA appears only after 100 days gestation, with scar formation</strong> (75-day lamb wounds: no scar, no α-SMA). Cellular senescence may also explain fetal-adult differences. Growth-factor manipulation has NOT achieved fully scarless healing or appendage regeneration.', ar: '<strong>↓TGF-β وFGF-2</strong> في جروح الجنين (إنتاج TGF-β قد يُكبَح بانخفاض توتّر O₂ الجنيني → ↓ندبة؛ والتعبير التفاضلي للأنماط مهمّ). و<strong>إشارات Wnt</strong> (التخلّق + أطوار التئام متعدّدة) ترتبط بـTGF-β → تندّب عند الخلل. وPDGF يختفي أسرع. و<strong>أكتين العضل الأملس α يظهر فقط بعد 100 يوم حملي مع تشكّل الندبة</strong> (جروح حمل 75 يوماً: بلا ندبة وبلا α-SMA). والشيخوخة الخلوية قد تفسّر الفروق أيضاً. وتلاعب عوامل النمو لم يحقّق التئاماً بلا ندبة تماماً ولا تجديد ملحقات.' },
              { en: '<strong>Appendage induction (a separate axis from scar vs no-scar):</strong> dermal fibroblasts instruct the overlying epithelium to build <strong>hair follicles and glands</strong>. <strong>Early-gestation</strong> wounds heal <strong>with</strong> their dermal appendages — true regeneration — whereas <strong>late-gestation</strong> wounds heal <strong>without</strong> appendages: as gestational age advances, <strong>fetal fibroblasts lose the ability to induce appendage formation</strong>. This appendage-inductive capacity is a distinct mechanism, not the same thing as whether the wound scars.', ar: '<strong>حضّ الملحقات (محور منفصل عن وجود الندبة من عدمه):</strong> توجّه الأرومات الليفية الأدمية الظهارة المُغطّية لبناء <strong>الأجربة الشعرية والغدد</strong>. وجروح <strong>الحمل الباكر</strong> تلتئم <strong>مع</strong> ملحقاتها الأدمية — تجدّد حقيقي — بينما جروح <strong>الحمل المتأخّر</strong> تلتئم <strong>بدون</strong> ملحقات: فمع تقدّم العمر الحملي <strong>تفقد الأرومات الجنينية القدرة على حضّ تشكّل الملحقات</strong>. وهذه القدرة على حضّ الملحقات آلية مستقلّة، لا تطابق مسألة تندّب الجرح من عدمه.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ الهندسة النسيجية وبدائل الجلد',
          title: { en: 'Tissue engineering & skin substitutes', ar: 'الهندسة النسيجية وبدائل الجلد' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Tissue engineering (NSF 1987) creates biologic substitutes from cells, ECM, or both. Skin substitutes act as protective dressings (limit bacteria/fluid loss) AND stimulate healing; venous/diabetic/pressure ulcers = 90% of chronic wounds. Three designs: <strong>epidermal</strong> (expanded keratinocytes — fragile), <strong>dermal</strong> (3-D matrix ± cells/molecules), <strong>bilayer</strong>.', ar: 'الهندسة النسيجية (NSF 1987) تصنع بدائل حيوية من خلايا أو مطرس أو كليهما. وبدائل الجلد تعمل ضمادات واقية (تحدّ الجراثيم/فقد السوائل) وتحفّز الالتئام؛ والقرحات الوريدية/السكرية/الاضطجاعية = 90% من الجروح المزمنة. وثلاثة تصاميم: <strong>بشروي</strong> (خلايا قرنية موسّعة — هشّ)، <strong>أدمي</strong> (مطرس ثلاثي الأبعاد ± خلايا/جزيئات)، <strong>ثنائي الطبقة</strong>.' },
              { en: 'Examples (Davison-Kotler 2018 classification: cellularity, layering, region, material, permanence): <strong>Integra</strong> (bilayer — silicone outer + bovine collagen/GAG dermis; outer removed after 2–3 wk then STSG; for burns, directly on tendon/bone); <strong>AlloDerm</strong> (acellular cadaveric dermis, breast reconstruction); <strong>Apligraf</strong> (living bilayer, neonatal fibroblasts on collagen — temporary); <strong>Biobrane</strong> (acellular bilayer: silicone, nylon mesh, porcine collagen); <strong>Epicel</strong> (cellular epidermal-only autograft — thin, shear-susceptible, contracts).', ar: 'أمثلة (تصنيف Davison-Kotler 2018: الخلوية، الطبقات، المنطقة، المادة، الديمومة): <strong>Integra</strong> (ثنائي — سيليكون خارجي + أدمة كولاجين بقري/GAG؛ يُزال الخارجي بعد 2–3 أسابيع ثم طعم جزئي؛ للحروق، مباشرة على الوتر/العظم)؛ <strong>AlloDerm</strong> (أدمة جثّة لاخلوية، ترميم ثدي)؛ <strong>Apligraf</strong> (ثنائي حيّ، أرومات وليدية على كولاجين — مؤقّت)؛ <strong>Biobrane</strong> (ثنائي لاخلوي: سيليكون، شبكة نايلون، كولاجين خنزير)؛ <strong>Epicel</strong> (طعم بشروي خلوي ذاتي — رقيق، عرضة للقصّ، يتقلّص).' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ العلاج الجيني والخلايا الجذعية والآفاق',
          title: { en: 'Gene/stem-cell therapy & new horizons', ar: 'العلاج الجيني/الخلوي والآفاق الجديدة' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>CRISPR</strong> (prokaryotic defense → gene editing) can inducibly upregulate genes encoding wound growth factors/cytokines. <strong>MSCs</strong> (multipotent; from placenta, bone marrow, fat) mediate every healing phase: inflammation regulation (TNF suppression, IL-10/IL-4), proliferation (VEGF, HGF, PDGF; recruit keratinocytes/fibroblasts/host stem cells), remodeling (TGF-β3, KGF; regulate MMPs/TIMP, collagen deposition, block T-cell proliferation).', ar: '<strong>CRISPR</strong> (دفاع بدائي النواة → تحرير جيني) يمكنه تحريضياً رفع تعبير جينات عوامل نمو/سيتوكينات الجرح. و<strong>الخلايا الجذعية المَتوسّطة (MSCs)</strong> (متعدّدة القدرة؛ من المشيمة والنقي والشحم) تتوسّط كل طور: تنظيم الالتهاب (كبت TNF، IL-10/IL-4)، التكاثر (VEGF، HGF، PDGF؛ تجنيد خلايا قرنية/أرومات/خلايا مضيف جذعية)، التشكّل (TGF-β3، KGF؛ تنظيم MMPs/TIMP، ترسّب الكولاجين، حجب تكاثر T).' },
              { en: 'MSCs influence regeneration by ≥6 mechanisms: modulate T-cell biology, neutralize ROS/RNS, anti-fibrosis factors (HGF), inhibit wound-healing fibroblasts, promote angiogenesis, direct differentiation. They produce epithelial stimulators (EGF, KGF), angiogenic (VEGF), anti-scarring (HGF) proteins. Burn-debrided skin yields culturable MSC-like cells (embedded in scaffolds → angiogenesis/reepithelialization in animals). Epithelial stem cells (basal layer + hair-follicle bulge) migrate post-injury; "small dot" cells (20× more in fetal blood) reduce scarring when transplanted.', ar: 'تؤثّر MSCs في التجدّد بـ≥6 آليات: تعديل بيولوجيا T، تعديل ROS/RNS، عوامل مضادة للتليّف (HGF)، تثبيط أرومات الجرح، تعزيز التوعية، توجيه التمايز. وتنتج محفّزات ظهارية (EGF، KGF)، وعائية (VEGF)، مضادة للندبة (HGF). وجلد الحروق المُنضَّر يعطي خلايا شبيهة بـMSC قابلة للزرع (مغروسة في سقالات → توعية/تظهّر في الحيوان). وخلايا ظهارية جذعية (الطبقة القاعدية + نتوء الجريب) تهاجر بعد الإصابة؛ وخلايا «نقطية» (20× أكثر في دم الجنين) تُنقص التندّب عند زرعها.' },
              { en: '<strong>Where epithelial stem cells live & what they make:</strong> they reside in the epidermal <strong>basal layer and the hair-follicle bulge</strong>, organized into <strong>"epidermal proliferative units."</strong> After injury they migrate into the epidermis and can differentiate along <strong>dermal, vascular, and neural</strong> lineages, contributing to multiple tissue components rather than epidermis alone. MSCs, for their part, exert part of their immunoregulatory effect by <strong>inducing macrophages to secrete IL-10</strong>, biasing the wound toward an anti-inflammatory, reparative milieu.', ar: '<strong>أين تقيم الخلايا الجذعية الظهارية وما تصنعه:</strong> تقيم في <strong>الطبقة القاعدية للبشرة ونتوء الجريب الشعري</strong>، منتظمةً في <strong>«وحدات تكاثرية بشروية»</strong>. وبعد الإصابة تهاجر إلى البشرة ويمكنها التمايز نحو خطوط <strong>أدمية ووعائية وعصبية</strong>، فتسهم في مكوّنات نسيجية متعدّدة لا في البشرة وحدها. أما MSCs فتمارس جزءاً من تأثيرها المناعي التنظيمي بـ<strong>حضّ البلاعم على إفراز IL-10</strong>، فتميل بالجرح نحو بيئة مضادة للالتهاب إصلاحية.' },
              { en: '<strong>New horizons</strong> (mostly underpowered, Level-I data scarce; electrical stimulation has the strongest evidence): <strong>Electrical stimulation</strong> — wounds carry a DC gradient; alters gene expression (chemokines, cytokines, collagen, MMP-1) — in one study exposure changed expression of 105 genes (mostly down). Pathways activated by electrical energy: <strong>intracellular polyamines, the PI3K/PTEN pathway, and the KCNJ15/Kir4.2 membrane channel</strong>. Monophasic/biphasic pulsed currents effective (microcurrent dressings not); TENS improved pain & size in pressure wounds. <strong>Ultrasound</strong> (kHz: microstreaming/cavitation) affects proliferative phase (↑macrophage activity, collagen); low-frequency ↓venous-ulcer size & bacterial burden. <strong>Vibration</strong> — ↑angiogenesis/granulation, ↑IGF-1/VEGF; whole-body vibration ↓burn-extremity pain & mitigates pediatric burn bone loss.', ar: '<strong>الآفاق الجديدة</strong> (معظمها ضعيف القوة، وبيانات المستوى I نادرة؛ والتنبيه الكهربائي أقوى بيّنة): <strong>التنبيه الكهربائي</strong> — للجروح تدرّج تيار مستمرّ؛ يبدّل التعبير الجيني (كيموكينات، سيتوكينات، كولاجين، MMP-1)؛ والتيارات النبضية أحادية/ثنائية الطور فعّالة (لا ضمادات التيار المجهري)؛ وTENS حسّن الألم والحجم في قرحات الاضطجاع. و<strong>الأمواج فوق الصوتية</strong> (كيلوهرتز: بثّ مجهري/تكهّف) تؤثّر في الطور التكاثري (↑نشاط بلاعم، كولاجين)؛ ومنخفضة التردّد ↓حجم القرحة الوريدية والعبء الجرثومي. و<strong>الاهتزاز</strong> — ↑توعية/تحبّب، ↑IGF-1/VEGF؛ واهتزاز كامل الجسم ↓ألم أطراف الحروق ويخفّف فقد عظم حروق الأطفال.' }
            ]}
          ]
        },
        {
          type: 'table', hy: '★ الأصناف الوظيفية لبروتينات MSC (جدول 23.5)',
          caption: { en: 'Functional classes of wound-healing proteins in MSC-containing skin substitutes (Table 23.5)', ar: 'الأصناف الوظيفية لبروتينات التئام الجرح في بدائل الجلد الحاوية على MSC (جدول 23.5)' },
          headers: [ { en: 'Protein group', ar: 'مجموعة البروتين' }, { en: 'Primary function', ar: 'الوظيفة الأساسية' } ],
          rows: [
            [ { en: 'MMP-1, -2, -3, -7, -8, -9, -10, -13', ar: 'MMP-1، -2، -3، -7، -8، -9، -10، -13' }, { en: 'Degrade matrix & growth factors → facilitate cell migration', ar: 'تحلّل المطرس وعوامل النمو → تسهّل هجرة الخلايا' } ],
            [ { en: 'TIMP-1, TIMP-2', ar: 'TIMP-1، TIMP-2' }, { en: 'Inhibit MMP activity; also angiogenic', ar: 'تثبّط نشاط MMP؛ ومولّدة للأوعية أيضاً' } ],
            [ { en: 'Ang-2, HB-EGF, EGF, FGF-7 (KGF), PlGF, PEDF, TPO, TGF-α, IGF', ar: 'Ang-2، HB-EGF، EGF، FGF-7 (KGF)، PlGF، PEDF، TPO، TGF-α، IGF' }, { en: 'Stimulate cell growth & migration', ar: 'تحفّز نمو الخلايا وهجرتها' } ],
            [ { en: 'bFGF, PDGF-AA/-AB/-BB, VEGF, VEGF-C, VEGF-D', ar: 'bFGF، PDGF-AA/-AB/-BB، VEGF، VEGF-C، VEGF-D' }, { en: 'Promote angiogenesis (plus proliferative & migratory effects)', ar: 'تعزّز التولّد الوعائي (مع آثار تكاثرية وهجرية)' } ],
            [ { en: 'TGF-β3, HGF', ar: 'TGF-β3، HGF' }, { en: 'Inhibit scar & contracture formation', ar: 'تثبّط تشكّل الندبة والتقفّع' } ],
            [ { en: 'IFN-α2', ar: 'IFN-α2' }, { en: 'Prevent fibrosis by lowering TGF-β1 & TGF-β2', ar: 'تمنع التليّف بخفض TGF-β1 وTGF-β2' } ],
            [ { en: 'α2-macroglobulin', ar: 'α2-ماكروغلوبولين' }, { en: 'Inhibit protease activity; coordinate growth-factor bioavailability', ar: 'يثبّط نشاط البروتياز؛ ينسّق توافر عوامل النمو' } ],
            [ { en: 'Acrp-30 (adiponectin)', ar: 'Acrp-30 (أديبونكتين)' }, { en: 'Regulate keratinocyte growth & activity', ar: 'ينظّم نمو ونشاط الخلايا القرنية' } ],
            [ { en: 'IL-1Ra', ar: 'IL-1Ra' }, { en: 'Anti-inflammatory (IL-1 receptor antagonist)', ar: 'مضاد للالتهاب (مناهض مستقبل IL-1)' } ],
            [ { en: 'N-GAL', ar: 'N-GAL' }, { en: 'Antibacterial (neutrophil gelatinase–associated lipocalin)', ar: 'مضاد للجراثيم (ليبوكالين المرتبط بجيلاتيناز العَدِلات)' } ],
            [ { en: 'LIF', ar: 'LIF' }, { en: 'Support angiogenic growth factors (leukemia inhibitory factor)', ar: 'يدعم عوامل النمو الوعائية (عامل تثبيط اللوكيميا)' } ],
            [ { en: 'SDF-1β', ar: 'SDF-1β' }, { en: 'Recruit cells to the site of tissue damage', ar: 'يجنّد الخلايا إلى موقع الأذية النسيجية' } ],
            [ { en: 'IGFBP-1, -2, -3', ar: 'IGFBP-1، -2، -3' }, { en: 'Regulate IGF and its proliferative effects', ar: 'تنظّم IGF وآثاره التكاثرية' } ]
          ]
        }
      ]
    }
  ],

  /* ===================== بنك الأسئلة ===================== */
  quizMeta: {
    title: 'بنك أسئلة — التئام الجروح (Sabiston فصل 23)',
    intro: 'أسئلة بأسلوب البورد تغطّي كامل الفصل. اختر الإجابة ليظهر التفسير.'
  },
  quiz: [
    {
      type: 'اختيار من متعدد', category: 'المراحل',
      q: 'ما الترتيب الصحيح لمراحل التئام الجرح الأربع؟',
      options: [
        'التهاب → إرقاء → نضج → تكاثر',
        'إرقاء → التهاب → تكاثر → نضج (إعادة تشكّل)',
        'تكاثر → التهاب → إرقاء → نضج',
        'إرقاء → تكاثر → التهاب → نضج'
      ],
      correct: 1,
      exp: 'المراحل الأربع بالترتيب: الإرقاء (فوري) → الالتهاب → التكاثر → النضج/إعادة التشكّل. وهي متداخلة وقد تجري معاً؛ وإن فشل التقدّم المرتّب يتوقّف الجرح في مرحلة (جرح مزمن).'
    },
    {
      type: 'اختيار من متعدد', category: 'الخلايا',
      q: 'حسب التسلسل الزمني لخلايا الجرح (الشكل 23.2)، أيُّ خلية ذروتها في اليوم الثالث وتُعدّ منظّم الالتئام الرئيسي؟',
      options: ['العَدِلة (ذروة يوم 2)', 'البلعم (macrophage) (ذروة يوم 3)', 'اللمفاوية (ذروة يوم 7)', 'الأرومة الليفية'],
      correct: 1,
      exp: 'البلاعم ذروتها اليوم 3 وهي الخلية المفتاحية المنظّمة للالتئام. العَدِلات ذروتها يوم 2، واللمفاويات يوم 7، والأرومات الليفية تسود الطور التكاثري.'
    },
    {
      type: 'صح/خطأ', category: 'الخلايا',
      q: 'العَدِلات (PMNs) ضرورية لالتئام الجرح ولا يلتئم بدونها.',
      options: ['صح', 'خطأ'],
      correct: 1,
      exp: 'خطأ. العَدِلات غير ضرورية للالتئام — فالبلاعم تتولّى البلعمة والدور المضاد للجراثيم، والشقوق المعقّمة تلتئم طبيعياً بدونها. كل عَدِلة تعيش ≤24 ساعة.'
    },
    {
      type: 'اختيار من متعدد', category: 'عوامل النمو',
      q: 'أيُّ عامل نمو هو الوحيد المعتمَد من إدارة الغذاء والدواء (FDA) للاستخدام في الجروح؟',
      options: ['TGF-β1', 'VEGF-A', 'PDGF-BB', 'FGF-2'],
      correct: 2,
      exp: 'PDGF-BB هو مستحضر عامل النمو الوحيد المعتمَد من FDA والأكثر دراسةً سريرياً. أما TGF-β فهو أقوى محفّز للتليّف (fibroplasia) لكنه غير معتمَد كعلاج.'
    },
    {
      type: 'اختيار من متعدد', category: 'الكولاجين',
      q: 'في جلد البالغ الطبيعي، ما النسبة التقريبية لأنماط الكولاجين؟',
      options: [
        '80% نمط III و20% نمط I',
        '80% نمط I و20% نمط III',
        '50% نمط I و50% نمط IV',
        '100% نمط I'
      ],
      correct: 1,
      exp: 'جلد البالغ ~80% كولاجين نمط I + 20% نمط III. ويزداد النمط III في حديثي الولادة والالتئام المبكر والجروح الجنينية. والنمط I هو كولاجين الجلد والعظم الرئيسي.'
    },
    {
      type: 'اختيار من متعدد', category: 'الكولاجين',
      q: 'مريض بعوز فيتامين C (إسقربوط). ما الخلل الكيميائي الحيوي الأساسي في تصنيع الكولاجين؟',
      options: [
        'فشل قصّ الببتيدات الطليعية',
        'فشل هدرلة البرولين/الليزين → لولب ثلاثي غير مستقرّ',
        'زيادة الترابط التشابكي المفرط',
        'فرط إنتاج النمط IV'
      ],
      correct: 1,
      exp: 'فيتامين C عامل مساعد لهدرلة البرولين والليزين؛ وعوزه يمنعها → سلاسل بِرو-α معيبة ولوالب غير مستقرّة → فقد الكولاجين الموجود → أوعية هشّة وأسنان متخلخلة.'
    },
    {
      type: 'اختيار من متعدد', category: 'قوة الشدّ',
      q: 'مقارنةً بالجلد السليم، أقصى قوة شدّ تبلغها الندبة الناضجة هي حوالي:',
      options: ['100%', 'حوالي 30%', 'حوالي 60%', 'حوالي 90%'],
      correct: 1,
      exp: 'قوة شدّ الندبة ~30% فقط من الجلد السليم. ترتفع بسرعة خلال 1–6 أسابيع ثم تستقرّ حتى سنة؛ وتبدأ زيادة قوة التمزّق بعد ~اليوم 21 (بالترابط التشابكي) لكنها لا تصل 100% أبداً.'
    },
    {
      type: 'اختيار من متعدد', category: 'التقلّص',
      q: 'الخلية المسؤولة عن تقلّص الجرح والتي تُبدي أكتين العضل الأملس α هي:',
      options: ['الخلية البطانية', 'الأرومة الليفية العضلية (myofibroblast)', 'الخلية القرنية', 'الخلية البدينة'],
      correct: 1,
      exp: 'الأرومة الليفية العضلية (myofibroblast) تقود التقلّص وتُبدي أكتين العضل الأملس α في ألياف إجهادية (يظهر اليوم 6، يدوم ~15 يوماً، يزول بـ4 أسابيع → موت مبرمج). التقفّع هو التقلّص المرضي عبر مفصل.'
    },
    {
      type: 'اختيار من متعدد', category: 'الالتئام الشاذ',
      q: 'ندبة نمت خارج حدود الجرح الأصلي، نادراً تتراجع، وتنكس بشدّة بعد الاستئصال وحده. التشخيص الأرجح:',
      options: ['ندبة ضخامية', 'جدرة (keloid)', 'تقفّع', 'قرحة Marjolin'],
      correct: 1,
      exp: 'الجدرة تتجاوز حدود الجرح، نادراً تتراجع، وتنكس 50–100% بعد الاستئصال وحده (لذا يُضاف تشعيع/كورتيكوستيرويد). الضخامية تبقى ضمن الحدود وغالباً تتراجع. الجدرة أشيع في البشرة الداكنة (15–20%).'
    },
    {
      type: 'اختيار من متعدد', category: 'الالتئام الشاذ',
      q: 'العلاج اللاباضع الوحيد المسنود بالبيّنات للندبة الضخامية المستمرّة هو:',
      options: [
        'حقن الكورتيكوستيرويد داخل الآفة (تريامسينولون 10–40 ملغ/مل)',
        'الاستئصال الجراحي وحده',
        'العلاج بالليزر',
        'حقن البليومايسين'
      ],
      correct: 0,
      exp: 'حقن التريامسينولون داخل الآفة في الأدمة الحليمية كل 2–4 أسابيع حتى التسطّح هو الخيار اللاباضع الوحيد الموصى به بدليل (50–100% يستجيبون، حتى 50% ينكسون). أذياته: ضمور جلد، نقص تصبّغ، توسّع شعيرات.'
    },
    {
      type: 'اختيار من متعدد', category: 'الجروح المزمنة',
      q: 'حسب التعريف، الجرح المزمن هو الذي يفشل في الالتئام التشريحي/الوظيفي خلال:',
      options: ['أسبوع واحد', 'أسبوعين', '3 أشهر', 'سنة كاملة'],
      correct: 2,
      exp: 'الجرح المزمن يفشل في التقدّم عبر إصلاح مرتّب وفي توقيته إلى السلامة خلال 3 أشهر. ويتّسم بـ↑MMPs/بروتيازات وأنواع أكسجين فعّالة و↑IL-1/IL-6/TNF-α مع ↓عوامل النمو.'
    },
    {
      type: 'اختيار من متعدد', category: 'الجروح المزمنة',
      q: 'سرطانة الخلايا الحرشفية الناشئة في ندبة حرق مزمنة تُسمّى:',
      options: ['ورم Merkel', 'قرحة Marjolin', 'داء Bowen', 'ورم حُبيبي قيحي'],
      correct: 1,
      exp: 'قرحة Marjolin = سرطانة خلايا حرشفية في ندبة حرق مزمنة. والجروح المزمنة الملتهبة (التهاب عظم ونقي، قرحات اضطجاع/ركودة وريدية) عرضة للتحوّل الخبيث → خذ خزعة من أي جرح مزمن غير نمطي.'
    },
    {
      type: 'اختيار من متعدد', category: 'العوامل',
      q: 'مريض على كورتيكوستيرويدات مزمنة لديه ضعف التئام ونقص قوة التمزّق. أيُّ مكمّل قد يعكس هذا التأثير؟',
      options: ['فيتامين C', 'فيتامين A', 'فيتامين K', 'الزنك'],
      correct: 1,
      exp: 'فيتامين A يضادّ القشرانيات مباشرةً ويعكس نقص قوة التمزّق الناجم عنها (المرتبط بالزمن والجرعة). والقشرانيات تُضعِف تكاثر الأرومات وتصنيع الكولاجين وتثبّت الجُسيمات الحالّة وتثبّط هجرة الخلايا القرنية.'
    },
    {
      type: 'اختيار من متعدد', category: 'العوامل',
      q: 'بخصوص التدخين والالتئام، أيُّ العبارات صحيحة؟',
      options: [
        'يزيد جريان دم الجرح بنسبة 30–40%',
        'يسبّب تقبّضاً وعائياً و↓جريان دم الجرح 30–40%، ويُنصح بإيقافه 4–6 أسابيع قبل الجراحة',
        'النيكوتين يثبّط التصاق الصفيحات',
        'لا يؤثّر في تصنيع الكولاجين'
      ],
      correct: 1,
      exp: 'التدخين → تقبّض وعائي محيطي و↓جريان دم الجرح 30–40%؛ والنيكوتين يثبّط بروستاسيكلين الصفيحات → ↑التصاقها → انسداد مجهري/إقفار. ويثبّط VEGF وتصنيع الكولاجين وفيتامين C. ويُنصح بإيقاف تامّ 4–6 أسابيع قبل الجراحة الانتقائية.'
    },
    {
      type: 'اختيار من متعدد', category: 'الضمادات',
      q: 'مقارنةً بجرح مكشوف يُترَك ليجفّ، معدّل التظهّر البشري تحت ضماد ساتر رطب يكون:',
      options: ['نصفه', 'مساوياً له', 'ضِعفه', 'ربعه'],
      correct: 2,
      exp: 'التظهّر تحت ضماد ساتر رطب ضِعف الجرح المكشوف الجافّ (pH حمضي خفيف + توتّر O₂ منخفض → يحبّذ تكاثر الأرومات والتحبّب). لكن الجروح غزيرة النضح/عالية الجراثيم تحتاج ضماداً ماصّاً مبيداً.'
    },
    {
      type: 'اختيار من متعدد', category: 'HBO',
      q: 'بخصوص المعالجة بالأكسجين عالي الضغط (HBO)، أيُّ مما يلي مضاد استطباب مطلق؟',
      options: [
        'القرحة السكرية المزمنة',
        'الريح الصدرية غير المضبوطة، والعلاج الحالي بالبليومايسين/الدوكسوروبيسين، والديسولفيرام',
        'نخر العظم الإشعاعي',
        'الطعوم المهدّدة'
      ],
      correct: 1,
      exp: 'مضادات الاستطباب المطلقة لـHBO: الريح الصدرية غير المضبوطة، البليومايسين/الدوكسوروبيسين الحالي/الحديث (سمّية قلبية رئوية)، والديسولفيرام (↑خطر سمّية O₂). والأشيع اختلاطاً هو الرضّ الضغطي للأذن الوسطى. البروتوكول: O₂ 100% عند 1.9–2.5 جو.'
    },
    {
      type: 'اختيار من متعدد', category: 'الضغط السلبي',
      q: 'بخصوص المعالجة بالضغط السلبي (NPWT/VAC)، أيُّ العبارات صحيحة؟',
      options: [
        'تزيد الوذمة المزمنة',
        'تزيل الوذمة وتزيد الجريان الموضعي والتحبّب، لكنها قد ترفع العدّ الجرثومي رغم تحسّن الالتئام',
        'تُنقص التولّد الوعائي',
        'موصى بها فقط للجروح المعقّمة الصغيرة'
      ],
      correct: 1,
      exp: 'NPWT (Argenta 1997) تزيل الوذمة المزمنة، ↑الجريان الموضعي والتولّد الوعائي والتحبّب، وتبدّل سائل الجرح (↓MMP-1/-2/-9 وTNF-α). وملاحظة مهمّة: رغم تحسّن الالتئام قد ترفع العدّ الجرثومي. وتعمل على الجروح الحادة وتحت الحادة والمزمنة.'
    },
    {
      type: 'اختيار من متعدد', category: 'الالتئام الجنيني',
      q: 'لماذا تلتئم جروح الجنين بلا ندبة؟ أيُّ العوامل صحيح؟',
      options: [
        '↑TGF-β1/β2 و↓الهيالورونان',
        '↓TGF-β والتهاب ضئيل، و↑الهيالورونان و↑TGF-β3 (مضاد الندبة)',
        'كثرة البلاعم والعَدِلات',
        '↑الترابط التشابكي للكولاجين'
      ],
      correct: 1,
      exp: 'الجنين: ↓TGF-β1/β2 وFGF-2 وPDGF، والتهاب ضئيل (قلة عَدِلات/بلاعم)، و↑الهيالورونان (مستمرّ، وزن عالٍ)، و↑TGF-β3 (مضاد الندبة)، وكولاجين شبكي رفيع. والانتقال للتندّب يحدث بداية الثلث الثالث؛ وα-SMA يظهر بعد 100 يوم حملي.'
    },
    {
      type: 'صح/خطأ', category: 'الالتئام الشاذ',
      q: 'الندبة الضخامية تبقى ضمن حدود الجرح الأصلي وغالباً تتراجع تلقائياً، بينما الجدرة تتجاوز الحدود ونادراً تتراجع.',
      options: ['صح', 'خطأ'],
      correct: 0,
      exp: 'صح. الضخامية ضمن الحدود وقابلة للعكس (تزول بزوال شدّ الجلد وعوامل النمو)؛ والجدرة تتجاوز الحدود، استعداد وراثي يُشغَّل لا رجعياً بـTGF-β، ↑تصنيع كولاجين و↓تحلّل، ونادراً تتراجع.'
    },
    {
      type: 'اختيار من متعدد', category: 'الطور التكاثري',
      q: 'في الطور التكاثري، أيُّ عامل يعطي التحفيز الوعائي الأولي في أول 3 أيام قبل أن يتولّى VEGF الأيام 4–7؟',
      options: ['PDGF-AA', 'FGF-2', 'TGF-β3', 'الإندوستاتين'],
      correct: 1,
      exp: 'FGF-2 (القاعدي) يعطي التحفيز الوعائي الأولي في أول 3 أيام، ثم يتولّى VEGF التحفيز المطوّل من اليوم 4 حتى 7 (بتأثير معتمد على الجرعة). والنسيج الحُبيبي هو سِمة الطور التكاثري.'
    },
    {
      type: 'اختيار من متعدد', category: 'المطرس',
      q: 'الفيبرين السدّي (fibrin sealant) التجاري قد يثبّط الالتئام الباكر بعمله حاجزاً ميكانيكياً. أيُّ إضافة تعكس هذا التثبيط وترفع قوة الشدّ فوق الجروح المخيطة؟',
      options: [
        'إضافة IFN-γ',
        'إضافة TGF-β',
        'إضافة كولاجيناز (MMP-1)',
        'إضافة الإندوستاتين'
      ],
      correct: 1,
      exp: 'الفيبرين السدّي (≈10× فيبرين البلازما) يوفّر ختماً كتيماً لكنه قد يعيق الإصلاح الخلوي الباكر. وتدعيمه بـTGF-β يعكس التثبيط ويرفع قوة الشدّ فوق الجروح المخيطة — عبر هجرة خلوية أفضل، إزالة أسرع للسدّ، كبت الجيلاتيناز (MMP-9)، وتعزيز تصنيع المطرس.'
    },
    {
      type: 'صح/خطأ', category: 'الالتئام الشاذ',
      q: 'قابلية تشكّل الجدرة وراثية متعدّدة الجينات، وتتورّط فيها مسارات مثل MAPK والتيناسين C وTGF-β، ولا توجد حتى الآن طريقة مثبَتة للوقاية منها.',
      options: ['صح', 'خطأ'],
      correct: 0,
      exp: 'صح. الجدرة استعداد وراثي متعدّد الجينات (توريث عائلي، توافق توائم، انتشار عرقي)، ومساراتها تشمل الموت المبرمج والإدخال الخلوي وتفاعل سيتوكين–مستقبل وMAPK والتيناسين C وjun وTGF-β/VEGF؛ وأهداف مقترَحة كـFOS وEGR1. ولا توجد طريقة وقاية مثبَتة، وهي غالباً عنيدة على العلاج الدوائي والجراحي.'
    },
    {
      type: 'اختيار من متعدد', category: 'العوامل',
      q: 'أيُّ مما يلي يفسّر — جزئياً — هشاشة الكولاجين وضعف هجرة الأرومات الليفية في الجرح السكري؟',
      options: [
        'نقص الترابط التشابكي بسبب فرط فيتامين C',
        'غلكزة المطرس (glycation) التي تجعل الكولاجين هشّاً وتُنقص التماسّات البؤرية أرومة–مطرس',
        'فرط إنتاج TGF-β3 المضاد للندبة',
        'زيادة مستقبلات الهيالورونيك'
      ],
      correct: 1,
      exp: 'في الجرح السكري: غلكزة المطرس تجعل الكولاجين هشّاً، وغلكجة الكولاجين تُنقص تشكّل التماسّات البؤرية بين الأرومة والمطرس → ↓هجرة الأرومات. ويُضاف ↑تحلّل الكولاجين و↓ترسّبه، ونواتج الغلكجة النهائية المتقدّمة (AGEs) ترفع TNF-α/IL-1 وتعيق التصنيع، مع نقص بروتين الصدمة الحرارية الذي يُضعِف الطور الباكر.'
    },
    {
      type: 'اختيار من متعدد', category: 'الخلايا الجذعية',
      q: 'في بدائل الجلد الحاوية على الخلايا الجذعية المَتوسّطة (MSCs)، أيُّ بروتينين يُصنَّفان أساساً كمثبّطين لتشكّل الندبة والتقفّع (جدول 23.5)؟',
      options: [
        'MMP-9 وN-GAL',
        'TGF-β3 وHGF',
        'PDGF-BB وVEGF-C',
        'IL-1Ra وLIF'
      ],
      correct: 1,
      exp: 'حسب جدول 23.5، TGF-β3 وHGF (عامل نمو الخلايا الكبدية) يثبّطان تشكّل الندبة والتقفّع. أما MMPs فتحلّل المطرس/عوامل النمو، وTIMP تثبّطها، وbFGF/PDGF/VEGF تعزّز التوعية، وN-GAL مضاد جراثيم، وIL-1Ra مضاد التهاب. وIFN-α2 يمنع التليّف بخفض TGF-β1/β2.'
    },
    {
      type: 'صح/خطأ', category: 'الجروح المزمنة',
      q: 'في الجرح المزمن، تُعدّ العَدِلات والبلاعم الوافدة المصدر الأساسي للبروتيازات مثل الكاثيبسين G وإيلاستاز العَدِلات ومفعّل البلازمينوجين اليوروكينازي.',
      options: ['صح', 'خطأ'],
      correct: 0,
      exp: 'صح. رغم أن الخلايا القرنية والأرومات والبطانة المفعَّلة ترفع البروتيازات، فإن العَدِلات والبلاعم الوافدة تُعدّ المصدر الأساسي — خاصة الكاثيبسين G، ومفعّل البلازمينوجين النمط اليوروكينازي (urokinase)، وإيلاستاز العَدِلات. والسيتوكينات الالتهابية تُحرّض MMP وتُخفِّض TIMP معاً.'
    }
  ]
};
