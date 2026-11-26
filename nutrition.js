/* ============================================================
   الاستقلاب والتغذية في المريض الجراحي — تغطية شاملة كاملة
   Metabolism & Nutrition in Surgical Patients
   المصدر: Sabiston Textbook of Surgery, 22nd ed., Chapter 34
   المؤلفون: McKnight, Joyce, Daley & Davis
   ------------------------------------------------------------
   تغطية كاملة لكل أقسام الفصل وكل حقيقة فيه — بلا حذف ولا اختصار —
   بصياغة منظّمة (نوطة/جداول) من إنشائي، لا نسخ حرفي. ثنائية اللغة.
   ============================================================ */
window.LECTURE_DATA = {
  meta: {
    pageTitle: 'الاستقلاب والتغذية — تغطية كاملة — البورد الجراحي',
    brand: 'M Y · E X A M S',
    title: 'الاستقلاب والتغذية في المريض الجراحي — تغطية كاملة',
    subtitle: 'Metabolism & Nutrition · Sabiston فصل 34 · McKnight et al. · (ضمن وزن 15%)',
    metaItems: [
      { icon: '🍎', text: 'فصل 34 — كامل' },
      { icon: '📊', text: 'كل الأقسام والجداول' },
      { icon: '🌐', text: 'إنكليزي ↔ عربي' }
    ],
    footer: {
      brand: 'M Y · E X A M S',
      line1: 'منصة تحضير البورد الجراحي',
      line2: 'المصدر: Sabiston Textbook of Surgery, 22nd ed., Ch.34 — تغطية كاملة مُعاد صياغتها للأغراض التعليمية'
    }
  },

  tabs: [
    { id: 'intro',        icon: '📌', label: { en: 'Intro & Metabolism', ar: 'مقدمة واستقلاب' } },
    { id: 'catabolism',   icon: '🔻', label: { en: 'Catabolism & Anabolism', ar: 'التقويض والابتناء' } },
    { id: 'stress',       icon: '🔥', label: { en: 'Stress Response', ar: 'استجابة الكرب' } },
    { id: 'assessment',   icon: '📊', label: { en: 'Nutritional Assessment', ar: 'تقييم الحالة التغذوية' } },
    { id: 'requirements', icon: '🧮', label: { en: 'Requirements', ar: 'الحاجات' } },
    { id: 'preop',        icon: '🩺', label: { en: 'Preop Optimization & ERAS', ar: 'التهيئة قبل الجراحة' } },
    { id: 'enteral',      icon: '🥄', label: { en: 'Enteral Nutrition', ar: 'التغذية المعوية' } },
    { id: 'parenteral',   icon: '💉', label: { en: 'Parenteral Nutrition', ar: 'التغذية الوريدية' } },
    { id: 'critical',     icon: '🏥', label: { en: 'Critically Ill & Refeeding', ar: 'الحرج وإعادة التغذية' } },
    { id: 'disease',      icon: '🫀', label: { en: 'Disease-Specific', ar: 'حسب المرض' } },
    { id: 'procedures',   icon: '🔪', label: { en: 'Specific Procedures', ar: 'حسب العملية' } },
    { id: 'longterm',     icon: '🔭', label: { en: 'Long-Term & Future', ar: 'الأمد الطويل والمستقبل' } },
    { id: 'quiz',         icon: '📝', label: { en: 'Question Bank', ar: 'بنك الأسئلة' } }
  ],

  sections: [
    /* ===================== 1) المقدمة والاستقلاب ===================== */
    {
      id: 'intro',
      title: { en: 'Introduction & The Nature of Metabolism', ar: 'المقدمة وطبيعة الاستقلاب' },
      intro: { en: 'Source: Sabiston 22e, Ch.34 — Introduction; The History of Metabolism.', ar: 'المصدر: Sabiston ط22، فصل 34 — المقدمة؛ تاريخ الاستقلاب.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Metabolism is the whole network of interlinked biochemical and biophysical reactions a cell runs to react to its surroundings and keep the organism alive. The reactions are arranged into <strong>pathways</strong> (enzymes acting on substrates in sequence) that feed and regulate one another, so any pathway can both influence and be influenced by others. Every pathway is either <strong>catabolic</strong> (breaking the organism's components down) or <strong>anabolic</strong> (building and maintaining it); together, under tight control, they serve metabolism's core goals — energy balance, structural growth, and proper handling/elimination of waste.`,
            ar: `الاستقلاب هو كامل شبكة التفاعلات الكيميائية الحيوية والفيزيائية الحيوية التي تُجريها الخلية لتستجيب لمحيطها وتُبقي الكائن حياً. وتُنظَّم التفاعلات في <strong>مسارات</strong> (إنزيمات تعمل على ركائز بالتسلسل) تُغذّي وتُنظّم بعضها بعضاً، فأي مسار يؤثّر ويتأثّر بغيره. وكل مسار إما <strong>تقويضي</strong> (يُفكّك مكوّنات الجسم) أو <strong>بنائي/ابتنائي</strong> (يَبني ويُصين)؛ وهما معاً، تحت ضبط محكم، يخدمان أهداف الاستقلاب الجوهرية — توازن الطاقة، والنمو البنيوي، والتعامل السليم مع الفضلات والتخلّص منها.`
          }
        },
        {
          type: 'info-box', hy: '★ التغذية والاستقلاب لا ينفصلان',
          html: {
            en: `<strong>Nutrition</strong> = repleting the body by taking in food/nutrients, which supply the raw materials that fuel metabolism. Nutrients = <strong>carbohydrates, proteins, fats, vitamins, minerals, water</strong>. Nutrition shapes energy level, body composition, and susceptibility to chronic disease (diabetes, heart disease, obesity) — all of which directly affect surgical outcomes. <strong>Chapter objectives:</strong> the basic science of cellular metabolism & nutrition, perioperative nutritional assessment and repletion, routes of nutritional replacement, and complications of alimentation.`,
            ar: `<strong>التغذية</strong> = تعويض الجسم بتناول الطعام/المغذّيات التي تُوفّر المواد الخام الوقود للاستقلاب. والمغذّيات = <strong>كربوهيدرات، بروتينات، دهون، فيتامينات، معادن، ماء</strong>. والتغذية تُشكّل مستوى الطاقة وتركيب الجسم والقابلية للأمراض المزمنة (سكري، قلب، بدانة) — وكلها تؤثّر مباشرةً في نتائج الجراحة. <strong>أهداف الفصل:</strong> أساسيات استقلاب الخلية والتغذية، التقييم والتعويض التغذوي حول العملية، طرق التعويض التغذوي، واختلاطات التغذية.`
          }
        },
        {
          type: 'card', hy: '★ محطّات تاريخية (لِلثقافة)',
          title: { en: 'Historical milestones', ar: 'محطّات تاريخية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'The word <strong>"metabolism"</strong> comes from Greek <em>metabole</em> = "change." Aristotle (~300 BCE) thought food turned into heat plus waste (urine, bile, feces); Galen proposed "natural faculties" governing digestion/metabolism.', ar: 'كلمة <strong>«metabolism»</strong> من اليونانية <em>metabole</em> = «التغيّر». وأرسطو (~300 ق.م) ظنّ أن الطعام يتحوّل إلى حرارة + فضلات (بول، صفراء، براز)؛ وجالينوس اقترح «ملكات طبيعية» تحكم الهضم/الاستقلاب.' },
              { en: '<strong>Santorio (1614)</strong> showed much of food is lost via "insensible perspiration" (weighed himself before/after activities). <strong>Lavoisier</strong> ("Father of Modern Chemistry") coined "metabolism" and showed respiration consumes O₂ and produces CO₂; he and <strong>Robert Boyle</strong> are remembered as the 17th–18th-century figures who laid groundwork on chemical reactions and combustion.', ar: '<strong>سانتوريو (1614)</strong> بيّن أن كثيراً من الطعام يُفقَد عبر «التعرّق غير المحسوس» (وزن نفسه قبل/بعد النشاطات). و<strong>لافوازييه</strong> («أبو الكيمياء الحديثة») صاغ مصطلح «الاستقلاب» وأثبت أن التنفّس يستهلك O₂ ويُنتج CO₂؛ ويُذكر هو و<strong>روبرت بويل (Robert Boyle)</strong> كشخصيتين من القرنين 17–18 أرسَتا أسس التفاعلات الكيميائية والاحتراق.' },
              { en: '<strong>James Lind</strong> linked scurvy to vitamin deficiency; <strong>Takaki</strong> tied beriberi to a nutritional deficiency. The vitalist–mechanist debate was settled by the discovery of <strong>enzymes</strong> (von Liebig, Buchner).', ar: '<strong>جيمس ليند</strong> ربط الإسقربوط بعوز فيتاميني؛ و<strong>تاكاكي</strong> ربط البري‑بري بعوز تغذوي. وحُسم جدل «الحيوية مقابل الآلية» باكتشاف <strong>الإنزيمات</strong> (فون ليبِغ، بوخنر).' },
              { en: '20th c.: <strong>Krebs cycle</strong> (citric acid cycle, Hans Krebs); <strong>ATP</strong> as cellular energy currency (Fritz Lipmann). By the 1930s <strong>David Cuthbertson</strong> described <em>negative nitrogen balance</em> after tissue trauma, attributing the losses mostly to muscle wasting.', ar: 'القرن 20: <strong>دورة كريبس</strong> (دورة حمض الستريك، هانس كريبس)؛ و<strong>ATP</strong> كعملة طاقة الخلية (فريتز ليبمان). وبحلول الثلاثينيات وصف <strong>David Cuthbertson</strong> <em>توازن النتروجين السالب</em> بعد رضّ النسج، عازياً الفقد أساساً لهزال العضل.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 2) التقويض والابتناء ===================== */
    {
      id: 'catabolism',
      title: { en: 'Catabolism, Micronutrients & Anabolism', ar: 'التقويض والمغذّيات الدقيقة والابتناء' },
      intro: { en: 'Source: Sabiston 22e, Ch.34 — Catabolism (Tables 34.1, 34.2), Anabolism & anabolic resistance.', ar: 'المصدر: Sabiston ط22، فصل 34 — التقويض (جداول 34.1، 34.2)، الابتناء ومقاومة الابتناء.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `<strong>Catabolism</strong> breaks larger molecules into smaller ones and releases energy. Even without surgical stress it runs continuously to keep energy balance and supply key molecules — breaking carbohydrates, fats, and proteins into simpler compounds (glucose, fatty acids). Protein breakdown is especially vital because it yields the <strong>essential amino acids the body cannot make</strong>. The baseline energy needed just to sustain life (breathing, temperature control, the beating heart) is the <strong>basal metabolic rate (BMR)</strong>.`,
            ar: `<strong>التقويض</strong> يُفكّك الجزيئات الكبيرة إلى أصغر ويُحرّر طاقة. وحتى بلا كرب جراحي يعمل باستمرار للحفاظ على توازن الطاقة وتأمين الجزيئات المفتاحية — مُفكّكاً الكربوهيدرات والدهون والبروتينات إلى مركّبات أبسط (غلوكوز، أحماض دهنية). وتفكيك البروتين مهمٌّ خصوصاً لأنه يُنتج <strong>الأحماض الأمينية الأساسية التي لا يصنعها الجسم</strong>. والطاقة القاعدية اللازمة لمجرّد إدامة الحياة (التنفّس، تنظيم الحرارة، نبض القلب) هي <strong>المعدّل الاستقلابي القاعدي (BMR)</strong>.`
          }
        },
        {
          type: 'table', hy: '★ الأحماض الأمينية المُكوِّنة للبروتين (جدول 34.1)',
          caption: { en: 'Proteinogenic amino acids by category', ar: 'الأحماض الأمينية المُكوِّنة للبروتين حسب الفئة' },
          headers: [ { en: 'Category', ar: 'الفئة' }, { en: 'Amino acids', ar: 'الأحماض الأمينية' } ],
          rows: [
            [ { en: 'Essential (must be eaten)', ar: 'أساسية (يجب تناولها)' }, { en: 'Histidine, Isoleucine, Leucine, Lysine, Methionine, Phenylalanine, Threonine, Tryptophan, Valine', ar: 'هستيدين، إيزولوسين، لوسين، ليزين، ميثيونين، فينيل‑ألانين، ثريونين، تربتوفان، فالين' } ],
            [ { en: 'Conditionally essential', ar: 'أساسية شرطياً' }, { en: 'Arginine, Cysteine, Glutamine, Glycine, Proline, Tyrosine', ar: 'أرجينين، سيستئين، غلوتامين، غلايسين، برولين، تيروزين' } ],
            [ { en: 'Nonessential', ar: 'غير أساسية' }, { en: 'Alanine, Asparagine, Aspartate, Glutamate, Selenocysteine, Serine', ar: 'ألانين، أسباراجين، أسبارتات، غلوتامات، سيلينوسيستئين، سيرين' } ]
          ]
        },
        {
          type: 'card', hy: '★★ توازن النتروجين وتحوّل الجوع',
          title: { en: 'Nitrogen balance & the starvation switch', ar: 'توازن النتروجين وتحوّل الجوع' },
          blocks: [
            { type: 'info-box', variant: 'success', html: {
              en: `<strong>Daily nitrogen balance = (total protein intake in g ÷ 6.25) − (urinary urea nitrogen + 4 g).</strong> The "+4 g" estimates non-urinary (stool/skin) losses; the ÷6.25 converts protein to nitrogen (protein is ~16% N). A negative value = net catabolism.`,
              ar: `<strong>توازن النتروجين اليومي = (إجمالي وارد البروتين بالغرام ÷ 6.25) − (نتروجين يوريا البول + 4 غ).</strong> الـ«+4 غ» تُقدّر الفقد غير البولي (براز/جلد)؛ والقسمة على 6.25 تُحوّل البروتين إلى نتروجين (البروتين ~16% نتروجين). والقيمة السالبة = تقويض صافٍ.`
            }},
            { type: 'list', style: 'fancy', items: [
              { en: 'The body has <strong>no long-term store of free amino acids</strong> (unlike fat and carbohydrate), so under stress it strips them from structural protein, mainly <strong>skeletal muscle</strong>. Lean-body-mass protein breakdown is the most prominent change in critical illness.', ar: 'الجسم <strong>لا يخزّن الأحماض الأمينية الحرّة طويل الأمد</strong> (بخلاف الدهن والكربوهيدرات)، فعند الكرب يسحبها من البروتين البنيوي، أساساً <strong>العضل الهيكلي</strong>. وتفكيك بروتين الكتلة الخالية من الشحم هو أبرز تغيّر في المرض الحرج.' },
              { en: 'In starvation, once liver glycogen is spent the body shifts to <strong>fatty acids → ketone bodies</strong> as the main fuel. Early on, proteolysis drives gluconeogenesis until vital tissues can run mostly on ketones. Even early, an average adult breaks down ~<strong>75 g of muscle daily</strong> (driven by glucagon, catecholamines, glucocorticoids).', ar: 'في الجوع، بعد نفاد غليكوجين الكبد يتحوّل الجسم إلى <strong>الأحماض الدهنية → الأجسام الكيتونية</strong> كوقود رئيسي. وباكراً يقود التحلّل البروتيني استحداثَ الغلوكوز حتى تعتمد النسج الحيوية أساساً على الكيتونات. وحتى باكراً يُفكّك البالغ الوسطي ~<strong>75 غ عضل يومياً</strong> (بدفع الغلوكاغون والكاتيكولامينات والقشرانيات السكرية).' }
            ]}
          ]
        },
        {
          type: 'table', hy: '★ المغذّيات الدقيقة في الالتهاب (جدول 34.2)',
          caption: { en: 'Micronutrient shifts & deficiency relevance', ar: 'تبدّلات المغذّيات الدقيقة وأهمية عوزها' },
          headers: [ { en: 'Micronutrient', ar: 'المغذّي' }, { en: 'Function', ar: 'الوظيفة' }, { en: 'Deficiency', ar: 'العوز' } ],
          rows: [
            [ { en: 'Vitamin A', ar: 'فيتامين A' }, { en: 'Cofactor in collagen synthesis/cross-linking; antioxidant; immune stimulation; macrophage extravasation; mucosal integrity; glycoprotein synthesis', ar: 'عامل مساعد في تخليق/تشابك الكولاجين؛ مضاد أكسدة؛ تنبيه مناعي؛ خروج البلاعم؛ سلامة المخاطية؛ تخليق البروتين السكري' }, { en: 'Dermatitis; night blindness; xerophthalmia; pneumonia/BPD; impaired gut epithelial integrity. Also linked to wound-healing/epithelial regeneration; deficiency can lower helper-T-cell activity and impair mucous secretion. Its carrier, retinol-binding protein, is itself sensitive to nutritional status.', ar: 'التهاب جلد؛ عمى ليلي؛ جفاف العين؛ ذات رئة/خلل تنسّج قصبي رئوي؛ خلل سلامة ظهارة الأمعاء. ويرتبط أيضاً بالتئام الجرح وتجدّد الظهارة؛ والعوز قد يُنقص نشاط الخلايا التائية المساعِدة ويُضعف الإفراز المخاطي. وحامله البروتين الرابط للريتينول حسّاس بحدّ ذاته للحالة التغذوية.' } ],
            [ { en: 'Vitamin D', ar: 'فيتامين D' }, { en: 'Promotes Ca & P absorption (intestine/kidney); bone growth & remodeling; regulates synthesis of structural proteins incl. type I collagen', ar: 'يُعزّز امتصاص الكالسيوم والفوسفور (الأمعاء/الكلية)؛ نمو العظم وإعادة تشكّله؛ ينظّم تخليق بروتينات بنيوية منها كولاجين النمط I' }, { en: 'Bone demineralization, osteopenia', ar: 'نزع تمعدُن العظم، تخلخل العظم' } ]
          ]
        },
        {
          type: 'info-box', variant: 'warning', hy: '★ تبدّلات الحديد/الزنك/النحاس (احفظها)',
          html: {
            en: `In inflammation, <strong>IL-1 and TNF lower serum iron and zinc</strong> → <strong>anemia</strong>. This is a <em>host defense</em>: many microbes need Fe/Zn to grow. The elements are <strong>not excreted</strong> — they are stored in the liver for reuse once infection clears. Meanwhile <strong>plasma copper rises</strong> because <strong>ceruloplasmin</strong> (an acute-phase protein) increases. As the acute phase resolves and diuresis begins, <strong>water-soluble vitamin deficiencies</strong> may surface.`,
            ar: `في الالتهاب، <strong>IL‑1 وTNF يخفضان حديد وزنك المصل</strong> → <strong>فقر دم</strong>. وهذه <em>دفاع مُضيف</em>: كثير من الجراثيم تحتاج Fe/Zn للنمو. والعنصران <strong>لا يُطرحان</strong> — بل يُخزّنان في الكبد لإعادة الاستعمال بعد زوال الإنتان. وفي الأثناء <strong>يرتفع نحاس البلازما</strong> لأن <strong>السيرولوبلازمين</strong> (بروتين طور حاد) يزداد. ومع زوال الطور الحاد وبدء الإدرار قد تظهر <strong>عوزات الفيتامينات المنحلّة في الماء</strong>.`
          }
        },
        {
          type: 'card', highlight: true, hy: '★★ الابتناء ومقاومة الابتناء',
          title: { en: 'Anabolism & anabolic resistance', ar: 'الابتناء ومقاومة الابتناء' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Anabolism</strong> builds larger molecules (proteins, nucleic acids) and stores surplus energy as <strong>glycogen</strong> (liver/muscle) and <strong>triglycerides</strong> (adipose) — the reservoirs that fuel metabolism. It is the engine of tissue repair and wound healing.', ar: '<strong>الابتناء</strong> يَبني الجزيئات الكبيرة (بروتينات، حموض نووية) ويخزّن الطاقة الفائضة كـ<strong>غليكوجين</strong> (كبد/عضل) و<strong>شحوم ثلاثية</strong> (نسيج شحمي) — الخزّانات التي تُغذّي الاستقلاب. وهو محرّك إصلاح النسج والتئام الجرح.' },
              { en: 'Surgical trauma <strong>shifts the body away from anabolism</strong>: ↑catecholamines & cortisol suppress anabolic pathways and ↓protein synthesis while ↑muscle breakdown → wasting, lean-mass loss, slow recovery.', ar: 'يُحوّل الرضّ الجراحي الجسم <strong>بعيداً عن الابتناء</strong>: ↑الكاتيكولامينات والكورتيزول تُثبّط المسارات البنائية و↓تخليق البروتين مع ↑تفكيك العضل → هزال، فقد كتلة خالية من الشحم، تعافٍ بطيء.' },
              { en: 'When the stress response persists, it merges with <strong>cachexia that does not respond to feeding</strong> — both ↑muscle breakdown AND ↑resistance to building lean mass. <strong>Anabolic resistance</strong> = the failure of normal anabolic signals to drive protein translation (common in critical illness).', ar: 'حين تطول استجابة الكرب تندمج مع <strong>دنف لا يستجيب للتغذية</strong> — ↑تفكيك العضل مع ↑مقاومة بناء الكتلة الخالية من الشحم. و<strong>مقاومة الابتناء</strong> = فشل الإشارات البنائية الطبيعية في دفع ترجمة البروتين (شائعة في المرض الحرج).' },
              { en: 'To overcome it in severe illness: at least <strong>1.2–2.0 g protein/kg/day</strong> (exact amount varies with age, comorbidity, severity). Anabolic hormones fall and patients are immobile — but <strong>immobility-driven resistance may be reversible</strong>: early mobilization/physical therapy shortens ICU and hospital stay.', ar: 'لتجاوزها في المرض الشديد: على الأقل <strong>1.2–2.0 غ بروتين/كغ/يوم</strong> (المقدار يختلف بالعمر والأمراض المرافقة والشدّة). والهرمونات البنائية تنخفض والمرضى غير متحرّكين — لكن <strong>المقاومة الناجمة عن قلّة الحركة قد تكون عكوسة</strong>: التحريك الباكر/العلاج الفيزيائي يُقصّر إقامة العناية والمستشفى.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 3) استجابة الكرب الجراحي والمرض الحرج ===================== */
    {
      id: 'stress',
      title: { en: 'Metabolic Response to Surgical Stress', ar: 'الاستجابة الاستقلابية للكرب الجراحي' },
      intro: { en: 'Source: Sabiston 22e, Ch.34 — The Metabolic Response to Surgical Stress & Critical Illness (metabolic, neuroendocrine, immunologic).', ar: 'المصدر: Sabiston ط22، فصل 34 — الاستجابة الاستقلابية للكرب الجراحي والمرض الحرج (استقلابية، عصبية صمّاوية، مناعية).' },
      blocks: [
        {
          type: 'card', hy: '★★ نموذج Cuthbertson: Ebb و Flow',
          title: { en: 'Cuthbertson "ebb and flow"', ar: 'نموذج Cuthbertson «الانحسار والتدفّق»' },
          blocks: [
            {
              type: 'compare-grid',
              cards: [
                { variant: 'acute', title: { en: 'Ebb phase (~12 h post-injury)', ar: 'طور الانحسار (Ebb) — ~12 سا بعد الأذية' },
                  blocks: [{ type: 'paragraph', html: { en: 'Low energy expenditure: ↓oxygen consumption and ↓body temperature reduce overall energy needs, diverting energy toward immune responses. Priority is resuscitation, not feeding.', ar: 'صرف طاقة منخفض: ↓استهلاك الأكسجين و↓حرارة الجسم يُقلّلان الحاجات الكلية للطاقة، فتُحوَّل الطاقة نحو الاستجابات المناعية. الأولوية للإنعاش لا التغذية.' } }] },
                { variant: 'chronic', title: { en: 'Flow phase (follows)', ar: 'طور التدفّق (Flow) — يتلوه' },
                  blocks: [{ type: 'paragraph', html: { en: '↑baseline energy expenditure; can become chronic "hypermetabolism" — a catabolic state that does NOT respond to adequate nutrient intake, especially after a severe initial injury. Together ebb+flow form the early inflammatory response (SIRS / acute-phase reaction).', ar: '↑صرف الطاقة القاعدي؛ قد يصير «فرط استقلاب» مزمناً — حالة تقويضية <strong>لا تستجيب</strong> للوارد الغذائي الكافي، خاصة بعد أذية بدئية شديدة. ومعاً يُشكّل الانحسار+التدفّق الاستجابة الالتهابية الباكرة (SIRS / تفاعل الطور الحاد).' } }] }
              ]
            }
          ]
        },
        {
          type: 'card', hy: '★ المُحرّك: DAMPs ← TLR ← طور حاد',
          title: { en: 'Trigger: DAMPs → TLRs → acute-phase shift', ar: 'المُحرّك: DAMPs ← TLR ← تحوّل الطور الحاد' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Damage-associated molecular pattern (DAMP)</strong> molecules — intracellular contents (and microbial products like endotoxin) seen as antigens — activate <strong>toll-like receptors (TLRs)</strong> on innate immune cells → release of proinflammatory cytokines.', ar: 'جزيئات <strong>النمط الجزيئي المرتبط بالأذية (DAMP)</strong> — محتويات داخل خلوية (ومنتجات جرثومية كالذيفان الداخلي (endotoxin)) تُرى كمستضدّات — تُنشّط <strong>المُستقبِلات الشبيهة بـToll (TLR)</strong> على خلايا المناعة الفِطرية (innate immune cells) → تحرير سيتوكينات مُحرِّضة للالتهاب.' },
              { en: 'Cytokines redirect amino acids (from lean mass + peripheral fat) <strong>to the liver</strong>, which now makes <strong>acute-phase proteins (e.g., CRP)</strong> instead of transport proteins (albumin, transferrin). Acute-phase proteins act as antiproteases, opsonins, coagulation factors, and building blocks for healing.', ar: 'تُعيد السيتوكينات توجيه الأحماض الأمينية (من الكتلة الخالية من الشحم + الشحم المحيطي) <strong>إلى الكبد</strong>، الذي يصنع الآن <strong>بروتينات الطور الحاد (مثل CRP)</strong> بدل بروتينات النقل (ألبومين، ترانسفيرين). وبروتينات الطور الحاد تعمل كمضادات بروتياز وأوبسونينات وعوامل تخثّر ولبنات للالتئام.' },
              { en: '<strong>Glutamine</strong> becomes the preferred fuel of immune cells (used to synthesize the antioxidant <strong>glutathione</strong>).', ar: '<strong>الغلوتامين</strong> يصير الوقود المُفضَّل لخلايا المناعة (يُستعمل لتخليق مضاد الأكسدة <strong>غلوتاثيون</strong>).' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'danger', hy: '★ CARS و PICS',
          html: {
            en: `After a severe injury the anti-inflammatory counter-regulation can overshoot → immunosuppression = <strong>compensatory anti-inflammatory response syndrome (CARS)</strong>. As more patients survive the initial insult, <strong>persistent inflammation, immunosuppression, and catabolism syndrome (PICS)</strong> emerges — it affects <strong>30–50%</strong> of patients surviving prolonged ICU stays with organ dysfunction, and it responds <strong>poorly to nutrition</strong> (less fuel for immune/sympathetic defenses).`,
            ar: `بعد أذية شديدة قد تُفرِط المُعاكسة المضادة للالتهاب → كبت مناعي = <strong>متلازمة الاستجابة المضادة للالتهاب التعويضية (CARS)</strong>. ومع نجاة مزيد من المرضى من الإهانة البدئية تظهر <strong>متلازمة الالتهاب المستمر والكبت المناعي والتقويض (PICS)</strong> — تُصيب <strong>30–50%</strong> ممن ينجون من إقامات عناية مطوّلة مع خلل عضوي، وتستجيب <strong>بضعف للتغذية</strong> (وقود أقل للدفاعات المناعية/الوديّة).`
          }
        },
        {
          type: 'info-box', variant: 'warning', hy: '★ علاجات فشلت/محدودة (نقطة بورد)',
          html: {
            en: `Trying to blunt the flow phase by blocking cytokines (<strong>TNF-α, IL-1, IL-6</strong>) has <strong>NOT</strong> helped ICU patients in trials. <strong>β-adrenergic blockade</strong> helps only specific groups (notably severely burned). Boosting immunity with antioxidants and amino acids (<strong>glutamine, arginine</strong>) often did <strong>not</strong> improve outcomes and was <strong>harmful</strong> in some ICU patients.`,
            ar: `محاولة كبح طور التدفّق بحصر السيتوكينات (<strong>TNF‑α، IL‑1، IL‑6</strong>) <strong>لم</strong> تُفِد مرضى العناية في التجارب. و<strong>حصر مستقبلات بيتا</strong> يُفيد فئاتٍ محدّدة فقط (خاصة المحروقين بشدّة). وتعزيز المناعة بمضادات الأكسدة والأحماض الأمينية (<strong>غلوتامين، أرجينين</strong>) غالباً <strong>لم</strong> يُحسّن النتائج وكان <strong>ضاراً</strong> لدى بعض مرضى العناية.`
          }
        },
        {
          type: 'card', hy: '★ التفاصيل الاستقلابية في الكرب',
          title: { en: 'The metabolic response in detail', ar: 'الاستجابة الاستقلابية بالتفصيل' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Glucose:</strong> glycogenolysis releases glucose immediately (driven partly by ↑glucagon); when glucose is short the liver ramps <strong>gluconeogenesis up to +50%</strong> from muscle-derived amino acids and glycerol. <strong>Insulin resistance</strong> → hyperglycemia, linked to ↑morbidity/mortality → monitor closely, give insulin as needed.', ar: '<strong>الغلوكوز:</strong> تحلّل الغليكوجين يُحرّر الغلوكوز فوراً (بدفع جزئي من ↑الغلوكاغون)؛ وعند نقصه يرفع الكبد <strong>استحداث الغلوكوز حتى +50%</strong> من أحماض أمينية عضلية وغليسرول. و<strong>مقاومة الإنسولين</strong> → فرط سكر مرتبط بـ↑المراضة/الوفيات → راقب عن كثب وأعطِ إنسولين عند اللزوم.' },
              { en: '<strong>Fat:</strong> ↑catecholamines drive lipolysis → fatty acids + glycerol; ketone bodies can fuel some tissues (esp. brain). <strong>Septic patients convert fatty acids to ketones poorly in the liver</strong>, which intensifies proteolysis.', ar: '<strong>الدهن:</strong> ↑الكاتيكولامينات تقود التحلّل الدهني → أحماض دهنية + غليسرول؛ والكيتونات تُغذّي بعض النسج (خاصة الدماغ). و<strong>يعاني مرضى الإنتان من ضعف تحويل الأحماض الدهنية إلى كيتونات في الكبد</strong>، فيشتدّ التحلّل البروتيني.' },
              { en: '<strong>Muscle:</strong> ↑protein catabolism → wasting; amino acids feed gluconeogenesis and acute-phase proteins. Prolonged proteolysis ↑glutamine metabolism, which can <strong>break down the gut mucosal barrier → microbial translocation</strong>, amplifying inflammation and infection risk.', ar: '<strong>العضل:</strong> ↑التقويض البروتيني → هزال؛ والأحماض الأمينية تُغذّي استحداث الغلوكوز وبروتينات الطور الحاد. والتحلّل البروتيني المطوّل ↑استقلاب الغلوتامين، وقد <strong>يُفكّك حاجز مخاطية الأمعاء → انتقال جرثومي</strong>، فيُضخّم الالتهاب وخطر الإنتان.' }
            ]}
          ]
        },
        {
          type: 'compare-grid',
          cards: [
            { variant: 'acute', title: { en: 'Neuroendocrine response', ar: 'الاستجابة العصبية الصمّاوية' },
              blocks: [{ type: 'list', style: 'fancy', items: [
                { en: '<strong>HPA axis → ACTH → cortisol</strong> (stays ↑ for 24–48 h post-op): catabolizes tissue, mobilizes muscle amino acids for healing, ↑blood glucose.', ar: '<strong>محور تحت المهاد–النخامى–الكظر → ACTH → كورتيزول</strong> (يبقى مرتفعاً 24–48 سا بعد العمل): يُقوّض النسج، يحشد أحماض العضل الأمينية للالتئام، ↑سكر الدم.' },
                { en: '<strong>Sympathetic → catecholamines</strong> (adrenal medulla): ↑heart rate, ↑BP, ↑alertness.', ar: '<strong>الودّي → كاتيكولامينات</strong> (لُبّ الكظر): ↑معدّل القلب، ↑الضغط، ↑التيقّظ.' },
                { en: '<strong>Aldosterone + ADH</strong> (from anesthesia/stress): retain salt & water (↓water excretion) → weight gain & perioperative edema; altered serum osmolarity.', ar: '<strong>ألدوستيرون + ADH</strong> (من التخدير/الكرب): احتباس ملح وماء (↓طرح الماء) → زيادة وزن ووذمة حول العملية؛ تبدّل أسمولية المصل.' }
              ]}]
            },
            { variant: 'chronic', title: { en: 'Immunologic response', ar: 'الاستجابة المناعية' },
              blocks: [{ type: 'list', style: 'fancy', items: [
                { en: 'Inflammation is essential for repair and defense: neutrophils & macrophages mobilize to the surgical site to clear debris and fight infection.', ar: 'الالتهاب أساسي للإصلاح والدفاع: العَدِلات والبلاعم تُحشد لموقع الجراحة لتنظيف الحطام ومكافحة الإنتان.' },
                { en: '<strong>IL-6 and TNF-α</strong> contribute to insulin resistance and metabolic changes.', ar: '<strong>IL‑6 وTNF‑α</strong> يُسهمان في مقاومة الإنسولين والتبدّلات الاستقلابية.' },
                { en: 'Prolonged/severe stress → temporary <strong>immunosuppression</strong> → ↑vulnerability to infection.', ar: 'الكرب المطوّل/الشديد → <strong>كبت مناعي</strong> مؤقت → ↑قابلية للإنتان.' }
              ]}]
            }
          ]
        }
      ]
    },

    /* ===================== 4) تقييم الحالة التغذوية ===================== */
    {
      id: 'assessment',
      title: { en: 'Nutritional Status Assessment', ar: 'تقييم الحالة التغذوية' },
      intro: { en: 'Source: Sabiston 22e, Ch.34 — Nutritional Status Assessment (clinical, serum markers [Table 34.3], imaging, anthropometry, scores [NUTRIC Table 34.4]).', ar: 'المصدر: Sabiston ط22، فصل 34 — تقييم الحالة التغذوية (سريري، مشعرات مصلية [جدول 34.3]، تصوير، قياسات بشرية، مشاعر [NUTRIC جدول 34.4]).' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Nutrient availability is a key determinant of recovery, so assessing nutritional status is one of the quintessential parts of surgical care. Patients sit anywhere on the spectrum — <strong>underfed to overfed — and BOTH worsen surgical morbidity and mortality</strong>. Diagnosing malnutrition properly (and documenting it) normalizes outcomes. Workup: (1) history & exam, (2) categorize the malnutrition (protein vs micronutrient vs calorie; starvation- vs disease- vs injury-related), (3) recognize that appearances mislead — even an <strong>overweight patient can be malnourished</strong> (hormonal resistance, low lean mass).`,
            ar: `توافر المغذّيات محدّد رئيسي للتعافي، فتقييم الحالة التغذوية من أجوهر رعاية الجراحة. والمرضى على طيف واسع — <strong>من ناقص التغذية إلى مُفرَط التغذية — وكلاهما يُسوّئ مراضة ووفيات الجراحة</strong>. وتشخيص سوء التغذية بدقّة (وتوثيقه) يُحسّن النتائج. الاستقصاء: (1) القصة والفحص، (2) تصنيف سوء التغذية (بروتيني مقابل مغذّيات دقيقة مقابل سعري؛ متعلّق بالجوع مقابل المرض مقابل الأذية)، (3) إدراك أن المظهر مُضلّل — حتى <strong>المريض زائد الوزن قد يكون سيّئ التغذية</strong> (مقاومة هرمونية، كتلة خالية من الشحم منخفضة).`
          }
        },
        {
          type: 'info-box', hy: '★ علامات سوء التغذية عند الأطفال (حادّ مقابل مزمن)',
          html: {
            en: `<strong>Pediatric clinical clues differ by chronicity.</strong> <em>Acute</em> childhood malnutrition shows up as <strong>pitting edema, sunken eyes, and reduced skin turgor</strong>. <em>Chronic</em> malnutrition instead manifests as <strong>kwashiorkor-type findings and impaired (stunted) growth</strong>. A practical caveat: in adults, a <strong>timeline gathered from the patient or family is often more informative</strong> than any single sign, because gradual changes are easy to miss on a one-off exam.`,
            ar: `<strong>القرائن السريرية عند الأطفال تختلف بحسب الإزمان.</strong> سوء التغذية <em>الحادّ</em> عند الطفل يظهر بـ<strong>وذمة انطباعية، عينين غائرتين، ونقص مرونة الجلد (turgor)</strong>. أما سوء التغذية <em>المزمن</em> فيتجلّى بـ<strong>علامات الكواشيوركور (kwashiorkor) وتأخّر/توقّف النمو</strong>. وملاحظة عملية: عند البالغين غالباً ما يكون <strong>الخطّ الزمني المأخوذ من المريض أو العائلة أكثر إفادة</strong> من أي علامة منفردة، لأن التبدّلات التدريجية يسهل تفويتها في فحص واحد.`
          }
        },
        {
          type: 'info-box', variant: 'warning', hy: '★★ المشعرات المصلية: ألبومين/بريألبومين',
          html: {
            en: `<strong>Serum markers (albumin, prealbumin, retinol-binding protein, transferrin) are NOT reliable nutrition indicators.</strong> In otherwise-healthy nutrient deficiency, albumin/prealbumin stay normal until <strong>severe</strong> malnutrition (BMI <12 or ~6 weeks of starvation). In inflammation, amino acids divert to inflammatory proteins → these markers fall even when intake is adequate. Albumin's <em>fractional synthesis is unchanged</em> after abdominal surgery; its drop reflects <strong>capillary leak</strong>, not nutrition. Giving albumin to correct a low level does <strong>not</strong> improve outcomes (so low albumin is not causal). <strong>BUT preoperative albumin strongly predicts surgical outcome</strong> → it is a <strong>prognostic</strong>, not nutritional, marker.`,
            ar: `<strong>المشعرات المصلية (ألبومين، بريألبومين، بروتين رابط للريتينول، ترانسفيرين) ليست مؤشّرات تغذوية موثوقة.</strong> في العوز التغذوي لدى سليمٍ عدا ذلك، يبقى الألبومين/البريألبومين طبيعياً حتى سوء التغذية <strong>الشديد</strong> (BMI <12 أو ~6 أسابيع جوع). وفي الالتهاب تتحوّل الأحماض الأمينية لبروتينات التهابية → فتنخفض هذه المشعرات حتى مع وارد كافٍ. و<em>التخليق الجزئي للألبومين لا يتغيّر</em> بعد جراحة بطنية؛ وهبوطه يعكس <strong>تسرّباً شعرياً</strong> لا تغذية. وإعطاء الألبومين لتصحيح انخفاضه <strong>لا</strong> يُحسّن النتائج (فالانخفاض غير سببي). <strong>لكن ألبومين ما قبل الجراحة يتنبّأ بقوة بالنتيجة الجراحية</strong> → فهو مشعر <strong>إنذاري</strong> لا تغذوي.`
          }
        },
        {
          type: 'table', hy: '★ ألبومين ما قبل الجراحة والنتيجة (جدول 34.3)',
          caption: { en: 'Preoperative albumin vs 30-day outcome', ar: 'ألبومين ما قبل الجراحة مقابل نتيجة 30 يوماً' },
          headers: [ { en: 'Serum albumin (g/dL)', ar: 'ألبومين المصل (غ/دل)' }, { en: '30-day mortality', ar: 'وفيات 30 يوماً' }, { en: '30-day morbidity', ar: 'مراضة 30 يوماً' } ],
          rows: [
            [ '>4.5', '≤1%', '≤10%' ],
            [ '3.5', '5%', '25%' ],
            [ '3.0', '9%', '35%' ],
            [ '2.5', '15%', '45%' ],
            [ '<2.1', '≈30%', '65%' ]
          ]
        },
        {
          type: 'info-box', hy: '★ أنصاف عمر البروتينات الحشوية (نقطة دقيقة)',
          html: {
            en: `Half-life explains why these proteins lag behind real-time nutrition: <strong>albumin t½ ≈ 3 weeks</strong> (so it is useless for short-term/acute assessment, but a low level is still a robust <strong>prognostic</strong> marker of morbidity/mortality), whereas <strong>prealbumin t½ ≈ 2 days</strong> makes it more sensitive to short-term shifts and a somewhat better index of <strong>visceral protein stores in acute states</strong> — but prealbumin is <strong>falsely elevated in renal dysfunction</strong>. <strong>Transferrin</strong> falls with iron deficiency yet is also swayed by inflammation; because it is a transport protein, an abnormally <strong>high or low transferrin can also hint at protein malnutrition or, conversely, excess protein intake</strong>. <strong>Anemia</strong> on the labs is non-specific too — it may stem from a <strong>nutritional deficiency (iron, B12, folate) or simply reflect chronic disease</strong>. Bottom line: no single biochemical marker stands alone; interpret them alongside clinical and dietary data.`,
            ar: `نصف العمر يُفسّر تأخّر هذه البروتينات عن التغذية الآنية: <strong>نصف عمر الألبومين ≈ 3 أسابيع</strong> (فهو عديم الفائدة للتقييم الحاد/قصير الأمد، لكن انخفاضه يبقى مشعراً <strong>إنذارياً</strong> متيناً للمراضة/الوفيات)، بينما <strong>نصف عمر البريألبومين ≈ يومان</strong> يجعله أحسّ للتبدّلات قصيرة الأمد ومؤشّراً أفضل نسبياً لـ<strong>مخزون البروتين الحشوي في الحالات الحادة</strong> — لكن البريألبومين <strong>يرتفع كاذباً في الخلل الكلوي</strong>. و<strong>الترانسفيرين</strong> ينخفض بعوز الحديد لكنه يتأثّر أيضاً بالالتهاب؛ ولأنه بروتين نقل، فإن ارتفاعه أو انخفاضه الشاذّ قد <strong>يُلمّح إلى سوء تغذية بروتيني أو، عكساً، إلى فرط الوارد البروتيني</strong>. و<strong>فقر الدم</strong> في المخابر غير نوعي أيضاً — فقد ينجم عن <strong>عوز تغذوي (حديد، B12، فولات) أو يعكس ببساطة مرضاً مزمناً</strong>. الخلاصة: لا مشعر كيميائي حيوي يكفي وحده؛ فسّرها مع المعطيات السريرية والغذائية.`
          }
        },
        {
          type: 'card', hy: '★ التقييم الوظيفي والتصوير',
          title: { en: 'Functional status & imaging', ar: 'الحالة الوظيفية والتصوير' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Functional:</strong> assess frailty + a preoperative physical-therapy assessment + ADLs. Weigh patient-specific risks (age, comorbidities, procedure type, expected fasting duration, preoperative chemo). A <strong>multidisciplinary team</strong> (surgeons, dietitians, nurses, PTs) tailors interventions.', ar: '<strong>وظيفياً:</strong> قيّم الوَهَن + تقييم علاج فيزيائي قبل الجراحة + نشاطات الحياة اليومية. وازن المخاطر الخاصة (العمر، الأمراض المرافقة، نوع العملية، مدّة الصيام المتوقّعة، كيمياوي قبل الجراحة). و<strong>فريق متعدّد الاختصاص</strong> (جرّاحون، اختصاصيو تغذية، تمريض، علاج فيزيائي) يُفصّل التدخّلات.' },
              { en: '<strong>DXA = gold standard</strong>: low-dose x-ray at two energies distinguishes bone vs soft tissue → body fat, lean mass, bone mineral density. Precision falls without a standardized protocol (clothing, NG tubes, prosthetics distort results).', ar: '<strong>DXA = المعيار الذهبي</strong>: أشعة منخفضة الجرعة بطاقتين تُميّز العظم عن النسيج الرخو → شحم الجسم، الكتلة الخالية من الشحم، كثافة معدن العظم. وتقلّ الدقّة بلا بروتوكول مُوحّد (الملابس وأنابيب الأنف والأطراف الصناعية تُشوّه النتائج).' },
              { en: '<strong>Ultrasound:</strong> fast, bedside, radiation-free; quantitative + qualitative muscle (e.g., A-mode at femur midpoint for rectus femoris cross-section); correlates well with DXA but operator-dependent. <strong>CT:</strong> L3 psoas estimates whole-body lean mass; Hounsfield units indicate muscle quality — but costly, irradiating → reserve for pre-existing scans.', ar: '<strong>الإيكو:</strong> سريع، عند السرير، بلا إشعاع؛ كمّي + نوعي للعضل (مثلاً A‑mode عند منتصف الفخذ لمقطع المستقيمة الفخذية)؛ يرتبط جيداً بـDXA لكنه يعتمد على المُشغِّل. <strong>CT:</strong> القَطنية L3 (العضلة القطنية) تُقدّر الكتلة الخالية من الشحم الكلّية؛ ووحدات هاونسفيلد تدلّ على جودة العضل — لكنه مكلف ومُشِعّ → احفظه للصور الموجودة سلفاً.' },
              { en: '<strong>Bioelectrical impedance analysis (BIA):</strong> an advanced modality (named alongside DXA in the source) that estimates <strong>body fat and lean mass</strong> from the body\'s resistance to a small electrical current — quick and radiation-free, though hydration status and fluid shifts affect accuracy in the critically ill.', ar: '<strong>تحليل الممانعة الكهربائية الحيوية (BIA):</strong> وسيلة متقدّمة (يذكرها المصدر إلى جانب DXA) تُقدّر <strong>شحم الجسم والكتلة الخالية من الشحم</strong> من ممانعة الجسم لتيار كهربائي صغير — سريعة وبلا إشعاع، لكن حالة الإماهة وتبدّلات السوائل تؤثّر في دقّتها لدى الحرجين.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ القياسات البشرية والوزن المثالي',
          title: { en: 'Anthropometry, weight & BMI', ar: 'القياسات البشرية والوزن وBMI' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Standardize technique (CDC/NHANES manual). <strong>Daily ICU weights</strong> track trends and bolus-driven swings; a marked <strong>early weight gain (fluid overload) predicts ↑mortality</strong>. Estimate fluid overload from current vs historical dry weight + I/O + exam.', ar: 'وحِّد الأسلوب (دليل CDC/NHANES). و<strong>الوزن اليومي في العناية</strong> يتتبّع الاتجاهات وتقلّبات الجُرَع؛ و<strong>زيادة الوزن الباكرة الملحوظة (حِمل سوائل) تتنبّأ بـ↑الوفيات</strong>. قدّر حِمل السوائل من الوزن الحالي مقابل الوزن الجاف التاريخي + الوارد/الصادر + الفحص.' },
              { en: '<strong>Ideal body weight (IBW):</strong> males = 50 kg + 2.3 kg/inch over 5 ft; females = 45.5 kg + 2.3 kg/inch over 5 ft. Caveat: the formula applies only above 5 ft and underestimates in females → <strong>fall back to the BMI method</strong> (back-calculate the ideal weight range from height using a target BMI of <strong>10–21</strong>, or <strong>21–23 for females</strong>). Use IBW (not measured weight) for patients at the size extremes.', ar: '<strong>الوزن المثالي (IBW):</strong> الذكور = 50 كغ + 2.3 كغ لكل إنش فوق 5 أقدام؛ الإناث = 45.5 كغ + 2.3 كغ لكل إنش فوق 5 أقدام. تنبيه: المعادلة تُطبَّق فقط فوق 5 أقدام وتُقلّل التقدير عند الإناث → <strong>ارجع لطريقة BMI</strong> (احسب مجال الوزن المثالي من الطول باستخدام BMI مستهدف 10–21، أو 21–23 عند الإناث). واستخدم IBW (لا الوزن المقيس) لمن هم في طرفَي الحجم.' },
              { en: '<strong>Adjusted body weight = IBW + 0.4 × (actual − IBW)</strong> — used for energy calculations in obesity/bariatrics. <strong>BMI = weight(kg) ÷ height(m)²</strong>: reasonable size estimate but cannot separate fat/muscle/bone; risk ↑ at <em>both</em> extremes. <strong>Lean body mass</strong> loss (catabolism) → ↑mortality, ↑ventilator time, ↑ICU stay.', ar: '<strong>الوزن المُعدَّل = IBW + 0.4 × (الفعلي − IBW)</strong> — يُستعمل لحسابات الطاقة في البدانة/جراحة البدانة. <strong>BMI = الوزن(كغ) ÷ الطول(م)²</strong>: تقدير معقول للحجم لكنه لا يفصل الشحم/العضل/العظم؛ والخطر ↑ عند <em>كلا</em> الطرفين. وفقد <strong>الكتلة الخالية من الشحم</strong> (تقويض) → ↑وفيات، ↑زمن منفسة، ↑إقامة عناية.' },
              { en: 'Obese patients are at real risk of deficiencies: <strong>vitamin D, folate, B12, iron</strong>; also sarcopenia/osteopenia (history of restrictive diets) → supplement, optimize eating & activity before elective surgery.', ar: 'البدينون معرّضون فعلاً للعوز: <strong>فيتامين D، فولات، B12، حديد</strong>؛ وأيضاً ساركوبينيا/تخلخل عظم (قصة حِميات تقييدية) → عوّض وحسّن الأكل والنشاط قبل الجراحة الانتقائية.' }
            ]}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ مشاعر الخطر التغذوي',
          title: { en: 'Nutritional risk scores', ar: 'مشاعر الخطر التغذوي' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Only NRS-2002 and NUTRIC factor in BOTH disease severity and nutrition.</strong> Other tools (MUST, Mini Nutritional Assessment, the perioperative nutrition screen) look only at current nutritional status.', ar: '<strong>NRS‑2002 وNUTRIC فقط يأخذان شدّة المرض والتغذية معاً.</strong> أما الأدوات الأخرى (MUST، التقييم التغذوي المصغّر، شاشة التغذية حول العملية) فتنظر فقط للحالة التغذوية الحالية.' },
              { en: '<strong>NRS (Nutritional Risk Screening):</strong> a validated screen built on <strong>weight loss, BMI, and disease severity</strong>. <strong>SGA (Subjective Global Assessment):</strong> a comprehensive clinical evaluation — weight loss, dietary intake, GI symptoms, functional capacity. <strong>Mini Nutritional Assessment:</strong> designed for older adults.', ar: '<strong>NRS (شاشة الخطر التغذوي):</strong> شاشة مُثبتة تقوم على <strong>نقص الوزن وBMI وشدّة المرض</strong>. و<strong>SGA (التقييم الشامل الذاتي):</strong> تقييم سريري شامل — نقص الوزن، الوارد الغذائي، أعراض هضمية، السعة الوظيفية. و<strong>التقييم التغذوي المصغّر:</strong> مُصمَّم لكبار السن.' },
              { en: '<strong>GLIM (Global Leadership Initiative on Malnutrition):</strong> the modern consensus framework for <em>diagnosing</em> (not just screening) malnutrition. It pairs at least one <strong>phenotypic</strong> criterion (unintentional weight loss, low BMI, or reduced muscle mass) with at least one <strong>etiologic</strong> criterion (reduced intake/absorption, or disease-related inflammation), then grades severity. A practical two-step model: screen first with a validated tool, then confirm the diagnosis with GLIM.', ar: '<strong>GLIM (مبادرة القيادة العالمية لسوء التغذية):</strong> الإطار التوافقي الحديث لـ<em>تشخيص</em> سوء التغذية (لا مجرّد الفرز). يقرن معياراً <strong>مظهرياً</strong> واحداً على الأقل (نقص وزن غير مقصود، أو BMI منخفض، أو نقص كتلة عضلية) مع معيار <strong>سببي</strong> واحد على الأقل (نقص الوارد/الامتصاص، أو التهاب مرتبط بالمرض)، ثم يُدرّج الشدّة. ونموذج عملي بخطوتين: افرز أولاً بأداة مُثبتة، ثم أكّد التشخيص بـGLIM.' },
              { en: 'Recommendation: <strong>all ICU admissions + anyone with suspected malnutrition risk get at least a general assessment</strong>; add a nutrition risk score when malnutrition is a concern.', ar: 'التوصية: <strong>كل قبولات العناية + كل من يُشتبه بخطر سوء تغذيته يخضع لتقييم عام على الأقل</strong>؛ وأضِف مشعر خطر تغذوي عند القلق من سوء التغذية.' }
            ]},
            { type: 'table',
              caption: { en: 'NUTRIC score (Table 34.4)', ar: 'مشعر NUTRIC (جدول 34.4)' },
              headers: [ { en: 'Variable', ar: 'المتغيّر' }, { en: 'Criteria → points', ar: 'المعايير ← نقاط' } ],
              rows: [
                [ { en: 'Age', ar: 'العمر' }, { en: '<50 → 0 · 50 to <70 → 1 · ≥75 → 2 (as printed in source*)', ar: '<50 ← 0 · 50 إلى <70 ← 1 · ≥75 ← 2 (كما طُبع في المصدر*)' } ],
                [ { en: 'APACHE II', ar: 'APACHE II' }, { en: '<15 → 0 · 15–<20 → 1 · 20–28 → 2 · ≥28 → 3', ar: '<15 ← 0 · 15–<20 ← 1 · 20–28 ← 2 · ≥28 ← 3' } ],
                [ { en: 'SOFA', ar: 'SOFA' }, { en: '<6 → 0 · 6–<10 → 1 · ≥10 → 2', ar: '<6 ← 0 · 6–<10 ← 1 · ≥10 ← 2' } ],
                [ { en: 'Comorbidities', ar: 'الأمراض المرافقة' }, { en: '0–1 → 0 · ≥2 → 1', ar: '0–1 ← 0 · ≥2 ← 1' } ],
                [ { en: 'Days admission→ICU', ar: 'أيام القبول←العناية' }, { en: '0–<1 → 0 · ≥1 → 1', ar: '0–<1 ← 0 · ≥1 ← 1' } ],
                [ { en: 'Total score (no IL-6)', ar: 'مجموع النقاط (بلا IL‑6)' }, { en: '0–4 = low malnutrition risk · 5–9 = high malnutrition risk (needs a nutritional plan)', ar: '0–4 = خطر سوء تغذية منخفض · 5–9 = خطر سوء تغذية عالٍ (يلزم خطة تغذية)' } ],
                [ { en: 'Interpretation', ar: 'التفسير' }, { en: '≥5 = high risk (need a nutrition plan). If IL-6 added: ≥400 adds 1 pt, then ≥6 = high risk.', ar: '≥5 = خطر عالٍ (يلزم خطة تغذية). وإن أُضيف IL‑6: ≥400 يُضيف نقطة، فيصير ≥6 = خطر عالٍ.' } ]
              ]
            },
            { type: 'info-box', variant: 'warning', html: {
              en: `<strong>*Footnote on the age band:</strong> Table 34.4 in the source is internally inconsistent — it prints the bands as "&lt;50 → 0", "50 to &lt;70 → 1", and "≥75 → 2", leaving the interval <strong>70–75 undefined</strong>. The commonly published NUTRIC scoring closes this gap by reading the middle band as <strong>50 to &lt;75 → 1</strong>; we reproduce the source literally above and flag the discrepancy. Either reading gives the same total-score interpretation.`,
              ar: `<strong>*حاشية على شريحة العمر:</strong> الجدول 34.4 في المصدر متضارب داخلياً — يطبع الشرائح «&lt;50 ← 0» و«50 إلى &lt;70 ← 1» و«≥75 ← 2»، تاركاً المجال <strong>70–75 غير مُعرَّف</strong>. والصيغة المنشورة شائعاً لمشعر NUTRIC تُغلِق هذه الفجوة بقراءة الشريحة الوسطى <strong>50 إلى &lt;75 ← 1</strong>؛ وقد أوردنا المصدر حرفياً أعلاه ونوّهنا بالتضارب. وكلا القراءتين يعطيان التفسير ذاته لمجموع النقاط.`
            }},
            { type: 'info-box', html: {
              en: `<strong>Perioperative nutrition screen (Fig. 34.2):</strong> a "yes" to ANY one → preoperative nutrition consult: BMI <18.5 (or <20 if age >65) · unplanned weight loss >10% in 6 months · albumin <3.0 · eating <50% of normal diet in the past week.`,
              ar: `<strong>شاشة التغذية حول العملية (شكل 34.2):</strong> «نعم» لأيٍّ واحد → استشارة تغذية قبل الجراحة: BMI <18.5 (أو <20 إن العمر >65) · نقص وزن غير مخطّط >10% خلال 6 أشهر · ألبومين <3.0 · أكل <50% من الحمية الطبيعية في الأسبوع الماضي.`
            }}
          ]
        }
      ]
    },

    /* ===================== 5) الحاجات التغذوية ===================== */
    {
      id: 'requirements',
      title: { en: 'Nutritional Requirements', ar: 'الحاجات التغذوية' },
      intro: { en: 'Source: Sabiston 22e, Ch.34 — Nutritional Requirements (energy expenditure, Harris–Benedict [Table 34.5], deficiency findings [Table 34.6], protein, BMI-based calories [Table 34.7]).', ar: 'المصدر: Sabiston ط22، فصل 34 — الحاجات التغذوية (صرف الطاقة، Harris–Benedict [جدول 34.5]، علامات العوز [جدول 34.6]، البروتين، السعرات حسب BMI [جدول 34.7]).' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `It is not just the <strong>quantity</strong> of calories but their <strong>composition</strong> that matters. Burn patients benefit from <strong>high-protein, high-carbohydrate, low-fat</strong> diets; critically ill adults generally benefit from high-protein diets — <strong>except renal failure</strong>, which needs <strong>low-protein, high-concentration</strong> feeds to avoid urea toxicity and fluid overload.`,
            ar: `ليست <strong>كمية</strong> السعرات وحدها بل <strong>تركيبها</strong> ما يهمّ. مرضى الحروق يستفيدون من حمية <strong>عالية البروتين عالية الكربوهيدرات منخفضة الدهن</strong>؛ والبالغون الحرجون عموماً يستفيدون من حمية عالية البروتين — <strong>عدا الفشل الكلوي</strong> الذي يحتاج تغذية <strong>منخفضة البروتين عالية التركيز</strong> لتفادي سمّية اليوريا وحِمل السوائل.`
          }
        },
        {
          type: 'card', highlight: true, hy: '★★ صرف الطاقة و Harris–Benedict',
          title: { en: 'Energy expenditure & Harris–Benedict', ar: 'صرف الطاقة و Harris–Benedict' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Indirect calorimetry = gold standard</strong> for resting energy expenditure (REE), but it varies a lot clinically (same-day error up to <strong>13%</strong>, same-week up to <strong>23%</strong>) and supplementing goals with REE measurements doesn\'t clearly improve outcomes → use strict protocols.', ar: '<strong>القياس الحروري غير المباشر = المعيار الذهبي</strong> لصرف الطاقة في الراحة (REE)، لكنه يتباين كثيراً سريرياً (خطأ اليوم نفسه حتى <strong>13%</strong>، الأسبوع نفسه حتى <strong>23%</strong>) ودعم الأهداف بقياسات REE لا يُحسّن النتائج بوضوح → استخدم بروتوكولات صارمة.' },
              { en: '<strong>Harris–Benedict BMR:</strong> males = (10 × kg) + (6.25 × cm) − (5 × age) + 5; females = (10 × kg) + (6.25 × cm) − (5 × age) − 161. Equation choice depends on body habitus: the <strong>Korth</strong> (Korth/WHO) equations are more accurate for <strong>normal-weight</strong> patients, whereas <strong>Harris–Benedict</strong> performs better for the <strong>obese</strong> — so pick the formula that matches the patient rather than applying one to everyone.', ar: '<strong>BMR بمعادلة Harris–Benedict:</strong> الذكور = (10 × كغ) + (6.25 × سم) − (5 × العمر) + 5؛ الإناث = (10 × كغ) + (6.25 × سم) − (5 × العمر) − 161. واختيار المعادلة يتبع بنية الجسم: معادلة <strong>Korth</strong> (Korth/WHO) أدقّ لـ<strong>طبيعي الوزن</strong>، بينما <strong>Harris–Benedict</strong> أفضل لـ<strong>البدين</strong> — فاختر الصيغة المناسبة للمريض بدل تطبيق واحدة على الجميع.' },
              { en: 'REE is a <em>resting</em> value; critically ill/post-surgical patients run higher → multiply by <strong>stress & activity factors</strong> (Table 34.5). <strong>Underfeeding to <70% of true REE ↑mortality; overfeeding also ↑mortality, ↑ventilator days, ↑LOS.</strong>', ar: 'الـREE قيمة <em>راحة</em>؛ والحرجون/بعد الجراحة أعلى → اضرب بـ<strong>عوامل الكرب والنشاط</strong> (جدول 34.5). <strong>التغذية الناقصة إلى أقل من 70% من REE الحقيقي ↑الوفيات؛ والإفراط أيضاً ↑الوفيات و↑أيام المنفسة و↑مدّة الإقامة.</strong>' }
            ]},
            { type: 'table',
              caption: { en: 'Harris–Benedict multipliers (Table 34.5)', ar: 'معامِلات Harris–Benedict (جدول 34.5)' },
              headers: [ { en: 'Scenario', ar: 'الحالة' }, { en: 'Multiplier', ar: 'المُعامِل' } ],
              rows: [
                [ { en: 'Resting (activity)', ar: 'راحة (نشاط)' }, '1.1' ],
                [ { en: 'Confined to bed (activity)', ar: 'مُلازم الفراش (نشاط)' }, '1.2' ],
                [ { en: 'Out of bed (activity)', ar: 'خارج الفراش (نشاط)' }, '1.3' ],
                [ { en: 'Minor operation (injury)', ar: 'عملية صغرى (أذية)' }, '1.2' ],
                [ { en: 'Skeletal trauma (injury)', ar: 'رضّ هيكلي (أذية)' }, '1.35' ],
                [ { en: 'Cancer cachexia (injury)', ar: 'دنف سرطاني (أذية)' }, '1.3–1.5' ],
                [ { en: 'Major sepsis (injury)', ar: 'إنتان كبير (أذية)' }, '1.6' ],
                [ { en: 'Severe thermal injury (injury)', ar: 'أذية حرارية شديدة (أذية)' }, '2.1' ],
                [ { en: 'Febrile (injury)', ar: 'محموم (أذية)' }, { en: '1 + 0.09 per 0.5°C >38.5', ar: '1 + 0.09 لكل 0.5°م فوق 38.5' } ]
              ]
            }
          ]
        },
        {
          type: 'card', hy: '★ أهداف الطاقة والبروتين والمغذّيات الكبرى',
          title: { en: 'Macronutrient targets', ar: 'أهداف المغذّيات الكبرى' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Typical surgical patient: ~25–30 kcal/kg/day and 1.2–2 g protein/kg/day</strong> (protein scales with the size of the procedure).', ar: '<strong>المريض الجراحي النموذجي: ~25–30 ك.حريرة/كغ/يوم و1.2–2 غ بروتين/كغ/يوم</strong> (البروتين يتدرّج مع حجم العملية).' },
              { en: '<strong>Carbohydrate</strong> = primary energy source (→ glucose) and is "protein-sparing" (prevents muscle breakdown for fuel). <strong>Protein</strong> = tissue repair, immunity, preserving lean mass; needs rise with healing demands. <strong>Fat</strong> = stored energy, cell structure, fat-soluble vitamin absorption; no specific target beyond favoring <strong>omega-3 over omega-6</strong>.', ar: '<strong>الكربوهيدرات</strong> = مصدر الطاقة الرئيسي (← غلوكوز) و«مُوفِّر للبروتين» (يمنع تفكيك العضل للوقود). و<strong>البروتين</strong> = إصلاح النسج، المناعة، حفظ الكتلة الخالية من الشحم؛ تزيد حاجته مع متطلبات الالتئام. و<strong>الدهن</strong> = طاقة مخزّنة، بنية الخلية، امتصاص الفيتامينات المنحلّة بالدهن؛ بلا هدف محدّد عدا تفضيل <strong>أوميغا‑3 على أوميغا‑6</strong>.' },
              { en: '<strong>Loss-driven protein:</strong> burns need <strong>1.5–2.5 g/kg/day</strong>; open-abdomen critically ill ≈ a 40% TBSA burn → add <strong>15–30 g protein per liter of intraperitoneal fluid lost</strong>.', ar: '<strong>بروتين حسب الفقد:</strong> الحروق تحتاج <strong>1.5–2.5 غ/كغ/يوم</strong>؛ والبطن المفتوح الحرج ≈ حرق يشمل 40% من مساحة سطح الجسم (TBSA) → أضِف <strong>15–30 غ بروتين لكل لتر سائل صفاقي مفقود</strong>.' }
            ]}
          ]
        },
        {
          type: 'table', hy: '★ السعرات القاعدية حسب BMI (جدول 34.7)',
          caption: { en: 'Baseline daily calories by BMI class (Table 34.7)', ar: 'السعرات اليومية القاعدية حسب صنف BMI (جدول 34.7)' },
          headers: [ { en: 'BMI class', ar: 'صنف BMI' }, { en: 'Baseline kcal', ar: 'السعرات القاعدية' } ],
          rows: [
            [ { en: '<18.5 underweight', ar: '<18.5 ناقص الوزن' }, { en: '30–40 kcal/kg actual body weight', ar: '30–40 ك.حريرة/كغ وزن فعلي' } ],
            [ { en: '18.5–24.9 normal', ar: '18.5–24.9 طبيعي' }, { en: '25–30 kcal/kg actual body weight', ar: '25–30 ك.حريرة/كغ وزن فعلي' } ],
            [ { en: '25.0–29.9 overweight', ar: '25.0–29.9 زائد الوزن' }, { en: '11–14 kcal/kg actual body weight', ar: '11–14 ك.حريرة/كغ وزن فعلي' } ],
            [ { en: '30.0–34.9 obesity I', ar: '30.0–34.9 بدانة I' }, { en: '11–14 kcal/kg actual body weight', ar: '11–14 ك.حريرة/كغ وزن فعلي' } ],
            [ { en: '35.0–39.9 obesity II', ar: '35.0–39.9 بدانة II' }, { en: '11–14 kcal/kg actual body weight', ar: '11–14 ك.حريرة/كغ وزن فعلي' } ],
            [ { en: '≥40.0 obesity III', ar: '≥40.0 بدانة III' }, { en: '11–14 kcal/kg actual body weight', ar: '11–14 ك.حريرة/كغ وزن فعلي' } ],
            [ { en: '>50 obesity IIIa', ar: '>50 بدانة IIIa' }, { en: '22–25 kcal/kg IDEAL body weight', ar: '22–25 ك.حريرة/كغ وزن مثالي' } ]
          ]
        },
        {
          type: 'info-box', variant: 'success', hy: '★ تغذية البدين الحرج (سعرات ناقصة، بروتين عالٍ)',
          html: {
            en: `Just under <strong>50% of adult ICU patients are obese</strong> (≈19% of pediatric). BMI >30 → <strong>1.5× more likely to be malnourished</strong>, with impaired nutrient mobilization. For obese surgical patients: <strong>high-protein, low-fat, low-carbohydrate</strong> feeds toward IBW — give <strong>65–70% of REE</strong> or <strong>11–14 kcal/kg actual weight/day</strong>, but keep protein high at <strong>2.0–2.5 g/kg IBW/day</strong> to spare lean mass. Watch for both overfeeding (hyperlipidemia, hyperglycemia from ↑gluconeogenesis) and underfeeding.`,
            ar: `أقلّ بقليل من <strong>50% من بالغي العناية بدينون</strong> (≈19% من الأطفال). وBMI >30 → <strong>أرجح بـ1.5 مرة لسوء التغذية</strong>، مع ضعف حشد المغذّيات. وللبدين الجراحي: تغذية <strong>عالية البروتين منخفضة الدهن منخفضة الكربوهيدرات</strong> نحو الوزن المثالي — أعطِ <strong>65–70% من REE</strong> أو <strong>11–14 ك.حريرة/كغ وزن فعلي/يوم</strong>، مع إبقاء البروتين عالياً عند <strong>2.0–2.5 غ/كغ وزن مثالي/يوم</strong> لتوفير الكتلة الخالية من الشحم. وراقب الإفراط (فرط شحوم، فرط سكر من ↑استحداث الغلوكوز) والنقص معاً.`
          }
        },
        {
          type: 'table', hy: '★ علامات العوز بالفحص (جدول 34.6)',
          caption: { en: 'Physical findings of nutritional deficiency (Table 34.6)', ar: 'علامات العوز التغذوي بالفحص (جدول 34.6)' },
          headers: [ { en: 'System', ar: 'الجهاز' }, { en: 'Finding', ar: 'العلامة' }, { en: 'Deficient nutrient', ar: 'المغذّي الناقص' } ],
          rows: [
            [ { en: 'General', ar: 'عام' }, { en: 'Weight loss, edema, poor growth, anemia', ar: 'نقص وزن، وذمة، نمو سيّئ، فقر دم' }, { en: 'Calories/protein, vit A, iron', ar: 'سعرات/بروتين، فيتامين A، حديد' } ],
            [ { en: 'Skin', ar: 'جلد' }, { en: 'Poor healing, xerosis, hair loss, easy bleeding/petechiae, red swollen lesions', ar: 'التئام سيّئ، جفاف، تساقط شعر، نزف/فرفريات، آفات حمراء متورّمة' }, { en: 'Vit A, niacin, zinc, vit C, vit K', ar: 'فيتامين A، نياسين، زنك، فيتامين C، فيتامين K' } ],
            [ { en: 'Nails', ar: 'أظافر' }, { en: 'Koilonychia, ridging, splinter hemorrhages', ar: 'تقعّر، تخطّط، نزوف شظوية' }, { en: 'Vit A & C, iron', ar: 'فيتامين A وC، حديد' } ],
            [ { en: 'Hair', ar: 'شعر' }, { en: 'Dyspigmentation, corkscrew hair', ar: 'اضطراب التصبّغ، شعر حلزوني' }, { en: 'Copper', ar: 'نحاس' } ],
            [ { en: 'Face', ar: 'وجه' }, { en: 'Facial paresthesias', ar: 'مذل وجهي' }, { en: 'Calcium', ar: 'كالسيوم' } ],
            [ { en: 'Eyes', ar: 'عينان' }, { en: 'Conjunctival xerosis, keratomalacia, angular palpebritis', ar: 'جفاف ملتحمة، تليّن قرنية، التهاب جفن زاوي' }, { en: 'Vit A, niacin/riboflavin, pyridoxine', ar: 'فيتامين A، نياسين/ريبوفلافين، بيريدوكسين' } ],
            [ { en: 'Lips/Tongue', ar: 'شفتان/لسان' }, { en: 'Cheilosis, angular stomatitis; atrophic papillae, glossitis', ar: 'التهاب شفة، التهاب فم زاوي؛ ضمور حُليمات، التهاب لسان' }, { en: 'Niacin, riboflavin, iron, vit B12', ar: 'نياسين، ريبوفلافين، حديد، فيتامين B12' } ],
            [ { en: 'Teeth/Gums', ar: 'أسنان/لثة' }, { en: 'Caries; bleeding/spongy/receding gums', ar: 'نخر؛ لثة نازفة/إسفنجية/متراجعة' }, { en: 'Vitamin C', ar: 'فيتامين C' } ],
            [ { en: 'Neck', ar: 'عنق' }, { en: 'Enlarged thyroid', ar: 'تضخّم درقية' }, { en: 'Iodine', ar: 'يود' } ],
            [ { en: 'Thorax', ar: 'صدر' }, { en: 'Decreased muscle mass & strength, dyspnea', ar: 'نقص كتلة وقوة العضل، زلّة' }, { en: 'Protein/calories', ar: 'بروتين/سعرات' } ],
            [ { en: 'Cardiac', ar: 'قلب' }, { en: 'Heart failure', ar: 'قصور قلب' }, { en: 'Thiamine', ar: 'ثيامين' } ],
            [ { en: 'Gastrointestinal', ar: 'هضمي' }, { en: 'Poor wound healing, hepatomegaly', ar: 'التئام جرح سيّئ، ضخامة كبد' }, { en: 'Protein', ar: 'بروتين' } ],
            [ { en: 'Musculoskeletal', ar: 'عضلي هيكلي' }, { en: 'Osteomalacia, open fontanelle, epiphyseal enlargement, swollen joints', ar: 'تلين عظام، يافوخ مفتوح، تضخّم مشاشي، مفاصل متورّمة' }, { en: 'Vit D, vit C, thiamine', ar: 'فيتامين D، فيتامين C، ثيامين' } ],
            [ { en: 'Nervous system', ar: 'جهاز عصبي' }, { en: 'Confusion, weakness, paresthesias, depressed reflexes, sensory loss, tetany', ar: 'تخليط، ضعف، مذل، منعكسات خامدة، فقد حسّي، تكزّز' }, { en: 'Thiamine, B6, niacin, B12, Ca/Mg', ar: 'ثيامين، B6، نياسين، B12، كالسيوم/مغنيزيوم' } ]
          ]
        }
      ]
    },

    /* ===================== 6) التهيئة قبل الجراحة و ERAS ===================== */
    {
      id: 'preop',
      title: { en: 'Preoperative Optimization & ERAS', ar: 'التهيئة قبل الجراحة و ERAS' },
      intro: { en: 'Source: Sabiston 22e, Ch.34 — Preoperative Nutrition Optimization, immunonutrition, ERAS, fasting guidelines.', ar: 'المصدر: Sabiston ط22، فصل 34 — تهيئة التغذية قبل الجراحة، التغذية المناعية، ERAS، إرشادات الصيام.' },
      blocks: [
        {
          type: 'info-box', variant: 'danger', hy: '★★ سوء التغذية يضاعف الخطر',
          html: {
            en: `<strong>Malnourished patients are 3× more likely to have complications and 5× more likely to die.</strong> Preoperative energy/protein supplements (or oral nutritional supplements) improve muscle mass, immunity, and overall status, and reduce postoperative complications in GI surgery. <strong>Weight loss >5% in 1 month or >10% in 6 months = nutritional risk</strong> (↑morbidity/mortality) and a red flag for underlying disease (diabetes, GI disorder, metabolic disease, cancer).`,
            ar: `<strong>سيّئو التغذية أرجح للاختلاطات بـ3 مرات وللوفاة بـ5 مرات.</strong> ومكمّلات الطاقة/البروتين قبل الجراحة (أو المكمّلات الفموية) تُحسّن الكتلة العضلية والمناعة والحالة العامة، وتُقلّل اختلاطات ما بعد جراحة الهضم. و<strong>نقص الوزن >5% خلال شهر أو >10% خلال 6 أشهر = خطر تغذوي</strong> (↑مراضة/وفيات) وعلامة تحذير لمرض كامن (سكري، اضطراب هضمي، مرض استقلابي، سرطان).`
          }
        },
        {
          type: 'card', hy: '★ ركائز التهيئة قبل الجراحة',
          title: { en: 'Pillars of preoperative optimization', ar: 'ركائز التهيئة قبل الجراحة' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Carbohydrate loading</strong> before surgery → ↓insulin resistance, better glucose control, ↑muscle glycogen → improved outcomes and shorter stay (Cochrane 2014).', ar: '<strong>التحميل الكربوهيدراتي</strong> قبل الجراحة → ↓مقاومة الإنسولين، ضبط سكر أفضل، ↑غليكوجين العضل → نتائج أفضل وإقامة أقصر (Cochrane 2014).' },
              { en: '<strong>Micronutrient optimization:</strong> ensure vitamin D, vitamin C, and zinc for wound healing & immunity — assess and correct deficiencies first.', ar: '<strong>تحسين المغذّيات الدقيقة:</strong> تأمين فيتامين D وC والزنك للالتئام والمناعة — قيّم وصحّح العوز أولاً.' },
              { en: '<strong>Healthy BMI / preoperative weight loss in obese</strong> improves outcomes; ensure <strong>adequate hydration</strong> with appropriate fasting.', ar: '<strong>BMI صحّي / نقص وزن قبل الجراحة لدى البدين</strong> يُحسّن النتائج؛ وأمِّن <strong>إماهة كافية</strong> مع صيام مناسب.' },
              { en: 'For chronically ill/underweight patients: <strong>omega-3 fatty acids and arginine</strong> each independently reduce hospital stay and infection rates after surgery.', ar: 'للمزمنين/ناقصي الوزن: <strong>أوميغا‑3 والأرجينين</strong> كلٌّ مستقلاً يُقلّل الإقامة ومعدّلات الإنتان بعد الجراحة.' }
            ]}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ التغذية المناعية (الآلية)',
          title: { en: 'Immunonutrition mechanisms', ar: 'آليات التغذية المناعية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Omega-3</strong> competes with proinflammatory omega-6: it diverts arachidonic acid away from <strong>PGE2/LTB4</strong> toward the less-inflammatory <strong>PGE3/LTB5</strong>, and blocks neutrophil migration → ↓local inflammation.', ar: '<strong>أوميغا‑3</strong> يُنافس أوميغا‑6 المُحرِّض للالتهاب: يُحوّل حمض الأراكيدونيك بعيداً عن <strong>PGE2/LTB4</strong> نحو <strong>PGE3/LTB5</strong> الأقلّ التهاباً، ويحصر هجرة العَدِلات → ↓الالتهاب الموضعي.' },
              { en: '<strong>Arginine:</strong> stress ↓synthesis and ↓uptake → deficiency; supplementing restores levels → ↑T-cell function and ↑collagen synthesis.', ar: '<strong>الأرجينين:</strong> الكرب ↓تخليقه و↓التقاطه → عوز؛ والتعويض يُعيد المستويات → ↑وظيفة الخلايا T و↑تخليق الكولاجين.' },
              { en: 'Best results when omega-3:omega-6 is given <strong>1:1</strong> ("immune-neutral"), though meta-analyses show <strong>no single formulation/ratio is consistently superior</strong>. If oral isn\'t feasible, parenteral supplementation is an option.', ar: 'أفضل النتائج عند إعطاء أوميغا‑3:أوميغا‑6 بنسبة <strong>1:1</strong> («محايدة مناعياً»)، رغم أن التحاليل البعدية تُظهر <strong>عدم تفوّق تركيبة/نسبة واحدة باستمرار</strong>. وإن تعذّر الفموي، فالتعويض الوريدي خيار.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ ERAS والصيام قبل الجراحة',
          title: { en: 'ERAS & preoperative fasting', ar: 'ERAS والصيام قبل الجراحة' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>ERAS</strong> (Enhanced Recovery After Surgery): proper nutrition up to the day before; <strong>carbohydrate loading with clear liquids up to 2 h pre-op</strong>; postop → minimize opioids (they slow gut), control pain, and start a regular diet <strong>as soon as the patient can swallow</strong> (don\'t wait for proven bowel function) → shorter stay, better outcomes.', ar: '<strong>ERAS</strong> (التعافي المعزّز بعد الجراحة): تغذية سليمة حتى اليوم السابق؛ <strong>تحميل كربوهيدراتي بسوائل صافية حتى ساعتين قبل العمل</strong>؛ وبعد العمل → قلّل الأفيونيات (تُبطّئ الأمعاء)، اضبط الألم، وابدأ حمية عادية <strong>حالما يستطيع المريض البلع</strong> (لا تنتظر عودة وظيفة الأمعاء المؤكّدة) → إقامة أقصر ونتائج أفضل.' },
              { en: '<strong>Fasting:</strong> solids ≥6–8 h, clear liquids 2 h before elective surgery/anesthesia (↓aspiration risk). Chewing gum does NOT require delaying elective surgery — just remove the gum before anesthesia.', ar: '<strong>الصيام:</strong> صلب ≥6–8 سا، سوائل صافية ساعتين قبل الجراحة الانتقائية/التخدير (↓خطر الاستنشاق). ومضغ العلكة لا يستلزم تأجيل الجراحة الانتقائية — فقط أزِل العلكة قبل التخدير.' },
              { en: '<strong>Individualized plans:</strong> built by surgeon + anesthesiologist + dietitian to correct deficiencies, boost immunity, and speed recovery.', ar: '<strong>خطط مُفرّدة:</strong> يضعها الجرّاح + طبيب التخدير + اختصاصي التغذية لتصحيح العوز وتعزيز المناعة وتسريع التعافي.' },
              { en: '<strong>Guideline backing:</strong> the perioperative nutrition screen and the push for routine preoperative screening/therapy are underpinned by the <strong>ASER/POQI</strong> (American Society for Enhanced Recovery & Perioperative Quality Initiative) Joint Consensus Statement on perioperative nutrition (Wischmeyer et al., <em>Anesth Analg</em> 2018), which complements the ERAS Society recommendations.', ar: '<strong>السند الإرشادي:</strong> شاشة التغذية حول العملية والدفع نحو الفرز/العلاج التغذوي الروتيني قبل الجراحة يستندان إلى <strong>بيان التوافق المشترك ASER/POQI</strong> (الجمعية الأمريكية للتعافي المعزّز ومبادرة جودة ما حول العملية) حول التغذية حول العملية (Wischmeyer وزملاؤه، <em>Anesth Analg</em> 2018)، وهو يُكمّل توصيات جمعية ERAS.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 7) التغذية المعوية ===================== */
    {
      id: 'enteral',
      title: { en: 'Enteral Nutrition', ar: 'التغذية المعوية' },
      intro: { en: 'Source: Sabiston 22e, Ch.34 — Perioperative Nutrition (enteral vs parenteral), routes [Table 34.8], formulas, fiber, delivery, complications.', ar: 'المصدر: Sabiston ط22، فصل 34 — التغذية حول العملية (معوية مقابل وريدية)، الطرق [جدول 34.8]، التركيبات، الألياف، الإيصال، الاختلاطات.' },
      blocks: [
        {
          type: 'card', highlight: true, hy: '★★ «إذا تعمل الأمعاء فاستخدمها» (ASPEN)',
          title: { en: 'Enteral is preferred (ASPEN)', ar: 'المعوية مُفضَّلة (ASPEN)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>ASPEN: enteral nutrition (EN) is preferred over parenteral.</strong> Mortality is similar between early EN and early parenteral, but EN gives <strong>fewer infections (incl. catheter-related bloodstream infections) and shorter hospital stay</strong>, and is cheaper.', ar: '<strong>ASPEN: التغذية المعوية (EN) مُفضَّلة على الوريدية.</strong> الوفيات متماثلة بين المعوية الباكرة والوريدية الباكرة، لكن المعوية تُعطي <strong>إنتانات أقل (منها إنتان الدم المرتبط بالقثطرة) وإقامة أقصر</strong>، وهي أرخص.' },
              { en: 'EN maintains GI integrity, supports the mucosal lining, <strong>reduces bacterial translocation</strong>, and preserves gut motility.', ar: 'المعوية تحفظ سلامة السبيل الهضمي، تدعم البطانة المخاطية، <strong>تُقلّل الانتقال الجرثومي</strong>، وتحفظ حركية الأمعاء.' },
              { en: '<strong>The 60% rule:</strong> can\'t meet ≥60% of caloric goal <em>by mouth</em> → start <strong>tube feeding</strong>; can\'t meet ≥60% <em>enterally</em> → start <strong>TPN</strong>.', ar: '<strong>قاعدة 60%:</strong> العجز عن تأمين ≥60% من هدف السعرات <em>فموياً</em> → ابدأ <strong>التغذية بالأنبوب</strong>؛ والعجز عن ≥60% <em>معوياً</em> → ابدأ <strong>TPN</strong>.' },
              { en: '<strong>Downside:</strong> GI intolerance (diarrhea, bloating, vomiting) can limit delivered volume → adjust the regimen.', ar: '<strong>العيب:</strong> عدم التحمّل الهضمي (إسهال، نفخة، إقياء) قد يُقيّد الحجم المُوصَل → عدّل النظام.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ طرق الإيصال والبدء',
          title: { en: 'Routes & initiation', ar: 'الطرق والبدء' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Routes: <strong>nasogastric, nasoenteric, orogastric</strong> (intubated), or surgical <strong>gastrostomy/jejunostomy</strong>. Confirm placement: x-ray after NG/NE; direct visualization for surgical tubes (contrast study if any doubt).', ar: 'الطرق: <strong>أنفي معدي، أنفي معوي، فموي معدي</strong> (المُنبَّب)، أو جراحياً <strong>فغر معدة/فغر صائم</strong>. أكّد الموضع: أشعة بعد الأنفي المعدي/المعوي؛ ورؤية مباشرة للأنابيب الجراحية (دراسة ظليلة عند أي شك).' },
              { en: 'Start <strong>slow (10–20 cc/h)</strong>, advance to goal as tolerated; keep <strong>head of bed up 30–45°</strong>; flush with water regularly, secure the tube, inspect the site.', ar: 'ابدأ <strong>بطيئاً (10–20 سم³/سا)</strong>، وتدرّج للهدف حسب التحمّل؛ أبقِ <strong>رأس السرير مرفوعاً 30–45°</strong>؛ اشطف بالماء بانتظام، ثبّت الأنبوب، افحص الموضع.' },
              { en: '<strong>Patterns:</strong> <em>bolus</em> = larger volumes over short periods, most physiologic, <strong>gastric only</strong> (need adequate gastric emptying; great for outpatients). <em>Intermittent</em> = over 20–30 min, gastric or enteral. <em>Continuous</em> = mostly inpatient, best tolerated. With bolus feeding, favor a <strong>higher-calorie-density formula</strong> to avoid fluid overload, and give free-water needs <em>between</em> boluses as water, half-normal, or normal saline depending on the patient\'s sodium.', ar: '<strong>الأنماط:</strong> <em>الجُرعي (bolus)</em> = أحجام أكبر بفترات قصيرة، الأكثر فيزيولوجية، <strong>معدي فقط</strong> (يلزم إفراغ معدي كافٍ؛ ممتاز للإسعافي). <em>المتقطّع</em> = خلال 20–30 د، معدي أو معوي. <em>المستمر</em> = غالباً داخلي، الأفضل تحمّلاً. ومع الجُرعي فضّل <strong>تركيبة أعلى كثافة سعرية</strong> لتفادي حِمل السوائل، وأعطِ حاجة الماء الحرّ <em>بين</em> الجُرَع كماء أو سالين نصف عياري أو عياري حسب صوديوم المريض.' }
            ]},
            { type: 'table',
              caption: { en: 'Routes for tube feeding (Table 34.8)', ar: 'طرق التغذية بالأنبوب (جدول 34.8)' },
              headers: [ { en: 'Route', ar: 'الطريق' }, { en: 'Suitability / advantage', ar: 'الملاءمة/الميزة' }, { en: 'Insertion & confirmation', ar: 'الإدخال والتأكيد' }, { en: 'Disadvantages', ar: 'المساوئ' } ],
              rows: [
                [ { en: 'Nasogastric', ar: 'أنفي معدي' }, { en: 'Short term, functional gut; easy to insert/replace, monitor gastric pH & residuals, allows bolus', ar: 'قصير الأمد، أمعاء وظيفية؛ سهل الإدخال/الاستبدال، مراقبة pH وثُمالة معدية، يسمح بالجُرعي' }, { en: 'Blind at bedside or fluoroscopy-guided; confirm by x-ray', ar: 'أعمى عند السرير أو بالتنظير الفلوري؛ يؤكَّد بالأشعة' }, { en: 'Misplacement, sinusitis, epistaxis, nasal necrosis, esophageal stricture, erosive esophagitis', ar: 'سوء موضع، التهاب جيوب، رُعاف، نخر أنف، تضيّق مريء، التهاب مريء تآكلي' } ],
                [ { en: 'Nasoduodenal / nasojejunal', ar: 'أنفي اثناعشري / أنفي صائمي' }, { en: 'Short term, poor gastric emptying/reflux/aspiration risk; ↓aspiration, some decompress stomach while feeding jejunum; begin only when volume-resuscitated & stable', ar: 'قصير الأمد، إفراغ معدي سيّئ/قلس/خطر استنشاق؛ ↓استنشاق، بعضها يُفرّغ المعدة مع التغذية في الصائم؛ ابدأ فقط بعد إنعاش الحجم والاستقرار' }, { en: 'Blind at bedside, fluoroscopy- or endoscopy-guided', ar: 'أعمى عند السرير، أو بالتنظير الفلوري/التنظير الداخلي' }, { en: 'Clogs/displaces easily, reflux into stomach, continuous infusion required, can\'t check residuals (unless special port)', ar: 'انسداد/انزياح بسهولة، قلس للمعدة، يلزم تسريب مستمر، تعذّر فحص الثُّمالة (إلا بمنفذ خاص)' } ],
                [ { en: 'Gastrostomy', ar: 'فغر معدة' }, { en: 'Long term, good gastric emptying; bolus feeding, large bore less likely to block; avoid if significant reflux/aspiration', ar: 'طويل الأمد، إفراغ معدي جيّد؛ تغذية جُرعية، عيار واسع أقل انسداداً؛ تجنّبه عند قلس/استنشاق مهم' }, { en: 'Surgical, percutaneous, endoscopic, or radiologic', ar: 'جراحي، عبر الجلد، تنظيري، أو شعاعي' }, { en: 'Bleeding, perforation, aspiration, dislodgment with peritoneal contamination, site infection, granulation', ar: 'نزف، انثقاب، استنشاق، خلع مع تلوّث صفاقي، إنتان موضع، تحبّب' } ],
                [ { en: 'Jejunostomy', ar: 'فغر صائم' }, { en: 'Long term, functional gut but poor gastric emptying/gastroparesis; theoretical ↓aspiration', ar: 'طويل الأمد، أمعاء وظيفية لكن إفراغ معدي سيّئ/خزل معدة؛ ↓استنشاق نظرياً' }, { en: 'Surgical, percutaneous, endoscopic, or radiologic', ar: 'جراحي، عبر الجلد، تنظيري، أو شعاعي' }, { en: 'Bleeding, infection, perforation, migration, leak into peritoneum, occlusion, pneumatosis, intestinal ischemia/infarction, obstruction; hard to replace; continuous infusion', ar: 'نزف، إنتان، انثقاب، هجرة، تسرّب للصفاق، انسداد، نُفاخ، إقفار/احتشاء معوي، انسداد؛ صعب الاستبدال؛ تسريب مستمر' } ]
              ]
            }
          ]
        },
        {
          type: 'card', hy: '★ التركيبات، الألياف، التغذية الكادّة (trophic)',
          title: { en: 'Formulas, fiber & trophic feeds', ar: 'التركيبات والألياف والتغذية الكادّة (trophic)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Most patients do well on <strong>standard formulas</strong> (cheap, widely usable); many <strong>specialized formulas lack trials proving superiority</strong>. Modified formulas exist for allergies (gluten, eggs, lactose, whey, casein, soy).', ar: 'معظم المرضى يستجيبون لـ<strong>التركيبات القياسية</strong> (رخيصة، واسعة الاستعمال)؛ وكثير من <strong>التركيبات المتخصّصة تفتقر لتجارب تُثبت تفوّقها</strong>. وتوجد تركيبات معدّلة للأرجيات (غلوتين، بيض، لاكتوز، مصل لبن، كازيين، صويا).' },
              { en: '<strong>Caloric concentration</strong> can be raised in fluid-restricted states (renal failure, CHF, liver failure, SIADH) — note higher concentration doesn\'t change volume proportionally.', ar: '<strong>التركيز السعري</strong> يُرفع في حالات تقييد السوائل (فشل كلوي، قصور قلب، فشل كبد، SIADH) — ولاحظ أن زيادة التركيز لا تُغيّر الحجم بالتناسب.' },
              { en: '<strong>Fiber (target 25–30 g/day):</strong> <em>soluble</em> ferments → short-chain fatty acids (butyrate, propionate, acetate) that fuel colonocytes and may slow digestion in diarrhea (10 g/day for unexplained diarrhea); <em>insoluble</em> ↑peristalsis & fecal bulk. Prebiotics (colon-fermented fibers) improve microbiota.', ar: '<strong>الألياف (الهدف 25–30 غ/يوم):</strong> <em>الذائبة</em> تتخمّر → أحماض دهنية قصيرة السلسلة (بوتيرات، بروبيونات، أسيتات) تُغذّي خلايا القولون وقد تُبطّئ الهضم في الإسهال (10 غ/يوم للإسهال غير المُفسَّر)؛ و<em>غير الذائبة</em> ↑التمعّج والكتلة البرازية. والبريبايوتك (ألياف تتخمّر في القولون) تُحسّن الجراثيم المعوية.' },
              { en: '<strong>Trophic feeds</strong> (low-rate) support the gut when full feeding isn\'t tolerated — but multicenter trials show <strong>no difference vs full feeding</strong> in mortality, infection, or ventilator days.', ar: '<strong>التغذية الكادّة/المُغذِّية الداعمة (trophic feeding)</strong> (بمعدّل منخفض) تدعم الأمعاء عند عدم تحمّل التغذية الكاملة — لكن تجارب متعدّدة المراكز تُظهر <strong>عدم اختلاف عن التغذية الكاملة</strong> في الوفيات أو الإنتان أو أيام المنفسة.' }
            ]}
          ]
        },
        {
          type: 'compare-grid',
          cards: [
            { variant: 'malignant', title: { en: 'Contraindications to EN', ar: 'مضادات استطباب المعوية' },
              blocks: [{ type: 'paragraph', html: { en: 'Bowel discontinuity (damage-control surgery), bowel obstruction, severe GI bleeding, GI perforation, intractable vomiting/diarrhea, severe hemodynamic instability, bowel ischemia, severe acute pancreatitis causing shock, short bowel syndrome, intestinal malabsorption, feeding intolerance.', ar: 'انقطاع استمرارية الأمعاء (جراحة تحكّم بالأذية)، انسداد أمعاء، نزف هضمي شديد، انثقاب هضمي، إقياء/إسهال معند، عدم استقرار دموي شديد، إقفار أمعاء، التهاب بنكرياس حاد شديد مُسبّب للصدمة، متلازمة الأمعاء القصيرة، سوء امتصاص معوي، عدم تحمّل التغذية.' } }] },
            { variant: 'acute', title: { en: 'Complications of EN', ar: 'اختلاطات المعوية' },
              blocks: [{ type: 'paragraph', html: { en: 'Aspiration pneumonia (elevate HOB; verify tube position), tube displacement/malposition, GI disturbances (diarrhea, constipation, cramps, bloating — adjust formula/fiber/rate), tube occlusion (flush before/after feeds & meds), refeeding syndrome (advance gradually, monitor electrolytes).', ar: 'ذات رئة استنشاقية (ارفع رأس السرير؛ تحقّق من موضع الأنبوب)، انزياح/سوء موضع الأنبوب، اضطرابات هضمية (إسهال، إمساك، مغص، نفخة — عدّل التركيبة/الألياف/المعدّل)، انسداد الأنبوب (اشطف قبل/بعد التغذية والأدوية)، متلازمة إعادة التغذية (تدرّج وراقب الشوارد).' } }] }
          ]
        }
      ]
    },

    /* ===================== 8) التغذية الوريدية ===================== */
    {
      id: 'parenteral',
      title: { en: 'Parenteral Nutrition (TPN)', ar: 'التغذية الوريدية (TPN)' },
      intro: { en: 'Source: Sabiston 22e, Ch.34 — Parenteral nutrition indications & complications; GI anastomoses; timing of repletion.', ar: 'المصدر: Sabiston ط22، فصل 34 — استطبابات واختلاطات التغذية الوريدية؛ المفاغرات الهضمية؛ توقيت التعويض.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Use TPN when the patient can't meet needs orally <strong>and</strong> enteral feeding is not feasible or contraindicated — i.e., can't tolerate ≥60% of caloric goal enterally. It provides complete support: <strong>severe malabsorption, bowel obstruction, impaired GI function, short bowel syndrome (SBS), intestinal failure, intractable vomiting, and high-output GI fistula (>400 mL/24 h)</strong>. Decisions are case-by-case with a multidisciplinary team; use it judiciously with ongoing monitoring.`,
            ar: `استخدم TPN حين يعجز المريض عن تلبية حاجاته فموياً <strong>و</strong>التغذية المعوية غير ممكنة أو ممنوعة — أي عدم تحمّل ≥60% من هدف السعرات معوياً. وتُقدّم دعماً كاملاً: <strong>سوء امتصاص شديد، انسداد أمعاء، خلل وظيفة هضمية، متلازمة الأمعاء القصيرة (SBS)، فشل معوي، إقياء معند، وناسور هضمي غزير النتاج (>400 مل/24 سا)</strong>. والقرارات فردية بفريق متعدّد الاختصاص؛ استعملها بحكمة مع مراقبة مستمرّة.`
          }
        },
        {
          type: 'table', hy: '★★ اختلاطات TPN',
          caption: { en: 'TPN complications', ar: 'اختلاطات التغذية الوريدية' },
          headers: [ { en: 'Category', ar: 'الفئة' }, { en: 'Examples & notes', ar: 'أمثلة وملاحظات' } ],
          rows: [
            [ { en: 'Catheter-related', ar: 'متعلّقة بالقثطرة' }, { en: 'Delivered into the central venous system → all central-line risks: <strong>catheter-related bloodstream infection (strict asepsis!)</strong> and catheter-related thrombosis (periodic assessment ± anticoagulation)', ar: 'تُعطى في الجهاز الوريدي المركزي → كل مخاطر الخط المركزي: <strong>إنتان دم مرتبط بالقثطرة (تعقيم صارم!)</strong> وخثار مرتبط بالقثطرة (تقييم دوري ± مضادّ تخثّر)' } ],
            [ { en: 'Metabolic', ar: 'استقلابية' }, { en: 'Hyperglycemia (tight glycemic control with insulin), hypertriglyceridemia, electrolyte imbalances → monitor & adjust components', ar: 'فرط سكر (ضبط محكم بالإنسولين)، فرط شحوم ثلاثية، اضطراب شوارد → راقب وعدّل المكوّنات' } ],
            [ { en: 'Hepatobiliary', ar: 'كبدية صفراوية' }, { en: '<strong>Parenteral nutrition–associated liver disease (PNALD)</strong>, esp. long-term → optimize lipid composition and give EN when feasible', ar: '<strong>داء الكبد المرتبط بالتغذية الوريدية (PNALD)</strong>، خاصة طويلة الأمد → حسّن تركيب الدهن وأعطِ معوية متى أمكن' } ],
            [ { en: 'Fluid', ar: 'سوائل' }, { en: 'Fluid & electrolyte imbalances', ar: 'اضطراب سوائل وشوارد' } ]
          ]
        },
        {
          type: 'info-box', variant: 'danger', hy: '★ أخطر مضاعفة حادة',
          html: {
            en: `The most dangerous acute complication is the <strong>catheter line–associated bloodstream infection</strong> — strict aseptic technique on insertion and line care is essential.`,
            ar: `أخطر مضاعفة حادة هي <strong>إنتان الدم المرتبط بالخط الوريدي المركزي</strong> — والتقنية العقيمة الصارمة عند الإدخال والعناية بالخط ضرورية.`
          }
        },
        {
          type: 'card', hy: '★ المفاغرات الهضمية وتوقيت التعويض',
          title: { en: 'GI anastomoses & timing of repletion', ar: 'المفاغرات الهضمية وتوقيت التعويض' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Old practice kept patients NPO for days after bowel anastomosis; new evidence shows <strong>EN actually helps anastomotic healing</strong>. ASPEN: start <strong>early EN even if bowel function isn\'t fully restored</strong> — feeding can improve postop GI dysfunction and reduce ileus.', ar: 'الممارسة القديمة أبقت المريض صائماً أياماً بعد مفاغرة الأمعاء؛ والدليل الجديد يُظهر أن <strong>المعوية تُساعد فعلاً التئام المفاغرة</strong>. وASPEN: ابدأ <strong>المعوية باكراً حتى لو لم تعُد وظيفة الأمعاء كاملة</strong> — فالتغذية تُحسّن الخلل الهضمي بعد العمل وتُقلّل العِلّوص.' },
              { en: 'If oral truly isn\'t possible and an NG tube risks perforation → <strong>parenteral nutrition after 5–7 days</strong> for low-risk patients, earlier for high-risk if ≥7 days will be needed. Greatest benefit when parenteral started <strong>7 days before surgery</strong> → preoperative planning matters.', ar: 'إن تعذّر الفموي حقاً وكان أنبوب الأنف يُخاطر بالانثقاب → <strong>تغذية وريدية بعد 5–7 أيام</strong> لمنخفضي الخطر، وأبكر لعاليهم إن لزِمت ≥7 أيام. وأكبر فائدة عند بدء الوريدية <strong>7 أيام قبل الجراحة</strong> → التخطيط قبل الجراحة مهمّ.' },
              { en: '<strong>Early postoperative feeding</strong> (within 24 h if no contraindication) reduces mortality vs IV fluids alone and eases nausea/vomiting. A <strong>clear-liquid diet has no proven advantage over solid food</strong> — start regular diet when no contraindication exists; immediate appropriate-consistency feeding helped after colorectal anastomosis and esophagectomy.', ar: '<strong>التغذية الباكرة بعد العمل</strong> (خلال 24 سا إن لا مانع) تُقلّل الوفيات مقابل السوائل الوريدية وحدها وتُخفّف الغثيان/الإقياء. و<strong>الحمية الصافية لا ميزة مُثبتة لها على الطعام الصلب</strong> — ابدأ الحمية العادية عند انتفاء المانع؛ والتغذية الفورية بقوام مناسب أفادت بعد مفاغرة قولونية مستقيمية واستئصال مريء.' },
              { en: 'Continue enteral/parenteral until the patient meets ≥60% of needs orally. <strong>Don\'t stop nutrition at discharge</strong> — malnourished patients are <strong>2× more likely to be readmitted</strong> → instructions, prescriptions, close follow-up.', ar: 'استمرّ بالمعوية/الوريدية حتى يُلبّي المريض ≥60% فموياً. و<strong>لا توقف التغذية عند الخروج</strong> — سيّئو التغذية أرجح للقبول مجدّداً بـ<strong>الضعف</strong> → تعليمات ووصفات ومتابعة لصيقة.' },
              { en: 'Feeding interruptions waste <strong>12–20% of feeding time</strong> (mostly preventable); up to <strong>65% of missed time is preventable</strong> → use <strong>nurse-directed feeding with 24-hour targets</strong> instead of hourly rates.', ar: 'انقطاعات التغذية تُهدر <strong>12–20% من زمن التغذية</strong> (غالبه قابل للمنع)؛ وحتى <strong>65% من الزمن الضائع قابل للمنع</strong> → استخدم <strong>تغذية يُديرها التمريض بأهداف 24 ساعة</strong> بدل المعدّلات الساعية.' }
            ]}
          ]
        },
        {
          type: 'info-box', hy: '★ فيتامينات ما بعد الجراحة',
          html: {
            en: `Postop vitamin roles: <strong>A</strong> (wound healing), <strong>C</strong> (collagen synthesis), <strong>E</strong> (antioxidant, tissue repair), <strong>A/C/D</strong> (immune function), <strong>K</strong> (clotting), and <strong>B vitamins</strong> (metabolism, energy, cell function). Body water ≈ 60% of weight, split into intracellular and extracellular (interstitial + plasma) compartments carrying electrolyte/non-electrolyte solutes.`,
            ar: `أدوار الفيتامينات بعد العمل: <strong>A</strong> (التئام الجرح)، <strong>C</strong> (تخليق الكولاجين)، <strong>E</strong> (مضاد أكسدة، إصلاح نسج)، <strong>A/C/D</strong> (المناعة)، <strong>K</strong> (التخثّر)، و<strong>فيتامينات B</strong> (الاستقلاب، الطاقة، وظيفة الخلية). وماء الجسم ≈ 60% من الوزن، موزّع داخل خلوي وخارج خلوي (خلالي + بلازما) يحمل مواد منحلّة شاردية وغير شاردية.`
          }
        }
      ]
    },

    /* ===================== 9) المريض الحرج وإعادة التغذية ===================== */
    {
      id: 'critical',
      title: { en: 'Nutrition in the Critically Ill & Refeeding Syndrome', ar: 'التغذية في المريض الحرج ومتلازمة إعادة التغذية' },
      intro: { en: 'Source: Sabiston 22e, Ch.34 — Nutrition in the Critically Ill, gastric vs postpyloric, hemodynamic instability, refeeding syndrome.', ar: 'المصدر: Sabiston ط22، فصل 34 — التغذية في المريض الحرج، المعدي مقابل ما بعد البواب، عدم الاستقرار الدموي، متلازمة إعادة التغذية.' },
      blocks: [
        {
          type: 'card', hy: '★ متى TPN الباكر في الحرج؟',
          title: { en: 'Early TPN in critical illness', ar: 'TPN الباكر في المرض الحرج' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Society of Critical Care Medicine:</strong> early TPN for any patient with <strong>NRS-2002 or NUTRIC ≥5</strong>, or severe malnutrition, who cannot tolerate enteral feeding.', ar: '<strong>جمعية طب العناية الحرجة:</strong> TPN باكر لأي مريض بمشعر <strong>NRS‑2002 أو NUTRIC ≥5</strong>، أو سوء تغذية شديد، لا يتحمّل التغذية المعوية.' },
              { en: 'Well-nourished patients (<strong>NRS <3 or NUTRIC <5</strong>) can tolerate <strong>up to 7 days of starvation</strong> without significant harm, provided improvement and resumed nutrition are expected within that window.', ar: 'حسنو التغذية (<strong>NRS <3 أو NUTRIC <5</strong>) يحتملون <strong>حتى 7 أيام جوع</strong> بلا أذية مهمّة، شريطة توقّع التحسّن واستئناف التغذية ضمن تلك المدّة.' },
              { en: 'EN ↑intestinal blood flow, releases bile salts & gastrin, maintains tight junctions. <strong>No enteral feeding → microbiome dysbiosis → bacteria breach the wall → sepsis & multiorgan failure.</strong> (Debate persists: EN also supplies leukotriene/prostaglandin precursors that could worsen inflammation.)', ar: 'المعوية ↑الجريان المعوي، تُحرّر أملاح الصفراء والغاسترين، تحفظ الوصلات المُحكَمة. و<strong>غياب المعوية → خلل توازن الميكروبيوم → اختراق الجراثيم للجدار → إنتان وفشل أعضاء متعدّد.</strong> (والجدل قائم: المعوية تُزوّد أيضاً سلائف ليكوترين/بروستاغلاندين قد تُسوّئ الالتهاب.)' },
              { en: '<strong>Route matters for the gut itself:</strong> early <em>parenteral</em> nutrition in the critically ill is linked to <strong>gut mucosal atrophy</strong>, whereas early <em>enteral</em> nutrition preserves gut integrity and cuts muscle wasting vs delayed feeding. The <strong>ESICM 2017 early-EN guideline</strong> backs early enteral feeding across diverse critical illnesses — traumatic brain injury, severe acute pancreatitis, abdominal trauma, and general ICU patients.', ar: '<strong>الطريق يهمّ للأمعاء نفسها:</strong> التغذية <em>الوريدية</em> الباكرة في الحرج تُربط بـ<strong>ضمور مخاطية الأمعاء</strong>، بينما التغذية <em>المعوية</em> الباكرة تحفظ سلامة الأمعاء وتُقلّل هزال العضل مقابل التأخير. و<strong>إرشاد ESICM 2017 للمعوية الباكرة</strong> يدعمها عبر أمراض حرجة متنوّعة — رضّ دماغي، التهاب بنكرياس حاد شديد، رضّ بطني، ومرضى العناية عموماً.' },
              { en: '<strong>Two landmark trials anchor these recommendations (high-yield):</strong> <strong>NUTRIREA-2</strong> (Reignier et al., <em>Lancet</em> 2018) randomized ventilated patients in shock to early enteral vs early parenteral nutrition and found <strong>no mortality difference</strong>, while early EN carried <strong>more GI complications (e.g., bowel ischemia)</strong> in that shock population. <strong>EPaNIC</strong> (Casaer et al., <em>NEJM</em> 2011) compared early vs late initiation of parenteral nutrition and showed that <strong>withholding early PN led to faster recovery and fewer infections</strong> — the evidence behind avoiding early aggressive parenteral feeding.', ar: '<strong>تجربتان مفصليّتان تُرسيان هذه التوصيات (عالية المردود):</strong> <strong>NUTRIREA-2</strong> (Reignier وزملاؤه، <em>Lancet</em> 2018) وزّعت مرضى المنفسة في الصدمة عشوائياً إلى تغذية معوية باكرة مقابل وريدية باكرة فلم تجد <strong>فرقاً في الوفيات</strong>، بينما حملت المعوية الباكرة <strong>اختلاطات هضمية أكثر (مثل إقفار الأمعاء)</strong> في فئة الصدمة تلك. و<strong>EPaNIC</strong> (Casaer وزملاؤه، <em>NEJM</em> 2011) قارنت البدء الباكر مقابل المتأخّر للتغذية الوريدية فأظهرت أن <strong>تأجيل الوريدية الباكرة أدّى إلى تعافٍ أسرع وإنتانات أقل</strong> — وهي الدليل وراء تجنّب التغذية الوريدية الباكرة المكثّفة.' }
            ]}
          ]
        },
        {
          type: 'compare-grid',
          cards: [
            { variant: 'acute', title: { en: 'Gastric vs postpyloric', ar: 'المعدي مقابل ما بعد البواب' },
              blocks: [{ type: 'paragraph', html: { en: 'No difference in pneumonia, length of stay, or mortality by feeding site. <strong>Gastric feeding is safe</strong> except when aspiration risk is high (e.g., gastroparesis) → then <strong>postpyloric</strong> reduces aspiration/pneumonia. Some data suggest better nutrient delivery with small-bowel feeding.', ar: 'لا فرق في ذات الرئة أو الإقامة أو الوفيات حسب موضع التغذية. و<strong>التغذية المعدية آمنة</strong> إلا عند ارتفاع خطر الاستنشاق (مثل خزل المعدة) → عندها <strong>ما بعد البواب</strong> يُقلّل الاستنشاق/ذات الرئة. وبعض البيانات تُرجّح إيصالاً غذائياً أفضل بالتغذية في الأمعاء الدقيقة.' } }] },
            { variant: 'chronic', title: { en: 'Gastric residuals & prokinetics', ar: 'الثُّمالة المعدية ومحرّكات الحركة' },
              blocks: [{ type: 'paragraph', html: { en: 'Gastric residuals are a <strong>poor predictor</strong> of complications; raising the threshold from 50–150 mL to <strong>250–500 mL does NOT ↑aspiration</strong>. Better: elevate the bed, examine for distention/pain. Prokinetics — erythromycin (30–50 mg/kg/day) or metoclopramide (10 mg QID) — don\'t change clinical outcomes.', ar: 'الثُّمالة المعدية <strong>مُنبئ ضعيف</strong> بالاختلاطات؛ ورفع العتبة من 50–150 مل إلى <strong>250–500 مل لا ↑الاستنشاق</strong>. والأفضل: ارفع السرير، افحص الانتفاخ/الألم. ومحرّكات الحركة — إريثرومايسين (30–50 ملغ/كغ/يوم) أو ميتوكلوبراميد (10 ملغ 4 مرات/يوم) — لا تُغيّر النتائج السريرية.' } }] }
          ]
        },
        {
          type: 'info-box', variant: 'warning', hy: '★★ عدم الاستقرار الدموي ← أوقف المعوية',
          html: {
            en: `With <strong>hemodynamic instability or starting/escalating vasopressors</strong>, <strong>hold EN</strong> — inadequate gut blood flow risks <strong>non-occlusive mesenteric ischemia</strong>. If the patient is improving and pressors are being weaned, EN may be (re)considered with <strong>close monitoring for intestinal ischemia</strong>.`,
            ar: `مع <strong>عدم الاستقرار الدموي أو بدء/تصعيد رافعات الضغط</strong>، <strong>أوقف المعوية</strong> — فضعف جريان الأمعاء يُخاطر بـ<strong>إقفار مساريقي غير انسدادي</strong>. وإن تحسّن المريض وجرى فطام الرافعات، يُعاد النظر بالمعوية مع <strong>مراقبة لصيقة للإقفار المعوي</strong>.`
          }
        },
        {
          type: 'card', highlight: true, hy: '★★ متلازمة إعادة التغذية',
          title: { en: 'Refeeding syndrome', ar: 'متلازمة إعادة التغذية' },
          blocks: [
            { type: 'paragraph', html: {
              en: `A potentially life-threatening condition in patients after <strong>prolonged starvation</strong>. When feeding (enteral OR parenteral) restarts, an insulin surge drives <strong>phosphate</strong> (and glucose, K, Mg) intracellularly for ATP production → a steep drop in extracellular phosphate. <strong>Hallmark = hypophosphatemia</strong>, often with a cachectic appearance, <strong>thiamine deficiency, hypomagnesemia, and hypokalemia</strong>. Hypophosphatemia → arrhythmias, infarction, even cardiac arrest. Late, patients may instead develop hypoglycemia.`,
              ar: `حالة قد تكون مهدّدة للحياة لدى المرضى بعد <strong>جوع مطوّل</strong>. وعند استئناف التغذية (معوية أو وريدية) يدفع اندفاع الإنسولين <strong>الفوسفات</strong> (والغلوكوز والبوتاسيوم والمغنيزيوم) داخل الخلايا لإنتاج ATP → هبوط حادّ في الفوسفات خارج الخلوي. و<strong>السمة المميِّزة = نقص الفوسفات</strong>، غالباً مع مظهر دَنِف و<strong>عوز ثيامين ونقص مغنيزيوم ونقص بوتاسيوم</strong>. ونقص الفوسفات → لانظميات، احتشاء، حتى توقّف قلب. ومتأخّراً قد يحدث نقص سكر بدلاً من ذلك.`
            }},
            { type: 'info-box', variant: 'success', html: {
              en: `<strong>Prevention/management:</strong> identify & correct electrolyte deficits <strong>before</strong> feeding; in anticipated refeeding give <strong>high-potency B vitamins + daily vitamins (thiamine) before EN</strong>. Start feeding at <strong>10 kcal/kg/day</strong>, advance gradually over <strong>4–7 days</strong>; rehydrate while replacing <strong>potassium, phosphate, calcium, magnesium</strong>, monitoring until the patient stabilizes.`,
              ar: `<strong>الوقاية/التدبير:</strong> حدّد وصحّح عوز الشوارد <strong>قبل</strong> التغذية؛ وعند توقّع إعادة التغذية أعطِ <strong>فيتامينات B عالية الفاعلية + فيتامينات يومية (ثيامين) قبل المعوية</strong>. ابدأ التغذية بـ<strong>10 ك.حريرة/كغ/يوم</strong>، وتدرّج خلال <strong>4–7 أيام</strong>؛ أعِد الإماهة مع تعويض <strong>البوتاسيوم والفوسفات والكالسيوم والمغنيزيوم</strong>، مراقباً حتى يستقرّ المريض.`
            }}
          ]
        }
      ]
    },

    /* ===================== 10) التغذية حسب المرض ===================== */
    {
      id: 'disease',
      title: { en: 'Disease-Specific Nutrition', ar: 'التغذية حسب المرض' },
      intro: { en: 'Source: Sabiston 22e, Ch.34 — Burn injury, sepsis (RQ), hepatic insufficiency.', ar: 'المصدر: Sabiston ط22، فصل 34 — أذية الحروق، الإنتان (RQ)، القصور الكبدي.' },
      blocks: [
        {
          type: 'card', highlight: true, hy: '★★ الحروق — دروس استقلابية',
          title: { en: 'Burn injury — the metabolic model', ar: 'أذية الحروق — النموذج الاستقلابي' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Burned tissue is an <strong>exceptionally potent trigger</strong> of the whole-body immune/metabolic response: sustained ↑catecholamines, glucocorticoids, glucagon → ↑gluconeogenesis, glycogenolysis, protein breakdown, insulin resistance, peripheral lipolysis.', ar: 'النسيج المحروق <strong>محرّك شديد القوة</strong> للاستجابة المناعية/الاستقلابية للجسم كله: ↑مستمرّ للكاتيكولامينات والقشرانيات السكرية والغلوكاغون → ↑استحداث الغلوكوز وتحلّل الغليكوجين وتفكيك البروتين ومقاومة الإنسولين والتحلّل الدهني المحيطي.' },
              { en: 'Even with aggressive support, <strong>lean-mass loss is inevitable</strong> in acute burns. In pediatric survivors of extensive burns, negative nitrogen balance, insulin resistance, fat breakdown, and protein loss can <strong>persist up to 2 years</strong>.', ar: 'حتى مع الدعم المُكثَّف، <strong>فقد الكتلة الخالية من الشحم حتمي</strong> في الحروق الحادّة. وفي ناجي الأطفال من حروق واسعة قد <strong>يستمرّ</strong> توازن النتروجين السالب ومقاومة الإنسولين وتفكيك الدهن وفقد البروتين <strong>حتى سنتين</strong>.' },
              { en: 'Burn research seeded modern surgical nutrition: <strong>no equation accurately predicts REE</strong> (even at fixed burn size); confirmed safety/value of <strong>early enteral feeding</strong>; taught bacterial translocation, trophic feeding, safe uninterrupted postpyloric feeding, and the <strong>inflammatory harm of high-fat nutrition</strong>. Hart et al.: beyond a threshold, extra calories just add <strong>fat, not muscle</strong>.', ar: 'بحوث الحروق بذرت التغذية الجراحية الحديثة: <strong>لا معادلة تتنبّأ بدقّة بـREE</strong> (حتى عند ثبات حجم الحرق)؛ وأكّدت أمان/قيمة <strong>التغذية المعوية الباكرة</strong>؛ وعلّمت الانتقال الجرثومي والتغذية الكادّة (trophic) والتغذية الآمنة المستمرّة بعد البواب، و<strong>الضرر الالتهابي للتغذية عالية الدهن</strong>. وHart وزملاؤه: بعد عتبة معيّنة، السعرات الزائدة تُضيف <strong>شحماً لا عضلاً</strong>.' },
              { en: '<strong>Source control wins:</strong> early eschar excision is the single most effective measure to cut the energy demand. <strong>Propranolol</strong> (nonselective β-blocker) ↓thermogenesis, tachycardia, REE, lipolysis, and hepatic fat. Other agents tried: growth hormone (children), oxandrolone (withdrawn in US), insulin, IGF-1.', ar: '<strong>التحكّم بالمصدر يفوز:</strong> استئصال الجَلَبة الباكر أنجع تدبير منفرد لخفض طلب الطاقة. و<strong>بروبرانولول</strong> (حاصر بيتا غير انتقائي) ↓توليد الحرارة وتسرّع القلب وREE والتحلّل الدهني وشحم الكبد. وأدوية أخرى جُرّبت: هرمون النمو (الأطفال)، أوكساندرولون (سُحب من الأسواق الأمريكية لدواعٍ سلامة)، إنسولين، IGF‑1.' },
              { en: '<strong>Guidelines for severe burns:</strong> feed as early as possible; high-protein, high-carbohydrate, low-fat to counter hypermetabolism; prefer gut feeding; supplement micronutrients even without proven deficiency. <strong>Immunonutrients (glutamine, omega-3) have NOT shown benefit</strong> in burns; no specific formula is endorsed.', ar: '<strong>إرشادات الحروق الشديدة:</strong> أطعِم أبكر ما يمكن؛ عالي البروتين عالي الكربوهيدرات منخفض الدهن لمواجهة فرط الاستقلاب؛ فضّل تغذية الأمعاء؛ عوّض المغذّيات الدقيقة حتى بلا عوز مُثبت. و<strong>المغذّيات المناعية (غلوتامين، أوميغا‑3) لم تُظهر فائدة</strong> في الحروق؛ ولا تركيبة محدّدة مُعتمَدة.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ الإنتان والحاصل التنفّسي (RQ)',
          title: { en: 'Sepsis & the respiratory quotient', ar: 'الإنتان والحاصل التنفّسي' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Management <strong>starts with prevention</strong>: minimize transfusions and invasive catheters (venous/arterial/urinary), early mobilization, DVT prophylaxis — all reduce infection and secondary sepsis.', ar: 'التدبير <strong>يبدأ بالوقاية</strong>: قلّل النقل والقثاطر الباضعة (وريدية/شريانية/بولية)، التحريك الباكر، الوقاية من الخثار الوريدي العميق — كلها تُقلّل الإنتان والإنتان الثانوي.' },
              { en: 'Once septic: <strong>trophic EN</strong> is usually recommended (maintains gut lining, prevents translocation). <strong>Protein 1.2–2.0 g/kg/day</strong> during acute resuscitation, <strong>nonprotein calories ~20 kcal/kg/day</strong>; in recovery give extended protein-calorie support (>1.5 g/kg/day). <strong>Do NOT use glutamine/arginine immunonutrition</strong> — harmful in ICU patients with preexisting infection.', ar: 'عند الإنتان: <strong>تغذية معوية كَدِيّة</strong> عادةً (تحفظ بطانة الأمعاء، تمنع الانتقال). و<strong>بروتين 1.2–2.0 غ/كغ/يوم</strong> أثناء الإنعاش الحاد، و<strong>سعرات غير بروتينية ~20 ك.حريرة/كغ/يوم</strong>؛ وفي التعافي دعم بروتيني‑سعري مُطوّل (>1.5 غ/كغ/يوم). و<strong>لا تستخدم تغذية مناعية بالغلوتامين/الأرجينين</strong> — ضارّة لمرضى العناية ذوي إنتان سابق.' },
              { en: 'In severe sepsis oxygen consumption rises <strong>50–60% above baseline</strong>. <strong>RQ = VCO2/VO2</strong>: pure carbohydrate → RQ 1.0; lipid → RQ 0.7. <strong>Overfeeding carbohydrate ↑CO₂ → harder ventilator weaning</strong>; but cut carbs cautiously — high-fat diets (esp. omega-6) risk lung injury.', ar: 'في الإنتان الشديد يرتفع استهلاك الأكسجين <strong>50–60% فوق الأساس</strong>. و<strong>RQ = VCO2/VO2</strong>: كربوهيدرات صرف → RQ 1.0؛ دهن → RQ 0.7. و<strong>الإفراط بالكربوهيدرات ↑CO₂ → فطام منفسة أصعب</strong>؛ لكن قلّل الكربوهيدرات بحذر — الحمية عالية الدهن (خاصة أوميغا‑6) تُخاطر بأذية رئة.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ القصور الكبدي',
          title: { en: 'Hepatic insufficiency', ar: 'القصور الكبدي' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Clinical cirrhosis (ascites, caput medusae, jaundice) needs destruction of <strong>~90% of hepatocytes</strong>. Labs: ↑ALT/AST, ↓albumin, prolonged PT. The liver makes <strong>all clotting factors except vWF/factor VIII</strong> (endothelial) → <strong>prolonged PT + hypoalbuminemia are the most consistent markers</strong> of reduced liver function; PTT usually normal; bleeding time variable.', ar: 'تشمّع سريري (حَبَن، رأس الميدوسة (caput medusae)، يرقان) يحتاج تخريب <strong>~90% من خلايا الكبد</strong>. المخابر: ↑ALT/AST، ↓ألبومين، PT مُطوَّل. والكبد يصنع <strong>كل عوامل التخثّر عدا vWF/العامل VIII</strong> (بطاني) → <strong>PT المُطوَّل + نقص الألبومين أثبت المشعرات</strong> لانخفاض وظيفة الكبد؛ وPTT غالباً طبيعي؛ وزمن النزف متغيّر.' },
              { en: 'Loss of hepatic glucose regulation → muscle glycogen rapidly depletes → insulin resistance; protein & lipid become fuel → ↓peripheral reserves. A catabolic state like burn/sepsis (↑TNF-α, IL-1, IL-6). Branched-chain amino acid diets <strong>lack robust validation</strong>. Common concurrent deficiencies: <strong>potassium, magnesium, zinc</strong>.', ar: 'فقد التنظيم الكبدي للغلوكوز → نفاد سريع لغليكوجين العضل → مقاومة إنسولين؛ والبروتين والدهن يصيران وقوداً → ↓الاحتياطي المحيطي. حالة تقويضية كالحرق/الإنتان (↑TNF‑α، IL‑1، IL‑6). وحميات الأحماض الأمينية مُتفرّعة السلسلة <strong>تفتقر لتحقّق متين</strong>. وعوزات مرافقة شائعة: <strong>بوتاسيوم، مغنيزيوم، زنك</strong>.' },
              { en: 'Goal: enough calories to preserve lean mass while <strong>limiting fluid</strong>. Improve intake: tastier meals, uninterrupted eating, more frequent/smaller portions, fortification, staff help. <strong>Do NOT restrict protein</strong> despite encephalopathy (malnutrition risk) → give <strong>1.2–1.5 g/kg/day</strong>. Ascites → <strong>sodium restriction + diuretics</strong> (± paracentesis).', ar: 'الهدف: سعرات كافية لحفظ الكتلة الخالية من الشحم مع <strong>تقييد السوائل</strong>. حسّن الوارد: وجبات أشهى، أكل بلا مقاطعة، حصص أصغر/أكثر تكراراً، تدعيم، مساعدة الكادر. و<strong>لا تُقيّد البروتين</strong> رغم الاعتلال الدماغي (خطر سوء التغذية) → أعطِ <strong>1.2–1.5 غ/كغ/يوم</strong> (المصدر طبع الوحدة mg/kg/day سهواً؛ والصحيح غ/كغ/يوم). والحَبَن → <strong>تقييد صوديوم + مدرّات</strong> (± بزل).' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 11) التغذية حسب العملية ===================== */
    {
      id: 'procedures',
      title: { en: 'Nutrition for Specific Procedures', ar: 'التغذية حسب العملية الجراحية' },
      intro: { en: 'Source: Sabiston 22e, Ch.34 — Special considerations: bariatric, bowel resection, SBS, gastric, transplant, IBD, fistula, pancreatitis, malignancy, AIDS.', ar: 'المصدر: Sabiston ط22، فصل 34 — اعتبارات خاصة: جراحة البدانة، استئصال الأمعاء، SBS، المعدة، الزرع، IBD، الناسور، البنكرياس، الورم الخبيث، الإيدز.' },
      blocks: [
        {
          type: 'card', highlight: true, hy: '★★ جراحة البدانة — عوزات حسب العملية',
          title: { en: 'Bariatric surgery — deficiency by procedure', ar: 'جراحة البدانة — العوز حسب العملية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Two mechanisms: <strong>restrictive</strong> (banding, vertical banded gastroplasty, sleeve gastrectomy) and <strong>malabsorptive</strong> (JIB = pure malabsorptive; BPD, BPD-DS, RYGB combine both). Ghrelin (appetite hormone) falls when ghrelin-secreting stomach is removed; RYGB also ↑GLP-1 (incretin) → ↓appetite, lasting improvement in OSA/diabetes/HTN.', ar: 'آليّتان: <strong>تقييدية</strong> (ربط، رأب معدي عمودي بالربط، تكميم معدي) و<strong>سوء امتصاصية</strong> (JIB = سوء امتصاص صرف؛ BPD، BPD‑DS، RYGB تجمع الاثنتين). والغريلين (هرمون الشهية) ينخفض بإزالة المعدة المُفرِزة له؛ وRYGB أيضاً ↑GLP‑1 (إنكريتين) → ↓شهية، تحسّن دائم في انقطاع النفس النومي/السكري/فرط الضغط.' },
              { en: '<strong>Pre-op: 44% of adults have iron deficiency.</strong> Among macronutrients, <strong>protein deficiency</strong> is the chief concern (low total intake). Most studies follow patients only 1–2 years, so long-term metabolic consequences are largely unknown.', ar: '<strong>قبل العمل: 44% من البالغين لديهم عوز حديد.</strong> وبين المغذّيات الكبرى، <strong>عوز البروتين</strong> الهاجس الأبرز (انخفاض الوارد الكلّي). ومعظم الدراسات تتابع المرضى 1–2 سنة فقط، فالعواقب الاستقلابية بعيدة الأمد مجهولة غالباً.' },
              { en: '<strong>The extent of small-bowel bypass ∝ deficiency risk; JIB and BPD pose the greatest risk.</strong> Bypassing proximal small bowel (JIB, BPD, BPD-DS, RYGB) ↑deficiency of early-absorbed nutrients: <strong>iron, vitamin D, copper, calcium</strong>.', ar: '<strong>مدى تحويل الأمعاء الدقيقة ∝ خطر العوز؛ وJIB وBPD الأعلى خطراً.</strong> وتحويل الأمعاء الدقيقة القريبة (JIB، BPD، BPD‑DS، RYGB) ↑عوز المغذّيات المُمتصّة باكراً: <strong>حديد، فيتامين D، نحاس، كالسيوم</strong>.' }
            ]},
            { type: 'table',
              caption: { en: 'Signature deficiency by procedure', ar: 'العوز المميِّز لكل عملية' },
              headers: [ { en: 'Procedure', ar: 'العملية' }, { en: 'Signature deficiency / notes', ar: 'العوز المميِّز / ملاحظات' } ],
              rows: [
                [ { en: 'Adjustable gastric band', ar: 'الربط المعدي القابل للضبط' }, { en: 'Iron deficiency (chief). Lowest deficiency rate of all bariatric ops — but highest reoperation & weight-loss failure', ar: 'عوز حديد (الأبرز). أقلّ معدّل عوز بين عمليات البدانة — لكن أعلى إعادة عمل وفشل إنقاص وزن' } ],
                [ { en: 'Sleeve gastrectomy', ar: 'التكميم المعدي' }, { en: '<strong>Vitamin B12</strong> (fundus makes intrinsic factor; stapling greater curvature ↓IF → ↓ileal B12 absorption) → pallor, fatigue, megaloblastic anemia', ar: '<strong>فيتامين B12</strong> (القعر يصنع العامل الداخلي؛ تدبيس الانحناء الكبير ↓IF → ↓امتصاص B12 اللفائفي) → شحوب، تعب، فقر دم ضخم الأرومات' } ],
                [ { en: 'Roux-en-Y gastric bypass', ar: 'مجازة المعدة Roux-en-Y' }, { en: '<strong>Iron-deficiency anemia</strong> (incomplete protein digestion → malabsorption of iron, intrinsic factor, B12). Best durable weight loss without severe malabsorptive complications', ar: '<strong>فقر دم عوز الحديد</strong> (هضم بروتيني ناقص → سوء امتصاص الحديد والعامل الداخلي وB12). أفضل إنقاص وزن دائم بلا اختلاطات سوء امتصاص شديدة' } ],
                [ { en: 'BPD ± duodenal switch', ar: 'BPD ± التحويل الاثناعشري' }, { en: 'Highest deficiency prevalence. <strong>Protein malnutrition (hypoalbuminemia) 3–11%</strong>, iron-deficiency anemia ~5% (up to 12–47%), Ca & Zn; <strong>70% ↓fat absorption</strong> → fat-soluble vitamin deficiencies. Only after very thorough evaluation', ar: 'أعلى انتشار للعوز. <strong>سوء تغذية بروتيني (نقص ألبومين) 3–11%</strong>، فقر دم عوز حديد ~5% (حتى 12–47%)، كالسيوم وزنك؛ <strong>70% ↓امتصاص الدهن</strong> → عوز فيتامينات منحلّة بالدهن. فقط بعد تقييم بالغ الدقّة' } ]
              ]
            },
            { type: 'info-box', variant: 'success', html: {
              en: `<strong>General bariatric care:</strong> nutritional counseling starts months before surgery; even a <strong>10% preoperative weight loss</strong> helps (shrinks liver/omentum/peritoneal fat → better visualization, fewer cardiopulmonary/vascular complications). Postop most patients follow a staged <strong>"stage 1–5" diet</strong>, advancing from a clear-liquid diet (≈1–2 weeks, per surgeon preference) to solids over several weeks. Lifelong follow-up; <strong>daily multivitamin + iron + B12</strong> after restrictive-malabsorptive procedures; most need <strong>B12 injections</strong>. Assess A, B1, B6, B9, B12, D, E, K, Ca, Fe, Zn, Cu, Se before & after; emphasize vitamin D & Ca and protein for malabsorptive procedures. The <strong>ASMBS</strong> publishes procedure-specific screening/supplement guidance.`,
              ar: `<strong>الرعاية العامة للبدانة:</strong> الإرشاد التغذوي يبدأ أشهراً قبل العمل؛ وحتى <strong>إنقاص 10% من الوزن قبل العمل</strong> يُفيد (يُصغّر الكبد/الثرب/الشحم الصفاقي → رؤية أفضل، اختلاطات قلبية رئوية/وعائية أقل). وبعد العمل يتبع معظم المرضى حمية مُدرَّجة <strong>«المرحلة 1–5»</strong>، تتقدّم من حمية سائلة صافية (≈1–2 أسبوع حسب تفضيل الجرّاح) إلى الصلب خلال أسابيع. متابعة مدى الحياة؛ <strong>متعدّد فيتامينات يومي + حديد + B12</strong> بعد العمليات التقييدية‑سوء الامتصاصية؛ ومعظمهم يحتاج <strong>حقن B12</strong>. قيّم A وB1 وB6 وB9 وB12 وD وE وK والكالسيوم والحديد والزنك والنحاس والسيلينيوم قبل وبعد؛ وأكّد فيتامين D والكالسيوم والبروتين للعمليات سوء الامتصاصية. و<strong>ASMBS</strong> تنشر توجيهاً للفحص/المكمّلات حسب نوع العملية.`
            }}
          ]
        },
        {
          type: 'card', hy: '★ استئصال الأمعاء ومتلازمة الأمعاء القصيرة',
          title: { en: 'Bowel resection & short bowel syndrome', ar: 'استئصال الأمعاء ومتلازمة الأمعاء القصيرة' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Minimum small bowel to avoid malabsorption = 75–125 cm</strong> (depends on the ileocecal valve). Diarrhea despite adequate length → motility agents to improve absorption. Losing the <strong>ileum</strong> → B-vitamin and bile-salt loss (impairs fat & fat-soluble vitamin absorption; loose stools even with an intact colon). Colon resection → diarrhea; rectal resection (esp. smokers) → loose stools; the specific segment doesn\'t matter (colon adapts).', ar: '<strong>أقلّ طول أمعاء دقيقة لتفادي سوء الامتصاص = 75–125 سم</strong> (يعتمد على الصمام اللفائفي الأعوري). والإسهال رغم الطول الكافي → عوامل حركية لتحسين الامتصاص. وفقد <strong>اللفائفي</strong> → فقد فيتامينات B وأملاح الصفراء (يُعيق امتصاص الدهن والفيتامينات المنحلّة بالدهن؛ براز رخو حتى مع قولون سليم). واستئصال القولون → إسهال؛ واستئصال المستقيم (خاصة المدخّنين) → براز رخو؛ والقطعة المستأصلة لا تُهمّ (القولون يتكيّف).' },
              { en: '<strong>Ileostomy:</strong> counsel on high-output signs (dehydration = common readmission cause); moderate provocative foods/drinks (alcohol, coffee, raw fruit). Target output <strong>≤1000 mL/day before discharge</strong>.', ar: '<strong>الفغر اللفائفي:</strong> ثقّف عن علامات النتاج الغزير (التجفاف = سبب شائع لإعادة القبول)؛ واعتدل بالأطعمة/المشروبات المُهيّجة (كحول، قهوة، فاكهة نيّئة). والنتاج المستهدف <strong>≤1000 مل/يوم قبل الخروج</strong>.' },
              { en: '<strong>SBS:</strong> usually <strong><200 cm remaining</strong>, but ileocecal valve, colon length, resection site & intrinsic disease all matter. The <strong>ileal brake</strong> (GLP-1-mediated suppression of proximal gastric secretion/emptying) buys digestion time; losing it → unchecked secretions, maldigestion, no satiety. Remaining bowel <strong>hypertrophies within 48 h</strong>; chronic deficiency if <strong><100 cm without the ICV or 50–75 cm with it</strong>. <strong>Crohn = most common cause in adults</strong> (then mesenteric thrombosis, volvulus); <strong>necrotizing enterocolitis in children</strong>.', ar: '<strong>SBS:</strong> عادةً <strong><200 سم متبقٍّ</strong>، لكن الصمام اللفائفي الأعوري وطول القولون وموقع الاستئصال والمرض الأصلي كلها تُهمّ. و<strong>الكابح اللفائفي (ileal brake)</strong> (كبت إفراز/إفراغ معدي قريب بوساطة GLP‑1) يُكسب وقت هضم؛ وفقده → إفرازات غير مكبوحة، سوء هضم، لا شبع. والأمعاء المتبقّية <strong>تتضخّم خلال 48 سا</strong>؛ وعوز مزمن إن <strong><100 سم بلا الصمام أو 50–75 سم معه</strong>. و<strong>كرون = الأشيع عند البالغين</strong> (ثم خثار مساريقي، انفتال)؛ و<strong>التهاب الأمعاء والقولون الناخر عند الأطفال</strong>.' },
              { en: '<strong>SBS treatment:</strong> aggressive enteral support to stimulate villous hypertrophy; in extreme cases <strong>home TPN</strong> (extends life ~10–20 years). Adjuncts: PPIs, H2 blockers, antidiarrheals; <strong>GLP-2 agonists</strong> improve fluid absorption, gut/portal blood flow, barrier function, and induce intestinal hypertrophy. GH + glutamine evidence is inconclusive (patients relapse after stopping); fiber/elemental feeds — weak evidence.', ar: '<strong>علاج SBS:</strong> دعم معوي مكثّف لتحفيز تضخّم الزغابات؛ وفي الحالات القصوى <strong>TPN منزلي</strong> (يُطيل الحياة ~10–20 سنة). ومساعدات: PPI، حاصرات H2، مضادات إسهال؛ و<strong>ناهضات GLP‑2</strong> تُحسّن امتصاص السوائل والجريان المعوي/البابي ووظيفة الحاجز وتُحرّض التضخّم المعوي. وأدلّة GH + الغلوتامين غير حاسمة (انتكاس بعد التوقّف)؛ والألياف/التغذية العنصرية — أدلّة ضعيفة.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ المعدة والزرع',
          title: { en: 'Gastric resection & transplant', ar: 'استئصال المعدة والزرع' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Gastric resection</strong> (now mostly for cancer): recovery is long — patients regain ~<strong>75% of preoperative meal capacity within 2 years</strong>, lose ~<strong>10% weight</strong> and stabilize just below that by ~3 years. Outcomes are <strong>independent of remaining stomach volume</strong> (gains come from better digestion/transit).', ar: '<strong>استئصال المعدة</strong> (الآن غالباً للسرطان): التعافي طويل — يستعيد المريض ~<strong>75% من سعة الوجبة قبل العمل خلال سنتين</strong>، ويفقد ~<strong>10% من الوزن</strong> ويستقرّ تحتها بقليل بحلول ~3 سنوات. والنتائج <strong>مستقلّة عن حجم المعدة المتبقّي</strong> (المكاسب من تحسّن الهضم/العبور).' },
              { en: '<strong>Transplant:</strong> REE stays elevated for up to a year; immunosuppressant side effects (nausea, vomiting, dyspepsia, pancreatitis, diarrhea) ↓intake → protein-calorie malnutrition risk. <strong>Acute phase: 30–35 kcal/kg + 1.5–2.0 g protein/kg; chronic: 25–30 kcal/kg + 1.3–1.5 g protein/kg.</strong> Nutrition mitigates immunosuppression-related opportunistic infections. Kidney candidates (ESRD) may need <strong>protein restriction</strong>; liver recipients run a <strong>burn/cancer-like hypermetabolic state</strong> with ↑protein demand.', ar: '<strong>الزرع:</strong> يبقى REE مرتفعاً حتى سنة؛ وآثار مثبّطات المناعة (غثيان، إقياء، عسر هضم، التهاب بنكرياس، إسهال) ↓الوارد → خطر سوء تغذية بروتيني‑سعري. <strong>الطور الحاد: 30–35 ك.حريرة/كغ + 1.5–2.0 غ بروتين/كغ؛ المزمن: 25–30 ك.حريرة/كغ + 1.3–1.5 غ بروتين/كغ.</strong> والتغذية تُخفّف الإنتانات الانتهازية المرتبطة بكبت المناعة. ومرشّحو الكلية (الداء الكلوي النهائي) قد يحتاجون <strong>تقييد البروتين</strong>؛ ومتلقّو الكبد بحالة <strong>فرط استقلاب شبيهة بالحرق/السرطان</strong> مع ↑طلب البروتين.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ داء الأمعاء الالتهابي والناسور والبنكرياس',
          title: { en: 'IBD, fistula & pancreatitis', ar: 'داء الأمعاء الالتهابي والناسور والبنكرياس' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>IBD (Crohn, UC):</strong> protein-calorie malnutrition + micronutrient deficits (classically <strong>selenium, glutathione</strong>, and <strong>vitamin D-driven osteoporosis</strong>, esp. children/elderly) → a vicious cycle of protein depletion + tissue damage that can spawn GI bleeding, fistulas, and steatorrhea. Gut dysbiosis (↓diversity, ↑E. coli, Bacteroides, Mycobacterium avium subsp.). Best diet = <strong>high-protein, low-fat, low-carbohydrate</strong>; high sucrose/refined carbs/omega-6 and low fruit/veg ↑risk (esp. Crohn). A 1-week fast then graded food reintroduction identifies triggers; meat + alcohol ↑UC relapse. Microbiome-directed strategies under study: <strong>prebiotics, probiotics, antibiotics, fecal transplantation</strong>; <strong>single-nucleotide-polymorphism genotyping</strong> may individualize diet.', ar: '<strong>IBD (كرون، التهاب القولون التقرّحي):</strong> سوء تغذية بروتيني‑سعري + عوز مغذّيات دقيقة (كلاسيكياً <strong>سيلينيوم، غلوتاثيون</strong>، و<strong>ترقّق عظم بعوز فيتامين D</strong>، خاصة الأطفال/المسنّين) → حلقة مفرغة من نضوب البروتين وأذية النسج قد تُولّد نزفاً هضمياً ونواسير وإسهالاً دهنياً. وخلل توازن معوي (↓تنوّع، ↑E. coli، Bacteroides، تحت نوع المتفطّرة الطيرية (Mycobacterium avium subspecies)). وأفضل حمية = <strong>عالية البروتين منخفضة الدهن منخفضة الكربوهيدرات</strong>؛ والسكروز/الكربوهيدرات المكرّرة/أوميغا‑6 العالية والفاكهة/الخضار المنخفضة ↑الخطر (خاصة كرون). وصيام أسبوع ثم إعادة إدخال متدرّجة تكشف المُحرّضات؛ واللحم + الكحول ↑انتكاس التهاب القولون التقرّحي. واستراتيجيات موجَّهة للميكروبيوم قيد الدرس: <strong>بريبايوتك، بروبايوتك، صادّات، زرع برازي</strong>؛ و<strong>تنميط تعدّد أشكال النوكليوتيد المفرد (SNP)</strong> قد يُفرِّد الحمية.' },
              { en: '<strong>Enterocutaneous fistula:</strong> <strong>TPN is preferred</strong> (↑spontaneous closure without ↑mortality). Aggressive surgery only after sepsis control + defining the tract + aggressive TPN. <strong>Exception: distal or very low-output fistula (<200 mL/day) → trial EN</strong> with monitoring of output. Keep parenteral as brief as possible ± home antibiotics (ciprofloxacin, metronidazole, rifaximin).', ar: '<strong>الناسور المعوي الجلدي:</strong> <strong>TPN مُفضَّل</strong> (↑الإغلاق العفوي بلا ↑وفيات). والجراحة المكثّفة فقط بعد ضبط الإنتان + تحديد المسار + TPN مكثّف. <strong>الاستثناء: ناسور بعيد أو منخفض النتاج جداً (<200 مل/يوم) → جرّب المعوية</strong> مع مراقبة النتاج. وأبقِ الوريدية أقصر ما يمكن ± صادّات منزلية (سيبروفلوكساسين، ميترونيدازول، ريفاكسيمين).' },
              { en: '<strong>Acute pancreatitis:</strong> a <strong>low-fat diet within 48 h</strong> of admission is safe in severe AP and ↓multiorgan failure (no mortality difference vs EN started after 48 h). Best enteral = <strong>peptide-based, low long-chain / enriched medium-chain fatty acids, hypertonic, into the jejunum</strong>. If EN fails → parenteral (crystalline amino acids + hypertonic glucose + just enough lipid for essential fatty acids).', ar: '<strong>التهاب البنكرياس الحاد:</strong> <strong>حمية منخفضة الدهن خلال 48 سا</strong> من القبول آمنة في الشديد و↓فشل الأعضاء المتعدّد (لا فرق وفيات عن المعوية بعد 48 سا). وأفضل معوية = <strong>ببتيدية، منخفضة طويلة السلسلة / غنية متوسطة السلسلة، مفرطة التوتّر، في الصائم</strong>. وإن فشلت المعوية → وريدية (أحماض أمينية بلّورية + غلوكوز مفرط التوتّر + دهن يكفي للأحماض الدهنية الأساسية فقط).' },
              { en: '<strong>Chronic pancreatitis:</strong> steatorrhea appears only after <strong>80–90% of exocrine tissue is lost</strong>. Best diet = <strong>low-fat, low-carbohydrate, high-protein (1.0–1.5 g/kg/day)</strong>; fat reduction + pancreatic enzyme supplements suffice for ~80%. If diet fails → nasojejunal low-fat feeding, then jejunostomy for home EN (may delay/avoid surgery). Supplement <strong>calcium, B vitamins, fat-soluble vitamins</strong>. (Note: despite their use to restore exocrine function, no trial gives reliable evidence to <em>routinely</em> recommend pancreatic-enzyme supplements in acute or chronic pancreatitis.) Prolonged preop nutrition to raise albumin >1.5 g/dL ↓mortality/infection after CP surgery.', ar: '<strong>التهاب البنكرياس المزمن:</strong> الإسهال الدهني يظهر فقط بعد فقد <strong>80–90% من النسيج الخارجي الإفراز</strong>. وأفضل حمية = <strong>منخفضة الدهن منخفضة الكربوهيدرات عالية البروتين (1.0–1.5 غ/كغ/يوم)</strong>؛ وخفض الدهن + مكمّلات إنزيمات البنكرياس تكفي ~80%. وإن فشلت الحمية → تغذية أنفية صائمية منخفضة الدهن، ثم فغر صائم لمعوية منزلية (قد يؤجّل/يتجنّب الجراحة). عوّض <strong>الكالسيوم وفيتامينات B والفيتامينات المنحلّة بالدهن</strong>. وتغذية مُطوّلة قبل العمل لرفع الألبومين >1.5 غ/دل ↓الوفيات/الإنتان بعد جراحة CP.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ الورم الخبيث والإيدز (الدنف بـTNF-α)',
          title: { en: 'Malignancy & AIDS (TNF-α cachexia)', ar: 'الورم الخبيث والإيدز (دنف TNF-α)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Malignancy:</strong> altered appetite/taste/digestion; optimize nutrition before/around cancer therapy (esp. after neoadjuvant chemoradiation, partially obstructing tumors). Low-protein diets are linked to lower cancer rates (hinder tumor growth via <strong>mTOR, IGF-1, FGF-21</strong>). Promising: <strong>omega-3 fish oil, high-dose vitamin D, ↑fiber, coffee</strong> (↓colorectal recurrence, ↑survival); omega-3 helps <strong>cancer cachexia</strong> (esp. bile-duct & pancreatic cancer).', ar: '<strong>الورم الخبيث:</strong> تبدّل الشهية/الذوق/الهضم؛ حسّن التغذية قبل/حول علاج السرطان (خاصة بعد كيمياوي‑شعاعي مُساعِد جديد، أورام مُسدّة جزئياً). والحميات منخفضة البروتين تُربط بمعدّلات سرطان أدنى (تُعيق نمو الورم عبر <strong>mTOR، IGF‑1، FGF‑21</strong>). وواعدة: <strong>زيت سمك أوميغا‑3، فيتامين D عالي الجرعة، ↑ألياف، قهوة</strong> (↓نكس قولوني مستقيمي، ↑بقيا)؛ وأوميغا‑3 يُفيد <strong>دنف السرطان</strong> (خاصة سرطان القناة الصفراوية والبنكرياس).' },
              { en: '<strong>TNF-α ("cachexin")</strong> drives feeding-resistant protein wasting in sepsis, cancer, AND AIDS — shared chronic inflammation with ↑TNF-α, IL-1, IL-6 (from host immunity or the tumor). <strong>AIDS:</strong> opportunistic infections of the upper GI/respiratory tract (Candida, viral ulcers); HAART/chemo side effects impair intake; deliver nutrition enterally/parenterally when intake fails. <strong>TPN</strong> bridges radiation enteritis until it resolves. If intake is limited by a <strong>partial (not complete) oropharyngeal/esophageal obstruction</strong>, high-nutrient liquid or puréed drinks can substitute before resorting to a feeding tube. Correct <strong>iron, zinc, B-vitamin</strong> deficiencies (cause dysgeusia); add antiemetics/prokinetics. Remember concurrent <strong>depression and pain</strong> (themselves linked to stress-response inflammation) further suppress appetite. Experimental: NSAIDs, anticytokines, amino acids, omega-3.', ar: '<strong>TNF‑α («كاشيكسين»)</strong> يقود هزال البروتين المقاوم للتغذية في الإنتان والسرطان <strong>والإيدز</strong> — التهاب مزمن مشترك مع ↑TNF‑α وIL‑1 وIL‑6 (من مناعة المُضيف أو الورم). <strong>الإيدز:</strong> إنتانات انتهازية للسبيل الهضمي/التنفّسي العلوي (مبيضّات، قرحات فيروسية)؛ وآثار HAART/الكيمياوي تُعيق الوارد؛ أوصِل التغذية معوياً/وريدياً عند فشل الوارد. و<strong>TPN</strong> يجسر التهاب الأمعاء الشعاعي حتى زواله. وإن كان تقييد الوارد بسبب <strong>انسداد بلعومي/مريئي جزئي (لا كامل)</strong>، فمشروبات سائلة أو مهروسة عالية المغذّيات تُغني قبل اللجوء لأنبوب التغذية. وصحّح عوز <strong>الحديد والزنك وفيتامينات B</strong> (يُسبّب خلل التذوّق)؛ وأضِف مضادات قيء/محرّكات حركة. وتذكّر أن <strong>الاكتئاب والألم</strong> المرافقَين (المرتبطَين بالتهاب استجابة الكرب) يكبتان الشهية أكثر. وتجريبياً: NSAIDs، مضادات سيتوكين، أحماض أمينية، أوميغا‑3.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 12) الأمد الطويل والمستقبل ===================== */
    {
      id: 'longterm',
      title: { en: 'Long-Term Care, Future Directions & Conclusions', ar: 'الرعاية طويلة الأمد والمستقبل والخلاصة' },
      intro: { en: 'Source: Sabiston 22e, Ch.34 — Long-Term Nutritional Care, Future Directions & Research, Conclusions.', ar: 'المصدر: Sabiston ط22، فصل 34 — الرعاية التغذوية طويلة الأمد، التوجّهات المستقبلية والبحث، الخلاصة.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Surgery aims to restore independent function, which needs energy and building blocks for healing plus the anatomic/physiologic capacity to process nutrients. <strong>Surgical nutrition does not end at discharge.</strong> Several interventions demand ongoing management — <strong>short bowel syndrome, bariatric surgery, and recovery after resection of any GI segment</strong>; even a routine <strong>cholecystectomy</strong> can alter digestion enough to require attention. Follow-up is paramount.`,
            ar: `تهدف الجراحة لاستعادة الوظيفة المستقلّة، التي تحتاج طاقةً ولبناتٍ للالتئام إضافةً للقدرة التشريحية/الفيزيولوجية على معالجة المغذّيات. و<strong>التغذية الجراحية لا تنتهي عند الخروج.</strong> وعدّة تدخّلات تتطلّب تدبيراً مستمراً — <strong>متلازمة الأمعاء القصيرة، جراحة البدانة، والتعافي بعد استئصال أي قطعة هضمية</strong>؛ وحتى <strong>استئصال المرارة</strong> الروتيني قد يُغيّر الهضم بما يكفي ليستلزم انتباهاً. والمتابعة بالغة الأهمية.`
          }
        },
        {
          type: 'card', hy: '★ التوجّهات المستقبلية',
          title: { en: 'Future directions & research', ar: 'التوجّهات المستقبلية والبحث' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'The new <strong>GLP-1 weight-loss drugs</strong> are surging in popularity, but their long-term effectiveness and perioperative effects need study. Medical weight-loss programs are being folded into preop prep for <strong>large ventral hernias</strong> (↓infection/recurrence).', ar: 'أدوية إنقاص الوزن الجديدة <strong>GLP‑1</strong> تتصاعد شعبيتها، لكن فعاليتها طويلة الأمد وآثارها حول العملية تحتاج دراسة. وبرامج إنقاص الوزن الطبية تُدمَج في التهيئة قبل عمل <strong>الفتوق البطنية الكبيرة</strong> (↓إنتان/نكس).' },
              { en: '<strong>Prehabilitation</strong> (physical therapy + nutrition) programs are expanding; cardiac surgery and surgical oncology are actively studying preoperative nutrition optimization. <strong>ESPEN and ASPEN guidelines</strong> are continually updated.', ar: '<strong>التأهيل المسبق</strong> (علاج فيزيائي + تغذية) في توسّع؛ وجراحة القلب وجراحة الأورام تدرسان بنشاط تحسين التغذية قبل العمل. وإرشادات <strong>ESPEN وASPEN</strong> تُحدَّث باستمرار.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'success', hy: '★ الخلاصة',
          html: {
            en: `Understanding nutrition & metabolism is essential for every clinician — nutritional optimization consistently improves outcomes and cuts complications, yet is often overlooked. Modern surgical nutrition is a <strong>therapeutic tool</strong>, not mere calorie provision: it integrates <strong>preoperative optimization, early enteral feeding, and specific substrates (fatty acids, glutamine)</strong>. Expect increasingly tailored approaches guided by genetics, pathology, and other patient factors.`,
            ar: `فهم التغذية والاستقلاب أساسي لكل طبيب — وتحسين التغذية يُحسّن النتائج ويُقلّل الاختلاطات باطّراد، لكنه غالباً مُغفَل. والتغذية الجراحية الحديثة <strong>أداة علاجية</strong> لا مجرّد تزويد سعرات: تدمج <strong>التهيئة قبل الجراحة، التغذية المعوية الباكرة، وركائز نوعية (أحماض دهنية، غلوتامين)</strong>. وتوقّع مقاربات أكثر تفصيلاً تُوجّهها الوراثة والإمراضية وعوامل المريض الأخرى.`
          }
        }
      ]
    }
  ],

  /* ===== أهم النقاط (مراجعة سريعة) — تظهر في كل النسخ ===== */
  keypoints: {
    center: { en: 'Metabolism & Nutrition — Key Points', ar: 'الاستقلاب والتغذية — أهم النقاط' },
    branches: [
      { icon: '🔥', title: { en: 'Stress response', ar: 'استجابة الكرب' }, items: [
        { en: 'Cuthbertson: ebb (~12 h, ↓metabolism) → flow (hypermetabolic, catabolic, feeding-resistant)', ar: 'Cuthbertson: الانحسار (~12 سا، ↓استقلاب) → التدفّق (فرط استقلاب، تقويض، مقاوم للتغذية)' },
        { en: 'Catecholamines, cortisol, glucagon; gluconeogenesis +50%; glutamine fuels immune cells; CARS/PICS', ar: 'كاتيكولامينات، كورتيزول، غلوكاغون؛ استحداث غلوكوز +50%؛ الغلوتامين يُغذّي خلايا المناعة؛ CARS/PICS' }
      ]},
      { icon: '📊', title: { en: 'Assessment', ar: 'التقييم' }, items: [
        { en: 'Albumin = illness severity & PROGNOSIS, not acute nutrition (negative acute-phase reactant)', ar: 'الألبومين = شدّة المرض والإنذار، لا التغذية الحادة (مفاعل طور حاد سلبي)' },
        { en: 'Weight loss >5%/mo or >10%/6mo; only NRS-2002 & NUTRIC weigh disease severity; DXA = gold standard', ar: 'نقص وزن >5%/شهر أو >10%/6أشهر؛ NRS‑2002 وNUTRIC فقط يزنان شدّة المرض؛ DXA = المعيار الذهبي' }
      ]},
      { icon: '🧮', title: { en: 'Requirements', ar: 'الحاجات' }, items: [
        { en: '25–30 kcal/kg/day; protein 1.2–2 g/kg (1.5–2.5 burns)', ar: '25–30 ك.حريرة/كغ/يوم؛ بروتين 1.2–2 غ/كغ (1.5–2.5 حروق)' },
        { en: 'Underfeed <70% REE ↑mortality; overfeeding also ↑mortality/CO₂; Harris–Benedict × stress factor', ar: 'تغذية <70% من REE ↑وفيات؛ والإفراط أيضاً ↑وفيات/CO₂؛ Harris–Benedict × عامل كرب' }
      ]},
      { icon: '🥄', title: { en: 'Enteral', ar: 'المعوية' }, items: [
        { en: '"If the gut works, use it" (ASPEN): fewer infections, less translocation, cheaper', ar: '«إذا تعمل الأمعاء فاستخدمها» (ASPEN): إنتانات أقل، انتقال أقل، أرخص' },
        { en: '60% rule (oral→tube; enteral→TPN); hold EN if on/escalating vasopressors (mesenteric ischemia)', ar: 'قاعدة 60% (فموي←أنبوب؛ معوي←TPN)؛ أوقفها مع رافعات الضغط (إقفار مساريقي)' }
      ]},
      { icon: '💉', title: { en: 'Parenteral (TPN)', ar: 'الوريدية' }, items: [
        { en: 'Non-functioning gut / high-output fistula (>400 mL/24h); worst acute risk = CLABSI', ar: 'أمعاء غير وظيفية / ناسور غزير (>400 مل/24سا)؛ أخطر خطر حاد = إنتان القثطرة' },
        { en: 'Also PNALD, thrombosis, hyperglycemia; fistula → TPN ↑spontaneous closure', ar: 'وأيضاً PNALD، خثار، فرط سكر؛ الناسور → TPN ↑الإغلاق العفوي' }
      ]},
      { icon: '⚠️', title: { en: 'Refeeding & bariatric', ar: 'إعادة التغذية والبدانة' }, items: [
        { en: 'Refeeding hallmark = hypophosphatemia (+↓K,↓Mg); start 10 kcal/kg, thiamine BEFORE feeding', ar: 'سمة إعادة التغذية = نقص فوسفات (+↓K،↓Mg)؛ ابدأ 10 ك.حريرة/كغ، ثيامين قبل التغذية' },
        { en: 'Sleeve → B12; RYGB/band → iron; BPD-DS → protein + fat-soluble vitamins', ar: 'التكميم → B12؛ RYGB/الربط → حديد؛ BPD‑DS → بروتين + فيتامينات منحلّة بالدهن' }
      ]}
    ]
  },

  quizMeta: { title: 'بنك أسئلة — الاستقلاب والتغذية (كامل)', intro: 'أسئلة شاملة على كامل فصل الاستقلاب والتغذية. اختر الإجابة ليظهر التفسير.' },
  quiz: [
    {
      type: 'اختيار من متعدد', category: 'استجابة الكرب',
      q: 'حسب نموذج Cuthbertson، الطور المبكر (نحو 12 ساعة بعد الأذية) المتميّز بانخفاض صرف الطاقة واستهلاك الأكسجين والحرارة يُسمّى:',
      options: ['طور التدفّق (flow)', 'طور الانحسار (ebb)', 'طور PICS', 'الطور الابتنائي'],
      correct: 1,
      exp: 'طور الانحسار (ebb) المبكر: ↓صرف طاقة و↓استهلاك أكسجين و↓حرارة، تُحوَّل الطاقة للمناعة. ثم يتلوه طور التدفّق (flow) فرط الاستقلابي التقويضي الذي لا يستجيب للتغذية الكافية.'
    },
    {
      type: 'اختيار من متعدد', category: 'التقييم',
      q: 'أي عبارة هي الأصح حول الألبومين كمشعر عند المريض الجراحي؟',
      options: [
        'مشعر دقيق للاستجابة التغذوية الحادة قصيرة الأمد',
        'مفاعل طور حاد سلبي يعكس شدّة المرض؛ وألبومين ما قبل الجراحة مشعر إنذاري قوي',
        'يرتفع في الالتهاب الحاد',
        'إعطاء الألبومين لتصحيح انخفاضه يُحسّن النتائج بوضوح'
      ],
      correct: 1,
      exp: 'الألبومين مفاعل طور حاد سلبي؛ هبوطه يعكس التسرّب الشعري وشدّة المرض لا التغذية. وألبومين ما قبل الجراحة يتنبّأ بقوة بالنتيجة (إنذاري). وإعطاؤه لتصحيح الانخفاض لا يُحسّن النتائج (غير سببي).'
    },
    {
      type: 'اختيار من متعدد', category: 'التقييم',
      q: 'أي مشعرين للخطر التغذوي يأخذان شدّة المرض والعوامل التغذوية معاً؟',
      options: ['MUST و Mini Nutritional Assessment', 'NRS-2002 و NUTRIC', 'SGA و BMI', 'DXA و الإيكو'],
      correct: 1,
      exp: 'NRS-2002 وNUTRIC فقط يدمجان شدّة المرض مع العوامل التغذوية. أما MUST والتقييم التغذوي المصغّر وشاشة التغذية حول العملية فتنظر للحالة التغذوية الحالية فقط.'
    },
    {
      type: 'اختيار من متعدد', category: 'الحاجات',
      q: 'الحاجة التقريبية للطاقة والبروتين عند المريض الجراحي النموذجي هي:',
      options: [
        '10 ك.حريرة/كغ/يوم و 0.5 غ بروتين/كغ',
        '25–30 ك.حريرة/كغ/يوم و 1.2–2 غ بروتين/كغ',
        '40–50 ك.حريرة/كغ/يوم و 3 غ بروتين/كغ',
        '60 ك.حريرة/كغ/يوم و 4 غ بروتين/كغ'
      ],
      correct: 1,
      exp: 'المريض الجراحي النموذجي: ~25–30 ك.حريرة/كغ/يوم و1.2–2 غ بروتين/كغ/يوم (يتدرّج البروتين مع حجم العملية؛ والحروق تحتاج 1.5–2.5 غ/كغ).'
    },
    {
      type: 'اختيار من متعدد', category: 'الحاجات',
      q: 'بخصوص التغذية الناقصة والإفراط بالتغذية عند المريض الحرج:',
      options: [
        'كلاهما آمن ولا يؤثّر في الوفيات',
        'التغذية إلى أقل من 70% من REE الحقيقي ترفع الوفيات، والإفراط أيضاً يرفع الوفيات وأيام المنفسة',
        'الإفراط يُحسّن فطام المنفسة',
        'التغذية الناقصة هي الأفضل دائماً'
      ],
      correct: 1,
      exp: 'التغذية الناقصة <70% من REE الحقيقي ↑الوفيات؛ والإفراط أيضاً ↑الوفيات و↑أيام المنفسة و↑مدّة الإقامة (والإفراط بالكربوهيدرات ↑CO₂ فيصعب الفطام). والهدف بين الطرفين.'
    },
    {
      type: 'اختيار من متعدد', category: 'الحاجات',
      q: 'في معادلة Harris–Benedict، أي حالة لها أعلى مُعامِل صرف طاقة (نحو 2.1)؟',
      options: ['عملية صغرى', 'دنف سرطاني', 'الأذية الحرارية الشديدة', 'مُلازم الفراش'],
      correct: 2,
      exp: 'الأذية الحرارية الشديدة (الحروق) لها مُعامِل ~2.1 — الأعلى. مقابل: عملية صغرى 1.2، رضّ هيكلي 1.35، إنتان كبير 1.6، دنف سرطاني 1.3–1.5.'
    },
    {
      type: 'صح/خطأ', category: 'التغذية المعوية',
      q: 'حسب ASPEN، عند مريض جراحي سبيله الهضمي يعمل ولا مضاد استطباب، التغذية المعوية مفضّلة على الوريدية.',
      options: ['صح', 'خطأ'],
      correct: 0,
      exp: 'صح. ASPEN تُفضّل المعوية: الوفيات متماثلة لكن المعوية تُعطي إنتانات أقل (منها إنتان القثطرة) وإقامة أقصر وكلفة أقل، وتحفظ سلامة الأمعاء وتُقلّل الانتقال الجرثومي.'
    },
    {
      type: 'اختيار من متعدد', category: 'التغذية المعوية',
      q: 'حسب «قاعدة 60%»، متى يُنتقَل من التغذية المعوية إلى التغذية الوريدية الكلية (TPN)؟',
      options: [
        'عند العجز عن تأمين ≥60% من هدف السعرات فموياً',
        'عند العجز عن تأمين ≥60% من هدف السعرات معوياً',
        'دائماً بعد 24 ساعة من الجراحة',
        'عند أي ارتفاع بسكر الدم'
      ],
      correct: 1,
      exp: 'العجز عن ≥60% فموياً → تغذية بالأنبوب؛ والعجز عن ≥60% معوياً → TPN. أي TPN حين لا تكفي المعوية لتأمين الطاقة والبروتين.'
    },
    {
      type: 'اختيار من متعدد', category: 'التغذية المعوية',
      q: 'أيٌّ يُعدّ مضاد استطباب للتغذية المعوية؟',
      options: [
        'مريض واعٍ بعد مفاغرة قولونية بسيطة',
        'انسداد أمعاء أو إقفار معوي أو عدم استقرار دموي شديد',
        'الحاجة لتغذية طويلة الأمد',
        'ارتفاع خفيف في سكر الدم'
      ],
      correct: 1,
      exp: 'مضادات الاستطباب: انقطاع استمرارية الأمعاء، انسداد، إقفار معوي، نزف هضمي شديد، انثقاب، إقياء/إسهال معند، عدم استقرار دموي شديد، التهاب بنكرياس حاد مُصدِّم، SBS، سوء امتصاص.'
    },
    {
      type: 'اختيار من متعدد', category: 'الحرج',
      q: 'مريض في العناية بدأ بحاجة لرافعات وعائية متصاعدة. ما الأنسب للتغذية المعوية؟',
      options: [
        'الاستمرار بالتغذية المعوية الكاملة دون قلق',
        'إيقاف التغذية المعوية مؤقتاً لخطر الإقفار المساريقي غير الانسدادي',
        'مضاعفة معدّل التغذية لتعويض الكرب',
        'التحويل فوراً إلى تغذية جُرعية معدية كبيرة'
      ],
      correct: 1,
      exp: 'مع عدم الاستقرار الدموي أو بدء/تصعيد رافعات الضغط تُوقَف المعوية مؤقتاً (ضعف جريان الأمعاء → خطر إقفار مساريقي غير انسدادي). وتُعاد عند التحسّن وفطام الرافعات مع مراقبة لصيقة.'
    },
    {
      type: 'اختيار من متعدد', category: 'التغذية الوريدية',
      q: 'أخطر مضاعفة حادة للتغذية الوريدية الكلية (TPN) هي:',
      options: ['تشحّم الكبد (PNALD)', 'إنتان الدم المرتبط بالقثطرة المركزية (CLABSI)', 'فرط الشحوم الثلاثية', 'الإسهال'],
      correct: 1,
      exp: 'تُعطى TPN في الوريد المركزي → أخطر مضاعفة حادة هي إنتان الدم المرتبط بالقثطرة؛ والعناية العقيمة الصارمة بالخط ضرورية. وPNALD اختلاط مزمن خاصة في الأمد الطويل.'
    },
    {
      type: 'اختيار من متعدد', category: 'إعادة التغذية',
      q: 'السمة المخبرية المميِّزة لمتلازمة إعادة التغذية، وأهم تدخّل وقائي قبل البدء:',
      options: [
        'فرط فوسفات الدم — وإعطاء الحديد',
        'نقص فوسفات الدم — وإعطاء الثيامين قبل التغذية',
        'فرط صوديوم الدم — وتقييد البوتاسيوم',
        'فرط كالسيوم الدم — وإعطاء فيتامين D'
      ],
      correct: 1,
      exp: 'السمة = نقص الفوسفات (مع نقص بوتاسيوم ومغنيزيوم) لأن اندفاع الإنسولين يدفعها داخل الخلايا لإنتاج ATP. صحّح الشوارد قبل البدء، أعطِ الثيامين/فيتامينات B قبل التغذية، وابدأ بـ10 ك.حريرة/كغ/يوم بتدرّج 4–7 أيام.'
    },
    {
      type: 'اختيار من متعدد', category: 'حسب العملية',
      q: 'مريضة بعد تكميم معدي (sleeve gastrectomy). ما العوز الغذائي الأكثر ارتباطاً بهذه العملية؟',
      options: ['عوز فيتامين B12', 'عوز فيتامين C', 'فرط فيتامين A', 'عوز الصوديوم'],
      correct: 0,
      exp: 'القعر المعدي يصنع العامل الداخلي اللازم لامتصاص B12 في اللفائفي؛ وتدبيس/استئصال الانحناء الكبير في التكميم ↓العامل الداخلي → عوز B12 (شحوب، تعب، فقر دم ضخم الأرومات). أما الربط/RYGB فأكثر ارتباطاً بعوز الحديد.'
    },
    {
      type: 'اختيار من متعدد', category: 'حسب العملية',
      q: 'بخصوص الناسور المعوي الجلدي، أي عبارة صحيحة؟',
      options: [
        'التغذية المعوية الكاملة دائماً هي الخيار الأول',
        'TPN مُفضَّل لأنه يزيد معدّل الإغلاق العفوي دون زيادة الوفيات؛ لكن الناسور البعيد أو منخفض النتاج (<200 مل/يوم) يمكن تجربة المعوية فيه',
        'يُمنع أي شكل من التغذية',
        'لا حاجة لضبط الإنتان قبل الجراحة'
      ],
      correct: 1,
      exp: 'TPN مُفضَّل (↑الإغلاق العفوي بلا ↑وفيات). والجراحة المكثّفة بعد ضبط الإنتان وتحديد المسار ودعم TPN. والاستثناء: ناسور بعيد أو منخفض النتاج (<200 مل/يوم) → يمكن تجربة المعوية مع مراقبة النتاج.'
    },
    {
      type: 'اختيار من متعدد', category: 'حسب المرض',
      q: 'مريض بقصور كبدي واعتلال دماغي كبدي. ما التوصية الحالية حول البروتين؟',
      options: [
        'تقييد البروتين بشدّة لمنع الاعتلال الدماغي',
        'عدم تقييد البروتين (خطر سوء التغذية) وإعطاء 1.2–1.5 غ/كغ/يوم',
        'إيقاف البروتين كلياً',
        'إعطاء 4 غ/كغ/يوم'
      ],
      correct: 1,
      exp: 'رغم أن الاعتلال الدماغي ناجم عن ارتفاع الأمونيا، لم يعُد يُنصح بتقييد البروتين (خطر سوء التغذية) → أعطِ 1.2–1.5 غ/كغ/يوم. والحَبَن يُدبَّر بتقييد الصوديوم والمدرّات (± بزل)، مع تعويض البوتاسيوم/المغنيزيوم/الزنك.'
    },
    {
      type: 'اختيار من متعدد', category: 'حسب المرض',
      q: 'في الإنتان الشديد، إعطاء كمية زائدة من الكربوهيدرات يرفع الحاصل التنفّسي (RQ) نحو 1.0. ما النتيجة السريرية المهمّة؟',
      options: [
        'تسهيل فطام المنفسة',
        'زيادة إنتاج CO₂ فيصعب فطام المنفسة',
        'خفض استهلاك الأكسجين',
        'لا أثر تنفّسي إطلاقاً'
      ],
      correct: 1,
      exp: 'الكربوهيدرات الصرف RQ=1.0 والدهن RQ=0.7؛ والإفراط بالكربوهيدرات ↑إنتاج CO₂ فيصعب فطام المنفسة في المريض الحرج. لكن خفض الكربوهيدرات بحذر لأن الحمية عالية الدهن (خاصة أوميغا‑6) قد تُخاطر بأذية رئة.'
    },
    {
      type: 'اختيار من متعدد', category: 'حسب العملية',
      q: 'ما أقلّ طول من الأمعاء الدقيقة لازم تقريباً لتفادي سوء الامتصاص (حسب وجود الصمام اللفائفي الأعوري)؟',
      options: ['25–50 سم', '75–125 سم', '200–250 سم', '300 سم'],
      correct: 1,
      exp: 'يلزم تقريباً 75–125 سم من الأمعاء الدقيقة لتفادي سوء الامتصاص، ويعتمد ذلك على وجود الصمام اللفائفي الأعوري. ومتلازمة الأمعاء القصيرة عادةً <200 سم متبقٍّ؛ والعوز المزمن إن <100 سم بلا الصمام أو 50–75 سم معه.'
    },
    {
      type: 'اختيار من متعدد', category: 'حسب العملية',
      q: 'تحويل الأمعاء الدقيقة القريبة (كما في JIB وBPD وBPD-DS وRYGB) يرفع خطر عوز أي مجموعة مغذّيات تُمتصّ باكراً؟',
      options: [
        'فيتامين C والصوديوم والبوتاسيوم',
        'الحديد وفيتامين D والنحاس والكالسيوم',
        'فيتامين K والمغنيزيوم فقط',
        'لا يتغيّر امتصاص أي مغذٍّ'
      ],
      correct: 1,
      exp: 'تحويل الأمعاء الدقيقة القريبة ↑عوز المغذّيات المُمتصّة باكراً: الحديد وفيتامين D والنحاس والكالسيوم. ومدى التحويل ∝ خطر العوز (JIB وBPD الأعلى خطراً؛ وBPD/BPD-DS تُنقص امتصاص الدهن ~70% → عوز فيتامينات منحلّة بالدهن).'
    },
    {
      type: 'صح/خطأ', category: 'الحرج',
      q: 'في المريض الحرج، تُربط التغذية الوريدية الباكرة بضمور مخاطية الأمعاء، بينما تحفظ التغذية المعوية الباكرة سلامة الأمعاء.',
      options: ['صح', 'خطأ'],
      correct: 0,
      exp: 'صح. التغذية الوريدية الباكرة ترتبط بضمور مخاطية الأمعاء، والمعوية الباكرة تحفظ السلامة وتُقلّل هزال العضل. وإرشاد ESICM 2017 يدعم المعوية الباكرة في أمراض حرجة متعدّدة (رضّ دماغي، التهاب بنكرياس حاد شديد، رضّ بطني، عناية عامة).'
    },
    {
      type: 'اختيار من متعدد', category: 'التقييم',
      q: 'لماذا يُعدّ البريألبومين مؤشّراً أحسّ للتبدّلات التغذوية قصيرة الأمد من الألبومين، وما القيد المهمّ عليه؟',
      options: [
        'لأن نصف عمره أطول (3 أسابيع) ولا يتأثّر بأي حالة',
        'لأن نصف عمره أقصر (~يومان)، لكنه يرتفع كاذباً في الخلل الكلوي',
        'لأنه لا يتأثّر بالالتهاب إطلاقاً',
        'لأنه يعكس مخزون الحديد مباشرةً'
      ],
      correct: 1,
      exp: 'نصف عمر البريألبومين ~يومان (مقابل ~3 أسابيع للألبومين) فهو أحسّ للتبدّلات قصيرة الأمد ومؤشّر أفضل للبروتين الحشوي في الحالات الحادة؛ لكنه يرتفع كاذباً في الخلل الكلوي. ويبقى كلاهما مفاعلَي طور حاد سلبيَّين، فلا يُعتمد مشعر منفرد.'
    }
  ]
};
