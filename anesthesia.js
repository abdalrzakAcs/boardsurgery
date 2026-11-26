/* ============================================================
   التخدير وتدبير الألم والتركين (Anesthesiology, Pain Management & Sedation)
   المصدر: Sabiston Textbook of Surgery, 22nd ed., Chapter 20
   المؤلفون: Aditi Balakrishna, Monica Bhutiani, Christina J. Hayhurst
   ------------------------------------------------------------
   تغطية كاملة لكل أقسام الفصل وكل حقيقة فيه — بلا حذف ولا اختصار —
   بصياغة منظّمة (نوطة/جداول) من إنشائي، لا نسخ حرفي. ثنائية اللغة.
   ============================================================ */
window.LECTURE_DATA = {
  meta: {
    pageTitle: 'التخدير وتدبير الألم والتركين — تغطية كاملة — البورد الجراحي',
    brand: 'M Y · E X A M S',
    title: 'التخدير وتدبير الألم والتركين — تغطية كاملة',
    subtitle: 'Anesthesiology, Pain & Sedation · Sabiston فصل 20 · Balakrishna, Bhutiani & Hayhurst',
    metaItems: [
      { icon: '💉', text: 'فصل 20 — كامل' },
      { icon: '📊', text: 'كل الأقسام والجداول والصناديق' },
      { icon: '🌐', text: 'إنكليزي ↔ عربي' }
    ],
    footer: {
      brand: 'M Y · E X A M S',
      line1: 'منصة تحضير البورد الجراحي',
      line2: 'المصدر: Sabiston Textbook of Surgery, 22nd ed., Ch.20 — تغطية كاملة مُعاد صياغتها للأغراض التعليمية'
    }
  },

  tabs: [
    { id: 'intro',        icon: '📌', label: { en: 'Intro & Principles', ar: 'مقدمة ومبادئ' } },
    { id: 'inhalational', icon: '💨', label: { en: 'Inhalational Agents', ar: 'المخدّرات الاستنشاقية' } },
    { id: 'iv',           icon: '💉', label: { en: 'IV Agents & Opioids', ar: 'الوريدية والأفيونات' } },
    { id: 'nmb',          icon: '💪', label: { en: 'Neuromuscular Blockers', ar: 'المُرخيات العضلية' } },
    { id: 'machine',      icon: '🛠️', label: { en: 'Machine & Monitoring', ar: 'الجهاز والمراقبة' } },
    { id: 'preop',        icon: '📋', label: { en: 'Preop Evaluation', ar: 'التقييم قبل التخدير' } },
    { id: 'airway',       icon: '🫁', label: { en: 'Airway & General', ar: 'الطريق الهوائي والعام' } },
    { id: 'regional',     icon: '🦵', label: { en: 'Regional & Local', ar: 'الناحي والموضعي' } },
    { id: 'neuraxial',    icon: '🩻', label: { en: 'Spinal / Epidural', ar: 'الشوكي / فوق الجافية' } },
    { id: 'sedation',     icon: '🌙', label: { en: 'Sedation & PACU', ar: 'التركين والإفاقة' } },
    { id: 'complications',icon: '⚠️', label: { en: 'Postop Complications', ar: 'مضاعفات ما بعد العملية' } },
    { id: 'pain',         icon: '💊', label: { en: 'Acute Pain', ar: 'الألم الحاد' } },
    { id: 'special',      icon: '🧩', label: { en: 'Special Pain Patients', ar: 'مرضى ألم خاصون' } },
    { id: 'quiz',         icon: '📝', label: { en: 'Question Bank', ar: 'بنك الأسئلة' } }
  ],

  keypoints: {
    center: { en: 'Anesthesiology (full)', ar: 'التخدير (كامل)' },
    branches: [
      { icon: '💨', title: { en: 'Inhalational & MAC', ar: 'الاستنشاقية وMAC' }, items: [
        { en: 'MAC = % preventing movement in 50%; ↑MAC = less potent. Halothane 0.75% (most potent), desflurane 6%, N₂O 104%', ar: 'MAC = % يمنع الحركة لدى 50%؛ ↑MAC = أقل فاعلية. هالوثان 0.75% (الأقوى)، ديسفلوران 6%، N₂O 104%' },
        { en: 'Low blood/gas solubility → fast on/off (N₂O, desflurane); all trigger MH except N₂O', ar: 'انحلالية دم/غاز منخفضة → بدء/زوال سريع (N₂O، ديسفلوران)؛ كلها تُحرّض MH عدا N₂O' }
      ]},
      { icon: '💉', title: { en: 'IV agents', ar: 'الأدوية الوريدية' }, items: [
        { en: 'Propofol (hypotension, antiemetic); etomidate (stable, adrenal suppression); ketamine (↑BP/HR, bronchodilator)', ar: 'بروبوفول (هبوط ضغط، مضاد قياء)؛ إيتوميديت (مستقر، كبت كظري)؛ كيتامين (↑ضغط/نبض، موسّع قصبات)' },
        { en: 'Opioids: μ-agonists; reduce MAC; blunt intubation response; ventilatory depression', ar: 'الأفيونات: ناهضات μ؛ تخفض MAC؛ تكبح استجابة التنبيب؛ تثبيط تنفّسي' }
      ]},
      { icon: '💪', title: { en: 'Muscle relaxants', ar: 'المُرخيات' }, items: [
        { en: 'Succinylcholine (depolarizing, 45–60 s, RSI); avoid in burns/paraplegia/MH (hyperkalemia)', ar: 'سكسينيل كولين (مُزيل استقطاب، 45–60 ثا، RSI)؛ يُتجنّب في الحروق/الشلل/MH (فرط بوتاسيوم)' },
        { en: 'Nondepolarizing: TOF >0.9 = adequate recovery; reverse with neostigmine or sugammadex (steroidals)', ar: 'غير مُزيلة: TOF >0.9 = تعافٍ كافٍ؛ تُعكَس بنيوستيغمين أو سوغاماديكس (الستيرويدية)' }
      ]},
      { icon: '🦵', title: { en: 'Regional / LAST', ar: 'الناحي / LAST' }, items: [
        { en: 'Esters vs amides; block Na⁺ channels; bupivacaine cardiotoxic (↑QRS)', ar: 'إسترات مقابل أميدات؛ تحصر قنوات Na⁺؛ بوبيفاكائين سامّ للقلب (↑QRS)' },
        { en: 'LAST → stop, ABCs, 20% lipid 1.5 mL/kg bolus then 0.25 mL/kg/min; ↓epinephrine dose', ar: 'LAST → إيقاف، إنعاش، مستحلب دهون 20% 1.5 مل/كغ ثم 0.25 مل/كغ/د؛ ↓جرعة الأدرينالين' }
      ]},
      { icon: '🔥', title: { en: 'MH & complications', ar: 'MH والمضاعفات' }, items: [
        { en: 'MH: volatiles + succinylcholine → ↑EtCO₂ (earliest), rigidity, hyperthermia → DANTROLENE', ar: 'MH: الطيّارة + سكسينيل كولين → ↑EtCO₂ (الأبكر)، تيبّس، فرط حرارة → دانترولين' },
        { en: 'PONV, hypothermia, delirium, hypoxemia, postop visual loss (prone/cardiac)', ar: 'PONV، انخفاض حرارة، هذيان، نقص أكسجة، فقد بصر بعد العملية (انبطاح/قلب)' }
      ]},
      { icon: '💊', title: { en: 'Acute pain', ar: 'الألم الحاد' }, items: [
        { en: 'Nociception: transduction→transmission→modulation→perception; multimodal opioid-sparing', ar: 'الاستقبال الألمي: تحويل→نقل→تعديل→إدراك؛ متعدّد الوسائط مقتّر للأفيونات' },
        { en: 'IV PCA (no routine basal); neuraxial (morphine hydrophilic→late resp depr); NSAIDs/ketamine/α₂', ar: 'PCA وريدي (لا أساس روتيني)؛ ناحي محوري (مورفين محبّ للماء→تثبيط تنفّسي متأخّر)؛ NSAIDs/كيتامين/α₂' }
      ]}
    ]
  },

  sections: [
    /* ===================== 1) المقدمة والمبادئ الدوائية ===================== */
    {
      id: 'intro',
      title: { en: 'Introduction & Pharmacologic Principles', ar: 'المقدمة والمبادئ الدوائية' },
      intro: { en: 'Source: Sabiston 22e, Ch.20 — Introduction & Pharmacologic Principles.', ar: 'المصدر: Sabiston ط22، فصل 20 — المقدمة والمبادئ الدوائية.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `The first public ether anesthetic in <strong>1846</strong> launched modern anesthesiology. For the following century, anesthesia-related death and morbidity stayed unacceptably high because of primitive equipment, hazardous drugs, and absent monitoring. Recent decades brought rapid pharmacologic and technologic gains: <strong>shorter-acting drugs with fewer side effects</strong>; machines with safety interlocks that block hypoxic gas mixtures and ventilators that deliver precise respiratory support; vaporizers giving accurate doses; advanced airway devices for difficult airways; ultrasound that enabled safer nerve blocks, vascular access, and point-of-care diagnosis/monitoring; plus in-circuit O2 analyzers, capnometers, pulse oximeters, and vapor-specific analyzers.`,
            ar: `أطلق أول تخدير إيثيري علني عام <strong>1846</strong> عصر التخدير الحديث. وعلى مدى القرن التالي بقيت وفيات التخدير ومراضته مرتفعةً بشكل غير مقبول بسبب التجهيزات البدائية والأدوية الخطرة وغياب المراقبة. ثم جلبت العقود الأخيرة قفزات دوائية وتقنية سريعة: <strong>أدوية أقصر مفعولاً وأقل آثاراً جانبية</strong>؛ أجهزة بمأمونات تمنع خلطات الغاز ناقصة الأكسجين ومنفّسات تعطي دعماً تنفّسياً دقيقاً؛ مبخّرات تعطي جرعات دقيقة؛ أدوات طريق هوائي متقدّمة للطرق الصعبة؛ تصوير بالأمواج فوق الصوتية أتاح حصارات عصبية ووصولاً وعائياً أأمن وتشخيصاً/مراقبةً عند السرير؛ إضافةً إلى محلّلات O2 داخل الدارة، ومقاييس CO2، ومقاييس التأكسج النبضي، ومحلّلات البخار النوعية.`
          }
        },
        {
          type: 'paragraph',
          html: {
            en: `<strong>Pharmacologic strategy then vs now:</strong> early practice used a single drug (ether, chloroform) to achieve all anesthetic end points — hypnosis, immobility, amnesia, analgesia. The modern approach is <strong>"balanced"</strong>: medications plus techniques (neuraxial/regional) reach the goals while minimizing each intervention's side-effect burden. Most anesthesiologists <strong>induce with IV drugs</strong> and <strong>maintain with inhalational or IV agents</strong>, supplemented by analgesics, anxiolytics, and paralytics.`,
            ar: `<strong>الاستراتيجية الدوائية قديماً مقابل حديثاً:</strong> اعتمدت الممارسة الباكرة دواءً واحداً (إيثير، كلوروفورم) لتحقيق كل غايات التخدير — تنويم، عدم حركة، فقد ذاكرة، تسكين. أما المقاربة الحديثة فهي <strong>«متوازنة»</strong>: أدوية + تقنيات (محورية عصبية/ناحية) تبلغ الأهداف مع تقليل عبء الآثار الجانبية لكل تدخّل. ومعظم أطباء التخدير <strong>يُحدثون بأدوية وريدية</strong> و<strong>يُصينون بعوامل استنشاقية أو وريدية</strong>، مدعومةً بمسكّنات ومزيلات قلق ومُرخيات.`
          }
        },
        {
          type: 'info-box', variant: 'success',
          html: {
            en: `<strong>The four components of general anesthesia:</strong> (1) <strong>amnesia</strong> (hypnosis), (2) <strong>analgesia</strong>, (3) <strong>inhibition of noxious reflexes</strong>, and (4) <strong>skeletal muscle relaxation</strong> — usually achieved by combining IV anesthetics/analgesics, inhalational agents, and (often) muscle relaxants.`,
            ar: `<strong>مكوّنات التخدير العام الأربعة:</strong> (1) <strong>فقد الذاكرة</strong> (التنويم)، (2) <strong>التسكين</strong>، (3) <strong>كبت المنعكسات المؤذية</strong>، (4) <strong>إرخاء العضلات الهيكلية</strong> — وتتحقّق عادةً بدمج مخدّرات/مسكّنات وريدية، وعوامل استنشاقية، و(غالباً) مُرخيات عضلية.`
          }
        }
      ]
    },

    /* ===================== 2) المخدّرات الاستنشاقية ===================== */
    {
      id: 'inhalational',
      title: { en: 'Inhalational Agents', ar: 'المخدّرات الاستنشاقية' },
      intro: { en: 'Source: Sabiston 22e, Ch.20 — Inhalational Agents (Tables 20.1, 20.2).', ar: 'المصدر: Sabiston ط22، فصل 20 — المخدّرات الاستنشاقية (جدولا 20.1 و20.2).' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Inhalational anesthetics enter the blood at the <strong>alveolar–capillary interface</strong> and act on CNS receptors (exact mechanism unknown). <strong>Volatile</strong> agents are liquids at room temperature that evaporate to be delivered as gas. The originals (ether, chloroform, nitrous oxide) were limited: ether had notoriously slow onset/emergence (yet alone could give unconsciousness, amnesia, analgesia, immobility); chloroform caused hepatic toxicity and occasional fatal arrhythmias and fell out of use. Modern <strong>fluorinated ethers</strong> — isoflurane, sevoflurane, desflurane — allow rapid induction/emergence; halothane and enflurane were common formerly but have largely been abandoned. <strong>In susceptible patients, volatile agents trigger malignant hyperthermia (MH)</strong>: sustained skeletal-muscle contraction gives a hypermetabolic crisis with severe metabolic acidosis, hyperthermia, rhabdomyolysis, and multisystem organ failure.`,
            ar: `تدخل المخدّرات الاستنشاقية الدمَ عند <strong>السطح السنخي–الشعري</strong> وتؤثّر في مستقبلات الجملة العصبية المركزية (الآلية الدقيقة مجهولة). والعوامل <strong>الطيّارة</strong> سوائل بحرارة الغرفة تتبخّر لتُعطى كغاز. وكانت الأصلية (إيثير، كلوروفورم، أكسيد النتروز) محدودة: الإيثير بطيء البدء/الإفاقة سيئ السمعة (مع أنه وحده يعطي فقد وعي وذاكرة وتسكيناً وعدم حركة)؛ والكلوروفورم سبّب سمّية كبدية ولانظميات قاتلة عرَضية فهُجر. أما <strong>الإيثرات المفلورة</strong> الحديثة — إيزوفلوران، سيفوفلوران، ديسفلوران — فتتيح حثاً/إفاقة سريعين؛ والهالوثان والإنفلوران كانا شائعين سابقاً لكن هُجرا إلى حدّ كبير. و<strong>لدى المؤهَّبين تُحرّض العوامل الطيّارة فرط الحرارة الخبيث (MH)</strong>: تقلّص هيكلي مستمر يُحدِث أزمة فرط استقلاب مع حُماض استقلابي شديد وفرط حرارة وانحلال ربيدات وفشل أعضاء متعدّد.`
          }
        },
        {
          type: 'card', highlight: true, hy: '★★ المقياسان: الانحلالية وMAC',
          title: { en: 'Two key measures: blood/gas solubility & MAC', ar: 'المقياسان المفتاحيان: انحلالية الدم/الغاز وMAC' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Blood/gas solubility coefficient</strong> = uptake of agent by blood. <strong>Lower</strong> solubility means <strong>faster</strong> induction and emergence (nitrous oxide, desflurane). <strong>High</strong> solubility (halothane) means slow induction/emergence. Isoflurane & sevoflurane are intermediate.', ar: '<strong>معامل انحلالية الدم/الغاز</strong> = مقدار التقاط الدم للعامل. الانحلالية <strong>الأدنى</strong> تعني حثاً وإفاقة <strong>أسرع</strong> (أكسيد النتروز، ديسفلوران). والانحلالية <strong>العالية</strong> (هالوثان) تعني حثاً/إفاقة بطيئين. والإيزوفلوران والسيفوفلوران وسطيّان.' },
              { en: '<strong>MAC (minimum alveolar concentration)</strong> = the volume-percentage of vaporized agent at which <strong>50% of patients do not move</strong> to surgical stimulus at normal atmospheric pressure. <strong>Higher MAC = less potent.</strong> Halothane is the most potent (MAC 0.75%); desflurane the least potent hydrocarbon agent (MAC 6%).', ar: '<strong>MAC (التركيز السنخي الأدنى)</strong> = النسبة الحجمية% للعامل المتبخّر التي عندها <strong>لا يتحرّك 50% من المرضى</strong> للمنبّه الجراحي بضغط جوي طبيعي. و<strong>ارتفاع MAC = فاعلية أقل.</strong> الهالوثان الأقوى (MAC 0.75%)؛ والديسفلوران الأضعف بين العوامل الهيدروكربونية (MAC 6%).' },
              { en: '<strong>Pungency</strong> matters: low-pungency agents (halothane, sevoflurane) do not irritate the airway and are suitable for <strong>inhalational induction</strong> (preserves spontaneous breathing; no IV needed, common in pediatrics). Desflurane is highly irritating, so not for inhalational induction. All volatiles vasodilate and cause <strong>dose-dependent myocardial depression</strong>.', ar: '<strong>اللذوعة (الرائحة)</strong> مهمّة: العوامل قليلة اللذوعة (هالوثان، سيفوفلوران) لا تُهيّج الطريق الهوائي وتصلح لـ<strong>الحثّ الاستنشاقي</strong> (يحفظ التنفّس العفوي؛ بلا وريد، شائع عند الأطفال). والديسفلوران شديد التهييج فلا يصلح للحثّ الاستنشاقي. وكل الطيّارة موسّعات وعائية وتُحدِث <strong>تثبيطاً قلبياً معتمداً على الجرعة</strong>.' }
            ]},
            { type: 'info-box', variant: 'warning', html: {
              en: `<strong>Environmental note:</strong> all inhaled anesthetics are greenhouse gases that directly harm the ozone layer, so judicious use is advocated. When exposed to <strong>desiccated CO2 absorbent</strong>, volatiles are partly converted to <strong>carbon monoxide</strong>; turning gas flow off on idle machines (which otherwise desiccates the absorbent) reduces CO production.`,
              ar: `<strong>ملاحظة بيئية:</strong> كل المخدّرات المستنشقة غازات دفيئة تؤذي طبقة الأوزون مباشرةً، لذا يُنصح بالاستعمال الرشيد. وعند تعرّضها لـ<strong>ماصّ CO2 مُجفَّف</strong> تتحوّل العوامل الطيّارة جزئياً إلى <strong>أول أكسيد الكربون</strong>؛ وإطفاء جريان الغاز في الأجهزة الخاملة (الذي يُجفّف الماصّ وإلا) يقلّل إنتاج CO.`
            }}
          ]
        },
        {
          type: 'table', hy: '★ خصائص العوامل الاستنشاقية (جدول 20.1)',
          caption: { en: 'Characteristics of inhalational agents', ar: 'خصائص العوامل الاستنشاقية' },
          headers: [ { en: 'Agent', ar: 'العامل' }, { en: 'Potency', ar: 'الفاعلية' }, { en: 'Induction/Emergence', ar: 'الحثّ/الإفاقة' }, { en: 'Inhalational induction?', ar: 'حثّ استنشاقي؟' }, { en: 'Metabolized', ar: 'الاستقلاب' } ],
          rows: [
            [ { en: 'Nitrous oxide', ar: 'أكسيد النتروز' }, { en: 'Weak (MAC 104%)', ar: 'ضعيف (MAC 104%)' }, { en: 'Fast', ar: 'سريع' }, { en: 'Insufficient alone', ar: 'غير كافٍ وحده' }, { en: 'Minimal', ar: 'ضئيل' } ],
            [ { en: 'Isoflurane', ar: 'إيزوفلوران' }, { en: 'Potent', ar: 'قوي' }, { en: 'Medium', ar: 'متوسّط' }, { en: 'Not suitable (pungent)', ar: 'غير مناسب (لذوع)' }, { en: '<2%', ar: '<2%' } ],
            [ { en: 'Sevoflurane', ar: 'سيفوفلوران' }, { en: 'Potent', ar: 'قوي' }, { en: 'Rapid', ar: 'سريع' }, { en: 'Suitable', ar: 'مناسب' }, { en: '<5%', ar: '<5%' } ],
            [ { en: 'Desflurane', ar: 'ديسفلوران' }, { en: 'Potent (MAC 6%)', ar: 'قوي (MAC 6%)' }, { en: 'Rapid', ar: 'سريع' }, { en: 'Not suitable (pungent)', ar: 'غير مناسب (لذوع)' }, { en: '0.02%', ar: '0.02%' } ],
            [ { en: 'Halothane', ar: 'هالوثان' }, { en: 'Most potent (MAC 0.75%)', ar: 'الأقوى (MAC 0.75%)' }, { en: 'Medium', ar: 'متوسّط' }, { en: 'Suitable', ar: 'مناسب' }, { en: '>20%', ar: '>20%' } ],
            [ { en: 'Enflurane', ar: 'إنفلوران' }, { en: 'Potent', ar: 'قوي' }, { en: 'Medium', ar: 'متوسّط' }, { en: 'Not suitable', ar: 'غير مناسب' }, { en: '<10%', ar: '<10%' } ],
            [ { en: 'Diethyl ether', ar: 'إيثير ثنائي الإيثيل' }, { en: 'Potent', ar: 'قوي' }, { en: 'Very slow', ar: 'بطيء جداً' }, { en: 'Suitable', ar: 'مناسب' }, { en: '40%', ar: '40%' } ]
          ]
        },
        {
          type: 'table', hy: '★ التأثيرات القلبية الرئوية (جدول 20.2)',
          caption: { en: 'Cardiopulmonary effects of inhalational anesthetics', ar: 'التأثيرات القلبية الرئوية للمخدّرات الاستنشاقية' },
          headers: [ { en: 'Agent', ar: 'العامل' }, { en: 'Blood pressure', ar: 'ضغط الدم' }, { en: 'Heart rate', ar: 'النبض' }, { en: 'Cardiac output', ar: 'النتاج القلبي' }, { en: 'Catecholamine sensitization', ar: 'تحسّس للكاتيكولامينات' }, { en: 'Ventilatory depression', ar: 'تثبيط تنفّسي' }, { en: 'Bronchodilation', ar: 'توسيع قصبي' } ],
          rows: [
            [ { en: 'Nitrous oxide', ar: 'أكسيد النتروز' }, { en: 'Little effect', ar: 'أثر قليل' }, { en: 'Little effect', ar: 'أثر قليل' }, { en: 'Little effect', ar: 'أثر قليل' }, { en: 'No', ar: 'لا' }, { en: 'Minimal', ar: 'ضئيل' }, { en: 'No', ar: 'لا' } ],
            [ { en: 'Isoflurane', ar: 'إيزوفلوران' }, { en: 'Moderate dose-dependent decrease', ar: 'نقص متوسّط معتمد على الجرعة' }, { en: 'Variable increase', ar: 'ارتفاع متغيّر' }, { en: 'Minimal decrease', ar: 'نقص ضئيل' }, { en: 'Minimal', ar: 'ضئيل' }, { en: 'Marked dose-dependent decrease', ar: 'نقص ملحوظ معتمد على الجرعة' }, { en: 'Moderate', ar: 'متوسّط' } ],
            [ { en: 'Sevoflurane', ar: 'سيفوفلوران' }, { en: 'Moderate dose-dependent decrease', ar: 'نقص متوسّط معتمد على الجرعة' }, { en: 'Little effect', ar: 'أثر قليل' }, { en: 'Moderate dose-dependent decrease', ar: 'نقص متوسّط معتمد على الجرعة' }, { en: 'Minimal', ar: 'ضئيل' }, { en: 'Moderate dose-dependent decrease', ar: 'نقص متوسّط معتمد على الجرعة' }, { en: 'Moderate', ar: 'متوسّط' } ],
            [ { en: 'Desflurane', ar: 'ديسفلوران' }, { en: 'Minimal decrease', ar: 'نقص ضئيل' }, { en: 'Marked increase if conc. raised fast', ar: 'ارتفاع ملحوظ إن رُفع التركيز سريعاً' }, { en: 'Minimal decrease', ar: 'نقص ضئيل' }, { en: 'Minimal', ar: 'ضئيل' }, { en: 'Marked dose-dependent decrease', ar: 'نقص ملحوظ معتمد على الجرعة' }, { en: 'Moderate', ar: 'متوسّط' } ],
            [ { en: 'Halothane', ar: 'هالوثان' }, { en: 'Marked dose-dependent decrease', ar: 'نقص ملحوظ معتمد على الجرعة' }, { en: 'Moderate decrease', ar: 'نقص متوسّط' }, { en: 'Marked dose-dependent decrease', ar: 'نقص ملحوظ معتمد على الجرعة' }, { en: 'Marked', ar: 'ملحوظ' }, { en: 'Moderate dose-dependent decrease', ar: 'نقص متوسّط معتمد على الجرعة' }, { en: 'Moderate', ar: 'متوسّط' } ],
            [ { en: 'Enflurane', ar: 'إنفلوران' }, { en: 'Marked dose-dependent decrease', ar: 'نقص ملحوظ معتمد على الجرعة' }, { en: 'Moderate decrease', ar: 'نقص متوسّط' }, { en: 'Moderate dose-dependent decrease', ar: 'نقص متوسّط معتمد على الجرعة' }, { en: 'Moderate', ar: 'متوسّط' }, { en: 'Moderate dose-dependent decrease', ar: 'نقص متوسّط معتمد على الجرعة' }, { en: 'Minimal', ar: 'ضئيل' } ]
          ]
        },
        {
          type: 'compare-grid', hy: '★ مقارنة العوامل الطيّارة',
          cards: [
            { variant: 'acute', title: { en: 'Isoflurane', ar: 'إيزوفلوران' }, blocks: [{ type: 'paragraph', html: {
              en: `FDA-approved 1979; replaced halothane and is still common (generic, cheap). Pungent, so not for inhalational induction. Vs older agents: less reduction in cardiac output, less catecholamine sensitization, minimal metabolism, but causes <strong>vasodilation & hypotension</strong>. Variable <strong>tachycardia</strong> can raise myocardial O2 demand (watch in CAD). Causes <strong>cerebral vasodilation, raising CBF & ICP</strong>, but lowers cerebral metabolic rate (CMRO2).`,
              ar: `اعتُمد FDA عام 1979؛ أزاح الهالوثان وما زال شائعاً (جنيس، رخيص). لذوع فلا يصلح للحثّ الاستنشاقي. مقارنةً بالأقدم: نقص أقل في النتاج القلبي، تحسّس كاتيكولاميني أقل، استقلاب ضئيل، لكنه يُحدِث <strong>توسّعاً وعائياً وهبوط ضغط</strong>. و<strong>التسرّع القلبي</strong> المتغيّر قد يرفع طلب O2 القلبي (احذر في الداء الإكليلي). ويُحدِث <strong>توسّعاً وعائياً دماغياً يرفع CBF وICP</strong>، مع خفض معدّل الاستقلاب الدماغي (CMRO2).`
            } }] },
            { variant: 'chronic', title: { en: 'Sevoflurane & Desflurane', ar: 'سيفوفلوران وديسفلوران' }, blocks: [{ type: 'paragraph', html: {
              en: `<strong>Sevoflurane:</strong> low solubility for rapid on/off; <strong>pleasant, ideal for inhalational induction</strong>; potent <strong>bronchodilator</strong> (good in bronchospasm); vasodilation/hypotension but minimal conduction effects; raises CBF/ICP, lowers CMRO2. Theoretical "<strong>compound A</strong>" (from soda-lime/Baralyme) was nephrotoxic in animals but never clinically significant in humans — the forming enzyme (<strong>β-lyase</strong>) is roughly <strong>8–30× more active in rat than human kidney</strong>, and many modern absorbers lack soda-lime/Baralyme. <strong>Desflurane:</strong> very insoluble for the quickest on/off; needs a <strong>special heated/pressurized vaporizer</strong> (boiling point near room temp); pungent (no inhalational induction); <strong>rapid rise in inspired conc. causes tachycardia & hypertension</strong>.`,
              ar: `<strong>سيفوفلوران:</strong> انحلالية منخفضة لبدء/زوال سريع؛ <strong>طيّب الرائحة، مثالي للحثّ الاستنشاقي</strong>؛ <strong>موسّع قصبات</strong> قوي (جيد في التشنّج القصبي)؛ توسّع/هبوط ضغط مع آثار توصيلية ضئيلة؛ يرفع CBF/ICP، ويخفض CMRO2. و«<strong>المركّب A</strong>» النظري (من الجير الصودي/Baralyme) كان سامّاً كلوياً في الحيوان لكنه بلا أهمية سريرية في الإنسان — فالإنزيم المُكوِّن له (<strong>β-lyase</strong>) أنشط في كلية الجرذ منه في كلية الإنسان بنحو <strong>8–30 مرة</strong>، وكثير من الماصّات الحديثة بلا جير صودي/Baralyme. <strong>ديسفلوران:</strong> قليل الانحلالية جداً للأسرع بدءاً/زوالاً؛ يحتاج <strong>مبخّراً خاصاً مُسخَّناً/مضغوطاً</strong> (درجة غليانه قرب حرارة الغرفة)؛ لذوع (لا حثّ استنشاقي)؛ <strong>رفع التركيز الشهيقي سريعاً يُحدِث تسرّع قلب وارتفاع ضغط</strong>.`
            } }] }
          ]
        },
        {
          type: 'card', hy: '★ أكسيد النتروز (N2O)',
          title: { en: 'Nitrous oxide', ar: 'أكسيد النتروز (N2O)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'A <strong>gas</strong> (not volatile) at normal pressure, given by inhalation for over 150 years. <strong>Not an MH trigger.</strong> Minimal effect on respiration/hemodynamics; low blood solubility for rapid onset/emergence.', ar: '<strong>غاز</strong> (لا طيّار) بالضغط الطبيعي، يُعطى استنشاقاً لأكثر من 150 سنة. <strong>ليس مُحرّضاً لـMH.</strong> أثر ضئيل على التنفّس/الديناميكا الدموية؛ انحلالية دم منخفضة لبدء/إفاقة سريعين.' },
              { en: '<strong>MAC 104% at sea level</strong>, so it cannot be used alone (would create a hypoxic mixture). Combined with a potent volatile because <strong>MACs are additive</strong> (0.5 MAC N2O + 0.5 MAC sevoflurane = 1 MAC), lowering the volatile dose, side effects, and cost and speeding induction/emergence. Some <strong>NMDA antagonism gives analgesia</strong> (used by laboring parturients).', ar: '<strong>MAC 104% عند سطح البحر</strong>، فلا يُستخدم وحده (يُنشئ خلطة ناقصة الأكسجين). يُمزَج بعامل طيّار قوي لأن <strong>قيم MAC تُجمَع</strong> (0.5 MAC نتروز + 0.5 MAC سيفوفلوران = 1 MAC)، فيخفض جرعة الطيّار وآثاره وتكلفته ويسرّع الحثّ/الإفاقة. وله بعض <strong>مناهضة NMDA تعطي تسكيناً</strong> (تستعمله الحوامل أثناء المخاض).' },
              { en: '<strong>Key problem:</strong> ~30x more soluble than nitrogen, so it diffuses into closed gas spaces faster than nitrogen leaves, raising volume & pressure. <strong>Contraindicated</strong> in pneumothorax, small-bowel obstruction, middle-ear surgery, and retinal surgery with intraocular gas; avoided by some in air-embolism-risk cases and laparoscopy (accumulates in pneumoperitoneum; periodic venting helps).', ar: '<strong>المشكلة الأساسية:</strong> أكثر انحلالاً من النتروجين بنحو 30 مرة، فينتشر داخل الفراغات الغازية المغلقة أسرع من خروج النتروجين، فيرفع الحجم والضغط. <strong>مضاد استطباب</strong> في الريح الصدرية، انسداد الأمعاء الدقيقة، جراحة الأذن الوسطى، وجراحة الشبكية مع فقاعة غاز داخل العين؛ ويتجنّبه بعضهم في حالات خطر الصمّة الهوائية وتنظير البطن (يتراكم في النفاخ البريتواني؛ التنفيس الدوري يفيد).' },
              { en: '<strong>ENIGMA (2007):</strong> 70% N2O in surgeries over 2 h led to more postop complications & severe PONV. <strong>ENIGMA II (2014):</strong> no rise in death, cardiovascular events, or wound infection in high-risk patients; severe PONV higher (15% vs 11%) but controlled by prophylaxis, and no PONV difference if exposure under 1 h; 1-year follow-up showed no rise in long-term morbidity/mortality.', ar: '<strong>تجربة ENIGMA (2007):</strong> 70% نتروز في عمليات تتجاوز ساعتين أدّى إلى اختلاطات أكثر وPONV شديد أكثر. <strong>ENIGMA II (2014):</strong> لا ارتفاع في الوفيات أو الأحداث القلبية الوعائية أو خمج الجرح لدى عالي الخطورة؛ والـPONV الشديد أعلى (15% مقابل 11%) لكنه يُضبط بالوقاية، ولا فرق في PONV إن كان التعرّض دون ساعة؛ ومتابعة سنة لم تُظهر ارتفاعاً في المراضة/الوفيات بعيدة المدى.' }
            ]}
          ]
        }
      ]
    },
    /* ===================== 3) الأدوية الوريدية والأفيونات ===================== */
    {
      id: 'iv',
      title: { en: 'Intravenous Agents & Opioids', ar: 'الأدوية الوريدية والأفيونات' },
      intro: { en: 'Source: Sabiston 22e, Ch.20 — Intravenous Agents (Table 20.3) & Opioids.', ar: 'المصدر: Sabiston ط22، فصل 20 — الأدوية الوريدية (جدول 20.3) والأفيونات.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `IV agents are indispensable: used mainly for <strong>induction</strong> and as part of multidrug <strong>total IV anesthesia (TIVA)</strong>. IV induction is rapid, pleasant, and safe for most, but each drug carries hazards in specific settings. <strong>Propofol is the most widely used induction agent in the US.</strong>`,
            ar: `الأدوية الوريدية لا غنى عنها: تُستعمل أساساً لـ<strong>الحثّ</strong> وكجزء من <strong>التخدير الوريدي الكامل (TIVA)</strong> متعدّد الأدوية. والحثّ الوريدي سريع ومريح وآمن لمعظم المرضى، لكن لكل دواء مخاطره في سياقات معيّنة. و<strong>البروبوفول هو الأوسع استعمالاً للحثّ في أمريكا.</strong>`
          }
        },
        {
          type: 'table', hy: '★★ أدوية الحثّ الوريدية (جدول 20.3)',
          caption: { en: 'IV induction agents — dose, cautions, indications', ar: 'أدوية الحثّ الوريدية — الجرعة والتحذيرات والاستطبابات' },
          headers: [ { en: 'Agent', ar: 'الدواء' }, { en: 'Dose (mg/kg)', ar: 'الجرعة (ملغ/كغ)' }, { en: 'Comments / side effects', ar: 'ملاحظات / آثار جانبية' }, { en: 'Caution / indication', ar: 'الحذر / الاستطباب' } ],
          rows: [
            [ { en: 'Ketamine', ar: 'كيتامين' }, '1–2', { en: 'Good bronchodilator; analgesic at subinduction doses; psychotropic effects (benzodiazepines help)', ar: 'موسّع قصبات جيد؛ مسكّن بجرعات تحت الحثّ؛ آثار نفسية (تساعدها البنزوديازيبينات)' }, { en: 'Caution: CAD, severe hypovolemia. Use: RSI in asthmatics; shock (reduced dose)', ar: 'حذر: داء إكليلي، نقص حجم شديد. استعمال: RSI في الربو؛ الصدمة (جرعة مخفّضة)' } ],
            [ { en: 'Propofol', ar: 'بروبوفول' }, '1–2', { en: 'Burns on injection; good bronchodilator; low PONV', ar: 'يلسع عند الحقن؛ موسّع قصبات جيد؛ PONV منخفض' }, { en: 'Caution: CAD, hypovolemia. Use: outpatients; asthmatics', ar: 'حذر: داء إكليلي، نقص حجم. استعمال: المرضى العياديون (الجراحة النهارية/outpatients)؛ الربو' } ],
            [ { en: 'Etomidate', ar: 'إيتوميديت' }, '0.1–0.3', { en: 'Cardiovascularly stable; burns on injection; spontaneous movement (myoclonus); adrenal suppression', ar: 'مستقر قلبياً وعائياً؛ يلسع عند الحقن؛ حركة عفوية (رمع عضلي)؛ كبت كظري' }, { en: 'Caution: hypovolemia. Use: cardiac contractile dysfunction; shock (reduced dose)', ar: 'حذر: نقص حجم. استعمال: خلل انقباض قلبي؛ الصدمة (جرعة مخفّضة)' } ],
            [ { en: 'Midazolam', ar: 'ميدازولام' }, '0.15–0.3', { en: 'Relatively stable hemodynamics; potent amnesia; synergistic ventilatory depression with opioids', ar: 'ديناميكا دموية مستقرة نسبياً؛ فقد ذاكرة قوي؛ تثبيط تنفّسي تآزري مع الأفيونات' }, { en: 'Caution: hypovolemia. Use: cardiac dysfunction (usually with opioids)', ar: 'حذر: نقص حجم. استعمال: خلل قلبي (عادةً مع الأفيونات)' } ]
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ البروبوفول',
          title: { en: 'Propofol', ar: 'بروبوفول' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Short-acting; <strong>smooth, nausea-free emergence</strong>. Mechanism likely <strong>GABA agonism</strong>. Small doses for brief-procedure sedation (e.g., eye blocks), as a TIVA infusion, and for endoscopy/ICU sedation. <strong>Mainstay of TIVA</strong>, favored in severe-PONV patients (attenuates PONV, even at subhypnotic doses with other antiemetics).', ar: 'قصير المفعول؛ <strong>إفاقة سلسة بلا غثيان</strong>. الآلية على الأرجح <strong>مناهضة GABA</strong>. جرعات صغيرة لتركين الإجراءات القصيرة (مثل حصارات العين)، كتسريب TIVA، ولتركين التنظير/العناية المركّزة. و<strong>عماد TIVA</strong>، مفضّل في مرضى PONV الشديد (يخفّف PONV حتى بجرعات تحت التنويمية مع مضادات قياء أخرى).' },
              { en: 'Potent <strong>bronchodilator</strong>; <strong>lowers ICP & CMRO2</strong> (favored in head injury); <strong>anticonvulsant</strong> (useful in seizures).', ar: 'موسّع <strong>قصبات</strong> قوي؛ <strong>يخفض ICP وCMRO2</strong> (مفضّل في رضّ الرأس)؛ <strong>مضاد اختلاج</strong> (مفيد في النوب).' },
              { en: '<strong>Limitations:</strong> pain on injection, hypotension, respiratory depression. Use cautiously in hypovolemia or poor hypotension tolerance (severe CAD/valvular disease), and only by airway-trained providers. Rare: hypertriglyceridemia & pancreatitis (prolonged use); extremely rare but possibly fatal <strong>propofol infusion syndrome</strong> (mitochondrial dysfunction, metabolic acidosis, circulatory collapse).', ar: '<strong>المحدّدات:</strong> ألم الحقن، هبوط ضغط، تثبيط تنفّسي. يُستعمل بحذر في نقص الحجم أو سوء تحمّل الهبوط (داء إكليلي/صمّامي شديد)، وفقط من قِبل مدرَّبين على الطريق الهوائي. نادراً: فرط ثلاثيات الغليسريد والتهاب البنكرياس (الاستعمال المطوّل)؛ ونادر جداً لكن قد يكون مميتاً <strong>متلازمة تسريب البروبوفول</strong> (خلل ميتوكوندري، حُماض استقلابي، انهيار دوراني).' }
            ]}
          ]
        },
        {
          type: 'compare-grid', hy: '★ كيتامين · إيتوميديت · ميدازولام · ميثوهيكسيتال',
          cards: [
            { variant: 'acute', title: { en: 'Ketamine', ar: 'كيتامين' }, blocks: [{ type: 'paragraph', html: {
              en: `Produces a <strong>dissociative state via NMDA antagonism</strong>. The <strong>only IV induction agent that raises BP & HR</strong> (sympathetic stimulation); can be given <strong>IM</strong> in agitated patients without IV access. Cardioexcitation usually dominates, but it has <strong>direct cardiac depression</strong> that can show if sympathetic tone is exhausted (hemorrhagic shock). Excellent <strong>bronchodilator</strong>; <strong>least respiratory depression</strong> and preserves airway reflexes/spontaneous breathing. Causes <strong>copious oropharyngeal secretions</strong> (coadminister glycopyrrolate). Theoretically raises ICP/CBF (classically avoided in intracranial hemorrhage, but now often used even in TBI). Strong <strong>analgesia</strong>; dysphoria/nightmares attenuated by a pre-dose benzodiazepine.`,
              ar: `يُحدِث <strong>حالة انفصالية عبر مناهضة NMDA</strong>. و<strong>الوحيد من أدوية الحثّ الذي يرفع الضغط والنبض</strong> (تنبيه ودّي)؛ يمكن إعطاؤه <strong>عضلياً</strong> في الهائجين دون وصول وريدي. التنبيه القلبي يغلب عادةً، لكن له <strong>تثبيط قلبي مباشر</strong> قد يظهر إن استُنفِدت المقوّية الودّية (صدمة نزفية). موسّع <strong>قصبات</strong> ممتاز؛ <strong>أقل تثبيط تنفّسي</strong> ويحفظ المنعكسات الهوائية/التنفّس العفوي. يُحدِث <strong>مفرزات بلعومية فموية غزيرة</strong> (شارِك غليكوبيرولات). يرفع ICP/CBF نظرياً (يُتجنّب تقليدياً في النزف داخل القحف، لكنه يُستعمل الآن غالباً حتى في رضّ الدماغ). <strong>تسكين</strong> قوي؛ ويُخفَّف العسر النفسي/الكوابيس بجرعة بنزوديازيبين مسبقة.`
            } }] },
            { variant: 'chronic', title: { en: 'Etomidate · Midazolam · Methohexital', ar: 'إيتوميديت · ميدازولام · ميثوهيكسيتال' }, blocks: [{ type: 'paragraph', html: {
              en: `<strong>Etomidate</strong> (imidazole): minimal hemodynamic change, so chosen in cardiovascular disease/severe hypovolemia; rapid on/off; no apnea; lowers ICP/CMRO2 (good in head injury). Drawbacks: <strong>burning injection, high PONV, myoclonus, adrenal suppression</strong> (inhibits 11β-hydroxylase) — possibly worsens mortality in the critically ill, but a single dose in healthy patients is likely benign. <strong>Midazolam</strong> (short benzodiazepine): adjunct before induction (anxiolysis, amnesia); respiratory depression (esp. with opioids); paradoxical agitation; rarely an induction agent (0.25–0.35 mg/kg) but causes prolonged effect. <strong>Methohexital</strong> (oxybarbiturate, GABA agonist): rapid onset/redistribution; <strong>activates seizure foci, preferred for ECT</strong>; vasodilation, respiratory depression, injection pain, myoclonus.`,
              ar: `<strong>إيتوميديت</strong> (إيميدازول): تغيّر دموي ضئيل، فيُختار في الداء القلبي الوعائي/نقص الحجم الشديد؛ بدء/زوال سريع؛ بلا انقطاع نفس؛ يخفض ICP/CMRO2 (جيد في رضّ الرأس). مساوئ: <strong>لسع الحقن، PONV عالٍ، رمع عضلي، كبت كظري</strong> (يثبّط 11β-هيدروكسيلاز) — قد يزيد الوفيات في الحرجين، لكن جرعة واحدة في الأصحّاء غالباً سليمة. <strong>ميدازولام</strong> (بنزوديازيبين قصير): مساعِد قبل الحثّ (إزالة قلق، فقد ذاكرة)؛ تثبيط تنفّسي (خاصة مع الأفيونات)؛ هياج تناقضي؛ نادراً دواء حثّ (0.25–0.35 ملغ/كغ) لكنه يُطيل المفعول. <strong>ميثوهيكسيتال</strong> (أوكسي باربيتورات، مناهض GABA): بدء/إعادة توزّع سريع؛ <strong>يُنشّط بؤر الصرع، مفضّل للمعالجة بالصدمة الكهربائية</strong>؛ توسّع وعائي، تثبيط تنفّسي، ألم حقن، رمع عضلي.`
            } }] }
          ]
        },
        {
          type: 'card', hy: '★ الأفيونات في التخدير',
          title: { en: 'Opioids', ar: 'الأفيونات' },
          blocks: [
            { type: 'paragraph', html: {
              en: `Given to most patients under general anesthesia and many under regional/local. As part of a multifaceted anesthetic they give <strong>profound analgesia via μ-receptor agonism</strong> and minimal cardiac depression; downsides are <strong>ventilatory depression</strong> and inconsistent hypnosis/amnesia (provided by other agents).`,
              ar: `تُعطى لمعظم مرضى التخدير العام وكثير من مرضى الناحي/الموضعي. وضمن تخدير متعدّد الأوجه تعطي <strong>تسكيناً عميقاً عبر مناهضة مستقبل μ</strong> وتثبيطاً قلبياً ضئيلاً؛ ومساوئها <strong>التثبيط التنفّسي</strong> والتنويم/فقد الذاكرة غير الثابتين (يوفّرهما غيرها).`
            }},
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Why popular (4 reasons):</strong> ① effective analgesia extending into early recovery and smoothing awakening; ② <strong>reduce volatile MAC</strong>; ③ blunt hypertension/tachycardia from intubation & incision; ④ at <strong>10–20× the analgesic dose</strong> act as near-complete anesthetics (hypnosis + amnesia + analgesia) — used in cardiac surgery; also added to epidural/intrathecal local anesthetics to improve block quality.', ar: '<strong>لماذا شائعة (4 أسباب):</strong> (1) تسكين فعّال يمتدّ للإفاقة الباكرة ويُنعّم الاستيقاظ؛ (2) <strong>تخفض MAC الطيّار</strong>؛ (3) تكبح ارتفاع الضغط/التسرّع من التنبيب والشقّ؛ (4) بـ<strong>10–20 ضعف الجرعة المسكّنة</strong> تعمل كمخدّرات شبه كاملة (تنويم + فقد ذاكرة + تسكين) — تُستعمل في جراحة القلب؛ وتُضاف لمخدّر فوق الجافية/داخل القراب الموضعي لتحسين جودة الحصار.' },
              { en: '<strong>Agents:</strong> <em>Fentanyl</em> — short-acting synthetic, common for induction/maintenance. <em>Hydromorphone & morphine</em> — cheap, intermediate-acting, for maintenance & postop analgesia. <em>Sufentanil & alfentanil</em> — potent, good as infusions. <em>Remifentanil</em> — esterase-metabolized, ultra-short, no accumulation (but possible hyperalgesia). <em>Methadone</em> — long-acting μ-agonist that also acts at NMDA and alters serotonin/norepinephrine reuptake; effective in big painful cases (posterior spinal fusion); concerns about long duration & variable kinetics.', ar: '<strong>الأدوية:</strong> <em>فنتانيل</em> — صنعي قصير المفعول، شائع للحثّ/الصيانة. <em>هيدرومورفون ومورفين</em> — رخيصان، متوسّطا المفعول، للصيانة والتسكين بعد العملية. <em>سوفنتانيل وألفنتانيل</em> — قويّان، جيّدان كتسريب. <em>ريميفنتانيل</em> — يُستقلَب بالإستيرازات، قصير جداً، بلا تراكم (لكن فرط ألم ممكن). <em>ميثادون</em> — ناهض μ طويل المفعول يعمل أيضاً على NMDA ويُغيّر إعادة قبط السيروتونين/النورأدرينالين؛ فعّال في الحالات الكبيرة المؤلمة (الدمج الشوكي الخلفي)؛ مع مخاوف من طول المدة وحركيّته المتغيّرة.' },
              { en: '<strong>Drawbacks:</strong> PONV, decreased gastric motility, pruritus, dependence with prolonged use, and hyperalgesia. Research explores opioid-sparing/opioid-free anesthesia, yet a 61,249-patient cohort found <strong>more intraoperative fentanyl/hydromorphone associated with less PACU pain & opioid need, fewer new chronic-pain diagnoses at 3 months, and less new persistent opioid use</strong> (unclear if any effective analgesic strategy would do the same).', ar: '<strong>المساوئ:</strong> PONV، نقص حركية المعدة، حكّة، اعتماد مع الاستعمال المطوّل، وفرط ألم. والبحث يستكشف تخديراً مقتّراً للأفيونات/خالياً منها، لكن دراسة قوامها 61,249 مريضاً وجدت أن <strong>زيادة الفنتانيل/الهيدرومورفون داخل العملية ارتبطت بألم وحاجة أفيونية أقل في الإفاقة، وتشخيصات ألم مزمن جديدة أقل عند 3 أشهر، واستعمال أفيوني مستمر جديد أقل</strong> (غير واضح إن كانت أي استراتيجية تسكين فعّالة تفعل المثل).' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 4) المُرخيات العضلية ===================== */
    {
      id: 'nmb',
      title: { en: 'Neuromuscular Blockers', ar: 'المُرخيات العضلية' },
      intro: { en: 'Source: Sabiston 22e, Ch.20 — Neuromuscular Blockers (Table 20.4) & reversal.', ar: 'المصدر: Sabiston ط22، فصل 20 — المُرخيات العضلية (جدول 20.4) والعكس.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Paralytics give a still field, easier tissue handling, and (during intubation) open vocal cords for smooth tube passage. Before modern relaxants, these conditions needed excessive volatile dosing → more hypotension and side effects. Two classes: <strong>depolarizing (noncompetitive)</strong> and <strong>nondepolarizing (competitive)</strong>. Depolarizers agonize neuromuscular-junction cholinergic receptors → initial contractions (<strong>fasciculations</strong>) then profound relaxation. Nondepolarizers compete with acetylcholine and prevent depolarization; block magnitude depends on acetylcholine availability, drug concentration, and receptor affinity.`,
            ar: `المُرخيات تعطي حقلاً جراحياً ساكناً (بلا حركة) ومعالجة نسيجية أسهل و(أثناء التنبيب) تفتح الحبال الصوتية لمرور الأنبوب بسلاسة. وقبل المُرخيات الحديثة كانت هذه الظروف تحتاج جرعات طيّارة مفرطة → هبوط ضغط وآثار أكثر. وهناك صنفان: <strong>مُزيلة الاستقطاب (غير تنافسية)</strong> و<strong>غير مُزيلة الاستقطاب (تنافسية)</strong>. مُزيلة الاستقطاب تُنشّط المستقبلات الكولينية في الموصل العضلي العصبي → تقلّصات أولية (<strong>تحزُّمات عضلية / fasciculations</strong>) ثم إرخاء عميق. وغير المُزيلة تنافس الأستيل كولين وتمنع إزالة الاستقطاب؛ ويعتمد مقدار الحصار على توفّر الأستيل كولين وتركيز الدواء وأُلفة المستقبل (affinity).`
          }
        },
        {
          type: 'card', highlight: true, hy: '★★ السكسينيل كولين',
          title: { en: 'Succinylcholine (the only depolarizing agent)', ar: 'السكسينيل كولين (الوحيد مُزيل الاستقطاب)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Popular for intubation: <strong>rapid onset (45–60 s)</strong> and short duration as a bolus → facilitates intubation in aspiration risk. Metabolized by <strong>plasma pseudocholinesterase</strong> (except patients with atypical/absent enzyme). Recovery begins ~3 min, so a failed intubation can be mask-ventilated until breathing resumes — but a patient who <strong>cannot</strong> be mask-ventilated will likely desaturate before spontaneous breathing returns. Can be given <strong>IM</strong> (e.g., laryngospasm during inhalational induction with no IV).', ar: 'شائع للتنبيب: <strong>بدء سريع (45–60 ثانية)</strong> ومدة قصيرة كجرعة دفعية → يسهّل التنبيب عند خطر الاستنشاق. يُستقلَب بـ<strong>الكولينستيراز الكاذب البلازمي</strong> (عدا مرضى الإنزيم اللانمطي/الغائب). يبدأ التعافي بعد ~3 دقائق، فالتنبيب الفاشل يمكن تهويته بالقناع حتى يعود التنفّس — لكن من <strong>لا</strong> يمكن تهويته بالقناع سيهبط تأكسجه قبل عودة التنفّس العفوي. ويمكن إعطاؤه <strong>عضلياً</strong> (مثلاً تشنّج الحنجرة أثناء الحثّ الاستنشاقي بلا وريد).' },
              { en: 'Not for prolonged relaxation: high cumulative doses cause unpredictable <strong>phase II blockade</strong> (keep sedated/monitored until recovery). <strong>Hazards:</strong> severe life-threatening <strong>hyperkalemia</strong> in burns, paraplegia, quadriplegia (abnormal extrajunctional receptors release intracellular K⁺); <strong>triggers MH</strong> (alone or with a volatile — avoid in muscular dystrophy or MH family history); <strong>severe bradycardia</strong>, especially in children (muscarinic sinus-node stimulation); postoperative <strong>myalgias</strong> from fasciculations (a "defasciculating" small nondepolarizer dose is under study).', ar: 'لا يصلح للإرخاء المطوّل: الجرعات التراكمية العالية تُحدِث <strong>حصاراً من الطور الثاني</strong> غير متوقّع (أبقِه مركَّناً/مراقَباً حتى التعافي). <strong>المخاطر:</strong> <strong>فرط بوتاسيوم</strong> شديد مهدّد للحياة في الحروق والشلل النصفي والرباعي (مستقبلات خارج موصلية شاذة تُطلق K⁺ داخل الخلوي)؛ <strong>يُحرّض MH</strong> (وحده أو مع طيّار — يُتجنّب في الحثل العضلي أو قصة عائلية لـMH)؛ <strong>بطء قلب شديد</strong> خاصة عند الأطفال (تنبيه مسكاريني للعقدة الجيبية)؛ و<strong>آلام عضلية</strong> بعد العملية من التحزُّمات العضلية (fasciculations) (جرعة صغيرة مُزيلة للتحزُّم/مضادة للتحزُّم من غير مُزيل قيد الدراسة).' }
            ]}
          ]
        },
        {
          type: 'table', hy: '★ المُرخيات غير المُزيلة (جدول 20.4)',
          caption: { en: 'Nondepolarizing neuromuscular blockers', ar: 'المُرخيات العضلية غير المُزيلة للاستقطاب' },
          headers: [ { en: 'Drug', ar: 'الدواء' }, { en: 'Duration', ar: 'المدة' }, { en: 'Intubating dose (mg/kg)', ar: 'جرعة التنبيب (ملغ/كغ)' }, { en: 'Clearance / notes', ar: 'التصفية / ملاحظات' } ],
          rows: [
            [ { en: 'Rocuronium', ar: 'روكورونيوم' }, { en: 'Intermediate (30–45 min)', ar: 'متوسّط (30–45 د)' }, '0.6–1.0', { en: 'Biliary (some renal); intubation in 3 min, or 45 s if dose doubled (RSI without succinylcholine)', ar: 'صفراوي (بعض كلوي)؛ تنبيب خلال 3 د، أو 45 ثا إن تُضاعفت الجرعة (RSI دون سكسينيل كولين)' } ],
            [ { en: 'Cisatracurium', ar: 'سيس أتراكوريوم' }, { en: 'Intermediate', ar: 'متوسّط' }, '0.15–0.2', { en: 'Hofmann elimination (plasma enzymatic) — predictable in hepatic/renal dysfunction & infusions', ar: 'إزالة هوفمان (إنزيمية بلازمية) — متوقّعة في الخلل الكبدي/الكلوي والتسريب' } ],
            [ { en: 'Vecuronium', ar: 'فيكورونيوم' }, { en: 'Intermediate', ar: 'متوسّط' }, '0.1–0.2', { en: 'Like rocuronium but longer onset & more potent', ar: 'كالروكورونيوم لكن بدء أطول وأقوى' } ],
            [ { en: 'Mivacurium', ar: 'ميفاكوريوم' }, { en: 'Short', ar: 'قصير' }, '0.15–0.2', { en: 'Short-acting nondepolarizer', ar: 'غير مُزيل قصير المفعول' } ],
            [ { en: 'Pancuronium', ar: 'بانكورونيوم' }, { en: 'Long', ar: 'طويل' }, '0.08–0.12', { en: 'Long-acting', ar: 'طويل المفعول' } ],
            [ { en: 'Tubocurarine', ar: 'توبوكورارين' }, { en: 'Long', ar: 'طويل' }, '0.5–0.6', { en: 'Historical long-acting agent', ar: 'عامل تاريخي طويل المفعول' } ]
          ]
        },
        {
          type: 'info-box', variant: 'success', hy: '★ ED50 وED95 (تتمة جدول 20.4)',
          html: {
            en: `Beyond intubating doses, Table 20.4 also lists each agent's <strong>potency as ED50 and ED95</strong> — the dose producing surgical relaxation in <strong>50%</strong> (ED50) and in <strong>95%</strong> (ED95) of patients, respectively. For <strong>rocuronium</strong> these are roughly <strong>ED50 ≈ 0.147 mg/kg and ED95 ≈ 0.305 mg/kg</strong>; the more potent steroidal and benzylisoquinolinium agents (vecuronium, pancuronium, cisatracurium, tubocurarine) have correspondingly smaller ED50/ED95 values. A lower ED95 simply means a smaller milligram-per-kilogram dose is needed for reliable relaxation — i.e. the drug is more potent — which is why intubating doses (set higher than the surgical-relaxation ED95) differ so much between agents.`,
            ar: `إضافةً إلى جرعات التنبيب، يذكر الجدول 20.4 أيضاً <strong>فاعلية كل عامل بدلالة ED50 وED95</strong> — أي الجرعة التي تُحدِث إرخاءً جراحياً لدى <strong>50%</strong> (ED50) ولدى <strong>95%</strong> (ED95) من المرضى على التوالي. وللـ<strong>روكورونيوم</strong> تبلغ هذه القيم تقريباً <strong>ED50 ≈ 0.147 ملغ/كغ وED95 ≈ 0.305 ملغ/كغ</strong>؛ أما العوامل الأقوى من الستيرويدية والبنزيل أيزوكينولينية (فيكورونيوم، بانكورونيوم، سيس أتراكوريوم، توبوكورارين) فلها قيم ED50/ED95 أصغر بما يتناسب مع قوّتها. وكون ED95 أدنى يعني ببساطة أن جرعة أقل بالملغ/كغ تكفي لإرخاء موثوق — أي أن الدواء أقوى — وهذا يفسّر تباين جرعات التنبيب (المُختارة أعلى من ED95 للإرخاء الجراحي) بين العوامل.`
          }
        },
        {
          type: 'card', hy: '★ مبادئ جرعنة غير المُزيلة (خمس نقاط)',
          title: { en: 'Dosing principles (5 key points)', ar: 'مبادئ الجرعنة (خمس نقاط مفتاحية)' },
          blocks: [
            { type: 'ordered-list', items: [
              { en: 'Paralysis <strong>masks inadequate anesthesia</strong> — awareness claims are >2× more frequent with intraoperative relaxants.', ar: 'الإرخاء <strong>يحجب التخدير غير الكافي</strong> — دعاوى الوعي أكثر بأكثر من الضعف مع المُرخيات داخل العملية.' },
              { en: 'Intubation needs <strong>higher doses than surgical relaxation</strong> → if a nondepolarizer is used only after intubation, smaller doses suffice.', ar: 'التنبيب يحتاج <strong>جرعات أعلى من الإرخاء الجراحي</strong> → إن استُعمل غير المُزيل بعد التنبيب فقط، تكفي جرعات أصغر.' },
              { en: 'Other drugs <strong>potentiate</strong> nondepolarizers: succinylcholine (pre-intubation) lowers later requirements; potent volatiles potentiate dose-dependently (desflurane ~20% more than isoflurane for vecuronium).', ar: 'أدوية أخرى <strong>تعزّز</strong> غير المُزيلة: السكسينيل كولين (قبل التنبيب) يخفض الحاجة اللاحقة؛ والطيّارة القوية تعزّز بحسب الجرعة (الديسفلوران أكثر بنحو 20% من الإيزوفلوران للفيكورونيوم).' },
              { en: '<strong>Individual responses vary widely</strong> — both markedly increased and decreased block vs expected.', ar: '<strong>الاستجابات الفردية متفاوتة جداً</strong> — حصار أعلى وأدنى بكثير من المتوقّع.' },
              { en: '<strong>Subtle residual block is dangerous</strong> — quantified by the <strong>train-of-four (TOF) ratio</strong>: four pulses at 0.5-s intervals to the <strong>ulnar nerve (gold standard) → adductor pollicis</strong>; the 4th/1st twitch ratio. <strong>TOF >0.90 = adequate recovery.</strong> Residual block → postop pulmonary complications (hypoxia to reintubation/ICU). Clinical signs (head lift, hand grip) are inferior to quantitative monitoring; normal tidal volumes can occur with significant block (diaphragm recovers before airway-protective muscles).', ar: '<strong>الحصار المتبقّي الخفيّ خطر</strong> — يُقاس بـ<strong>نسبة سلسلة الأربع (TOF)</strong>: أربع نبضات بفواصل 0.5 ثا على <strong>العصب الزندي (المعيار الذهبي) → المُقرّبة الإبهامية</strong>؛ نسبة النفضة الرابعة/الأولى. <strong>TOF >0.90 = تعافٍ كافٍ.</strong> والحصار المتبقّي → اختلاطات رئوية بعد العملية (نقص أكسجة حتى إعادة التنبيب/العناية). والعلامات السريرية (رفع الرأس، قبضة اليد) أدنى من المراقبة الكمّية؛ وقد تظهر حجوم تنفّسية طبيعية مع حصار مهمّ (الحجاب يتعافى قبل عضلات حماية الطريق الهوائي).' }
            ]}
          ]
        },
        {
          type: 'compare-grid', hy: '★ عكس الحصار العضلي',
          cards: [
            { variant: 'chronic', title: { en: 'Anticholinesterases', ar: 'مضادات الكولينستيراز' }, blocks: [{ type: 'paragraph', html: {
              en: `Historically, nondepolarizers are reversed with an <strong>anticholinesterase (neostigmine or edrophonium)</strong> plus <strong>atropine or glycopyrrolate</strong> to counter muscarinic effects (bradycardia, GI). This frees acetylcholine to compete at the receptor; success depends on block depth and reversal dose. <strong>If block is too dense, it cannot be reversed</strong> — must wait for twitches. Peak reversal can take up to <strong>15 min</strong>; confirm complete reversal by quantitative TOF before extubation.`,
              ar: `تاريخياً تُعكَس غير المُزيلة بـ<strong>مضاد كولينستيراز (نيوستيغمين أو إدروفونيوم)</strong> مع <strong>أتروبين أو غليكوبيرولات</strong> لمواجهة الآثار المسكارينية (بطء قلب، هضمي). فيتحرّر الأستيل كولين لينافس على المستقبل؛ والنجاح يتعلّق بعمق الحصار وجرعة العكس. و<strong>إن كان الحصار كثيفاً جداً تعذّر عكسه</strong> — يجب انتظار عودة النفضات. وقد يبلغ ذروة العكس حتى <strong>15 دقيقة</strong>؛ وأكّد العكس الكامل بـTOF كمّي قبل نزع الأنبوب.`
            } }] },
            { variant: 'acute', title: { en: 'Sugammadex', ar: 'سوغاماديكس' }, blocks: [{ type: 'paragraph', html: {
              en: `A <strong>cyclodextrin that directly binds steroidal nondepolarizers (rocuronium, vecuronium)</strong> — <strong>cannot reverse cisatracurium</strong>. Rapidly reverses block and avoids muscarinic side effects. Dose is based on <strong>block depth</strong>, so a twitch monitor is still needed. Vs neostigmine in abdominal surgery, sugammadex <strong>eliminated residual block in the PACU and shortened time to OR-readiness</strong>.`,
              ar: `<strong>سيكلودكسترين يرتبط مباشرةً بغير المُزيلة الستيرويدية (روكورونيوم، فيكورونيوم)</strong> — <strong>لا يعكس السيس أتراكوريوم</strong>. يعكس الحصار سريعاً ويتجنّب الآثار المسكارينية. والجرعة بحسب <strong>عمق الحصار</strong>، فيبقى مرقاب النفضات لازماً. ومقابل النيوستيغمين في جراحة البطن، <strong>أزال السوغاماديكس الحصار المتبقّي في الإفاقة وقصّر زمن الجاهزية لمغادرة غرفة العمليات</strong>.`
            } }] }
          ]
        }
      ]
    },
    /* ===================== 5) الجهاز والمراقبة ===================== */
    {
      id: 'machine',
      title: { en: 'Anesthesia Machine & Patient Monitoring', ar: 'جهاز التخدير ومراقبة المريض' },
      intro: { en: 'Source: Sabiston 22e, Ch.20 — Anesthesia Machine & Monitoring (Boxes 20.1, 20.2; ASA standards).', ar: 'المصدر: Sabiston ط22، فصل 20 — جهاز التخدير والمراقبة (صناديق 20.1 و20.2؛ معايير ASA).' },
      blocks: [
        {
          type: 'card', hy: '★ جهاز التخدير',
          title: { en: 'The anesthesia machine', ar: 'جهاز التخدير' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Primary functions: <strong>deliver respiratory support and volatile anesthetics</strong>. Modern machines add sophisticated ventilators and integrated monitors (O2 delivery, inspired/end-tidal gas concentrations, airway pressures, minute ventilation, fresh gas flows).', ar: 'الوظائف الأساسية: <strong>تقديم الدعم التنفّسي والمخدّرات الطيّارة</strong>. والأجهزة الحديثة تضيف منفّسات متطوّرة ومراقِبات مدمجة (إيصال O2، تراكيز الغاز الشهيقية/نهاية الزفير، ضغوط الطريق الهوائي، التهوية الدقيقة، جريانات الغاز الطازج).' },
              { en: 'Essential elements: <strong>gas sources (oxygen, nitrous oxide, air), flow meters, and a flow-proportioning device</strong>. Gases usually come from central <strong>H cylinders</strong>; backup <strong>E cylinders</strong> attach to the machine (especially for O2 if central supply fails).', ar: 'العناصر الجوهرية: <strong>مصادر الغاز (أكسجين، أكسيد نتروز، هواء)، مقاييس الجريان، وأداة تناسب الجريان</strong>. وتأتي الغازات عادةً من <strong>أسطوانات H</strong> مركزية؛ مع <strong>أسطوانات E</strong> احتياطية على الجهاز (خاصة للأكسجين إن فشل المصدر المركزي).' },
              { en: '<strong>Safety against hypoxic mixtures:</strong> "fail-safe" valves require oxygen-line pressurization before nitrous oxide can flow; flow-proportioning devices auto-reduce nitrous if oxygen flow falls below a safe level; an inspired-oxygen analyzer is a further safeguard. Integrated <strong>vaporizers</strong> deliver exact volatile doses, and monitors track inhaled/expired concentrations to gauge depth.', ar: '<strong>الأمان ضد الخلطات ناقصة الأكسجين:</strong> صمامات «المأمونية» تشترط ضغط خط الأكسجين قبل جريان أكسيد النتروز؛ وأدوات تناسب الجريان تخفض النتروز تلقائياً إن هبط جريان الأكسجين دون مستوى آمن؛ ومحلّل الأكسجين الشهيقي حماية إضافية. و<strong>المبخّرات</strong> المدمجة تعطي جرعات طيّارة دقيقة، والمراقِبات تتابع التراكيز الشهيقية/الزفيرية لتقدير العمق.' }
            ]}
          ]
        },
        {
          type: 'paragraph',
          html: {
            en: `<strong>Monitoring</strong> = observation/vigilance + instrumentation + data analysis + corrective action. Goal: detect physiologic abnormalities early before serious/irreversible injury. The reduction in anesthesia morbidity/mortality has paralleled modern monitoring. The <strong>ASA basic monitoring standards (updated 2020)</strong>: <strong>Standard I</strong> — a qualified provider continuously present, continuously monitoring and adjusting care; <strong>Standard II</strong> — continual assessment of <strong>oxygenation, ventilation, circulation, and temperature</strong>.`,
            ar: `<strong>المراقبة</strong> = ملاحظة/يقظة + أجهزة + تحليل بيانات + إجراء تصحيحي. الهدف: كشف الشذوذات الفيزيولوجية باكراً قبل أذية خطيرة/غير عكوسة. وقد توازى انخفاض مراضة/وفيات التخدير مع المراقبة الحديثة. و<strong>معايير المراقبة الأساسية لـASA (محدَّثة 2020)</strong>: <strong>المعيار I</strong> — وجود مزوّد مؤهَّل بشكل دائم يراقب الحالة ويعدّل الرعاية على نحو مستمرّ؛ <strong>المعيار II</strong> — تقييم مستمر لـ<strong>الأكسجة والتهوية والدوران والحرارة</strong>.`
          }
        },
        {
          type: 'table', hy: '★ معيار ASA II — المتطلّبات',
          caption: { en: 'ASA Standard II monitoring requirements', ar: 'متطلّبات المراقبة (معيار ASA II)' },
          headers: [ { en: 'Domain', ar: 'المجال' }, { en: 'Requirement', ar: 'المتطلَّب' } ],
          rows: [
            [ { en: 'Oxygenation', ar: 'الأكسجة' }, { en: 'Oxygen analyzer with low-O2 alarm during GA; quantitative blood oxygenation (pulse oximetry)', ar: 'محلّل أكسجين مع إنذار نقص O2 أثناء التخدير العام؛ تأكسج دم كمّي (مقياس التأكسج النبضي)' } ],
            [ { en: 'Ventilation', ar: 'التهوية' }, { en: 'Continual clinical evaluation + quantitative expired CO2 when feasible; confirm ETT/LMA by CO2 in expired gas; disconnection alarm during mechanical ventilation', ar: 'تقييم سريري مستمر + CO2 زفيري كمّي عند الإمكان؛ تأكيد الأنبوب/القناع الحنجري بـCO2 الزفيري؛ إنذار انفصال أثناء التهوية الآلية' } ],
            [ { en: 'Circulation', ar: 'الدوران' }, { en: 'ECG from induction until leaving the location; HR & BP at least every 5 min; another circulatory measure (plethysmography/oximetry, palpation, auscultation, or continuous electronic)', ar: 'تخطيط قلب من الحثّ حتى مغادرة المكان؛ نبض وضغط كل 5 دقائق على الأقل؛ مقياس دوراني آخر (تخطيط نبضي/تأكسج، جسّ، إصغاء، أو إلكتروني مستمر)' } ],
            [ { en: 'Temperature', ar: 'الحرارة' }, { en: 'Means of temperature evaluation readily available when changes are intended/expected', ar: 'وسيلة لتقييم الحرارة جاهزة عند توقّع/قصد تغيّرها' } ]
          ]
        },
        {
          type: 'card', hy: '★ الأكسجة والتهوية',
          title: { en: 'Oxygenation & ventilation monitoring', ar: 'مراقبة الأكسجة والتهوية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Pulse oximetry:</strong> oxygenated vs deoxygenated blood absorb/reflect red & infrared light differently → percent saturation. <strong>Accurate above ~80%</strong>; artifacts/inaccuracy from <strong>dark skin, dense nail polish, bright ambient light, poor digit perfusion</strong>.', ar: '<strong>مقياس التأكسج النبضي:</strong> الدم المؤكسَج وغير المؤكسَج يمتصّان/يعكسان الضوء الأحمر وتحت الأحمر بشكل مختلف → نسبة إشباع. <strong>دقيق فوق ~80%</strong>؛ مع تشويش/خطأ من <strong>البشرة الداكنة، طلاء الأظافر الكثيف، الضوء المحيطي الساطع، سوء تروية الإصبع</strong>.' },
              { en: '<strong>End-tidal CO2 (ETCO2):</strong> via special nasal cannula (spontaneous) or expired-gas analysis (intubated/LMA). With normal physiology, <strong>ETCO2 to PaCO2 gradient is 2–5 mmHg</strong>. The gradient reflects <strong>dead-space ventilation</strong>, which rises with decreased pulmonary blood flow (pulmonary/thrombo-embolism, low cardiac output) → ETCO2 falls with decreased cardiac output & pulmonary perfusion (also a perfusion monitor).', ar: '<strong>CO2 نهاية الزفير (ETCO2):</strong> عبر أنف خاصة (تنفّس عفوي) أو تحليل الغاز الزفيري (مُنبَّب/قناع حنجري). وبفيزيولوجيا طبيعية <strong>فرق ETCO2 عن PaCO2 يساوي 2–5 ملم زئبق</strong>. والفرق يعكس <strong>تهوية الفراغ الميت</strong> التي ترتفع بنقص الجريان الرئوي (صمّة رئوية/خثارية، نتاج قلبي منخفض) → ينخفض ETCO2 مع نقص النتاج القلبي والتروية الرئوية (فهو أيضاً مرقاب تروية).' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ الضغط · الحرارة · الشرياني',
          title: { en: 'Blood pressure, temperature & arterial lines', ar: 'الضغط والحرارة والخطوط الشريانية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Blood pressure</strong> required in all anesthetics; noninvasive oscillometric for most. <strong>Invasive arterial line</strong> indications: wide BP swings expected, frequent blood gases/labs, continuous BP in significant end-organ dysfunction or high-risk surgery, and when noninvasive is inadequate (morbid obesity/irregular limbs, LVAD with no pulse).', ar: '<strong>ضغط الدم</strong> لازم في كل التخديرات؛ وغير الباضع التذبذبي لمعظمها. واستطبابات <strong>الخط الشرياني الباضع</strong>: توقّع تأرجح ضغط واسع، غازات/فحوص دم متكرّرة، ضغط مستمر في خلل عضو نهائي مهمّ أو جراحة عالية الخطورة، وحين يقصر غير الباضع (بدانة مفرطة/أطراف غير منتظمة، جهاز دعم بطيني أيسر بلا نبض).' },
              { en: '<strong>Arterial cannulation sites:</strong> <strong>radial</strong> most common (superficial, easy, good ulnar collateral); others: femoral, brachial, axillary, ulnar, dorsalis pedis, posterior tibial. Complications: hematoma, neurologic injury, thrombus, limb ischemia, infection, inadvertent intraarterial drug injection. Avoid in extremities with vascular insufficiency; overall complication rate is low.', ar: '<strong>مواقع القثطرة الشريانية:</strong> <strong>الكعبري</strong> الأشيع (سطحي، سهل، رفد زندي جيد)؛ وغيره: الفخذي، العضدي، الإبطي، الزندي، ظهر القدم، الظنبوبي الخلفي. الاختلاطات: ورم دموي، أذية عصبية، خثرة، إقفار طرف، خمج، حقن دواء داخل شرياني عرضي. يُتجنّب في الأطراف ذات القصور الوعائي؛ ومعدّل الاختلاط الإجمالي منخفض.' },
              { en: '<strong>Temperature</strong> monitored in all GA. <strong>Esophageal</strong> is most common (reflects core); other sites: nasopharynx, bladder (Foley), axillary, cutaneous, rectal, tympanic, pulmonary artery (with PAC). Important because of hypo-/hyperthermia morbidity.', ar: '<strong>الحرارة</strong> تُراقَب في كل تخدير عام. و<strong>المريئية</strong> الأشيع (تعكس المركز)؛ مواقع أخرى: البلعوم الأنفي، المثانة (قثطرة فولي)، الإبط، الجلد، المستقيم، الطبلة، الشريان الرئوي (مع قثطرة شريان رئوي). مهمّة لمراضة انخفاض/ارتفاع الحرارة.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★★ مراقبة الحصار العضلي (صندوق 20.2)',
          title: { en: 'Neuromuscular blockade monitoring', ar: 'مراقبة الحصار العضلي العصبي' },
          blocks: [
            { type: 'paragraph', html: {
              en: `Because of variable sensitivity/metabolism, neuromuscular function <strong>must</strong> be monitored in paralyzed patients (ulnar or facial nerve; <strong>ulnar = gold standard</strong>). Assess muscle activity after proximal nerve stimulation; a decreased evoked twitch indicates blockade. Confirm resolution at the end of anesthesia to minimize residual-block complications.`,
              ar: `بسبب التفاوت في الحساسية/الاستقلاب، <strong>يجب</strong> مراقبة الوظيفة العضلية العصبية في المُرخَّين (العصب الزندي أو الوجهي؛ <strong>الزندي = المعيار الذهبي</strong>). قيّم النشاط العضلي بعد تنبيه العصب القريب؛ ونقص النفضة المُستثارة يدلّ على الحصار. وأكّد الزوال في نهاية التخدير لتقليل اختلاطات الحصار المتبقّي.`
            }},
            { type: 'table',
              caption: { en: 'Train-of-four (TOF) interpretation', ar: 'تفسير سلسلة الأربع (TOF)' },
              headers: [ { en: 'Finding', ar: 'الموجودة' }, { en: 'Receptor blockade', ar: 'حصار المستقبلات' } ],
              rows: [
                [ { en: 'Loss of 4th twitch', ar: 'فقد النفضة الرابعة' }, '75%' ],
                [ { en: 'Loss of 3rd twitch', ar: 'فقد النفضة الثالثة' }, '80%' ],
                [ { en: 'Loss of 2nd twitch', ar: 'فقد النفضة الثانية' }, '90%' ],
                [ { en: 'Loss of 1st twitch', ar: 'فقد النفضة الأولى' }, '100%' ],
                [ { en: 'Clinical relaxation', ar: 'الإرخاء السريري' }, { en: '75–95% blockade', ar: 'حصار 75–95%' } ],
                [ { en: 'Four twitches without fade', ar: 'أربع نفضات بلا تلاشٍ' }, { en: 'Adequate reversal; accelerometry TOF <0.9 = clinically significant residual block', ar: 'عكس كافٍ؛ TOF بالتسارع <0.9 = حصار متبقٍّ هام سريرياً' } ]
              ]
            },
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Train-of-four timing (Box 20.2 specification):</strong> the TOF is technically delivered as <strong>four successive 200-ms stimuli spread over a 2-second period</strong> (i.e. 2 Hz). This is the same pattern described above as four pulses at half-second intervals — the box just states the exact stimulus width and window.', ar: '<strong>توقيت سلسلة الأربع (تخصيص الصندوق 20.2):</strong> تُعطى TOF فنياً على شكل <strong>أربعة منبّهات متتالية عرض كلٍّ منها 200 مللي ثانية موزّعة على مدى ثانيتين</strong> (أي بتواتر 2 هرتز). وهو النمط نفسه الموصوف أعلاه (أربع نبضات بفواصل نصف ثانية) — لكن الصندوق يذكر هنا عرض المنبّه والنافذة الزمنية بدقّة.' },
              { en: '<strong>Double-burst stimulation:</strong> two 50-Hz bursts (3 stimuli each) 750 ms apart (seen as two twitches) — <strong>fade easier to detect visually than TOF</strong>; loss of the 2nd twitch = 80% blockade; two twitches without fade = adequate reversal.', ar: '<strong>تنبيه الدفقة المزدوجة:</strong> دفقتان 50 هرتز (3 منبّهات لكلٍّ) بفاصل 750 مللي ثانية (تظهران كنفضتين) — <strong>التلاشي أسهل كشفاً بصرياً من TOF</strong>؛ فقد النفضة الثانية = حصار 80%؛ ونفضتان بلا تلاشٍ = عكس كافٍ.' },
              { en: '<strong>Tetany:</strong> sustained 50- or 100-Hz burst; sustained contraction fades with blockade; <strong>5-second sustained contraction = adequate reversal</strong>.', ar: '<strong>الكزاز (Tetany):</strong> دفقة مستمرة 50 أو 100 هرتز؛ التقلّص المستمر يتلاشى مع الحصار؛ و<strong>تقلّص مستمر 5 ثوانٍ = عكس كافٍ</strong>.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ مراقبة الجهاز العصبي والديناميكا المتقدّمة',
          title: { en: 'CNS, advanced hemodynamics & POCUS', ar: 'مراقبة الجهاز العصبي والديناميكا المتقدّمة وPOCUS' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Awareness</strong> is uncommon but disturbing; highest risk when instability/urgency limits dosing (trauma, cardiac, emergency cesarean) or with <strong>TIVA</strong> (less consistent dose-response; possible unrecognized IV loss). Hemodynamics and movement cannot ensure cortical arousal (sympathetic-awareness discordance; spinal reflexes persist; paralysis hides movement).', ar: '<strong>الوعي</strong> غير شائع لكنه مزعج؛ وأعلى خطر حين تحدّ اللااستقرارية/الإلحاح الجرعنة (رضّ، قلب، قيصرية إسعافية) أو مع <strong>TIVA</strong> (استجابة جرعة أقل ثباتاً؛ فقد وريد غير ملحوظ ممكن). والديناميكا الدموية والحركة لا تضمنان اليقظة القشرية (قد تتنافر العلامات الوديّة مع حالة الوعي الفعلية؛ بقاء المنعكسات الشوكية؛ والإرخاء يحجب الحركة).' },
              { en: '<strong>Processed EEG:</strong> two systems — <strong>SedLine</strong> (spatial/temporal EEG frequency gradients) and <strong>bispectral index (BIS)</strong> (phase/power algorithm); both give an <strong>index 0–100</strong> (lower = suppressed, 100 = awake). Not superior to end-tidal MAC for preventing awareness with volatiles, but <strong>beneficial in TIVA</strong>; can prevent overdose. Burst suppression correlates with delirium, but avoiding it is not proven to prevent POCD/delirium.', ar: '<strong>تخطيط الدماغ المعالَج:</strong> نظامان — <strong>SedLine</strong> (تدرّجات مكانية/زمانية لترددات EEG) و<strong>المشعر ثنائي الطيف (BIS)</strong> (خوارزمية طور/قدرة)؛ كلاهما يعطي <strong>مشعراً 0–100</strong> (الأدنى = مكبوت، 100 = مستيقظ). ليس أفضل من MAC نهاية الزفير لمنع الوعي مع الطيّارة، لكنه <strong>مفيد في TIVA</strong>؛ ويمنع الجرعة الزائدة. وكبت الدفقات يرتبط بالهذيان، لكن تجنّبه غير مُثبَت أنه يمنع POCD/الهذيان.' },
              { en: '<strong>Advanced hemodynamics:</strong> noninvasive cardiac-output monitors use arterial pulse-wave analysis or finger cuffs; <strong>gold standard = thermodilution via pulmonary artery catheter (PAC)</strong>. PAC/central venous pressure are no longer ubiquitous (no proven benefit, possible harm) but still useful in heart failure/pulmonary hypertension. <strong>TEE</strong> is major in cardiac surgery and also rescues/guides shock management.', ar: '<strong>الديناميكا المتقدّمة:</strong> مراقِبات النتاج القلبي غير الباضعة تستخدم تحليل موجة النبض الشرياني أو أساور الإصبع؛ و<strong>المعيار الذهبي = التمديد الحراري عبر قثطرة الشريان الرئوي (PAC)</strong>. ولم تعد PAC/الضغط الوريدي المركزي شائعة (لا فائدة مثبتة، وأذية محتملة) لكنها مفيدة في قصور القلب/فرط ضغط الرئة. و<strong>إيكو المريء (TEE)</strong> أساسي في جراحة القلب ويُنقذ/يوجّه تدبير الصدمة.' },
              { en: '<strong>Point-of-care ultrasound (POCUS):</strong> adopted across the perioperative space (preop clinic and OR) — airway confirmation, cardiac & pulmonary assessment, identifying gastric contents before surgery; can avoid workup delays, reveal occult pathology, and even improve survival in septic shock.', ar: '<strong>الأمواج فوق الصوتية عند السرير (POCUS):</strong> تبنّتها الساحة حول الجراحية (عيادة ما قبل العملية وغرفة العمليات) — تأكيد الطريق الهوائي، تقييم قلبي ورئوي، كشف المحتوى المعدي قبل الجراحة؛ تتجنّب تأخّر الاستقصاء، تكشف أمراضاً خفية، وقد تحسّن البقيا في الصدمة الإنتانية.' },
              { en: '<strong>Other specialized monitors & their key role (Box 20.1):</strong> <strong>urine output (Foley)</strong> = gross intravascular-volume/renal-perfusion indicator; <strong>central venous catheter</strong> = CVP measurement, centrally-acting drug delivery, rapid fluid/blood administration; <strong>PAC</strong> = pulmonary-artery & left-ventricular pressure, cardiac output, mixed venous O2; <strong>precordial Doppler</strong> = best for detecting <strong>air embolism</strong>; <strong>esophageal Doppler</strong> = descending-aortic blood flow & cardiac preload; <strong>transpulmonary indicator dilution</strong> = cardiac output & preload; <strong>precordial/esophageal stethoscope</strong> = continuous breath/heart sounds. (TEE also detects air embolism and assesses volume/valves/myocardial performance.)', ar: '<strong>مراقِبات متخصّصة أخرى ودورها المفتاحي (الصندوق 20.1):</strong> <strong>الصبيب البولي (قثطرة فولي)</strong> = مؤشّر إجمالي لحجم داخل الأوعية/تروية الكلية؛ <strong>القثطرة الوريدية المركزية</strong> = قياس CVP، إعطاء أدوية مركزية المفعول، إعطاء سوائل/دم سريع؛ <strong>قثطرة الشريان الرئوي (PAC)</strong> = ضغط الشريان الرئوي والبطين الأيسر، النتاج القلبي، التأكسج الوريدي المختلط؛ <strong>دوبلر ما قبل القلب</strong> = الأفضل لكشف <strong>الصمّة الهوائية</strong>؛ <strong>دوبلر مريئي</strong> = جريان الأبهر النازل والحِمل القبلي؛ <strong>تخفيف المؤشّر عبر الرئة (transpulmonary indicator dilution)</strong> = النتاج القلبي والحِمل القبلي؛ <strong>السمّاعة ما قبل القلبية/المريئية</strong> = أصوات تنفّس/قلب مستمرة. (وإيكو المريء يكشف الصمّة الهوائية أيضاً ويقيّم الحجم/الصمّامات/أداء العضلة القلبية.)' }
            ]}
          ]
        }
      ]
    },
    /* ===================== 6) التقييم قبل التخدير ===================== */
    {
      id: 'preop',
      title: { en: 'Preoperative Evaluation', ar: 'التقييم قبل التخدير' },
      intro: { en: 'Source: Sabiston 22e, Ch.20 — Preoperative Evaluation (airway exam, comorbidities, fasting, ASA, risk).', ar: 'المصدر: Sabiston ط22، فصل 20 — التقييم قبل التخدير (فحص الطريق الهوائي، الأمراض المرافقة، الصيام، ASA، الخطر).' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `The ASA requires the anesthesiologist to <strong>evaluate the patient, form an anesthetic plan, and discuss it with the patient</strong>; the Joint Commission requires a preanesthetic evaluation for everyone. <strong>Preoperative clinics</strong> stratify low- vs high-risk patients, intervene on modifiable risks, and optimize comorbidities to improve outcomes and cut costs. High-risk patients may need in-person visits weeks ahead; low-risk patients for elective low-risk surgery may be interviewed by phone/virtually. The evaluation needs a <strong>focused history, physical exam, and (if indicated) labs</strong>. Routine testing in asymptomatic healthy patients is <strong>costly with poor yield</strong> and false positives cause needless delays — <strong>targeted testing</strong> based on history/exam is best. Preoperative pregnancy testing is controversial (standard anesthetic dosing has no proven human teratogenicity); document LMP, and obtain informed consent if testing.`,
            ar: `تشترط ASA على المخدّر أن <strong>يقيّم المريض ويضع خطة تخدير ويناقشها معه</strong>؛ واللجنة المشتركة تشترط تقييماً قبل التخدير للجميع. و<strong>عيادات ما قبل العملية</strong> تصنّف منخفضي مقابل عالي الخطورة، وتتدخّل على المخاطر القابلة للتعديل، وتُحسّن الأمراض المرافقة لتحسين النتائج وخفض الكلفة. وقد يحتاج عالي الخطورة زيارات حضورية قبل أسابيع؛ ومنخفض الخطورة لجراحة اختيارية منخفضة الخطورة قد يُقابَل هاتفياً/افتراضياً. ويحتاج التقييم <strong>قصة مركّزة وفحصاً سريرياً و(عند الاستطباب) فحوصاً مخبرية</strong>. والفحص الروتيني في الأصحّاء اللاعرضيين <strong>مكلف وقليل المردود</strong> والإيجابيات الكاذبة تسبّب تأخيرات لا لزوم لها — و<strong>الفحص المُوجَّه</strong> بحسب القصة/الفحص هو الأفضل. واختبار الحمل قبل العملية مثير للجدل (الجرعنة المعيارية بلا مشوّهية بشرية مثبتة)؛ ووثّق آخر دورة طمث، واحصل على موافقة مستنيرة إن أجريت الاختبار.`
          }
        },
        {
          type: 'card', highlight: true, hy: '★★ فحص الطريق الهوائي وMallampati (صندوق 20.3)',
          title: { en: 'Airway examination & Mallampati', ar: 'فحص الطريق الهوائي وMallampati' },
          blocks: [
            { type: 'paragraph', html: {
              en: `Even when regional is planned, GA may become necessary → <strong>always assess the airway</strong>. Goal: identify features that hinder mask ventilation or intubation. Review prior anesthetic records. Systematically inspect: <strong>mouth opening (6–8 cm / 3–4 fingerbreadths), thyromental distance (6–8 cm), neck mobility, jaw protrusion (should bite upper vermillion border with lower teeth), tongue size, neck circumference, facial hair</strong>, in both frontal & profile views (a recessed mandible is missed frontally).`,
              ar: `حتى عند التخطيط للناحي قد يلزم التخدير العام → <strong>قيّم الطريق الهوائي دائماً</strong>. الهدف: كشف السمات التي تعيق التهوية بالقناع أو التنبيب. راجع سجلّات التخدير السابقة. وافحص منهجياً: <strong>فتح الفم (6–8 سم / بعرض 3–4 أصابع)، المسافة الدرقية الذقنية (6–8 سم)، حركة العنق، نتء الفك (يجب عضّ الحافة الحمراء العلوية بالأسنان السفلية)، حجم اللسان، محيط العنق، شعر الوجه</strong>، بمنظرين أمامي وجانبي (الفك المتراجع يُفوَّت أمامياً).`
            }},
            { type: 'table',
              caption: { en: 'Mallampati classification (tongue vs pharynx)', ar: 'تصنيف Mallampati (اللسان مقابل البلعوم)' },
              headers: [ { en: 'Class', ar: 'الصنف' }, { en: 'Visible structures', ar: 'البنى المرئية' } ],
              rows: [
                [ { en: 'Class I', ar: 'الصنف I' }, { en: 'Soft palate, fauces, uvula, anterior & posterior pillars (easy)', ar: 'الحنك الرخو، البلعوم، اللهاة، الركيزتان الأمامية والخلفية (سهل)' } ],
                [ { en: 'Class II', ar: 'الصنف II' }, { en: 'Soft palate, fauces, uvula', ar: 'الحنك الرخو، البلعوم، اللهاة' } ],
                [ { en: 'Class III', ar: 'الصنف III' }, { en: 'Soft palate & base of uvula', ar: 'الحنك الرخو وقاعدة اللهاة' } ],
                [ { en: 'Class IV', ar: 'الصنف IV' }, { en: 'Only hard palate (soft palate not visible) → higher difficulty', ar: 'الحنك الصلب فقط (الحنك الرخو غير مرئي) → صعوبة أعلى' } ]
              ]
            },
            { type: 'info-box', html: {
              en: `Performed <strong>sitting, head neutral, mouth wide open, tongue maximally protruded</strong>. It is only one component — combine with the rest of the exam and history. In a >30,000-patient meta-analysis, clinical findings predict higher difficulty but <strong>cannot reliably exclude</strong> difficult intubation; <strong>inability to bite the upper lip with the lower teeth</strong> most increases the probability of difficult intubation.`,
              ar: `يُجرى <strong>جالساً، الرأس محايد، الفم مفتوح على اتّساعه، اللسان مُخرَج لأقصاه</strong>. وهو مكوّن واحد فقط — يُدمَج مع بقية الفحص والقصة. وفي تحليل تلوي قوامه >30,000 مريض، تتنبّأ الموجودات السريرية بصعوبة أعلى لكنها <strong>لا تستبعد بموثوقية</strong> التنبيب الصعب؛ و<strong>عدم القدرة على عضّ الشفة العليا بالأسنان السفلية</strong> أكثرها رفعاً لاحتمال التنبيب الصعب.`
            }}
          ]
        },
        {
          type: 'card', hy: '★ الداء القلبي الوعائي',
          title: { en: 'Cardiovascular disease', ar: 'الداء القلبي الوعائي' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Functional status</strong> reliably predicts perioperative & long-term cardiac risk. Expressed in <strong>METs</strong> (1 MET = resting O2 consumption of a 40-yr, 70-kg male). Risk rises if unable to do <strong>4 METs</strong> (≈ climbing a flight of stairs / walking up a hill). The <strong>Duke Activity Status Index (DASI)</strong> (max 58.2) beats subjective assessment for 30-day mortality/MI; activities carry different weights (e.g., walking 1–2 blocks on level ground ≈ <strong>2.75 points</strong>, strenuous activity like singles tennis ≈ <strong>7.5 points</strong>). <strong>DASI <34 = increased risk, <25 = highest risk</strong> of major adverse cardiac events and moderate-to-severe postoperative complications.', ar: '<strong>الحالة الوظيفية</strong> تتنبّأ بموثوقية بالخطر القلبي حول الجراحي وبعيد المدى. وتُعبَّر بـ<strong>المكافئات الاستقلابية METs</strong> (1 MET = استهلاك O2 الراحي لذكر 40 سنة، 70 كغ). والخطر يرتفع إن عجز عن <strong>4 METs</strong> (≈ صعود طابق درج / صعود تلّة). و<strong>مشعر Duke لحالة النشاط (DASI)</strong> (أقصى 58.2) يتفوّق على التقييم الذاتي لوفيات/احتشاء 30 يوماً؛ وتحمل النشاطات أوزاناً مختلفة (مثلاً المشي 1–2 مربّع سكني على أرض مستوية ≈ <strong>2.75 نقطة</strong>، والنشاط الشاقّ كتنس الفردي ≈ <strong>7.5 نقطة</strong>). <strong>DASI <34 = خطر مرتفع، <25 = الخطر الأعلى</strong> للأحداث القلبية الكبرى ولاختلاطات شديدة-متوسّطة بعد العملية.' },
              { en: 'Follow <strong>ACC/AHA 2014 guidelines</strong> (and Box 20.4) for testing: 12-lead ECG, LV-function assessment, exercise/pharmacologic stress, cardiopulmonary exercise testing, angiography — driven by exercise tolerance, comorbidities, surgery type. <strong>Preop revascularization</strong> only for those who would need urgent/emergency revascularization anyway (unstable angina, active MI, ischemia-driven arrhythmia); elective revascularization solely to reduce perioperative events is <strong>not supported</strong>.', ar: 'اتّبع <strong>إرشادات ACC/AHA 2014</strong> (والصندوق 20.4) للفحص: تخطيط 12 مسرى، تقييم وظيفة البطين الأيسر، جهد بالتمرين/دوائي، اختبار جهد قلبي رئوي، تصوير وعائي — بحسب تحمّل التمرين والأمراض المرافقة ونوع الجراحة. و<strong>إعادة التوعية قبل العملية</strong> فقط لمن يحتاجها إسعافياً/عاجلاً أصلاً (خناق غير مستقر، احتشاء فعّال، لانظمية إقفارية)؛ وإعادة التوعية الاختيارية لمجرّد خفض الأحداث حول الجراحية <strong>غير مدعومة</strong>.' },
              { en: '<strong>Medication management:</strong> continue chronic β-blockers (do not start on the day of surgery; new initiation within 60 days may not raise stroke risk as once thought; per Box 20.5 it may be reasonable to begin β-blockers preoperatively in patients with <strong>≥3 RCRI risk factors</strong>, ideally started >1 day ahead to assess tolerability); continue statins (consider initiating in vascular surgery / high-risk); <strong>α2-agonists not recommended</strong> for cardiac protection; ACE-inhibitors/ARBs — continuation is reasonable but holding reduces intraoperative hypotension (debated); manage antiplatelet/DAPT per guidelines. For <strong>CIEDs</strong>: a patient whose <strong>ICD is inactivated must stay on a cardiac monitor with external defibrillation available the entire time, and the ICD must be reprogrammed back to active therapy</strong> afterward.', ar: '<strong>تدبير الأدوية:</strong> أكمِل حاصرات β المزمنة (لا تبدأها يوم الجراحة؛ والبدء الجديد خلال 60 يوماً قد لا يرفع خطر السكتة كما كان يُظَنّ؛ وحسب الصندوق 20.5 قد يكون معقولاً بدء حاصرات β قبل العملية في مرضى لديهم <strong>≥3 من عوامل خطر RCRI</strong>، ويُفضَّل البدء قبل >يوم لتقييم التحمّل)؛ أكمِل الستاتينات (فكّر بالبدء في جراحة الأوعية/عالي الخطورة)؛ و<strong>ناهضات α2 غير موصى بها</strong> للحماية القلبية؛ ومثبّطات ACE/ARBs — إكمالها معقول لكن إيقافها يقلّل هبوط الضغط داخل العملية (مُختلَف عليه)؛ ودبّر مضادات الصفيحات/DAPT حسب الإرشادات. وللأجهزة القلبية القابلة للزرع <strong>(CIEDs)</strong>: المريض الذي <strong>يُعطَّل مُزيل رجفانه المزروع (ICD) يجب أن يبقى على مرقاب قلبي مع توفّر مزيل رجفان خارجي طوال المدة، ويجب إعادة برمجة الـICD إلى المعالجة الفعّالة</strong> بعدها.' },
              { en: '<strong>Timing after PCI:</strong> delay noncardiac surgery <strong>14 days after balloon angioplasty, 30 days after bare-metal stent, 365 days after drug-eluting stent</strong> (elective DES surgery may be considered after 180 days for some newer stents). DAPT considerations: do <strong>not</strong> perform elective surgery if DAPT must be stopped within 30 days (BMS) or 12 months (DES); for urgent surgery in the first 4–6 weeks after stenting, continue DAPT unless bleeding risk outweighs stent-thrombosis benefit, and if a P2Y12 inhibitor must be held, <strong>keep aspirin and restart the P2Y12 inhibitor ASAP</strong>. <strong>Endocarditis prophylaxis</strong> (scaled back 2007) only for the 4 highest-risk categories (Box 20.6): prosthetic valve/material, prior IE, certain congenital heart disease, transplant valvulopathy — for dental procedures manipulating gingiva/periapical/oral mucosa, respiratory procedures, or infected skin/musculoskeletal; <strong>not</strong> for GU/GI procedures. <strong>Oral amoxicillin</strong> is the drug of choice.', ar: '<strong>التوقيت بعد PCI:</strong> أرجئ الجراحة غير القلبية <strong>14 يوماً بعد رأب البالون، 30 يوماً بعد الدعامة المعدنية، 365 يوماً بعد الدعامة الدوائية</strong> (وقد تُعتبَر الجراحة الاختيارية بعد الدوائية بعد 180 يوماً لبعض الدعامات الأحدث). واعتبارات DAPT: <strong>لا</strong> تُجرِ جراحة اختيارية إن وجب إيقاف DAPT خلال 30 يوماً (دعامة معدنية) أو 12 شهراً (دعامة دوائية)؛ وللجراحة العاجلة في أول 4–6 أسابيع بعد الدعامة أكمِل DAPT ما لم يفُق خطرُ النزف فائدةَ منع خثار الدعامة، وإن وجب إيقاف مثبّط P2Y12 <strong>فأبقِ الأسبرين وأعِد مثبّط P2Y12 بأسرع ما يمكن</strong>. و<strong>وقاية التهاب الشغاف</strong> (قُلّصت 2007) فقط للفئات الأربع الأعلى خطورة (الصندوق 20.6): صمّام/مادة صنعية، التهاب شغاف سابق، داء قلبي خلقي معيّن، اعتلال صمّامي بعد الزرع — لإجراءات سنّية تعالج اللثة/قمم الجذور/المخاطية الفموية، أو إجراءات تنفّسية، أو جلد/هيكل عضلي مخموج؛ و<strong>ليس</strong> لإجراءات بولية تناسلية/هضمية. و<strong>الأموكسيسيلين الفموي</strong> هو الدواء المفضّل.' }
            ]},
            { type: 'table', hy: '★ نُظُم صادّات وقاية الشغاف (جدول 20.5)',
              caption: { en: 'Antibiotic regimens for endocarditis prophylaxis (single dose, 30–60 min before dental procedure)', ar: 'نُظُم الصادّات لوقاية الشغاف (جرعة واحدة، 30–60 د قبل الإجراء السنّي)' },
              headers: [ { en: 'Situation', ar: 'الحالة' }, { en: 'Agent', ar: 'الدواء' }, { en: 'Adult dose', ar: 'جرعة البالغ' }, { en: 'Pediatric dose', ar: 'جرعة الطفل' } ],
              rows: [
                [ { en: 'Able to take oral', ar: 'يستطيع الفموي' }, { en: 'Amoxicillin', ar: 'أموكسيسيلين' }, '2 g PO', '50 mg/kg' ],
                [ { en: 'Unable to take oral', ar: 'لا يستطيع الفموي' }, { en: 'Ampicillin (or cefazolin/ceftriaxone)', ar: 'أمبيسيلين (أو سيفازولين/سيفترياكسون)' }, { en: '2 g IM/IV (cefazolin/ceftriaxone 1 g)', ar: '2 غ عضلي/وريدي (سيفازولين/سيفترياكسون 1 غ)' }, '50 mg/kg IM/IV' ],
                [ { en: 'Penicillin/ampicillin allergy (oral)', ar: 'تحسّس بنسلين/أمبيسيلين (فموي)' }, { en: 'Cephalexin, clindamycin, or azithromycin/clarithromycin', ar: 'سيفالكسين، كليندامايسين، أو أزيثرومايسين/كلاريثرومايسين' }, { en: 'Cephalexin 2 g; clindamycin 600 mg; azithro/clarithro 500 mg', ar: 'سيفالكسين 2 غ؛ كليندامايسين 600 ملغ؛ أزيثرو/كلاريثرو 500 ملغ' }, { en: 'Cephalexin 50 mg/kg; clinda 20 mg/kg; azithro/clarithro 15 mg/kg', ar: 'سيفالكسين 50 ملغ/كغ؛ كليندا 20 ملغ/كغ؛ أزيثرو/كلاريثرو 15 ملغ/كغ' } ],
                [ { en: 'Allergy + unable to take oral', ar: 'تحسّس + لا يستطيع الفموي' }, { en: 'Cefazolin/ceftriaxone or clindamycin', ar: 'سيفازولين/سيفترياكسون أو كليندامايسين' }, { en: 'Cefazolin/ceftriaxone 1 g IM/IV; clindamycin 600 mg IM/IV', ar: 'سيفازولين/سيفترياكسون 1 غ عضلي/وريدي؛ كليندامايسين 600 ملغ عضلي/وريدي' }, { en: '50 mg/kg (clindamycin 20 mg/kg) IM/IV', ar: '50 ملغ/كغ (كليندامايسين 20 ملغ/كغ) عضلي/وريدي' } ]
              ]
            },
            { type: 'info-box', html: {
              en: `Cephalosporins should <strong>not</strong> be used in anyone with a history of <strong>anaphylaxis, angioedema, or urticaria</strong> to penicillins/ampicillin.`,
              ar: `لا تُستعمل السيفالوسبورينات <strong>إطلاقاً</strong> لمن لديه قصة <strong>تأق أو وذمة وعائية أو شَرَى</strong> تجاه البنسلين/الأمبيسيلين.`
            }}
          ]
        },
        {
          type: 'card', hy: '★ الرئوي · الكلوي · الكبدي · الغدد',
          title: { en: 'Pulmonary, renal, hepatic & endocrine', ar: 'الرئوي والكلوي والكبدي والغدد' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Pulmonary:</strong> focus on functional status, exercise tolerance, severity, meds, symptom trajectory. Best validated tool for postop pulmonary complications = <strong>ARISCAT score</strong>. Screen OSA with <strong>STOP-BANG</strong> / ASA checklist (no routine surgery delay if no uncontrolled comorbidity; minimize sedatives, use postop PAP). Optimize asthma/COPD (bronchodilators, steroids, smoking cessation; postpone elective surgery if active). PFTs are controversial except major lung resection or new unexplained dyspnea; ABG gives a useful baseline but does not define a prohibitive risk.', ar: '<strong>الرئوي:</strong> ركّز على الحالة الوظيفية وتحمّل التمرين والشدّة والأدوية ومسار الأعراض. وأفضل أداة مُثبتة للاختلاطات الرئوية بعد العملية = <strong>مشعر ARISCAT</strong>. وافحص انقطاع النفس النومي بـ<strong>STOP-BANG</strong> / قائمة ASA (بلا تأخير جراحي روتيني إن لم يوجد مرض مرافق غير مضبوط؛ قلّل المركّنات، استخدم ضغطاً إيجابياً بعد العملية). وحسّن الربو/COPD (موسّعات، ستيرويدات، إيقاف تدخين؛ أرجئ الاختيارية إن كان فعّالاً). واختبارات الوظيفة الرئوية مثيرة للجدل عدا استئصال رئوي كبير أو زلّة جديدة غير مفسّرة؛ وغازات الدم تعطي أساساً مفيداً لكنها لا تحدّد خطراً مانعاً.' },
              { en: '<strong>Renal:</strong> defer elective surgery in acute insufficiency. In CRI: establish urine output, dialysis type/frequency/access; check anemia, electrolytes (esp. <strong>hyperkalemia & acidemia</strong>), coagulopathy; <strong>dialyze 18–24 h before surgery</strong> (avoid post-dialysis fluid/electrolyte shifts). <strong>Hepatic:</strong> defer in acute insufficiency; chronic liver disease alters drug metabolism (hypoalbuminemia raises free drug fraction), causes coagulopathy/hypercoagulability, and portal hypertension brings encephalopathy & ascites (↑aspiration risk).', ar: '<strong>الكلوي:</strong> أرجئ الاختيارية في القصور الحاد. وفي القصور المزمن: حدّد الصبيب البولي، نوع/تواتر/منفذ التحال؛ افحص فقر الدم والشوارد (خاصة <strong>فرط البوتاسيوم والحُماض</strong>) واعتلال التخثّر؛ و<strong>حالِل قبل الجراحة بـ18–24 ساعة</strong> (لتجنّب تحوّلات السوائل/الشوارد بعد التحال). <strong>الكبدي:</strong> أرجئ في القصور الحاد؛ والداء الكبدي المزمن يُغيّر استقلاب الأدوية (نقص الألبومين يرفع الجزء الحرّ)، يسبّب اعتلال تخثّر/فرط تخثّر، وفرط ضغط الباب يجلب اعتلال دماغ وحبَناً (↑خطر استنشاق).' },
              { en: '<strong>Endocrine/diabetes:</strong> hyperglycemia → adverse outcomes; assess type, regimen, autonomic dysfunction (delayed gastric emptying/reflux → aspiration). Target <strong>A1c <8%</strong> before elective surgery; treat intraop glucose <strong>>180 mg/dL</strong>. Continue insulin-pump sleep basal; reduce intermediate/long-acting insulin and hold short-acting the morning of surgery; <strong>hold oral antidiabetics/noninsulin injectables on surgery day; stop metformin (lactic-acidosis risk)</strong>. <strong>Steroids:</strong> chronic ≥5 mg prednisone/day for ≥2 weeks in the prior month → possible adrenal insufficiency → stress-dose by therapy duration & surgery type. <strong>Malnutrition</strong> → screen with PONS, supplement oral protein.', ar: '<strong>الغدد/السكري:</strong> فرط السكر → نتائج سيّئة؛ قيّم النمط والنظام وخلل الجملة الذاتية (تأخّر إفراغ المعدة/جزر → استنشاق). استهدف <strong>HbA1c <8%</strong> قبل الاختيارية؛ وعالِج سكر العملية <strong>>180 ملغ/دل</strong>. أكمِل الأساس الليلي لمضخّة الإنسولين؛ قلّل الإنسولين المتوسّط/الطويل وأوقِف القصير صباح الجراحة؛ <strong>أوقِف الخافضات الفموية/الحقن غير الإنسولينية يوم الجراحة؛ وأوقِف الميتفورمين (خطر حُماض لبني)</strong>. <strong>الستيرويدات:</strong> مزمن ≥5 ملغ بريدنيزون/يوم لـ≥أسبوعين في الشهر السابق → قصور كظري محتمل → جرعة شدّة بحسب مدة العلاج ونوع الجراحة. و<strong>سوء التغذية</strong> → افحص بـPONS، وكمّل بالبروتين الفموي.' }
            ]}
          ]
        },
        {
          type: 'table', hy: '★★ الصيام قبل الجراحة (جدول 20.6)',
          caption: { en: 'ASA preoperative fasting (elective, healthy)', ar: 'الصيام قبل العملية (ASA؛ اختياري، أصحّاء)' },
          headers: [ { en: 'Ingested material', ar: 'المادة المتناوَلة' }, { en: 'Minimum fasting (hours)', ar: 'الصيام الأدنى (ساعات)' } ],
          rows: [
            [ { en: 'Clear liquids (water, pulp-free juice, black coffee, clear tea, carbonated)', ar: 'سوائل صافية (ماء، عصير بلا لبّ، قهوة سوداء، شاي صافٍ، غازية)' }, '2' ],
            [ { en: 'Breast milk', ar: 'حليب الأم' }, '4' ],
            [ { en: 'Infant formula', ar: 'حليب صناعي للرضّع' }, '6' ],
            [ { en: 'Nonhuman milk', ar: 'حليب غير بشري' }, '6' ],
            [ { en: 'Light, nonfatty solid food (e.g., toast)', ar: 'طعام صلب خفيف غير دسم (مثل الخبز المحمّص)' }, '6' ],
            [ { en: 'All other food (heavier/fatty)', ar: 'كل طعام آخر (أثقل/دسم)' }, '8' ]
          ]
        },
        {
          type: 'info-box', variant: 'warning',
          html: {
            en: `<strong>Aspiration:</strong> ASA fasting (adopted 1998, updated 2017) limits large-volume aspiration. Routine GI stimulants/acid blockers/antacids/antiemetics are <strong>not</strong> recommended (use if a condition slows emptying). <strong>Incidence ~1 in 2,000–3,000</strong> GA cases (higher in emergencies & slowed-emptying disease); aspiration is at least as common at <strong>emergence</strong> as at induction. <half show lung injury; ~⅓ of suspected cases need postop intubation (most extubated <6 h; ~10% need ≥24 h; ~half of those ventilated >24 h die of pulmonary complications). When fasting cannot be met (emergency) → use <strong>RSI</strong>.`,
            ar: `<strong>الاستنشاق:</strong> صيام ASA (تبنّي 1998، تحديث 2017) يحدّ من الاستنشاق كبير الحجم. ومنبّهات الهضم/حاصرات الحمض/مضادات الحموضة/مضادات القياء الروتينية <strong>غير</strong> موصى بها (تُستعمل إن أبطأت حالةٌ الإفراغ). <strong>الحدوث ~1 لكل 2,000–3,000</strong> تخدير عام (أعلى في الإسعاف وأمراض بطء الإفراغ)؛ والاستنشاق عند <strong>الإفاقة</strong> شائع كحدوثه عند الحثّ على الأقل. وأقل من النصف يُظهرون أذية رئة؛ و~ثلث المشتبهين يحتاجون تنبيباً بعد العملية (معظمهم يُنزَع <6 سا؛ ~10% يحتاجون ≥24 سا؛ ~نصف من هُوّوا >24 سا يموتون باختلاطات رئوية). وعند تعذّر الصيام (إسعاف) → استخدم <strong>RSI</strong>.`
          }
        },
        {
          type: 'card', hy: '★ تقييم الحالة الفيزيائية (ASA) والخطر',
          title: { en: 'ASA physical status & anesthetic risk', ar: 'الحالة الفيزيائية (ASA) وخطر التخدير' },
          blocks: [
            { type: 'table',
              caption: { en: 'ASA physical status classification', ar: 'تصنيف ASA للحالة الفيزيائية' },
              headers: [ { en: 'Class', ar: 'الصنف' }, { en: 'Description', ar: 'الوصف' } ],
              rows: [
                [ { en: 'ASA I', ar: 'ASA I' }, { en: 'Normal healthy patient', ar: 'مريض سليم طبيعي' } ],
                [ { en: 'ASA II', ar: 'ASA II' }, { en: 'Mild systemic disease (controlled HTN, smoker)', ar: 'مرض جهازي خفيف (ضغط مضبوط، مدخّن)' } ],
                [ { en: 'ASA III', ar: 'ASA III' }, { en: 'Severe systemic disease (functional limitation)', ar: 'مرض جهازي شديد (تحديد وظيفي)' } ],
                [ { en: 'ASA IV', ar: 'ASA IV' }, { en: 'Severe disease that is a constant threat to life', ar: 'مرض شديد يهدّد الحياة باستمرار' } ],
                [ { en: 'ASA V', ar: 'ASA V' }, { en: 'Moribund; not expected to survive without the operation', ar: 'محتضر؛ لا يُتوقّع بقاؤه دون العملية' } ],
                [ { en: 'ASA VI', ar: 'ASA VI' }, { en: 'Brain-dead organ donor', ar: 'متبرّع بالأعضاء (موت دماغي)' } ],
                [ { en: '+ "E"', ar: '+ «E»' }, { en: 'Suffix for emergency operations (higher risk), e.g., ASA III-E', ar: 'لاحقة للعمليات الإسعافية (خطر أعلى)، مثل ASA III-E' } ]
              ]
            },
            { type: 'list', style: 'fancy', items: [
              { en: 'A graded, descriptive scale of preoperative comorbidity, <strong>independent of the operation</strong>; a standardized way to communicate physical status. <strong>Anesthetic technique choice</strong> (monitored anesthesia care [MAC], regional ± sedation, or general) depends on patient factors (comorbidities, home meds) and surgical factors (site, position, duration, disposition).', ar: 'مقياس وصفي مُدرَّج للأمراض المرافقة قبل العملية، <strong>مستقل عن العملية</strong>؛ طريقة معيارية لإيصال الحالة الفيزيائية. و<strong>اختيار تقنية التخدير</strong> (رعاية تخدير مراقَبة [MAC]، ناحي ± تركين، أو عام) يعتمد على عوامل المريض (الأمراض، الأدوية المنزلية) والعوامل الجراحية (الموقع، الوضعية، المدة، الوجهة).' },
              { en: '<strong>Risk:</strong> ~313 million surgeries/year worldwide; surgical mortality 0.4–3.7% and morbidity 6.7–13.8% in developed nations; <strong>anesthesia-attributable cardiac arrest <1 in 10,000</strong>. The <strong>ACS NSQIP risk calculator</strong> uses 20 patient predictors (age, sex, functional status, ASA class, BMI, comorbidities, procedure, urgency) to predict 18 thirty-day outcomes — but does not account for anesthetic technique. Ambulatory anesthesia has consistently low morbidity/mortality (patient/procedure selection and a responsible escort home matter).', ar: '<strong>الخطر:</strong> ~313 مليون جراحة/سنة عالمياً؛ وفيات جراحية 0.4–3.7% ومراضة 6.7–13.8% في الدول المتقدّمة؛ و<strong>توقّف القلب المنسوب للتخدير <1 لكل 10,000</strong>. و<strong>حاسبة خطر ACS NSQIP</strong> تستخدم 20 منبّئاً للمريض (العمر، الجنس، الحالة الوظيفية، صنف ASA، مشعر الكتلة، الأمراض، العملية، الإلحاح) للتنبؤ بـ18 نتيجة خلال 30 يوماً — لكنها لا تحسب تقنية التخدير. والتخدير الإسعافي مراضته/وفياته منخفضة باطّراد (انتقاء المريض/العملية ووجود مرافق مسؤول للعودة مهمّان).' }
            ]}
          ]
        }
      ]
    },
    /* ===================== 7) الطريق الهوائي والتخدير العام ===================== */
    {
      id: 'airway',
      title: { en: 'Airway Management & General Anesthesia', ar: 'تدبير الطريق الهوائي والتخدير العام' },
      intro: { en: 'Source: Sabiston 22e, Ch.20 — Airway Management (Fig. 20.3 ASA algorithm) & General Anesthesia.', ar: 'المصدر: Sabiston ط22، فصل 20 — تدبير الطريق الهوائي (خوارزمية ASA، شكل 20.3) والتخدير العام.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Airway management is among the most critical anesthesiology skills; the preop exam identifies likely difficult mask ventilation/intubation. Difficult intubations are uncommon: <strong>difficult direct laryngoscopy in 1.5–8.5%</strong> of GAs, <strong>failed intubation in 0.13–0.3%</strong>. Recent tools — the <strong>LMA, lighted stylet, video laryngoscopes, and fiberoptic bronchoscope</strong> — make ventilation/intubation possible in many who would fail conventional laryngoscopy.`,
            ar: `تدبير الطريق الهوائي من أهمّ مهارات التخدير؛ والفحص قبل العملية يكشف رجحان صعوبة التهوية بالقناع/التنبيب. والتنبيبات الصعبة غير شائعة: <strong>تنظير حنجري مباشر صعب في 1.5–8.5%</strong> من التخديرات العامة، و<strong>تنبيب فاشل في 0.13–0.3%</strong>. والأدوات الحديثة — <strong>القناع الحنجري، المِسبار المضيء، مناظير الحنجرة بالفيديو، والمنظار القصبي الليفي البصري</strong> — تتيح التهوية/التنبيب في كثيرين ممّن يفشلون بالتنظير التقليدي.`
          }
        },
        {
          type: 'card', highlight: true, hy: '★★ خوارزمية الطريق الهوائي الصعب (ASA، شكل 20.3)',
          title: { en: 'ASA difficult airway algorithm', ar: 'خوارزمية الطريق الهوائي الصعب (ASA)' },
          blocks: [
            { type: 'ordered-list', items: [
              { en: '<strong>Assess</strong> the likelihood & impact of: difficult ventilation, difficult intubation, difficulty with cooperation/consent, and difficult tracheostomy.', ar: '<strong>قيّم</strong> احتمال وأثر: صعوبة التهوية، صعوبة التنبيب، صعوبة التعاون/الموافقة، وصعوبة فغر الرغامى.' },
              { en: '<strong>Actively deliver supplemental oxygen</strong> throughout the entire process.', ar: '<strong>أوصِل أكسجيناً إضافياً بفعالية</strong> طوال العملية كاملةً.' },
              { en: 'Weigh basic choices: <strong>awake vs post-induction intubation; noninvasive vs invasive initial approach; preserving vs ablating spontaneous ventilation.</strong>', ar: 'وازن الخيارات الأساسية: <strong>تنبيب يقظ مقابل بعد الحثّ؛ مقاربة أولية غير باضعة مقابل باضعة؛ حفظ التنفّس العفوي مقابل إلغائه.</strong>' },
              { en: 'Develop <strong>primary and alternative strategies</strong>; if difficulty is suspected before induction, <strong>preserve spontaneous ventilation</strong> (awake intubation or techniques that keep breathing; sometimes an awake surgical airway under local). Always have alternate means ready in case of an <strong>unanticipated</strong> difficult airway.', ar: 'ضع <strong>استراتيجيات أولية وبديلة</strong>؛ وإن اشتُبهت الصعوبة قبل الحثّ، <strong>احفظ التنفّس العفوي</strong> (تنبيب يقظ أو تقنيات تُبقي التنفّس؛ وأحياناً طريق هوائي جراحي يقظ تحت موضعي). وأبقِ وسائل بديلة جاهزة دائماً تحسّباً للطريق الصعب <strong>غير المتوقّع</strong>.' }
            ]},
            { type: 'info-box', variant: 'danger', html: {
              en: `<strong>Once intubation attempts fail, consider:</strong> ① calling for help, ② returning to spontaneous ventilation, ③ awakening the patient. <strong>Nonemergency pathway</strong> (mask ventilation adequate) → alternative noninvasive approaches (different blades, LMA as conduit ± fiberoptic, fiberoptic intubation, stylet/tube changer, light wand, retrograde, blind oral/nasal). <strong>Emergency pathway</strong> (mask ventilation NOT adequate) → attempt LMA; if LMA adequate, secure/awaken; if not, this is "<strong>cannot ventilate, cannot intubate</strong>" → emergency noninvasive ventilation (rigid bronchoscope, combitube, transtracheal jet) and, if failing, <strong>emergency invasive airway (surgical/percutaneous cricothyrotomy or tracheostomy)</strong>. <strong>Always confirm with exhaled CO2.</strong>`,
              ar: `<strong>حين تفشل محاولات التنبيب فكّر بـ:</strong> (1) طلب المساعدة، (2) العودة للتنفّس العفوي، (3) إيقاظ المريض. <strong>المسار غير الإسعافي</strong> (تهوية القناع كافية) → مقاربات غير باضعة بديلة (شفرات مختلفة، القناع الحنجري كقناة ± ليفي بصري، تنبيب ليفي، مِسبار/مبدّل أنبوب، عصا مضيئة، تنبيب راجع، أعمى فموي/أنفي). <strong>المسار الإسعافي</strong> (تهوية القناع غير كافية) → جرّب القناع الحنجري؛ إن كفى أمّن/أيقِظ؛ وإلا فهذه «<strong>تعذّر التهوية وتعذّر التنبيب</strong>» → تهوية إسعافية غير باضعة (منظار قصبي صلب، كومبيتيوب، نفث عبر الرغامى)، وإن فشلت، <strong>طريق هوائي باضع إسعافي (بضع غشاء حلقي درقي أو فغر رغامى جراحي/عبر الجلد)</strong>. و<strong>أكّد دائماً بـCO2 الزفيري.</strong>`
            }}
          ]
        },
        {
          type: 'card', hy: '★ التخدير العام',
          title: { en: 'General anesthesia', ar: 'التخدير العام' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'A <strong>reversible state of unconsciousness</strong>; mechanism still speculative. Its four components (amnesia, analgesia, inhibition of noxious reflexes, skeletal muscle relaxation) are reached by combining IV anesthetics/analgesics, inhalational agents, and frequently muscle relaxants. Drug effects must be matched to the patient\'s pathophysiology.', ar: '<strong>حالة فقدان وعي عكوسة</strong>؛ آليتها ما زالت تخمينية. ومكوّناتها الأربعة (فقد ذاكرة، تسكين، كبت منعكسات مؤذية، إرخاء عضلي هيكلي) تُبلَغ بدمج مخدّرات/مسكّنات وريدية، وعوامل استنشاقية، وغالباً مُرخيات. ويجب مطابقة آثار الأدوية لفيزيولوجيا المريض المرضية.' },
              { en: '<strong>Major adverse changes:</strong> respiratory depression, cardiovascular depression, and loss of airway maintenance/protection. <strong>Important complications:</strong> hypoxemia with possible CNS damage; hypotension; cardiac arrest; and aspiration of acidic gastric contents (severe pulmonary damage). Dental damage is more frequent but not life-threatening.', ar: '<strong>التغيّرات الضائرة الكبرى:</strong> تثبيط تنفّسي، تثبيط قلبي وعائي، وفقد صون/حماية الطريق الهوائي. <strong>الاختلاطات المهمّة:</strong> نقص أكسجة مع أذية محتملة للجهاز العصبي المركزي؛ هبوط ضغط؛ توقّف قلب؛ واستنشاق محتوى معدي حمضي (أذية رئوية شديدة). وأذية الأسنان أكثر تواتراً لكنها غير مهدّدة للحياة.' },
              { en: 'Maintained by <strong>inhalation of volatiles</strong> or <strong>infusion of IV agents</strong> (each has advantages by condition/patient). <strong>GA is required</strong> for major intraabdominal & thoracic procedures, most neurosurgery, and any procedure needing airway protection and mechanical ventilation.', ar: 'يُصان بـ<strong>استنشاق الطيّارة</strong> أو <strong>تسريب الأدوية الوريدية</strong> (لكلٍّ مزاياه بحسب الحالة/المريض). و<strong>التخدير العام لازم</strong> للعمليات البطنية والصدرية الكبرى، ومعظم جراحة الأعصاب، وأي إجراء يحتاج حماية الطريق الهوائي والتهوية الآلية.' }
            ]}
          ]
        }
      ]
    },
    /* ===================== 8) التخدير الناحي والموضعي ===================== */
    {
      id: 'regional',
      title: { en: 'Regional & Local Anesthesia', ar: 'التخدير الناحي والموضعي' },
      intro: { en: 'Source: Sabiston 22e, Ch.20 — Regional Anesthesia & Local Anesthetic Drugs (Table 20.7, LAST/ASRA).', ar: 'المصدر: Sabiston ط22، فصل 20 — التخدير الناحي والأدوية المخدّرة الموضعية (جدول 20.7، LAST/ASRA).' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Regional anesthesia suits many procedures and can give excellent postop analgesia in selected patients — but risks/benefits must be weighed individually. Common techniques: <strong>neuraxial (spinal & epidural), peripheral nerve blocks, and truncal blocks</strong>; benefits/risks depend partly on the local anesthetic chosen.`,
            ar: `يناسب التخدير الناحي كثيراً من الإجراءات وقد يعطي تسكيناً ممتازاً بعد العملية في مرضى منتقَين — لكن يجب موازنة المخاطر/الفوائد فردياً. والتقنيات الشائعة: <strong>المحورية العصبية (شوكي وفوق جافية)، وحصارات الأعصاب المحيطية، والحصارات الجذعية</strong>؛ وتعتمد الفوائد/المخاطر جزئياً على المخدّر الموضعي المختار.`
          }
        },
        {
          type: 'card', highlight: true, hy: '★★ دوائيات المخدّرات الموضعية',
          title: { en: 'Local anesthetic pharmacology', ar: 'دوائيات المخدّرات الموضعية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Two classes: <strong>amino esters</strong> and <strong>amino amides</strong>. Mechanism: <strong>dose-dependent blockade of sodium currents</strong> in nerve fibers. Key physicochemical properties: <strong>pKa, protein binding, hydrophobicity</strong>.', ar: 'صنفان: <strong>أمينو إسترات</strong> و<strong>أمينو أميدات</strong>. الآلية: <strong>حصار معتمد على الجرعة لتيارات الصوديوم</strong> في الألياف العصبية. والخواص الفيزيوكيميائية المفتاحية: <strong>pKa، الارتباط بالبروتين، الكُره المائي (hydrophobicity)</strong>.' },
              { en: '<strong>pKa</strong> = pH at which half the drug is uncharged (base) and half cationic. <strong>Lower pKa → faster onset</strong> (chloroprocaine offsets a high pKa with very high concentration). Because all common agents have relatively high pKa, they are <strong>largely ineffective in acidotic/inflamed tissue</strong> (drug is ionized → cannot penetrate nerves).', ar: '<strong>pKa</strong> = الـpH الذي عنده نصف الدواء غير مشحون (قاعدة) ونصفه كاتيوني. و<strong>pKa الأدنى → بدء أسرع</strong> (الكلوروبروكائين يعوّض pKa عالياً بتركيز عالٍ جداً). ولأن كل العوامل الشائعة pKa مرتفع نسبياً، فهي <strong>قليلة الفعالية إلى حدّ كبير في النسيج المُتحمّض/الملتهب</strong> (الدواء مُتأيّن → لا يخترق الأعصاب).' },
              { en: '<strong>Greater hydrophobicity → greater potency</strong>; <strong>increased protein binding → longer duration</strong>. <strong>Liposomal bupivacaine</strong> (bupivacaine in multivesicular liposomes) can give up to <strong>72 h</strong> of analgesia (FDA-approved for local infiltration & interscalene block), but evidence shows it is <strong>not superior</strong> to standard local anesthetics and routine use is unsupported.', ar: '<strong>زيادة الكُره المائي (hydrophobicity) → فاعلية أكبر</strong>؛ و<strong>زيادة الارتباط بالبروتين → مدة أطول</strong>. و<strong>البوبيفاكائين الشحمي</strong> (بوبيفاكائين في شحوم متعدّدة الحويصلات) قد يعطي تسكيناً حتى <strong>72 ساعة</strong> (مُعتمَد FDA للارتشاح الموضعي وحصار بين السلالم)، لكن الأدلة تُظهر أنه <strong>ليس متفوّقاً</strong> على المخدّرات الموضعية المعيارية والاستعمال الروتيني غير مدعوم.' },
              { en: '<strong>α2-adrenergic agents</strong> potentiate/substitute for local anesthetics. Historically, regional anesthesia was first produced with <strong>cocaine</strong> (itself a local anesthetic) for subarachnoid block in the <strong>late 1800s</strong>. The α2-agonist <strong>clonidine</strong> (first used epidurally 1984) prolongs/intensifies local anesthetic or opioid effects and relieves pain alone, despite hypotension, bradycardia, sedation.', ar: '<strong>ناهضات α2 الأدرينالية</strong> تعزّز/تعوّض المخدّرات الموضعية. وتاريخياً أُحدِث أول تخدير ناحي بـ<strong>الكوكايين</strong> (وهو نفسه مخدّر موضعي) لحصار تحت العنكبوتية في <strong>أواخر القرن التاسع عشر</strong>. وناهض α2 <strong>كلونيدين</strong> (أول استعمال فوق الجافية 1984) يُطيل/يكثّف آثار المخدّر الموضعي أو الأفيون ويسكّن الألم وحده، رغم هبوط الضغط والبطء القلبي والتركين.' }
            ]}
          ]
        },
        {
          type: 'table', hy: '★ المخدّرات الموضعية للحصارات الكبرى (جدول 20.7)',
          caption: { en: 'Local anesthetics for major nerve blocks', ar: 'المخدّرات الموضعية للحصارات العصبية الكبرى' },
          headers: [ { en: 'Agent', ar: 'العامل' }, { en: 'Class', ar: 'الصنف' }, { en: 'Onset (min)', ar: 'البدء (د)' }, { en: 'Duration (min)', ar: 'المدة (د)' }, { en: 'Max dose (no epi)', ar: 'الجرعة العظمى (بلا أدرينالين)' } ],
          rows: [
            [ { en: 'Lidocaine', ar: 'ليدوكائين' }, { en: 'Amide', ar: 'أميد' }, '10–20', '60–180', { en: '5 mg/kg (7–8 with epi)', ar: '5 ملغ/كغ (7–8 مع الأدرينالين)' } ],
            [ { en: 'Mepivacaine', ar: 'ميبيفاكائين' }, { en: 'Amide', ar: 'أميد' }, '10–20', '60–180', { en: '5 mg/kg (7–8 with epi)', ar: '5 ملغ/كغ (7–8 مع الأدرينالين)' } ],
            [ { en: 'Bupivacaine', ar: 'بوبيفاكائين' }, { en: 'Amide', ar: 'أميد' }, '15–30', '180–360', { en: '3 mg/kg', ar: '3 ملغ/كغ' } ],
            [ { en: 'Ropivacaine', ar: 'روبيفاكائين' }, { en: 'Amide', ar: 'أميد' }, '15–30', '180–360', { en: '3 mg/kg', ar: '3 ملغ/كغ' } ],
            [ { en: 'Chloroprocaine', ar: 'كلوروبروكائين' }, { en: 'Ester', ar: 'إستر' }, '10–20', '30–50', { en: 'Not generally used (axillary)', ar: 'لا يُستعمل عموماً (إبطي)' } ]
          ]
        },
        {
          type: 'info-box', variant: 'danger', hy: '★★ سُمّية المخدّر الموضعي الجهازية (LAST)',
          html: {
            en: `<strong>LAST</strong> affects CNS then cardiovascular system; toxicity depends on injection site, absorption speed, and (worst) inadvertent <strong>intravascular injection</strong> (toxic at much smaller doses). <strong>Earliest signs:</strong> numbness/tingling of tongue or lips, metallic taste, light-headedness, tinnitus, visual disturbances → then slurred speech, disorientation, <strong>seizures</strong> → at higher doses <strong>cardiovascular collapse</strong> (Na-channel blockade disrupts conduction). <strong>Bupivacaine</strong> is particularly cardiotoxic — it widens QRS and depresses systolic & diastolic function; <strong>levobupivacaine</strong> (levo isomer) and <strong>ropivacaine</strong> are less cardiotoxic (ropivacaine depresses only systolic function), so ropivacaine is a common alternative.`,
            ar: `<strong>LAST</strong> يصيب الجهاز العصبي المركزي ثم القلبي الوعائي؛ والسُّمّية تعتمد على موقع الحقن وسرعة الامتصاص و(الأسوأ) <strong>الحقن داخل الوعائي</strong> العرضي (سامّ بجرعات أصغر بكثير). <strong>أبكر العلامات:</strong> خدر/نمل اللسان أو الشفتين، طعم معدني، دوار، طنين، اضطراب بصري → ثم تلعثم، تشوّش، <strong>اختلاجات</strong> → وبجرعات أعلى <strong>انهيار قلبي وعائي</strong> (حصار قنوات Na يُعطّل التوصيل). و<strong>البوبيفاكائين</strong> سامّ للقلب خصوصاً — يوسّع QRS ويثبّط الوظيفتين الانقباضية والانبساطية؛ و<strong>الليفوبوبيفاكائين</strong> (المماكب اليساري) و<strong>الروبيفاكائين</strong> أقل سمّية قلبية (الروبيفاكائين يثبّط الانقباضية فقط)، فالروبيفاكائين بديل شائع.`
          }
        },
        {
          type: 'card', highlight: true, hy: '★★ علاج LAST (إرشاد ASRA)',
          title: { en: 'LAST treatment (ASRA guideline)', ar: 'علاج LAST (إرشاد ASRA)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Best defenses:</strong> aspirate needles/catheters to detect vascular entry before injecting; know the <strong>maximal safe dose</strong>; add <strong>epinephrine</strong> (slows absorption → lowers toxicity risk).', ar: '<strong>أفضل الدفاعات:</strong> اسحب بالإبر/القثاطر لكشف الدخول الوعائي قبل الحقن؛ واعرف <strong>الجرعة العظمى الآمنة</strong>؛ وأضِف <strong>الأدرينالين</strong> (يبطئ الامتصاص → يخفض خطر السمّية).' },
              { en: '<strong>Primary treatment:</strong> ① stop local anesthetic; ② airway management; ③ treat seizures with <strong>benzodiazepines</strong>; ④ cardiovascular support; ⑤ <strong>20% lipid emulsion</strong> bolus <strong>1.5 mL/kg (lean body mass) over 2–3 min</strong>, then infusion <strong>0.25 mL/kg/min</strong> until stable (max 12 mL/kg ideal body weight).', ar: '<strong>العلاج الأساسي:</strong> (1) أوقِف المخدّر الموضعي؛ (2) دبّر الطريق الهوائي؛ (3) عالِج الاختلاجات بـ<strong>البنزوديازيبينات</strong>؛ (4) دعم قلبي وعائي؛ (5) <strong>مستحلب دهون 20%</strong> جرعة <strong>1.5 مل/كغ (كتلة الجسم النحيلة) خلال 2–3 دقائق</strong>، ثم تسريب <strong>0.25 مل/كغ/دقيقة</strong> حتى الاستقرار (أقصى 12 مل/كغ من الوزن المثالي).' },
              { en: '<strong>If cardiovascular collapse — modify ACLS:</strong> reduce epinephrine to boluses of <strong>1 µg/kg</strong>, and <strong>avoid</strong> local anesthetic antiarrhythmics, β-blockers, calcium channel blockers, and vasopressin.', ar: '<strong>إن حدث انهيار قلبي وعائي — عدّل بروتوكول الإنعاش المتقدّم:</strong> اخفض الأدرينالين إلى جرعات <strong>1 ميكروغرام/كغ</strong>، و<strong>تجنّب</strong> مضادات اللانظمية من المخدّرات الموضعية، وحاصرات β، وحاصرات قنوات الكالسيوم، والفازوبريسين.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ تطبيق عملي: تخدير اليد الموضعي/الناحي (تكامل مع جراحة اليد)',
          title: { en: 'Hand & wrist regional anesthesia (cross-chapter pearl)', ar: 'تخدير اليد والمعصم الناحي (لؤلؤة من فصل جراحة اليد)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>WALANT (Wide-Awake Local Anesthesia, No Tourniquet)</strong> is increasingly used for office- and ambulatory-based hand procedures: it lets fully awake, unsedated patients undergo operations such as <strong>open carpal tunnel release, removal of masses distal to the wrist, and trigger-finger (A1 pulley) release</strong>, often without a tourniquet at all.', ar: '<strong>WALANT (التخدير الموضعي مع المريض يقظ تماماً وبلا عاصبة)</strong> يتزايد استعماله في إجراءات اليد العيادية/النهارية: فهو يتيح لمرضى مستيقظين تماماً وبلا تركين الخضوعَ لعمليات مثل <strong>التحرير المفتوح لنفق الرسغ، واستئصال الكتل البعيدة عن المعصم، وتحرير الإصبع الزنادية (بكرة A1)</strong>، وغالباً دون عاصبة إطلاقاً.' },
              { en: 'The long-standing teaching to <strong>avoid epinephrine in the digits</strong> (out of fear of digital ischemia) has been <strong>challenged by modern data</strong> showing no increased risk of loss of digital perfusion when dilute epinephrine-containing local anesthetic is used — this is what makes tourniquet-free, adrenaline-assisted finger surgery feasible.', ar: 'أما القاعدة القديمة بـ<strong>تجنّب الأدرينالين في الأصابع</strong> (خوفاً من إقفار الإصبع) فقد <strong>تحدّتها بيانات حديثة</strong> أظهرت عدم زيادة خطر فقد تروية الإصبع عند استعمال مخدّر موضعي حاوٍ على أدرينالين مخفّف — وهذا ما يجعل جراحة الإصبع بلا عاصبة وبمساعدة الأدرينالين ممكنة.' },
              { en: '<strong>Wrist blocks</strong> anesthetizing the <strong>median, ulnar, and radial nerves</strong> together (a complete "total wrist block") provide hand anesthesia for many procedures; <strong>hematoma blocks</strong> (local anesthetic injected directly into a fracture hematoma) are a simple option for closed <strong>fracture reduction</strong>.', ar: '<strong>حصارات المعصم</strong> التي تُخدِّر <strong>الأعصاب المتوسط والزندي والكعبري</strong> معاً (حصار معصم كامل) تؤمّن تخدير اليد لكثير من الإجراءات؛ و<strong>حصارات الورم الدموي</strong> (حقن المخدّر الموضعي مباشرةً داخل الورم الدموي للكسر) خيار بسيط لـ<strong>ردّ الكسر</strong> المغلق.' },
              { en: 'When a <strong>bloodless field</strong> is needed, a <strong>tourniquet</strong> is used — at the finger this can be improvised as a <strong>digital tourniquet</strong> (a Penrose drain or the cut finger of a surgical glove), though tourniquet time and pressure must be respected.', ar: 'وعند الحاجة إلى <strong>حقل خالٍ من الدم</strong>، تُستعمل <strong>عاصبة</strong> — وفي الإصبع يمكن ارتجالها كـ<strong>عاصبة إصبعية</strong> (منزح بنروز أو الجزء المقصوص من إصبع قفّاز جراحي)، مع وجوب احترام زمن العاصبة وضغطها.' }
            ]}
          ]
        }
      ]
    },
    /* ===================== 9) الشوكي وفوق الجافية والحصارات وERAS ===================== */
    {
      id: 'neuraxial',
      title: { en: 'Spinal, Epidural, Nerve Blocks & ERAS', ar: 'الشوكي وفوق الجافية والحصارات وERAS' },
      intro: { en: 'Source: Sabiston 22e, Ch.20 — Spinal (Table 20.8), Epidural, Peripheral/Abdominal blocks, ERAS.', ar: 'المصدر: Sabiston ط22، فصل 20 — الشوكي (جدول 20.8)، فوق الجافية، الحصارات المحيطية/البطنية، ERAS.' },
      blocks: [
        {
          type: 'card', highlight: true, hy: '★★ التخدير الشوكي (تحت العنكبوتية)',
          title: { en: 'Spinal (subarachnoid) anesthesia', ar: 'التخدير الشوكي (تحت العنكبوتية)' },
          blocks: [
            { type: 'paragraph', html: {
              en: `Injection of local anesthetic (± opiate) into the <strong>subarachnoid space</strong> for urologic, lower-abdominal, perineal, and lower-extremity surgery. Gives excellent sensory & motor block below the level, with rapid, predictable onset.`,
              ar: `حقن مخدّر موضعي (± أفيون) في <strong>الحيّز تحت العنكبوتي</strong> لجراحة المسالك والبطن السفلي والعجان والطرف السفلي. يعطي حصاراً حسّياً وحركياً ممتازاً تحت المستوى، ببدء سريع ومتوقّع.`
            }},
            { type: 'ordered-list', items: [
              { en: '<strong>Agent:</strong> bupivacaine & ropivacaine last much longer than lidocaine/chloroprocaine (set by lipid solubility, protein binding, pKa).', ar: '<strong>العامل:</strong> البوبيفاكائين والروبيفاكائين أطول مدةً بكثير من الليدوكائين/الكلوروبروكائين (تحدّدها الذوبانية الدهنية والارتباط البروتيني وpKa).' },
              { en: '<strong>Volume & dose:</strong> higher dose → more cephalad spread & longer block; rapid injection causes turbulent, unpredictable spread.', ar: '<strong>الحجم والجرعة:</strong> جرعة أعلى → انتشار رأسي أكثر وحصار أطول؛ والحقن السريع يُحدِث انتشاراً مضطرباً غير متوقّع.' },
              { en: '<strong>Position & baricity:</strong> vs CSF, solutions are hypobaric (ascend), isobaric, or hyperbaric (sink). Block level depends on baricity and patient position until the drug binds (e.g., hyperbaric bupivacaine + sitting → intense lumbosacral block; longer sitting → less cephalad spread).', ar: '<strong>الوضعية والثقل النوعي:</strong> مقارنةً بالسائل الدماغي الشوكي، المحاليل ناقصة (تصعد)، متساوية، أو فائقة الثقل (تهبط). ومستوى الحصار يعتمد على الثقل والوضعية حتى يرتبط الدواء (مثلاً بوبيفاكائين فائق الثقل + الجلوس → حصار قطني عجزي كثيف؛ والجلوس الأطول → انتشار رأسي أقل).' },
              { en: '<strong>Vasoconstrictors:</strong> epinephrine or phenylephrine prolong duration (especially of short-acting agents). <strong>Opioids:</strong> small fentanyl (~20 µg) or morphine (~0.25 mg) prolong analgesia and tourniquet tolerance. <strong>Anatomy/physiology:</strong> obesity, pregnancy, ↑intraabdominal pressure, prior spine surgery, abnormal curvature → higher-than-expected level; elderly are more sensitive.', ar: '<strong>مضيّقات الأوعية:</strong> الأدرينالين أو الفينيليفرين يُطيلان المدة (خاصة قصيرة المفعول). <strong>الأفيونات:</strong> فنتانيل صغير (~20 ميكروغرام) أو مورفين (~0.25 ملغ) يُطيلان التسكين وتحمّل العاصبة. <strong>التشريح/الفيزيولوجيا:</strong> البدانة، الحمل، ↑الضغط داخل البطن، جراحة شوكية سابقة، انحناء شاذ → مستوى أعلى من المتوقّع؛ والمسنّون أكثر حساسية.' }
            ]},
            { type: 'table',
              caption: { en: 'Local anesthetics for subarachnoid block (Table 20.8)', ar: 'المخدّرات الموضعية للحصار تحت العنكبوتي (جدول 20.8)' },
              headers: [ { en: 'Drug', ar: 'الدواء' }, { en: 'Conc. (%)', ar: 'التركيز (%)' }, { en: 'Total dose (mg)', ar: 'الجرعة الكلية (ملغ)' }, { en: 'Duration (min)', ar: 'المدة (د)' } ],
              rows: [
                [ { en: 'Lidocaine', ar: 'ليدوكائين' }, '1.5, 5.0', '30–100', '30–80' ],
                [ { en: 'Bupivacaine', ar: 'بوبيفاكائين' }, '0.5, 0.75', '7.5–22.5', '75–200' ],
                [ { en: 'Chloroprocaine', ar: 'كلوروبروكائين' }, '3', '30–60', '40–80' ],
                [ { en: 'Mepivacaine', ar: 'ميبيفاكائين' }, '1.5', '30–80', '120–180' ],
                [ { en: 'Ropivacaine', ar: 'روبيفاكائين' }, '0.5–1', '12–25', '80–210' ]
              ]
            },
            { type: 'info-box', variant: 'success', html: {
              en: `Table 20.8 also specifies each preparation's <strong>baricity and glucose content</strong>, which govern how the drug behaves relative to CSF (see baricity above). Typical <strong>hyperbaric</strong> formulations contain added dextrose — e.g. hyperbaric <strong>lidocaine in ~7.5% glucose</strong> and hyperbaric <strong>bupivacaine in ~8.25% glucose</strong> — so they sink toward dependent (gravity-dependent) regions; <strong>isobaric</strong> preparations contain essentially <strong>0% glucose</strong> and stay near the injection level. Choosing baricity together with patient positioning is therefore a key lever for controlling the final block height.`,
              ar: `يحدّد الجدول 20.8 أيضاً <strong>الثقل النوعي (baricity) ومحتوى الغلوكوز</strong> لكل تحضير، وهما يحكمان سلوك الدواء نسبةً إلى السائل الدماغي الشوكي (راجع الثقل النوعي أعلاه). والتحاضير <strong>فائقة الثقل (hyperbaric)</strong> النموذجية تحوي غلوكوزاً مضافاً — مثل <strong>الليدوكائين فائق الثقل في غلوكوز ~7.5%</strong> و<strong>البوبيفاكائين فائق الثقل في غلوكوز ~8.25%</strong> — فتهبط نحو المناطق المنحدرة (المعتمدة على الجاذبية)؛ بينما التحاضير <strong>متساوية الثقل (isobaric)</strong> تحوي غلوكوزاً <strong>0% تقريباً</strong> وتبقى قرب مستوى الحقن. ولذلك يُعدّ اختيار الثقل النوعي مع وضعية المريض أداةً مفتاحيةً للتحكّم في ارتفاع الحصار النهائي.`
            }}
          ]
        },
        {
          type: 'card', hy: '★ مزايا ومضاعفات الشوكي',
          title: { en: 'Spinal — advantages, complications & contraindications', ar: 'الشوكي — المزايا والمضاعفات ومضادات الاستطباب' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Advantages:</strong> avoids airway manipulation/intubation and GA side effects (nausea, vomiting, slow emergence). Useful in endoscopic urology — esp. <strong>TURP</strong>, where an awake patient signals hyponatremia or bladder perforation. (A recent study found <strong>no difference in postoperative delirium</strong> between regional-without-sedation and GA for hip fracture.) Intrathecal opiates give high-quality postop analgesia.', ar: '<strong>المزايا:</strong> يتجنّب مناورة الطريق الهوائي/التنبيب وآثار التخدير العام (غثيان، قياء، إفاقة بطيئة). مفيد في تنظير المسالك — خاصة <strong>استئصال البروستات عبر الإحليل (TURP)</strong> حيث ينبّه المريض اليقظ لنقص الصوديوم أو ثقب المثانة. (ووجدت دراسة حديثة <strong>عدم فرق في الهذيان بعد العملية</strong> بين الناحي بلا تركين والتخدير العام لكسر الورك.) والأفيونات داخل القراب تعطي تسكيناً عالي الجودة بعد العملية.' },
              { en: 'Usually a <strong>single bolus</strong> → limited duration, not for long procedures. Continuous spinal via small-bore catheters was largely abandoned (neurologic complications); large-bore epidural catheters allow titration in selected elderly but cause frequent <strong>postdural puncture headache</strong> in the young.', ar: 'عادةً <strong>جرعة دفعية واحدة</strong> → مدة محدودة، لا تصلح للإجراءات الطويلة. والشوكي المستمر بقثاطر دقيقة هُجر إلى حدّ كبير (اختلاطات عصبية)؛ والقثاطر فوق الجافية الكبيرة تتيح المعايرة في مسنّين منتقَين لكنها تُحدِث <strong>صداع ما بعد بزل الجافية</strong> بكثرة في الشباب.' },
              { en: '<strong>Complications:</strong> hypotension (sometimes refractory — from sympathectomy; responds to fluids + ephedrine/phenylephrine; crystalloid <strong>coloading</strong> over 5–10 min ≈ colloid with less risk), bradycardia, postdural puncture headache (meningeal traction from CSF loss; ↑ with female sex, younger age, larger needles), transient radicular neuropathy (esp. lidocaine), backache, urinary retention, infection, epidural hematoma, excessive cephalad spread → cardiorespiratory compromise. <strong>Cardiac arrest during spinal has poor survival</strong> (profound sympathectomy hampers coronary perfusion → may need large epinephrine doses for CPR).', ar: '<strong>المضاعفات:</strong> هبوط ضغط (أحياناً معند — من قطع الودّي؛ يستجيب للسوائل + إيفيدرين/فينيليفرين؛ و<strong>التحميل المرافق</strong> بالبلّوري خلال 5–10 د ≈ الغرواني بخطر أقل)، بطء قلب، صداع ما بعد بزل الجافية (شدّ سحائي من فقد السائل الدماغي الشوكي؛ يزيد مع الأنثى والعمر الأصغر والإبر الأكبر)، اعتلال جذري عابر (خاصة الليدوكائين)، ألم ظهر، احتباس بول، خمج، ورم دموي فوق الجافية، انتشار رأسي مفرط → خطر قلبي تنفّسي. و<strong>توقّف القلب أثناء الشوكي بقياه سيئة</strong> (قطع الودّي العميق يعيق التروية الإكليلية → قد يلزم جرعات أدرينالين كبيرة للإنعاش).' },
              { en: '<strong>Absolute contraindications:</strong> sepsis, bacteremia, infection at injection site, severe hypovolemia, coagulopathy, therapeutic anticoagulation, increased ICP (theoretical herniation risk with caudal CSF loss), and patient refusal.', ar: '<strong>مضادات الاستطباب المطلقة:</strong> الإنتان، تجرثم الدم، خمج موقع الحقن، نقص الحجم الشديد، اعتلال التخثّر، التمييع العلاجي، ارتفاع الضغط داخل القحف (خطر فتق نظري مع فقد السائل ذيلياً)، ورفض المريض.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ التخدير فوق الجافية (Epidural)',
          title: { en: 'Epidural anesthesia', ar: 'التخدير فوق الجافية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Local anesthetic (± opiate) into the <strong>lumbar or thoracic epidural space</strong>, usually via a <strong>catheter</strong>. Catheter advantages: ① controlled onset by titration; ② repeated dosing for long procedures; ③ days of postoperative analgesia.', ar: 'مخدّر موضعي (± أفيون) في <strong>الحيّز فوق الجافية القطني أو الصدري</strong>، عادةً عبر <strong>قثطرة</strong>. ومزايا القثطرة: (1) بدء مضبوط بالمعايرة؛ (2) جرعات متكرّرة للإجراءات الطويلة؛ (3) أيام من التسكين بعد العملية.' },
              { en: 'Vs parenteral opioids, epidural (low-concentration local anesthetic + opiate) gives <strong>superior pain control, less sedation, better pulmonary function, earlier ambulation, less postop ileus, shorter ventilation</strong>; also <strong>↓blood loss & DVT</strong> in total joint arthroplasty. <strong>Thoracic</strong> (not lumbar) epidural speeds GI recovery after major abdominal surgery; however <strong>IV lidocaine</strong> also speeds bowel function and may explain some of the benefit. A lasting controversy is whether epidural or subarachnoid analgesia lowers analgesic needs even after the block wears off — so-called <strong>preemptive analgesia</strong>.', ar: 'مقابل الأفيونات الحقنية، فوق الجافية (مخدّر موضعي منخفض التركيز + أفيون) يعطي <strong>سيطرة ألم أفضل، تركيناً أقل، وظيفة رئوية أفضل، تحرّكاً أبكر، عِلّوصاً أقل بعد العملية، وتهوية أقصر</strong>؛ وأيضاً <strong>↓نزف وخثار وريدي عميق</strong> في تبديل المفصل. و<strong>الصدري</strong> (لا القطني) يسرّع التعافي الهضمي بعد الجراحة البطنية الكبرى؛ لكن <strong>الليدوكائين الوريدي</strong> يسرّع وظيفة الأمعاء أيضاً وقد يفسّر بعض الفائدة. ومن الجدل المستمر ما إذا كان التسكين فوق الجافية أو تحت العنكبوتية يقلّل الحاجة للمسكّنات حتى بعد زوال الحصار — وهو ما يُسمّى <strong>التسكين الاستباقي (preemptive analgesia)</strong>.' },
              { en: '<strong>Anticoagulation caution (epidural hematoma → cord compression):</strong> placement/removal of catheters and spinal anesthetics must follow timing guidelines vs anticoagulants. <strong>LMWH</strong> and potent antithrombotics raise hematoma risk; almost all anticoagulants (except unfractionated heparin) are contraindicated while a catheter is in place. Follow <strong>ASRA / European</strong> consensus on timing. Maintain a <strong>high index of suspicion</strong> — signs: back pain, lower-limb sensory/motor dysfunction, bladder/bowel abnormalities. <strong>Epidural abscess</strong> (rare): back pain after injection → MRI.', ar: '<strong>حذر التمييع (ورم دموي فوق الجافية → انضغاط النخاع):</strong> وضع/نزع القثاطر والتخدير الشوكي يجب أن يتبع إرشادات التوقيت مقابل مضادات التخثّر. و<strong>الهيبارين منخفض الوزن الجزيئي</strong> ومضادات التخثّر القوية ترفع خطر الورم الدموي؛ وتقريباً كل مضادات التخثّر (عدا الهيبارين غير المجزّأ) مضاد استطباب أثناء وجود القثطرة. اتّبع توافق <strong>ASRA / الأوروبي</strong> على التوقيت. وحافظ على <strong>درجة شكّ عالية</strong> — العلامات: ألم ظهر، خلل حسّي/حركي بالطرف السفلي، شذوذ مثانة/أمعاء. و<strong>خرّاج فوق الجافية</strong> (نادر): ألم ظهر بعد الحقن → رنين مغناطيسي.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ الحصارات المحيطية والبطنية وERAS',
          title: { en: 'Peripheral/abdominal blocks & ERAS', ar: 'الحصارات المحيطية/البطنية وERAS' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Peripheral nerve blocks</strong> (brachial/lumbar plexus, specific nerves): surgical anesthesia + postop analgesia for upper/lower-extremity surgery & trauma. As the primary anesthetic they avoid airway manipulation and (vs neuraxial) avoid sympathectomy. Require a cooperative patient and skilled team; all patients still get full preop evaluation (GA may be needed if the block fails). Indwelling catheters also <strong>enhance blood flow after limb reattachment</strong> and in peripheral vascular disease. <strong>General complications:</strong> LAST, nerve injury, inadvertent neuraxial block, intravascular injection.', ar: '<strong>حصارات الأعصاب المحيطية</strong> (الضفيرة العضدية/القطنية، أعصاب محدّدة): تخدير جراحي + تسكين بعد العملية لجراحة/رضّ الطرفين العلوي/السفلي. وكتخدير أساسي تتجنّب مناورة الطريق الهوائي و(مقابل المحوري) تتجنّب قطع الودّي. وتحتاج مريضاً متعاوناً وفريقاً ماهراً؛ ويبقى كل المرضى على تقييم كامل قبل العملية (قد يلزم التخدير العام إن فشل الحصار). والقثاطر المُقامة <strong>تحسّن الجريان الدموي بعد إعادة وصل الطرف</strong> وفي الداء الوعائي المحيطي. <strong>المضاعفات العامة:</strong> LAST، أذية عصب، حصار محوري عرضي، حقن داخل وعائي.' },
              { en: '<strong>Abdominal wall blocks</strong> (rising with laparoscopy) give somatic relief in the targeted nerve distribution: <strong>transversus abdominis plane (TAP)</strong> and <strong>rectus sheath</strong> blocks are easy under ultrasound and generally safe/effective; also ilioinguinal-iliohypogastric and quadratus lumborum. They confer analgesic benefit in minimally invasive/laparoscopic intraabdominal procedures (variable results from differing techniques) and help open-surgery patients with contraindications to epidural.', ar: '<strong>حصارات جدار البطن</strong> (تتزايد مع التنظير) تعطي راحة جسدية في توزّع العصب المستهدَف: حصارا <strong>مستوى العضلة المستعرضة البطنية (TAP)</strong> و<strong>غمد المستقيمة</strong> سهلان تحت الأمواج فوق الصوتية وآمنان/فعّالان عموماً؛ وأيضاً الحرقفي الأربي–الحرقفي تحت المعدي والمربّعة القطنية. وتمنح فائدة مسكّنة في الإجراءات داخل البطنية قليلة البضع/التنظيرية (نتائج متفاوتة من اختلاف التقنيات) وتساعد مرضى الجراحة المفتوحة ذوي مضاد استطباب فوق الجافية.' },
              { en: '<strong>ERAS pathways</strong> standardize perioperative care to optimize outcomes & efficiency: guidance on <strong>fluid management, pain control, temperature, minimally invasive approach, early removal of tubes/drains, and early mobilization</strong>. Originated in colorectal surgery, now applied broadly; built multidisciplinary and evidence-based with continuous auditing — they streamline care without replacing clinical judgment.', ar: '<strong>مسارات ERAS</strong> توحّد الرعاية حول الجراحية لتعظيم النتائج والكفاءة: توجيه حول <strong>تدبير السوائل، السيطرة على الألم، الحرارة، المقاربة قليلة البضع، النزع المبكر للأنابيب/المنزحات، والتحرّك المبكر</strong>. نشأت في جراحة القولون والمستقيم، وتُطبَّق الآن على نطاق واسع؛ تُبنى متعدّدة الاختصاصات ومستندة للأدلة مع تدقيق مستمر — تبسّط الرعاية دون أن تحلّ محلّ الحكم السريري.' }
            ]}
          ]
        }
      ]
    },
    /* ===================== 10) التركين والإفاقة (PACU) ===================== */
    {
      id: 'sedation',
      title: { en: 'Conscious Sedation & Postanesthesia Care', ar: 'التركين الواعي والعناية بعد التخدير' },
      intro: { en: 'Source: Sabiston 22e, Ch.20 — Conscious Sedation (MAC) & Postanesthesia Care (PACU).', ar: 'المصدر: Sabiston ط22، فصل 20 — التركين الواعي (MAC) والعناية بعد التخدير (PACU).' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `When anesthesiologists sedate patients during procedures, it is called <strong>monitored anesthesia care (MAC)</strong> — spanning anxiolysis (minimal) to deep sedation. There is a <strong>narrow margin</strong> between minimal sedation (may be inadequate) and deep sedation (airway/cardiovascular/respiratory compromise). A closed-claim analysis found <strong>hypoventilation and hypoxemia</strong> the most common major complications of moderate sedation.`,
            ar: `حين يُركّن أطباء التخدير المرضى أثناء الإجراءات يُسمّى ذلك <strong>الرعاية التخديرية المراقَبة (MAC)</strong> — يمتدّ من إزالة القلق (الأدنى) إلى التركين العميق. وهناك <strong>هامش ضيّق</strong> بين التركين الأدنى (قد يكون غير كافٍ) والتركين العميق (خطر طريق هوائي/قلبي وعائي/تنفّسي). ووجد تحليل دعاوى مغلقة أن <strong>نقص التهوية ونقص الأكسجة</strong> أشيع المضاعفات الكبرى للتركين المتوسّط.`
          }
        },
        {
          type: 'table', hy: '★★ مستويات التركين (سلسلة متّصلة)',
          caption: { en: 'Levels of sedation (continuum)', ar: 'مستويات التركين (سلسلة متّصلة)' },
          headers: [ { en: 'Level', ar: 'المستوى' }, { en: 'Response / airway / ventilation', ar: 'الاستجابة / الطريق الهوائي / التهوية' } ],
          rows: [
            [ { en: 'Minimal (anxiolysis)', ar: 'أدنى (إزالة قلق)' }, { en: 'Normal response to verbal stimulation; no impairment of airway, ventilation, or cardiovascular function', ar: 'استجابة طبيعية للتنبيه اللفظي؛ بلا اختلال في الطريق الهوائي أو التهوية أو الوظيفة القلبية الوعائية' } ],
            [ { en: 'Moderate ("conscious sedation")', ar: 'متوسّط («تركين واعٍ»)' }, { en: 'Purposeful response to verbal/tactile stimulation; patent airway needing no intervention; adequate spontaneous ventilation; cardiovascular function maintained', ar: 'استجابة هادفة للتنبيه اللفظي/اللمسي؛ طريق هوائي مفتوح بلا تدخّل؛ تهوية عفوية كافية؛ وظيفة قلبية وعائية محفوظة' } ],
            [ { en: 'Deep', ar: 'عميق' }, { en: 'May require airway support; cardiovascular & respiratory depression possible', ar: 'قد يحتاج دعم الطريق الهوائي؛ تثبيط قلبي وعائي وتنفّسي محتمل' } ],
            [ { en: 'General anesthesia', ar: 'تخدير عام' }, { en: 'Unarousable; airway/ventilation often impaired', ar: 'لا يُوقَظ؛ الطريق الهوائي/التهوية غالباً متأثّران' } ]
          ]
        },
        {
          type: 'card', hy: '★ متطلّبات التركين الآمن',
          title: { en: 'Safe sedation requirements & drugs', ar: 'متطلّبات التركين الآمن والأدوية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'The Joint Commission requires moderate-sedation precautions similar to anesthesiologist-managed care: <strong>preprocedural evaluation incl. airway assessment</strong>, a <strong>dedicated trained monitor with no other duties</strong>, immediately available airway/resuscitation equipment, post-procedure monitoring until sedation resolves, and written postoperative instructions. Proceduralists get privileges matching their resuscitation training. <strong>Deep sedation and general anesthesia</strong> may only be given by a licensed anesthesia provider or staff with specific privileges (per hospital policy & state law).', ar: 'تشترط اللجنة المشتركة احتياطات التركين المتوسّط مماثلةً لرعاية يديرها مخدّر: <strong>تقييم قبل الإجراء يشمل تقييم الطريق الهوائي</strong>، و<strong>مراقِب مدرَّب مخصّص بلا واجبات أخرى</strong>، وتجهيزات طريق هوائي/إنعاش متوفّرة فوراً، ومراقبة بعد الإجراء حتى زوال التركين، وتعليمات مكتوبة بعد العملية. ويُمنح المُجرون امتيازات تطابق تدريبهم الإنعاشي. و<strong>التركين العميق والتخدير العام</strong> لا يقدّمهما إلا مزوّد تخدير مرخّص أو كادر بامتيازات محدّدة (حسب سياسة المشفى وقانون الولاية).' },
              { en: '<strong>Drugs:</strong> usually an opioid (e.g., fentanyl) + an anxiolytic (e.g., midazolam); <strong>dexmedetomidine and ketamine</strong> are useful nonopioid adjuncts. Titrate to pain/anxiety and procedure needs. <strong>Propofol</strong> can be used for moderate sedation outside the OR — generally safe but adds risk of <strong>rapid progression to deep sedation/GA</strong>. Office-based sedation must follow the same precautions as in-hospital.', ar: '<strong>الأدوية:</strong> عادةً أفيون (مثل فنتانيل) + مزيل قلق (مثل ميدازولام)؛ و<strong>الدكسميديتوميدين والكيتامين</strong> مساعِدان غير أفيونيين مفيدان. عاير حسب الألم/القلق وحاجة الإجراء. و<strong>البروبوفول</strong> يُستعمل للتركين المتوسّط خارج غرفة العمليات — آمن عموماً لكنه يضيف خطر <strong>التقدّم السريع إلى تركين عميق/تخدير عام</strong>. والتركين في العيادة يجب أن يتبع الاحتياطات نفسها كما في المشفى.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ العناية بعد التخدير (PACU) ومعايير الخروج',
          title: { en: 'PACU & discharge criteria', ar: 'وحدة العناية بعد التخدير ومعايير الخروج' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'The <strong>PACU</strong> cares for patients recovering from the immediate effects of anesthesia/surgery and ideally sits near the ORs. Monitors for <strong>ventilation, oxygenation, circulation</strong> are required, plus periodic checks of neuromuscular function, mental status, temperature, pain, fluids, urine output, nausea/vomiting, and bleeding/drainage. Most patients stay <strong>30–60 min</strong> before moving to second-stage recovery (ambulatory, going home) or a surgical floor.', ar: 'تعتني <strong>وحدة الـPACU</strong> بالمتعافين من الآثار المباشرة للتخدير/الجراحة وتقع مثالياً قرب غرف العمليات. وتُشترَط مراقِبات لـ<strong>التهوية والأكسجة والدوران</strong>، مع فحوص دورية للوظيفة العضلية العصبية والحالة العقلية والحرارة والألم والسوائل والصبيب البولي والغثيان/القياء والنزف/التصريف. ويبقى معظم المرضى <strong>30–60 دقيقة</strong> قبل الانتقال لتعافٍ مرحلة ثانية (إسعافي، عائد للمنزل) أو طابق جراحي.' },
              { en: '<strong>Discharge criteria:</strong> awake and oriented (if they were preop) with stable vitals; breathing without difficulty, protecting the airway, oxygenating well; pain, shivering, nausea/vomiting controlled; neuraxial blocks observed for resolution; surgical issues (bleeding, excess drain output) addressed first.', ar: '<strong>معايير الخروج:</strong> مستيقظ وموجَّه (إن كان كذلك قبل العملية) مع علامات حيوية مستقرة؛ يتنفّس بلا صعوبة، يحمي طريقه الهوائي، يتأكسج جيداً؛ والألم والقشعريرة والغثيان/القياء مضبوطة؛ والحصارات المحورية تُراقَب حتى زوالها؛ والمسائل الجراحية (نزف، صبيب منزح زائد) تُعالَج أولاً.' }
            ]}
          ]
        }
      ]
    },
    /* ===================== 11) مضاعفات ما بعد العملية ===================== */
    {
      id: 'complications',
      title: { en: 'Postanesthesia Complications', ar: 'مضاعفات ما بعد التخدير' },
      intro: { en: 'Source: Sabiston 22e, Ch.20 — MH, Delirium, Respiratory/Circulatory, PONV (Table 20.9), Hypothermia, Visual loss.', ar: 'المصدر: Sabiston ط22، فصل 20 — MH، الهذيان، التنفّسي/الدوراني، PONV (جدول 20.9)، انخفاض الحرارة، فقد البصر.' },
      blocks: [
        {
          type: 'card', highlight: true, hy: '★★ فرط الحرارة الخبيث (MH)',
          title: { en: 'Malignant hyperthermia (MH)', ar: 'فرط الحرارة الخبيث (MH)' },
          blocks: [
            { type: 'paragraph', html: {
              en: `A hypermetabolic crisis triggered by <strong>volatile anesthetics and succinylcholine</strong> in susceptible patients: activation of abnormal skeletal-muscle receptors → sustained contraction → <strong>severe metabolic acidosis, hyperthermia, rhabdomyolysis, multisystem organ failure</strong>. Best avoided in those with muscular dystrophy or an MH family history (nitrous oxide does NOT trigger MH).`,
              ar: `أزمة فرط استقلابية يُحرّضها <strong>المخدّرات الطيّارة والسكسينيل كولين</strong> لدى المؤهَّبين: تفعيل مستقبلات هيكلية شاذة → تقلّص مستمر → <strong>حُماض استقلابي شديد، فرط حرارة، انحلال ربيدات، فشل أعضاء متعدّد</strong>. ويُفضَّل تجنّبه في الحثل العضلي أو القصة العائلية لـMH (وأكسيد النتروز لا يُحرّض MH).`
            }},
            { type: 'info-box', variant: 'danger', html: {
              en: `<strong>Hallmark sign = rising end-tidal CO2</strong> (earliest); plus masseter/generalized rigidity, tachycardia, hyperthermia (late), acidosis, hyperkalemia, rhabdomyolysis. <strong>Treatment:</strong> stop the trigger, 100% O2 / hyperventilate, give <strong>dantrolene</strong>, actively cool the patient, and treat hyperkalemia/acidosis/arrhythmia. (Note: in the PACU, MH is one of the rarer causes of hypertension.)`,
              ar: `<strong>العلامة المميِّزة = ارتفاع CO2 نهاية الزفير</strong> (الأبكر)؛ مع تيبّس الماضغة/معمّم، تسرّع قلب، فرط حرارة (متأخّر)، حُماض، فرط بوتاسيوم، انحلال ربيدات. <strong>العلاج:</strong> أوقِف المُحرّض، أكسجين 100% / فرط تهوية، أعطِ <strong>الدانترولين</strong>، برّد المريض بفعالية، وعالِج فرط البوتاسيوم/الحُماض/اللانظمية. (ملاحظة: في الإفاقة يُعدّ MH من الأسباب الأندر لارتفاع الضغط.)`
            }}
          ]
        },
        {
          type: 'card', hy: '★ الهياج والهذيان والتدهور المعرفي',
          title: { en: 'Agitation, delirium & cognitive decline', ar: 'الهياج والهذيان والتدهور المعرفي' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Postoperative agitation</strong> often reflects pain/anxiety, but may signal <strong>hypoxemia, hypercapnia, acidosis, hypotension, hypoglycemia, surgical complications, an overdistended bladder, or adverse drug reactions</strong> — exclude serious causes before empiric sedatives/analgesics/restraints.', ar: '<strong>الهياج بعد العملية</strong> غالباً يعكس ألماً/قلقاً، لكنه قد يُنذِر بـ<strong>نقص أكسجة، فرط ثاني أكسيد الكربون، حُماض، هبوط ضغط، نقص سكر، اختلاطات جراحية، مثانة ممتلئة، أو تفاعلات دوائية ضائرة</strong> — استبعِد الأسباب الخطيرة قبل المركّنات/المسكّنات/القيود التجريبية.' },
              { en: '<strong>Postoperative delirium:</strong> common — <strong>5–10% of low-risk</strong> patients and <strong>up to 40% of high-risk</strong> (e.g., >60 yr undergoing major procedures like cardiac surgery). In the elderly it is associated with <strong>increased mortality, persistent cognitive decline, and prolonged hospitalization</strong>. Multifactorial (preop cognition, extent of surgery, need for postop ICU). Mitigation under study: <strong>avoid perioperative benzodiazepines</strong> and carefully titrate anesthetic depth; regional-without-sedation showed <strong>no benefit</strong> over GA for delirium in hip fractures.', ar: '<strong>الهذيان بعد العملية:</strong> شائع — <strong>5–10% من منخفضي الخطورة</strong> و<strong>حتى 40% من عالي الخطورة</strong> (مثل >60 سنة في عمليات كبرى كجراحة القلب). وفي المسنّين يرتبط بـ<strong>زيادة الوفيات، وتدهور معرفي مستمر، وطول الاستشفاء</strong>. ومتعدّد العوامل (الإدراك قبل العملية، مدى الجراحة، الحاجة للعناية المركّزة). والتخفيف قيد الدراسة: <strong>تجنّب البنزوديازيبينات حول العملية</strong> ومعايرة عمق التخدير بدقة؛ والناحي بلا تركين لم يُظهِر <strong>فائدة</strong> على التخدير العام للهذيان في كسور الورك.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ المضاعفات التنفّسية',
          title: { en: 'Respiratory complications', ar: 'المضاعفات التنفّسية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Airway obstruction</strong> is most often from the <strong>tongue/oropharyngeal soft tissue</strong> (residual anesthetics, opioids, relaxants ± OSA); also laryngospasm, blood/vomitus/debris, glottic edema, vocal cord paralysis, external compression (hematoma, dressing, collar). Signs: <strong>sonorous sounds and paradoxical chest/abdomen movement</strong>. Give oxygen; relieve with <strong>head-tilt/jaw-thrust ± oral/nasopharyngeal airway</strong>. Intraoperative <strong>quantitative neuromuscular monitoring reduces</strong> postop obstruction/hypoxia from residual block.', ar: '<strong>انسداد الطريق الهوائي</strong> غالباً من <strong>اللسان/النسيج الرخو البلعومي الفموي</strong> (بقايا مخدّرات، أفيونات، مُرخيات ± انقطاع نفس نومي)؛ وأيضاً تشنّج حنجري، دم/قيء/حطام، وذمة مزمارية، شلل حبل صوتي، انضغاط خارجي (ورم دموي، ضماد، طوق). العلامات: <strong>أصوات شخيرية (شبيهة بالشخير) وحركة صدر/بطن متعاكسة (متناقِضة الطور)</strong>. أعطِ أكسجيناً؛ وافرِج بـ<strong>إمالة الرأس/دفع الفك ± طريق هوائي فموي/أنفي بلعومي</strong>. والمراقبة <strong>الكمّية للحصار العضلي داخل العملية تقلّل</strong> الانسداد/نقص الأكسجة بعد العملية من الحصار المتبقّي.' },
              { en: '<strong>Laryngospasm:</strong> apply CPAP; if it fails, low-dose propofol or (severe) succinylcholine; if unresolved → mask ventilation & intubation. In children, <strong>glottic edema / postextubation croup</strong>: humidified O2 (mild), systemic steroids + nebulized racemic epinephrine (refractory), reintubation if needed.', ar: '<strong>التشنّج الحنجري:</strong> طبّق ضغطاً إيجابياً مستمراً؛ وإن فشل، بروبوفول بجرعة منخفضة أو (الشديد) سكسينيل كولين؛ وإن لم يزُل → تهوية بالقناع وتنبيب. وفي الأطفال، <strong>الوذمة المزمارية / خانوق ما بعد النزع</strong>: أكسجين مرطّب (خفيف)، ستيرويدات جهازية + الأدرينالين الراسيمي (racemic) المرذوذ (المعند)، وإعادة تنبيب عند الحاجة.' },
              { en: '<strong>Hypoxemia</strong> is surprisingly common; supplemental O2 during transport & early postop reduces it. Causes: inadequate alveolar recruitment, hypoventilation, V/Q mismatch, right-to-left shunt, reluctance to deep-breathe after abdominal/thoracic surgery. Suspect it with <strong>restlessness, tachycardia, cardiac irritability</strong> (bradycardia, hypotension, arrest are late). Often from <strong>atelectasis</strong> → incentive spirometry & coughing; treat with O2, ensure ventilation, treat the cause; PAP helps sleep apnea.', ar: '<strong>نقص الأكسجة</strong> شائع بشكل مفاجئ؛ والأكسجين الإضافي أثناء النقل والإفاقة الباكرة يقلّله. الأسباب: تجنيد سنخي ناقص، نقص تهوية، عدم تطابق تهوية/تروية، تحويلة يمنى-يسرى، إحجام عن التنفّس العميق بعد جراحة بطنية/صدرية. اشتبه به مع <strong>تململ، تسرّع قلب، استثارة قلبية</strong> (والبطء والهبوط والتوقّف متأخّرة). وغالباً من <strong>الانخماص</strong> → قياس تنفّس تحفيزي وسعال؛ عالِج بالأكسجين، أمّن التهوية، عالِج السبب؛ والضغط الإيجابي يساعد انقطاع النفس النومي.' },
              { en: '<strong>Hypoventilation/hypercapnia:</strong> from airway obstruction; central depression (anesthetics/opioids, hypothermia, CNS injury); or restriction (relaxants, abdominal distension, electrolyte abnormalities). Signs: prolonged somnolence, slow (or rapid-shallow) breathing, obstruction, tachycardia, arrhythmias. <strong>Naloxone</strong> reverses opioid-induced hypoventilation; support ventilation meanwhile. Obtundation, circulatory depression, severe respiratory acidosis → intubation & ventilatory support.', ar: '<strong>نقص التهوية/فرط الكربون:</strong> من انسداد الطريق الهوائي؛ تثبيط مركزي (مخدّرات/أفيونات، انخفاض حرارة، أذية الجهاز العصبي المركزي)؛ أو تقييد (مُرخيات، انتفاخ بطن، شذوذ شوارد). العلامات: نعاس مطوّل، تنفّس بطيء (أو سريع سطحي)، انسداد، تسرّع قلب، لانظميات. و<strong>النالوكسون</strong> يعكس نقص التهوية الأفيوني؛ وادعَم التهوية ريثما ذلك. والذهول والتثبيط الدوراني والحُماض التنفّسي الشديد → تنبيب ودعم تهوية.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★★ الغثيان والقياء بعد العملية (PONV)',
          title: { en: 'Postoperative nausea & vomiting (PONV)', ar: 'الغثيان والقياء بعد العملية (PONV)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Risk factors:</strong> female sex, postoperative opioids, nonsmoking status, history of PONV or motion sickness, young age, longer anesthesia, volatile-anesthetic exposure, and surgery type.', ar: '<strong>عوامل الخطر:</strong> الجنس الأنثوي، أفيونات بعد العملية، عدم التدخين، قصة PONV أو دوار حركة، صغر العمر، تخدير أطول، التعرّض للمخدّرات الطيّارة، ونوع الجراحة.' },
              { en: 'Brainstem nausea/vomiting centers (e.g., <strong>chemoreceptor trigger zone</strong>) carry receptors for <strong>dopamine, acetylcholine, histamine, serotonin</strong>. Effective drugs: <strong>5-HT3 antagonists, D2 antagonists, NK1 antagonists, corticosteroids, antihistamines</strong>. A Cochrane review: aprepitant, ramosetron, granisetron, dexamethasone, ondansetron reduce vomiting — <strong>NK1 antagonists (aprepitant) most effective</strong>; fosaprepitant & droperidol help but less so. <strong>A combination beats a single agent</strong>; in high-risk patients use a multimodal approach including <strong>avoiding volatile anesthetics</strong>.', ar: 'مراكز الغثيان/القياء في جذع الدماغ (مثل <strong>منطقة الزناد الكيميائية</strong>) تحمل مستقبلات لـ<strong>الدوبامين والأستيل كولين والهيستامين والسيروتونين</strong>. والأدوية الفعّالة: <strong>مناهضات 5-HT3، مناهضات D2، مناهضات NK1، الكورتيكوستيرويدات، مضادات الهيستامين</strong>. ومراجعة كوكرين: أبريبيتانت، راموسيترون، غرانيسيترون، ديكساميثازون، أوندانسيترون تقلّل القياء — و<strong>مناهضات NK1 (أبريبيتانت) الأكثر فعالية</strong>؛ والفوسأبريبيتانت والدروبيريدول يساعدان لكن أقل. و<strong>التوليفة تتفوّق على دواء واحد</strong>؛ وفي عالي الخطورة استخدم مقاربة متعدّدة الوسائط تشمل <strong>تجنّب المخدّرات الطيّارة</strong>.' },
              { en: '<strong>Droperidol</strong> received an FDA black-box warning for <strong>QTc prolongation</strong> → ECG before and after administration.', ar: '<strong>الدروبيريدول</strong> حصل على تحذير FDA محاط بإطار أسود لـ<strong>إطالة QTc</strong> → تخطيط قلب قبل الإعطاء وبعده.' }
            ]},
            { type: 'table',
              caption: { en: 'Common antiemetic agents (Table 20.9)', ar: 'مضادات القياء الشائعة (جدول 20.9)' },
              headers: [ { en: 'Class / drug', ar: 'الصنف / الدواء' }, { en: 'Common side effects', ar: 'الآثار الجانبية الشائعة' } ],
              rows: [
                [ { en: 'D2 antagonists — phenothiazines (chlorpromazine, prochlorperazine)', ar: 'مناهضات D2 — فينوثيازينات (كلوربرومازين، بروكلوربيرازين)' }, { en: 'Sedation', ar: 'تركين' } ],
                [ { en: 'Butyrophenones (haloperidol, droperidol), metoclopramide', ar: 'بوتيروفينونات (هالوبيريدول، دروبيريدول)، ميتوكلوبراميد' }, { en: 'Dissociation; extrapyramidal effects', ar: 'انفصال؛ آثار خارج هرمية' } ],
                [ { en: 'Antihistamines (H1) — diphenhydramine, promethazine', ar: 'مضادات الهيستامين (H1) — ديفنهيدرامين، بروميثازين' }, { en: 'Sedation; dry mouth', ar: 'تركين؛ جفاف فم' } ],
                [ { en: 'Anticholinergics — scopolamine, atropine', ar: 'مضادات كولينية — سكوبولامين، أتروبين' }, { en: 'Sedation; dry mouth, tachycardia', ar: 'تركين؛ جفاف فم، تسرّع قلب' } ],
                [ { en: 'Serotonin (5-HT3) antagonists — ondansetron, aprepitant (NK1)', ar: 'مناهضات السيروتونين (5-HT3) — أوندانسيترون، أبريبيتانت (NK1)' }, { en: 'Headache, constipation', ar: 'صداع، إمساك' } ],
                [ { en: 'Corticosteroids — dexamethasone, methylprednisolone, hydrocortisone', ar: 'كورتيكوستيرويدات — ديكساميثازون، ميثيل بريدنيزولون، هيدروكورتيزون' }, { en: 'Glucose intolerance, altered wound healing, immunosuppression, renal effects', ar: 'عدم تحمّل غلوكوز، اضطراب التئام الجرح، كبت مناعي، آثار كلوية' } ]
              ]
            }
          ]
        },
        {
          type: 'card', hy: '★ انخفاض الحرارة والدوران وفقد البصر',
          title: { en: 'Hypothermia, circulatory & visual loss', ar: 'انخفاض الحرارة والدوران وفقد البصر' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Hypothermia:</strong> raises postop O2 consumption (shivering — can trigger myocardial ischemia in CAD), alters drug metabolism, impairs coagulation, and increases surgical infections. CMS designates <strong>perioperative normothermia</strong> a quality/Pay-for-Performance measure (≥35.5°C within 30 min before/15 min after anesthesia end for procedures >1 h). GA disrupts thermoregulation; anesthetic <strong>vasodilation redistributes core heat to the periphery</strong> (lost by radiation; also conduction, convection, evaporation). <strong>Forced-air and circulating-water warmers</strong> are most effective for active warming; IV-fluid and airway warmers limit loss but do not actively warm; preoperative warming helps short cases.', ar: '<strong>انخفاض الحرارة:</strong> يرفع استهلاك O2 بعد العملية (القشعريرة — قد تُحرّض إقفاراً قلبياً في الداء الإكليلي)، يُغيّر استقلاب الأدوية، يُضعف التخثّر، ويزيد الأخماج الجراحية. وتعدّ CMS <strong>الحرارة الطبيعية (السواء الحراري) حول العملية</strong> مقياس جودة/أداء (≥35.5°م خلال 30 د قبل/15 د بعد نهاية التخدير للإجراءات >ساعة). والتخدير العام يعطّل تنظيم الحرارة؛ والتوسّع الوعائي التخديري <strong>يعيد توزيع حرارة المركز إلى المحيط</strong> (تُفقَد بالإشعاع؛ وأيضاً التوصيل والحمل والتبخّر). و<strong>مدافئ الهواء المدفوع والماء الدائر</strong> الأكثر فعالية للتدفئة الفاعلة؛ ومدافئ السوائل الوريدية والطريق الهوائي تحدّ من الفقد لكنها لا تُدفّئ فاعلياً؛ والتدفئة قبل العملية تفيد الحالات القصيرة.' },
              { en: '<strong>Circulatory:</strong> PACU <strong>hypotension</strong> is most often <strong>hypovolemia</strong> (also residual anesthetic, cardiac dysfunction, arrhythmias, anaphylaxis, transfusion reaction, tamponade, PE, drug reactions, adrenal insufficiency, hypoxemia) → support with fluids, vasoactives, Trendelenburg, oxygen while diagnosing. PACU <strong>hypertension</strong> is most often <strong>pain, anxiety, or inadequately managed essential HTN</strong> (rule out hypercapnia; rarely hypoglycemia, drug reactions, hyperthyroidism, pheochromocytoma, MH, bladder distension) → identify and correct the cause.', ar: '<strong>الدوران:</strong> <strong>هبوط الضغط</strong> في الإفاقة غالباً <strong>نقص حجم</strong> (وأيضاً بقايا مخدّر، خلل قلبي، لانظميات، تأق، تفاعل نقل دم، اندحاس، صمّة رئوية، تفاعلات دوائية، قصور كظري، نقص أكسجة) → ادعم بالسوائل والأدوية الوعائية ووضعية ترندلنبرغ والأكسجين أثناء التشخيص. و<strong>ارتفاع الضغط</strong> في الإفاقة غالباً <strong>ألم أو قلق أو ضغط أساسي غير مضبوط</strong> (استبعِد فرط الكربون؛ ونادراً نقص سكر، تفاعلات دوائية، فرط درق، ورم القواتم، MH، امتلاء مثانة) → اكشف السبب وصحّحه.' },
              { en: '<strong>Postoperative visual loss:</strong> rare but devastating; most common after prolonged <strong>prone spine surgery</strong> or cardiac surgery (incidence ~0.03–0.2%). Causes: <strong>central retinal artery occlusion, cortical blindness, ischemic optic neuropathy</strong>. Risk factors (incompletely understood): obesity, prolonged surgery, high intraoperative blood loss, lower colloid-to-crystalloid ratio. The ASA has a practice advisory on it.', ar: '<strong>فقد البصر بعد العملية:</strong> نادر لكنه مدمّر؛ أشيع بعد <strong>جراحة شوكية انبطاحية مطوّلة</strong> أو جراحة قلب (الحدوث ~0.03–0.2%). الأسباب: <strong>انسداد شريان الشبكية المركزي، عمى قشري، اعتلال عصب بصري إقفاري</strong>. وعوامل الخطر (غير مفهومة تماماً): البدانة، طول الجراحة، نزف عالٍ داخل العملية، نسبة غرواني/بلّوري أدنى. ولدى ASA إرشاد عملي حوله.' }
            ]}
          ]
        }
      ]
    },
    /* ===================== 12) تدبير الألم الحاد ===================== */
    {
      id: 'pain',
      title: { en: 'Acute Pain Management', ar: 'تدبير الألم الحاد' },
      intro: { en: 'Source: Sabiston 22e, Ch.20 — Acute Pain (mechanisms, opioids, NSAIDs, adjuncts, neuraxial, PCA).', ar: 'المصدر: Sabiston ط22، فصل 20 — الألم الحاد (الآليات، الأفيونات، NSAIDs، المساعِدات، المحوري، PCA).' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Pain — common and significant in surgery — has historically been under-evaluated and undertreated. Milestones: a 1990 call for better pain care, "pain as the fifth vital sign" (Joint Commission 2001), then the opioid epidemic. <strong>Acute pain</strong> is short-lived and resolves with healing/withdrawal of the noxious stimulus (minutes–days); its acute stress response actually serves a <strong>useful protective function</strong> (it warns of and limits further injury), although leaving it undertreated still drives harmful physiologic changes. By contrast, <strong>chronic/persistent surgical pain</strong> = pain ≥3 months beyond the usual acute course or expected healing — it <strong>serves no useful purpose</strong> and is now regarded as a <strong>disease in its own right</strong>.`,
            ar: `الألم — شائع ومهمّ في الجراحة — جرى تقييمه ومعالجته دون الكفاية تاريخياً. والمحطّات: نداء 1990 لرعاية ألم أفضل، «الألم كعلامة حيوية خامسة» (اللجنة المشتركة 2001)، ثم وباء الأفيونات. و<strong>الألم الحاد</strong> قصير الأمد يزول بالشفاء/سحب المنبّه المؤذي (دقائق–أيام)؛ واستجابة الشدّة الحادة فيه تؤدّي في الواقع <strong>وظيفة وقائية مفيدة</strong> (تُنذِر بالأذية وتحدّ من تفاقمها)، مع أن تركه دون معالجة كافية يُحدِث تغيّرات فيزيولوجية ضائرة. وبالمقابل، <strong>الألم المزمن/الجراحي المستمر</strong> = ألم ≥3 أشهر بعد المسار الحاد المعتاد أو الشفاء المتوقّع — وهو <strong>لا يؤدّي أي وظيفة مفيدة</strong> ويُعدّ الآن <strong>داءً قائماً بحدّ ذاته</strong>.`
          }
        },
        {
          type: 'card', highlight: true, hy: '★★ آليات الألم (الاستقبال الألمي)',
          title: { en: 'Mechanisms of acute pain (nociception)', ar: 'آليات الألم الحاد (الاستقبال الألمي)' },
          blocks: [
            { type: 'paragraph', html: {
              en: `IASP defines pain as "an unpleasant sensory and emotional experience associated with, or resembling that associated with, actual or potential tissue damage" — emphasizing both sensory and <strong>affective</strong> components. Tissue injury triggers <strong>nociception</strong> in four steps:`,
              ar: `تعرّف الجمعية الدولية لدراسة الألم الألمَ بأنه «تجربة حسّية وعاطفية مزعجة مرتبطة بأذية نسيجية فعلية أو محتملة، أو شبيهة بها» — مؤكّدةً المكوّنين الحسّي و<strong>العاطفي</strong>. والأذية النسيجية تُطلق <strong>الاستقبال الألمي</strong> في أربع خطوات:`
            }},
            { type: 'ordered-list', items: [
              { en: '<strong>Transduction:</strong> the noxious stimulus is converted to an electrical signal at free nerve endings (<strong>nociceptors</strong>), widely distributed in somatic & visceral tissues.', ar: '<strong>التحويل:</strong> يُحوَّل المنبّه المؤذي إلى إشارة كهربائية عند النهايات العصبية الحرّة (<strong>مستقبلات الألم</strong>)، المنتشرة في النسج الجسدية والحشوية.' },
              { en: '<strong>Transmission:</strong> the signal travels via primary afferents (mainly <strong>A & C fibers</strong>) to the spinal cord, then ascending tracts (incl. <strong>spinothalamic</strong>) to brainstem/thalamus, then thalamocortical pathways to the cortex.', ar: '<strong>النقل:</strong> تنتقل الإشارة عبر الواردات الأولية (أساساً <strong>ألياف A وC</strong>) إلى النخاع الشوكي، ثم السبل الصاعدة (منها <strong>الشوكي المهادي</strong>) إلى جذع الدماغ/المهاد، ثم السبل المهادية القشرية إلى القشرة.' },
              { en: '<strong>Modulation:</strong> enhancement or suppression of the signal, mainly in the <strong>dorsal horn (substantia gelatinosa)</strong>.', ar: '<strong>التعديل:</strong> تعزيز أو كبت الإشارة، أساساً في <strong>القرن الظهري (المادة الهلامية)</strong>.' },
              { en: '<strong>Perception:</strong> the signal reaches the cerebral cortex (subjective, highly variable). The first three steps are sensory/discriminative; perception is the subjective/emotional experience.', ar: '<strong>الإدراك:</strong> تصل الإشارة إلى القشرة المخّية (ذاتي، متغيّر جداً). والخطوات الثلاث الأولى حسّية/تمييزية؛ والإدراك هو التجربة الذاتية/العاطفية.' }
            ]}
          ]
        },
        {
          type: 'paragraph',
          html: {
            en: `<strong>Methods of analgesia:</strong> agents are chosen by pain type (somatic vs neuropathic) and include <strong>opioids, NSAIDs, acetaminophen, gabapentinoids, muscle relaxants, NMDA antagonists, α2-agonists, and local anesthetics</strong>; agonist/antagonists like buprenorphine are used for pain and opioid use disorder. Routes: oral, parenteral, epidural, intrathecal. Mild-moderate pain → oral agents; moderate-severe or rapid control → parenteral, with <strong>IV preferred over IM/SC</strong> (IM is painful, erratic absorption, variable levels).`,
            ar: `<strong>طرق التسكين:</strong> تُختار الأدوية بحسب نوع الألم (جسدي مقابل عصبي) وتشمل <strong>الأفيونات، NSAIDs، الباراسيتامول، الغابابنتينويدات، مُرخيات العضل، مناهضات NMDA، ناهضات α2، والمخدّرات الموضعية</strong>؛ والناهضات/المناهضات كالبوبرينورفين تُستعمل للألم واضطراب تعاطي الأفيونات. والطرق: فموي، حقني، فوق الجافية، داخل القراب. والألم الخفيف–المتوسّط → فموي؛ والمتوسّط–الشديد أو الحاجة لسيطرة سريعة → حقني، مع <strong>تفضيل الوريدي على العضلي/تحت الجلد</strong> (العضلي مؤلم، امتصاص متقلّب، مستويات متغيّرة).`
          }
        },
        {
          type: 'card', hy: '★ الأفيونات في الألم الحاد',
          title: { en: 'Opioids for acute pain', ar: 'الأفيونات في الألم الحاد' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Bind CNS opioid receptors to modulate nociception. Best-characterized: <strong>μ1 (supraspinal analgesia), μ2, δ & κ (spinal analgesia)</strong>. <strong>Strong opioids</strong> (morphine — prototype; hydromorphone, fentanyl, methadone, meperidine) suit moderate-to-severe, constant pain; <strong>weak opioids</strong> (oxycodone, hydrocodone, codeine, tramadol) suit mild-to-moderate, intermittent pain (often with acetaminophen).', ar: 'ترتبط بمستقبلات الأفيون المركزية لتعديل الاستقبال الألمي. والأفضل توصيفاً: <strong>μ1 (تسكين فوق شوكي)، μ2، δ وκ (تسكين شوكي)</strong>. و<strong>الأفيونات القوية</strong> (مورفين — النموذج؛ هيدرومورفون، فنتانيل، ميثادون، ميبيريدين) تناسب الألم المتوسّط–الشديد الثابت؛ و<strong>الأفيونات الضعيفة</strong> (أوكسيكودون، هيدروكودون، كودئين، ترامادول) تناسب الخفيف–المتوسّط المتقطّع (غالباً مع الباراسيتامول).' },
              { en: '<strong>Morphine</strong> → active metabolites morphine-3- & morphine-6-glucuronide accumulate in <strong>renal impairment → respiratory depression</strong>; for renal dysfunction prefer <strong>fentanyl/hydromorphone</strong>. <strong>Meperidine</strong> → also has <strong>anticholinergic, local-anesthetic, serotonergic & noradrenergic</strong> properties (serotonin-syndrome risk); toxic metabolite <strong>normeperidine</strong> accumulates → seizure-like activity (esp. elderly, dehydrated, renal impairment) → declining use. <strong>Methadone</strong> — long-acting μ-agonist with NMDA antagonism → useful for major surgery in opioid-tolerant patients. <strong>Tramadol</strong> — weak opioid that also weakly inhibits serotonin/norepinephrine reuptake (centrally acting, oral).', ar: '<strong>المورفين</strong> → مستقلَبات فعّالة (مورفين-3- ومورفين-6-غلوكورونيد) تتراكم في <strong>القصور الكلوي → تثبيط تنفّسي</strong>؛ وفي الخلل الكلوي يُفضَّل <strong>الفنتانيل/الهيدرومورفون</strong>. <strong>الميبيريدين</strong> → مستقلَب سامّ <strong>نورميبيريدين</strong> يتراكم → نشاط شبيه بالاختلاج (خاصة المسنّين، المتجفّفين، القصور الكلوي) → استعمال متناقص. <strong>الميثادون</strong> — ناهض μ طويل المفعول بمناهضة NMDA → مفيد للجراحة الكبرى في متحمّلي الأفيونات. <strong>الترامادول</strong> — أفيون ضعيف يثبّط أيضاً إعادة قبط السيروتونين/النورأدرينالين بضعف (مركزي المفعول، فموي).' },
              { en: '<strong>Side effects:</strong> nausea, pruritus, sedation, mental clouding, decreased gastric motility, urinary retention, respiratory depression. Understand: <strong>tolerance</strong> (normal physiologic — a previously effective dose stops working; develops to analgesia but NOT to respiratory depression/constipation), <strong>opioid-induced hyperalgesia</strong> (high dose/prolonged exposure lowers pain threshold), <strong>addiction/psychological dependence</strong> (compulsive misuse despite harm), and <strong>physical dependence</strong> (normal; withdrawal on sudden stop/antagonist — short perioperative courses rarely cause it).', ar: '<strong>الآثار الجانبية:</strong> غثيان، حكّة، تركين، تغيّم ذهني، نقص حركية المعدة، احتباس بول، تثبيط تنفّسي. وافهم: <strong>التحمّل</strong> (فيزيولوجي طبيعي — جرعة كانت فعّالة تتوقّف؛ يتطوّر للتسكين لا للتثبيط التنفّسي/الإمساك)، و<strong>فرط الألم المُحدَث بالأفيون</strong> (الجرعة العالية/التعرّض المطوّل يخفض عتبة الألم)، و<strong>الإدمان/الاعتماد النفسي</strong> (إساءة قهرية رغم الضرر)، و<strong>الاعتماد الجسدي</strong> (طبيعي؛ سحب عند الإيقاف المفاجئ/المناهض — والدورات القصيرة حول العملية نادراً تسبّبه).' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ NSAIDs ومضادات NMDA وα2 والغابابنتينويدات',
          title: { en: 'NSAIDs, NMDA antagonists, α2-agonists & gabapentinoids', ar: 'NSAIDs ومضادات NMDA وناهضات α2 والغابابنتينويدات' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>NSAIDs</strong> reduce pain and opioid use (multimodal); inhibit <strong>cyclooxygenase (COX) → less prostaglandin</strong> (prostaglandins sensitize nociceptors). There are at least two COX isoforms: <strong>COX-1 is constitutive</strong> (continuously expressed, supporting housekeeping roles such as gastric mucosal protection and platelet function) while <strong>COX-2 is inducible</strong> (upregulated mainly at sites of inflammation); traditional NSAIDs are <strong>nonselective</strong> COX inhibitors, which is why their gastric and platelet adverse effects largely track COX-1 blockade. Side effects limit perioperative use: <strong>gastric ulceration, bleeding, renal injury</strong>. <strong>Ketorolac</strong> (parenteral): optional 30 mg IV load then 15 mg IV q6h, <strong>max 5 days</strong>; avoid in gastropathy, platelet dysfunction/thrombocytopenia, allergy, renal impairment, hypovolemia; caution in elderly. <strong>COX-2 selective (celecoxib</strong>, the only US one): less GI bleeding/renal effect — in a total-knee-arthroplasty study, <strong>celecoxib 200 mg</strong> 1 h before surgery then every 12 h for 5 days lowered PCA morphine use (<strong>15.1 vs 19.7 mg</strong>), reduced early pain scores, and improved knee range of motion — but concerns remain about <strong>cardiovascular events and bone healing</strong>; FDA placed a <strong>black-box warning on all NSAIDs</strong> after rofecoxib (↑MI/stroke).', ar: '<strong>NSAIDs</strong> تقلّل الألم واستهلاك الأفيونات (متعدّد الوسائط)؛ تثبّط <strong>الأكسدة الحلقية (COX) → بروستاغلاندينات أقل</strong> (تُحسّس مستقبلات الألم). وهناك على الأقل نمطان من COX: <strong>COX-1 بنيوي/تأسيسي (constitutive)</strong> (يُعبَّر باستمرار ويدعم وظائف صيانية كحماية مخاطية المعدة ووظيفة الصفيحات)، بينما <strong>COX-2 محرَّض (inducible)</strong> (يرتفع تعبيره أساساً في مواقع الالتهاب)؛ وNSAIDs التقليدية مثبّطات <strong>غير انتقائية</strong> لـCOX، ولذلك تتبع آثارها المعدية والصفيحية إلى حدّ كبير حصار COX-1. والآثار الجانبية تحدّ الاستعمال حول العملية: <strong>تقرّح معدي، نزف، أذية كلوية</strong>. <strong>كيتورولاك</strong> (حقني): تحميل اختياري 30 ملغ وريدياً ثم 15 ملغ كل 6 سا، <strong>أقصى 5 أيام</strong>؛ يُتجنّب في اعتلال المعدة، خلل الصفيحات/نقصها، التحسّس، القصور الكلوي، نقص الحجم؛ وحذر في المسنّين. و<strong>الانتقائي لـCOX-2 (سيليكوكسيب</strong>، الوحيد في أمريكا): نزف هضمي/أثر كلوي أقل — وفي دراسة على تبديل مفصل الركبة خفّض <strong>سيليكوكسيب 200 ملغ</strong> قبل الجراحة بساعة ثم كل 12 ساعة لمدة 5 أيام استهلاكَ مورفين الـPCA (<strong>15.1 مقابل 19.7 ملغ</strong>)، وقلّل درجات الألم الباكرة، وحسّن مدى حركة الركبة — لكن تبقى مخاوف من <strong>أحداث قلبية وعائية والتئام العظم</strong>؛ ووضعت FDA <strong>تحذيراً أسود على كل NSAIDs</strong> بعد روفيكوكسيب (↑احتشاء/سكتة).' },
              { en: '<strong>NMDA antagonists</strong> may prevent central sensitization (a path to chronic pain). <strong>Ketamine</strong>: bolus and/or infusion <strong>2–5 µg/kg/min</strong> reduced pain scores & morphine use at 24–48 h, and reduced hyperalgesia area; one study showed 6-month chronic-pain reduction (8% vs 21%); causes hypertension/tachycardia at higher boluses, no significant respiratory depression. <strong>Memantine</strong> (oral) data unclear. <strong>Magnesium</strong> also antagonizes NMDA and lowers postop pain scores without significant adverse events.', ar: '<strong>مناهضات NMDA</strong> قد تمنع التحسّس المركزي (طريق للألم المزمن). <strong>الكيتامين</strong>: جرعة و/أو تسريب <strong>2–5 ميكروغرام/كغ/دقيقة</strong> قلّل درجات الألم واستعمال المورفين عند 24–48 سا، وقلّل مساحة فرط الألم؛ وأظهرت دراسة خفضاً للألم المزمن عند 6 أشهر (8% مقابل 21%)؛ يُحدِث ارتفاع ضغط/تسرّع قلب بالجرعات الأعلى، بلا تثبيط تنفّسي مهمّ. و<strong>ميمانتين</strong> (فموي) بياناته غير واضحة. و<strong>المغنيزيوم</strong> يناهض NMDA أيضاً ويخفض درجات ألم العملية بلا أحداث ضائرة مهمّة.' },
              { en: '<strong>α2-agonists</strong> impair pain transmission in the dorsal-horn substantia gelatinosa. <strong>Clonidine</strong> — limited perioperatively (potent antihypertensive). <strong>Dexmedetomidine</strong> (ICU sedative, increasingly perioperative): some opioid-sparing effect but no clear pain difference vs placebo; an opioid-free trial was stopped early for <strong>bradycardia</strong> but showed less morphine/PONV at 48 h; a cardiac-surgery infusion reduced in-hospital/30-day/1-year mortality and complications incl. delirium. <strong>Guanfacine</strong> (oral) — emerging for delirium/pain, minimal cardiovascular side effects.', ar: '<strong>ناهضات α2</strong> تعيق نقل الألم في المادة الهلامية بالقرن الظهري. <strong>كلونيدين</strong> — محدود حول العملية (خافض ضغط قوي). <strong>دكسميديتوميدين</strong> (مركّن العناية، متزايد حول العملية): بعض التقتير الأفيوني لكن بلا فرق ألم واضح مقابل الغُفل؛ وأُوقفت تجربة خالية من الأفيون باكراً لـ<strong>البطء القلبي</strong> لكنها أظهرت مورفيناً/PONV أقل عند 48 سا؛ وتسريب في جراحة القلب خفض وفيات المشفى/30 يوماً/سنة والاختلاطات بما فيها الهذيان. <strong>غوانفاسين</strong> (فموي) — ناشئ للهذيان/الألم، بآثار قلبية وعائية ضئيلة.' },
              { en: '<strong>Gabapentinoids</strong> (gabapentin, pregabalin) for chronic neuropathic pain; perioperative use is debated. Some analgesic benefit needed <strong>900–1200 mg gabapentin</strong> (e.g., less morphine after lumbar laminectomy), but a 281-trial meta-analysis found <strong>no clinically significant analgesic effect</strong> (slightly less PONV but more dizziness/visual disturbance), and a 967,547-patient cohort (>65 yr) showed <strong>increased delirium, new antipsychotic use, and pneumonia</strong> after major surgery.', ar: '<strong>الغابابنتينويدات</strong> (غابابنتين، بريغابالين) للألم العصبي المزمن؛ والاستعمال حول العملية مُختلَف عليه. وبعض الفائدة المسكّنة احتاج <strong>900–1200 ملغ غابابنتين</strong> (مثلاً مورفين أقل بعد استئصال الصفيحة القطنية)، لكن تحليلاً تلوياً لـ281 تجربة وجد <strong>لا أثر مسكّن مهمّ سريرياً</strong> (PONV أقل قليلاً لكن دوار/اضطراب بصري أكثر)، وأظهر مجموع 967,547 مريضاً (>65 سنة) <strong>زيادة الهذيان واستعمال مضادات الذهان الجديد وذات الرئة</strong> بعد الجراحة الكبرى.' }
            ]}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ التسكين متعدّد الوسائط والمحوري وPCA',
          title: { en: 'Multimodal, neuraxial analgesia & IV PCA', ar: 'التسكين متعدّد الوسائط والمحوري وPCA الوريدي' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Local anesthetics for acute pain:</strong> block Na channels; used IV, in regional blocks, and neuraxially. IV lidocaine infusions may improve pain (mixed data); incisional infiltration evidence is mixed; topical <strong>EMLA</strong> (prilocaine + lidocaine) for superficial procedures must be applied well in advance.', ar: '<strong>المخدّرات الموضعية للألم الحاد:</strong> تحصر قنوات Na؛ تُستعمل وريدياً، في الحصارات الناحية، ومحورياً. وتسريب الليدوكائين الوريدي قد يحسّن الألم (بيانات متباينة)؛ وأدلة الارتشاح بموقع الشقّ متباينة؛ و<strong>EMLA</strong> الموضعي (بريلوكائين + ليدوكائين) للإجراءات السطحية يجب تطبيقه قبل وقت كافٍ.' },
              { en: '<strong>Multimodal analgesia:</strong> combining classes (opioids, NSAIDs, acetaminophen, gabapentinoids, local anesthetics) is <strong>synergistic</strong> — potentiates benefit, lowers each drug\'s dose and side-effect burden. Choice depends on history, patient preference, extent of surgery, expected pain, staff experience, and recovery setting.', ar: '<strong>التسكين متعدّد الوسائط:</strong> دمج الأصناف (أفيونات، NSAIDs، باراسيتامول، غابابنتينويدات، مخدّرات موضعية) <strong>تآزري</strong> — يعزّز الفائدة ويخفض جرعة كل دواء وعبء آثاره. والاختيار يعتمد على القصة وتفضيل المريض ومدى الجراحة والألم المتوقّع وخبرة الكادر وبيئة التعافي.' },
              { en: '<strong>Neuraxial analgesia</strong> (epidural/intrathecal): single injection, intermittent/continuous catheter, or patient-controlled epidural. Screen for <strong>abnormal coagulation/antiplatelet/anticoagulant</strong> use (spinal hematoma risk). Opioids act at dorsal-horn receptors in much smaller doses; <strong>lipid solubility matters: hydrophilic morphine</strong> stays in CSF longer → slow onset, long duration, wide dermatomal spread, <strong>risk of late respiratory depression</strong>; <strong>lipophilic fentanyl</strong> → fast onset, short duration, segmental, limited late respiratory depression. Local anesthetics (bupivacaine/ropivacaine) at low concentration give <strong>differential block</strong> (sensory > motor) with less tachyphylaxis; combining opioid + local anesthetic reaps both benefits. A meta-analysis: <strong>epidural analgesia (any agent/location) is superior to parenteral opioids</strong>.', ar: '<strong>التسكين المحوري</strong> (فوق الجافية/داخل القراب): حقنة واحدة، قثطرة متقطّعة/مستمرة، أو فوق جافية يتحكّم بها المريض. افحص استعمال <strong>اضطراب التخثّر/مضادات الصفيحات/مضادات التخثّر</strong> (خطر ورم دموي شوكي). والأفيونات تعمل على مستقبلات القرن الظهري بجرعات أصغر بكثير؛ و<strong>الذوبانية الدهنية مهمّة: المورفين المحبّ للماء</strong> يبقى في السائل الدماغي الشوكي أطول → بدء بطيء، مدة طويلة، انتشار جلدي واسع، <strong>خطر تثبيط تنفّسي متأخّر</strong>؛ و<strong>الفنتانيل المحبّ للدهن</strong> → بدء سريع، مدة قصيرة، قطعي، تثبيط تنفّسي متأخّر محدود. والمخدّرات الموضعية (بوبيفاكائين/روبيفاكائين) بتركيز منخفض تعطي <strong>حصاراً تفاضلياً</strong> (حسّي > حركي) بتسرّع تحمّل أقل؛ ودمج أفيون + مخدّر موضعي يجمع الفائدتين. وتحليل تلوي: <strong>التسكين فوق الجافية (أي عامل/موقع) متفوّق على الأفيونات الحقنية</strong>.' },
              { en: '<strong>IV patient-controlled analgesia (PCA):</strong> minimizes delivery steps, increases patient autonomy → prompt analgesia, smaller more frequent doses, steadier levels, fewer side effects. Opioids are the agents (<strong>hydromorphone</strong> most chosen; morphine, fentanyl). Candidates understand the device and can activate it (children ≥4 yr and most adults incl. geriatric). Orders specify drug, concentration, loading dose, bolus, basal rate, lockout, dose limits. <strong>Routine basal infusion is NOT recommended</strong> (↑respiratory depression without better pain control) — reserve basal for severe pain (extensive surgery/trauma) or opioid-tolerant patients.', ar: '<strong>التسكين الوريدي المتحكّم به من المريض (PCA):</strong> يقلّل خطوات الإيصال ويزيد استقلالية المريض → تسكين فوري، جرعات أصغر أكثر تواتراً، مستويات أثبت، آثار أقل. والأفيونات هي العوامل (<strong>هيدرومورفون</strong> الأكثر اختياراً؛ مورفين، فنتانيل). والمرشّحون يفهمون الجهاز ويستطيعون تفعيله (الأطفال ≥4 سنوات ومعظم البالغين بمن فيهم المسنّون). والأوامر تحدّد الدواء والتركيز وجرعة التحميل والدفعة والمعدّل الأساسي وفترة القفل وحدود الجرعة. و<strong>التسريب الأساسي الروتيني غير موصى به</strong> (↑تثبيط تنفّسي بلا تحسّن في السيطرة) — واحفظ الأساسي للألم الشديد (جراحة/رضّ واسع) أو متحمّلي الأفيونات.' }
            ]}
          ]
        }
      ]
    },
    /* ===================== 13) مرضى ألم خاصون والخلاصة ===================== */
    {
      id: 'special',
      title: { en: 'Specific Acute-Pain Patients & Conclusions', ar: 'مرضى ألم حاد خاصون والخلاصة' },
      intro: { en: 'Source: Sabiston 22e, Ch.20 — Specific Types of Acute Pain Patients & Conclusions.', ar: 'المصدر: Sabiston ط22، فصل 20 — أنواع خاصة من مرضى الألم الحاد والخلاصة.' },
      blocks: [
        {
          type: 'card', hy: '★ المريض ذو الألم المزمن',
          title: { en: 'History of chronic pain', ar: 'قصة ألم مزمن' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Chronic pain = persisting <strong>3 months</strong> beyond expected recovery/onset; can be <strong>somatic or neuropathic</strong>. Neuropathic syndromes follow nervous-system injury; <strong>central sensitization</strong> (increased CNS nociceptive signaling → hypersensitivity) underlies them. Risk factors for chronic pain: <strong>surgical-site infection, intraoperative nerve trauma, diabetes mellitus, nerve entrapment by cancer</strong>.', ar: 'الألم المزمن = مستمر <strong>3 أشهر</strong> بعد التعافي/البدء المتوقّع؛ وقد يكون <strong>جسدياً أو عصبياً</strong>. والمتلازمات العصبية تتلو أذية الجهاز العصبي؛ و<strong>التحسّس المركزي</strong> (زيادة الإشارات الألمية المركزية → فرط حساسية) يكمن وراءها. وعوامل خطر الألم المزمن: <strong>خمج موقع الجراحة، رضّ عصب داخل العملية، السكري، انحصار عصب بالسرطان</strong>.' },
              { en: 'Diagnosis is hard early postop → perform careful pain assessment at follow-up (e.g., after amputation, patients may be reluctant to report <strong>phantom-limb</strong> sensation/pain → ask directly, reassure, treat). Refer to a pain-medicine consultant when a chronic postoperative pain syndrome is diagnosed; treatments: <strong>antidepressants, anticonvulsants, nerve blocks, physical therapy, psychological techniques</strong>.', ar: 'التشخيص صعب باكراً بعد العملية → أجرِ تقييم ألم دقيقاً عند المتابعة (مثلاً بعد البتر قد يُحجم المرضى عن الإبلاغ عن إحساس/ألم <strong>الطرف الشبحي</strong> → اسأل مباشرةً، طمئِن، عالِج). وأحِل إلى استشاري طبّ الألم عند تشخيص متلازمة ألم مزمن بعد العملية؛ والعلاجات: <strong>مضادات اكتئاب، مضادات اختلاج، حصارات عصبية، علاج فيزيائي، تقنيات نفسية</strong>.' },
              { en: 'Patients on <strong>chronic opioids</strong> may show <strong>tolerance and hyperalgesia</strong> → higher pain scores and analgesic doses. Steps to effective analgesia: obtain a preoperative pain history, choose anesthetic/surgical techniques that minimize tissue trauma and the stress response, and plan postoperative analgesia carefully.', ar: 'مرضى <strong>الأفيونات المزمنة</strong> قد يُظهرون <strong>تحمّلاً وفرط ألم</strong> → درجات ألم وجرعات مسكّنة أعلى. وخطوات التسكين الفعّال: خذ قصة ألم قبل العملية، اختر تقنيات تخدير/جراحة تقلّل الرضّ النسيجي واستجابة الشدّة، وخطّط للتسكين بعد العملية بعناية.' }
            ]}
          ]
        },
        {
          type: 'compare-grid', hy: '★★ البوبرينورفين واضطراب التعاطي',
          cards: [
            { variant: 'acute', title: { en: 'Patients on buprenorphine', ar: 'مرضى البوبرينورفين' }, blocks: [{ type: 'paragraph', html: {
              en: `Buprenorphine (an opioid <strong>agonist/antagonist</strong>) is taken for pain or opioid use disorder. Recommendation: <strong>continue it at a reduced dose</strong> through the perioperative period — but patients then need <strong>larger opioid doses to overcome the antagonist effect</strong>. Most effective: <strong>hydromorphone and fentanyl</strong>; standard oral oxycodone/hydrocodone will <strong>not</strong> be effective. <strong>Giving buprenorphine acutely</strong> to a patient who needs opioids can <strong>trigger withdrawal</strong>.`,
              ar: `البوبرينورفين (<strong>ناهض/مناهض</strong> أفيوني) يُؤخذ للألم أو اضطراب تعاطي الأفيونات. التوصية: <strong>أكمِله بجرعة مخفّضة</strong> طوال الفترة حول الجراحية — لكن المرضى يحتاجون عندها <strong>جرعات أفيونية أكبر لتجاوز أثر المناهض</strong>. والأفعل: <strong>هيدرومورفون وفنتانيل</strong>؛ والأوكسيكودون/الهيدروكودون الفمويان المعياريان <strong>لن</strong> يكونا فعّالين. و<strong>إعطاء البوبرينورفين بشكل حاد</strong> لمريض يحتاج الأفيونات قد <strong>يُحرّض السحب</strong>.`
            } }] },
            { variant: 'chronic', title: { en: 'Substance use disorder', ar: 'اضطراب تعاطي المواد' }, blocks: [{ type: 'paragraph', html: {
              en: `Patients with a history of substance abuse are <strong>frequently undertreated</strong> for acute pain. Contributors: stigma, provider misunderstanding, and inappropriate pain behavior (e.g., exaggerated expression beyond what a provider expects). Effective analgesia is achievable with <strong>strict guidelines, patient education, and appropriate use of consultants and modalities (e.g., regional analgesia)</strong>.`,
              ar: `مرضى قصة إساءة استعمال المواد <strong>كثيراً ما يُعالَجون دون الكفاية</strong> للألم الحاد. والمساهمات: الوصمة، سوء فهم المزوّد، والسلوك الألمي غير الملائم (مثل تعبير مبالغ فيه يفوق ما يتوقّعه المزوّد). والتسكين الفعّال ممكن بـ<strong>إرشادات صارمة وتثقيف المريض والاستعمال الملائم للاستشاريين والوسائل (مثل التسكين الناحي)</strong>.`
            } }] }
          ]
        },
        {
          type: 'card', hy: '★ الأطفال والمسنّون',
          title: { en: 'Pediatric & elderly patients', ar: 'الأطفال والمسنّون' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Pediatric:</strong> children feel acute postoperative/post-traumatic pain as severely as adults — the myth that neonates/infants/children do not perceive pain is <strong>refuted</strong>. Use age-tailored pain-assessment tools and adult-like modalities/agents; <strong>dose by weight</strong>. Neonates → nurse-controlled analgesia; older children → IV PCA. Regional anesthesia is increasingly used (epidural or caudal catheter/single shot; peripheral catheters); topical <strong>EMLA</strong> minimizes IV-placement and superficial-procedure pain.', ar: '<strong>الأطفال:</strong> يشعرون بالألم الحادّ بعد العملية/الرضّ بشدّة كالبالغين — وخرافة أن الولدان/الرضّع/الأطفال لا يدركون الألم <strong>مدحوضة</strong>. استخدم أدوات تقييم ألم ملائمة للعمر ووسائل/أدوية شبيهة بالبالغين؛ و<strong>جرعِن بالوزن</strong>. الولدان → تسكين تتحكّم به الممرضة؛ والأكبر → PCA وريدي. والتخدير الناحي يتزايد (فوق جافية أو قثطرة ذيلية/حقنة واحدة؛ قثاطر محيطية)؛ و<strong>EMLA</strong> الموضعي يقلّل ألم وضع الوريد والإجراءات السطحية.' },
              { en: '<strong>Elderly:</strong> a growing share of surgical/trauma patients. Pain assessment must be tailored to <strong>mental status & cognition</strong>; modality/agent choice must account for <strong>underlying disease, analgesics not recommended in the elderly, and decreased organ function</strong>.', ar: '<strong>المسنّون:</strong> حصّة متزايدة من مرضى الجراحة/الرضّ. ويجب تكييف تقييم الألم لـ<strong>الحالة العقلية والإدراك</strong>؛ واختيار الوسيلة/الدواء يراعي <strong>الأمراض الكامنة، والمسكّنات غير الموصى بها للمسنّين، ونقص الوظيفة العضوية</strong>.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'success', hy: '★ الخلاصة',
          html: {
            en: `<strong>Conclusions:</strong> modern anesthesia is safe and effective for the vast majority, thanks to advances in equipment, monitors, and drugs. With many techniques available, the anesthetic and postoperative pain regimen are chosen by the procedure\'s requirements, patient preferences, and the anesthesiologist\'s experience. As patients with greater comorbidity increasingly receive surgery, practice keeps evolving toward better risk assessment/adjustment and optimized care.`,
            ar: `<strong>الخلاصة:</strong> التخدير الحديث آمن وفعّال للغالبية العظمى، بفضل التقدّم في التجهيزات والمراقِبات والأدوية. ومع توفّر تقنيات كثيرة، يُختار نظام التخدير والتسكين بعد العملية بحسب متطلّبات العملية وتفضيلات المريض وخبرة المخدّر. ومع تلقّي مرضى ذوي أمراض مرافقة أكبر للجراحة باطّراد، تستمرّ الممارسة في التطوّر نحو تقييم/تعديل أفضل للخطر ورعاية مُحسَّنة.`
          }
        }
      ]
    }
  ],

  quizMeta: { title: 'بنك أسئلة — التخدير وتدبير الألم (كامل)', intro: 'أسئلة شاملة على كامل فصل التخدير (Sabiston 20). اختر الإجابة ليظهر التفسير.' },
  quiz: [
    {
      type: 'اختيار من متعدد', category: 'الاستنشاقية',
      q: 'أي عبارة صحيحة عن MAC (التركيز السنخي الأدنى)؟',
      options: [
        'ارتفاع MAC يعني فاعلية أكبر للعامل',
        'MAC هو التركيز الذي يمنع الحركة لدى 50% من المرضى للمنبّه الجراحي، وارتفاعه يعني فاعلية أقل',
        'الهالوثان أضعف العوامل الطيّارة',
        'قيم MAC للعوامل لا تُجمَع عند مزجها'
      ],
      correct: 1,
      exp: 'MAC = التركيز الذي يمنع الحركة لدى 50%؛ وارتفاعه = فاعلية أقل. الهالوثان الأقوى (MAC 0.75%) والديسفلوران الأضعف هيدروكربونياً (MAC 6%)، وقيم MAC تُجمَع (0.5+0.5 = 1).'
    },
    {
      type: 'اختيار من متعدد', category: 'الاستنشاقية',
      q: 'لماذا يُمنع أكسيد النتروز (N2O) في الريح الصدرية وانسداد الأمعاء الدقيقة وجراحة الأذن الوسطى؟',
      options: [
        'لأنه مُحرّض قوي لفرط الحرارة الخبيث',
        'لأنه أكثر انحلالاً من النتروجين بنحو 30 مرة فينتشر في الفراغات المغلقة ويزيد حجمها وضغطها',
        'لأنه يسبّب سمّية كبدية',
        'لأنه عالي الانحلالية في الدم فيبطئ الإفاقة'
      ],
      correct: 1,
      exp: 'N2O أكثر انحلالاً من النتروجين ~30 مرة، فيدخل الفراغات الغازية المغلقة أسرع من خروج النتروجين → ↑الحجم والضغط. وهو ليس مُحرّضاً لـMH، وانحلاليته الدموية منخفضة (بدء/إفاقة سريعان).'
    },
    {
      type: 'اختيار من متعدد', category: 'الوريدية',
      q: 'مريض في صدمة نزفية يحتاج حثاً. أي دواء يحافظ على الضغط والنبض وهو موسّع قصبات وأقل تثبيطاً للتنفّس؟',
      options: ['بروبوفول', 'إيتوميديت', 'كيتامين', 'ميدازولام'],
      correct: 2,
      exp: 'الكيتامين (انفصالي، مناهض NMDA) هو الوحيد من أدوية الحثّ الذي يرفع الضغط والنبض (تنبيه ودّي)، موسّع قصبات ممتاز، وأقل تثبيط تنفّسي ويحفظ المنعكسات. (لكن انتبه: له تثبيط قلبي مباشر قد يظهر إن استُنفِدت المقوّية الودّية.)'
    },
    {
      type: 'اختيار من متعدد', category: 'الوريدية',
      q: 'دواء حثّ مستقر دموياً يُفضَّل في خلل الانقباض القلبي، لكنه يسبّب كبتاً كظرياً (تثبيط 11β-هيدروكسيلاز):',
      options: ['بروبوفول', 'إيتوميديت', 'ثيوبنتال', 'كيتامين'],
      correct: 1,
      exp: 'الإيتوميديت مستقر قلبياً وعائياً (جيد للقلبيين/نقص الحجم)، لكنه يسبّب كبتاً كظرياً بتثبيط 11β-هيدروكسيلاز، إضافةً للسعة الحقن وPONV العالي والرمع العضلي.'
    },
    {
      type: 'اختيار من متعدد', category: 'المُرخيات',
      q: 'أي حالة تُعدّ مضاد استطباب لاستخدام السكسينيل كولين بسبب خطر فرط البوتاسيوم المهدّد للحياة؟',
      options: ['الحاجة لتنبيب تسلسلي سريع', 'الحروق والشلل النصفي/الرباعي', 'مريض ASA I لجراحة قصيرة', 'الربو'],
      correct: 1,
      exp: 'في الحروق والشلل النصفي/الرباعي تظهر مستقبلات أستيل كولين خارج موصلية شاذة تُطلق بوتاسيوماً داخل خلوياً كبيراً عند التحفيز → فرط بوتاسيوم مهدّد للحياة. ويُتجنّب أيضاً في قصة MH/الحثل العضلي.'
    },
    {
      type: 'اختيار من متعدد', category: 'المُرخيات',
      q: 'بخصوص مراقبة الحصار العضلي ونسبة سلسلة الأربع (TOF):',
      options: [
        'TOF >0.90 تدلّ على حصار عميق كافٍ للجراحة',
        'TOF >0.90 = تعافٍ كافٍ للوظيفة العضلية، والعصب الزندي هو المعيار الذهبي',
        'العلامات السريرية (رفع الرأس) أدقّ من المراقبة الكمّية',
        'السوغاماديكس يعكس السيس أتراكوريوم'
      ],
      correct: 1,
      exp: 'TOF >0.90 = تعافٍ كافٍ في نهاية التخدير؛ والعصب الزندي (→ المُقرّبة الإبهامية) هو المعيار الذهبي. والمراقبة الكمّية أدقّ من العلامات السريرية. والسوغاماديكس يعكس الستيرويدية (روكورونيوم/فيكورونيوم) لا السيس أتراكوريوم.'
    },
    {
      type: 'اختيار من متعدد', category: 'الطريق الهوائي',
      q: 'في فحص الطريق الهوائي، أي علامة أكثر رفعاً لاحتمال التنبيب الصعب؟',
      options: [
        'Mallampati صنف I',
        'عدم القدرة على عضّ الشفة العليا بالأسنان السفلية',
        'فتح فم 6–8 سم',
        'مسافة درقية ذقنية 8 سم'
      ],
      correct: 1,
      exp: 'حسب التحليل التلوي (>30,000 مريض)، عدم القدرة على عضّ الشفة العليا بالأسنان السفلية (محدودية نتء الفك) أكثر العوامل رفعاً لاحتمال التنبيب الصعب. والموجودات السريرية تتنبّأ بصعوبة لكنها لا تستبعدها بموثوقية.'
    },
    {
      type: 'اختيار من متعدد', category: 'الصيام',
      q: 'حسب إرشادات صيام ASA، الحدّ الأدنى للصيام عن السوائل الصافية وحليب الأم على التوالي:',
      options: ['ساعة و2 ساعة', '2 و4 ساعات', '4 و6 ساعات', '6 و8 ساعات'],
      correct: 1,
      exp: 'السوائل الصافية ساعتان، حليب الأم 4 ساعات، الحليب الصناعي/غير البشري والطعام الصلب الخفيف 6 ساعات، وكل طعام آخر (أثقل/دسم) 8 ساعات.'
    },
    {
      type: 'اختيار من متعدد', category: 'الناحي',
      q: 'أثناء حصار ناحي ظهرت لدى المريض خَدَر حول الفم وطنين ثم اختلاجات ثم انهيار قلبي. ما العلاج النوعي؟',
      options: [
        'النالوكسون',
        'مستحلب الدهون 20% (1.5 مل/كغ ثم 0.25 مل/كغ/دقيقة)',
        'الفلومازينيل',
        'جرعات أدرينالين كبيرة معيارية'
      ],
      correct: 1,
      exp: 'هذه سُمّية المخدّر الموضعي الجهازية (LAST): إيقاف الحقن، تدبير الطريق الهوائي، بنزوديازيبين للاختلاج، ودعم قلبي + مستحلب دهون 20% (1.5 مل/كغ ثم 0.25 مل/كغ/د). وعند الانهيار: خفّض الأدرينالين لـ1 ميكروغرام/كغ وتجنّب مضادات اللانظمية الموضعية وحاصرات β/الكالسيوم والفازوبريسين.'
    },
    {
      type: 'اختيار من متعدد', category: 'الناحي',
      q: 'أي مخدّر موضعي هو الأكثر سمّية قلبية (يوسّع QRS ويثبّط الوظيفتين الانقباضية والانبساطية)؟',
      options: ['ليدوكائين', 'كلوروبروكائين', 'بوبيفاكائين', 'روبيفاكائين'],
      correct: 2,
      exp: 'البوبيفاكائين الأكثر سمّية قلبية: يوسّع QRS ويثبّط الانقباض والانبساط. والروبيفاكائين والليفوبوبيفاكائين أقل سمّية (الروبيفاكائين يثبّط الانقباض فقط)، فالروبيفاكائين بديل شائع.'
    },
    {
      type: 'اختيار من متعدد', category: 'الشوكي',
      q: 'مريض يحتاج استئصال بروستات عبر الإحليل (TURP). لماذا يُفضّل كثيرون التخدير الشوكي؟',
      options: [
        'لأنه يؤمّن إرخاءً عضلياً للحجاب الحاجز',
        'لأن المريض اليقظ يكون مرقاباً قيّماً لكشف نقص الصوديوم أو ثقب المثانة',
        'لأنه يطيل التهوية الآلية',
        'لأنه يرفع الضغط الشرياني'
      ],
      correct: 1,
      exp: 'في TURP يكون المريض اليقظ تحت الشوكي مرقاباً قيّماً لأعراض نقص الصوديوم (متلازمة TURP) أو ثقب المثانة. ويتجنّب الشوكي مناورة الطريق الهوائي وآثار التخدير العام.'
    },
    {
      type: 'صح/خطأ', category: 'الشوكي/فوق الجافية',
      q: 'صداع ما بعد بزل الجافية يزداد حدوثه مع الجنس الأنثوي والعمر الأصغر والإبر الأكبر.',
      options: ['صح', 'خطأ'],
      correct: 0,
      exp: 'صح. صداع ما بعد بزل الجافية ناتج عن شدّ سحائي من فقد السائل الدماغي الشوكي عبر ثقب الجافية، ويزداد مع الأنثى والعمر الأصغر والإبر الأكبر. ولذلك ثقب الجافية العرضي بإبرة فوق الجافية الكبيرة يترك ثقباً أوسع.'
    },
    {
      type: 'اختيار من متعدد', category: 'المضاعفات',
      q: 'بعد إعطاء مخدّر طيّار وسكسينيل كولين، ارتفع CO2 نهاية الزفير (أبكر علامة) مع تيبّس عضلي وتسرّع قلب. التشخيص والعلاج النوعي:',
      options: [
        'تأق — أدرينالين',
        'فرط الحرارة الخبيث — إيقاف المُحرّض + دانترولين + تبريد',
        'استنشاق — صادّات',
        'صمّة رئوية — مُمَيّعات'
      ],
      correct: 1,
      exp: 'فرط الحرارة الخبيث (MH) يُحرّضه المخدّر الطيّار والسكسينيل كولين؛ أبكر علامة ارتفاع ETCO2، مع تيبّس وتسرّع قلب وفرط حرارة متأخّر وحُماض وفرط بوتاسيوم وانحلال ربيدات. العلاج: إيقاف المُحرّض، أكسجين 100%/فرط تهوية، دانترولين، تبريد، ومعالجة فرط البوتاسيوم/الحُماض.'
    },
    {
      type: 'اختيار من متعدد', category: 'PONV',
      q: 'أي فئة من مضادات القياء وُجدت الأكثر فعالية لتقليل القياء بعد العملية حسب مراجعة كوكرين؟',
      options: [
        'مضادات الهيستامين (H1)',
        'مناهضات NK1 (مثل أبريبيتانت)',
        'مضادات الكولين',
        'الفينوثيازينات'
      ],
      correct: 1,
      exp: 'مناهضات NK1 (أبريبيتانت) كانت الأكثر فعالية؛ كما تُفيد مناهضات 5-HT3 (أوندانسيترون) والكورتيكوستيرويدات (ديكساميثازون). والتوليفة تتفوّق على دواء واحد. وانتبه: الدروبيريدول يطيل QTc (تحذير أسود).'
    },
    {
      type: 'اختيار من متعدد', category: 'الألم الحاد',
      q: 'بخصوص PCA الوريدي (التسكين المتحكّم به من المريض)، أي عبارة صحيحة؟',
      options: [
        'يُنصح بتسريب أساسي روتيني لكل المرضى لتحسين السيطرة على الألم',
        'لا يُنصح بالتسريب الأساسي الروتيني لأنه يزيد التثبيط التنفّسي دون تحسين السيطرة؛ ويُحفَظ لمتحمّلي الأفيونات/الألم الشديد',
        'لا يصلح للأطفال إطلاقاً',
        'الباراسيتامول هو العامل المفضّل فيه'
      ],
      correct: 1,
      exp: 'التسريب الأساسي الروتيني غير موصى به (↑تثبيط تنفّسي بلا تحسّن في السيطرة)؛ ويُحفَظ للألم الشديد/متحمّلي الأفيونات. والأفيونات هي العوامل (الهيدرومورفون الأكثر اختياراً). ويصلح للأطفال ≥4 سنوات ومعظم البالغين.'
    },
    {
      type: 'اختيار من متعدد', category: 'الألم الحاد',
      q: 'لماذا يحمل المورفين المُعطى محورياً (فوق الجافية/داخل القراب) خطر تثبيط تنفّسي متأخّر أكثر من الفنتانيل؟',
      options: [
        'لأن المورفين محبّ للدهن فيدخل الدم سريعاً',
        'لأن المورفين محبّ للماء فيبقى في السائل الدماغي الشوكي أطول وينتقل رأسياً إلى مراكز التنفّس',
        'لأن الفنتانيل أقوى 100 مرة',
        'لأن المورفين لا يرتبط بمستقبلات الأفيون الشوكية'
      ],
      correct: 1,
      exp: 'المورفين محبّ للماء فيبقى في السائل الدماغي الشوكي مدةً أطول وقد ينتقل رأسياً إلى مراكز التنفّس بعد ساعات → بدء بطيء، مدة طويلة، انتشار جلدي واسع، وخطر تثبيط تنفّسي متأخّر. أما الفنتانيل المحبّ للدهن فبدؤه سريع، قطعي، وخطر التثبيط المتأخّر محدود.'
    },
    {
      type: 'اختيار من متعدد', category: 'القلبي الوعائي',
      q: 'مريض بصمّام قلبي صناعي سيخضع لقلع سنّ يتضمّن معالجة اللثة. ما الصادّ المفضّل لوقاية التهاب الشغاف إن كان قادراً على التناول الفموي وغير متحسّس للبنسلين؟',
      options: [
        'لا حاجة لأي وقاية في هذه الحالة',
        'أموكسيسيلين فموي 2 غ قبل الإجراء بـ30–60 دقيقة',
        'فانكومايسين وريدي',
        'سيبروفلوكساسين فموي'
      ],
      correct: 1,
      exp: 'الصمّام الصناعي من الفئات الأربع الأعلى خطورة (الصندوق 20.6)؛ ومعالجة اللثة استطباب للوقاية. والدواء المفضّل أموكسيسيلين فموي 2 غ (50 ملغ/كغ للأطفال) قبل الإجراء بـ30–60 د. وعند التحسّس: سيفالكسين/كليندامايسين/أزيثرومايسين؛ وعند تعذّر الفموي: أمبيسيلين أو سيفازولين/سيفترياكسون وريدياً. ولا وقاية لإجراءات بولية تناسلية/هضمية.'
    },
    {
      type: 'اختيار من متعدد', category: 'القلبي الوعائي',
      q: 'متى يُسمح بأبكر وقت لإجراء جراحة غير قلبية اختيارية بعد كل من: رأب البالون، الدعامة المعدنية العارية، والدعامة الدوائية (على التوالي)؟',
      options: [
        '7 أيام، 14 يوماً، 90 يوماً',
        '14 يوماً، 30 يوماً، 365 يوماً',
        '30 يوماً، 90 يوماً، 180 يوماً',
        '24 ساعة، 7 أيام، 30 يوماً'
      ],
      correct: 1,
      exp: 'يُرجأ ما لا يقلّ عن: 14 يوماً بعد رأب البالون، 30 يوماً بعد الدعامة المعدنية العارية، و365 يوماً بعد الدعامة الدوائية (وقد تُعتبَر بعد 180 يوماً لبعض الأحدث). وإن وجب إيقاف P2Y12 فأبقِ الأسبرين وأعِده بأسرع ما يمكن.'
    },
    {
      type: 'صح/خطأ', category: 'الوريدية',
      q: 'متلازمة تسريب البروبوفول (propofol infusion syndrome) نادرة جداً لكنها قد تكون مميتة، وتتظاهر بخلل ميتوكوندري وحُماض استقلابي وانهيار دوراني.',
      options: ['صح', 'خطأ'],
      correct: 0,
      exp: 'صح. متلازمة تسريب البروبوفول نادرة جداً لكنها قد تكون مميتة (تترافق مع خلل ميتوكوندري وحُماض استقلابي وانهيار دوراني)، وتُرى غالباً مع التسريب المطوّل عالي الجرعة. ومن مساوئ البروبوفول الأخرى: ألم الحقن، هبوط الضغط، التثبيط التنفّسي، ونادراً فرط ثلاثيات الغليسريد/التهاب البنكرياس.'
    },
    {
      type: 'اختيار من متعدد', category: 'القلبي الوعائي',
      q: 'بخصوص تقدير الحالة الوظيفية قبل العملية بمشعر Duke لحالة النشاط (DASI)، أي عبارة صحيحة؟',
      options: [
        'الحدّ الأقصى للمشعر هو 100 نقطة',
        'درجة <34 تدلّ على خطر مرتفع، ودرجة <25 تمثّل الخطر الأعلى للأحداث القلبية الكبرى',
        'التقييم الذاتي للحالة الوظيفية أدقّ من DASI للتنبؤ بالوفيات',
        'لا علاقة للحالة الوظيفية بالخطر القلبي حول الجراحي'
      ],
      correct: 1,
      exp: 'مشعر DASI (أقصى 58.2 نقطة) يتفوّق على التقييم الذاتي في التنبؤ بوفيات/احتشاء 30 يوماً. ودرجة <34 = خطر مرتفع، و<25 = الخطر الأعلى للأحداث القلبية الكبرى ولاختلاطات شديدة-متوسّطة. والحالة الوظيفية (تُعبَّر أيضاً بـMETs؛ والعجز عن 4 METs = خطر مرتفع) منبّئ موثوق للخطر القلبي حول الجراحي.'
    }
  ]
};
