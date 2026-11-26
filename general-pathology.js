/* ============================================================
   المبادئ العامة لعلم الأمراض الجراحي — General Surgical Pathology
   المجال: التشريح/الفيزيولوجيا/الجنين/الباثولوجيا (الوزن 25%) — الجزء: الباثولوجيا العامة
   المصدر: أساسيات علم الأمراض المعيارية المتوافقة مع Sabiston Textbook of Surgery, 22e
   والمراجع المعيارية (Robbins) — مادة مُعاد صياغتها بالكامل وبتنظيمي الخاص للأغراض التعليمية
   تغطية شاملة عميقة: تعريف + آلية + أهمية سريرية/جراحية + لآلئ البورد + الأرقام والتصنيفات
   ============================================================ */
window.LECTURE_DATA = {
  meta: {
    pageTitle: 'الباثولوجيا العامة — تغطية شاملة — البورد الجراحي',
    brand: 'M Y · E X A M S',
    title: 'المبادئ العامة لعلم الأمراض الجراحي',
    subtitle: 'General Surgical Pathology · تغطية عميقة شاملة (الوزن 25%)',
    metaItems: [
      { icon: '🔬', text: 'الوزن: 25% (باثولوجيا)' },
      { icon: '🧬', text: 'كل المواضيع والحقائق' },
      { icon: '🌐', text: 'إنكليزي ↔ عربي' }
    ],
    footer: {
      brand: 'M Y · E X A M S',
      line1: 'منصة تحضير البورد الجراحي',
      line2: 'الباثولوجيا العامة — حقائق معيارية متوافقة مع Sabiston 22e والمراجع الأساسية (Robbins) — مُعاد صياغتها تعليمياً'
    }
  },

  tabs: [
    { id: 'adaptation',    icon: '🔧', label: { en: 'Cellular Adaptation', ar: 'التكيّفات الخلوية' } },
    { id: 'injury',        icon: '💥', label: { en: 'Cell Injury Mechanisms', ar: 'آليات أذية الخلية' } },
    { id: 'death',         icon: '☠️', label: { en: 'Cell Death Pathways',  ar: 'مسارات موت الخلية' } },
    { id: 'necrosis',      icon: '🪦', label: { en: 'Necrosis & Accumulations', ar: 'النخر والتراكمات' } },
    { id: 'inflammation',  icon: '🔥', label: { en: 'Acute Inflammation',   ar: 'الالتهاب الحاد' } },
    { id: 'chronic',       icon: '🧱', label: { en: 'Chronic & Granuloma',  ar: 'المزمن والحُبيبي' } },
    { id: 'repair',        icon: '🩹', label: { en: 'Repair & Healing',     ar: 'الإصلاح والالتئام' } },
    { id: 'neoplasia',     icon: '🧫', label: { en: 'Neoplasia & Nomenclature', ar: 'الأورام والتسمية' } },
    { id: 'carcinogenesis',icon: '🧬', label: { en: 'Carcinogenesis',       ar: 'التسرطن' } },
    { id: 'invasion',      icon: '🧭', label: { en: 'Invasion & Metastasis', ar: 'الغزو والنقائل' } },
    { id: 'staging',       icon: '📊', label: { en: 'Grading · Staging · Markers', ar: 'التدرّج والمرحلة والواسمات' } },
    { id: 'paraneoplastic',icon: '🎭', label: { en: 'Paraneoplastic & Immunology', ar: 'المتلازمات نظيرة الورمية والمناعة' } },
    { id: 'quiz',          icon: '📝', label: { en: 'Question Bank',         ar: 'بنك الأسئلة' } }
  ],

  sections: [
    /* ===================== 1) التكيّفات الخلوية ===================== */
    {
      id: 'adaptation',
      title: { en: 'Cellular Adaptations', ar: 'التكيّفات الخلوية' },
      intro: {
        en: 'Cells live within a narrow steady state (homeostasis). When physiologic or pathologic stress is applied, they respond first with reversible adaptations in size, number, or phenotype. Adaptation buys time; once the stress overwhelms adaptive capacity, cell injury — and ultimately cell death — follows.',
        ar: 'تعيش الخلية ضمن توازن داخلي ضيّق (homeostasis). وعند تطبيق شدّة فيزيولوجية أو مرضية، تستجيب أولاً بتكيّفات قابلة للعكس في الحجم أو العدد أو النمط الظاهري. والتكيّف يكسب وقتاً؛ وحين تطغى الشدّة على قدرة التكيّف تحدث أذية الخلية ثم موتها.'
      },
      blocks: [
        {
          type: 'table', hy: '★ التكيّفات الخمسة — أساسي',
          caption: { en: 'The five cellular adaptations — definition, mechanism, example', ar: 'التكيّفات الخلوية الخمسة — التعريف والآلية والمثال' },
          headers: [
            { en: 'Adaptation', ar: 'التكيّف' },
            { en: 'Change & mechanism', ar: 'التغيّر والآلية' },
            { en: 'Surgical / clinical example', ar: 'مثال سريري/جراحي' }
          ],
          rows: [
            [ { en: 'Atrophy', ar: 'ضمور' }, { en: '↓ cell size & number; ↑ autophagy + ubiquitin-proteasome protein degradation, fewer organelles', ar: 'نقص حجم وعدد الخلايا؛ ↑التهام ذاتي + تحلّل البروتين بنظام يوبيكويتين-بروتيازوم، عضيّات أقل' }, { en: 'Disuse (immobilized limb), denervation, ischemia, loss of hormonal/trophic signal, pressure, aging', ar: 'عدم الاستعمال (طرف مثبّت)، فقد التعصيب، إقفار، فقد إشارة هرمونية/مغذّية، ضغط، شيخوخة' } ],
            [ { en: 'Hypertrophy', ar: 'ضخامة' }, { en: '↑ cell size (more structural proteins/organelles); the ONLY growth option for permanent cells', ar: 'زيادة حجم الخلية (مزيد من البروتينات البنيوية/العضيّات)؛ خيار النمو الوحيد للخلايا الدائمة' }, { en: 'LV in hypertension/aortic stenosis; uterus in pregnancy; skeletal muscle with exercise', ar: 'البطين الأيسر في فرط الضغط/تضيّق الأبهر؛ الرحم في الحمل؛ العضل الهيكلي مع التمرين' } ],
            [ { en: 'Hyperplasia', ar: 'فرط تنسّج' }, { en: '↑ cell number; only in labile/stable (dividing) cells — never permanent cells', ar: 'زيادة عدد الخلايا؛ في الخلايا اللابيلة/المستقرّة (المنقسمة) فقط — لا الدائمة أبداً' }, { en: 'Endometrium (estrogen), BPH, liver after partial hepatectomy, callus of skin', ar: 'بطانة الرحم (الإستروجين)، ضخامة البروستات السليمة، الكبد بعد استئصال جزئي، ثفن الجلد' } ],
            [ { en: 'Metaplasia', ar: 'حؤول' }, { en: 'Reversible replacement of one differentiated cell type by another, via reprogramming of stem/reserve cells', ar: 'استبدال عكوس لنوع خلوي متمايز بآخر، عبر إعادة برمجة الخلايا الجذعية/الاحتياطية' }, { en: 'Barrett (squamous→columnar), bronchi in smokers (columnar→squamous), Sjögren', ar: 'باريت (شائك→عمودي)، القصبات عند المدخّنين (عمودي→شائك)، شوغرن' } ],
            [ { en: 'Dysplasia', ar: 'خلل تنسّج' }, { en: 'Disordered growth: loss of uniformity & architecture, nuclear atypia; pre-malignant but still reversible if mild', ar: 'نمو مضطرب: فقد الانتظام والبنية، شذوذ نووي؛ سابق للخباثة لكن عكوس إن كان خفيفاً' }, { en: 'Cervical CIN, colonic adenoma, actinic keratosis, Barrett dysplasia', ar: 'عنق الرحم CIN، الورم الغدّي القولوني، التقران الشمسي، خلل تنسّج باريت' } ]
          ]
        },
        {
          type: 'card', hy: '★ الضمور والضخامة بعمق',
          title: { en: 'Atrophy & hypertrophy — deeper', ar: 'الضمور والضخامة — بعمق' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Atrophy</strong> is not cell death — cells shrink to a smaller viable size by balancing reduced protein synthesis against increased degradation (autophagy generates autophagic vacuoles; residual lipofuscin = "brown atrophy" of heart/liver).', ar: '<strong>الضمور</strong> ليس موتاً خلوياً — تتقلّص الخلية لحجم أصغر قابل للحياة بموازنة تناقص اصطناع البروتين مع زيادة تحلّله (الالتهام الذاتي يولّد فجوات التهامية؛ والليبوفوسين المتبقّي = «الضمور البنّي» للقلب/الكبد).' },
              { en: '<strong>Pathologic hypertrophy</strong> of the heart eventually fails: the enlarged myocyte outgrows its blood supply and re-expresses fetal genes (e.g., ANP, β-myosin) → maladaptive remodeling, fibrosis, heart failure. So hypertrophy is adaptive early, harmful late.', ar: '<strong>الضخامة المرضية</strong> للقلب تفشل لاحقاً: الخلية المتضخّمة تتجاوز إمدادها الدموي وتعيد التعبير عن جينات جنينية (مثل ANP، β-myosin) → إعادة تشكّل سيّئة التكيّف، تليّف، قصور قلب. فالضخامة متكيّفة باكراً، ضارّة متأخّراً.' },
              { en: 'Hypertrophy and hyperplasia often coexist when cells can divide (e.g., the gravid uterus undergoes both); in permanent cells (heart, skeletal muscle, neurons) growth = hypertrophy only.', ar: 'الضخامة وفرط التنسّج يتزامنان غالباً حين تقدر الخلايا على الانقسام (مثل الرحم الحامل يخضع لكليهما)؛ وفي الخلايا الدائمة (القلب، العضل الهيكلي، العصبونات) النمو = ضخامة فقط.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'danger', hy: '★★ تسلسل التسرطن',
          html: {
            en: '<strong>Key sequence (memorize):</strong> normal → hyperplasia/metaplasia → dysplasia → carcinoma in situ (full-thickness atypia, basement membrane intact) → invasive carcinoma. Metaplasia and mild–moderate dysplasia are reversible if the stimulus is removed; <u>invasion THROUGH the basement membrane is the irreversible, defining malignant step</u> and the point that confers metastatic potential.',
            ar: '<strong>التسلسل المفتاحي (احفظه):</strong> طبيعي → فرط تنسّج/حؤول → خلل تنسّج → سرطانة لابدة in situ (شذوذ بكامل الثخانة، الغشاء القاعدي سليم) → سرطانة غازية. الحؤول وخلل التنسّج الخفيف–المتوسّط عكوسان إن أُزيل المحرّض؛ <u>والغزو عبر الغشاء القاعدي هو الخطوة الخبيثة المُعرِّفة غير العكوسة</u> والنقطة التي تمنح القدرة على الانتقال.'
          }
        },
        {
          type: 'info-box', variant: 'warning',
          html: {
            en: '<strong>Board traps:</strong> (1) Metaplasia itself is benign/protective but the new epithelium is less specialized (e.g., ciliated bronchial cells lost → impaired clearance) and is fertile ground for dysplasia. (2) Hyperplasia ≠ neoplasia: hyperplasia is controlled and reverses when the stimulus stops; neoplasia is autonomous. (3) Pathologic atrophy of an organ (e.g., testicular atrophy) can mimic shrinkage from injury — context matters.',
            ar: '<strong>مزالق البورد:</strong> (1) الحؤول بحدّ ذاته سليم/واقٍ لكن الظهارة الجديدة أقل تخصّصاً (مثل فقد الخلايا القصبية المهدّبة → ضعف التصفية) وأرض خصبة لخلل التنسّج. (2) فرط التنسّج ≠ ورم: فرط التنسّج مضبوط ويتراجع بتوقّف المحرّض؛ والورم مستقلّ. (3) الضمور المرضي لعضو (مثل ضمور الخصية) قد يحاكي التقلّص بالأذية — والسياق مهمّ.'
          }
        }
      ]
    },

    /* ===================== 2) آليات أذية الخلية ===================== */
    {
      id: 'injury',
      title: { en: 'Mechanisms of Cell Injury', ar: 'آليات أذية الخلية' },
      intro: {
        en: 'Injury is reversible up to a "point of no return," after which the cell dies. In surgery the single most common cause is hypoxia/ischemia (clamping, shock, thrombosis). Understanding the biochemical mechanisms explains every morphologic finding and guides protection strategies.',
        ar: 'الأذية عكوسة حتى «نقطة اللاعودة» التي تموت الخلية بعدها. والسبب الأشيع في الجراحة هو نقص الأكسجة/الإقفار (التكليب، الصدمة، الخثار). وفهم الآليات الكيميائية الحيوية يفسّر كل موجودة شكلية ويوجّه استراتيجيات الحماية.'
      },
      blocks: [
        {
          type: 'table', hy: '★ أسباب الأذية الخلوية',
          caption: { en: 'Causes of cell injury', ar: 'أسباب أذية الخلية' },
          headers: [ { en: 'Category', ar: 'الفئة' }, { en: 'Examples', ar: 'أمثلة' } ],
          rows: [
            [ { en: 'Hypoxia / ischemia (most common)', ar: 'نقص أكسجة/إقفار (الأشيع)' }, { en: 'Ischemia (↓flow, worst — removes O₂ AND substrate), anemia, CO poisoning, ↓ cardiac output', ar: 'إقفار (↓جريان، الأسوأ — يزيل O₂ والركيزة معاً)، فقر دم، تسمم CO، ↓نتاج قلبي' } ],
            [ { en: 'Physical agents', ar: 'عوامل فيزيائية' }, { en: 'Trauma, temperature extremes, radiation, electric shock, pressure changes', ar: 'رضّ، حرارة قصوى، إشعاع، صدمة كهربائية، تغيّرات ضغط' } ],
            [ { en: 'Chemicals / drugs', ar: 'كيماويات/أدوية' }, { en: 'Poisons, alcohol, acetaminophen, heavy metals, even high O₂ or glucose/salt imbalance', ar: 'سموم، كحول، باراسيتامول، معادن ثقيلة، حتى O₂ المرتفع أو خلل سكر/ملح' } ],
            [ { en: 'Infectious agents', ar: 'عوامل خمجية' }, { en: 'Viruses, bacteria, fungi, parasites', ar: 'فيروسات، جراثيم، فطور، طفيليات' } ],
            [ { en: 'Immunologic', ar: 'مناعية' }, { en: 'Hypersensitivity, autoimmunity', ar: 'فرط حساسية، مناعة ذاتية' } ],
            [ { en: 'Genetic', ar: 'وراثية' }, { en: 'Enzyme defects, sickle hemoglobin, storage diseases', ar: 'عيوب إنزيمية، خضاب منجلي، أمراض اختزان' } ],
            [ { en: 'Nutritional imbalance', ar: 'خلل تغذية' }, { en: 'Deficiency (protein-calorie, vitamins) or excess (obesity, lipids)', ar: 'عوز (بروتيني-سعري، فيتامينات) أو إفراط (بدانة، دهون)' } ]
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ الآليات الكيميائية الحيوية الأربع',
          title: { en: 'Four biochemical mechanisms', ar: 'الآليات الكيميائية الحيوية الأربع' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>① ATP depletion</strong> — the central event of ischemia. Without ATP: the Na⁺/K⁺-ATPase fails → Na⁺ and water enter → <strong>cellular swelling</strong> (earliest reversible change); the Ca²⁺ pump fails → cytosolic Ca²⁺ rises; anaerobic glycolysis raises lactate → ↓pH → chromatin clumping and detachment of ribosomes (↓protein synthesis, fatty change).', ar: '<strong>① نفاد ATP</strong> — الحدث المركزي للإقفار. بدون ATP: تفشل مضخة Na⁺/K⁺ → دخول Na⁺ وماء → <strong>انتباج الخلية</strong> (أبكر تغيّر عكوس)؛ وتفشل مضخة Ca²⁺ → ارتفاع Ca²⁺ السيتوبلازمي؛ والتحلّل السكري اللاهوائي يرفع اللاكتات → ↓pH → تكتّل الكروماتين وانفصال الريباسات (↓اصطناع البروتين، تنكّس دهني).' },
              { en: '<strong>② Mitochondrial damage</strong> — Ca²⁺ overload and ROS open the <strong>mitochondrial permeability transition pore (mPTP)</strong> → collapse of the proton gradient → no oxidative phosphorylation (irreversible). Mitochondria also leak <strong>cytochrome c</strong> into cytosol → triggers intrinsic apoptosis.', ar: '<strong>② أذية الميتوكوندريا</strong> — فرط Ca²⁺ والـROS يفتحان <strong>مسام انتقال نفاذية الميتوكوندريا (mPTP)</strong> → انهيار التدرّج البروتوني → توقّف الفسفرة التأكسدية (لا عكوس). وتسرّب الميتوكوندريا <strong>سيتوكروم c</strong> للسيتوبلازم → يُطلق الاستماتة الجوهرية.' },
              { en: '<strong>③ Ca²⁺ influx & loss of homeostasis</strong> — the convergence point of lethal injury. Rising cytosolic Ca²⁺ activates destructive enzymes: <strong>phospholipases</strong> (membrane breakdown), <strong>proteases</strong> (cytoskeleton/membrane proteins), <strong>endonucleases</strong> (DNA/chromatin), and <strong>ATPases</strong> (further ATP loss).', ar: '<strong>③ تدفّق Ca²⁺ وفقد الاتزان</strong> — نقطة التقاء الأذية المميتة. ارتفاع Ca²⁺ السيتوبلازمي يُفعّل إنزيمات مخرّبة: <strong>فوسفوليبازات</strong> (تكسير الغشاء)، <strong>بروتيازات</strong> (الهيكل الخلوي/بروتينات الغشاء)، <strong>إندونوكليازات</strong> (الدنا/الكروماتين)، و<strong>ATPازات</strong> (مزيد من فقد ATP).' },
              { en: '<strong>④ Membrane damage</strong> — from ROS, ↓phospholipid synthesis, ↑phospholipid breakdown, and cytoskeletal damage. Plasma-membrane defects let enzymes leak OUT (basis of serum markers: troponin, AST/ALT, CK, amylase/lipase) and Ca²⁺ leak IN; lysosomal membrane rupture spills acid hydrolases → enzymatic digestion of the cell.', ar: '<strong>④ أذية الغشاء</strong> — من الـROS و↓اصطناع الفوسفوليبيد و↑تكسيره وأذية الهيكل الخلوي. وعيوب الغشاء البلازمي تسرّب الإنزيمات للخارج (أساس واسمات المصل: تروبونين، AST/ALT، CK، أميلاز/ليباز) وتسرّب Ca²⁺ للداخل؛ وتمزّق غشاء الجسيمات الحالّة يسكب الهيدرولازات الحمضية → هضم إنزيمي للخلية.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ الجذور الحرّة (ROS) والإجهاد التأكسدي',
          title: { en: 'Free radicals (ROS) & oxidative stress', ar: 'الجذور الحرّة (ROS) والإجهاد التأكسدي' },
          blocks: [
            { type: 'paragraph', html: {
              en: 'Reactive oxygen species are unstable molecules with an unpaired electron that attack and damage cellular components. The major ROS are <strong>superoxide (O₂•⁻)</strong>, <strong>hydrogen peroxide (H₂O₂)</strong>, and the most dangerous <strong>hydroxyl radical (•OH)</strong> (generated by the Fenton reaction from H₂O₂ + Fe²⁺, and Haber-Weiss). Sources: normal mitochondrial respiration "leak," inflammation (neutrophil NADPH oxidase respiratory burst, myeloperoxidase), radiation, drug metabolism, reperfusion, and transition metals.',
              ar: 'الأنواع الأكسجينية الفعّالة جزيئات غير مستقرّة بإلكترون غير مزدوج تهاجم مكوّنات الخلية وتؤذيها. أهمّها <strong>الفائق الأكسيد (O₂•⁻)</strong>، <strong>بيروكسيد الهيدروجين (H₂O₂)</strong>، والأخطر <strong>جذر الهيدروكسيل (•OH)</strong> (يتولّد بتفاعل Fenton من H₂O₂ + Fe²⁺، وHaber-Weiss). المصادر: «تسرّب» التنفّس الميتوكوندري الطبيعي، الالتهاب (انفجار العَدِلات التنفّسي NADPH oxidase، الميلوبيروكسيداز)، إشعاع، استقلاب أدوية، إعادة الإرواء، والمعادن الانتقالية.'
            }},
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Three damaging reactions:</strong> (a) <em>lipid peroxidation</em> of membranes (chain reaction); (b) <em>protein oxidation/cross-linking</em> (loss of enzyme activity); (c) <em>DNA damage</em> (strand breaks, mutations → links ROS to aging and cancer).', ar: '<strong>ثلاثة تفاعلات مؤذية:</strong> (أ) <em>أكسدة دهون</em> الأغشية (تفاعل متسلسل)؛ (ب) <em>أكسدة/تصالب البروتينات</em> (فقد فعالية الإنزيم)؛ (ج) <em>أذية الدنا</em> (كسور الشريط، طفرات → تربط ROS بالشيخوخة والسرطان).' },
              { en: '<strong>Antioxidant defenses (know these):</strong> enzymes — <strong>superoxide dismutase (SOD)</strong> (O₂•⁻→H₂O₂), <strong>catalase</strong> (H₂O₂→H₂O+O₂, in peroxisomes), <strong>glutathione peroxidase</strong> (uses GSH); plus vitamins <strong>A, C, E</strong>; and metal-binding proteins (transferrin, ferritin, ceruloplasmin) that sequester Fe/Cu.', ar: '<strong>الدفاعات المضادّة للأكسدة (احفظها):</strong> إنزيمات — <strong>ديسموتاز الفائق الأكسيد (SOD)</strong> (O₂•⁻→H₂O₂)، <strong>الكاتالاز</strong> (H₂O₂→H₂O+O₂، في البيروكسيسومات)، <strong>بيروكسيداز الغلوتاثيون</strong> (يستخدم GSH)؛ مع الفيتامينات <strong>A، C، E</strong>؛ وبروتينات رابطة للمعادن (ترانسفيرين، فيريتين، سيرولوبلازمين) تحجز Fe/Cu.' },
              { en: '<strong>Free-radical diseases:</strong> CCl₄ → fatty liver (lipid peroxidation), acetaminophen overdose (NAPQI depletes glutathione → hepatic necrosis; antidote N-acetylcysteine), reperfusion injury, oxygen toxicity (retinopathy of prematurity, bronchopulmonary dysplasia).', ar: '<strong>أمراض الجذور الحرّة:</strong> CCl₄ → كبد دهني (أكسدة دهون)، جرعة باراسيتامول مفرطة (NAPQI يستنفد الغلوتاثيون → نخر كبدي؛ الترياق N-أسيتيل سيستئين)، أذية إعادة الإرواء، سمّية الأكسجين (اعتلال شبكية الخدّج، خلل التنسّج القصبي الرئوي).' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'danger', hy: '★★ أذية الإقفار–إعادة الإرواء',
          html: {
            en: '<strong>Ischemia–reperfusion injury:</strong> paradoxically, restoring blood flow to ischemic-but-viable tissue can WORSEN damage. Mechanisms: (1) a <strong>burst of ROS</strong> from re-oxygenation (esp. via xanthine oxidase); (2) <strong>Ca²⁺ overload</strong>; (3) <strong>neutrophil recruitment</strong> with more oxidants and proteases; (4) <strong>complement activation</strong>. Highly relevant to vascular clamping, free-flap and organ transplant, MI revascularization, and shock resuscitation — and explains why some cells die only AFTER flow returns.',
            ar: '<strong>أذية الإقفار–إعادة الإرواء:</strong> تناقضياً، إعادة الجريان لنسيج مُقفر لكن حيّ قد تُفاقم الأذية. الآليات: (1) <strong>انفجار ROS</strong> من إعادة الأكسجة (خاصة عبر xanthine oxidase)؛ (2) <strong>فرط Ca²⁺</strong>؛ (3) <strong>تجنيد العَدِلات</strong> بمزيد من المؤكسِدات والبروتيازات؛ (4) <strong>تفعيل المتمّمة</strong>. مهمّة جداً في التكليب الوعائي والسديلة الحرّة وزرع الأعضاء وإعادة تروية الاحتشاء وإنعاش الصدمة — وتفسّر لماذا تموت بعض الخلايا فقط بعد عودة الجريان.'
          }
        },
        {
          type: 'table',
          caption: { en: 'Reversible vs irreversible injury — markers', ar: 'الأذية العكوسة مقابل غير العكوسة — العلامات' },
          headers: [ { en: 'Feature', ar: 'الصفة' }, { en: 'Reversible', ar: 'عكوسة' }, { en: 'Irreversible', ar: 'غير عكوسة' } ],
          rows: [
            [ { en: 'ATP', ar: 'ATP' }, { en: '↓ but partially preserved', ar: '↓ لكن محفوظ جزئياً' }, { en: 'Severely depleted', ar: 'مستنفد بشدّة' } ],
            [ { en: 'Cell/organelles', ar: 'الخلية/العضيّات' }, { en: 'Swelling, blebs, ER dilation, ribosome detachment, mitochondrial swelling, and myelin figures (whorled membranous phospholipid masses)', ar: 'انتباج، نتوءات، توسّع الشبكة، انفصال الريباسات، تورّم ميتوكوندري، وأشكال نخاعية / أجسام مايلينية (myelin figures: كتل فوسفوليبيدية غشائية حلزونية الالتفاف)' }, { en: 'Dense mitochondrial bodies, severe vacuolation', ar: 'أجسام ميتوكوندرية كثيفة، تشكّل فجوات شديد (تفرّغ هيولي)' } ],
            [ { en: 'Membrane', ar: 'الغشاء' }, { en: 'Intact', ar: 'سليم' }, { en: 'Severe damage, enzyme leak', ar: 'أذية شديدة، تسرّب إنزيمات' } ],
            [ { en: 'Ca²⁺ influx', ar: 'تدفّق Ca²⁺' }, { en: 'Mild', ar: 'خفيف' }, { en: 'Massive (enzyme activation)', ar: 'هائل (تفعيل إنزيمات)' } ],
            [ { en: 'Nucleus', ar: 'النواة' }, { en: 'Chromatin clumping', ar: 'تكتّل الكروماتين' }, { en: 'Pyknosis → karyorrhexis → karyolysis', ar: 'تكثّف نووي → تفتّت → انحلال' } ]
          ]
        },
        {
          type: 'info-box', variant: 'danger', hy: '★★ شواهد اللاعودة بالمجهر الإلكتروني والتوقيت',
          html: {
            en: '<strong>Reversible vs irreversible mitochondrial morphology (the EM counterpart pair):</strong> in the <em>reversible</em> stage mitochondria show <strong>low-amplitude ("reversible") swelling</strong> — the cristae and matrix expand but the organelle can still recover. The defining shift to irreversibility is when that swelling is joined by large <strong>amorphous (flocculent) densities inside the mitochondrial matrix</strong> — dense aggregates marking mitochondria that can no longer recover. So mitochondrial swelling = reversible; amorphous matrix densities = irreversible. <strong>Two ultrastructural hallmarks of irreversibility (electron microscopy):</strong> (1) those <strong>flocculent matrix densities</strong>; (2) overt <strong>plasma-membrane discontinuities/rupture</strong>. Their appearance is the morphologic correlate of the biochemical "point of no return." <strong>Timing in myocardium:</strong> reversible changes dominate the first minutes, but <em>irreversible</em> injury begins at roughly <strong>20–30 minutes of total ischemia</strong>, and lethal injury is defined biochemically when <strong>ATP falls below ~10% of normal</strong>. These numbers are frequently tested against the reversible-vs-irreversible distinction.',
            ar: '<strong>شكل الميتوكوندريا العكوس مقابل غير العكوس (زوج المقابلة بالمجهر الإلكتروني):</strong> في الطور <em>العكوس</em> تُظهر الميتوكوندريا <strong>تورّماً منخفض السعة (عكوساً)</strong> — تتمدّد الأعراف والحشوة لكن يبقى بوسع العضية التعافي. والتحوّل المُعرِّف لِلّاعودة هو حين ينضمّ إلى ذاك التورّم <strong>كثافات لا متبلورة (نُدَفية flocculent) كبيرة داخل حشوة الميتوكوندريا</strong> — تجمّعات كثيفة تدلّ على ميتوكوندريا لم يعد بوسعها التعافي. فالتورّم الميتوكوندري = عكوس؛ والكثافات اللامتبلورة في الحشوة = غير عكوس. <strong>شاهدان بنيويان دقيقان لِلّاعودة (المجهر الإلكتروني):</strong> (1) تلك <strong>الكثافات النُّدَفية في الحشوة</strong>؛ (2) <strong>انقطاعات/تمزّق صريح في الغشاء البلازمي</strong>. وظهورهما هو المقابل الشكلي لـ«نقطة اللاعودة» الكيميائية الحيوية. <strong>التوقيت في عضلة القلب:</strong> التغيّرات العكوسة تسيطر في الدقائق الأولى، لكن الأذية <em>غير العكوسة</em> تبدأ بعد نحو <strong>20–30 دقيقة من الإقفار التامّ</strong>، وتُعرَّف الأذية المميتة كيميائياً حين يهبط <strong>ATP دون ~10% من الطبيعي</strong>. وهذه أرقام تُسأل كثيراً في سياق التمييز بين العكوسة وغير العكوسة.'
          }
        }
      ]
    },

    /* ===================== 3) مسارات موت الخلية ===================== */
    {
      id: 'death',
      title: { en: 'Cell Death Pathways', ar: 'مسارات موت الخلية' },
      intro: {
        en: 'Two classic fates are necrosis (accidental, "messy," inflammatory) and apoptosis (programmed, "clean," non-inflammatory). Modern pathology adds several regulated necrotic pathways — necroptosis, pyroptosis, and ferroptosis — each with distinct triggers and surgical/board relevance.',
        ar: 'مصيران كلاسيكيان: النخر (عرضي، «فوضوي»، التهابي) والاستماتة (مبرمج، «نظيف»، غير التهابي). والباثولوجيا الحديثة تضيف عدّة مسارات نخرية منظّمة — necroptosis وpyroptosis وferroptosis — لكلٍّ محرّضات مميّزة وأهمية جراحية/امتحانية.'
      },
      blocks: [
        {
          type: 'table', hy: '★★ النخر مقابل الاستماتة — يُسأل كثيراً',
          caption: { en: 'Necrosis vs apoptosis', ar: 'النخر مقابل الاستماتة' },
          headers: [ { en: 'Feature', ar: 'الصفة' }, { en: 'Necrosis', ar: 'النخر' }, { en: 'Apoptosis', ar: 'الاستماتة' } ],
          rows: [
            [ { en: 'Nature', ar: 'الطبيعة' }, { en: 'Accidental, pathologic, passive', ar: 'عرضي، مرضي، منفعل' }, { en: 'Programmed; physiologic OR pathologic', ar: 'مبرمج؛ فيزيولوجي أو مرضي' } ],
            [ { en: 'Energy (ATP)', ar: 'الطاقة (ATP)' }, { en: 'Depleted', ar: 'مستنفدة' }, { en: 'Required (active, energy-dependent)', ar: 'مطلوبة (فعّالة، تعتمد الطاقة)' } ],
            [ { en: 'Cell size', ar: 'حجم الخلية' }, { en: 'Swells (oncosis)', ar: 'يتورّم/ينتبج (oncosis)' }, { en: 'Shrinks', ar: 'ينكمش' } ],
            [ { en: 'Plasma membrane', ar: 'الغشاء البلازمي' }, { en: 'Ruptured → contents leak', ar: 'متمزّق → تسرّب المحتوى' }, { en: 'Intact; blebs into apoptotic bodies', ar: 'سليم؛ نتوءات تتحوّل لأجسام استماتية' } ],
            [ { en: 'Inflammation', ar: 'الالتهاب' }, { en: 'Yes (DAMPs released)', ar: 'نعم (تحرّر DAMPs)' }, { en: 'No (phagocytosed silently)', ar: 'لا (تُبتلَع بصمت)' } ],
            [ { en: 'Nucleus / DNA', ar: 'النواة / الدنا' }, { en: 'Karyolysis; random smear', ar: 'انحلال نووي؛ تفتّت عشوائي' }, { en: 'Pyknosis/fragmentation; internucleosomal "laddering"', ar: 'تكثّف/تجزّؤ؛ «تدرّج سُلّمي» بين النوكليوسومات' } ],
            [ { en: 'Scope', ar: 'النطاق' }, { en: 'Groups of contiguous cells', ar: 'مجموعات خلايا متجاورة' }, { en: 'Single scattered cells', ar: 'خلايا مفردة مبعثرة' } ],
            [ { en: 'Membrane signal', ar: 'إشارة الغشاء' }, { en: '—', ar: '—' }, { en: 'Phosphatidylserine flips outward ("eat me")', ar: 'انقلاب الفوسفاتيديل سيرين للخارج («كُلني»)' } ]
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ الاستماتة: المساران',
          title: { en: 'Apoptosis — intrinsic vs extrinsic & caspases', ar: 'الاستماتة — الجوهري مقابل الخارجي والكاسبيزات' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Intrinsic (mitochondrial) pathway:</strong> triggered by internal stress (DNA damage, growth-factor withdrawal, ROS, misfolded proteins). The <strong>BCL-2 family</strong> is the rheostat: pro-apoptotic <strong>BAX/BAK</strong> permeabilize the outer mitochondrial membrane, antagonized by anti-apoptotic <strong>BCL-2/BCL-xL</strong>; sensors <strong>BH3-only</strong> (Bid, Bad, Puma, Noxa) tip the balance. Result: <strong>cytochrome c</strong> release → forms the <strong>apoptosome / الجسيم الاستماتي (apoptosome)</strong> with APAF-1 → activates <strong>initiator caspase-9</strong>.', ar: '<strong>المسار الجوهري (الميتوكوندري):</strong> يُحرَّض بإجهاد داخلي (أذية دنا، سحب عامل نمو، ROS، بروتينات مساء طيّها). و<strong>عائلة BCL-2</strong> هي المنظّم: المحرّضان للاستماتة <strong>BAX/BAK</strong> ينفّذان الغشاء الميتوكوندري الخارجي، يعاكسهما المضادّان <strong>BCL-2/BCL-xL</strong>؛ والمستشعرات <strong>BH3-only</strong> (Bid, Bad, Puma, Noxa) تُرجّح الكفّة. النتيجة: تحرّر <strong>سيتوكروم c</strong> → يشكّل <strong>الجسيم الاستماتي (apoptosome)</strong> مع APAF-1 → يُفعّل <strong>الكاسباز البادئ 9</strong>.' },
              { en: '<strong>Linking DNA damage to this pathway — the p53 trigger (board favorite):</strong> when DNA injury is too severe to repair, <strong>p53</strong> does more than arrest the cycle — it <em>transcriptionally upregulates the BH3-only sensors <strong>PUMA</strong> and <strong>NOXA</strong></em>. These then neutralize the anti-apoptotic BCL-2/BCL-xL and free BAX/BAK, so the mitochondrial (intrinsic) pathway fires. This is the direct molecular bridge between irreparable genomic damage and programmed death; losing p53 (or PUMA/NOXA induction) lets damaged cells survive and is a step toward malignancy.', ar: '<strong>ربط أذية الدنا بهذا المسار — مُحرِّض p53 (مفضّل البورد):</strong> حين تكون أذية الدنا أشدّ من أن تُصلَح، لا يكتفي <strong>p53</strong> بإيقاف الدورة — بل <em>يرفع نَسخياً المستشعرَين من زمرة BH3-only وهما <strong>PUMA</strong> و<strong>NOXA</strong></em>. وهذان يُعطّلان BCL-2/BCL-xL المضادّين للاستماتة ويُحرّران BAX/BAK، فينطلق المسار الميتوكوندري (الجوهري). وهذا هو الجسر الجزيئي المباشر بين الأذية الجينومية غير القابلة للإصلاح والموت المبرمج؛ وفقدُ p53 (أو فقدُ تحريض PUMA/NOXA) يُبقي الخلايا المتضرّرة حيّة وهو خطوة نحو الخباثة.' },
              { en: '<strong>Pro-survival counterweight — why growth-factor withdrawal kills:</strong> the intrinsic pathway is held in check by survival signaling. Growth factors engaging their receptor-tyrosine kinases switch on the <strong>PI3K→AKT</strong> axis, which keeps the cell alive by two moves: it boosts/stabilizes <strong>anti-apoptotic BCL-2 / BCL-xL</strong> and it phosphorylates and <em>inactivates</em> the pro-apoptotic BH3-only sensor <strong>BAD</strong>. So when trophic/growth-factor support is removed, AKT signaling falls, BAD is dephosphorylated and freed, BCL-2/BCL-xL drop, and BAX/BAK win the balance → mitochondrial permeabilization and apoptosis. This is the molecular reason that hormone or growth-factor withdrawal (e.g., endometrial shedding, prostate involution after androgen deprivation) triggers programmed death.', ar: '<strong>كفّة البقاء المقابلة — لماذا يقتل سحب عامل النمو:</strong> يُكبَح المسار الجوهري بإشارات البقاء. فعوامل النمو حين تُفعّل مستقبلاتها (كينازات التيروزين المستقبِلة) تُشغّل محور <strong>PI3K→AKT</strong> الذي يُبقي الخلية حيّة بفعلين: يرفع/يثبّت <strong>BCL-2 / BCL-xL المضادّين للاستماتة</strong>، ويُفسفِر فيُعطّل المستشعر المحرّض للاستماتة من زمرة BH3-only وهو <strong>BAD</strong>. لذا عند إزالة الدعم المُغذّي/عامل النمو تهبط إشارة AKT، ويُنزَع الفوسفات عن BAD فيتحرّر، ويتراجع BCL-2/BCL-xL، فيرجح BAX/BAK الكفّة → تنفيذ الغشاء الميتوكوندري واستماتة. وهذا هو السبب الجزيئي لكون سحب الهرمون أو عامل النمو (مثل انسلاخ بطانة الرحم، وضمور البروستات بعد الحرمان الأندروجيني) يُطلق الموت المبرمج.' },
              { en: '<strong>Extrinsic (death-receptor) pathway:</strong> external ligands engage death receptors — <strong>FasL→Fas (CD95)</strong> and <strong>TNF→TNFR1</strong> — recruiting adaptor <strong>FADD</strong> → activates <strong>initiator caspase-8</strong> (and -10). Caspase-8 can also cleave Bid → cross-talk into the intrinsic pathway (amplification).', ar: '<strong>المسار الخارجي (مستقبلات الموت):</strong> روابط خارجية تُفعّل مستقبلات الموت — <strong>FasL→Fas (CD95)</strong> و<strong>TNF→TNFR1</strong> — تجنّد المُحوّل <strong>FADD</strong> → يُفعّل <strong>الكاسباز البادئ 8</strong> (و10). والكاسباز 8 يقصّ Bid أيضاً → تقاطع نحو المسار الجوهري (تضخيم).' },
              { en: '<strong>Convergence:</strong> both pathways activate <strong>executioner caspases-3, -6, -7</strong> → cleave cytoskeleton & nuclear proteins, activate the endonuclease (CAD) that produces DNA laddering, and tag the cell for phagocytosis (phosphatidylserine flip). Caspases = cysteine-aspartate proteases.', ar: '<strong>الالتقاء:</strong> كلا المسارين يُفعّل <strong>الكاسبيزات المنفّذة 3 و6 و7</strong> → تقصّ الهيكل الخلوي وبروتينات النواة، وتُفعّل الإندونوكلياز (CAD) المُنتِج للتدرّج السُّلّمي، وتُؤشّر الخلية للبلعمة (انقلاب الفوسفاتيديل سيرين). والكاسبيزات = بروتيازات سيستئين-أسبارتات.' },
              { en: '<strong>Physiologic roles:</strong> embryogenesis (digit separation), endometrial shedding, immune-cell selection (deletion of self-reactive lymphocytes), hormone-dependent involution. <strong>Pathologic:</strong> too LITTLE apoptosis → cancer/autoimmunity (e.g., BCL-2 overexpression in follicular lymphoma); too MUCH → neurodegeneration, ischemia.', ar: '<strong>أدوار فيزيولوجية:</strong> التخلّق الجنيني (فصل الأصابع)، انسلاخ بطانة الرحم، انتقاء الخلايا المناعية (حذف اللمفاويات الذاتية التفاعل)، الضمور المعتمد على الهرمونات. و<strong>المرضية:</strong> استماتة قليلة جداً → سرطان/مناعة ذاتية (مثل فرط تعبير BCL-2 في اللمفومة الجريبية)؛ وكثيرة جداً → تنكّس عصبي، إقفار.' },
              { en: '<strong>Light-microscopy hallmark (image questions):</strong> the apoptotic cell is <strong>shrunken with an intensely eosinophilic (deep-pink) cytoplasm</strong> and a condensed/fragmented nucleus, sitting as a rounded single cell. The named classic example is the <strong>Councilman body</strong> — an apoptotic hepatocyte seen in viral hepatitis and yellow fever — a frequent morphology/association item.', ar: '<strong>السمة بالمجهر الضوئي (أسئلة الصور):</strong> الخلية الاستماتية <strong>منكمشة بسيتوبلازم شديد الحمضوية (وردي غامق)</strong> ونواة مكثّفة/مجزّأة، تظهر كخلية مفردة مدوّرة. والمثال الكلاسيكي المسمّى هو <strong>جسم Councilman</strong> — خلية كبدية استماتية تُرى في التهاب الكبد الفيروسي والحمّى الصفراء — وهو بند شائع في أسئلة الشكل والارتباطات.' }
            ]}
          ]
        },
        {
          type: 'table', hy: '★ مسارات الموت المنظّم الأخرى',
          caption: { en: 'Other regulated cell-death pathways', ar: 'مسارات موت الخلية المنظّمة الأخرى' },
          headers: [ { en: 'Pathway', ar: 'المسار' }, { en: 'Trigger / mechanism', ar: 'المحرّض/الآلية' }, { en: 'Hallmark / relevance', ar: 'السمة/الأهمية' } ],
          rows: [
            [ { en: 'Necroptosis', ar: 'النخر المبرمج' }, { en: 'Programmed necrosis via RIPK1/RIPK3 → MLKL; caspase-independent (e.g., when caspase-8 blocked, some viral infections)', ar: 'نخر مبرمج عبر RIPK1/RIPK3 → MLKL؛ مستقلّ عن الكاسباز (مثلاً عند حصر الكاسباز 8، بعض الأخماج الفيروسية)' }, { en: 'Morphology of necrosis but genetically controlled; IS inflammatory', ar: 'شكل النخر لكنه مضبوط جينياً؛ التهابي' } ],
            [ { en: 'Pyroptosis', ar: 'النخر الالتهابي' }, { en: 'Inflammasome activates caspase-1 → cleaves gasdermin D (pore) + IL-1β/IL-18', ar: 'الإنفلاماسوم يُفعّل الكاسباز 1 → يقصّ gasdermin D (مسام) + IL-1β/IL-18' }, { en: 'Highly inflammatory; key in intracellular infections (Salmonella) & fever', ar: 'شديد الالتهاب؛ محوري في الأخماج داخل الخلوية (سالمونيلا) والحمّى' } ],
            [ { en: 'Ferroptosis', ar: 'الموت الحديدي (ferroptosis)' }, { en: 'Iron-dependent lipid peroxidation; failure of GPX4/glutathione defense', ar: 'أكسدة دهون معتمدة على الحديد؛ فشل دفاع GPX4/الغلوتاثيون' }, { en: 'Iron overload, some neurodegeneration & cancer therapy targets', ar: 'فرط الحديد، بعض التنكّس العصبي وأهداف علاج السرطان' } ],
            [ { en: 'Autophagy', ar: 'الالتهام الذاتي' }, { en: 'Self-digestion of organelles in autophagosomes during starvation/stress', ar: 'هضم ذاتي للعضيّات في autophagosomes أثناء التجويع/الإجهاد' }, { en: 'Survival mechanism; can be pro-death if excessive; dual role in cancer', ar: 'آلية بقاء؛ قد يصير مميتاً إن أفرط؛ دور مزدوج في السرطان' } ]
          ]
        },
        {
          type: 'info-box', variant: 'warning',
          html: {
            en: '<strong>"Oncosis" — the swelling that leads to necrosis:</strong> the cell-swelling column above is sometimes called <strong>oncosis</strong> (from <em>onkos</em>, "swelling") — the swelling-type pattern of lethal injury that precedes necrosis, explicitly contrasted with the <em>shrinkage</em> of apoptosis. <strong>DAMPs vs silent clearance:</strong> necrotic cells spill <strong>damage-associated molecular patterns</strong> (ATP, HMGB1, uric acid, mitochondrial DNA) that ignite inflammation — explaining post-ischemic and post-surgical inflammatory responses. Apoptotic cells expose "eat-me" signals and are cleared by macrophages BEFORE membrane rupture, so they do not inflame. This is why apoptosis is used for unwanted cells without collateral damage.',
            ar: '<strong>«الأونكوزس (oncosis)» — الانتباج المُفضي إلى النخر:</strong> عمود تورّم الخلية أعلاه يُسمّى أحياناً <strong>الأونكوزس (oncosis)</strong> (من <em>onkos</em> أي «الانتباج») — وهو نمط الأذية المميتة بالتورّم الذي يسبق النخر، في تباين صريح مع <em>انكماش</em> الاستماتة. و<strong>DAMPs مقابل التصفية الصامتة:</strong> الخلايا النخرية تسكب <strong>أنماطاً جزيئية مرتبطة بالأذية</strong> (ATP، HMGB1، حمض البول، دنا ميتوكوندري) تُشعل الالتهاب — ما يفسّر الاستجابات الالتهابية بعد الإقفار والجراحة. والخلايا الاستماتية تُظهر إشارات «كُلني» وتُصفّى بالبلاعم قبل تمزّق الغشاء، فلا تُلهب. ولهذا تُستخدم الاستماتة للتخلّص من الخلايا غير المرغوبة دون أذية جانبية.'
          }
        },
        {
          type: 'info-box', variant: 'info', hy: '★ تفرّع TNFR1 و عقدة دواء الـ ferroptosis',
          html: {
            en: '<strong>The TNFR1 decision (extrinsic detail):</strong> engaging <strong>TNFR1</strong> does NOT have a single fixed outcome — the cell\'s fate is chosen by how much <strong>caspase-8</strong> is active. With normal signaling, TNFR1 favors <em>survival</em> by activating <strong>NF-κB</strong> (pro-survival/pro-inflammatory genes); active caspase-8 drives <em>apoptosis</em>; and when caspase-8 is inhibited or absent, the <strong>RIPK1/RIPK3→MLKL</strong> axis is unleashed for <em>necroptosis</em>. Necroptosis is now recognized to contribute to some <strong>ischemic and neurodegenerative injury and to certain viral infections</strong>, not just the lab setting of caspase blockade. <strong>Ferroptosis upstream node:</strong> beyond GPX4/glutathione, the real upstream control is the <strong>system xc⁻ cystine/glutamate antiporter (SLC7A11)</strong>, which imports cystine to make glutathione; this is the actual druggable target — inhibitors such as <strong>erastin</strong> and the kinase drug <strong>sorafenib</strong> block system xc⁻, starve GPX4 of glutathione, and trigger iron-dependent lipid peroxidation.',
            ar: '<strong>تفرّع TNFR1 (تفصيل المسار الخارجي):</strong> تفعيل <strong>TNFR1</strong> ليس له مصير وحيد ثابت — يُحدَّد مصير الخلية بمقدار فعالية <strong>الكاسباز 8</strong>. فبالإشارة الطبيعية يرجّح TNFR1 <em>البقاء</em> عبر تفعيل <strong>NF-κB</strong> (جينات بقاء/التهاب)؛ وفعالية الكاسباز 8 تقود <em>الاستماتة</em>؛ وعند تثبيط الكاسباز 8 أو غيابه يُطلَق محور <strong>RIPK1/RIPK3→MLKL</strong> لإحداث <em>النخر المبرمج (necroptosis)</em>. وبات مُسلَّماً أنّ necroptosis يسهم في بعض <strong>الأذية الإقفارية والتنكّسية العصبية وبعض الأخماج الفيروسية</strong>، لا في إعداد حصر الكاسباز المخبري فقط. <strong>عقدة ferroptosis العلوية:</strong> أبعد من GPX4/الغلوتاثيون، الضابط العلوي الحقيقي هو <strong>المنقل المضادّ للسيستين/الغلوتامات system xc⁻ (SLC7A11)</strong> الذي يستورد السيستين لصنع الغلوتاثيون؛ وهو الهدف الدوائي الفعلي — مثبّطات مثل <strong>erastin</strong> ودواء الكيناز <strong>sorafenib</strong> تحصر system xc⁻ فتُجوّع GPX4 من الغلوتاثيون وتُطلِق أكسدة الدهون المعتمدة على الحديد.'
          }
        }
      ]
    },

    /* ===================== 4) النخر والتراكمات ===================== */
    {
      id: 'necrosis',
      title: { en: 'Patterns of Necrosis & Intracellular Accumulations', ar: 'أنماط النخر والتراكمات داخل الخلوية' },
      intro: {
        en: 'The morphologic pattern of necrosis points to the cause and the tissue involved — a frequent board image question. Subcellular accumulations and pathologic calcification round out the topic.',
        ar: 'يدلّ النمط الشكلي للنخر على السبب والنسيج المصاب — سؤال صور شائع في البورد. وتُكمِل التراكمات تحت الخلوية والتكلّس المرضي الموضوع.'
      },
      blocks: [
        {
          type: 'table', hy: '★★ أنماط النخر الستة',
          caption: { en: 'Six necrosis types', ar: 'أنواع النخر الستة' },
          headers: [ { en: 'Type', ar: 'النوع' }, { en: 'Mechanism', ar: 'الآلية' }, { en: 'Typical setting', ar: 'السياق النموذجي' } ],
          rows: [
            [ { en: 'Coagulative', ar: 'تخثّري' }, { en: 'Denatured proteins; architecture preserved (ghost cells) for days because enzymes also denatured', ar: 'بروتينات متمسّخة؛ البنية محفوظة (خلايا شبحية) أياماً لأن الإنزيمات تتمسّخ أيضاً' }, { en: 'Ischemic infarct of ALL solid organs EXCEPT brain (heart, kidney, spleen)', ar: 'احتشاء إقفاري لكل الأعضاء الصلبة عدا الدماغ (قلب، كلية، طحال)' } ],
            [ { en: 'Liquefactive', ar: 'تمييعي' }, { en: 'Enzymatic digestion → soft/liquid; hydrolytic enzymes dominate', ar: 'هضم إنزيمي → ليّن/سائل؛ الإنزيمات الحالّة تسيطر' }, { en: 'Brain infarct (CNS exception), bacterial/fungal abscess (pus)', ar: 'احتشاء الدماغ (استثناء الجهاز العصبي)، الخرّاج الجرثومي/الفطري (قيح)' } ],
            [ { en: 'Caseous', ar: 'جُبني' }, { en: 'Combination — soft, friable, "cheese-like"; granuloma center', ar: 'مزيج — ليّن، هشّ، «شبيه بالجبن»؛ مركز الورم الحبيبي' }, { en: 'TB, systemic fungi (histoplasma), some granulomas', ar: 'السل، الفطور الجهازية (هستوبلازما)، بعض الأورام الحبيبية' } ],
            [ { en: 'Fat', ar: 'دهني' }, { en: 'Lipase releases FFAs that bind Ca²⁺ → saponification (chalky white)', ar: 'الليباز يحرّر أحماضاً دهنية ترتبط بـCa²⁺ → تصبّن (أبيض طباشيري)' }, { en: 'Acute pancreatitis, trauma to fat (e.g., breast)', ar: 'التهاب البنكرياس الحاد، رضّ الدهن (مثل الثدي)' } ],
            [ { en: 'Fibrinoid', ar: 'فيبريني الشكل' }, { en: 'Immune complexes + fibrin deposit in vessel walls (bright pink, smudgy)', ar: 'معقّدات مناعية + فيبرين تترسّب في جدر الأوعية (وردي زاهٍ، ملطّخ)' }, { en: 'Immune vasculitis (PAN), malignant hypertension, preeclampsia', ar: 'التهاب الأوعية المناعي (PAN)، فرط الضغط الخبيث، ما قبل الإرجاج' } ],
            [ { en: 'Gangrenous', ar: 'موات (غنغريني)' }, { en: 'Not a distinct type — coagulative (dry) or +infection→liquefactive (wet)', ar: 'ليس نوعاً مستقلاً — تخثّري (جاف) أو +إنتان→تمييعي (رطب)' }, { en: 'Limb ischemia; "gas gangrene" = Clostridium', ar: 'إقفار الطرف؛ «الغنغرينا الغازية» = مطثّيات' } ]
          ]
        },
        {
          type: 'info-box', variant: 'info', hy: '★ آليتا النخر التمييعي',
          html: {
            en: '<strong>Liquefactive necrosis has TWO distinct routes (state them explicitly):</strong> (1) the <em>ischemic</em> route, which is the special exception of the <strong>CNS/brain</strong> — its lipid-rich, stroma-poor tissue liquefies after an infarct instead of undergoing coagulative necrosis; and (2) the <em>infective</em> route, seen with <strong>acute bacterial (and fungal) infection in general</strong>, where recruited neutrophils release hydrolytic enzymes that digest the tissue into <strong>pus</strong> (the basis of an abscess). So the cause flips by setting: liquefaction in the brain = ischemia, whereas liquefaction elsewhere = infection/pus.',
            ar: '<strong>للنخر التمييعي طريقان متمايزان (اذكرهما صراحةً):</strong> (1) الطريق <em>الإقفاري</em>، وهو الاستثناء الخاصّ بـ<strong>الجهاز العصبي/الدماغ</strong> — فنسيجه الغني بالدهن الفقير بالستروما يتميّع بعد الاحتشاء بدل النخر التخثّري؛ و(2) الطريق <em>الإنتاني</em>، ويُرى مع <strong>العدوى الجرثومية (والفطرية) الحادّة عموماً</strong>، حيث تُحرّر العَدِلات المجنَّدة إنزيمات حالّة تهضم النسيج إلى <strong>قيح</strong> (أساس الخرّاج). فالسبب يتبدّل بالسياق: التميّع في الدماغ = إقفار، أما التميّع في غيره = عدوى/قيح.'
          }
        },
        {
          type: 'card', hy: '★ التراكمات داخل الخلوية',
          title: { en: 'Intracellular accumulations', ar: 'التراكمات داخل الخلوية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Fatty change (steatosis):</strong> triglyceride accumulation, classically liver (alcohol, obesity, diabetes, toxins). Reversible. Mechanism = imbalance of fat delivery, synthesis, and export (apoprotein).', ar: '<strong>التنكّس الدهني / التشحّم (steatosis / fatty change):</strong> تراكم ثلاثي الغليسريد، كلاسيكياً الكبد (كحول، بدانة، سكري، ذيفانات). عكوس. الآلية = خلل توازن توصيل الدهن واصطناعه وتصديره (apoprotein).' },
              { en: '<strong>Pigments:</strong> <em>lipofuscin</em> ("wear-and-tear," brown, aging/atrophy, NOT injurious); <em>hemosiderin</em> (iron storage; local bruise → systemic hemochromatosis/hemosiderosis); <em>melanin</em>; <em>bilirubin</em>; exogenous <em>anthracosis</em> (carbon in lung) and <em>tattoo</em>.', ar: '<strong>الأصبغة:</strong> <em>ليبوفوسين</em> («بلى واستهلاك»، بنّي، شيخوخة/ضمور، غير مؤذٍ)؛ <em>هيموسيدرين</em> (اختزان حديد؛ موضعي كالكدمة → جهازي كداء ترسّب الأصبغة الدموية)؛ <em>ميلانين</em>؛ <em>بيليروبين</em>؛ خارجية <em>تفحّم الرئة</em> (كربون) و<em>الوشم</em>.' },
              { en: '<strong>Distinguishing the brown-black pigments (special-stain pearl):</strong> <em>melanin</em> is the <strong>only endogenous brown-black pigment that is the basis of normal epidermal/dermal coloring</strong> (made by melanocytes, stored in keratinocytes), and on biopsy it must be told apart from the other two brown granular pigments. Use special stains: melanin is <strong>Fontana-Masson positive</strong> (argentaffin/silver reduction) and <strong>iron (Prussian blue/Perls) negative</strong>; <em>hemosiderin</em> is the reverse — <strong>Prussian blue positive</strong>; <em>lipofuscin</em> is also Fontana-Masson-positive and autofluorescent but is an intracytoplasmic "wear-and-tear" aging pigment rather than a determinant of skin color. So a brown granular pigment that stains with Fontana-Masson but NOT Prussian blue is melanin (or lipofuscin by context), whereas Prussian-blue positivity pins it as iron/hemosiderin.', ar: '<strong>تمييز الأصبغة البنّية-السوداء (لؤلؤة الصبغات الخاصة):</strong> <em>الميلانين</em> هو <strong>الصباغ الداخلي البنّي-الأسود الوحيد الذي يُشكّل أساس اللون الطبيعي للبشرة/الأدمة</strong> (تصنعه الخلايا الميلانينية، ويُختزن في الخلايا القرنية)، وعلى الخزعة يجب تمييزه عن الصباغين الحبيبيين البنّيين الآخرين. وتُستخدم الصبغات الخاصة: الميلانين <strong>إيجابي لفونتانا-ماسون (Fontana-Masson)</strong> (اختزال فضّي/أرجنتافيني) و<strong>سلبي للحديد (أزرق بروسيا / Prussian blue / Perls)</strong>؛ بينما <em>الهيموسيدرين</em> بالعكس <strong>إيجابي لأزرق بروسيا</strong>؛ و<em>الليبوفوسين</em> أيضاً إيجابي لفونتانا-ماسون وذاتي التألّق لكنه صباغ «بلى واستهلاك» شيخوخي داخل الهيولى لا محدّد للون الجلد. فالصباغ الحبيبي البنّي الذي يصطبغ بفونتانا-ماسون ولا يصطبغ بأزرق بروسيا هو ميلانين (أو ليبوفوسين بحسب السياق)، أما إيجابية أزرق بروسيا فتثبت أنه حديد/هيموسيدرين.' },
              { en: '<strong>Proteins:</strong> Mallory-Denk bodies (alcoholic hepatitis), Russell bodies (Ig in plasma cells), α1-antitrypsin globules. <strong>Glycogen:</strong> diabetes, storage diseases.', ar: '<strong>البروتينات:</strong> أجسام Mallory-Denk (التهاب كبد كحولي)، أجسام Russell (Ig في الخلايا البلازمية)، حبيبات α1-أنتيتربسين. <strong>الغليكوجين:</strong> السكري، أمراض الاختزان.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'warning', hy: '★ التكلّس المرضي',
          html: {
            en: '<strong>Pathologic calcification:</strong> (1) <strong>Dystrophic</strong> — in dead/injured tissue with <em>normal</em> serum calcium (atherosclerotic plaques, damaged heart valves, old TB, fat necrosis, psammoma bodies). (2) <strong>Metastatic</strong> — in <em>normal</em> tissue due to <em>hypercalcemia</em> (hyperparathyroidism, bone destruction, vitamin D excess, renal failure); deposits in lung, kidney, gastric mucosa, vessels. Mnemonic: Dystrophic = Damaged tissue/normal Ca; Metastatic = high Ca/normal tissue.',
            ar: '<strong>التكلّس المرضي:</strong> (1) <strong>عَطَبي (dystrophic)</strong> — في نسيج ميت/مؤذى مع كلس مصل <em>طبيعي</em> (لويحات تصلّب شرايين، صمّامات قلب متأذّية، سل قديم، نخر دهني، أجسام رملية psammoma). (2) <strong>نقيلي (metastatic)</strong> — وهنا «نقيلي» يعني <em>تكلّس النسيج الطبيعي بسبب فرط الكلس، ولا علاقة له بالنقائل الورمية</em> (لا تُخلَط مع انتقال الورم) — يحدث في نسيج <em>طبيعي</em> بسبب <em>فرط كلس</em> (فرط جارات الدرق، تخريب عظمي، فرط فيتامين D، فشل كلوي)؛ يترسّب في الرئة والكلية ومخاطية المعدة والأوعية. القاعدة: العطبي = نسيج متضرّر/كلس طبيعي؛ النقيلي = كلس مرتفع/نسيج طبيعي.'
          }
        }
      ]
    },

    /* ===================== 5) الالتهاب الحاد ===================== */
    {
      id: 'inflammation',
      title: { en: 'Acute Inflammation', ar: 'الالتهاب الحاد' },
      intro: {
        en: 'Acute inflammation is the rapid, stereotyped response to injury or infection, designed to deliver leukocytes and plasma proteins to the site. It has a vascular phase and a cellular phase, orchestrated by chemical mediators. (Surgical mediators are also covered in the Inflammatory Response module.)',
        ar: 'الالتهاب الحاد هو الاستجابة السريعة النمطية للأذية أو الإنتان، المصمّمة لإيصال الكريات البيض وبروتينات البلازما إلى الموقع. وله طور وعائي وطور خلوي، تنظّمه الوسائط الكيميائية. (وسائط الالتهاب الجراحية مُغطّاة أيضاً في وحدة الاستجابة الالتهابية.)'
      },
      blocks: [
        {
          type: 'card', hy: '★ العلامات والأحداث الوعائية',
          title: { en: 'Cardinal signs & vascular events', ar: 'العلامات الأساسية والأحداث الوعائية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Five cardinal signs:</strong> rubor (redness), calor (heat), tumor (swelling), dolor (pain), functio laesa (loss of function). The first four = Celsus; functio laesa added by Virchow.', ar: '<strong>العلامات الخمس:</strong> احمرار (rubor)، حرارة (calor)، تورّم (tumor)، ألم (dolor)، فقد الوظيفة (functio laesa). الأربع الأولى = Celsus؛ وفقد الوظيفة أضافه Virchow.' },
              { en: '<strong>Vascular phase:</strong> transient vasoconstriction → then <strong>vasodilation</strong> (histamine, NO → redness & heat) → <strong>increased vascular permeability</strong> → protein-rich <strong>exudate</strong> leaves vessels → blood becomes viscous (<strong>stasis</strong>) → leukocyte margination.', ar: '<strong>الطور الوعائي:</strong> تضيّق وعائي عابر → ثم <strong>توسّع وعائي</strong> (هيستامين، NO → احمرار وحرارة) → <strong>ازدياد النفوذية الوعائية</strong> → خروج <strong>نضحة (exudate)</strong> غنية بالبروتين → يصير الدم لزجاً (<strong>ركود stasis</strong>) → تهميش الكريات.' },
              { en: '<strong>Mechanisms of ↑permeability:</strong> (a) endothelial contraction forming gaps (histamine/bradykinin/leukotrienes — immediate, transient, venules); (b) direct endothelial injury (burns, toxins — immediate, sustained); (c) leukocyte-mediated injury; (d) increased transcytosis (VEGF).', ar: '<strong>آليات ↑النفوذية:</strong> (أ) تقلّص بطاني يشكّل فجوات (هيستامين/براديكينين/ليكوترينات — فوري عابر، الأوردة الصغيرة)؛ (ب) أذية بطانية مباشرة (حروق، ذيفانات — فوري مستمرّ)؛ (ج) أذية بوساطة الكريات؛ (د) ازدياد النقل عبر الخلية (VEGF).' }
            ]}
          ]
        },
        {
          type: 'table', hy: '★ نضحة مقابل رشحة',
          caption: { en: 'Exudate vs transudate', ar: 'النضحة مقابل الرشحة' },
          headers: [ { en: 'Feature', ar: 'الصفة' }, { en: 'Exudate (inflammatory)', ar: 'نضحة (التهابية)' }, { en: 'Transudate', ar: 'رشحة' } ],
          rows: [
            [ { en: 'Cause', ar: 'السبب' }, { en: '↑ vascular permeability', ar: '↑نفوذية وعائية' }, { en: '↑ hydrostatic / ↓ oncotic pressure', ar: '↑ضغط حلولي / ↓ضغط جرمي' } ],
            [ { en: 'Protein', ar: 'البروتين' }, { en: 'High (>3 g/dL)', ar: 'مرتفع (>3 غ/دل)' }, { en: 'Low', ar: 'منخفض' } ],
            [ { en: 'Specific gravity', ar: 'الكثافة النوعية' }, { en: '>1.020', ar: '>1.020' }, { en: '<1.012', ar: '<1.012' } ],
            [ { en: 'Cells', ar: 'الخلايا' }, { en: 'Many leukocytes', ar: 'كريات بيض كثيرة' }, { en: 'Few', ar: 'قليلة' } ],
            [ { en: 'Example', ar: 'مثال' }, { en: 'Pus, infected effusion', ar: 'قيح، انصباب مُخمَج' }, { en: 'CHF/cirrhosis edema', ar: 'وذمة قصور القلب/التشمّع' } ]
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ الطور الخلوي (تسلسل الكريات)',
          title: { en: 'Cellular phase — leukocyte recruitment', ar: 'الطور الخلوي — تجنيد الكريات' },
          blocks: [
            { type: 'ordered-list', items: [
              { en: '<strong>Margination & rolling</strong> — stasis pushes leukocytes to the vessel wall; loose, transient adhesion via <strong>selectins</strong> (E-selectin on endothelium, P-selectin from Weibel-Palade bodies, L-selectin on leukocytes) binding sialyl-Lewis-X.', ar: '<strong>التهميش والتدحرج</strong> — الركود يدفع الكريات لجدار الوعاء؛ التصاق رخو عابر عبر <strong>السيلكتينات</strong> (E على البطانة، P من أجسام Weibel-Palade، L على الكريات) ترتبط بـ sialyl-Lewis-X.' },
              { en: '<strong>Firm adhesion</strong> — leukocyte <strong>integrins</strong> (LFA-1/Mac-1) activated by chemokines bind endothelial <strong>ICAM-1/VCAM-1</strong>. (Defect = Leukocyte Adhesion Deficiency type 1 → recurrent infections, no pus, delayed cord separation.)', ar: '<strong>الالتصاق الثابت</strong> — <strong>إنتغرينات</strong> الكرية (LFA-1/Mac-1) المُفعَّلة بالكيموكينات ترتبط بـ <strong>ICAM-1/VCAM-1</strong> البطانية. (العيب = عوز الالتصاق الكرياتي النمط 1 → أخماج ناكسة، بلا قيح، تأخّر انفصال الحبل السرّي.)' },
              { en: '<strong>Transmigration (diapedesis)</strong> — squeezing between endothelial cells (PECAM-1/CD31) through the basement membrane.', ar: '<strong>الانسلال (diapedesis)</strong> — العبور بين الخلايا البطانية (PECAM-1/CD31) عبر الغشاء القاعدي.' },
              { en: '<strong>Chemotaxis</strong> — migration along gradients of C5a, LTB4, bacterial N-formyl peptides, IL-8 (CXCL8).', ar: '<strong>الانجذاب الكيميائي</strong> — هجرة وفق تدرّجات C5a، LTB4، ببتيدات جرثومية N-formyl، IL-8 (CXCL8).' },
              { en: '<strong>Phagocytosis & killing</strong> — recognition (opsonins: IgG, C3b, collectins) → engulfment → phagolysosome → killing by <strong>ROS (NADPH oxidase respiratory burst, MPO → HOCl)</strong> and O₂-independent enzymes (lysozyme, defensins). (NADPH-oxidase defect = Chronic Granulomatous Disease.)', ar: '<strong>البلعمة والقتل</strong> — تعرّف (طاهيات: IgG، C3b، collectins) → ابتلاع → جسيم بلعمي حالّ → قتل بـ<strong>ROS (انفجار NADPH oxidase التنفّسي، MPO → HOCl)</strong> وإنزيمات مستقلّة عن O₂ (ليزوزيم، ديفنسينات). (عيب NADPH-oxidase = الداء الحبيبي المزمن.)' }
            ]},
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Timing of infiltrate:</strong> neutrophils dominate the first 6–24 h, then monocytes/macrophages at 24–48 h (neutrophils are short-lived and apoptose).', ar: '<strong>توقيت الارتشاح:</strong> العَدِلات تسيطر أول 6–24 سا، ثم الوحيدات/البلاعم عند 24–48 سا (العَدِلات قصيرة العمر وتستميت).' },
              { en: '<strong>The most potent oxidant, spelled out:</strong> within the phagolysosome, <strong>myeloperoxidase (MPO)</strong> combines the H₂O₂ generated by the respiratory burst with chloride (Cl⁻) to make <strong>hypochlorous acid (HOCl, bleach)</strong> — the single most bactericidal product of the neutrophil. (MPO is the actual enzyme producing it; H₂O₂ + Cl⁻ → HOCl.)', ar: '<strong>أقوى مؤكسِد بصيغته الصريحة:</strong> داخل الجسيم البلعمي الحالّ، يجمع <strong>الميلوبيروكسيداز (MPO)</strong> بين H₂O₂ الناتج عن الانفجار التنفّسي والكلوريد (Cl⁻) ليصنع <strong>حمض الهيبوكلوروز (HOCl، ماء جافيل)</strong> — أقوى نواتج العَدِلة قتلاً للجراثيم. (وMPO هو الإنزيم الفعلي المُنتِج له؛ H₂O₂ + Cl⁻ → HOCl.)' },
              { en: '<strong>NETs (neutrophil extracellular traps):</strong> activated neutrophils can extrude webs of decondensed chromatin studded with antimicrobial enzymes (elastase, MPO) that trap and kill extracellular microbes. The released DNA/histones also act as <strong>DAMPs</strong>, so excess NET formation contributes to thrombosis and tissue injury — an increasingly tested mechanism.', ar: '<strong>مصائد العَدِلات خارج الخلوية (NETs):</strong> تستطيع العَدِلات المُفعَّلة قذف شِباك من الكروماتين المُفكَّك مرصّعة بإنزيمات مضادّة للميكروبات (إيلاستاز، MPO) تحبس الميكروبات خارج الخلوية وتقتلها. والدنا/الهيستونات المتحرّرة تعمل أيضاً كـ<strong>DAMPs</strong>، لذا يسهم فرط تشكّل NETs في الخثار وأذية النسيج — وهي آلية يتزايد السؤال عنها.' }
            ]}
          ]
        },
        {
          type: 'table', hy: '★★ الوسائط الكيميائية — احفظها',
          caption: { en: 'Chemical mediators of inflammation', ar: 'الوسائط الكيميائية للالتهاب' },
          headers: [ { en: 'Mediator', ar: 'الوسيط' }, { en: 'Source', ar: 'المصدر' }, { en: 'Main action', ar: 'الفعل الرئيسي' } ],
          rows: [
            [ { en: 'Histamine', ar: 'هيستامين' }, { en: 'Mast cells, basophils, platelets', ar: 'بدينات، أسسات، صفيحات' }, { en: 'Vasodilation + ↑permeability (immediate)', ar: 'توسّع + ↑نفوذية (فوري)' } ],
            [ { en: 'Serotonin', ar: 'سيروتونين' }, { en: 'Platelets', ar: 'صفيحات' }, { en: 'Vasoconstriction / permeability', ar: 'تضيّق وعائي/نفوذية' } ],
            [ { en: 'Prostaglandins', ar: 'بروستاغلاندينات' }, { en: 'COX from membrane arachidonic acid', ar: 'COX من حمض الأراكيدونيك الغشائي' }, { en: 'Vasodilation, PAIN, FEVER (PGE2)', ar: 'توسّع، ألم، حمّى (PGE2)' } ],
            [ { en: 'Leukotrienes (LTB4 / C4,D4,E4)', ar: 'ليكوترينات' }, { en: 'LOX (5-lipoxygenase)', ar: 'LOX (5-ليبوكسيجيناز)' }, { en: 'LTB4 chemotaxis; C/D/E4 = bronchospasm + ↑permeability', ar: 'LTB4 انجذاب؛ C/D/E4 = تشنّج قصبي + ↑نفوذية' } ],
            [ { en: 'Bradykinin (kinin system)', ar: 'براديكينين' }, { en: 'Kininogen via kallikrein', ar: 'كينينوجين عبر كاليكرئين' }, { en: 'Vasodilation, ↑permeability, PAIN', ar: 'توسّع، ↑نفوذية، ألم' } ],
            [ { en: 'Complement (C3a, C5a)', ar: 'متمّمة (C3a، C5a)' }, { en: 'Plasma (liver)', ar: 'بلازما (الكبد)' }, { en: 'Anaphylatoxins (mast-cell degran.); C5a chemotaxis; C3b opsonin; MAC C5–9 lysis', ar: 'السمّيات التأقّية (anaphylatoxins) (تحبّب البدينات)؛ C5a انجذاب؛ C3b طاهٍ؛ MAC C5–9 انحلال' } ],
            [ { en: 'TNF-α & IL-1', ar: 'TNF-α وIL-1' }, { en: 'Macrophages', ar: 'بلاعم' }, { en: 'Endothelial activation, fever, acute-phase, cachexia (TNF)', ar: 'تفعيل بطاني، حمّى، طور حاد، دنف (TNF)' } ],
            [ { en: 'IL-6', ar: 'IL-6' }, { en: 'Macrophages, T cells', ar: 'بلاعم، خلايا T' }, { en: 'Major acute-phase protein inducer (CRP, fibrinogen, hepcidin)', ar: 'أهم مُحرِّض لبروتينات الطور الحاد (CRP، فيبرينوجين، هيبسيدين)' } ],
            [ { en: 'IL-8 (CXCL8)', ar: 'IL-8 (CXCL8)' }, { en: 'Macrophages, endothelium', ar: 'بلاعم، بطانة' }, { en: 'Neutrophil chemotaxis & activation', ar: 'انجذاب وتفعيل العَدِلات' } ],
            [ { en: 'Nitric oxide (NO)', ar: 'أكسيد النتريك (NO)' }, { en: 'Endothelium, macrophages', ar: 'بطانة، بلاعم' }, { en: 'Vasodilation, microbial killing', ar: 'توسّع وعائي، قتل جرثومي' } ],
            [ { en: 'PAF', ar: 'عامل تنشيط الصفيحات' }, { en: 'Many cells', ar: 'خلايا عديدة' }, { en: 'Platelet aggregation, vaso/bronchoactive, adhesion', ar: 'تكدّس صفيحات، وعائي/قصبي، التصاق' } ]
          ]
        },
        {
          type: 'table', hy: '★ الأنماط الشكلية للالتهاب الحاد',
          caption: { en: 'Morphologic patterns of acute inflammation', ar: 'الأنماط الشكلية للالتهاب الحاد' },
          headers: [ { en: 'Pattern', ar: 'النمط' }, { en: 'Nature of the exudate', ar: 'طبيعة النضحة' }, { en: 'Classic example', ar: 'مثال كلاسيكي' } ],
          rows: [
            [ { en: 'Serous', ar: 'مصلي' }, { en: 'Thin, watery, protein-poor effusion (low cellularity)', ar: 'انصباب رقيق مائي فقير بالبروتين (قليل الخلوية)' }, { en: 'Skin blister (burn/friction), early effusions, viral pleuritis/peritonitis', ar: 'فقّاعة الجلد (حرق/احتكاك)، الانصبابات الباكرة، التهاب جنبة/بريتوان فيروسي' } ],
            [ { en: 'Fibrinous', ar: 'فيبريني' }, { en: 'Fibrin-rich exudate when permeability lets large fibrinogen escape; may organize into scar/adhesions', ar: 'نضحة غنية بالفيبرين حين تسمح النفوذية بخروج الفيبرينوجين الكبير؛ قد تتنظّم إلى ندبة/التصاقات' }, { en: 'Fibrinous pericarditis ("bread-and-butter"), pleuritis', ar: 'التهاب التامور الفيبريني («الخبز والزبدة»)، التهاب الجنبة' } ],
            [ { en: 'Suppurative / purulent', ar: 'قيحي' }, { en: 'Pus = neutrophils + necrotic debris + edema; a walled-off collection = abscess', ar: 'قيح = عَدِلات + فُتات نخري + وذمة؛ والتجمّع المُحاط = خرّاج' }, { en: 'Abscess, acute appendicitis, pyogenic (staph) infection', ar: 'خرّاج، التهاب الزائدة الحاد، عدوى مقيّحة (عنقوديات)' } ],
            [ { en: 'Ulcer', ar: 'قرحة/تقرّح' }, { en: 'Local excavation/sloughing of inflamed necrotic surface epithelium', ar: 'تنقّر/انسلاخ موضعي لظهارة سطحية ملتهبة نخرية' }, { en: 'Peptic ulcer, aphthous mouth ulcer, lower-limb venous ulcer', ar: 'قرحة هضمية، قرحة فموية قلاعية، قرحة وريدية بالطرف السفلي' } ],
            [ { en: 'Pseudomembranous (membranous)', ar: 'غشائي كاذب' }, { en: 'Sloughed epithelium + fibrinopurulent exudate forming an adherent "membrane"', ar: 'ظهارة منسلخة + نضحة فيبرينية قيحية تشكّل «غشاءً» ملتصقاً' }, { en: 'C. difficile colitis; diphtheria pharyngitis', ar: 'التهاب القولون بالمطثّية العسيرة C. difficile؛ التهاب البلعوم بالخُناق' } ]
          ]
        },
        {
          type: 'info-box', variant: 'success', hy: '★ المسارات والمصائر',
          html: {
            en: '<strong>Arachidonic acid pathways:</strong> phospholipase A₂ liberates arachidonic acid (blocked by <strong>steroids</strong>); then <strong>COX</strong> → prostaglandins/thromboxane (blocked by <strong>NSAIDs/aspirin</strong>) and <strong>5-LOX</strong> → leukotrienes (blocked by zileuton; montelukast blocks receptors). <strong>Outcomes of acute inflammation:</strong> (1) complete <em>resolution</em> (best); (2) <em>healing by fibrosis/scar</em>; (3) <em>abscess</em> formation; (4) progression to <em>chronic</em> inflammation. <strong>Resolution is ACTIVE, not just "shutting off":</strong> the same arachidonic-acid machinery switches to make pro-resolving lipid mediators — <strong>lipoxins</strong> (which brake further neutrophil recruitment) and the omega-3–derived <strong>resolvins and protectins</strong>. In parallel, macrophages undergo a phenotype switch and clear apoptotic neutrophils by <strong>efferocytosis</strong>, terminating the response and restoring tissue homeostasis.',
            ar: '<strong>مسارات حمض الأراكيدونيك:</strong> الفوسفوليباز A₂ يحرّر حمض الأراكيدونيك (تحصره <strong>الستيرويدات</strong>)؛ ثم <strong>COX</strong> → بروستاغلاندينات/ثرومبوكسان (تحصرها <strong>NSAIDs/الأسبرين</strong>) و<strong>5-LOX</strong> → ليكوترينات (يحصرها زيليوتون؛ ومونتيلوكاست يحصر المستقبلات). <strong>مصائر الالتهاب الحاد:</strong> (1) <em>زوال</em> كامل (الأفضل)؛ (2) <em>التئام بتليّف/ندبة</em>؛ (3) تشكّل <em>خرّاج</em>؛ (4) تطوّر إلى التهاب <em>مزمن</em>. <strong>والزوال عملية فعّالة لا مجرّد «إطفاء»:</strong> تتحوّل آلة حمض الأراكيدونيك نفسها لصنع وسائط دهنية مُعزِّزة للزوال — <strong>الليبوكسينات (lipoxins)</strong> (تكبح مزيداً من تجنيد العَدِلات) و<strong>الريزولفينات (resolvins) والبروتكتينات</strong> المشتقّة من أوميغا-3. وبالتوازي تخضع البلاعم لتبديل نمطي وتُصفّي العَدِلات الاستماتية عبر <strong>التهام الخلايا المُستماتة / ابتلاع الخلايا الاستماتية (efferocytosis)</strong>، فينتهي التفاعل ويُستعاد اتزان النسيج.'
          }
        }
      ]
    },

    /* ===================== 6) الالتهاب المزمن والحُبيبي ===================== */
    {
      id: 'chronic',
      title: { en: 'Chronic & Granulomatous Inflammation', ar: 'الالتهاب المزمن والحُبيبي' },
      intro: {
        en: 'Chronic inflammation is prolonged inflammation in which active inflammation, tissue destruction, and repair proceed simultaneously. It follows persistent infection, hypersensitivity, or prolonged toxic exposure.',
        ar: 'الالتهاب المزمن هو التهاب مطوّل يجري فيه الالتهاب الفعّال والتخريب النسيجي والإصلاح في آنٍ معاً. ويتلو إنتاناً مستمراً أو فرط حساسية أو تعرّضاً سُمّياً مطوّلاً.'
      },
      blocks: [
        {
          type: 'compare-grid',
          cards: [
            { variant: 'acute', title: { en: 'Acute inflammation', ar: 'التهاب حاد' },
              blocks: [{ type: 'list', style: 'fancy', items: [
                { en: 'Onset minutes–hours; short duration', ar: 'بدء دقائق–ساعات؛ مدّة قصيرة' },
                { en: 'Neutrophils predominate', ar: 'تسيطر العَدِلات' },
                { en: 'Prominent vascular changes & exudate; mild/self-limited tissue injury', ar: 'تغيّرات وعائية ونضحة بارزة؛ أذية نسيجية خفيفة/محدودة ذاتياً' }
              ]}] },
            { variant: 'chronic', title: { en: 'Chronic inflammation', ar: 'التهاب مزمن' },
              blocks: [{ type: 'list', style: 'fancy', items: [
                { en: 'Insidious onset; lasts weeks–years', ar: 'بدء ماكر؛ يدوم أسابيع–سنوات' },
                { en: 'Macrophages, lymphocytes, plasma cells', ar: 'بلاعم، لمفاويات، خلايا بلازمية' },
                { en: 'Tissue destruction + angiogenesis + fibrosis together', ar: 'تخريب نسيجي + تولّد أوعية + تليّف معاً' }
              ]}] }
          ]
        },
        {
          type: 'card', hy: '★ خلايا الالتهاب المزمن',
          title: { en: 'Cells & their roles', ar: 'الخلايا وأدوارها' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Macrophage = central player</strong> (from blood monocytes; tissue-resident forms = Kupffer/liver, microglia/CNS, alveolar/lung, osteoclasts/bone). <strong>M1 (classical)</strong> activation by IFN-γ/LPS → microbicidal, ROS/NO, IL-1/IL-12; <strong>M2 (alternative)</strong> by IL-4/IL-13 → repair, fibrosis, anti-inflammatory IL-10/TGF-β.', ar: '<strong>البلعم = اللاعب المحوري</strong> (من وحيدات الدم؛ الأشكال المقيمة = Kupffer/كبد، الدبق الصغير/الجهاز العصبي، السنخية/رئة، ناقضات العظم/عظم). التفعيل <strong>M1 (التقليدي)</strong> بـ IFN-γ/LPS → قاتل للجراثيم، ROS/NO، IL-1/IL-12؛ و<strong>M2 (البديل)</strong> بـ IL-4/IL-13 → إصلاح، تليّف، مضاد التهاب IL-10/TGF-β.' },
              { en: '<strong>Lymphocytes:</strong> T cells (CD4 helper subsets Th1/Th2/Th17, CD8 cytotoxic) and B cells/plasma cells (antibodies). Macrophages and T cells amplify each other (IFN-γ ↔ IL-12) — a self-perpetuating loop.', ar: '<strong>اللمفاويات:</strong> خلايا T (مساعدة CD4 بأنماط Th1/Th2/Th17، CD8 سامّة) وخلايا B/بلازمية (أضداد). والبلاعم وخلايا T يضخّم بعضها بعضاً (IFN-γ ↔ IL-12) — حلقة ذاتية الديمومة.' },
              { en: '<strong>Eosinophils</strong> in parasitic infections & allergy (major basic protein); <strong>mast cells</strong> in IgE reactions; <strong>plasma cells</strong> mark chronicity.', ar: '<strong>الحمضات</strong> في الأخماج الطفيلية والتحسّس (البروتين القاعدي الرئيسي)؛ و<strong>البدينات</strong> في تفاعلات IgE؛ و<strong>الخلايا البلازمية</strong> تدلّ على الإزمان.' }
            ]}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ الالتهاب الحُبيبي',
          title: { en: 'Granulomatous inflammation', ar: 'الالتهاب الحُبيبي' },
          blocks: [
            { type: 'paragraph', html: {
              en: 'A <strong>granuloma</strong> is a focal collection of activated macrophages transformed into <strong>epithelioid cells</strong> (pink, abundant cytoplasm), often rimmed by lymphocytes and fused into <strong>multinucleated giant cells</strong> (Langhans = peripheral horseshoe nuclei; foreign-body = haphazard nuclei). It is a Th1/IFN-γ–driven response to indigestible agents or persistent T-cell stimulation.',
              ar: '<strong>الورم الحبيبي</strong> تجمّع بؤري لبلاعم مُفعَّلة متحوّلة إلى <strong>خلايا ظهارانية</strong> (وردية، سيتوبلازم وفير)، يحفّها غالباً لمفاويات وتندمج في <strong>خلايا عملاقة عديدة النوى (multinucleated giant cells)</strong> (Langhans = نوى محيطية بشكل حدوة؛ جسم أجنبي = نوى عشوائية). وهو استجابة يقودها Th1/IFN-γ لعوامل غير قابلة للهضم أو تنبيه T مستمرّ.'
            }},
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Caseating</strong> (central necrosis) → think <strong>TB</strong> (and systemic fungi). <strong>Non-caseating</strong> → sarcoidosis, Crohn disease, foreign body, berylliosis, cat-scratch (stellate). Confirm TB with acid-fast stain/culture/PCR.', ar: '<strong>متجبّن</strong> (نخر مركزي) → فكّر بـ<strong>السل</strong> (والفطور الجهازية). و<strong>غير متجبّن</strong> → الساركويد، داء كرون، جسم أجنبي، التبريّل، خدش القطّة (نجمي). أكّد السل بالصباغ الصامد للحمض/الزرع/PCR.' },
              { en: '<strong>Inclusions & stains (classic associations):</strong> the non-caseating granulomas of <strong>sarcoidosis</strong> may contain <strong>asteroid bodies</strong> (star-shaped cytoplasmic inclusions in giant cells) and <strong>Schaumann bodies</strong> (laminated calcium/protein concretions) — suggestive, not specific. For suspected <strong>fungal</strong> granulomas the organisms are highlighted by <strong>silver stains — GMS (Gomori methenamine-silver) and PAS</strong>, whereas mycobacteria need acid-fast (Ziehl-Neelsen). Always pair the morphology with the right special stain.', ar: '<strong>الأجسام المُحتواة والأصبغة (ارتباطات كلاسيكية):</strong> قد تحوي الأورام الحبيبية غير المتجبّنة في <strong>الساركويد</strong> <strong>أجساماً نجمية (asteroid bodies)</strong> (محتويات سيتوبلازمية نجمية الشكل داخل الخلايا العملاقة) و<strong>أجسام شومان (Schaumann bodies)</strong> (تكلّسات بروتينية/كلسية مصفّحة) — موحية لا نوعية. ولأجل الأورام الحبيبية <strong>الفطرية</strong> المشتبهة تُبرَز العضويات بـ<strong>أصبغة الفضة — GMS (فضة الميثينامين لغوموري) وPAS</strong>، بينما تحتاج المتفطّرات الصباغ الصامد للحمض (Ziehl-Neelsen). اقرن الشكل دائماً بالصباغ الخاصّ المناسب.' },
              { en: '<strong>Granuloma formation requires:</strong> IFN-γ (Th1), IL-12, and TNF — which is why anti-TNF biologics (e.g., infliximab) <em>reactivate latent TB</em> (screen before starting). Defects in the IL-12/IFN-γ axis → disseminated mycobacterial disease.', ar: '<strong>تشكّل الورم الحبيبي يتطلّب:</strong> IFN-γ (Th1)، IL-12، وTNF — ولهذا تُعيد مضادّات TNF الحيوية (مثل إنفليكسيماب) <em>تنشيط السل الكامن</em> (افحص قبل البدء). وعيوب محور IL-12/IFN-γ → داء فطري متفطّر منتشر.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'warning',
          html: {
            en: '<strong>Systemic effects (acute-phase response):</strong> fever (IL-1, IL-6, TNF, PGE2 raise the hypothalamic set-point), leukocytosis (left shift; neutrophilia in bacterial, lymphocytosis in viral, eosinophilia in parasitic/allergic), ↑acute-phase proteins (CRP, fibrinogen → ↑ESR; serum amyloid A → can cause secondary AA amyloidosis), and ↑hepcidin → anemia of chronic disease. Sepsis is the dysregulated extreme.',
            ar: '<strong>التأثيرات الجهازية (استجابة الطور الحاد):</strong> حمّى (IL-1، IL-6، TNF، PGE2 ترفع نقطة الضبط في الوطاء)، كثرة كريات بيض (انزياح أيسر؛ عَدِلات في الجرثومي، لمفاويات في الفيروسي، حمضات في الطفيلي/التحسّسي)، ↑بروتينات الطور الحاد (CRP، فيبرينوجين → ↑ESR؛ والأميلويد المصلي A → قد يسبّب داء نشواني ثانوي AA)، و↑هيبسيدين → فقر دم الأمراض المزمنة. والإنتان هو الطرف المختلّ التنظيم.'
          }
        }
      ]
    },

    /* ===================== 7) الإصلاح والالتئام ===================== */
    {
      id: 'repair',
      title: { en: 'Tissue Repair & Wound Healing', ar: 'إصلاح الأنسجة والتئام الجروح' },
      intro: {
        en: 'Repair restores tissue by regeneration (when cells can divide and the framework survives) and/or replacement by a connective-tissue scar. The balance depends on the proliferative capacity of the cells and the integrity of the stroma/basement membrane. (Surgical wound healing is detailed in the Wound Healing module.)',
        ar: 'يستعيد الإصلاح النسيج بالتجدّد (حين تقدر الخلايا على الانقسام ويبقى الهيكل) و/أو الاستبدال بندبة نسيج ضام. ويعتمد التوازن على القدرة التكاثرية للخلايا وسلامة الستروما/الغشاء القاعدي. (التئام الجرح الجراحي مفصّل في وحدة التئام الجروح.)'
      },
      blocks: [
        {
          type: 'table', hy: '★ قدرة الخلايا على التجدّد',
          caption: { en: 'Regenerative capacity of cell types', ar: 'القدرة التجدّدية لأنواع الخلايا' },
          headers: [ { en: 'Type', ar: 'النوع' }, { en: 'Cycle', ar: 'الدورة' }, { en: 'Examples', ar: 'أمثلة' } ],
          rows: [
            [ { en: 'Labile', ar: 'لابيلة (دائمة الانقسام)' }, { en: 'Continuously cycling (stem-cell driven)', ar: 'تنقسم باستمرار (تقودها خلايا جذعية)' }, { en: 'Surface/gut/skin epithelium, bone marrow, germ cells', ar: 'الظهارة السطحية/المعوية/الجلدية، نقي العظم، الخلايا الجنسية' } ],
            [ { en: 'Stable', ar: 'مستقرّة' }, { en: 'Quiescent (G0); divide if stimulated', ar: 'هاجعة (G0)؛ تنقسم عند التحريض' }, { en: 'Hepatocytes, renal tubules, endothelium, fibroblasts, smooth muscle', ar: 'خلايا الكبد، أنابيب الكلية، البطانة، الأرومات الليفية، العضل الأملس' } ],
            [ { en: 'Permanent', ar: 'دائمة' }, { en: 'Cannot re-enter cycle → heal by scar', ar: 'لا تعود للدورة → تلتئم بندبة' }, { en: 'Neurons, cardiac muscle, skeletal muscle', ar: 'العصبونات، العضلة القلبية، العضل الهيكلي' } ]
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ مراحل الالتئام',
          title: { en: 'Phases of healing', ar: 'مراحل الالتئام' },
          blocks: [
            { type: 'ordered-list', items: [
              { en: '<strong>Hemostasis (immediate):</strong> vasoconstriction + platelet plug + fibrin clot (scaffold). Platelets release PDGF, TGF-β.', ar: '<strong>الإرقاء (فوري):</strong> تضيّق وعائي + سدادة صفيحية + خثرة فيبرين (سقالة). والصفيحات تحرّر PDGF، TGF-β.' },
              { en: '<strong>Inflammation (0–3 days):</strong> neutrophils (debride) then macrophages (key — clear debris, secrete growth factors, orchestrate the switch to repair).', ar: '<strong>الالتهاب (0–3 أيام):</strong> عَدِلات (تنضير) ثم بلاعم (مفتاح — تنظّف الفُتات، تفرز عوامل النمو، تنسّق التحوّل للإصلاح).' },
              { en: '<strong>Proliferation (3–21 days):</strong> <em>granulation tissue</em> forms — angiogenesis (new vessels, VEGF) + fibroblast migration + provisional matrix (fibronectin, type III collagen). Re-epithelialization from wound edges.', ar: '<strong>التكاثر (3–21 يوماً):</strong> يتشكّل <em>النسيج الحُبيبي</em> — تولّد أوعية (VEGF) + هجرة أرومات ليفية + قالب مؤقّت (فيبرونكتين، كولاجين III). وإعادة تظهّر من حواف الجرح.' },
              { en: '<strong>Maturation/remodeling (weeks–months–up to a year):</strong> <em>type III collagen replaced by stronger type I</em> (matrix metalloproteinases remodel; need zinc); cross-linking ↑; vessels regress (scar pales); myofibroblasts contract the wound.', ar: '<strong>النضج/إعادة التشكّل (أسابيع–أشهر–حتى سنة):</strong> <em>يُستبدَل كولاجين III بالأقوى كولاجين I</em> (ميتالوبروتيازات القالب تعيد التشكيل؛ تحتاج زنك)؛ ↑التصالب؛ تتراجع الأوعية (تشحب الندبة)؛ والأرومات الليفية العضلية تقلّص الجرح.' }
            ]},
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Tensile strength:</strong> ~10% at 1 week (sutures matter), rises rapidly weeks 1–4, and plateaus at ~<strong>70–80% of original, never 100%</strong>.', ar: '<strong>المتانة الشدّية:</strong> ~10% بأسبوع (الغُرز مهمّة)، ترتفع سريعاً بالأسابيع 1–4، وتستقرّ عند ~<strong>70–80% من الأصلية، لا 100% أبداً</strong>.' },
              { en: '<strong>Why suture-removal timing matters:</strong> in the FIRST few days the wound has only about <strong>3–5%</strong> of normal tensile strength (held almost entirely by the sutures), which is why early suture removal risks dehiscence. <strong>Collagen content peaks around week 3</strong>, yet tensile strength keeps climbing for months afterward — because <em>remodeling</em> (type III → I, increased cross-linking, fibril reorganization), not more collagen, is what adds the late strength.', ar: '<strong>لماذا يهمّ توقيت نزع الغُرز:</strong> في الأيام الأولى لا تملك الجرح إلا نحو <strong>3–5%</strong> من المتانة الطبيعية (تحملها الغُرز كلّها تقريباً)، ولذا فإنّ نزع الغُرز الباكر يهدّد بالتفزّر. و<strong>يبلغ محتوى الكولاجين ذروته نحو الأسبوع الثالث</strong>، ومع ذلك تستمرّ المتانة الشدّية بالارتفاع أشهراً بعده — لأنّ <em>إعادة التشكّل</em> (III ← I، زيادة التصالب، إعادة تنظيم الليّفات) لا زيادة الكولاجين هي ما يضيف المتانة المتأخّرة.' }
            ]}
          ]
        },
        {
          type: 'table', hy: '★ أنواع الكولاجين — يُسأل',
          caption: { en: 'Collagen types (high-yield)', ar: 'أنواع الكولاجين (عالية العائد)' },
          headers: [ { en: 'Type', ar: 'النوع' }, { en: 'Location / role', ar: 'الموقع/الدور' } ],
          rows: [
            [ { en: 'I', ar: 'I' }, { en: 'Bone, skin, tendon, mature scar (most abundant; "bONE")', ar: 'عظم، جلد، وتر، الندبة الناضجة (الأوفر)' } ],
            [ { en: 'II', ar: 'II' }, { en: 'Cartilage (incl. vitreous, nucleus pulposus) ("carTWOlage")', ar: 'غضروف (يشمل الزجاجية، النواة اللبّية)' } ],
            [ { en: 'III (reticulin)', ar: 'III (شبكي)' }, { en: 'Granulation tissue, blood vessels, uterus, skin (early wound); ↓ in Ehlers-Danlos vascular type', ar: 'النسيج الحبيبي، الأوعية، الرحم، الجلد (الجرح الباكر)؛ ↓ في إهلر-دانلوس الوعائي' } ],
            [ { en: 'IV', ar: 'IV' }, { en: 'Basement membrane (sheet); target in Alport & Goodpasture', ar: 'الغشاء القاعدي (صفيحة)؛ هدف في ألبورت وغودباتشر' } ]
          ]
        },
        {
          type: 'info-box', variant: 'success', hy: '★ النيّة الأولية مقابل الثانوية',
          html: {
            en: '<strong>Primary intention</strong> (first): clean, sutured wound with apposed edges → minimal granulation, small scar, fast (e.g., a surgical incision). <strong>Secondary intention</strong>: large/contaminated/tissue-loss wound left open → heals by abundant granulation, marked <strong>wound contraction (myofibroblasts)</strong>, and a larger scar (e.g., ulcer, infected wound). <strong>Tertiary (delayed primary)</strong>: deliberately left open then closed later once infection risk falls.',
            ar: '<strong>النيّة الأولية</strong> (الأولى): جرح نظيف مَخيط بحواف متقاربة → تحبّب قليل، ندبة صغيرة، سريع (مثل شقّ جراحي). و<strong>النيّة الثانوية</strong>: جرح كبير/ملوّث/بفقد نسيج يُترك مفتوحاً → يلتئم بتحبّب غزير و<strong>تقلّص جرح ملحوظ (أرومات ليفية عضلية)</strong> وندبة أكبر (مثل القرحة، الجرح المُخمَج). و<strong>الثالثية (أولية مؤجّلة)</strong>: يُترك مفتوحاً عمداً ثم يُغلق لاحقاً حين يقلّ خطر الإنتان.'
          }
        },
        {
          type: 'table', hy: '★ عوامل النمو + معيقات الالتئام',
          caption: { en: 'Growth factors & factors impairing healing', ar: 'عوامل النمو ومعيقات الالتئام' },
          headers: [ { en: 'Item', ar: 'البند' }, { en: 'Role / effect', ar: 'الدور/الأثر' } ],
          rows: [
            [ { en: 'TGF-β', ar: 'TGF-β' }, { en: 'Fibrosis & collagen ↑, anti-inflammatory; key scarring factor', ar: 'تليّف وكولاجين ↑، مضاد التهاب؛ عامل التندّب الرئيسي' } ],
            [ { en: 'VEGF / FGF', ar: 'VEGF / FGF' }, { en: 'Angiogenesis', ar: 'تولّد الأوعية' } ],
            [ { en: 'PDGF / EGF', ar: 'PDGF / EGF' }, { en: 'Fibroblast & epithelial proliferation, chemotaxis', ar: 'تكاثر الأرومات والظهارة، انجذاب' } ],
            [ { en: 'Infection (most common cause of delay)', ar: 'الإنتان (أشيع سبب للتأخّر)' }, { en: 'Prolongs inflammation, tissue damage', ar: 'يُطيل الالتهاب، أذية نسيجية' } ],
            [ { en: 'Diabetes / ischemia / hypoxia', ar: 'سكري/إقفار/نقص أكسجة' }, { en: 'Poor perfusion & immunity; O₂ needed for collagen', ar: 'تروية ومناعة ضعيفة؛ O₂ لازم للكولاجين' } ],
            [ { en: 'Glucocorticoids', ar: 'قشرانيات سكرية' }, { en: 'Inhibit collagen synthesis & inflammation (vitamin A counters)', ar: 'تثبّط اصطناع الكولاجين والالتهاب (فيتامين A يعاكس)' } ],
            [ { en: 'Vitamin C deficiency', ar: 'عوز فيتامين C' }, { en: 'No collagen cross-linking (scurvy)', ar: 'لا تصالب للكولاجين (الإسقربوط)' } ],
            [ { en: 'Zinc / protein deficiency', ar: 'عوز زنك/بروتين' }, { en: 'Zinc cofactor for MMPs; protein for matrix', ar: 'الزنك معامل لـ MMPs؛ البروتين للقالب' } ],
            [ { en: 'Foreign body, tension, denervation, age', ar: 'جسم أجنبي، شدّ، فقد تعصيب، عمر' }, { en: 'Mechanical/local impediments to closure', ar: 'عوائق ميكانيكية/موضعية للإغلاق' } ]
          ]
        },
        {
          type: 'info-box', variant: 'success', hy: '★ معاملات اصطناع الكولاجين بدقّة',
          html: {
            en: '<strong>Cofactors of collagen synthesis (know the exact steps):</strong> <strong>vitamin C (ascorbate)</strong> is the cofactor for <strong>prolyl and lysyl hydroxylase</strong>, the enzymes that hydroxylate proline/lysine so the triple helix can form and become stable — its deficiency causes <strong>scurvy</strong> (poor wound healing, bleeding gums). Separately, the EXTRAcellular cross-linking of collagen (and elastin) is done by <strong>lysyl oxidase, a copper-dependent enzyme</strong>: copper deficiency therefore weakens connective tissue, as in <strong>Menkes disease</strong> (defective copper transport → brittle hair, vascular/skeletal fragility), and lysyl-hydroxylase or related defects underlie <strong>Ehlers-Danlos</strong> (classic/kyphoscoliotic types). So vitamin C works INSIDE the cell (hydroxylation) and copper-dependent lysyl oxidase works OUTSIDE (cross-linking) — two different, separately testable steps.',
            ar: '<strong>معاملات اصطناع الكولاجين (احفظ الخطوات بدقّة):</strong> <strong>فيتامين C (الأسكوربات)</strong> هو معامل <strong>هيدروكسيلاز البرولين والليزين (prolyl/lysyl hydroxylase)</strong>، وهي الإنزيمات التي تُضيف مجموعة هيدروكسيل إلى البرولين/الليزين (hydroxylation) لِيتشكّل الحلزون الثلاثي ويثبت — وعوزه يسبّب <strong>الإسقربوط</strong> (التئام جروح رديء، نزف لثة). وبشكل منفصل، يتمّ <strong>التصالب</strong> خارج الخلوي للكولاجين (والإيلاستين) بإنزيم <strong>الليزيل أكسيداز (lysyl oxidase) المعتمد على النحاس</strong>: لذا يُضعف عوز النحاس النسيج الضامّ كما في <strong>داء مِنكِس (Menkes)</strong> (خلل نقل النحاس → شعر هشّ، هشاشة وعائية/هيكلية)، وعيوب هيدروكسيلاز الليزين أو ما يرتبط بها تكمن خلف <strong>إهلر-دانلوس (Ehlers-Danlos)</strong> (الأنماط الكلاسيكية/الحدابية الجنفية). فيعمل فيتامين C <em>داخل</em> الخلية (الهيدروكسلة hydroxylation) ويعمل الليزيل أكسيداز المعتمد على النحاس <em>خارجها</em> (التصالب) — خطوتان مختلفتان يُسأل عن كلٍّ منهما على حدة.'
          }
        },
        {
          type: 'info-box', variant: 'danger',
          html: {
            en: '<strong>Aberrant healing:</strong> <strong>Hypertrophic scar</strong> = excess collagen WITHIN original wound borders, may regress. <strong>Keloid</strong> = collagen (esp. type III) extends BEYOND the wound, does not regress, recurs after excision; genetic predisposition, common in darker skin and earlobes/sternum. <strong>Contracture</strong> = exaggerated contraction limiting motion (classic over burns/joints). <strong>Dehiscence</strong> = wound bursting (↑ with infection, obesity, ↑intra-abdominal pressure). <strong>Chronic non-healing ulcer</strong> can undergo malignant change (Marjolin ulcer = SCC).',
            ar: '<strong>الالتئام الشاذ:</strong> <strong>الندبة الضخامية</strong> = كولاجين زائد ضمن حدود الجرح الأصلية، قد تتراجع. و<strong>الجُدرة (keloid)</strong> = كولاجين (خاصة III) يتجاوز الجرح، لا يتراجع، وينكس بعد الاستئصال؛ استعداد وراثي، شائع في البشرة الداكنة وشحمة الأذن/القصّ. و<strong>التقفّع (contracture)</strong> = تقلّص مبالغ يقيّد الحركة (كلاسيكياً فوق الحروق/المفاصل). و<strong>التفزّر (dehiscence)</strong> = انفتاق الجرح (↑مع الإنتان والبدانة و↑الضغط داخل البطن). والقرحة المزمنة غير الملتئمة قد تتحوّل خبيثة (قرحة Marjolin = سرطانة شائكة).'
          }
        }
      ]
    },

    /* ===================== 8) الأورام والتسمية ===================== */
    {
      id: 'neoplasia',
      title: { en: 'Neoplasia — Nomenclature & Behavior', ar: 'الأورام — التسمية والسلوك' },
      intro: {
        en: 'A neoplasm ("new growth") is an abnormal, autonomous, unregulated clonal proliferation that persists after the inciting stimulus is removed. Distinguishing benign from malignant is the central diagnostic task and drives every decision.',
        ar: 'الورم («نمو جديد») تكاثر نسيلي غير طبيعي مستقلّ غير منضبط يدوم بعد إزالة المحرّض. والتمييز بين السليم والخبيث هو المهمة التشخيصية المحورية ويقود كل قرار.'
      },
      blocks: [
        {
          type: 'table', hy: '★★ سليم مقابل خبيث — يُسأل كثيراً',
          caption: { en: 'Benign vs malignant', ar: 'سليم مقابل خبيث' },
          headers: [ { en: 'Feature', ar: 'الصفة' }, { en: 'Benign', ar: 'سليم' }, { en: 'Malignant', ar: 'خبيث' } ],
          rows: [
            [ { en: 'Differentiation', ar: 'التمايز' }, { en: 'Well differentiated (resembles origin)', ar: 'جيّد التمايز (يشبه المنشأ)' }, { en: 'Variable → poorly diff./anaplastic', ar: 'متغيّر → سيّئ التمايز/كشمي' } ],
            [ { en: 'Growth rate', ar: 'معدّل النمو' }, { en: 'Slow, expansile', ar: 'بطيء، توسّعي' }, { en: 'Rapid, infiltrative, erratic', ar: 'سريع، ارتشاحي، غير منتظم' } ],
            [ { en: 'Border / capsule', ar: 'الحافة/المحفظة' }, { en: 'Encapsulated, well-circumscribed', ar: 'محفظ، محدّد جيداً' }, { en: 'Invasive, irregular, no capsule', ar: 'غازٍ، غير منتظم، بلا محفظة' } ],
            [ { en: 'Basement membrane', ar: 'الغشاء القاعدي' }, { en: 'Respected', ar: 'محفوظ' }, { en: 'Breached (invasion)', ar: 'مخترَق (غزو)' } ],
            [ { en: 'Metastasis', ar: 'النقائل' }, { en: 'Never', ar: 'أبداً' }, { en: 'Hallmark of malignancy', ar: 'سمة الخباثة المميّزة' } ],
            [ { en: 'Mitoses', ar: 'الانقسامات' }, { en: 'Few, normal', ar: 'قليلة، طبيعية' }, { en: 'Many, atypical (tripolar)', ar: 'كثيرة، شاذة (ثلاثية القطب)' } ],
            [ { en: 'Nuclei', ar: 'النوى' }, { en: 'Normal N:C ratio', ar: 'نسبة نواة:هيولى طبيعية' }, { en: '↑N:C, pleomorphism, hyperchromasia, prominent nucleoli', ar: '↑نواة:هيولى، تعدّد أشكال، فرط تصبّغ، نوية بارزة' } ],
            [ { en: 'Effect / prognosis', ar: 'الأثر/الإنذار' }, { en: 'Local; usually harmless (location matters)', ar: 'موضعي؛ غالباً غير مؤذٍ (الموقع مهمّ)' }, { en: 'Local + distant; lethal if untreated', ar: 'موضعي + بعيد؛ مميت إن أُهمل' } ]
          ]
        },
        {
          type: 'card', hy: '★ التمايز والكشم',
          title: { en: 'Differentiation, anaplasia & dysplasia', ar: 'التمايز والكشم وخلل التنسّج' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Differentiation</strong> = how closely tumor cells resemble their normal counterparts (functionally & morphologically). Benign tumors are well differentiated; malignant range from well to undifferentiated.', ar: '<strong>التمايز</strong> = مدى مشابهة خلايا الورم لنظيراتها الطبيعية (وظيفياً وشكلياً). الأورام السليمة جيّدة التمايز؛ والخبيثة تتراوح من جيّد إلى غير متمايز.' },
              { en: '<strong>Anaplasia</strong> = "to form backward" = complete lack of differentiation; the hallmark of malignancy. Features: marked pleomorphism, hyperchromatic nuclei, high N:C ratio (→1:1), atypical mitoses, loss of polarity, tumor giant cells.', ar: '<strong>الكشم (anaplasia)</strong> = «التشكّل للوراء» = غياب تامّ للتمايز؛ سمة الخباثة. الصفات: تعدّد أشكال شديد، نوى مفرطة التصبّغ، نسبة نواة:هيولى عالية (→1:1)، انقسامات شاذة، فقد القطبية، خلايا ورمية عرطلة.' },
              { en: '<strong>Dysplasia</strong> = disordered (not neoplastic yet) growth — atypia confined to epithelium; graded mild/moderate/severe; <strong>carcinoma in situ</strong> = full-thickness atypia with intact basement membrane (still curable by excision).', ar: '<strong>خلل التنسّج</strong> = نمو مضطرب (ليس ورمياً بعد) — شذوذ محصور بالظهارة؛ يُدرَّج خفيف/متوسّط/شديد؛ و<strong>السرطانة اللابدة in situ</strong> = شذوذ بكامل الثخانة مع غشاء قاعدي سليم (لا تزال قابلة للشفاء بالاستئصال).' }
            ]}
          ]
        },
        {
          type: 'table', hy: '★★ التسمية — احفظ الجدول',
          caption: { en: 'Nomenclature by tissue of origin', ar: 'التسمية حسب نسيج المنشأ' },
          headers: [ { en: 'Tissue of origin', ar: 'نسيج المنشأ' }, { en: 'Benign', ar: 'سليم' }, { en: 'Malignant', ar: 'خبيث' } ],
          rows: [
            [ { en: 'Epithelial — glandular', ar: 'ظهاري — غدّي' }, { en: 'Adenoma', ar: 'ورم غدّي' }, { en: 'Adenocarcinoma', ar: 'سرطانة غدّية' } ],
            [ { en: 'Epithelial — squamous', ar: 'ظهاري — شائك' }, { en: 'Squamous papilloma', ar: 'ورم حليمي شائك' }, { en: 'Squamous cell carcinoma', ar: 'سرطانة شائكة الخلايا' } ],
            [ { en: 'Fibrous tissue', ar: 'نسيج ليفي' }, { en: 'Fibroma', ar: 'ورم ليفي' }, { en: 'Fibrosarcoma', ar: 'ساركومة ليفية' } ],
            [ { en: 'Fat', ar: 'دهن' }, { en: 'Lipoma', ar: 'ورم شحمي' }, { en: 'Liposarcoma', ar: 'ساركومة شحمية' } ],
            [ { en: 'Cartilage / bone', ar: 'غضروف/عظم' }, { en: 'Chondroma / osteoma', ar: 'ورم غضروفي/عظمي' }, { en: 'Chondrosarcoma / osteosarcoma', ar: 'ساركومة غضروفية/عظمية' } ],
            [ { en: 'Smooth / striated muscle', ar: 'عضل أملس/مخطّط' }, { en: 'Leiomyoma / rhabdomyoma', ar: 'ورم عضلي أملس/مخطّط' }, { en: 'Leiomyosarcoma / rhabdomyosarcoma', ar: 'ساركومة عضلية ملساء/مخطّطة' } ],
            [ { en: 'Blood vessels', ar: 'أوعية دموية' }, { en: 'Hemangioma', ar: 'ورم وعائي دموي' }, { en: 'Angiosarcoma', ar: 'ساركومة وعائية' } ],
            [ { en: 'Melanocytes', ar: 'خلايا ميلانينية' }, { en: 'Nevus (mole)', ar: 'وحمة (شامة)' }, { en: 'Melanoma', ar: 'ميلانوما' } ],
            [ { en: 'Glia', ar: 'دبق' }, { en: '— (low grade)', ar: '— (منخفض الدرجة)' }, { en: 'Glioma / glioblastoma', ar: 'ورم دبقي/أرومي دبقي' } ],
            [ { en: 'Lymphocytes / marrow', ar: 'لمفاويات/نقي' }, { en: '—', ar: '—' }, { en: 'Lymphoma / leukemia', ar: 'لمفومة/ابيضاض' } ]
          ]
        },
        {
          type: 'info-box', variant: 'warning', hy: '★ مزالق التسمية',
          html: {
            en: '<strong>Naming traps:</strong> "-oma" usually = benign, BUT several "-omas" are MALIGNANT: <strong>lymphoma, melanoma, seminoma, glioblastoma, mesothelioma, hepatoma (HCC)</strong>. <strong>Hamartoma</strong> = disorganized mass of mature tissue native to the site (benign, e.g., lung). <strong>Choristoma</strong> = ectopic normal tissue. <strong>Teratoma</strong> = germ-cell tumor with ≥2 germ layers (mature/benign vs immature/malignant; mature ovarian = dermoid cyst). <strong>Carcinoma</strong> = malignant epithelial; <strong>sarcoma</strong> = malignant mesenchymal. <strong>Carcinoma in situ</strong> ≠ invasive.',
            ar: '<strong>مزالق التسمية:</strong> «-oma» غالباً = سليم، لكن عدّة «-omas» خبيثة: <strong>لمفومة، ميلانوما، منوية (seminoma)، أرومي دبقي، ورم الظِّهارة المتوسّطة (mesothelioma)، سرطانة الخلية الكبدية / السرطانة الكبدية الخلوية (HCC)</strong>. و<strong>هامارتوما (hamartoma)</strong> = كتلة من نسيج ناضج أصيل في الموقع لكن مشوّهة التنظيم (سليمة، مثل الرئة). و<strong>كوريستوما (choristoma)</strong> = نسيج طبيعي هاجر إلى موقع غريب. و<strong>المسخي/تيراتوما (teratoma)</strong> = ورم خلايا جنسية بطبقتين جرثوميتين فأكثر (ناضج/سليم مقابل غير ناضج/خبيث؛ الناضج المبيضي = كيس جلداني). و<strong>السرطانة</strong> = ظهاري خبيث؛ و<strong>الساركومة</strong> = متوسّط خبيث. و<strong>السرطانة اللابدة</strong> ≠ غازية.'
          }
        },
        {
          type: 'info-box', variant: 'info', hy: '★★ الوبائيات — الأشيع مقابل الأكثر فتكاً',
          html: {
            en: '<strong>Cancer epidemiology — the "most common vs most lethal" framing (classic board split):</strong> the rank order differs depending on whether you count <em>new cases (incidence)</em> or <em>deaths (mortality)</em>. By INCIDENCE, the most common newly diagnosed cancer is <strong>prostate in men</strong> and <strong>breast in women</strong>, with <strong>lung</strong> and <strong>colorectal</strong> consistently in the top three of both sexes (excluding non-melanoma skin cancer). By MORTALITY, however, <strong>lung cancer is the #1 cause of cancer death in BOTH sexes</strong> — it kills more than the next several combined because it is usually advanced at diagnosis. <strong>Colorectal</strong> ranks among the top causes of cancer death in both men and women. The teaching point: a cancer can be very <em>common</em> yet not the top <em>killer</em> (prostate, breast — relatively good survival), whereas lung is both common and highly lethal. Note epidemiology shifts over time and by region — these are the standard exam patterns, not fixed constants.',
            ar: '<strong>وبائيات السرطان — صياغة «الأشيع مقابل الأكثر فتكاً» (انقسام كلاسيكي في البورد):</strong> يختلف ترتيب الأورام بحسب ما إذا كنّا نعدّ <em>الحالات الجديدة (الإحداث/incidence)</em> أم <em>الوفيات (mortality)</em>. فبحسب <strong>الإحداث</strong>، أشيع سرطان مُشخَّص حديثاً هو <strong>البروستات عند الرجال</strong> و<strong>الثدي عند النساء</strong>، مع وجود <strong>الرئة</strong> و<strong>القولون والمستقيم</strong> باطّراد ضمن الثلاثة الأوائل في الجنسين (باستثناء سرطان الجلد غير الميلانيني). أما بحسب <strong>الوفيات</strong> فإنّ <strong>سرطان الرئة هو السبب الأول لوفيات السرطان في كلا الجنسين</strong> — يقتل أكثر من عدّة سرطانات تالية مجتمعة لأنّه عادةً متقدّم عند التشخيص. ويُعدّ <strong>القولون والمستقيم</strong> من أعلى أسباب وفيات السرطان في الرجال والنساء معاً. والفكرة التعليمية: قد يكون السرطان <em>شائعاً</em> جداً دون أن يكون <em>القاتل</em> الأول (البروستات والثدي — نجاة جيّدة نسبياً)، بينما الرئة شائعة وفتّاكة معاً. ولاحظ أنّ الوبائيات تتبدّل عبر الزمن وبحسب المنطقة — وهذه أنماط الامتحان المعيارية لا ثوابت جامدة.'
          }
        }
      ]
    },

    /* ===================== 9) التسرطن ===================== */
    {
      id: 'carcinogenesis',
      title: { en: 'Carcinogenesis & Cancer Genetics', ar: 'التسرطن ووراثة السرطان' },
      intro: {
        en: 'Cancer is a genetic disease at the cellular level: it arises from the stepwise accumulation of mutations in four classes of regulatory genes, giving a clone a growth advantage. Nonlethal genetic damage is the heart of carcinogenesis.',
        ar: 'السرطان مرض جيني على المستوى الخلوي: ينشأ من تراكم تدريجي لطفرات في أربعة أصناف من الجينات المنظِّمة، تمنح النسيلة ميزة نمو. والأذية الجينية غير المميتة هي قلب التسرطن.'
      },
      blocks: [
        {
          type: 'table', hy: '★★ الجينات الأربعة — أساسي',
          caption: { en: 'Four classes of cancer genes', ar: 'أصناف جينات السرطان الأربعة' },
          headers: [ { en: 'Class', ar: 'الصنف' }, { en: 'Mechanism', ar: 'الآلية' }, { en: 'Examples', ar: 'أمثلة' } ],
          rows: [
            [ { en: 'Proto-oncogene → Oncogene', ar: 'جين أوّلي ورمي → ورمي' }, { en: 'GAIN-of-function; ONE allele enough (dominant); promotes growth/survival', ar: 'اكتساب وظيفة؛ أليل واحد يكفي (سائد)؛ يعزّز النمو/البقاء' }, { en: 'RAS, MYC, HER2/neu (ERBB2), BCR-ABL, EGFR, BRAF, CCND1', ar: 'RAS، MYC، HER2/neu، BCR-ABL، EGFR، BRAF، CCND1' } ],
            [ { en: 'Tumor-suppressor gene', ar: 'كابت للورم' }, { en: 'LOSS-of-function; BOTH alleles hit (Knudson "two-hit", recessive at cell level)', ar: 'فقد وظيفة؛ إصابة كلا الأليلين (فرضية الضربتين لـKnudson، متنحٍّ خلوياً)' }, { en: 'TP53, RB1, APC, BRCA1/2, PTEN, VHL, NF1/2, WT1', ar: 'TP53، RB1، APC، BRCA1/2، PTEN، VHL، NF1/2، WT1' } ],
            [ { en: 'DNA-repair / mismatch-repair', ar: 'إصلاح الدنا/عدم التطابق' }, { en: 'Loss → "mutator phenotype," genomic instability, microsatellite instability', ar: 'فقد → «نمط مفرط الطفرات»، عدم استقرار جينومي، عدم استقرار السواتل الدقيقة' }, { en: 'MLH1, MSH2 (Lynch/HNPCC); BRCA; XP genes (UV)', ar: 'MLH1، MSH2 (لينش/HNPCC)؛ BRCA؛ جينات XP (UV)' } ],
            [ { en: 'Apoptosis regulators', ar: 'منظّمات الاستماتة' }, { en: 'Anti-apoptotic gain or pro-apoptotic loss → cells resist death', ar: 'اكتساب مضاد الاستماتة أو فقد محرّضها → مقاومة الموت' }, { en: 'BCL-2 (↑ in follicular lymphoma, t(14;18))', ar: 'BCL-2 (↑ في اللمفومة الجريبية، t(14;18))' } ]
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ الجينات المفتاحية بالتفصيل',
          title: { en: 'Key genes in depth', ar: 'الجينات المفتاحية بالتفصيل' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>TP53 ("guardian of the genome," 17p):</strong> senses DNA damage → arrests the cycle at G1/S (via p21) for repair, or triggers apoptosis if damage is irreparable. The <strong>most commonly mutated gene in human cancer</strong>. Germline loss = <strong>Li-Fraumeni syndrome</strong> (sarcomas, breast, brain, adrenal, leukemia — "SBLA").', ar: '<strong>TP53 («حارس الجينوم»، 17p):</strong> يستشعر أذية الدنا → يوقف الدورة عند G1/S (عبر p21) للإصلاح، أو يُطلق الاستماتة إن تعذّر الإصلاح. وهو <strong>الجين الأكثر تطفّراً في سرطان الإنسان</strong>. وفقدُه المُورَّث = <strong>متلازمة Li-Fraumeni</strong> (ساركومات، ثدي، دماغ، كظر، ابيضاض).' },
              { en: '<strong>RB1 (13q):</strong> the master cell-cycle brake; hypophosphorylated RB binds E2F to block G1→S. Knudson first described the two-hit model in <strong>retinoblastoma</strong>; also osteosarcoma. Hereditary = bilateral/early.', ar: '<strong>RB1 (13q):</strong> الكابح الرئيسي لدورة الخلية؛ RB ناقص الفسفرة يربط E2F ليحصر G1→S. وKnudson وصف نموذج الضربتين أولاً في <strong>الورم الأرومي الشبكي</strong>؛ وأيضاً الساركومة العظمية. والوراثي = ثنائي/باكر.' },
              { en: '<strong>APC (5q):</strong> gatekeeper of colon; loss → β-catenin accumulates → drives the adenoma-carcinoma sequence. Germline = <strong>FAP</strong> (familial adenomatous polyposis, 100% cancer if untreated → prophylactic colectomy).', ar: '<strong>APC (5q):</strong> حارس القولون؛ فقده → تراكم β-catenin → يقود تسلسل الورم الغدّي-السرطانة. والمُورَّث = <strong>FAP</strong> (داء السلائل الغدّي العائلي، سرطان 100% إن أُهمل → استئصال قولون وقائي).' },
              { en: '<strong>RAS:</strong> a GTPase that is "stuck ON" when mutated (loses GTP hydrolysis) → continuous MAPK growth signaling. The most common oncogene in human tumors (~30%). <strong>BRCA1/2:</strong> homologous-recombination DNA repair; germline loss ↑ breast/ovarian (and prostate/pancreatic) — basis of PARP-inhibitor synthetic lethality.', ar: '<strong>RAS:</strong> GTPase «عالق مُشغّلاً» عند تطفّره (يفقد حلمهة GTP) → إشارة نمو MAPK مستمرّة. وأشيع جين ورمي في أورام الإنسان (~30%). و<strong>BRCA1/2:</strong> إصلاح الدنا بإعادة التركيب المتماثل؛ فقده المُورَّث ↑ثدي/مبيض (وبروستات/بنكرياس) — أساس الفتك التركيبي لمثبّطات PARP.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ السمات + عملية متعدّدة الخطوات',
          title: { en: 'Hallmarks of cancer & multistep model', ar: 'سمات السرطان والنموذج متعدّد الخطوات' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Eight hallmarks (Hanahan-Weinberg):</strong> ① self-sufficient growth signals, ② insensitivity to growth inhibitors, ③ evading apoptosis, ④ limitless replicative potential (telomerase reactivation), ⑤ sustained angiogenesis (VEGF; "angiogenic switch"), ⑥ invasion & metastasis, ⑦ reprogrammed energy metabolism (<strong>Warburg effect</strong> = aerobic glycolysis), ⑧ evading immune destruction.', ar: '<strong>ثماني سمات (Hanahan-Weinberg):</strong> ① إشارات نمو ذاتية، ② عدم استجابة لمثبّطات النمو، ③ تهرّب من الاستماتة، ④ قدرة تكاثر لا محدودة (تنشيط التيلوميراز)، ⑤ تولّد أوعية مستديم (VEGF؛ «التبديل الوعائي»)، ⑥ غزو ونقائل، ⑦ استقلاب طاقة مُعاد برمجته (<strong>تأثير Warburg</strong> = تحلّل سكري هوائي)، ⑧ تهرّب من التدمير المناعي.' },
              { en: '<strong>Two enabling characteristics:</strong> genomic instability and tumor-promoting inflammation.', ar: '<strong>صفتان مُمكِّنتان:</strong> عدم الاستقرار الجينومي والالتهاب المعزّز للورم.' },
              { en: '<strong>How "limitless replicative potential" actually works (telomeres):</strong> normal cells lose a bit of telomere with every division; once telomeres become critically short the cell enters <strong>replicative senescence</strong>, and if it bypasses that, "crisis" (massive death). Cancer cells escape by <strong>reactivating telomerase</strong> to rebuild telomeres — done by roughly <strong>85–90% of human cancers</strong> (the rest use the ALT recombination pathway). This is the mechanism behind hallmark ④, not just the word "telomerase."', ar: '<strong>كيف تعمل «القدرة التكاثرية اللامحدودة» فعلاً (التيلوميرات):</strong> تفقد الخلية الطبيعية جزءاً من التيلومير مع كل انقسام؛ وحين تقصر التيلوميرات بشدّة تدخل الخلية في <strong>الشيخوخة التكاثرية (replicative senescence)</strong>، وإن تجاوزتها وقعت في «الأزمة» (موت هائل). وتُفلت الخلايا السرطانية بـ<strong>إعادة تنشيط التيلوميراز</strong> لإعادة بناء التيلوميرات — ويفعل ذلك نحو <strong>85–90% من سرطانات الإنسان</strong> (والباقي يستخدم مسار إعادة التركيب ALT). وهذه هي آلية السمة ④، لا مجرّد كلمة «تيلوميراز».' },
              { en: '<strong>The flip side — cellular & organismal aging (same telomere biology, tested as its own topic):</strong> the replicative senescence that limits normal cells (hallmark ④) is also a core driver of <em>aging</em>. With each division telomeres shorten; once critically short they signal a permanent <strong>p16-INK4a / p53-dependent senescence arrest</strong>. In parallel, a lifetime of <strong>accumulated ROS/oxidative damage</strong> plus <strong>declining DNA-repair capacity</strong> lets mutations and damaged proteins build up. Diseases that prove the link: <strong>Werner syndrome</strong> (defective WRN DNA helicase → premature aging) and <strong>Hutchinson-Gilford progeria</strong> (defective lamin A → accelerated aging). So telomere attrition + ROS damage + faulty repair drive aging just as their cancer-cell reversal (telomerase reactivation) enables immortality — two sides of one coin.', ar: '<strong>الوجه الآخر — الشيخوخة الخلوية والعضوية (بيولوجيا التيلومير نفسها، تُسأل كموضوع مستقلّ):</strong> الشيخوخة التكاثرية التي تحدّ الخلايا الطبيعية (السمة ④) هي أيضاً محرّك أساسي لـ<em>الشيخوخة</em>. فمع كل انقسام تقصر التيلوميرات؛ وحين تقصر بشدّة تُطلق <strong>توقّفاً شيخوخياً دائماً يعتمد p16-INK4a / p53</strong>. وبالتوازي، يسمح <strong>تراكم الأذية التأكسدية/ROS</strong> عبر العمر مع <strong>تناقص قدرة إصلاح الدنا</strong> بتراكم الطفرات والبروتينات المتضرّرة. وأمراض تُثبت الصلة: <strong>متلازمة Werner</strong> (خلل هيليكاز WRN للدنا → شيخوخة مبكّرة) و<strong>الشياخ Hutchinson-Gilford progeria</strong> (خلل لامين A → شيخوخة متسارعة). فقصر التيلومير + أذية ROS + خلل الإصلاح تقود الشيخوخة تماماً كما يُتيح عكسُها في الخلية السرطانية (إعادة تنشيط التيلوميراز) الخلودَ — وجهان لعملة واحدة.' },
              { en: '<strong>Multistep carcinogenesis:</strong> initiation (permanent DNA mutation) → promotion (clonal expansion, reversible early) → progression (further mutations, malignant phenotype). The classic model is the <strong>colorectal adenoma-carcinoma sequence</strong> (APC → KRAS → DCC/SMAD → TP53).', ar: '<strong>التسرطن متعدّد الخطوات:</strong> بدء (طفرة دنا دائمة) → تعزيز (توسّع نسيلي، عكوس باكراً) → تقدّم (طفرات إضافية، نمط خبيث). والنموذج الكلاسيكي هو <strong>تسلسل الورم الغدّي-السرطانة القولوني</strong> (APC → KRAS → DCC/SMAD → TP53).' },
              { en: '<strong>Two colorectal pathways (high-yield numbers):</strong> ~<strong>80–90% of sporadic CRC</strong> follow the <strong>chromosomal-instability (CIN) / classic adenoma-carcinoma</strong> route above. The remaining ~<strong>15%</strong> arise via the <strong>microsatellite-instability (MSI) / serrated</strong> pathway — driven by mismatch-repair loss (sporadic <em>MLH1</em> silencing by CpG-island hypermethylation, often with a <strong>BRAF</strong> mutation; or germline MMR loss in Lynch syndrome). Distinguishing CIN vs MSI/serrated is a commonly tested split.', ar: '<strong>مساران للقولون والمستقيم (أرقام عالية العائد):</strong> نحو <strong>80–90% من سرطان القولون المتفرّق</strong> يسلك مسار <strong>عدم الاستقرار الصبغي (CIN) / تسلسل الورم الغدّي-السرطانة</strong> أعلاه. والنحو <strong>15%</strong> الباقي ينشأ عبر مسار <strong>عدم استقرار السواتل الدقيقة (MSI) / المسنّن (serrated)</strong> — يقوده فقد إصلاح عدم التطابق (إسكات <em>MLH1</em> المتفرّق بفرط مَثيَلة جزر CpG، وغالباً مع طفرة <strong>BRAF</strong>؛ أو فقد MMR المُورَّث في متلازمة لينش). والتمييز بين CIN وMSI/المسنّن انقسام يُسأل عنه كثيراً.' }
            ]}
          ]
        },
        {
          type: 'table', hy: '★ المسرطنات — احفظ الارتباطات',
          caption: { en: 'Carcinogens & associated cancers', ar: 'المسرطنات والسرطانات المرتبطة' },
          headers: [ { en: 'Carcinogen', ar: 'المسرطِن' }, { en: 'Cancer', ar: 'السرطان' } ],
          rows: [
            [ { en: 'Aflatoxin (Aspergillus)', ar: 'أفلاتوكسين (رشّاشيات)' }, { en: 'Hepatocellular carcinoma (TP53 codon 249)', ar: 'سرطانة الخلية الكبدية (TP53 رمز 249)' } ],
            [ { en: 'Aromatic amines / aniline dyes', ar: 'أمينات عطرية/أصبغة أنيلين' }, { en: 'Bladder (urothelial) carcinoma', ar: 'سرطانة المثانة (بولية)' } ],
            [ { en: 'Vinyl chloride', ar: 'كلوريد الفينيل' }, { en: 'Hepatic angiosarcoma', ar: 'ساركومة الكبد الوعائية' } ],
            [ { en: 'Benzene', ar: 'بنزين' }, { en: 'Acute leukemia', ar: 'ابيضاض حاد' } ],
            [ { en: 'Asbestos', ar: 'أسبست' }, { en: 'Mesothelioma & bronchogenic carcinoma', ar: 'ورم متوسّط وسرطانة قصبية' } ],
            [ { en: 'Arsenic', ar: 'زرنيخ' }, { en: 'Skin (squamous), lung, angiosarcoma', ar: 'جلد (شائكة)، رئة، ساركومة وعائية' } ],
            [ { en: 'Nitrosamines / smoked food', ar: 'نتروزامينات/أطعمة مدخّنة' }, { en: 'Gastric carcinoma', ar: 'سرطانة المعدة' } ],
            [ { en: 'UV radiation', ar: 'أشعة فوق بنفسجية' }, { en: 'BCC, SCC, melanoma (pyrimidine dimers)', ar: 'BCC، SCC، ميلانوما (ثنائيات البيريميدين)' } ],
            [ { en: 'Ionizing radiation', ar: 'إشعاع مؤيّن' }, { en: 'Thyroid (papillary), leukemia, many', ar: 'الدرق (حليمي)، ابيضاض، عديدة' } ]
          ]
        },
        {
          type: 'table', hy: '★ الفيروسات/الميكروبات المسرطنة',
          caption: { en: 'Oncogenic microbes', ar: 'الميكروبات المسرطنة' },
          headers: [ { en: 'Agent', ar: 'العامل' }, { en: 'Cancer', ar: 'السرطان' } ],
          rows: [
            [ { en: 'HPV (16/18)', ar: 'HPV (16/18)' }, { en: 'Cervical, anal, oropharyngeal SCC (E6→p53↓, E7→RB↓)', ar: 'سرطانة شائكة عنق/شرج/بلعوم (E6→p53↓، E7→RB↓)' } ],
            [ { en: 'HBV / HCV', ar: 'HBV / HCV' }, { en: 'Hepatocellular carcinoma', ar: 'سرطانة الخلية الكبدية' } ],
            [ { en: 'EBV', ar: 'EBV' }, { en: 'Burkitt & Hodgkin lymphoma, nasopharyngeal carcinoma', ar: 'لمفومة بيركيت وهودجكين، سرطانة البلعوم الأنفي' } ],
            [ { en: 'HHV-8 (KSHV)', ar: 'HHV-8 (KSHV)' }, { en: 'Kaposi sarcoma', ar: 'ساركومة كابوزي' } ],
            [ { en: 'HTLV-1', ar: 'HTLV-1' }, { en: 'Adult T-cell leukemia/lymphoma', ar: 'ابيضاض/لمفومة الخلايا T البالغة' } ],
            [ { en: 'H. pylori', ar: 'H. pylori' }, { en: 'Gastric adenocarcinoma & gastric MALT lymphoma', ar: 'سرطانة المعدة الغدّية ولمفومة MALT المعدية' } ],
            [ { en: 'Schistosoma haematobium', ar: 'البلهارسيا الدموية' }, { en: 'Bladder SQUAMOUS cell carcinoma', ar: 'سرطانة المثانة الشائكة' } ],
            [ { en: 'Clonorchis sinensis', ar: 'المثقوبة الصينية / كلونوركس (Clonorchis sinensis)' }, { en: 'Cholangiocarcinoma', ar: 'سرطانة الأقنية الصفراوية' } ]
          ]
        },
        {
          type: 'table', hy: '★★ الانتقالات الصبغية — مجموعة مكثّفة',
          caption: { en: 'High-yield chromosomal translocations', ar: 'الانتقالات الصبغية عالية العائد' },
          headers: [ { en: 'Translocation', ar: 'الانتقال' }, { en: 'Gene / fusion', ar: 'الجين/الاندماج' }, { en: 'Classic disease', ar: 'المرض الكلاسيكي' } ],
          rows: [
            [ { en: 't(9;22) "Philadelphia"', ar: 't(9;22) «فيلادلفيا»' }, { en: 'BCR-ABL1 fusion → constitutive tyrosine kinase', ar: 'اندماج BCR-ABL1 → كيناز تيروزين دائم الفعالية' }, { en: 'CML (also Ph⁺ ALL); target of imatinib', ar: 'ابيضاض نقوي مزمن CML (وALL إيجابي فيلادلفيا)؛ هدف إيماتينيب' } ],
            [ { en: 't(8;14)', ar: 't(8;14)' }, { en: 'MYC (8) next to IGH enhancer (14) → MYC overexpression', ar: 'MYC (8) بجوار مُعزِّز IGH (14) → فرط تعبير MYC' }, { en: 'Burkitt lymphoma ("starry-sky")', ar: 'لمفومة بيركيت («سماء مرصّعة»)' } ],
            [ { en: 't(14;18)', ar: 't(14;18)' }, { en: 'BCL-2 (18) under IGH (14) → anti-apoptotic BCL-2 ↑', ar: 'BCL-2 (18) تحت IGH (14) → ↑BCL-2 المضاد للاستماتة' }, { en: 'Follicular lymphoma', ar: 'اللمفومة الجريبية' } ],
            [ { en: 't(11;14)', ar: 't(11;14)' }, { en: 'Cyclin D1 / CCND1 (11) under IGH (14) → cell-cycle drive', ar: 'سيكلين D1 / CCND1 (11) تحت IGH (14) → دفع دورة الخلية' }, { en: 'Mantle-cell lymphoma', ar: 'لمفومة الخلايا الوشاحية' } ],
            [ { en: 't(15;17)', ar: 't(15;17)' }, { en: 'PML-RARA fusion → blocked myeloid maturation', ar: 'اندماج PML-RARA → حصر نضج النقويات' }, { en: 'Acute promyelocytic leukemia (APL); treat with ATRA', ar: 'ابيضاض نقوي واعد حادّ (APL)؛ يُعالَج بـ ATRA' } ]
          ]
        }
      ]
    },

    /* ===================== 10) الغزو والنقائل ===================== */
    {
      id: 'invasion',
      title: { en: 'Invasion & the Metastatic Cascade', ar: 'الغزو وسلسلة النقائل' },
      intro: {
        en: 'Metastasis — spread to discontinuous distant sites — is the single most reliable sign of malignancy and the main cause of cancer death. It is a highly inefficient, multistep cascade that few tumor cells survive.',
        ar: 'النقائل — الانتشار إلى مواقع بعيدة منفصلة — هي أوثق علامة قاطعة للخباثة والسبب الرئيسي لوفيات السرطان. وهي سلسلة متعدّدة الخطوات شديدة عدم الكفاءة لا ينجو منها إلا قليل من خلايا الورم.'
      },
      blocks: [
        {
          type: 'card', highlight: true, hy: '★★ سلسلة الغزو-النقائل',
          title: { en: 'Invasion–metastasis cascade', ar: 'سلسلة الغزو–النقائل' },
          blocks: [
            { type: 'ordered-list', items: [
              { en: '<strong>Loosening of cells</strong> — downregulation of <strong>E-cadherin</strong> (cell-cell adhesion); part of epithelial-to-mesenchymal transition (EMT).', ar: '<strong>تفكّك الخلايا</strong> — تنظيم نازل لـ<strong>E-cadherin</strong> (التصاق خلية-خلية)؛ جزء من التحوّل الظهاري-المتوسّط (EMT).' },
              { en: '<strong>Attachment & degradation of basement membrane/ECM</strong> — via integrins and proteases, especially <strong>matrix metalloproteinases (MMP-9)</strong>, creating a path.', ar: '<strong>الالتصاق وتحليل الغشاء القاعدي/القالب</strong> — عبر الإنتغرينات والبروتيازات، خاصة <strong>ميتالوبروتيازات القالب (MMP-9)</strong>، لشقّ طريق.' },
              { en: '<strong>Migration & invasion</strong> — locomotion through the degraded matrix (autocrine motility factors).', ar: '<strong>الهجرة والغزو</strong> — تحرّك عبر القالب المُحلَّل (عوامل حركية ذاتية).' },
              { en: '<strong>Intravasation</strong> — entry into vessels/lymphatics.', ar: '<strong>دخول الأوعية</strong> — الولوج إلى الأوعية/اللمفاويات.' },
              { en: '<strong>Survival in circulation</strong> — resist anoikis and immune attack; form emboli with platelets (aggregation shields cells).', ar: '<strong>البقاء في الدوران</strong> — مقاومة الموت بفقد الالتصاق (anoikis) والهجوم المناعي؛ تشكيل صمّات مع الصفيحات (التكدّس يحمي الخلايا).' },
              { en: '<strong>Extravasation & colonization</strong> — adhesion to endothelium at the target organ, exit, and growth of a metastatic deposit (needs a permissive microenvironment + angiogenesis).', ar: '<strong>الخروج من الأوعية والاستيطان</strong> — التصاق بالبطانة في العضو الهدف، خروج، ونمو رواسب نقيلية (يحتاج بيئة دقيقة مؤاتية + تولّد أوعية).' }
            ]},
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>"Seed and soil" (Paget):</strong> organ tropism is not random — tumor cells (seed) grow only where the microenvironment (soil) is favorable, explaining characteristic metastatic patterns.', ar: '<strong>«البذرة والتربة» (Paget):</strong> نزوع الأعضاء ليس عشوائياً — خلايا الورم (البذرة) تنمو فقط حيث البيئة (التربة) مؤاتية، ما يفسّر الأنماط النقيلية المميّزة.' },
              { en: '<strong>Deeper metastasis biology:</strong> circulating tumor cells survive partly by cloaking themselves in <strong>platelet aggregates</strong> and expressing <strong>tissue factor</strong> (procoagulant), which shields them from shear forces and NK cells. Before they even arrive, primary-tumor signals condition the future site into a <strong>pre-metastatic niche</strong> (recruited bone-marrow–derived cells + matrix changes). And organ tropism has a molecular basis: tumor <strong>chemokine receptors home to organs expressing the matching ligand</strong> — classically <strong>CXCR4 on tumor cells drawn to CXCL12 (SDF-1)</strong>-rich lung, liver, and bone marrow.', ar: '<strong>بيولوجيا النقائل بعمق:</strong> تنجو خلايا الورم الجائلة جزئياً بتغليف نفسها بـ<strong>تكدّسات الصفيحات</strong> وبتعبير <strong>العامل النسيجي (tissue factor)</strong> المُخثِّر، ما يحميها من قوى القصّ وخلايا NK. وقبل وصولها أصلاً، تُهيّئ إشارات الورم البدئي الموقعَ المستقبلي إلى <strong>عُشّ سابق للنقيلة (pre-metastatic niche)</strong> (خلايا مجنَّدة من نقي العظم + تبدّلات في القالب). ولنزوع الأعضاء أساس جزيئي: <strong>مستقبلات الكيموكين الورمية تتّجه للأعضاء المعبّرة عن الرابط المطابق</strong> — كلاسيكياً <strong>CXCR4 على خلايا الورم المنجذبة إلى CXCL12 (SDF-1)</strong> الغنية في الرئة والكبد ونقي العظم.' }
            ]}
          ]
        },
        {
          type: 'table', hy: '★ طرق الانتشار',
          caption: { en: 'Routes of tumor spread', ar: 'طرق انتشار الورم' },
          headers: [ { en: 'Route', ar: 'الطريق' }, { en: 'Typical for', ar: 'نموذجي لـ' }, { en: 'Notes', ar: 'ملاحظات' } ],
          rows: [
            [ { en: 'Lymphatic', ar: 'لمفي' }, { en: 'Carcinomas (epithelial) — usually first', ar: 'السرطانات (الظهارية) — عادةً أولاً' }, { en: 'To regional draining nodes (basis of sentinel-node biopsy)', ar: 'إلى العقد الناحية المصرِّفة (أساس خزعة العقدة الخافرة)' } ],
            [ { en: 'Hematogenous', ar: 'دموي' }, { en: 'Sarcomas (mesenchymal) — usually first; also some carcinomas (renal, HCC, follicular thyroid)', ar: 'الساركومات (المتوسّطة) — عادةً أولاً؛ وبعض السرطانات (كلوية، كبدية، درقية جريبية)' }, { en: 'Veins → liver & lung most common (filter beds)', ar: 'أوردة → الكبد والرئة الأشيع (مصافٍ)' } ],
            [ { en: 'Transcoelomic (seeding)', ar: 'عبر التجاويف (بذر)' }, { en: 'Ovarian, gastric, pancreatic, appendiceal', ar: 'مبيض، معدة، بنكرياس، زائدة' }, { en: 'Peritoneal seeding; Krukenberg tumor; pseudomyxoma peritonei', ar: 'بذر بريتواني؛ ورم Krukenberg؛ المخاط البريتواني الكاذب' } ],
            [ { en: 'Perineural', ar: 'حول العصب' }, { en: 'Pancreatic, prostate, head & neck', ar: 'بنكرياس، بروستات، رأس وعنق' }, { en: 'Tracks along nerves; pain, poor prognosis', ar: 'يسري على الأعصاب؛ ألم، إنذار سيّئ' } ]
          ]
        },
        {
          type: 'info-box', variant: 'warning',
          html: {
            en: '<strong>Board pearls:</strong> The two most common sites of distant metastasis overall are the <strong>liver and lung</strong>. Bone metastases are usually osteolytic, but <strong>prostate</strong> classically makes osteoblastic (sclerotic) lesions (breast can be mixed). The classic <strong>five primaries that metastasize to bone = breast, prostate, lung, kidney, thyroid</strong> (mnemonic "BP LuKeT"/"Lead Kettle"). Most metastatic carcinomas to bone, liver, and brain are far more common than primary tumors of those organs. A <strong>Krukenberg tumor</strong> = bilateral ovarian metastasis (classically signet-ring gastric cancer). <strong>Virchow node</strong> = left supraclavicular node from GI (esp. gastric) cancer. <strong>Sister Mary Joseph nodule</strong> = periumbilical metastasis.',
            ar: '<strong>لآلئ البورد:</strong> أشيع موقعين للنقائل البعيدة إجمالاً هما <strong>الكبد والرئة</strong>. ونقائل العظم عادةً حالّة للعظم، لكن <strong>البروستات</strong> كلاسيكياً يصنع آفات بانية للعظم (متصلّبة) (والثدي قد يكون مختلطاً). والخمسة الكلاسيكية <strong>التي تنتقل للعظم = الثدي، البروستات، الرئة، الكلية، الدرق</strong>. ومعظم السرطانات النقيلية للعظم والكبد والدماغ أشيع بكثير من الأورام البدئية لتلك الأعضاء. و<strong>ورم Krukenberg</strong> = نقيلة مبيضية ثنائية (كلاسيكياً سرطان معدة بخلايا خاتمية). و<strong>عقدة Virchow</strong> = عقدة فوق الترقوة اليسرى من سرطان هضمي (خاصة معدي). و<strong>عُقيدة Sister Mary Joseph</strong> = نقيلة حول السرّة.'
          }
        }
      ]
    },

    /* ===================== 11) التدرّج والمرحلة والواسمات ===================== */
    {
      id: 'staging',
      title: { en: 'Grading, Staging & Tumor Markers', ar: 'التدرّج والمرحلة والواسمات الورمية' },
      intro: {
        en: 'Grade describes how the tumor LOOKS (differentiation); stage describes how FAR it has spread (anatomic extent). Stage almost always predicts prognosis and resectability more powerfully than grade.',
        ar: 'التدرّج (Grade) يصف كيف يبدو الورم (التمايز)؛ والمرحلة (Stage) تصف مدى انتشاره (الامتداد التشريحي). والمرحلة غالباً أقوى من التدرّج في التنبّؤ بالإنذار وقابلية الاستئصال.'
      },
      blocks: [
        {
          type: 'compare-grid', hy: '★★ Grade مقابل Stage',
          cards: [
            { variant: 'benign', title: { en: 'Grade (تدرّج)', ar: 'التدرّج (Grade)' },
              blocks: [{ type: 'paragraph', html: {
                en: 'Histologic differentiation & atypia (well → moderately → poorly differentiated → anaplastic; often G1–G4). A <strong>microscopic property of the tumor cells</strong>. Useful but generally a weaker predictor than stage. Some grading systems are tumor-specific, and the numbers are testable: <strong>Gleason</strong> (prostate) sums the two commonest patterns for a score of <strong>6–10</strong>, now reported as <strong>Grade Groups 1–5</strong>; <strong>Nottingham</strong> (breast) adds tubule formation + nuclear pleomorphism + mitoses (each 1–3) for a total of <strong>3–9</strong> → grade 1/2/3; <strong>Fuhrman</strong> grades renal-cell nuclei.',
                ar: 'درجة التمايز والشذوذ النسيجي (جيّد → متوسّط → سيّئ التمايز → كشمي؛ غالباً G1–G4). صفة <strong>مجهرية لخلايا الورم</strong>. مفيد لكنه عموماً أضعف تنبّؤاً من المرحلة. وبعض أنظمة التدرّج خاصة بالورم، وأرقامها تُسأل: <strong>Gleason</strong> (البروستات) يجمع أشيع نمطين بدرجة <strong>6–10</strong>، وتُذكر الآن كـ<strong>مجموعات درجة Grade Groups 1–5</strong>؛ و<strong>Nottingham</strong> (الثدي) يجمع تشكّل الأنيبيبات + تعدّد أشكال النوى + الانقسامات (كلٌّ 1–3) بمجموع <strong>3–9</strong> → درجة 1/2/3؛ و<strong>Fuhrman</strong> يُدرِّج نوى الخلية الكلوية.' } }] },
            { variant: 'malignant', title: { en: 'Stage (مرحلة)', ar: 'المرحلة (Stage)' },
              blocks: [{ type: 'paragraph', html: {
                en: 'Anatomic extent by the <strong>TNM/AJCC</strong> system. Generally the <strong>stronger prognostic factor</strong>; determines resectability and treatment. Clinical (cTNM) vs pathologic (pTNM, "p" prefix, after resection — more accurate); "y" = post-neoadjuvant, "r" = recurrent.',
                ar: 'الامتداد التشريحي بنظام <strong>TNM/AJCC</strong>. عموماً <strong>العامل الإنذاري الأقوى</strong>؛ يحدّد قابلية الاستئصال والعلاج. سريري (cTNM) مقابل مرضي (pTNM، بادئة «p»، بعد الاستئصال — أدقّ)؛ و«y» = بعد العلاج الموجّه قبل الجراحة، و«r» = ناكس.' } }] }
          ]
        },
        {
          type: 'info-box', variant: 'warning', hy: '★★ نظام TNM',
          html: {
            en: '<strong>TNM (AJCC):</strong> <strong>T</strong> = primary tumor size/depth of invasion (T1–T4; Tis = in situ; T0 = none). <strong>N</strong> = regional lymph nodes (N0–N3 by number/level). <strong>M</strong> = distant metastasis (M0 vs M1). These combine into <strong>stages I–IV</strong>. KEY RULE: <strong>any M1 = stage IV</strong> regardless of T or N. Higher stage = worse prognosis. Staging also uses imaging, sentinel-node biopsy, and lymph-node ratio. <strong>Surgical-board adjuncts:</strong> for some cancers <strong>grade (and biomarkers) are folded into the stage groups</strong> — e.g., AJCC <em>prognostic</em> stage for breast (incorporates grade + ER/PR/HER2) and prostate (Grade Group + PSA). Independent prognostic descriptors the pathology report should give include <strong>lymphovascular invasion (LVI)</strong> and the <strong>resection-margin status: R0</strong> (no residual tumor), <strong>R1</strong> (microscopic positive margin), <strong>R2</strong> (gross residual) — R0 is the goal of a curative resection.',
            ar: '<strong>TNM (AJCC):</strong> <strong>T</strong> = حجم الورم البدئي/عمق الغزو (T1–T4؛ Tis = لابد؛ T0 = لا ورم). <strong>N</strong> = العقد اللمفية الناحية (N0–N3 حسب العدد/المستوى). <strong>M</strong> = النقائل البعيدة (M0 مقابل M1). تُجمَّع في <strong>مراحل I–IV</strong>. قاعدة مفتاحية: <strong>أي M1 = المرحلة IV</strong> بغضّ النظر عن T أو N. وكلما ارتفعت المرحلة ساء الإنذار. ويستخدم التصنيف أيضاً التصوير وخزعة العقدة الخافرة ونسبة العقد. <strong>إضافات تهمّ البورد الجراحي:</strong> في بعض السرطانات <strong>يُدمَج التدرّج (والواسمات) ضمن مجموعات المرحلة</strong> — مثل المرحلة <em>الإنذارية</em> AJCC للثدي (تُدمِج الدرجة + ER/PR/HER2) والبروستات (Grade Group + PSA). ومن الواصفات الإنذارية المستقلّة التي ينبغي أن يذكرها تقرير الباثولوجيا: <strong>الغزو اللمفي الوعائي (LVI)</strong> و<strong>حالة حافة الاستئصال: R0</strong> (لا ورم متبقٍّ)، <strong>R1</strong> (حافة موجبة مجهرياً)، <strong>R2</strong> (بقايا عيانية) — وR0 هو هدف الاستئصال الشافي.'
          }
        },
        {
          type: 'table', hy: '★★ الواسمات الورمية — احفظها',
          caption: { en: 'High-yield tumor markers', ar: 'الواسمات الورمية عالية العائد' },
          headers: [ { en: 'Marker', ar: 'الواسم' }, { en: 'Associated tumor', ar: 'الورم المرتبط' }, { en: 'Clinical use / pearl', ar: 'الاستخدام/اللؤلؤة' } ],
          rows: [
            [ 'CEA', { en: 'Colorectal (also pancreas, gastric, lung)', ar: 'القولون والمستقيم (وبنكرياس، معدة، رئة)' }, { en: 'Monitoring & recurrence — NOT screening', ar: 'متابعة ونكس — لا تحرٍّ' } ],
            [ 'AFP', { en: 'Hepatocellular carcinoma; nonseminomatous germ-cell (yolk sac)', ar: 'سرطانة الخلية الكبدية؛ خلايا جنسية غير منوية (كيس مُحّ)' }, { en: 'Also ↑ in pregnancy (neural-tube defects)', ar: 'يرتفع أيضاً في الحمل (عيوب الأنبوب العصبي)' } ],
            [ 'CA 19-9', { en: 'Pancreatic, biliary', ar: 'البنكرياس، الطرق الصفراوية' }, { en: 'Monitoring; false ↑ in cholestasis', ar: 'متابعة؛ ارتفاع كاذب في الركودة الصفراوية' } ],
            [ 'CA 125', { en: 'Epithelial ovarian carcinoma', ar: 'سرطانة المبيض الظهارية' }, { en: 'Monitoring response/recurrence', ar: 'متابعة الاستجابة/النكس' } ],
            [ 'CA 15-3 / CA 27-29', { en: 'Breast carcinoma', ar: 'سرطانة الثدي' }, { en: 'Metastatic disease monitoring', ar: 'متابعة المرض النقيلي' } ],
            [ 'PSA', { en: 'Prostate', ar: 'البروستات' }, { en: 'Organ-specific, not cancer-specific (↑ in BPH/prostatitis)', ar: 'نوعي للعضو لا للسرطان (↑ في BPH/التهاب)' } ],
            [ 'β-hCG', { en: 'Choriocarcinoma, gestational trophoblastic, germ-cell', ar: 'سرطانة مشيمية، أرومة غاذية حملية، خلايا جنسية' }, { en: 'Excellent for monitoring trophoblastic disease', ar: 'ممتاز لمتابعة الداء الأرومي الغاذي' } ],
            [ 'Calcitonin', { en: 'Medullary thyroid carcinoma (parafollicular C cells)', ar: 'سرطانة الدرق اللبّية (خلايا C جار-جريبية)' }, { en: 'Also screen in MEN2', ar: 'تحرٍّ أيضاً في MEN2' } ],
            [ 'Thyroglobulin', { en: 'Differentiated (papillary/follicular) thyroid — post-thyroidectomy', ar: 'الدرق المتمايز (حليمي/جريبي) — بعد الاستئصال' }, { en: 'Recurrence after total thyroidectomy', ar: 'النكس بعد استئصال الدرق الكامل' } ],
            [ 'Chromogranin A', { en: 'Neuroendocrine / carcinoid tumors', ar: 'الأورام الصمّاوية العصبية/السرطاوية' }, { en: 'With urinary 5-HIAA for carcinoid', ar: 'مع 5-HIAA البولي للسرطاوي' } ],
            [ 'Alkaline phosphatase', { en: 'Bone mets/osteosarcoma, hepatobiliary (Paget bone)', ar: 'نقائل عظم/ساركومة عظمية، كبدي صفراوي (Paget العظمي)' }, { en: 'Nonspecific; fractionate bone vs liver', ar: 'غير نوعي؛ افصل العظمي عن الكبدي' } ],
            [ 'LDH', { en: 'Lymphoma, germ-cell, melanoma (tumor burden)', ar: 'لمفومة، خلايا جنسية، ميلانوما (عبء الورم)' }, { en: 'Nonspecific prognostic marker', ar: 'واسم إنذاري غير نوعي' } ],
            [ 'S-100', { en: 'Melanoma, schwannoma, Langerhans cells (IHC)', ar: 'ميلانوما، ورم شوان، خلايا لانغرهانس (IHC)' }, { en: 'Immunohistochemistry, not serum', ar: 'كيمياء نسيجية مناعية، لا مصل' } ]
          ]
        },
        {
          type: 'info-box', variant: 'success',
          html: {
            en: '<strong>Marker caveats (board favorites):</strong> tumor markers are generally NOT used for screening the general population (low specificity → false positives) — main roles are <em>monitoring treatment response and detecting recurrence</em>, occasionally diagnosis/prognosis. Exception nuance: AFP+US is used to surveil HCC in high-risk cirrhotics. Immunohistochemistry markers help identify the origin of poorly differentiated tumors: <strong>cytokeratin</strong>=epithelial (carcinoma), <strong>vimentin</strong>=mesenchymal, <strong>desmin</strong>=muscle, <strong>S-100</strong>=melanoma/neural, <strong>CD45/LCA</strong>=lymphoma, <strong>PSA</strong>=prostate, <strong>TTF-1</strong>=lung/thyroid.',
            ar: '<strong>محاذير الواسمات (مفضّلة البورد):</strong> الواسمات عموماً لا تُستخدم لتحرّي عامة السكان (نوعية منخفضة → إيجابيات كاذبة) — أدوارها الرئيسية <em>متابعة الاستجابة وكشف النكس</em>، وأحياناً التشخيص/الإنذار. واستثناء دقيق: AFP+الإيكو لمراقبة HCC في المتشمّعين عالي الخطورة. وواسمات الكيمياء النسيجية المناعية تساعد تحديد منشأ الأورام سيّئة التمايز: <strong>سيتوكيراتين</strong>=ظهاري (سرطانة)، <strong>فيمنتين</strong>=متوسّط، <strong>ديسمين</strong>=عضل، <strong>S-100</strong>=ميلانوما/عصبي، <strong>CD45/LCA</strong>=لمفومة، <strong>PSA</strong>=بروستات، <strong>TTF-1</strong>=رئة/درق.'
          }
        },
        {
          type: 'info-box', variant: 'info', hy: '★★ دليل التكاثر Ki-67 ومعدّل الانقسام',
          html: {
            en: '<strong>Ki-67 (proliferation / mitotic index) — the core "how fast is it dividing?" stain:</strong> Ki-67 is a nuclear protein expressed in all active cell-cycle phases (G1, S, G2, M) but ABSENT in resting G0 cells, so the <strong>percentage of tumor nuclei staining positive (the Ki-67 / MIB-1 labeling index)</strong> directly reports the growth fraction. A higher index = more proliferative, generally more aggressive, and (for many tumors) worse prognosis. High-yield uses: it is built into <strong>grading of neuroendocrine tumors</strong> — pancreatic/GI NETs are graded G1/G2/G3 by combining the <strong>mitotic count per high-power fields with the Ki-67 index</strong> (low index = well-differentiated G1, high index = aggressive). In <strong>breast cancer</strong> Ki-67 helps separate luminal A (low) from luminal B (high) and informs prognosis; in <strong>lymphoma</strong> a very high Ki-67 marks aggressive disease (approaching ~100% in Burkitt lymphoma). Remember Ki-67 measures proliferation directly, whereas mitotic <em>count</em> on H&E is the older manual surrogate of the same idea.',
            ar: '<strong>Ki-67 (دليل التكاثر / معدّل الانقسام) — صباغ «ما مدى سرعة انقسامه؟» الأساسي:</strong> Ki-67 بروتين نووي يُعبَّر عنه في كل أطوار دورة الخلية الفعّالة (G1, S, G2, M) لكنه <strong>غائب في خلايا الراحة G0</strong>، لذا فإنّ <strong>نسبة نوى الورم الموجبة للصباغ (دليل توسيم Ki-67 / MIB-1)</strong> تعكس مباشرةً الجزء المتكاثر (growth fraction). فكلما ارتفع الدليل زاد التكاثر، وعموماً زادت العدوانية، و(لكثير من الأورام) ساء الإنذار. ومن استخداماته عالية العائد: أنّه مُدمَج في <strong>تدرّج الأورام الصمّاوية العصبية</strong> — فأورام NET البنكرياسية/الهضمية تُدرَّج G1/G2/G3 بجمع <strong>عدّ الانقسامات لكل حقول مكبّرة مع دليل Ki-67</strong> (دليل منخفض = جيّد التمايز G1، ومرتفع = عدواني). وفي <strong>سرطان الثدي</strong> يساعد Ki-67 على فصل النمط luminal A (منخفض) عن luminal B (مرتفع) ويفيد الإنذار؛ وفي <strong>اللمفومة</strong> يدلّ Ki-67 المرتفع جداً على مرض عدواني (يقارب ~100% في لمفومة بيركيت). وتذكّر أنّ Ki-67 يقيس التكاثر مباشرةً، بينما <em>عدّ الانقسامات</em> على صباغ H&E هو البديل اليدوي الأقدم للفكرة نفسها.'
          }
        },
        {
          type: 'info-box', variant: 'success', hy: '★★ تقنيات أخذ العيّنة والخزعة',
          html: {
            en: '<strong>Tissue-diagnosis / biopsy technique pearls (surgical-pathology workflow — frequently tested):</strong> the way tissue is obtained determines what the pathologist can say. <strong>FNA (fine-needle aspiration)</strong> samples loose <em>cells</em> (cytology) only — fast and cheap, good for thyroid nodules and lymph nodes, but it gives NO tissue architecture, so it usually cannot distinguish in-situ from invasive disease. <strong>Core-needle biopsy</strong> retrieves a thin <em>cylinder of tissue</em>, preserving architecture and allowing IHC/receptor studies — the workhorse for breast and prostate. <strong>Incisional biopsy</strong> removes a <em>representative piece</em> of a large lesion for diagnosis before definitive therapy. <strong>Excisional biopsy</strong> removes the <em>entire lesion</em> (both diagnostic and potentially therapeutic — e.g., a small skin lesion or a whole lymph node, preferred for suspected lymphoma to preserve nodal architecture). <strong>Intra-operative frozen section</strong> gives the surgeon a rapid (minutes) answer <em>during</em> the operation — its two classic jobs are checking <strong>resection-margin status</strong> and assessing <strong>lymph nodes (incl. sentinel node)</strong>; it is rapid but lower-resolution than permanent paraffin sections, which remain the gold standard for the final diagnosis.',
            ar: '<strong>لآلئ تقنيات التشخيص النسيجي/الخزعة (سير عمل الباثولوجيا الجراحية — يُسأل كثيراً):</strong> طريقة الحصول على النسيج تحدّد ما يستطيع الباثولوجي قوله. فـ<strong>الرشف بالإبرة الرفيعة (FNA)</strong> يأخذ <em>خلايا</em> منفصلة (خلوية/cytology) فقط — سريع ورخيص، جيّد لعُقد الدرق والعقد اللمفية، لكنه لا يعطي بنية نسيجية، فلا يستطيع عادةً التمييز بين المرض اللابد والغازي. و<strong>الخزعة بالإبرة الكبيرة (core)</strong> تسحب <em>أسطوانة نسيج</em> رفيعة تحفظ البنية وتتيح دراسات IHC/المستقبلات — وهي عماد الثدي والبروستات. و<strong>الخزعة الشقّية (incisional)</strong> تستأصل <em>قطعة ممثِّلة</em> من آفة كبيرة للتشخيص قبل العلاج النهائي. و<strong>الخزعة الاستئصالية (excisional)</strong> تستأصل <em>الآفة كاملةً</em> (تشخيصية وقد تكون علاجية — مثل آفة جلدية صغيرة أو عقدة لمفية كاملة، وتُفضَّل في اللمفومة المشتبهة لحفظ بنية العقدة). و<strong>المقطع المجمّد أثناء العمل الجراحي (frozen section)</strong> يعطي الجرّاح إجابة سريعة (دقائق) <em>أثناء</em> العملية — ووظيفتاه الكلاسيكيتان فحص <strong>حالة حافة الاستئصال</strong> وتقييم <strong>العقد اللمفية (بما فيها العقدة الخافرة)</strong>؛ وهو سريع لكنه أدنى دقّةً من المقاطع البارافينية الدائمة التي تبقى المعيار الذهبي للتشخيص النهائي.'
          }
        },
        {
          type: 'info-box', variant: 'info', hy: '★★ تنبّؤي مقابل إنذاري + واسمات إضافية',
          html: {
            en: '<strong>Predictive vs prognostic — a key distinction:</strong> a <strong>prognostic</strong> marker forecasts outcome regardless of therapy, whereas a <strong>predictive</strong> marker tells whether a SPECIFIC treatment will work (it selects therapy). Classic <strong>predictive</strong> biomarkers: <strong>HER2</strong> (positive → trastuzumab in breast/gastric), <strong>ER/PR</strong> (positive → endocrine therapy in breast), and in lung <strong>EGFR mutation</strong> (→ EGFR-TKIs), <strong>ALK rearrangement</strong> (→ ALK inhibitors), and <strong>PD-L1 expression</strong> (→ checkpoint inhibitors). <strong>MSI-high / mismatch-repair–deficient (dMMR) status is now a major PREDICTIVE immunotherapy biomarker, not just a Lynch-syndrome clue:</strong> tumors that have lost mismatch repair accumulate enormous numbers of mutations (a high neoantigen load), which makes them unusually responsive to PD-1 checkpoint blockade. This led to the first <strong>tissue-agnostic approval — pembrolizumab for any unresectable/metastatic MSI-H/dMMR solid tumor regardless of the organ of origin</strong> — so testing every advanced tumor for MSI/dMMR (by IHC for MLH1/MSH2/MSH6/PMS2 loss or by PCR/NGS) is standard. (Contrast with its mechanistic role already covered under carcinogenesis: mutator phenotype, Lynch, sporadic MLH1 silencing.) Two more markers worth knowing: <strong>β2-microglobulin</strong> (prognostic tumor burden in <em>multiple myeloma</em>) and <strong>inhibin</strong> (granulosa-cell / sex-cord stromal ovarian tumors).',
            ar: '<strong>تنبّؤي مقابل إنذاري — تمييز مفتاحي:</strong> الواسم <strong>الإنذاري (prognostic)</strong> يتنبّأ بالمآل بغضّ النظر عن العلاج، بينما الواسم <strong>التنبّؤي (predictive)</strong> يخبر إن كان علاجٌ محدّد سينفع (فيختار العلاج). من الواسمات <strong>التنبّؤية</strong> الكلاسيكية: <strong>HER2</strong> (إيجابي → trastuzumab في الثدي/المعدة)، و<strong>ER/PR</strong> (إيجابي → علاج صمّاوي في الثدي)، وفي الرئة <strong>طفرة EGFR</strong> (→ مثبّطات EGFR-TKIs)، و<strong>إعادة ترتيب ALK</strong> (→ مثبّطات ALK)، و<strong>تعبير PD-L1</strong> (→ مثبّطات نقاط التفتيش). و<strong>حالة MSI-high / عوز إصلاح عدم التطابق (dMMR) صارت اليوم واسماً تنبّؤياً رئيسياً للمعالجة المناعية، لا مجرّد دليل على متلازمة لينش:</strong> فالأورام التي فقدت إصلاح عدم التطابق تتراكم فيها أعداد هائلة من الطفرات (حمل مستضدّات جديدة مرتفع)، ما يجعلها شديدة الاستجابة لحصر نقطة التفتيش PD-1. وقد قاد هذا إلى أول <strong>موافقة لا-نسيجية (tissue-agnostic) — pembrolizumab لأيّ ورم صلب MSI-H/dMMR غير قابل للاستئصال/نقيلي بغضّ النظر عن عضو المنشأ</strong> — لذا صار فحص كل ورم متقدّم بحثاً عن MSI/dMMR (بـ IHC لفقد MLH1/MSH2/MSH6/PMS2 أو بـ PCR/NGS) معيارياً. (قارن بدوره الآلي المُغطّى أصلاً ضمن التسرطن: النمط المفرط الطفرات، لينش، إسكات MLH1 المتفرّق.) وواسمان آخران جديران بالحفظ: <strong>β2-ميكروغلوبولين</strong> (إنذاري لعبء الورم في <em>الورم النقوي المتعدّد</em>) و<strong>الإنهيبين (inhibin)</strong> (أورام الخلايا الحبيبية / السدوية للحبل الجنسي في المبيض).'
          }
        }
      ]
    },

    /* ===================== 12) المتلازمات نظيرة الورمية والمناعة ===================== */
    {
      id: 'paraneoplastic',
      title: { en: 'Paraneoplastic Syndromes & Tumor Immunology', ar: 'المتلازمات نظيرة الورمية ومناعة الورم' },
      intro: {
        en: 'Paraneoplastic syndromes are tumor effects not explained by local invasion or metastasis — often the earliest clue to an occult cancer. Tumor immunology explains how the immune system recognizes tumors and how they escape — the basis of modern immunotherapy.',
        ar: 'المتلازمات نظيرة الورمية تأثيرات للورم لا يفسّرها الغزو الموضعي أو النقائل — وغالباً أبكر دليل على سرطان خفيّ. ومناعة الورم تفسّر كيف يتعرّف الجهاز المناعي على الأورام وكيف تهرب — أساس المعالجة المناعية الحديثة.'
      },
      blocks: [
        {
          type: 'table', hy: '★★ المتلازمات نظيرة الورمية',
          caption: { en: 'Key paraneoplastic syndromes', ar: 'أهم المتلازمات نظيرة الورمية' },
          headers: [ { en: 'Syndrome / effect', ar: 'المتلازمة/الأثر' }, { en: 'Mechanism', ar: 'الآلية' }, { en: 'Classic tumor', ar: 'الورم الكلاسيكي' } ],
          rows: [
            [ { en: 'Cushing syndrome', ar: 'متلازمة كوشينغ' }, { en: 'Ectopic ACTH', ar: 'ACTH هاجر' }, { en: 'Small-cell lung carcinoma', ar: 'سرطانة الرئة صغيرة الخلايا' } ],
            [ { en: 'SIADH (hyponatremia)', ar: 'SIADH (نقص صوديوم)' }, { en: 'Ectopic ADH', ar: 'ADH هاجر' }, { en: 'Small-cell lung carcinoma', ar: 'سرطانة الرئة صغيرة الخلايا' } ],
            [ { en: 'Hypercalcemia', ar: 'فرط كلس' }, { en: 'PTHrP (PTH-related peptide); also osteolytic mets', ar: 'PTHrP؛ ونقائل حالّة للعظم' }, { en: 'Squamous cell (lung, H&N), renal, breast', ar: 'شائكة (رئة، رأس وعنق)، كلية، ثدي' } ],
            [ { en: 'Polycythemia', ar: 'كثرة حُمر' }, { en: 'Ectopic erythropoietin', ar: 'إريثروبويتين هاجر' }, { en: 'Renal cell carcinoma, HCC, hemangioblastoma', ar: 'سرطانة الخلية الكلوية، HCC، ورم أرومي وعائي' } ],
            [ { en: 'Lambert-Eaton', ar: 'لامبرت-إيتون' }, { en: 'Antibodies vs presynaptic Ca²⁺ channels', ar: 'أضداد قنوات Ca²⁺ قبل المشبكية' }, { en: 'Small-cell lung carcinoma', ar: 'سرطانة الرئة صغيرة الخلايا' } ],
            [ { en: 'Paraneoplastic encephalomyelitis / sensory neuropathy (anti-Hu)', ar: 'التهاب الدماغ والنخاع نظير الورمي / اعتلال عصبي حسّي (anti-Hu)' }, { en: 'Anti-Hu (ANNA-1) antibodies vs neuronal antigens', ar: 'أضداد Anti-Hu (ANNA-1) ضدّ مستضدّات عصبونية' }, { en: 'Small-cell lung carcinoma', ar: 'سرطانة الرئة صغيرة الخلايا' } ],
            [ { en: 'Cerebellar degeneration (anti-Yo)', ar: 'تنكّس مخيخي (anti-Yo)' }, { en: 'Anti-Yo (PCA-1) antibodies vs Purkinje cells', ar: 'أضداد Anti-Yo (PCA-1) ضدّ خلايا بركنجي' }, { en: 'Ovarian & breast carcinoma', ar: 'سرطانة المبيض والثدي' } ],
            [ { en: 'Dermatomyositis', ar: 'التهاب الجلد والعضلات' }, { en: 'Immune-mediated; heliotrope rash + Gottron papules + proximal myopathy — a clue to occult cancer', ar: 'مناعي؛ طفح هيليوتروبي + حطاطات Gottron + اعتلال عضلي داني — دليل على سرطان خفيّ' }, { en: 'Ovarian, lung, GI, others', ar: 'مبيض، رئة، هضمي، وغيرها' } ],
            [ { en: 'Acanthosis nigricans', ar: 'الشواك الأسود' }, { en: 'Skin: velvety hyperpigmentation', ar: 'جلد: فرط تصبّغ مخملي' }, { en: 'Gastric adenocarcinoma', ar: 'سرطانة المعدة الغدّية' } ],
            [ { en: 'Migratory thrombophlebitis (Trousseau)', ar: 'التهاب وريد خثاري مهاجر (Trousseau)' }, { en: 'Hypercoagulable (mucins)', ar: 'فرط تخثّر (موسينات)' }, { en: 'Pancreatic & other adenocarcinomas', ar: 'البنكرياس وسرطانات غدّية أخرى' } ],
            [ { en: 'Hypertrophic osteoarthropathy/clubbing', ar: 'اعتلال عظمي مفصلي ضخامي/تعجّر' }, { en: 'Periosteal new bone', ar: 'عظم سمحاقي جديد' }, { en: 'Lung carcinoma', ar: 'سرطانة الرئة' } ]
          ]
        },
        {
          type: 'info-box', variant: 'warning', hy: '★★ المتلازمة السرطاوية (carcinoid)',
          html: {
            en: '<strong>Carcinoid syndrome</strong> (the clinical syndrome behind the chromogranin A / urinary 5-HIAA markers): a serotonin-secreting neuroendocrine (carcinoid) tumor produces episodic <strong>cutaneous flushing</strong>, <strong>secretory diarrhea</strong>, <strong>bronchospasm/wheeze</strong>, and over time <strong>right-sided cardiac valvular fibrosis</strong> (tricuspid regurgitation / pulmonary stenosis — "TIPS"). KEY RULE: a GI carcinoid causes the syndrome ONLY after it has <strong>liver metastases</strong> (otherwise the liver clears the serotonin via first-pass), whereas a <strong>bronchial/lung primary</strong> can cause it without liver mets (drains systemically). Because tumor serotonin consumes dietary tryptophan, patients can develop <strong>niacin deficiency → pellagra</strong> (dermatitis, diarrhea, dementia). Treat with somatostatin analogs (octreotide).',
            ar: '<strong>المتلازمة السرطاوية (carcinoid)</strong> (المتلازمة السريرية خلف واسمَي chromogranin A و5-HIAA البولي): ورم صمّاوي عصبي (سرطاوي) مفرز للسيروتونين يُحدِث نوبات <strong>توهّج جلدي (flushing)</strong> و<strong>إسهال إفرازي</strong> و<strong>تشنّج قصبي/وزيز</strong>، ومع الوقت <strong>تليّف صمّامات القلب الأيمن</strong> (قَلَس مثلّث الشرف / تضيّق رئوي). قاعدة مفتاحية: السرطاوي الهضمي يُحدِث المتلازمة فقط بعد <strong>نقائل كبدية</strong> (وإلا صفّى الكبد السيروتونين بالمرور الأول)، بينما <strong>الورم البدئي القصبي/الرئوي</strong> قد يُحدِثها بلا نقائل كبدية (لأنّه يصرّف جهازياً). ولأنّ سيروتونين الورم يستهلك التربتوفان الغذائي، قد يطوّر المريض <strong>عوز النياسين → البلاغرا (pellagra)</strong> (التهاب جلد، إسهال، خرف). والعلاج بنظائر السوماتوستاتين (octreotide).'
          }
        },
        {
          type: 'card', highlight: true, hy: '★ مناعة الورم',
          title: { en: 'Tumor immunology basics', ar: 'أساسيات مناعة الورم' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Tumor antigens:</strong> tumor-specific (neoantigens from mutations) and tumor-associated (overexpressed/aberrant self, e.g., oncofetal CEA/AFP, tissue-specific like PSA/tyrosinase, oncoviral antigens).', ar: '<strong>مستضدّات الورم:</strong> نوعية للورم (مستضدّات جديدة من الطفرات) ومرتبطة بالورم (ذاتية مفرطة التعبير/شاذة، مثل CEA/AFP الجنينية الورمية، نوعية النسيج كـ PSA/التيروزيناز، مستضدّات فيروسية ورمية).' },
              { en: '<strong>Anti-tumor effectors:</strong> chiefly <strong>cytotoxic CD8 T cells</strong> (recognize peptide on MHC-I), plus NK cells (kill cells that DOWNregulate MHC-I — "missing self"), and macrophages. Immune surveillance theory: the immune system continuously detects and eliminates nascent tumors.', ar: '<strong>مؤثّرات مضادّة للورم:</strong> أساساً <strong>خلايا CD8 السامّة</strong> (تتعرّف الببتيد على MHC-I)، مع خلايا NK (تقتل الخلايا التي تُنظّم MHC-I نزولاً — «الذات المفقودة»)، والبلاعم. ونظرية الرقابة المناعية: الجهاز المناعي يكشف الأورام الناشئة ويزيلها باستمرار.' },
              { en: '<strong>Immune-evasion ("escape"):</strong> loss/downregulation of MHC-I, lack of co-stimulation, secreting immunosuppressants (TGF-β, IL-10), recruiting Tregs/MDSCs, and engaging <strong>immune checkpoints (PD-L1→PD-1, CTLA-4)</strong> to switch off T cells. <strong>Immunoediting</strong> = elimination → equilibrium → escape.', ar: '<strong>التهرّب المناعي («الهروب»):</strong> فقد/تنظيم MHC-I نازل، غياب التحفيز المشارك، إفراز مثبّطات مناعية (TGF-β، IL-10)، تجنيد Tregs/MDSCs، وتفعيل <strong>نقاط التفتيش المناعية (PD-L1→PD-1، CTLA-4)</strong> لإطفاء خلايا T. و<strong>التحرير المناعي</strong> = إزالة → توازن → هروب.' },
              { en: '<strong>Clinical link:</strong> checkpoint inhibitors (anti-PD-1 nivolumab/pembrolizumab, anti-CTLA-4 ipilimumab) release the brakes; CAR-T cells and tumor vaccines also exploit these principles.', ar: '<strong>الصلة السريرية:</strong> مثبّطات نقاط التفتيش (مضادّ PD-1 نيفولوماب/بيمبروليزوماب، مضادّ CTLA-4 إيبيليموماب) ترفع الكوابح؛ وخلايا CAR-T ولقاحات الورم تستثمر المبادئ نفسها أيضاً.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'danger',
          html: {
            en: '<strong>Cancer cachexia</strong> (a paraneoplastic state): progressive loss of fat and muscle, anorexia, weakness — driven by <strong>TNF-α ("cachectin"), IL-1, IL-6, and IFN-γ</strong>, not simply by tumor caloric consumption. It is a major cause of cancer death and does not fully reverse with feeding. <strong>Tumor lysis syndrome</strong> (after chemo of bulky/rapidly dividing tumors): ↑K⁺, ↑phosphate, ↑uric acid, ↓Ca²⁺ → arrhythmias & acute kidney injury (prevent with hydration, allopurinol/rasburicase).',
            ar: '<strong>دنف السرطان</strong> (حالة نظيرة ورمية): فقد تدريجي للدهن والعضل، قهم، وهن — يقوده <strong>TNF-α («كاكيكتين»)، IL-1، IL-6، وIFN-γ</strong>، لا مجرّد استهلاك الورم للسعرات. وهو سبب رئيسي لوفيات السرطان ولا يتراجع تماماً بالتغذية. و<strong>متلازمة انحلال الورم</strong> (بعد كيماوي الأورام الضخمة/سريعة الانقسام): ↑K⁺، ↑فوسفات، ↑حمض البول، ↓Ca²⁺ → لانظميات وأذية كلوية حادة (الوقاية بالإماهة، ألوبيورينول/رازبوريكاز).'
          }
        }
      ]
    }
  ],

  /* ===== أهم النقاط ===== */
  keypoints: {
    center: { en: 'General Pathology — Key Points', ar: 'الباثولوجيا العامة — أهم النقاط' },
    branches: [
      { icon: '🔧', title: { en: 'Adaptation & injury', ar: 'التكيّف والأذية' }, items: [
        { en: 'Atrophy · hypertrophy · hyperplasia · metaplasia · dysplasia', ar: 'ضمور · ضخامة · فرط تنسّج · حؤول · خلل تنسّج' },
        { en: 'Hypoxia most common; Ca²⁺ influx + membrane/mito injury = point of no return; ROS & reperfusion', ar: 'نقص الأكسجة الأشيع؛ تدفّق Ca²⁺ + أذية الغشاء/الميتوكوندريا = اللاعودة؛ ROS وإعادة الإرواء' }
      ]},
      { icon: '☠️', title: { en: 'Cell death', ar: 'موت الخلية' }, items: [
        { en: 'Necrosis (swell/leak/inflame) vs apoptosis (shrink/ATP-dependent/no inflammation, caspase laddering)', ar: 'نخر (انتباج/تسرّب/التهاب) مقابل استماتة (انكماش/يعتمد ATP/بلا التهاب، تدرّج الكاسبيز)' },
        { en: 'Intrinsic = mito/cytochrome c/caspase-9; extrinsic = Fas/TNF/caspase-8; + necroptosis/pyroptosis/ferroptosis', ar: 'الجوهري = ميتوكوندريا/سيتوكروم c/كاسباز-9؛ الخارجي = Fas/TNF/كاسباز-8؛ + necroptosis/pyroptosis/ferroptosis' }
      ]},
      { icon: '🔥', title: { en: 'Inflammation', ar: 'الالتهاب' }, items: [
        { en: 'Acute: vasodilation→↑permeability→neutrophils (selectins→integrins→diapedesis→chemotaxis)', ar: 'حاد: توسّع→↑نفوذية→عَدِلات (سيلكتينات→إنتغرينات→انسلال→انجذاب)' },
        { en: 'Granuloma = epithelioid macrophages; caseating→TB; needs IFN-γ/TNF', ar: 'الورم الحبيبي = بلاعم ظهارانية؛ متجبّن→سل؛ يحتاج IFN-γ/TNF' }
      ]},
      { icon: '🩹', title: { en: 'Repair', ar: 'الإصلاح' }, items: [
        { en: 'Labile/stable/permanent; collagen III→I; tensile ~70–80%; keloid extends beyond wound', ar: 'لابيلة/مستقرّة/دائمة؛ كولاجين III→I؛ متانة ~70–80%؛ الجُدرة تتجاوز الجرح' },
        { en: 'Invasion through basement membrane = the malignant step', ar: 'الغزو عبر الغشاء القاعدي = الخطوة الخبيثة' }
      ]},
      { icon: '🧬', title: { en: 'Cancer genes', ar: 'جينات السرطان' }, items: [
        { en: 'Oncogene = dominant, gain (RAS, MYC, HER2)', ar: 'جين ورمي = سائد، اكتساب (RAS، MYC، HER2)' },
        { en: 'Suppressor = two-hit, loss (TP53, RB, APC, BRCA); 8 hallmarks; Warburg', ar: 'كابت = ضربتان، فقد (TP53، RB، APC، BRCA)؛ 8 سمات؛ Warburg' }
      ]},
      { icon: '📊', title: { en: 'Grade/stage/markers', ar: 'تدرّج/مرحلة/واسمات' }, items: [
        { en: 'Grade = differentiation; Stage = TNM (stronger); any M1 = IV; carcinoma→lymph, sarcoma→blood', ar: 'تدرّج = تمايز؛ مرحلة = TNM (أقوى)؛ أي M1 = IV؛ سرطانة→لمف، ساركومة→دم' },
        { en: 'CEA, AFP, CA19-9, CA125, PSA, β-hCG, calcitonin; markers monitor, not screen', ar: 'CEA، AFP، CA19-9، CA125، PSA، β-hCG، كالسيتونين؛ الواسمات للمتابعة لا التحرّي' }
      ]}
    ]
  },

  /* ===================== بنك الأسئلة ===================== */
  quizMeta: {
    title: 'بنك أسئلة — الباثولوجيا العامة (شامل)',
    intro: 'أسئلة عالية العائد تغطّي كامل مبادئ علم الأمراض العام. اختر الإجابة ليظهر التفسير.'
  },
  quiz: [
    {
      type: 'اختيار من متعدد', category: 'التكيّفات',
      q: 'تحوّل ظهارة المريء السفلي من شائكة طبقية إلى عمودية (مريء باريت) هو مثال على:',
      options: ['ضخامة (hypertrophy)', 'حؤول (metaplasia)', 'خلل تنسّج (dysplasia)', 'كشم (anaplasia)'],
      correct: 1,
      exp: 'الحؤول (metaplasia) = استبدال عكوس لنوع خلوي ناضج بآخر عبر إعادة برمجة الخلايا الجذعية. مريء باريت = شائكة←عمودية، وهو عامل خطر لخلل التنسّج ثم السرطانة الغدّية.'
    },
    {
      type: 'اختيار من متعدد', category: 'التكيّفات',
      q: 'تضخّم البطين الأيسر استجابةً لفرط الضغط الشرياني المزمن يحدث أساساً عبر:',
      options: ['فرط تنسّج (زيادة عدد الخلايا)', 'ضخامة (زيادة حجم الخلية)', 'حؤول', 'ضمور'],
      correct: 1,
      exp: 'العضلة القلبية خلايا دائمة لا تنقسم، فالنمو الوحيد الممكن هو الضخامة (زيادة حجم الخلية بمزيد من البروتينات البنيوية). والضخامة المرضية تتطوّر لاحقاً لقصور قلب.'
    },
    {
      type: 'اختيار من متعدد', category: 'أذية الخلية',
      q: 'ما الحدث المركزي الذي يفسّر انتباج الخلية كأبكر تغيّر في الأذية الإقفارية؟',
      options: ['تفعيل الكاسبيزات', 'نفاد ATP وفشل مضخة Na⁺/K⁺-ATPase', 'تحرّر سيتوكروم c', 'انقلاب الفوسفاتيديل سيرين'],
      correct: 1,
      exp: 'الإقفار → نفاد ATP → فشل مضخة Na⁺/K⁺-ATPase → دخول الصوديوم والماء → انتباج الخلية (أبكر تغيّر عكوس). أما الكاسبيزات وسيتوكروم c فمرتبطة بالاستماتة.'
    },
    {
      type: 'اختيار من متعدد', category: 'أذية الخلية',
      q: 'أي عبارة تصف نقطة «اللاعودة» في الأذية غير العكوسة؟',
      options: [
        'انفصال الريباسات وتبدّل دهني',
        'تدفّق هائل للكالسيوم + أذية غشائية شديدة + انتقال نفاذية الميتوكوندريا',
        'تكتّل بسيط للكروماتين',
        'تنفّط الغشاء العكوس'
      ],
      correct: 1,
      exp: 'التدفّق الهائل للـCa²⁺ يُفعّل الفوسفوليبازات والبروتيازات والإندونوكليازات، مع أذية غشائية شديدة وفتح mPTP ونفاد ATP = اللاعودة. الباقي تغيّرات عكوسة.'
    },
    {
      type: 'اختيار من متعدد', category: 'الجذور الحرّة',
      q: 'في جرعة الباراسيتامول المفرطة، الآلية الكبدية السمّية وترياقها هما:',
      options: [
        'تثبيط COX؛ والعلاج بالأسبرين',
        'استنفاد الغلوتاثيون بـNAPQI؛ والترياق N-أسيتيل سيستئين',
        'فرط الكالسيوم؛ والعلاج بالكالسيتونين',
        'انحلال دم؛ والعلاج بالحديد'
      ],
      correct: 1,
      exp: 'مستقلَب الباراسيتامول NAPQI يستنفد الغلوتاثيون → إجهاد تأكسدي ونخر كبدي. الترياق N-أسيتيل سيستئين يجدّد مخزون الغلوتاثيون. وSOD/الكاتالاز/بيروكسيداز الغلوتاثيون من الدفاعات المضادّة للأكسدة.'
    },
    {
      type: 'صح/خطأ', category: 'الإقفار وإعادة الإرواء',
      q: 'إعادة إرواء نسيج مُقفر لكن حيّ قد تُفاقم الأذية عبر انفجار الجذور الحرّة وفرط الكالسيوم وتجنيد العَدِلات وتفعيل المتمّمة.',
      options: ['صح', 'خطأ'],
      correct: 0,
      exp: 'صح. هذه أذية الإقفار–إعادة الإرواء، وهي مهمّة في التكليب الوعائي وزرع الأعضاء وإعادة تروية الاحتشاء وإنعاش الصدمة، وتفسّر موت بعض الخلايا فقط بعد عودة الجريان.'
    },
    {
      type: 'صح/خطأ', category: 'الموت الخلوي',
      q: 'الاستماتة (apoptosis) عملية تستهلك الطاقة (ATP) ولا تُحدِث استجابة التهابية.',
      options: ['صح', 'خطأ'],
      correct: 0,
      exp: 'صح. الاستماتة فعّالة تعتمد ATP والكاسبيزات، والغشاء يبقى سليماً (أجسام استماتية تُبتلَع بصمت) فلا التهاب — بعكس النخر الذي يسكب DAMPs ويُلهب.'
    },
    {
      type: 'اختيار من متعدد', category: 'الموت الخلوي',
      q: 'المسار الجوهري (الميتوكوندري) للاستماتة يتميّز بـ:',
      options: [
        'تفعيل Fas/FADD والكاسباز 8',
        'تحرّر سيتوكروم c وتشكّل الأبوبتوسوم وتفعيل الكاسباز 9، وتنظّمه عائلة BCL-2',
        'قصّ gasdermin D بالكاسباز 1',
        'أكسدة دهون معتمدة على الحديد'
      ],
      correct: 1,
      exp: 'الجوهري: إجهاد داخلي → BAX/BAK يفتحان الغشاء الميتوكوندري (يعاكسهما BCL-2) → تحرّر سيتوكروم c → أبوبتوسوم مع APAF-1 → كاسباز 9 → الكاسبيزات المنفّذة. أما Fas/كاسباز 8 فالمسار الخارجي، وgasdermin D فالـpyroptosis.'
    },
    {
      type: 'اختيار من متعدد', category: 'أنماط النخر',
      q: 'احتشاء الدماغ الإقفاري يُحدِث نمط النخر:',
      options: ['تخثّري (coagulative)', 'تمييعي (liquefactive)', 'جبني (caseous)', 'دهني (fat)'],
      correct: 1,
      exp: 'الدماغ استثناء الجهاز العصبي: يُحدِث نخراً تمييعياً (غنى بالدهن وفقر بالستروما، هضم إنزيمي). أما باقي الأعضاء الصلبة فالاحتشاء فيها تخثّري (البنية محفوظة، خلايا شبحية).'
    },
    {
      type: 'اختيار من متعدد', category: 'أنماط النخر',
      q: 'التصبّن (saponification) للدهن مع تشكّل صابون كلسي أبيض طباشيري مميّز لـ:',
      options: ['السل', 'التهاب البنكرياس الحاد', 'فرط الضغط الخبيث', 'الغنغرينا الجافة'],
      correct: 1,
      exp: 'النخر الدهني في التهاب البنكرياس الحاد: تحرّر الليباز يحلّل الدهن، والأحماض الدهنية الحرّة ترتبط بالكالسيوم (تصبّن) → بقع بيضاء كلسية. والنخر الجبني للسل والفيبريني للالتهاب الوعائي المناعي.'
    },
    {
      type: 'اختيار من متعدد', category: 'التكلّس',
      q: 'مريض بفرط جارات الدرق وفرط كلس الدم يطوّر ترسّبات كلسية في رئة وكلية طبيعيتي النسيج. هذا التكلّس هو:',
      options: ['عَطَبي (dystrophic)', 'نقيلي (metastatic)', 'فيزيولوجي', 'وشمي'],
      correct: 1,
      exp: 'التكلّس النقيلي يحدث في نسيج طبيعي بسبب فرط كلس الدم (فرط جارات الدرق، تخريب عظمي، فرط فيتامين D، فشل كلوي). أما العطبي ففي نسيج متضرّر مع كلس مصل طبيعي (لويحات، صمّامات، نخر دهني).'
    },
    {
      type: 'اختيار من متعدد', category: 'الالتهاب الحاد',
      q: 'في تجنيد العَدِلات، أي جزيئات تتوسّط مرحلة «التدحرج» الرخو على البطانة؟',
      options: ['الإنتغرينات وICAM-1', 'السيلكتينات (E/P/L-selectin)', 'PECAM-1 (CD31)', 'الكاديرينات'],
      correct: 1,
      exp: 'التدحرج الرخو تتوسّطه السيلكتينات (E على البطانة، P من أجسام Weibel-Palade، L على الكريات). ثم يأتي الالتصاق الثابت بالإنتغرينات/ICAM-1، فالانسلال عبر PECAM-1. وعيب الإنتغرينات = عوز الالتصاق الكرياتي.'
    },
    {
      type: 'اختيار من متعدد', category: 'الالتهاب الحاد',
      q: 'الستيرويدات تثبّط الالتهاب أساساً بتثبيط أيّ إنزيم في مسار حمض الأراكيدونيك؟',
      options: ['الفوسفوليباز A₂', 'COX فقط', '5-ليبوكسيجيناز فقط', 'الميلوبيروكسيداز'],
      correct: 0,
      exp: 'الستيرويدات تثبّط الفوسفوليباز A₂ فتمنع تحرّر حمض الأراكيدونيك (فتُثبَّط البروستاغلاندينات والليكوترينات معاً). أما NSAIDs/الأسبرين فتثبّط COX فقط (بروستاغلاندينات/ثرومبوكسان).'
    },
    {
      type: 'اختيار من متعدد', category: 'الالتهاب الحُبيبي',
      q: 'مريض سيُبدأ له مثبّط TNF (إنفليكسيماب). لماذا يجب تحرّي السل الكامن أولاً؟',
      options: [
        'لأن TNF يسبّب السل مباشرةً',
        'لأن TNF ضروري لتشكّل الورم الحبيبي واحتواء السل، فحصره يعيد تنشيطه',
        'لأن إنفليكسيماب مضاد حيوي للسل',
        'لا علاقة بين الاثنين'
      ],
      correct: 1,
      exp: 'تشكّل الورم الحبيبي يتطلّب IFN-γ وIL-12 وTNF. حصر TNF يفكّك الأورام الحبيبية المحتوية للسل الكامن → إعادة تنشيط. لذا يُفحص ويُعالَج السل الكامن قبل البدء.'
    },
    {
      type: 'اختيار من متعدد', category: 'الالتئام',
      q: 'أي الخلايا تُصنّف «دائمة» (permanent) فتلتئم بالندبة لا بالتجدّد؟',
      options: ['خلايا الكبد', 'ظهارة الأمعاء', 'العصبونات والعضلة القلبية', 'الأرومات الليفية'],
      correct: 2,
      exp: 'العصبونات والعضلة القلبية والهيكلية دائمة (لا تعود لدورة الخلية) → تلتئم بالندبة. الكبد وأنابيب الكلية والأرومات «مستقرّة»، وظهارة الأمعاء والجلد ونقي العظم «لابيلة».'
    },
    {
      type: 'اختيار من متعدد', category: 'الالتئام',
      q: 'في إعادة تشكّل الندبة (طور النضج)، التغيّر الجوهري في الكولاجين هو:',
      options: [
        'استبدال كولاجين I بكولاجين III',
        'استبدال كولاجين III بالأقوى كولاجين I، مع زيادة التصالب',
        'اختفاء الكولاجين تماماً',
        'تحوّل الكولاجين إلى إيلاستين'
      ],
      correct: 1,
      exp: 'النسيج الحبيبي الباكر غني بكولاجين III، ثم يُستبدَل في النضج بالأقوى كولاجين I (تعيد ميتالوبروتيازات القالب التشكيل، وتحتاج زنك)، فترتفع المتانة الشدّية حتى ~70–80% من الأصلية (لا 100%).'
    },
    {
      type: 'اختيار من متعدد', category: 'الالتئام',
      q: 'ندبة يمتدّ فيها الكولاجين (خاصة النوع III) خارج حدود الجرح الأصلية ولا تتراجع وتنكس بعد الاستئصال هي:',
      options: ['ندبة ضخامية', 'جُدرة (keloid)', 'تقفّع', 'تحبّب طبيعي'],
      correct: 1,
      exp: 'الجُدرة (keloid) تتجاوز حدود الجرح، لا تتراجع، وتنكس بعد الاستئصال (استعداد وراثي، شائعة في البشرة الداكنة والقصّ/شحمة الأذن). أما الندبة الضخامية فتبقى ضمن حدود الجرح وقد تتراجع.'
    },
    {
      type: 'اختيار من متعدد', category: 'الأورام',
      q: 'أي صفة تُعدّ السمة المميّزة القاطعة للخباثة؟',
      options: ['النمو السريع', 'القدرة على إحداث نقائل (metastasis)', 'كبر الحجم', 'وجود محفظة'],
      correct: 1,
      exp: 'النقائل = السمة القاطعة للخباثة (الأورام السليمة لا تنتقل أبداً). والغزو عبر الغشاء القاعدي والكشم (anaplasia) والانقسامات الشاذة مميّزات أخرى للخباثة.'
    },
    {
      type: 'اختيار من متعدد', category: 'التسمية',
      q: 'أي من التالي خبيث رغم أن اسمه ينتهي بـ«-oma» الموحية بالسلامة؟',
      options: ['ورم شحمي (lipoma)', 'ورم غدّي (adenoma)', 'ميلانوما (melanoma)', 'ورم عضلي أملس (leiomyoma)'],
      correct: 2,
      exp: 'الميلانوما خبيثة (وكذلك اللمفومة والمنوية وأرومي الدبق والورم المتوسّط mesothelioma والورم الكبدي HCC) رغم لاحقة «-oma». الباقي أورام سليمة.'
    },
    {
      type: 'اختيار من متعدد', category: 'التسمية',
      q: 'كتلة من نسيج ناضج أصيل في موقعها (مثل الرئة) لكن مشوّهة التنظيم، سليمة، تُسمّى:',
      options: ['مسخي/تيراتوما (teratoma)', 'هامارتوما (hamartoma)', 'كوريستوما (choristoma)', 'ساركومة'],
      correct: 1,
      exp: 'هامارتوما (hamartoma) = نمو مشوّه التنظيم لنسيج ناضج أصيل في الموقع (سليم). أما كوريستوما (choristoma) فنسيج طبيعي هاجر لموقع غريب، والمسخي (teratoma) ورم خلايا جنسية بطبقتين جرثوميتين فأكثر.'
    },
    {
      type: 'اختيار من متعدد', category: 'الجينات',
      q: 'جين TP53 الكابت للورم يوصف بأنه:',
      options: [
        'جين ورمي سائد يحتاج طفرة أليل واحد',
        'كابت للورم يحتاج إصابة كلا الأليلين («ضربتان») وهو الأكثر تطفّراً في السرطان، وفقدُه المورّث = Li-Fraumeni',
        'جين إصلاح دنا فقط',
        'مضاد للاستماتة'
      ],
      correct: 1,
      exp: 'TP53 («حارس الجينوم» على 17p) كابت للورم بفرضية الضربتين، يوقف الدورة للإصلاح (عبر p21) أو يُطلق الاستماتة، وهو الأكثر تطفّراً في سرطانات الإنسان؛ فقدُه المورّث = Li-Fraumeni.'
    },
    {
      type: 'اختيار من متعدد', category: 'الجينات',
      q: 'جين RAS الورمي يقود النمو السرطاني لأنه عند تطفّره:',
      options: [
        'يفقد القدرة على حلمهة GTP فيبقى «مُشغّلاً» باستمرار',
        'يحتاج إصابة كلا الأليلين',
        'يثبّط دورة الخلية',
        'يصلح الدنا'
      ],
      correct: 0,
      exp: 'RAS بروتين GTPase؛ الطفرة تفقده القدرة على حلمهة GTP فيعلق بشكله الفعّال (GTP) → إشارة نمو MAPK مستمرّة. وهو اكتساب وظيفة (سائد، أليل واحد يكفي) وأشيع جين ورمي في أورام الإنسان.'
    },
    {
      type: 'اختيار من متعدد', category: 'الانتشار',
      q: 'الطريق الأوّلي المعتاد لانتشار السرطانات (carcinomas) هو:',
      options: ['الدموي', 'اللمفي', 'عبر التجاويف المصلية', 'العصبي'],
      correct: 1,
      exp: 'السرطانات (الظهارية) تنتشر لمفياً أولاً عادةً (إلى العقد الناحية المصرِّفة — أساس خزعة العقدة الخافرة)؛ أما الساركومات (المتوسّطة) فدموياً أولاً (الكبد والرئة الأشيع).'
    },
    {
      type: 'اختيار من متعدد', category: 'الغزو والنقائل',
      q: 'أيّ تغيّر جزيئي يُعدّ خطوة مبكّرة في تفكّك خلايا السرطانة وبدء الغزو؟',
      options: [
        'فرط تعبير E-cadherin',
        'تنظيم E-cadherin نزولاً (فقد التصاق خلية-خلية)',
        'زيادة مثبّطات MMP',
        'فرط MHC-I'
      ],
      correct: 1,
      exp: 'فقد/تنظيم E-cadherin نزولاً يفكّك الالتصاق بين الخلايا (جزء من EMT) ويسمح ببدء الغزو، يتلوه تحليل الغشاء القاعدي بـ MMP-9 ثم دخول الأوعية. وفرط MHC-I يساعد التعرّف المناعي لا الغزو.'
    },
    {
      type: 'اختيار من متعدد', category: 'التدرّج والمرحلة',
      q: 'في علم الأورام، نظام TNM يصف:',
      options: [
        'درجة التمايز النسيجي للورم',
        'الامتداد التشريحي: الورم البدئي والعقد والنقائل (وأي M1 = المرحلة IV)',
        'نوع الطفرة الجينية',
        'استجابة الورم للعلاج الكيميائي'
      ],
      correct: 1,
      exp: 'TNM = المرحلة (Stage): T حجم/عمق الورم البدئي، N العقد الناحية، M النقائل البعيدة؛ وأي M1 = المرحلة IV. والمرحلة عموماً أقوى إنذارياً من التدرّج (Grade) الذي يصف درجة التمايز.'
    },
    {
      type: 'اختيار من متعدد', category: 'الواسمات',
      q: 'الواسم الورمي AFP يرتفع تقليدياً في:',
      options: ['القولون والمستقيم', 'البروستات', 'سرطانة الخلية الكبدية وأورام الخلايا الجنسية غير المنوية', 'المبيض'],
      correct: 2,
      exp: 'AFP: سرطانة الخلية الكبدية والأورام الجنسية غير المنوية (كيس المُحّ). CEA→قولون، PSA→بروستات، CA125→مبيض، CA19-9→بنكرياس، كالسيتونين→درق لبّية.'
    },
    {
      type: 'اختيار من متعدد', category: 'الواسمات',
      q: 'أيّ عبارة صحيحة بخصوص الاستخدام السريري للواسمات الورمية؟',
      options: [
        'مثالية لتحرّي عامة السكان لأن نوعيتها عالية',
        'دورها الرئيسي متابعة الاستجابة للعلاج وكشف النكس، لا تحرّي عامة السكان',
        'تشخّص السرطان وحدها بشكل قاطع',
        'PSA نوعي للسرطان لا للعضو'
      ],
      correct: 1,
      exp: 'الواسمات عموماً غير مناسبة لتحرّي عامة السكان (نوعية منخفضة → إيجابيات كاذبة)؛ أدوارها متابعة الاستجابة وكشف النكس وأحياناً الإنذار. وPSA نوعي للعضو لا للسرطان (يرتفع في BPH/التهاب البروستات).'
    },
    {
      type: 'اختيار من متعدد', category: 'نظيرة الورمية',
      q: 'سرطانة الرئة صغيرة الخلايا ترتبط كلاسيكياً بمتلازمة نظيرة ورمية تسبّب نقص صوديوم الدم عبر:',
      options: [
        'PTHrP (فرط كلس)',
        'ADH هاجر (SIADH)',
        'إريثروبويتين هاجر (كثرة حُمر)',
        'إفراز كالسيتونين'
      ],
      correct: 1,
      exp: 'سرطانة الرئة صغيرة الخلايا تفرز ADH هاجراً → SIADH ونقص صوديوم؛ وقد تفرز ACTH هاجراً (كوشينغ). أما PTHrP وفرط الكلس فيرتبطان بالسرطانة الشائكة (رئة/رأس وعنق).'
    },
    {
      type: 'اختيار من متعدد', category: 'مناعة الورم',
      q: 'كيف تتهرّب الأورام من الجهاز المناعي عبر «نقاط التفتيش»، وما المبدأ العلاجي المقابل؟',
      options: [
        'بفرط MHC-I؛ والعلاج بتثبيطه',
        'بتفعيل PD-L1→PD-1 وCTLA-4 لإطفاء خلايا T؛ والعلاج بمثبّطات نقاط التفتيش لرفع الكوابح',
        'بزيادة مستضدّات الورم؛ والعلاج بإزالتها',
        'بفرط خلايا CD8؛ والعلاج بحصرها'
      ],
      correct: 1,
      exp: 'الأورام تُفعّل نقاط التفتيش (PD-L1→PD-1، CTLA-4) لإطفاء خلايا T (مع فقد MHC-I وإفراز TGF-β/IL-10 وتجنيد Tregs). ومثبّطات نقاط التفتيش (نيفولوماب/بيمبروليزوماب، إيبيليموماب) ترفع هذه الكوابح فتُطلق المناعة المضادّة للورم.'
    }
  ]
};
