/* ============================================================
   السوائل والشوارد والتوازن الحمضي القلوي — تغطية شاملة كاملة
   Fluids, Electrolytes & Acid–Base
   المصدر: Sabiston Textbook of Surgery, 22nd ed., Chapter 33
   (Shock, Electrolytes, and Fluid) — النصف الخاص بالسوائل/الشوارد/الحمضي القلوي
   المؤلفون: Farley, Smith, Sperry & Schreiber
   ------------------------------------------------------------
   تغطية كاملة لكل أقسام السوائل والشوارد والتوازن الحمضي القلوي في الفصل وكل
   حقيقة فيها — بلا حذف ولا اختصار — بصياغة منظّمة (نوطة/جداول) من إنشائي،
   لا نسخ حرفي. ثنائية اللغة. (الصدمة/الرض في وحدة منفصلة.)
   ============================================================ */
window.LECTURE_DATA = {
  meta: {
    pageTitle: 'السوائل والشوارد والتوازن الحمضي القلوي — تغطية كاملة — البورد الجراحي',
    brand: 'M Y · E X A M S',
    title: 'السوائل والشوارد والتوازن الحمضي القلوي — تغطية كاملة',
    subtitle: 'Fluids, Electrolytes & Acid–Base · Sabiston الفصل 33 · (الوزن 15%)',
    metaItems: [
      { icon: '💧', text: 'فصل 33 — النصف السوائلي/الشواردي' },
      { icon: '📊', text: 'كل الأقسام والجداول والصيغ' },
      { icon: '🌐', text: 'إنكليزي ↔ عربي' }
    ],
    footer: {
      brand: 'M Y · E X A M S',
      line1: 'منصة تحضير البورد الجراحي',
      line2: 'المصدر: Sabiston Textbook of Surgery, 22nd ed., Ch.33 — تغطية كاملة مُعاد صياغتها للأغراض التعليمية'
    }
  },

  tabs: [
    { id: 'compartments', icon: '🧫', label: { en: 'Body Water & Compartments', ar: 'ماء الجسم وأقسامه' } },
    { id: 'physiology',   icon: '🔬', label: { en: 'Osmosis & Fluid Shifts', ar: 'التناضح وانتقال السوائل' } },
    { id: 'crystalloids', icon: '💉', label: { en: 'Crystalloids & HTS', ar: 'البلّورانيات والمحلول مفرط التوتر' } },
    { id: 'colloids',     icon: '🧪', label: { en: 'Colloids', ar: 'الغروانيات' } },
    { id: 'maintenance',  icon: '🧮', label: { en: 'Maintenance & Perioperative', ar: 'الصيانة والتدبير حول الجراحي' } },
    { id: 'hormones',     icon: '🧠', label: { en: 'Adrenal, ADH & DI/SIADH', ar: 'الكظر وADH وDI/SIADH' } },
    { id: 'sodium',       icon: '🧂', label: { en: 'Sodium', ar: 'الصوديوم' } },
    { id: 'potassium',    icon: '🍌', label: { en: 'Potassium', ar: 'البوتاسيوم' } },
    { id: 'calcium',      icon: '🦴', label: { en: 'Calcium', ar: 'الكالسيوم' } },
    { id: 'magnesium',    icon: '🧲', label: { en: 'Magnesium', ar: 'المغنيزيوم' } },
    { id: 'phosphate',    icon: '⚗️', label: { en: 'Phosphate', ar: 'الفوسفات' } },
    { id: 'acidbase',     icon: '⚖️', label: { en: 'Acid–Base', ar: 'التوازن الحمضي القلوي' } },
    { id: 'quiz',         icon: '📝', label: { en: 'Question Bank', ar: 'بنك الأسئلة' } }
  ],

  sections: [
    /* ===================== 1) ماء الجسم وأقسامه ===================== */
    {
      id: 'compartments',
      title: { en: 'Body Water & Fluid Compartments', ar: 'ماء الجسم وأقسامه' },
      intro: {
        en: 'Source: Sabiston 22e, Ch.33 — Body Water (compartments, the 60–40–20 rule, intracellular vs extracellular electrolytes).',
        ar: 'المصدر: Sabiston ط22، فصل 33 — ماء الجسم (الحيّزات، قاعدة 60–40–20، شوارد داخل وخارج الخلية).'
      },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Humans are mostly water — about <strong>50–70% of body weight</strong>. The exact fraction rises with <strong>male sex, higher lean body mass, and extremes of age</strong> (neonates), and falls with obesity and aging. Water occupies three spaces: <strong>intracellular, intravascular, and interstitial</strong>. Water shifts rapidly between them: large reserves can be pulled from cells into the vasculature, and large volumes can be stored in the interstitium (recirculated by the lymphatics back to the vascular space). A fixed, "non-circulating" amount sits in bone and dense connective tissue, plus secreted fluids (CSF, intraocular, synovial, renal, GI).`,
            ar: `الإنسان ماءٌ في معظمه — نحو <strong>50–70% من وزن الجسم</strong>. وترتفع النسبة مع <strong>الجنس الذكري، وزيادة الكتلة العضلية الصافية، وطرفَي العمر</strong> (الولدان)، وتنخفض مع البدانة والتقدّم بالعمر. ويشغل الماء ثلاثة حيّزات: <strong>داخل خلوي، داخل وعائي، وخلالي</strong>. وينتقل بينها بسرعة: تُسحَب احتياطيات كبيرة من الخلايا إلى الأوعية، وتُخزَّن أحجام كبيرة في الخلالة (تعيدها اللمفاويات إلى الحيّز الوعائي). وثمّة كمية ثابتة «غير دائرة» في العظم والنسيج الضام الكثيف، إضافةً للسوائل المُفرَزة (السائل الدماغي الشوكي، داخل العين، الزليلي، الكلوي، الهضمي).`
          }
        },
        {
          type: 'card', hy: '★ قاعدة 60–40–20',
          title: { en: 'The 60–40–20 distribution', ar: 'توزّع 60–40–20' },
          blocks: [
            {
              type: 'list', style: 'fancy',
              items: [
                { en: '<strong>Total body water (TBW) ≈ 60%</strong> of body weight in the typical adult male (lower in women and the obese, higher in neonates).', ar: '<strong>ماء الجسم الكلي (TBW) ≈ 60%</strong> من وزن الجسم عند الرجل البالغ النموذجي (أقل عند النساء والبدينين، أعلى عند الولدان).' },
                { en: '<strong>Intracellular fluid (ICF) ≈ 30–40%</strong> of body weight — the largest compartment, holding <strong>two-thirds</strong> of TBW.', ar: '<strong>السائل داخل الخلوي (ICF) ≈ 30–40%</strong> من وزن الجسم — الحيّز الأكبر، يحوي <strong>ثُلثَي</strong> TBW.' },
                { en: '<strong>Extracellular fluid (ECF) ≈ 20%</strong> (one-third of TBW): interstitial (~15%) + <strong>intravascular/plasma ≈ 5–7%</strong> of body weight (about one-sixth of TBW).', ar: '<strong>السائل خارج الخلوي (ECF) ≈ 20%</strong> (ثُلث TBW): خلالي (~15%) + <strong>داخل وعائي/بلازما ≈ 5–7%</strong> من وزن الجسم (نحو سُدس TBW).' }
              ]
            }
          ]
        },
        {
          type: 'table', hy: '★ شوارد داخل وخارج الخلية',
          caption: { en: 'Principal ions by compartment', ar: 'الشوارد الرئيسية حسب الحيّز' },
          headers: [ { en: 'Compartment', ar: 'الحيّز' }, { en: 'Main cations', ar: 'الكاتيونات الرئيسية' }, { en: 'Main anions', ar: 'الأنيونات الرئيسية' } ],
          rows: [
            [ { en: 'Intracellular (ICF)', ar: 'داخل خلوي (ICF)' }, { en: 'Potassium (K⁺) + magnesium (Mg²⁺)', ar: 'بوتاسيوم (K⁺) + مغنيزيوم (Mg²⁺)' }, { en: 'Phosphates + proteins', ar: 'فوسفات + بروتينات' } ],
            [ { en: 'Extracellular (ECF)', ar: 'خارج خلوي (ECF)' }, { en: 'Sodium (Na⁺) — predominant', ar: 'صوديوم (Na⁺) — الغالب' }, { en: 'Chloride (Cl⁻) + bicarbonate (HCO₃⁻)', ar: 'كلوريد (Cl⁻) + بيكربونات (HCO₃⁻)' } ]
          ]
        },
        {
          type: 'info-box',
          html: {
            en: 'The <strong>Na⁺/K⁺-ATPase pump</strong> actively pumps Na⁺ out and K⁺ in (Na⁺ transport is energy-dependent; K⁺ transport is passive) — this maintains the gradients on which the resting membrane potential and the action potential depend. Plasma, because of its higher protein (organic-anion) content, has a slightly higher total cation concentration and lower inorganic-anion concentration than interstitial fluid (Gibbs–Donnan equilibrium).',
            ar: 'تضخّ <strong>مضخة Na⁺/K⁺-ATPase</strong> الصوديوم للخارج والبوتاسيوم للداخل بنشاط (نقل Na⁺ يحتاج طاقة؛ ونقل K⁺ منفعل) — فتحافظ على المدروجات التي تعتمد عليها كمون الراحة الغشائي وكمون الفعل. والبلازما، لارتفاع محتواها البروتيني (أنيونات عضوية)، فيها تركيز كاتيونات كلي أعلى قليلاً وأنيونات لاعضوية أقل من السائل الخلالي (توازن Gibbs–Donnan).'
          }
        },
        {
          type: 'info-box', variant: 'success', hy: '★ قياس حجم الماء',
          html: {
            en: 'Tools exist to measure body water: <strong>bioimpedance spectroscopy</strong> (imperceptible current → estimates TBW; best for body-fat estimation), and tracer dilution for intravascular volume (inject a known tracer that stays intravascular — e.g., <strong>potassium-40</strong>, mostly intracellular, or <strong>albumin</strong>, mostly extracellular — then back-calculate from dilution). These have not caught on clinically because the baseline volume is unknown and the intravascular volume is contractible/expandable — the desired target during illness is unclear. Importantly, ECF can be expanded even while a patient is intracellularly dehydrated.',
            ar: 'توجد أدوات لقياس ماء الجسم: <strong>مطيافية المعاوقة الحيوية (bioimpedance)</strong> (تيار غير محسوس → يقدّر TBW؛ أفضل لتقدير دهن الجسم)، وتمديد المُقتفيات لقياس الحجم داخل الوعائي (تُحقَن مُقتفية معروفة تبقى داخل الوعاء — مثل <strong>بوتاسيوم-40</strong> داخل خلوي غالباً، أو <strong>الألبومين</strong> خارج خلوي غالباً — ثم يُحسَب الحجم من التمدّد). ولم تُعتمَد سريرياً لأن الحجم الأساس مجهول، والحجم الوعائي قابل للتقلّص/التمدّد — والهدف المرغوب أثناء المرض غير واضح. والمهم: يمكن أن يتمدّد ECF حتى مع تجفاف المريض داخل الخلوي.'
          }
        }
      ]
    },

    /* ===================== 2) التناضح وانتقال السوائل ===================== */
    {
      id: 'physiology',
      title: { en: 'Osmosis, Osmolality & Fluid Shifts', ar: 'التناضح والأسمولالية وانتقال السوائل' },
      intro: {
        en: 'Source: Sabiston 22e, Ch.33 — units (mEq vs mOsm), osmotic pressure, colloid oncotic pressure, and why particle number (not size) drives water.',
        ar: 'المصدر: Sabiston ط22، فصل 33 — الوحدات (مكافئ مقابل أسموز)، الضغط الأسموزي، الضغط الجرمي الغرواني، ولماذا عدد الجزيئات (لا حجمها) يحكم الماء.'
      },
      blocks: [
        {
          type: 'card', hy: '★ مكافئ مقابل أسموز (mEq vs mOsm)',
          title: { en: 'Milliequivalents vs milliosmoles', ar: 'الميلي مكافئ مقابل الميلي أسموز' },
          blocks: [
            {
              type: 'list', style: 'fancy',
              items: [
                { en: '<strong>mEq/L</strong> = number of electrical charges. In any solution, the milliequivalents of cation must exactly balance those of anion (electrical neutrality), and that balance steers the direction of water during equilibration.', ar: '<strong>mEq/L</strong> = عدد الشحنات الكهربائية. وفي أي محلول يجب أن تعادِل مكافئات الكاتيون مكافئات الأنيون تماماً (الحياد الكهربائي)، وهذا التوازن يوجّه اتجاه الماء أثناء بلوغ التوازن.' },
                { en: '<strong>mOsm/L</strong> = number of osmotically active particles, independent of charge/combining capacity. Example: NaCl → 2 mOsm; Na₂SO₄ → 3 particles (2 mOsm Na + 1 mOsm sulfate); 1 mOsm of a non-ionized substance (glucose) = 1 mOsm.', ar: '<strong>mOsm/L</strong> = عدد الجزيئات الفعّالة أسموزياً، بمعزل عن الشحنة/قدرة الاتحاد. مثال: NaCl → 2 أسموز؛ Na₂SO₄ → 3 جزيئات (2 أسموز صوديوم + 1 أسموز كبريتات)؛ و1 أسموز من مادة غير متأيّنة (غلوكوز) = 1 أسموز.' }
              ]
            }
          ]
        },
        {
          type: 'info-box', variant: 'success',
          html: {
            en: 'Cell walls are <strong>semipermeable</strong>; water flows toward the higher concentration of osmotically active particles (~<strong>290–310 mOsm</strong> normally). Effective osmotic pressure is set only by solutes that <em>cannot</em> cross the membrane. <strong>Sodium is pumped out and potassium in</strong>, so Na⁺ is the major osmotic determinant; <strong>glucose and urea</strong> (which cross slowly) also add to effective osmolality. Water crosses freely, so Na⁺ strongly governs water movement — but the Na⁺ <em>concentration</em> does not necessarily reflect ECF volume (a severe ECF deficit can coexist with a low OR high Na⁺).',
            ar: 'جدر الخلايا <strong>نصف نفوذة</strong>؛ ويتدفّق الماء نحو التركيز الأعلى من الجزيئات الفعّالة أسموزياً (~<strong>290–310 أسموز</strong> طبيعياً). والضغط الأسموزي الفعّال تحدّده فقط المُذابات التي <em>لا</em> تعبر الغشاء. و<strong>الصوديوم يُضخّ خارجاً والبوتاسيوم داخلاً</strong>، فالـNa⁺ هو المحدِّد الأسموزي الأكبر؛ و<strong>الغلوكوز والبولة</strong> (يعبران ببطء) يزيدان الأسمولالية الفعّالة أيضاً. والماء يعبر بحرية، فالـNa⁺ يحكم حركة الماء بقوة — لكن <em>تركيز</em> Na⁺ لا يعكس بالضرورة حجم ECF (قد يتواجد عجز ECF شديد مع Na⁺ منخفض أو مرتفع).'
          }
        },
        {
          type: 'paragraph',
          html: {
            en: `<strong>Colloid oncotic pressure</strong> is the effective osmotic pressure exerted by dissolved plasma proteins across the plasma–interstitial barrier; it is what keeps fluid in the vascular space. A key teaching point: <strong>particle NUMBER, not particle SIZE, controls water</strong>. A red cell and an albumin molecule each count as ONE osmotic particle (like a soccer ball vs a grain of sand) — but far more grains of sand fit in a stadium. So transfusing PRBCs (hematocrit 60–70%, yet few particles per volume) actually <strong>lowers</strong> intravascular osmotic particle count and pushes water OUT of the vessel into the interstitial/intracellular space (also helped by the transient rise in hydrostatic pressure right after transfusion).`,
            ar: `<strong>الضغط الجرمي الغرواني (oncotic)</strong> هو الضغط الأسموزي الفعّال الذي تُحدِثه بروتينات البلازما المنحلّة عبر حاجز البلازما–الخلالة؛ وهو ما يُبقي السائل في الحيّز الوعائي. ونقطة تعليمية مفتاحية: <strong>عددُ الجزيئات لا حجمُها هو ما يحكم الماء</strong>. فالكرية الحمراء وجزيء الألبومين يُحسَب كلٌّ منهما جزيئاً أسموزياً واحداً (ككرة قدم مقابل حبّة رمل) — لكن حبّات الرمل التي تملأ ملعباً أكثر بكثير. لذا نقل PRBCs (هيماتوكريت 60–70% لكن بجزيئات قليلة في الحجم) <strong>يخفض</strong> فعلياً عدد الجزيئات الأسموزية داخل الوعاء ويدفع الماء <strong>خارجه</strong> إلى الخلالة/داخل الخلية (يساعد أيضاً ارتفاع الضغط الحُلولي العابر مباشرةً بعد النقل).`
          }
        },
        {
          type: 'info-box', variant: 'warning', hy: '★ صيغة الأسمولالية',
          html: {
            en: '<strong>Calculated serum osmolality = 2 × [Na] + Glucose/18 + BUN/2.8</strong> (normal ≈ 285 mmol/kg; the chapter cites a normal of ~285 and an effective range of 290–310 mOsm). Sodium is the dominant term. A wide gap between measured and calculated osmolality suggests unmeasured osmoles (e.g., toxic alcohols).',
            ar: '<strong>الأسمولالية المحسوبة للمصل = 2 × [Na] + الغلوكوز/18 + BUN/2.8</strong> (الطبيعي ≈ 285 ملمول/كغ؛ يذكر الفصل طبيعياً ~285 ومجالاً فعّالاً 290–310 أسموز). والصوديوم هو الحدّ المهيمن. والفجوة الواسعة بين الأسمولالية المقيسة والمحسوبة تشير لأسمولات غير مقيسة (مثل الكحولات السامّة).'
          }
        }
      ]
    },

    /* ===================== 3) البلّورانيات والمحلول مفرط التوتر ===================== */
    {
      id: 'crystalloids',
      title: { en: 'Crystalloids & Hypertonic Saline', ar: 'البلّورانيات والمحلول الملحي مفرط التوتر' },
      intro: {
        en: 'Source: Sabiston 22e, Ch.33 — Crystalloids (Table 33.12), normal-saline acidosis, balanced fluids, and hypertonic saline.',
        ar: 'المصدر: Sabiston ط22، فصل 33 — البلّورانيات (جدول 33.12)، حُماض السالين الطبيعي، السوائل المتوازنة، والمحلول مفرط التوتر.'
      },
      blocks: [
        {
          type: 'table', hy: '★★ تركيب البلّورانيات (جدول 33.12)',
          caption: { en: 'Composition per liter (mEq/L unless noted)', ar: 'التركيب لكل لتر (mEq/L ما لم يُذكر غير ذلك)' },
          headers: [
            { en: 'Solution', ar: 'المحلول' },
            'Na⁺', 'K⁺', 'Ca²⁺', 'Mg²⁺', 'Cl⁻',
            { en: 'Buffer', ar: 'الدارئة' }, 'pH',
            { en: 'Osm (mOsm/L)', ar: 'الأسمولارية' }
          ],
          rows: [
            [ { en: 'Normal saline 0.9%', ar: 'سالين طبيعي 0.9%' }, '154', '—', '—', '—', '154', '—', '5.4–7.0', '308' ],
            [ { en: 'Lactated Ringer (LR)', ar: 'رينغر لاكتات (LR)' }, '130', '4', '3', '—', '109', { en: 'lactate 28', ar: 'لاكتات 28' }, '6.5', '273' ],
            [ 'Plasma-Lyte A', '140', '5', '—', '3', '98', { en: 'acetate 27 + gluconate 23', ar: 'أسيتات 27 + غلوكونات 23' }, '7.4', '294' ],
            [ 'Normosol', '140', '5', '—', '3', '98', { en: 'acetate 27 + gluconate 23', ar: 'أسيتات 27 + غلوكونات 23' }, '7.4', '295' ],
            [ { en: 'Plasma (reference)', ar: 'البلازما (مرجع)' }, '134–145', '3.4–5', '2.25–2.65', '0.7–1.1', '98–108', { en: 'HCO₃⁻ 22–32', ar: 'HCO₃⁻ 22–32' }, '7.4', '280–295' ]
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ حُماض السالين الطبيعي',
          title: { en: 'Normal saline → hyperchloremic acidosis', ar: 'السالين الطبيعي → حُماض فرط كلوري' },
          blocks: [
            { type: 'paragraph', html: {
              en: `Large-volume normal saline produces acidosis by <strong>diluting serum HCO₃⁻</strong>: normally Cl⁻ and HCO₃⁻ move reciprocally to keep electrical neutrality, so a massive chloride load drives a <strong>hyperchloremic, NON–anion-gap metabolic acidosis</strong>. Note NS carries <strong>9 g NaCl per liter</strong>. At extremes, acidosis can impair cardiac performance, blunt response to inotropes, alter cellular metabolism and enzyme activity, and disturb coagulation.`,
              ar: `السالين الطبيعي بكميات كبيرة يُحدِث حُماضاً بـ<strong>تمديد HCO₃⁻ المصل</strong>: إذ يتبادل Cl⁻ وHCO₃⁻ عادةً للحفاظ على الحياد الكهربائي، فحملٌ كلوريّ هائل يقود <strong>حُماضاً استقلابياً فرط كلوري بفجوة أنيونية طبيعية</strong>. ولاحظ أن السالين يحمل <strong>9 غ NaCl لكل لتر</strong>. وفي الأطراف، قد يُضعف الحُماض الأداء القلبي، ويُثبّط الاستجابة للمقوّيات العضلية، ويُغيّر استقلاب الخلية ونشاط الأنزيمات، ويُربك التخثّر.`
            }},
            { type: 'info-box', html: {
              en: `Two nuances: (1) This <strong>induced</strong> hyperchloremic acidosis differs from spontaneous or hypovolemic <strong>lactic</strong> acidosis — it largely just confuses interpretation of the metabolic state with little proven harm. (2) NS is actually the <em>ideal</em> fluid for a <strong>vomiting patient with contraction alkalosis</strong>. Some argue mild acidosis even helps cells (Hb off-loads O₂ more easily in the acidotic state).`,
              ar: `دقيقتان: (1) هذا الحُماض فرط الكلوري <strong>المُحدَث</strong> يختلف عن الحُماض <strong>اللبني</strong> العفوي أو ناقص الحجم — وغالباً ما يُربك تفسير الحالة الاستقلابية فقط دون أذى مُثبَت يُذكر. (2) السالين هو فعلاً السائل <em>المثالي</em> لـ<strong>مريض الإقياء مع قُلاء التقلّص</strong>. ويرى بعضهم أن حُماضاً خفيفاً قد يفيد الخلايا (الخضاب يُحرّر O₂ أسهل في الحالة الحُماضية).`
            }}
          ]
        },
        {
          type: 'card', hy: '★ السوائل المتوازنة (LR / Plasma-Lyte)',
          title: { en: 'Balanced crystalloids', ar: 'البلّورانيات المتوازنة' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Lactated Ringer</strong> has the <strong>least chloride</strong> of the common crystalloids; large-volume swine hemorrhage studies favored LR over NS and Plasma-Lyte. LR contains <strong>calcium</strong>, which can bind citrate → by regulatory policy LR is switched to NS when transfusing (though studies show LR as a same-line carrier causes no relevant clotting).', ar: '<strong>رينغر اللاكتات</strong> فيه <strong>أقل كلوريد</strong> بين البلّورانيات الشائعة؛ ودراسات نزف الخنازير بأحجام كبيرة فضّلت LR على NS وPlasma-Lyte. ويحوي LR <strong>كالسيوم</strong> قد يربط السترات → فبسياسة تنظيمية يُستبدَل LR بالسالين عند نقل الدم (رغم أن الدراسات تُظهر أن LR كحامل بنفس الخط لا يُحدِث تخثّراً ذا صلة).' },
              { en: '<strong>Plasma-Lyte / Normosol</strong> are balanced (acetate + gluconate buffers, lower chloride). Plasma-Lyte contains <strong>magnesium</strong> — an advantage (reduces Mg replacement) but a caution in <strong>renal failure</strong> (too much Mg with large volumes). Chloride ranking (best → worst): roughly <strong>LR &lt; Plasma-Lyte &lt; NS</strong>.', ar: '<strong>Plasma-Lyte / Normosol</strong> متوازنة (دارئات أسيتات + غلوكونات، وكلوريد أقل). ويحوي Plasma-Lyte <strong>مغنيزيوم</strong> — ميزة (يقلّل تعويض Mg) لكنه تحذير في <strong>القصور الكلوي</strong> (Mg زائد بأحجام كبيرة). وترتيب الكلوريد (الأفضل → الأسوأ): تقريباً <strong>LR &lt; Plasma-Lyte &lt; NS</strong>.' },
              { en: 'No crystalloid is truly "balanced," and all share crystalloid downsides: lung edema, raised ICP, generalized edema. Cost is similar (~$3.00/L).', ar: 'لا بلّوراني «متوازن» حقاً، وكلها تشترك بمساوئ البلّورانيات: وذمة رئة، ارتفاع ICP، وذمة معمّمة. والتكلفة متقاربة (~3.00$/لتر).' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'success', hy: '★ تجربة البلّورانيات المتوازنة مقابل السالين',
          html: {
            en: 'In a pragmatic randomized trial of <strong>15,802 ICU patients</strong>, balanced crystalloids (LR or Plasma-Lyte) vs normal saline as the primary resuscitation fluid → balanced fluids gave a <strong>lower rate of the composite outcome of death, new renal-replacement therapy, and persistent renal dysfunction</strong>. A kidney-transplant study showed Plasma-Lyte avoided both the lactate rise of LR and the acidosis of NS (best metabolic profile).',
            ar: 'في تجربة عشوائية عملية على <strong>15,802 مريضاً في العناية</strong>، البلّورانيات المتوازنة (LR أو Plasma-Lyte) مقابل السالين الطبيعي كسائل إنعاش أساسي → أعطت المتوازنة <strong>معدّلاً أدنى للمحصّلة المركّبة من الوفاة والعلاج البديل الكلوي الجديد والخلل الكلوي المستمر</strong>. ودراسة زرع كلية أظهرت أن Plasma-Lyte تجنّب ارتفاع لاكتات LR وحُماض السالين معاً (أفضل ملمح استقلابي).'
          }
        },
        {
          type: 'card', hy: '★ المحلول مفرط التوتر (HTS)',
          title: { en: 'Hypertonic saline (HTS)', ar: 'المحلول الملحي مفرط التوتر (HTS)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Sodium is the main electrolyte controlling intravascular volume</strong>: the same resuscitation goal is reached with far smaller volumes if the sodium load is equal. E.g., where 1 L of NS raises BP to 120 mmHg, only <strong>~120 mL of 7.5% HTS</strong> (or ~182 mL of 5% HTS) does the same — HTS pulls water into the vasculature from the intracellular and interstitial spaces.', ar: '<strong>الصوديوم هو الشاردة الرئيسية المتحكّمة بالحجم داخل الوعائي</strong>: يُبلَغ نفس هدف الإنعاش بأحجام أصغر بكثير إذا تساوى حمل الصوديوم. مثلاً حيث يرفع 1 لتر سالين الضغط لـ120 ملم زئبق، يفعل ذلك <strong>~120 مل من HTS 7.5%</strong> (أو ~182 مل HTS 5%) — يسحب HTS الماء إلى الأوعية من الحيّزين داخل الخلوي والخلالي.' },
              { en: '<strong>Immunomodulatory:</strong> HTS consistently reduces the inflammatory response (less neutrophil lung sequestration than LR) — possibly beneficial or detrimental depending on timing. Most-studied concentration = <strong>7.5%</strong>, yet no manufacturer sells it (hard/expensive FDA approval, low profit in salt water). US commercial concentrations: <strong>23%, 5%, 3%</strong>.', ar: '<strong>تعديل مناعي:</strong> يُقلّل HTS بثبات الاستجابة الالتهابية (احتجاز عَدِلات رئوي أقل من LR) — قد يكون مفيداً أو ضاراً حسب التوقيت. والتركيز الأكثر دراسةً = <strong>7.5%</strong>، لكن لا مُصنّع يبيعه (اعتماد FDA صعب/مكلف، وربح ضئيل من ماء مالح). والتراكيز التجارية الأمريكية: <strong>23%، 5%، 3%</strong>.' },
              { en: '<strong>TBI:</strong> HTS effectively lowers ICP while increasing blood volume, BP, and cerebral blood flow — unlike mannitol it does this without dehydrating the patient or risking mannitol-induced hypotension/renal failure (mannitol is fine in isolated TBI but harmful in hypotensive polytrauma).', ar: '<strong>الرض الدماغي:</strong> يخفض HTS الـICP بفعالية مع زيادة حجم الدم والضغط والجريان الدماغي — وخلافاً للمانيتول يفعل ذلك دون تجفاف المريض أو خطر هبوط الضغط/الفشل الكلوي بالمانيتول (المانيتول جيّد في الرض الدماغي المعزول لكنه ضار في الرضّ المتعدّد ناقص الضغط).' },
              { en: '<strong>Practical/safety:</strong> 10% HTS irritates peripheral veins (hence 7.5% chosen); rapid HTS causes infusion-site pain → prefer a <strong>central vein</strong>; intraosseous 7.5% HTS can cause osteomyonecrosis/compartment syndrome. A protocol: give 5% HTS in 250-mL boluses; check Na if &gt;500 mL needed. The sodium in 250 mL of 5% HTS ≈ that in <strong>1645 mL of LR</strong>. The ROC prehospital trial (250-mL boluses) found HTS equivalent to crystalloid in mortality — but raised Na only to ~147 mEq/L.', ar: '<strong>عملياً/أماناً:</strong> HTS 10% يُهيّج الأوردة المحيطية (لذا اختير 7.5%)؛ والحقن السريع يُحدِث ألماً بموقع التسريب → يُفضّل <strong>وريد مركزي</strong>؛ وHTS 7.5% داخل العظم قد يُحدِث نخر عظم-عضل/متلازمة حجيرة. وبروتوكول: أعطِ HTS 5% بجرعات 250 مل؛ وافحص Na إذا لزم &gt;500 مل. وصوديوم 250 مل من HTS 5% ≈ صوديوم <strong>1645 مل LR</strong>. وتجربة ROC ما قبل المشفى (جرعات 250 مل) وجدت HTS مكافئاً للبلّوراني في الوفيات — لكنه رفع Na لـ~147 فقط.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'info', hy: '★ تفاصيل تجربة ROC للـHTS',
          html: {
            en: 'Drilling into that ROC out-of-hospital trial: it tested <strong>three single 250-mL boluses</strong> — normal saline vs <strong>7.5% HTS</strong> vs <strong>7.5% HTS plus 6% dextran-70</strong> — in <strong>2221 patients</strong> (about <strong>894 in hemorrhagic shock</strong> and <strong>1327 with traumatic brain injury</strong>, the TBI arm enrolled at <strong>GCS ≤ 8</strong>). <strong>28-day survival was essentially identical across the three arms (~73% saline, ~74.5% HTS, ~74.4% HTS-dextran; P ≈ 0.91)</strong>, and the study was <strong>halted early for futility</strong> with a signal of possible harm in the subgroup that received no early blood transfusion. The practical lesson matches the headline: bolus hypertonic saline did not beat standard crystalloid on survival in the field.',
            ar: 'بالتعمّق في تجربة ROC خارج المشفى تلك: اختبرت <strong>ثلاث جرعات مفردة 250 مل</strong> — سالين طبيعي مقابل <strong>HTS 7.5%</strong> مقابل <strong>HTS 7.5% مع dextran-70 بتركيز 6%</strong> — في <strong>2221 مريضاً</strong> (نحو <strong>894 في صدمة نزفية</strong> و<strong>1327 برضّ دماغي</strong>، وذراع الرضّ الدماغي شملت من كان <strong>GCS ≤ 8</strong>). و<strong>بقيا 28 يوماً كانت متطابقة تقريباً في الأذرع الثلاثة (~73% للسالين، ~74.5% للـHTS، ~74.4% للـHTS-dextran؛ P ≈ 0.91)</strong>، و<strong>أُوقفت الدراسة باكراً لعدم الجدوى</strong> مع إشارة لأذى محتمل في المجموعة الفرعية التي لم تتلقَّ نقل دم باكراً. والدرس العملي يطابق العنوان: جرعة السالين مفرط التوتر لم تتفوّق على البلّوراني القياسي في البقيا ميدانياً.'
          }
        }
      ]
    },

    /* ===================== 4) الغروانيات ===================== */
    {
      id: 'colloids',
      title: { en: 'Colloids — Albumin, Starches, Dextran', ar: 'الغروانيات — الألبومين والنشويات والدكستران' },
      intro: {
        en: 'Source: Sabiston 22e, Ch.33 — Colloids (albumin as the reference, the SAFE trial, hetastarch & dextran hazards).',
        ar: 'المصدر: Sabiston ط22، فصل 33 — الغروانيات (الألبومين كمرجع، تجربة SAFE، مخاطر الهيتاستارش والدكستران).'
      },
      blocks: [
        {
          type: 'card', highlight: true, hy: '★ الألبومين — الغرواني المرجعي',
          title: { en: 'Albumin', ar: 'الألبومين' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Human albumin (4–5%) in saline is the reference colloid</strong> — fractionated from blood and heat-treated against viral transmission. Theoretical edge: less inflammatory than crystalloids (a natural molecule); apart from a dilutional effect it causes minimal coagulopathy.', ar: '<strong>الألبومين البشري (4–5%) بالسالين هو الغرواني المرجعي</strong> — يُجزَّأ من الدم ويُعالَج حرارياً ضد نقل الفيروسات. وميزته النظرية: أقل التهاباً من البلّورانيات (جزيء طبيعي)؛ وعدا تأثير تمديدي يُحدِث اعتلال تخثّر ضئيلاً.' },
              { en: '<strong>SAFE trial</strong> (Australia, ICU): 4% albumin vs normal saline — designed to show equivalence — found <strong>no difference in 28-day mortality</strong> or any secondary outcome. No colloid is proven superior to another, nor colloids superior/inferior to crystalloids overall.', ar: '<strong>تجربة SAFE</strong> (أستراليا، عناية): ألبومين 4% مقابل سالين طبيعي — صُمّمت لإظهار التكافؤ — فلم تجد <strong>فرقاً في وفيات 28 يوماً</strong> أو أي محصّلة ثانوية. ولا غرواني مُثبَت تفوّقه على آخر، ولا الغروانيات أفضل/أسوأ من البلّورانيات إجمالاً.' },
              { en: '<strong>25% albumin</strong> advantages over artificial colloids: proven anti-inflammatory effect, ~<strong>5×</strong> less infused volume, no coagulopathic side effects, infectiously/clinically safe. About <strong>50 mL of 25% albumin ≈ 2000–2500 mL of crystalloid</strong> physiologically. Cost: albumin ≈ 30× crystalloid and ~3× dextran/Hextend (per the 5%-albumin comparison).', ar: '<strong>الألبومين 25%</strong> مزاياه على الغروانيات الصنعية: تأثير مضاد التهاب مُثبَت، وحجم مُسرَّب أقل ~<strong>5×</strong>، وبلا آثار اعتلال تخثّر، وآمن إنتانياً/سريرياً. ونحو <strong>50 مل ألبومين 25% ≈ 2000–2500 مل بلّوراني</strong> فيزيولوجياً. والتكلفة: الألبومين ≈ 30× البلّوراني و~3× الدكستران/Hextend (بمقارنة ألبومين 5%).' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'danger', hy: '★★ النشويات (Hetastarch) خطر كلوي',
          html: {
            en: 'Synthetic colloids = plasma, albumin, dextran, gelatin, and <strong>starches</strong> (hetastarch from amylopectin of sorghum/maize/potato). <strong>Hetastarch alters coagulation</strong> (viscoelastic changes, fibrinolysis), especially high-molecular-weight (&gt;200 kDa) / high-substitution (&gt;0.5) forms. In <strong>severe sepsis</strong>, hydroxyethyl starch <strong>130/0.4 increased death at day 90 and the need for renal-replacement therapy</strong> vs Ringer acetate; in blunt trauma, starch is linked to AKI and death. High substitution resists amylase hydrolysis but accumulates in reticuloendothelial tissue (skin, liver, kidney) → max dose <strong>33–55 mL/kg/day</strong>. <strong>Dextran</strong> can perpetuate coagulopathy (used deliberately to prevent clotting after vascular surgery). In animals, albumin prevents inflammation best, whereas high-dose hetastarch and dextran cause inflammation and coagulopathy.',
            ar: 'الغروانيات الصنعية = بلازما، ألبومين، دكستران، جيلاتين، و<strong>نشويات</strong> (هيتاستارش من أميلوبكتين الذرة الرفيعة/الذرة/البطاطا). و<strong>الهيتاستارش يُغيّر التخثّر</strong> (تغيّرات لزجة-مرنة، انحلال فيبرين)، خاصةً عالية الوزن الجزيئي (&gt;200 كد) / عالية الاستبدال (&gt;0.5). وفي <strong>الإنتان الشديد</strong>، النشا الهيدروكسي إيثيلي <strong>130/0.4 زاد الوفاة في اليوم 90 والحاجة للعلاج البديل الكلوي</strong> مقابل خلات رينغر؛ وفي الرضّ الكليل يرتبط النشا بأذية كلوية حادة ووفاة. والاستبدال العالي يقاوم التحلّل بالأميلاز لكنه يتراكم في النسيج الشبكي البطاني (جلد، كبد، كلية) → جرعة قصوى <strong>33–55 مل/كغ/يوم</strong>. و<strong>الدكستران</strong> قد يُديم اعتلال التخثّر (يُستخدَم عمداً لمنع التخثّر بعد جراحة الأوعية). وفي الحيوانات الألبومين أفضل لمنع الالتهاب، بينما الهيتاستارش والدكستران بجرعات عالية يُحدِثان التهاباً واعتلال تخثّر.'
          }
        }
      ]
    },

    /* ===================== 5) الصيانة والتدبير حول الجراحي ===================== */
    {
      id: 'maintenance',
      title: { en: 'Maintenance Fluids & Perioperative Management', ar: 'سوائل الصيانة والتدبير حول الجراحي' },
      intro: {
        en: 'Source: Sabiston 22e, Ch.33 — Maintenance Fluids (Box 33.3, Tables 33.13–33.14), volume assessment, oliguria.',
        ar: 'المصدر: Sabiston ط22، فصل 33 — سوائل الصيانة (Box 33.3، جدولا 33.13–33.14)، تقييم الحجم، قلة البول.'
      },
      blocks: [
        {
          type: 'card', hy: '★★ قاعدة 4–2–1 (Box 33.3)',
          title: { en: 'Maintenance rate — the 4–2–1 rule', ar: 'معدّل الصيانة — قاعدة 4–2–1' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>4 mL/kg/h</strong> for the first 10 kg', ar: '<strong>4 مل/كغ/سا</strong> لأول 10 كغ' },
              { en: '<strong>+ 2 mL/kg/h</strong> for the next 10 kg (11–20 kg)', ar: '<strong>+ 2 مل/كغ/سا</strong> للـ10 كغ التالية (11–20 كغ)' },
              { en: '<strong>+ 1 mL/kg/h</strong> for every kg above 20 kg', ar: '<strong>+ 1 مل/كغ/سا</strong> لكل كغ فوق 20 كغ' }
            ]},
            { type: 'info-box', html: {
              en: 'Worked examples: <strong>45 kg → 40 + 20 + 25 = 85 mL/h</strong>; <strong>73 kg → 40 + 20 + 53 = 113 mL/h</strong>. <strong>Adult shortcut</strong> (for weight &gt;40 kg): rate in mL/h ≈ <strong>40 + weight(kg)</strong> — e.g., a 73-kg patient → 113 mL/h.',
              ar: 'أمثلة محلولة: <strong>45 كغ → 40 + 20 + 25 = 85 مل/سا</strong>؛ <strong>73 كغ → 40 + 20 + 53 = 113 مل/سا</strong>. و<strong>اختصار البالغين</strong> (للوزن &gt;40 كغ): المعدّل بالمل/سا ≈ <strong>40 + الوزن(كغ)</strong> — مثلاً مريض 73 كغ → 113 مل/سا.'
            }}
          ]
        },
        {
          type: 'table', hy: '★ السائل القياسي مقابل الحاجة الفعلية (جدولا 33.13–33.14)',
          caption: { en: 'Standard maintenance vs true daily needs (70-kg male, 24 h)', ar: 'الصيانة القياسية مقابل الحاجة اليومية الحقيقية (رجل 70 كغ، 24 سا)' },
          headers: [ { en: 'Item', ar: 'البند' }, { en: 'Standard solution delivers*', ar: 'يُقدّمه المحلول القياسي*' }, { en: 'Actual need (70-kg male)', ar: 'الحاجة الفعلية (رجل 70 كغ)' } ],
          rows: [
            [ { en: 'Water', ar: 'الماء' }, { en: '2760 mL', ar: '2760 مل' }, { en: '2000 mL (urine ~1500 mL)', ar: '2000 مل (بول ~1500 مل)' } ],
            [ { en: 'Dextrose', ar: 'الدكستروز' }, { en: '132 g', ar: '132 غ' }, { en: '— (≈100 g spares urinary protein)', ar: '— (≈100 غ يوفّر بروتين البول)' } ],
            [ { en: 'Sodium', ar: 'الصوديوم' }, { en: '11.8 g (203 mEq)', ar: '11.8 غ (203 مكافئ)' }, { en: '2–4 g', ar: '2–4 غ' } ],
            [ { en: 'Potassium', ar: 'البوتاسيوم' }, { en: '1.9 g (53 mEq)', ar: '1.9 غ (53 مكافئ)' }, { en: '100 mEq', ar: '100 مكافئ' } ]
          ]
        },
        {
          type: 'paragraph',
          html: {
            en: `*Standard maintenance = <strong>D5 ½-normal saline + 20 mEq/L KCl</strong> (the table values assume 40 mEq/L in a 70-kg male over 24 h). Its origin is murky: the 5% dextrose derives from 1920s Harvard fasting studies (≈100 g glucose cut urinary protein spillage); the rationale for half-normal saline and the potassium dose is unknown. Most intensivists do not even know the recommended daily Na/K intake — so infused amounts are highly inaccurate. The teaching theme: <strong>do NOT run maintenance at a fixed rate</strong>; titrate to the individual. It is safer to assume a patient is hypo- or hyper-volemic than normal (the normovolemic band is very narrow). Note: same-day-surgery and pre-elective-surgery patients need little/no preoperative fluid (we are all NPO while asleep and do not wake hypotensive or in renal failure).`,
            ar: `*الصيانة القياسية = <strong>دكستروز 5% بنصف سالين + 20 مكافئ/ل KCl</strong> (قيم الجدول تفترض 40 مكافئ/ل لرجل 70 كغ خلال 24 سا). وأصلها غامض: الدكستروز 5% من دراسات صيام هارفارد في العشرينيات (≈100 غ غلوكوز خفّضت نزّ بروتين البول)؛ ومبرّر نصف السالين وجرعة البوتاسيوم مجهول. ومعظم أطباء العناية لا يعرفون حتى الوارد اليومي الموصى به من Na/K — فالكميات المُسرَّبة غير دقيقة جداً. والفكرة التعليمية: <strong>لا تُجرِ الصيانة بمعدّل ثابت</strong>؛ عيّرها للفرد. والأأمن افتراض أن المريض ناقص أو فرط الحجم لا سويّه (نطاق سواء الحجم ضيّق جداً). ولاحظ: مرضى جراحة اليوم الواحد وما قبل الجراحة الانتقائية يحتاجون سوائل قبل العمل قليلة/معدومة (كلنا صائمون أثناء النوم ولا نستيقظ ناقصي ضغط أو بفشل كلوي).`
          }
        },
        {
          type: 'card', hy: '★ قلة البول وتقييم الحجم',
          title: { en: 'Oliguria & assessing volume', ar: 'قلة البول وتقييم الحجم' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Oliguria</strong> (70-kg male) = &lt;400 mL urine/24 h — the minimum to keep BUN/creatinine normal (= <strong>0.24 mL/kg/h</strong>). Residents were historically told to give enough fluid for <strong>0.5 mL/kg/h</strong> as a safety margin, but reflexively bolusing 1 L of crystalloid for UOP &lt;0.5 mL/kg/h usually causes overhydration. "The kidneys are marvelous at protecting the body from physicians who have not studied physiology."', ar: '<strong>قلة البول</strong> (رجل 70 كغ) = &lt;400 مل بول/24 سا — الحدّ الأدنى لإبقاء BUN/الكرياتينين طبيعيين (= <strong>0.24 مل/كغ/سا</strong>). وتاريخياً قيل للأطباء المقيمين أن يُعطوا سوائل تكفي لـ<strong>0.5 مل/كغ/سا</strong> كهامش أمان، لكن الجرعة الانعكاسية 1 لتر بلّوراني عند بول &lt;0.5 تُحدِث عادةً فرط ترطيب. «الكلى بارعة في حماية الجسم من أطباء لم يدرسوا الفيزيولوجيا».' },
              { en: '<strong>Overhydration is NOT harmless</strong> (contrary to old belief): it causes pulmonary edema and intraabdominal hypertension. Pulmonary failure mortality ~20–25%; <strong>renal failure mortality ~48%</strong>. Surgical patients are often intravascularly depleted yet total-body fluid overloaded (inflammation + crystalloid → endotheliopathy, interstitial leak).', ar: '<strong>فرط الترطيب ليس بلا ضرر</strong> (خلافاً للاعتقاد القديم): يُحدِث وذمة رئة وارتفاع ضغط داخل بطني. ووفيات الفشل الرئوي ~20–25%؛ و<strong>وفيات الفشل الكلوي ~48%</strong>. والمرضى الجراحيون غالباً ناقصو الحجم وعائياً مع فرط حمل سوائل كلّي (التهاب + بلّوراني → اعتلال بطانة، تسرّب خلالي).' },
              { en: '<strong>Helpful clues:</strong> BUN/creatinine ratio (&gt;20 prerenal; &lt;10 volume-replete — only valid with normal renal function); urine output (high output → reduce maintenance); anasarca; vitals; CVP and other volume adjuncts. <strong>P/F ratio</strong> (PaO₂/FiO₂; ~500 in a healthy patient) can reflect lung-water status. Interpret <strong>heart rate cautiously</strong> (affected by pain, anxiety, hormones, temperature). A colectomy RCT showed minimizing intraoperative crystalloid → less nausea/vomiting, shorter stay, faster GI recovery.', ar: '<strong>قرائن مفيدة:</strong> نسبة BUN/الكرياتينين (&gt;20 قبل كلوي؛ &lt;10 ممتلئ الحجم — تصحّ فقط مع وظيفة كلوية طبيعية)؛ الصبيب البولي (مرتفع → أنقِص الصيانة)؛ الوذمة المُعمّمة (anasarca)؛ العلامات الحيوية؛ CVP وأدوات الحجم. و<strong>نسبة P/F</strong> (PaO₂/FiO₂؛ ~500 لدى السليم) قد تعكس ماء الرئة. وفسّر <strong>سرعة القلب بحذر</strong> (تتأثر بالألم والقلق والهرمونات والحرارة). وتجربة استئصال قولون عشوائية أظهرت أن تقليل البلّوراني أثناء العمل → غثيان/إقياء أقل، إقامة أقصر، تعافٍ هضمي أسرع.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'warning',
          html: {
            en: 'Replace ongoing losses with the matching fluid. <strong>NG suction / vomiting</strong> loses H⁺, Cl⁻, and K⁺ → <strong>hypochloremic, hypokalemic metabolic alkalosis</strong> (NS is the ideal replacement). Costs of monitoring/replacing electrolytes are real; <strong>balanced fluids reduce the need to replace Ca, K, Mg</strong>, but can be problematic in renal failure (Mg load). For a few liters/day of maintenance in a patient without renal failure, Plasma-Lyte or Normosol may beat LR or saline.',
            ar: 'عوّض الفقد المستمر بالسائل المطابِق. <strong>الشفط الأنفي المعدي / الإقياء</strong> يفقد H⁺ وCl⁻ وK⁺ → <strong>قُلاء استقلابي ناقص الكلور والبوتاسيوم</strong> (السالين هو التعويض المثالي). وتكاليف مراقبة/تعويض الشوارد حقيقية؛ و<strong>السوائل المتوازنة تُقلّل الحاجة لتعويض Ca وK وMg</strong>، لكنها قد تُشكِل مشكلة في القصور الكلوي (حمل Mg). ولأجل بضعة لترات/يوم صيانةً في مريض بلا قصور كلوي، قد يتفوّق Plasma-Lyte أو Normosol على LR أو السالين.'
          }
        },
        {
          type: 'info-box', variant: 'danger', hy: '★ مزالق: الفوروسيميد في قليل البول ناقص الحجم + الإدرار الهرموني',
          html: {
            en: 'A dangerous reflex: giving a <strong>furosemide bolus to a hypovolemic, oliguric patient</strong> does raise urine output — it stops the distal loop of Henle from reabsorbing water — but that extra urine in a true intravascular-volume deficit is <strong>harmful</strong>, not reassuring. Low postoperative urine output usually means reduced renal blood flow from inadequate <em>effective</em> circulating volume; the kidney responds via renin–angiotensin, ADH, atrial natriuretic peptide, and carotid baroreceptors to conserve water. The same hormonal milieu follows trauma/surgery and can produce <strong>low urine output even when intravascular volume is actually adequate</strong> — so do not chase the number with diuretics. For the ICU patient especially, running the <strong>same maintenance rate for days is itself a hazard</strong>; the goal is a moving, individualized <strong>isovolemic</strong> target, because pulmonary failure carries ~20–25% mortality and renal failure ~48%.',
            ar: 'منعكس خطِر: إعطاء <strong>جرعة فوروسيميد لمريض ناقص الحجم قليل البول</strong> يرفع الصبيب البولي فعلاً — إذ يمنع الجزء البعيد من عروة هنله من إعادة امتصاص الماء — لكن هذا البول الإضافي في عجز حجم وعائي حقيقي <strong>ضارّ</strong> لا مُطمئِن. وقلة البول بعد العمل تعني عادةً تناقص الجريان الكلوي من نقص الحجم الدوراني <em>الفعّال</em>؛ فتستجيب الكلية عبر الرينين–أنجيوتنسين وADH والببتيد الأذيني المُدِرّ للصوديوم ومستقبلات الضغط السباتية لحفظ الماء. ونفس البيئة الهرمونية تتلو الرضّ/الجراحة وقد تُنتج <strong>قلة بول حتى مع حجم وعائي كافٍ فعلاً</strong> — فلا تطارد الرقم بالمدرّات. وللمريض في العناية خاصةً، فإن إجراء <strong>المعدّل نفسه للصيانة أياماً متتالية خطرٌ بحدّ ذاته</strong>؛ والهدف غايةٌ <strong>سويّة الحجم</strong> متحرّكة مفردنة، لأن الفشل الرئوي وفياته ~20–25% والفشل الكلوي ~48%.'
          }
        },
        {
          type: 'info-box', variant: 'success', hy: '★ وارد الملح المرجعي',
          html: {
            en: 'Reference numbers for sodium intake (the chapter stresses how inaccurate routine infusions are): the median American male salt intake is estimated at ~<strong>7.8–11.8 g/day</strong> (likely an underestimate, as it excludes salt added at the table), whereas the US Department of Agriculture recommends <strong>&lt; 2.3 g/day</strong>. Surveyed intensivists mostly did not know the recommended daily Na or K intake — underscoring why fixed maintenance formulas misfire.',
            ar: 'أرقام مرجعية لوارد الصوديوم (يُشدّد الفصل على مدى لادقّة التسريبات الروتينية): يُقدَّر وسيط وارد الملح عند الذكر الأمريكي بـ~<strong>7.8–11.8 غ/يوم</strong> (تقدير أدنى من الواقع غالباً، إذ يُهمل الملح المُضاف على المائدة)، بينما توصي وزارة الزراعة الأمريكية بـ<strong>&lt; 2.3 غ/يوم</strong>. ومعظم أطباء العناية المستطلَعين لم يعرفوا الوارد اليومي الموصى به من Na أو K — ما يُبرز لماذا تُخطئ صيغ الصيانة الثابتة.'
          }
        }
      ]
    },

    /* ===================== 6) الكظر وADH وDI/SIADH ===================== */
    {
      id: 'hormones',
      title: { en: 'Adrenal Gland, ADH & DI / SIADH', ar: 'الغدة الكظرية وADH وDI / SIADH' },
      intro: {
        en: 'Source: Sabiston 22e, Ch.33 — Adrenal Gland (catecholamines, cortisol, aldosterone/RAAS), Antidiuretic Hormone and Water.',
        ar: 'المصدر: Sabiston ط22، فصل 33 — الغدة الكظرية (كاتيكولامينات، كورتيزول، ألدوستيرون/RAAS)، الهرمون المضاد للإدرار والماء.'
      },
      blocks: [
        {
          type: 'card', hy: '★ الكظر والـRAAS',
          title: { en: 'Adrenal & renin–angiotensin–aldosterone', ar: 'الكظر ومحور الرينين–أنجيوتنسين–ألدوستيرون' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'The <strong>adrenal medulla</strong> secretes catecholamines (epinephrine, norepinephrine, dopamine — from phenylalanine/tyrosine, named for the catechol group) that defend intravascular volume during shock.', ar: '<strong>لُبّ الكظر</strong> يُفرز الكاتيكولامينات (إبينفرين، نورإبينفرين، دوبامين — من الفينيل ألانين/التيروزين، وسُمّيت لمجموعة الكاتيكول) التي تدافع عن الحجم الوعائي أثناء الصدمة.' },
              { en: '<strong>Cortisol</strong> (adrenal cortex) is central to fluid equilibrium. <strong>Aldosterone</strong> (zona glomerulosa) is released in response to <strong>angiotensin II and hyperkalemia</strong>; as a mineralocorticoid it makes the kidney <strong>retain Na⁺ and excrete K⁺</strong>.', ar: '<strong>الكورتيزول</strong> (قشر الكظر) محوري لتوازن السوائل. و<strong>الألدوستيرون</strong> (المنطقة الكُبيبية) يتحرّر استجابةً لـ<strong>الأنجيوتنسين II وفرط البوتاسيوم</strong>؛ وكقشراني معدني يجعل الكلية <strong>تحبس Na⁺ وتطرح K⁺</strong>.' },
              { en: 'The <strong>RAAS cascade:</strong> the juxtaglomerular apparatus makes <strong>renin</strong> → angiotensin I → converted by <strong>ACE on pulmonary-artery endothelium</strong> → angiotensin II. Further tuned by carotid baroreceptors and atrial natriuretic peptide. The hypothalamic–pituitary axis releases ACTH (driven by intravascular pressure/volume and Na⁺).', ar: '<strong>سلسلة RAAS:</strong> الجهاز المُجاور للكُبيبة يصنع <strong>الرينين</strong> → أنجيوتنسين I → يُحوَّل بـ<strong>ACE على بطانة الشريان الرئوي</strong> → أنجيوتنسين II. ويُعدَّل أكثر بمستقبلات الضغط السباتية والببتيد الأذيني المُدِرّ للصوديوم. ومحور الوطاء–النخامى يُحرّر ACTH (يقوده الضغط/الحجم الوعائي وNa⁺).' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'danger', hy: '★ القصور الكظري',
          html: {
            en: '<strong>Adrenal insufficiency</strong> (autoimmune destruction, adrenalitis) classically shows <strong>hyperkalemia, acidemia, hyponatremia, and ↑creatinine</strong> (aldosterone deficiency); secondary end-organ failure shows disproportionately ↑ACTH vs cortisol. Surgical stress (hemorrhage, infection, fear, hypothermia) can unmask it — sometimes diagnosed only after <strong>intractable hypotension unresponsive to catecholamines</strong>. Empiric treatment: IV <strong>hydrocortisone, methylprednisolone, or dexamethasone</strong> (use dexamethasone if drawing simultaneous labs — it does not interfere with the cosyntropin test). Relative anti-inflammatory potency: hydrocortisone 1, methylprednisolone 5, dexamethasone 25. Primary adrenal failure also needs mineralocorticoid: <strong>fludrocortisone 50–200 mg/day</strong>.',
            ar: '<strong>القصور الكظري</strong> (تخريب مناعي ذاتي، التهاب كظر) يُظهر كلاسيكياً <strong>فرط بوتاسيوم، حُماض، نقص صوديوم، و↑كرياتينين</strong> (عوز ألدوستيرون)؛ والقصور الثانوي بفشل العضو المستهدف يُظهر ↑ACTH بشكل غير متناسب مقابل الكورتيزول. وكَرْب الجراحة (نزف، إنتان، خوف، انخفاض حرارة) قد يكشفه — ويُشخَّص أحياناً فقط بعد <strong>هبوط ضغط عنيد لا يستجيب للكاتيكولامينات</strong>. والعلاج التجريبي: <strong>هيدروكورتيزون أو ميثيل بريدنيزولون أو ديكساميثازون</strong> وريدياً (استخدم الديكساميثازون عند سحب تحاليل متزامنة — فهو لا يتداخل مع اختبار الكوزينتروبين). والفاعلية المضادة للالتهاب النسبية: هيدروكورتيزون 1، ميثيل بريدنيزولون 5، ديكساميثازون 25. والقصور الكظري الأولي يحتاج قشرانياً معدنياً أيضاً: <strong>فلودروكورتيزون 50–200 ملغ/يوم</strong>.'
          }
        },
        {
          type: 'info-box', variant: 'warning', hy: '★ الرض الدماغي يربك المحور الهرموني',
          html: {
            en: 'The regulatory system is fragile in <strong>traumatic brain injury (TBI)</strong>: mechanical trauma or raised ICP can directly disturb the <strong>hypothalamic–pituitary interface</strong>, making fluid control erratic. A herniating patient classically swings from a <strong>bradycardic, hypertensive state to a profoundly tachycardic, hypotensive one</strong>, with rapidly shifting urine output and onset of <strong>DI or SIADH</strong>. The body seems to defend the brain against edema "at all costs," often producing high-volume urine that demands <strong>vasopressin infusion</strong>. When the regulatory axis is failing or the adrenals are exhausted, <strong>high-dose pressors</strong> are needed — yet drip-form <strong>cortisol plus thyroid hormone</strong> has been shown to blunt this instability and cut the need for fluids and pressors. Expect minute-to-minute change.',
            ar: 'النظام المنظِّم هشّ في <strong>الرض الدماغي (TBI)</strong>: فالرضّ الميكانيكي أو ارتفاع ICP قد يُخلّ مباشرةً بـ<strong>واجهة الوطاء–النخامى</strong>، فيصبح ضبط السوائل متقلّباً. والمريض المنفتق ينتقل كلاسيكياً من حالة <strong>بطء قلب وارتفاع ضغط إلى حالة تسرّع قلب شديد وهبوط ضغط</strong>، مع صبيب بولي سريع التبدّل وبدء <strong>DI أو SIADH</strong>. ويبدو أن الجسم يدافع عن الدماغ ضدّ الوذمة «بأيّ ثمن»، فيُنتج غالباً بولاً غزيراً يستلزم <strong>تسريب فازوبريسين</strong>. وحين يفشل المحور المنظِّم أو تُستنزَف الكظر، تلزم <strong>مقوّيات وعائية بجرعات عالية</strong> — إلا أن <strong>الكورتيزول مع هرمون الدرق</strong> بشكل تسريب أظهر تخفيف هذا اللااستقرار وتقليل الحاجة للسوائل والمقوّيات. وتوقّع تبدّلاً من دقيقة لأخرى.'
          }
        },
        {
          type: 'card', highlight: true, hy: '★★ ADH وDI مقابل SIADH',
          title: { en: 'ADH, diabetes insipidus & SIADH', ar: 'ADH والبيلة التفهة مقابل SIADH' },
          blocks: [
            { type: 'paragraph', html: {
              en: `<strong>ADH</strong> (made in the hypothalamus, stored/released by the pituitary) makes the kidney <strong>reabsorb water</strong> → ↓urine output. Because serum osmolality tracks sodium, <strong>excess ADH → water retention → dilution → low Na⁺ and low serum osmolality</strong> (normal ≈285 mmol/kg). Deficient ADH (e.g., TBI) → pathologic polyuria, dilute urine, and rising Na⁺ (dehydration).`,
              ar: `<strong>ADH</strong> (يُصنَع في الوطاء، ويُخزَّن/يُحرَّر بالنخامى) يجعل الكلية <strong>تعيد امتصاص الماء</strong> → ↓الصبيب البولي. ولأن أسمولالية المصل تتبع الصوديوم، فإن <strong>فرط ADH → احتباس ماء → تمديد → Na⁺ منخفض وأسمولالية مصل منخفضة</strong> (الطبيعي ≈285 ملمول/كغ). وعوز ADH (مثل الرض الدماغي) → بوال مرضي، بول مُمدّد، وارتفاع Na⁺ (تجفاف).`
            }},
            { type: 'compare-grid', cards: [
              { variant: 'chronic', title: { en: 'SIADH (too much ADH)', ar: 'SIADH (ADH زائد)' },
                blocks: [{ type: 'paragraph', html: {
                  en: 'Overhydration despite the kidney being told to retain water → <strong>urine osmolality high (&gt;300 mmol/kg)</strong> while serum osmolality is low (often &lt;270). Diagnose <strong>only in a euvolemic patient</strong> (urine osmolarity usually &gt;150 mmol/kg, urine Na &gt;20 mmol/L). Causes: postoperative/trauma transient ADH, ADH-secreting tumors (carcinoid, small-cell lung cancer), up to 35% of hospitalized AIDS patients. <strong>Treat with water restriction.</strong> Differentiate from adrenal insufficiency (which has hyperkalemia).',
                  ar: 'فرط ترطيب رغم أمر الكلية باحتباس الماء → <strong>أسمولالية بول مرتفعة (&gt;300 ملمول/كغ)</strong> بينما أسمولالية المصل منخفضة (غالباً &lt;270). يُشخَّص <strong>فقط في مريض سويّ الحجم</strong> (أسمولارية البول عادةً &gt;150، صوديوم البول &gt;20). الأسباب: ADH عابر بعد الجراحة/الرض، أورام مُفرِزة لـADH (سرطاوي، سرطان رئة صغير الخلايا)، حتى 35% من مرضى الإيدز المنوّمين. <strong>العلاج تقييد الماء.</strong> وميّزه عن القصور الكظري (الذي فيه فرط بوتاسيوم).'
                } }] },
              { variant: 'acute', title: { en: 'Diabetes insipidus (too little ADH)', ar: 'البيلة التفهة (ADH ناقص)' },
                blocks: [{ type: 'paragraph', html: {
                  en: 'ADH not made/released (central) or kidney unresponsive (nephrogenic) → dilute urine at hundreds of mL/h, <strong>urine osmolality as low as 100 mmol/kg</strong>, rising serum Na⁺. In TBI, DI signals severe injury / poor prognosis. <strong>Treat central DI with desmopressin (DDAVP)</strong> — an ADH analogue (half-life several hours) that moves water out of the collecting duct WITHOUT vasoconstriction. Intranasal dose 10 mg once–twice daily; IV preferred in the ICU.',
                  ar: 'ADH لا يُصنَع/يُحرَّر (مركزي) أو الكلية لا تستجيب (كلوي المنشأ) → بول مُمدّد بمئات المل/سا، <strong>أسمولالية بول منخفضة حتى 100 ملمول/كغ</strong>، وارتفاع Na⁺ المصل. وفي الرض الدماغي تُنذِر DI بأذية شديدة/إنذار سيّئ. <strong>عالِج DI المركزي بالدِّيزموبرِسين (DDAVP)</strong> — نظير ADH (عمر نصف عدة ساعات) يُخرِج الماء من القناة الجامعة <strong>دون تضيّق وعائي</strong>. الجرعة الأنفية 10 ملغ مرة–مرتين يومياً؛ والوريدي مُفضّل في العناية.'
                } }] }
            ]}
          ]
        }
      ]
    },

    /* ===================== 7) الصوديوم ===================== */
    {
      id: 'sodium',
      title: { en: 'Sodium — Hypo- & Hypernatremia', ar: 'الصوديوم — نقص وفرط الصوديوم' },
      intro: {
        en: 'Source: Sabiston 22e, Ch.33 — Sodium (normal 135–145; equations Box 33.4; correction rates & osmotic demyelination).',
        ar: 'المصدر: Sabiston ط22، فصل 33 — الصوديوم (الطبيعي 135–145؛ الصيغ Box 33.4؛ سرعات التصحيح وفك الميالين الأسموزي).'
      },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Sodium (<strong>normal 135–145 mEq/L</strong>) is vital for homeostasis and the action potential and is the dominant controller of water movement in/out of the vasculature. Hypo- and hypernatremia are common in surgery and heavily controlled by ADH. <strong>No sign or symptom alone is specific</strong> — a blood test is always required. Mild forms are generally not a problem; in general <strong>hyponatremia is more concerning than hypernatremia</strong>.`,
            ar: `الصوديوم (<strong>الطبيعي 135–145 مكافئ/ل</strong>) حيوي للاستتباب وكمون الفعل وهو المتحكّم المهيمن بحركة الماء داخل/خارج الأوعية. ونقص وفرط الصوديوم شائعان في الجراحة ويتحكّم بهما ADH بقوة. و<strong>لا علامة أو عرض منفرد نوعي</strong> — يلزم دائماً تحليل دم. والأشكال الخفيفة عموماً ليست مشكلة؛ و<strong>نقص الصوديوم أكثر إقلاقاً من فرطه</strong> عموماً.`
          }
        },
        {
          type: 'table', hy: '★★ صيغ الصوديوم (Box 33.4)',
          caption: { en: 'Clinical sodium equations', ar: 'صيغ الصوديوم السريرية' },
          headers: [ { en: 'Quantity', ar: 'الكمية' }, { en: 'Formula', ar: 'الصيغة' } ],
          rows: [
            [ { en: 'Sodium deficit', ar: 'عجز الصوديوم' }, { en: '([Na]goal − [Na]plasma) × TBW; TBW = weight × 60%', ar: '([Na]الهدف − [Na]البلازما) × TBW؛ TBW = الوزن × 60%' } ],
            [ { en: 'Free-water deficit', ar: 'عجز الماء الحر' }, { en: '(([Na]/140) − 1) × TBW', ar: '(([Na]/140) − 1) × TBW' } ],
            [ { en: 'Corrected Na (for glucose)', ar: 'الصوديوم المُصحَّح (للغلوكوز)' }, { en: '[Na] + 0.016 × (Glucose − 100)  (≈ +1.6 mEq/L per 100 mg/dL glucose &gt;100)', ar: '[Na] + 0.016 × (الغلوكوز − 100)  (≈ +1.6 مكافئ/ل لكل 100 ملغ/دل غلوكوز &gt;100)' } ],
            [ { en: 'Serum osmolality', ar: 'أسمولالية المصل' }, { en: '2 × [Na] + BUN/2.8 + Glucose/18', ar: '2 × [Na] + BUN/2.8 + الغلوكوز/18' } ],
            [ { en: 'FeNa', ar: 'الإطراح الجزئي للصوديوم' }, { en: '(Na_urine × Cr_plasma) / (Na_plasma × Cr_urine); &lt;1% prerenal, &gt;2% intrinsic renal', ar: '(Na_بول × Cr_بلازما) / (Na_بلازما × Cr_بول)؛ &lt;1% قبل كلوي، &gt;2% كلوي ذاتي' } ]
          ]
        },
        {
          type: 'card', hy: '★★ نقص الصوديوم',
          title: { en: 'Hyponatremia', ar: 'نقص صوديوم الدم' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Severity:</strong> mild 130–138, moderate 120–130, severe &lt;120 mEq/L. Mild/moderate are common but rarely symptomatic; severe → headache, lethargy, coma, seizures (cells swell as homeostatic osmolality fails). <strong>Acute hyponatremia is usually symptomatic; chronic severe hyponatremia is often asymptomatic.</strong>', ar: '<strong>الشدّة:</strong> خفيف 130–138، متوسّط 120–130، شديد &lt;120 مكافئ/ل. والخفيف/المتوسّط شائعان لكن نادراً ما يكونان عرضيين؛ والشديد → صداع، خمول، سُبات، اختلاجات (تنتفخ الخلايا مع فشل الأسمولالية الاستتبابية). و<strong>الحاد عرضي عادةً؛ والمزمن الشديد لاعرضي غالباً.</strong>' },
              { en: '<strong>Most common cause = iatrogenic</strong> (excess IV free water — e.g., D5W in a depleted/bleeding/vomiting patient). Classify by <strong>volume status</strong> and by renal vs extrarenal. Usually hypotonic; occasionally hypertonic (high glucose/mannitol).', ar: '<strong>أشيع سبب = علاجي المنشأ</strong> (ماء حر وريدي زائد — مثل D5W في مريض ناقص/نازف/مُقيِّئ). صنّفه بـ<strong>الحالة الحجمية</strong> وبكلوي مقابل خارج كلوي. وعادةً ناقص التوتر؛ وأحياناً مفرط التوتر (غلوكوز/مانيتول عالٍ).' },
              { en: '<strong>Translational (pseudo-) hyponatremia of hyperglycemia:</strong> high ECF glucose pulls water out of cells, diluting Na⁺ — measured Na falls <strong>1.6 mEq/L per 100 mg/dL glucose above 100</strong>; no net body-water change, so treat only the glucose. <strong>SIADH</strong> is a frequent ICU cause (diagnose only if euvolemic; urine osm &gt;150, urine Na &gt;20, serum osm &lt;270) → fluid restriction.', ar: '<strong>نقص الصوديوم الانتقالي (الكاذب) لفرط السكر:</strong> الغلوكوز العالي خارج الخلية يسحب الماء من الخلايا فيُمدّد Na⁺ — وينخفض Na المقيس <strong>1.6 مكافئ/ل لكل 100 ملغ/دل غلوكوز فوق 100</strong>؛ بلا تغيّر صافٍ في ماء الجسم، فعالِج السكّر فقط. و<strong>SIADH</strong> سبب عناية شائع (يُشخَّص فقط إن كان سويّ الحجم؛ أسمولالية بول &gt;150، صوديوم بول &gt;20، أسمولالية مصل &lt;270) → تقييد الماء.' },
              { en: '<strong>Other causes:</strong> renal (renal failure, ADH problems, diuretics) and extrarenal (wounds, burns, sweating, CHF, cirrhosis, hypothyroidism, GI losses, cerebral salt-wasting). <strong>Cerebral salt-wasting</strong> (brain injury, ↑natriuretic peptides) causes high urine output (4–6 L/day) with sodium loss → replace the lost sodium. Hypoosmotic irrigation in TURP/endometrial resection → acute water intoxication.', ar: '<strong>أسباب أخرى:</strong> كلوية (فشل كلوي، مشاكل ADH، مدرّات) وخارج كلوية (جروح، حروق، تعرّق، قصور قلب، تشمّع، قصور درق، فقد هضمي، إهدار الصوديوم الدماغي). و<strong>إهدار الصوديوم الدماغي</strong> (أذية دماغية، ↑ببتيدات مُدِرّة للصوديوم) يُحدِث بولاً غزيراً (4–6 ل/يوم) مع فقد صوديوم → عوّض الصوديوم المفقود. والغسل ناقص الأسمولالية في استئصال البروستات/بطانة الرحم → تسمّم مائي حاد.' },
              { en: '<strong>Renal diseases that cripple sodium retention</strong> (the kidney cannot conserve Na⁺, so salt is lost in the urine and water dilutes the plasma): <strong>medullary cystic disease, polycystic kidney disease, analgesic nephropathy, chronic pyelonephritis</strong>, and the <strong>obstructive uropathy that follows relief of an obstruction</strong> (post-obstructive natriuresis after decompression). Recognizing this group matters because the fix is to <em>replace</em> the urinary sodium, not to water-restrict.', ar: '<strong>أمراض كلوية تُعطّل حبس الصوديوم</strong> (تعجز الكلية عن صون Na⁺، فيُفقَد الملح في البول ويُمدّد الماء البلازما): <strong>الداء الكيسي اللبّي (medullary cystic disease)، الداء الكلوي عديد الكيسات (polycystic kidney disease)، اعتلال الكلية بالمسكّنات (analgesic nephropathy)، التهاب الحويضة والكلية المزمن (chronic pyelonephritis)</strong>، و<strong>اعتلال الإحليل الانسدادي بعد رفع الانسداد</strong> (إدرار صوديومي بعد إزالة الضغط الانسدادي). والتعرّف على هذه المجموعة مهمّ لأن العلاج هو <em>تعويض</em> صوديوم البول لا تقييد الماء.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ فرط الصوديوم',
          title: { en: 'Hypernatremia', ar: 'فرط صوديوم الدم' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Definition &gt;145</strong>; moderate 146–159 (fairly tolerated), severe &gt;160 (detrimental). Symptoms: muscle weakness, restlessness, lethargy, insomnia, and in severe cases central pontine myelinolysis or coma. Cellular dehydration is the concern (cerebral cell shrinkage) — though HTS experience shows acutely high Na⁺ is relatively safe.', ar: '<strong>التعريف &gt;145</strong>؛ متوسّط 146–159 (مُحتمَل نسبياً)، شديد &gt;160 (ضار). الأعراض: ضعف عضلي، تململ، خمول، أرق، وفي الحالات الشديدة انحلال ميالين الجسر المركزي أو سُبات. والتجفاف الخلوي هو الشاغل (تقلّص خلايا الدماغ) — وإن أظهرت خبرة HTS أن Na⁺ المرتفع حاداً آمن نسبياً.' },
              { en: '<strong>Classify by volume:</strong> hypovolemic (dehydration; vomiting/NG/diarrhea — extrarenal water loss), euvolemic (DI — nephrogenic or neurogenic), hypervolemic (iatrogenic hypertonic resuscitation; mineralocorticoid excess in Conn/Cushing). Renal causes: diuretics, polyuric ATN, post-obstructive diuresis. <strong>Nephrogenic DI</strong> = tubules unresponsive to ADH; if an ADH infusion does NOT raise urine osmolality → nephrogenic DI.', ar: '<strong>صنّفه بالحجم:</strong> ناقص الحجم (تجفاف؛ إقياء/أنفي معدي/إسهال — فقد ماء خارج كلوي)، سويّ الحجم (DI — كلوي المنشأ أو عصبي المنشأ)، فرط الحجم (إنعاش مفرط التوتر علاجي المنشأ؛ فرط قشراني معدني في Conn/Cushing). والأسباب الكلوية: مدرّات، نخر أنبوبي حاد بطور البوال، إدرار بعد الانسداد. و<strong>DI الكلوي المنشأ</strong> = أنابيب لا تستجيب لـADH؛ وإذا لم يرفع تسريب ADH أسمولالية البول → DI كلوي المنشأ.' },
              { en: '<strong>Drugs causing DI:</strong> lithium, glyburide, demeclocycline, amphotericin B. Lithium-induced nephrogenic DI → treat with <strong>amiloride 5–10 mg/day</strong>. Hypercalcemia and severe hypokalemia also impair tubular Na⁺ handling.', ar: '<strong>أدوية تُحدِث DI:</strong> ليثيوم، غليبوريد، ديميكلوسيكلين، أمفوتيريسين B. وDI الكلوي المنشأ بالليثيوم → عالِج بـ<strong>أميلوريد 5–10 ملغ/يوم</strong>. وفرط الكالسيوم ونقص البوتاسيوم الشديد يُضعفان أيضاً تدبير Na⁺ الأنبوبي.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'danger', hy: '★★ سرعة التصحيح — قاعدة حرجة',
          html: {
            en: '<strong>Correct sodium slowly in either direction.</strong> The chapter\'s ceiling: <strong>do not change Na⁺ by more than 8 mEq/day.</strong> For hypernatremia: acute ≤ <strong>1–2 mEq/h</strong>, chronic ≤ <strong>0.5 mEq/h</strong> — over-rapid lowering causes <strong>cerebral edema</strong>. For chronic hyponatremia, over-rapid raising causes <strong>osmotic demyelination (central pontine myelinolysis)</strong>. By volume: hypovolemic hypernatremia → isotonic fluid; non-hypovolemic → free-water replacement with hypotonic fluid; hypervolemic → cautious diuretics. Severe symptomatic hyponatremia (esp. with brain injury) → cautious hypertonic saline.',
            ar: '<strong>صحّح الصوديوم ببطء في الاتجاهين.</strong> وسقف الفصل: <strong>لا تُغيّر Na⁺ أكثر من 8 مكافئ/يوم.</strong> ولفرط الصوديوم: الحاد ≤ <strong>1–2 مكافئ/سا</strong>، المزمن ≤ <strong>0.5 مكافئ/سا</strong> — والخفض السريع جداً يُحدِث <strong>وذمة دماغية</strong>. ولنقص الصوديوم المزمن، الرفع السريع جداً يُحدِث <strong>فك الميالين الأسموزي (انحلال ميالين الجسر المركزي)</strong>. وحسب الحجم: فرط صوديوم ناقص الحجم → سائل متساوي التوتر؛ غير ناقص الحجم → تعويض ماء حر بسائل ناقص التوتر؛ فرط الحجم → مدرّات بحذر. ونقص الصوديوم العرضي الشديد (خاصةً مع أذية دماغية) → سالين مفرط التوتر بحذر.'
          }
        }
      ]
    },

    /* ===================== 8) البوتاسيوم ===================== */
    {
      id: 'potassium',
      title: { en: 'Potassium — Hypo- & Hyperkalemia', ar: 'البوتاسيوم — نقص وفرط البوتاسيوم' },
      intro: {
        en: 'Source: Sabiston 22e, Ch.33 — Potassium (normal ~4.5; ECG changes; replacement; Box 33.5 hyperkalemia algorithm).',
        ar: 'المصدر: Sabiston ط22، فصل 33 — البوتاسيوم (الطبيعي ~4.5؛ تغيّرات ECG؛ التعويض؛ خوارزمية فرط البوتاسيوم Box 33.5).'
      },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Potassium is the main intracellular ion (sodium is extracellular); <strong>normal serum ≈ 4.5 mmol/L</strong>. Small serum changes mirror large intracellular shifts and can cause major morbidity/mortality. Daily intake 50–100 mmol; renal excretion ranges widely (20–400 mmol) and is governed chiefly by the <strong>renin–angiotensin–aldosterone axis</strong> (more aldosterone → more K⁺ excretion). Transport of K⁺ is passive while Na⁺ transport needs ATP (Na⁺/K⁺-ATPase) — so in shock, when ATP falls, the pump fails and gradients collapse.`,
            ar: `البوتاسيوم هو الشاردة الرئيسية داخل الخلية (الصوديوم خارجها)؛ و<strong>الطبيعي في المصل ≈ 4.5 ملمول/ل</strong>. وتغيّرات المصل الصغيرة تعكس انتقالات داخل خلوية كبيرة وقد تُحدِث مراضة/وفيات جسيمة. والوارد اليومي 50–100 ملمول؛ والإطراح الكلوي واسع المدى (20–400 ملمول) ويحكمه أساساً <strong>محور الرينين–أنجيوتنسين–ألدوستيرون</strong> (ألدوستيرون أكثر → إطراح K⁺ أكثر). ونقل K⁺ منفعل بينما نقل Na⁺ يحتاج ATP (مضخة Na⁺/K⁺-ATPase) — لذا في الصدمة، حين يهبط ATP، تفشل المضخة وتنهار المدروجات.`
          }
        },
        {
          type: 'card', hy: '★ نقص البوتاسيوم',
          title: { en: 'Hypokalemia (K⁺ < 3.5)', ar: 'نقص بوتاسيوم الدم (K⁺ < 3.5)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Mechanism/symptoms:</strong> hyperpolarizes the resting potential → impaired neuromuscular function → fatigue, weakness, ileus, atrial arrhythmia, acute renal insufficiency. <strong>K⁺ &lt;2.5 → rhabdomyolysis; K⁺ &lt;2 → flaccid paralysis with respiratory compromise.</strong>', ar: '<strong>الآلية/الأعراض:</strong> يُفرِط استقطاب كمون الراحة → خلل عصبي عضلي → تعب، ضعف، عِلّوص، لانظمية أذينية، قصور كلوي حاد. و<strong>K⁺ &lt;2.5 → انحلال ربيدات؛ K⁺ &lt;2 → شلل رخو مع قصور تنفّسي.</strong>' },
              { en: '<strong>ECG:</strong> depressed (flattened) T waves and <strong>U waves</strong>; arrhythmias — atrial tachycardia ± block, AV dissociation, VT, VF. Risk is higher on <strong>digoxin</strong>, even when K⁺ is low-normal.', ar: '<strong>ECG:</strong> موجات T مُسطّحة (منخفضة) و<strong>موجات U</strong>؛ ولانظميات — تسرّع أذيني ± حصار، انفصال أذيني بطيني، تسرّع بطيني، رجفان بطيني. والخطر أعلى مع <strong>الديجوكسين</strong>، حتى عند K⁺ بالحدّ الأدنى الطبيعي.' },
              { en: '<strong>Causes:</strong> renal losses, extrarenal (vomiting, gastric tubes, diarrhea, high-output enteric/pancreatic fistulas), intracellular shift (alkalosis, catecholamines, insulin), hyperthyroidism, diuretics (sustained negative balance), primary hyperaldosteronism / renin-secreting tumors. Frequently coexists with <strong>hypomagnesemia and acidemia</strong>.', ar: '<strong>الأسباب:</strong> فقد كلوي، خارج كلوي (إقياء، أنابيب معدية، إسهال، نواسير معوية/بنكرياسية عالية الصبيب)، انتقال داخل خلوي (قُلاء، كاتيكولامينات، إنسولين)، فرط درق، مدرّات (توازن سلبي مستمر)، فرط ألدوستيرون أولي / أورام مُفرِزة للرينين. ويتواجد كثيراً مع <strong>نقص المغنيزيوم والحُماض</strong>.' },
              { en: '<strong>Replacement:</strong> oral 40–100 mEq/day (2–4 doses); IV 10–20 mEq/h — <strong>&gt;10 mEq/h requires cardiac monitoring</strong>; emergencies up to <strong>40 mEq/h via central vein</strong> (high K⁺ irritates peripheral veins). Give as the <strong>chloride salt</strong> (hypokalemia usually has ECF contraction where Cl⁻ predominates). Reduce rate AND dose in renal dysfunction. Replenishing total-body K⁺ can take days. Target K⁺ &gt;4.0 in cardiac disease / post-cardiac surgery. (Each 10 mEq IV K⁺ carries ~100 mL diluent — so when repleting during deliberate forced diuresis for hypervolemia, prefer the <strong>oral route</strong> to avoid working against the volume goal; potassium-phosphate salts are an option when intracellular expansion is expected, since dietary K⁺ is bound to phosphate.)', ar: '<strong>التعويض:</strong> فموي 40–100 مكافئ/يوم (2–4 جرعات)؛ وريدي 10–20 مكافئ/سا — <strong>&gt;10 مكافئ/سا يستلزم مراقبة قلبية</strong>؛ والطوارئ حتى <strong>40 مكافئ/سا عبر وريد مركزي</strong> (K⁺ العالي يُهيّج الأوردة المحيطية). أعطِه كـ<strong>ملح الكلوريد</strong> (نقص البوتاسيوم عادةً مع تقلّص ECF حيث يسود Cl⁻). وأنقِص المعدّل والجرعة في الخلل الكلوي. وقد يستغرق ملء K⁺ الكلّي أياماً. والهدف K⁺ &gt;4.0 في الداء القلبي / بعد جراحة القلب. (كل 10 مكافئ K⁺ وريدي يحمل ~100 مل مُمدِّداً — لذا عند التعويض أثناء إدرار قسري متعمَّد لفرط الحجم، يُفضّل <strong>الطريق الفموي</strong> تجنّباً لمعاكسة هدف الحجم؛ وأملاح فوسفات البوتاسيوم خيار حين يُتوقَّع تمدّد داخل خلوي، لأن K⁺ الغذائي مرتبط بالفوسفات.)' },
              { en: '<strong>Two musts:</strong> (1) correct <strong>magnesium</strong> first — hypomagnesemia causes refractory potassium wasting (Mg is a cofactor for K⁺ uptake). (2) In acidemia, replace <strong>potassium BEFORE giving bicarbonate</strong>. In DKA, K⁺ may start normal then plummet as insulin shifts it in — add K⁺ once renal function is confirmed adequate.', ar: '<strong>واجبان:</strong> (1) صحّح <strong>المغنيزيوم</strong> أولاً — فنقص المغنيزيوم يُحدِث إهدار بوتاسيوم عصيّاً (Mg عامل مرافق لاقتناص K⁺). (2) في الحُماض، عوّض <strong>البوتاسيوم قبل إعطاء البيكربونات</strong>. وفي الحُماض الكيتوني السكري قد يبدأ K⁺ طبيعياً ثم يهوي مع إدخال الإنسولين له — أضِف K⁺ بعد التأكّد من كفاية الوظيفة الكلوية.' },
              { en: '<strong>Sparing the loss (not just replacing it):</strong> in a patient who keeps wasting K⁺ on a kaliuretic diuretic, adding a <strong>potassium-sparing agent — triamterene or spironolactone (an aldosterone blocker)</strong> — curbs the renal K⁺ loss at its source, reducing how much supplemental potassium is needed. (The same two drugs appear under hyperkalemia as <em>causes</em> when overused or combined with renal impairment — here their aldosterone-opposing action is the therapeutic goal.)', ar: '<strong>تقليل الفقد لا مجرّد تعويضه:</strong> في مريض يستمرّ بإهدار K⁺ على مدرّ مُطرِح للبوتاسيوم، فإن إضافة <strong>عامل مُوفِّر للبوتاسيوم — triamterene أو spironolactone (حاصر للألدوستيرون)</strong> — تكبح الفقد الكلوي لـK⁺ من منبعه، فتُقلّل كمّ البوتاسيوم التعويضي اللازم. (ويردُ الدواءان نفساهما تحت فرط البوتاسيوم بوصفهما <em>سبباً</em> عند الإفراط بهما أو مشاركتهما لخلل كلوي — وهنا فعلهما المُعاكِس للألدوستيرون هو الهدف العلاجي.)' }
            ]}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ فرط البوتاسيوم — إسعافي',
          title: { en: 'Hyperkalemia (K⁺ > 5.0)', ar: 'فرط بوتاسيوم الدم (K⁺ > 5.0)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>K⁺ &gt;5.0</strong>; above <strong>6</strong> the resting membrane potential is perturbed and depolarization/repolarization are impaired. The lethal problem is <strong>cardiac arrhythmia</strong>. ECG: <strong>peaked T waves</strong> (tall, narrow, symmetric — vs the broad, asymmetric T of MI); at <strong>6–7 mmol/L</strong>, T waves taller than R waves; then loss of P wave + broad slurred QRS → pending arrest.', ar: '<strong>K⁺ &gt;5.0</strong>؛ وفوق <strong>6</strong> يضطرب كمون الغشاء عند الراحة ويختلّ الاستقطاب/إعادة الاستقطاب. والمشكلة المميتة <strong>لانظمية قلبية</strong>. وECG: <strong>موجات T مدبّبة</strong> (طويلة، ضيّقة، متناظرة — مقابل T العريضة اللامتناظرة في الاحتشاء)؛ وعند <strong>6–7 ملمول/ل</strong>، T أطول من R؛ ثم فقد موجة P + QRS عريض متلعثم → توقّف وشيك.' },
              { en: '<strong>Causes:</strong> most common = <strong>renal failure</strong>; also cellular injury (sepsis, ischemia–reperfusion, rhabdomyolysis, hemolysis), drugs (triamterene, spironolactone, β-blockers, cyclosporine, tacrolimus — usually contributors), and <strong>succinylcholine</strong> (in burns, denervation, disuse atrophy, rhabdo → can trigger arrest). At least <strong>20% of normal renal function</strong> is needed to respond to aldosterone. Beware <strong>spurious hyperkalemia</strong> from sample hemolysis — redraw before drastic treatment. Before reperfusing ischemic tissue (4–6 h ischemia), give bicarbonate.', ar: '<strong>الأسباب:</strong> أشيعها = <strong>الفشل الكلوي</strong>؛ وأيضاً أذية خلوية (إنتان، إقفار–إرواء، انحلال ربيدات، انحلال دم)، أدوية (تريامتيرين، سبيرونولاكتون، حاصرات بيتا، سيكلوسبورين، تاكروليموس — غالباً مساهِمة)، و<strong>السكسينيل كولين</strong> (في الحروق، إزالة التعصيب، ضمور عدم الاستعمال، انحلال الربيدات → قد يُطلِق توقّفاً). ويلزم <strong>20% على الأقل من الوظيفة الكلوية</strong> للاستجابة للألدوستيرون. واحذر <strong>فرط البوتاسيوم الكاذب</strong> من انحلال العيّنة — أعِد السحب قبل علاج جذري. وقبل إرواء نسيج مُقفَر (إقفار 4–6 سا)، أعطِ بيكربونات.' }
            ]},
            { type: 'ordered-list', hy: '★★ التدبير المتدرّج (Box 33.5)', items: [
              { en: '<strong>Stop all potassium.</strong> Then if ECG shows pending arrest (loss of P, broad QRS): <strong>IV calcium first</strong> — 10 mL of 10% CaCl₂ over 10 min, OR 10 mL of 10% calcium gluconate over 3–5 min. Calcium <strong>antagonizes the membrane depolarization</strong> and does NOT lower K⁺ — it buys time.', ar: '<strong>أوقف كل البوتاسيوم.</strong> ثم إن أظهر ECG توقّفاً وشيكاً (فقد P، QRS عريض): <strong>كالسيوم وريدي أولاً</strong> — 10 مل CaCl₂ 10% خلال 10 د، أو 10 مل غلوكونات كالسيوم 10% خلال 3–5 د. والكالسيوم <strong>يُضادّ إزالة استقطاب الغشاء</strong> ولا يخفض K⁺ — يكسب وقتاً.' },
              { en: '<strong>Shift K⁺ into cells:</strong> sodium bicarbonate 50–100 mEq over 10–20 min (benefit ∝ pre-therapy acidemia; protons shift out, K⁺ shifts in); AND glucose + insulin — <strong>50 mL D50W + 10 units regular insulin</strong> (↑Na⁺/K⁺-ATPase activity; monitor glucose). (β2-agonists also shift K⁺ intracellularly.)', ar: '<strong>أدخِل K⁺ إلى الخلايا:</strong> بيكربونات الصوديوم 50–100 مكافئ خلال 10–20 د (الفائدة ∝ حُماض ما قبل العلاج؛ تخرج البروتونات ويدخل K⁺)؛ و غلوكوز + إنسولين — <strong>50 مل D50W + 10 وحدات إنسولين عادي</strong> (↑نشاط مضخة Na⁺/K⁺-ATPase؛ راقب السكّر). (ونواهض بيتا-2 تُدخِل K⁺ أيضاً.)' },
              { en: '<strong>Remove K⁺ from the body:</strong> <strong>hemodialysis</strong> is the most reliable in renal failure (continuous filtration clears slower); cation-exchange resin (<strong>sodium polystyrene sulfonate</strong>, oral/rectal — rectal especially effective via colonic mucus) with 20% sorbitol; loop diuretic to promote kaliuresis. In aldosterone deficiency, <strong>fludrocortisone</strong> increases renal K⁺ excretion.', ar: '<strong>أخرِج K⁺ من الجسم:</strong> <strong>التحال الدموي</strong> الأوثق في الفشل الكلوي (الترشيح المستمر أبطأ تصفيةً)؛ راتنج مبادل كاتيوني (<strong>بوليستيرين سلفونات الصوديوم</strong>، فموي/شرجي — والشرجي فعّال خاصةً عبر مخاط القولون) مع سوربيتول 20%؛ ومدرّ عروة لتعزيز إطراح البوتاسيوم البولي. وفي عوز الألدوستيرون، <strong>الفلودروكورتيزون</strong> يزيد الإطراح الكلوي لـK⁺.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 9) الكالسيوم ===================== */
    {
      id: 'calcium',
      title: { en: 'Calcium — Hypo- & Hypercalcemia', ar: 'الكالسيوم — نقص وفرط الكالسيوم' },
      intro: {
        en: 'Source: Sabiston 22e, Ch.33 — Calcium (normal 8.5–10.5; ionized fraction; PTH/calcitonin/vitamin D; correction for albumin).',
        ar: 'المصدر: Sabiston ط22، فصل 33 — الكالسيوم (الطبيعي 8.5–10.5؛ الجزء المتأيّن؛ PTH/الكالسيتونين/فيتامين D؛ التصحيح للألبومين).'
      },
      blocks: [
        {
          type: 'card', hy: '★ فيزيولوجيا الكالسيوم',
          title: { en: 'Calcium physiology', ar: 'فيزيولوجيا الكالسيوم' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Calcium is the <strong>most abundant electrolyte overall</strong>; ~<strong>99% is in bone</strong>, ~1% circulates. It is an essential <strong>coagulation cofactor</strong> and regulates neuronal, hormonal, muscular, and renal function. <strong>Total serum Ca normal = 8.5–10.5 mg/dL</strong>, in three forms: protein-bound (&gt;80% to albumin), bound to anions (~6%, citrate/sulfate/bicarbonate/phosphate), and free <strong>ionized Ca²⁺ (the active form, ~45% of total)</strong>.', ar: 'الكالسيوم <strong>أوفر الشوارد إجمالاً</strong>؛ ~<strong>99% في العظم</strong>، ~1% يدور. وهو <strong>عامل تخثّر</strong> أساسي وينظّم الوظيفة العصبية والهرمونية والعضلية والكلوية. و<strong>الكالسيوم الكلي الطبيعي = 8.5–10.5 ملغ/دل</strong>، بثلاثة أشكال: مرتبط بالبروتين (&gt;80% بالألبومين)، مرتبط بأنيونات (~6%، سترات/كبريتات/بيكربونات/فوسفات)، وحرّ <strong>متأيّن Ca²⁺ (الشكل الفعّال، ~45% من الكلي)</strong>.' },
              { en: '<strong>Correct total Ca for albumin:</strong> corrected [Ca] = measured [Ca] + 0.8 × (4 − serum albumin). (Ca changes ~0.8 mg/dL per 1.0 g/dL albumin change.) <strong>Acidosis ↑ ionized Ca</strong> (less bound to albumin); <strong>alkalosis ↓ ionized Ca</strong> (more bound) — so respiratory alkalosis from hyperventilation can worsen symptoms.', ar: '<strong>صحّح الكالسيوم الكلي للألبومين:</strong> [Ca]المُصحَّح = [Ca]المقيس + 0.8 × (4 − ألبومين المصل). (يتغيّر Ca ~0.8 ملغ/دل لكل 1.0 غ/دل تغيّر ألبومين.) و<strong>الحُماض ↑Ca المتأيّن</strong> (ارتباط أقل بالألبومين)؛ و<strong>القُلاء ↓Ca المتأيّن</strong> (ارتباط أكثر) — لذا قُلاء تنفّسي من فرط التهوية قد يُفاقم الأعراض.' },
              { en: '<strong>Hormonal control:</strong> <strong>PTH</strong> (released when ionized Ca falls) → activates osteoclasts (bone Ca release), ↑renal Ca reabsorption + phosphate excretion, and (with vitamin D) ↑gut Ca absorption. <strong>Calcitonin</strong> (thyroid C cells) does the opposite (↓Ca, more bound to bone). <strong>Vitamin D</strong> is either taken in the diet or made in the <strong>skin as cholecalciferol under UV light</strong>, then → liver 25-OH → kidney <strong>1,25-(OH)₂ (calcitriol, most potent)</strong> → ↑gut Ca/PO₄ absorption + bone resorption. (In muscle, ionized Ca is stored in the <strong>sarcoplasmic reticulum</strong> and released to trigger contraction.)', ar: '<strong>التحكّم الهرموني:</strong> <strong>PTH</strong> (يتحرّر حين ينخفض Ca المتأيّن) → يُفعّل ناقضات العظم (تحرير Ca عظمي)، ↑إعادة امتصاص Ca الكلوي + إطراح الفوسفات، و(مع فيتامين D) ↑امتصاص Ca المعوي. و<strong>الكالسيتونين</strong> (خلايا C الدرقية) عكسه (↓Ca، ارتباط أكثر بالعظم). و<strong>فيتامين D</strong> يُؤخَذ بالغذاء أو يُصنَع في <strong>الجلد ككوليكالسيفيرول تحت الأشعة فوق البنفسجية</strong>، ثم → كبد 25-OH → كلية <strong>1,25-(OH)₂ (كالسيتريول، الأقوى)</strong> → ↑امتصاص Ca/PO₄ المعوي + ارتشاف عظمي. (وفي العضل يُخزَّن Ca المتأيّن في <strong>الشبكة الساركوبلازمية</strong> ويُحرَّر ليُطلِق التقلّص.)' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★★ نقص الكالسيوم',
          title: { en: 'Hypocalcemia', ar: 'نقص كلس الدم' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Definition:</strong> total &lt;8.4 mg/dL or ionized &lt;4.5 mg/dL. Impairs transmembrane depolarization; <strong>ionized Ca &lt;0.8 mEq/L → CNS dysfunction.</strong> Features: paresthesias, muscle spasm/<strong>tetany</strong>, seizures, cardiac dysfunction, <strong>prolonged QT</strong> (may progress to complete heart block or VF). Hyperventilation (respiratory alkalosis) further lowers ionized Ca.', ar: '<strong>التعريف:</strong> كلي &lt;8.4 ملغ/دل أو متأيّن &lt;4.5 ملغ/دل. يُضعف إزالة الاستقطاب عبر الغشاء؛ و<strong>Ca متأيّن &lt;0.8 مكافئ/ل → خلل جملة عصبية مركزية.</strong> العلامات: مذل، تشنّج عضلي/<strong>تكزّز</strong>، اختلاجات، خلل قلبي، <strong>إطالة QT</strong> (قد تتقدّم لحصار قلبي تام أو رجفان بطيني). وفرط التهوية (قُلاء تنفّسي) يخفض Ca المتأيّن أكثر.' },
              { en: '<strong>Causes:</strong> <strong>hypoparathyroidism</strong> = the most common (central-neck surgery; develops in 1–2% after total thyroidectomy — transient, permanent, or intermittent); autoimmune (anti–calcium-sensing-receptor; polyglandular type I with adrenal insufficiency + candidiasis); DiGeorge (parathyroid aplasia); pseudohypoparathyroidism (PTH resistance — Albright hereditary osteodystrophy). <strong>Hypomagnesemia</strong> induces PTH resistance AND impairs PTH secretion. Severe hypermagnesemia (&gt;6 mg/dL) inhibits PTH → hypocalcemia.', ar: '<strong>الأسباب:</strong> <strong>قصور جارات الدرق</strong> = الأشيع (جراحة العنق المركزي؛ يحدث في 1–2% بعد استئصال درق تام — عابر أو دائم أو متقطّع)؛ مناعي ذاتي (ضد مستقبل استشعار الكالسيوم؛ متعدّد الغدد نمط I مع قصور كظري + داء مبيضات)؛ DiGeorge (لا تنسّج جارات الدرق)؛ كاذب قصور جارات الدرق (مقاومة PTH — حثل عظمي وراثي Albright). و<strong>نقص المغنيزيوم</strong> يُحدِث مقاومة PTH ويُضعف إفرازه. وفرط المغنيزيوم الشديد (&gt;6 ملغ/دل) يثبّط PTH → نقص كلس.' },
              { en: '<strong>More causes:</strong> vitamin D deficiency (→ 2° hyperparathyroidism + hypophosphatemia); <strong>rhabdomyolysis & tumor lysis syndrome</strong> (massive released phosphate binds Ca; TLS is a tetrad of hypocalcemia + hyperphosphatemia + hyperuricemia + hyperkalemia after chemo-induced tumor-cell death in solid tumors/lymphomas, and the accompanying ARF blocks spontaneous correction → emergency dialysis may be the only fix); <strong>acute pancreatitis</strong> (Ca sequestered/saponified in peripancreatic phlegmon); <strong>hungry bone syndrome</strong> (after parathyroidectomy for severe/secondary/tertiary disease — Ca rapidly deposits into bone); chelators (<strong>citrate</strong> in transfused blood/platelets/FFP, EDTA, lactate, foscarnet); osteoblastic mets (prostate/breast); chemo (cisplatin, 5-FU, leucovorin — via hypomagnesemia); sepsis (with hypoalbuminemia). Burn shock → ↓1,25-(OH)₂ vitamin D. <strong>Citrate-load hypocalcemia</strong> from a rapid platelet-concentrate or FFP infusion can be severe enough to drop the <strong>ionized Ca²⁺ below ~0.62 mmol/L with accompanying hypotension</strong> — a useful threshold for recognizing transfusion-associated symptomatic hypocalcemia.', ar: '<strong>أسباب أخرى:</strong> عوز فيتامين D (→ فرط جارات درق ثانوي + نقص فوسفات)؛ <strong>انحلال الربيدات ومتلازمة انحلال الورم</strong> (فوسفات هائل متحرّر يربط Ca؛ ومتلازمة انحلال الورم رباعيّة: نقص كلس + فرط فوسفات + فرط حمض بول + فرط بوتاسيوم بعد موت خلايا الورم بالكيماوي في الأورام الصلبة/اللمفومات، والفشل الكلوي المرافق يمنع التصحيح التلقائي → قد يكون التحال الإسعافي الحلّ الوحيد)؛ <strong>التهاب بنكرياس حاد</strong> (Ca يُحتجَز/يتصبّن في الفلغمون حول البنكرياس)؛ <strong>متلازمة العظم الجائع</strong> (بعد استئصال جارات الدرق لداء شديد/ثانوي/ثالثي — يترسّب Ca سريعاً في العظم)؛ خالبات (<strong>سترات</strong> الدم المنقول/الصفيحات/البلازما، EDTA، لاكتات، فوسكارنيت)؛ نقائل بانية عظم (بروستات/ثدي)؛ كيماوي (سيسبلاتين، 5-FU، ليوكوفورين — عبر نقص مغنيزيوم)؛ إنتان (مع نقص ألبومين). والصدمة الحروقية → ↓فيتامين D 1,25-(OH)₂. و<strong>نقص الكلس بحمل السترات</strong> من تسريب سريع لمركّز صفيحات أو بلازما طازجة مجمّدة قد يبلغ من الشدّة هبوط <strong>الكالسيوم المتأيّن Ca²⁺ دون ~0.62 ملمول/ل مع هبوط ضغط مرافق</strong> — وهي عتبة مفيدة للتعرّف على نقص الكلس العرضي المرتبط بنقل الدم.' },
              { en: '<strong>Treatment (acute symptomatic, Ca &lt;7.0 / ionized &lt;0.8 mmol/L):</strong> IV calcium — <strong>calcium gluconate preferred</strong> over chloride (less tissue necrosis if it extravasates). Give the first <strong>100–200 mg elemental Ca (1–2 g gluconate) over 10–20 min</strong> (faster → cardiac arrest), then infuse <strong>0.5–1.5 mg/kg/h</strong>. Dilute in saline or dextrose; <strong>NEVER mix with bicarbonate or phosphate</strong> (insoluble salt) — use a separate line. Always correct <strong>magnesium</strong> too (2 g MgSO₄ over 10–15 min, then 1 g/h).', ar: '<strong>العلاج (عرضي حاد، Ca &lt;7.0 / متأيّن &lt;0.8 ملمول/ل):</strong> كالسيوم وريدي — <strong>غلوكونات الكالسيوم مُفضّلة</strong> على الكلوريد (نخر نسيجي أقل عند التسرّب). أعطِ أول <strong>100–200 ملغ كالسيوم عنصري (1–2 غ غلوكونات) خلال 10–20 د</strong> (أسرع → توقّف قلب)، ثم تسريب <strong>0.5–1.5 ملغ/كغ/سا</strong>. مدّده بسالين أو دكستروز؛ و<strong>لا تمزجه أبداً مع بيكربونات أو فوسفات</strong> (ملح غير منحلّ) — استخدم خطاً منفصلاً. وصحّح <strong>المغنيزيوم</strong> دائماً (2 غ MgSO₄ خلال 10–15 د، ثم 1 غ/سا).' },
              { en: '<strong>Chronic hypocalcemia (hypoparathyroidism):</strong> oral calcium ± vitamin D; target serum Ca ~8.0 mg/dL (higher → hypercalciuria → nephrocalcinosis/stones). Vitamin D start ~50,000 IU 25-OH-D (or 0.25–0.5 mg 1,25-OH-D); add a thiazide if hypercalciuric; phosphate binder if PO₄ &gt;6.0. Teriparatide (1-34 PTH) SC twice daily is an option (less hypercalciuria).', ar: '<strong>نقص الكالسيوم المزمن (قصور جارات الدرق):</strong> كالسيوم فموي ± فيتامين D؛ الهدف Ca المصل ~8.0 ملغ/دل (أعلى → فرط كلس بولي → تكلّس كلوي/حصيات). فيتامين D يبدأ ~50,000 وحدة 25-OH-D (أو 0.25–0.5 ملغ 1,25-OH-D)؛ أضِف ثيازيداً إن وُجد فرط كلس بولي؛ ورابط فوسفات إن PO₄ &gt;6.0. والتيريباراتيد (PTH 1-34) تحت الجلد مرتين يومياً خيار (فرط كلس بولي أقل).' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ فرط الكالسيوم',
          title: { en: 'Hypercalcemia', ar: 'فرط كلس الدم' },
          blocks: [
            { type: 'table',
              caption: { en: 'Severity bands (total serum Ca)', ar: 'نطاقات الشدّة (الكالسيوم الكلي)' },
              headers: [ { en: 'Band', ar: 'النطاق' }, { en: 'Ca (mg/dL)', ar: 'Ca (ملغ/دل)' }, { en: 'Clinical', ar: 'سريرياً' } ],
              rows: [
                [ { en: 'Mild', ar: 'خفيف' }, '10.5–12', { en: 'Often asymptomatic; stones, abdominal/bone pain if sustained', ar: 'لاعرضي غالباً؛ حصيات وألم بطني/عظمي إن استمرّ' } ],
                [ { en: 'Moderate', ar: 'متوسّط' }, '12–14.5', { en: 'Renal concentrating defect → polyuria, Na/water loss; many are dehydrated', ar: 'خلل تركيز كلوي → بوال، فقد صوديوم/ماء؛ كثيرون مُجفَّفون' } ],
                [ { en: 'Severe', ar: 'شديد' }, '>15', { en: 'Weakness, stupor, CNS dysfunction', ar: 'ضعف، ذهول، خلل جملة عصبية مركزية' } ],
                [ { en: 'Crisis', ar: 'نوبة' }, '>17 (≥14 by tumor)', { en: 'Life-threatening tachyarrhythmia, coma, ARF, ileus/distention', ar: 'تسرّع لانظمي مهدّد للحياة، سُبات، فشل كلوي حاد، عِلّوص/انتفاخ' } ]
              ]
            },
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Causes:</strong> <strong>primary hyperparathyroidism = 90%</strong> overall (85% solitary adenoma, 15% four-gland hyperplasia; ↑PTH causes phosphaturia → low phosphate, which corroborates the diagnosis); <strong>malignancy</strong> is the top cause in hospitalized patients (breast cancer most common). <strong>HHM</strong> (humoral hypercalcemia of malignancy, usually <strong>PTHrP</strong>) = ~80% of malignant hypercalcemia — squamous carcinomas (lung, esophagus, cervix, head & neck), renal/bladder/ovarian. Others: thyrotoxicosis, vitamin A/D overdose, granulomatous disease, <strong>thiazides, lithium</strong>, theophylline, familial hypocalciuric hypercalcemia (autosomal-dominant CaSR mutation → renal Ca AND Mg retention), immobilization (high-turnover young patient forced to bed rest; resolves with activity), and <strong>milk-alkali syndrome</strong> (Ca + bicarbonate → hypercalcemia + renal failure + metabolic alkalosis; classically OTC calcium-carbonate antacids/osteoporosis drugs — ingested Ca usually 6000–15,000 mg/day, occasionally as low as 2000–3000; treat with rehydration, diuresis, and stopping Ca/antacid).', ar: '<strong>الأسباب:</strong> <strong>فرط جارات الدرق الأولي = 90%</strong> إجمالاً (85% ورم غدّي مفرد، 15% فرط تنسّج أربع غدد؛ ↑PTH يُحدِث بيلة فوسفاتية → فوسفات منخفض يُعزّز التشخيص)؛ و<strong>الخباثة</strong> أعلى سبب في المنوّمين (سرطان الثدي الأشيع). و<strong>HHM</strong> (فرط كلس خلطي للخباثة، عادةً <strong>PTHrP</strong>) = ~80% من فرط كلس الخباثة — سرطانات شائكة (رئة، مريء، عنق رحم، رأس وعنق)، كلية/مثانة/مبيض. وأخرى: فرط درق، فرط جرعة فيتامين A/D، داء حُبيبومي، <strong>ثيازيدات، ليثيوم</strong>، ثيوفيلين، فرط كلس عائلي ناقص الكلس البولي (طفرة جسمية سائدة في CaSR → احتباس كلوي للكلسيوم والمغنيزيوم معاً)، عدم الحركة (مريض شاب عالي دوران العظم يُلزَم الفراش؛ يزول بالعودة للحركة)، و<strong>متلازمة الحليب-القلوي</strong> (Ca + بيكربونات → فرط كلس + فشل كلوي + قُلاء استقلابي؛ كلاسيكياً مضادات حموضة كربونات الكالسيوم/أدوية تخلخل العظم — الكالسيوم المُبتلَع عادةً 6000–15,000 ملغ/يوم، وأحياناً 2000–3000 فقط؛ العلاج إماهة وإدرار وإيقاف الكالسيوم/مضاد الحموضة).' },
              { en: '<strong>Symptoms</strong> (mostly chronic, hard to diagnose by history): "<strong>bones, stones, abdominal groans, psychic moans</strong>" — nausea/vomiting, constipation, altered mental status, depression, lethargy, myalgia/arthralgia, polyuria, renal stones, coma.', ar: '<strong>الأعراض</strong> (مزمنة غالباً، يصعب تشخيصها بالقصة): «<strong>عظام، حصيات، أنين بطني، آهات نفسية</strong>» — غثيان/إقياء، إمساك، تبدّل حالة عقلية، اكتئاب، خمول، ألم عضلي/مفصلي، بوال، حصيات كلوية، سُبات.' },
              { en: '<strong>Treatment:</strong> fix the cause. Symptomatic severe / malignant: <strong>isotonic saline to expand volume, then a loop diuretic (furosemide)</strong> for saline diuresis with calciuria (patients are volume-contracted). <strong>Bisphosphonates</strong> for crisis (preference: zoledronic acid &gt; pamidronate &gt; etidronate; slow decline over days; in metastatic breast cancer, scheduled bisphosphonates prophylactically prevent hypercalcemia). <strong>Calcitonin 4 U/kg SC q12h</strong> — faster onset than bisphosphonates (best for short-term control) but tachyphylaxis (likely anti-calcitonin antibodies). Renal failure / refractory → <strong>hemodialysis</strong> (low-Ca dialysate). Stop thiazides. Chelators (EDTA/phosphate) rarely used (metastatic calcification, ARF, can overshoot into hypocalcemia).', ar: '<strong>العلاج:</strong> عالِج السبب. والعرضي الشديد/الخبيث: <strong>سالين متساوي التوتر لتوسيع الحجم، ثم مدرّ عروة (فوروسيميد)</strong> لإدرار ملحي مع طرح كلس (المرضى متقلّصو الحجم). و<strong>البِسفوسفونات</strong> للنوبة (الأفضلية: زوليدرونيك &gt; باميدرونات &gt; إتيدرونات؛ هبوط بطيء عبر أيام؛ وفي سرطان الثدي النقيلي تمنع البِسفوسفونات المجدولة وقائياً فرط الكلس). و<strong>كالسيتونين 4 وحدات/كغ تحت الجلد كل 12 سا</strong> — بدء أسرع من البِسفوسفونات (الأفضل للتحكّم قصير الأمد) لكن تَسرّع تَحمُّل (أضداد للكالسيتونين غالباً). والفشل الكلوي/المعند → <strong>تحال دموي</strong> (سائل تحال منخفض الكالسيوم). أوقف الثيازيدات. والخالبات (EDTA/فوسفات) نادرة الاستعمال (تكلّس نقيلي، فشل كلوي حاد، وقد تتجاوز لنقص الكلس).' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'success', hy: '★ PTH مقابل PTHrP واللمفومات وفرط جارات الدرق الثانوي',
          html: {
            en: 'Distinguishing the malignant-hypercalcemia mechanisms is a board favorite. <strong>PTH vs PTHrP share the same receptor but behave differently:</strong> classic <strong>HHM (PTHrP)</strong> drives <strong>marked hypercalciuria</strong> (no tubular Ca-resorption boost like PTH), stimulates <strong>only bone resorption</strong> with low osteoblastic activity → <strong>normal alkaline phosphatase</strong> and usually <strong>low calcitriol</strong>; true PTH excess instead stimulates both resorption AND formation and ↑calcitriol, with less hypercalciuria. <strong>Lymphoma-related hypercalcemia</strong> (Hodgkin and a third of non-Hodgkin) is driven by tumor-cell <strong>calcitriol</strong> overproduction → <strong>responds well to corticosteroids</strong>; multiple myeloma and bone metastases (breast, lung, prostate) act through osteoclastic activity. <strong>Secondary hyperparathyroidism</strong> = four-gland hyperplasia in chronic renal failure (impaired 1,25-(OH)₂D synthesis → low Ca + osteomalacia despite high PTH → may need subtotal parathyroidectomy).',
            ar: 'تمييز آليات فرط كلس الخباثة سؤال بورد مفضّل. <strong>PTH وPTHrP يتشاركان نفس المستقبل لكن يختلفان:</strong> فالـ<strong>HHM الكلاسيكي (PTHrP)</strong> يقود <strong>فرط كلس بولي ملحوظاً</strong> (دون تعزيز الامتصاص الأنبوبي للكلسيوم كما يفعل PTH)، ويُحرّض <strong>الارتشاف العظمي فقط</strong> بنشاط بانٍ منخفض → <strong>فوسفاتاز قلوي طبيعي</strong> و<strong>كالسيتريول منخفض</strong> عادةً؛ أما فرط PTH الحقيقي فيُحرّض الارتشاف والتشكّل معاً ويرفع الكالسيتريول، مع فرط كلس بولي أقل. و<strong>فرط الكلس باللمفومات</strong> (هودجكين وثُلث اللاهودجكين) يقوده فرط إنتاج <strong>الكالسيتريول</strong> من خلايا الورم → <strong>يستجيب جيداً للكورتيكوستيرويدات</strong>؛ والورم النقوي المتعدّد ونقائل العظم (ثدي، رئة، بروستات) تعمل عبر النشاط الناقض للعظم. و<strong>فرط جارات الدرق الثانوي</strong> = فرط تنسّج أربع غدد في الفشل الكلوي المزمن (خلل تركيب فيتامين D 1,25-(OH)₂ → نقص كلس + تلين عظام رغم ارتفاع PTH → قد يلزم استئصال جارات درق تحت كلّي).'
          }
        },
        {
          type: 'info-box', hy: '★ الكالسيوم الفموي والحمل/الإرضاع (قصور جارات الدرق المزمن)',
          html: {
            en: 'Two chronic-management pearls: <strong>oral calcium carbonate is the cheapest preparation but is poorly absorbed in the elderly and in achlorhydria</strong> — add vitamin D if oral calcium alone is inadequate, recheck Ca/PO₄ and urinary calcium every 3–6 months. In <strong>pregnant or nursing women with hypoparathyroidism</strong>, vitamin D requirements rise gradually <strong>up to 3× the prepregnancy dose</strong> during pregnancy (titrate by frequent serum Ca); after delivery, return to the prepregnancy dose if bottle-feeding, but cut calcitriol to <strong>50%</strong> if nursing — because <strong>prolactin stimulates endogenous calcitriol and PTHrP</strong>.',
            ar: 'لؤلؤتان في التدبير المزمن: <strong>كربونات الكالسيوم الفموية أرخص مستحضر لكنها رديئة الامتصاص عند المسنّين وفي اللاكلورهيدريا</strong> — أضِف فيتامين D إن لم يكفِ الكالسيوم الفموي وحده، وأعِد فحص Ca/PO₄ والكلس البولي كل 3–6 أشهر. وفي <strong>الحامل أو المُرضِع المصابة بقصور جارات الدرق</strong> ترتفع حاجة فيتامين D تدريجياً <strong>حتى 3 أضعاف جرعة ما قبل الحمل</strong> أثناء الحمل (عيّرها بقياس Ca المصل المتكرّر)؛ وبعد الولادة عُد لجرعة ما قبل الحمل إن كان الرضيع يُرضَع بالزجاجة، لكن اخفض الكالسيتريول إلى <strong>50%</strong> إن كانت تُرضِع طبيعياً — لأن <strong>البرولاكتين يُحرّض الكالسيتريول الداخلي وPTHrP</strong>.'
          }
        }
      ]
    },

    /* ===================== 10) المغنيزيوم ===================== */
    {
      id: 'magnesium',
      title: { en: 'Magnesium — Hypo- & Hypermagnesemia', ar: 'المغنيزيوم — نقص وفرط المغنيزيوم' },
      intro: {
        en: 'Source: Sabiston 22e, Ch.33 — Magnesium (normal 1.5–2.0 mEq/L; refractory hypokalemia; torsades; toxicity).',
        ar: 'المصدر: Sabiston ط22، فصل 33 — المغنيزيوم (الطبيعي 1.5–2.0 مكافئ/ل؛ نقص بوتاسيوم عصيّ؛ توردّ الذؤابات؛ السمّية).'
      },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Magnesium is the <strong>second most prevalent intracellular cation</strong> and a critical cofactor in every ATP-powered reaction; it also acts as a <strong>calcium-channel antagonist</strong>, modulating muscle contraction and insulin release. <strong>Normal plasma 1.5–2.0 mEq/L</strong>; like calcium it exists protein-bound (~30%, mostly albumin), anion-bound (~10%), and ionized (~60%). It is mostly intracellular (&lt;1% of body stores in ECF), so plasma levels poorly reflect total-body magnesium — a magnesium-load test infers status (retaining &gt;30% of an 800-mg IV load = depleted; &lt;20% = replete); clinical effects track tissue (not blood) levels. The kidney sets the balance: the ionized and bound forms are freely filtered, the <strong>distal tubule reabsorbs ~10%</strong> and drives calcium-independent homeostasis, and fractional reabsorption swings from ~<strong>0%</strong> (hypermagnesemia / low GFR) up to <strong>99.5%</strong> (depletion). Hormonally, <strong>PTH, glucagon, and ADH</strong> raise reabsorption in the Henle loop; aldosterone, ADH, and glucagon raise it in the distal convoluted tubule.`,
            ar: `المغنيزيوم <strong>ثاني أوفر كاتيون داخل خلوي</strong> وعامل مرافق حاسم في كل تفاعل مدفوع بالـATP؛ ويعمل كـ<strong>مُضادّ لقنوات الكالسيوم</strong>، فيُعدّل تقلّص العضل وإفراز الإنسولين. و<strong>الطبيعي في البلازما 1.5–2.0 مكافئ/ل</strong>؛ ومثل الكالسيوم يوجد مرتبطاً بالبروتين (~30%، ألبومين غالباً)، ومرتبطاً بأنيونات (~10%)، ومتأيّناً (~60%). وهو داخل خلوي غالباً (&lt;1% من المخزون في ECF)، فمستويات البلازما تعكس ضعيفاً المغنيزيوم الكلّي — واختبار حمل المغنيزيوم يستنتج الحالة (احتباس &gt;30% من حمل وريدي 800 ملغ = ناقص؛ &lt;20% = ممتلئ)؛ والتأثيرات السريرية تتبع مستوى النسيج لا الدم. والكلية تضبط التوازن: الشكلان المتأيّن والمرتبط يُرشَّحان بحرية، و<strong>الأنبوب البعيد يعيد امتصاص ~10%</strong> ويقود الاستتباب المستقلّ عن الكالسيوم، ويتأرجح الامتصاص الجزئي من ~<strong>0%</strong> (فرط المغنيزيوم / انخفاض GFR) حتى <strong>99.5%</strong> (النقص). وهرمونياً، <strong>PTH والغلوكاغون وADH</strong> يرفعون الامتصاص في عروة هنله؛ والألدوستيرون وADH والغلوكاغون يرفعونه في الأنبوب الملتوي البعيد.`
          }
        },
        {
          type: 'card', highlight: true, hy: '★★ نقص المغنيزيوم',
          title: { en: 'Hypomagnesemia', ar: 'نقص المغنيزيوم' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Very common in ICU (prevalence 11–65%), usually asymptomatic; symptoms become common below <strong>1.2 mg/dL</strong>. Severe cases → life-threatening ventricular arrhythmias including <strong>torsades de pointes</strong>.', ar: 'شائع جداً في العناية (انتشار 11–65%)، لاعرضي عادةً؛ وتشيع الأعراض تحت <strong>1.2 ملغ/دل</strong>. والحالات الشديدة → لانظميات بطينية مهدّدة للحياة منها <strong>توردّ الذؤابات (torsades)</strong>.' },
              { en: '<strong>The key tie-ins:</strong> hypomagnesemia coexists with hypokalemia (40% of hypoMg have hypoK; 60% of hypoK have hypoMg) and causes <strong>refractory renal potassium wasting</strong> — low intracellular Mg slows ATP → impairs Na⁺/K⁺-ATPase → K⁺ leaks into the tubule and is lost. <strong>Magnesium must be repleted before potassium (and before calcium — hypocalcemia of Mg deficiency resists Ca alone).</strong> Hyponatremia and hypophosphatemia also commonly accompany it.', ar: '<strong>الروابط المفتاحية:</strong> نقص المغنيزيوم يتواجد مع نقص البوتاسيوم (40% من ناقصي Mg لديهم نقص K؛ و60% من ناقصي K لديهم نقص Mg) ويُحدِث <strong>إهدار بوتاسيوم كلوياً عصيّاً</strong> — Mg داخل خلوي منخفض يُبطئ ATP → يُضعف مضخة Na⁺/K⁺-ATPase → يتسرّب K⁺ للأنبوب ويُفقَد. و<strong>يجب ملء المغنيزيوم قبل البوتاسيوم (وقبل الكالسيوم — نقص كلس عوز Mg يقاوم Ca وحده).</strong> ويرافقه شائعاً نقص الصوديوم ونقص الفوسفات.' },
              { en: '<strong>Causes:</strong> renal (diuretics most common), GI (chronic diarrhea), skin (burns, TEN), hungry bone, heavy ethanol intake, diabetic osmotic diuresis (glycosuria). Severe &lt;1.0 mEq/L needs sustained therapy (slow intracellular equilibration).', ar: '<strong>الأسباب:</strong> كلوية (المدرّات الأشيع)، هضمية (إسهال مزمن)، جلدية (حروق، انحلال بشرة سُمّي)، عظم جائع، إفراط كحول، إدرار سكري تناضحي (بيلة سكرية). والشديد &lt;1.0 مكافئ/ل يحتاج علاجاً مستداماً (توازن داخل خلوي بطيء).' },
              { en: '<strong>Treatment:</strong> mild → oral; symptomatic → IV <strong>magnesium sulfate</strong> (1 g MgSO₄ = 0.1 g elemental Mg). Consensus: <strong>8–12 g MgSO₄ in the first 24 h, then 4–6 g/day for 3–4 days</strong>. <strong>Torsades:</strong> ACC/AHA recommend <strong>1–2 g MgSO₄ IV over 5 min</strong>. Suspected MI with hypoMg: 2 g over 15 min, then 18 g over 24 h. Reduce dose 50–75% in renal insufficiency; monitor deep tendon reflexes.', ar: '<strong>العلاج:</strong> الخفيف → فموي؛ والعرضي → <strong>كبريتات المغنيزيوم</strong> وريدياً (1 غ MgSO₄ = 0.1 غ Mg عنصري). والإجماع: <strong>8–12 غ MgSO₄ في أول 24 سا، ثم 4–6 غ/يوم لمدة 3–4 أيام</strong>. و<strong>التوردّ:</strong> توصي ACC/AHA بـ<strong>1–2 غ MgSO₄ وريدياً خلال 5 د</strong>. واحتشاء مشتبه مع نقص Mg: 2 غ خلال 15 د، ثم 18 غ خلال 24 سا. أنقِص الجرعة 50–75% في القصور الكلوي؛ وراقب المنعكسات الوترية العميقة.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ فرط المغنيزيوم',
          title: { en: 'Hypermagnesemia', ar: 'فرط المغنيزيوم' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Mostly in renal failure</strong> (otherwise uncommon); exacerbated by Mg-containing drugs — antacids, Epsom salts, magnesium citrate, Mg enemas. Often iatrogenic and, though usually well tolerated, can be fatal. Postoperative oliguric/acidotic patients retain Mg. Obstetric protocols (preterm labor / preeclampsia: load 4–6 g then 1–2 g/h) produce Mg levels of 4–8 mg/dL.', ar: '<strong>غالباً في الفشل الكلوي</strong> (وإلا غير شائع)؛ ويتفاقم بأدوية حاوية للمغنيزيوم — مضادات حموضة، أملاح إبسوم، سترات المغنيزيوم، حقن المغنيزيوم. وغالباً علاجي المنشأ، ورغم تحمّله عادةً قد يكون قاتلاً. والمرضى بعد الجراحة قليلو البول/الحُماضيون يحتبسون Mg. وبروتوكولات التوليد (مخاض باكر / مقدّمات الارتعاج: حمل 4–6 غ ثم 1–2 غ/سا) تُنتج مستويات Mg 4–8 ملغ/دل.' },
              { en: '<strong>Toxicity (dose-related):</strong> blocks synaptic transmission → first <strong>loss of deep tendon reflexes</strong>, then flaccid paralysis and apnea; smooth-muscle effects → ileus, urinary retention (ileus slows transit → more absorption); parasympathetic blockade → <strong>fixed dilated pupils mimicking herniation</strong>; lethargy, confusion, coma. Cardiac (Ca-channel + K-channel block): bradycardia, hypotension, <strong>prolonged PR, widened QRS, prolonged QT</strong> → complete heart block or arrest; mild hypocalcemia may occur.', ar: '<strong>السمّية (متعلّقة بالجرعة):</strong> يحصر النقل المشبكي → أولاً <strong>فقد المنعكسات الوترية العميقة</strong>، ثم شلل رخو وانقطاع نفس؛ وتأثيرات عضل أملس → عِلّوص، احتباس بولي (العِلّوص يُبطئ العبور → امتصاص أكثر)؛ وحصار نظير ودّي → <strong>حدقتان ثابتتان متوسّعتان تحاكيان الانفتاق</strong>؛ خمول، تخليط، سُبات. وقلبياً (حصار قناة Ca + قناة K): بطء قلب، هبوط ضغط، <strong>إطالة PR، اتساع QRS، إطالة QT</strong> → حصار قلبي تام أو توقّف؛ وقد يحدث نقص كلس خفيف.' },
              { en: '<strong>Treatment (parallels hypercalcemia):</strong> <strong>IV calcium to stabilize the heart</strong> — calcium gluconate 10% (10–20 mL over 10 min; ~100–200 mg elemental Ca over 5–10 min) — plus normal saline for volume expansion and loop diuretics to speed renal excretion. With intact kidneys, simply stopping Mg lets levels fall. In renal insufficiency, <strong>dialysis is the only way to acutely lower Mg</strong> (intermittent hemodialysis is fastest; peritoneal dialysis and CRRT also work).', ar: '<strong>العلاج (يماثل فرط الكالسيوم):</strong> <strong>كالسيوم وريدي لتثبيت القلب</strong> — غلوكونات كالسيوم 10% (10–20 مل خلال 10 د؛ ~100–200 ملغ كالسيوم عنصري خلال 5–10 د) — مع سالين طبيعي لتوسيع الحجم ومدرّات عروة لتسريع الإطراح الكلوي. ومع كليتين سليمتين يكفي إيقاف Mg ليهبط. وفي القصور الكلوي، <strong>التحال هو السبيل الوحيد لخفض Mg حاداً</strong> (التحال الدموي المتقطّع الأسرع؛ والتحال الصفاقي وCRRT يعملان أيضاً).' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 11) الفوسفات ===================== */
    {
      id: 'phosphate',
      title: { en: 'Phosphate — Hypo- & Hyperphosphatemia', ar: 'الفوسفات — نقص وفرط الفوسفات' },
      intro: {
        en: 'Source: Sabiston 22e, Ch.33 — Phosphate (normal 2.5–4.5; refeeding syndrome; 2,3-DPG; repletion).',
        ar: 'المصدر: Sabiston ط22، فصل 33 — الفوسفات (الطبيعي 2.5–4.5؛ متلازمة إعادة التغذية؛ 2,3-DPG؛ التعويض).'
      },
      blocks: [
        {
          type: 'card', highlight: true, hy: '★★ نقص الفوسفات',
          title: { en: 'Hypophosphatemia', ar: 'نقص الفوسفات' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Phosphate is a predominantly <strong>intracellular anion</strong> key to energy metabolism (ATP) and skeletal mineralization. <strong>Normal 2.5–4.5 mg/dL; hypophosphatemia = &lt;2.5</strong>. Effects stem from impaired cellular energy. <strong>Impaired O₂ delivery</strong> occurs from a <strong>LEFT shift of the oxyhemoglobin curve due to 2,3-DPG depletion</strong>.', ar: 'الفوسفات أنيون <strong>داخل خلوي غالباً</strong> أساسي لاستقلاب الطاقة (ATP) وتمعدن الهيكل. و<strong>الطبيعي 2.5–4.5 ملغ/دل؛ نقص الفوسفات = &lt;2.5</strong>. والتأثيرات من خلل طاقة الخلية. و<strong>خلل توصيل O₂</strong> ينجم عن <strong>انزياح يساري لمنحنى الأوكسي هيموغلوبين بسبب نضوب 2,3-DPG</strong>.' },
              { en: '<strong>Causes:</strong> impaired intestinal absorption; increased renal losses (acidosis, diuretics, steroids); intracellular redistribution (respiratory alkalosis, catecholamines, glucose/insulin). Also: major <strong>hepatic resection</strong> (consumption during regeneration), trauma/thermal injury (extracellular shifts, LR-induced alkalosis, hypermetabolism). <strong>Diaphragm dysfunction → respiratory failure / prolonged ventilator weaning.</strong>', ar: '<strong>الأسباب:</strong> ضعف الامتصاص المعوي؛ زيادة الفقد الكلوي (حُماض، مدرّات، ستيرويدات)؛ إعادة توزيع داخل خلوي (قُلاء تنفّسي، كاتيكولامينات، غلوكوز/إنسولين). وأيضاً: <strong>استئصال كبدي كبير</strong> (استهلاك أثناء التجدّد)، رض/أذية حرارية (انتقالات خارج خلوية، قُلاء بالـLR، فرط استقلاب). و<strong>خلل الحجاب الحاجز → قصور تنفّسي / فطام مطوّل عن المنفسة.</strong>' },
              { en: '<strong>Refeeding syndrome:</strong> a cluster after prolonged nutritional deprivation — its <strong>hallmark is hypophosphatemia</strong>, plus hypomagnesemia, hypokalemia, thiamine deficiency, fluid-balance and glucose-metabolism abnormalities. Prevent death (cardiac failure, muscle weakness, immune dysfunction) by <strong>slow refeeding + careful electrolyte repletion</strong> with frequent checks.', ar: '<strong>متلازمة إعادة التغذية:</strong> عنقود بعد حرمان غذائي مطوّل — <strong>سمتها نقص الفوسفات</strong>، مع نقص مغنيزيوم، نقص بوتاسيوم، عوز ثيامين، واضطرابات توازن السوائل واستقلاب الغلوكوز. وامنع الموت (قصور قلبي، ضعف عضلي، خلل مناعي) بـ<strong>إعادة تغذية بطيئة + تعويض شوارد حذِر</strong> مع فحوص متكرّرة.' },
              { en: '<strong>Treatment:</strong> severe (&lt;1.0 mg/dL) → IV phosphate up to <strong>45 mmol (≤20 mmol/h)</strong> — too-fast risks calcium precipitation; choose sodium-phosphate vs potassium-phosphate by the K⁺ level. Moderate → oral, up to triple normal intake in divided doses. Refeeding patients need extra supplementation and more frequent checks.', ar: '<strong>العلاج:</strong> الشديد (&lt;1.0 ملغ/دل) → فوسفات وريدي حتى <strong>45 ملمول (≤20 ملمول/سا)</strong> — السرعة المفرطة تُخاطر بترسّب الكالسيوم؛ اختر فوسفات الصوديوم مقابل فوسفات البوتاسيوم حسب مستوى K⁺. والمتوسّط → فموي، حتى ثلاثة أضعاف الوارد الطبيعي بجرعات مقسّمة. ومرضى إعادة التغذية يحتاجون تعويضاً إضافياً وفحوصاً أكثر.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ فرط الفوسفات',
          title: { en: 'Hyperphosphatemia', ar: 'فرط الفوسفات' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>&gt;4.5 mg/dL.</strong> Symptoms usually reflect the cause (e.g., renal failure); acutely, severe hyperphosphatemia → hypotension or signs of <strong>hypocalcemia</strong>. Causes: exogenous (phosphate laxatives/enemas, high-dose fosphenytoin), endogenous (rhabdomyolysis, tumor lysis, extracellular shift), or renal dysfunction (↑BUN/creatinine).', ar: '<strong>&gt;4.5 ملغ/دل.</strong> الأعراض عادةً تعكس السبب (مثل الفشل الكلوي)؛ وحاداً، الفرط الشديد → هبوط ضغط أو علامات <strong>نقص كلس</strong>. الأسباب: خارجية (مسهّلات/حقن فوسفاتية، فوسفينيتوين عالي الجرعة)، داخلية (انحلال ربيدات، انحلال ورم، انتقال خارج خلوي)، أو خلل كلوي (↑BUN/كرياتينين).' },
              { en: '<strong>Acute hyperphosphatemia may induce significant hypocalcemia — do NOT correct the calcium until the phosphate is addressed.</strong> Treatment: if renal function is normal it resolves quickly; crystalloid promotes renal excretion (but may worsen hypocalcemia — monitor), ± acetazolamide (carbonic-anhydrase inhibitor, 10–15 mg/kg q3–4h), loop diuretics. <strong>Hemodialysis</strong> for significant renal dysfunction. Chronic: low-phosphate diet + phosphate binders with meals.', ar: '<strong>الفرط الحاد قد يُحدِث نقص كلس مهمّاً — لا تُصحّح الكالسيوم حتى تُعالَج الفوسفات.</strong> العلاج: إن كانت الوظيفة الكلوية طبيعية يزول سريعاً؛ والبلّوراني يُعزّز الإطراح الكلوي (لكنه قد يُفاقم نقص الكلس — راقب)، ± أسيتازولاميد (مثبّط أنهيدراز الكربون، 10–15 ملغ/كغ كل 3–4 سا)، مدرّات عروة. و<strong>التحال الدموي</strong> للخلل الكلوي المهمّ. والمزمن: حمية منخفضة الفوسفات + روابط فوسفات مع الوجبات.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 12) التوازن الحمضي القلوي ===================== */
    {
      id: 'acidbase',
      title: { en: 'Acid–Base Balance', ar: 'التوازن الحمضي القلوي' },
      intro: {
        en: 'Source: Sabiston 22e, Ch.33 — acid–base concepts woven through the chapter (NS-induced acidosis, contraction alkalosis, lactic acidosis) + a systematic board framework.',
        ar: 'المصدر: Sabiston ط22، فصل 33 — مفاهيم حمضية قلوية مبثوثة في الفصل (حُماض السالين، قُلاء التقلّص، الحُماض اللبني) + إطار منهجي للبورد.'
      },
      blocks: [
        {
          type: 'table', hy: '★ الأنماط الأربعة الأساسية',
          caption: { en: 'The four primary disorders & compensation', ar: 'الاضطرابات الأولية الأربعة والتعويض' },
          headers: [
            { en: 'Disorder', ar: 'الاضطراب' }, 'pH',
            { en: 'Primary change', ar: 'التغيّر الأولي' },
            { en: 'Compensation', ar: 'التعويض' }
          ],
          rows: [
            [ { en: 'Metabolic acidosis', ar: 'حُماض استقلابي' }, '↓', { en: '↓ HCO₃⁻', ar: '↓ HCO₃⁻' }, { en: '↓ PaCO₂ (fast — hyperventilation)', ar: '↓ PaCO₂ (سريع — فرط تهوية)' } ],
            [ { en: 'Metabolic alkalosis', ar: 'قُلاء استقلابي' }, '↑', { en: '↑ HCO₃⁻', ar: '↑ HCO₃⁻' }, { en: '↑ PaCO₂ (hypoventilation)', ar: '↑ PaCO₂ (نقص تهوية)' } ],
            [ { en: 'Respiratory acidosis', ar: 'حُماض تنفّسي' }, '↓', { en: '↑ PaCO₂', ar: '↑ PaCO₂' }, { en: '↑ HCO₃⁻ (renal — slow, days)', ar: '↑ HCO₃⁻ (كلوي — بطيء، أيام)' } ],
            [ { en: 'Respiratory alkalosis', ar: 'قُلاء تنفّسي' }, '↑', { en: '↓ PaCO₂', ar: '↓ PaCO₂' }, { en: '↓ HCO₃⁻ (renal — slow)', ar: '↓ HCO₃⁻ (كلوي — بطيء)' } ]
          ]
        },
        {
          type: 'card', hy: '★ منهج قراءة غازات الدم (ABG)',
          title: { en: 'A systematic ABG approach', ar: 'منهج منظّم لقراءة ABG' },
          blocks: [
            { type: 'ordered-list', items: [
              { en: 'Look at <strong>pH</strong> → acidemia (&lt;7.35) or alkalemia (&gt;7.45)?', ar: 'انظر إلى <strong>pH</strong> → حُماض (&lt;7.35) أم قُلاء (&gt;7.45)؟' },
              { en: 'Identify the <strong>primary driver</strong>: is the abnormality explained by <strong>PaCO₂</strong> (respiratory) or <strong>HCO₃⁻</strong> (metabolic)?', ar: 'حدّد <strong>المحرّك الأولي</strong>: هل يُفسَّر الشذوذ بـ<strong>PaCO₂</strong> (تنفّسي) أم <strong>HCO₃⁻</strong> (استقلابي)؟' },
              { en: 'Check <strong>compensation</strong>: respiratory compensation is fast (minutes), renal/metabolic compensation is slow (hours–days). If the "compensation" over-/undershoots, suspect a <strong>mixed disorder</strong>.', ar: 'افحص <strong>التعويض</strong>: التعويض التنفّسي سريع (دقائق)، والكلوي/الاستقلابي بطيء (ساعات–أيام). وإن جاوز «التعويض» الحدّ أو قصُر عنه، فاشتبه باضطراب <strong>مختلط</strong>.' },
              { en: 'For metabolic acidosis, compute the <strong>anion gap</strong>.', ar: 'وفي الحُماض الاستقلابي، احسب <strong>الفجوة الأنيونية</strong>.' }
            ]}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ الفجوة الأنيونية',
          title: { en: 'Anion gap', ar: 'الفجوة الأنيونية' },
          blocks: [
            { type: 'paragraph', html: {
              en: '<strong>Anion gap = Na⁺ − (Cl⁻ + HCO₃⁻)</strong> (normal ≈ 8–12 mEq/L). It splits metabolic acidosis into high-gap (added unmeasured acid) vs normal-gap (HCO₃⁻ loss / chloride gain).',
              ar: '<strong>الفجوة الأنيونية = Na⁺ − (Cl⁻ + HCO₃⁻)</strong> (الطبيعي ≈ 8–12 مكافئ/ل). تفصل الحُماض الاستقلابي إلى مرتفع الفجوة (حمض غير مقيس مُضاف) مقابل طبيعي الفجوة (فقد HCO₃⁻ / اكتساب كلوريد).'
            }},
            { type: 'compare-grid', cards: [
              { variant: 'malignant', title: { en: 'High anion gap (MUDPILES)', ar: 'فجوة مرتفعة (MUDPILES)' },
                blocks: [{ type: 'paragraph', html: {
                  en: '<strong>M</strong>ethanol, <strong>U</strong>remia, <strong>D</strong>KA/ketoacidosis, <strong>P</strong>ropylene glycol, <strong>I</strong>ron/<strong>I</strong>NH, <strong>L</strong>actic acidosis, <strong>E</strong>thylene glycol, <strong>S</strong>alicylates. In surgery/shock the classic one is <strong>lactic acidosis</strong> from tissue hypoperfusion (a wide gap between measured and calculated osmolality points to toxic alcohols).',
                  ar: 'ميثانول، بولينا، الحُماض الكيتوني السكري، بروبيلين غليكول، حديد/INH، الحُماض اللبني، إيثيلين غليكول، ساليسيلات. وفي الجراحة/الصدمة الكلاسيكي هو <strong>الحُماض اللبني</strong> من نقص تروية النسج (وفجوة واسعة بين الأسمولالية المقيسة والمحسوبة تشير للكحولات السامّة).'
                } }] },
              { variant: 'benign', title: { en: 'Normal anion gap (hyperchloremic)', ar: 'فجوة طبيعية (فرط كلوري)' },
                blocks: [{ type: 'paragraph', html: {
                  en: 'Bicarbonate loss or chloride gain: <strong>diarrhea</strong> (GI HCO₃⁻ loss), <strong>renal tubular acidosis</strong>, and <strong>large-volume normal saline</strong> (the dilutional hyperchloremic acidosis discussed under crystalloids).',
                  ar: 'فقد بيكربونات أو اكتساب كلوريد: <strong>الإسهال</strong> (فقد HCO₃⁻ هضمي)، <strong>الحُماض النبيبي الكلوي</strong>، و<strong>السالين الطبيعي بكميات كبيرة</strong> (الحُماض فرط الكلوري التمديدي المذكور في البلّورانيات).'
                } }] }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'warning', hy: '★ أمثلة جراحية',
          html: {
            en: 'Surgical correlates from this chapter: <strong>lactic (high-gap) acidosis</strong> = tissue hypoperfusion/shock — treat the cause (restore perfusion), not just the number (Hb off-loads O₂ more easily when acidotic, so mild acidosis may even protect cells). <strong>Vomiting / NG suction → hypochloremic, hypokalemic metabolic alkalosis</strong> ("contraction alkalosis"), for which <strong>normal saline is the ideal fluid</strong>. <strong>Mafenide-type carbonic-anhydrase effects, hypophosphatemia from respiratory alkalosis, and milk-alkali syndrome (metabolic alkalosis)</strong> show how electrolytes and acid–base intertwine.',
            ar: 'مقابلات جراحية من هذا الفصل: <strong>الحُماض اللبني (مرتفع الفجوة)</strong> = نقص تروية النسج/الصدمة — عالِج السبب (استعادة التروية) لا الرقم فقط (الخضاب يُحرّر O₂ أسهل في الحُماض، فقد يحمي حُماضٌ خفيفٌ الخلايا). و<strong>الإقياء / الشفط الأنفي المعدي → قُلاء استقلابي ناقص الكلور والبوتاسيوم</strong> («قُلاء التقلّص»)، و<strong>السالين الطبيعي هو السائل المثالي له</strong>. و<strong>تأثيرات مثبّطات أنهيدراز الكربون، ونقص الفوسفات من القُلاء التنفّسي، ومتلازمة الحليب-القلوي (قُلاء استقلابي)</strong> تُظهر تشابك الشوارد مع التوازن الحمضي القلوي.'
          }
        }
      ]
    }
  ],

  /* ===== أهم النقاط (مراجعة سريعة) — تظهر في كل النسخ ===== */
  keypoints: {
    center: { en: 'Fluids, Electrolytes & Acid–Base (full)', ar: 'السوائل والشوارد والحمضي القلوي (كامل)' },
    branches: [
      { icon: '🧫', title: { en: 'Compartments & osmosis', ar: 'الأقسام والتناضح' }, items: [
        { en: '60–40–20: TBW 60%, ICF ≈ 30–40% (⅔ TBW), ECF 20% (⅓; plasma ~5–7%)', ar: '60-40-20: TBW 60%، ICF ≈ 30–40% (ثُلثا TBW)، ECF 20% (⅓؛ بلازما ~5–7%)' },
        { en: 'ICF cations K⁺/Mg²⁺; ECF cation Na⁺. Osm = 2Na + Glu/18 + BUN/2.8', ar: 'كاتيونات ICF: K⁺/Mg²⁺؛ كاتيون ECF: Na⁺. الأسمولالية = 2Na + Glu/18 + BUN/2.8' },
        { en: 'Particle NUMBER (not size) drives water → PRBCs push water OUT', ar: 'عددُ الجزيئات (لا حجمها) يحكم الماء → PRBCs تدفع الماء للخارج' }
      ]},
      { icon: '💉', title: { en: 'IV fluids', ar: 'السوائل الوريدية' }, items: [
        { en: 'NS Na/Cl 154 → hyperchloremic non-gap acidosis; ideal for vomiting/contraction alkalosis', ar: 'NS صوديوم/كلور 154 → حُماض فرط كلوري بلا فجوة؛ مثالي للإقياء/قُلاء التقلّص' },
        { en: 'LR (Na130,K4,Ca3,lactate28) least Cl; Plasma-Lyte has Mg (caution renal). HTS: Na controls IV volume', ar: 'LR (Na130،K4،Ca3،لاكتات28) أقل كلوريد؛ Plasma-Lyte فيه Mg (حذر كلوي). HTS: الصوديوم يتحكّم بالحجم الوعائي' },
        { en: 'Albumin = reference colloid (SAFE: no benefit); starches → AKI/coagulopathy', ar: 'الألبومين = الغرواني المرجعي (SAFE: بلا فائدة)؛ النشويات → أذية كلوية/اعتلال تخثّر' }
      ]},
      { icon: '🧮', title: { en: 'Maintenance', ar: 'الصيانة' }, items: [
        { en: '4–2–1 rule (45 kg→85, 73 kg→113 mL/h); adult shortcut 40+weight', ar: 'قاعدة 4-2-1 (45كغ→85، 73كغ→113 مل/سا)؛ اختصار البالغ 40+الوزن' },
        { en: 'Oliguria <400 mL/24h (0.24 mL/kg/h); over-hydration NOT harmless', ar: 'قلة البول <400 مل/24سا (0.24 مل/كغ/سا)؛ فرط الترطيب ليس بلا ضرر' }
      ]},
      { icon: '🧂', title: { en: 'Sodium', ar: 'الصوديوم' }, items: [
        { en: 'Na 135–145; corrected Na +1.6/100 glucose; iatrogenic = top cause of hypoNa', ar: 'Na 135–145؛ المُصحَّح +1.6/100 غلوكوز؛ علاجي المنشأ = أشيع سبب لنقص Na' },
        { en: 'Change ≤8 mEq/day. Over-rapid: chronic hypoNa → osmotic demyelination; hyperNa → cerebral edema', ar: 'التغيّر ≤8 مكافئ/يوم. السريع: نقص Na مزمن → فك ميالين أسموزي؛ فرط Na → وذمة دماغية' },
        { en: 'SIADH (euvolemic, urine osm>300) → water restrict; central DI → DDAVP', ar: 'SIADH (سويّ الحجم، أسمولالية بول>300) → تقييد ماء؛ DI مركزي → DDAVP' }
      ]},
      { icon: '🍌', title: { en: 'Potassium', ar: 'البوتاسيوم' }, items: [
        { en: 'HyperK ECG peaked T→wide QRS; Ca FIRST (protects), then insulin/glucose+bicarb, then resin/dialysis', ar: 'فرط K: T مدبّب→QRS عريض؛ الكالسيوم أولاً (يحمي)، ثم إنسولين/غلوكوز+بيكربونات، ثم راتنج/تحال' },
        { en: 'HypoK: flat T + U waves; refractory until Mg corrected; replace K before bicarb', ar: 'نقص K: T مسطّح + موجات U؛ عصيّ حتى تصحيح Mg؛ عوّض K قبل البيكربونات' },
        { en: 'IV K >10 mEq/h needs monitoring; emergency ≤40 mEq/h central', ar: 'K وريدي >10 مكافئ/سا يحتاج مراقبة؛ طوارئ ≤40 مكافئ/سا مركزي' }
      ]},
      { icon: '🦴', title: { en: 'Ca / Mg / PO₄ & acid–base', ar: 'Ca/Mg/PO₄ والحمضي القلوي' }, items: [
        { en: 'HypoCa: tetany, ↑QT (post-thyroid, citrate, pancreatitis); Ca gluconate, never w/ bicarb/PO₄', ar: 'نقص Ca: تكزّز، ↑QT (بعد الدرق، سترات، بنكرياس)؛ غلوكونات كالسيوم، لا مع بيكربونات/فوسفات' },
        { en: 'HypoMg → refractory hypoK + torsades; HypoPO₄ = hallmark of refeeding (2,3-DPG↓)', ar: 'نقص Mg → نقص K عصيّ + توردّ؛ نقص PO₄ = سمة إعادة التغذية (2,3-DPG↓)' },
        { en: 'Anion gap = Na−(Cl+HCO₃); high = MUDPILES (lactate in shock); NG suction → hypoCl hypoK alkalosis', ar: 'الفجوة = Na−(Cl+HCO₃)؛ مرتفعة = MUDPILES (لاكتات بالصدمة)؛ شفط أنفي معدي → قُلاء ناقص الكلور والبوتاسيوم' }
      ]}
    ]
  },

  /* ===================== بنك الأسئلة ===================== */
  quizMeta: {
    title: 'بنك أسئلة — السوائل والشوارد والتوازن الحمضي القلوي (كامل)',
    intro: 'أسئلة شاملة عالية العائد على كامل النصف السوائلي/الشواردي/الحمضي القلوي من فصل 33. اختر الإجابة ليظهر التفسير.'
  },
  quiz: [
    {
      type: 'اختيار من متعدد', category: 'سوائل الجسم',
      q: 'في الرجل البالغ النموذجي، يشكّل السائل داخل الخلوي (ICF) تقريباً أي نسبة من وزن الجسم، وكم حصّته من ماء الجسم الكلي؟',
      options: ['20% من الوزن، ثلث TBW', '40% من الوزن، ثلثا TBW', '60% من الوزن، كامل TBW', '5–7% من الوزن، سدس TBW'],
      correct: 1,
      exp: 'قاعدة 60-40-20: TBW ≈ 60% من الوزن، ICF ≈ 30–40% (ثلثا TBW)، ECF ≈ 20% (ثلث TBW). والحجم داخل الوعائي/البلازما ~5–7% من الوزن (سدس TBW). والكاتيون داخل الخلية K⁺/Mg²⁺، وخارجها Na⁺.'
    },
    {
      type: 'اختيار من متعدد', category: 'التناضح',
      q: 'نقل وحدة كريات حمراء مكدّسة (PRBCs) يؤدّي فيزيولوجياً إلى:',
      options: [
        'دخول الماء إلى الأوعية لأن الهيماتوكريت عالٍ',
        'خروج الماء من الأوعية لأن عدد الجزيئات الأسموزية في الحجم ينخفض',
        'لا تأثير على حركة الماء',
        'ارتفاع الأسمولالية داخل الوعائية'
      ],
      correct: 1,
      exp: 'عددُ الجزيئات لا حجمها هو ما يحكم الماء. الكرية الحمراء تُحسَب جزيئاً أسموزياً واحداً، فعددها في الحجم أقل من بروتينات الدم → ينخفض عدد الجزيئات الأسموزية داخل الوعاء فيُدفَع الماء خارجاً (يساعد ارتفاع الضغط الحُلولي العابر بعد النقل).'
    },
    {
      type: 'اختيار من متعدد', category: 'السوائل الوريدية',
      q: 'إعطاء كميات كبيرة من السالين الطبيعي 0.9% يسبّب أي اضطراب حمضي قلوي، وما آليته؟',
      options: [
        'قُلاء استقلابي بسبب اللاكتات',
        'حُماض استقلابي فرط كلوري بفجوة أنيونية طبيعية، بتمديد البيكربونات',
        'حُماض بفجوة أنيونية مرتفعة بسبب اللبنات',
        'حُماض تنفّسي'
      ],
      correct: 1,
      exp: 'الحمل الكلوري العالي (Cl 154) يُمدّد HCO₃⁻ المصل (يتبادل Cl⁻/HCO₃⁻ للحياد الكهربائي) → حُماض استقلابي فرط كلوري بفجوة أنيونية طبيعية. وهو يُربك التفسير غالباً دون أذى مُثبَت، والسالين مثالي لمريض الإقياء/قُلاء التقلّص.'
    },
    {
      type: 'اختيار من متعدد', category: 'السوائل الوريدية',
      q: 'من جدول تركيب البلّورانيات، أي عبارة صحيحة؟',
      options: [
        'رينغر اللاكتات يحوي أعلى كلوريد بين البلّورانيات',
        'Plasma-Lyte يحوي مغنيزيوم ويجب الحذر منه في الفشل الكلوي',
        'السالين الطبيعي يحوي كالسيوم وبوتاسيوم',
        'D5W يحوي صوديوم 130'
      ],
      correct: 1,
      exp: 'Plasma-Lyte (وNormosol) يحوي Mg 3 (دارئات أسيتات 27 + غلوكونات 23) → حذر في الفشل الكلوي. أما LR (Na130،K4،Ca3،Cl109،لاكتات28) فأقل كلوريداً، والسالين Na/Cl 154 بلا K/Ca، وD5W بلا صوديوم.'
    },
    {
      type: 'اختيار من متعدد', category: 'الغروانيات',
      q: 'بخصوص النشويات (hydroxyethyl starch / hetastarch) في الإنتان الشديد:',
      options: [
        'تُحسّن البقيا مقارنةً بالبلّورانيات',
        'تزيد الوفاة في اليوم 90 والحاجة للعلاج البديل الكلوي',
        'الغرواني المرجعي المفضّل',
        'بلا أي تأثير على التخثّر'
      ],
      correct: 1,
      exp: 'النشا 130/0.4 في الإنتان الشديد زاد الوفاة في اليوم 90 والحاجة للعلاج البديل الكلوي مقابل خلات رينغر، ويرتبط بأذية كلوية واعتلال تخثّر. الألبومين هو الغرواني المرجعي (تجربة SAFE: 4% آمن لكن بلا فائدة على البقيا).'
    },
    {
      type: 'اختيار من متعدد', category: 'سوائل الصيانة',
      q: 'حسب قاعدة 4-2-1، كم سائل الصيانة بالساعة لمريض وزنه 45 كغ؟',
      options: ['85 مل/سا', '110 مل/سا', '45 مل/سا', '180 مل/سا'],
      correct: 0,
      exp: '4×10 + 2×10 + 1×25 = 40 + 20 + 25 = 85 مل/سا. (ولمريض 73 كغ: 40+20+53 = 113 مل/سا، ويوافق اختصار البالغين «40 + الوزن» للوزن >40 كغ.)'
    },
    {
      type: 'اختيار من متعدد', category: 'الكظر والهرمونات',
      q: 'الألدوستيرون يُفرَز استجابةً للأنجيوتنسين II وفرط البوتاسيوم، وأثره الكلوي هو:',
      options: [
        'حبس البوتاسيوم وطرح الصوديوم',
        'حبس الصوديوم وطرح البوتاسيوم',
        'طرح الصوديوم والبوتاسيوم معاً',
        'حبس الماء فقط دون تأثير على الشوارد'
      ],
      correct: 1,
      exp: 'الألدوستيرون قشراني معدني يزيد إعادة امتصاص الصوديوم وإطراح البوتاسيوم. ولذا يُظهر القصور الكظري (عوز ألدوستيرون) فرط بوتاسيوم ونقص صوديوم وحُماضاً و↑كرياتينين.'
    },
    {
      type: 'اختيار من متعدد', category: 'ADH وDI/SIADH',
      q: 'مريض سويّ الحجم لديه نقص صوديوم، أسمولالية مصل 260، أسمولالية بول 320، وصوديوم بول 30. التشخيص الأرجح:',
      options: ['البيلة التفهة (DI)', 'متلازمة إفراز ADH غير الملائم (SIADH)', 'القصور الكظري', 'فرط الكالسيوم'],
      correct: 1,
      exp: 'SIADH: فرط ترطيب بـADH زائد في مريض سويّ الحجم → أسمولالية بول مرتفعة (>300) رغم أسمولالية مصل منخفضة (<270)، وصوديوم بول >20. العلاج تقييد الماء. ويُميَّز عن القصور الكظري الذي فيه فرط بوتاسيوم. أما DI فبول مُمدّد (أسمولالية ~100) مع فرط صوديوم.'
    },
    {
      type: 'صح/خطأ', category: 'الصوديوم',
      q: 'التصحيح السريع جداً لنقص صوديوم الدم المزمن قد يسبّب متلازمة فك الميالين الأسموزي، ولا ينبغي تغيير الصوديوم أكثر من 8 مكافئ/ل في اليوم.',
      options: ['صح', 'خطأ'],
      correct: 0,
      exp: 'صح. لا تُغيّر Na⁺ أكثر من 8 مكافئ/يوم. الرفع السريع لنقص الصوديوم المزمن → فك ميالين أسموزي (انحلال ميالين الجسر)؛ والخفض السريع لفرط الصوديوم → وذمة دماغية (حاد ≤1–2 مكافئ/سا، مزمن ≤0.5 مكافئ/سا).'
    },
    {
      type: 'اختيار من متعدد', category: 'الصوديوم',
      q: 'مريض سكري بغلوكوز 600 ملغ/دل وصوديوم مقيس 130. ما الصوديوم المُصحَّح تقريباً، وما التدبير؟',
      options: [
        '130 — لا تصحيح، أعطِ سالين مفرط التوتر',
        'نحو 138 — لا علاج نوعي سوى معالجة فرط السكر',
        '122 — صحّح الصوديوم بسرعة',
        '145 — قيّد الماء'
      ],
      correct: 1,
      exp: 'الصوديوم ينخفض 1.6 مكافئ/ل لكل 100 ملغ/دل غلوكوز فوق 100: (600−100)/100 × 1.6 = 8 → المُصحَّح ≈ 130+8 = 138 (طبيعي). نقص صوديوم انتقالي (كاذب) بلا تغيّر صافٍ في ماء الجسم → عالِج فرط السكر فقط فيعود الصوديوم تلقائياً.'
    },
    {
      type: 'اختيار من متعدد', category: 'البوتاسيوم',
      q: 'في فرط بوتاسيوم شديد مع فقد موجة P واتساع QRS، حسب خوارزمية التدبير، أول خطوة هي:',
      options: [
        'إنسولين + غلوكوز',
        'غلوكونات الكالسيوم (أو كلوريد الكالسيوم) وريدياً',
        'بوليستيرين سلفونات الصوديوم',
        'بيكربونات الصوديوم'
      ],
      correct: 1,
      exp: 'الكالسيوم أولاً (10 مل CaCl₂ 10% خلال 10 د أو 10 مل غلوكونات كالسيوم 10% خلال 3–5 د): يُضادّ إزالة استقطاب الغشاء ويحمي القلب فوراً دون أن يخفض K⁺. ثم الإدخال للخلايا (بيكربونات 50–100 مكافئ، و50 مل D50W + 10 وحدات إنسولين)، ثم الإخراج (راتنج/مدرّ/تحال).'
    },
    {
      type: 'اختيار من متعدد', category: 'البوتاسيوم',
      q: 'مريض بنقص بوتاسيوم عصيّ على التعويض رغم إعطاء كميات وافرة من البوتاسيوم. الإجراء الأهم:',
      options: ['زيادة معدّل البوتاسيوم الوريدي فوق 40 مكافئ/سا', 'تعويض المغنيزيوم', 'إعطاء بيكربونات', 'إيقاف البوتاسيوم'],
      correct: 1,
      exp: 'نقص المغنيزيوم يُحدِث إهدار بوتاسيوم كلوياً عصيّاً (Mg عامل مرافق لاقتناص K⁺ ولمضخة Na⁺/K⁺-ATPase). يجب ملء المغنيزيوم أولاً. كما تُصحَّح هيبوكاليميا قبل إعطاء البيكربونات في الحُماض.'
    },
    {
      type: 'اختيار من متعدد', category: 'الكالسيوم',
      q: 'بخصوص الكالسيوم المصل، أي عبارة صحيحة؟',
      options: [
        'الحُماض ينقص الكالسيوم المتأيّن والقُلاء يزيده',
        'الحُماض يزيد الكالسيوم المتأيّن والقُلاء ينقصه',
        'الكالسيوم المتأيّن يشكّل >80% من الكلي',
        'تصحيح الألبومين: ينقص الكالسيوم 0.8 لكل زيادة 1 غ/دل ألبومين'
      ],
      correct: 1,
      exp: 'الحُماض يقلّل ارتباط الكالسيوم بالألبومين → ↑المتأيّن؛ والقُلاء يزيد الارتباط → ↓المتأيّن (لذا فرط التهوية يُفاقم نقص الكالسيوم). المتأيّن ~45% من الكلي. والتصحيح: المُصحَّح = المقيس + 0.8×(4 − الألبومين)، أي يرتفع المُصحَّح كلما انخفض الألبومين.'
    },
    {
      type: 'اختيار من متعدد', category: 'الكالسيوم',
      q: 'عند إعطاء غلوكونات الكالسيوم الوريدي لنقص كلس عرضي حاد، أي مبدأ صحيح؟',
      options: [
        'يُفضّل كلوريد الكالسيوم لأنه أقل نخراً عند التسرّب',
        'يُمزَج مع البيكربونات في نفس الخط لتسريع التصحيح',
        'غلوكونات الكالسيوم مفضّلة (أقل نخراً)، ولا يُمزَج مع بيكربونات أو فوسفات',
        'يُعطى أول 1–2 غ دفعة سريعة خلال أقل من دقيقة'
      ],
      correct: 2,
      exp: 'غلوكونات الكالسيوم مفضّلة على الكلوريد (نخر نسيجي أقل عند التسرّب). أعطِ أول 100–200 ملغ كالسيوم عنصري (1–2 غ غلوكونات) خلال 10–20 دقيقة (الأسرع → توقّف قلب) ثم تسريب 0.5–1.5 ملغ/كغ/سا. ولا يُمزَج مع بيكربونات أو فوسفات (ملح غير منحلّ) — خط منفصل. وصحّح المغنيزيوم دائماً.'
    },
    {
      type: 'اختيار من متعدد', category: 'الكالسيوم',
      q: 'السبب الأشيع لفرط كالسيوم الدم إجمالاً، والأشيع لدى المرضى المنوّمين، على الترتيب:',
      options: [
        'الخباثة ثم فرط جارات الدرق الأولي',
        'فرط جارات الدرق الأولي (≈90%) ثم الخباثة',
        'متلازمة الحليب-القلوي ثم الثيازيدات',
        'عدم الحركة ثم فيتامين D'
      ],
      correct: 1,
      exp: 'فرط جارات الدرق الأولي هو الأشيع إجمالاً (~90%؛ 85% ورم غدّي مفرد)، والخباثة الأشيع في المنوّمين (الثدي الأكثر؛ وHHM عبر PTHrP ~80% من فرط كلس الخباثة). والعلاج: سالين ثم مدرّ عروة، وبِسفوسفونات للنوبة، وكالسيتونين للتحكّم السريع.'
    },
    {
      type: 'اختيار من متعدد', category: 'المغنيزيوم',
      q: 'مريض في العناية لديه نوبة توردّ الذؤابات (torsades de pointes). العلاج الموصى به:',
      options: ['كلوريد البوتاسيوم 40 مكافئ', '1–2 غ كبريتات المغنيزيوم وريدياً خلال 5 دقائق', 'غلوكونات الكالسيوم 10%', 'بيكربونات الصوديوم'],
      correct: 1,
      exp: 'توصي ACC/AHA بـ1–2 غ MgSO₄ وريدياً خلال 5 دقائق للتوردّ. ونقص المغنيزيوم يرتبط بنقص البوتاسيوم العصيّ وبلانظميات بطينية؛ والملء العام: 8–12 غ MgSO₄ في أول 24 سا ثم 4–6 غ/يوم 3–4 أيام (1 غ MgSO₄ = 0.1 غ Mg عنصري).'
    },
    {
      type: 'اختيار من متعدد', category: 'المغنيزيوم',
      q: 'فرط المغنيزيوم الشديد (غالباً في الفشل الكلوي) يتظاهر بكل ما يلي عدا:',
      options: [
        'فقد المنعكسات الوترية العميقة ثم شلل رخو وانقطاع نفس',
        'بطء قلب وإطالة PR/QRS/QT',
        'موجات T مدبّبة وفرط منعكسات',
        'حدقتان ثابتتان متوسّعتان تحاكيان الانفتاق، وعِلّوص'
      ],
      correct: 2,
      exp: 'فرط المغنيزيوم يُحدِث فقد المنعكسات (لا فرطها) وشللاً رخواً وانقطاع نفس، وعِلّوصاً واحتباس بول، وحدقتين ثابتتين متوسّعتين، وبطء قلب وإطالة PR/QRS/QT. والعلاج: كالسيوم لتثبيت القلب + سالين + مدرّات، والتحال في الفشل الكلوي.'
    },
    {
      type: 'اختيار من متعدد', category: 'الفوسفات',
      q: 'السمة المخبرية الرئيسية لمتلازمة إعادة التغذية (refeeding syndrome) هي:',
      options: ['فرط الفوسفات', 'نقص الفوسفات', 'فرط الكالسيوم', 'فرط الصوديوم'],
      correct: 1,
      exp: 'نقص الفوسفات هو السمة الرئيسية لإعادة التغذية (مع نقص مغنيزيوم وبوتاسيوم وعوز ثيامين). ونقص الفوسفات يُحدِث انزياحاً يسارياً لمنحنى الأوكسي هيموغلوبين (نضوب 2,3-DPG) وخلل حجاب → فطام مطوّل. الوقاية: إعادة تغذية بطيئة وتعويض شوارد حذِر.'
    },
    {
      type: 'صح/خطأ', category: 'الفوسفات',
      q: 'في فرط الفوسفات الحاد المصحوب بنقص كالسيوم، يجب تصحيح الكالسيوم فوراً قبل معالجة الفوسفات.',
      options: ['صح', 'خطأ'],
      correct: 1,
      exp: 'خطأ. الفرط الحاد للفوسفات قد يُحدِث نقص كلس مهمّاً، ولا يُصحَّح الكالسيوم حتى تُعالَج الفوسفات أولاً. والتدبير: بلّوراني لتعزيز الإطراح (قد يُفاقم نقص الكلس — راقب) ± أسيتازولاميد، وتحال في الخلل الكلوي.'
    },
    {
      type: 'اختيار من متعدد', category: 'التوازن الحمضي القلوي',
      q: 'مريض صدمة لديه حُماض استقلابي بفجوة أنيونية مرتفعة. الأرجح والأهم في التدبير:',
      options: [
        'الحُماض اللبني؛ والأهم استعادة التروية لا تصحيح الرقم فقط',
        'الإسهال؛ يُعالَج ببيكربونات فقط',
        'سالين طبيعي بكثرة؛ يُعالَج بمزيد من السالين',
        'الحُماض النبيبي الكلوي؛ لا يحتاج تدبيراً'
      ],
      correct: 0,
      exp: 'في الصدمة/الجراحة، الفجوة المرتفعة كلاسيكياً = الحُماض اللبني (ضمن MUDPILES) من نقص تروية النسج → عالِج السبب (استعادة التروية) لا الرقم فقط. الإسهال والسالين الكثير والحُماض النبيبي تعطي فجوة طبيعية (فرط كلوري).'
    },
    {
      type: 'اختيار من متعدد', category: 'التوازن الحمضي القلوي',
      q: 'الشفط الأنفي المعدي المطوّل أو الإقياء يسبّب كلاسيكياً أي اضطراب، وما السائل المثالي لتعويضه؟',
      options: [
        'حُماض فرط كلوري؛ والمثالي LR',
        'قُلاء استقلابي ناقص الكلور والبوتاسيوم؛ والمثالي السالين الطبيعي',
        'حُماض تنفّسي؛ والمثالي D5W',
        'قُلاء تنفّسي؛ والمثالي Plasma-Lyte'
      ],
      correct: 1,
      exp: 'فقد H⁺ وCl⁻ وK⁺ عبر الشفط/الإقياء → قُلاء استقلابي ناقص الكلور والبوتاسيوم («قُلاء التقلّص»). والسالين الطبيعي 0.9% هو السائل المثالي للتعويض (مع تعويض البوتاسيوم).'
    },
    {
      type: 'اختيار من متعدد', category: 'الكالسيوم',
      q: 'مريض فرط كلس بسبب لمفومة لاهودجكين. الآلية الأرجح والعلاج المميّز:',
      options: [
        'PTHrP؛ ويُعالَج بالبِسفوسفونات حصراً',
        'فرط إنتاج الكالسيتريول من خلايا الورم؛ ويستجيب جيداً للكورتيكوستيرويدات',
        'فرط جارات درق أولي؛ ويحتاج استئصال غدة',
        'متلازمة الحليب-القلوي؛ يُعالَج بإيقاف مضادات الحموضة'
      ],
      correct: 1,
      exp: 'فرط الكلس في هودجكين وثُلث اللاهودجكين يقوده فرط إنتاج الكالسيتريول (1,25-(OH)₂D) من خلايا الورم → يستجيب جيداً للكورتيكوستيرويدات. أما HHM (PTHrP) فيُحدِث فرط كلس بولي ملحوظاً وكالسيتريولاً منخفضاً وفوسفاتازاً قلوياً طبيعياً (يُحرّض الارتشاف العظمي فقط)، بخلاف PTH الذي يُحرّض الارتشاف والتشكّل ويرفع الكالسيتريول.'
    },
    {
      type: 'اختيار من متعدد', category: 'الكالسيوم/الفوسفات',
      q: 'بعد بدء العلاج الكيماوي للمفومة كبيرة العبء، تظهر متلازمة انحلال الورم (tumor lysis). أي مجموعة شذوذات شواردية تتوقّعها؟',
      options: [
        'فرط كلس + نقص فوسفات + نقص بوتاسيوم',
        'نقص كلس + فرط فوسفات + فرط حمض بول + فرط بوتاسيوم',
        'فرط صوديوم + نقص مغنيزيوم فقط',
        'قُلاء استقلابي معزول'
      ],
      correct: 1,
      exp: 'انحلال الورم رباعيّة كلاسيكية: نقص كلس + فرط فوسفات + فرط حمض بول + فرط بوتاسيوم (من تحرّر محتوى الخلايا). والفشل الكلوي الحاد المرافق يمنع التصحيح التلقائي، فقد يكون التحال الإسعافي الوسيلة الوحيدة. ولا يُصحَّح الكالسيوم قبل معالجة فرط الفوسفات.'
    }
  ]
};
