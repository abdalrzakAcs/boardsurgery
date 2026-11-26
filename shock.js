/* ============================================================
   الصدمة (Shock) — تغطية شاملة كاملة
   المصدر: Sabiston Textbook of Surgery, 22nd ed., Chapter 33
   المؤلفون: Paige Farley, Sawyer G. Smith, Jason L. Sperry, Martin A. Schreiber
   ------------------------------------------------------------
   تغطية كاملة للنصف الخاص بالصدمة من الفصل (الصدمة، الإمراض، الأنواع،
   النزف، المراقبة، الإنعاش، النقل الكتلي، رافعات الضغط، المؤشّرات) —
   بلا حذف ولا اختصار — بصياغة منظّمة (نوطة/جداول) من إنشائي، لا نسخ حرفي.
   ثنائية اللغة. (الشوارد والسوائل في موديول منفصل.)
   ============================================================ */
window.LECTURE_DATA = {
  meta: {
    pageTitle: 'الصدمة (Shock) — تغطية كاملة — البورد الجراحي',
    brand: 'M Y · E X A M S',
    title: 'الصدمة — تغطية كاملة',
    subtitle: 'Shock · Sabiston فصل 33 · Farley · Smith · Sperry · Schreiber',
    metaItems: [
      { icon: '🩸', text: 'فصل 33 — نصف الصدمة كامل' },
      { icon: '📊', text: 'كل الأقسام والجداول' },
      { icon: '🌐', text: 'إنكليزي ↔ عربي' }
    ],
    footer: {
      brand: 'M Y · E X A M S',
      line1: 'منصة تحضير البورد الجراحي',
      line2: 'المصدر: Sabiston Textbook of Surgery, 22nd ed., Ch.33 — تغطية مُعاد صياغتها للأغراض التعليمية'
    }
  },

  tabs: [
    { id: 'definition',   icon: '💡', label: { en: 'Definition & Concept', ar: 'التعريف والمفهوم' } },
    { id: 'classification', icon: '🗂️', label: { en: 'Classification', ar: 'تصنيف الصدمة' } },
    { id: 'oxygen',       icon: '🫁', label: { en: 'Oxygen Delivery', ar: 'إيصال الأكسجين' } },
    { id: 'compensatory', icon: '⚙️', label: { en: 'Compensatory Response', ar: 'الاستجابة التعويضية' } },
    { id: 'hemorrhage',   icon: '🩸', label: { en: 'Bleeding & ATLS Classes', ar: 'النزف وأصناف ATLS' } },
    { id: 'markers',      icon: '🧪', label: { en: 'Lactate · Base Deficit · SI', ar: 'اللاكتات والعجز ومؤشّر الصدمة' } },
    { id: 'triad',        icon: '💀', label: { en: 'Lethal Triad', ar: 'الثالوث المميت' } },
    { id: 'monitoring',   icon: '🔎', label: { en: 'Monitoring & Endpoints', ar: 'المراقبة والمؤشّرات' } },
    { id: 'septic',       icon: '🌡️', label: { en: 'Septic Shock', ar: 'الصدمة الإنتانية' } },
    { id: 'resuscitation',icon: '🚑', label: { en: 'Modern Resuscitation', ar: 'الإنعاش الحديث' } },
    { id: 'transfusion',  icon: '💉', label: { en: 'Transfusion & MTP', ar: 'النقل والبروتوكول الكتلي' } },
    { id: 'pressors',     icon: '💊', label: { en: 'Pressors · Fluids · Future', ar: 'الرافعات والسوائل والمستقبل' } },
    { id: 'quiz',         icon: '📝', label: { en: 'Question Bank', ar: 'بنك الأسئلة' } }
  ],

  sections: [
    /* ===================== 1) التعريف والمفهوم ===================== */
    {
      id: 'definition',
      title: { en: 'Definition & Concept of Shock', ar: 'تعريف الصدمة ومفهومها' },
      intro: { en: 'Source: Sabiston 22e, Ch.33 — Shock (definition, history, Blalock causes).', ar: 'المصدر: Sabiston ط22، فصل 33 — الصدمة (التعريف، التاريخ، أسباب Blalock).' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `The widely accepted definition of shock is <strong>inadequate perfusion of tissue</strong> — not merely inadequate oxygenation. Although oxygen is the most critical nutrient, blood is far more complex: it carries buffers, cells, antibodies, hormones, electrolytes, and antitoxins. The "delivery side" depends on blood volume, anemia, and cardiac output (CO); nutrient <em>use</em> is further affected by infection, drugs, and vascular tone (lost sympathetic tone in neurogenic shock; fallen systemic vascular resistance in sepsis). Gross (1872) memorably called shock "a rude unhinging of the machinery of life."`,
            ar: `التعريف المقبول على نطاق واسع للصدمة هو <strong>عدم كفاية تروية النسج</strong> — وليس مجرّد نقص الأكسجة. ورغم أنّ الأكسجين أهمّ مُغذٍّ، فالدم أعقد بكثير: يحمل دارئات، خلايا، أضداداً، هرمونات، شوارد، ومضادات ذيفان. و«جانب الإيصال» يعتمد على حجم الدم وفقر الدم والنتاج القلبي (CO)؛ واستخدام المُغذّيات يتأثّر أيضاً بالإنتان والأدوية والتوتر الوعائي (فقد التوتر الودّي في الصدمة العصبية؛ وهبوط المقاومة الوعائية الجهازية في الإنتان). ووصف Gross الصدمة (1872) بأنها «تفكيك فظّ لآلة الحياة».`
          }
        },
        {
          type: 'card', hy: '★ مفاهيم تاريخية مفتاحية',
          title: { en: 'Key historical concepts', ar: 'مفاهيم تاريخية مفتاحية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Crile:</strong> reduced <em>circulating blood volume</em> (not just low BP) is the most critical factor; epinephrine is central to the shock response (shifting blood from gut to brain/extremities, mobilizing hepatic glucose).', ar: '<strong>Crile:</strong> نقص <em>حجم الدم الدائر</em> (لا مجرّد هبوط الضغط) هو أهمّ عامل؛ والإبينفرين محوري في استجابة الصدمة (نقل الدم من الأمعاء إلى الدماغ/الأطراف، وتحرير الغلوكوز الكبدي).' },
              { en: '<strong>Blalock (1930s):</strong> almost all acute injuries cause fluid/electrolyte changes from a fall in <strong>effective circulating volume</strong>; injured tissue loses extracellular fluid (ECF) unavailable to circulation — the origin of the <strong>"third space"</strong> concept.', ar: '<strong>Blalock (الثلاثينيات):</strong> تقريباً كل الرضوض الحادة تُحدِث تغيّرات سوائل/شوارد من هبوط <strong>الحجم الدائر الفعّال</strong>؛ والنسيج المصاب يفقد سائلاً خارج خلوي (ECF) غير متاح للدوران — وهو أصل مفهوم <strong>«الحيّز الثالث»</strong>.' },
              { en: '<strong>Wiggers:</strong> described <strong>"irreversible shock"</strong> — in his dog preparation, after a period of compensated then uncompensated shock (needing reinfusion of shed blood just to hold BP at 40 mmHg), the animals died despite resuscitation.', ar: '<strong>Wiggers:</strong> وصف <strong>«الصدمة اللاعكوسة»</strong> — في نموذجه الكلبي، بعد طور تعويضي ثم لا تعويضي (يتطلّب إعادة حقن الدم المسفوك لمجرّد إبقاء الضغط 40 ملم زئبق)، ماتت الحيوانات رغم الإنعاش.' },
              { en: '<strong>Hemorrhage models:</strong> the pressure-controlled Wiggers prep is reproducible but artificial; the uncontrolled-hemorrhage model is most realistic but highly variable. Smith and colleagues bridged the two with a <strong>hybrid model</strong>: a standardized <strong>grade V liver laceration in swine</strong> that bleed to a set pressure or fixed volume before packing — removing the variability classically tied to uncontrolled hemorrhage.', ar: '<strong>نماذج النزف:</strong> نموذج Wiggers المضبوط بالضغط قابل للتكرار لكنه مصطنع؛ ونموذج النزف غير المضبوط أكثر واقعية لكنه شديد التغيّر. وجمع Smith وزملاؤه بينهما بـ<strong>نموذج هجين</strong>: <strong>تمزّق كبدي من الدرجة V في الخنزير</strong> ينزف حتى ضغط محدّد أو حجم ثابت قبل الحشو — مزيلاً التغيّر المرتبط تقليدياً بالنزف غير المضبوط.' },
              { en: '<strong>WWII transfusion lesson:</strong> whole blood was mixed with sodium citrate in a <strong>6:1 ratio</strong> to chelate (bind) calcium and prevent clotting — an early, effective anticoagulation strategy for stored/transfused blood.', ar: '<strong>درس نقل الحرب العالمية الثانية:</strong> كان الدم الكامل يُمزَج مع سيترات الصوديوم بنسبة <strong>6:1</strong> ليخلب (يستخلب) الكالسيوم ويمنع التخثّر — استراتيجية تمييع باكرة وفعّالة للدم المخزّن/المنقول.' }
            ]}
          ]
        },
        {
          type: 'table', hy: '★ أسباب الصدمة حسب Blalock (Box 33.1)',
          caption: { en: 'Blalock\'s mechanisms of shock (1930)', ar: 'آليات الصدمة عند Blalock (1930)' },
          headers: [ { en: 'Category', ar: 'الفئة' }, { en: 'Mechanism', ar: 'الآلية' } ],
          rows: [
            [ { en: 'Hematogenic (oligemia)', ar: 'دموي المنشأ (نقص دم)' }, { en: 'Loss of circulating blood volume (hemorrhage)', ar: 'فقد حجم الدم الدائر (نزف)' } ],
            [ { en: 'Neurogenic', ar: 'عصبي المنشأ' }, { en: 'Primarily nervous influences (lost vascular tone)', ar: 'تأثيرات عصبية أساساً (فقد التوتر الوعائي)' } ],
            [ { en: 'Vasogenic', ar: 'وعائي المنشأ' }, { en: 'Decreased vascular resistance + increased capacity (as in sepsis)', ar: 'نقص المقاومة الوعائية + زيادة السعة (كما في الإنتان)' } ],
            [ { en: 'Cardiogenic', ar: 'قلبي المنشأ' }, { en: 'Pump failure (tamponade, myocardial infarction)', ar: 'فشل المضخة (اندحاس، احتشاء عضلة قلبية)' } ],
            [ { en: 'Large-volume ECF loss', ar: 'فقد ECF كبير الحجم' }, { en: 'Diarrhea, vomiting, fistula drainage', ar: 'إسهال، إقياء، نزّ ناسور' } ]
          ]
        },
        {
          type: 'info-box', variant: 'warning',
          html: {
            en: `Three anatomic levels of cardiovascular failure (Fig. 33.5): <strong>① the heart</strong> — extrinsic (tension pneumothorax, hemothorax, tamponade) or intrinsic (MI, contusion/laceration, failure); <strong>② large/medium vessels</strong> — hemorrhage and volume loss; <strong>③ small vessels</strong> — neurologic dysfunction or sepsis causing vasodilation and maldistribution.`,
            ar: `ثلاثة مستويات تشريحية للفشل القلبي الوعائي (شكل 33.5): <strong>① القلب</strong> — خارجي (استرواح صدر ضاغط، صدر مدمّى، اندحاس) أو داخلي (احتشاء، كدمة/تمزّق، فشل)؛ <strong>② الأوعية الكبيرة/المتوسطة</strong> — نزف وفقد حجم؛ <strong>③ الأوعية الصغيرة</strong> — خلل عصبي أو إنتان يُحدِث توسّعاً وعائياً وسوء توزّع.`
          }
        }
      ]
    },

    /* ===================== 2) التصنيف ===================== */
    {
      id: 'classification',
      title: { en: 'Classification of Shock', ar: 'تصنيف الصدمة' },
      intro: { en: 'Source: Sabiston 22e, Ch.33 — Types of shock (Fig. 33.5) & hemodynamic profiles.', ar: 'المصدر: Sabiston ط22، فصل 33 — أنواع الصدمة (شكل 33.5) والملامح الدموية الديناميكية.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Shock is classified by mechanism into <strong>hypovolemic/hemorrhagic, cardiogenic, obstructive, and distributive</strong> (septic, neurogenic, anaphylactic, adrenal). Although the chapter centers on hemorrhage — the surgeon's most common shock — each type has a distinct hemodynamic fingerprint defined by cardiac output, systemic vascular resistance (SVR), and filling pressure (preload).`,
            ar: `تُصنّف الصدمة حسب الآلية إلى <strong>نقص حجمية/نزفية، قلبية، انسدادية، وتوزيعية</strong> (إنتانية، عصبية، تأقية، كظرية). ورغم أنّ الفصل يتمحور حول النزف — أشيع صدمة لدى الجرّاح — فإنّ لكل نوع بصمة دموية ديناميكية مميّزة يحدّدها النتاج القلبي والمقاومة الوعائية الجهازية (SVR) وضغط الامتلاء (الحمل القبلي).`
          }
        },
        {
          type: 'table', hy: '★★ الملمح الدموي الديناميكي — يُسأل كثيراً',
          caption: { en: 'Hemodynamic profiles by shock type', ar: 'الملامح الدموية الديناميكية حسب نوع الصدمة' },
          headers: [
            { en: 'Type', ar: 'النوع' },
            { en: 'Cardiac output', ar: 'النتاج القلبي' },
            { en: 'SVR (afterload)', ar: 'المقاومة (الحمل البعدي)' },
            { en: 'Preload (CVP/PCWP)', ar: 'الحمل القبلي' },
            { en: 'Skin', ar: 'الجلد' }
          ],
          rows: [
            [ { en: 'Hypovolemic / hemorrhagic', ar: 'نقص حجمي / نزفي' }, '↓', '↑', '↓', { en: 'Cool, clammy', ar: 'بارد رطب' } ],
            [ { en: 'Cardiogenic', ar: 'قلبي' }, '↓', '↑', '↑', { en: 'Cool, clammy', ar: 'بارد رطب' } ],
            [ { en: 'Obstructive', ar: 'انسدادي' }, '↓', '↑', { en: '↑ / variable', ar: '↑ / متغيّر' }, { en: 'Cool', ar: 'بارد' } ],
            [ { en: 'Distributive (septic/anaphylactic)', ar: 'توزيعي (إنتاني/تأقي)' }, { en: '↑ or normal', ar: '↑ أو طبيعي' }, '↓↓', '↓', { en: 'Warm (early)', ar: 'دافئ (باكراً)' } ],
            [ { en: 'Neurogenic', ar: 'عصبي' }, { en: '↓ / normal', ar: '↓ / طبيعي' }, '↓', '↓', { en: 'Warm, dry', ar: 'دافئ جاف' } ]
          ]
        },
        {
          type: 'compare-grid',
          cards: [
            { variant: 'acute', title: { en: 'Obstructive — mechanical', ar: 'انسدادي — ميكانيكي' },
              blocks: [{ type: 'list', style: 'fancy', items: [
                { en: 'Extracardiac block to filling/ejection: <strong>tension pneumothorax, cardiac tamponade, massive pulmonary embolism</strong>.', ar: 'إعاقة خارج قلبية للامتلاء/القذف: <strong>استرواح صدر ضاغط، اندحاس قلبي، صمّة رئوية كتلية</strong>.' },
                { en: 'Treatment = relieve the obstruction (needle/finger decompression then chest tube; pericardiocentesis); fluids are only a bridge.', ar: 'العلاج = إزالة الانسداد (تخفيف ضغط بإبرة/إصبع ثم أنبوب صدري؛ بزل التامور)؛ والسوائل مجرّد جسر.' }
              ]}]
            },
            { variant: 'malignant', title: { en: 'Distributive — vasodilatory', ar: 'توزيعي — توسّعي وعائي' },
              blocks: [{ type: 'list', style: 'fancy', items: [
                { en: 'Loss of vascular tone → low SVR, maldistribution: <strong>septic, neurogenic, anaphylactic, adrenal</strong>.', ar: 'فقد التوتر الوعائي → SVR منخفض وسوء توزّع: <strong>إنتاني، عصبي، تأقي، كظري</strong>.' },
                { en: 'Warm, high/normal CO early; needs vasopressors after volume, plus cause-specific therapy.', ar: 'دافئ، نتاج مرتفع/طبيعي باكراً؛ يحتاج رافعات ضغط بعد الحجم، مع علاج نوعي للسبب.' }
              ]}]
            }
          ]
        }
      ]
    },

    /* ===================== 3) إيصال الأكسجين ===================== */
    {
      id: 'oxygen',
      title: { en: 'Oxygen Delivery & Consumption', ar: 'إيصال الأكسجين واستهلاكه' },
      intro: { en: 'Source: Sabiston 22e, Ch.33 — Oxygen Delivery (DO₂/VO₂), Starling, Optimization, Global vs Regional perfusion.', ar: 'المصدر: Sabiston ط22، فصل 33 — إيصال الأكسجين (DO₂/VO₂)، Starling، التحسين، التروية الكلية مقابل الموضعية.' },
      blocks: [
        {
          type: 'card', highlight: true, hy: '★★ معادلات DO₂ و VO₂',
          title: { en: 'The delivery & consumption equations', ar: 'معادلتا الإيصال والاستهلاك' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>DO₂ = CO × CaO₂</strong>. Arterial O₂ content: <strong>CaO₂ = (1.34 × Hb × SaO₂) + (0.003 × PaO₂)</strong>, Hb in g/dL. Each gram of Hb carries 1.34 mL O₂; a small amount is dissolved in plasma.', ar: '<strong>DO₂ = النتاج القلبي × CaO₂</strong>. والمحتوى الأكسجيني الشرياني: <strong>CaO₂ = (1.34 × Hb × SaO₂) + (0.003 × PaO₂)</strong>، والـHb بـ غ/دل. كل غرام Hb يحمل 1.34 مل O₂؛ وكمية صغيرة ذائبة في البلازما.' },
              { en: '<strong>VO₂ = CO × (CaO₂ − CvO₂) = CO × 1.34 × Hb × (SaO₂ − SvO₂)</strong>. Mixed-venous blood (pulmonary artery) is ~75% saturated, so consumption is normally only ~25% of delivery — a large reserve.', ar: '<strong>VO₂ = النتاج × (CaO₂ − CvO₂) = النتاج × 1.34 × Hb × (SaO₂ − SvO₂)</strong>. والدم الوريدي المختلط (الشريان الرئوي) مُشبَع ~75%، فالاستهلاك طبيعياً ~25% فقط من الإيصال — احتياطي كبير.' },
              { en: '<strong>CO = HR × stroke volume.</strong> Most acute change in CO comes from heart rate; in hemorrhage, falling volume lowers stroke volume and is compensated by tachycardia.', ar: '<strong>النتاج = النبض × حجم الضربة.</strong> ومعظم التغيّر الحاد في النتاج من النبض؛ وفي النزف، يخفض هبوط الحجم حجم الضربة ويُعوَّض بتسرّع القلب.' },
              { en: 'Normal values (Fig. 33.9): DO₂ ≈ <strong>1000 mL O₂/min</strong>, VO₂ ≈ <strong>250 mL/min</strong>. Below a critical DO₂, consumption becomes <em>delivery-dependent</em> (anaerobic threshold).', ar: 'القيم الطبيعية (شكل 33.9): DO₂ ≈ <strong>1000 مل O₂/د</strong>، VO₂ ≈ <strong>250 مل/د</strong>. وتحت DO₂ حرج يصبح الاستهلاك <em>معتمداً على الإيصال</em> (العتبة اللاهوائية).' }
            ]}
          ]
        },
        {
          type: 'info-box',
          html: {
            en: `<strong>Mixed-venous sampling:</strong> drawn from the distal port of a <strong>pulmonary artery catheter (PAC)</strong> — blood mixes there from the whole body. O₂ content is highest in IVC > SVC > coronary sinus. Modern PACs use a built-in oximeter (near-infrared) and can give continuous CO; older method inferred CO by <strong>thermodilution</strong> (iced/room-temp injectate). PACs have largely disappeared from the modern surgical ICU; central lines still give venous O₂, but it is <strong>central (ScvO₂), not mixed</strong>.`,
            ar: `<strong>أخذ العيّنة الوريدية المختلطة:</strong> من المنفذ البعيد لـ<strong>قثطار الشريان الرئوي (PAC)</strong> — حيث يختلط دم الجسم كله. والمحتوى الأكسجيني أعلى في الأجوف السفلي > الأجوف العلوي > الجيب التاجي. والقثاطر الحديثة تستخدم مؤكسجاً مدمجاً (أشعة تحت حمراء قريبة) وتعطي نتاجاً مستمراً؛ والطريقة القديمة تستنتج النتاج بـ<strong>التخفيف الحراري</strong> (حقنة مثلّجة/بحرارة الغرفة). وقد اختفى الـPAC تقريباً من العناية الجراحية الحديثة؛ والخطوط المركزية تعطي O₂ وريدياً لكنه <strong>مركزي (ScvO₂) لا مختلط</strong>.`
          }
        },
        {
          type: 'card', hy: '★ منحنى Starling والتحسين (Optimization)',
          title: { en: 'Starling curve & Shoemaker optimization', ar: 'منحنى Starling وتحسين Shoemaker' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Starling (1915):</strong> CO rises as ventricular fibers lengthen (preload ↑) up to a maximal filling point, beyond which CO no longer increases. LV end-diastolic volume is inferred from PAC <strong>wedge pressure</strong> (no valves between PA and LV) or by echocardiography.', ar: '<strong>Starling (1915):</strong> يرتفع النتاج مع استطالة ألياف البطين (↑الحمل القبلي) حتى نقطة امتلاء قصوى، بعدها لا يزيد. ويُستنتج الحجم الانبساطي النهائي للبطين الأيسر من <strong>ضغط الإسفين</strong> للـPAC (لا صمامات بين الشريان الرئوي والبطين الأيسر) أو بتخطيط الصدى.' },
              { en: '<strong>Shoemaker\'s "optimization/supranormalization":</strong> give a rapid fluid bolus (over ~20 min, measured immediately), confirm wedge ↑ and CO ↑; repeat until a bolus no longer raises CO, then add an <strong>inotrope (dobutamine)</strong> to push CO further — aiming to repay the "oxygen debt."', ar: '<strong>«التحسين/فوق الطبيعي» عند Shoemaker:</strong> أعطِ جرعة سائل سريعة (خلال ~20 د، تُقاس فوراً)، وأكّد ↑الإسفين و↑النتاج؛ كرّر حتى لا ترفع الجرعة النتاج، ثم أضِف <strong>مقوّياً للتقلّص (دوبوتامين)</strong> لدفع النتاج أكثر — بهدف سداد «دَين الأكسجين».' },
              { en: '<strong>Why it fell out of favor:</strong> randomized trials failed to reproduce benefit; response predicted outcome but the process did not change it. Forcing supranormal DO₂ with aggressive fluids caused <strong>MODS, abdominal compartment syndrome, and ↑mortality</strong>. The body is usually already on the flat part of the curve; oxygen debt is repaid quickly, not over days.', ar: '<strong>لماذا فقد رواجه:</strong> فشلت التجارب العشوائية في تكرار الفائدة؛ الاستجابة تنبّأت بالإنذار لكن العملية لم تُغيّره. ودفع DO₂ فوق الطبيعي بسوائل عدوانية سبّب <strong>فشل أعضاء متعدّد، متلازمة حجيرة بطنية، و↑وفيات</strong>. والجسم عادةً أصلاً على الجزء المسطّح من المنحنى؛ ودَين الأكسجين يُسدَّد بسرعة لا عبر أيام.' },
              { en: 'Background & paradox: the concept traces to physiologist <strong>Archibald Hill</strong>, who (with Meyerhof, Nobel 1922) defined <em>maximum O₂ intake, O₂ requirement, and O₂ debt</em> from just four runners. A key flaw in supranormalization: normal CO is ~5 L/min, yet patients were driven to <strong>≥15 L/min</strong> for long periods — and the harder the heart pumped, the more O₂ <strong>the heart itself consumed</strong>, so consumption never seemed to plateau. (By contrast, elite blood-doping athletes tolerate CO of 20–50 L/min with high hematocrit, because their capillaries are dilated and unplugged — unlike the injured patient.)', ar: 'الخلفية والمفارقة: يعود المفهوم للفيزيولوجي <strong>Archibald Hill</strong>، الذي (مع Meyerhof، نوبل 1922) عرّف <em>أقصى استهلاك أكسجين، حاجة الأكسجين، ودَين الأكسجين</em> من أربعة عَدّائين فقط. وعيب جوهري في فوق التطبيع: النتاج الطبيعي ~5 ل/د، لكنّ المرضى دُفعوا إلى <strong>≥15 ل/د</strong> لفترات طويلة — وكلما عمل القلب أشدّ، استهلك <strong>القلب نفسه</strong> أكسجيناً أكثر، فلم يبدُ الاستهلاك مستقرّاً أبداً. (بالمقابل، رياضيو تنشيط الدم النخبة يتحمّلون نتاجاً 20–50 ل/د بهيماتوكريت عالٍ، لأنّ شعيراتهم متوسّعة وغير مسدودة — بعكس المريض المصاب.)' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'success',
          html: {
            en: `<strong>How low can DO₂ go?</strong> In acute hemorrhage to BP 40 mmHg, CO (and DO₂) typically fall by only ~50%; Hb does not drop much before acellular resuscitation. Since cells use only 25% of delivered O₂, DO₂ must fall to <strong>~25% of baseline</strong> to be truly anaerobic — hard to reach. The most efficient way to raise DO₂ is to <strong>transfuse Hb</strong> (8→10 g/dL ≈ +25% DO₂), though this places the patient on the flat consumption curve.`,
            ar: `<strong>كم ينخفض DO₂؟</strong> في النزف الحاد حتى ضغط 40 ملم زئبق، يهبط النتاج (وDO₂) بـ~50% فقط؛ والـHb لا يهبط كثيراً قبل الإنعاش اللاخلوي. وبما أنّ الخلايا تستخدم 25% فقط من O₂ المُوصَل، يجب أن يهبط DO₂ إلى <strong>~25% من الأساس</strong> ليصير لاهوائياً حقاً — وهو صعب المنال. وأنجع طريقة لرفع DO₂ هي <strong>نقل الـHb</strong> (8→10 غ/دل ≈ +25% DO₂)، وإن وضع المريض على منحنى الاستهلاك المسطّح.`
          }
        },
        {
          type: 'paragraph', hy: '★ تروية كلية مقابل موضعية',
          html: {
            en: `<strong>Global vs regional perfusion:</strong> the question "is BP or flow more important?" matters because the vascular system exists to deliver nutrients and remove waste. In sepsis SVR is low — possibly a teleologic adaptation so CO rises easily as afterload falls. <strong>Augmenting BP with high-dose pressors can worsen capillary flow</strong> (lactate rises if the pressor dose is too high — from catecholamine stress and/or reduced capillary flow). Purists prefer lower pressure as long as flow is adequate, though the brain and kidneys are traditionally considered pressure-dependent.`,
            ar: `<strong>التروية الكلية مقابل الموضعية:</strong> سؤال «أيّهما أهمّ، الضغط أم الجريان؟» مهمّ لأنّ الجملة الوعائية موجودة لإيصال المُغذّيات وإزالة الفضلات. وفي الإنتان تكون SVR منخفضة — وربما تكيّفاً غائياً ليرتفع النتاج بسهولة مع هبوط الحمل البعدي. و<strong>رفع الضغط برافعات بجرعة عالية قد يُسيء الجريان الشعري</strong> (يرتفع اللاكتات إذا كانت الجرعة عالية جداً — من شدّة الكاتيكولامين و/أو نقص الجريان الشعري). والمتشدّدون يفضّلون ضغطاً أخفض ما دام الجريان كافياً، رغم أنّ الدماغ والكليتين يُعدّان تقليدياً معتمدَين على الضغط.`
          }
        }
      ]
    },

    /* ===================== 4) الاستجابة التعويضية ===================== */
    {
      id: 'compensatory',
      title: { en: 'Compensatory Neuroendocrine Response', ar: 'الاستجابة العصبية الصمّاوية التعويضية' },
      intro: { en: 'Source: Sabiston 22e, Ch.33 — Compensatory Mechanisms.', ar: 'المصدر: Sabiston ط22، فصل 33 — الآليات التعويضية.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `When intravascular volume falls, blood is diverted from less critical to more critical tissues. The <strong>earliest</strong> response is increased <strong>sympathetic activity</strong>, triggered by baroreceptors in the aortic arch, atria, and carotid bodies. Falling pressure inhibits parasympathetic discharge while <strong>norepinephrine and epinephrine</strong> activate adrenergic receptors in myocardium and vascular smooth muscle → ↑heart rate, ↑contractility, ↑peripheral resistance → ↑BP. Flow is <strong>shunted away from skin, skeletal muscle, and splanchnic beds toward brain, liver, and kidneys</strong>.`,
            ar: `عند هبوط الحجم داخل الوعائي، يُحوَّل الدم من النسج الأقل أهمية إلى الأهمّ. والاستجابة <strong>الأبكر</strong> هي ازدياد <strong>النشاط الودّي</strong>، تُطلِقه مستقبلات الضغط في قوس الأبهر والأذينين والجيبين السباتيين. وهبوط الضغط يثبّط التفريغ نظير الودّي بينما يُفعّل <strong>النورأدرينالين والأدرينالين</strong> المستقبلات الأدرينالية في العضلة القلبية والعضل الأملس الوعائي → ↑النبض، ↑التقلّص، ↑المقاومة المحيطية → ↑الضغط. ويُحوَّل الجريان <strong>بعيداً عن الجلد والعضل الهيكلي والأحشاء نحو الدماغ والكبد والكليتين</strong>.`
          }
        },
        {
          type: 'card', hy: '★★ المحور الكلوي الكظري (RAAS و ADH)',
          title: { en: 'Renin–angiotensin–aldosterone & ADH', ar: 'الرينين–أنجيوتنسين–ألدوستيرون والـADH' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'The renal <strong>juxtaglomerular apparatus</strong> senses vasoconstriction/low flow → releases <strong>renin</strong> → angiotensin I → (pulmonary endothelial <strong>ACE</strong>) → <strong>angiotensin II</strong>.', ar: 'الجهاز <strong>جانب الكبيبي</strong> الكلوي يستشعر التقبّض/نقص الجريان → يُحرّر <strong>الرينين</strong> → أنجيوتنسين I → (الـ<strong>ACE</strong> البطاني الرئوي) → <strong>أنجيوتنسين II</strong>.' },
              { en: '<strong>Angiotensin II</strong> boosts sympathetic drive (adrenal-medulla hormone release), directly reabsorbs Na at renal tubules, and stimulates the <strong>zona glomerulosa</strong> to make <strong>aldosterone</strong> (retains Na, excretes K).', ar: '<strong>أنجيوتنسين II</strong> يعزّز الدفع الودّي (تحرير هرمونات لُبّ الكظر)، ويُعيد امتصاص Na مباشرةً في الأنابيب الكلوية، ويُحفّز <strong>المنطقة الكبيبية</strong> لصنع <strong>الألدوستيرون</strong> (يحتجز Na، يطرح K).' },
              { en: '<strong>Adrenal medulla</strong> secretes the catecholamines (<strong>epinephrine, norepinephrine, dopamine</strong>, from phenylalanine/tyrosine), responsible for the <strong>hyperglycemia</strong> of hemorrhagic shock; <strong>cortisol</strong> (adrenal cortex) aids fluid equilibrium.', ar: '<strong>لُبّ الكظر</strong> يُفرز الكاتيكولامينات (<strong>أدرينالين، نورأدرينالين، دوبامين</strong>، من الفينيل ألانين/التيروزين)، المسؤولة عن <strong>فرط سكر</strong> الصدمة النزفية؛ و<strong>الكورتيزول</strong> (قشر الكظر) يُعين توازن السوائل.' },
              { en: '<strong>ADH (vasopressin)</strong> is released from the pituitary (via supraoptic/paraventricular nuclei) → free-water retention at the kidney. Water is recruited from extravascular/cellular spaces as hydrostatic pressure falls; precapillary sphincters constrict more than postcapillary → transcapillary refill.', ar: '<strong>الـADH (فازوبريسين)</strong> يُحرَّر من النخامى (عبر النواتين فوق البصرية وحول البطينية) → احتجاز ماء حرّ في الكلية. ويُجنَّد الماء من الحيّز خارج الوعائي/الخلوي مع هبوط الضغط الحُلولي؛ والمصرّات قبل الشعرية تتقبّض أكثر من بعد الشعرية → إعادة امتلاء عبر شعري.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'warning',
          html: {
            en: `<strong>Hyperglycemia caveat:</strong> stress hyperglycemia is normal, but <strong>persistent</strong> post-injury hyperglycemia is harmful; elevated prehospital glucose may be an early indicator of impending instability (though the mortality link weakens once lactate/degree of shock is accounted for). <strong>The hormone supply is finite</strong> — it can be exhausted in ongoing shock, contributing to the late circulatory collapse of "irreversible" shock.`,
            ar: `<strong>تنبيه فرط السكر:</strong> فرط السكر الإجهادي طبيعي، لكنّ فرط السكر <strong>المستمرّ</strong> بعد الإصابة ضارّ؛ وارتفاع الغلوكوز قبل المشفى قد يكون منبئاً باكراً بعدم استقرار وشيك (وإن ضعفت العلاقة بالوفيات بعد احتساب اللاكتات/درجة الصدمة). و<strong>مخزون الهرمونات محدود</strong> — قد يُستنفد في الصدمة المستمرة، مسهماً في الانهيار الدوراني المتأخّر للصدمة «اللاعكوسة».`
          }
        }
      ]
    },

    /* ===================== 5) النزف وأصناف ATLS ===================== */
    {
      id: 'hemorrhage',
      title: { en: 'Bleeding & ATLS Hemorrhage Classes', ar: 'النزف وأصناف النزف (ATLS)' },
      intro: { en: 'Source: Sabiston 22e, Ch.33 — Physiology of Shock / Bleeding (Table 33.1).', ar: 'المصدر: Sabiston ط22، فصل 33 — فيزيولوجيا الصدمة/النزف (جدول 33.1).' },
      blocks: [
        {
          type: 'table', hy: '★★ أصناف النزف الأربعة (ATLS) — جدول 33.1',
          caption: { en: 'ATLS classes of hemorrhagic shock', ar: 'أصناف الصدمة النزفية حسب ATLS' },
          headers: [
            { en: 'Parameter', ar: 'البارامتر' },
            { en: 'Class I', ar: 'الصنف I' },
            { en: 'Class II', ar: 'الصنف II' },
            { en: 'Class III', ar: 'الصنف III' },
            { en: 'Class IV', ar: 'الصنف IV' }
          ],
          rows: [
            [ { en: 'Blood loss (%)', ar: 'الدم المفقود (%)' }, '0–15', '15–30', '30–40', { en: '>40', ar: '>40' } ],
            [ { en: 'Heart rate (bpm)', ar: 'النبض (ن/د)' }, { en: '<100', ar: '<100' }, { en: '>100', ar: '>100' }, { en: '>120', ar: '>120' }, { en: '>140', ar: '>140' } ],
            [ { en: 'Blood pressure', ar: 'الضغط' }, { en: 'Normal', ar: 'طبيعي' }, { en: 'Normal', ar: 'طبيعي' }, { en: 'Decreased', ar: 'منخفض' }, { en: 'Decreased', ar: 'منخفض' } ],
            [ { en: 'Pulse pressure', ar: 'ضغط النبض' }, { en: 'Normal', ar: 'طبيعي' }, { en: 'Decreased (↑diastolic)', ar: 'منخفض (↑انبساطي)' }, { en: 'Decreased', ar: 'منخفض' }, { en: 'Decreased', ar: 'منخفض' } ],
            [ { en: 'Respiratory rate (/min)', ar: 'التنفّس (/د)' }, '14–20', '20–30', '30–40', { en: '>35', ar: '>35' } ],
            [ { en: 'Urine (mL/h)', ar: 'البول (مل/سا)' }, { en: '>30', ar: '>30' }, '20–30', '5–15', { en: 'Negligible', ar: 'لا يُذكر' } ],
            [ { en: 'CNS / mental', ar: 'الوعي' }, { en: 'Slightly anxious', ar: 'قلق خفيف' }, { en: 'Mildly anxious', ar: 'قلق بسيط' }, { en: 'Anxious / confused', ar: 'قلِق/مشوّش' }, { en: 'Confused / lethargic', ar: 'مشوّش/خامل' } ],
            [ { en: 'Initial fluid', ar: 'السائل البدئي' }, { en: 'Crystalloid', ar: 'بلّوراني' }, { en: 'Crystalloid', ar: 'بلّوراني' }, { en: 'Crystalloid + blood', ar: 'بلّوراني + دم' }, { en: 'Crystalloid + blood', ar: 'بلّوراني + دم' } ]
          ]
        },
        {
          type: 'info-box', variant: 'info',
          html: {
            en: `<strong>Note on a missing row:</strong> current ATLS editions print a <strong>base-deficit column</strong> for each hemorrhage class (worsening base deficit tracks with rising class). The version reproduced in this source's Table 33.1 — and therefore the table above — <strong>omits that row</strong>, so the table here is faithful to the chapter but does not carry the class-by-class base-deficit mapping. Mentally pair it with the markers section: a deepening base deficit accompanies the move from Class I toward Class IV, and "time to correction within 48 h" is what matters for outcome.`,
            ar: `<strong>ملاحظة على صفّ ناقص:</strong> طبعات ATLS الحالية تطبع <strong>عمود عجز قاعدي</strong> لكل صنف نزف (تفاقم العجز القاعدي يواكب ارتفاع الصنف). والنسخة المُستنسَخة في جدول 33.1 لهذا المصدر — ومن ثمّ الجدول أعلاه — <strong>تُغفِل ذلك الصفّ</strong>، فالجدول هنا أمين للفصل لكنه لا يحمل ربط العجز القاعدي صنفاً بصنف. واقرنه ذهنياً بقسم المؤشّرات: تعمّق العجز القاعدي يرافق الانتقال من الصنف I نحو الصنف IV، و«زمن التصحيح خلال 48 سا» هو ما يهمّ للإنذار.`
          }
        },
        {
          type: 'info-box', variant: 'danger', hy: '★ النقاط الامتحانية',
          html: {
            en: `<strong>Hypotension first appears in Class III</strong> (30–40% loss). For a 75-kg male this is ~<strong>2 L</strong> of blood (a "six-pack" = 2130 mL). Class II shows tachycardia + a <strong>narrowed pulse pressure</strong> (rising diastolic from epinephrine-driven vasoconstriction) with a still-normal systolic. The single most important step in hemorrhagic shock is to <strong>recognize bleeding as the cause, find the source, and control it</strong> — resuscitation runs simultaneously.`,
            ar: `<strong>الهبوط الضغطي يظهر أولاً في الصنف III</strong> (فقد 30–40%). ولرجل 75 كغ هذا ~<strong>2 ل</strong> دم («ستّ علب» = 2130 مل). والصنف II يُظهر تسرّع قلب + <strong>ضيق ضغط النبض</strong> (ارتفاع انبساطي من تقبّض وعائي بدافع الأدرينالين) مع انقباضي ما زال طبيعياً. وأهمّ خطوة في الصدمة النزفية: <strong>التعرّف على النزف كسبب، وإيجاد المصدر، والسيطرة عليه</strong> — والإنعاش يجري بالتوازي.`
          }
        },
        {
          type: 'card', hy: '★ قيود تصنيف ATLS ومزالقه',
          title: { en: 'Limitations & nuances', ar: 'القيود والدقائق' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'The four classes were <strong>arbitrarily generated and never rigorously validated</strong>; patients often don\'t show every sign, especially at age extremes. Mental status, RR, and skin changes can be confounded by TBI, pain, drugs, pneumothorax, or rib pain.', ar: 'الأصناف الأربعة <strong>وُلّدت اعتباطياً ولم تُتحقَّق بصرامة</strong>؛ والمرضى غالباً لا يُظهرون كل علامة، خاصة في طرفَي العمر. والوعي والتنفّس والجلد قد تُشوّشها إصابة الدماغ والألم والأدوية واسترواح الصدر وألم الأضلاع.' },
              { en: '<strong>Children</strong> compensate for large losses (often only tachycardia) until a tipping point → rapid decline. <strong>Elderly</strong> are the opposite — reduced cardiac compensation and fluid reserve → show higher-class signs at lower loss; baseline hypertension can mask occult hypoperfusion.', ar: '<strong>الأطفال</strong> يعوّضون فقداً كبيراً (غالباً تسرّع قلب فقط) حتى نقطة انقلاب → تدهور سريع. و<strong>المسنّون</strong> العكس — تعويض قلبي واحتياطي سوائل أقل → يُظهرون علامات صنف أعلى عند فقد أقل؛ وفرط ضغطهم الأساسي قد يُخفي نقص تروية خفياً.' },
              { en: '<strong>Heart rate is unreliable:</strong> HR >100 is neither sensitive nor specific for bleeding/need for transfusion (Brasel). <strong>Relative bradycardia</strong> (HR <100 with SBP <90) occurs in up to 44% of hypotensive non-bleeders and carries <em>lower</em> mortality; HR 60–90 has the best survival; HR <60 is usually moribund.', ar: '<strong>النبض غير موثوق:</strong> النبض >100 لا حسّاس ولا نوعي للنزف/الحاجة للنقل (Brasel). و<strong>بطء القلب النسبي</strong> (نبض <100 مع انقباضي <90) يحدث في حتى 44% من غير النازفين الهابطين ضغطاً، ويحمل وفيات <em>أقل</em>؛ والنبض 60–90 أفضل بقيا؛ والنبض <60 عادةً محتضِر.' }
            ]}
          ]
        },
        {
          type: 'compare-grid',
          cards: [
            { variant: 'acute', title: { en: 'Arterial bleeding', ar: 'النزف الشرياني' },
              blocks: [{ type: 'list', style: 'fancy', items: [
                { en: 'Often stops temporarily (adventitial tamponade, spasm, thrombosis). A <strong>lacerated</strong> artery may bleed <em>more</em> than a transected one (spasm enlarges the hole).', ar: 'غالباً يتوقّف مؤقتاً (اندحاس برّاني، تشنّج، تخثّر). والشريان <strong>الممزّق</strong> قد ينزف <em>أكثر</em> من المقطوع كلياً (التشنّج يوسّع الثقب).' },
                { en: 'No venous valves → BP can drop <strong>early, before tissue ischemia</strong>, so lactate and base deficit may still be normal.', ar: 'لا صمامات وريدية → قد يهبط الضغط <strong>باكراً قبل نقص تروية النسج</strong>، فقد يبقى اللاكتات والعجز القاعدي طبيعيين.' }
              ]}]
            },
            { variant: 'malignant', title: { en: 'Venous / capillary bleeding', ar: 'النزف الوريدي/الشعري' },
              blocks: [{ type: 'list', style: 'fancy', items: [
                { en: 'Slower → body has time to compensate (recruit intracellular/interstitial fluid); <strong>massive loss can precede hypotension</strong>.', ar: 'أبطأ → للجسم وقت للتعويض (تجنيد سائل داخل خلوي/خلالي)؛ و<strong>الفقد الهائل قد يسبق الهبوط الضغطي</strong>.' },
                { en: 'Slow course allows ischemia to develop → <strong>lactate and base deficit become abnormal</strong>.', ar: 'المسار البطيء يسمح بنشوء نقص تروية → <strong>يصير اللاكتات والعجز القاعدي شاذَّين</strong>.' }
              ]}]
            }
          ]
        },
        {
          type: 'info-box',
          html: {
            en: `<strong>Hemoglobin caveat:</strong> initial Hb/Hct is unreliable in the <em>un-resuscitated</em> patient, but after crystalloid a rapid drop occurs and Hb can be low within 30 minutes (Bruns). High/normal Hb does <strong>not</strong> rule out major bleeding; a low Hb generally reflects severe loss. <strong>Redefining hypotension:</strong> the traditional 90 mmHg cutoff may be too low — a prehospital SBP <strong><110 mmHg</strong> marks an inflection in mortality (15% of these patients die).`,
            ar: `<strong>تنبيه الخضاب:</strong> الـHb/Hct البدئي غير موثوق في المريض <em>غير المُنعَش</em>، لكن بعد البلّوراني يحدث هبوط سريع وقد يهبط Hb خلال 30 دقيقة (Bruns). والـHb المرتفع/الطبيعي <strong>لا</strong> ينفي نزفاً كبيراً؛ والـHb المنخفض يعكس عادةً فقداً شديداً. <strong>إعادة تعريف الهبوط:</strong> عتبة 90 ملم زئبق التقليدية قد تكون منخفضة جداً — فالانقباضي قبل المشفى <strong><110 ملم زئبق</strong> يُعلِّم انعطافاً في الوفيات (15% من هؤلاء يموتون).`
          }
        }
      ]
    },

    /* ===================== 6) اللاكتات والعجز القاعدي ومؤشّر الصدمة ===================== */
    {
      id: 'markers',
      title: { en: 'Lactate, Base Deficit & Shock Index', ar: 'اللاكتات والعجز القاعدي ومؤشّر الصدمة' },
      intro: { en: 'Source: Sabiston 22e, Ch.33 — Lactate and Base Deficit, Shock Index, risk scores.', ar: 'المصدر: Sabiston ط22، فصل 33 — اللاكتات والعجز القاعدي، مؤشّر الصدمة، مشعرات الخطورة.' },
      blocks: [
        {
          type: 'card', highlight: true, hy: '★★ اللاكتات',
          title: { en: 'Lactate', ar: 'اللاكتات' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'A time-tested marker of injury/ischemia, traditionally seen as a waste product of anaerobic metabolism. New evidence reframes it as an <strong>active, glucose-sparing metabolite (the "lactate shuttle")</strong> that moves between cells/organs to be oxidized as fuel or reconverted to pyruvate/glucose (heart, liver, kidney; the brain and heart may prefer it).', ar: 'مؤشّر صمد على الزمن للأذية/الإقفار، يُنظر إليه تقليدياً كناتج فضلات للاستقلاب اللاهوائي. وأدلّة جديدة تُعيد تأطيره كـ<strong>مستقلَب فعّال موفّر للغلوكوز («مكوك اللاكتات»)</strong> ينتقل بين الخلايا/الأعضاء ليُؤكسَد وقوداً أو يُعاد لبيروفات/غلوكوز (القلب، الكبد، الكلية؛ وقد يفضّله الدماغ والقلب).' },
              { en: 'Lactate rises with high adrenergic stress (catecholamines) <em>even when oxygen is ample</em> (e.g., Everest climbers had near-sea-level lactate despite hypoxia). It signifies <strong>tissue distress</strong> — from anaerobiosis or otherwise. The <strong>liver</strong> mainly clears it, so liver disease elevates levels.', ar: 'يرتفع اللاكتات مع الإجهاد الأدرينالي العالي (الكاتيكولامينات) <em>حتى مع وفرة الأكسجين</em> (متسلّقو إيفرست لاكتاتهم قرب مستوى البحر رغم نقص الأكسجة). وهو يدلّ على <strong>كرب نسيجي</strong> — لاهوائي أو غيره. و<strong>الكبد</strong> يصفّيه أساساً، فمرض الكبد يرفع المستويات.' },
              { en: 'Clinically: <strong>lactate clearance/normalization predicts better outcome</strong>; persistently elevated lactate suggests ongoing shock. Other roles: promotes collagen deposition/neovascularization in wounds, induces vasodilation, regulates the cellular redox (NAD⁺/NADH) state.', ar: 'سريرياً: <strong>تطهير/تطبيع اللاكتات يتنبّأ بإنذار أفضل</strong>؛ وبقاؤه مرتفعاً يوحي بصدمة مستمرة. وأدوار أخرى: يعزّز ترسّب الكولاجين/التوعّي في الجروح، يُحدِث توسّعاً وعائياً، وينظّم حالة الأكسدة-الإرجاع الخلوية (NAD⁺/NADH).' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ العجز القاعدي (Base Deficit)',
          title: { en: 'Base deficit', ar: 'العجز القاعدي' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'The millimoles of base needed to correct 1 L of whole blood to pH 7.4. It <strong>correlates with lactate in the first 24 h</strong>. Rutherford (1992): a base deficit of <strong>8</strong> carried a <strong>25% mortality</strong> in patients >55 y (no head injury) or <55 y (with head injury).', ar: 'مليمولات القاعدة اللازمة لتصحيح 1 ل دم كامل إلى pH 7.4. ويرتبط <strong>باللاكتات في أول 24 سا</strong>. Rutherford (1992): عجز قاعدي <strong>8</strong> حمل <strong>وفيات 25%</strong> لدى >55 سنة (بلا أذية رأس) أو <55 سنة (مع أذية رأس).' },
              { en: 'A persistently elevated base deficit indicates ongoing shock; <strong>time to correction within 48 h</strong> is important for all-cause mortality.', ar: 'العجز القاعدي المرتفع باستمرار يدلّ على صدمة مستمرة؛ و<strong>زمن التصحيح خلال 48 سا</strong> مهمّ للوفيات الإجمالية.' },
              { en: 'Pitfalls: <strong>chloride in resuscitation fluids</strong> creates a hyperchloremic non–anion-gap acidosis that confounds it; in renal failure a base deficit >6 mmol/L predicts poor outcome; with hypertonic saline the hyperchloremic acidosis is relatively harmless but base deficit must be read cautiously.', ar: 'مزالق: <strong>الكلوريد في سوائل الإنعاش</strong> يُحدِث حُماضاً فرط كلوري بلا فجوة شاردية يُشوّشه؛ وفي الفشل الكلوي عجز >6 ملمول/ل يتنبّأ بإنذار سيّئ؛ ومع الملحي مفرط التوتّر يكون الحُماض الفرط كلوري حميداً نسبياً لكن يُقرأ العجز بحذر.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ مؤشّر الصدمة ومشعرات الخطورة',
          title: { en: 'Shock Index (SI/MSI) & risk scores', ar: 'مؤشّر الصدمة (SI/MSI) ومشعرات الخطورة' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Shock Index (SI) = HR ÷ SBP.</strong> Because HR and SBP individually are inaccurate and don\'t always move together, SI is a better severity marker; useful in trauma, sepsis, obstetrics, MI, and stroke, and validated in pediatric and geriatric patients; correlates with need for transfusion/operation.', ar: '<strong>مؤشّر الصدمة (SI) = النبض ÷ الانقباضي.</strong> لأنّ النبض والانقباضي منفردين غير دقيقين ولا يتحرّكان معاً دائماً، فالـSI مؤشّر شدّة أفضل؛ مفيد في الرضّ والإنتان والتوليد والاحتشاء والسكتة، ومُتحقَّق في الأطفال والمسنّين؛ ويرتبط بالحاجة للنقل/الجراحة.' },
              { en: '<strong>Modified SI (MSI) = HR ÷ MAP.</strong> A rising MSI = low stroke volume + low SVR (hypodynamic); low MSI = hyperdynamic. MSI predicts mortality better than SI. Still, combining vitals beats any single value, and an experienced clinician integrating age, sex, GCS, mechanism, lactate, and Hb outperforms one parameter — which is partly why SI/MSI aren\'t universally adopted.', ar: '<strong>المؤشّر المعدّل (MSI) = النبض ÷ MAP.</strong> ارتفاع MSI = حجم ضربة منخفض + SVR منخفض (نتاج منخفض)؛ وانخفاضه = فرط نتاج. والـMSI يتنبّأ بالوفيات أفضل من SI. ومع ذلك يتفوّق دمج العلامات على أي قيمة منفردة، والطبيب الخبير الذي يدمج العمر والجنس وGCS والآلية واللاكتات والـHb يتفوّق على بارامتر واحد — وهذا جزئياً سبب عدم تبنّي SI/MSI عالمياً.' },
              { en: '<strong>Massive-transfusion prediction scores:</strong> ABC score (mechanism, SBP, HR, FAST) and ALERT score (stratified prehospital vs admission). Both predict massive transfusion; the admission score outperforms the scene score. Future EHR/AI tools (e.g., Parkland Trauma Index of Mortality, 23 variables) may give hour-by-hour mortality prediction.', ar: '<strong>مشعرات التنبؤ بالنقل الكتلي:</strong> مشعر ABC (الآلية، الانقباضي، النبض، FAST) ومشعر ALERT (مُصنّف قبل المشفى مقابل القبول). كلاهما يتنبّأ بالنقل الكتلي؛ ومشعر القبول يتفوّق على مشعر الموقع. وأدوات السجل الإلكتروني/الذكاء الاصطناعي المستقبلية (مثل Parkland Trauma Index of Mortality، 23 متغيّراً) قد تعطي تنبؤاً ساعياً بالوفيات.' },
              { en: 'Other experimental "new vital signs": <strong>heart-rate variability/complexity</strong> (decreased = poor outcome; needs software) and <strong>compensatory reserve measurement (CRM)</strong> from the arterial pulse waveform (may be more sensitive/specific than HRV; being integrated into pulse oximeters).', ar: 'علامات حيوية «جديدة» تجريبية أخرى: <strong>تبدّل/تعقّد سرعة القلب</strong> (انخفاضه = إنذار سيّئ؛ يحتاج برمجيات) و<strong>قياس الاحتياطي التعويضي (CRM)</strong> من شكل موجة النبض الشرياني (قد يكون أحسّ/أنوع من HRV؛ يُدمَج في مقاييس التأكسج).' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 7) الثالوث المميت ===================== */
    {
      id: 'triad',
      title: { en: 'The Lethal Triad', ar: 'الثالوث المميت' },
      intro: { en: 'Source: Sabiston 22e, Ch.33 — Lethal Triad: Acidosis, Hypothermia, Coagulopathy (Tables 33.2–33.4).', ar: 'المصدر: Sabiston ط22، فصل 33 — الثالوث المميت: الحُماض، انخفاض الحرارة، اعتلال التخثّر (جداول 33.2–33.4).' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `The <strong>"vicious circle of death"</strong>: inadequate perfusion → lactic <strong>acidosis</strong> and ATP depletion. Because humans are homeothermic and rely on ATP to maintain 37 °C, ATP failure lets body temperature drift toward ambient (~22 °C) → <strong>hypothermia</strong>. Cold + acidosis impair the clotting enzymes (which work best at 37 °C and pH 7.4) → <strong>coagulopathy</strong> → more bleeding → more shock. The way to break it is to <strong>stop the bleeding and the causes of hypothermia</strong>. Importantly, hypothermia in trauma is usually <em>induced</em> (room-temperature fluids, cold blood), not spontaneous from ischemia.`,
            ar: `<strong>«الحلقة المفرغة للموت»</strong>: نقص التروية → <strong>حُماض</strong> لبني ونفاد ATP. وبما أنّ البشر ثابتو الحرارة ويعتمدون على ATP لحفظ 37°م، فإنّ فشل ATP يجعل حرارة الجسم تنجرف نحو المحيط (~22°م) → <strong>انخفاض حرارة</strong>. والبرد + الحُماض يُعيقان أنزيمات التخثّر (تعمل أفضل عند 37°م وpH 7.4) → <strong>اعتلال تخثّر</strong> → نزف أكثر → صدمة أكثر. وكسرها يكون بـ<strong>إيقاف النزف وأسباب انخفاض الحرارة</strong>. والمهمّ أنّ انخفاض الحرارة في الرضّ عادةً <em>مُحدَث</em> (سوائل بحرارة الغرفة، دم بارد) لا عفوياً من الإقفار.`
          }
        },
        {
          type: 'card', hy: '★ الحُماض — تفصيل',
          title: { en: 'Acidosis', ar: 'الحُماض' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Two drivers: <strong>① decreased perfusion</strong> → lactic acidosis + consumptive coagulopathy; <strong>② room-temperature, large-volume fluids</strong> → hypothermia + dilutional coagulopathy ("resuscitation injury").', ar: 'محرّكان: <strong>① نقص التروية</strong> → حُماض لبني + اعتلال تخثّر استهلاكي؛ <strong>② سوائل بحرارة الغرفة كبيرة الحجم</strong> → انخفاض حرارة + اعتلال تخثّر تمديدي («أذية الإنعاش»).' },
              { en: 'The body tolerates acidosis better than alkalosis: <strong>O₂ off-loads more easily from Hb when acidotic</strong>, and cells survive longer ex vivo in acid. Best approach = <strong>treat the cause</strong>, not the pH.', ar: 'الجسم يتحمّل الحُماض أفضل من القُلاء: <strong>O₂ يتحرّر أسهل من Hb في الحُماض</strong>، والخلايا تعيش أطول خارج الجسم في الحمض. وأفضل نهج = <strong>علاج السبب</strong> لا الـpH.' },
              { en: '<strong>Bicarbonate caution:</strong> treating pH alone shows no benefit and breeds complacency; rapid HCO₃⁻ can worsen intracellular acidosis (CO₂ diffuses in) and cause respiratory acidosis if ventilation isn\'t increased. A 50-mL amp (1 mEq/mL) acts like a small hypertonic-saline bolus (≈325 mL NS / 385 mL LR) — its BP rise is partly volume effect.', ar: '<strong>تحذير البيكربونات:</strong> علاج الـpH وحده بلا فائدة ويُورِث التراخي؛ والـHCO₃⁻ السريع قد يُفاقم الحُماض داخل الخلوي (CO₂ ينتشر داخلاً) ويُحدِث حُماضاً تنفّسياً إن لم تُزَد التهوية. وأمبولة 50 مل (1 مكافئ/مل) تعمل كجرعة ملحي مفرط التوتّر صغيرة (≈325 مل ملحي / 385 مل رينغر) — وارتفاع ضغطها جزئياً أثر حجمي.' },
              { en: '<strong>THAM (tromethamine):</strong> a sodium-free amino-alcohol buffer (pKa 7.8 at 37 °C — better than bicarbonate in the physiologic range), effective in a closed system and during hypothermia. Loading dose (mL of 0.3 M) = lean body weight (kg) × base deficit (mmol/L); max 15 mmol/kg/day. May cause respiratory depression and hypoglycemia; not proven superior to bicarbonate.', ar: '<strong>THAM (تروميثامين):</strong> دارئ كحول-أميني خالٍ من الصوديوم (pKa 7.8 عند 37°م — أفضل من البيكربونات في المدى الفيزيولوجي)، فعّال في نظام مغلق وأثناء انخفاض الحرارة. جرعة التحميل (مل من 0.3 مول) = وزن الجسم النحيل (كغ) × العجز القاعدي (ملمول/ل)؛ والحدّ الأقصى 15 ملمول/كغ/يوم. قد يُحدِث تثبيطاً تنفّسياً ونقص سكر؛ وغير مُثبَت تفوّقه على البيكربونات.' }
            ]}
          ]
        },
        {
          type: 'table', hy: '★ تصنيف انخفاض الحرارة (جدول 33.2)',
          caption: { en: 'Hypothermia classification — trauma vs accidental', ar: 'تصنيف انخفاض الحرارة — رضحي مقابل عَرَضي' },
          headers: [ { en: 'Grade', ar: 'الدرجة' }, { en: 'Trauma', ar: 'رضحي' }, { en: 'Accidental', ar: 'عَرَضي' } ],
          rows: [
            [ { en: 'Mild', ar: 'خفيف' }, '36–34 °C', '35–32 °C' ],
            [ { en: 'Moderate', ar: 'متوسط' }, '34–32 °C', '32–28 °C' ],
            [ { en: 'Severe', ar: 'شديد' }, { en: '<32 °C', ar: '<32 °م' }, { en: '<28 °C', ar: '<28 °م' } ]
          ]
        },
        {
          type: 'info-box', variant: 'danger',
          html: {
            en: `<strong>Trauma-associated hypothermia is far more dangerous than accidental.</strong> Survival falls sharply with core temperature; classically ~100% mortality was quoted at <32 °C (though a few now survive). Postop core <35 °C = <strong>4× death</strong>; <33 °C = <strong>7× death</strong>. Cold causes coagulopathy by ↓enzyme activity, ↑fibrinolysis, platelet dysfunction (↓thromboxane B₂ → ↓aggregation), and a heparin-like substance (DIC-like). Even a few degrees → ~40% enzyme inefficiency. <strong>A cold patient is always MORE coagulopathic than the lab shows</strong> — samples are warmed to 37 °C before testing, so a "normal" coagulation profile can be misleading.`,
            ar: `<strong>انخفاض الحرارة الرضحي أخطر بكثير من العَرَضي.</strong> البقيا تهبط بحدّة مع الحرارة المركزية؛ وتقليدياً ذُكرت وفيات ~100% عند <32°م (وإن نجا قلّة الآن). والحرارة المركزية بعد العمل <35°م = <strong>×4 وفاة</strong>؛ و<33°م = <strong>×7 وفاة</strong>. والبرد يُحدِث اعتلال تخثّر بـ↓نشاط الأنزيم، ↑انحلال الفيبرين، خلل الصفيحات (↓ثرومبوكسان B₂ → ↓التجمّع)، ومادة شبيهة بالهيبارين (شبيهة DIC). وحتى بضع درجات → ~40% قصور أنزيمي. <strong>المريض البارد دائماً أكثر اعتلالاً تخثّرياً مما يُظهر المخبر</strong> — تُدفّأ العيّنات إلى 37°م قبل الفحص، فقد يُضلّل ملمح تخثّر «طبيعي».`
          }
        },
        {
          type: 'info-box', variant: 'success', hy: '★ الوجه النافع لانخفاض الحرارة',
          html: {
            en: `<strong>Hypothermia is not always the enemy.</strong> Its benefits stem from <strong>slowed metabolism</strong>: injury sites are iced (vasoconstriction + less inflammation); deliberate cooling protects against ischemia in cardiac, transplant, pediatric, and neurologic surgery; amputated parts are iced before reimplantation; cold-water near-drowning victims survive better (brain preservation); and targeted temperature management (cooling to <strong>32–36 °C for 12–24 h</strong>) has waxing/waning support for comatose adults after return of spontaneous circulation post-cardiac-arrest. Crucially, this <strong>induced</strong> hypothermia is physiologically distinct from the harmful <strong>spontaneous</strong> hypothermia of shock, hypoperfusion, or cold-fluid infusion.`,
            ar: `<strong>انخفاض الحرارة ليس دائماً العدوّ.</strong> فوائده تنبع من <strong>إبطاء الاستقلاب</strong>: تُثلَّج مواقع الإصابة (تقبّض وعائي + التهاب أقل)؛ والتبريد المتعمّد يقي من الإقفار في جراحة القلب والزرع والأطفال والأعصاب؛ وتُثلَّج الأطراف المبتورة قبل إعادة الزرع؛ وضحايا الغرق في الماء البارد ينجون أفضل (حماية الدماغ)؛ وتدبير الحرارة المستهدَف (تبريد إلى <strong>32–36°م لمدة 12–24 سا</strong>) له دعم متذبذب للبالغين الغيبوبيين بعد عودة الدوران العفوي عقب توقّف القلب. والمهمّ أنّ هذا انخفاض الحرارة <strong>المُحدَث</strong> يختلف فيزيولوجياً عن انخفاض الحرارة <strong>العفوي</strong> الضارّ الناتج عن الصدمة أو نقص التروية أو تسريب السوائل الباردة.`
          }
        },
        {
          type: 'card', hy: '★ تدفئة المريض — فيزياء وطرق (جداول 33.3–33.4)',
          title: { en: 'Rewarming — physics & techniques', ar: 'تدفئة المريض — فيزياء وطرق' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'It takes ~<strong>62 kcal</strong> to raise a 75-kg patient by 1 °C (body specific heat 0.83). Heat moves by conduction, convection, radiation, evaporation — <strong>conduction is most efficient</strong>; convection (air) is poor. Basal heat ≈ 70 kcal/h; shivering up to 250 kcal/h.', ar: 'يلزم ~<strong>62 سعرة</strong> لرفع مريض 75 كغ بدرجة واحدة (حرارة الجسم النوعية 0.83). والحرارة تنتقل بالتوصيل والحمل والإشعاع والتبخّر — و<strong>التوصيل الأنجع</strong>؛ والحمل (الهواء) ضعيف. والحرارة القاعدية ≈ 70 سعرة/سا؛ والارتعاد حتى 250 سعرة/سا.' },
              { en: 'FDA caps fluid warmers at 40 °C, so warmed fluid transfers only ~6 kcal/L to a 34 °C patient → ~10.4 L just to gain 1 °C. <strong>The main reason to warm fluids is to PREVENT further cooling</strong>, not to actively rewarm (5 L of 22 °C fluid or 2 L of cold blood cool a patient by 1 °C).', ar: 'الـFDA يحدّ مدفّئات السوائل عند 40°م، فالسائل الدافئ ينقل ~6 سعرات/ل فقط لمريض 34°م → ~10.4 ل لمجرّد كسب درجة. <strong>السبب الرئيس لتدفئة السوائل هو منع المزيد من التبريد</strong> لا التدفئة الفعّالة (5 ل سائل 22°م أو 2 ل دم بارد يُبرّدان المريض درجة).' },
              { en: '<strong>Passive</strong> = prevent loss (dry the patient, warm blankets, head covers — aluminum-lined reflect scalp heat, warm the room, close body cavities). <strong>Active external</strong> = heating pads/water (conduction) > forced-air (Bair Hugger, only ~10 kcal/h and can cool a wet patient by ↑evaporation and ↓shivering). <strong>Active internal</strong> = cavity lavage, and most powerfully ECMO/cardiopulmonary bypass (~710 kcal/h) or continuous arteriovenous rewarming (warms to 37 °C in ~39 min vs ~3.2 h with standard methods).', ar: '<strong>سلبية</strong> = منع الفقد (جفّف المريض، أغطية دافئة، أغطية رأس — المبطّنة بالألمنيوم تعكس حرارة الفروة، دفّئ الغرفة، أغلق التجاويف). <strong>فعّالة خارجية</strong> = وسادات/ماء مُسخَّن (توصيل) > الهواء المدفوع (Bair Hugger، ~10 سعرات/سا فقط وقد يُبرّد المريض المبلّل بـ↑التبخّر و↓الارتعاد). <strong>فعّالة داخلية</strong> = غسل التجاويف، والأقوى ECMO/المجازة القلبية الرئوية (~710 سعرة/سا) أو إعادة التدفئة الشريانية الوريدية المستمرة (تُدفّئ إلى 37°م خلال ~39 د مقابل ~3.2 سا بالطرق المعيارية).' }
            ]}
          ]
        },
        {
          type: 'table', hy: '★ سلّم السعرات حسب طريقة التدفئة الفعّالة (جدول 33.4)',
          caption: { en: 'Heat delivered by active rewarming method (Table 33.4)', ar: 'الحرارة المُوصَلة حسب طريقة التدفئة الفعّالة (جدول 33.4)' },
          headers: [
            { en: 'Method', ar: 'الطريقة' },
            { en: 'Heat delivered (kcal/h)', ar: 'الحرارة المُوصَلة (سعرة/سا)' }
          ],
          rows: [
            [ { en: 'Airway warming from ventilator', ar: 'تدفئة المجرى الهوائي من جهاز التنفّس' }, '9' ],
            [ { en: 'Convective (forced-air, e.g. Bair Hugger)', ar: 'حملي (هواء مدفوع، مثل Bair Hugger)' }, '15–26' ],
            [ { en: 'Overhead radiant warmer', ar: 'مدفأة إشعاعية علوية' }, '17' ],
            [ { en: 'Heating (water/electric) blankets', ar: 'أغطية تدفئة (مائية/كهربائية)' }, '20' ],
            [ { en: 'Body-cavity lavage', ar: 'غسل تجويف الجسم' }, '35' ],
            [ { en: 'Continuous arteriovenous rewarming', ar: 'إعادة تدفئة شريانية وريدية مستمرة' }, '92–140' ],
            [ { en: 'Cardiopulmonary bypass / ECMO', ar: 'مجازة قلبية رئوية / ECMO' }, '710' ]
          ]
        },
        {
          type: 'info-box',
          html: {
            en: `<strong>Why the method matters (Table 33.4 ladder):</strong> the choices span almost two orders of magnitude. Ventilator airway warming (9), an overhead radiant warmer (17), heating blankets (20), and even forced-air convection (15–26) deliver only a trickle; body-cavity lavage steps up to ~35; <strong>continuous arteriovenous rewarming jumps to 92–140</strong>; and <strong>extracorporeal circuits (CPB/ECMO) tower at ~710 kcal/h</strong>. This is why a profoundly cold, arrested patient is rewarmed on a pump rather than under a blanket — convective and radiant surface methods simply cannot move enough heat in time.`,
            ar: `<strong>لماذا تهمّ الطريقة (سلّم جدول 33.4):</strong> الخيارات تمتدّ على نحو رتبتين عشريتين. فتدفئة المجرى الهوائي بالتنفّس (9)، والمدفأة الإشعاعية العلوية (17)، وأغطية التدفئة (20)، وحتى الحمل بالهواء المدفوع (15–26) لا تُوصِل سوى نزر يسير؛ وغسل التجاويف يرتقي إلى ~35؛ و<strong>إعادة التدفئة الشريانية الوريدية المستمرة تقفز إلى 92–140</strong>؛ و<strong>الدارات خارج الجسم (CPB/ECMO) تتصدّر عند ~710 سعرة/سا</strong>. ولهذا يُدفَّأ المريض البالغ البرودة المتوقّف على مضخّة لا تحت غطاء — فطرق السطح الحملية والإشعاعية ببساطة عاجزة عن نقل حرارة كافية في الوقت المناسب.`
          }
        },
        {
          type: 'info-box', variant: 'info', hy: '★ ECMO وانخفاض الحرارة العَرَضي',
          html: {
            en: `<strong>Accidental (environmental) hypothermia — a different beast from trauma cold:</strong> survival in the literature ranges widely (~<strong>12–39%</strong>), with an average core-temperature drop on the order of <strong>~30 °C</strong>. The deeper the cooling, the more compelling extracorporeal rewarming becomes: a retrospective cohort of <strong>44 hypothermic patients in cardiac arrest</strong> found survival of <strong>71% with ECMO versus 29% with conventional rewarming</strong>. The astonishing upper bound of human tolerance is a Norwegian extreme skier resuscitated from a recorded core temperature of <strong>13.7 °C (56.7 °F)</strong> with full neurologic recovery — the dictum being "not dead until warm and dead."`,
            ar: `<strong>انخفاض الحرارة العَرَضي (البيئي) — كائن مختلف عن برد الرضّ:</strong> البقيا في الأدبيات تتراوح واسعاً (~<strong>12–39%</strong>)، بهبوط حرارة مركزية وسطي بحدود <strong>~30°م</strong>. وكلما عمق التبريد، صارت إعادة التدفئة خارج الجسم أكثر إلحاحاً: فوجدت سلسلة رجعية من <strong>44 مريضاً منخفض الحرارة في توقّف قلبي</strong> بقيا <strong>71% مع ECMO مقابل 29% مع التدفئة التقليدية</strong>. والحدّ الأعلى المذهل لتحمّل البشر هو متزلّج نرويجي متطرّف أُنعِش من حرارة مركزية مسجّلة <strong>13.7°م (56.7°ف)</strong> مع تعافٍ عصبي كامل — والقاعدة: «لا يُعدّ ميتاً حتى يُدفَّأ ويبقى ميتاً».`
          }
        },
        {
          type: 'info-box', variant: 'warning', hy: '★ هل البرد قاتل مستقلّ؟ (Shafi / Beilman)',
          html: {
            en: `<strong>A board-favorite nuance qualifying the "100% mortality at 32 °C" dogma:</strong> when the data are dissected, the lethality of hypothermia may be a <em>marker</em> rather than an <em>independent cause</em> of death. On multivariate analysis of National Trauma Data Bank patients, <strong>Shafi</strong> (and consistent with <strong>Beilman</strong>) found that the grim outcome of hypothermic trauma patients tracked with <strong>injury severity, bleeding, and multiple-organ dysfunction (MODS)</strong> — and was <strong>not independently associated with death, nor tied to the state of shock itself</strong>, once those confounders were controlled. In other words, cold patients do badly largely because they are the sickest and most exsanguinated, not necessarily because the temperature per se is the lethal lever.`,
            ar: `<strong>دقيقة محبّبة في البورد تُقيّد عقيدة «وفيات 100% عند 32°م»:</strong> عند تشريح البيانات، قد تكون فتّاكية انخفاض الحرارة <em>مشعراً</em> لا <em>سبباً مستقلاً</em> للوفاة. ففي تحليل متعدّد المتغيّرات لمرضى بنك بيانات الرضوح الوطني، وجد <strong>Shafi</strong> (وبما يتّسق مع <strong>Beilman</strong>) أنّ الإنذار القاتم لمرضى الرضّ منخفضي الحرارة تتبّع مع <strong>شدّة الإصابة والنزف وخلل الأعضاء المتعدّد (MODS)</strong> — ولم يرتبط <strong>مستقلاً بالوفاة، ولا بحالة الصدمة ذاتها</strong>، بعد ضبط تلك المُربِكات. أي إنّ المرضى الباردين يسوء حالهم أساساً لأنهم الأشدّ إصابةً والأكثر نزفاً، لا بالضرورة لأنّ الحرارة بحدّ ذاتها هي الرافعة المميتة.`
          }
        },
        {
          type: 'card', hy: '★ اعتلال التخثّر و TEG و TXA',
          title: { en: 'Coagulopathy, TEG & antifibrinolytics', ar: 'اعتلال التخثّر وTEG ومضادات انحلال الفيبرين' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Coagulopathy is multifactorial: acidosis, hypothermia, systemic inflammation (platelet dysfunction, endothelial activation, fibrinolysis, factor consumption, ↑tPA, dysregulated activated protein C), dilution, and genetics. Standard PT/PTT/INR are <strong>inaccurate</strong> — a snapshot, run on serum at normal pH/temp, blind to platelet–factor interaction and the evolving stages (hypo-, hyper-coagulability, fibrinolysis).', ar: 'اعتلال التخثّر متعدّد العوامل: حُماض، انخفاض حرارة، التهاب جهازي (خلل صفيحات، تفعيل بطاني، انحلال فيبرين، استهلاك عوامل، ↑tPA، اختلال البروتين C المُفعَّل)، تمديد، ووراثة. والـPT/PTT/INR المعيارية <strong>غير دقيقة</strong> — لقطة، تُجرى على المصل بـpH/حرارة طبيعيين، عمياء عن تفاعل الصفيحات-العوامل والأطوار المتطوّرة (نقص ثم فرط تخثّر، انحلال فيبرين).' },
              { en: '<strong>TEG / ROTEM</strong> (whole-blood, dynamic): <strong>R-time</strong> = latency to fibrin (↑ = factor deficiency; ↓ = hypercoagulable); <strong>α-angle</strong> = rate of fibrin formation/cross-linking; <strong>K-time</strong> = time to fixed firmness (fibrinogen); <strong>MA</strong> = clot strength (factors+fibrin+platelets); <strong>LY30/LY60</strong> = fibrinolysis (high lysis → give antifibrinolytic, effective within 3 h of injury). Used in cardiac, trauma, and liver surgery.', ar: '<strong>TEG / ROTEM</strong> (دم كامل، ديناميكي): <strong>R-time</strong> = كمون تشكّل الفيبرين (↑ = عوز عوامل؛ ↓ = فرط تخثّر)؛ <strong>زاوية α</strong> = معدّل تشكّل/تشابك الفيبرين؛ <strong>K-time</strong> = الزمن لصلابة ثابتة (فيبرينوجين)؛ <strong>MA</strong> = قوة الخثرة (عوامل+فيبرين+صفيحات)؛ <strong>LY30/LY60</strong> = انحلال الفيبرين (انحلال عالٍ → أعطِ مضاد انحلال، فعّال خلال 3 سا من الإصابة). يُستخدم في جراحة القلب والرضّ والكبد.' },
              { en: '<strong>PCC (factors II, VII, IX, X ± VIIa):</strong> first choice to reverse warfarin (faster than FFP, no volume overload — useful in elderly TBI with cardiac disease). But a recent RCT in trauma at risk of massive transfusion showed <strong>no reduction in blood products and MORE thromboembolic events</strong> (small study, fewer-factor PCC).', ar: '<strong>PCC (العوامل II، VII، IX، X ± VIIa):</strong> الخيار الأول لعكس الوارفارين (أسرع من FFP، بلا حمل حجمي — مفيد في المسنّ مع إصابة دماغ ومرض قلبي). لكن تجربة عشوائية حديثة في الرضّ المعرّض للنقل الكتلي أظهرت <strong>لا تقليل لمنتجات الدم وأحداثاً صمّية خثارية أكثر</strong> (دراسة صغيرة، PCC أقلّ عوامل).' },
              { en: '<strong>TXA (tranexamic acid):</strong> lysine analogue, competitively blocks plasminogen→plasmin (≈8× the activity of ε-aminocaproic acid). <strong>CRASH-2</strong> (20,211 pts): ↓all-cause mortality (14.5% vs 16.0%) and ↓bleeding death (4.9% vs 5.7%); <strong>harmful if started >3 h after injury</strong> (confirmed by MATTERs). <strong>CRASH-3</strong>: benefit in mild–moderate TBI within 3 h, none in severe. Cheap, easy, minimal side effects.', ar: '<strong>TXA (حمض الترانيكساميك):</strong> نظير اللايسين، يحصر تنافسياً تحوّل البلازمينوجين→بلازمين (≈×8 نشاط حمض الأمينوكابرويك). <strong>CRASH-2</strong> (20,211 مريضاً): ↓الوفيات الإجمالية (14.5% مقابل 16.0%) و↓وفاة النزف (4.9% مقابل 5.7%)؛ و<strong>ضارّ إذا بدأ >3 سا بعد الإصابة</strong> (أكّده MATTERs). <strong>CRASH-3</strong>: فائدة في إصابة الدماغ الخفيفة–المتوسطة خلال 3 سا، ولا فائدة في الشديدة. رخيص، سهل، آثار جانبية قليلة.' },
              { en: '<strong>The flip side of CRASH-2 — a quantified critique:</strong> the headline 1.5-point mortality drop is an <strong>absolute risk reduction of only ~1.5%</strong>, i.e. a <strong>number-needed-to-treat of roughly 68</strong> to prevent one death. Because the trial enrolled an enormous, heterogeneous population (≈20,000 patients across <strong>270 hospitals in 40 countries</strong>), critics raise a <strong>beta-error / power argument in reverse</strong>: a sample that large can render a difference <em>statistically</em> significant while leaving its <em>clinical</em> significance — and its applicability to a mature civilian trauma system — open to debate. The signal is real, but the effect size and external validity are the contested points.', ar: '<strong>الوجه الآخر لـCRASH-2 — نقد مُكمَّم:</strong> هبوط الوفيات بـ1.5 نقطة هو <strong>تقليل خطر مطلق ~1.5% فقط</strong>، أي <strong>عدد لازم علاجه ~68</strong> لمنع وفاة واحدة. ولأنّ التجربة جنّدت سكاناً ضخمين متغايرين (≈20,000 مريض عبر <strong>270 مستشفى في 40 دولة</strong>)، يثير النقّاد <strong>حجّة خطأ بيتا/القوة الإحصائية معكوسةً</strong>: عيّنة بهذا الحجم قد تجعل الفرق ذا دلالة <em>إحصائية</em> بينما تترك دلالته <em>السريرية</em> — وقابلية تطبيقه على نظام رضوح مدني متطوّر — محلّ جدل. فالإشارة حقيقية، لكنّ حجم الأثر وصدقه الخارجي هما نقطتا الخلاف.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 8) المراقبة والمؤشّرات ===================== */
    {
      id: 'monitoring',
      title: { en: 'Monitoring & Endpoints of Resuscitation', ar: 'المراقبة ومؤشّرات الإنعاش' },
      intro: { en: 'Source: Sabiston 22e, Ch.33 — BP monitoring, endpoints, CVP/PAC, lactate/base deficit, ScvO₂.', ar: 'المصدر: Sabiston ط22، فصل 33 — مراقبة الضغط، المؤشّرات، CVP/PAC، اللاكتات/العجز، ScvO₂.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Despite many newer monitors, <strong>blood pressure remains the most clinically useful measure</strong>. Resuscitation goals must be set knowing that baseline BP and blood volume are highly variable and often unknown at the start. There is <strong>no single universal endpoint</strong>; clinicians combine <strong>normalization of lactate, base deficit, and pH with hemorrhage control</strong> and overall clinical status. Urine output and the quality of the radial pulse and mental status are simple bedside guides.`,
            ar: `رغم كثرة المراقبات الأحدث، يبقى <strong>الضغط الشرياني المقياس الأكثر فائدة سريرياً</strong>. ويجب وضع أهداف الإنعاش مع العلم أنّ الضغط وحجم الدم الأساسيين شديدا التغيّر وغالباً مجهولان عند البدء. ولا يوجد <strong>مؤشّر نهائي واحد كوني</strong>؛ بل يدمج الأطباء <strong>تطبيع اللاكتات والعجز القاعدي والـpH مع السيطرة على النزف</strong> والحالة السريرية العامة. والصبيب البولي ونوعية النبض الكعبري والوعي أدلّة بسيطة عند السرير.`
          }
        },
        {
          type: 'table', hy: '★ مؤشّرات الإنعاش (Endpoints)',
          caption: { en: 'Endpoints of resuscitation', ar: 'مؤشّرات الإنعاش' },
          headers: [ { en: 'Endpoint', ar: 'المؤشّر' }, { en: 'Significance', ar: 'الدلالة' } ],
          rows: [
            [ { en: 'Hemorrhage control', ar: 'السيطرة على النزف' }, { en: 'The single most important goal — fluids cannot fix surgical bleeding', ar: 'الهدف الأهمّ — السوائل لا تُصلِح النزف الجراحي' } ],
            [ { en: 'Lactate clearance', ar: 'تطهير اللاكتات' }, { en: 'Normalization predicts better survival; persistence = ongoing shock', ar: 'تطبيعه يتنبّأ ببقيا أفضل؛ وبقاؤه = صدمة مستمرة' } ],
            [ { en: 'Base deficit', ar: 'العجز القاعدي' }, { en: 'Correlates with lactate (first 24 h); correct within 48 h', ar: 'يرتبط باللاكتات (أول 24 سا)؛ صحّحه خلال 48 سا' } ],
            [ { en: 'Urine output', ar: 'الصبيب البولي' }, { en: 'Simple index of organ perfusion (target ≈0.5 mL/kg/h)', ar: 'مشعر بسيط على تروية الأعضاء (هدف ≈0.5 مل/كغ/سا)' } ],
            [ { en: 'ScvO₂ / SvO₂', ar: 'ScvO₂ / SvO₂' }, { en: 'Low in low-output states; HIGH in distributive/septic (poor extraction)', ar: 'منخفض في النتاج المنخفض؛ مرتفع في التوزيعي/الإنتاني (ضعف الاستخلاص)' } ],
            [ { en: 'Mental status / radial pulse', ar: 'الوعي / النبض الكعبري' }, { en: 'Bedside markers used to decide who needs resuscitation (DCR)', ar: 'علامات سريرية لتحديد من يحتاج الإنعاش (DCR)' } ]
          ]
        },
        {
          type: 'card', hy: '★ المراقبة الباضعة (CVP / PAC) ووضعها الحالي',
          title: { en: 'Invasive monitoring (CVP/PAC) — current status', ar: 'المراقبة الباضعة (CVP/PAC) — الوضع الحالي' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Pulmonary artery catheter (PAC):</strong> historically gave wedge pressure (≈LV preload), continuous CO (thermodilution or NIR oximetry), and true <strong>mixed-venous SvO₂</strong>. It has <strong>virtually disappeared</strong> from the modern surgical ICU (except cardiac surgery) — invasive, data often misinterpreted, and discontinuing it did not worsen outcomes.', ar: '<strong>قثطار الشريان الرئوي (PAC):</strong> أعطى تاريخياً ضغط الإسفين (≈الحمل القبلي للبطين الأيسر)، نتاجاً مستمراً (تخفيف حراري أو تأكسج بالأشعة تحت الحمراء)، و<strong>SvO₂ وريدياً مختلطاً</strong> حقيقياً. وقد <strong>اختفى تقريباً</strong> من العناية الجراحية الحديثة (عدا جراحة القلب) — باضع، وبياناته كثيراً ما تُساء قراءتها، وإيقافه لم يُسئ النتائج.' },
              { en: '<strong>Central venous pressure (CVP)</strong> and central lines still provide venous oximetry, but it is <strong>central (ScvO₂), not mixed</strong>. Early goal-directed therapy (Rivers) used CVP + ScvO₂ targets; later trials showed mandated central monitoring in <em>all</em> septic patients adds no benefit.', ar: '<strong>الضغط الوريدي المركزي (CVP)</strong> والخطوط المركزية ما زالت تعطي تأكسجاً وريدياً، لكنه <strong>مركزي (ScvO₂) لا مختلط</strong>. والعلاج الموجّه بالهدف الباكر (Rivers) استخدم أهداف CVP + ScvO₂؛ والتجارب اللاحقة أظهرت أنّ فرض المراقبة المركزية على <em>كل</em> مرضى الإنتان لا يضيف فائدة.' },
              { en: 'Alternatives to estimate filling: right-ventricular end-diastolic volume catheters (rare) and <strong>transthoracic/esophageal echocardiography</strong> — though volume and heart-size variations make interpretation subjective.', ar: 'بدائل لتقدير الامتلاء: قثاطر الحجم الانبساطي النهائي للبطين الأيمن (نادرة) و<strong>تخطيط الصدى عبر الصدر/المريء</strong> — وإن جعلت تغيّرات الحجم وحجم القلب التفسير ذاتياً.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 9) الصدمة الإنتانية ===================== */
    {
      id: 'septic',
      title: { en: 'Septic Shock', ar: 'الصدمة الإنتانية' },
      intro: { en: 'Source: Sabiston 22e, Ch.33 — Septic Shock (SIRS/SOFA/qSOFA, Surviving Sepsis, EGDT).', ar: 'المصدر: Sabiston ط22، فصل 33 — الصدمة الإنتانية (SIRS/SOFA/qSOFA، Surviving Sepsis، EGDT).' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Distributive shock from infection — low SVR with a warm, high/normal cardiac output early. <strong>Rivers (2001)</strong> showed a 6-hour <strong>early goal-directed therapy (EGDT)</strong> protocol (central venous catheter to guide CVP, ScvO₂, fluids, vasopressors, PRBC, dobutamine) cut mortality (30.5% vs 46.5%) — the premise being that usual care was neither aggressive nor timely. This seeded the <strong>Surviving Sepsis Campaign</strong> (2004, then 2008/2014/2016/2021). Later RCTs found protocolized care no longer superior — likely because usual care had adopted EGDT principles — and mandated central monitoring in all patients was not beneficial.`,
            ar: `صدمة توزيعية من إنتان — SVR منخفضة مع نتاج قلبي دافئ مرتفع/طبيعي باكراً. <strong>Rivers (2001)</strong> أظهر أنّ بروتوكول <strong>العلاج الموجّه بالهدف الباكر (EGDT)</strong> لمدة 6 ساعات (قثطار وريدي مركزي لتوجيه CVP وScvO₂ والسوائل والرافعات والكريات الحمر والدوبوتامين) خفض الوفيات (30.5% مقابل 46.5%) — والفرضية أنّ الرعاية المعتادة لم تكن عدوانية ولا في وقتها. وهذا بذر <strong>حملة Surviving Sepsis</strong> (2004، ثم 2008/2014/2016/2021). والتجارب اللاحقة وجدت أنّ الرعاية البروتوكولية لم تعد متفوّقة — غالباً لأنّ الرعاية المعتادة تبنّت مبادئ EGDT — وأنّ فرض المراقبة المركزية على كل المرضى غير مفيد.`
          }
        },
        {
          type: 'card', hy: '★★ تعريف الإنتان — من SIRS إلى SOFA',
          title: { en: 'Defining sepsis — SIRS → SOFA → qSOFA', ar: 'تعريف الإنتان — من SIRS إلى SOFA إلى qSOFA' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Old definition (SIRS):</strong> ≥2 of 4 criteria + a source of infection. Problem: any non-infectious inflammatory process gives the same picture.', ar: '<strong>التعريف القديم (SIRS):</strong> ≥2 من 4 معايير + مصدر إنتان. المشكلة: أي عملية التهابية غير إنتانية تعطي الصورة نفسها.' },
              { en: '<strong>2016 redefinition:</strong> sepsis = a rise in <strong>SOFA score by ≥2 points</strong> from baseline (organ dysfunction from a dysregulated host response to infection).', ar: '<strong>إعادة تعريف 2016:</strong> الإنتان = ارتفاع <strong>مشعر SOFA بـ≥2 نقطة</strong> عن الأساس (خلل عضوي من استجابة مضيف مختلّة للإنتان).' },
              { en: '<strong>qSOFA</strong> (bedside, no labs): RR ≥22, altered mental status, SBP ≤100 mmHg — ≥2 in an at-risk patient → investigate for infection. The <strong>2021 guideline recommends AGAINST qSOFA as the single screening tool</strong> versus SIRS, NEWS, or MEWS.', ar: '<strong>qSOFA</strong> (عند السرير، بلا مخبر): تنفّس ≥22، تبدّل الوعي، انقباضي ≤100 ملم زئبق — ≥2 لدى مريض معرّض → استقصِ الإنتان. و<strong>دليل 2021 يوصي بعدم استخدام qSOFA كأداة فرز وحيدة</strong> مقابل SIRS أو NEWS أو MEWS.' }
            ]}
          ]
        },
        {
          type: 'table', hy: '★ معايير SIRS (جدول 33.5)',
          caption: { en: 'SIRS criteria (≥2 of 4)', ar: 'معايير SIRS (≥2 من 4)' },
          headers: [ { en: 'Criterion', ar: 'المعيار' }, { en: 'Threshold', ar: 'العتبة' } ],
          rows: [
            [ { en: 'Temperature', ar: 'الحرارة' }, { en: '>38 °C or <36 °C', ar: '>38°م أو <36°م' } ],
            [ { en: 'Heart rate', ar: 'النبض' }, { en: '>90 bpm', ar: '>90 ن/د' } ],
            [ { en: 'Respiratory rate', ar: 'التنفّس' }, { en: '>20/min or PaCO₂ <32 mmHg', ar: '>20/د أو PaCO₂ <32 ملم زئبق' } ],
            [ { en: 'White blood cells', ar: 'الكريات البيض' }, { en: '>12,000 or <4,000/mm³, or >10% immature (bands)', ar: '>12,000 أو <4,000/مم³، أو >10% غير ناضجة' } ]
          ]
        },
        {
          type: 'table', hy: '★★ مشعر SOFA (جدول 33.6) — عتبات رافعات الضغط',
          caption: { en: 'SOFA score — cardiovascular & key systems', ar: 'مشعر SOFA — القلبي الوعائي والأجهزة المفتاحية' },
          headers: [ { en: 'System', ar: 'الجهاز' }, { en: 'Score 1', ar: 'درجة 1' }, { en: 'Score 2', ar: 'درجة 2' }, { en: 'Score 3', ar: 'درجة 3' }, { en: 'Score 4', ar: 'درجة 4' } ],
          rows: [
            [ { en: 'Cardiovascular (pressors mcg/kg/min)', ar: 'قلبي وعائي (رافعات مكغ/كغ/د)' }, { en: 'MAP <70', ar: 'MAP <70' }, { en: 'Dopamine <5 or dobutamine (any)', ar: 'دوبامين <5 أو دوبوتامين (أي جرعة)' }, { en: 'Dopamine 5.1–15, or epi/NE ≤0.1', ar: 'دوبامين 5.1–15، أو إبي/NE ≤0.1' }, { en: 'Dopamine >15, or epi/NE >0.1', ar: 'دوبامين >15، أو إبي/NE >0.1' } ],
            [ { en: 'Respiratory PaO₂/FiO₂', ar: 'تنفّسي PaO₂/FiO₂' }, '<400', '<300', { en: '<200 + support', ar: '<200 + دعم' }, { en: '<100 + support', ar: '<100 + دعم' } ],
            [ { en: 'Coagulation platelets ×10³/µL', ar: 'تخثّر صفيحات ×10³/مكل' }, '<150', '<100', '<50', '<20' ],
            [ { en: 'Liver bilirubin mg/dL', ar: 'كبد بيليروبين مغ/دل' }, '1.2–1.9', '2.0–5.9', '6.0–11.9', { en: '>12.0', ar: '>12.0' } ],
            [ { en: 'CNS Glasgow Coma Scale', ar: 'عصبي Glasgow' }, '13–14', '10–12', '6–9', { en: '<6', ar: '<6' } ],
            [ { en: 'Renal creatinine mg/dL', ar: 'كلوي كرياتينين مغ/دل' }, '1.2–1.9', '2.0–3.4', { en: '3.5–4.9 (UOP <500/d)', ar: '3.5–4.9 (بول <500/يوم)' }, { en: '>5.0 (UOP <200/d)', ar: '>5.0 (بول <200/يوم)' } ]
          ]
        },
        {
          type: 'info-box', variant: 'info',
          html: {
            en: `<strong>The hidden "score 0" baseline column:</strong> the table above starts at score 1, but each SOFA system also has a <strong>0 (normal) row</strong> that defines "no dysfunction" — worth knowing because sepsis is now diagnosed by a <strong>≥2-point rise from baseline</strong>, so the baseline is the reference you count up from. Score 0 = <strong>Respiratory PaO₂/FiO₂ ≥400</strong>; <strong>Coagulation platelets ≥150 ×10³/µL</strong>; <strong>Liver bilirubin <1.2 mg/dL</strong>; <strong>Cardiovascular MAP ≥70 mmHg</strong> (no vasopressors); <strong>CNS Glasgow Coma Scale 15</strong>; <strong>Renal creatinine <1.2 mg/dL</strong>. The values are captured implicitly by the score-1 thresholds in the table but are not displayed as their own column here.`,
            ar: `<strong>عمود الأساس «درجة 0» المخفيّ:</strong> الجدول أعلاه يبدأ من درجة 1، لكنّ لكل جهاز في SOFA <strong>صفّ 0 (طبيعي)</strong> يُعرّف «لا خلل» — ويستحقّ المعرفة لأنّ الإنتان يُشخَّص الآن بـ<strong>ارتفاع ≥2 نقطة عن الأساس</strong>، فالأساس هو المرجع الذي تَعُدّ صعوداً منه. درجة 0 = <strong>تنفّسي PaO₂/FiO₂ ≥400</strong>؛ <strong>تخثّر صفيحات ≥150 ×10³/مكل</strong>؛ <strong>كبد بيليروبين <1.2 مغ/دل</strong>؛ <strong>قلبي وعائي MAP ≥70 ملم زئبق</strong> (بلا رافعات)؛ <strong>عصبي Glasgow 15</strong>؛ <strong>كلوي كرياتينين <1.2 مغ/دل</strong>. وهذه القيم مُلتقَطة ضمناً من عتبات درجة 1 في الجدول لكنها غير معروضة كعمود مستقلّ هنا.`
          }
        },
        {
          type: 'info-box', variant: 'success', hy: '★ مبادئ التدبير',
          html: {
            en: `<strong>Management principles (Surviving Sepsis):</strong> obtain cultures + lactate, give <strong>broad-spectrum antibiotics early</strong> (do NOT wait for cultures), start IV crystalloid (~30 mL/kg) for hypotension/lactate, add <strong>norepinephrine</strong> to keep MAP ≥65 mmHg if still hypotensive, and achieve <strong>source control</strong>. ScvO₂ runs <strong>high</strong> in septic shock because tissue O₂ extraction is impaired — the opposite of hypovolemic/cardiogenic shock.`,
            ar: `<strong>مبادئ التدبير (Surviving Sepsis):</strong> خذ زرعاً + لاكتات، أعطِ <strong>صادّات واسعة الطيف باكراً</strong> (لا تنتظر الزرع)، ابدأ بلّورانياً وريدياً (~30 مل/كغ) للهبوط/اللاكتات، أضِف <strong>نورأدرينالين</strong> لإبقاء MAP ≥65 ملم زئبق إن استمرّ الهبوط، وحقّق <strong>السيطرة على المصدر</strong>. والـScvO₂ يكون <strong>مرتفعاً</strong> في الصدمة الإنتانية لأنّ استخلاص النسج للأكسجين مختلّ — عكس الصدمة النقص حجمية/القلبية.`
          }
        }
      ]
    },

    /* ===================== 10) الإنعاش الحديث ===================== */
    {
      id: 'resuscitation',
      title: { en: 'Evolution of Modern Resuscitation & DCR', ar: 'تطوّر الإنعاش الحديث والتحكّم بالأضرار' },
      intro: { en: 'Source: Sabiston 22e, Ch.33 — Problems With Resuscitation, Permissive Hypotension, Damage Control Resuscitation (Box 33.2).', ar: 'المصدر: Sabiston ط22، فصل 33 — مشاكل الإنعاش، الهبوط المسموح، الإنعاش بالتحكّم بالأضرار (Box 33.2).' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `The pendulum swung from judicious to <strong>aggressive crystalloid</strong> after Vietnam, producing "Da Nang lung" (shock lung → ARDS). The rationale that patients merely "survived long enough to develop ARDS" lacked evidence: the <strong>killed-in-action rate was unchanged for a century</strong>, and renal-failure rates didn\'t change between Korea and Vietnam. Shires\' classic dog study (bled to 50 mmHg) showed adjunctive <strong>LR plus blood</strong> beat plasma+blood or blood alone — used to justify giving balanced salt solution while blood is mobilized. Many prehospital-fluid trials later showed <strong>no outcome benefit</strong> (Table 33.9).`,
            ar: `تأرجح البندول من التحفّظ إلى <strong>البلّوراني العدواني</strong> بعد فيتنام، منتجاً «رئة دانانغ» (رئة الصدمة → ARDS). والمبرّر أنّ المرضى «عاشوا فقط بما يكفي ليُصابوا بـARDS» افتقر للدليل: <strong>معدّل القتل في المعركة لم يتغيّر قرناً</strong>، ومعدّلات الفشل الكلوي لم تتغيّر بين كوريا وفيتنام. ودراسة Shires الكلبية الكلاسيكية (نزف حتى 50 ملم زئبق) أظهرت أنّ <strong>الرينغر + الدم</strong> الإضافي تفوّق على البلازما+الدم أو الدم وحده — استُخدمت لتبرير إعطاء محلول ملحي متوازن ريثما يُجهَّز الدم. وتجارب سوائل ما قبل المشفى كثيرة أظهرت لاحقاً <strong>لا فائدة على النتائج</strong> (جدول 33.9).`
          }
        },
        {
          type: 'table', hy: '★ ثبات نسبة القتل في المعركة عبر الحروب (جدول 33.8)',
          caption: { en: 'Killed-in-action vs died-of-wounds (%) across wars (Table 33.8)', ar: 'القتل في المعركة مقابل الوفاة من الجروح (%) عبر الحروب (جدول 33.8)' },
          headers: [
            { en: 'War', ar: 'الحرب' },
            { en: 'KIA (%)', ar: 'القتل في المعركة (%)' }
          ],
          rows: [
            [ { en: 'US Civil War', ar: 'الحرب الأهلية الأمريكية' }, '16.0' ],
            [ { en: 'Russo-Japanese War', ar: 'الحرب الروسية–اليابانية' }, '20.0' ],
            [ { en: 'World War I', ar: 'الحرب العالمية الأولى' }, '19.6' ],
            [ { en: 'World War II', ar: 'الحرب العالمية الثانية' }, '19.8' ],
            [ { en: 'Korean War', ar: 'الحرب الكورية' }, '13.0' ],
            [ { en: 'Vietnam War', ar: 'حرب فيتنام' }, '20.2' ]
          ]
        },
        {
          type: 'info-box',
          html: {
            en: `<strong>Reading Table 33.8:</strong> the figures put a number on the narrative that the killed-in-action proportion barely moved across a century of warfare — clustering near <strong>~20%</strong> in most conflicts (with Korea the notable low at 13.0%). That stability is exactly why the post-Vietnam claim — that aggressive crystalloid "merely let men live long enough to develop ARDS" — does not hold: if resuscitation truly rescued otherwise-fatal battlefield wounds, the KIA share should have fallen, yet it did not.`,
            ar: `<strong>قراءة جدول 33.8:</strong> الأرقام تضع قيمةً على السرد القائل إنّ نسبة القتل في المعركة بالكاد تحرّكت عبر قرن من الحروب — متجمّعةً قرب <strong>~20%</strong> في معظم النزاعات (مع كوريا كقيمة منخفضة لافتة عند 13.0%). وهذا الثبات هو بالضبط سبب عدم صمود ادّعاء ما بعد فيتنام — أنّ البلّوراني العدواني «مجرّد أبقى الجنود أحياءً بما يكفي ليُصابوا بـARDS»: فلو أنقذ الإنعاش فعلاً جروحاً ميدانيةً مميتةً لولاه، لتراجعت حصّة القتل في المعركة، لكنها لم تتراجع.`
          }
        },
        {
          type: 'card', hy: '★ تصميم دراسة Shires الكلبية بالأرقام',
          title: { en: 'Shires\' classic dog experiment — exact design', ar: 'تجربة Shires الكلبية الكلاسيكية — التصميم الدقيق' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'The setup behind the famous conclusion: <strong>30 dogs</strong> were hemorrhaged to a mean arterial pressure of <strong>50 mmHg</strong> and held there for <strong>90 minutes</strong>, then randomized to one of three resuscitation arms — <strong>lactated Ringer at 5% of body weight + shed blood</strong>, <strong>plasma 10 mL/kg + shed blood</strong>, or <strong>shed blood alone</strong>.', ar: 'الإعداد خلف الخلاصة الشهيرة: نُزِف <strong>30 كلباً</strong> حتى ضغط شرياني وسطي <strong>50 ملم زئبق</strong> وأُبقيت عنده <strong>90 دقيقة</strong>، ثم وُزّعت عشوائياً على أحد ثلاثة أذرع إنعاش — <strong>رينغر اللاكتات بمقدار 5% من وزن الجسم + الدم المسفوك</strong>، أو <strong>بلازما 10 مل/كغ + الدم المسفوك</strong>، أو <strong>الدم المسفوك وحده</strong>.', hy: true },
              { en: 'The <strong>LR-plus-blood</strong> group had the best survival — the empirical basis for the practice of running a balanced salt solution alongside blood while definitive blood products are being mobilized. Knowing the actual numbers (n, depth and duration of shock, fluid doses) is what makes this a citable, reproducible experiment rather than a vague assertion.', ar: 'مجموعة <strong>الرينغر + الدم</strong> حقّقت أفضل بقيا — وهو الأساس التجريبي لممارسة تسريب محلول ملحي متوازن بجانب الدم ريثما تُجهَّز منتجات الدم النهائية. ومعرفة الأرقام الفعلية (العدد، عمق الصدمة ومدّتها، جرعات السوائل) هي ما يجعلها تجربةً قابلةً للاقتباس والتكرار بدل ادّعاء غامض.' }
            ]}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ الهبوط الضغطي المسموح',
          title: { en: 'Permissive hypotension', ar: 'الهبوط الضغطي المسموح' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Bickell/Mattox (1994):</strong> in penetrating torso trauma with SBP <90, <strong>withholding prehospital fluids until hemorrhage control gave a survival advantage</strong> — counterintuitive and revolutionary. Rationale: restoring BP dislodges clot and worsens uncontrolled bleeding (Cannon said the same in 1918).', ar: '<strong>Bickell/Mattox (1994):</strong> في رضّ الجذع النافذ مع انقباضي <90، <strong>حجب سوائل ما قبل المشفى حتى السيطرة على النزف أعطى ميزة بقيا</strong> — مخالف للحدس وثوري. والمبرّر: استعادة الضغط تُزيح الخثرة وتُفاقم النزف غير المسيطَر عليه (قال Cannon ذلك 1918).' },
              { en: 'Animal data: the rebleeding pressure was a <strong>MAP of ~64 mmHg (SBP ~94, DBP ~45)</strong>. Dutton showed targeting SBP 70 vs >100 made no survival difference — partly because BP rises spontaneously and a low target is hard to maintain.', ar: 'بيانات حيوانية: ضغط معاودة النزف كان <strong>MAP ~64 ملم زئبق (انقباضي ~94، انبساطي ~45)</strong>. وأظهر Dutton أنّ استهداف انقباضي 70 مقابل >100 لم يُحدِث فرق بقيا — جزئياً لأنّ الضغط يرتفع عفوياً وصعب إبقاء الهدف منخفضاً.' },
              { en: '<strong>The TBI caveat is overstated:</strong> hypotension is an independent risk for death, but it does NOT raise mortality in TBI any more than in non-TBI (risk quadrupled in both groups; ORs ~4.1 and ~4.6); ED hypotension was also not an independent risk for renal failure. Critics still limit permissive hypotension mainly to penetrating trauma.', ar: '<strong>تحذير إصابة الدماغ مبالَغ فيه:</strong> الهبوط خطر مستقلّ للوفاة، لكنه لا يرفع الوفيات في إصابة الدماغ أكثر من غيرها (الخطر تضاعف 4 مرات في المجموعتين؛ ORs ~4.1 و~4.6)؛ وهبوط قسم الطوارئ أيضاً ليس خطراً مستقلاً للفشل الكلوي. والنقّاد يحصرون الهبوط المسموح أساساً في الرضّ النافذ.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ أذية الإنعاش والالتهاب',
          title: { en: 'Resuscitation injury & inflammation', ar: 'أذية الإنعاش والالتهاب' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'A landmark US Navy finding: neutrophils were activated by <strong>LR solution ITSELF</strong> — even without hemorrhage — whereas shed blood or hypertonic saline caused <strong>no activation</strong>. The inflammation was driven by the <em>fluid</em>, not by shock/resuscitation per se. Confirmed across species and at the DNA/RNA level (Table 33.10).', ar: 'اكتشاف بحري أمريكي محوري: العَدِلات تُفعَّل بـ<strong>الرينغر نفسه</strong> — حتى بلا نزف — بينما الدم المسفوك أو الملحي مفرط التوتّر <strong>لا يُفعّلها</strong>. والالتهاب يقوده <em>السائل</em> لا الصدمة/الإنعاش بذاتهما. أُكِّد عبر الأنواع وعلى مستوى DNA/RNA (جدول 33.10).' },
              { en: '<strong>d- vs l-lactate:</strong> l(+)-lactate (normal mammalian metabolite) has low toxicity; <strong>d(−)-lactate is more toxic</strong> and pro-inflammatory (causes apoptosis, neutrophil activation, anxiety/panic). The 1999 Institute of Medicine review urged making LR with <strong>only the l(+) isomer</strong> (Baxter complied) and pursuing lactate-free fluids (ketone/pyruvate Ringer protected brain/lung). It named <strong>7.5% HTS the optimal fluid</strong> (less inflammation, logistic advantage).', ar: '<strong>d- مقابل l-لاكتات:</strong> الـl(+)-لاكتات (مستقلَب ثديي طبيعي) قليل السمّية؛ والـ<strong>d(−)-لاكتات أكثر سمّية</strong> ومُحرِّض للالتهاب (يُحدِث موتاً خلوياً مبرمجاً، تفعيل عَدِلات، قلق/هلع). ومراجعة معهد الطب 1999 حثّت على صنع الرينغر بـ<strong>المصاوغ (النظير الفراغي) l(+) فقط</strong> (التزمت Baxter) وملاحقة سوائل خالية من اللاكتات (رينغر الكيتون/البيروفات حمى الدماغ/الرئة). وسمّت <strong>الملحي مفرط التوتّر 7.5% السائل الأمثل</strong> (التهاب أقل، ميزة لوجستية).' },
              { en: '<strong>Trimodal vs bimodal death & "two-hit":</strong> Trunkey\'s trimodal pattern is partly an artifact of labeling; a modern trial found <strong>74% of deaths within 72 h</strong> and 26% over the next ~174 days. Immunologically, trauma/shock is the <strong>first "priming" hit</strong> to neutrophils; a second insult (e.g., sepsis) triggers an exaggerated response → microcirculatory leak, ARDS, MODS. The gut is most ischemic in shock, but human studies failed to show bacterial translocation; single-cytokine blockade trials (anti-TNF in NORASEPT/INTERSEPT, anti–IL-1, antiendotoxin, CD11/CD18, PAF antagonists) all failed.', ar: '<strong>الوفاة الثلاثية مقابل الثنائية و«الضربتان»:</strong> نمط Trunkey الثلاثي جزئياً نتيجة تصنيف؛ وتجربة حديثة وجدت <strong>74% من الوفيات خلال 72 سا</strong> و26% عبر ~174 يوماً تالية. ومناعياً، الرضّ/الصدمة هو <strong>الضربة «التحضيرية» الأولى</strong> للعَدِلات؛ وإهانة ثانية (مثل الإنتان) تُطلِق استجابة مبالَغاً فيها → تسرّب دوران مجهري، ARDS، MODS. والأمعاء الأكثر إقفاراً في الصدمة، لكن دراسات البشر فشلت في إظهار انتقال جرثومي؛ وتجارب حصر سيتوكين مفرد (anti-TNF في NORASEPT/INTERSEPT، anti–IL-1، مضاد الذيفان الداخلي، CD11/CD18، مضادات PAF) كلها فشلت.' },
              { en: '<strong>Reperfusion injury ≠ resuscitation injury (two distinct entities):</strong> the classic animal models clamped the <strong>superior mesenteric artery</strong> for hours then reperfused, producing swollen, necrotic bowel — but in real hemorrhagic shock the SMA is <em>never</em> fully occluded and some splanchnic flow persists, so those findings over-extrapolated to humans. It is now recognized that the harm comes partly from a separate <strong>resuscitation injury</strong> (driven by the fluids used), layered on top of any true ischemia–reperfusion injury.', ar: '<strong>أذية إعادة الإرواء ≠ أذية الإنعاش (كيانان متمايزان):</strong> النماذج الحيوانية الكلاسيكية كانت تُكبِّس <strong>الشريان المساريقي العلوي</strong> ساعات ثم تُعيد الإرواء، مُنتِجةً أمعاءً متورّمة متنخّرة — لكن في الصدمة النزفية الحقيقية لا يُسدّ المساريقي العلوي <em>أبداً</em> سدّاً كاملاً ويبقى بعض الجريان الحشوي، فبولِغ في تعميم تلك النتائج على البشر. ويُدرَك الآن أنّ جزءاً من الأذية يأتي من <strong>أذية إنعاش</strong> منفصلة (يقودها السائل المستخدَم)، فوق أي أذية إقفار–إعادة إرواء حقيقية.' }
            ]}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ الإنعاش بالتحكّم بالأضرار (DCR) — Box 33.2',
          title: { en: 'Damage Control Resuscitation (DCR)', ar: 'الإنعاش بالتحكّم بالأضرار (DCR)' },
          blocks: [
            { type: 'paragraph', html: {
              en: `Once crystalloids were recognized as pro-inflammatory and as a direct cause of <strong>abdominal compartment syndrome</strong> (volume-dependent), DCR (hemostatic resuscitation) was born. Core components (Box 33.2):`,
              ar: `بمجرّد إدراك أنّ البلّورانيات محرّضة للالتهاب وسبب مباشر لـ<strong>متلازمة الحجيرة البطنية</strong> (معتمدة على الحجم)، وُلِد DCR (الإنعاش الإرقائي). والمكوّنات الجوهرية (Box 33.2):`
            }},
            { type: 'ordered-list', items: [
              { en: '<strong>Permissive hypotension</strong> until definitive surgical control', ar: '<strong>هبوط ضغطي مسموح</strong> حتى السيطرة الجراحية النهائية' },
              { en: '<strong>Minimize crystalloid</strong> use', ar: '<strong>تقليل البلّوراني</strong> إلى أدنى حدّ' },
              { en: 'Initial use of <strong>5% hypertonic saline</strong>', ar: 'استخدام أولي لـ<strong>الملحي مفرط التوتّر 5%</strong>' },
              { en: '<strong>Early blood products</strong> (PRBCs, FFP, platelets, cryoprecipitate)', ar: '<strong>منتجات دم باكراً</strong> (كريات حمر، بلازما طازجة، صفيحات، راسب قرّي)' },
              { en: 'Consider drugs for coagulopathy: <strong>rFVIIa, PCC, TXA</strong>', ar: 'فكّر بأدوية لاعتلال التخثّر: <strong>rFVIIa، PCC، TXA</strong>' }
            ]},
            { type: 'info-box', html: {
              en: `Results: early aggressive PRBC+FFP actually <strong>reduced total PRBCs by ~25%</strong> and lowered ARDS, MODS, compartment syndromes, and mortality. The mechanism is partly the <strong>endotheliopathy of trauma</strong>: shock degrades the vascular <strong>glycocalyx</strong>; LR worsens it, whereas <strong>plasma rebuilds the glycocalyx</strong> and reduces permeability. ARDS is now rare in trauma patients managed with DCR (seen mainly with pulmonary contusion, long-bone fractures, pneumonia, sepsis).`,
              ar: `النتائج: الكريات الحمر+البلازما العدوانية الباكرة <strong>خفضت إجمالي الكريات الحمر ~25%</strong> وقلّلت ARDS وMODS ومتلازمات الحجيرة والوفيات. والآلية جزئياً <strong>اعتلال البطانة الرضحي</strong>: الصدمة تُحلّل <strong>الغليكوكاليكس</strong> الوعائي؛ والرينغر يُفاقمه، بينما <strong>البلازما تُعيد بناء الغليكوكاليكس</strong> وتُقلّل النفوذية. وARDS الآن نادر في مرضى الرضّ المُدارين بـDCR (يُرى أساساً مع كدمة رئوية وكسور العظام الطويلة وذات الرئة والإنتان).`
            }}
          ]
        }
      ]
    },

    /* ===================== 11) النقل والبروتوكول الكتلي ===================== */
    {
      id: 'transfusion',
      title: { en: 'Transfusion: Whole Blood, 1:1:1 & MTP', ar: 'النقل: الدم الكامل و1:1:1 والبروتوكول الكتلي' },
      intro: { en: 'Source: Sabiston 22e, Ch.33 — Whole Blood, Resuscitation With 1:1:1, Massive Transfusion Protocol, TCCC.', ar: 'المصدر: Sabiston ط22، فصل 33 — الدم الكامل، الإنعاش 1:1:1، بروتوكول النقل الكتلي، TCCC.' },
      blocks: [
        {
          type: 'card', highlight: true, hy: '★★ الدم الكامل والترتيب المفضّل (TCCC)',
          title: { en: 'Whole blood & TCCC fluid order of preference', ar: 'الدم الكامل وترتيب TCCC المفضّل' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Surgeons in Iraq/Afghanistan found <strong>fresh whole blood improved survival</strong> in massively bleeding warfighters, who stayed warm, non-acidotic, and non-coagulopathic. The military <strong>"walking blood bank"</strong> mobilizes pre-typed, pre-screened donors; PRBC:plasma 1:1 is given until fresh whole blood arrives (usually within 60 min).', ar: 'وجد الجرّاحون في العراق/أفغانستان أنّ <strong>الدم الكامل الطازج يحسّن البقيا</strong> في المقاتلين النازفين بشدّة، الذين بقوا دافئين بلا حُماض ولا اعتلال تخثّر. والـ<strong>«بنك الدم الماشي»</strong> العسكري يحشد متبرّعين مُصنّفين ومفحوصين مسبقاً؛ ويُعطى الكريات الحمر:البلازما 1:1 حتى يصل الدم الكامل الطازج (عادةً خلال 60 د).' },
              { en: '<strong>Donor-safety nuance:</strong> walking-blood-bank donors are pre-screened and pre-typed, and donated units undergo <strong>rapid point-of-care HIV/hepatitis-C testing (~85% sensitive)</strong> before transfusion. An aliquot is later sent for <strong>formal transfusion-disease testing</strong> so surviving recipients can be traced and treated in the rare event an infected unit was given. The infectious risk is accepted because exsanguination is the immediate threat.', ar: '<strong>دقيقة سلامة المتبرّع:</strong> متبرّعو بنك الدم الماشي مفحوصون ومصنّفون مسبقاً، وتخضع الوحدات لـ<strong>فحص سريع عند نقطة الرعاية للـHIV/التهاب الكبد C (حساسية ~85%)</strong> قبل النقل. وتُرسَل عيّنة لاحقاً لـ<strong>فحص رسمي لأمراض النقل</strong> ليُتتبَّع الناجون ويُعالَجوا في الحالة النادرة لإعطاء وحدة مُلوَّثة. والخطر الإنتاني مقبول لأنّ النزف المُميت هو التهديد الفوري.' },
              { en: '<strong>TCCC order of preference</strong> for hemorrhagic shock (most → least preferred): ① <strong>low-titer type O cold-stored whole blood (LTOWB)</strong>; ② fresh whole blood, or plasma+RBC+platelets <strong>1:1:1</strong>; ③ plasma + RBC <strong>1:1</strong>; ④ plasma OR RBC alone. Most combat casualties need <strong>no</strong> fluid; oral hydration is underused; aggressive crystalloid is not beneficial in penetrating trauma.', ar: '<strong>ترتيب TCCC المفضّل</strong> للصدمة النزفية (الأكثر → الأقل تفضيلاً): ① <strong>دم كامل مخزّن بارداً زمرة O منخفض العيار (LTOWB)</strong>؛ ② دم كامل طازج، أو بلازما+كريات حمر+صفيحات <strong>1:1:1</strong>؛ ③ بلازما + كريات حمر <strong>1:1</strong>؛ ④ بلازما أو كريات حمر وحدها. ومعظم إصابات المعركة <strong>لا</strong> تحتاج سوائل؛ والإماهة الفموية مهملة؛ والبلّوراني العدواني غير مفيد في الرضّ النافذ.' },
              { en: 'LTOWB is preferred over fresh whole blood because it is FDA-approved and always available; stored at 4 °C in CPDA for up to <strong>35 days</strong> (cold-stored platelets up to 21 days; lyophilized plasma). US civilian centers increasingly use LTOWB, even prehospital; a civilian 38-unit massive transfusion has been reported.', ar: 'الـLTOWB مفضّل على الدم الكامل الطازج لأنه مُعتمَد FDA ومتوفّر دائماً؛ يُخزَّن عند 4°م في CPDA حتى <strong>35 يوماً</strong> (صفيحات باردة حتى 21 يوماً؛ بلازما مجفّفة). والمراكز المدنية الأمريكية تستخدم LTOWB بشكل متزايد، حتى قبل المشفى؛ وأُبلِغ عن نقل كتلي مدني بـ38 وحدة.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★★ نقل 1:1:1 وأدلّته',
          title: { en: 'The 1:1:1 ratio & evidence', ar: 'نسبة 1:1:1 وأدلّتها' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Civilian whole blood is limited, so the aim is to <strong>recreate whole blood</strong> with components in a <strong>1:1:1 ratio (plasma : platelets : RBC)</strong>. Practical point: 1 unit of pooled <strong>apheresis platelets</strong> ≈ a "six-pack," so give <strong>1 apheresis platelet for every 6 units of PRBC and FFP</strong> to hit 1:1:1.', ar: 'الدم الكامل المدني محدود، فالهدف <strong>إعادة تكوين الدم الكامل</strong> بمكوّنات بنسبة <strong>1:1:1 (بلازما : صفيحات : كريات حمر)</strong>. ونقطة عملية: وحدة <strong>صفيحات فصادة</strong> مجمّعة ≈ «ستّ علب»، فأعطِ <strong>وحدة صفيحات فصادة لكل 6 وحدات كريات حمر وبلازما</strong> لتحقيق 1:1:1.' },
              { en: '<strong>PROMMTT</strong> (observational): early plasma was associated with improved 6-hour survival. <strong>PROPPR</strong> (RCT, 1:1:1 vs 1:1:2): <strong>no significant difference in 24-h or 30-day mortality</strong>, BUT the 1:1:1 group achieved hemostasis more often, had fewer deaths by exsanguination at 24 h, and more were alive at 3 h — with no excess ARDS/MODS/VTE/sepsis.', ar: '<strong>PROMMTT</strong> (رصدي): البلازما الباكرة ارتبطت ببقيا 6 ساعات أفضل. <strong>PROPPR</strong> (عشوائية، 1:1:1 مقابل 1:1:2): <strong>لا فرق مهمّ في وفيات 24 سا أو 30 يوماً</strong>، لكن مجموعة 1:1:1 حقّقت الإرقاء أكثر، ووفيات نزف أقل عند 24 سا، وأحياء أكثر عند 3 سا — بلا زيادة ARDS/MODS/خثار/إنتان.' },
              { en: 'Practical takeaway (Holcomb): <strong>start at 1:1:1 while actively bleeding, then switch to laboratory-guided therapy after hemorrhage control</strong>. The 1:1:2 arm actually drifted toward 1:1:1 once lab-guided. Selection bias ("survivors live long enough to reach high ratios") was the main historical confounder; Teixeira noted 1:2 FFP:RBC may be equivalent. Aggressive platelets and fibrinogen also improve outcome.', ar: 'الخلاصة العملية (Holcomb): <strong>ابدأ بـ1:1:1 أثناء النزف الفعّال، ثم انتقل لعلاج موجّه بالمخبر بعد السيطرة على النزف</strong>. وذراع 1:1:2 انجرفت فعلاً نحو 1:1:1 بعد التوجيه المخبري. وانحياز الانتقاء («الناجون يعيشون بما يكفي لبلوغ نسب عالية») كان المُربِك التاريخي الرئيس؛ ولاحظ Teixeira أنّ 1:2 بلازما:كريات حمر قد تكون مكافئة. والصفيحات والفيبرينوجين العدوانيان يحسّنان النتائج أيضاً.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ بروتوكول النقل الكتلي (MTP)',
          title: { en: 'Massive Transfusion Protocol (MTP)', ar: 'بروتوكول النقل الكتلي (MTP)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'MTP calls for aggressive use of <strong>LTOWB</strong> or high-ratio components when whole blood is unavailable; it lets the blood bank pre-build logistics for empirical component release. Implementing an MTP <strong>improves survival</strong>; the American College of Surgeons <strong>requires every trauma center to have an MTP</strong> and review its adequacy.', ar: 'الـMTP يدعو للاستخدام العدواني لـ<strong>LTOWB</strong> أو مكوّنات عالية النسبة عند غياب الدم الكامل؛ ويتيح لبنك الدم بناء لوجستيات مسبقة لإصدار المكوّنات تجريبياً. وتطبيق MTP <strong>يحسّن البقيا</strong>؛ والكلية الأمريكية للجرّاحين <strong>تشترط أن يملك كل مركز رضوح MTP</strong> ومراجعة كفايته.' },
              { en: 'Example directive: blood bank sends a cooler with <strong>5 units LTOWB</strong> OR <strong>4 units type O RBC + 4 units AB or A plasma</strong>. Draw the patient\'s blood sample <em>before</em> transfusing uncrossmatched blood (even 1 unit of RBC can interfere with crossmatching). <strong>O-negative</strong> is reserved for females of childbearing age with unknown type or known Rh-negative. Subsequent coolers continue LTOWB or 1:1:1.', ar: 'مثال توجيه: يرسل بنك الدم حافظة فيها <strong>5 وحدات LTOWB</strong> أو <strong>4 وحدات كريات حمر زمرة O + 4 وحدات بلازما AB أو A</strong>. اسحب عيّنة دم المريض <em>قبل</em> نقل دم غير مُصالَب (حتى وحدة كريات حمر واحدة قد تتداخل مع المصالبة). والـ<strong>O السالب</strong> يُحفَظ للإناث في سنّ الإنجاب مجهولات الزمرة أو معروفات Rh السالب. والحافظات التالية تواصل LTOWB أو 1:1:1.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'warning',
          html: {
            en: `<strong>Stored blood caveats:</strong> PRBCs (shelf life 42 days) are NOT whole blood — centrifuged/washed/filtered, losing plasma, clotting factors, glucose, hormones, and cytokines. A <strong>storage lesion</strong> may worsen immune response; in massive transfusion, PRBCs older than <strong>22 days</strong> were independently linked to ↑24-h mortality (not seen under 10 units). Most centers use <strong>leukoreduced</strong> PRBCs (removes 99.9% of donor WBCs and ~10% of RBCs) — reliably cuts febrile non-hemolytic reactions, but trauma RCTs showed no mortality/infection/ARDS benefit.`,
            ar: `<strong>تحذيرات الدم المخزّن:</strong> الكريات الحمر (صلاحية 42 يوماً) ليست دماً كاملاً — مُثفَّلة/مغسولة/مُرشَّحة، فقدت البلازما وعوامل التخثّر والغلوكوز والهرمونات والسيتوكينات. و<strong>آفة التخزين</strong> قد تُفاقم الاستجابة المناعية؛ وفي النقل الكتلي، الكريات الحمر الأقدم من <strong>22 يوماً</strong> ارتبطت مستقلاً بـ↑وفيات 24 سا (لم يُرَ تحت 10 وحدات). ومعظم المراكز تستخدم كريات حمر <strong>منزوعة الكريات البيض</strong> (تزيل 99.9% من بيض المتبرّع و~10% من الحمر) — تقلّل موثوقاً التفاعلات الحموية اللاانحلالية، لكن تجارب الرضّ العشوائية لم تُظهر فائدة وفيات/إنتان/ARDS.`
          }
        }
      ]
    },

    /* ===================== 12) الرافعات والسوائل والمستقبل ===================== */
    {
      id: 'pressors',
      title: { en: 'Pressors, Fluid Types, Adrenal Shock & Future', ar: 'الرافعات وأنواع السوائل والصدمة الكظرية والمستقبل' },
      intro: { en: 'Source: Sabiston 22e, Ch.33 — Vasopressors/inotropes, Crystalloids/HTS/Colloids, Adrenal insufficiency, Blood substitutes, Pharmacologic agents.', ar: 'المصدر: Sabiston ط22، فصل 33 — الرافعات/المقوّيات، البلّورانيات/HTS/الغرويات، القصور الكظري، بدائل الدم، العوامل الدوائية.' },
      blocks: [
        {
          type: 'card', highlight: true, hy: '★★ رافعات الضغط والمقوّيات',
          title: { en: 'Vasopressors & inotropes', ar: 'رافعات الضغط والمقوّيات' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Vasopressors do NOT replace volume in hypovolemia.</strong> WWII condemned epinephrine because it was thought to dam blood in the arterial side and reduce tissue perfusion. <strong>High-dose pressors worsen capillary flow</strong> (lactate rises if the dose is too high).', ar: '<strong>رافعات الضغط لا تعوّض الحجم في نقص الحجم.</strong> والحرب العالمية الثانية أدانت الأدرينالين لاعتقاد أنه يحبس الدم في الجانب الشرياني ويُقلّل تروية النسج. و<strong>الرافعات بجرعة عالية تُسيء الجريان الشعري</strong> (يرتفع اللاكتات إذا كانت الجرعة عالية جداً).' },
              { en: '<strong>Norepinephrine</strong> is the first-line pressor in septic shock (target MAP ≥65). On the SOFA scale, dose thresholds (mcg/kg/min) are graded: dopamine <5 or dobutamine (any) = score 2; dopamine 5.1–15 or epi/NE ≤0.1 = score 3; dopamine >15 or epi/NE >0.1 = score 4.', ar: '<strong>النورأدرينالين</strong> هو الرافع الخط الأول في الصدمة الإنتانية (هدف MAP ≥65). وعلى مقياس SOFA، عتبات الجرعة (مكغ/كغ/د) مُدرَّجة: دوبامين <5 أو دوبوتامين (أي) = درجة 2؛ دوبامين 5.1–15 أو إبي/NE ≤0.1 = درجة 3؛ دوبامين >15 أو إبي/NE >0.1 = درجة 4.' },
              { en: '<strong>Dobutamine</strong> is the inotrope used to push cardiac output further once filling is maximized (Shoemaker optimization; cardiogenic support). <strong>Cardiogenic shock</strong> is supported with inotropes ± mechanical support while treating the cause (revascularization), with caution on fluids (filling pressures are already high).', ar: '<strong>الدوبوتامين</strong> هو المقوّي المستخدم لدفع النتاج القلبي أكثر بعد تعظيم الامتلاء (تحسين Shoemaker؛ دعم قلبي). و<strong>الصدمة القلبية</strong> تُدعَم بمقوّيات ± دعم ميكانيكي مع علاج السبب (إعادة التروية)، والحذر بالسوائل (ضغوط الامتلاء مرتفعة أصلاً).' },
              { en: '<strong>Vasopressin (ADH):</strong> in TBI/brain-herniation states with high-volume urine output (diabetes insipidus) it is infused to control diuresis; cortisol + thyroid hormone drips can reduce instability and the need for pressors. A "vasopressin-deficient" state occurs in vasodilatory shock, where adding vasopressin may spare catecholamines.', ar: '<strong>الفازوبريسين (ADH):</strong> في حالات إصابة الدماغ/الفتق الدماغي مع صبيب بولي عالٍ (بيلة تفهة) يُسرَّب لضبط الإدرار؛ وتسريب الكورتيزول + الهرمون الدرقي قد يُقلّل عدم الاستقرار والحاجة للرافعات. وحالة «عوز فازوبريسين» تحدث في الصدمة التوسّعية، حيث إضافته قد توفّر الكاتيكولامينات.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ الصدمة الكظرية (القصور الكظري)',
          title: { en: 'Adrenal (distributive) shock', ar: 'الصدمة الكظرية (القصور الكظري)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Adrenal glucocorticoid <strong>insufficiency</strong> (impaired hypothalamic-pituitary-adrenal axis) becomes clinically apparent under stress: hemorrhage/hypovolemia, infection, fear, hypothermia. In a surgical emergency it may first present as <strong>intractable hypotension</strong>. Causes include autoimmune destruction (adrenalitis: fatigue, weight loss, postural dizziness, vague cramping abdominal pain, nausea).', ar: 'القصور <strong>الكظري</strong> القشري السكري (اختلال محور الوطاء-النخامى-الكظر) يظهر سريرياً تحت الإجهاد: نزف/نقص حجم، إنتان، خوف، انخفاض حرارة. وفي الطارئ الجراحي قد يتظاهر أولاً كـ<strong>هبوط ضغط معند</strong>. والأسباب تشمل التدمير المناعي الذاتي (التهاب كظر: تعب، نقص وزن، دوار وضعي، ألم بطني ماغص مبهم، غثيان).' },
              { en: 'Labs of aldosterone deficiency: <strong>hyperkalemia, acidemia, hyponatremia, elevated creatinine</strong>; end-organ adrenal failure shows disproportionately high ACTH vs cortisol. Acute crisis: abdominal pain, vomiting, tender abdomen → prostration, coma, and <strong>hypotension UNresponsive to catecholamines</strong>; complete glucocorticoid loss can kill within hours.', ar: 'مخابر عوز الألدوستيرون: <strong>فرط بوتاسيوم، حُماض، نقص صوديوم، ارتفاع كرياتينين</strong>؛ والفشل الكظري نهائي الأعضاء يُظهر ACTH مرتفعاً بشكل غير متناسب مقابل الكورتيزول. والنوبة الحادة: ألم بطني، إقياء، بطن مؤلم → سُبات، غيبوبة، و<strong>هبوط ضغط لا يستجيب للكاتيكولامينات</strong>؛ وفقد القشرانيات الكامل قد يقتل خلال ساعات.' },
              { en: 'Because lab confirmation takes hours, treat <strong>empirically with IV glucocorticoids</strong> (dexamethasone, methylprednisolone, or hydrocortisone). <strong>Dexamethasone is preferred if a confirmatory cortisol/stimulation test is being sent simultaneously</strong> (it does not interfere with the cortisol assay).', ar: 'لأنّ التأكيد المخبري يستغرق ساعات، عالِج <strong>تجريبياً بقشرانيات وريدية</strong> (ديكساميثازون، ميثيل بريدنيزولون، أو هيدروكورتيزون). و<strong>الديكساميثازون مفضّل إذا أُرسِل اختبار كورتيزول/تحريض تأكيدي بالتوازي</strong> (لا يتداخل مع معايرة الكورتيزول).' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ أنواع السوائل في الإنعاش',
          title: { en: 'Resuscitation fluid types', ar: 'أنواع سوائل الإنعاش' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Crystalloids:</strong> NS, LR, Plasma-Lyte (~$3/L each). Only ~175–200 mL of a 1-L crystalloid infusion stays intravascular after a few hours. <strong>Large-volume NS → hyperchloremic non–anion-gap acidosis</strong>; balanced crystalloids (LR/Plasma-Lyte) had a lower rate of death/renal replacement/persistent renal dysfunction vs NS in a 15,802-patient ICU trial. By chloride, LR < Plasma-Lyte < NS; Plasma-Lyte contains magnesium (caution in renal failure).', ar: '<strong>البلّورانيات:</strong> الملحي، الرينغر، Plasma-Lyte (~3$/ل لكلٍّ). ولا يبقى داخل الوعاء سوى ~175–200 مل من تسريب 1 ل بلّوراني بعد ساعات. و<strong>الملحي كبير الحجم → حُماض فرط كلوري بلا فجوة شاردية</strong>؛ والبلّورانيات المتوازنة (الرينغر/Plasma-Lyte) كان لها معدّل أقل من الوفاة/الإبدال الكلوي/الخلل الكلوي المستمر مقابل الملحي في تجربة 15,802 مريضاً. وبالكلوريد: الرينغر < Plasma-Lyte < الملحي؛ وPlasma-Lyte يحوي مغنيزيوم (حذر في الفشل الكلوي).' },
              { en: '<strong>Hypertonic saline (HTS):</strong> sodium controls intravascular volume, so small volumes work if the Na load matches (≈120 mL of 7.5% or 182 mL of 5% HTS ≈ 1 L NS). It is <strong>immunomodulatory (less inflammatory than LR)</strong> and lowers ICP without dehydration (vs mannitol). The ROC trial (250 mL NS vs 7.5% HTS vs HTS+dextran) was stopped for futility (28-day survival ~73–74.5%) and possible harm in non-transfused patients; main flaw = tiny prehospital dose. US has 23%/5%/3% (not the studied 7.5%); 5% in 250-mL boluses (check Na if >500 mL; 250 mL of 5% HTS = the Na of 1645 mL LR) is a sound strategy.', ar: '<strong>الملحي مفرط التوتّر (HTS):</strong> الصوديوم يتحكّم بالحجم داخل الوعائي، فتنفع الأحجام الصغيرة إن طابق حمل الصوديوم (≈120 مل من 7.5% أو 182 مل من 5% ≈ 1 ل ملحي). وهو <strong>مُعدِّل مناعي (أقل التهاباً من الرينغر)</strong> ويخفض الضغط داخل القحف بلا تجفيف (مقابل المانيتول). وتجربة ROC (250 مل ملحي مقابل 7.5% مقابل HTS+ديكستران) أُوقفت للعبثية (بقيا 28 يوماً ~73–74.5%) واحتمال ضرر في غير المنقولين؛ والعيب الرئيس = جرعة ما قبل المشفى الضئيلة. وأمريكا لديها 23%/5%/3% (لا الـ7.5% المدروس)؛ والـ5% بجرعات 250 مل (افحص Na إذا >500 مل؛ 250 مل من 5% = صوديوم 1645 مل رينغر) استراتيجية سليمة.' },
              { en: '<strong>Colloids:</strong> 4–5% albumin is the reference colloid; <strong>SAFE</strong> trial found it safe and equivalent to NS in ICU (no mortality difference). 25% albumin is anti-inflammatory and ~5× more concentrated (50 mL of 25% ≈ 2000–2500 mL crystalloid). <strong>Synthetic colloids (hetastarch, dextran) cause coagulopathy and inflammation in large doses</strong>; hetastarch (esp. high-MW, HES 130/0.4) → ↑death, AKI, and renal replacement in severe sepsis; max hetastarch 33–55 mL/kg/day.', ar: '<strong>الغرويات:</strong> الألبومين 4–5% هو الغروي المرجعي؛ وتجربة <strong>SAFE</strong> وجدته آمناً ومكافئاً للملحي في العناية (لا فرق وفيات). والألبومين 25% مضاد التهاب وأكثر تركيزاً ~5× (50 مل من 25% ≈ 2000–2500 مل بلّوراني). و<strong>الغرويات الصنعية (هيتاستارش، ديكستران) تُحدِث اعتلال تخثّر والتهاباً بجرعات كبيرة</strong>؛ والهيتاستارش (خاصة عالي الوزن، HES 130/0.4) → ↑وفاة وأذية كلوية وإبدال كلوي في الإنتان الشديد؛ والحدّ الأقصى للهيتاستارش 33–55 مل/كغ/يوم.' }
            ]}
          ]
        },
        {
          type: 'table', hy: '★ تركيب البلّورانيات (جدول 33.12)',
          caption: { en: 'Composition of common crystalloids vs plasma', ar: 'تركيب البلّورانيات الشائعة مقابل البلازما' },
          headers: [
            { en: 'Component', ar: 'المكوّن' },
            { en: 'Normal saline', ar: 'ملحي عادي' },
            { en: 'Lactated Ringer', ar: 'رينغر اللاكتات (LR)' },
            { en: 'Plasma-Lyte A', ar: 'Plasma-Lyte A' },
            { en: 'Plasma', ar: 'بلازما' }
          ],
          rows: [
            [ { en: 'Sodium (mEq/L)', ar: 'صوديوم (مكافئ/ل)' }, '154', '130', '140', '134–145' ],
            [ { en: 'Potassium', ar: 'بوتاسيوم' }, '—', '4', '5', '3.4–5' ],
            [ { en: 'Calcium', ar: 'كالسيوم' }, '—', '3', '—', { en: '2.25–2.65', ar: '2.25–2.65' } ],
            [ { en: 'Magnesium', ar: 'مغنيزيوم' }, '—', '—', '3', { en: '0.7–1.1', ar: '0.7–1.1' } ],
            [ { en: 'Chloride', ar: 'كلوريد' }, '154', '109', '98', '98–108' ],
            [ { en: 'Buffer', ar: 'دارئ' }, { en: '— (none)', ar: '— (لا شيء)' }, { en: 'Lactate 28', ar: 'لاكتات 28' }, { en: 'Acetate 27 + gluconate 23', ar: 'أسيتات 27 + غلوكونات 23' }, { en: 'Bicarbonate 22–32', ar: 'بيكربونات 22–32' } ],
            [ { en: 'pH', ar: 'pH' }, '5.4–7.0', '6.5', '7.4', '7.4' ],
            [ { en: 'Osmolarity (mOsm/L)', ar: 'الأسمولارية (مأوسم/ل)' }, '308', '273', '294', '280–295' ]
          ]
        },
        {
          type: 'info-box',
          html: {
            en: `<strong>mEq vs mOsm:</strong> a milliequivalent (mEq/L) counts <em>electrical charges</em> and each cation charge must be matched by an anion charge (chloride and bicarbonate reciprocate to keep electrical neutrality); a milliosmole (mOsm/L) counts <em>osmotically active particles</em> regardless of charge — so NaCl dissociates into 2 mOsm, Na₂SO₄ into 3 mOsm, but un-ionized glucose stays 1 mOsm. <strong>Contraction alkalosis tip:</strong> precisely because normal saline is chloride-rich and acidifying, it is the <strong>ideal resuscitation fluid for the vomiting patient who has developed a contraction (hypochloremic) alkalosis</strong>.`,
            ar: `<strong>مكافئ مقابل مأوسم:</strong> المكافئ (مكافئ/ل) يعدّ <em>الشحنات الكهربائية</em> ويجب أن تُقابَل كل شحنة موجبة بشحنة سالبة (الكلوريد والبيكربونات يتبادلان للحفاظ على الحياد الكهربائي)؛ والمأوسم (مأوسم/ل) يعدّ <em>الجسيمات الفعّالة حلولياً</em> بصرف النظر عن الشحنة — فـ NaCl ينفصل إلى 2 مأوسم، وNa₂SO₄ إلى 3 مأوسم، لكنّ الغلوكوز غير المتأيّن يبقى 1 مأوسم. <strong>نصيحة القُلاء الانكماشي:</strong> لأنّ الملحي العادي غنيّ بالكلوريد ومُحمِّض، فهو <strong>السائل المثالي لإنعاش المريض المُقيِّئ الذي تطوّر لديه قُلاء انكماشي (نقص كلوري)</strong>.`
          }
        },
        {
          type: 'card', hy: '★ أبحاث المستقبل: بدائل الدم والعوامل الدوائية',
          title: { en: 'Future research: substitutes & drugs', ar: 'أبحاث المستقبل: البدائل والأدوية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Why substitutes at all?</strong> ~15 million RBC units are transfused yearly in the US, with supply limits, infectious/transfusion risk, and storage limits. Non-substitute conservation methods include <strong>preoperative autologous donation, intraoperative cell salvage (retrieval + reinfusion), and acute normovolemic (isovolemic) hemodilution</strong>. The <strong>ideal blood substitute</strong> would deliver O₂, be compatible with all blood types, have few side effects, store long, persist in the circulation, and be cost-effective.', ar: '<strong>لماذا البدائل أصلاً؟</strong> يُنقَل ~15 مليون وحدة كريات حمر سنوياً في أمريكا، مع حدود إمداد وخطر إنتاني/نقلي وحدود تخزين. وطرق الحفظ غير البديلة تشمل <strong>التبرّع الذاتي قبل العمل، استرجاع الدم داخل العمل (جمع + إعادة حقن)، والتمديد سوي الحجم (الحادّ)</strong>. والـ<strong>بديل المثالي</strong> يوصِل الأكسجين، يتوافق مع كل الزمر، آثاره قليلة، يُخزَّن طويلاً، يبقى في الدوران، ومُجدٍ اقتصادياً.' },
              { en: '<strong>HBOCs (hemoglobin-based O₂ carriers):</strong> universally compatible, no blood banking, long shelf life — but free Hb scavenges nitric oxide → <strong>vasoconstriction</strong>, plus free-radical/reperfusion injury and methemoglobinemia. HemAssist (DCLHb) was stopped early (28-day mortality 47% vs 25% NS); a meta-analysis of 16 trials showed ↑MI and death. Polymerized products (HBOC-201/Hemopure from bovine blood, stable ~3 yr at room temp, approved in Russia/South Africa; HemO2life from the marine worm <em>Arenicola</em>, EU-approved for organ preservation) and liposome-encapsulated Hb are being refined; adding a nitric-oxide donor (e.g., nitroglycerin) to offset vasoconstriction is under study.', ar: '<strong>HBOCs (حوامل أكسجين قائمة على الخضاب):</strong> متوافقة عالمياً، بلا بنك دم، صلاحية طويلة — لكنّ الخضاب الحرّ يكنس أكسيد النتريك → <strong>تقبّض وعائي</strong>، مع أذية جذور حرّة/إرواء وميتهيموغلوبينية. وHemAssist (DCLHb) أُوقِف باكراً (وفيات 28 يوماً 47% مقابل 25% ملحي)؛ وتحليل تلوي لـ16 تجربة أظهر ↑احتشاء ووفاة. والمنتجات المبلمرة (HBOC-201/Hemopure من دم بقري، ثابت ~3 سنوات بحرارة الغرفة، مُعتمَد في روسيا/جنوب أفريقيا؛ HemO2life من دودة <em>Arenicola</em> البحرية، مُعتمَد أوروبياً لحفظ الأعضاء) والخضاب المغلّف بالشحوم قيد التحسين؛ وتُدرَس إضافة مانح أكسيد نتريك (مثل النتروغليسرين) لتعويض التقبّض الوعائي.' },
              { en: '<strong>Perfluorocarbons (PFCs):</strong> biologically inert (akin to Teflon/Gore-Tex), they famously kept a <strong>fully submerged mouse breathing the liquid</strong> (1966). They dissolve more O₂/CO₂ than plasma but with a <strong>linear (not sigmoidal) O₂ relationship</strong> → need high FiO₂; immiscible in water (need emulsifiers/microdroplets). Beyond a blood substitute, their main niche is <strong>partial liquid ventilation</strong> — adult ARDS trials showed no benefit, but trials continue in children with hyaline membrane disease. Oxygent reduced RBC transfusion but had more serious adverse events/strokes → halted. <strong>Dried/freeze-dried plasma (FDP)</strong>: long shelf life, no refrigeration, no thaw delay, pathogen-reduced; equivalent to thawed plasma in animals and better than Hextend. Available in Europe/Middle East/Africa (French FDSP since 1994 — shelf-stable 2 yr, rehydrated in <3 min, any blood type; German LyoPlas N-w — single-donor, >500,000 units fielded), <strong>not FDA-approved in the US</strong>.', ar: '<strong>مركّبات الفلوروكربون (PFCs):</strong> خاملة حيوياً (شبيهة بالتيفلون/الغور-تكس)، وأبقت شهيراً <strong>فأراً مغموراً كلياً يتنفّس السائل</strong> (1966). تُذيب O₂/CO₂ أكثر من البلازما لكن بـ<strong>علاقة أكسجين خطّية (لا سينية)</strong> → تحتاج FiO₂ عالياً؛ وغير ممتزجة بالماء (تحتاج مستحلبات/قطيرات دقيقة). وعدا كونها بديل دم، فمجالها الرئيس <strong>التهوية السائلة الجزئية</strong> — تجارب ARDS لدى البالغين لم تُظهِر فائدة، لكنّ التجارب مستمرّة في الأطفال بداء الغشاء الهياليني. وOxygent قلّل نقل الكريات الحمر لكن بأحداث جسيمة/سكتات أكثر → أُوقِف. و<strong>البلازما المجفّفة/المجمّدة-المجفّفة (FDP)</strong>: صلاحية طويلة، بلا تبريد، بلا تأخير إذابة، منزوعة الممرضات؛ مكافئة للبلازما المذابة في الحيوان وأفضل من Hextend. متوفّرة في أوروبا/الشرق الأوسط/أفريقيا (FDSP الفرنسي منذ 1994 — ثابت سنتين، يُماه خلال <3 د، أي زمرة؛ LyoPlas N-w الألماني — متبرّع وحيد، فُعِّل >500,000 وحدة)، <strong>غير مُعتمَدة FDA في أمريكا</strong>.' },
              { en: '<strong>Freeze-dried cells (reconstitutable whole blood, the holy grail):</strong> <strong>freeze-dried RBCs</strong> use trehalose to protect the membrane (~1-week storage) but are very early-stage. <strong>Platelets</strong>: frozen platelets are cryopreserved in 6% DMSO (up to 10 yr at −80 °C); freeze-dried platelets (treated with 1.8% paraformaldehyde, frozen in 5% albumin, lyophilized) reconstitute structurally intact but their hemostatic activity is <strong>brief (~4–6 h, sometimes only 15 min)</strong>, and a swine liver-injury study saw <strong>13% thrombotic complications</strong> in survivors.', ar: '<strong>الخلايا المجمّدة-المجفّفة (دم كامل قابل لإعادة التكوين، الهدف الأسمى):</strong> <strong>الكريات الحمر المجمّدة-المجفّفة</strong> تستخدم التريهالوز لحماية الغشاء (تخزين ~أسبوع) لكنها في مراحل باكرة جداً. و<strong>الصفيحات</strong>: المجمّدة تُحفَظ بـ6% DMSO (حتى 10 سنوات عند −80°م)؛ والمجمّدة-المجفّفة (مُعالَجة بـ1.8% باراف فورمالدهيد، مُجمّدة في 5% ألبومين، مُجفّفة) تُعاد سليمة بنيوياً لكنّ فعاليتها الإرقائية <strong>قصيرة (~4–6 سا، أحياناً 15 د فقط)</strong>، ودراسة أذية كبد خنزيرية رأت <strong>13% مضاعفات خثارية</strong> في الناجين.' },
              { en: '<strong>Pharmacologic "prosurvival" agents (epigenetics angle):</strong> fluids replace volume but have <strong>no inherent survival properties</strong>. Why do similarly resuscitated patients diverge (full recovery vs MODS)? Not genome variation — only ~20,000–35,000 protein-coding genes yield millions of phenotypes, so <strong>epigenetics</strong> (phenotype change without genotype change) is the target. Many drug classes have been tried: neuroendocrine agents, calcium-channel blockers, ATP-pathway modifiers, prostaglandins, sex steroids, antioxidants, anti-inflammatories, immune modulators.', ar: '<strong>عوامل دوائية «داعمة للبقاء» (زاوية فوق الوراثة):</strong> السوائل تعوّض الحجم لكن <strong>بلا خصائص بقاء ذاتية</strong>. ولماذا يتباين مرضى أُنعِشوا بالمثل (شفاء كامل مقابل MODS)؟ ليس تبايناً جينومياً — فـ~20,000–35,000 مورّثة مُرمِّزة للبروتين فقط تنتج ملايين الأنماط الظاهرية، فالهدف هو <strong>فوق الوراثة (epigenetics)</strong> (تغيير النمط الظاهري دون النمط الجيني). وجُرِّبت فئات دوائية كثيرة: عوامل عصبية صمّاوية، حاصرات قنوات الكالسيوم، مُعدِّلات مسار ATP، بروستاغلاندينات، ستيروئيدات جنسية، مضادات أكسدة، مضادات التهاب، ومُعدِّلات مناعية.' },
              { en: '<strong>HDAC inhibitors</strong> (valproic acid) reverse shock-induced histone deacetylation to create a prosurvival phenotype: in swine with trauma + 60% hemorrhage, early survival was 100% (whole blood), <strong>86% (VPA without any resuscitation)</strong>, and 25% (control) — appealing for austere settings; VPA is also neuroprotective in TBI and beneficial in sepsis (now in phase I/II non-trauma trials). Estrogen/progesterone (antioxidant, anti-inflammatory, antiapoptotic, mitochondrial stabilizer) helped in lab models with a good safety record, but large TBI trials showed no efficacy.', ar: '<strong>مثبّطات HDAC</strong> (حمض الفالبروات) تعكس نزع أسيتيل الهستونات المُحدَث بالصدمة لخلق نمط ظاهري داعم للبقاء: في الخنازير مع رضّ + نزف 60%، كانت البقيا الباكرة 100% (دم كامل)، و<strong>86% (فالبروات بلا أي إنعاش)</strong>، و25% (شاهد) — جذّاب للبيئات القاسية؛ والفالبروات أيضاً واقٍ عصبي في إصابة الدماغ ومفيد في الإنتان (الآن في تجارب طور I/II غير رضحية). والإستروجين/البروجستيرون (مضاد أكسدة، مضاد التهاب، مضاد موت خلوي، مثبّت متقدّرات) ساعدا في النماذج المخبرية بسجلّ أمان جيّد، لكن تجارب إصابة الدماغ الكبيرة لم تُظهِر فعالية.' }
            ]}
          ]
        }
      ]
    }
  ],

  /* ===================== أهم النقاط ===================== */
  keypoints: {
    center: { en: 'Shock (full)', ar: 'الصدمة (كامل)' },
    branches: [
      { icon: '💡', title: { en: 'Concept & DO₂', ar: 'المفهوم وDO₂' }, items: [
        { en: 'Shock = inadequate tissue PERFUSION (not just oxygenation)', ar: 'الصدمة = نقص تروية النسج (لا مجرّد أكسجة)' },
        { en: 'DO₂=CO×CaO₂; CaO₂=(1.34·Hb·SaO₂)+(0.003·PaO₂); VO₂≈25% of DO₂', ar: 'DO₂=CO×CaO₂؛ CaO₂=(1.34·Hb·SaO₂)+(0.003·PaO₂)؛ VO₂≈25% من DO₂' }
      ]},
      { icon: '🗂️', title: { en: 'Types (profile)', ar: 'الأنواع (الملمح)' }, items: [
        { en: 'Hypovolemic/cardiogenic: ↓CO ↑SVR; obstructive: relieve cause', ar: 'نقص حجمي/قلبي: ↓نتاج ↑مقاومة؛ انسدادي: أزِل السبب' },
        { en: 'Distributive (septic): ↑CO ↓↓SVR, warm, ScvO₂ HIGH', ar: 'توزيعي (إنتاني): ↑نتاج ↓↓مقاومة، دافئ، ScvO₂ مرتفع' }
      ]},
      { icon: '🩸', title: { en: 'ATLS classes', ar: 'أصناف ATLS' }, items: [
        { en: 'Hypotension first appears in Class III (30–40% / ~2 L)', ar: 'الهبوط الضغطي يبدأ في الصنف III (30–40% / ~2 ل)' },
        { en: 'Class II = tachycardia + narrowed pulse pressure', ar: 'الصنف II = تسرّع قلب + ضيق ضغط النبض' }
      ]},
      { icon: '🧪', title: { en: 'Markers', ar: 'المؤشّرات' }, items: [
        { en: 'Lactate clearance & base deficit (<48 h) gauge perfusion', ar: 'تطهير اللاكتات والعجز القاعدي (<48 سا) يقيسان التروية' },
        { en: 'Shock Index = HR/SBP; MSI = HR/MAP (better mortality predictor)', ar: 'مؤشّر الصدمة = نبض/انقباضي؛ MSI = نبض/MAP (أفضل تنبؤاً)' }
      ]},
      { icon: '💀', title: { en: 'Lethal triad & DCR', ar: 'الثالوث المميت وDCR' }, items: [
        { en: 'Acidosis + hypothermia + coagulopathy → stop bleeding/cold', ar: 'حُماض + انخفاض حرارة + اعتلال تخثّر → أوقِف النزف/البرد' },
        { en: 'DCR: permissive hypotension, min crystalloid, 1:1:1, TXA<3h', ar: 'DCR: هبوط مسموح، أقلّ بلّوراني، 1:1:1، TXA<3سا' }
      ]},
      { icon: '💉', title: { en: 'Transfusion & pressors', ar: 'النقل والرافعات' }, items: [
        { en: 'Whole blood/LTOWB first; 1:1:1 (1 apheresis plt / 6 RBC+FFP)', ar: 'دم كامل/LTOWB أولاً؛ 1:1:1 (1 صفيحات فصادة / 6 كريات حمر+بلازما)' },
        { en: 'Norepinephrine 1st-line (sepsis); pressors don\'t replace volume', ar: 'نورأدرينالين خط أول (إنتان)؛ الرافعات لا تعوّض الحجم' }
      ]}
    ]
  },

  /* ===================== بنك الأسئلة ===================== */
  quizMeta: { title: 'بنك أسئلة — الصدمة (كامل)', intro: 'أسئلة شاملة على نصف الصدمة من فصل 33. اختر الإجابة ليظهر التفسير.' },
  quiz: [
    {
      type: 'اختيار من متعدد', category: 'النزف (ATLS)',
      q: 'حسب تصنيف ATLS للنزف، في أي صنف يبدأ ظهور الهبوط الضغطي (انخفاض الضغط الانقباضي)؟',
      options: ['الصنف I', 'الصنف II', 'الصنف III', 'الصنف IV'],
      correct: 2,
      exp: 'الهبوط الانقباضي يظهر أولاً في الصنف III (فقد 30–40%، ~2 ل لرجل 75 كغ). والصنف II يُظهر تسرّع قلب وضيق ضغط النبض (ارتفاع انبساطي) مع انقباضي طبيعي.'
    },
    {
      type: 'اختيار من متعدد', category: 'إيصال الأكسجين',
      q: 'أي معادلة تصف المحتوى الأكسجيني للدم الشرياني (CaO₂)؟',
      options: [
        'CaO₂ = النتاج القلبي × SaO₂',
        'CaO₂ = (1.34 × Hb × SaO₂) + (0.003 × PaO₂)',
        'CaO₂ = النبض × حجم الضربة',
        'CaO₂ = SaO₂ − SvO₂'
      ],
      correct: 1,
      exp: 'CaO₂ = (1.34 × Hb × SaO₂) + (0.003 × PaO₂). وإيصال الأكسجين DO₂ = النتاج القلبي × CaO₂. والاستهلاك VO₂ طبيعياً ~25% من الإيصال (الدم الوريدي المختلط مُشبَع ~75%).'
    },
    {
      type: 'اختيار من متعدد', category: 'التصنيف',
      q: 'مريض بصدمة: نتاج قلبي مرتفع، مقاومة وعائية منخفضة جداً، أطراف دافئة، وScvO₂ مرتفع. أي نوع؟',
      options: ['نقص حجمي', 'قلبي المنشأ', 'توزيعي (إنتاني)', 'انسدادي'],
      correct: 2,
      exp: 'الصدمة التوزيعية/الإنتانية: نتاج مرتفع/طبيعي، SVR منخفضة جداً، دافئ، وScvO₂ مرتفع بسبب اختلال استخلاص الأكسجين. النقص الحجمي/القلبي يعطيان نتاجاً منخفضاً ومقاومة مرتفعة وScvO₂ منخفضاً.'
    },
    {
      type: 'اختيار من متعدد', category: 'الإنعاش الحديث',
      q: 'دراسة Bickell/Mattox (1994) في رضّ الجذع النافذ الهابط ضغطياً أثبتت أنّ:',
      options: [
        'الإنعاش العدواني بالبلّورانيات قبل المشفى يحسّن البقيا',
        'حجب سوائل ما قبل المشفى حتى السيطرة على النزف يعطي ميزة بقيا',
        'النورأدرينالين الباكر أفضل من السوائل',
        'البيكربونات تحسّن البقيا'
      ],
      correct: 1,
      exp: 'حجب السوائل حتى السيطرة الجراحية على النزف (الهبوط المسموح) أعطى ميزة بقيا. والمبرّر: استعادة الضغط تُزيح الخثرة وتزيد النزف غير المسيطَر. وضغط معاودة النزف الحيواني كان MAP ~64 ملم زئبق.'
    },
    {
      type: 'اختيار من متعدد', category: 'الثالوث المميت',
      q: 'أي عبارة صحيحة حول انخفاض الحرارة واعتلال التخثّر في الرضّ؟',
      options: [
        'المريض البارد دائماً أقلّ اعتلالاً تخثّرياً مما يُظهر المخبر',
        'عيّنات التخثّر تُفحَص بحرارة المريض الفعلية فتعكس البرد',
        'تُدفّأ العيّنة إلى 37°م قبل الفحص، فالمريض البارد أكثر اعتلالاً مما يُظهر المخبر',
        'البرد يحسّن وظيفة الصفيحات'
      ],
      correct: 2,
      exp: 'تُدفّأ العيّنة إلى 37°م قبل الفحص، لذا ملمح تخثّر «طبيعي» مضلّل: المريض البارد دائماً أكثر اعتلالاً تخثّرياً. والبرد يُقلّل نشاط الأنزيمات ويزيد انحلال الفيبرين ويسبّب خلل صفيحات (↓ثرومبوكسان B₂).'
    },
    {
      type: 'اختيار من متعدد', category: 'التدبير (DCR)',
      q: 'أيٌّ من التالي من مكوّنات الإنعاش بالتحكّم بالأضرار (Box 33.2)؟',
      options: [
        'كميات كبيرة جداً من البلّورانيات وتأجيل منتجات الدم',
        'هبوط ضغطي مسموح، تقليل البلّوراني، منتجات دم باكراً، وأدوية لاعتلال التخثّر',
        'تجنّب الملحي مفرط التوتّر تماماً',
        'تأجيل وقف النزف حتى استقرار الضغط'
      ],
      correct: 1,
      exp: 'DCR (Box 33.2): هبوط مسموح حتى السيطرة الجراحية، تقليل البلّوراني، ملحي مفرط التوتّر 5% أولياً، منتجات دم باكراً (PRBC/FFP/صفيحات/راسب قرّي)، وأدوية (rFVIIa، PCC، TXA). وهذا خفض الكريات الحمر ~25% وقلّل ARDS وMODS.'
    },
    {
      type: 'اختيار من متعدد', category: 'النقل',
      q: 'لتحقيق نسبة نقل 1:1:1 باستخدام صفيحات الفصادة المجمّعة (apheresis)، كم وحدة صفيحات لكل 6 وحدات كريات حمر وبلازما؟',
      options: ['6 وحدات', '3 وحدات', 'وحدة واحدة', 'لا حاجة للصفيحات'],
      correct: 2,
      exp: 'وحدة صفيحات فصادة واحدة ≈ «ستّ علب» تقليدية، فتُعطى وحدة واحدة لكل 6 وحدات PRBC وFFP لتحقيق 1:1:1 (بلازما:صفيحات:كريات حمر).'
    },
    {
      type: 'اختيار من متعدد', category: 'النقل',
      q: 'تجربة PROPPR (1:1:1 مقابل 1:1:2) خلصت إلى أنّ:',
      options: [
        'فرق كبير في وفيات 30 يوماً لصالح 1:1:1',
        'لا فرق مهمّ في الوفيات، لكنّ 1:1:1 حقّق إرقاءً أكثر ووفيات نزف أقل عند 24 سا',
        '1:1:2 متفوّق بوضوح',
        'كلا النظامين سبّبا ARDS مرتفعاً'
      ],
      correct: 1,
      exp: 'PROPPR: لا فرق مهمّ في وفيات 24 سا أو 30 يوماً، لكنّ مجموعة 1:1:1 حقّقت الإرقاء أكثر، ووفيات نزف أقل عند 24 سا، وأحياء أكثر عند 3 سا، بلا زيادة ARDS/MODS/خثار. التوصية: ابدأ 1:1:1 ثم انتقل لتوجيه مخبري بعد السيطرة.'
    },
    {
      type: 'صح/خطأ', category: 'المراقبة',
      q: 'إشباع الأكسجين الوريدي (ScvO₂/SvO₂) يكون مرتفعاً عادةً في الصدمة الإنتانية بسبب اختلال استخلاص النسج للأكسجين.',
      options: ['صح', 'خطأ'],
      correct: 0,
      exp: 'صح. في الصدمة التوزيعية/الإنتانية يكون ScvO₂ مرتفعاً بسبب ضعف استخلاص النسج للأكسجين، بعكس حالات النتاج المنخفض (نقص حجمي/قلبي) حيث ينخفض.'
    },
    {
      type: 'اختيار من متعدد', category: 'الصدمة الإنتانية',
      q: 'رافع الضغط المُفضّل كخط أول في الصدمة الإنتانية، والهدف من الضغط الشرياني الوسطي (MAP):',
      options: [
        'الدوبامين، MAP ≥50',
        'النورأدرينالين، MAP ≥65',
        'الفينيلإفرين، MAP ≥80',
        'الأدرينالين، MAP ≥45'
      ],
      correct: 1,
      exp: 'النورأدرينالين هو الخط الأول في الصدمة الإنتانية بعد الإنعاش بالسوائل (~30 مل/كغ)، بهدف MAP ≥65 ملم زئبق، مع صادّات واسعة باكراً وسيطرة على المصدر.'
    },
    {
      type: 'اختيار من متعدد', category: 'الثالوث المميت',
      q: 'حول حمض الترانيكساميك (TXA) في نزف الرضّ (CRASH-2/CRASH-3):',
      options: [
        'مفيد في أي وقت حتى بعد 24 ساعة',
        'يقلّل الوفيات إذا أُعطي باكراً، لكنه قد يكون ضارّاً إذا بدأ بعد 3 ساعات من الإصابة',
        'يزيد الوفيات الإجمالية',
        'فعّال فقط في إصابة الدماغ الشديدة'
      ],
      correct: 1,
      exp: 'CRASH-2: TXA خفض الوفيات الإجمالية (14.5% مقابل 16.0%) ووفاة النزف، لكنه ضارّ إذا بدأ >3 ساعات بعد الإصابة (أكّده MATTERs). CRASH-3: فائدة في إصابة الدماغ الخفيفة–المتوسطة خلال 3 ساعات لا الشديدة.'
    },
    {
      type: 'اختيار من متعدد', category: 'أنواع السوائل',
      q: 'الإنعاش بكميات كبيرة من المحلول الملحي العادي (NS) يسبّب نموذجياً:',
      options: [
        'قُلاءً استقلابياً',
        'حُماضاً فرط كلوري بلا فجوة شاردية',
        'نقص صوديوم شديداً',
        'فرط بوتاسيوم'
      ],
      correct: 1,
      exp: 'الملحي العادي كبير الحجم يخفّف البيكربونات ويرفع الكلوريد → حُماض فرط كلوري بلا فجوة شاردية. والبلّورانيات المتوازنة (الرينغر/Plasma-Lyte) لها معدّل أقل من الوفاة/الإبدال الكلوي في تجربة العناية الكبيرة.'
    },
    {
      type: 'اختيار من متعدد', category: 'الصدمة الكظرية',
      q: 'مريض بقصور كظري حادّ يتظاهر بهبوط ضغط معند لا يستجيب للكاتيكولامينات، ويُراد إرسال اختبار كورتيزول تأكيدي بالتوازي. القشراني الأفضل للبدء التجريبي:',
      options: ['الهيدروكورتيزون', 'الديكساميثازون', 'الميثيل بريدنيزولون', 'الألدوستيرون'],
      correct: 1,
      exp: 'الديكساميثازون مفضّل عند إرسال اختبار كورتيزول/تحريض متزامن لأنه لا يتداخل مع معايرة الكورتيزول. مخابر عوز الألدوستيرون: فرط بوتاسيوم، حُماض، نقص صوديوم، ارتفاع كرياتينين.'
    },
    {
      type: 'اختيار من متعدد', category: 'إيصال الأكسجين',
      q: 'لماذا فقدت عملية «تعظيم/فوق تطبيع» إيصال الأكسجين (Shoemaker) رواجها؟',
      options: [
        'لأنها رخيصة جداً',
        'لأنّ التجارب العشوائية لم تكرّر الفائدة، والسوائل العدوانية سبّبت MODS ومتلازمة حجيرة بطنية و↑وفيات',
        'لأنّ الدوبوتامين مُنع',
        'لأنّ الجسم لا يستهلك الأكسجين أبداً'
      ],
      correct: 1,
      exp: 'فشلت التجارب العشوائية في تكرار فائدة Shoemaker؛ الاستجابة تنبّأت بالإنذار لكن العملية لم تُغيّره. ودفع DO₂ فوق الطبيعي بسوائل عدوانية سبّب MODS ومتلازمة حجيرة بطنية و↑وفيات. والجسم عادةً أصلاً على الجزء المسطّح من منحنى الاستهلاك.'
    },
    {
      type: 'اختيار من متعدد', category: 'الانسدادي',
      q: 'مريض رضّ صدر: هبوط ضغط، أوردة عنق منتفخة، غياب أصوات تنفّس وفرط رنين بجهة واحدة. التدبير الفوري:',
      options: [
        'تخطيط صدى قلب أولاً',
        'تخفيف ضغط فوري (إبرة/إصبع) ثم أنبوب صدري',
        'سوائل وريدية فقط',
        'بزل التامور'
      ],
      correct: 1,
      exp: 'صورة استرواح الصدر الضاغط (صدمة انسدادية) → تخفيف ضغط فوري ثم أنبوب صدري. السوائل مجرّد جسر، وبزل التامور للاندحاس القلبي لا هنا.'
    },
    {
      type: 'صح/خطأ', category: 'الفيزيولوجيا',
      q: 'بسبب التعويض الودّي والتقبّض الوعائي، قد يبقى الضغط الشرياني طبيعياً حتى فقد نحو 30% من حجم الدم، فالهبوط الضغطي علامة متأخرة.',
      options: ['صح', 'خطأ'],
      correct: 0,
      exp: 'صح. اندفاع ودّي + RAAS + ADH يدافعون عن الضغط والتروية للدماغ/القلب، فيبقى الضغط طبيعياً حتى فقد ~30% (بداية الصنف III)؛ ولذا الهبوط الضغطي متأخّر.'
    },
    {
      type: 'اختيار من متعدد', category: 'بدائل الدم',
      q: 'المشكلة الرئيسة المحدِّدة لحوامل الأكسجين القائمة على الخضاب (HBOCs) في تجارب الصدمة هي:',
      options: [
        'فرط حساسية تأقي',
        'تقبّض وعائي (كنس أكسيد النتريك) مع ↑احتشاء ووفاة',
        'نقص سكر شديد',
        'زيادة الحجم المفرطة'
      ],
      correct: 1,
      exp: 'الخضاب الحرّ يكنس أكسيد النتريك → تقبّض وعائي؛ وتحليل تلوي لـ16 تجربة أظهر ↑احتشاء ووفاة. وHemAssist (DCLHb) أُوقِف باكراً (وفيات 47% مقابل 25% ملحي). وتُدرَس إضافة مانحات أكسيد النتريك لتخفيف التقبّض.'
    },
    {
      type: 'اختيار من متعدد', category: 'الصدمة الإنتانية',
      q: 'حسب إعادة تعريف 2016، يُعرَّف الإنتان (sepsis) بـ:',
      options: [
        'وجود معيارين من معايير SIRS فقط',
        'ارتفاع مشعر SOFA بـ≥2 نقطة عن الأساس مع إنتان',
        'أي ارتفاع حرارة',
        'qSOFA إيجابي وحده يكفي للتشخيص'
      ],
      correct: 1,
      exp: 'منذ 2016، الإنتان = ارتفاع SOFA بـ≥2 نقطة عن الأساس (خلل عضوي من استجابة مضيف مختلّة). والمشكلة في SIRS أنّ أي التهاب غير إنتاني يحاكيه. ودليل 2021 يوصي بعدم استخدام qSOFA كأداة فرز وحيدة.'
    },
    {
      type: 'اختيار من متعدد', category: 'العوامل الدوائية',
      q: 'في نموذج خنزيري برضّ ونزف 60%، أيّ تدخّل دوائي أعطى بقيا باكرة ~86% دون أي إنعاش بالسوائل أو الدم (مقابل 25% للشاهد)؟',
      options: [
        'حاصرات قنوات الكالسيوم',
        'مثبّطات HDAC (حمض الفالبروات / VPA)',
        'البروستاغلاندينات',
        'الديكستران'
      ],
      correct: 1,
      exp: 'مثبّطات HDAC مثل حمض الفالبروات (VPA) تعكس نزع أسيتيل الهستونات المُحدَث بالصدمة فتخلق نمطاً ظاهرياً داعماً للبقاء: البقيا 100% (دم كامل)، 86% (VPA بلا إنعاش)، 25% (شاهد). جذّاب للبيئات القاسية؛ وVPA واقٍ عصبي ومفيد في الإنتان. والسوائل وحدها بلا خصائص بقاء — والتباين بين المرضى يعود لفوق الوراثة لا اختلاف الجينوم.'
    },
    {
      type: 'اختيار من متعدد', category: 'إيصال الأكسجين',
      q: 'وفق حسابات الفصل، ما أنجع طريقة لرفع إيصال الأكسجين (DO₂) لمريض على الجزء المسطّح من منحنى الاستهلاك؟',
      options: [
        'زيادة FiO₂ وحدها',
        'نقل الخضاب (Hb من 8 إلى 10 غ/دل ≈ +25% DO₂)',
        'تسريب بلّوراني كبير الحجم',
        'إعطاء بيكربونات الصوديوم'
      ],
      correct: 1,
      exp: 'DO₂ = النتاج × CaO₂، وCaO₂ يعتمد أساساً على Hb. ورفع Hb من 8 إلى 10 غ/دل (وحدتا دم) يزيد DO₂ ~25% — أنجع من رفع النتاج أو FiO₂ (المساهمة الذائبة 0.003×PaO₂ ضئيلة). لكنّ هذا يضع المريض على الجزء المسطّح من منحنى الاستهلاك (الخلايا تستخدم 25% فقط من المُوصَل).'
    },
    {
      type: 'اختيار من متعدد', category: 'بدائل الدم',
      q: 'أيٌّ من التالي وسيلة للحدّ من الحاجة لنقل دم متبرَّع (لا بديل دم حامل للأكسجين)؟',
      options: [
        'حوامل الأكسجين القائمة على الخضاب (HBOCs)',
        'مركّبات الفلوروكربون (PFCs)',
        'التمديد سوي الحجم (isovolemic hemodilution) واسترجاع الدم داخل العمل',
        'البلازما المجفّفة (FDP)'
      ],
      correct: 2,
      exp: 'طرق تقليل الحاجة للنقل المتبرَّع تشمل: التبرّع الذاتي قبل العمل، استرجاع الدم داخل العمل (cell salvage)، والتمديد سوي الحجم (سحب دم المريض بدءاً واستبداله بموسّعات حجم ثم إعادته آخر العمل). أما HBOCs/PFCs/FDP فهي بدائل/منتجات دم تُعطى للمريض. والبديل المثالي يوصِل الأكسجين، يتوافق مع كل الزمر، آثاره قليلة، يُخزَّن ويبقى طويلاً، ومُجدٍ اقتصادياً.'
    },
    {
      type: 'اختيار من متعدد', category: 'أنواع السوائل',
      q: 'مريض بقُلاء انكماشي (نقص كلوري) ناتج عن إقياء غزير. أي محلول بلّوراني هو الأنسب لإنعاشه نوعياً؟',
      options: [
        'رينغر اللاكتات (LR)',
        'Plasma-Lyte A',
        'المحلول الملحي العادي (NS 0.9%)',
        'محلول سكري 5%'
      ],
      correct: 2,
      exp: 'الملحي العادي غنيّ بالكلوريد (154 مكافئ/ل) ومُحمِّض، فهو المثالي لتصحيح القُلاء الانكماشي/نقص الكلوري الناتج عن الإقياء — وهي الحالة التي يكون فيها «عيبه» (الحُماض فرط الكلوري) ميزةً. أما في النزف كبير الحجم فالبلّورانيات المتوازنة (LR/Plasma-Lyte) أقلّ إحداثاً للحُماض فرط الكلوري.'
    },
    {
      type: 'اختيار من متعدد', category: 'أنواع السوائل',
      q: 'الفرق بين المكافئ (mEq/L) والمأوسم (mOsm/L) في محاليل الإنعاش: كم مأوسم ينتج عن انحلال كلوريد الصوديوم (NaCl) مقابل كبريتات الصوديوم (Na₂SO₄)؟',
      options: [
        'كلاهما ينتج 1 مأوسم',
        'NaCl → 2 مأوسم، وNa₂SO₄ → 3 مأوسم',
        'NaCl → 3 مأوسم، وNa₂SO₄ → 2 مأوسم',
        'كلاهما ينتج 2 مأوسم'
      ],
      correct: 1,
      exp: 'المأوسم يعدّ الجسيمات الفعّالة حلولياً: NaCl ينفصل إلى جسيمين (2 مأوسم)، وNa₂SO₄ إلى ثلاثة (2 صوديوم + 1 كبريتات = 3 مأوسم)، بينما الغلوكوز غير المتأيّن يبقى 1 مأوسم. أما المكافئ فيعدّ الشحنات الكهربائية، ويجب موازنة كل شحنة موجبة بسالبة (تبادل الكلوريد والبيكربونات يحفظ الحياد الكهربائي).'
    },
    {
      type: 'اختيار من متعدد', category: 'الإنعاش الحديث',
      q: 'في دراسة Shires الكلبية الكلاسيكية، نُزِفت الكلاب حتى ضغط شرياني وسطي 50 ملم زئبق لمدة 90 دقيقة ثم أُنعِشت. أي ذراع أعطى أفضل بقيا؟',
      options: [
        'الدم المسفوك وحده',
        'بلازما 10 مل/كغ + الدم المسفوك',
        'رينغر اللاكتات (5% من وزن الجسم) + الدم المسفوك',
        'الرينغر وحده بلا دم'
      ],
      correct: 2,
      exp: 'في تصميم Shires (30 كلباً، نزف حتى MAP 50 ملم زئبق لمدة 90 دقيقة)، تفوّقت مجموعة رينغر اللاكتات (5% من وزن الجسم) + الدم المسفوك على البلازما+الدم أو الدم وحده. وهذا الأساس التجريبي لإعطاء محلول ملحي متوازن بجانب الدم ريثما تُجهَّز منتجات الدم النهائية.'
    },
    {
      type: 'اختيار من متعدد', category: 'الثالوث المميت',
      q: 'في انخفاض الحرارة العَرَضي مع توقّف القلب، ماذا أظهرت سلسلة الـ44 مريضاً حول ECMO مقابل التدفئة التقليدية؟',
      options: [
        'لا فرق في البقيا بين الطريقتين',
        'بقيا أعلى مع ECMO (71%) مقابل التدفئة التقليدية (29%)',
        'بقيا أعلى مع التدفئة التقليدية',
        'كلتا الطريقتين بقيا صفر'
      ],
      correct: 1,
      exp: 'سلسلة رجعية من 44 مريضاً منخفض الحرارة في توقّف قلبي أظهرت بقيا 71% مع ECMO مقابل 29% مع التدفئة التقليدية. وإعادة التدفئة خارج الجسم (CPB/ECMO) تُوصِل ~710 سعرة/سا — الأقوى بفارق كبير. وأدنى حرارة مركزية مُسجّلة لناجٍ كانت 13.7°م (متزلّج نرويجي، تعافٍ عصبي كامل)؛ والقاعدة: «لا يُعدّ ميتاً حتى يُدفَّأ ويبقى ميتاً».'
    }
  ]
};
