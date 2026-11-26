/* ============================================================
   الاستجابة الالتهابية (The Inflammatory Response) — تغطية شاملة كاملة
   المصدر: Sabiston Textbook of Surgery, 22nd ed., Chapter 32
   المؤلفتان: Letitia E. Bible & Alicia M. Mohr
   ------------------------------------------------------------
   تغطية كاملة لكل أقسام الفصل وكل حقيقة فيه — بلا حذف ولا اختصار —
   بصياغة منظّمة (نوطة/جداول) من إنشائي، لا نسخ حرفي. ثنائية اللغة.
   ============================================================ */
window.LECTURE_DATA = {
  meta: {
    pageTitle: 'الاستجابة الالتهابية — تغطية كاملة — البورد الجراحي',
    brand: 'M Y · E X A M S',
    title: 'الاستجابة الالتهابية — تغطية كاملة',
    subtitle: 'The Inflammatory Response · Sabiston فصل 32 · Bible & Mohr',
    metaItems: [
      { icon: '🔥', text: 'فصل 32 — كامل' },
      { icon: '📊', text: 'كل الأقسام والجداول' },
      { icon: '🌐', text: 'إنكليزي ↔ عربي' }
    ],
    footer: {
      brand: 'M Y · E X A M S',
      line1: 'منصة تحضير البورد الجراحي',
      line2: 'المصدر: Sabiston Textbook of Surgery, 22nd ed., Ch.32 — تغطية كاملة مُعاد صياغتها للأغراض التعليمية'
    }
  },

  tabs: [
    { id: 'intro',        icon: '🌐', label: { en: 'Intro & Mechanisms', ar: 'مقدمة وآليات' } },
    { id: 'innate',       icon: '🛡️', label: { en: 'Innate & PRRs', ar: 'الفطرية والمستقبلات' } },
    { id: 'pathways',     icon: '🔗', label: { en: 'Pathways & Adaptive', ar: 'المسارات والمكتسبة' } },
    { id: 'cytokines',    icon: '🧪', label: { en: 'Cytokines', ar: 'السيتوكينات' } },
    { id: 'proteins',     icon: '⚗️', label: { en: 'Proteins · Enzymes · NO', ar: 'بروتينات وأنزيمات وNO' } },
    { id: 'cells',        icon: '🦠', label: { en: 'Innate Cells', ar: 'الخلايا الفطرية' } },
    { id: 'lymphocytes',  icon: '🧬', label: { en: 'Lymphocytes', ar: 'اللمفاويات' } },
    { id: 'microbiome',   icon: '🧫', label: { en: 'Microbiome & EVs', ar: 'الجراثيم والحويصلات' } },
    { id: 'neuro',        icon: '🧠', label: { en: 'Stress & Neuro', ar: 'الإجهاد والعصبي' } },
    { id: 'chronic',      icon: '⏳', label: { en: 'Chronic Inflammation', ar: 'الالتهاب المزمن' } },
    { id: 'critical',     icon: '🏥', label: { en: 'SIRS · CARS · PICS', ar: 'SIRS · CARS · PICS' } },
    { id: 'interventions',icon: '💊', label: { en: 'Interventions', ar: 'التدخّلات' } },
    { id: 'quiz',         icon: '📝', label: { en: 'Question Bank', ar: 'بنك الأسئلة' } }
  ],

  keypoints: {
    center: { en: 'Inflammatory Response (full)', ar: 'الاستجابة الالتهابية (كامل)' },
    branches: [
      { icon: '🛡️', title: { en: 'Recognition', ar: 'التعرّف' }, items: [
        { en: 'PAMPs (microbes, e.g. LPS) & DAMPs/alarmins (sterile injury, e.g. HMGB1, HSP70) sensed by PRRs', ar: 'PAMPs (ميكروبات، مثل LPS) وDAMPs/منبّهات الخطر (أذية عقيمة، مثل HMGB1، HSP70) تُستشعَر بـPRRs' },
        { en: 'PRR families: TLRs (TLR4↔LPS/HMGB1), NLRs → NLRP3 inflammasome → caspase-1 → IL-1β/IL-18', ar: 'عائلات PRR: TLRs (TLR4↔LPS/HMGB1)، NLRs → جسيم NLRP3 الالتهابي → caspase-1 → IL-1β/IL-18' }
      ]},
      { icon: '🧪', title: { en: 'Cytokines', ar: 'السيتوكينات' }, items: [
        { en: 'Hyperacute (1–2 h): TNF-α, IL-1β (pyrogens). Subacute (1–4 h): IL-6 (acute-phase, prognosticator), IL-8', ar: 'فائقة الحدّة (1–2 سا): TNF-α، IL-1β (مولّدا حرارة). تحت حادّة (1–4 سا): IL-6 (طور حاد، منبئ)، IL-8' },
        { en: 'Anti-inflammatory: IL-10, IL-4, TGF-β', ar: 'مضادة الالتهاب: IL-10، IL-4، TGF-β' }
      ]},
      { icon: '🦠', title: { en: 'Cells', ar: 'الخلايا' }, items: [
        { en: 'Neutrophils first (NETs, 3 granules); macrophages M1 (pro) vs M2 (repair); dendritic cells = top APC', ar: 'العدلات أولاً (NETs، 3 حبيبات)؛ البلاعم M1 (محرّضة) مقابل M2 (إصلاح)؛ الخلايا التغصّنية = أقوى APC' },
        { en: 'T cells Th1/Th2/Th17/Treg + CD8 cytotoxic; B cells (Ig/class switch); NK cells (8–20% lymphocytes)', ar: 'الخلايا T: Th1/Th2/Th17/Treg + CD8 سامّة؛ الخلايا B (Ig/تبديل صنف)؛ NK (8–20% من اللمفاويات)' }
      ]},
      { icon: '🧠', title: { en: 'Neuro-immune', ar: 'عصبي-مناعي' }, items: [
        { en: 'HPA axis → cortisol (anti-inflammatory acutely); sympathetic catecholamines (cell egress)', ar: 'محور HPA → كورتيزول (مضاد التهاب حادّاً)؛ كاتيكولامينات ودّية (تحرير الخلايا)' },
        { en: 'Cholinergic anti-inflammatory pathway: vagus → ACh → α7nAChR → ↓NF-κB → ↓cytokines', ar: 'المسار الكوليني المضاد للالتهاب: المبهم → ACh → α7nAChR → ↓NF-κB → ↓سيتوكينات' }
      ]},
      { icon: '🏥', title: { en: 'Critical illness', ar: 'العناية الحرجة' }, items: [
        { en: 'SIRS (≥2: T, HR>90, RR>20, WBC) → if infected = sepsis; CARS = compensatory anti-inflammatory', ar: 'SIRS (≥2: حرارة، نبض>90، تنفّس>20، كريات بيض) → إن وُجدت عدوى = إنتان؛ CARS = مضادة تعويضية' },
        { en: 'CCI (>10–14 ICU days) → PICS (persistent inflammation, immunosuppression, catabolism; MDSCs)', ar: 'CCI (>10–14 يوم ICU) → PICS (التهاب مستمر، كبت مناعي، تقويض؛ MDSCs)' }
      ]},
      { icon: '💊', title: { en: 'Interventions', ar: 'التدخّلات' }, items: [
        { en: 'Sepsis immunotherapy (GM-CSF/IL-7/IFN-γ/anti-PD-1); vagal stimulation; epigenetics; FMT', ar: 'علاج مناعي للإنتان (GM-CSF/IL-7/IFN-γ/مضاد PD-1)؛ تنبيه مبهمي؛ علم فوق الجينات؛ FMT' },
        { en: 'Activated protein C failed (no mortality benefit, ↑bleeding); precision medicine is the frontier', ar: 'بروتين C المفعّل فشل (لا فائدة بقيا، ↑نزف)؛ الطب الدقيق هو الأفق' }
      ]}
    ]
  },

  sections: [
    /* ===================== 1) المقدمة والآليات ===================== */
    {
      id: 'intro',
      title: { en: 'Introduction & Inflammatory Response Mechanisms', ar: 'المقدمة وآليات الاستجابة الالتهابية' },
      intro: { en: 'Source: Sabiston 22e, Ch.32 — Introduction & Inflammatory Response Mechanisms.', ar: 'المصدر: Sabiston ط22، فصل 32 — المقدمة وآليات الاستجابة الالتهابية.' },
      blocks: [
        {
          type: 'paragraph', hy: '★ المفهوم المحوري',
          html: {
            en: `Inflammation is a cornerstone of effective tissue repair and the return to homeostasis. After microbes, injury, or systemic stress, inflammatory pathways fire to clear pathogens and steer healing. A <strong>localized</strong> response is beneficial, but a major insult can drive a <strong>dysregulated, inappropriate systemic</strong> response. A central clinical lesson: <strong>the body's response to injury is often as important a determinant of outcome as the injury itself</strong> — patients who die differ from survivors mainly in the <em>degree and duration</em> of their dysregulated acute inflammatory response. Mastering how inflammation is initiated, mitigated, and potentiated explains the many phenotypes a surgical patient may show: a local reaction to surgery, SIRS, multiple organ failure, and chronic critical illness (CCI).`,
            ar: `الالتهاب حجر الزاوية في الإصلاح النسيجي الفعّال والعودة إلى التوازن الداخلي. وبعد الميكروبات أو الأذية أو الإجهاد الجهازي، تنطلق المسارات الالتهابية لتصفية الممرضات وتوجيه الشفاء. والاستجابة <strong>الموضعية</strong> مفيدة، لكن الإهانة الكبرى قد تقود استجابة <strong>جهازية غير منضبطة وغير ملائمة</strong>. والدرس السريري المحوري: <strong>استجابة الجسم للأذية غالباً ما تكون محدِّداً للإنذار لا يقلّ أهميةً عن الأذية نفسها</strong> — فالمرضى الذين يموتون يختلفون عن الناجين أساساً في <em>درجة ومدة</em> استجابتهم الالتهابية الحادة غير المنضبطة. وإتقان كيفية بدء الالتهاب وتخفيفه وتقويته يفسّر الأنماط الظاهرية المتعدّدة لدى المريض الجراحي: تفاعل موضعي تجاه الجراحة، SIRS، فشل أعضاء متعدّد، ومرض حرج مزمن (CCI).` }
        },
        {
          type: 'info-box', variant: 'success', hy: '★ العلامات السريرية الخمس',
          html: {
            en: `At the tissue level inflammation shows five cardinal features: <strong>redness, swelling, heat, pain, and loss of function</strong>. These arise from coordinated <strong>immune, vascular, and inflammatory-cell</strong> responses. The inflammatory response is the orchestrated activation of signaling pathways that mobilize inflammatory cells from the blood plus mediators from resident tissue cells.`,
            ar: `على مستوى النسيج يُظهِر الالتهاب خمس سمات أساسية: <strong>الاحمرار، التورّم، الحرارة، الألم، وفقدان الوظيفة</strong>. وتنشأ من استجابات منسّقة <strong>مناعية ووعائية وخلوية التهابية</strong>. والاستجابة الالتهابية هي التفعيل المنسّق لمسارات إشارية تحشد الخلايا الالتهابية من الدم إضافةً إلى وسائط من خلايا النسيج المقيمة.` }
        },
        {
          type: 'card', highlight: true, hy: '★★ الآليات الأربع المشتركة',
          title: { en: 'Four shared mechanisms of every inflammatory response', ar: 'الآليات الأربع المشتركة لكل استجابة التهابية' },
          blocks: [
            { type: 'paragraph', html: {
              en: `The process depends on the nature and location of the stimulus, yet all inflammatory responses share the same four-step backbone:`,
              ar: `تعتمد العملية على طبيعة المنبّه وموقعه، ومع ذلك تشترك كل الاستجابات الالتهابية في الهيكل ذاته من أربع خطوات:` }},
            { type: 'ordered-list', items: [
              { en: '<strong>Cell-surface pattern receptors recognize the stimulus</strong> (PRRs detect PAMPs/DAMPs).', ar: '<strong>مستقبلات الأنماط على سطح الخلية تتعرّف على المنبّه</strong> (PRRs تكشف PAMPs/DAMPs).' },
              { en: '<strong>Inflammatory pathways are activated</strong> (intracellular signaling: NF-κB, MAPK, JAK-STAT).', ar: '<strong>تُفعَّل المسارات الالتهابية</strong> (إشارة داخل خلوية: NF-κB، MAPK، JAK-STAT).' },
              { en: '<strong>Inflammatory markers are released</strong> (cytokines, proteins, lipid mediators).', ar: '<strong>تُطلَق المشعرات الالتهابية</strong> (سيتوكينات، بروتينات، وسائط شحمية).' },
              { en: '<strong>Inflammatory cells are recruited</strong> to the site of injury or infection.', ar: '<strong>تُجنَّد الخلايا الالتهابية</strong> إلى موقع الأذية أو العدوى.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 2) المناعة الفطرية والمستقبلات ===================== */
    {
      id: 'innate',
      title: { en: 'Innate Immunity & Pattern-Recognition Receptors', ar: 'المناعة الفطرية ومستقبلات التعرّف على الأنماط' },
      intro: { en: 'Source: Sabiston 22e, Ch.32 — Innate Immunity and Pattern Recognition Receptor Activation (Fig. 32.1).', ar: 'المصدر: Sabiston ط22، فصل 32 — المناعة الفطرية وتفعيل مستقبلات التعرّف على الأنماط (شكل 32.1).' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `The <strong>innate immune system</strong> is the first line of defense: it detects microbes, launches mechanisms to eliminate infectious threats, and is a key activator of the adaptive system. Its components are: <strong>physical barriers</strong> (epithelium, mucus); <strong>immune cells</strong> (neutrophils, dendritic cells, macrophages, natural-killer [NK] cells); <strong>cytokines</strong>; and the <strong>complement</strong> proteins. Detection relies on <strong>germline-encoded pattern-recognition receptors (PRRs)</strong> that survey extracellular and intracellular space for conserved microbial signatures. This model captures two features of innate immunity: distinguishing <strong>infectious non-self from self</strong>, and using that recognition to <strong>activate the adaptive response</strong>.`,
            ar: `<strong>الجهاز المناعي الفطري</strong> هو خط الدفاع الأول: يكشف الميكروبات، ويُطلق آليات لإزالة التهديدات العدوائية، وهو مُفعِّل رئيسي للجهاز المكتسب. ومكوّناته: <strong>حواجز فيزيائية</strong> (الظهارة، المخاط)؛ <strong>خلايا مناعية</strong> (عدلات، خلايا تغصّنية، بلاعم، خلايا قاتلة طبيعية NK)؛ <strong>سيتوكينات</strong>؛ وبروتينات <strong>المتمّمة</strong>. ويعتمد الكشف على <strong>مستقبلات التعرّف على الأنماط (PRRs) المُرمَّزة سُلالياً</strong> التي تمسح الحيّز خارج الخلوي وداخله بحثاً عن بصمات ميكروبية محفوظة. ويلتقط هذا النموذج سمتين للمناعة الفطرية: تمييز <strong>اللاذات العدوائية عن الذات</strong>، واستخدام ذلك التعرّف لـ<strong>تفعيل الاستجابة المكتسبة</strong>.` }
        },
        {
          type: 'compare-grid', hy: '★★ PAMPs مقابل DAMPs',
          cards: [
            { variant: 'acute', title: { en: 'PAMPs (infectious)', ar: 'PAMPs (عدوائية)' },
              blocks: [{ type: 'paragraph', html: {
                en: `<strong>Pathogen-associated molecular patterns</strong> — conserved microbial structures (bacterial, fungal, viral) and biosynthetic molecules such as nucleic acids. They trigger inflammation by activating PRRs and igniting the innate response against infection.`,
                ar: `<strong>أنماط جزيئية مرتبطة بالممرضات</strong> — بنى ميكروبية محفوظة (جرثومية، فطرية، فيروسية) وجزيئات اصطناعية حيوية مثل الأحماض النووية. تُحرّض الالتهاب بتفعيل PRRs وإشعال الاستجابة الفطرية ضد العدوى.` }}] },
            { variant: 'chronic', title: { en: 'DAMPs / alarmins (sterile)', ar: 'DAMPs / منبّهات الخطر (عقيمة)' },
              blocks: [{ type: 'paragraph', html: {
                en: `<strong>Damage-associated molecular patterns</strong> — host biomolecules that start and sustain <em>non-infectious</em> ("sterile") inflammation. Features: (1) released rapidly after <strong>non-programmed cell death</strong>; (2) immune cells can also produce/release them <strong>without dying</strong>; (3) they recruit and activate receptor-bearing innate cells (incl. dendritic cells) → also promote adaptive immunity; (4) they help <strong>restore homeostasis</strong> by driving reconstruction of destroyed tissue.`,
                ar: `<strong>أنماط جزيئية مرتبطة بالأذية</strong> — جزيئات حيوية للمضيف تبدأ وتُديم التهاباً <em>غير عدوائي</em> («عقيم»). وخصائصها: (1) تتحرّر بسرعة بعد <strong>الموت الخلوي غير المبرمج</strong>؛ (2) يمكن للخلايا المناعية إنتاجها/إطلاقها <strong>دون أن تموت</strong>؛ (3) تجنّد وتفعّل خلايا فطرية حاملة للمستقبلات (منها التغصّنية) → فتعزّز المناعة المكتسبة أيضاً؛ (4) تساعد على <strong>استعادة التوازن</strong> بدفع إعادة بناء النسيج المُتلَف.` }}] }
          ]
        },
        {
          type: 'card', hy: '★★ عائلات TLR',
          title: { en: 'Toll-like receptors (TLRs) — the best-studied PRRs', ar: 'مستقبلات Toll (TLRs) — أكثر PRRs دراسةً' },
          blocks: [
            { type: 'paragraph', html: {
              en: `PRR families include <strong>TLRs, C-type lectin receptors (CLRs), RIG-I–like receptors, AIM2-like receptors, and leucine-rich-repeat (NOD-like) receptors</strong>. TLR signaling activates an intracellular cascade that drives <strong>nuclear translocation of transcription factors</strong> — chiefly <strong>NF-κB</strong> or <strong>interferon regulatory factor 3 (IRF3)</strong> — which bind promoters of target genes including <strong>IFN-α and TNF</strong>. DAMPs and PAMPs <strong>share receptors (e.g., TLR4)</strong>, underscoring the overlap between infectious and sterile responses. TLR signaling is tuned post-transcriptionally (ubiquitination, phosphorylation, microRNAs) and by the cellular localization of the receptors/complexes. <strong>Ten human TLRs</strong> are recognized.`,
              ar: `تشمل عائلات PRR: <strong>TLRs، مستقبلات اللكتين من النمط C (CLRs)، مستقبلات شبيهة RIG-I، مستقبلات شبيهة AIM2، ومستقبلات غنية بالتكرار اللوسيني (شبيهة NOD)</strong>. وإشارة TLR تفعّل سلسلة داخل خلوية تقود <strong>انتقال عوامل النسخ إلى النواة</strong> — أساساً <strong>NF-κB</strong> أو <strong>عامل تنظيم الإنترفيرون 3 (IRF3)</strong> — التي ترتبط بمحفّزات جينات هدف منها <strong>IFN-α وTNF</strong>. وتتشارك DAMPs وPAMPs <strong>المستقبلات (مثل TLR4)</strong>، ما يؤكّد التداخل بين الاستجابات العدوائية والعقيمة. وتُضبَط إشارة TLR بعد النسخ (يوبيكويتين، فسفرة، microRNA) وبموقع المستقبلات/معقّداتها داخل الخلية. وهناك <strong>عشرة TLRs بشرية</strong>.` }},
            { type: 'table',
              caption: { en: 'Key TLR ligands', ar: 'روابط TLR الرئيسية' },
              headers: [ { en: 'TLR', ar: 'TLR' }, { en: 'Recognizes', ar: 'يتعرّف على' } ],
              rows: [
                [ 'TLR4', { en: 'Bacterial lipopolysaccharide (LPS); also DAMPs HMGB1 & heat-shock protein 70; mediates sterile inflammation in ischemia–reperfusion', ar: 'الذيفان الداخلي الجرثومي (LPS)؛ وأيضاً DAMPs (HMGB1 وبروتين الصدمة الحرارية 70)؛ يتوسّط الالتهاب العقيم في الإقفار–إعادة التروية' } ],
                [ 'TLR1 / TLR2 / TLR6', { en: 'Other common bacterial lipoproteins', ar: 'بروتينات شحمية جرثومية شائعة أخرى' } ],
                [ 'TLR3', { en: 'Double-stranded RNA', ar: 'RNA مزدوج السلسلة' } ],
                [ 'TLR7 / TLR8', { en: 'Single-stranded RNA (viral)', ar: 'RNA مفرد السلسلة (فيروسي)' } ]
              ]
            }
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ NLRs وجسيم NLRP3 الالتهابي',
          title: { en: 'NLRs & the inflammasome (NLRP3)', ar: 'NLRs وجسيم الالتهاب (NLRP3)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'NLRs assemble in the cytoplasm into the <strong>inflammasome</strong>, an essential intracellular PRR. They complex with <strong>ASC</strong> (apoptosis-associated speck-like protein with a caspase-recruitment domain).', ar: 'تتجمّع NLRs في الهيولى لتكوين <strong>جسيم الالتهاب (inflammasome)</strong>، وهو PRR داخل خلوي أساسي. وتتعقّد مع <strong>ASC</strong> (بروتين بقعي مرتبط بالاستماتة يحوي نطاق تجنيد الكاسباز).' },
              { en: 'The inflammasome regulates <strong>sterile inflammation</strong> (via endogenous alarmins) and activates the innate response (via foreign PAMPs).', ar: 'وينظّم جسيم الالتهاب <strong>الالتهاب العقيم</strong> (عبر منبّهات الخطر الداخلية) ويفعّل الاستجابة الفطرية (عبر PAMPs الأجنبية).' },
              { en: 'The best-studied NLR is <strong>NLRP3</strong>. Once primed, NLRP3 activates protease <strong>caspase-1</strong>, which cleaves and triggers secretion of pro-inflammatory <strong>IL-1β and IL-18</strong> by macrophages, plus the alarmin <strong>HMGB1</strong>.', ar: 'وأكثر NLR دراسةً هو <strong>NLRP3</strong>. وبعد تهيئته يفعّل <strong>caspase-1</strong> البروتيازي الذي يشطر ويُطلق <strong>IL-1β وIL-18</strong> المحرّضين للالتهاب من البلاعم، إضافةً إلى منبّه الخطر <strong>HMGB1</strong>.' },
              { en: 'Key in sterile inflammation of <strong>metabolic disease, atherosclerosis, and neuroinflammatory disorders</strong>; emerging evidence links the NLRP3 inflammasome to <strong>sepsis-associated cardiomyopathy</strong>.', ar: 'ومحوري في الالتهاب العقيم لـ<strong>الأمراض الاستقلابية والتصلّب العصيدي واضطرابات الالتهاب العصبي</strong>؛ وتربط أدلة ناشئة جسيم NLRP3 بـ<strong>اعتلال العضلة القلبية المرافق للإنتان</strong>.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 3) المسارات والمناعة المكتسبة ===================== */
    {
      id: 'pathways',
      title: { en: 'Inflammatory Pathways & Adaptive Immunity', ar: 'المسارات الالتهابية والمناعة المكتسبة' },
      intro: { en: 'Source: Sabiston 22e, Ch.32 — Activation of Inflammatory Pathways (NF-κB, MAPK) & Adaptive Immunity.', ar: 'المصدر: Sabiston ط22، فصل 32 — تفعيل المسارات الالتهابية (NF-κB، MAPK) والمناعة المكتسبة.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Primary inflammatory stimuli — microbial products and cytokines (<strong>IL-1β, IL-6, TNF-α</strong>) — act through <strong>TLRs and the IL-1, IL-6, and TNF receptors</strong>. Receptor engagement triggers the major intracellular signaling routes: <strong>MAPK</strong>, <strong>NF-κB</strong>, and the <strong>JAK–STAT</strong> pathway.`,
            ar: `المنبّهات الالتهابية الأولية — منتجات ميكروبية وسيتوكينات (<strong>IL-1β، IL-6، TNF-α</strong>) — تعمل عبر <strong>TLRs ومستقبلات IL-1 وIL-6 وTNF</strong>. وارتباط المستقبل يُطلق المسارات الإشارية الداخلية الكبرى: <strong>MAPK</strong>، <strong>NF-κB</strong>، ومسار <strong>JAK–STAT</strong>.` }
        },
        {
          type: 'compare-grid', hy: '★★ NF-κB مقابل MAPK',
          cards: [
            { variant: 'acute', title: { en: 'NF-κB pathway', ar: 'مسار NF-κB' },
              blocks: [{ type: 'paragraph', html: {
                en: `A transcription factor central to <strong>inflammation, immunity, and apoptosis</strong>. Induced by pathogen products, inflammatory cytokines, and many enzymes. <strong>LPS → TLR4</strong> releases NF-κB, allowing its <strong>nuclear transport</strong> and upregulation of cytokine genes. In the cytoplasm, <strong>IκB proteins inhibit NF-κB</strong>. The pathway governs pro-inflammatory cytokine production and inflammatory-cell recruitment.`,
                ar: `عامل نسخ محوري لـ<strong>الالتهاب والمناعة والاستماتة</strong>. يُحرَّض بمنتجات الممرضات والسيتوكينات الالتهابية وأنزيمات كثيرة. و<strong>LPS → TLR4</strong> يحرّر NF-κB مُتيحاً <strong>انتقاله للنواة</strong> وتصعيد جينات السيتوكينات. وفي الهيولى تُثبِّط <strong>بروتينات IκB</strong> عامل NF-κB. ويتحكّم المسار بإنتاج السيتوكينات المحرّضة وتجنيد الخلايا الالتهابية.` }}] },
            { variant: 'chronic', title: { en: 'MAPK pathway', ar: 'مسار MAPK' },
              blocks: [{ type: 'paragraph', html: {
                en: `A family of <strong>serine/threonine kinases</strong> directing responses to osmotic stress, mitogens, heat shock, and inflammatory cytokines (IL-1, TNF-α, IL-6) — regulating proliferation, differentiation, survival, and apoptosis. Members: <strong>ERK1/2, p38, and JNK</strong>. <strong>ERKs</strong> respond to mitogens/differentiation signals, whereas <strong>inflammatory & stress stimuli activate JNK and p38</strong>.`,
                ar: `عائلة من <strong>كينازات السيرين/الثريونين</strong> توجّه الاستجابات للإجهاد التناضحي والمولّدات الانقسامية والصدمة الحرارية والسيتوكينات الالتهابية (IL-1، TNF-α، IL-6) — مُنظِّمةً التكاثر والتمايز والبقاء والاستماتة. وأفرادها: <strong>ERK1/2، p38، وJNK</strong>. و<strong>ERK</strong> تستجيب للمولّدات الانقسامية/إشارات التمايز، بينما <strong>المنبّهات الالتهابية والإجهادية تفعّل JNK وp38</strong>.` }}] }
          ]
        },
        {
          type: 'info-box', variant: 'success', hy: '★★ المسار الثالث: JAK–STAT',
          html: {
            en: `The third major signaling route triggered by receptor engagement — alongside NF-κB and MAPK — is the <strong>JAK–STAT pathway</strong> (Janus kinase → signal transducer and activator of transcription). It is the dominant route for many <strong>cytokine and interferon receptors</strong>: ligand binding clusters receptor-associated JAKs, which phosphorylate <strong>STAT</strong> proteins that then dimerize, translocate to the nucleus, and switch on target genes. Board-relevant tie-in: in the cholinergic anti-inflammatory pathway, α7nAChR engagement activates a <strong>JAK2–STAT3 cascade</strong> inside macrophages that helps shut down pro-inflammatory cytokine output (Fig. 32.7).`,
            ar: `المسار الإشاري الكبير الثالث الذي يُطلَق بارتباط المستقبل — إلى جانب NF-κB وMAPK — هو <strong>مسار JAK–STAT</strong> (كيناز يانوس → ناقل الإشارة ومفعّل النسخ). وهو الطريق المسيطر لكثير من <strong>مستقبلات السيتوكينات والإنترفيرونات</strong>: ارتباط الرابط يجمّع كينازات JAK المرتبطة بالمستقبل، فتفسفِر بروتينات <strong>STAT</strong> التي تتثنّى ثم تنتقل إلى النواة وتُشغِّل الجينات الهدف. وربطٌ مهمّ للبورد: في المسار الكوليني المضاد للالتهاب، يفعّل ارتباط α7nAChR سلسلة <strong>JAK2–STAT3</strong> داخل البلاعم تساعد على إيقاف إنتاج السيتوكينات المحرّضة (شكل 32.7).` }
        },
        {
          type: 'card', hy: '★ الفطرية مقابل المكتسبة — الخطّ الفاصل يتلاشى',
          title: { en: 'Innate vs adaptive — a blurring boundary', ar: 'الفطرية مقابل المكتسبة — حدّ يتلاشى' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Classically the <strong>innate</strong> response reacts identically to repeated insults; the <strong>adaptive</strong> response is targeted and builds <strong>memory cells</strong> for a vigorous, specific recall response.', ar: 'تقليدياً تتفاعل <strong>الفطرية</strong> بشكل متطابق مع الإهانات المتكررة؛ أما <strong>المكتسبة</strong> فموجَّهة وتبني <strong>خلايا ذاكرة</strong> لاستجابة استذكار قوية ونوعية.' },
              { en: 'But the line is blurring: after DAMP exposure, <strong>epigenetic changes (methylation, acetylation)</strong> in macrophages and NK cells cause <strong>functional reprogramming</strong> — i.e., innate cells can develop memory.', ar: 'لكن الحدّ يتلاشى: بعد التعرّض لـDAMPs، تُحدِث <strong>تغيّرات فوق جينية (مَثيَلة، أستلة)</strong> في البلاعم وخلايا NK <strong>إعادة برمجة وظيفية</strong> — أي يمكن للخلايا الفطرية تطوير ذاكرة.' },
              { en: 'The unique, retained feature of adaptive immunity is <strong>clonal expansion</strong> and clonal expression of highly diversified antigen receptors — <strong>T-cell receptors (TCRs)</strong> and <strong>immunoglobulins (Igs)</strong>.', ar: 'والسمة الفريدة المحفوظة للمناعة المكتسبة هي <strong>التوسّع النسيلي</strong> والتعبير النسيلي عن مستقبلات مستضدّ شديدة التنوّع — <strong>مستقبلات الخلايا T (TCRs)</strong> و<strong>الغلوبولينات المناعية (Igs)</strong>.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★★ شِقّا المناعة المكتسبة وIL-2',
          title: { en: 'Cell-mediated vs humoral immunity & IL-2', ar: 'المناعة الخلوية مقابل الخلطية وIL-2' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Cell-mediated</strong> immunity is driven by activated <strong>T lymphocytes</strong>, with effects carried out by cytokines. <strong>Humoral</strong> immunity is directed by activated <strong>B cells</strong>, with Igs and cytokines as effectors.', ar: 'المناعة <strong>الخلوية</strong> تقودها الخلايا <strong>اللمفاوية T</strong> المفعّلة، وتنفّذ آثارها السيتوكينات. والمناعة <strong>الخلطية</strong> توجّهها الخلايا <strong>B</strong> المفعّلة، وتؤدّي الـIgs والسيتوكينات دور المنفّذ.' },
              { en: 'When the <strong>TCR</strong> recognizes its antigen–MHC complex, the T cell matures and differentiates. <strong>IL-2</strong> — a potent T-cell growth factor made by <strong>CD4+ helper T cells</strong> — accelerates differentiation and clonal expansion and also promotes <strong>regulatory T-cell survival</strong>.', ar: 'حين يتعرّف <strong>TCR</strong> على معقّد المستضدّ–MHC، تنضج الخلية T وتتمايز. و<strong>IL-2</strong> — عامل نموّ تائي قوي تصنعه <strong>الخلايا T المساعدة CD4+</strong> — يُسرّع التمايز والتوسّع النسيلي ويعزّز أيضاً <strong>بقاء الخلايا التنظيمية T</strong>.' },
              { en: 'In a <strong>secondary</strong> response, <strong>CD8+ cytotoxic T cells</strong> can make IL-2 themselves, driving rapid CD8+ expansion without depending on CD4+ help.', ar: 'وفي الاستجابة <strong>الثانوية</strong> يمكن لـ<strong>الخلايا T السامّة CD8+</strong> صنع IL-2 بنفسها، فتُسرّع توسّع CD8+ دون الاعتماد على مساعدة CD4+.' },
              { en: 'Unlike T cells (which need MHC), <strong>B cells recognize free soluble and membrane-bound antigens via the B-cell receptor</strong>, then require <strong>costimulation from CD4+ helper T cells</strong> → B-cell maturation, <strong>class switching to IgG/IgA/IgE</strong>, and clonal expansion.', ar: 'وخلافاً للخلايا T (التي تحتاج MHC)، <strong>تتعرّف الخلايا B على مستضدّات حرة ذائبة ومرتبطة بالغشاء عبر مستقبل B</strong>، ثم تحتاج <strong>تحفيزاً مساعداً من الخلايا T المساعدة CD4+</strong> → نضج B، و<strong>تبديل الصنف إلى IgG/IgA/IgE</strong>، وتوسّع نسيلي.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 4) السيتوكينات ===================== */
    {
      id: 'cytokines',
      title: { en: 'Inflammatory Markers — Cytokines', ar: 'المشعرات الالتهابية — السيتوكينات' },
      intro: { en: 'Source: Sabiston 22e, Ch.32 — Inflammatory Markers / Cytokines (Table 32.1).', ar: 'المصدر: Sabiston ط22، فصل 32 — المشعرات الالتهابية / السيتوكينات (جدول 32.1).' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Inflammatory markers predict and correlate with the consequences of inflammatory diseases (infection, endothelial dysfunction, cardiovascular disease) and can serve as biomarkers for diagnosis, prognosis, and therapy. <strong>Cytokines</strong> are released from monocytes, macrophages, and lymphocytes; pro- and anti-inflammatory cytokines facilitate or inhibit inflammation by inducing intracellular signaling that shapes gene expression, acting in <strong>autocrine, paracrine, or endocrine</strong> fashion. They are classed as <strong>interleukins, colony-stimulating factors (CSFs), interferons (IFN), and chemokines</strong>, and chiefly recruit leukocytes to the injury/infection site. The acute response is a <strong>delicate balance</strong> of pro- and anti-inflammatory mediators; excessive cytokine output causes tissue damage, hemodynamic change, organ failure, and death, and is tied to the <strong>procoagulant state</strong> of trauma and infection.`,
            ar: `تتنبّأ المشعرات الالتهابية بعواقب الأمراض الالتهابية وترتبط بها (عدوى، خلل بطاني، مرض قلبي وعائي) ويمكن أن تكون مؤشّرات حيوية للتشخيص والإنذار والعلاج. وتُطلَق <strong>السيتوكينات</strong> من الوحيدات والبلاعم واللمفاويات؛ والمحرّضة والمضادّة منها تُيسّر الالتهاب أو تثبّطه بحثّ إشارة داخل خلوية تشكّل التعبير الجيني، عاملةً بنمط <strong>ذاتي أو جانبي أو صمّاوي</strong>. وتُصنَّف إلى <strong>إنترلوكينات، عوامل محفّزة للمستعمرات (CSFs)، إنترفيرونات (IFN)، وكيموكينات</strong>، وتجنّد أساساً الكريات البيض لموقع الأذية/العدوى. والاستجابة الحادة <strong>توازن دقيق</strong> بين الوسائط المحرّضة والمضادّة؛ والإفراط في إنتاجها يسبّب أذية نسيجية وتغيّراً ديناميكياً دموياً وفشل أعضاء وموتاً، ويرتبط بـ<strong>الحالة المُفرِطة التخثّر</strong> في الرضّ والعدوى.` }
        },
        {
          type: 'info-box', variant: 'warning', hy: '★★ التوقيت الزمني للسيتوكينات',
          html: {
            en: `<strong>Timing matters:</strong> <strong>TNF-α and IL-1β are hyperacute</strong> — effects within <strong>1–2 hours</strong> of injury; <strong>IL-6 and IL-8 are subacute</strong> — acting between <strong>1–4 hours</strong> with a more sustained plasma level. Because of their <strong>short half-life</strong>, neither TNF-α nor IL-1β is a reliable predictor of injury severity or organ dysfunction. Both <strong>TNF-α and IL-1 are pyrogens</strong> (mediate fever), act on macrophages (autocrine/paracrine) to boost macrophage production/activity/survival, and — with the cytokines they induce — <strong>activate the HPA axis and raise cortisol</strong>.`,
            ar: `<strong>التوقيت مهمّ:</strong> <strong>TNF-α وIL-1β فائقا الحدّة</strong> — آثارهما خلال <strong>1–2 ساعة</strong> من الأذية؛ و<strong>IL-6 وIL-8 تحت حادّين</strong> — يعملان بين <strong>1–4 ساعات</strong> بمستوى بلازمي أكثر استدامةً. وبسبب <strong>عمر النصف القصير</strong> ليس TNF-α ولا IL-1β منبئاً موثوقاً بشدّة الأذية أو خلل الأعضاء. وكلاهما <strong>TNF-α وIL-1 مولّدان للحرارة</strong> (يتوسّطان الحمّى)، ويؤثّران على البلاعم (ذاتي/جانبي) لزيادة إنتاجها ونشاطها وبقائها، و— مع السيتوكينات التي يحرّضانها — <strong>يفعّلان محور HPA ويرفعان الكورتيزول</strong>.` }
        },
        {
          type: 'card', highlight: true, hy: '★★ IL-6 — نجم الإنذار',
          title: { en: 'IL-6 — the secondary cytokine & prognosticator', ar: 'IL-6 — السيتوكين الثانوي ومنبئ الإنذار' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Secondary cytokine</strong>: induced by TNF-α, IL-1, and bacterial endotoxin. Secreted by macrophages, dendritic cells, lymphocytes, endothelium, fibroblasts, and smooth muscle.', ar: '<strong>سيتوكين ثانوي</strong>: يُحرَّض بـTNF-α وIL-1 والذيفان الداخلي الجرثومي. ويُفرَز من البلاعم والخلايا التغصّنية واللمفاويات والبطانة والأرومات الليفية والعضل الأملس.' },
              { en: 'Key role = drive the <strong>acute-phase response</strong> (fever, leukocytosis, rising acute-phase reactants).', ar: 'دوره المفتاحي = قيادة <strong>استجابة الطور الحاد</strong> (حمّى، كثرة كريات بيض، ارتفاع مفاعلات الطور الحاد).' },
              { en: 'In trauma patients with sepsis and multiorgan dysfunction, IL-6 is an <strong>accurate outcome prognosticator</strong> — sustained elevation = poor prognosis.', ar: 'في مرضى الرضّ مع الإنتان وخلل الأعضاء المتعدّد، IL-6 <strong>منبئ دقيق بالمآل</strong> — والارتفاع المستمر = إنذار سيّئ.' },
              { en: 'Influences both arms: aids activation/differentiation of T and B cells. Has <strong>anti-inflammatory effects too</strong>: inhibits later TNF-α/IL-1 release, stimulates IL-10 and TGF-β; IL-6 signaling makes macrophages release <strong>prostaglandin E2</strong>, a potent endogenous immunosuppressant.', ar: 'يؤثّر في الذراعين: يساعد تفعيل/تمايز الخلايا T وB. وله <strong>آثار مضادة للالتهاب أيضاً</strong>: يثبّط إطلاق TNF-α/IL-1 اللاحق، ويحفّز IL-10 وTGF-β؛ وإشارة IL-6 تجعل البلاعم تُطلق <strong>بروستاغلاندين E2</strong>، وهو كابت مناعي داخلي قوي.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ السيتوكينات المضادّة للالتهاب',
          title: { en: 'Anti-inflammatory cytokines: IL-4, IL-10, TGF-β', ar: 'سيتوكينات مضادة للالتهاب: IL-4، IL-10، TGF-β' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>IL-4</strong> — from mast cells, basophils, eosinophils, and Th2 cells; acts autocrine/paracrine to raise IL-4, TGF-β, IL-10. Hallmark role: <strong>promotes Th2 differentiation while inhibiting Th1</strong> → favors humoral (B-cell) immunity and antagonizes cytotoxic cell-mediated immunity.', ar: '<strong>IL-4</strong> — من الخلايا البدينة والقاعدية والحمضة وخلايا Th2؛ يعمل ذاتياً/جانبياً لرفع IL-4 وTGF-β وIL-10. ودوره المميّز: <strong>يعزّز تمايز Th2 ويثبّط Th1</strong> → يرجّح المناعة الخلطية (B) ويضادّ المناعة الخلوية السامّة.' },
              { en: '<strong>IL-10</strong> — from monocytes, macrophages, NK cells, lymphocytes. <strong>Downregulates TNF-α, IL-1, IL-6, IFN-γ</strong> while upregulating modulators that neutralize circulating TNF-α/IL-1; <strong>impairs phagocytosis</strong> and blocks efficient antigen presentation by APCs.', ar: '<strong>IL-10</strong> — من الوحيدات والبلاعم وخلايا NK واللمفاويات. <strong>يخفّض TNF-α وIL-1 وIL-6 وIFN-γ</strong> ويُصعِّد معدّلات تُحيّد TNF-α/IL-1 الدائرين؛ و<strong>يُضعِف البلعمة</strong> ويعيق عرض المستضدّ الفعّال من APCs.' },
              { en: '<strong>TGF-β</strong> — three isoforms (β1 bone/cartilage/skin; β2 neurons/astroglia; β3 palate/lung). Regulates the <strong>epithelial-to-mesenchymal transition</strong> (development, remodeling, wound repair); upregulates <strong>VEGF</strong> on endothelium → angiogenesis. Inhibits T-cell functions (IL-2 secretion, proliferation), promotes <strong>regulatory T cells</strong>; suppresses IL-1/TNF-α/HMGB1 while upregulating soluble TNF receptor and IL-1 receptor antagonist.', ar: '<strong>TGF-β</strong> — ثلاث صور (β1 عظم/غضروف/جلد؛ β2 عصبونات/دبق نجمي؛ β3 حنك/رئة). يُنظِّم <strong>التحوّل الظهاري–الوسيطي</strong> (التطوّر، إعادة التشكّل، التئام الجرح)؛ ويُصعِّد <strong>VEGF</strong> على البطانة → تولّد الأوعية. ويثبّط وظائف الخلايا T (إفراز IL-2، التكاثر)، ويعزّز <strong>الخلايا التنظيمية T</strong>؛ ويكبت IL-1/TNF-α/HMGB1 بينما يُصعِّد مستقبل TNF الذائب ومضادّ مستقبل IL-1.' }
            ]}
          ]
        },
        {
          type: 'table', hy: '★★ جدول السيتوكينات (جدول 32.1)',
          caption: { en: 'Cytokines — sources & immunologic effects (Table 32.1)', ar: 'السيتوكينات — المصادر والآثار المناعية (جدول 32.1)' },
          headers: [ { en: 'Cytokine', ar: 'السيتوكين' }, { en: 'Source', ar: 'المصدر' }, { en: 'Effect', ar: 'الأثر' } ],
          rows: [
            [ 'IL-1', { en: 'Macrophages, neutrophils, epithelial & endothelial cells, fibroblasts', ar: 'بلاعم، عدلات، خلايا ظهارية وبطانية، أرومات ليفية' }, { en: 'Induces fever; ↑ACTH & glucocorticoids', ar: 'يُحدِث حمّى؛ ↑ACTH والقشرانيات السكرية' } ],
            [ 'IL-2', { en: 'Th1 cells', ar: 'خلايا Th1' }, { en: 'T-cell differentiation; proliferation of activated B cells; ↑NK cytotoxicity', ar: 'تمايز الخلايا T؛ تكاثر الخلايا B المفعّلة؛ ↑سمّية NK' } ],
            [ 'IL-3', { en: 'T cells, NK cells', ar: 'خلايا T، خلايا NK' }, { en: 'Differentiation of hematopoietic stem cells', ar: 'تمايز الخلايا الجذعية المكوّنة للدم' } ],
            [ 'IL-4', { en: 'Th2 cells, mast cells, macrophages', ar: 'خلايا Th2، بدينة، بلاعم' }, { en: 'Growth/differentiation of B cells; allergic & anti-inflammatory responses', ar: 'نموّ/تمايز الخلايا B؛ استجابات تحسّسية ومضادة للالتهاب' } ],
            [ 'IL-5', { en: 'Th2 cells, mast cells, eosinophils', ar: 'خلايا Th2، بدينة، حمضة' }, { en: '↑Immunoglobulin secretion; activates eosinophils', ar: '↑إفراز الغلوبولينات المناعية؛ يفعّل الحمضات' } ],
            [ 'IL-6', { en: 'Macrophages, Th2 cells, B cells, fibroblasts', ar: 'بلاعم، خلايا Th2، خلايا B، أرومات ليفية' }, { en: '↑Hepatic acute-phase proteins; B-cell maturation/differentiation; stimulates HPA axis; induces fever', ar: '↑بروتينات الطور الحاد الكبدية؛ نضج/تمايز B؛ يحفّز محور HPA؛ يُحدِث حمّى' } ],
            [ 'IL-7', { en: 'Dendritic cells, fibroblasts', ar: 'خلايا تغصّنية، أرومات ليفية' }, { en: 'Development of B and T cells', ar: 'تطوّر الخلايا B وT' } ],
            [ 'IL-8', { en: 'Macrophages', ar: 'بلاعم' }, { en: 'Neutrophil chemotaxis & oxidative burst', ar: 'انجذاب العدلات والانفجار التأكسدي' } ],
            [ 'IL-9', { en: 'Th2 cells', ar: 'خلايا Th2' }, { en: 'Proliferation of activated T cells; prevents apoptosis', ar: 'تكاثر الخلايا T المفعّلة؛ يمنع الاستماتة' } ],
            [ 'IL-10', { en: 'Th2 cells, B cells, monocytes', ar: 'خلايا Th2، خلايا B، وحيدات' }, { en: 'Anti-inflammatory', ar: 'مضاد للالتهاب' } ],
            [ 'IL-11', { en: 'Dendritic cells, bone marrow', ar: 'خلايا تغصّنية، نقي العظم' }, { en: '↑Platelet production; inhibits fibroblast proliferation', ar: '↑إنتاج الصفيحات؛ يثبّط تكاثر الأرومات الليفية' } ],
            [ 'IL-12', { en: 'Macrophages, B cells, Langerhans cells', ar: 'بلاعم، خلايا B، خلايا لانغرهانس' }, { en: 'Anti-angiogenesis; T-cell differentiation', ar: 'مضاد لتولّد الأوعية؛ تمايز الخلايا T' } ],
            [ 'IL-23', { en: 'Macrophages, dendritic cells', ar: 'بلاعم، خلايا تغصّنية' }, { en: 'With TGF-β, drives naïve T cells → Th17', ar: 'مع TGF-β، يدفع الخلايا T الساذجة → Th17' } ],
            [ 'IL-27', { en: 'Macrophages, dendritic cells', ar: 'بلاعم، خلايا تغصّنية' }, { en: 'Suppresses effector functions of lymphocytes & macrophages', ar: 'يكبت الوظائف المنفّذة للمفاويات والبلاعم' } ],
            [ 'IFN-α', { en: 'Leukocytes', ar: 'كريات بيض' }, { en: '↑Surface class I MHC; inhibits viral replication', ar: '↑MHC صنف I السطحي؛ يثبّط التكاثر الفيروسي' } ],
            [ 'IFN-γ', { en: 'Th1 cells', ar: 'خلايا Th1' }, { en: 'Activates macrophages; CD4+ → Th1; inhibits CD4+ → Th2', ar: 'يفعّل البلاعم؛ CD4+ → Th1؛ يثبّط CD4+ → Th2' } ],
            [ 'TNF-α', { en: 'Macrophages, T cells, fibroblasts', ar: 'بلاعم، خلايا T، أرومات ليفية' }, { en: 'Induces cachexia; ↑adhesion molecules; activates neutrophils & macrophages', ar: 'يُحدِث الدنف؛ ↑جزيئات الالتصاق؛ يفعّل العدلات والبلاعم' } ],
            [ 'GM-CSF', { en: 'Macrophages, T cells, fibroblasts, endothelial cells', ar: 'بلاعم، خلايا T، أرومات ليفية، خلايا بطانية' }, { en: 'Stimulates granulocyte & monocyte production', ar: 'يحفّز إنتاج المحبّبات والوحيدات' } ],
            [ 'G-CSF', { en: 'Macrophages, fibroblasts', ar: 'بلاعم، أرومات ليفية' }, { en: 'Enhances marrow granulocyte production', ar: 'يعزّز إنتاج المحبّبات النقوي' } ],
            [ 'TGF-β', { en: 'Macrophages, neutrophils', ar: 'بلاعم، عدلات' }, { en: 'Anti-inflammatory', ar: 'مضاد للالتهاب' } ]
          ]
        },
        {
          type: 'info-box',
          html: {
            en: `<strong>Th-lineage drivers:</strong> IL-12, IL-6, and TNF-α potentiate acute inflammation and shape T-cell differentiation. <strong>IL-1</strong> is essential for upregulating the acute-phase response. <strong>IFN</strong> drives an antiviral response and activates CD8+ cytotoxic T cells. For CD4+ helper T cells: <strong>IL-12 → Th1</strong>, <strong>IL-4 → Th2</strong>, <strong>IL-6 + TGF-β → Th17</strong>; and <strong>TGF-β (without infection) → regulatory T cells</strong>.`,
            ar: `<strong>موجّهات سلالة Th:</strong> IL-12 وIL-6 وTNF-α تقوّي الالتهاب الحاد وتشكّل تمايز الخلايا T. و<strong>IL-1</strong> أساسي لتصعيد استجابة الطور الحاد. و<strong>IFN</strong> يقود استجابة مضادة للفيروسات ويفعّل الخلايا T السامّة CD8+. وللخلايا T المساعدة CD4+: <strong>IL-12 → Th1</strong>، <strong>IL-4 → Th2</strong>، <strong>IL-6 + TGF-β → Th17</strong>؛ و<strong>TGF-β (دون عدوى) → خلايا تنظيمية T</strong>.` }
        }
      ]
    },

    /* ===================== 5) البروتينات والأنزيمات وNO ===================== */
    {
      id: 'proteins',
      title: { en: 'Inflammatory Proteins, Enzymes & Nitric Oxide', ar: 'البروتينات الالتهابية والأنزيمات وأكسيد النتريك' },
      intro: { en: 'Source: Sabiston 22e, Ch.32 — Inflammatory proteins (HMGB1, CRP), oxidative-stress enzymes & nitric oxide.', ar: 'المصدر: Sabiston ط22، فصل 32 — البروتينات الالتهابية (HMGB1، CRP)، أنزيمات الإجهاد التأكسدي وأكسيد النتريك.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Blood inflammatory proteins — <strong>C-reactive protein (CRP), haptoglobin, HMGB1, heat-shock proteins, and α1-acid glycoprotein</strong> — help restore homeostasis and curb microbial growth.`,
            ar: `بروتينات الدم الالتهابية — <strong>البروتين التفاعلي C (CRP)، الهابتوغلوبين، HMGB1، بروتينات الصدمة الحرارية، وغليكوبروتين α1 الحمضي</strong> — تساعد على استعادة التوازن وكبح النمو الميكروبي.` }
        },
        {
          type: 'card', highlight: true, hy: '★★ HMGB1',
          title: { en: 'HMGB1 — the prototypical late DAMP', ar: 'HMGB1 — منبّه الخطر المتأخّر النموذجي' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'An <strong>endogenous DAMP</strong> with wide downstream effects. <strong>Inside the nucleus</strong> it regulates gene transcription.', ar: '<strong>DAMP داخلي المنشأ</strong> بآثار لاحقة واسعة. و<strong>داخل النواة</strong> يُنظِّم نسخ الجينات.' },
              { en: '<strong>Extracellular HMGB1</strong> stimulates release of TNF-α, IL-1, IL-6, IL-18, and MIP-1 (macrophage inflammatory protein-1); it is a <strong>chemoattractant for macrophages and neutrophils</strong>.', ar: '<strong>HMGB1 خارج الخلوي</strong> يحفّز إطلاق TNF-α وIL-1 وIL-6 وIL-18 وMIP-1 (بروتين البلاعم الالتهابي-1)؛ وهو <strong>منجذِب كيميائي للبلاعم والعدلات</strong>.' },
              { en: 'A growing research/therapeutic target — a predictor of morbidity/mortality with roles in <strong>sepsis and hemorrhagic shock</strong> (acute) and <strong>atherosclerosis and inflammatory bowel disease</strong> (chronic); central to both pathogen-driven and sterile immunity.', ar: 'هدف بحثي/علاجي متنامٍ — منبئ بالمراضة/الوفيات بأدوار في <strong>الإنتان والصدمة النزفية</strong> (حادّ) و<strong>التصلّب العصيدي وداء الأمعاء الالتهابي</strong> (مزمن)؛ ومحوري للمناعة المُحرَّضة بالممرضات والعقيمة معاً.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★★ أكسيد النتريك والإجهاد التأكسدي',
          title: { en: 'Oxidative-stress enzymes, ROS & nitric oxide', ar: 'أنزيمات الإجهاد التأكسدي وROS وأكسيد النتريك' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Inflammation/oxidative stress abnormally activate enzymes: <strong>superoxide dismutase (SOD), NADPH oxidase (NOX), inducible nitric-oxide synthase (iNOS), and COX-2</strong>. Antioxidant defenses (incl. antioxidant enzymes) modulate the oxidative load.', ar: 'يفعّل الالتهاب/الإجهاد التأكسدي أنزيمات بشكل شاذّ: <strong>ديسموتاز الفائق أكسيد (SOD)، أكسيداز NADPH (NOX)، سينثاز أكسيد النتريك المُحرَّض (iNOS)، وCOX-2</strong>. والدفاعات المضادة للأكسدة (ومنها الأنزيمات المضادة) تُعدِّل العبء التأكسدي.' },
              { en: 'Elevated oxidative stress generates <strong>reactive oxygen species (ROS), malondialdehyde (MDA), and isoprostanes</strong> — each activating various transcription factors.', ar: 'الإجهاد التأكسدي المرتفع يولّد <strong>أنواع أكسجين فعّالة (ROS)، مالونديالدهيد (MDA)، وإيزوبروستانات</strong> — كلٌّ منها يفعّل عوامل نسخ شتّى.' },
              { en: '<strong>Nitric oxide (NO)</strong> works at the microvasculature: in response to hypoxia, cell injury, and endotoxin the endothelium makes NO → <strong>vasodilation and reduced platelet aggregation</strong>. <strong>iNOS upregulation → large NO output → excessive vasodilation</strong> of dysregulated inflammation (e.g., septic shock).', ar: '<strong>أكسيد النتريك (NO)</strong> يعمل في الدوران المجهري: استجابةً لنقص الأكسجة وأذية الخلية والذيفان الداخلي تصنع البطانة NO → <strong>توسّع وعائي ونقص تكدّس الصفيحات</strong>. و<strong>تصعيد iNOS → كمية كبيرة من NO → توسّع وعائي مفرط</strong> في الالتهاب غير المنضبط (مثل الصدمة الإنتانية).' },
              { en: 'Oxidative stress underlies the pathogenesis of <strong>cardiovascular disease, cancer, diabetes, hypertension, aging, and atherosclerosis</strong>.', ar: 'ويكمن الإجهاد التأكسدي وراء إمراض <strong>المرض القلبي الوعائي والسرطان والسكري وفرط الضغط والشيخوخة والتصلّب العصيدي</strong>.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 6) الخلايا الفطرية ===================== */
    {
      id: 'cells',
      title: { en: 'Cellular Components — Innate Effectors', ar: 'المكوّنات الخلوية — المنفّذات الفطرية' },
      intro: { en: 'Source: Sabiston 22e, Ch.32 — Cellular Components: endothelial cells, neutrophils (Fig. 32.2), macrophages, dendritic cells.', ar: 'المصدر: Sabiston ط22، فصل 32 — المكوّنات الخلوية: الخلايا البطانية، العدلات (شكل 32.2)، البلاعم، الخلايا التغصّنية.' },
      blocks: [
        {
          type: 'card', hy: '★ الخلايا البطانية — حارس البوّابة',
          title: { en: 'Endothelial cells — the gatekeeper', ar: 'الخلايا البطانية — حارس البوّابة' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Damaged endothelium releases factors that ignite the cascade and <strong>controls leukocyte access to tissues</strong>. In inflammation, leukocytes leave the circulation through <strong>postcapillary venules</strong>.', ar: 'البطانة المتضرّرة تُطلق عوامل تُشعِل السلسلة و<strong>تتحكّم بوصول الكريات البيض للنُسج</strong>. وفي الالتهاب تغادر الكريات الدوران عبر <strong>الوُرَيدات التالية للشعيرات (postcapillary venules)</strong>.' },
              { en: 'After activation, endothelial cells change structurally/functionally → <strong>fluid extravasation</strong>; they express/release <strong>selectins, adhesion molecules, and chemokines</strong>. Resolution shuts off chemokine release and restores the barrier.', ar: 'بعد التفعيل تتغيّر الخلايا البطانية بنيوياً/وظيفياً → <strong>تسرّب السائل</strong>؛ وتعبّر/تُطلق <strong>سيليكتينات وجزيئات التصاق وكيموكينات</strong>. والحلّ يوقف إطلاق الكيموكينات ويستعيد الحاجز.' },
              { en: 'Throughout acute, resolving inflammation the endothelial cell is the <strong>gatekeeper</strong> deciding which cell type enters the site.', ar: 'وطوال الالتهاب الحاد المُنحلّ تكون الخلية البطانية <strong>حارس البوّابة</strong> الذي يقرّر أيّ نمط خلوي يدخل الموقع.' }
            ]}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ العدلات والشِّراك العدلية NETs',
          title: { en: 'Neutrophils — first responders & NETs', ar: 'العدلات — أول المستجيبين والشِّراك العدلية خارج الخلوية (NETs)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'A polymorphonuclear (PMN) leukocyte and potent acute mediator — <strong>often the first cell recruited</strong>. Made in marrow under <strong>G-CSF</strong>; production tuned by <strong>IL-17 (from T cells)</strong> and <strong>IL-23 (from macrophages)</strong>.', ar: 'كرية بيضاء متعدّدة النوى (PMN) ووسيط حادّ قوي — <strong>غالباً أول خلية تُجنَّد</strong>. تُصنَع في النقي تحت <strong>G-CSF</strong>؛ ويُضبَط إنتاجها بـ<strong>IL-17 (من الخلايا T)</strong> و<strong>IL-23 (من البلاعم)</strong>.' },
              { en: 'Moves blood → tissue by <strong>tethering, rolling, adhesion, crawling, transmigration</strong> (Fig. 32.2): activated endothelium upregulates <strong>selectins</strong> → neutrophils roll → <strong>integrins bind ICAMs</strong> tightly → cadherin/PECAM aid transmigration.', ar: 'تنتقل من الدم → النسيج عبر <strong>الربط، التدحرج، الالتصاق، الزحف، العبور</strong> (شكل 32.2): البطانة المفعّلة تُصعِّد <strong>السيليكتينات</strong> → تتدحرج العدلات → <strong>الإنتغرينات ترتبط بـICAMs</strong> بإحكام → الكادهيرين/PECAM يساعدان العبور.' },
              { en: 'Contains <strong>three granule types</strong>: azurophilic (primary), specific (secondary), gelatinase (tertiary) — proteolytic contents released extracellularly or into the phagosome to kill microbes.', ar: 'تحتوي <strong>ثلاثة أنواع حبيبات</strong>: لازوردية (أولية)، نوعية (ثانوية)، جيلاتيناز (ثالثية) — محتوياتها البروتيازية تُطلَق خارج الخلية أو في الجسيم البلعمي لقتل الميكروبات.' },
              { en: 'Release a fibrous mesh studded with histones/proteins/enzymes — the <strong>neutrophil extracellular trap (NET)</strong> — that traps extracellular pathogens, blocks spread, and aids phagocytosis. Neutrophils also program APCs and attract monocytes/dendritic cells.', ar: 'تُطلق شبكة ليفية مرصّعة بالهيستونات/البروتينات/الأنزيمات — <strong>الشبكة/الشِّراك العدلية خارج الخلوية (NET)</strong> — تأسر الممرضات خارج الخلوية وتمنع الانتشار وتساعد البلعمة. وتبرمج العدلات أيضاً APCs وتجذب الوحيدات/الخلايا التغصّنية.' },
              { en: 'Beyond acute defense: granule proteases aid <strong>tissue remodeling and wound healing</strong>; neutrophils directly stimulate angiogenesis via <strong>VEGF</strong>; they show <strong>plasticity</strong> with anti-inflammatory subsets in some pathologic states.', ar: 'وأبعد من الدفاع الحاد: بروتيازات الحبيبات تساعد <strong>إعادة تشكّل النسيج والتئام الجرح</strong>؛ وتحفّز العدلات تولّد الأوعية مباشرةً عبر <strong>VEGF</strong>؛ وتُظهِر <strong>مرونة</strong> بأنماط فرعية مضادة للالتهاب في بعض الحالات المرضية.' }
            ]}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ البلاعم M1 مقابل M2',
          title: { en: 'Macrophages — M1 vs M2 polarization', ar: 'البلاعم — استقطاب M1 مقابل M2' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Monocytes differentiate into macrophages on infection/injury. The macrophage is the <strong>key innate player</strong> and core of the phagocyte system, acting in <strong>initiation, maintenance, and resolution</strong> — it presents antigens, phagocytoses, and modulates immunity via cytokines/growth factors.', ar: 'الوحيدات تتمايز إلى بلاعم عند العدوى/الأذية. والبلعم <strong>اللاعب الفطري المفتاحي</strong> ولبّ جهاز البالعات، عاملاً في <strong>البدء والصيانة والحلّ</strong> — يعرض المستضدّات ويبلعم ويُعدِّل المناعة عبر السيتوكينات/عوامل النموّ.' },
              { en: 'On PRR stimulation: kills pathogens by <strong>phagocytosis + lysosomal degradation</strong>; secretes <strong>IL-1β and TNF-α</strong> to recruit immune cells; presents antigen to help differentiate helper T cells.', ar: 'عند تنبيه PRR: يقتل الممرضات بـ<strong>البلعمة + الهضم الليزوزومي</strong>؛ ويفرز <strong>IL-1β وTNF-α</strong> لتجنيد الخلايا المناعية؛ ويعرض المستضدّ ليساعد تمايز الخلايا T المساعدة.' },
              { en: '<strong>M1</strong> = pro-inflammatory cytokines + proteolytic substances; predominate in viral/bacterial infection; stimulate pro-inflammatory helper T cells. Helpful against microbes but can be dangerous to the host — <strong>high M1 cytokine levels correlate with mortality in sepsis models</strong>.', ar: '<strong>M1</strong> = سيتوكينات محرّضة + مواد بروتيازية؛ تسود في العدوى الفيروسية/الجرثومية؛ وتحفّز خلايا T مساعدة محرّضة. مفيدة ضد الميكروبات لكنها قد تكون خطرة على المضيف — <strong>ارتفاع سيتوكينات M1 يرتبط بالوفيات في نماذج الإنتان</strong>.' },
              { en: '<strong>M2</strong> = essential for tissue remodeling/wound healing; express anti-inflammatory markers including <strong>IL-10</strong>. Macrophage function is tissue-dependent — e.g., liver <strong>Kupffer cells</strong> and CNS <strong>microglia</strong> are macrophages.', ar: '<strong>M2</strong> = أساسية لإعادة تشكّل النسيج/التئام الجرح؛ تعبّر مشعرات مضادة للالتهاب منها <strong>IL-10</strong>. ووظيفة البلعم نسيجية المنشأ — مثلاً <strong>خلايا كوبفر</strong> الكبدية و<strong>الدبق الصغير</strong> في الجهاز العصبي بلاعمُ.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★★ الخلايا التغصّنية — أقوى APC',
          title: { en: 'Dendritic cells — bridge to adaptive immunity', ar: 'الخلايا التغصّنية — جسر إلى المناعة المكتسبة' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'The <strong>major antigen-presenting cell (APC)</strong>, bridging innate and adaptive immunity. It engulfs/degrades pathogen proteins, loads peptides on <strong>MHC class I or II</strong>, then travels from tissue to lymphoid organs (lymph nodes, spleen) to prime naïve T cells into cytotoxic or helper T cells.', ar: '<strong>أهمّ خلية عارضة للمستضدّ (APC)</strong>، تجسر بين المناعة الفطرية والمكتسبة. تبتلع/تهضم بروتينات الممرض، وتُحمِّل الببتيدات على <strong>MHC صنف I أو II</strong>، ثم تنتقل من النسيج إلى الأعضاء اللمفية (العقد، الطحال) لتُهيِّئ الخلايا T الساذجة إلى سامّة أو مساعدة.' },
              { en: '<strong>Extracellular proteins</strong> → lysosome → <strong>MHC class II → CD4+ helper T cells</strong>. <strong>Intracellular proteins</strong> → cytosolic proteasome → <strong>MHC class I → CD8+ cytotoxic T cells</strong>. Some subsets use <strong>cross-presentation</strong> to display extracellular antigen on MHC class I.', ar: '<strong>البروتينات خارج الخلوية</strong> → الليزوزوم → <strong>MHC صنف II → خلايا T مساعدة CD4+</strong>. و<strong>البروتينات داخل الخلوية</strong> → بروتيازوم هيولي → <strong>MHC صنف I → خلايا T سامّة CD8+</strong>. وبعض الأنماط الفرعية تستخدم <strong>العرض التصالبي</strong> لإظهار المستضدّ خارج الخلوي على MHC صنف I.' },
              { en: 'Highly efficient at provoking the adaptive response (many costimulatory mechanisms) — far more so than macrophages or B cells (which are also APCs).', ar: 'بالغة الكفاءة في استثارة الاستجابة المكتسبة (آليات تحفيز مساعد عديدة) — أكفأ بكثير من البلاعم أو الخلايا B (وهما أيضاً APCs).' },
              { en: 'They also present <strong>self- and non-pathogenic antigens</strong> to naïve T cells → induce <strong>regulatory T cells</strong> for tolerance/homeostasis. Disorders here cause <strong>autoimmunity and allergy</strong>; the same machinery driving immunity vs tolerance is a paradox of interest in <strong>cancer immunobiology</strong> (tumors are master immune evaders).', ar: 'وتعرض أيضاً <strong>مستضدّات ذاتية وغير ممرضة</strong> للخلايا T الساذجة → تُحدِث <strong>خلايا تنظيمية T</strong> للتحمّل/التوازن. واضطرابات هذا المسار تسبّب <strong>المناعة الذاتية والتحسّس</strong>؛ وكون الآلية ذاتها تقود المناعة والتحمّل مفارقةٌ مثيرة في <strong>المناعيات الورمية</strong> (الأورام بارعة في التملّص المناعي).' },
              { en: 'Caveat worth flagging in the dendritic-cell context itself: which MHC class a peptide ends up on is <strong>not fixed</strong>. The same dendritic cell can shift the balance — e.g., the <strong>location of TLR4</strong> (cell-surface vs internalized into the endosome) dynamically re-routes loading between MHC class I (cross-presentation, CD8+) and MHC class II (CD4+). The full mechanism is detailed under T-cell activation.', ar: 'تنبيهٌ يستحقّ الإبراز ضمن سياق الخلية التغصّنية نفسها: أيّ صنف MHC يستقرّ عليه الببتيد ليس <strong>ثابتاً</strong>. فالخلية التغصّنية ذاتها قد تُزيح التوازن — مثلاً <strong>موقع TLR4</strong> (على السطح مقابل إدخاله إلى الجسيم الداخلي) يُعيد توجيه التحميل ديناميكياً بين MHC صنف I (العرض التصالبي، CD8+) وصنف II (CD4+). والآلية الكاملة مفصّلة تحت تفعيل الخلايا T.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 7) اللمفاويات ===================== */
    {
      id: 'lymphocytes',
      title: { en: 'Lymphocytes — T cells, B cells & NK cells', ar: 'اللمفاويات — الخلايا T وB وNK' },
      intro: { en: 'Source: Sabiston 22e, Ch.32 — T cells (Fig. 32.3 costimulation), B cells, Natural Killer cells.', ar: 'المصدر: Sabiston ط22، فصل 32 — الخلايا T (شكل 32.3 التحفيز المساعد)، الخلايا B، الخلايا القاتلة الطبيعية.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `T and B lymphocytes are the primary effectors of adaptive immunity — <strong>T cells for cellular immunity, B cells for humoral immunity</strong>. Both uniquely recognize specific antigens, respond by <strong>clonal expansion</strong>, and are essential for <strong>immune memory</strong>.`,
            ar: `الخلايا اللمفاوية T وB هي المنفّذات الأساسية للمناعة المكتسبة — <strong>T للمناعة الخلوية، B للمناعة الخلطية</strong>. وكلاهما يتعرّف بشكل فريد على مستضدّات نوعية، ويستجيب بـ<strong>التوسّع النسيلي</strong>، وضروري لـ<strong>الذاكرة المناعية</strong>.` }
        },
        {
          type: 'card', highlight: true, hy: '★★ تفعيل الخلايا T — ثلاث خطوات',
          title: { en: 'T-cell activation — three key steps', ar: 'تفعيل الخلايا T — ثلاث خطوات مفتاحية' },
          blocks: [
            { type: 'ordered-list', items: [
              { en: '<strong>Antigen–MHC presentation</strong> by a mature dendritic cell to a naïve T cell. Cytosolic-derived antigen → <strong>MHC class I → CD8+ cytotoxic</strong>; extracellular-derived antigen → <strong>MHC class II → CD4+ helper</strong>. MHC class I is on all nucleated cells; MHC class II is confined to APCs.', ar: '<strong>عرض المستضدّ–MHC</strong> بخلية تغصّنية ناضجة لخلية T ساذجة. المستضدّ الهيولي → <strong>MHC صنف I → CD8+ سامّة</strong>؛ والمستضدّ خارج الخلوي → <strong>MHC صنف II → CD4+ مساعدة</strong>. وMHC صنف I على كل الخلايا منواة، وصنف II محصور في APCs.' },
              { en: '<strong>Costimulation</strong> by surface molecules on the dendritic cell — most notably <strong>CD80/CD86 binding CD28</strong> on the T cell (Fig. 32.3) — which lowers the activation threshold and drives IL-2 production. (Antigen–MHC alone is insufficient, since self/benign antigens are also presented.)', ar: '<strong>تحفيز مساعد</strong> بجزيئات سطحية على الخلية التغصّنية — أبرزها <strong>CD80/CD86 المرتبطان بـCD28</strong> على الخلية T (شكل 32.3) — يخفض عتبة التفعيل ويدفع إنتاج IL-2. (وعرض المستضدّ–MHC وحده غير كافٍ لأن المستضدّات الذاتية/الحميدة تُعرَض أيضاً.)' },
              { en: '<strong>Cytokines</strong> from innate cells — the milieu varies by which PRR was triggered, shaping each T cell\'s cytokine profile and downstream effects.', ar: '<strong>سيتوكينات</strong> من الخلايا الفطرية — والوسط يختلف بحسب أيّ PRR تنبّه، مشكّلاً نمط سيتوكينات كل خلية T وآثارها اللاحقة.' }
            ]},
            { type: 'info-box', html: {
              en: `<strong>Antigen-loading is not fixed:</strong> PRR activation can re-route loading. Surface <strong>TLR4 activation transiently ↑cross-presentation</strong> (more peptide on MHC class I → CD8+ activation); once TLR4 is internalized into the endosome it <strong>switches to favor MHC class II loading → a CD4+ helper-predominant response</strong>.`,
              ar: `<strong>تحميل المستضدّ ليس ثابتاً:</strong> تفعيل PRR قد يُعيد توجيه التحميل. وتفعيل <strong>TLR4 السطحي يزيد مؤقتاً العرض التصالبي</strong> (ببتيد أكثر على MHC صنف I → تفعيل CD8+)؛ وحين يُدخَل TLR4 إلى الجسيم الداخلي <strong>يتحوّل لترجيح تحميل MHC صنف II → استجابة سائدة بـCD4+ المساعدة</strong>.` }}
          ]
        },
        {
          type: 'card', hy: '★★ عائلة B7 — التحفيز المساعد والكبح (شكل 32.3)',
          title: { en: 'The B7 costimulatory family — accelerators & brakes (Fig. 32.3)', ar: 'عائلة B7 المحفّزة — المسرّعات والمكابح (شكل 32.3)' },
          blocks: [
            { type: 'paragraph', html: {
              en: `The same B7-family ligands on the APC (CD80/CD86 and relatives) engage <strong>different T-cell receptors</strong>, and the outcome flips between <strong>activation and inhibition</strong> depending on which receptor is engaged — the molecular basis of immune checkpoints exploited in cancer therapy and dysregulated in sepsis.`,
              ar: `روابط عائلة B7 ذاتها على الخلية العارضة (CD80/CD86 وأقاربها) ترتبط بـ<strong>مستقبلات T مختلفة</strong>، والمحصّلة تتأرجح بين <strong>التفعيل والكبح</strong> بحسب أيّ مستقبل ارتبط — وهو الأساس الجزيئي لنقاط التفتيش المناعية المُستغَلّة في علاج السرطان والمختلّة في الإنتان.` }},
            { type: 'table',
              caption: { en: 'B7 ligand → T-cell receptor pairs & their effect', ar: 'أزواج رابط B7 ← مستقبل الخلية T وأثرها' },
              headers: [ { en: 'Ligand on APC', ar: 'الرابط على APC' }, { en: 'T-cell receptor', ar: 'مستقبل الخلية T' }, { en: 'Net effect', ar: 'الأثر الصافي' } ],
              rows: [
                [ { en: 'CD80 (B7-1) / CD86 (B7-2)', ar: 'CD80 (B7-1) / CD86 (B7-2)' }, { en: 'CD28 (mainly naïve T cells)', ar: 'CD28 (أساساً T الساذجة)' }, { en: 'ACTIVATION — lowers activation threshold, drives IL-2 → clonal expansion', ar: 'تفعيل — يخفض عتبة التفعيل ويدفع IL-2 → توسّع نسيلي' } ],
                [ { en: 'CD80 / CD86', ar: 'CD80 / CD86' }, { en: 'CTLA-4', ar: 'CTLA-4' }, { en: 'INHIBITION — brake on activated/regulatory T cells (higher affinity than CD28)', ar: 'كبح — مكبح على T المفعّلة/التنظيمية (ألفة أعلى من CD28)' } ],
                [ { en: 'ICOS-L (CD275)', ar: 'ICOS-L (CD275)' }, { en: 'ICOS', ar: 'ICOS' }, { en: 'Activation — generation of T follicular-helper (Tfh) cells', ar: 'تفعيل — توليد الخلايا المساعدة الجُريبية (Tfh)' } ],
                [ { en: 'PD-L1 (B7-H1, CD274) / PD-L2 (CD273)', ar: 'PD-L1 (B7-H1، CD274) / PD-L2 (CD273)' }, { en: 'PD-1', ar: 'PD-1' }, { en: 'INHIBITION — chiefly of effector T cells; upregulated in sepsis → T-cell exhaustion (immunotherapy target)', ar: 'كبح — أساساً للخلايا T المنفّذة؛ يتصعّد في الإنتان → استنفاد T (هدف علاجي مناعي)' } ]
              ]
            }
          ]
        },
        {
          type: 'table', hy: '★★ أصناف الخلايا T المساعدة',
          caption: { en: 'CD4+ helper subsets, CD8+ & regulatory T cells', ar: 'أصناف CD4+ المساعدة وCD8+ والتنظيمية' },
          headers: [ { en: 'T-cell type', ar: 'نوع الخلية T' }, { en: 'Target / role', ar: 'الهدف / الدور' }, { en: 'Signature cytokines', ar: 'سيتوكينات مميّزة' } ],
          rows: [
            [ { en: 'Th1', ar: 'Th1' }, { en: 'Intracellular pathogens; propagates inflammation', ar: 'الممرضات داخل الخلوية؛ يُديم الالتهاب' }, { en: '↑IFN-γ', ar: '↑IFN-γ' } ],
            [ { en: 'Th2', ar: 'Th2' }, { en: 'Extracellular pathogens; allergic response; healthy immunity needs balanced Th1:Th2', ar: 'الممرضات خارج الخلوية؛ الاستجابة التحسّسية؛ والمناعة السليمة تحتاج توازن Th1:Th2' }, { en: 'IL-4, IL-5, IL-13', ar: 'IL-4، IL-5، IL-13' } ],
            [ { en: 'Th17', ar: 'Th17' }, { en: 'Extracellular pathogens & fungi; implicated in autoimmunity; can acquire Th1 traits in chronic inflammation', ar: 'الممرضات خارج الخلوية والفطور؛ متورّطة في المناعة الذاتية؛ وقد تكتسب صفات Th1 في الالتهاب المزمن' }, { en: 'IL-17', ar: 'IL-17' } ],
            [ { en: 'Regulatory T cells', ar: 'الخلايا التنظيمية T' }, { en: 'Memory & tolerance to self-antigens', ar: 'الذاكرة والتحمّل تجاه المستضدّات الذاتية' }, { en: 'IL-10, TGF-β', ar: 'IL-10، TGF-β' } ],
            [ { en: 'CD8+ cytotoxic', ar: 'CD8+ سامّة' }, { en: 'Destroy virus-infected cells', ar: 'تدمير الخلايا المصابة بالفيروس' }, { en: '↑IFN-γ', ar: '↑IFN-γ' } ]
          ]
        },
        {
          type: 'card', hy: '★ الخلايا B',
          title: { en: 'B cells — humoral effectors', ar: 'الخلايا B — منفّذات الخلطية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Primary humoral effectors: produce antibodies/Igs and also act as APCs. Develop in <strong>bone marrow</strong>, where maturation tracks <strong>Ig-gene rearrangement</strong>; capacity to recognize <strong>>5×10¹³ different antibodies</strong>.', ar: 'المنفّذات الخلطية الأساسية: تنتج الأضداد/Igs وتعمل أيضاً كـAPCs. وتتطوّر في <strong>نقي العظم</strong>، حيث يواكب النضجُ <strong>إعادة ترتيب جينات Ig</strong>؛ وقدرة على التعرّف على <strong>أكثر من 5×10¹³ ضدّاً مختلفاً</strong>.' },
              { en: 'Surface <strong>IgM</strong> marks the immature B cell, which then leaves marrow for the <strong>spleen</strong> to become a naïve <strong>follicular or marginal-zone</strong> B cell.', ar: '<strong>IgM</strong> السطحي يُعلِّم الخلية B غير الناضجة، التي تغادر النقي إلى <strong>الطحال</strong> لتصبح B ساذجة <strong>جُريبية أو منطقة هامشية</strong>.' },
              { en: '<strong>Marginal-zone</strong> B cells = splenic first line vs blood-borne invaders; rapidly make soluble IgM early, <strong>T-cell independent</strong>. <strong>Follicular</strong> B cells (lymph nodes/circulation) are <strong>T-cell dependent</strong>; activation triggers <strong>class switching from IgM to IgG/IgA/IgE</strong>.', ar: '<strong>المنطقة الهامشية</strong> = خط الطحال الأول ضد الغزاة المنقولين بالدم؛ تصنع IgM ذائباً باكراً، <strong>مستقلّةً عن الخلايا T</strong>. والـ<strong>جُريبية</strong> (العقد/الدوران) <strong>معتمدة على الخلايا T</strong>؛ وتفعيلها يُطلق <strong>تبديل الصنف من IgM إلى IgG/IgA/IgE</strong>.' },
              { en: '<strong>Memory B cells</strong> persist after a response, retaining the ability to make high-affinity Igs and mount a rapid, robust response on re-exposure.', ar: '<strong>خلايا B الذاكرة</strong> تستمرّ بعد الاستجابة، محتفظةً بالقدرة على صنع Igs عالية الألفة وشنّ استجابة سريعة قوية عند إعادة التعرّض.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ الخلايا القاتلة الطبيعية (NK)',
          title: { en: 'Natural-killer (NK) cells', ar: 'الخلايا القاتلة الطبيعية (NK)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Innate lymphoid cells <strong>without antigen-specific receptors</strong> (no TCR/surface Ig). They kill infected cells and mediate cytotoxicity against a range of normal immune cells → help <strong>control immune responses and maintain homeostasis</strong>.', ar: 'خلايا لمفية فطرية <strong>بلا مستقبلات نوعية للمستضدّ</strong> (لا TCR/Ig سطحي). تقتل الخلايا المصابة وتتوسّط سمّية ضد طيف من الخلايا المناعية الطبيعية → تساعد على <strong>ضبط الاستجابات المناعية والحفاظ على التوازن</strong>.' },
              { en: 'Can alter behavior based on prior antigen exposure (e.g., after viral infection) — by a mechanism <strong>different from T/B cells</strong>. Represent <strong>8–20% of circulating lymphocytes</strong>; function antigen-independently with <strong>no immunologic memory or long-term protective immunity</strong>.', ar: 'يمكنها تغيير سلوكها بناءً على تعرّض سابق للمستضدّ (مثلاً بعد عدوى فيروسية) — بآلية <strong>مختلفة عن خلايا T/B</strong>. وتمثّل <strong>8–20% من اللمفاويات الدائرة</strong>؛ وتعمل باستقلال عن المستضدّ <strong>بلا ذاكرة مناعية أو مناعة واقية طويلة الأمد</strong>.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 8) الجراثيم والحويصلات ===================== */
    {
      id: 'microbiome',
      title: { en: 'Microbiome & Extracellular Vesicles', ar: 'الجراثيم المتعايشة والحويصلات خارج الخلوية' },
      intro: { en: 'Source: Sabiston 22e, Ch.32 — Microbiome (dysbiosis) & Extracellular Vesicles (Fig. 32.4).', ar: 'المصدر: Sabiston ط22، فصل 32 — الجراثيم المتعايشة (الديسبيوزس) والحويصلات خارج الخلوية (شكل 32.4).' },
      blocks: [
        {
          type: 'card', hy: '★ الميكروبيوم وعُسر التعايش',
          title: { en: 'The microbiome & dysbiosis', ar: 'الميكروبيوم وعُسر التعايش (dysbiosis)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'The <strong>microbiome</strong> (bacteria, fungi, viruses in/on the body) can be viewed as part of innate immunity: it shapes immune <strong>maturation and effectiveness</strong>, guards against pathogen overgrowth, and balances inflammation with immune homeostasis.', ar: 'يمكن اعتبار <strong>الميكروبيوم</strong> (جراثيم وفطور وفيروسات في الجسم وعليه) جزءاً من المناعة الفطرية: فهو يشكّل <strong>نضج المناعة وفعاليتها</strong>، ويحمي من فرط نموّ الممرضات، ويوازن الالتهاب مع التوازن المناعي.' },
              { en: 'Examples: skin microbes aid wound healing — non-pathogenic <strong>coagulase-negative staphylococci</strong> make an antimicrobial peptide that inhibits <em>Staphylococcus aureus</em>; oral biofilms balance pH and suppress pathogens. The <strong>gut microbiome influences the nervous system</strong> (gut–brain axis), a target for brain-acting therapeutics.', ar: 'أمثلة: ميكروبات الجلد تساعد التئام الجرح — <strong>العنقوديات سلبية الكواغولاز</strong> غير الممرضة تصنع ببتيداً مضاداً للميكروبات يثبّط <em>المكوّرة العنقودية الذهبية (Staphylococcus aureus)</em>؛ والأغشية الحيوية الفموية توازن الـpH وتكبت الممرضات. و<strong>ميكروبيوم الأمعاء يؤثّر على الجهاز العصبي</strong> (محور الأمعاء–الدماغ)، وهو هدف لعلاجات تؤثّر على الدماغ.' },
              { en: '<strong>Dysbiosis</strong> = impaired gut-homeostasis functions — a shift in composition/diversity/metabolites toward a disease-associated pattern. Classic cause = <strong>antibiotics</strong>, with <strong>Clostridioides difficile</strong> infection a serious sequela. Linked to obesity, type 2 diabetes, coronary disease, food allergy, asthma, atopic dermatitis.', ar: '<strong>عُسر التعايش</strong> = اختلال وظائف توازن الأمعاء — انزياح في التركيب/التنوّع/الأيضات نحو نمط مرتبط بالمرض. والسبب الكلاسيكي = <strong>الصادّات</strong>، وعدوى <strong>المطثّية العسيرة</strong> عاقبة خطيرة. ويرتبط بالبدانة والسكري النمط 2 والداء الإكليلي والتحسّس الغذائي والربو والتهاب الجلد التأتّبي.' },
              { en: 'An attractive therapeutic target: dietary microbiome manipulation has had some success in type 2 diabetes; the microbiome-derived metabolite <strong>trimethylamine N-oxide</strong> promotes immune activation and boosts <strong>immune-checkpoint blockade in pancreatic cancer</strong>.', ar: 'هدف علاجي جذّاب: التعديل الغذائي للميكروبيوم حقّق نجاحاً بعض الشيء في السكري النمط 2؛ والأيض المشتقّ من الميكروبيوم <strong>ثلاثي ميثيل أمين N-أكسيد</strong> يعزّز التفعيل المناعي ويقوّي <strong>حصار نقاط التفتيش المناعية في سرطان البنكرياس</strong>.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ الحويصلات خارج الخلوية (EVs)',
          title: { en: 'Extracellular vesicles (EVs)', ar: 'الحويصلات خارج الخلوية (EVs)' },
          blocks: [
            { type: 'paragraph', html: {
              en: `A newer mode of <strong>intercellular communication</strong>. By size: <strong>apoptotic bodies (1–5 μm)</strong>; <strong>microvesicles (50–1000 nm)</strong>, budding directly from the plasma membrane; <strong>exosomes (30–100 nm)</strong>, bilayer phospholipid vesicles from fusion of polyvesicles with the membrane (cup-shaped on EM). EVs handle homeostatic tasks — rapid removal of unneeded molecules, cell maturation/adaptation, and activation of clotting — and modulate other cells via their <strong>surface proteins, cargo (proteins, RNAs), lipids, and glycans</strong>.`,
              ar: `نمط أحدث من <strong>التواصل بين الخلايا</strong>. وبحسب الحجم: <strong>أجسام استماتية (1–5 ميكرومتر)</strong>؛ <strong>حويصلات مجهرية (50–1000 نانومتر)</strong> تتبرعم مباشرةً من الغشاء البلازمي؛ <strong>إكسوزومات (30–100 نانومتر)</strong>، حويصلات فوسفوليبيدية ثنائية الطبقة من اندماج الحويصلات المتعدّدة مع الغشاء (كأسية الشكل بالمجهر الإلكتروني). وتؤدّي EVs مهامّ توازنية — إزالة سريعة للجزيئات غير الضرورية، نضج/تكيّف الخلية، وتفعيل التخثّر — وتُعدِّل خلايا أخرى عبر <strong>بروتيناتها السطحية وحمولتها (بروتينات، RNAs) وشحومها وسكّرياتها</strong>.` }},
            { type: 'list', style: 'fancy', items: [
              { en: 'All inflammation-participating immune cells secrete EVs with <strong>both pro- and anti-inflammatory roles</strong>, depending on the donor cell and phase of inflammation.', ar: 'كل الخلايا المناعية المشاركة في الالتهاب تفرز EVs بأدوار <strong>محرّضة ومضادة للالتهاب معاً</strong>، بحسب الخلية المانحة وطور الالتهاب.' },
              { en: '<strong>Pro-inflammatory</strong> (via EV cytokines/DAMPs): M1 macrophage polarization, naïve→helper T-cell differentiation, leukocyte chemotaxis. <strong>Anti-inflammatory</strong>: ↓complement & acute-phase signaling, ↓leukocyte chemotaxis, ↓serum pro-inflammatory cytokines, ↓endothelial adhesion molecules.', ar: '<strong>محرّضة</strong> (عبر سيتوكينات/DAMPs الحويصلات): استقطاب M1، تمايز T الساذجة→مساعدة، انجذاب الكريات. و<strong>مضادة</strong>: ↓المتمّمة وإشارة الطور الحاد، ↓انجذاب الكريات، ↓سيتوكينات المصل المحرّضة، ↓جزيئات الالتصاق البطانية.' },
              { en: 'Also act in <strong>adaptive immunity</strong>: T/B-cell development, antigen presentation, and immune-synapse formation. Their surface carries immune-regulatory molecules — <strong>CTLA-4, PD-L1, FASL (CD95L)</strong>, and the ectoenzymes <strong>CD39/CD73</strong> that generate immunosuppressive adenosine from ATP. Regulatory-T-cell EVs add immunosuppression (e.g., CD73, microRNAs miR155, Let7b, Let7d).', ar: 'وتعمل أيضاً في <strong>المناعة المكتسبة</strong>: تطوّر T/B، عرض المستضدّ، وتكوين المشبك المناعي. وسطحها يحمل جزيئات منظّمة للمناعة — <strong>CTLA-4، PD-L1، FASL (CD95L)</strong>، والأنزيمات الخارجية <strong>CD39/CD73</strong> التي تولّد أدينوزين كابتاً للمناعة من ATP. وحويصلات الخلايا التنظيمية T تضيف كبتاً مناعياً (مثل CD73، microRNAs: miR155، Let7b، Let7d).' },
              { en: 'Strong <strong>therapeutic/drug-delivery</strong> interest, but complex: cargo varies by source/condition, so large prospective trials are needed before wide clinical use.', ar: 'اهتمام <strong>علاجي/توصيل دوائي</strong> قوي، لكنه معقّد: الحمولة تختلف بحسب المصدر/الحالة، فتلزم تجارب مستقبلية كبيرة قبل الاستخدام السريري الواسع.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 9) الإجهاد والجهاز العصبي ===================== */
    {
      id: 'neuro',
      title: { en: 'Stress Response — Nervous System & the Inflammatory Reflex', ar: 'استجابة الإجهاد — الجهاز العصبي والمنعكس الالتهابي' },
      intro: { en: 'Source: Sabiston 22e, Ch.32 — Stress Response & Inflammation; Nervous System & Immunity; Inflammatory Reflex (Figs. 32.5–32.7).', ar: 'المصدر: Sabiston ط22، فصل 32 — استجابة الإجهاد والالتهاب؛ الجهاز العصبي والمناعة؛ المنعكس الالتهابي (أشكال 32.5–32.7).' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Inflammation is <strong>not linear or purely cell/protein driven</strong> — there is extensive crosstalk between nervous and immune systems in both acute and chronic processes. Neurons express several <strong>PRRs</strong>; peripheral immune cells (macrophages, dendritic cells, T cells) express receptors for neurotransmitters like <strong>acetylcholine (ACh)</strong> and also <strong>produce/secrete ACh, catecholamines</strong>, etc. The nervous system <strong>suppresses inflammation by two key routes</strong>: (1) the <strong>inflammatory reflex arc / cholinergic anti-inflammatory pathway</strong>, and (2) the <strong>HPA axis and glucocorticoid secretion</strong>.`,
            ar: `الالتهاب <strong>ليس خطّياً ولا مدفوعاً بالخلايا/البروتينات فقط</strong> — فهناك تخاطب واسع بين الجهازين العصبي والمناعي في العمليات الحادة والمزمنة. وتعبّر العصبونات عدّة <strong>PRRs</strong>؛ والخلايا المناعية المحيطية (بلاعم، تغصّنية، T) تعبّر مستقبلات لنواقل عصبية مثل <strong>الأستيل كولين (ACh)</strong> وتُنتج/تفرز أيضاً <strong>ACh وكاتيكولامينات</strong> وغيرها. والجهاز العصبي <strong>يكبت الالتهاب بمسارين رئيسيين</strong>: (1) <strong>قوس المنعكس الالتهابي / المسار الكوليني المضاد للالتهاب</strong>، و(2) <strong>محور HPA وإفراز القشرانيات السكرية</strong>.` }
        },
        {
          type: 'card', hy: '★★ الاستجابة الموضعية للأذية',
          title: { en: 'The local tissue response — the healing "symphony"', ar: 'الاستجابة النسيجية الموضعية — «سيمفونية» الالتئام' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Initiated by activating the <strong>coagulation and complement cascades</strong>. <strong>Platelets degranulate</strong>, releasing <strong>TGF-β, PDGF, platelet-activating factor, and fibronectin</strong> plus local tissue factors that attract PMNs.', ar: 'تبدأ بتفعيل <strong>شلّالي التخثّر والمتمّمة</strong>. و<strong>الصفيحات تتحبّب</strong>، فتُطلق <strong>TGF-β وPDGF وعامل تنشيط الصفيحات والفيبرونكتين</strong> إضافةً إلى عوامل نسيجية موضعية تجذب العدلات.' },
              { en: '<strong>PMNs</strong> ↑endothelial permeability and prostaglandin release, and secrete chemoattractants <strong>IL-1, TNF-α, TGF-β</strong> driving neutrophil migration. <strong>Macrophages</strong> then arrive → ↑ROS and NO synthase, releasing <strong>TGF-β, VEGF, IGF, and epithelial growth factors</strong>.', ar: '<strong>العدلات</strong> ↑نفوذية البطانة وإطلاق البروستاغلاندين، وتفرز منجذِبات <strong>IL-1، TNF-α، TGF-β</strong> تدفع هجرة العدلات. ثم تصل <strong>البلاعم</strong> → ↑ROS وسينثاز NO، مُطلقةً <strong>TGF-β وVEGF وIGF وعوامل النموّ الظهارية</strong>.' },
              { en: '<strong>T cells</strong> arrive and mark the bridge from the <strong>inflammatory to the proliferative stage</strong> of healing. Though local, many of these factors are released systemically and can trigger a <strong>systemic response</strong> — both perpetuating inflammation and inducing an anti-inflammatory response.', ar: 'تصل <strong>الخلايا T</strong> وتؤشّر الجسر من <strong>الطور الالتهابي إلى التكاثري</strong> للالتئام. ورغم موضعيتها تُطلَق كثير من هذه العوامل جهازياً وقد تُحرّض <strong>استجابة جهازية</strong> — تُديم الالتهاب وتُحدِث استجابة مضادة له في آن.' }
            ]}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ محور HPA والكاتيكولامينات',
          title: { en: 'Neuroendocrine response — HPA axis & sympathetic system', ar: 'الاستجابة العصبية–الصمّاوية — محور HPA والجهاز الودّي' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'The <strong>HPA axis</strong> responds to stress signals like <strong>TNF-α</strong> by releasing <strong>glucocorticoids (cortisol)</strong>. Cortisol effects are cell- and context-dependent; elevated glucocorticoids <strong>suppress IL-1 and TNF</strong> (anti-inflammatory) but <strong>delay wound healing</strong>, and they alter immune-cell receptors, demargination, and homing.', ar: 'يستجيب <strong>محور HPA</strong> لإشارات الإجهاد مثل <strong>TNF-α</strong> بإطلاق <strong>قشرانيات سكرية (كورتيزول)</strong>. وآثار الكورتيزول تعتمد على الخلية والسياق؛ والقشرانيات المرتفعة <strong>تكبت IL-1 وTNF</strong> (مضادة للالتهاب) لكنها <strong>تؤخّر التئام الجرح</strong>، وتغيّر مستقبلات الخلايا المناعية وتحرير الكريات المُهمَّشة (demargination) وتوطّنها.' },
              { en: 'Mechanism: the glucocorticoid–receptor complex translocates to the nucleus and <strong>downregulates pro-inflammatory gene transcription</strong>, best studied via the <strong>NF-κB and AP-1</strong> pathways. The response depends on overall glucocorticoid levels and exposure duration — <strong>chronic exposure can flip to a pro-inflammatory state</strong> (Fig. 32.5).', ar: 'الآلية: معقّد القشراني–المستقبل ينتقل للنواة و<strong>يخفّض نسخ الجينات المحرّضة للالتهاب</strong>، وأكثرها دراسةً عبر مساري <strong>NF-κB وAP-1</strong>. وتعتمد الاستجابة على مستويات القشرانيات الإجمالية ومدة التعرّض — و<strong>التعرّض المزمن قد ينقلب إلى حالة محرّضة للالتهاب</strong> (شكل 32.5).' },
              { en: 'The <strong>sympathetic nervous system</strong> drives the "fight-or-flight" response (↑heart rate, ↑BP). <strong>Catecholamines</strong> also shape immunity and the normal <strong>circadian egress/homing</strong> of immune cells — via β2/β3 receptors and CXCL12 changes they cause <strong>bone-marrow egress</strong>. Once elevated, catecholamines change local cytokines and act on PMNs, macrophages, and T/B cells (e.g., catecholamine activation of macrophage NF-κB → ↑pro-inflammatory cytokines). Like cortisol, the sympathetic system can convert to <strong>chronic activation</strong> (Fig. 32.6).', ar: 'و<strong>الجهاز الودّي</strong> يقود استجابة «الكرّ أو الفرّ» (↑سرعة القلب، ↑الضغط). و<strong>الكاتيكولامينات</strong> تشكّل أيضاً المناعة والـ<strong>تحرّر/التوطّن النظمي اليومي</strong> للخلايا المناعية — وعبر مستقبلات β2/β3 وتغيّرات CXCL12 تُحدِث <strong>تحرّراً من النقي</strong>. وبعد ارتفاعها تغيّر الكاتيكولامينات السيتوكينات الموضعية وتؤثّر على العدلات والبلاعم وخلايا T/B (مثلاً تفعيلها لـNF-κB في البلاعم → ↑سيتوكينات محرّضة). ومثل الكورتيزول، يمكن للجهاز الودّي التحوّل إلى <strong>تفعيل مزمن</strong> (شكل 32.6).' }
            ]}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ المسار الكوليني المضاد للالتهاب',
          title: { en: 'Cholinergic anti-inflammatory pathway (vagus & α7nAChR)', ar: 'المسار الكوليني المضاد للالتهاب (المبهم وα7nAChR)' },
          blocks: [
            { type: 'paragraph', html: {
              en: `The anti-inflammatory response keeps inflammation localized and prevents pathology. Two leading theories: a <strong>parasympathetic (vagus nerve)</strong> mechanism and direct <strong>catecholamine modulation</strong> — likely redundant, non-linear pathways.`,
              ar: `الاستجابة المضادة للالتهاب تُبقيه موضعياً وتمنع الأذية. ونظريتان رئيسيتان: آلية <strong>نظيرة ودّية (العصب المبهم)</strong>، و<strong>تعديل كاتيكولاميني مباشر</strong> — وعلى الأرجح مسارات متكرّرة غير خطّية.` }},
            { type: 'list', style: 'fancy', items: [
              { en: 'Preclinical sepsis/injury models: <strong>deactivating the vagus ↑inflammation; vagal stimulation restores</strong> the anti-inflammatory response. In endotoxemia, <strong>vagotomy ↑TNF-α and brings on earlier shock</strong>.', ar: 'نماذج إنتان/أذية قبل سريرية: <strong>تعطيل المبهم ↑الالتهاب؛ وتنبيهه يستعيد</strong> الاستجابة المضادة. وفي تسمّم الذيفان الداخلي، <strong>قطع المبهم ↑TNF-α ويُعجِّل الصدمة</strong>.' },
              { en: 'In peripheral tissues the vagus releases <strong>ACh</strong>; the <strong>α7 nicotinic ACh receptor (α7nAChR)</strong> — on many immune cells and endothelium — when activated <strong>inhibits pro-inflammatory cytokine production</strong>, downregulates <strong>TLR4</strong>, and works through <strong>two complementary moves</strong>: it suppresses <strong>NF-κB nuclear translocation</strong> AND activates a <strong>JAK2–STAT3 signaling cascade</strong> in macrophages — together damping cytokine output (Fig. 32.7).', ar: 'في الأنسجة المحيطية يُطلق المبهم <strong>ACh</strong>؛ ومستقبل <strong>α7 النيكوتيني (α7nAChR)</strong> — على كثير من الخلايا المناعية والبطانة — عند تفعيله <strong>يثبّط إنتاج السيتوكينات المحرّضة</strong>، ويخفّض <strong>TLR4</strong>، ويعمل عبر <strong>حركتين متكاملتين</strong>: يكبت <strong>انتقال NF-κB للنواة</strong> ويفعّل في الوقت ذاته سلسلة <strong>JAK2–STAT3</strong> في البلاعم — فيُخمِدان معاً إنتاج السيتوكينات (شكل 32.7).' },
              { en: 'In tissues lacking ACh receptors (e.g., spleen), <strong>T cells bearing choline acetyltransferase (ChAT) and β-adrenergic receptors</strong> mediate the vagal effect. <strong>Afferent vagal feedback is exquisitely sensitive</strong>: low circulating IL-1 activates the vagus to start a fever; if IL-1 is high enough, the same occurs even with a transected vagus (a fail-safe).', ar: 'في الأنسجة الخالية من مستقبلات ACh (مثل الطحال) تتوسّط <strong>خلايا T الحاملة لناقلة أستيل الكولين (ChAT) ومستقبلات β الأدرينية</strong> أثر المبهم. و<strong>التغذية الراجعة الواردة عبر المبهم بالغة الحساسية</strong>: IL-1 الدائر المنخفض يفعّل المبهم لبدء الحمّى؛ وإن كان IL-1 مرتفعاً كفايةً يحدث الأمر ذاته حتى مع قطع المبهم (صمام أمان).' },
              { en: 'Conflicting evidence on whether the reflex runs via the <strong>splanchnic (sympathetic)</strong> nerve rather than the vagus directly (no splenic-nerve potential from vagal activation in animal models); ChAT lymphocytes may be activated via <strong>CXCL13</strong> after sympathetic activation. Net effect: vagal activation alters cell-receptor expression and intracellular signaling → changes cytokine production, enabling return to homeostasis.', ar: 'وأدلة متضاربة حول ما إن كان المنعكس يسري عبر العصب <strong>الحشوي (الودّي)</strong> لا المبهم مباشرةً (لا كمون في العصب الطحالي من تفعيل المبهم في نماذج الحيوان)؛ وقد تُفعَّل لمفاويات ChAT عبر <strong>CXCL13</strong> بعد التفعيل الودّي. والمحصّلة: تفعيل المبهم يغيّر تعبير مستقبلات الخلايا والإشارة الداخلية → يغيّر إنتاج السيتوكينات، مُتيحاً العودة للتوازن.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 10) الالتهاب المزمن ===================== */
    {
      id: 'chronic',
      title: { en: 'Chronic Inflammatory Response', ar: 'الاستجابة الالتهابية المزمنة' },
      intro: { en: 'Source: Sabiston 22e, Ch.32 — Chronic Inflammatory Response (reprogramming, inflammaging, SDoH, Figs. 32.8).', ar: 'المصدر: Sabiston ط22، فصل 32 — الاستجابة الالتهابية المزمنة (إعادة البرمجة، شيخوخة الالتهاب، محدّدات الصحة، شكل 32.8).' },
      blocks: [
        {
          type: 'paragraph', hy: '★ أصل المزمن',
          html: {
            en: `Chronic pro-inflammatory activation arises when anti-inflammatory pathways <strong>fail to downregulate</strong> the pro-inflammatory state, from <strong>continued excessive activation</strong>, or both — mediated by immune-system changes often called <strong>"reprogramming scars."</strong> Aberrant activation shifts pathways to <strong>new activation thresholds</strong>, via changes ranging from <strong>epigenetic to microbiome</strong> and persisting across a lifetime. In adaptive immunity this can appear as <strong>immune exhaustion</strong> (chronic viral infection, some cancers); in innate memory cells, <strong>chromatin repackaging</strong> increases access to pro-inflammatory genes, lowering the barrier to activation. Notably, T-cell changes persist in <strong>cured chronic hepatitis C</strong>, implying ongoing immune change even after the trigger is gone.`,
            ar: `ينشأ التفعيل المحرّض المزمن حين <strong>تفشل المسارات المضادة في الخفض</strong>، أو من <strong>تفعيل مفرط مستمر</strong>، أو كليهما — بوساطة تغيّرات مناعية تُسمّى غالباً <strong>«ندوب إعادة البرمجة».</strong> والتفعيل الشاذّ يزيح المسارات إلى <strong>عتبات تفعيل جديدة</strong>، عبر تغيّرات تمتدّ من <strong>فوق الجينية إلى الميكروبيوم</strong> وتدوم مدى الحياة. وفي المناعة المكتسبة قد يظهر كـ<strong>استنفاد مناعي</strong> (عدوى فيروسية مزمنة، بعض السرطانات)؛ وفي خلايا الذاكرة الفطرية تزيد <strong>إعادة تعبئة الكروماتين</strong> الوصول إلى الجينات المحرّضة، فتخفض حاجز التفعيل. ولافتٌ أن تغيّرات الخلايا T تستمرّ في <strong>التهاب الكبد C المزمن المُشفى</strong>، ما يدلّ على تغيّر مناعي مستمر حتى بعد زوال المُحرِّض.` }
        },
        {
          type: 'card', hy: '★ الكورتيزول والودّي في المزمن',
          title: { en: 'Chronic glucocorticoid & sympathetic changes', ar: 'تغيّرات القشرانيات والودّي في المزمن' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Chronically high glucocorticoids → <strong>reduced receptor sensitivity</strong> → less anti-inflammatory effect (less anti-inflammatory gene transcription and/or less inhibition of pro-inflammatory genes). Studies of pro-inflammatory gene transcription in <strong>chronic social stress</strong> show <strong>increased</strong> transcription in peripheral immune cells; ongoing glucocorticoid exposure can cause <strong>epigenetic changes</strong> (depending on chronicity, intensity, developmental stage).', ar: 'القشرانيات المرتفعة مزمناً → <strong>نقص حساسية المستقبل</strong> → أثر مضاد أقل (نسخ أقل للجينات المضادة و/أو تثبيط أقل للمحرّضة). ودراسات نسخ الجينات المحرّضة في <strong>الإجهاد الاجتماعي المزمن</strong> تُظهِر نسخاً <strong>متزايداً</strong> في الخلايا المناعية المحيطية؛ والتعرّض المستمر للقشرانيات قد يُحدِث <strong>تغيّرات فوق جينية</strong> (بحسب المزمنية والشدّة والمرحلة التطوّرية).' },
              { en: 'The <strong>sympathetic</strong> response also changes (less studied): reduced receptor sensitivity (internalization or phosphorylation-induced conformation change); with ongoing exposure cells may switch from the usual pathway to a <strong>noncanonical MAPK pathway → continued pro-inflammatory gene transcription</strong>.', ar: 'والاستجابة <strong>الودّية</strong> تتغيّر أيضاً (أقل دراسةً): نقص حساسية المستقبل (تدخيل أو تغيّر شكل بالفسفرة)؛ ومع التعرّض المستمر قد تتحوّل الخلايا من المسار المعتاد إلى <strong>مسار MAPK غير القانوني → نسخ مستمر للجينات المحرّضة</strong>.' },
              { en: 'Inconsistent <strong>plasma cortisol/catecholamine</strong> levels across studies leave a gap — newer genomic-phenotype work suggests the <strong>individual cellular response to hormones</strong> may matter more than circulating levels.', ar: 'وتباين مستويات <strong>الكورتيزول/الكاتيكولامينات البلازمية</strong> بين الدراسات يترك فجوة — وتعمل أبحاث النمط الجينومي الأحدث على أن <strong>الاستجابة الخلوية الفردية للهرمونات</strong> قد تكون أهمّ من المستويات الدائرة.' }
            ]}
          ]
        },
        {
          type: 'info-box', hy: '★ تصنيف الإجهاد والعبء الجراحي',
          html: {
            en: `<strong>Categorizing stress:</strong> stress is sorted by its <strong>timescale, severity, and duration</strong>. A traumatic injury or surgery is the classic <strong>acute stressor with an expected clinical course</strong> that most patients follow; the response only diverges when stress turns from acute to <strong>chronic</strong>, and exactly when/how that conversion is internalized is under active study. Because <strong>individuals' responses to the same stressor vary widely</strong>, both the exposure and the intensity of the stress response are hard to research. Clinically this matters because surgery itself and many postoperative events (e.g., an ICU stay) are themselves <strong>significant stressors</strong>, so understanding an individual's stress response is central to recovery. A persistent inflammatory state from chronic activation is tied to <strong>worse postsurgical outcomes — more infections, aberrant healing, and a prolonged ICU course</strong>.`,
            ar: `<strong>تصنيف الإجهاد:</strong> يُصنَّف الإجهاد بحسب <strong>إطاره الزمني وشدّته ومدّته</strong>. والرضّ أو الجراحة هو المُجهِد <strong>الحادّ الكلاسيكي ذو المسار السريري المتوقَّع</strong> الذي يتبعه معظم المرضى؛ ولا تنحرف الاستجابة إلا حين يتحوّل الإجهاد من حادّ إلى <strong>مزمن</strong>، ومتى وكيف يُستوعَب هذا التحوّل قيد دراسة نشطة. ولأن <strong>استجابات الأفراد للمُجهِد نفسه شديدة التباين</strong>، يصعب بحث التعرّض وشدّة استجابة الإجهاد معاً. وهذا مهمّ سريرياً لأن الجراحة ذاتها وكثيراً من أحداث ما بعدها (مثل الإقامة في ICU) هي بذاتها <strong>مُجهِدات كبيرة</strong>، ففهم استجابة الفرد للإجهاد محوري للتعافي. والحالة الالتهابية المستمرة الناجمة عن التفعيل المزمن ترتبط بـ<strong>مآلات جراحية أسوأ — عدوى أكثر، والتئام شاذّ، ومسار ICU مطوّل</strong>.` }
        },
        {
          type: 'info-box', variant: 'warning', hy: '★★ المحدّدات الاجتماعية للصحة (SDoH)',
          html: {
            en: `<strong>Social determinants of health (SDoH)</strong> — the conditions where people are born, live, work, and age — are robustly linked to inflammation and worse outcomes. Neighborhood environment changes stroke/heart-disease/hypertension incidence; perceived discrimination ↑cardiovascular events. In surgery, higher social vulnerability → more complications/readmissions: after <strong>brain-tumor resection</strong>, greater SDoH disparity meant <strong>+1.5-day LOS and 2.1× odds of 90-day mortality</strong>; in <strong>pancreatic/hepatic resection</strong>, high-SDoH had higher mortality (<strong>9.9% vs 7.5%</strong>) and complications (<strong>26.7% vs 23.4%</strong>). Stress can be <strong>"preparatory"</strong> for expected injury; responses are highly individual, and the shift from acute to chronic stress changes the clinical course.`,
            ar: `<strong>المحدّدات الاجتماعية للصحة (SDoH)</strong> — ظروف الولادة والعيش والعمل والشيخوخة — مرتبطة بقوة بالالتهاب وبمآلات أسوأ. فبيئة الحيّ تغيّر حدوث السكتة/مرض القلب/فرط الضغط؛ والتمييز المُدرَك ↑الأحداث القلبية. وجراحياً، الهشاشة الاجتماعية الأعلى → مضاعفات/إعادات قبول أكثر: بعد <strong>استئصال ورم دماغي</strong>، التفاوت الأكبر في SDoH عنى <strong>+1.5 يوم إقامة و2.1 ضعف احتمال وفاة 90 يوماً</strong>؛ وفي <strong>استئصال البنكرياس/الكبد</strong>، كان SDoH المرتفع أعلى وفياتٍ (<strong>9.9% مقابل 7.5%</strong>) ومضاعفاتٍ (<strong>26.7% مقابل 23.4%</strong>). والإجهاد قد يكون <strong>«تحضيرياً»</strong> لأذية متوقّعة؛ والاستجابات فردية جداً، والانتقال من الإجهاد الحاد إلى المزمن يغيّر المسار السريري.` }
        },
        {
          type: 'card', highlight: true, hy: '★★ كيف يقود الإجهاد المزمن إلى مرض القلب (شكل 32.8)',
          title: { en: 'From chronic stress to cardiovascular disease — the two axes (Fig. 32.8)', ar: 'من الإجهاد المزمن إلى المرض القلبي الوعائي — المحوران (شكل 32.8)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Psychosocial stress drives <strong>two parallel axes</strong>: the <strong>sympathoadrenomedullary (SAM) axis</strong> → catecholamines (dopamine, norepinephrine, epinephrine), and the <strong>HPA axis</strong> → glucocorticoids. Both feed the pathway to chronic inflammation.', ar: 'الإجهاد النفسي–الاجتماعي يقود <strong>محورين متوازيين</strong>: <strong>المحور الودّي–الكظري النخاعي (SAM)</strong> → كاتيكولامينات (دوبامين، نورأدرينالين، أدرينالين)، و<strong>محور HPA</strong> → قشرانيات سكرية. وكلاهما يغذّي المسار نحو الالتهاب المزمن.' },
              { en: 'Under chronic stress: (1) the <strong>glucocorticoid receptor</strong> shows impaired nuclear translocation and ↓anti-inflammatory transcription; (2) <strong>β-adrenergic receptors</strong> switch to a <strong>noncanonical pathway (via β-arrestin 2 scaffolding)</strong> that ↑inflammatory cytokines and <strong>upregulates NLRP3 inflammasome</strong> activity.', ar: 'تحت الإجهاد المزمن: (1) <strong>مستقبل القشرانيات</strong> يُظهِر اختلال انتقال نووي و↓نسخاً مضاداً للالتهاب؛ (2) <strong>المستقبلات β الأدرينية</strong> تتحوّل إلى <strong>مسار غير قانوني (عبر سقالة β-arrestin 2)</strong> يرفع السيتوكينات المحرّضة و<strong>يُصعِّد نشاط جسيم NLRP3 الالتهابي</strong>.' },
              { en: '<strong>Neurohematopoietic axis (board pearl):</strong> chronic <strong>amygdala</strong> activation is linked to <strong>clonal hematopoiesis</strong> — likely via direct sympathetic innervation of the bone marrow. <strong>β3 receptors</strong> drive this clonal hematopoiesis, and <strong>stress-induced leukopoiesis is directly tied to atherosclerotic plaque formation</strong>.', ar: '<strong>المحور العصبي–المكوّن للدم (لؤلؤة بورد):</strong> تفعيل <strong>اللوزة الدماغية</strong> المزمن مرتبط بـ<strong>تكوّن الدم النسيلي (clonal hematopoiesis)</strong> — على الأرجح عبر تعصيب ودّي مباشر للنقي. و<strong>المستقبلات β3</strong> تقود هذا التكوّن النسيلي، و<strong>تكوين الكريات (النقوية) المُحرَّض بالإجهاد المرتبط بتكوّن الدم النسيلي مرتبط مباشرةً بتكوّن اللويحة العصيدية</strong>.' },
              { en: 'Net result: these inflammatory processes raise CVD risk factors (<strong>obesity, hypertension, diabetes, atherosclerosis</strong>) and ultimately drive <strong>major adverse cardiac events (MACE)</strong> and cardiovascular mortality — a mechanistic chain linking the social environment to hard surgical/cardiac outcomes.', ar: 'المحصّلة: هذه العمليات الالتهابية ترفع عوامل خطر مرض القلب (<strong>البدانة، فرط الضغط، السكري، التصلّب العصيدي</strong>) وتقود في النهاية إلى <strong>أحداث قلبية ضائرة كبرى (MACE)</strong> ووفيات قلبية وعائية — سلسلة آلية تربط البيئة الاجتماعية بمآلات جراحية/قلبية صلبة.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ شيخوخة الالتهاب والتئام الجرح المزمن',
          title: { en: 'Inflammaging, immunosenescence & impaired healing', ar: 'شيخوخة الالتهاب والشيخوخة المناعية وضعف الالتئام' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Inflammaging</strong> = chronic low-grade inflammation contributing to age-related disease. Normal <strong>cellular senescence</strong> releases pro-inflammatory cytokines, and uncleared senescence byproducts cause inflammation. <strong>Immunosenescence</strong> = the body\'s reduced ability to respond to antigens and clear senescence.', ar: '<strong>شيخوخة الالتهاب</strong> = التهاب منخفض الدرجة مزمن يسهم في أمراض الشيخوخة. و<strong>الشيخوخة الخلوية</strong> الطبيعية تُطلق سيتوكينات محرّضة، وعدم إزالة نواتجها يسبّب التهاباً. و<strong>الشيخوخة المناعية</strong> = نقص قدرة الجسم على الاستجابة للمستضدّات وإزالة الشيخوخة.' },
              { en: 'Driven partly by <strong>diminished hematopoietic stem-cell renewal</strong> and partly by changes in immune cells themselves: <strong>NK cells from older donors expand less</strong> to cytokines; <strong>T cells display fewer costimulatory molecules</strong>. Failure to clear senescence byproducts is hypothesized to drive inflammaging and the poor recovery of older patients after major complications.', ar: 'يقودها جزئياً <strong>نقص تجدّد الخلايا الجذعية المكوّنة للدم</strong> وجزئياً تغيّرات في الخلايا المناعية ذاتها: <strong>خلايا NK من متبرّعين أكبر سناً تتوسّع أقل</strong> تجاه السيتوكينات؛ و<strong>خلايا T تعرض جزيئات تحفيز مساعد أقل</strong>. ويُفترَض أن الفشل في إزالة نواتج الشيخوخة يقود شيخوخة الالتهاب وضعف تعافي المسنّين بعد المضاعفات الكبرى.' },
              { en: 'Chronic stress/inflammation derange healing: wound beds fail to progress to <strong>normal functional macrophages</strong> and retain lingering active PMNs. <strong>Caregiver chronic stress lengthens healing by 24%</strong> with robust cytokine release to LPS; chronic stress alters neutrophil-infiltration duration and macrophage phenotype/phagocytosis. Chronically high catecholamines alter neutrophil trafficking via the <strong>IL-6 pathway → impaired wound healing</strong>.', ar: 'الإجهاد/الالتهاب المزمن يخرّب الالتئام: أَسِرّة الجرح تفشل في التقدّم إلى <strong>بلاعم وظيفية طبيعية</strong> وتحتفظ بعدلات نشطة متبقّية. و<strong>الإجهاد المزمن للمُقدِّم الرعائي يُطيل الالتئام 24%</strong> مع إطلاق سيتوكيني قوي تجاه LPS؛ والإجهاد المزمن يغيّر مدة ارتشاح العدلات ونمط البلعم وبلعمته. والكاتيكولامينات المرتفعة مزمناً تغيّر اتّجار العدلات عبر <strong>مسار IL-6 → ضعف التئام الجرح</strong>.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 11) المريض الحرج: SIRS/CARS/PICS ===================== */
    {
      id: 'critical',
      title: { en: 'Inflammation & the Critically Ill — SIRS, CARS, CCI & PICS', ar: 'الالتهاب والمريض الحرج — SIRS وCARS وCCI وPICS' },
      intro: { en: 'Source: Sabiston 22e, Ch.32 — Inflammation and the Critically Ill; Expected & Pathologic Courses (Figs. 32.9–32.10).', ar: 'المصدر: Sabiston ط22، فصل 32 — الالتهاب والمريض الحرج؛ المسارات المتوقّعة والمرضية (أشكال 32.9–32.10).' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `The host response depends on the <strong>type of insult and host factors</strong>. As local inflammation grows, a <strong>systemic response</strong> ensues — driven by neurohormonal input and bioactive molecules from damaged tissue or microbes. An uncontrolled/inappropriate response → <strong>hemodynamic instability and multiple organ dysfunction syndrome (MODS)</strong>. As critical care improves, more patients survive but endure <strong>prolonged ICU stays</strong>. A <strong>bimodal incidence of multiorgan failure (MOF)</strong> is described (Fig. 32.9).`,
            ar: `تعتمد استجابة المضيف على <strong>نوع الإهانة وعوامل المضيف</strong>. ومع تنامي الالتهاب الموضعي تنشأ <strong>استجابة جهازية</strong> — يقودها الإدخال العصبي–الهرموني وجزيئات فعّالة حيوياً من النسيج المتضرّر أو الميكروبات. والاستجابة غير المنضبطة/غير الملائمة → <strong>عدم استقرار ديناميكي دموي ومتلازمة خلل الأعضاء المتعدّد (MODS)</strong>. ومع تحسّن العناية الحرجة ينجو مرضى أكثر لكنهم يتحمّلون <strong>إقامات مطوّلة في ICU</strong>. ويُوصَف <strong>حدوث ثنائي النمط لفشل الأعضاء المتعدّد (MOF)</strong> (شكل 32.9).` }
        },
        {
          type: 'card', highlight: true, hy: '★★ معايير SIRS',
          title: { en: 'SIRS — the first peak', ar: 'SIRS — الذروة الأولى' },
          blocks: [
            { type: 'paragraph', html: {
              en: `SIRS = an <strong>exaggerated inflammatory response to a stressor</strong> (first MOF peak). The adult criteria (Society of Critical Care Medicine / Surviving Sepsis Campaign) require <strong>≥2 of 4</strong>. <strong>Sterility is implied</strong>: if an <strong>infectious</strong> insult causes these derangements, the patient meets criteria for <strong>sepsis</strong>. The SIRS immune response mirrors local healing — an early pro-inflammatory response plus the systemic stress response (HPA + catecholamines).`,
              ar: `SIRS = <strong>استجابة التهابية مبالَغة تجاه مُجهِد</strong> (الذروة الأولى لـMOF). والمعايير لدى البالغين (جمعية طب العناية الحرجة / حملة الإنتان الناجي «Surviving Sepsis Campaign») تتطلّب <strong>≥2 من 4</strong>. و<strong>العقامة ضمنية</strong>: فإن سبّبت إهانة <strong>عدوائية</strong> هذه الاضطرابات استوفى المريض معايير <strong>الإنتان</strong>. واستجابة SIRS المناعية تحاكي الالتئام الموضعي — استجابة محرّضة مبكرة إضافةً إلى استجابة الإجهاد الجهازية (HPA + كاتيكولامينات).` }},
            { type: 'table',
              caption: { en: 'SIRS criteria (≥2 required)', ar: 'معايير SIRS (يلزم ≥2)' },
              headers: [ { en: 'Parameter', ar: 'البارامتر' }, { en: 'Threshold', ar: 'العتبة' } ],
              rows: [
                [ { en: 'Temperature', ar: 'الحرارة' }, { en: '>38°C or <36°C', ar: '>38°م أو <36°م' } ],
                [ { en: 'Heart rate', ar: 'سرعة القلب' }, { en: '>90 beats/min', ar: '>90 نبضة/دقيقة' } ],
                [ { en: 'Respiratory rate', ar: 'تواتر التنفّس' }, { en: '>20 breaths/min or PaCO₂ <32 mmHg', ar: '>20 نفساً/دقيقة أو PaCO₂ <32 ملم زئبق' } ],
                [ { en: 'Leukocyte count', ar: 'تعداد الكريات البيض' }, { en: '>12,000 or <4,000 per μL', ar: '>12,000 أو <4,000 لكل ميكرولتر' } ]
              ]
            }
          ]
        },
        {
          type: 'card', hy: '★★ CARS',
          title: { en: 'CARS — compensatory anti-inflammatory response', ar: 'CARS — الاستجابة المضادة التعويضية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'CARS = <strong>overactivation of the anti-inflammatory response</strong> meant to modulate the pro-inflammatory side → a relatively <strong>immunosuppressed state</strong>.', ar: 'CARS = <strong>فرط تفعيل الاستجابة المضادة للالتهاب</strong> المُكلَّفة بتعديل الجانب المحرّض → حالة <strong>كبت مناعي نسبي</strong>.' },
              { en: 'Features: APC changes with <strong>reduced HLA receptors</strong> and reduced pro-inflammatory cytokine output; <strong>↑apoptosis of immune cells</strong> linked to release of anti-inflammatory IL-10 and TGF-β — matching the <strong>leukopenia and peripheral apoptosis</strong> of sepsis.', ar: 'السمات: تغيّرات APC مع <strong>نقص مستقبلات HLA</strong> ونقص إنتاج السيتوكينات المحرّضة؛ و<strong>↑استماتة الخلايا المناعية</strong> مرتبطة بإطلاق IL-10 وTGF-β المضادّين — بما يطابق <strong>قلة الكريات البيض والاستماتة المحيطية</strong> في الإنتان.' },
              { en: 'Originally CARS was thought to drive the <strong>second</strong> mortality peak (SIRS the first), as independent sequential processes — but this is <strong>not so linear</strong>, and with improved care the peaks have flattened. Many non-recovering patients now <strong>languish in the ICU with persistent low-level organ dysfunction</strong>.', ar: 'وأصلاً ظُنّ أن CARS تقود الذروة <strong>الثانية</strong> للوفيات (وSIRS الأولى)، كعمليتين مستقلّتين متعاقبتين — لكن هذا <strong>ليس خطّياً</strong>، ومع تحسّن الرعاية انبسطت الذرى. وكثير من غير المتعافين الآن <strong>يتمرّضون في ICU بخلل عضوي منخفض المستوى مستمر</strong>.' }
            ]}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ CCI وPICS',
          title: { en: 'CCI & PICS — the chronic critical-illness trajectory', ar: 'CCI وPICS — مسار المرض الحرج المزمن' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Chronic critical illness (CCI)</strong> = persistent end-organ dysfunction + ICU stay <strong>>10–14 days</strong>, with simultaneous ongoing inflammation and immunosuppression. After surgical sepsis, CCI patients show <strong>worse quality of life and physical function</strong>; only <strong>~10% are alive without functional dependency one year</strong> after discharge.', ar: '<strong>المرض الحرج المزمن (CCI)</strong> = خلل عضوي نهائي مستمر + إقامة ICU <strong>>10–14 يوماً</strong>، مع التهاب وكبت مناعي مستمرّين معاً. وبعد الإنتان الجراحي يُظهِر مرضى CCI <strong>جودة حياة ووظيفة بدنية أسوأ</strong>؛ و<strong>نحو 10% فقط أحياء دون اعتماد وظيفي بعد سنة</strong> من الخروج.' },
              { en: '<strong>A wording note:</strong> the body text sets the CCI threshold at <strong>>10–14 ICU days</strong>, but the accompanying schematic (Fig. 32.9) labels the cutoff more specifically as <strong>>14 ICU days</strong>. Both figures are defensible — treat ICU stay beyond roughly two weeks as the practical marker.', ar: '<strong>ملاحظة على الصياغة:</strong> يضع متن الفصل عتبة CCI عند <strong>>10–14 يوماً في ICU</strong>، لكن المخطّط المرافق (شكل 32.9) يصنّف الحدّ بصورة أدقّ على أنه <strong>>14 يوماً في ICU</strong>. وكلا الرقمين مقبول — واعتبر الإقامة في ICU بعد أسبوعين تقريباً هي المؤشّر العملي.' },
              { en: 'A subset progresses to <strong>PICS — Persistent Inflammation, Immunosuppression, and Catabolism Syndrome</strong> (not the same as post–intensive care syndrome with the same acronym): prolonged ICU course with continued organ dysfunction, recurrent infections, more sepsis bouts, more ventilator days, more procedures, and inability to survive outside the ICU.', ar: 'وتتقدّم مجموعة فرعية إلى <strong>PICS — متلازمة الالتهاب المستمر والكبت المناعي والتقويض</strong> (ليست نفس متلازمة ما بعد العناية الحرجة ذات الاختصار نفسه): مسار ICU مطوّل مع خلل عضوي مستمر، إنتانات ناكسة، نوبات إنتان أكثر، أيام تهوية أكثر، إجراءات أكثر، وعجز عن البقاء خارج ICU.' },
              { en: '<strong>Mechanism = ongoing emergency myelopoiesis</strong>: marrow makes new myeloid innate cells at high rates, diverting from erythrocytes/lymphocytes. Early it regulates inflammation, but it expands immature <strong>myeloid-derived suppressor cells (MDSCs)</strong> — immunomodulatory cells. <strong>Early excessive MDSCs → early mortality; persistent MDSC expansion → prolonged ICU stay</strong>. MDSCs suppress immunity via arginase/NO-synthase regulation, ↑IL-10, and Treg expansion (Fig. 32.10).', ar: '<strong>الآلية = تكوين نقوي طارئ مستمر</strong>: النقي يصنع خلايا نقوية فطرية جديدة بمعدّلات عالية، مُحوِّلاً عن الكريات الحمر/اللمفاويات. وباكراً ينظّم الالتهاب، لكنه يوسّع <strong>خلايا كابتة مشتقّة نقوياً (MDSCs)</strong> غير ناضجة معدِّلة للمناعة. و<strong>MDSCs المفرطة باكراً → وفيات مبكرة؛ وتوسّعها المستمر → إقامة ICU مطوّلة</strong>. وتكبت المناعة عبر تنظيم أرجيناز/سينثاز NO، و↑IL-10، وتوسّع Treg (شكل 32.10).' },
              { en: '<strong>The PICS paradigm (Fig. 32.9):</strong> after a major insult (<strong>trauma, sepsis, burns, acute pancreatitis</strong>) the inflammatory and immunosuppressive responses fire together. With modern early shock recognition, <strong>early "fulminant" death from acute MOF is now rare</strong>; survivors split into two paths — <strong>rapid return to homeostasis</strong>, or <strong>smoldering CCI → PICS</strong> with chronic inflammation, adaptive-immunity suppression, and protein catabolism/cachectic wasting. Many PICS patients never regain functional independence, are <strong>discharged to long-term acute-care facilities</strong>, and die a slow <strong>"indolent" death</strong>.', ar: '<strong>نموذج PICS (شكل 32.9):</strong> بعد إهانة كبرى (<strong>رضّ، إنتان، حروق، التهاب بنكرياس حاد</strong>) تنطلق الاستجابتان المحرّضة والكابتة معاً. ومع التعرّف المبكر الحديث على الصدمة، <strong>صار الموت «الصاعق» المبكر من فشل الأعضاء الحاد نادراً</strong>؛ وينقسم الناجون إلى مسارين — <strong>عودة سريعة للتوازن</strong>، أو <strong>تمرّض CCI → PICS</strong> مع التهاب مزمن وكبت للمناعة المكتسبة وتقويض بروتيني/هزال دنفي. وكثير من مرضى PICS لا يستعيدون الاستقلال الوظيفي، و<strong>يُخرَجون إلى مرافق رعاية حادة طويلة الأمد</strong>، ويموتون موتاً بطيئاً <strong>«خاملاً»</strong>.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ متلازمة ما بعد العناية الحرجة',
          title: { en: 'Post–intensive care syndrome & organ-specific sequelae', ar: 'متلازمة ما بعد العناية الحرجة والعواقب العضوية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Post–intensive care syndrome</strong> = new/worsening impairments in <strong>physical, cognitive, or mental-health</strong> domains persisting beyond the acute hospitalization. A leading theory: aberrant inflammation/immune response during CCI → <strong>maladaptive repair</strong>.', ar: '<strong>متلازمة ما بعد العناية الحرجة</strong> = اعتلالات جديدة/متفاقمة في مجالات <strong>بدنية أو إدراكية أو نفسية</strong> تستمرّ بعد الاستشفاء الحاد. ونظرية رئيسية: التهاب/استجابة مناعية شاذّة خلال CCI → <strong>إصلاح غير تكيّفي</strong>.' },
              { en: '<strong>ICU-acquired weakness</strong> = critical-illness polyneuropathy + myopathy, together in <strong>~half of sepsis/MOF patients</strong>. Immobility atrophy improves with early mobilization, but patients <strong>stay weak even after regaining muscle mass</strong>; muscle shows <strong>↑inflammatory gene expression 6 months post-ICU</strong>.', ar: '<strong>ضعف العناية الحرجة المكتسَب</strong> = اعتلال أعصاب متعدّد + اعتلال عضلي للمرض الحرج، معاً في <strong>نحو نصف مرضى الإنتان/MOF</strong>. وضمور قلّة الحركة يتحسّن بالتحريك المبكر، لكن المرضى <strong>يبقون ضعفاء حتى بعد استعادة الكتلة العضلية</strong>؛ والعضل يُظهِر <strong>↑تعبيراً جينياً التهابياً بعد 6 أشهر من ICU</strong>.' },
              { en: 'Similar for kidney/lung: during <strong>acute kidney injury</strong> a local pro-inflammatory state (apoptosis, cytokines, macrophage infiltration) can lead to fibrosis → progression to <strong>chronic kidney disease (hazard ratio 8.8)</strong>. In one 5-hospital cohort (shock/ARDS), post–intensive care syndrome affected <strong>64% at 3 months</strong> (20% multi-domain), improving slightly to <strong>56% at 12 months</strong>.', ar: 'ومثله للكلية/الرئة: خلال <strong>الأذية الكلوية الحادة</strong> قد تقود حالة محرّضة موضعية (استماتة، سيتوكينات، ارتشاح بلاعم) إلى تليّف → تقدّم إلى <strong>داء كلوي مزمن (نسبة خطر 8.8)</strong>. وفي حشد من 5 مشافٍ (صدمة/ARDS) أصابت المتلازمة <strong>64% عند 3 أشهر</strong> (20% متعدّد المجالات)، وتحسّنت قليلاً إلى <strong>56% عند 12 شهراً</strong>.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 12) التدخّلات ===================== */
    {
      id: 'interventions',
      title: { en: 'Interventions & Future Directions', ar: 'التدخّلات والتوجّهات المستقبلية' },
      intro: { en: 'Source: Sabiston 22e, Ch.32 — Interventions (vagal stimulation, sepsis immunotherapy [Fig. 32.11], epigenetics, EVs, microbiome/FMT, precision medicine).', ar: 'المصدر: Sabiston ط22، فصل 32 — التدخّلات (تنبيه المبهم، العلاج المناعي للإنتان [شكل 32.11]، علم فوق الجينات، الحويصلات، الميكروبيوم/FMT، الطب الدقيق).' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Few interventions are well-supported yet; identifying <strong>who will transition to PICS</strong> and acting on it is at the forefront of sepsis/critical-care research. Most efforts aim to <strong>alter the immune and inflammatory response</strong>. A recurring barrier in postoperative ICU immune dysfunction is the <strong>overlap with essential pathways</strong> — many sepsis immunotherapies promising in preclinical work have failed in trials.`,
            ar: `قلّة من التدخّلات مدعومة جيداً حتى الآن؛ وتحديد <strong>من سينتقل إلى PICS</strong> والتعامل معه في طليعة أبحاث الإنتان/العناية الحرجة. ومعظم الجهود تهدف إلى <strong>تعديل الاستجابة المناعية والالتهابية</strong>. وعائق متكرّر في خلل المناعة بعد الجراحة في ICU هو <strong>التداخل مع مسارات أساسية</strong> — فكثير من علاجات الإنتان المناعية الواعدة قبل سريرياً فشلت في التجارب.` }
        },
        {
          type: 'card', hy: '★ تعديل المنعكس الالتهابي',
          title: { en: 'Modulating the inflammatory reflex', ar: 'تعديل المنعكس الالتهابي' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Vagal nerve stimulation</strong> (preclinical + small trials) improved joint damage, symptoms, and systemic inflammation markers (CRP, ESR). <strong>TNF-α biologics</strong> are standard for inflammatory bowel disease.', ar: '<strong>تنبيه العصب المبهم</strong> (قبل سريري + تجارب صغيرة) حسّن أذية المفاصل والأعراض ومشعرات الالتهاب الجهازية (CRP، ESR). و<strong>بيولوجيات TNF-α</strong> معيارية لداء الأمعاء الالتهابي.' },
              { en: 'Centrally acting ACh inhibitors (e.g., <strong>galantamine</strong>) lowered TNF and leptin, raised IL-10, and improved insulin resistance in metabolic syndrome. But several such interventions tested in <strong>sepsis showed no benefit</strong>, emphasizing the complexity of inflammation in septic patients.', ar: 'ومثبّطات ACh مركزية المفعول (مثل <strong>غالانتامين</strong>) خفّضت TNF واللبتين، ورفعت IL-10، وحسّنت مقاومة الإنسولين في المتلازمة الاستقلابية. لكن عدّة تدخّلات منها مُختبَرة في <strong>الإنتان لم تُظهِر فائدة</strong>، ما يؤكّد تعقيد الالتهاب في مرضى الإنتان.' }
            ]}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ العلاج المناعي للإنتان',
          title: { en: 'Immunotherapy of sepsis (Fig. 32.11)', ar: 'العلاج المناعي للإنتان (شكل 32.11)' },
          blocks: [
            { type: 'info-box', variant: 'danger', html: {
              en: `<strong>Cautionary tale:</strong> despite promising preclinical data, <strong>activated protein C in sepsis did not improve mortality and increased bleeding risk</strong> — a reminder of how complex the inflammatory balance is.`,
              ar: `<strong>عبرة تحذيرية:</strong> رغم البيانات الواعدة قبل سريرياً، <strong>بروتين C المفعّل في الإنتان لم يُحسِّن الوفيات وزاد خطر النزف</strong> — تذكيرٌ بمدى تعقيد التوازن الالتهابي.` }},
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>GM-CSF / G-CSF:</strong> mixed. A 38-patient study showed better immunosuppression markers, shorter stay, fewer ventilator days; a <strong>700-patient study showed no difference</strong> (ventilator days, LOS, mortality, organ dysfunction); a 12-RCT meta-analysis improved <strong>infection resolution but not mortality</strong>.', ar: '<strong>GM-CSF / G-CSF:</strong> متباينة. دراسة بـ38 مريضاً أظهرت مشعرات كبت مناعي أفضل وإقامة أقصر وأيام تهوية أقل؛ ودراسة بـ<strong>700 مريض لم تُظهِر فرقاً</strong> (أيام التهوية، الإقامة، الوفيات، خلل الأعضاء)؛ وتحليل تلوي لـ12 تجربة حسّن <strong>حلّ العدوى لا الوفيات</strong>.' },
              { en: '<strong>IL-7:</strong> in 27 septic patients with lymphopenia → ↑absolute lymphocyte count, ↑T-cell proliferation/activation (clinical impact still being studied). <strong>IFN-γ:</strong> in 18 septic patients → improved SOFA scores and cytokine profiles. Both <strong>GM-CSF and IFN-γ act on monocytes/macrophages to ↑HLA-DR</strong> and induce activation.', ar: '<strong>IL-7:</strong> في 27 مريض إنتان مع قلة لمفاويات → ↑التعداد اللمفاوي المطلق، ↑تكاثر/تفعيل الخلايا T (الأثر السريري قيد الدراسة). و<strong>IFN-γ:</strong> في 18 مريض إنتان → تحسّن درجات SOFA وأنماط السيتوكينات. وكلا <strong>GM-CSF وIFN-γ يؤثّران على الوحيدات/البلاعم لرفع HLA-DR</strong> وإحداث التفعيل.' },
              { en: '<strong>PD-1/PD-L1 axis:</strong> in sepsis PD-1 is upregulated and tied to secondary infections; the interaction <strong>limits CD8+ T-cell proliferation and ↑lymphocyte apoptosis</strong>. Inhibiting it (preclinically) improved viral clearance and reduced lymphocyte depletion; a <strong>PD-L1 inhibitor improved organ dysfunction and lymphopenia without ↑cytokines</strong>. IL-7 and PD-1 antibodies target CD4+/CD8+ T cells to restore adaptive immunity and reverse T-cell exhaustion.', ar: '<strong>محور PD-1/PD-L1:</strong> في الإنتان يتصعّد PD-1 ويرتبط بالعدوى الثانوية؛ والتفاعل <strong>يحدّ تكاثر الخلايا T CD8+ و↑استماتة اللمفاويات</strong>. وتثبيطه (قبل سريرياً) حسّن تصفية الفيروس وقلّل استنفاد اللمفاويات؛ و<strong>مثبّط PD-L1 حسّن خلل الأعضاء وقلة اللمفاويات دون ↑السيتوكينات</strong>. وتستهدف أضداد IL-7 وPD-1 خلايا CD4+/CD8+ لاستعادة المناعة المكتسبة وعكس استنفاد الخلايا T.' },
              { en: '<strong>MDSC modulation:</strong> mixed despite cancer success — in a burn model, <strong>gemcitabine</strong> (↓MDSC) improved outcomes after LPS but worsened them after <em>Pseudomonas</em>; in a sepsis model, reducing MDSC <strong>worsened mortality</strong>, reversed by reintroducing MDSC. More research is needed before standard-of-care use.', ar: '<strong>تعديل MDSC:</strong> متباين رغم نجاح السرطان — في نموذج حروق، <strong>جيمسيتابين</strong> (↓MDSC) حسّن المآل بعد LPS لكنه أساءه بعد <em>الزائفة</em>؛ وفي نموذج إنتان، خفض MDSC <strong>أساء الوفيات</strong>، وعُكِس بإعادة إدخال MDSC. وتلزم أبحاث أكثر قبل الاستخدام المعياري.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ علم فوق الجينات والحويصلات والميكروبيوم',
          title: { en: 'Epigenetics, EVs & the microbiome (FMT)', ar: 'علم فوق الجينات والحويصلات والميكروبيوم (FMT)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Epigenetics:</strong> infections cause epigenetic changes to evade detection — <strong>LPS alters histone methylation → ↑pro-inflammatory genes</strong>; post-infection cells more easily access pro-inflammatory genes (only partially reversed) — a form of <strong>trained immunity</strong> linked to inflammatory disease (e.g., atherosclerosis). Older cells are <strong>hypermethylated</strong>, and DNA-methylation changes can reduce progenitor regenerative ability during/after sepsis.', ar: '<strong>علم فوق الجينات:</strong> العدوى تُحدِث تغيّرات فوق جينية للتملّص — <strong>LPS يغيّر مَثيَلة الهيستونات → ↑الجينات المحرّضة</strong>؛ وخلايا ما بعد العدوى تصل بسهولة أكبر إلى الجينات المحرّضة (يُعكَس جزئياً فقط) — شكلٌ من <strong>المناعة المُدرَّبة</strong> مرتبط بالأمراض الالتهابية (مثل التصلّب العصيدي). والخلايا الأكبر سناً <strong>مفرطة المَثيَلة</strong>، وتغيّرات مَثيَلة DNA قد تُنقِص قدرة السلائف التجدّدية خلال/بعد الإنتان.' },
              { en: '<strong>EVs in sepsis:</strong> associated with organ failure/mortality and exacerbate the pro-inflammatory state; studied as biomarkers and therapeutics. Specific cargo correlates with survival (e.g., a sphingolipid-metabolism protein → better fever/CRP). <strong>Mesenchymal-stem-cell EVs</strong> improved acute lung injury (preclinical) and serve as drug-delivery; in a trial EVs improved <strong>creatinine and BUN in stage 3–4 kidney disease</strong>.', ar: '<strong>الحويصلات في الإنتان:</strong> مرتبطة بفشل الأعضاء/الوفيات وتُفاقِم الحالة المحرّضة؛ وتُدرَس كمؤشّرات حيوية وعلاجات. وحمولة نوعية ترتبط بالبقاء (مثل بروتين أيض سفنغوليبيد → حمّى/CRP أفضل). و<strong>حويصلات الخلايا الجذعية الوسيطة</strong> حسّنت الأذية الرئوية الحادة (قبل سريرياً) وتُستخدَم لتوصيل الدواء؛ وفي تجربة حسّنت الحويصلات <strong>الكرياتينين وBUN في الداء الكلوي مرحلة 3–4</strong>.' },
              { en: '<strong>Microbiome / FMT:</strong> stress/illness shift the microbiome toward a <strong>pathobiome</strong>. <strong>Fecal microbiota transplant (FMT)</strong> is best known for refractory/recurrent <em>C. difficile</em>; it improved remission in inflammatory bowel disease, and in preclinical sepsis improved intestinal-barrier integrity and reduced mortality. <strong>Caution:</strong> reports of iatrogenic colitis from enteropathogenic/Shiga-toxin <em>E. coli</em> after FMT.', ar: '<strong>الميكروبيوم / FMT:</strong> الإجهاد/المرض يزيح الميكروبيوم نحو <strong>ميكروبيوم ممرض (pathobiome)</strong>. و<strong>زرع الجراثيم البرازية (FMT)</strong> أشهر استخداماته لـ<em>المطثّية العسيرة</em> المعندة/الناكسة؛ وحسّن الهوادة في داء الأمعاء الالتهابي، وفي الإنتان قبل السريري حسّن سلامة الحاجز المعوي وقلّل الوفيات. <strong>تحذير:</strong> تقارير عن التهاب قولون علاجي المنشأ من <em>الإشريكية</em> الممرضة معوياً/المنتجة لذيفان شيغا بعد FMT.' },
              { en: '<strong>Bottom line — precision medicine:</strong> given pathway complexity and individualized responses, there is growing interest in evaluating and modifying the <strong>individual response</strong>; success requires better understanding of which markers signal prolonged inflammation.', ar: '<strong>الخلاصة — الطب الدقيق:</strong> نظراً لتعقيد المسارات وتفرّد الاستجابات، يتنامى الاهتمام بتقييم وتعديل <strong>الاستجابة الفردية</strong>؛ والنجاح يتطلّب فهماً أفضل لأيّ المشعرات يُنذِر بالتهاب مطوّل.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'info', hy: '★ مراجع مختارة للتوسّع',
          html: {
            en: `<strong>Chapter-flagged key papers (for deeper reading):</strong> the chapter's selected references point to several themes worth knowing by name — <strong>Buzas (2023)</strong> on the biology of extracellular vesicles; <strong>Cross (2019)</strong> on epigenetic regulation in sepsis and endothelial dysfunction; <strong>Darden (2021)</strong> on dysregulated immunity and immunotherapy after sepsis; <strong>Gershon (2021)</strong> on the gut–microbiome–brain axis; and <strong>Margraf (2020)</strong> on the systemic inflammatory response (SIRS) after surgery. These are low-yield for direct recall but map neatly onto the EV, epigenetics, sepsis-immunotherapy, microbiome, and SIRS sections above.`,
            ar: `<strong>أوراق مفتاحية أشار إليها الفصل (لتوسّع أعمق):</strong> تشير المراجع المختارة في الفصل إلى عدّة محاور يُستحسَن معرفتها بالاسم — <strong>Buzas (2023)</strong> في بيولوجيا الحويصلات خارج الخلوية؛ و<strong>Cross (2019)</strong> في التنظيم فوق الجيني في الإنتان والخلل البطاني؛ و<strong>Darden (2021)</strong> في المناعة المضطربة والعلاج المناعي بعد الإنتان؛ و<strong>Gershon (2021)</strong> في محور الأمعاء–الميكروبيوم–الدماغ؛ و<strong>Margraf (2020)</strong> في الاستجابة الالتهابية الجهازية (SIRS) بعد الجراحة. وهي منخفضة المردود للاستذكار المباشر لكنها تنطبق تماماً على أقسام الحويصلات وعلم فوق الجينات والعلاج المناعي للإنتان والميكروبيوم وSIRS أعلاه.` }
        }
      ]
    }
  ],

  quizMeta: { title: 'بنك أسئلة — الاستجابة الالتهابية (كامل)', intro: 'أسئلة شاملة على كامل فصل 32 (Sabiston ط22). اختر الإجابة ليظهر التفسير.' },
  quiz: [
    {
      type: 'اختيار من متعدد', category: 'الآليات',
      q: 'تشترك كل الاستجابات الالتهابية في تسلسل من أربع خطوات. ما الترتيب الصحيح؟',
      options: [
        'تجنيد الخلايا → إطلاق المشعرات → تفعيل المسارات → التعرّف بالمستقبلات',
        'التعرّف بمستقبلات الأنماط → تفعيل المسارات الالتهابية → إطلاق المشعرات → تجنيد الخلايا',
        'تفعيل المسارات → التعرّف → تجنيد الخلايا → إطلاق المشعرات',
        'إطلاق المشعرات → التعرّف → تجنيد الخلايا → تفعيل المسارات'
      ],
      correct: 1,
      exp: 'الخطوات: (1) مستقبلات الأنماط (PRRs) تتعرّف على المنبّه، (2) تُفعَّل المسارات الالتهابية، (3) تُطلَق المشعرات (سيتوكينات/بروتينات)، (4) تُجنَّد الخلايا الالتهابية.'
    },
    {
      type: 'اختيار من متعدد', category: 'الفطرية والمستقبلات',
      q: 'أيٌّ مما يلي مثال على DAMP (نمط مرتبط بالأذية / منبّه خطر) وليس PAMP؟',
      options: ['الذيفان الداخلي LPS', 'بروتين HMGB1', 'بروتين شحمي جرثومي يُتعرَّف عليه بـTLR2', 'RNA فيروسي مفرد السلسلة'],
      correct: 1,
      exp: 'HMGB1 (وبروتين الصدمة الحرارية 70) منبّهات خطر داخلية المنشأ (DAMPs) تُحرّض التهاباً عقيماً. أما LPS والبروتينات الشحمية الجرثومية وRNA الفيروسي فهي PAMPs.'
    },
    {
      type: 'اختيار من متعدد', category: 'الفطرية والمستقبلات',
      q: 'بعد تهيئة جسيم NLRP3 الالتهابي، أيّ أنزيم يشطر ويُطلق IL-1β وIL-18؟',
      options: ['Caspase-3', 'Caspase-1', 'COX-2', 'iNOS'],
      correct: 1,
      exp: 'يفعّل جسيم NLRP3 (بالتعقّد مع ASC) البروتيازَ caspase-1، الذي يشطر ويُطلق السيتوكينين المحرّضين IL-1β وIL-18 من البلاعم إضافةً إلى HMGB1.'
    },
    {
      type: 'اختيار من متعدد', category: 'الفطرية والمستقبلات',
      q: 'أي مستقبل Toll (TLR) هو الرئيسي في التعرّف على الذيفان الداخلي الجرثومي (LPS)، وكذلك على HMGB1 وفي الالتهاب العقيم للإقفار–إعادة التروية؟',
      options: ['TLR3', 'TLR4', 'TLR7', 'TLR9'],
      correct: 1,
      exp: 'TLR4 يتعرّف على LPS، وعلى DAMPs مثل HMGB1 وبروتين الصدمة الحرارية 70، ويتوسّط الالتهاب العقيم في الإقفار–إعادة التروية. وTLR3 لـRNA مزدوج السلسلة، وTLR7/8 لمفرد السلسلة الفيروسي.'
    },
    {
      type: 'اختيار من متعدد', category: 'السيتوكينات',
      q: 'بخصوص توقيت السيتوكينات بعد الأذية، أيّ العبارات صحيحة؟',
      options: [
        'IL-6 فائق الحدّة (1–2 سا) وTNF-α تحت حادّ (1–4 سا)',
        'TNF-α وIL-1β فائقا الحدّة (1–2 سا)، وIL-6 وIL-8 تحت حادّين (1–4 سا) بمستوى أكثر استدامةً',
        'كل السيتوكينات تظهر بعد 24 ساعة',
        'IL-1β هو الأبطأ ظهوراً'
      ],
      correct: 1,
      exp: 'TNF-α وIL-1β فائقا الحدّة (آثار خلال 1–2 ساعة)، وIL-6 وIL-8 تحت حادّين (1–4 ساعات) بمستوى بلازمي أكثر استدامةً. وبسبب عمر النصف القصير، ليس TNF-α/IL-1β منبئاً موثوقاً بالشدّة.'
    },
    {
      type: 'اختيار من متعدد', category: 'السيتوكينات',
      q: 'أيّ سيتوكين يُعدّ «ثانوياً» (يُحرَّض بـTNF-α وIL-1 والذيفان الداخلي)، ويقود استجابة الطور الحاد، وهو منبئ دقيق بالمآل في الإنتان عند ارتفاعه المستمر؟',
      options: ['TNF-α', 'IL-1β', 'IL-6', 'IL-8'],
      correct: 2,
      exp: 'IL-6 سيتوكين ثانوي يقود استجابة الطور الحاد (حمّى، كثرة كريات بيض، مفاعلات الطور الحاد)، وارتفاعه المستمر في الإنتان وخلل الأعضاء = إنذار سيّئ. وله آثار مضادة أيضاً (يحفّز IL-10، TGF-β، PGE2).'
    },
    {
      type: 'اختيار من متعدد', category: 'السيتوكينات',
      q: 'أيّ مجموعة سيتوكينات تُعدّ أساساً مضادّة للالتهاب؟',
      options: ['TNF-α، IL-1، IL-8', 'IL-4، IL-10، TGF-β', 'IL-6، IFN-γ، IL-12', 'IL-1β، IL-18، MIP-1'],
      correct: 1,
      exp: 'IL-4 وIL-10 وTGF-β مضادّة للالتهاب. IL-10 يخفّض TNF-α/IL-1/IL-6/IFN-γ؛ وIL-4 يعزّز Th2 ويثبّط Th1؛ وTGF-β يعزّز الخلايا التنظيمية T ويكبت HMGB1/IL-1/TNF-α.'
    },
    {
      type: 'اختيار من متعدد', category: 'البروتينات والأنزيمات',
      q: 'تصعيد سينثاز أكسيد النتريك المُحرَّض (iNOS) يساهم في أيّ ظاهرة في الالتهاب غير المنضبط مثل الصدمة الإنتانية؟',
      options: [
        'تضيّق وعائي شديد',
        'توسّع وعائي مفرط من إنتاج كمية كبيرة من NO',
        'فرط تخثّر بحت دون تأثير وعائي',
        'نقص حرارة'
      ],
      correct: 1,
      exp: 'تصعيد iNOS يولّد كمية كبيرة من NO → توسّع وعائي مفرط يُسهم في هبوط الضغط في الصدمة الإنتانية. والبطانة تصنع NO استجابةً لنقص الأكسجة والأذية والذيفان الداخلي.'
    },
    {
      type: 'اختيار من متعدد', category: 'الخلايا الفطرية',
      q: 'بخصوص العدلة (neutrophil)، أيّ العبارات صحيحة؟',
      options: [
        'تُصنَع تحت M-CSF وتسيطر في الالتهاب المزمن',
        'تحتوي ثلاثة أنواع حبيبات، وتُطلق الشبكة/الشِّراك العدلية خارج الخلوية (NET)، وتُصنَع تحت G-CSF (بتنظيم IL-17 وIL-23)',
        'لا دور لها إلا البلعمة وتموت فوراً دون وظائف أخرى',
        'لا تعبر جدار الوعاء أبداً'
      ],
      correct: 1,
      exp: 'العدلة أول المستجيبين، تُصنَع تحت G-CSF (وينظّمها IL-17 من T وIL-23 من البلاعم)، تحوي ثلاث حبيبات (لازوردية/نوعية/جيلاتيناز)، وتُطلق الشبكة/الشِّراك العدلية خارج الخلوية (NET). ولها أدوار في إعادة التشكّل وتولّد الأوعية (VEGF).'
    },
    {
      type: 'اختيار من متعدد', category: 'الخلايا الفطرية',
      q: 'أيّ نمط استقطاب للبلاعم يكون محرّضاً للالتهاب ويرتبط ارتفاع سيتوكيناته بالوفيات في نماذج الإنتان، مقابل النمط المسؤول عن إعادة التشكّل والتئام الجرح (IL-10)؟',
      options: ['M2 محرّض / M1 إصلاحي', 'M1 محرّض / M2 إصلاحي', 'كلاهما M1', 'كلاهما M2'],
      correct: 1,
      exp: 'M1 محرّض (سيتوكينات + مواد بروتيازية، يسود في العدوى، وارتفاع سيتوكيناته يرتبط بالوفيات في الإنتان)؛ وM2 إصلاحي (إعادة تشكّل والتئام، يعبّر IL-10). وخلايا كوبفر والدبق الصغير بلاعمُ نسيجية.'
    },
    {
      type: 'اختيار من متعدد', category: 'الخلايا التغصّنية',
      q: 'البروتينات خارج الخلوية تُعرَض عبر MHC صنف II لتفعيل CD4+، والبروتينات داخل الخلوية (الهيولية) تُعرَض عبر:',
      options: ['MHC صنف II لتفعيل CD4+', 'MHC صنف I لتفعيل CD8+ السامّة', 'لا تُعرَض إطلاقاً', 'مستقبل الخلية B'],
      correct: 1,
      exp: 'البروتينات داخل الخلوية تُعالَج في البروتيازوم الهيولي وتُعرَض عبر MHC صنف I لتفعيل الخلايا T السامّة CD8+. وصنف I على كل الخلايا منواة، وصنف II محصور في APCs. وبعض التغصّنية تستخدم العرض التصالبي.'
    },
    {
      type: 'اختيار من متعدد', category: 'اللمفاويات',
      q: 'إضافةً إلى عرض معقّد المستضدّ–MHC، أيّ جزيئين يوفّران التحفيز المساعد الأبرز اللازم لتفعيل الخلية T الكامل؟',
      options: [
        'CD80/CD86 على الخلية التغصّنية المرتبطان بـCD28 على الخلية T',
        'TLR4 وLPS',
        'IL-10 وTGF-β',
        'الفيبرونكتين وPDGF'
      ],
      correct: 0,
      exp: 'عرض المستضدّ–MHC وحده غير كافٍ. التحفيز المساعد الأبرز: CD80/CD86 (على الخلية التغصّنية المفعّلة) ↔ CD28 (على الخلية T)، ما يخفض عتبة التفعيل ويدفع إنتاج IL-2. والسيتوكينات الفطرية أيضاً ضرورية.'
    },
    {
      type: 'اختيار من متعدد', category: 'اللمفاويات',
      q: 'أيّ زوج (نمط خلية T ↔ سيتوكيناتها المميّزة) صحيح؟',
      options: [
        'Th1 ↔ IL-4/IL-5/IL-13',
        'Th2 ↔ IFN-γ فقط',
        'Th17 ↔ IL-17، والخلايا التنظيمية ↔ IL-10/TGF-β',
        'CD8+ السامّة ↔ IL-10'
      ],
      correct: 2,
      exp: 'Th17 → IL-17 (ضد خارج الخلوية والفطور، ومتورّطة في المناعة الذاتية)؛ والتنظيمية → IL-10/TGF-β (تحمّل وذاكرة). أما Th1 → IFN-γ، وTh2 → IL-4/IL-5/IL-13، وCD8+ السامّة → IFN-γ.'
    },
    {
      type: 'صح/خطأ', category: 'اللمفاويات',
      q: 'الخلايا القاتلة الطبيعية (NK) تطوّر ذاكرة مناعية طويلة الأمد ومناعة واقية مثل الخلايا T وB.',
      options: ['صح', 'خطأ'],
      correct: 1,
      exp: 'خطأ. الخلايا NK خلايا لمفية فطرية بلا مستقبلات نوعية للمستضدّ، تعمل باستقلال عن المستضدّ بلا ذاكرة مناعية أو مناعة واقية طويلة الأمد، وتمثّل 8–20% من اللمفاويات الدائرة.'
    },
    {
      type: 'اختيار من متعدد', category: 'الإجهاد والعصبي',
      q: 'في المسار الكوليني المضاد للالتهاب، أيّ مستقبل يتوسّط تثبيط إنتاج السيتوكينات المحرّضة (عبر ↓NF-κB و↓TLR4) عند تفعيل المبهم؟',
      options: [
        'مستقبل β2 الأدريني',
        'مستقبل α7 النيكوتيني للأستيل كولين (α7nAChR)',
        'مستقبل القشرانيات السكرية',
        'مستقبل IL-6'
      ],
      correct: 1,
      exp: 'المبهم يُطلق ACh، ومستقبل α7nAChR (على الخلايا المناعية والبطانة) عند تفعيله يثبّط إنتاج السيتوكينات المحرّضة، ويخفّض TLR4، ويكبت انتقال NF-κB للنواة. وقطع المبهم في تسمّم الذيفان يرفع TNF-α ويُعجّل الصدمة.'
    },
    {
      type: 'صح/خطأ', category: 'الإجهاد والعصبي',
      q: 'محور HPA يُطلق القشرانيات السكرية (كورتيزول) استجابةً لإشارات مثل TNF-α، وهي مضادة للالتهاب حادّاً لكنها قد تنقلب إلى حالة محرّضة مع التعرّض المزمن.',
      options: ['صح', 'خطأ'],
      correct: 0,
      exp: 'صح. الكورتيزول يكبت IL-1 وTNF حادّاً (عبر ↓NF-κB وAP-1) لكنه يؤخّر التئام الجرح؛ ومع التعرّض المزمن ينقص حساسية المستقبل وقد تنقلب الاستجابة إلى حالة محرّضة للالتهاب.'
    },
    {
      type: 'اختيار من متعدد', category: 'الجهازية',
      q: 'مريض حرارته 38.9°م، نبضه 104، تنفّسه 24، وكرياته البيض 14,500، دون بؤرة عدوى مُثبتة. ما التصنيف الأدقّ؟',
      options: [
        'إنتان (sepsis)',
        'SIRS (يستوفي ≥2 من المعايير، والعقامة ضمنية)',
        'CARS',
        'PICS'
      ],
      correct: 1,
      exp: 'يستوفي ≥2 من معايير SIRS الأربعة (حرارة>38، نبض>90، تنفّس>20، كريات بيض>12,000) دون عدوى مُثبتة → SIRS. ولو وُجدت إهانة عدوائية مسبّبة لهذه الاضطرابات لاستوفى معايير الإنتان.'
    },
    {
      type: 'اختيار من متعدد', category: 'الجهازية',
      q: 'متلازمة الالتهاب المستمر والكبت المناعي والتقويض (PICS) آليتها الأكثر دعماً هي:',
      options: [
        'فرط إنتاج الأضداد',
        'تكوين نقوي طارئ مستمر مع توسّع الخلايا الكابتة المشتقّة نقوياً (MDSCs)',
        'فرط نشاط الخلايا التنظيمية T فقط',
        'نقص الكاتيكولامينات'
      ],
      correct: 1,
      exp: 'PICS (لدى مجموعة من مرضى CCI) آليتها الأكثر دعماً = تكوين نقوي طارئ مستمر يوسّع MDSCs (تكبت المناعة عبر أرجيناز/NO-synthase، ↑IL-10، توسّع Treg)، مُحوِّلاً النقي عن الكريات الحمر واللمفاويات.'
    },
    {
      type: 'صح/خطأ', category: 'التدخّلات',
      q: 'بروتين C المفعّل (activated protein C) أثبت خفض الوفيات في الإنتان دون مخاطر تُذكَر.',
      options: ['صح', 'خطأ'],
      correct: 1,
      exp: 'خطأ. رغم البيانات الواعدة قبل سريرياً، بروتين C المفعّل في الإنتان لم يُحسِّن الوفيات وزاد خطر النزف — مثال على تعقيد التوازن الالتهابي وصعوبة العلاج المناعي للإنتان.'
    },
    {
      type: 'اختيار من متعدد', category: 'التدخّلات',
      q: 'زرع الجراثيم البرازية (FMT) أشهر ما يُستخدَم بنجاح لعلاج:',
      options: [
        'عدوى المطثّية العسيرة (C. difficile) المعندة/الناكسة',
        'الصدمة الإنتانية الحادة كخط أول',
        'متلازمة الضائقة التنفّسية ARDS',
        'فرط ضغط الدم الأساسي'
      ],
      correct: 0,
      exp: 'FMT أشهر استخداماته لعلاج عدوى C. difficile المعندة/الناكسة؛ ويُدرَس في داء الأمعاء الالتهابي والإنتان (قبل سريرياً حسّن الحاجز المعوي وقلّل الوفيات). تحذير: تقارير التهاب قولون علاجي المنشأ من E. coli ممرضة معوياً بعد FMT.'
    },
    {
      type: 'اختيار من متعدد', category: 'الجهازية',
      q: 'مريض بقي في ICU 16 يوماً بخلل عضوي نهائي مستمر مع التهاب وكبت مناعي متزامنين. هذا يستوفي تعريف:',
      options: [
        'SIRS فقط',
        'المرض الحرج المزمن (CCI)',
        'الالتهاب الحاد الموضعي',
        'الشيخوخة المناعية'
      ],
      correct: 1,
      exp: 'الإقامة في ICU >10–14 يوماً مع خلل عضوي نهائي مستمر = CCI، مع التهاب وكبت مناعي مستمرّين معاً. ونحو 10% فقط من مرضى CCI أحياء دون اعتماد وظيفي بعد سنة، وقد يتقدّمون إلى PICS.'
    },
    {
      type: 'اختيار من متعدد', category: 'المسارات',
      q: 'إضافةً إلى NF-κB وMAPK، أيّ مسار إشاري ثالث تستخدمه أساساً مستقبلات السيتوكينات والإنترفيرونات، ويُفعَّل أيضاً (كـJAK2–STAT3) في البلاعم عبر المسار الكوليني المضاد للالتهاب؟',
      options: [
        'مسار JAK–STAT',
        'مسار PI3K–Akt حصراً',
        'شلّال المتمّمة',
        'مسار التخثّر الخارجي'
      ],
      correct: 0,
      exp: 'مسار JAK–STAT (كيناز يانوس → ناقل الإشارة ومفعّل النسخ) هو الطريق الثالث الكبير إلى جانب NF-κB وMAPK، ومسيطر لمستقبلات السيتوكينات/الإنترفيرونات. وفي المسار الكوليني، تفعيل α7nAChR يُشغّل سلسلة JAK2–STAT3 في البلاعم لكبت إنتاج السيتوكينات.'
    },
    {
      type: 'اختيار من متعدد', category: 'اللمفاويات',
      q: 'ضمن عائلة B7، أيّ زوج (رابط على APC ↔ مستقبل على الخلية T) يُنتِج كبحاً (مكبحاً) لا تفعيلاً؟',
      options: [
        'CD80/CD86 ↔ CD28',
        'ICOS-L ↔ ICOS',
        'PD-L1 ↔ PD-1',
        'CD80/CD86 ↔ CD28 وICOS-L ↔ ICOS معاً'
      ],
      correct: 2,
      exp: 'PD-L1/PD-L2 ↔ PD-1 يكبت الخلايا T (أساساً المنفّذة)، ويتصعّد في الإنتان مسبّباً استنفاد T. أما CD80/CD86 ↔ CD28 وICOS-L ↔ ICOS فمحفّزان (والأخير يولّد خلايا Tfh). وCD80/CD86 ↔ CTLA-4 كابح أيضاً (ألفة أعلى من CD28).'
    },
    {
      type: 'صح/خطأ', category: 'الالتهاب المزمن',
      q: 'في المحور العصبي–المكوّن للدم، يرتبط تفعيل اللوزة الدماغية المزمن بتكوّن الدم النسيلي (clonal hematopoiesis) وتكوين كريات بيض مُحرَّض بالإجهاد يسهم في تكوّن اللويحة العصيدية.',
      options: ['صح', 'خطأ'],
      correct: 0,
      exp: 'صح. تفعيل اللوزة المزمن مرتبط بتكوّن الدم النسيلي (عبر تعصيب ودّي مباشر للنقي ودور المستقبلات β3)، وتكوين الكريات (النقوية) المُحرَّض بالإجهاد المرتبط بتكوّن الدم النسيلي مرتبط مباشرةً بتكوّن اللويحة العصيدية → ↑خطر مرض القلب الوعائي وأحداثه الضائرة (MACE).'
    },
    {
      type: 'اختيار من متعدد', category: 'السيتوكينات',
      q: 'بخصوص TGF-β، أيّ العبارات صحيحة؟',
      options: [
        'له صورة واحدة فقط ويُعدّ سيتوكيناً محرّضاً للالتهاب',
        'له ثلاث صور (β1: عظم/غضروف/جلد؛ β2: عصبونات/دبق نجمي؛ β3: حنك/رئة)، ينظّم التحوّل الظهاري–الوسيطي ويُصعِّد VEGF',
        'يثبّط الخلايا التنظيمية T ويرفع IL-2',
        'يُصعِّد HMGB1 وIL-1 وTNF-α'
      ],
      correct: 1,
      exp: 'TGF-β مضاد للالتهاب، له ثلاث صور متراكبة الوظائف (β1 عظم/غضروف/جلد، β2 عصبونات/دبق نجمي، β3 حنك/رئة)، ينظّم التحوّل الظهاري–الوسيطي (EMT)، ويُصعِّد VEGF (تولّد أوعية). ويثبّط وظائف T (إفراز IL-2، التكاثر)، ويعزّز الخلايا التنظيمية T، ويكبت HMGB1/IL-1/TNF-α بينما يرفع مستقبل TNF الذائب ومضادّ مستقبل IL-1.'
    },
    {
      type: 'اختيار من متعدد', category: 'الجراثيم والحويصلات',
      q: 'تُصنَّف الحويصلات خارج الخلوية (EVs) بحسب الحجم. أيّ تطابق صحيح؟',
      options: [
        'الإكسوزومات 1–5 ميكرومتر، والأجسام الاستماتية 30–100 نانومتر',
        'الإكسوزومات 30–100 نانومتر، والحويصلات المجهرية 50–1000 نانومتر، والأجسام الاستماتية 1–5 ميكرومتر',
        'كلها بالحجم نفسه تقريباً (~10 نانومتر)',
        'الحويصلات المجهرية أكبر من الأجسام الاستماتية'
      ],
      correct: 1,
      exp: 'بحسب الحجم: الأجسام الاستماتية 1–5 ميكرومتر (تنشأ في الموت المبرمج)، الحويصلات المجهرية 50–1000 نانومتر (تبرعم مباشر من الغشاء البلازمي)، والإكسوزومات 30–100 نانومتر (من اندماج الحويصلات المتعدّدة مع الغشاء، كأسية بالمجهر الإلكتروني). وتحمل حمولة (بروتينات، RNAs) وجزيئات منظّمة للمناعة (CTLA-4، PD-L1، CD39/CD73).'
    },
    {
      type: 'صح/خطأ', category: 'الالتهاب المزمن',
      q: 'يُصنَّف الإجهاد بحسب إطاره الزمني وشدّته ومدّته؛ والرضّ والجراحة مُجهِدات حادّة ذات مسار سريري متوقَّع، ولا تنحرف الاستجابة إلا حين يتحوّل الإجهاد إلى مزمن.',
      options: ['صح', 'خطأ'],
      correct: 0,
      exp: 'صح. يُصنَّف الإجهاد بإطاره الزمني وشدّته ومدّته. والرضّ/الجراحة مُجهِدات حادّة كلاسيكية بمسار متوقَّع يتبعه معظم المرضى؛ والتحوّل من الحادّ إلى المزمن يغيّر المسار. واستجابات الأفراد للمُجهِد نفسه شديدة التباين، والجراحة والإقامة في ICU بذاتها مُجهِدات كبيرة تؤثّر على التعافي.'
    }
  ]
};
