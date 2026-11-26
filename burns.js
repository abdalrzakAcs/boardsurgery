/* ============================================================
   الحروق (Burns) — تغطية شاملة كاملة
   المصدر: Sabiston Textbook of Surgery, 22nd ed., Chapter 43
   المؤلفان: Steven A. Kahn & Steven E. Wolf
   ------------------------------------------------------------
   تغطية كاملة لكل أقسام الفصل وكل حقيقة فيه — بلا حذف ولا اختصار —
   بصياغة منظّمة (نوطة/جداول) من إنشائي، لا نسخ حرفي. ثنائية اللغة.
   ============================================================ */
window.LECTURE_DATA = {
  meta: {
    pageTitle: 'الحروق (Burns) — تغطية كاملة — البورد الجراحي',
    brand: 'M Y · E X A M S',
    title: 'الحروق — تغطية كاملة',
    subtitle: 'Burns · Sabiston فصل 43 · Kahn & Wolf · (وزن الامتحان 5%)',
    metaItems: [
      { icon: '🔥', text: 'فصل 43 — كامل' },
      { icon: '📊', text: 'كل الأقسام والجداول' },
      { icon: '🌐', text: 'إنكليزي ↔ عربي' }
    ],
    footer: {
      brand: 'M Y · E X A M S',
      line1: 'منصة تحضير البورد الجراحي',
      line2: 'المصدر: Sabiston Textbook of Surgery, 22nd ed., Ch.43 — تغطية كاملة مُعاد صياغتها للأغراض التعليمية'
    }
  },

  tabs: [
    { id: 'intro',       icon: '📌', label: { en: 'Intro & Epidemiology', ar: 'مقدمة ووبائيات' } },
    { id: 'units',       icon: '🏥', label: { en: 'Burn Units & Referral', ar: 'الوحدات والتحويل' } },
    { id: 'local',       icon: '🔬', label: { en: 'Local Pathophysiology', ar: 'الإمراض الموضعي' } },
    { id: 'systemic',    icon: '🌡️', label: { en: 'Systemic Response', ar: 'الاستجابة الجهازية' } },
    { id: 'size',        icon: '📐', label: { en: 'Depth & Size', ar: 'العمق والمساحة' } },
    { id: 'initial',     icon: '🚑', label: { en: 'Initial & Prehospital', ar: 'التدبير الأولي' } },
    { id: 'resus',       icon: '💧', label: { en: 'Resuscitation & Escharotomy', ar: 'الإنعاش وبضع الجَلَبة' } },
    { id: 'inhalation',  icon: '🫁', label: { en: 'Inhalation Injury', ar: 'إصابة الاستنشاق' } },
    { id: 'wound',       icon: '🧴', label: { en: 'Wound Care & Antimicrobials', ar: 'العناية والمضادات' } },
    { id: 'surgery',     icon: '🔪', label: { en: 'Excision, Grafts & Substitutes', ar: 'الاستئصال والتطعيم والبدائل' } },
    { id: 'complications',icon: '⚠️', label: { en: 'Complications & Nutrition', ar: 'المضاعفات والتغذية' } },
    { id: 'special',     icon: '⚡', label: { en: 'Electrical · Chemical · Friction', ar: 'كهربائية · كيميائية · احتكاكية' } },
    { id: 'quiz',        icon: '📝', label: { en: 'Question Bank', ar: 'بنك الأسئلة' } }
  ],

  keypoints: {
    center: { en: 'Burns (full)', ar: 'الحروق (كامل)' },
    branches: [
      { icon: '📊', title: { en: 'Epidemiology', ar: 'الوبائيات' }, items: [
        { en: 'US 2020: ~290,000 burns, 4000 deaths (1.4%); ~40,000 admitted/yr', ar: 'أمريكا 2020: ~290,000 حرق، 4000 وفاة (1.4%)؛ ~40,000 قبول/سنة' },
        { en: 'LD50 = 55% TBSA; Baux (age+%TBSA) LD50≈105, LD90≈130', ar: 'الجرعة المميتة 50 = 55% TBSA؛ Baux (عمر+%TBSA) LD50≈105، LD90≈130' }
      ]},
      { icon: '📐', title: { en: 'Depth & size', ar: 'العمق والمساحة' }, items: [
        { en: 'Superficial / superficial- & deep-partial / full-thickness', ar: 'سطحي / جزئي سطحي وعميق / كامل الثخانة' },
        { en: 'Rule of Nines · palm 1% · Berkow (peds)', ar: 'قاعدة التسعات · الكفّ 1% · Berkow (أطفال)' }
      ]},
      { icon: '💧', title: { en: 'Resuscitation', ar: 'الإنعاش' }, items: [
        { en: 'Parkland 4 mL/kg/%TBSA LR; ½ in first 8 h; UOP 0.5 (1 peds) mL/kg/h', ar: 'Parkland 4 مل/كغ/%TBSA؛ النصف بأول 8 سا؛ بول 0.5 (1 أطفال) مل/كغ/سا' },
        { en: 'Brooke 2 mL/kg/%TBSA · escharotomy if pressure >30 mmHg', ar: 'Brooke 2 مل/كغ/%TBSA · بضع جَلَبة إذا الضغط >30 ملم زئبق' }
      ]},
      { icon: '🫁', title: { en: 'Inhalation', ar: 'الاستنشاق' }, items: [
        { en: 'Bronchoscopy = dx; CO binds Hgb 200×, Tx 100% O₂; cyanide→hydroxocobalamin', ar: 'تنظير قصبي = تشخيص؛ CO يرتبط 200×، علاج O₂ 100%؛ سيانيد→هيدروكسوكوبالامين' },
        { en: 'Intubate early if >40% TBSA', ar: 'تنبيب باكر إذا >40% TBSA' }
      ]},
      { icon: '🔪', title: { en: 'Surgery', ar: 'الجراحة' }, items: [
        { en: 'Early excision + autograft; "no advantage to unexcised eschar"', ar: 'استئصال باكر + طعم ذاتي؛ «لا فائدة من جَلَبة غير مستأصلة»' },
        { en: 'Mafenide penetrates eschar (metabolic acidosis); SSD → leukopenia', ar: 'مافينيد يخترق الجَلَبة (حُماض)؛ SSD → قلة كريات بيض' }
      ]},
      { icon: '⚡', title: { en: 'Special', ar: 'خاصة' }, items: [
        { en: 'Electrical: deep injury, myoglobinuria, cardiac monitoring', ar: 'كهربائي: أذية عميقة، بيلة ميوغلوبينية، مراقبة قلبية' },
        { en: 'Alkali worse than acid; HF acid → Ca gluconate', ar: 'القلوي أسوأ من الحمضي؛ HF → غلوكونات الكالسيوم' }
      ]}
    ]
  },

  sections: [
    /* ===================== 1) المقدمة والوبائيات ===================== */
    {
      id: 'intro',
      title: { en: 'Introduction & Epidemiology', ar: 'المقدمة والوبائيات' },
      intro: { en: 'Source: Sabiston 22e, Ch.43 — Introduction & General Considerations.', ar: 'المصدر: Sabiston ط22، فصل 43 — المقدمة والاعتبارات العامة.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Burn surgery lagged behind other surgical fields for decades. The major leaps — early excision, metabolic management, and dermal templates — came 40–50 years ago; since then only ventilator management and renal support were added, until a recent resurgence driven by better resuscitation and novel skin-replacement technologies (point-of-care autologous skin-cell suspension with 80:1 expansion, enzymatic dermis-sparing excision, and bioengineered skin substitutes). Rehabilitation now starts immediately after injury, not as "aftercare."`,
            ar: `تأخّرت جراحة الحروق عن سائر فروع/تخصّصات الجراحة عقوداً. القفزات الكبرى — الاستئصال المبكر، التدبير الاستقلابي، والقوالب الأدمية — حصلت قبل 40–50 سنة؛ وبعدها أُضيف فقط تدبير التنفّس الآلي والدعم الكلوي، حتى نهضةٍ حديثة قادها تحسين الإنعاش وتقنيات استبدال الجلد الجديدة (تعليق خلايا جلدية ذاتي عند السرير بتوسّع 80:1، استئصال أنزيمي يحفظ الأدمة، وبدائل جلد مُهندَسة حيوياً). والتأهيل اليوم يبدأ فوراً بعد الإصابة لا كـ«رعاية لاحقة».`
          }
        },
        {
          type: 'table', hy: '★ أرقام الوبائيات — احفظها',
          caption: { en: 'Burn epidemiology (United States)', ar: 'وبائيات الحروق (الولايات المتحدة)' },
          headers: [ { en: 'Metric', ar: 'المؤشّر' }, { en: 'Value', ar: 'القيمة' } ],
          rows: [
            [ { en: 'Burns / year (2020)', ar: 'حروق/سنة (2020)' }, { en: '~290,000 (down 43% from 520,000 in 2001)', ar: '~290,000 (انخفاض 43% عن 520,000 في 2001)' } ],
            [ { en: 'Deaths / year', ar: 'وفيات/سنة' }, { en: '~4,000 (overall mortality 1.4%); rising since ~2012, esp. elderly', ar: '~4,000 (وفيات إجمالية 1.4%)؛ ترتفع منذ ~2012، خاصة المسنّين' } ],
            [ { en: 'Inpatient admissions / year', ar: 'قبولات داخلية/سنة' }, { en: '~40,000 (most burns are mild & outpatient)', ar: '~40,000 (معظم الحروق خفيفة وإسعافية)' } ],
            [ { en: 'Total annual cost', ar: 'التكلفة السنوية الكلية' }, { en: '~$5.79 B (medical $2.64B + work-loss/QoL $3.46B)', ar: '~5.79 مليار$ (طبي 2.64 + خسارة عمل/جودة 3.46)' } ],
            [ { en: 'Cost / patient', ar: 'التكلفة/مريض' }, { en: '~$68,000 hospitalization + ~$89,000 after discharge (~$157,000)', ar: '~68,000$ استشفاء + ~89,000$ بعد الخروج (~157,000$)' } ]
          ]
        },
        {
          type: 'paragraph',
          html: {
            en: `Deaths are <strong>bimodal</strong>: immediate, or weeks later from multiple organ failure — paralleling all trauma ("burns is the universal trauma model," Pruitt). About <strong>75% occur at home</strong>, and <strong>75% of burn deaths occur in house fires</strong>, of which cigarette smoking is the single deadliest cause (22%). Toddlers are usually scalded (~60%); young adults are burned by flammable liquids; a notable share of pediatric burns is child abuse. Other risk factors: low socioeconomic status and unsafe environments. Most burns are preventable.`,
            ar: `الوفيات <strong>ثنائية النمط</strong>: فورية، أو بعد أسابيع من فشل الأعضاء المتعدّد — مثل كل الرضوح («الحروق نموذج الرض الكوني»، Pruitt). نحو <strong>75% تحدث في المنزل</strong>، و<strong>75% من وفيات الحروق في حرائق المنازل</strong>، أفتكها تدخين السجائر (22%). الأطفال الصغار يُسلَقون عادةً (~60%)؛ والشباب يُحرَقون بالسوائل القابلة للاشتعال؛ ونسبة معتبرة من حروق الأطفال إساءة معاملة. وعوامل خطر أخرى: تدنّي المستوى الاجتماعي والبيئات غير الآمنة. ومعظم الحروق يمكن الوقاية منها.`
          }
        },
        {
          type: 'table',
          caption: { en: 'Causes & demographics', ar: 'الأسباب والديموغرافيا' },
          headers: [ { en: 'Causes', ar: 'الأسباب' }, { en: 'Age distribution', ar: 'التوزّع العمري' } ],
          rows: [
            [ { en: 'Flame 43% · Scald 34% · Contact 9% · Electrical 4% · Chemical 3%', ar: 'لهب 43% · سَمط 34% · تماس 9% · كهربائي 4% · كيميائي 3%' }, { en: '0–19y 30% · 20–44y 41% · 45–64y 22% · >64y 7%; male 54%', ar: '0–19س 30% · 20–44س 41% · 45–64س 22% · >64س 7%؛ ذكور 54%' } ]
          ]
        },
        {
          type: 'info-box', variant: 'danger', hy: '★ منبئات الوفاة',
          html: {
            en: `<strong>Mortality predictors:</strong> probit analysis gives an <strong>LD50 of a 55% TBSA burn</strong> (≈50% death). Using the <strong>Baux score (age + %TBSA burned)</strong>: <strong>LD50 ≈ 105, LD90 ≈ 130</strong>. <strong>Prevention</strong> that lowered fire-death rates: fire-safe cigarette laws, more smoke alarms, elevating water heaters off the ground, National Electrical Code changes.`,
            ar: `<strong>منبئات الوفاة:</strong> تحليل probit يعطي <strong>LD50 عند حرق 55% TBSA</strong> (≈50% وفاة). وبمشعر <strong>Baux (العمر + %TBSA)</strong>: <strong>LD50 ≈ 105، LD90 ≈ 130</strong>. و<strong>الوقاية</strong> التي خفّضت الوفيات الحريقية: قوانين السجائر الآمنة حريقياً، زيادة أجهزة إنذار الدخان، رفع سخّانات الماء عن الأرض، تعديلات قانون الكهرباء.`
          }
        },
        {
          type: 'card', hy: '★ أنماط واتجاهات — للحفظ',
          title: { en: 'Patterns, trends & prevention', ar: 'الأنماط والاتجاهات والوقاية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Bimodal death</strong> (immediate, or weeks later from multiple organ failure) — like all trauma: "<strong>burns is the universal trauma model</strong>" (Pruitt). The burden is far worse in low- and middle-income countries.', ar: '<strong>الوفاة ثنائية النمط</strong> (فورية، أو بعد أسابيع من فشل أعضاء متعدّد) — كباقي الرضوح: «<strong>الحروق نموذج الرضّ الكوني</strong>» (Pruitt). والعبء أسوأ بكثير في البلدان منخفضة ومتوسّطة الدخل.' },
              { en: '<strong>Diverging trend:</strong> per-capita incidence fell (520,000→290,000, 2001→2021) but <strong>annual deaths rose</strong> (2500→4000, inflection ~2012), especially in the <strong>elderly</strong> — prevention works, but outcomes once burned are worsening in older adults.', ar: '<strong>اتجاه متباعد:</strong> الإصابة لكل فرد انخفضت (520,000→290,000، 2001→2021) لكنّ <strong>الوفيات السنوية ارتفعت</strong> (2500→4000، انعطاف ~2012)، خاصة لدى <strong>المسنّين</strong> — الوقاية تنفع لكن نتائج من يُحرَق تسوء عند كبار السنّ.' },
              { en: '<strong>Where & who:</strong> ~75% of burns at home; ~75% of burn deaths in house fires (deadliest single cause = <strong>cigarettes, 22%</strong>). Toddlers scalded (~60%); young adults burned by flammable liquids; male 54%. E-cigarettes cut structure fires but carry battery-ignition risk.', ar: '<strong>أين ومَن:</strong> ~75% من الحروق في المنزل؛ ~75% من الوفيات في حرائق المنازل (أفتك سبب مفرد = <strong>السجائر، 22%</strong>). الأطفال الصغار يُسلَقون (~60%)؛ والشباب يُحرَقون بالسوائل القابلة للاشتعال؛ ذكور 54%. والسجائر الإلكترونية تقلّل حرائق المباني لكن تحمل خطر اشتعال البطارية.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 2) الوحدات والتحويل ===================== */
    {
      id: 'units',
      title: { en: 'Burn Units & ABA Referral Criteria', ar: 'وحدات الحروق ومعايير التحويل (ABA)' },
      intro: { en: 'Source: Sabiston 22e, Ch.43 — Burn Units (Box 43.1).', ar: 'المصدر: Sabiston ط22، فصل 43 — وحدات الحروق (Box 43.1).' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Specialized burn care began in the UK during WWII (Gillies & McIndoe). The <strong>American Burn Association (ABA)</strong> verifies centers for personnel, space, equipment, supplies, and processes — there are currently <strong>>90 verified burn centers</strong> in the US. A verified unit's team includes: experienced burn surgeons, dedicated nurses, physical & occupational therapists, social workers, dietitians, pharmacists, respiratory therapists, psychiatrists/clinical psychologists, and prosthetists.`,
            ar: `بدأت رعاية الحروق المتخصّصة في بريطانيا خلال الحرب العالمية الثانية (Gillies وMcIndoe). و<strong>الجمعية الأمريكية للحروق (ABA)</strong> تعتمد المراكز وفق الكوادر والمكان والتجهيزات واللوازم والإجراءات — يوجد حالياً <strong>أكثر من 90 مركزاً معتمَداً</strong> في أمريكا. وفريق الوحدة المعتمدة يشمل: جرّاحي حروق خبيرين، ممرضين مخصّصين، معالجين فيزيائيين ومهنيين، أخصائيين اجتماعيين، اختصاصيي تغذية، صيادلة، معالجين تنفّسيين، أطباء نفس واختصاصيي علم نفس سريري، وأخصائيي أطراف صناعية.`
          }
        },
        {
          type: 'ordered-list', hy: '★ معايير التحويل العشرة (ABA) — كاملة',
          items: [
            { en: 'Partial-thickness burns >10% TBSA', ar: 'حروق جزئية الثخانة >10% TBSA' },
            { en: 'Burns involving face, hands, feet, genitalia, perineum, or major joints', ar: 'حروق تشمل الوجه، اليدين، القدمين، الأعضاء التناسلية، العجان، أو المفاصل الكبرى' },
            { en: 'Any full-thickness burn', ar: 'أي حرق كامل الثخانة' },
            { en: 'Electrical burns, including lightning injury', ar: 'حروق كهربائية، بما فيها إصابة الصاعقة' },
            { en: 'Chemical burns', ar: 'حروق كيميائية' },
            { en: 'Inhalation injury', ar: 'إصابة استنشاق' },
            { en: 'Burns + preexisting illness that could complicate management, prolong recovery, or affect mortality', ar: 'حروق + مرض سابق قد يُعقّد التدبير أو يُطيل التعافي أو يؤثّر في الوفيات' },
            { en: 'Burns + concomitant trauma where the burn is the greater risk (else stabilize at a trauma center first)', ar: 'حروق + رضّ مرافق يكون الحرق فيه الخطر الأكبر (وإلا يُثبَّت في مركز رضوح أولاً)' },
            { en: 'Burned children in hospitals lacking qualified pediatric staff/equipment', ar: 'أطفال محروقون في مشافٍ تفتقر لكوادر/تجهيزات أطفال مؤهّلة' },
            { en: 'Burns in patients with poorly controlled pain (needing special intervention)', ar: 'حروق لدى مرضى بألم غير مضبوط (يحتاجون تدخّلاً خاصاً)' }
          ]
        }
      ]
    },

    /* ===================== 3) الإمراض الموضعي ===================== */
    {
      id: 'local',
      title: { en: 'Local Pathophysiology', ar: 'الإمراض الموضعي' },
      intro: { en: 'Source: Sabiston 22e, Ch.43 — Pathophysiology / Local Changes (Box 43.2).', ar: 'المصدر: Sabiston ط22، فصل 43 — الإمراض/التغيّرات الموضعية (Box 43.2).' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Thermal burns damage skin (± deeper structures) by an abrupt temperature change beyond biologic tolerance: membranes disrupt, proteins denature, necrosis follows. Injury extends in a <strong>first-order (logarithmic) distribution</strong> — depth depends on the agent's temperature and the duration of contact. Surface temperatures <strong>>280°F</strong> trigger a <strong>Maillard reaction</strong> (color/consistency change of flame full-thickness burns); below 280°F (e.g., hot-water scald) the appearance can mimic partial-thickness. For scald/contact, the agent's <strong>thermal conductivity</strong> governs depth (water 0.61 W/m/°C; cooking oil 4.2 J/g/°C; grease 1.8 J/g/°C) — oil/grease transfer more energy faster, so grease fires are extinguished with a lid or extinguisher, never running water. <strong>Time</strong> correlates directly with severity/depth — quickly escaping limits injury.`,
            ar: `تُؤذي الحروق الحرارية الجلد (± بنى أعمق) بتغيّر حراري مفاجئ يتجاوز التحمّل الحيوي: تتمزّق الأغشية، تتمسّخ البروتينات، فيحدث النخر. وتمتدّ الأذية بتوزّع <strong>من المرتبة الأولى (لوغاريتمي)</strong> — يعتمد العمق على درجة حرارة العامل ومدة التماس. ودرجات الحرارة السطحية <strong>>280°ف</strong> تُطلِق <strong>تفاعل ميّار (Maillard)</strong> (تغيّر لون/قوام حروق اللهب كاملة الثخانة)؛ وتحت 280°ف (مثل سَمط الماء الساخن) قد يحاكي المظهر الجزئي الثخانة. وفي السَّمط/التماس تحكم <strong>الناقلية الحرارية</strong> العمق (الماء 0.61 واط/م/°م؛ زيت الطبخ 4.2 جول/غ/°م؛ الشحم 1.8 جول/غ/°م) — الزيت/الشحم ينقلان طاقة أكبر أسرع، فحرائق الشحم تُطفأ بغطاء أو مطفأة لا بماء جارٍ. و<strong>الزمن</strong> يرتبط طردياً بالشدّة/العمق — والهروب السريع يحدّ من الأذية.`
          }
        },
        {
          type: 'table', hy: '★ تصنيف الحروق (Box 43.2)',
          caption: { en: 'Six causes & four depths', ar: 'ستة أسباب وأربعة أعماق' },
          headers: [ { en: 'Cause', ar: 'السبب' }, { en: 'Mechanism', ar: 'الآلية' } ],
          rows: [
            [ { en: 'Flame', ar: 'لهب' }, { en: 'Superheated oxidized air — convection & radiation', ar: 'هواء مؤكسَد فائق الحرارة — حمل وإشعاع' } ],
            [ { en: 'Scald', ar: 'سَمط' }, { en: 'Contact with hot liquids', ar: 'تماس مع سوائل ساخنة' } ],
            [ { en: 'Contact', ar: 'تماس' }, { en: 'Hot or cold solids (cold → no protein denaturation)', ar: 'أجسام صلبة حارة أو باردة (البارد → بلا تمسّخ بروتيني)' } ],
            [ { en: 'Electrical', ar: 'كهربائي' }, { en: 'Conduction of current — direct membrane injury + heat', ar: 'توصيل تيار — أذية غشائية مباشرة + حرارة' } ],
            [ { en: 'Chemical', ar: 'كيميائي' }, { en: 'Noxious chemicals — direct membrane injury + heat', ar: 'كيماويات ضارّة — أذية غشائية مباشرة + حرارة' } ],
            [ { en: 'Friction', ar: 'احتكاك' }, { en: 'Shearing (belts, ground at velocity)', ar: 'قصّ (أحزمة، الأرض بسرعة)' } ]
          ]
        },
        {
          type: 'paragraph',
          html: {
            en: `The first three causes (flame, scald, contact) injure mainly by <strong>energy transfer → coagulative necrosis</strong> (cold contact is the exception — it does NOT denature protein). Electrical and chemical agents add <strong>direct membrane injury</strong> on top of heat, and friction is pure <strong>shearing</strong>. Skin is a robust energy barrier, so most injury stays in the skin; energy transmission falls logarithmically with distance from the source.`,
            ar: `الأسباب الثلاثة الأولى (لهب، سَمط، تماس) تؤذي أساساً بنقل الطاقة → <strong>نخر تخثّري</strong> (التماس البارد استثناء — لا يُمسّخ البروتين). والكهربائي والكيميائي يضيفان <strong>أذية غشائية مباشرة</strong> فوق الحرارة، والاحتكاك <strong>قصٌّ</strong> صرف. والجلد حاجز طاقة متين فيبقى معظم الأذى فيه؛ وينخفض نقل الطاقة لوغاريتمياً مع البُعد عن المصدر.`
          }
        },
        {
          type: 'info-box', variant: 'info',
          html: {
            en: `<strong>Two appearance pitfalls.</strong> ① <strong>Maillard threshold:</strong> surface temps >280°F drive a Maillard reaction (color/consistency change typical of flame full-thickness burns); a necrotizing burn BELOW 280°F (e.g., hot-water scald) can look/feel different and be <strong>mistaken for partial-thickness</strong>. ② <strong>Cold contact</strong> still injures by energy transfer but does <strong>NOT denature protein</strong> (unlike the coagulative necrosis of hot agents). For scald/contact, the agent's <strong>thermal conductivity</strong> sets depth (water 0.61 W/m/°C; cooking oil 4.2 J/g/°C; grease 1.8 J/g/°C) — oil/grease deliver more energy faster → extinguish grease fires with a lid/extinguisher (class A,B,C residential; K commercial), never running water, and never carry a flaming pan outdoors.`,
            ar: `<strong>مَزلقان في المظهر.</strong> ① <strong>عتبة Maillard:</strong> حرارة السطح >280°ف تُطلِق تفاعل ميّار (تغيّر لون/قوام نموذجي لحروق اللهب كاملة الثخانة)؛ والحرق المُنخِر <strong>تحت</strong> 280°ف (مثل سَمط الماء الساخن) قد يبدو/يُحَسّ مختلفاً ويُخلَط مع <strong>الجزئي الثخانة</strong>. ② <strong>التماس البارد</strong> يؤذي بنقل الطاقة لكنه <strong>لا</strong> يُمسّخ البروتين (بخلاف النخر التخثّري للعوامل الحارّة). وفي السَّمط/التماس تحدّد <strong>الناقلية الحرارية</strong> العمق (الماء 0.61 واط/م/°م؛ زيت الطبخ 4.2 جول/غ/°م؛ الشحم 1.8 جول/غ/°م) — الزيت/الشحم ينقلان طاقة أكبر أسرع → أطفئ حرائق الشحم بغطاء/مطفأة (صنف A,B,C سكني؛ K تجاري)، لا بماء جارٍ، ولا تحمل مقلاة مشتعلة للخارج.`
          }
        },
        {
          type: 'card', highlight: true, hy: '★★ مناطق Jackson الثلاث (Jackson zones)',
          title: { en: "Jackson's burn wound zones (Jackson Levels)", ar: 'مناطق جرح الحرق لـ Jackson' },
          blocks: [
            { type: 'paragraph', html: {
              en: `After the inciting focus is removed, local tissue responses can deepen the injury. Jackson described <strong>three concentric zones</strong> — a central idea for understanding why a burn can "progress" and why perfusion-preserving care (good resuscitation, escharotomy, avoiding hypotension) matters.`,
              ar: `بعد إزالة البؤرة المُسبِّبة، قد تُعمّق استجابة النسج الموضعية الأذية. وصف Jackson <strong>ثلاث مناطق متّحدة المركز</strong> — فكرة محورية لفهم لماذا «يتقدّم» الحرق ولماذا تهمّ الرعاية الحافظة للتروية (إنعاش جيّد، بضع جَلَبة، تجنّب الهبوط الضغطي).`
            }},
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Zone of coagulation</strong> (innermost): cells were directly disrupted → <strong>irreversible necrosis at the moment of injury</strong>. This is the dead core.', ar: '<strong>منطقة التخثّر</strong> (الأعمق): تخرّبت الخلايا مباشرةً → <strong>نخر لا رجعة فيه لحظة الإصابة</strong>. هي اللبّ الميت.' },
              { en: '<strong>Zone of stasis</strong> (middle): moderate initial insult + <strong>decreased perfusion and vascular leakage</strong>. This tissue is salvageable OR can convert to coagulative necrosis depending on the wound microenvironment — it is the <strong>therapeutic target</strong>.', ar: '<strong>منطقة الركود</strong> (الوسطى): أذية ابتدائية متوسّطة + <strong>نقص تروية ونزّ وعائي</strong>. قابلة للإنقاذ أو قد تتحوّل لنخر تخثّري حسب البيئة الدقيقة للجرح — وهي <strong>الهدف العلاجي</strong>.' },
              { en: '<strong>Zone of hyperemia</strong> (outermost): inflammatory vasodilation, <strong>clearly viable</strong>, where healing begins; not usually at risk of further necrosis.', ar: '<strong>منطقة الاحتقان</strong> (الأبعد): توسّع وعائي التهابي، <strong>حيّة بوضوح</strong>، ومنها يبدأ الشفاء؛ وليست عادةً مهدّدة بمزيد من النخر.' },
              { en: 'The Jackson Levels concept is being refined by new molecular/imaging tools but remains the physiologic basis for describing <strong>burn wound progression</strong>.', ar: 'مفهوم مستويات Jackson يُنقّح بأدوات جزيئية/تصويرية جديدة لكنه يبقى الأساس الفيزيولوجي لوصف <strong>تقدّم جرح الحرق</strong>.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 4) الاستجابة الجهازية ===================== */
    {
      id: 'systemic',
      title: { en: 'Systemic Response', ar: 'الاستجابة الجهازية' },
      intro: { en: 'Source: Sabiston 22e, Ch.43 — Systemic Changes (edema, cardiovascular, renal, immune, hypermetabolism).', ar: 'المصدر: Sabiston ط22، فصل 43 — التغيّرات الجهازية (وذمة، قلبي وعائي، كلوي، مناعي، فرط استقلاب).' },
      blocks: [
        {
          type: 'info-box', variant: 'info', hy: '★★ العاصفة الجينومية (Glue Grant / genomic storm)',
          html: {
            en: `Burns trigger a wound-first inflammatory surge that then generalizes to the whole body. The <strong>Glue Grant Investigators</strong> showed that <strong>>80% of genes</strong> in circulating immune cells are radically altered after severe injury — a <strong>"genomic storm"</strong> with simultaneous upregulation of inflammatory, innate-immune, and anti-inflammatory programs and <strong>downregulation of adaptive immunity</strong>. Critically: later complications (infection, organ failure) were <strong>NOT</strong> tied to new genomic changes during recovery — they differed only in the <strong>magnitude and duration</strong> of changes already present at the time of injury. Response did not differ by injury type, so the findings apply directly to burns, whose massive physiologic/immune derangements last <strong>~1 year</strong>. Implication: serial tracking of mediators to predict complications is unlikely to be fruitful — the trajectory is largely set at injury.`,
            ar: `تُطلِق الحروق اندفاعاً التهابياً يبدأ في الجرح ثم يعمّ الجسم كله. وأظهر <strong>باحثو Glue Grant</strong> أنّ <strong>أكثر من 80% من الجينات</strong> في الخلايا المناعية الدائرة تتبدّل جذرياً بعد إصابة شديدة — <strong>«عاصفة جينومية»</strong> برفع آنيٍّ لبرامج الالتهاب والمناعة الفطرية ومضادّات الالتهاب مع <strong>خفض المناعة التكيّفية</strong>. والأهمّ: المضاعفات اللاحقة (إنتان، فشل أعضاء) <strong>لم</strong> ترتبط بتغيّرات جينومية جديدة أثناء التعافي — اختلفت فقط في <strong>مقدار ومدة</strong> تغيّرات موجودة أصلاً لحظة الإصابة. ولم يختلف الجواب باختلاف نوع الرضّ، فالنتائج تنطبق مباشرةً على الحروق التي تدوم اضطراباتها الفيزيولوجية/المناعية الهائلة <strong>~سنة</strong>. والمؤدّى: تتبّع الوسائط تسلسلياً للتنبؤ بالمضاعفات غالباً غير مُجدٍ — فالمسار محدَّد إلى حدٍّ كبير عند الإصابة.`
          }
        },
        {
          type: 'card', hy: '★ الالتهاب والوذمة',
          title: { en: 'Inflammation & edema', ar: 'الالتهاب والوذمة' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Increased capillary permeability → generalized edema (Starling forces) in <strong>burned AND unburned</strong> skin; edema is greater in burned tissue (lower interstitial pressure). Mechanism: burned-skin interstitial hydrostatic pressure drops sharply (with a slight rise in non-burned skin); as plasma oncotic pressure falls and interstitial oncotic pressure rises, fluid floods both compartments.', ar: 'ازدياد النفوذية الشعرية → وذمة معمّمة (قوى Starling) في الجلد <strong>المحروق وغير المحروق</strong>؛ والوذمة أكبر في النسيج المحروق (ضغط خلالي أدنى). الآلية: يهبط الضغط الحلالي الخلالي في الجلد المحروق بحدّة (مع ارتفاع طفيف في غير المحروق)؛ وإذ يهبط الضغط الجَذبي البلازمي ويرتفع الخلالي، يغمر السائل الحجرتين.' },
              { en: 'Mediators: histamine (mast cells), bradykinin, vasoactive amines, prostaglandins, leukotrienes, complement, catecholamines, serotonin (platelets), and <strong>glycocalyx shedding</strong>.', ar: 'الوسائط: هيستامين (الخلايا البدينة)، براديكينين، أمينات وعائية، بروستاغلاندينات، ليكوترينات، متمّمة، كاتيكولامينات، سيروتونين (الصفيحات)، و<strong>تساقط الغليكوكاليكس</strong>.' },
              { en: '<strong>How specific mediators act:</strong> mast-cell <strong>histamine targets venules</strong>, widening the gaps between endothelial intercellular junctions (so plasma leaks). Aggregated platelets release <strong>serotonin</strong>, which <strong>directly raises pulmonary vascular resistance</strong> and indirectly amplifies the vasoconstrictive effect of other vasoactive amines. Note the therapeutic implication: because so many redundant mediators are involved, <strong>antihistamines have had only limited success in treating burn edema</strong>.', ar: '<strong>كيف تعمل وسائط بعينها:</strong> <strong>هيستامين</strong> الخلايا البدينة <strong>يستهدف الوُرَيدات (venules)</strong>، فيوسّع الفجوات بين الوصلات البطانية بين الخلوية (فتنزّ البلازما). والصفيحات المتجمّعة تحرّر <strong>السيروتونين</strong> الذي <strong>يرفع المقاومة الوعائية الرئوية مباشرةً</strong> ويضخّم بشكل غير مباشر الأثر المُقبِّض للأمينات الوعائية الأخرى. ولاحظ المؤدّى العلاجي: لكثرة الوسائط المتكرّرة، <strong>لم تحقّق مضادّات الهيستامين سوى نجاح محدود في علاج وذمة الحرق</strong>.' },
              { en: 'High-dose vitamin C may reduce resuscitation fluids (anti-inflammatory ± osmotic diuretic effect — debated). The glycocalyx normally shields endothelium; its breakdown drives extravascular leak, and plasma resuscitation may restore it.', ar: 'جرعات عالية من فيتامين C قد تُقلّل سوائل الإنعاش (تأثير مضاد التهاب ± إدرار تناضحي — مُختلَف عليه). والغليكوكاليكس يحمي البطانة عادةً؛ وتفكّكه يقود التسرّب خارج الوعائي، والإنعاش بالبلازما قد يُصلحه.' }
            ]}
          ]
        },
        {
          type: 'list', style: 'fancy',
          items: [
            { en: '<strong>Cardiovascular:</strong> early loss of plasma volume + ↑peripheral vascular resistance + ↓cardiac output. CO stays depressed from low blood volume, ↑blood viscosity, AND ↓contractility — the last attributed to a circulating <strong>myocardial depressant factor</strong> in lymph (never isolated). Trials of colloid (e.g., albumin) to sustain intravascular volume by raising oncotic pressure are ongoing. CO is fully restored with resuscitation.', ar: '<strong>قلبي وعائي:</strong> باكراً فقد حجم البلازما + ↑المقاومة الوعائية المحيطية + ↓النتاج القلبي. ويبقى النتاج منخفضاً بسبب قلة حجم الدم و↑لزوجته و↓قابلية الانقباض — والأخيرة تُعزى لـ<strong>عامل مثبّط للعضلة القلبية</strong> في اللمف (لم يُعزل). وتجارب الغرويّات (كالألبومين) لإسناد الحجم داخل الوعائي برفع الضغط الجَذبي جاريةٌ. والنتاج يعود تماماً مع الإنعاش.' },
            { en: '<strong>Renal:</strong> ↓renal blood flow & GFR (angiotensin, aldosterone, vasopressin, thromboxane B2) → oliguria → if untreated, acute tubular necrosis. Before 1984 acute renal failure in burns was <strong>almost always fatal</strong>; intermittent dialysis (post-1984) then continuous renal replacement transformed outcomes. <strong>Continuous venovenous hemofiltration (CVVH)</strong> cut 28-day mortality by ~50% and in-hospital mortality by ~25% vs intermittent hemodialysis in the severely burned with renal failure.', ar: '<strong>كلوي:</strong> ↓الجريان الكلوي والـGFR (أنجيوتنسين، ألدوستيرون، فازوبريسين، ثرومبوكسان B2) → قلة بول → إن أُهمل، نخر أنبوبي حاد. وقبل عام 1984 كان الفشل الكلوي الحاد في الحروق مميتاً في معظم الحالات تقريباً؛ ثم عمّ استخدام التحال المتقطّع بعد 1984، ولاحقاً العلاج البديل الكلوي المستمر فغيّر النتائج جذرياً. و<strong>الترشيح الدموي الوريدي المستمر (CVVH)</strong> خفض وفيات 28 يوماً بـ~50% والوفيات داخل المستشفى بـ~25% مقابل التحال المتقطّع لدى المحروقين بشدّة مع فشل كلوي.' },
            { en: '<strong>Immune:</strong> global immunosuppression (prolonged allograft survival); proportional to burn size when >20% TBSA. <strong>Neutrophils</strong> initially ↑ (demargination + ↓apoptosis) but dysfunctional (poor diapedesis, chemotaxis, phagocytosis), then ↓ after 48–72 h. <strong>Macrophage</strong> production ↓ (spontaneous negative regulators of myeloid growth, worsened by endotoxin; partly reversed by G-CSF or PGE2 inhibition). <strong>T-cell</strong> function ↓: helper subsets now extend beyond Th1/Th2 to Th9/Th17/Th22/T-regs (Th17 likely key on skin/mucosa; IL-2=Th1, IL-4/IL-10=Th2, IL-17/IL-22=Th17). Cytotoxic T-lymphocyte activity falls with burn size (↑fungal/viral risk). <strong>Early excision improves cytotoxic T-cell activity.</strong>', ar: '<strong>مناعي:</strong> كبت مناعي شامل (بقاء طويل للطعم المثلي)؛ متناسب مع مساحة الحرق عند >20% TBSA. <strong>العَدِلات</strong> ترتفع أولاً (إزالة تهميش + ↓موت مبرمج) لكنها مختلّة الوظيفة (ضعف الانسلال والانجذاب والبلعمة)، ثم تنخفض بعد 48–72 سا. وإنتاج <strong>البلاعم</strong> ينخفض (منظّمات سلبية تلقائية لنموّ النقوي، يفاقمها الذيفان الداخلي؛ يُعكَس جزئياً بـG-CSF أو تثبيط PGE2). ووظيفة <strong>الخلايا T</strong> تنخفض: أنماط مساعِدة تتجاوز الآن Th1/Th2 إلى Th9/Th17/Th22/T-regs (Th17 مرجّح محوري على الجلد/المخاطيات؛ IL-2=Th1، IL-4/IL-10=Th2، IL-17/IL-22=Th17). ونشاط الخلايا T السامّة يهبط مع مساحة الحرق (↑خطر الفطور/الفيروسات). و<strong>الاستئصال المبكر يحسّن نشاط الخلايا T السامّة.</strong>' }
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ فرط الاستقلاب',
          title: { en: 'Hypermetabolism', ar: 'فرط الاستقلاب' },
          blocks: [
            { type: 'paragraph', html: {
              en: `Develops ~3–4 days after a severe burn: tachycardia, ↑cardiac output, ↑energy expenditure & oxygen consumption, and massive <strong>proteolysis and lipolysis</strong>. Driven by catabolic hormones — <strong>catecholamines, glucocorticoids (cortisol), and glucagon</strong> — which raise glucose (hepatic gluconeogenesis & glycogenolysis) and free fatty acids (peripheral lipolysis); cortisol adds insulin resistance. (The source frames the stress-hormone axis as <strong>catecholamines, glucocorticoids, and the insulin/glucagon pair</strong> — insulin is part of the named group, but the catabolic state reflects a net shift toward glucagon with blunted insulin action, not a true rise in effective insulin.) Can persist for months → severe muscle loss and weakness.`,
              ar: `يتطوّر بعد ~3–4 أيام من حرق شديد: تسرّع قلب، ↑نتاج قلبي، ↑صرف الطاقة واستهلاك الأكسجين، و<strong>تحلّل بروتيني ودهني هائل</strong>. تقوده هرمونات تقويضية — <strong>كاتيكولامينات، قشرانيات سكرية (كورتيزول)، وغلوكاغون</strong> — ترفع الغلوكوز (استحداث سكر وتحلّل غليكوجين كبدي) والأحماض الدهنية الحرّة (تحلّل دهني محيطي)؛ والكورتيزول يُضيف مقاومة إنسولين. (يصوغ المصدر محور هرمونات الكرب كـ<strong>كاتيكولامينات وقشرانيات سكرية وثنائي الإنسولين/الغلوكاغون</strong> — فالإنسولين جزء من المجموعة المذكورة، لكنّ الحالة التقويضية تعكس تحوّلاً صافياً نحو الغلوكاغون مع تخامد فعل الإنسولين، لا ارتفاعاً حقيقياً في فعّاليته.) وقد يدوم أشهراً → فقد عضلي شديد وضعف.`
            }},
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Glucose engine:</strong> the net glucagon:insulin shift is driven by catecholamines acting on pancreatic β-receptors (release both) AND α-receptors (suppress insulin more than glucagon) → net glucagon predominance; cortisol adds insulin resistance. Early hyperglycemia can be useful — glucose is the chief fuel for inflammatory cells and neural tissue.', ar: '<strong>محرّك الغلوكوز:</strong> الميل الصافي نحو الغلوكاغون على حساب الإنسولين، تقوده الكاتيكولامينات بتنبيه مستقبلات β في البنكرياس (تُفرز كليهما) ومستقبلات α (تكبت الإنسولين أكثر من الغلوكاغون) → غلبة غلوكاغون صافية؛ والكورتيزول يضيف مقاومة إنسولين. وفرط السكر الباكر قد يفيد — فالغلوكوز الوقود الرئيس للخلايا الالتهابية والنسيج العصبي.' },
              { en: '<strong>Protein:</strong> degraded amino acids enter ① the TCA cycle (energy) ② the liver for gluconeogenesis ③ acute-phase protein synthesis. <strong>18 of 20 amino acids are gluconeogenic</strong> — but forming glucose from them costs net ATP. Lactate & alanine rise in proportion to injury; glutamine is released massively (muscle stores → ~50%). Acute-phase proteins (CRP, fibrinogen, α2-macroglobulin, complement) rise.', ar: '<strong>البروتين:</strong> الأحماض الأمينية المُحلّلة تدخل ① دورة كربس (طاقة) ② الكبد للاستحداث ③ تركيب بروتينات الطور الحاد. و<strong>18 من 20 حمضاً أمينياً تستحدث الغلوكوز</strong> — لكنّ تكوين الغلوكوز منها يكلّف ATP صافياً. ويرتفع اللاكتات والألانين بنسبة الأذية؛ والغلوتامين يتحرّر بكثافة (مخازن العضل → ~50%). وترتفع بروتينات الطور الحاد (CRP، فيبرينوجين، α2-ماكروغلوبولين، متمّمة).' },
              { en: '<strong>Lipid:</strong> hormone-sensitive lipase frees fatty acids → liver oxidizes some but re-esterifies most to triglyceride (stored or shipped as VLDL); glycerol enters gluconeogenesis at glyceraldehyde-3-phosphate. Rates are dramatic → <strong>fatty liver</strong> (NAFLD-like, from overloaded processing). Adding dietary fat only feeds the problem.', ar: '<strong>الدهن:</strong> الليباز الحسّاس للهرمون يحرّر أحماضاً دهنية → الكبد يؤكسد بعضها لكن يعيد أسترة معظمها لثلاثيات غليسريد (تُخزَّن أو تُشحَن كـVLDL)؛ والغليسرول يدخل الاستحداث عند غليسرألدهيد-3-فوسفات. والمعدّلات هائلة → <strong>كبد دهني</strong> (شبيه بـNAFLD من إغراق المعالجة). وإضافة الدهن الغذائي تغذّي المشكلة فقط.' },
              { en: '<strong>Ebb & flow (Moore):</strong> ebb = low metabolic rate, hypothermia, low cardiac output (at injury); after resuscitation → flow = high output, ↑O₂ consumption, hyperglycemia, ↑metabolic rate (catabolic then anabolic phase, lasting weeks–years).', ar: '<strong>الجزر والمدّ (Moore):</strong> الجزر = معدّل استقلاب منخفض، انخفاض حرارة، نتاج قلبي منخفض (لحظة الإصابة)؛ وبعد الإنعاش → المدّ = نتاج مرتفع، ↑استهلاك O₂، فرط سكر، ↑معدّل استقلاب (طور تقويضي ثم بنائي يدوم أسابيع–سنوات).' },
              { en: 'Best strategy = <strong>close the wound</strong> (remove the inflammatory focus); fatty liver commonly develops from heavy lipolysis.', ar: 'أفضل استراتيجية = <strong>إغلاق الجرح</strong> (إزالة بؤرة الالتهاب)؛ ويتطوّر الكبد الدهني شائعاً من التحلّل الدهني الكثيف.' }
            ]}
          ]
        }
      ]
    },
    /* ===================== 5) العمق والمساحة ===================== */
    {
      id: 'size',
      title: { en: 'Burn Depth & Size Estimation', ar: 'تقدير عمق الحرق ومساحته' },
      intro: { en: 'Source: Sabiston 22e, Ch.43 — depth classes & size (Berkow, Table 43.1).', ar: 'المصدر: Sabiston ط22، فصل 43 — أصناف العمق والمساحة (Berkow، جدول 43.1).' },
      blocks: [
        {
          type: 'table', hy: '★ أعماق الحرق الأربعة',
          caption: { en: 'Depth classification', ar: 'تصنيف العمق' },
          headers: [ { en: 'Depth', ar: 'العمق' }, { en: 'Layer', ar: 'الطبقة' }, { en: 'Signs', ar: 'العلامات' } ],
          rows: [
            [ { en: 'Superficial (1°, epidermal)', ar: 'سطحي (د1، بَشَري)' }, { en: 'Epidermis only', ar: 'البشرة فقط' }, { en: 'Erythema, painful, blanches; intact barrier; e.g., sunburn. NO scarring; comfort care (salves + oral NSAIDs); NOT counted in TBSA', ar: 'حُمامى، مؤلم، يبيضّ؛ حاجز سليم؛ مثل حرق الشمس. بلا ندبة؛ رعاية مريحة (مراهم + NSAIDs فموية)؛ لا يُحسب في TBSA' } ],
            [ { en: 'Superficial partial-thickness (2°)', ar: 'جزئي سطحي (د2)' }, { en: 'Epidermis + papillary dermis', ar: 'بشرة + أدمة حليمية' }, { en: 'Erythematous, painful, blanches, blisters; <strong>hairs resist pulling</strong> (follicles intact); reepithelializes in <strong>7–14 d</strong> from rete ridges/follicles → discoloration/texture change only', ar: 'حُمامى، مؤلم، يبيضّ، ينفّط؛ <strong>الشعر يقاوم النزع</strong> (الأجربة سليمة)؛ يتظهّر خلال <strong>7–14 يوم</strong> من حُيود الشبكة/الأجربة → تغيّر لون/قوام فقط' } ],
            [ { en: 'Deep partial-thickness (2°)', ar: 'جزئي عميق (د2)' }, { en: 'Epidermis + reticular dermis', ar: 'بشرة + أدمة شبكية' }, { en: 'Pale/mottled, does NOT blanch, painful to pinprick; heals <strong>15–21 d</strong> from deep follicles/sweat-gland keratinocytes with <strong>severe scarring</strong> → often grafted', ar: 'شاحب/مُبقّع، <strong>لا</strong> يبيضّ، مؤلم بوخز الدبوس؛ يلتئم <strong>15–21 يوم</strong> من أجربة عميقة/خلايا الغدد العرقية مع <strong>ندبة شديدة</strong> → غالباً يُطعّم' } ],
            [ { en: 'Full-thickness (3°)', ar: 'كامل الثخانة (د3)' }, { en: 'Through epidermis & dermis into subcutaneous fat (4° = into muscle/bone)', ar: 'عبر البشرة والأدمة إلى الشحم تحت الجلد (د4 = إلى العضل/العظم)' }, { en: 'Hard leathery eschar, painless; <strong>black/white/cherry-red</strong> (per source temp ± Maillard); no keratinocytes left → heals only from edges → excision + autograft', ar: 'خشكريشة قاسية شبيهة بالجلد المدبوغ، غير مؤلمة؛ <strong>أسود/أبيض/أحمر كرزي</strong> (حسب حرارة المصدر ± Maillard)؛ لا خلايا قرنية متبقية → يلتئم من الحواف فقط → استئصال + طعم ذاتي' } ]
          ]
        },
        {
          type: 'info-box', variant: 'info',
          html: {
            en: `<strong>Accurate depth = the critical decision.</strong> The gold standard is exam by the surgeon ultimately accountable for management. Modern aids (laser Doppler flowmetry, laser speckle imaging, optical coherence, multispectral imaging ± AI) may improve accuracy and can be used sequentially, but none is yet US standard of care. Why it matters: depth dictates whether a wound heals spontaneously or needs excision+grafting, directly affecting scarring and procedural distress.`,
            ar: `<strong>العمق الدقيق = القرار الحاسم.</strong> المعيار الذهبي فحص الجرّاح المسؤول نهائياً عن التدبير. والأدوات الحديثة (تدفّق الدوبلر بالليزر، تصوير البقع بالليزر، التوافق الضوئي، التصوير متعدّد الأطياف ± ذكاء اصطناعي) قد تحسّن الدقّة وتُستعمل تسلسلياً، لكن لا أحد منها معيار رعاية أمريكي بعد. وأهمّيته: العمق يحدّد هل يشفى الجرح عفوياً أم يحتاج استئصالاً+تطعيماً، ويؤثّر مباشرةً في الندبة وكرب الإجراءات.`
          }
        },
        {
          type: 'info-box', variant: 'success',
          html: {
            en: `<strong>Size — Rule of Nines (adult):</strong> each arm 9% · head & neck 9% · each leg 18% · anterior trunk 18% · posterior trunk 18% · perineum 1%. <strong>Palmar surface ≈ 1% TBSA</strong> (good for scattered burns). Children differ (relatively larger head, smaller legs): an <strong>infant has ~21% TBSA in head & neck and ~13% in each leg</strong>, approaching adult proportions with age → use the Berkow table below. The open hand (palm + extended fingers) ≈ 1% — useful for splash/scattered burns. Only count partial- and full-thickness burns.`,
            ar: `<strong>المساحة — قاعدة التسعات (بالغ):</strong> كل ذراع 9% · الرأس والعنق 9% · كل ساق 18% · الجذع الأمامي 18% · الجذع الخلفي 18% · العجان 1%. و<strong>سطح الراحة ≈ 1% TBSA</strong> (مفيد للحروق المبعثرة). والأطفال يختلفون (رأس أكبر نسبياً، ساقان أصغر): <strong>للرضيع ~21% في الرأس والعنق و~13% في كل ساق</strong>، ويقترب من نِسَب البالغ مع العمر → استخدم جدول Berkow أدناه. والكفّ المفتوح (الراحة + الأصابع الممدودة) ≈ 1% — مفيد للحروق الرشّية/المبعثرة. واحسب فقط الجزئي والكامل الثخانة.`
          }
        },
        {
          type: 'table',
          caption: { en: 'Berkow formula — % by part & age (Table 43.1)', ar: 'معادلة Berkow — % حسب الجزء والعمر (جدول 43.1)' },
          headers: [ { en: 'Part', ar: 'الجزء' }, '0–1y', '1–4y', '5–9y', '10–14y', '15–18y', { en: 'Adult', ar: 'بالغ' } ],
          rows: [
            [ { en: 'Head', ar: 'الرأس' }, '19', '17', '13', '11', '9', '7' ],
            [ { en: 'Neck', ar: 'العنق' }, '2', '2', '2', '2', '2', '2' ],
            [ { en: 'Ant. trunk', ar: 'الجذع الأمامي' }, '13', '13', '13', '13', '13', '13' ],
            [ { en: 'Post. trunk', ar: 'الجذع الخلفي' }, '13', '13', '13', '13', '13', '13' ],
            [ { en: 'Each buttock', ar: 'كل أُلية' }, '2.5', '2.5', '2.5', '2.5', '2.5', '2.5' ],
            [ { en: 'Genitalia', ar: 'التناسلية' }, '1', '1', '1', '1', '1', '1' ],
            [ { en: 'Each upper arm', ar: 'كل عضد' }, '4', '4', '4', '4', '4', '4' ],
            [ { en: 'Each lower arm', ar: 'كل ساعد' }, '3', '3', '3', '3', '3', '3' ],
            [ { en: 'Each hand', ar: 'كل يد' }, '2.5', '2.5', '2.5', '2.5', '2.5', '2.5' ],
            [ { en: 'Each thigh', ar: 'كل فخذ' }, '5.5', '6.5', '8', '8.5', '9', '9.5' ],
            [ { en: 'Each leg', ar: 'كل ساق' }, '5', '5', '5.5', '6', '6.5', '7' ],
            [ { en: 'Each foot', ar: 'كل قدم' }, '3.5', '3.5', '3.5', '3.5', '3.5', '3.5' ]
          ]
        },
        {
          type: 'card', hy: '★ خصوصيات الأطفال — مجمّعة',
          title: { en: 'Pediatric burns — consolidated pearls', ar: 'حروق الأطفال — لآلئ مجمّعة' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Surface area:</strong> relatively larger head/neck and smaller legs (infant ~21% head & neck, ~13% each leg) → estimate with the <strong>Berkow</strong> table, not the adult Rule of Nines.', ar: '<strong>المساحة:</strong> رأس/عنق أكبر نسبياً وساقان أصغر (الرضيع ~21% رأس وعنق، ~13% لكل ساق) → قدّر بجدول <strong>Berkow</strong> لا قاعدة التسعات للبالغ.' },
              { en: '<strong>Mechanism/social:</strong> toddlers are scalded (~60%); a significant share of pediatric burns is <strong>child abuse</strong> — examine the pattern and history carefully. Oral-commissure burns from gnawing AC cords are the classic low-voltage pediatric injury.', ar: '<strong>الآلية/الاجتماعي:</strong> الأطفال الصغار يُسلَقون (~60%)؛ ونسبة معتبرة من حروقهم <strong>إساءة معاملة</strong> — افحص النمط والقصة بعناية. وحرق زاوية الفم من قضم أسلاك التيار المتناوب هو الإصابة الكهربائية منخفضة الفولتية الكلاسيكية لدى الأطفال.' },
              { en: '<strong>Resuscitation:</strong> Galveston formula (5000 mL/m² burned + 1500 mL/m² total BSA); UOP target <strong>1 mL/kg/h</strong>; LR without dextrose EXCEPT <strong><2 years → D5-LR</strong>; <strong><6 years → intraosseous</strong> (proximal tibia) if no IV.', ar: '<strong>الإنعاش:</strong> صيغة Galveston (5000 مل/م² محروقة + 1500 مل/م² مساحة كلية)؛ هدف الصبيب <strong>1 مل/كغ/سا</strong>؛ رينغر بلا سكّر إلا <strong><سنتين → D5-LR</strong>؛ و<strong><6 سنوات → داخل العظم</strong> (الظنبوب القريب) إن غاب الوريد.' },
              { en: '<strong>Nutrition:</strong> use body-surface-area calorie formulas (Table 43.6), not adult weight-based ones; measured energy expenditure in >40% TBSA children is ~1.3× predicted (so Harris-Benedict ×2 overestimates).', ar: '<strong>التغذية:</strong> استخدم صيغ السعرات حسب مساحة الجسم (جدول 43.6) لا الوزنية للبالغين؛ والصرف الطاقي المقيس في أطفال >40% TBSA ~1.3× المتوقّع (فـHarris-Benedict ×2 يبالغ).' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 6) التدبير الأولي ===================== */
    {
      id: 'initial',
      title: { en: 'Initial Treatment & Transport', ar: 'التدبير الأولي والنقل' },
      intro: { en: 'Source: Sabiston 22e, Ch.43 — Prehospital, Initial Assessment, Wound Care, Transport.', ar: 'المصدر: Sabiston ط22، فصل 43 — ما قبل المشفى، التقييم الأولي، العناية بالجرح، النقل.' },
      blocks: [
        {
          type: 'card', hy: '★ ما قبل المشفى',
          title: { en: 'Prehospital', ar: 'ما قبل المشفى' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Stop the burning & remove from source (rescuer safety: gloves/eyewear); extinguish & remove burning clothing.', ar: 'أوقف الاحتراق وأبعِد عن المصدر (سلامة المنقِذ: قفازات/نظارات)؛ أطفئ وانزع الملابس المحترقة.' },
              { en: 'Suspect inhalation injury in flame burns → <strong>100% O₂</strong> by facemask. Remove rings/watches/belts (retain heat → tourniquet effect).', ar: 'اشتبه بإصابة استنشاق في حروق اللهب → <strong>أكسجين 100%</strong> بقناع. انزع الخواتم/الساعات/الأحزمة (تحتجز الحرارة → أثر عاصبة).' },
              { en: 'Pour <strong>room-temperature water</strong> on the wound for up to 30 min within 3 h of injury (↓depth, ↑healing); avoid further cooling → <strong>hypothermia</strong>. Cover with a clean DRY dressing (not damp); wrap in a blanket.', ar: 'اسكب <strong>ماءً بحرارة الغرفة</strong> على الجرح حتى 30 دقيقة خلال 3 ساعات من الإصابة (↓العمق، ↑الشفاء)؛ وتجنّب التبريد الزائد → <strong>انخفاض الحرارة</strong>. غطِّ بضماد نظيف <strong>جاف</strong> (لا رطب)؛ ولفّ ببطانية.' },
              { en: 'Pain: <strong>never IM/SC narcotics</strong> (erratic absorption from vasoconstriction → later respiratory complications); small IV opioids only after full, safe assessment.', ar: 'الألم: <strong>ممنوع المخدّرات عضلياً/تحت الجلد</strong> (امتصاص متقلّب من التضيّق الوعائي → اختلاطات تنفّسية لاحقة)؛ جرعات وريدية صغيرة فقط بعد تقييم كامل وآمن.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ التقييم الأولي والطريق الهوائي',
          title: { en: 'Initial assessment', ar: 'التقييم الأولي' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Primary then secondary survey. Airway injury signs: facial burns, singed nasal hairs, carbonaceous sputum, tachypnea; <strong>progressive hoarseness = impending obstruction → intubate before edema distorts the airway</strong>.', ar: 'مسح أولي ثم ثانوي. علامات أذية الطريق الهوائي: حروق وجه، شعر أنف محروق، قشع فحمي، تسرّع تنفّس؛ و<strong>البحّة التدريجية = انسداد وشيك → بادر إلى التنبيب الرغامي قبل أن تشوّه الوذمة تشريح الطريق الهوائي العلوي</strong>.' },
              { en: 'Edema develops over hours (not minutes); in massive burns the airway can look fine until liters of fluid are given. <strong>Intubate early if >40% TBSA.</strong>', ar: 'تتطوّر الوذمة عبر ساعات (لا دقائق)؛ وفي الحروق الهائلة قد يبدو الطريق سليماً حتى تُعطى ليترات سوائل. <strong>بادر إلى التنبيب الرغامي باكراً إذا >40% TBSA.</strong>' },
              { en: 'Airway patency alone ≠ adequate ventilation → expose the chest; confirm chest expansion, equal breath sounds, and CO₂ return from the ETT. BP is hard to measure in charred/edematous limbs → use distal pulses or Doppler until arterial line & urine output established (most burn patients stay tachycardic even when well resuscitated). Suspect spinal injury/fractures in explosions/deceleration (cervical collar/stabilization).', ar: 'سلامة الطريق وحدها ≠ تهوية كافية → اكشف الصدر؛ وأكّد تمدّد الصدر وتساوي الأصوات التنفّسية وعودة CO₂ من الأنبوب الرغامي. والضغط صعب القياس في أطراف متفحّمة/وذمية → استخدم النبض البعيد أو الدوبلر حتى يُثبَّت خط شرياني وصبيب بولي (معظم المحروقين يبقون متسرّعي القلب حتى مع إنعاش جيّد). واشتبه بإصابة شوكية/كسور في الانفجارات/التباطؤ (طوق/تثبيت رقبي).' }
            ]}
          ]
        },
        {
          type: 'info-box',
          html: {
            en: `<strong>Adjuncts:</strong> insert a <strong>nasogastric tube</strong> in all major burns (the apprehensive patient swallows air → gastric distension; especially before high-altitude air transport) and keep NPO until transfer is complete. <strong>Tetanus:</strong> all burns >10% TBSA get 0.5 mL tetanus toxoid; if immunization is absent/unclear or last booster >10 years ago, also give 250 units tetanus immunoglobulin. <strong>Transport:</strong> rapid uncontrolled transport is NOT a priority unless other life threats coexist — ground for most; air transport best for 30–150 miles; fixed-wing for >150 miles, with appropriately trained crew/equipment on board. <strong>Time-to-resuscitation matters more than initial volume</strong>: delays in starting IV fluids worsen outcomes.`,
            ar: `<strong>إجراءات مساعدة:</strong> ضع <strong>أنبوباً أنفياً معدياً</strong> في كل الحروق الكبرى (المريض القلِق يبلع هواءً → انتفاخ معدي؛ خاصة قبل النقل الجوي العالي الارتفاع) وأبقِ المريض صائماً حتى يكتمل التحويل. <strong>الكزاز:</strong> كل حرق >10% TBSA يأخذ 0.5 مل ذوفان كزازي؛ وإن غاب/التبس التمنيع أو مرّ >10 سنوات على آخر جرعة، أضِف 250 وحدة غلوبولين مناعي كزازي. <strong>النقل:</strong> النقل السريع غير المضبوط ليس أولوية إلا بوجود تهديدات حياة أخرى — أرضي لمعظم الحالات؛ والجوّي أفضل لمسافة 30–150 ميلاً؛ والثابتة الجناح لـ>150 ميلاً، مع طاقم/تجهيزات مدرَّبة. و<strong>زمن بدء الإنعاش أهمّ من الحجم البدئي</strong>: تأخير بدء السوائل الوريدية يسوّئ النتائج.`
          }
        }
      ]
    },

    /* ===================== 7) الإنعاش وبضع الجَلَبة ===================== */
    {
      id: 'resus',
      title: { en: 'Fluid Resuscitation & Escharotomy', ar: 'الإنعاش بالسوائل وبضع الجَلَبة' },
      intro: { en: 'Source: Sabiston 22e, Ch.43 — Resuscitation (Table 43.2) & Escharotomies.', ar: 'المصدر: Sabiston ط22، فصل 43 — الإنعاش (جدول 43.2) وبضع الجَلَبة.' },
      blocks: [
        {
          type: 'table', hy: '★★ صيغ الإنعاش (جدول 43.2)',
          caption: { en: 'Resuscitation formulas (first 24 h)', ar: 'صيغ الإنعاش (أول 24 ساعة)' },
          headers: [ { en: 'Formula', ar: 'الصيغة' }, { en: 'Crystalloid volume', ar: 'حجم البلّوراني' } ],
          rows: [
            [ 'Parkland', { en: '4 mL/kg/%TBSA burned (LR)', ar: '4 مل/كغ/%TBSA المحروقة (رينغر)' } ],
            [ 'Brooke', { en: '2 mL/kg/%TBSA burned', ar: '2 مل/كغ/%TBSA المحروقة' } ],
            [ { en: 'Evans (historical)', ar: 'Evans (تاريخية)' }, { en: '2 mL/kg/%TBSA as colloid (plasma) — early colloid-based scheme, abandoned once plasma became unsafe (pre–viral-screening era)', ar: '2 مل/كغ/%TBSA غروانياً (بلازما) — مخطّط غروانيّ باكر، هُجِر حين صارت البلازما غير آمنة (قبل عصر الفحص الفيروسي)' } ],
            [ { en: 'Galveston (pediatric)', ar: 'Galveston (أطفال)' }, { en: '5000 mL/m² burned + 1500 mL/m² total BSA', ar: '5000 مل/م² محروقة + 1500 مل/م² مساحة الجسم الكلية' } ]
          ]
        },
        {
          type: 'card', hy: '★ الأساس التجريبي والآلية',
          title: { en: 'Why these formulas — the evidence base', ar: 'لماذا هذه الصيغ — الأساس البرهاني' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Baxter</strong> showed burn-edema fluid is <strong>isotonic with the same protein content as plasma</strong>, and the biggest loss is into the interstitium → in a canine model he optimized crystalloid volume, yielding the <strong>Parkland</strong> formula. He concluded <strong>colloid should be withheld in the first 24 h</strong> (until capillary permeability normalizes), then added. All classic formulas calculate the first-24-h volume <strong>from the time of injury, not arrival</strong>; and when albumin later replaced plasma as the colloid, it was valued both for restoring the oncotic gradient AND as an <strong>antioxidant</strong>.', ar: '<strong>Baxter</strong> أثبت أنّ سائل وذمة الحرق <strong>متساوي التوتّر بمحتوى بروتيني كبروتين البلازما</strong>، وأكبر الفقد إلى الخلالة → وفي نموذج كلبي عيّر حجم البلّوراني فأنتج صيغة <strong>Parkland</strong>. واستنتج أنّ <strong>الغرويّات تُؤجَّل في أول 24 سا</strong> (حتى تعتدل النفوذية الشعرية) ثم تُضاف. وكل الصيغ الكلاسيكية تحسب حجم أول 24 سا <strong>من لحظة الإصابة لا الوصول</strong>؛ وحين حلّ الألبومين لاحقاً محلّ البلازما كغرواني، قُدِّر لاستعادته الانحدار الجَذبي و<strong>كمضاد أكسدة</strong> أيضاً.' },
              { en: '<strong>Pruitt</strong> (→ <strong>Brooke</strong>) found resuscitation causes an obligatory ~<strong>20% drop in extracellular fluid & plasma volume</strong> over 24 h; CO is low day 1 then rises to supernormal in the flow phase. Leaky capillaries pass large molecules into the interstitium; in a 50% TBSA burn ~<strong>50% of given fluid is sequestered in NON-burned tissue</strong>.', ar: '<strong>Pruitt</strong> (→ <strong>Brooke</strong>) وجد أنّ الإنعاش يسبّب هبوطاً إلزامياً ~<strong>20% في السائل خارج الخلوي وحجم البلازما</strong> خلال 24 سا؛ والنتاج منخفض يوم 1 ثم يرتفع لفوق الطبيعي في طور المدّ. والشعريات الراشحة تمرّر جزيئات كبيرة للخلالة؛ وفي حرق 50% TBSA ~<strong>50% من السائل المُعطى يُحتجَز في النسيج غير المحروق</strong>.' },
              { en: '<strong>Plasma & the glycocalyx (newer):</strong> healthy plasma may restore the damaged glycocalyx and reverse capillary leak. In rat lung models (Shupp), Evans-blue extravasation was worst with LR alone, slightly better with LR+albumin, and near-normal with <strong>LR+FFP</strong>; FFP significantly cut edema/g tissue and attenuated endotheliopathy marker SCD-1 (albumin\'s effect was not significant).', ar: '<strong>البلازما والغليكوكاليكس (الأحدث):</strong> البلازما السليمة قد تُصلح الغليكوكاليكس المتضرّر وتعكس التسرّب الشعري. وفي نماذج رئة الجرذ (Shupp) كان نزّ صبغة Evans أسوأ مع رينغر وحده، أفضل قليلاً مع رينغر+ألبومين، وقريباً من الطبيعي مع <strong>رينغر+بلازما طازجة</strong>؛ والبلازما خفضت الوذمة/غ نسيج بوضوح وكبحت مشعر اعتلال البطانة SCD-1 (أثر الألبومين غير ذي دلالة).' },
              { en: '<strong>Decision-support tools:</strong> "Burn Navigator" (computer algorithm) keeps real-world delivery near ~4 mL/kg/%TBSA and helps less-experienced providers. One author starts plasma by <strong>adjusted ideal body weight</strong> (⅓ of the difference between ideal and actual weight, since adipose lacks lean-tissue vascularity/water): FFP <strong>1 unit for 30–50% TBSA, 2 units for >50%</strong> on admission (and again if oliguric ×2 h). Iterative protocols cut fluids from ~4.1 → 3.3 → median <strong>1.7 mL/kg/%TBSA</strong> with better mortality, ventilator-free days, AKI, tracheostomy, dialysis, and O:E length-of-stay 0.4.', ar: '<strong>أدوات دعم القرار:</strong> «Burn Navigator» (خوارزمية حاسوبية) تبقي الإعطاء الواقعي قرب ~4 مل/كغ/%TBSA وتساعد الأقلّ خبرة. وأحد المؤلفَين يبدأ البلازما بـ<strong>الوزن المثالي المعدّل</strong> (ثلث الفرق بين المثالي والفعلي، إذ يفتقر الشحم لوعائية/ماء النسيج النحيل): بلازما طازجة <strong>وحدة لـ30–50% TBSA، ووحدتان لـ>50%</strong> عند القبول (وتُعاد إن استمرّت قلة البول ساعتين). والبروتوكولات المتكرّرة خفضت السوائل من ~4.1 → 3.3 → وسيط <strong>1.7 مل/كغ/%TBSA</strong> مع تحسّن الوفيات وأيام التحرّر من المنفسة والأذية الكلوية وخزع الرغامى والتحال ونسبة الإقامة المرصودة/المتوقّعة 0.4.' },
              { en: '<strong>Why Galveston has TWO terms (pediatric):</strong> the 5000 mL/m² burned term covers the burn losses, but the extra <strong>1500 mL/m² total BSA is the "maintenance" component</strong> — children have a much higher <strong>surface-area-to-body-mass ratio</strong> than adults, so baseline <strong>insensible (evaporative) losses</strong> are proportionally larger and must be replaced on top of the burn-specific fluid. That is why pediatric resuscitation is calculated by body-surface area rather than by weight alone.', ar: '<strong>لماذا لصيغة Galveston حدّان (للأطفال):</strong> حدّ 5000 مل/م² محروقة يغطّي فقد الحرق، أمّا الإضافة <strong>1500 مل/م² من مساحة الجسم الكلية فهي مكوّن «الصيانة»</strong> — فللأطفال <strong>نسبة مساحة سطح إلى كتلة جسم</strong> أعلى بكثير من البالغين، فتكون <strong>الفواقد غير المحسوسة (التبخّرية)</strong> الأساسية أكبر نسبياً ويجب تعويضها فوق سائل الحرق النوعي. ولهذا يُحسَب إنعاش الأطفال بمساحة سطح الجسم لا بالوزن وحده.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ تطبيق Parkland والمؤشّرات',
          title: { en: 'Applying the formula & endpoints', ar: 'تطبيق الصيغة والمؤشّرات' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Give <strong>half in the first 8 h (from the time of injury, not arrival)</strong>, the rest over 16 h. Shortcut: divide the 24-h volume by 16 for the starting hourly rate; or the <strong>"Rule of Tens"</strong> = %TBSA × 10 mL/h as an initial rate.', ar: 'أعطِ <strong>النصف بأول 8 ساعات (من لحظة الإصابة لا الوصول)</strong>، والباقي خلال 16 ساعة. اختصار: اقسم حجم الـ24 ساعة على 16 للمعدّل الساعي الابتدائي؛ أو <strong>«قاعدة العشرات»</strong> = %TBSA × 10 مل/سا كمعدّل بدئي.' },
              { en: 'The formula is only a <em>starting estimate</em> — titrate hourly to the <strong>best endpoint = urine output</strong>: ~30 mL/h or 0.5 mL/kg/h in adults; 1 mL/kg/h in children. Usually needed only for ≥20% TBSA.', ar: 'الصيغة مجرّد <em>تقدير ابتدائي</em> — عايِرها ساعياً وفق <strong>أفضل مؤشّر = الصبيب البولي</strong>: ~30 مل/سا أو 0.5 مل/كغ/سا للبالغين؛ و1 مل/كغ/سا للأطفال. وعادةً يلزم فقط لـ≥20% TBSA.' },
              { en: 'Fluid = <strong>lactated Ringer without dextrose</strong>, except children <2 years (give D5-LR). <strong>Access ladder:</strong> short peripheral catheters in unburned skin first → through burned skin (superficial veins are often thrombosed in full-thickness burns, so unusable) → saphenous cutdown (lower complications than central; now rare thanks to ultrasound) → central. In children <6, intraosseous (proximal tibia) until IV access. Establish access fast — delays worsen outcomes.', ar: 'السائل = <strong>رينغر اللاكتات بلا سكّر</strong>، عدا الأطفال <سنتين (أعطِ D5-LR). <strong>سلّم الوصول:</strong> قثاطر محيطية قصيرة في جلد سليم أولاً → عبر الجلد المحروق (الأوردة السطحية غالباً متخثّرة في الحروق الكاملة فلا تصلح) → بضع الصافن (اختلاطات أقل من المركزي؛ نادر الآن بفضل التصوير فوق الصوتي) → المركزي. وفي الأطفال <6 سنوات، داخل العظم (الظنبوب القريب) حتى يتأمّن الوريد. وأسرِع بتأمين الوصول — فالتأخير يسوّئ النتائج.' },
              { en: '<strong>Hourly titration logic</strong> (e.g., Burn Navigator–style): if UOP <15 mL/h → ↑IVF 20%; 15–29 → ↑10%; 30–45 → ↓10%; 45–200 → ↓20%; >200 → ↓15% every 30 min and check glucose/lactate/Hgb/lytes & osmolality. If unstable or UOP <15 mL/h for ≥2 h despite escalation, or needing >2× the starting rate → call the attending and reassess (Foley, breath sounds, compartment/bladder pressure, inhalation, burn size/depth).', ar: '<strong>منطق المعايرة الساعية</strong> (بأسلوب Burn Navigator مثلاً): إن كان الصبيب <15 مل/سا → ↑السوائل 20%؛ 15–29 → ↑10%؛ 30–45 → ↓10%؛ 45–200 → ↓20%؛ >200 → ↓15% كل 30 دقيقة وافحص الغلوكوز/اللاكتات/الخضاب/الشوارد والأسمولية. وإن كان غير مستقرّ أو الصبيب <15 مل/سا لـ≥ساعتين رغم التصعيد، أو احتاج >ضعف المعدّل البدئي → نادِ الاختصاصي وأعد التقييم (القثطرة، الأصوات التنفّسية، ضغط الحجيرة/المثانة، الاستنشاق، حجم/عمق الحرق).' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'warning',
          html: {
            en: `<strong>"Fluid creep"</strong> (Pruitt, 2000): by the 2000s patients were getting ~2× the Parkland-predicted volume → abdominal compartment syndrome and other complications. Multifactorial causes: <strong>opioid oversedation, surgeon shift-work (lost continuity), older/obese patients with more comorbidities, and better trauma systems bringing remote/previously-nonsurvivable patients to burn centers</strong>. If a patient needs >2× the starting rate or becomes oliguric after reaching maintenance → check Foley, breath sounds, <strong>bladder (compartment) pressure</strong>, burn size/depth, and reassess for inhalation. Plasma resuscitation may restore the glycocalyx and cut volumes. <strong>Hypertonic saline:</strong> theoretical edema benefit but keep serum Na <160 mEq/dL; randomized data showed no volume advantage and some ↑renal failure → not recommended for routine use.`,
            ar: `<strong>«زحف السوائل»</strong> (Pruitt، 2000): بحلول العقد 2000 صار المرضى يأخذون ~ضعف حجم Parkland المتوقّع → متلازمة الحجيرة البطنية واختلاطات أخرى. وأسبابه متعدّدة: <strong>إفراط تركين بالأفيونات، عمل الجرّاحين بنظام النوبات (فقد الاستمرارية)، مرضى أكبر/بدينون بأمراض مرافقة أكثر، وتحسّن أنظمة الرضوح فجلب مرضى نائين/كانوا غير قابلين للبقاء سابقاً</strong>. وإن احتاج المريض >ضعف المعدّل البدئي أو صار قليل البول بعد بلوغ الصيانة → افحص القثطرة البولية والأصوات التنفّسية و<strong>ضغط المثانة (الحجيرة)</strong> وحجم/عمق الحرق، وأعد تقييم الاستنشاق. والإنعاش بالبلازما قد يُصلح الغليكوكاليكس ويُقلّل الأحجام. <strong>المحلول الملحي مفرط التوتّر:</strong> فائدة وذمية نظرية لكن أبقِ صوديوم المصل <160 مكافئ/دل؛ وبيانات معشّاة لم تُظهر ميزة حجمية وبعضها ↑فشل كلوي → غير موصى به للاستعمال الروتيني.`
          }
        },
        {
          type: 'info-box', variant: 'success', hy: '★ مثال محلول',
          html: {
            en: `<strong>Worked example — 70 kg, 40% TBSA.</strong> Parkland 24-h volume = 4 × 70 × 40 = <strong>11,200 mL</strong>. First 8 h (from injury) = ½ = <strong>5,600 mL</strong> → starting rate ≈ 700 mL/h. Quick check by "<strong>Rule of Tens</strong>": %TBSA × 10 = 40 × 10 = <strong>400 mL/h</strong> initial (a deliberately conservative starting point you then titrate up). Either way the formula is just a starting estimate — <strong>hourly UOP drives the rate</strong> (target 0.5 mL/kg/h ≈ 35 mL/h here).`,
            ar: `<strong>مثال محلول — 70 كغ، 40% TBSA.</strong> حجم Parkland لـ24 سا = 4 × 70 × 40 = <strong>11,200 مل</strong>. وأول 8 سا (من الإصابة) = النصف = <strong>5,600 مل</strong> → معدّل بدئي ≈ 700 مل/سا. وفحص سريع بـ«<strong>قاعدة العشرات</strong>»: %TBSA × 10 = 40 × 10 = <strong>400 مل/سا</strong> بدئياً (نقطة بدء متحفّظة عمداً تعايرها صعوداً). وعلى أي حال الصيغة مجرّد تقدير بدئي — <strong>الصبيب البولي الساعي يحكم المعدّل</strong> (الهدف 0.5 مل/كغ/سا ≈ 35 مل/سا هنا).`
          }
        },
        {
          type: 'card', hy: '★ بضع الجَلَبة (Escharotomy)',
          title: { en: 'Escharotomy', ar: 'بضع الجَلَبة' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Circumferential deep-partial/full-thickness burns + edema beneath a rigid eschar → compromised perfusion. Signs: numbness, tingling, ↑digital pain, loss of Doppler signals; or tissue pressure <strong>>30 mmHg</strong>.', ar: 'حروق محيطية جزئية عميقة/كاملة + وذمة تحت جَلَبة قاسية → تروية مهدّدة. العلامات: خدر، نمل، ↑ألم الأصابع، فقد إشارات الدوبلر؛ أو ضغط نسيجي <strong>>30 ملم زئبق</strong>.' },
              { en: 'Incise <strong>medial & lateral</strong> aspects through the eschar only; carry onto thenar/hypothenar if needed; <strong>finger escharotomies are NOT routine</strong>. A constricting <strong>truncal</strong> eschar limits chest excursion → chest escharotomy for ventilation.', ar: 'اشقّ الجانبين <strong>الإنسي والوحشي</strong> عبر الجَلَبة فقط؛ ومدّ إلى بارزة الإبهام/الخنصر عند الحاجة؛ و<strong>بضع جَلَبة الأصابع ليس روتينياً</strong>. والجَلَبة <strong>الجذعية</strong> الخانقة تقيّد تمدّد الصدر → بضع جَلَبة صدري للتهوية.' },
              { en: 'If muscle compartment pressures stay high after escharotomy → <strong>fasciotomy</strong>. Complications: blood loss and transient hypotension (anaerobic metabolite release).', ar: 'إن بقي ضغط حجيرة العضل مرتفعاً بعد بضع الجَلَبة → <strong>بضع لفافة</strong>. الاختلاطات: نزف وهبوط ضغط عابر (تحرّر مستقلَبات لاهوائية).' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 8) إصابة الاستنشاق ===================== */
    {
      id: 'inhalation',
      title: { en: 'Inhalation Injury', ar: 'إصابة الاستنشاق' },
      intro: { en: 'Source: Sabiston 22e, Ch.43 — Inhalation Injury (incl. CO, cyanide, Table 43.3).', ar: 'المصدر: Sabiston ط22، فصل 43 — إصابة الاستنشاق (بما فيها CO والسيانيد، جدول 43.3).' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `A major driver of burn mortality; it prolongs mechanical ventilation (a strong mortality predictor). Damage is mainly <strong>chemical</strong> from inhaled toxins — heat is dispersed in the upper airway, so direct thermal lung injury is rare <strong>except high-pressure steam</strong> (4000× the heat-carrying capacity of dry air). Pathology: ↑bronchial-artery flow & edema, neutrophil influx, sloughing of ciliated epithelium → <strong>fibrin casts</strong> (ball-valve effect → barotrauma, pneumothorax).`,
            ar: `محرّك رئيسي لوفيات الحروق؛ يُطيل التنفّس الآلي (منبئ قوي بالوفاة). الأذية أساساً <strong>كيميائية</strong> من الذيفانات المستنشقة — تتبدّد الحرارة في الطريق العلوي، فالأذية الحرارية المباشرة للرئة نادرة <strong>عدا البخار عالي الضغط</strong> (4000 ضعف سعة الهواء الجاف الحرارية). الإمراض: ↑جريان الشريان القصبي ووذمة، تدفّق عَدِلات، انسلاخ الظهارة المهدّبة → <strong>قوالب فيبرينية</strong> (أثر الصمام الكروي → رضّ ضغطي، ريح صدرية).`
          }
        },
        {
          type: 'info-box', variant: 'success',
          html: {
            en: `<strong>Diagnosis:</strong> history of closed-space exposure, hoarseness, wheezing, carbonaceous sputum, facial burns, singed nasal hairs — each individually has poor sensitivity/specificity, so confirm with <strong>bronchoscopy</strong> (erythema, ulceration, soot below the cords).`,
            ar: `<strong>التشخيص:</strong> قصة تعرّض في مكان مغلق، بحّة، أزيز، قشع فحمي، حروق وجه، شعر أنف محروق — كلٌّ منفرداً ضعيف الحساسية/النوعية، فأكّد بـ<strong>التنظير القصبي</strong> (حُمامى، تقرّح، سُخام تحت الحبال).`
          }
        },
        {
          type: 'card', highlight: true, hy: '★★ تسمم CO',
          title: { en: 'Carbon monoxide (CO)', ar: 'أول أكسيد الكربون (CO)' },
          blocks: [
            { type: 'paragraph', html: {
              en: `Colorless/odorless. Binds hemoglobin with <strong>~200× the affinity of oxygen</strong> → carboxyhemoglobin, and shifts the dissociation curve <strong>left</strong> (impairs O₂ off-loading); also binds <strong>cytochrome c oxidase</strong> → anaerobic shift. Oxygen delivery is impaired even further by <strong>hypoxia-induced cardiac dysfunction</strong> (the failing, hypoxic heart pumps less). Most affects high-output organs (brain, heart) → neurologic changes, arrhythmias, infarction.`,
              ar: `عديم اللون/الرائحة. يرتبط بالخضاب بـ<strong>~200 ضعف شَغَف الأكسجين</strong> → كربوكسي هيموغلوبين، ويُزيح منحنى التفكّك <strong>يساراً</strong> (يُعيق تحرير O₂)؛ ويرتبط أيضاً بـ<strong>سيتوكروم c أوكسيداز</strong> → تحوّل لاهوائي. ويزداد ضعف إيصال الأكسجين أكثر بسبب <strong>خلل وظيفة القلب الناجم عن نقص الأكسجة</strong> (القلب المُنقَص أكسجةً يضخّ أقل). ويصيب أكثر الأعضاء عالية النتاج (الدماغ، القلب) → تغيّرات عصبية، لانظميات، احتشاء.`
            }},
            { type: 'table',
              caption: { en: 'Carboxyhemoglobin levels', ar: 'مستويات الكربوكسي هيموغلوبين' },
              headers: [ { en: 'COHb', ar: 'COHb' }, { en: 'Effect', ar: 'الأثر' } ],
              rows: [
                [ '>5%', { en: 'Toxicity threshold', ar: 'عتبة السمّية' } ],
                [ '>10%', { en: 'Headache', ar: 'صداع' } ],
                [ '20%', { en: 'Dizziness, impaired judgment', ar: 'دوار، اختلال الحكم' } ],
                [ '>30%', { en: 'Dyspnea', ar: 'زلّة تنفّسية' } ],
                [ '>40%', { en: 'Syncope, seizures, obtundation', ar: 'غشي، اختلاجات، ذهول' } ]
              ]
            },
            { type: 'info-box', html: {
              en: `<strong>Treat with 100% O₂</strong> → cuts CO half-life from ~4 h (room air) to ~1 h; consider hyperbaric O₂ in extreme cases.`,
              ar: `<strong>العلاج أكسجين 100%</strong> → يخفض عمر النصف للـCO من ~4 ساعات (هواء الغرفة) إلى ~1 ساعة؛ وفكّر بالأكسجين عالي الضغط في الحالات القصوى.`
            }}
          ]
        },
        {
          type: 'list', style: 'fancy',
          items: [
            { en: '<strong>Cyanide (HCN)</strong> (burning synthetic furnishings/construction materials): normally detoxified to <strong>thiocyanate</strong> (renally excreted), but inhalation overwhelms this → circulating cyanide ion blocks cellular energy production → rapid <strong>ATP depletion & lactic acidosis</strong>. Remove from source; <strong>hydroxocobalamin IV</strong> (turns urine orange). (True contribution debated — HCN has a low flash point and is rapidly oxidized by the fire, limiting exposure.)', ar: '<strong>السيانيد (HCN)</strong> (احتراق الأثاث/مواد البناء الصنعية): يُزال سمّه عادةً إلى <strong>ثيوسيانات</strong> (يُطرح كلوياً)، لكن الاستنشاق يُغرق النظام → أيون سيانيد دائر يحصر إنتاج طاقة الخلية → <strong>نفاد ATP وحُماض لبني</strong> سريع. أبعِد عن المصدر؛ <strong>هيدروكسوكوبالامين وريدي</strong> (يجعل البول برتقالياً). (المساهمة الحقيقية مُختلَف عليها — لـHCN نقطة وميض منخفضة ويتأكسد سريعاً بالنار، فيقلّ التعرّض.)' },
            { en: '<strong>Three clinical stages:</strong> ① acute pulmonary insufficiency (asphyxia, CO, bronchospasm, upper-airway obstruction). ② 72–96 h: ↑extravascular lung water, hypoxia, ARDS-like infiltrates. ③ bronchopneumonia (up to 60%, days 3–10): early = penicillin-resistant <em>Staphylococcus</em>; after 5–7 days = gram-negatives (esp. <em>Pseudomonas, Klebsiella</em>).', ar: '<strong>ثلاث مراحل سريرية:</strong> ① قصور رئوي حاد (اختناق، CO، تشنّج قصبي، انسداد طريق علوي). ② 72–96 سا: ↑ماء الرئة خارج الوعائي، نقص أكسجة، ارتشاحات شبيهة بـARDS. ③ ذات رئة قصبية (حتى 60%، الأيام 3–10): باكراً = عنقوديات مقاومة للبنسلين؛ وبعد 5–7 أيام = سلبيات الغرام (خاصة الزائفة والكلبسيلة).' },
            { en: '<strong>Mechanism detail:</strong> the airway responds to smoke with an immediate surge in <strong>bronchial-artery blood flow</strong> + edema + ↑lung lymph flow (lymph resembles serum → capillary permeability is markedly ↑). Influxing <strong>neutrophils</strong> release proteases and oxygen free radicals (lipid peroxidation → conjugated dienes) and are likely the prime mediators of lung damage — depleting them (nitrogen mustard) before injury blunts lymph flow and diene levels. Ciliated epithelium sloughs from the basement membrane → exudate → fibrin casts; the airway ultimately heals by replacing ciliated cells with <strong>squamous cells and scar</strong>.', ar: '<strong>تفصيل الآلية:</strong> يستجيب الطريق للدخان باندفاع فوري في <strong>جريان الشريان القصبي</strong> + وذمة + ↑جريان لمف الرئة (اللمف يشبه المصل → نفوذية شعرية مرتفعة بوضوح). و<strong>العَدِلات</strong> المتدفّقة تطلق بروتيازات وجذور أكسجين حرّة (بيروكسدة دهنية → ديينات مقترنة) وهي على الأرجح الوسيط الأول لأذية الرئة — واستنزافها (بخردل النتروجين) قبل الإصابة يكبح جريان اللمف ومستويات الديينات. والظهارة المهدّبة تنسلخ عن الغشاء القاعدي → نتحة → قوالب فيبرينية؛ ويلتئم الطريق آخراً باستبدال الخلايا المهدّبة بـ<strong>خلايا حرشفية وندبة</strong>.' }
          ]
        },
        {
          type: 'card', hy: '★ التدبير',
          title: { en: 'Management', ar: 'التدبير' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Keep airways open, maximize gas exchange with minimal barotrauma (permissive hypercapnia, ARDS protocols; tolerate PaO₂ >60 or SaO₂ 92%). A coughing patient clears secretions better than any suction → <strong>extubate as early as safe</strong>.', ar: 'أبقِ الطرق مفتوحة، وعظّم تبادل الغاز بأقل رضّ ضغطي (فرط كربون مسموح، بروتوكولات ARDS؛ تحمّل PaO₂ >60 أو SaO₂ 92%). والمريض الساعل يصفّي مفرزاته أفضل من أي شفط → <strong>انزع الأنبوب أبكر ما يكون آمناً</strong>.' },
              { en: '<strong>Treatments (Table 43.3):</strong> bronchodilators (e.g., albuterol) q2h; <strong>nebulized heparin</strong> 5,000–10,000 units in 3 mL NS q4h; <strong>nebulized acetylcysteine</strong> 20%, 3 mL q4h. Heparin + N-acetylcysteine reduce reintubation & mortality in burned children. Adjuncts: adequate <strong>humidification</strong>; <strong>nebulized racemic epinephrine</strong> to shrink mucosal edema in the recently extubated; and hypertonic saline to provoke a productive cough. (Note: IV heparin likewise cuts cast formation, minute ventilation, and peak inspiratory pressures, but nebulized delivery avoids systemic coagulopathy.)', ar: '<strong>العلاجات (جدول 43.3):</strong> موسّعات قصبية (مثل ألبوتيرول) كل ساعتين؛ <strong>هيبارين مرذوذ</strong> 5,000–10,000 وحدة في 3 مل محلول ملحي كل 4 ساعات؛ <strong>أسيتيل سيستئين مرذوذ</strong> 20%، 3 مل كل 4 ساعات. والهيبارين + N-أسيتيل سيستئين يُقلّلان إعادة التنبيب والوفيات لدى الأطفال المحروقين. وإجراءات مساعِدة: <strong>ترطيب</strong> كافٍ؛ و<strong>إبينفرين راسيمي (racemic) مرذوذ</strong> لتقليص وذمة المخاطية لدى حديثي نزع الأنبوب؛ ومحلول ملحي مفرط التوتّر لإثارة سعال مُنتِج. (ملاحظة: الهيبارين الوريدي أيضاً يقلّل تكوّن القوالب والتهوية الدقيقة وضغوط الشهيق الذروية، لكنّ الترذيذ يتجنّب اعتلال التخثّر الجهازي.)' },
              { en: '<strong>Steroids are NOT beneficial</strong> (unless steroid-dependent or refractory bronchospasm). <strong>High-frequency percussive ventilation</strong> (rate 6–20/min + 200–500/min) recruits alveoli at low pressures and loosens secretions (percussion can itself injure the airway). Prophylactic antibiotics are not indicated; treat documented pneumonia (cover MRSA + Pseudomonas).', ar: '<strong>الستيرويدات غير مفيدة</strong> (إلا عند الاعتماد عليها أو تشنّج قصبي معند). و<strong>التهوية الانتقاضية عالية التردّد</strong> (معدّل 6–20/د + 200–500/د) تجنّد الأسناخ بضغوط منخفضة وتُرخي المفرزات (والانتقاض نفسه قد يؤذي الطريق). والصادّات الوقائية غير مُستطبَبة؛ عالِج ذات الرئة المُوثّقة (غطِّ MRSA + الزائفة).' },
              { en: '<strong>Fluids & extubation:</strong> pulmonary edema is NOT prevented by fluid restriction — adequate resuscitation actually <em>lowers</em> lung water and improves survival, whereas <strong>under-resuscitation worsens lung injury</strong> (neutrophil sequestration). Target normal cardiac index/urine output. Extubate as soon as upper-airway edema resolves (often day 1–2); a coughing patient clears secretions better than any tube, and reintubation is not a failure.', ar: '<strong>السوائل ونزع الأنبوب:</strong> الوذمة الرئوية لا تُمنَع بتقييد السوائل — بل الإنعاش الكافي <em>يخفض</em> ماء الرئة ويحسّن البقيا، بينما <strong>نقص الإنعاش يفاقم أذية الرئة</strong> (احتجاز العَدِلات). استهدف منسب نتاج قلبي/صبيب بولي طبيعياً. وانزع الأنبوب فور زوال وذمة الطريق العلوي (غالباً يوم 1–2)؛ فالمريض الساعل ينظّف مفرزاته أفضل من أي أنبوب، وإعادة التنبيب ليست فشلاً.' }
            ]}
          ]
        },
        {
          type: 'compare-grid',
          cards: [
            { variant: 'acute', title: { en: 'Carbon monoxide (CO)', ar: 'أول أكسيد الكربون (CO)' },
              blocks: [{ type: 'list', style: 'fancy', items: [
                { en: 'Binds Hgb ~<strong>200×</strong> O₂ affinity → carboxyhemoglobin; <strong>left-shifts</strong> the dissociation curve; also binds cytochrome c oxidase. Presume in all suspected inhalation.', ar: 'يرتبط بالخضاب ~<strong>200×</strong> شَغَف O₂ → كربوكسي هيموغلوبين؛ <strong>يُزيح المنحنى يساراً</strong>؛ ويرتبط بسيتوكروم c أوكسيداز. افترِضه في كل استنشاق مشتبه.' },
                { en: 'Hits high-output organs (brain/heart) → AMS, arrhythmia, infarct. <strong>Pulse oximetry reads falsely normal.</strong> Dx = carboxyhemoglobin level (>5% toxic).', ar: 'يصيب الأعضاء عالية النتاج (الدماغ/القلب) → اضطراب وعي، لانظمية، احتشاء. و<strong>مقياس التأكسج «طبيعي كذباً».</strong> التشخيص = مستوى كربوكسي هيموغلوبين (>5% سامّ).' },
                { en: '<strong>Tx = 100% O₂</strong> (half-life ~4 h → ~1 h); hyperbaric O₂ for extreme cases.', ar: '<strong>العلاج = O₂ 100%</strong> (عمر النصف ~4 سا → ~1 سا)؛ وأكسجين عالي الضغط للحالات القصوى.' }
              ]}]
            },
            { variant: 'malignant', title: { en: 'Hydrogen cyanide (HCN)', ar: 'سيانيد الهيدروجين (HCN)' },
              blocks: [{ type: 'list', style: 'fancy', items: [
                { en: 'From burning synthetics; normally cleared as <strong>thiocyanate</strong> but overwhelmed → cyanide ion blocks the electron transport chain.', ar: 'من احتراق الصنعيات؛ يُصفّى عادةً كـ<strong>ثيوسيانات</strong> لكنه يُغرَق → أيون السيانيد يحصر سلسلة نقل الإلكترون.' },
                { en: 'ATP depletion → <strong>lactic acidosis</strong> (high anion gap) with normal PaO₂. Contribution debated (low flash point, rapidly oxidized).', ar: 'نفاد ATP → <strong>حُماض لبني</strong> (فجوة شاردية عالية) مع PaO₂ طبيعي. مساهمته مُختلَف عليها (وميض منخفض، يتأكسد سريعاً).' },
                { en: '<strong>Tx = remove from source + hydroxocobalamin IV</strong> (urine turns orange).', ar: '<strong>العلاج = الإبعاد عن المصدر + هيدروكسوكوبالامين وريدي</strong> (البول يصير برتقالياً).' }
              ]}]
            }
          ]
        }
      ]
    },
    /* ===================== 9) العناية بالجرح والمضادات ===================== */
    {
      id: 'wound',
      title: { en: 'Wound Care & Antimicrobials', ar: 'العناية بالجرح والمضادات' },
      intro: { en: 'Source: Sabiston 22e, Ch.43 — Wound assessment, dressings & antimicrobials (Table 43.5).', ar: 'المصدر: Sabiston ط22، فصل 43 — تقييم الجرح والضمادات والمضادات (جدول 43.5).' },
      blocks: [
        {
          type: 'info-box', variant: 'info',
          html: {
            en: `Burn-wound therapy runs in three stages: <strong>assessment → management → rehabilitation</strong>. The initial dressing has four jobs: ① protect the damaged epithelium and minimize bacterial/fungal colonization ② splint in a position of function ③ stay reasonably occlusive to cut evaporative heat loss/cold stress ④ provide comfort over a painful wound. Easy extremes: a large 3° burn → excise + graft/flap; a clearly superficial burn → heals with almost any reasonable care. The hard case is the <strong>indeterminate burn</strong> — letting it "declare" means painful dressing changes, longer stay, and delayed reintegration, so accurate early assessment (and dermis-sparing tools) is the goal.`,
            ar: `تجري معالجة جرح الحرق بثلاث مراحل: <strong>تقييم → تدبير → تأهيل</strong>. وللضماد البدئي أربع مهامّ: ① حماية الظهارة المتضرّرة وتقليل الاستعمار الجرثومي/الفطري ② تجبير بوضع وظيفي ③ سَتْر معقول لتقليل فقد الحرارة التبخّري/كرب البرد ④ توفير راحة فوق جرح مؤلم. والطرفان السهلان: حرق د3 كبير → استئصال + طعم/شريحة؛ وحرق سطحي واضح → يشفى بأي رعاية معقولة. والحالة الصعبة هي <strong>الحرق غير المحدّد</strong> — وترْكُه «ليُعلن نفسه» يعني تبديلات مؤلمة وإقامة أطول وتأخّر اندماج، فالهدف تقييم باكر دقيق (وأدوات تحفظ الأدمة).`
          }
        },
        {
          type: 'paragraph',
          html: {
            en: `Accurate depth assessment is essential. Clinical assessment of indeterminate (mid-to-deep partial) burns is only <strong>60–80% accurate</strong>, even by experts (in the BIAS study a multidisciplinary panel of burn experts predicted whether an indeterminate burn would end up <strong>non-healing/grafted with ~73% accuracy</strong>); topical antibiotics form a <strong>pseudoeschar</strong> that makes wounds look deeper. Adjuncts: laser Doppler imaging (most validated of the older tools), and newer multispectral-imaging AI (<strong>DeepView</strong>, >90% accuracy, not yet commercial as of 2025). <strong>Enzymatic debridement with bromelain</strong> (Nexobrid, FDA-approved 2023) removes eschar while sparing healthy dermis, allowing direct depth assessment 2.8–5.9 days sooner and less autografting. Selective tools also include the circular dermatome, dermabrasion, and water-jet scalpel (Versajet).`,
            ar: `تقدير العمق الدقيق أساسي. التقييم السريري للحروق غير المحدّدة (جزئية متوسّطة–عميقة) دقّته فقط <strong>60–80%</strong> حتى عند الخبراء (وفي دراسة BIAS تنبّأ فريق متعدّد الاختصاصات من خبراء الحروق بأنّ الحرق غير المحدّد سينتهي <strong>غير ملتئم/مُطعَّماً بدقّة ~73%</strong>)؛ والمضادات الموضعية تُشكّل <strong>جَلَبة كاذبة (pseudoeschar)</strong> تجعل الجرح يبدو أعمق. أدوات مساعدة: تصوير الدوبلر بالليزر (الأكثر تحقّقاً من القديمة)، وتصوير متعدّد الأطياف بالذكاء الاصطناعي الأحدث (<strong>DeepView</strong>، دقّة >90%، غير تجاري حتى 2025). و<strong>التنضير الأنزيمي بالبروميلين</strong> (Nexobrid، مُعتمَد FDA 2023) يزيل الجَلَبة مع حفظ الأدمة السليمة، فيتيح تقدير العمق مباشرةً أبكر بـ2.8–5.9 يوماً وتطعيماً ذاتياً أقل. وأدوات انتقائية أخرى: المِبضع الأسطواني، سحج الجلد، ومِبضع النفّاث المائي (Versajet).`
          }
        },
        {
          type: 'info-box',
          html: {
            en: `<strong>Dressing by depth:</strong> superficial epidermal → no dressing, topical salve + oral NSAIDs. Partial-thickness → daily/alternate-day topical antibiotic + gauze, or longer-lasting silver dressings, or temporary biologic/synthetic cover. Deep-partial/full-thickness (>5 cm²) → excision & grafting; dressing meanwhile holds bacterial counts in check. Untreated wounds reach <strong>>10⁵ organisms/gram</strong> → invasion → systemic infection.`,
            ar: `<strong>الضماد حسب العمق:</strong> السطحي البَشَري → بلا ضماد، مرهم موضعي + NSAIDs فموية. الجزئي → مضاد موضعي يومي/كل يومين + شاش، أو ضمادات فضّية أطول أمداً، أو تغطية حيوية/صنعية مؤقتة. الجزئي العميق/الكامل (>5 سم²) → استئصال وتطعيم؛ والضماد ريثما ذلك يكبح أعداد الجراثيم. والجروح غير المعالَجة تبلغ <strong>>10⁵ مستعمرة/غ</strong> → غزو → إنتان جهازي.`
          }
        },
        {
          type: 'table', hy: '★★ المضادات الموضعية (جدول 43.5)',
          caption: { en: 'Topical antimicrobials — salves, soaks, dressings', ar: 'المضادات الموضعية — مراهم، نقائع، ضمادات' },
          headers: [ { en: 'Agent', ar: 'العامل' }, { en: 'Eschar', ar: 'الجَلَبة' }, { en: 'Key notes', ar: 'ملاحظات مفتاحية' } ],
          rows: [
            [ { en: 'Silver sulfadiazine 1% (Silvadene)', ar: 'سلفاديازين الفضة 1%' }, { en: 'No', ar: 'لا يخترق' }, { en: 'Broad, painless; transient leukopenia (3–5 d); inhibits epithelialization', ar: 'واسع، غير مؤلم؛ قلة كريات بيض عابرة (3–5 أيام)؛ يثبّط التظهّر' } ],
            [ { en: 'Mafenide acetate 11% (Sulfamylon)', ar: 'أسيتات المافينيد 11%' }, { en: 'Yes (penetrates)', ar: 'نعم (يخترق)' }, { en: 'Best vs Pseudomonas/Enterococcus & for ears/small full-thickness; carbonic-anhydrase inhibitor → metabolic acidosis; painful', ar: 'الأفضل ضد الزائفة/المكورة المعوية وللأذن/الحروق الكاملة الصغيرة؛ مثبّط أنهيدراز الكربون → حُماض استقلابي؛ مؤلم' } ],
            [ { en: 'Bacitracin / neomycin / polymyxin B', ar: 'باسيتراسين/نيومايسين/بوليميكسين B' }, { en: 'No', ar: 'لا' }, { en: 'Clear, painless; face, grafts, healing donor sites, small partial burns', ar: 'صافٍ، غير مؤلم؛ الوجه، الطعوم، مواقع المانح، الحروق الجزئية الصغيرة' } ],
            [ { en: 'Mupirocin', ar: 'موبيروسين' }, { en: 'No', ar: 'لا' }, { en: 'Better gram-positive incl. MRSA', ar: 'أفضل لإيجابيات الغرام بما فيها MRSA' } ],
            [ { en: 'Nystatin', ar: 'نيستاتين' }, { en: '—', ar: '—' }, { en: 'Antifungal; do NOT combine with mafenide', ar: 'مضاد فطور؛ لا يُمزَج مع المافينيد' } ],
            [ { en: 'Silver nitrate 0.5% (soak)', ar: 'نترات الفضة 0.5% (نقيع)' }, { en: 'No', ar: 'لا' }, { en: 'Painless; stains black; hypotonic → electrolyte leaching, rare methemoglobinemia', ar: 'غير مؤلم؛ يصبغ السطوح بالرمادي الباهت أو الأسود عند جفافه؛ ومحلوله ناقص التوتّر → نزّ شوارد (وميتهيموغلوبينية نادرة)' } ],
            [ { en: "Dakin's 0.025–0.5% (soak)", ar: 'محلول داكين 0.025–0.5% (نقيع)' }, { en: '—', ar: '—' }, { en: 'Na-hypochlorite; cytotoxic to healing cells; inactivated by protein (change often)', ar: 'هيبوكلوريت الصوديوم؛ سامّ للخلايا الملتئمة؛ يُعطَّل بالبروتين (يُغيَّر كثيراً)' } ],
            [ { en: 'Vashe (hypochlorous-acid soak)', ar: 'Vashe (نقيع حمض الهيبوكلوروز)' }, { en: '—', ar: '—' }, { en: 'A Dakin analog that delivers the hypochlorous ion (HOCl) rather than hypochlorite — broad antimicrobial with a gentler tissue profile', ar: 'نظير لمحلول داكين يوفّر أيون الهيبوكلوروز (HOCl) بدل الهيبوكلوريت — مضاد جراثيم واسع بأثر أرفق على النسيج' } ],
            [ { en: 'Domboro 0.25% (acetic acid soak)', ar: 'دومبورو 0.25% (نقيع حمض الخل)' }, { en: '—', ar: '—' }, { en: 'Effective vs Pseudomonas; inhibits biofilm', ar: 'فعّال ضد الزائفة؛ يثبّط الغشاء الحيوي' } ],
            [ { en: 'Silver-containing dressings', ar: 'ضمادات حاوية للفضة' }, { en: 'No', ar: 'لا' }, { en: 'Stay 3–7 days → fewer painful changes; can\'t observe the wound', ar: 'تبقى 3–7 أيام → تبديلات مؤلمة أقل؛ لا تتيح مراقبة الجرح' } ]
          ]
        },
        {
          type: 'info-box', variant: 'info',
          html: {
            en: `<strong>Three classes of topicals — trade-offs:</strong> <strong>salves</strong> (applied daily under gauze; lose potency between changes; frequent changes cause shearing/graft loss + pain), <strong>soaks</strong> (solution can be topped up without removing the dressing → stays effective, but macerates skin), and <strong>antimicrobial dressings</strong> (silver; stay 3–7 days → less pain/effort but can't watch the wound). <strong>Systemic perioperative antibiotics</strong> (covering S. aureus, Pseudomonas, Klebsiella) reduce wound sepsis until closure and likely benefit >30% TBSA burns — but are NOT given as routine prophylaxis otherwise.`,
            ar: `<strong>ثلاثة أصناف موضعية — مقايضات:</strong> <strong>المراهم</strong> (يومياً تحت شاش؛ تفقد فعاليتها بين التبديلات؛ والتبديل المتكرّر يسبّب قصّاً/فقد طعم + ألماً)، <strong>النقائع</strong> (يمكن تجديد المحلول بلا نزع الضماد → تبقى فعّالة لكن تُبلّل الجلد)، و<strong>الضمادات المضادّة</strong> (فضّة؛ تبقى 3–7 أيام → ألم/جهد أقل لكن لا تتيح مراقبة الجرح). و<strong>الصادّات الجهازية حول العملية</strong> (تغطّي المكوّرة العنقودية والزائفة والكلبسيلة) تقلّل إنتان الجرح حتى الإغلاق وترجَّح فائدتها لحروق >30% TBSA — لكنها <strong>ليست</strong> وقاية روتينية عدا ذلك.`
          }
        },
        {
          type: 'info-box', variant: 'warning', hy: '★ تركيز المافينيد — تفصيل يُربك',
          html: {
            en: `<strong>Mafenide acetate comes in two distinct preparations — don't conflate the percentages.</strong> The classic <strong>salve (cream)</strong> for direct application to eschar is roughly an <strong>8.5%</strong> mafenide-acetate cream (some references round this differently, so the figure quoted as the cream's strength varies in the literature). Separately, mafenide is also used as a dilute <strong>5% aqueous solution/soak</strong> — a soak that can be re-wetted through the dressing without removal. The board-relevant pitfall: the salve and the soak are <strong>different concentrations and different dosage forms</strong> (cream applied directly vs solution wicked into gauze), and the <strong>5% mafenide-acetate solution has reportedly been withdrawn from the marketplace</strong>, leaving the cream as the practically available form. Either way, the pharmacology is unchanged: mafenide <strong>penetrates eschar and cartilage</strong> (best for ears/nose and small full-thickness wounds), is a <strong>carbonic-anhydrase inhibitor → metabolic acidosis</strong>, and is <strong>painful</strong> on application.`,
            ar: `<strong>أسيتات المافينيد بتحضيرَين متمايزَين — لا تخلط النِّسَب المئوية.</strong> فالـ<strong>مرهم (الكريم)</strong> الكلاسيكي للتطبيق المباشر على الجَلَبة هو تقريباً كريم أسيتات مافينيد بتركيز <strong>8.5%</strong> (وبعض المراجع تُقرّب هذه القيمة على نحوٍ مختلف، فيتباين الرقم المنسوب لقوّة الكريم في الأدبيّات). وبشكلٍ منفصل، يُستعمل المافينيد أيضاً كـ<strong>محلول/نقيع مائي مخفّف بتركيز 5%</strong> — نقيعٌ يمكن إعادة ترطيبه عبر الضماد بلا نزعه. والمَزلق المهمّ للبورد: المرهم والنقيع <strong>تركيزان مختلفان وشكلان دوائيّان مختلفان</strong> (كريم يُطبَّق مباشرةً مقابل محلول يتشرّبه الشاش)، كما أنّ <strong>محلول أسيتات المافينيد 5% قد سُحب من السوق حسب المصدر</strong>، فيبقى الكريم هو الشكل المتاح عملياً. وعلى أي حال لا تتبدّل الحركة الدوائية: المافينيد <strong>يخترق الجَلَبة والغضروف</strong> (الأفضل للأذن/الأنف والحروق الكاملة الصغيرة)، وهو <strong>مثبّط أنهيدراز الكربون → حُماض استقلابي</strong>، و<strong>مؤلم</strong> عند التطبيق.`
          }
        }
      ]
    },

    /* ===================== 10) الاستئصال والتطعيم والبدائل ===================== */
    {
      id: 'surgery',
      title: { en: 'Excision, Grafting & Skin Substitutes', ar: 'الاستئصال والتطعيم وبدائل الجلد' },
      intro: { en: 'Source: Sabiston 22e, Ch.43 — Excision & Grafting; Biologic coverings (Table 43.4).', ar: 'المصدر: Sabiston ط22، فصل 43 — الاستئصال والتطعيم؛ التغطيات الحيوية (جدول 43.4).' },
      blocks: [
        {
          type: 'card', highlight: true, hy: '★★ الاستئصال المبكر والتطعيم',
          title: { en: 'Early excision & grafting', ar: 'الاستئصال المبكر والتطعيم' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Deep-partial & full-thickness burns do not heal timely without autografting — <em>"no advantage to unexcised eschar"</em>; the rule is "close the wound promptly." <strong>Early excision (Janzekovic, 1970s)</strong> beats serial debridement in survival, blood loss, sepsis, and length of stay.', ar: 'الحروق الجزئية العميقة والكاملة لا تشفى بوقتها بلا تطعيم ذاتي — <em>«لا فائدة من جَلَبة غير مستأصلة»</em>؛ والقاعدة «أغلق الجرح فوراً». و<strong>الاستئصال المبكر (Janzekovic، السبعينيات)</strong> يتفوّق على التنضير المتسلسل في البقيا والنزف والإنتان وطول الإقامة.' },
              { en: 'Excise <strong>tangentially to punctate bleeding</strong> (rarely to fascia); excise early when blood loss is lower (vasoconstrictors + edema planes) — after 4–7 days the wound is hyperemic and bleeds more (use epinephrine, thrombin, tourniquets).', ar: 'استأصل <strong>مماسياً حتى النزّ النقطي</strong> (نادراً للفافة)؛ واستأصل باكراً حين يكون النزف أقل (مضيّقات وعائية + مستويات وذمة) — وبعد 4–7 أيام يصير الجرح محتقناً وينزف أكثر (استخدم إبينفرين، ثرومبين، عاصبات).' },
              { en: 'Cover with the patient\'s own <strong>split-thickness autograft</strong>. Up to 20–30% TBSA can be closed in one operation. Sheet or narrow-mesh (≤2:1) for cosmesis; in massive burns use widely meshed (4:1+) autograft + cadaver allograft overlay (4:1 heals under allograft in ~21 days). Save unmeshed grafts for hands/face.', ar: 'غطِّ بـ<strong>طعم ذاتي جزئي الثخانة</strong> من المريض. وحتى 20–30% TBSA تُغلَق بعملية واحدة. صفائحي أو شبك ضيّق (≤2:1) تجميلياً؛ وفي الحروق الهائلة استخدم طعماً ذاتياً واسع الشبك (4:1+) + تغطية بطعم مثلي جثثي (الـ4:1 يلتئم تحته خلال ~21 يوماً). واحفظ الطعوم غير المشبّكة لليدين/الوجه.' },
              { en: '<strong>Graft loss causes</strong> (in order): ① inadequate excision (residual necrosis) ② shear ③ infection ④ fluid collection under the graft. Countermeasures: excise to <strong>punctate bleeding</strong>, meticulous hemostasis, appropriate meshing or "rolling" of sheet grafts/bolsters (prevents fluid pockets), <strong>immobilize</strong> the grafted area (prevents shear), and topical antimicrobials at surgery (controls infection). Full-thickness grafts give the best scarring (more dermis) but are limited & non-renewable.', ar: '<strong>أسباب فقد الطعم</strong> (بالترتيب): ① استئصال ناقص (نخر متبقٍّ) ② قصّ ③ إنتان ④ تجمّع سائل تحت الطعم. والتدابير المضادّة: استأصل حتى <strong>النزّ النقطي</strong>، إرقاء دقيق، تشبيك مناسب أو «دحرجة» الطعوم الصفائحية/الضمادات الرابطة (يمنع جيوب السائل)، و<strong>تثبيت</strong> منطقة الطعم (يمنع القصّ)، ومضادّات موضعية وقت الجراحة (يضبط الإنتان). والطعوم الكاملة الثخانة تعطي أفضل ندبة (أدمة أكثر) لكنها محدودة وغير متجدّدة.' },
              { en: '<strong>Timing & staging:</strong> most surgeons excise within the first week — either serially (portions on consecutive days) or the whole wound in one procedure (limited by hypothermia, massive blood loss, and anesthesia capacity). Excising immediately after stabilization minimizes blood loss; ASCS/allograft strategies extend how much area can be closed when autograft is scarce.', ar: '<strong>التوقيت والتدريج:</strong> معظم الجرّاحين يستأصلون خلال الأسبوع الأول — إمّا تسلسلياً (أجزاء في أيام متتالية) أو الجرح كلّه بعملية واحدة (يحدّها انخفاض الحرارة والنزف الهائل وقدرة التخدير). والاستئصال فور التثبيت يقلّل النزف؛ واستراتيجيات ASCS/الطعم المثلي توسّع المساحة القابلة للإغلاق حين يندر الطعم الذاتي.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ توسيع المانح وبدائل الجلد',
          title: { en: 'Donor-sparing tech & skin substitutes', ar: 'تقنيات توفير المانح وبدائل الجلد' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Cultured epithelial autografts (CEA)</strong> (keratinocyte sheets from a small full-thickness biopsy): the whole rationale for CEA in the truly massive burn is that <strong>nearly the entire body can be resurfaced with grafts grown from a single small full-thickness biopsy</strong> — the cells are expanded in culture, so a donor site that could never cover >80% TBSA on its own becomes the seed for sheets covering it. Indicated for >80% TBSA with limited donor sites; downsides: 2–3 weeks to grow, 50–75% take, fragile to mechanical trauma, ↑scarring (no dermis), SCC risk, costly. In a >80% TBSA comparison, the <strong>conventional-treatment group had LOWER acute LOS and fewer later reconstructions</strong> than CEA — more research needed; CEA may be optimal combined with a dermal equivalent.', ar: '<strong>الطعوم الظهارية المستنبتة (CEA)</strong> (صفائح خلايا قرنية من خزعة صغيرة كاملة الثخانة): وكامل المسوّغ لاستعمالها في الحرق الهائل هو أنّ <strong>الجسم بأكمله تقريباً يمكن تغطيته بطعوم تُنمّى من خزعة واحدة صغيرة كاملة الثخانة</strong> — إذ تُوسَّع الخلايا في المُستنبَت، فيغدو موقعٌ مانحٌ يعجز وحده عن تغطية >80% TBSA بذرةً لصفائح تغطّيه. مُستطبّة لـ>80% TBSA مع مواقع مانحة محدودة؛ مساوئها: 2–3 أسابيع للنمو، أخذ 50–75%، هشّة أمام الرضّ الميكانيكي، ↑ندبة (بلا أدمة)، خطر سرطانة شائكة، مكلفة. وفي مقارنة >80% TBSA كانت <strong>مجموعة العلاج التقليدي بإقامة حادّة أقصر وعمليات ترميم لاحقة أقلّ</strong> من CEA — يلزم بحث أكثر؛ وقد تكون CEA مثلى مع مكافئ أدمي.' },
              { en: '<strong>RECELL autologous skin-cell suspension (ASCS):</strong> point-of-care, expands to <strong>80:1</strong>; ~32% less donor skin; noninferior healing to autograft; reduces length of stay/cost. <strong>How it is made:</strong> a very thin donor split-thickness graft is harvested at only <strong>6–8/1000 inch (0.006–0.008")</strong>, placed in a small well with an <strong>enzyme</strong> that loosens the extracellular attachments between cells, then mechanically <strong>delaminated with a scalpel</strong> — yielding a sprayable suspension of mostly <strong>keratinocytes and fibroblasts but also melanocytes</strong> (the melanocyte content helps restore pigment, unlike keratinocyte-only products).', ar: '<strong>تعليق الخلايا الجلدية الذاتي RECELL (ASCS):</strong> عند السرير، يتوسّع لـ<strong>80:1</strong>؛ ~32% جلد مانح أقل؛ شفاء غير أدنى من الطعم؛ يُقلّل الإقامة/التكلفة. <strong>كيف يُحضَّر:</strong> يُؤخَذ طعم جزئي الثخانة رقيق جداً بسماكة <strong>6–8/1000 إنش فقط (0.006–0.008")</strong>، يُوضَع في حُفيرة صغيرة مع <strong>أنزيم</strong> يفكّ الارتباطات خارج الخلوية بين الخلايا، ثم يُفصَل ميكانيكياً <strong>بالمِبضع</strong> — فينتج تعليقٌ قابل للرشّ قوامه أساساً <strong>خلايا قرنية وأرومات ليفية، لكن يضمّ أيضاً خلايا ميلانينية (melanocytes)</strong> (ووجود الخلايا الميلانينية يساعد على استعادة التصبّغ، بخلاف المنتجات المقتصرة على الخلايا القرنية).' },
              { en: '<strong>ASCS phase-III evidence:</strong> two prospective <strong>BARDA-funded randomized controlled trials</strong> used an <strong>intrapatient-control</strong> design (each patient served as their own control). At <strong>week 8, healing was noninferior — 92.3% (ASCS + autograft) vs 84.6% (autograft alone)</strong> — while using <strong>~32% less donor skin (p<0.001)</strong>, with less pain and higher patient satisfaction in the ASCS arm.', ar: '<strong>برهان ASCS من الطور الثالث:</strong> تجربتان مستقبليتان <strong>معشّاتان مضبوطتان مموَّلتان من BARDA</strong> اعتمدتا تصميم <strong>الشاهد داخل المريض نفسه</strong> (كل مريض شاهدُ نفسه). وعند <strong>الأسبوع 8 كان الالتئام غير أدنى — 92.3% (ASCS + طعم ذاتي) مقابل 84.6% (الطعم الذاتي وحده)</strong> — مع استعمال <strong>~32% جلد مانح أقل (p<0.001)</strong>، وألمٍ أقل ورضا مرضى أعلى في ذراع ASCS.' },
              { en: 'Apply biologic/synthetic covers <strong>within 72 h</strong> (before heavy colonization).', ar: 'طبّق التغطيات الحيوية/الصنعية <strong>خلال 72 ساعة</strong> (قبل الاستعمار الكثيف).' }
            ]},
            { type: 'table',
              caption: { en: 'Biologic & synthetic coverings (Table 43.4)', ar: 'التغطيات الحيوية والصنعية (جدول 43.4)' },
              headers: [ { en: 'Covering', ar: 'التغطية' }, { en: 'Note', ar: 'ملاحظة' } ],
              rows: [
                [ { en: 'Allograft (cadaver skin)', ar: 'طعم مثلي (جلد جثّة)' }, { en: 'Engrafts & gives skin functions; viral-transmission risk; immunosuppressed pts don\'t reject for weeks. Forms differ: <strong>fresh/frozen allograft is LIVE tissue</strong> (cells viable, can vascularize) whereas <strong>glycerol-treated allograft is processed to lyse the living cells</strong>, leaving the extracellular matrix/proteins intact (non-viable scaffold). Caveat: a meshed, engrafted cadaver allograft can leave a residual <strong>"mesh-pattern" imprint in the host dermis</strong> — a cosmetic disadvantage', ar: 'يلتحم ويؤدّي وظائف الجلد؛ خطر نقل فيروسي؛ المكبوتون مناعياً لا يرفضونه أسابيع. وأشكاله تختلف: <strong>الطعم الطازج/المجمّد نسيج حيّ</strong> (خلاياه حيّة وقد يتوعّى) بينما <strong>الطعم المعالَج بالغليسرول يُعالَج لإحلال الخلايا الحيّة</strong> فتبقى المطرَس/البروتينات خارج الخلوية سليمة (سقالة غير حيّة). وتنبيه: الطعم الجثثي المشبّك الملتحم قد يترك بصمة <strong>«نمط الشبك» متبقّية في أدمة المضيف</strong> — وهي مساوئ تجميلية' } ],
                [ { en: 'Xenograft (pig/fish skin)', ar: 'طعم غيري (جلد خنزير/سمك)' }, { en: 'Occlusive temporary cover, some immunologic benefit', ar: 'تغطية مؤقتة ساترة، فائدة مناعية بعض الشيء' } ],
                [ { en: 'Biobrane / Permeaderm', ar: 'Biobrane / Permeaderm' }, { en: 'Collagen-coated silicone sheet; superficial 2° & donor sites; no antimicrobial', ar: 'صفيحة سيليكون مغلّفة بالكولاجين؛ للحروق السطحية الدرجة 2 ومواقع المانح؛ بلا مضاد جرثومي' } ],
                [ { en: 'Suprathel', ar: 'Suprathel' }, { en: 'Dissolves; pH <5.5 inhibits microbes', ar: 'يذوب؛ pH <5.5 يثبّط الجراثيم' } ],
                [ { en: 'Integra / BTM (dermal templates)', ar: 'Integra / BTM (قوالب أدمية)' }, { en: 'Collagen + silicone; for full-thickness; needs 2 operations; may reduce scarring', ar: 'كولاجين + سيليكون؛ للكامل الثخانة؛ يحتاج عمليتين؛ قد يُقلّل الندبة' } ],
                [ { en: 'StrataGraft (FDA 2021)', ar: 'StrataGraft (FDA 2021)' }, { en: 'Bioengineered allogeneic keratinocytes + dermal fibroblasts in collagen; full stratified epithelium with stratum corneum; meshable, fixed with fibrin/cyanoacrylate/staples; equivalent to autograft with NO donor site; DNA undetectable at 3 mo (turns over); ~$40/cm²', ar: 'خلايا قرنية مثلية + أرومات ليفية أدمية في كولاجين؛ ظهارة طبقية كاملة بطبقة قرنية؛ قابل للتشبيك، يُثبَّت بفيبرين/سيانوأكريلات/دبابيس؛ مكافئ للطعم بلا موقع مانح؛ DNA غير قابل للكشف بـ3 أشهر (يتجدّد)؛ ~40$/سم²' } ]
              ]
            }
          ]
        },
        {
          type: 'card', hy: '★ تقليل الندبة والأدمة',
          title: { en: 'Scar minimization & the dermal problem', ar: 'تقليل الندبة ومشكلة الأدمة' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Almost all patients survive to bear their scars; contracture causes functional + cosmetic deficits. <strong>Full-thickness grafts scar best</strong> because both graft types have a complete epidermis — the advantage lies in the near-complete <strong>dermis</strong>.', ar: 'يبقى معظم المرضى ليحملوا ندباتهم؛ والتقفّع يسبّب عجزاً وظيفياً + تجميلياً. و<strong>الطعوم الكاملة الثخانة تترك أفضل ندبة</strong> لأنّ نوعَي الطعم لهما بشرة كاملة — والميزة في <strong>الأدمة</strong> شبه الكاملة.' },
              { en: 'But full-thickness donor skin is scarce & non-renewable (tissue expanders impractical for most). Thicker split-thickness grafts do NOT reliably scar better and prolong donor-site healing → <strong>standard-thickness STSG is appropriate for acute coverage</strong>.', ar: 'لكنّ جلد المانح الكامل نادر وغير متجدّد (موسّعات النسيج غير عملية لمعظم الحالات). والطعوم الجزئية الأثخن لا تترك ندبة أفضل بثبات وتُطيل شفاء المانح → <strong>الطعم الجزئي بثخانة قياسية مناسب للتغطية الحادّة</strong>.' },
              { en: 'Dermal supply alternatives: <strong>engrafted cadaver dermis</strong> (epidermis dermabraded 1–2 wk later → matrix scaffold for host dermal ingrowth), commercial decellularized preserved dermis, and dermal templates (Integra/BTM) forming a neo-dermis — all may cut contracture; long-term results still unknown.', ar: 'بدائل توريد الأدمة: <strong>أدمة جثثية ملتحمة</strong> (تُسحَج بشرتها بعد 1–2 أسبوع → سقالة مطرَس لنموّ أدمة المضيف)، أدمة محفوظة منزوعة الخلايا تجارية، وقوالب أدمية (Integra/BTM) تُشكّل أدمة جديدة — كلها قد تقلّل التقفّع؛ والنتائج بعيدة المدى مجهولة بعد.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ الجراحة الأقل بضعاً و ERAS',
          title: { en: 'Minimally invasive grafting & enhanced recovery', ar: 'التطعيم الأقل بضعاً والتعافي المعزَّز' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Dermal-sparing excision + autologous cells:</strong> Kahn et al. combined bromelain (Nexobrid) chemical escharotomy with ASCS (RECELL). As early as <strong>2 h after bromelain removal</strong>, clearly full-thickness areas get meshed STSG + ASCS overspray, while deep-to-mid partial areas get cell-suspension spray alone; dressed with polylactic-acid sheets (Suprathel) or porous polyethylene film → ~<strong>300% reduction in donor-site size</strong>.', ar: '<strong>استئصال يحفظ الأدمة + خلايا ذاتية:</strong> Kahn وزملاؤه جمعوا بضع الجَلَبة الكيميائي بالبروميلين (Nexobrid) مع ASCS (RECELL). وباكراً بعد <strong>ساعتين من إزالة البروميلين</strong>، تأخذ المناطق الكاملة الثخانة الواضحة طعماً مشبّكاً + رشّ ASCS، بينما المناطق الجزئية العميقة–المتوسّطة تأخذ رشّ تعليق خلوي وحده؛ وتُضمَّد بصفائح حمض اللبنيك (Suprathel) أو غشاء بولي إيثيلين مسامي → ~<strong>خفض 300% بحجم موقع المانح</strong>.' },
              { en: '<strong>ERAS after burns</strong> (first formal protocol 2018, ~20 y after Kehlet introduced ERAS): centers already use temperature/fluids/nutrition components; adding multimodal narcotic reduction plus skin substitutes & glues instead of aggressive staples/sutures may cut sedation/opioid needs. These DoD/BARDA-funded products are designed as synergistic "multiple medical countermeasures" for mass casualties and routine care.', ar: '<strong>ERAS بعد الحروق</strong> (أول بروتوكول رسمي 2018، ~20 سنة بعد إدخال Kehlet لـERAS): المراكز تستعمل أصلاً عناصر الحرارة/السوائل/التغذية؛ وإضافة خفض المخدّرات متعدّد الأنماط مع بدائل الجلد والغراء بدل الإكثار من الدبابيس/الخيوط قد تقلّل حاجة التركين/الأفيونات. وهذه المنتجات المموَّلة من DoD/BARDA مصمَّمة كـ«تدابير طبية متعدّدة» متآزرة للإصابات الجماعية والرعاية الروتينية.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 11) المضاعفات وفشل الأعضاء والتغذية ===================== */
    {
      id: 'complications',
      title: { en: 'Complications, Organ Failure & Nutrition', ar: 'المضاعفات وفشل الأعضاء والتغذية' },
      intro: { en: 'Source: Sabiston 22e, Ch.43 — Minimizing Complications, Organ Failure, Nutrition (Table 43.6).', ar: 'المصدر: Sabiston ط22، فصل 43 — تقليل المضاعفات، فشل الأعضاء، التغذية (جدول 43.6).' },
      blocks: [
        {
          type: 'info-box', variant: 'danger', hy: '★ الإنتان وفشل الأعضاء',
          html: {
            en: `With effective resuscitation, <strong>sepsis & multiple organ failure replaced burn shock as the leading cause of death.</strong> Best prevention = <strong>early wound closure</strong> (excise clearly full-thickness wounds within 48 h). ~<strong>28%</strong> of >20% TBSA burns develop severe multiple organ dysfunction; ~14% develop severe sepsis/septic shock; ~<strong>40% of deaths</strong> are organ-failure related (universally renal + ≥3 other systems). Common sepsis sources: wound & tracheobronchial tree; also the gut (early enteral feeding preserves the gut barrier). Consider endocarditis late if no other source.`,
            ar: `مع الإنعاش الفعّال، <strong>حلّ الإنتان وفشل الأعضاء المتعدّد محلّ الصدمة الحروقية كسبب أول للوفاة.</strong> أفضل وقاية = <strong>إغلاق الجرح المبكر</strong> (استئصل الحروق الكاملة الواضحة خلال 48 ساعة). و~<strong>28%</strong> من حروق >20% TBSA تُصاب بخلل وظيفي عضوي متعدّد شديد؛ و~14% بإنتان شديد/صدمة إنتانية؛ و~<strong>40% من الوفيات</strong> تتعلّق بفشل الأعضاء (دائماً كلوي + ≥3 أجهزة أخرى). مصادر الإنتان الشائعة: الجرح والشجرة الرغامية القصبية؛ وأيضاً الأمعاء (التغذية المعوية المبكرة تحفظ حاجز الأمعاء). وفكّر بالتهاب الشغاف متأخّراً إن لم يُوجد مصدر آخر.`
          }
        },
        {
          type: 'info-box', variant: 'danger', hy: '★ قرحة Curling — قرحة الكرب في الحروق',
          html: {
            en: `<strong>Curling ulcer (stress gastric ulceration of burns).</strong> A classic board association not detailed in this chapter itself but core to burn care: large thermal burns (classically <strong>>20–30% TBSA</strong>) cause <strong>splanchnic hypoperfusion and gastric mucosal ischemia</strong>, producing stress gastritis/ulceration that can bleed. (Contrast the CNS-injury stress ulcer — <strong>Cushing ulcer</strong> — driven by raised intracranial pressure and vagal acid hypersecretion.) Stress gastritis starts as multiple shallow proximal-stomach erosions that can progress to deeper ulcers and life-threatening hemorrhage. <strong>Prevention</strong> in the severely burned hinges on adequate resuscitation to restore splanchnic flow, <strong>early enteral feeding</strong> (protects the mucosal barrier), and acid-suppression <strong>stress-ulcer prophylaxis</strong> (PPI or H₂-blocker) in high-risk patients.`,
            ar: `<strong>قرحة Curling (تقرّح معدي كربيّ في الحروق).</strong> ترابط كلاسيكي يُسأل بالبورد لا يفصّله الفصل نفسه لكنه محوري في رعاية الحروق: الحروق الحرارية الكبيرة (تقليدياً <strong>>20–30% TBSA</strong>) تسبّب <strong>نقص تروية حشوية وإقفار المخاطية المعدية</strong>، فينشأ التهاب/تقرّح معدي كربيّ قد ينزف. (وقابِلها بقرحة كرب أذية الجهاز العصبي المركزي — <strong>قرحة Cushing</strong> — الناجمة عن ارتفاع الضغط داخل القحف وفرط الإفراز الحمضي المبهمي.) ويبدأ التهاب المعدة الكربيّ بتسحّجات سطحية متعدّدة في المعدة القريبة قد تتقدّم لقرحات أعمق ونزف مهدّد للحياة. و<strong>الوقاية</strong> في المحروق الشديد تعتمد على إنعاش كافٍ لاستعادة الجريان الحشوي، و<strong>تغذية معوية مبكرة</strong> (تحمي حاجز المخاطية)، و<strong>وقاية من قرحة الكرب</strong> بكبت الحمض (مثبّط مضخّة بروتون أو حاصر H₂) لدى عاليي الخطورة.`
          }
        },
        {
          type: 'info-box', variant: 'warning', hy: '★ قرحة Marjolin — التحوّل الخبيث في ندبة الحرق',
          html: {
            en: `<strong>Marjolin ulcer (long-term malignant degeneration of a burn scar).</strong> A classic board association covered in the Wound-Healing and Skin-Cancer chapters rather than the Burns chapter, but it is the chief <strong>late</strong> complication of an inadequately resurfaced burn: an aggressive <strong>squamous cell carcinoma (SCC)</strong> that arises in a chronic, unstable burn scar or a non-healing / repeatedly breaking-down wound, typically <strong>years to decades</strong> after the original injury (the eponym dates to Marjolin's description of cancer in old burn scars). The shared thread is <strong>chronic inflammation / repeated ulceration</strong> — the same mechanism that drives SCC in chronic osteomyelitis sinuses, pressure sores, and venous-stasis ulcers. <strong>Practical rule:</strong> any burn scar that breaks down, fails to heal, or looks clinically atypical should be <strong>biopsied to exclude SCC</strong>; a precursor finding may be pseudoepitheliomatous hyperplasia (premalignant), which itself mandates further biopsies. <strong>Prevention</strong> is durable wound closure — early excision and grafting of deep wounds rather than letting them heal slowly by contraction into a fragile scar — plus long-term surveillance of burn scars.`,
            ar: `<strong>قرحة Marjolin (التحوّل الخبيث المتأخّر في ندبة الحرق).</strong> ترابط كلاسيكي يُسأل بالبورد، يَرِد في فصلَي التئام الجرح وسرطانات الجلد لا في فصل الحروق، لكنه أهمّ مضاعفة <strong>متأخّرة</strong> للحرق غير المُغطّى جيّداً: <strong>سرطانة شائكة الخلايا (squamous cell carcinoma, SCC)</strong> عدوانية تنشأ في ندبة حرق مزمنة غير مستقرّة أو في جرح لا يلتئم/يتقرّح متكرّراً، وعادةً بعد <strong>سنوات إلى عقود</strong> من الإصابة الأصلية (وُسِم بالاسم نسبةً لوصف Marjolin للسرطان في ندبات الحروق القديمة). والخيط المشترك هو <strong>الالتهاب المزمن/التقرّح المتكرّر</strong> — وهي الآلية ذاتها التي تقود الـSCC في نواسير ذات العظم والنقي المزمنة، وقرحات الفراش، وقرحات الركودة الوريدية. و<strong>القاعدة العملية:</strong> أي ندبة حرق تتفكّك أو تعجز عن الالتئام أو تبدو شاذّة سريرياً يجب <strong>أخذ خزعة منها لنفي الـSCC</strong>؛ وقد يسبقها فرط تنسّج شبيه بالظهارة كاذب (pseudoepitheliomatous hyperplasia) وهو حالة سابقة للخباثة تستوجب خزعات إضافية. و<strong>الوقاية</strong> هي إغلاق الجرح المتين — استئصال مبكر وتطعيم للحروق العميقة بدل تركها تلتئم ببطء بالتقفّع إلى ندبة هشّة — مع مراقبة ندبات الحرق على المدى الطويل.`
          }
        },
        {
          type: 'card', hy: '★ آلية ووقاية فشل الأعضاء',
          title: { en: 'MOF — mechanism & prevention', ar: 'فشل الأعضاء المتعدّد — الآلية والوقاية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'An <strong>inflammatory focus</strong> is required: in severe burns it is the massive open/necrotic skin wound (± infection). Out-of-control organisms and endogenous danger signals (<strong>endotoxin, arachidonic-acid metabolites, mitochondrial fragments, cytokines, neutrophils & adhesion molecules, nitric oxide, complement, oxygen free radicals</strong>) converge on a common pathway that damages distant organs. No single initiating mediator → <strong>prevention is the only real lever</strong>.', ar: 'يلزم <strong>بؤرة التهابية</strong>: في الحروق الشديدة هي الجرح الجلدي المفتوح/المتموّت الضخم (± إنتان). والجراثيم المنفلتة وإشارات الخطر الداخلية (<strong>ذيفان داخلي، مستقلَبات حمض الأراكيدون، شُدف متقدّرية، سيتوكينات، عَدِلات وجزيئات التصاق، أكسيد النتريك، متمّمة، جذور أكسجين حرّة</strong>) تتلاقى على مسار مشترك يؤذي أعضاءً بعيدة. ولا وسيط بادئ مفرد → <strong>الوقاية هي الرافعة الحقيقية الوحيدة</strong>.' },
              { en: 'Prevention bundle: <strong>early complete excision of clearly full-thickness wounds within 48 h</strong> + rapid closure (removes colonized foci that prime exaggerated immune reactions); timely resuscitation (in >80% TBSA children, <strong>time-to-IV-start mattered more than initial volume</strong>); perioperative systemic antibiotics for >30% TBSA; scheduled line replacement & peripheral access (even through burned skin); early ventilator weaning + early ambulation; early enteral feeding to protect the gut barrier.', ar: 'حزمة الوقاية: <strong>استئصال كامل باكر للحروق الكاملة الواضحة خلال 48 سا</strong> + إغلاق سريع (يزيل بؤراً مستعمَرة تُهيّئ ردوداً مناعية مبالَغة)؛ إنعاش بوقته (في أطفال >80% TBSA كان <strong>زمن بدء الوريد أهمّ من الحجم البدئي</strong>)؛ صادّات جهازية حول العملية لـ>30% TBSA؛ تبديل خطوط مجدول ووصول محيطي (حتى عبر الجلد المحروق)؛ فطام باكر عن المنفسة + تحريك باكر؛ وتغذية معوية مبكرة لحماية حاجز الأمعاء.' }
            ]}
          ]
        },
        {
          type: 'table', hy: '★ فشل الأعضاء',
          caption: { en: 'Organ failure in burns', ar: 'فشل الأعضاء في الحروق' },
          headers: [ { en: 'System', ar: 'الجهاز' }, { en: 'Key points', ar: 'النقاط المفتاحية' } ],
          rows: [
            [ { en: 'Renal', ar: 'كلوي' }, { en: 'Second risk window 2–14 days; metabolic acidosis, azotemia, ↑Cr; hyperkalemia rare (aldosterone wastes K, so patients usually need exogenous K); UOP target >1 mL/kg/h (peds), 30 mL/h (adult). To offload volume, keep infused fluid + feeds BELOW insensible losses ≈ 1500 mL/m² TBSA + 3750 mL/m² TBSA burned. Dialysis if hypervolemia refractory to diuretics or refractory electrolytes; KDIGO stage 3 → dialysis (CVVH). Kidney almost always recovers → lifelong dialysis rare', ar: 'نافذة خطر ثانية 2–14 يوم؛ حُماض استقلابي، آزوتيمية، ↑كرياتينين؛ فرط بوتاسيوم نادر (الألدوستيرون يطرح البوتاسيوم، فيحتاج المريض عادةً بوتاسيوماً خارجياً)؛ هدف الصبيب >1 مل/كغ/سا (أطفال)، 30 مل/سا (بالغ). ولتخفيف الحجم أبقِ السوائل + التغذية أقلّ من الفقد غير المحسوس ≈ 1500 مل/م² مساحة + 3750 مل/م² محروقة. تحال إن استعصى فرط الحجم على المدرّات أو شذّت الشوارد؛ KDIGO مرحلة 3 → تحال (CVVH). والكلية تتعافى دائماً تقريباً → التحال مدى الحياة نادر' } ],
            [ { en: 'Pulmonary', ar: 'رئوي' }, { en: 'Extubate ASAP; SaO₂ <92% = failure; early tracheostomy controversial (no survival benefit; aspiration risk)', ar: 'انزع الأنبوب أبكر ما يكون؛ SaO₂ <92% = فشل؛ خزع الرغامى الباكر مُختلَف عليه (لا فائدة بقيا؛ خطر استنشاق)' } ],
            [ { en: 'Hepatic', ar: 'كبدي' }, { en: 'Coagulopathy → replace factors II, VII, IX, X (± albumin); consider acalculous cholecystitis → percutaneous drainage', ar: 'اعتلال تخثّر → عوّض العوامل II، VII، IX، X (± ألبومين)؛ فكّر بالتهاب مرارة لاحصوي → تصريف عبر الجلد' } ],
            [ { en: 'Hematologic', ar: 'دموي' }, { en: 'DIC → FFP + cryoprecipitate (guide by TEG); thrombocytopenia <50,000 common (sign of sepsis, treat only if diffuse bleeding); VTE risk ↑ with age/weight/TBSA', ar: 'تخثّر منتثر → بلازما طازجة + راسب قرّي (يوجّهه TEG)؛ نقص صفيحات <50,000 شائع (علامة إنتان، عالِج فقط إن نزف منتشر)؛ خطر خثار وريدي ↑ مع العمر/الوزن/TBSA' } ]
          ]
        },
        {
          type: 'info-box', variant: 'warning',
          html: {
            en: `<strong>Organ-failure sequence & detail.</strong> MOF usually <strong>begins renal or pulmonary</strong> then marches through liver → gut → hematologic → CNS. <strong>Pulmonary:</strong> extubate ASAP (cough > tube/trach for toilet); first sign of failure = falling oximetry (SaO₂ <92% = failure). Early tracheostomy gave only transient oxygenation gains with NO benefit in ventilator days/LOS/pneumonia/survival (26% of non-trach patients were extubated within 2 weeks anyway) and adds lifelong aspiration risk → not routinely favored. <strong>Hepatic:</strong> the liver makes clotting proteins, detoxifies plasma, makes bile, and supports immunity; failure → coagulopathy (replace II, VII, IX, X ± albumin) and ↑bilirubin. <strong>Key distinction when bilirubin climbs in the failing-liver patient:</strong> don't assume it is all hepatocellular — actively rule out an <strong>obstructive (non-hepatocellular) hyperbilirubinemia from acalculous cholecystitis</strong>, a discrete and correctable cause; confirm and decompress with <strong>percutaneous gallbladder (cholecystostomy) drainage</strong> rather than attributing the rise to the hepatic dysfunction alone. <strong>Hematologic:</strong> coagulopathy via factor depletion (DIC, worsened by head injury — brain lipids activate clotting) OR thrombocytopenia (best treated by addressing sepsis; give platelets only for diffuse bleeding). Paradoxical VTE risk from immobility → prophylaxis.`,
            ar: `<strong>تسلسل فشل الأعضاء وتفاصيله.</strong> يبدأ فشل الأعضاء عادةً <strong>كلوياً أو رئوياً</strong> ثم يسير عبر الكبد → الأمعاء → الدم → الجهاز العصبي المركزي. <strong>رئوياً:</strong> انزع الأنبوب أبكر ما يكون (السعال > الأنبوب/الفغر للتنظيف)؛ وأول علامة فشل هبوط التأكسج (SaO₂ <92% = فشل). وخزع الرغامى الباكر أعطى مكاسب أكسجة عابرة فقط بلا فائدة في أيام المنفسة/الإقامة/ذات الرئة/البقيا (26% من غير المفغورين نُزع أنبوبهم خلال أسبوعين أصلاً) ويضيف خطر استنشاق مدى الحياة → غير مفضّل روتينياً. <strong>كبدياً:</strong> الكبد يصنع بروتينات التخثّر، يزيل سمّ البلازما، يصنع الصفراء، ويسند المناعة؛ والفشل → اعتلال تخثّر (عوّض II، VII، IX، X ± ألبومين) و↑بيليروبين. <strong>وتمييز مهمّ عند ارتفاع البيليروبين في المريض ذي الكبد المتعثّر:</strong> لا تفترض أنّ الارتفاع كلّه خلوي كبدي — بل انفِ بنشاط <strong>فرط بيليروبين انسدادياً (غير خلوي كبدي) ناجماً عن التهاب المرارة اللاحصوي</strong>، وهو سبب متميّز قابل للتصحيح؛ أكّده وفرّغ الضغط بـ<strong>تصريف المرارة عبر الجلد (فغر المرارة)</strong> بدل عزو الارتفاع لخلل الكبد وحده. <strong>دموياً:</strong> اعتلال تخثّر بنفاد العوامل (DIC، تفاقمه أذية الرأس — دهون الدماغ تفعّل التخثّر) أو نقص صفيحات (الأفضل علاجه بمعالجة الإنتان؛ أعطِ صفيحات فقط للنزف المنتشر). وخطر خثار وريدي تناقضي من قلة الحركة → وقاية.`
          }
        },
        {
          type: 'card', highlight: true, hy: '★★ التغذية',
          title: { en: 'Nutrition', ar: 'التغذية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Hypermetabolism reaches up to <strong>200% of normal</strong> and lasts <strong>9–12 months</strong>; proportional to burn size. Malnutrition → poor healing, infection. <strong>Early enteral feeding</strong> is preferred — central TPN is associated with ↑complications & mortality and is reserved for enteral intolerance.', ar: 'فرط الاستقلاب يبلغ حتى <strong>200% من الطبيعي</strong> ويدوم <strong>9–12 شهراً</strong>؛ متناسب مع مساحة الحرق. وسوء التغذية → شفاء سيّئ، إنتان. و<strong>التغذية المعوية المبكرة</strong> مفضّلة — والـTPN المركزي يرافقه ↑اختلاطات ووفيات ويُحفَظ لعدم تحمّل المعوية.' },
              { en: '<strong>Curreri formula:</strong> 25 kcal/kg/day + 40 kcal/%TBSA/day. <strong>Harris-Benedict × 2</strong> for >40% TBSA likely overestimates (acute measured energy expenditure ~1.3× predicted basal). The hypermetabolic drive falls but does not fully resolve at discharge — during <strong>rehabilitation/convalescence, burned children still run ~1.1× predicted basal energy expenditure</strong>, so nutritional support is tapered, not stopped. Protein <strong>1–2 g/kg/day</strong> (calorie-to-nitrogen ~100:1). Pediatric calorie needs by age (Table 43.6).', ar: '<strong>صيغة Curreri:</strong> 25 سعرة/كغ/يوم + 40 سعرة/%TBSA/يوم. و<strong>Harris-Benedict × 2</strong> لـ>40% TBSA يبالغ غالباً (الصرف الطاقي المقيس الحادّ ~1.3× الأساس المتوقّع). والدفع فرط الاستقلابي يخفّ لكن لا يزول تماماً عند الخروج — ففي طور <strong>التأهيل/النقاهة يبقى صرف الأطفال المحروقين ~1.1× الأساس المتوقّع</strong>، فيُخفَّض الدعم الغذائي تدريجياً لا يُوقَف. البروتين <strong>1–2 غ/كغ/يوم</strong> (نسبة سعرات:نيتروجين ~100:1). وحاجات الأطفال السعرية حسب العمر (جدول 43.6).' },
              { en: '<strong>Anabolic adjuncts</strong> to blunt catabolism (shunt cytoplasmic free amino acids toward protein synthesis): growth hormone, IGF, insulin, oxandrolone (now FDA-withdrawn), testosterone, and <strong>propranolol</strong>; oxandrolone & propranolol were most used. Carbohydrate is the preferred non-protein calorie (stimulates endogenous insulin, anabolic for muscle/wound); adding dietary fat mostly worsens fatty liver and has little support.', ar: '<strong>مساعِدات بنائية</strong> لكبح التقويض (تحوّل الأحماض الأمينية الحرّة السيتوبلازمية نحو التركيب البروتيني): هرمون النمو، IGF، الإنسولين، أوكساندرولون (سُحب من FDA الآن)، تستوستيرون، و<strong>بروبرانولول</strong>؛ والأكثر استعمالاً كان أوكساندرولون وبروبرانولول. والكربوهيدرات هي السعرة غير البروتينية المفضّلة (تحفّز إنسوليناً داخلياً، بنائية للعضل/الجرح)؛ وإضافة الدهن الغذائي تفاقم الكبد الدهني غالباً وسندها ضعيف.' }
            ]},
            { type: 'table', hy: '★ سعرات الأطفال (جدول 43.6)',
              caption: { en: 'Pediatric calorie formulas (Table 43.6)', ar: 'صيغ سعرات الأطفال (جدول 43.6)' },
              headers: [ { en: 'Age group', ar: 'الفئة العمرية' }, { en: 'Maintenance', ar: 'الصيانة' }, { en: 'Burn-wound need', ar: 'حاجة الجرح' } ],
              rows: [
                [ { en: 'Infants (0–12 mo)', ar: 'رُضّع (0–12 شهر)' }, { en: '2100 kcal/m² BSA/24 h', ar: '2100 سعرة/م² مساحة/24 سا' }, { en: '1000 kcal/m² TBSA burned/24 h', ar: '1000 سعرة/م² محروقة/24 سا' } ],
                [ { en: 'Children (1–12 y)', ar: 'أطفال (1–12 سنة)' }, { en: '1800 kcal/m² BSA/24 h', ar: '1800 سعرة/م² مساحة/24 سا' }, { en: '1300 kcal/m² TBSA burned/24 h', ar: '1300 سعرة/م² محروقة/24 سا' } ],
                [ { en: 'Adolescents (12–18 y)', ar: 'مراهقون (12–18 سنة)' }, { en: '1500 kcal/m² BSA/24 h', ar: '1500 سعرة/م² مساحة/24 سا' }, { en: '1500 kcal/m² TBSA burned/24 h', ar: '1500 سعرة/م² محروقة/24 سا' } ]
              ]
            }
          ]
        }
      ]
    },

    /* ===================== 12) الحروق الخاصة ===================== */
    {
      id: 'special',
      title: { en: 'Electrical, Chemical & Friction Burns', ar: 'الحروق الكهربائية والكيميائية والاحتكاكية' },
      intro: { en: 'Source: Sabiston 22e, Ch.43 — Less Common Burn Etiologies + Summary.', ar: 'المصدر: Sabiston ط22، فصل 43 — المسبّبات الأقل شيوعاً + الخلاصة.' },
      blocks: [
        {
          type: 'card', hy: '★ الحروق الكهربائية',
          title: { en: 'Electrical burns', ar: 'الحروق الكهربائية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '3–5% of admissions. Visible necrosis is only the "tip of the iceberg" — current flows through low-resistance tissues (<strong>nerves, muscle, vessels</strong>); skin has high resistance and is relatively spared; <strong>muscle near bone is most damaged</strong>. Vessels initially patent then thrombose → progressive necrosis over days.', ar: '3–5% من القبولات. النخر الظاهر مجرّد «قمة جبل الجليد» — التيار يسري عبر النسج منخفضة المقاومة (<strong>الأعصاب، العضل، الأوعية</strong>)؛ والجلد عالي المقاومة ويُجنَّب نسبياً؛ و<strong>العضل قرب العظم الأكثر تأذّياً</strong>. والأوعية مفتوحة أولاً ثم تتخثّر → نخر متقدّم عبر أيام.' },
              { en: '<strong>High vs low voltage:</strong> household 110–220 V usually local injury; the worst pediatric one is the <em>oral commissure</em> burn (gnawing AC cords). <strong>Cardiac:</strong> VF → CPR; if abnormal ECG or arrest history → cardiac monitoring (most derangements in first 24 h); if normal ECG and no arrest → no further monitoring. Assess for blunt trauma (thrown/fall, tetanic fractures).', ar: '<strong>عالي مقابل منخفض الفولتية:</strong> المنزلي 110–220 ف عادةً أذية موضعية؛ وأسوأها عند الأطفال حرق <em>زاوية الفم</em> (قضم أسلاك التيار المتناوب). <strong>قلبياً:</strong> رجفان بطيني → إنعاش قلبي؛ وإن كان ECG شاذاً أو قصة توقّف → مراقبة قلبية (معظم الاضطرابات بأول 24 سا)؛ وإن كان ECG طبيعياً بلا توقّف → لا مراقبة إضافية. وقيّم الرضّ الكليل (قذف/سقوط، كسور كزازية).' },
              { en: '<strong>Rhabdomyolysis → myoglobinuria (hemochromogens) → obstructive nephropathy/AKI:</strong> generous fluids (extra over predicted, since deep injury is unmeasurable), keep UOP high, historically IV sodium bicarbonate (5% infusion) + mannitol (25 g q6h adults) to solubilize pigment (now questioned). Bone itself does NOT heat up, but adjacent muscle (esp. periosteal planes) takes the worst injury.', ar: '<strong>انحلال الربيدات → بيلة ميوغلوبينية (خضّاب دموي) → اعتلال كلوي انسدادي/أذية كلوية:</strong> سوائل سخيّة (زيادة عن المتوقّع، فالأذية العميقة غير قابلة للقياس)، أبقِ الصبيب مرتفعاً، وتاريخياً بيكربونات الصوديوم وريدياً (تسريب 5%) + مانيتول (25 غ كل 6 سا للبالغين) لإذابة الصباغ (مُتنازَع عليه الآن). والعظم نفسه لا يسخن، لكنّ العضل المجاور (خاصة مستويات السمحاق) يأخذ أسوأ الأذية.' },
              { en: '<strong>Wound management is the key:</strong> deep edema can compromise distal perfusion → early <strong>escharotomy/fasciotomy</strong> (complete; may include nerve decompressions — carpal tunnel + Guyon canal). Early exploration of muscle beds with excision of dead tissue down to periosteal planes; leave questionable tissue and plan <strong>serial reexplorations</strong> (vessel damage is delayed, necrosis extends). Early <strong>amputation</strong> if muscle is hopelessly necrotic. For closure, <strong>flaps</strong> beat grafts over exposed bone/tendon (even superficially infected bone/tendon can be salvaged) → involve reconstructive surgeons early. Late: cataracts (up to 30% of high-voltage, delayed years), neurologic deficits (cortical encephalopathy, hemiplegia, aphasia, brainstem dysfunction, demyelinating peripheral lesions) up to 9 months.', ar: '<strong>تدبير الجرح هو المفتاح:</strong> الوذمة العميقة قد تهدّد التروية البعيدة → <strong>بضع جَلَبة/لفافة</strong> باكر (كامل؛ قد يشمل تحرير أعصاب — النفق الرسغي + قناة Guyon). واستكشاف باكر لأسرّة العضل مع استئصال النسيج الميت حتى مستويات السمحاق؛ واترك المشكوك فيه وخطّط لـ<strong>استكشافات متسلسلة</strong> (أذية الأوعية متأخّرة، والنخر يمتدّ). و<strong>بتر</strong> مبكر إن كان العضل متموّتاً بلا أمل. وللإغلاق، <strong>الشرائح (flaps)</strong> أفضل من الطعوم فوق العظم/الوتر المكشوف (حتى المُنتَن سطحياً يُنقَذ) → أشرِك الجرّاح الترميمي باكراً. ومتأخّراً: ساد (حتى 30% من عالي الفولتية، يتأخّر سنوات)، نواقص/عجوزات عصبية (اعتلال دماغي قشري، شلل شقّي، حُبسة، خلل جذع الدماغ، آفات محيطية مُزيلة للنخاعين) حتى 9 أشهر.' }
            ]},
            { type: 'compare-grid',
              cards: [
                { variant: 'acute', title: { en: 'Low-voltage (110–220 V household)', ar: 'منخفض الفولتية (منزلي 110–220 ف)' },
                  blocks: [{ type: 'list', style: 'fancy', items: [
                    { en: 'Behaves like a thermal burn — zones extend from the surface inward, usually <strong>local damage</strong> only, little deep transmission.', ar: 'يتصرّف كحرق حراري — مناطق تمتدّ من السطح للداخل، عادةً <strong>أذية موضعية</strong> فقط، بنقل عميق قليل.' },
                    { en: 'Worst pediatric form = <strong>oral commissure</strong> burn (toddler gnaws an AC cord); delayed labial-artery bleeding can occur when the eschar separates (~5–10 days).', ar: 'أسوأ شكل عند الأطفال = حرق <strong>زاوية الفم</strong> (طفل يقضم سلك تيار متناوب)؛ وقد يحدث نزف شرياني شفهي متأخّر عند انفصال الجَلَبة (~5–10 أيام).' }
                  ]}]
                },
                { variant: 'malignant', title: { en: 'High-voltage', ar: 'عالي الفولتية' },
                  blocks: [{ type: 'list', style: 'fancy', items: [
                    { en: 'Cutaneous burns at <strong>entry & exit</strong> + hidden deep-tissue destruction; clothing ignition adds <em>thermal</em> burns (treat those as thermal).', ar: 'حروق جلدية عند <strong>الدخول والخروج</strong> + تخريب عميق خفيّ؛ واشتعال الملابس يضيف حروقاً <em>حرارية</em> (تُعالَج كحرارية).' },
                    { en: 'High risk of rhabdomyolysis, compartment syndrome (→ escharotomy/fasciotomy/amputation), arrhythmias, blunt trauma (thrown/fall), and late cataracts/neuropathy.', ar: 'خطر عالٍ لانحلال الربيدات ومتلازمة الحجيرة (→ بضع جَلَبة/لفافة/بتر)، لانظميات، رضّ كليل (قذف/سقوط)، وساد/اعتلال عصبي متأخّر.' }
                  ]}]
                }
              ]
            }
          ]
        },
        {
          type: 'card', hy: '★ الحروق الكيميائية',
          title: { en: 'Chemical burns', ar: 'الحروق الكيميائية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Mechanism & determinants:</strong> chemicals injure by destroying protein — <strong>denaturation, oxidation, protein-ester formation, or tissue desiccation</strong>. Damage and toxicity scale with the <strong>chemical\'s nature, its concentration, and the duration of skin contact</strong> — so contact is often longer than thermal burns (hours). First step: remove clothing & <strong>brush off dry powders</strong>, then <strong>copious water lavage (15–20 L+)</strong>; speed matters. Don\'t hunt for a specific neutralizer (in the US, the regional <strong>Poison Control Center</strong> can identify a product\'s composition and advise). <strong>Alkalis are worse than acids</strong>: acids cause coagulative necrosis (more superficial, less volume); alkalis cause <strong>liquefactive</strong> necrosis (penetrate deeper, need more volume) via saponification, water extraction, and alkaline proteinates. <strong>Do NOT neutralize alkali with weak acid</strong> (exothermic → worse injury).', ar: '<strong>الآلية والمحدّدات:</strong> تؤذي الكيماويات بتخريب البروتين — <strong>تمسّخ، أكسدة، تكوين أسترات بروتينية، أو تجفيف النسيج</strong>. وتتناسب الأذية والسمّية مع <strong>طبيعة المادة وتركيزها ومدة تماسها مع الجلد</strong> — لذا يكون التماس غالباً أطول من الحروق الحرارية (ساعات). الخطوة الأولى: انزع الملابس و<strong>انفض المساحيق الجافة</strong>، ثم <strong>غسل غزير بالماء (15–20 ل+)</strong>؛ والسرعة مهمّة. ولا تبحث عن مُعادِل نوعي (وفي أمريكا يمكن لـ<strong>مركز مكافحة السموم</strong> الإقليمي تحديد تركيب المنتج وإسداء النصح). و<strong>القلويات أسوأ من الحموض</strong>: الحموض تُحدِث نخراً تخثّرياً (أسطح أكثر، حجم أقل)؛ والقلويات تُحدِث نخراً <strong>تمييعياً</strong> (تخترق أعمق، تحتاج حجماً أكبر) عبر التصبّن وسحب الماء والبروتينات القلوية. و<strong>لا تُعادِل القلوي بحمض ضعيف</strong> (ناشر للحرارة → أذية أسوأ).' },
              { en: 'Endpoint = irrigate until <strong>surface pH normalizes (7–7.5)</strong>; recheck after debridement because alkalis keep penetrating. Dilution scale: 10 mL of 98% sulfuric acid in 12 L water only reaches pH 5.0 (still injurious) — hence "<strong>15–20 L+</strong>." <strong>Alkali mechanism (3):</strong> ① saponification of fat (loses heat insulation) ② hygroscopic water extraction from cells ③ alkaline proteinates carrying hydroxide ions that drive deeper. Common alkalis: lime, KOH, bleach, NaOH (toddlers + cleaning cabinets).', ar: 'المؤشّر = اغسل حتى <strong>يعتدل pH السطح (7–7.5)</strong>؛ وأعد الفحص بعد التنضير لأنّ القلويات تواصل الاختراق. ومقياس التخفيف: 10 مل حمض كبريت 98% في 12 ل ماء تبلغ pH 5.0 فقط (لا تزال مؤذية) — ومن هنا «<strong>15–20 ل+</strong>». <strong>آلية القلوي (3):</strong> ① تصبّن الدهن (يفقد عزل الحرارة) ② سحب ماء مُحبٌّ للرطوبة من الخلايا ③ بروتينات قلوية تحمل أيونات هيدروكسيد تدفع أعمق. والقلويات الشائعة: الكلس، KOH، المبيّض، NaOH (أطفال + خزائن التنظيف).' },
              { en: '<strong>Cement (calcium oxide):</strong> alkali (hydroxyl ion), often prolonged contact (boots, sweat → exothermic) → deep injury; irrigate with water + soap until effluent pH <8; often needs excision + grafting. <strong>Strong mineral acids</strong> (e.g., sulfuric, hydrochloric): protein hydrolysis → coagulative necrosis → a hard eschar that does NOT penetrate as deeply as alkali; they ALSO add a <strong>thermal</strong> burn from heat released on skin contact. Because the coagulum is self-limiting, acid burns are frequently <strong>more superficial than they look and may need LESS resuscitation volume</strong> than an equivalent-appearing alkali injury — <strong>titrate to perfusion/urine output rather than over-resuscitating</strong> (alkali/liquefactive injuries, by contrast, keep advancing and often need more). <strong>Formic acid</strong> (industrial descaler/hay preservative): greenish, deeper than it looks, metabolic acidosis, intravascular hemolysis, renal failure, pulmonary complications → IV bicarbonate ± hemodialysis; surgical excision.', ar: '<strong>الإسمنت (أكسيد الكالسيوم):</strong> قلوي (أيون هيدروكسيل)، تماس مطوّل غالباً (الجزمة، العرق → ناشر للحرارة) → أذية عميقة؛ اغسل بماء + صابون حتى يصير pH السائل <8؛ وغالباً يحتاج استئصالاً + تطعيماً. <strong>الحموض المعدنية القوية</strong> (مثل الكبريتيك والهيدروكلوريك): حلمأة بروتينية → نخر تخثّري → خشكريشة قاسية لا تخترق بعمق القلويات؛ وتضيف أيضاً حرقاً <strong>حرارياً</strong> من الحرارة المتحرّرة عند تماس الجلد. ولأنّ الخثرة محدودة ذاتياً، فحروق الحمض غالباً <strong>أكثر سطحية ممّا تبدو وقد تحتاج حجم إنعاش أقلّ</strong> من إصابة قلوية بمظهر مماثل — <strong>عايِر السوائل تبعاً لمؤشّرات التروية والصبيب البولي بدل الإفراط في الإنعاش</strong> (بعكس الإصابات القلوية/التمييعية التي تواصل التقدّم وتحتاج غالباً حجماً أكبر). <strong>حمض النمل</strong> (مزيل قشور صناعي/حافظ علف): مُخضرّ، أعمق ممّا يبدو، حُماض استقلابي، انحلال دم داخل وعائي، فشل كلوي، اختلاطات رئوية → بيكربونات وريدي ± تحال؛ واستئصال جراحي.' },
              { en: '<strong>Hydrocarbons</strong> (organic-solvent burns): dissolve cell membranes → erythema/blistering, usually <strong>superficial and self-healing</strong>. Systemic absorption can cause respiratory depression and (benzene-related) hepatic injury; if the hydrocarbon <strong>ignites on skin</strong>, it produces a deep full-thickness burn.', ar: '<strong>الهيدروكربونات</strong> (حروق المذيبات العضوية): تذيب أغشية الخلايا → حُمامى/تنفّط، عادةً <strong>سطحية تشفى ذاتياً</strong>. والامتصاص الجهازي قد يسبّب تثبيطاً تنفّسياً وأذية كبدية (متعلّقة بالبنزين)؛ وإن <strong>اشتعل على الجلد</strong> أحدث حرقاً عميقاً كامل الثخانة.' }
            ]},
            { type: 'info-box', variant: 'danger', html: {
              en: `<strong>Hydrofluoric (HF) acid</strong> = strongest inorganic acid. The fluoride ion chelates Ca²⁺ & Mg²⁺ → <strong>hypocalcemia → life-threatening arrhythmias</strong>. Treat: copious water, then <strong>2.5% calcium gluconate gel q15min until pain subsides</strong>; severe → intradermal 10% calcium gluconate (0.5 mL/cm²) or intra-arterial; admit for cardiac monitoring (QT), add 20 mL of 10% calcium gluconate to the first liter, monitor Mg/K.`,
              ar: `<strong>حمض الهيدروفلوريك (HF)</strong> = أقوى حمض لاعضوي. وأيون الفلوريد يخلب Ca²⁺ وMg²⁺ → <strong>نقص كلس → لانظميات مهدّدة للحياة</strong>. العلاج: ماء غزير، ثم <strong>هلام غلوكونات الكالسيوم 2.5% كل 15 دقيقة حتى يخفّ الألم</strong>؛ والشديد → غلوكونات كالسيوم 10% داخل أدمي (0.5 مل/سم²) أو داخل شرياني؛ والقبول لمراقبة قلبية (QT)، وأضِف 20 مل غلوكونات كالسيوم 10% للّتر الأول، وراقب Mg/K.`
            }}
          ]
        },
        {
          type: 'card',
          title: { en: 'Friction burns & summary', ar: 'الحروق الاحتكاكية والخلاصة' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Friction</strong> presents in two forms: <strong>high-speed motorized belt</strong> (treadmill) and <strong>"road rash"</strong> (ground). It is a combined <strong>thermal + mechanical</strong> injury. Severity depends on surface texture, impact velocity, surface temperature (climate/time of day), clothing protection, force, and anatomic site (worst over thin tissue/bony prominences). Mechanically → abrasions, lacerations, avulsions, degloving; deeper shear → hematomas and skin/fat/muscle necrosis with irregular stellate non-viable edges. Heavy contamination + risk of <strong>tattooing</strong> the dermis → aggressive lavage (often under sedation/GA); then treat like other burns (dressings, substitutes, excision). Frequently accompanied by fractures, solid-organ injury, and head injury.', ar: '<strong>الاحتكاك</strong> بشكلين: <strong>حزام آلي عالي السرعة</strong> (المشّاية) و<strong>«خدش الطريق»</strong> (الأرض). وهو أذية <strong>حرارية + ميكانيكية</strong> مجتمعة. وتعتمد الشدّة على ملمس السطح وسرعة الارتطام وحرارة السطح (المناخ/وقت اليوم) وحماية الملابس والقوة والموقع التشريحي (الأسوأ فوق النسيج الرقيق/البروزات العظمية). وميكانيكياً → سحجات، تمزّقات، اقتلاعات، انخلاع الجلد؛ والقصّ الأعمق → أورام دموية ونخر جلد/شحم/عضل بحواف غير حيّة نجمية غير منتظمة. وتلوّث ثقيل + خطر <strong>وشم</strong> الأدمة → غسل عنيف (غالباً تحت تركين/تخدير عام)؛ ثم يُعالَج كباقي الحروق (ضمادات، بدائل، استئصال). وغالباً يرافقه كسور وأذية أعضاء صلبة وأذية رأس.' },
              { en: '<strong>Summary:</strong> minor burns can be treated in the community; moderate/severe burns benefit from dedicated burn centers. Care has improved so most patients — even with massive injuries — survive; future challenges are scar minimization and faster healing for better function and appearance.', ar: '<strong>الخلاصة:</strong> الحروق الطفيفة تُعالَج محلياً؛ والمتوسّطة/الشديدة تستفيد من مراكز الحروق المتخصّصة. وتحسّنت الرعاية فصار معظم المرضى — حتى بالإصابات الهائلة — ينجون؛ وتحدّيات المستقبل تقليل الندبة وتسريع الشفاء لوظيفة ومظهر أفضل.' }
            ]}
          ]
        },
        {
          type: 'table', hy: '★★ تثبيت نهائي — أرقام وعتبات تُسأل',
          caption: { en: 'High-yield numbers & thresholds (whole chapter)', ar: 'أرقام وعتبات عالية المردود (كامل الفصل)' },
          headers: [ { en: 'Item', ar: 'البند' }, { en: 'Value to memorize', ar: 'القيمة للحفظ' } ],
          rows: [
            [ { en: 'LD50 / Baux', ar: 'الجرعة المميتة 50 / Baux' }, { en: '55% TBSA; Baux LD50≈105, LD90≈130', ar: '55% TBSA؛ Baux LD50≈105، LD90≈130' } ],
            [ { en: 'ABA referral — partial-thickness', ar: 'تحويل ABA — جزئي الثخانة' }, { en: '>10% TBSA (any full-thickness referred regardless of size)', ar: '>10% TBSA (وأي كامل الثخانة يُحوَّل مهما صَغُر)' } ],
            [ { en: 'Parkland', ar: 'Parkland' }, { en: '4 mL/kg/%TBSA LR; ½ in first 8 h from injury', ar: '4 مل/كغ/%TBSA رينغر؛ النصف بأول 8 سا من الإصابة' } ],
            [ { en: 'UOP target', ar: 'هدف الصبيب البولي' }, { en: '0.5 mL/kg/h (~30 mL/h) adult; 1 mL/kg/h child', ar: '0.5 مل/كغ/سا (~30 مل/سا) بالغ؛ 1 مل/كغ/سا طفل' } ],
            [ { en: 'Escharotomy threshold', ar: 'عتبة بضع الجَلَبة' }, { en: 'Tissue pressure >30 mmHg or ischemia signs', ar: 'ضغط نسيجي >30 ملم زئبق أو علامات نقص تروية' } ],
            [ { en: 'Intubate early', ar: 'تنبيب باكر' }, { en: '>40% TBSA (airway edema over hours)', ar: '>40% TBSA (وذمة الطريق عبر ساعات)' } ],
            [ { en: 'CO', ar: 'CO' }, { en: '~200× Hgb affinity; 100% O₂ → t½ 4 h→1 h; COHb >5% toxic', ar: '~200× شَغَف الخضاب؛ O₂ 100% → عمر النصف 4 سا→1 سا؛ COHb >5% سامّ' } ],
            [ { en: 'Tetanus', ar: 'الكزاز' }, { en: 'Toxoid for all >10% TBSA; +250 U TIG if unclear/>10 y', ar: 'ذوفان لكل >10% TBSA؛ +250 وحدة TIG إن التبس/>10 سنوات' } ],
            [ { en: 'Bacterial invasion count', ar: 'عدّ الغزو الجرثومي' }, { en: '>10⁵ organisms/gram of tissue', ar: '>10⁵ مستعمرة/غ نسيج' } ],
            [ { en: 'ASCS (RECELL) expansion', ar: 'توسّع ASCS (RECELL)' }, { en: '80:1; ~32% less donor skin', ar: '80:1؛ ~32% جلد مانح أقل' } ],
            [ { en: 'One-stage closure', ar: 'إغلاق بمرحلة واحدة' }, { en: 'Up to 20–30% TBSA per operation', ar: 'حتى 20–30% TBSA بالعملية الواحدة' } ],
            [ { en: 'Hypermetabolism', ar: 'فرط الاستقلاب' }, { en: 'Up to 200% normal, lasts 9–12 months', ar: 'حتى 200% من الطبيعي، يدوم 9–12 شهراً' } ],
            [ { en: 'Curreri', ar: 'Curreri' }, { en: '25 kcal/kg/day + 40 kcal/%TBSA/day', ar: '25 سعرة/كغ/يوم + 40 سعرة/%TBSA/يوم' } ],
            [ { en: 'HF acid antidote', ar: 'ترياق حمض HF' }, { en: '2.5% Ca gluconate gel q15min; cardiac (QT) monitoring', ar: 'هلام غلوكونات كالسيوم 2.5% كل 15 دقيقة؛ مراقبة قلبية (QT)' } ],
            [ { en: 'Stress ulcer (Curling)', ar: 'قرحة الكرب (Curling)' }, { en: 'Burns >20–30% TBSA → gastric mucosal ischemia; prophylaxis = early enteral feeding + acid suppression (vs Cushing = CNS/↑ICP)', ar: 'حروق >20–30% TBSA → إقفار مخاطية معدية؛ الوقاية = تغذية معوية مبكرة + كبت حمضي (مقابل Cushing = جهاز عصبي مركزي/↑ضغط قحفي)' } ],
            [ { en: 'Marjolin ulcer', ar: 'قرحة Marjolin' }, { en: 'SCC in a chronic/unstable burn scar, years–decades later → biopsy any non-healing or re-ulcerating burn scar', ar: 'سرطانة شائكة الخلايا في ندبة حرق مزمنة/غير مستقرّة بعد سنوات–عقود → خزعة لأي ندبة حرق لا تلتئم أو تتقرّح من جديد' } ]
          ]
        }
      ]
    },
  ],

  quizMeta: { title: 'بنك أسئلة — الحروق (كامل)', intro: 'أسئلة شاملة على كامل فصل الحروق. اختر الإجابة ليظهر التفسير.' },
  quiz: [
    {
      type: 'اختيار من متعدد', category: 'الوبائيات',
      q: 'حسب تحليل probit، الجرعة المميتة 50 (LD50) للحروق في الولايات المتحدة المعاصرة تقابل حرقاً بمساحة:',
      options: ['25% TBSA', '40% TBSA', '55% TBSA', '70% TBSA'],
      correct: 2,
      exp: 'LD50 ≈ حرق 55% TBSA (احتمال وفاة ~50%). وبمشعر Baux (العمر+%TBSA): LD50 ≈ 105 وLD90 ≈ 130.'
    },
    {
      type: 'اختيار من متعدد', category: 'التحويل',
      q: 'أيٌّ يستوفي معايير ABA للتحويل لمركز حروق؟',
      options: ['حرق سطحي (درجة أولى) 20% TBSA', 'حرق جزئي سطحي 5% على الساعد', 'أي حرق كامل الثخانة', 'حرق شمس على الوجه'],
      correct: 2,
      exp: 'أي حرق كامل الثخانة يُحوَّل، وكذلك جزئي >10% TBSA، وحروق الوجه/اليدين/القدمين/التناسلية/المفاصل، والكهربائي/الكيميائي، وإصابة الاستنشاق.'
    },
    {
      type: 'اختيار من متعدد', category: 'الإنعاش',
      q: 'مريض 80 كغ، حرق 50% TBSA. بصيغة Parkland، كم رينغر لاكتات في أول 24 ساعة، وكم في أول 8 ساعات؟',
      options: ['8000 مل / 4000 مل', '16000 مل / 8000 مل', '16000 مل / 5333 مل', '12000 مل / 6000 مل'],
      correct: 1,
      exp: 'Parkland = 4 × 80 × 50 = 16000 مل/24 سا، نصفها (8000 مل) في أول 8 ساعات من لحظة الإصابة، والباقي خلال 16 ساعة.'
    },
    {
      type: 'اختيار من متعدد', category: 'الإنعاش',
      q: 'أفضل مؤشّر لكفاية الإنعاش بالسوائل عند البالغ المحروق:',
      options: ['التطبيق الحرفي لصيغة Parkland', 'الصبيب البولي 0.5 مل/كغ/سا (~30 مل/سا)', 'الضغط الانقباضي فقط', 'سرعة القلب فقط'],
      correct: 1,
      exp: 'الصبيب البولي هو الهدف للمعايرة: 0.5 مل/كغ/سا (بالغ)، 1 مل/كغ/سا (طفل). الصيغة مجرّد بداية، والإفراط (fluid creep) → متلازمة حجيرة بطنية.'
    },
    {
      type: 'صح/خطأ', category: 'الإنعاش',
      q: 'كل حرق >10% TBSA يجب أن يأخذ ذوفان الكزاز (tetanus toxoid).',
      options: ['صح', 'خطأ'],
      correct: 0,
      exp: 'صح. كل حرق >10% TBSA يأخذ 0.5 مل ذوفان كزازي؛ وإن غاب/التبس التمنيع أو مرّ >10 سنوات، يُضاف 250 وحدة غلوبولين مناعي كزازي.'
    },
    {
      type: 'اختيار من متعدد', category: 'الإنعاش',
      q: 'متى يُستطبّ بضع الجَلَبة (escharotomy) في حرق محيطي بالطرف؟',
      options: ['دائماً في كل حرق محيطي', 'عند علامات نقص تروية أو ضغط نسيجي >30 ملم زئبق', 'فقط بعد 7 أيام', 'لا يُستطبّ أبداً بالأطراف'],
      correct: 1,
      exp: 'يُجرى عند نقص التروية (خدر/نمل/فقد دوبلر) أو ضغط نسيجي >30 ملم زئبق؛ شقّ إنسي ووحشي عبر الجَلَبة فقط. والجَلَبة الجذعية الخانقة → بضع صدري للتهوية.'
    },
    {
      type: 'اختيار من متعدد', category: 'الاستنشاق',
      q: 'بخصوص تسمم أول أكسيد الكربون (CO)، أي العبارات صحيحة؟',
      options: [
        'يرتبط بالخضاب بشَغَف أقل من الأكسجين',
        'يرتبط بالخضاب بشَغَف ~200 ضعف الأكسجين، والعلاج أكسجين 100%',
        'مقياس التأكسج النبضي يكشفه بدقة',
        'يُزيح منحنى التفكّك يميناً'
      ],
      correct: 1,
      exp: 'CO يرتبط بالخضاب ~200× شَغَف O₂ → كربوكسي هيموغلوبين، ويُزيح المنحنى يساراً. مقياس التأكسج «طبيعي كذباً». العلاج أكسجين 100% (يخفض عمر النصف من ~4 سا إلى ~1 سا).'
    },
    {
      type: 'اختيار من متعدد', category: 'الاستنشاق',
      q: 'المعيار الذهبي لتشخيص إصابة الاستنشاق هو:',
      options: ['صورة صدر بسيطة', 'غازات الدم الشرياني', 'التنظير القصبي (bronchoscopy)', 'مستوى الكربوكسي هيموغلوبين'],
      correct: 2,
      exp: 'التنظير القصبي هو المؤكِّد (حُمامى، تقرّح، سُخام تحت الحبال)؛ العلامات السريرية منفردة ضعيفة الحساسية/النوعية. وتُنبَّب الحالات الشديدة باكراً، خاصة إذا >40% TBSA.'
    },
    {
      type: 'اختيار من متعدد', category: 'المضادات',
      q: 'أي مضاد موضعي يخترق الجَلَبة وهو الأفضل لحرق صيوان الأذن لكنه قد يسبّب حُماضاً استقلابياً؟',
      options: ['سلفاديازين الفضة', 'أسيتات المافينيد (Sulfamylon)', 'باسيتراسين', 'نترات الفضة'],
      correct: 1,
      exp: 'المافينيد يخترق الجَلَبة والغضروف (الأفضل للأذن/الأنف)، لكنه مثبّط أنهيدراز الكربون → حُماض استقلابي، ومؤلم. أما SSD فلا يخترق ويسبّب قلة كريات بيض عابرة.'
    },
    {
      type: 'اختيار من متعدد', category: 'الجراحة',
      q: 'المبدأ الحاكم لتدبير الحروق الجزئية العميقة والكاملة الثخانة هو:',
      options: ['الانتظار للانفصال العفوي للجَلَبة', 'الاستئصال المبكر والتطعيم الذاتي', 'الصادّات الجهازية الوقائية فقط', 'الضمادات الرطبة المتكرّرة فقط'],
      correct: 1,
      exp: '«لا فائدة من جَلَبة غير مستأصلة» → الاستئصال المماسي المبكر + طعم ذاتي جزئي الثخانة. يتفوّق على التنضير المتسلسل في البقيا والنزف والإنتان وطول الإقامة.'
    },
    {
      type: 'اختيار من متعدد', category: 'الجراحة',
      q: 'تقنية RECELL (تعليق الخلايا الجلدية الذاتي) تتميّز بقدرتها على توسيع الجلد المانح حتى نسبة:',
      options: ['2:1', '4:1', '80:1', '10:1'],
      correct: 2,
      exp: 'RECELL تعليق خلوي ذاتي عند السرير يتوسّع حتى 80:1 (مقابل ~4:1 للطعم المشبّك التقليدي)، ويوفّر ~32% من الجلد المانح.'
    },
    {
      type: 'اختيار من متعدد', category: 'المضاعفات',
      q: 'بعد نجاح طور الإنعاش، السبب الأول للوفاة في الحروق الشديدة هو:',
      options: ['الصدمة الحروقية', 'الإنتان وفشل الأعضاء المتعدّد', 'الوذمة الرئوية', 'نقص بوتاسيوم الدم'],
      correct: 1,
      exp: 'مع الإنعاش الفعّال، حلّ الإنتان وفشل الأعضاء المتعدّد محلّ الصدمة الحروقية كسبب أول للوفاة. أفضل وقاية = إغلاق الجرح المبكر (خلال 48 ساعة).'
    },
    {
      type: 'اختيار من متعدد', category: 'التغذية',
      q: 'صيغة Curreri لحساب الحاجات السعرية في الحروق هي:',
      options: [
        '4 مل/كغ/%TBSA',
        '25 سعرة/كغ/يوم + 40 سعرة/%TBSA/يوم',
        '5000 مل/م² + 1500 مل/م²',
        '2100 سعرة/%TBSA/يوم'
      ],
      correct: 1,
      exp: 'Curreri = 25 سعرة/كغ/يوم (الصيانة) + 40 سعرة/%TBSA/يوم (حاجة الجرح). والتغذية المعوية المبكرة مفضّلة على الوريدية. فرط الاستقلاب يبلغ حتى 200% ويدوم 9–12 شهراً.'
    },
    {
      type: 'اختيار من متعدد', category: 'حروق خاصة',
      q: 'الاختلاط الكلوي المميّز للحروق الكهربائية الناجم عن انحلال الربيدات هو:',
      options: ['بيلة ميوغلوبينية وأذية كلوية حادة', 'متلازمة كلوية', 'حصيات كلوية', 'التهاب كبب وكلية'],
      correct: 0,
      exp: 'التيار يخرّب العضل العميق → انحلال ربيدات → بيلة ميوغلوبينية → أذية كلوية. التدبير: سوائل سخيّة لإبقاء صبيب بولي مرتفع، وتاريخياً بيكربونات + مانيتول، مع عتبة منخفضة لبضع اللفافة.'
    },
    {
      type: 'اختيار من متعدد', category: 'حروق خاصة',
      q: 'مقارنةً بالحموض، الحروق القلوية (alkali):',
      options: [
        'أكثر سطحية وتُحدِث نخراً تخثّرياً',
        'أعمق وتُحدِث نخراً تمييعياً (liquefactive)',
        'تُعالَج بمعادلتها بحمض ضعيف',
        'لا تحتاج غسلاً بالماء'
      ],
      correct: 1,
      exp: 'القلويات تخترق أعمق وتُحدِث نخراً تمييعياً (تحتاج حجم سوائل أكبر)؛ الحموض تخثّري وأسطح. لا تُعادِل القلوي بحمض (ناشر للحرارة). والعلاج غسل غزير بالماء (15–20 ل).'
    },
    {
      type: 'اختيار من متعدد', category: 'حروق خاصة',
      q: 'حرق بحمض الهيدروفلوريك (HF). العلاج النوعي الأساسي بعد الغسل بالماء هو:',
      options: ['بيكربونات الصوديوم موضعياً', 'هلام غلوكونات الكالسيوم', 'محلول ملحي مفرط التوتّر', 'كورتيكوستيرويد موضعي'],
      correct: 1,
      exp: 'فلوريد HF يخلب الكالسيوم → نقص كلس → لانظميات. العلاج: ماء غزير ثم هلام غلوكونات كالسيوم 2.5% كل 15 دقيقة حتى يخفّ الألم؛ والشديد بحقن كالسيوم داخل أدمي/شرياني، مع مراقبة قلبية (QT).'
    },
    {
      type: 'اختيار من متعدد', category: 'الإمراض الموضعي',
      q: 'في مناطق Jackson للجرح الحروقي، أي منطقة هي «الهدف العلاجي» القابلة إمّا للإنقاذ أو للتحوّل إلى نخر تخثّري حسب التروية؟',
      options: ['منطقة التخثّر (coagulation)', 'منطقة الركود (stasis)', 'منطقة الاحتقان (hyperemia)', 'منطقة البشرة'],
      correct: 1,
      exp: 'منطقة الركود (stasis) متوسّطة بين التخثّر (نخر لا رجعي لحظة الإصابة) والاحتقان (حيّة بوضوح). تروية ناقصة فيها قد تحوّلها لنخر؛ لذا الإنعاش الجيّد وتجنّب الهبوط الضغطي وبضع الجَلَبة تنقذها.'
    },
    {
      type: 'اختيار من متعدد', category: 'العمق',
      q: 'حرق جزئي سطحي (superficial partial-thickness) — أي العبارات صحيحة بخصوص المظهر والشفاء؟',
      options: [
        'لا يبيضّ، غير مؤلم، يلتئم من الحواف فقط',
        'يبيضّ، مؤلم، ينفّط، والشعر يقاوم النزع، ويتظهّر خلال 7–14 يوماً',
        'خشكريشة جلدية سوداء غير مؤلمة',
        'يحتاج دائماً استئصالاً وتطعيماً'
      ],
      correct: 1,
      exp: 'الجزئي السطحي (أدمة حليمية): حُمامى يبيضّ، مؤلم، ينفّط، الأجربة سليمة (الشعر يقاوم النزع)، ويتظهّر 7–14 يوماً بتغيّر لون/قوام فقط. أما الجزئي العميق فيلتئم 15–21 يوماً بندبة شديدة، والكامل يلتئم من الحواف فقط.'
    },
    {
      type: 'اختيار من متعدد', category: 'الاستنشاق',
      q: 'المرحلة الثانية من إصابة الاستنشاق (72–96 ساعة) تتميّز بـ:',
      options: [
        'قصور رئوي حاد واختناق وتسمّم CO',
        '↑ماء الرئة خارج الوعائي ونقص أكسجة وارتشاحات شبيهة بـARDS',
        'ذات رئة قصبية بسلبيات الغرام',
        'شفاء كامل للظهارة المهدّبة'
      ],
      correct: 1,
      exp: 'المراحل الثلاث: ① قصور رئوي حاد (اختناق، CO، تشنّج قصبي، انسداد علوي). ② 72–96 سا: ↑ماء الرئة خارج الوعائي ونقص أكسجة وارتشاحات شبيهة بـARDS. ③ ذات رئة قصبية (حتى 60%، أيام 3–10): باكراً عنقوديات مقاومة للبنسلين، وبعد 5–7 أيام سلبيات الغرام (الزائفة/الكلبسيلة).'
    },
    {
      type: 'اختيار من متعدد', category: 'الجراحة',
      q: 'بخصوص بدائل الجلد، أي زوج صحيح؟',
      options: [
        'Integra/BTM = قالب أدمي يحتاج عمليتين للكامل الثخانة',
        'Biobrane = حاوٍ على مضاد جرثومي قوي',
        'Suprathel = لا يذوب ويجب نزعه جراحياً',
        'الطعم المثلي (allograft) لا يلتحم أبداً'
      ],
      correct: 0,
      exp: 'Integra/BTM قالب أدمي (كولاجين + سيليكون) للكامل الثخانة، يحتاج عمليتين (تُستبدَل طبقة السيليكون بطعم ذاتي بعد 2–3 أسابيع) وقد يقلّل الندبة. Biobrane بلا مضاد جرثومي؛ Suprathel يذوب وpH<5.5 يثبّط الجراثيم؛ والطعم المثلي يلتحم ويؤدّي وظائف الجلد.'
    },
    {
      type: 'اختيار من متعدد', category: 'فرط الاستقلاب',
      q: 'بخصوص فرط الاستقلاب بعد الحرق الشديد، أي العبارات صحيحة؟',
      options: [
        'يبدأ فوراً لحظة الإصابة ويزول خلال 24 ساعة',
        'يتطوّر بعد ~3–4 أيام، يبلغ حتى 200% ويدوم 9–12 شهراً، تقوده الكاتيكولامينات/الكورتيزول/الغلوكاغون',
        'يرافقه انخفاض النتاج القلبي طوال مساره',
        'أفضل علاج له هو زيادة الدهن الغذائي'
      ],
      correct: 1,
      exp: 'فرط الاستقلاب يتطوّر بعد ~3–4 أيام (طور المدّ flow)، يبلغ حتى 200% ويدوم 9–12 شهراً، تقوده هرمونات تقويضية (كاتيكولامينات، كورتيزول، غلوكاغون) ترفع الغلوكوز والأحماض الدهنية. أفضل استراتيجية = إغلاق الجرح؛ والكربوهيدرات (لا الدهن) هي السعرة غير البروتينية المفضّلة.'
    },
    {
      type: 'صح/خطأ', category: 'حروق خاصة',
      q: 'مريض بإصابة كهربائية، تخطيط القلب الأولي طبيعي ولا قصة توقّف قلبي — يحتاج مراقبة قلبية ممتدّة إلزامياً.',
      options: ['صح', 'خطأ'],
      correct: 1,
      exp: 'خطأ. إن كان ECG الأولي طبيعياً ولا قصة توقّف قلبي → لا حاجة لمراقبة إضافية. أما إذا كان ECG شاذاً أو هناك قصة توقّف → مراقبة قلبية (معظم الاضطرابات الخطيرة في أول 24 ساعة). والرجفان البطيني عند الحدوث → إنعاش قلبي رئوي.'
    },
    {
      type: 'اختيار من متعدد', category: 'الإنعاش',
      q: 'في الإنعاش بالبلازما الطازجة (FFP) ضمن بروتوكولات تقليل السوائل، الجرعة عند القبول لحرق >50% TBSA هي:',
      options: ['لا بلازما', 'وحدة واحدة', 'وحدتان', 'أربع وحدات'],
      correct: 2,
      exp: 'البروتوكول: وحدة FFP لـ30–50% TBSA، ووحدتان لـ>50% عند القبول (وتُعاد إن استمرّت قلة البول ساعتين). البلازما تُصلح الغليكوكاليكس وتقلّل التسرّب الشعري؛ والبروتوكولات المتكرّرة خفضت السوائل حتى وسيط 1.7 مل/كغ/%TBSA.'
    },
    {
      type: 'اختيار من متعدد', category: 'المضاعفات',
      q: 'قرحة المعدة الكربية المرتبطة كلاسيكياً بالحروق الحرارية الكبيرة (>20–30% TBSA) عبر إقفار المخاطية المعدية تُسمّى:',
      options: ['قرحة Cushing', 'قرحة Curling', 'قرحة Marjolin', 'قرحة Dieulafoy'],
      correct: 1,
      exp: 'قرحة Curling = قرحة كرب في الحروق الكبيرة (>20–30% TBSA) من نقص التروية الحشوية وإقفار المخاطية المعدية. أما قرحة Cushing فمن أذية الجهاز العصبي المركزي/ارتفاع الضغط داخل القحف وفرط الإفراز الحمضي المبهمي. الوقاية: إنعاش كافٍ، تغذية معوية مبكرة، وكبت حمضي (PPI/حاصر H₂) لعاليي الخطورة. (ملاحظة: قرحة Marjolin سرطانة شائكة على ندبة حرق مزمنة.)'
    },
    {
      type: 'اختيار من متعدد', category: 'الإنعاش',
      q: 'أي صيغة إنعاش تاريخية اعتمدت الغروانيات (البلازما) بمقدار 2 مل/كغ/%TBSA وهُجِرت حين صارت البلازما غير آمنة؟',
      options: ['Parkland', 'Galveston', 'Evans', 'Rule of Tens'],
      correct: 2,
      exp: 'صيغة Evans الباكرة اعتمدت غروانياً (بلازما) 2 مل/كغ/%TBSA، وهُجِرت قبل عصر الفحص الفيروسي حين صارت البلازما غير آمنة، فحلّ محلّها البلّوراني (Parkland). وحين عاد الألبومين كغرواني قُدِّر لاستعادته الانحدار الجَذبي وكمضاد أكسدة.'
    }
  ]
};
