/* ============================================================
   التعافي المعزّز بعد الجراحة — Enhanced Recovery After Surgery (ERAS)
   المصدر: Sabiston Textbook of Surgery, 22nd ed., Chapter 22
   المؤلفون: Olle Ljungqvist, Hans D. de Boer & Gregg Nelson
   ------------------------------------------------------------
   تغطية كاملة لكل أقسام الفصل وكل حقيقة فيه — بلا حذف ولا اختصار —
   بصياغة منظّمة (نوطة/جداول) من إنشائي، لا نسخ حرفي. ثنائية اللغة.
   ============================================================ */
window.LECTURE_DATA = {
  meta: {
    pageTitle: 'التعافي المعزّز ERAS — تغطية كاملة — البورد الجراحي',
    brand: 'M Y · E X A M S',
    title: 'التعافي المعزّز بعد الجراحة (ERAS) — تغطية كاملة',
    subtitle: 'Enhanced Recovery After Surgery · Sabiston فصل 22 · Ljungqvist, de Boer & Nelson',
    metaItems: [
      { icon: '⚡', text: 'فصل 22 — كامل' },
      { icon: '📊', text: 'كل الأقسام والجداول' },
      { icon: '🌐', text: 'إنكليزي ↔ عربي' }
    ],
    footer: {
      brand: 'M Y · E X A M S',
      line1: 'منصة تحضير البورد الجراحي',
      line2: 'المصدر: Sabiston Textbook of Surgery, 22nd ed., Ch.22 — تغطية كاملة مُعاد صياغتها للأغراض التعليمية'
    }
  },

  tabs: [
    { id: 'intro',    icon: '💡', label: { en: 'Concept & Intro', ar: 'المفهوم والمقدمة' } },
    { id: 'history',  icon: '📜', label: { en: 'History of ERAS', ar: 'تاريخ ERAS' } },
    { id: 'stress',   icon: '🧬', label: { en: 'Stress Response & Mechanism', ar: 'استجابة الكرب والآلية' } },
    { id: 'guidelines', icon: '📚', label: { en: 'Society Guidelines', ar: 'إرشادات الجمعية' } },
    { id: 'prehab',   icon: '🏋️', label: { en: 'Prehabilitation', ar: 'إعادة التأهيل القبلي' } },
    { id: 'preop',    icon: '🏁', label: { en: 'Preoperative', ar: 'قبل العملية' } },
    { id: 'intraop',  icon: '🔪', label: { en: 'Intraoperative', ar: 'أثناء العملية' } },
    { id: 'postop',   icon: '🚶', label: { en: 'Postoperative', ar: 'بعد العملية' } },
    { id: 'implement',icon: '🛠️', label: { en: 'Implementation & Audit', ar: 'التطبيق والتدقيق' } },
    { id: 'team',     icon: '👥', label: { en: 'Team Roles', ar: 'أدوار الفريق' } },
    { id: 'outcomes', icon: '📈', label: { en: 'Outcomes & Protocol', ar: 'النتائج والبروتوكول' } },
    { id: 'quiz',     icon: '📝', label: { en: 'Question Bank', ar: 'بنك الأسئلة' } }
  ],

  keypoints: {
    center: { en: 'ERAS (full)', ar: 'التعافي المعزّز (كامل)' },
    branches: [
      { icon: '💡', title: { en: 'Concept', ar: 'المفهوم' }, items: [
        { en: 'Evidence-based multimodal multidisciplinary pathway across the whole perioperative journey', ar: 'مسار متعدّد الوسائط ومتعدّد الاختصاصات قائم على الدليل عبر كامل الرحلة حول الجراحية' },
        { en: 'Three pillars: evidence guidelines + structured implementation + continuous audit (+ ERAS team)', ar: 'ثلاث ركائز: إرشادات بالدليل + تطبيق منظّم + تدقيق مستمر (+ فريق ERAS)' }
      ]},
      { icon: '🧬', title: { en: 'Mechanism', ar: 'الآلية' }, items: [
        { en: 'Attenuates the surgical stress response → big surgery "feels" small to the body', ar: 'يخفّف استجابة الكرب الجراحي → الجراحة الكبيرة «تبدو» صغيرة للجسم' },
        { en: 'Central event = insulin resistance; ERAS cuts it via CHO loading + epidural + early feeding', ar: 'الحدث المركزي = مقاومة الإنسولين؛ ERAS يقلّلها بتحميل الكربوهيدرات + الإبيدورال + التغذية الباكرة' }
      ]},
      { icon: '🏁', title: { en: 'Preop', ar: 'قبل العملية' }, items: [
        { en: 'No prolonged fasting: clear fluids to 2 h, solids to 6 h + carbohydrate drink', ar: 'لا صيام مطوّل: سوائل صافية حتى ساعتين، صلب حتى 6 ساعات + مشروب كربوهيدرات' },
        { en: 'Selective (not routine) bowel prep + IV antibiotics within 1 h + VTE prophylaxis', ar: 'تحضير معوي انتقائي (لا روتيني) + صادّات وريدية خلال ساعة + وقاية من الخثار' }
      ]},
      { icon: '🔪', title: { en: 'Intraop', ar: 'أثناء العملية' }, items: [
        { en: 'Minimally invasive + short-acting opioid-sparing anesthesia; rocuronium + sugammadex reversal', ar: 'طفيف التوغّل + تخدير قصير المفعول مقتّر للأفيونات؛ روكورونيوم + عكس بسوغاماديكس' },
        { en: 'Near-zero fluid balance (goal-directed in high-risk), normothermia ≥36°C, avoid NG tubes/drains', ar: 'توازن سوائل قرب الصفر (موجّه بالهدف للعالي الخطورة)، حرارة ≥36°م، تجنّب الأنابيب/المفجّرات' }
      ]},
      { icon: '🚶', title: { en: 'Postop', ar: 'بعد العملية' }, items: [
        { en: 'Solid food POD 0 (even 4 h after bowel surgery) + multimodal opioid-sparing analgesia', ar: 'طعام صلب يوم 0 (حتى 4 ساعات بعد جراحة الأمعاء) + تسكين متعدّد الوسائط مقتّر للأفيونات' },
        { en: 'Early mobilization (within hours), early catheter removal, 30-day follow-up', ar: 'تحريك مبكر (خلال ساعات)، نزع قثطرة مبكر، متابعة عند 30 يوماً' }
      ]},
      { icon: '📈', title: { en: 'Outcomes', ar: 'النتائج' }, items: [
        { en: 'Dose-response: every +1 compliance unit → 8–12% fewer hospital days; complications ↓ up to 50%', ar: 'علاقة جرعة-استجابة: كل +1 التزام → 8–12% أيام أقل؛ مضاعفات ↓ حتى 50%' },
        { en: 'Better cancer survival; cost savings $1000–$8700; ROI 3.8–7.3 — value-based surgery', ar: 'بقيا سرطانية أفضل؛ توفير 1000–8700$؛ عائد استثمار 3.8–7.3 — جراحة قائمة على القيمة' }
      ]}
    ]
  },

  sections: [
    /* ===================== 1) المفهوم والمقدمة ===================== */
    {
      id: 'intro',
      title: { en: 'Concept & Introduction', ar: 'المفهوم والمقدمة' },
      intro: { en: 'Source: Sabiston 22e, Ch.22 — Introduction.', ar: 'المصدر: Sabiston ط22، فصل 22 — المقدمة.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `ERAS is a <strong>perioperative care program built on the best available medical evidence</strong>. Applying its principles has reshaped surgery and surgical care: it shortens recovery, reduces complication-related suffering, frees hospital resources, and lowers cost. The core idea is a <strong>bundle of many small, individually evidence-based interventions</strong> spanning the entire perioperative journey (preadmission → preoperative → intraoperative → postoperative → discharge); each is modest alone, but together their effect is large.`,
            ar: `ERAS هو <strong>برنامج رعاية حول جراحية مبني على أفضل دليل طبي متاح</strong>. وتطبيق مبادئه أعاد تشكيل الجراحة والرعاية الجراحية: يُقصّر التعافي، يُقلّل المعاناة من المضاعفات، يُحرّر موارد المشفى، ويخفّض التكلفة. والفكرة الجوهرية <strong>حزمة من تدخّلات صغيرة عديدة، كلٌّ منها قائم على الدليل</strong>، تمتدّ عبر كامل الرحلة حول الجراحية (ما قبل القبول ← قبل العملية ← أثناءها ← بعدها ← الخروج)؛ وكل تدخّل متواضع وحده، لكن أثرها مجتمعةً كبير.`
          }
        },
        {
          type: 'card', highlight: true, hy: '★★ الفكرة الأساسية',
          title: { en: 'Core idea', ar: 'الفكرة الأساسية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Goal:</strong> attenuate the surgical stress response, preserve physiologic homeostasis, and return the patient to baseline function as fast as possible.', ar: '<strong>الهدف:</strong> تخفيف استجابة الكرب الجراحي، الحفاظ على التوازن الفيزيولوجي، وإعادة المريض لوظيفته الأساسية بأسرع ما يمكن.' },
              { en: '<strong>Net effect:</strong> with ERAS, the body reacts to a major operation as if a much smaller one had been done — so the patient feels less affected, recovers faster, and has fewer complications.', ar: '<strong>المحصّلة:</strong> مع ERAS يتفاعل الجسم مع عملية كبيرة كأنّ عمليةً أصغر بكثير أُجريت — فيشعر المريض بأثر أقل، ويتعافى أسرع، وبمضاعفات أقل.' },
              { en: '<strong>Proven benefits:</strong> shorter length of stay, fewer complications/reoperations/readmissions, faster recovery, lower cost, and improved long-term cancer survival.', ar: '<strong>فوائد مثبتة:</strong> إقامة أقصر، مضاعفات/عمليات إعادة/إعادات قبول أقل، تعافٍ أسرع، تكلفة أدنى، وتحسّن البقيا بعيدة المدى في السرطان.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'success', hy: '★ موضوع امتحاني تكاملي',
          html: {
            en: `ERAS knits together themes from <strong>metabolism/nutrition, anesthesia (multimodal analgesia), fluid management (euvolemia), thermoregulation, and complication prevention</strong> into one pathway — a favorite integrative board topic that links many other chapters.`,
            ar: `يجمع ERAS مواضيع <strong>الاستقلاب/التغذية، التخدير (التسكين متعدّد الوسائط)، إدارة السوائل (سواء الحجم)، تنظيم الحرارة، والوقاية من المضاعفات</strong> في مسار واحد — وهو موضوع بورد تكاملي مفضّل يربط فصولاً أخرى كثيرة.`
          }
        }
      ]
    },

    /* ===================== 2) تاريخ ERAS ===================== */
    {
      id: 'history',
      title: { en: 'History of ERAS', ar: 'تاريخ ERAS' },
      intro: { en: 'Source: Sabiston 22e, Ch.22 — History of Enhanced Recovery After Surgery.', ar: 'المصدر: Sabiston ط22، فصل 22 — تاريخ التعافي المعزّز بعد الجراحة.' },
      blocks: [
        {
          type: 'card', hy: '★ الجذور: Fast Track ثم ولادة ERAS',
          title: { en: 'From "Fast Track" to "ERAS"', ar: 'من «المسار السريع» إلى «ERAS»' },
          blocks: [
            { type: 'ordered-list', items: [
              { en: 'The idea of bundling care elements into a protocol was first introduced by <strong>Engelman et al. in cardiac surgery</strong> — a "Fast Track" bundle (fluid management + pain control) that sped recovery through the ICU and hospital.', ar: 'فكرة تجميع عناصر الرعاية في بروتوكول قدّمها أولاً <strong>Engelman وزملاؤه في جراحة القلب</strong> — حزمة «مسار سريع» (إدارة سوائل + ضبط ألم) سرّعت التعافي عبر العناية المركّزة والمشفى.' },
              { en: '<strong>Henrik Kehlet (Denmark)</strong> combined a Fast Track program with laparoscopic surgery in 8 elderly patients (ages 71–88) undergoing segmental colon resections → discharge <strong>2 days</strong> postop, a sensation when the average stay was ~2 weeks.', ar: '<strong>Henrik Kehlet (الدنمارك)</strong> دمج برنامج المسار السريع مع الجراحة التنظيرية في 8 مرضى مسنّين (71–88 سنة) خضعوا لاستئصال قولوني قطعي → خروج بعد <strong>يومين</strong>، وكان حدثاً مذهلاً حين كان متوسّط الإقامة ~أسبوعين.' },
              { en: 'Kehlet later described a <strong>multimodal recovery approach</strong> whose key elements were: preoperative information, attenuation of stress, pain relief, exercise, enteral nutrition, and growth factors; he confirmed his results in larger open-surgery series (>½ discharged on day 2).', ar: 'وصف Kehlet لاحقاً <strong>مقاربة تعافٍ متعدّدة الوسائط</strong> عناصرها المفتاحية: المعلومات قبل العملية، تخفيف الكرب، تسكين الألم، التمرين، التغذية المعوية، وعوامل النمو؛ وأكّد نتائجه في سلاسل أكبر بالجراحة المفتوحة (>½ خرجوا اليوم الثاني).' },
              { en: '<strong>Ken Fearon (UK) and Olle Ljungqvist (Sweden)</strong>, joined by Arthur Revhaug (Norway), Martin von Meyenfeldt & Cornelius DeJong (Netherlands), and Kehlet, founded the <strong>ERAS Group in 2001</strong>. They reframed the target from "fast" to "recovery" — the birth of the name "ERAS."', ar: '<strong>Ken Fearon (بريطانيا) وOlle Ljungqvist (السويد)</strong>، بانضمام Arthur Revhaug (النرويج)، Martin von Meyenfeldt وCornelius DeJong (هولندا)، وKehlet، أسّسوا <strong>مجموعة ERAS عام 2001</strong>. وأعادوا تأطير الهدف من «السريع» إلى «التعافي» — وهنا وُلد اسم «ERAS».' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'info', hy: '★ تأطير زمني للعمر الإجمالي للمفهوم',
          html: {
            en: `Putting the detailed timeline aside, it is worth noting the <strong>round framing</strong> used elsewhere in the textbook: the idea of <strong>bundling perioperative care</strong> into an enhanced-recovery program is described as having been <strong>introduced over 30 years ago</strong>. So while the precise chain runs Engelman → Kehlet → the 2001 group → the 2005 colonic guideline → the 2010 Society, the <strong>overall concept itself is now more than three decades old</strong> — a reminder that ERAS is a mature, well-tested philosophy rather than a recent fad.`,
            ar: `بعيداً عن الخطّ الزمني التفصيلي، يجدر التنبّه إلى <strong>التأطير المُقرَّب</strong> المُستخدَم في موضع آخر من الكتاب: فكرة <strong>تجميع الرعاية حول الجراحية (bundling)</strong> في برنامج تعافٍ معزّز توصَف بأنها <strong>طُرِحت قبل أكثر من 30 عاماً</strong>. فمع أنّ السلسلة الدقيقة تجري Engelman ← Kehlet ← مجموعة 2001 ← إرشاد القولون 2005 ← الجمعية 2010، فإنّ <strong>المفهوم الإجمالي نفسه صار عمره أكثر من ثلاثة عقود</strong> — تذكيراً بأنّ ERAS فلسفة ناضجة جيّدة الاختبار لا موضة حديثة.`
          }
        },
        {
          type: 'paragraph',
          html: {
            en: `Rather than picking a few elements, the group scanned the literature for <strong>every</strong> care item with evidence of enhancing recovery and, in <strong>2005</strong>, published the <strong>first-ever evidence-based guideline for perioperative care in colonic resection</strong> (Fig. 22.1), adding items beyond Kehlet's. Early on they made pivotal discoveries: (1) none of them practiced all the evidence-based elements; (2) each unit was missing <em>different</em> items, so care varied widely between centers.`,
            ar: `بدل انتقاء عناصر قليلة، مسحت المجموعة الأدبيات بحثاً عن <strong>كل</strong> عنصر رعاية له دليل يُعزّز التعافي، ونشرت عام <strong>2005</strong> <strong>أول إرشاد قائم على الدليل للرعاية حول الجراحية في الاستئصال القولوني</strong> (شكل 22.1)، مضيفةً بنوداً تتجاوز ما اقترحه Kehlet. وباكراً توصّلوا لاكتشافات محورية: (1) لا أحد منهم يطبّق كل العناصر القائمة على الدليل؛ (2) كل وحدة تنقصها بنود <em>مختلفة</em>، فاختلفت الرعاية كثيراً بين المراكز.`
          }
        },
        {
          type: 'card', hy: '★ عناصر بروتوكول التوافق الأصلي (شكل 22.1)',
          title: { en: 'Elements of the original 2005 consensus protocol', ar: 'عناصر بروتوكول التوافق الأصلي 2005' },
          blocks: [
            { type: 'paragraph', html: {
              en: `The first protocol bundled a recognizable set of items still seen on exams — grouped here by phase:`,
              ar: `جمع البروتوكول الأول مجموعةً معروفة من البنود ما زالت تظهر في الامتحانات — مُرتَّبة هنا بحسب المرحلة:` }
            },
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Preoperative:</strong> preadmission counselling · no routine bowel prep · fluid + carbohydrate loading with no fasting · no sedative premedication.', ar: '<strong>قبل العملية:</strong> إرشاد ما قبل القبول · لا تحضير معوي روتيني · تحميل سوائل + كربوهيدرات بلا صيام · لا تركين دوائي.' },
              { en: '<strong>Intraoperative:</strong> mid-thoracic epidural anesthesia/analgesia · short-acting anesthetic agent · warm-air body heating in theatre · short incisions with no drains · avoidance of sodium/fluid overload · no NG tubes.', ar: '<strong>أثناء العملية:</strong> تخدير/تسكين فوق الجافية صدري متوسّط · عامل تخدير قصير المفعول · تدفئة الجسم بالهواء الدافئ في الغرفة · شقوق قصيرة بلا مفجّرات · تجنّب حمل الصوديوم/السوائل · لا أنابيب أنفية معدية.' },
              { en: '<strong>Postoperative:</strong> early removal of catheters · stimulation of gut motility · prevention of nausea/vomiting · nonopiate oral analgesics/NSAIDs · perioperative oral nutrition · routine mobilization care pathway.', ar: '<strong>بعد العملية:</strong> نزع باكر للقثاطر · تنشيط حركية الأمعاء · منع الغثيان/القياء · مسكّنات فموية لا أفيونية/NSAIDs · تغذية فموية حول الجراحية · مسار تحريك روتيني.' },
              { en: '<strong>Across all phases:</strong> continuous <strong>audit of compliance and outcomes</strong> — the element that makes the whole bundle self-correcting.', ar: '<strong>عبر كل المراحل:</strong> <strong>تدقيق مستمر للالتزام والنتائج</strong> — العنصر الذي يجعل الحزمة كاملةً ذاتية التصحيح.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'warning', hy: '★ درس التدقيق (Audit)',
          html: {
            en: `When the group built a database (demographics, comorbidities, all ERAS items, key surgical/anesthetic elements, outcomes) and audited several hundred patients, <strong>every unit found it was wrong about its own practice</strong>: pre-audit self-assessment differed sharply from real-life data — things believed to run well were not, and vice versa. Conclusion: <strong>the only way to test and use a guideline is continuous audit of all processes with feedback to the floor staff</strong>. They also learned a <strong>structural change in how work is led/run was needed</strong> — a protocol alone is not enough; building a multidisciplinary team to run the audit and lead change was equally key.`,
            ar: `حين بنت المجموعة قاعدة بيانات (ديموغرافيا، أمراض مرافقة، كل بنود ERAS، العناصر الجراحية/التخديرية المفتاحية، النتائج) ودقّقت عدّة مئات من المرضى، <strong>وجدت كل وحدة أنها كانت مخطئة بشأن ممارستها</strong>: التقييم الذاتي قبل التدقيق اختلف بشدّة عن بيانات الواقع — أمور ظُنّ أنها تجري جيداً لم تكن كذلك والعكس. الخلاصة: <strong>الطريق الوحيد لاختبار الإرشاد واستخدامه هو تدقيق مستمر لكل العمليات مع تغذية راجعة لكوادر القسم</strong>. وتعلّموا أيضاً أنّ <strong>تغييراً بنيوياً في طريقة قيادة العمل وإدارته كان لازماً</strong> — البروتوكول وحده لا يكفي؛ وبناء فريق متعدّد الاختصاصات لإدارة التدقيق وقيادة التغيير كان مفتاحاً مكافئاً.`
          }
        },
        {
          type: 'card', hy: '★ التوسّع العالمي وتأسيس الجمعية',
          title: { en: 'Dutch test, breakthroughs & the ERAS® Society', ar: 'التجربة الهولندية، الاختراقات، وجمعية ERAS®' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'In the Netherlands, the group partnered with the <strong>Dutch Institute for Healthcare Improvement</strong> and used a structured implementation method to train <strong>>30 hospitals</strong>; in under a year, length of stay fell by <strong>30–50%</strong> — proving rapid, marked improvement was possible.', ar: 'في هولندا، تشاركت المجموعة مع <strong>المعهد الهولندي لتحسين الرعاية الصحية (Dutch Institute for Healthcare Improvement)</strong> واستخدمت طريقة تطبيق منظّمة لتدريب <strong>أكثر من 30 مشفى</strong>؛ وفي أقل من سنة هبطت مدة الإقامة <strong>30–50%</strong> — مُثبتةً إمكان تحسّن سريع وملحوظ.' },
              { en: 'Two key studies sparked the ERAS boom: <strong>Lobo/ERAS group</strong> showed ERAS reduced not only length of stay but also complications; <strong>Gustafsson et al.</strong> showed better compliance in open colorectal cancer surgery → fewer complications, and a 5-year follow-up linked higher compliance + fewer complications to <strong>improved survival</strong>.', ar: 'دراستان مفتاحيتان أطلقتا ازدهار ERAS: <strong>Lobo/مجموعة ERAS</strong> أظهرت أنّ ERAS قلّل ليس الإقامة فقط بل المضاعفات أيضاً؛ و<strong>Gustafsson وزملاؤه</strong> أظهروا أنّ التزاماً أفضل في جراحة سرطان القولون والمستقيم المفتوحة → مضاعفات أقل، ومتابعة 5 سنوات ربطت الالتزام الأعلى + المضاعفات الأقل بـ<strong>تحسّن البقيا</strong>.' },
              { en: 'Armed with three insights — (1) assembling all evidence-based elements leads to better care, (2) implementation needs a multidisciplinary/multiprofessional ERAS team, (3) continuous audit of processes <em>and</em> outcomes together is essential — the group founded the nonprofit <strong>ERAS® Society in 2010</strong> (mission: develop perioperative care via education, research, audit, and implementation of evidence-based practice).', ar: 'مسلّحين بثلاث رؤى — (1) تجميع كل العناصر القائمة على الدليل يقود لرعاية أفضل، (2) التطبيق يحتاج فريق ERAS متعدّد الاختصاصات والمِهن، (3) التدقيق المستمر للعمليات <em>والنتائج</em> معاً أساسي — أسّست المجموعة <strong>جمعية ERAS® غير الربحية عام 2010</strong> (مهمّتها: تطوير الرعاية حول الجراحية عبر التعليم والبحث والتدقيق وتطبيق الممارسة القائمة على الدليل).' },
              { en: 'A separate <strong>for-profit company</strong> was contracted to the Society to supply the IT/audit system and run implementation in <strong>>30 countries</strong> (all medical content from the Society network). A global network of hospitals grew, plus national/regional societies (ERAS USA, UK, Japan, ERAS LatAm) and specialty ones (ERAS Cardiac, ERAS Gynecologic Surgery). A shared audit system enables unique joint multicentric research.', ar: 'وتُعاقدت <strong>شركة ربحية</strong> منفصلة مع الجمعية لتوفير نظام المعلوماتية/التدقيق وإدارة التطبيق في <strong>أكثر من 30 دولة</strong> (كل المحتوى الطبي من شبكة الجمعية). ونمت شبكة عالمية من المشافي، مع جمعيات وطنية/إقليمية (ERAS USA، UK، Japan، ERAS LatAm) ونوعية (ERAS Cardiac، ERAS Gynecologic Surgery). ونظام تدقيق مشترك يتيح بحثاً متعدّد المراكز مشتركاً فريداً.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 3) استجابة الكرب والآلية ===================== */
    {
      id: 'stress',
      title: { en: 'Surgical Stress Response & How ERAS Works', ar: 'استجابة الكرب الجراحي وكيف يعمل ERAS' },
      intro: { en: 'Source: Sabiston 22e, Ch.22 — What Makes ERAS Work? (stress reactions, physiology, insulin resistance).', ar: 'المصدر: Sabiston ط22، فصل 22 — ما الذي يجعل ERAS فعّالاً؟ (تفاعلات الكرب، الفيزيولوجيا، مقاومة الإنسولين).' },
      blocks: [
        {
          type: 'card', highlight: true, hy: '★★ استجابة الكرب الجراحي',
          title: { en: 'The surgical stress response', ar: 'استجابة الكرب الجراحي' },
          blocks: [
            { type: 'paragraph', html: {
              en: `The body reacts almost instantly to any injury, including surgery; the magnitude depends on the <strong>extent of injury and the body part affected</strong>. Afferent nociceptive pathways activate the <strong>hypothalamus, sympathetic nervous system, endocrine glands (especially adrenals and pancreas), and the immune system</strong>. This triggers rapid release of stress hormones — <strong>catecholamines, cortisol, glucagon, and growth hormone</strong> — while the immune system releases cytokines, creating inflammation. Together these flip metabolism into a <strong>catabolic state</strong>.`,
              ar: `يتفاعل الجسم فوراً تقريباً مع أي إصابة بما فيها الجراحة؛ وتعتمد الشدّة على <strong>مدى الإصابة والجزء المصاب</strong>. والمسارات الواردة المُؤلِمة تُفعّل <strong>الوطاء، الجهاز العصبي الودّي، الغدد الصمّ (خاصةً الكظر والبنكرياس)، والجهاز المناعي</strong>. وهذا يُطلق تحرّراً سريعاً لهرمونات الكرب — <strong>الكاتيكولامينات، الكورتيزول، الغلوكاغون، وهرمون النمو</strong> — بينما يُطلق الجهاز المناعي السيتوكينات مُحدِثاً التهاباً. ومجتمعةً تقلب الاستقلاب إلى <strong>حالة تقويضية</strong>.` }
            },
            { type: 'list', style: 'fancy', items: [
              { en: 'Liver glycogen is mobilized to release glucose; <strong>gluconeogenesis</strong> follows, with building blocks from muscle glycogen, fat depots (lipolysis), and amino acids (muscle protein breakdown).', ar: 'يُحرَّك غليكوجين الكبد لإطلاق الغلوكوز؛ ثم يحدث <strong>استحداث السكر</strong> بلبنات من غليكوجين العضل، ومخازن الدهن (تحلّل شحمي)، والأحماض الأمينية (تكسّر بروتين العضل).' },
              { en: 'Muscle glucose uptake is impaired by stress-hormone–induced <strong>insulin resistance</strong> → net marked rise in glucose. The liver makes <strong>acute-phase proteins</strong> from muscle-derived amino acids; body temperature rises and <strong>hypermetabolism</strong> sets in.', ar: 'يتعطّل التقاط العضل للغلوكوز بسبب <strong>مقاومة الإنسولين</strong> المُحدَثة بهرمونات الكرب → ارتفاع صافٍ ملحوظ بالغلوكوز. ويصنع الكبد <strong>بروتينات الطور الحاد</strong> من أحماض أمينية عضلية المصدر؛ وترتفع الحرارة ويبدأ <strong>فرط الاستقلاب</strong>.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'info', hy: '★ تشريح المحور العصبي–الصمّي (شكل 22.4–22.5)',
          html: {
            en: `<strong>Mapping the axis (boards love the cascade):</strong> the afferent sensory (nociceptive) barrage and humoral agents from the injury site drive the <strong>hypothalamus → pituitary</strong> axis. The hypothalamus secretes <strong>CRF (corticotropin-releasing factor)</strong>, which makes the pituitary release <strong>ACTH</strong> (→ adrenal <strong>cortisol</strong>) plus <strong>growth hormone (GH)</strong>. Other players: the sympathetic nerves drive adrenal <strong>catecholamines</strong>; the pancreas shifts to <strong>glucagon</strong> dominance with relative insulin lack; and the picture is rounded out by <strong>IGF (insulin-like growth factor), thyroid T3 (triiodothyronine)</strong>, and immune cytokines <strong>IL-1, IL-6, and TNFα (tumor necrosis factor alpha)</strong>. Together these are the <strong>counter-regulatory (catabolic) hormones</strong> that oppose insulin.`,
            ar: `<strong>خريطة المحور (البورد يحبّ الشلّال):</strong> الوابل الحسّي الوارد (المُؤلِم) والعوامل الخلطية من موقع الإصابة تُحرّك محور <strong>الوطاء ← النخامى</strong>. فالوطاء يُفرز <strong>CRF (العامل المُطلِق للكورتيكوتروبين)</strong> الذي يجعل النخامى تُطلق <strong>ACTH</strong> (← <strong>كورتيزول</strong> كظري) إضافةً لـ<strong>هرمون النمو (GH)</strong>. ولاعبون آخرون: الأعصاب الودّية تُحرّك <strong>الكاتيكولامينات</strong> الكظرية؛ والبنكرياس ينقلب لسيادة <strong>الغلوكاغون</strong> مع نقص إنسولين نسبي؛ وتكتمل الصورة بـ<strong>IGF (عامل النمو الشبيه بالإنسولين)، وT3 الدرقي (ثلاثي يود الثيرونين)</strong>، وسيتوكينات مناعية <strong>IL-1 وIL-6 وTNFα (عامل نخر الورم ألفا)</strong>. ومجتمعةً هي <strong>الهرمونات المعاكسة للتنظيم (التقويضية)</strong> التي تُعاكس الإنسولين.`
          }
        },
        {
          type: 'card', hy: '★ المسارات الاستقلابية الوسيطة (شكل 22.5)',
          title: { en: 'The metabolic flux in detail', ar: 'الانسياب الاستقلابي بالتفصيل' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Carbohydrate:</strong> <em>glycogenolysis</em> (liver glycogen → glucose) then <em>gluconeogenesis</em>; peripheral <em>glycolysis</em> in stressed tissue throws off <strong>lactate and pyruvate</strong>, which cycle back to the liver as gluconeogenic substrate → net <strong>hyperglycemia</strong>.', ar: '<strong>الكربوهيدرات:</strong> <em>تحلّل الغليكوجين</em> (غليكوجين الكبد ← غلوكوز) ثم <em>استحداث السكر</em>؛ و<em>تحلّل السكر</em> المحيطي في النسج المُكرَبة يطرح <strong>لاكتات وبيروفات</strong> تعودان للكبد كركيزة لاستحداث السكر → <strong>فرط سكر الدم</strong> الصافي.' },
              { en: '<strong>Fat:</strong> <em>lipolysis</em> liberates <strong>glycerol</strong> (a gluconeogenic precursor) and free fatty acids for fuel.', ar: '<strong>الدهن:</strong> <em>التحلّل الشحمي</em> يُحرّر <strong>الغليسرول</strong> (سليفة لاستحداث السكر) وأحماضاً دهنية حرّة كوقود.' },
              { en: '<strong>Protein:</strong> <em>proteolysis</em> drives <strong>whole-body protein catabolism</strong> — muscle amino acids are diverted to hepatic gluconeogenesis and acute-phase protein synthesis; this muscle wasting is what later shows up as weakness, fatigue, and impaired breathing/mobilization.', ar: '<strong>البروتين:</strong> <em>تحلّل البروتين</em> يدفع <strong>تقويض بروتين الجسم كلّه</strong> — تُحوَّل أحماض العضل الأمينية لاستحداث السكر الكبدي وتصنيع بروتينات الطور الحاد؛ وهذا الهزال العضلي هو ما يظهر لاحقاً ضعفاً وتعباً وخللاً في التنفّس/التحريك.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'danger', hy: '★★ مقاومة الإنسولين = الحدث المركزي',
          html: {
            en: `The central change is <strong>insulin resistance</strong> — a <em>pseudodiabetic</em> metabolic state that develops to some degree in <strong>every patient after major surgery</strong>. The stress reaction is meant to manage injury, protect from harm, mobilize energy for "fight or flight," and prepare for healing — but when <strong>exaggerated, it causes harm</strong>: high postoperative glucose is linked to infections and many common complications, and the combined loss of muscle glucose-for-energy plus rapid muscle protein loss impairs <strong>muscle function (weakness, fatigue)</strong>, affecting even breathing and mobilization.`,
            ar: `التغيّر المركزي هو <strong>مقاومة الإنسولين</strong> — حالة استقلابية <em>شبه سكّرية</em> تتطوّر بدرجةٍ ما لدى <strong>كل مريض بعد جراحة كبيرة</strong>. وتفاعل الكرب يهدف لإدارة الإصابة، والحماية من الأذى، وحشد الطاقة لـ«القتال أو الهروب»، والتهيّؤ للشفاء — لكنه حين <strong>يُبالَغ فيه يُحدِث أذى</strong>: فارتفاع الغلوكوز بعد العملية مرتبط بالإنتانات وكثير من المضاعفات الشائعة، والفقد المشترك لغلوكوز العضل كطاقة + الفقد السريع لبروتين العضل يُضعف <strong>وظيفة العضل (ضعف، تعب)</strong>، مؤثّراً حتى في التنفّس والتحريك.`
          }
        },
        {
          type: 'card', hy: '★ كيف يُحدِث ERAS أثره',
          title: { en: 'Physiology of the ERAS effect', ar: 'فيزيولوجيا أثر ERAS' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Many recovery-supporting care elements are <strong>stress-reducing</strong>; others <strong>maintain normal homeostasis</strong>. So a main mechanism of ERAS is <strong>reducing the body\'s response to a given surgical stress</strong>.', ar: 'كثير من عناصر الرعاية الداعمة للتعافي <strong>مُخفِّضة للكرب</strong>؛ وأخرى <strong>تحافظ على التوازن الطبيعي</strong>. فالآلية الرئيسية لـ ERAS هي <strong>تقليل استجابة الجسم لكربٍ جراحي معيّن</strong>.' },
              { en: 'A neat way to summarize the stress response is the development of <strong>insulin resistance</strong> (Fig. 22.6). One study reported <strong>almost no insulin resistance</strong> in major open colorectal surgery when combining: <strong>epidural anesthesia</strong> (minimizes catecholamine/cortisol release) + <strong>preoperative carbohydrate loading</strong> (boosts insulin sensitivity beforehand) + <strong>early enteral feeding</strong>.', ar: 'طريقة أنيقة لتلخيص استجابة الكرب هي تطوّر <strong>مقاومة الإنسولين</strong> (شكل 22.6). وأبلغت دراسة عن <strong>غياب مقاومة الإنسولين تقريباً</strong> في جراحة قولونية مستقيمية مفتوحة كبيرة عند الجمع بين: <strong>التخدير فوق الجافية</strong> (يُقلّل تحرّر الكاتيكولامين/الكورتيزول) + <strong>تحميل الكربوهيدرات قبل العملية</strong> (يرفع حساسية الإنسولين مسبقاً) + <strong>التغذية المعوية الباكرة</strong>.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ توازن السوائل والحرارة كآليتين',
          title: { en: 'Fluid balance & temperature (homeostasis)', ar: 'توازن السوائل والحرارة (الاستتباب)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Avoiding fluid overload:</strong> traditionally large fluid volumes given to control blood pressure caused <strong>4–6 kg+ of excess water</strong>, held in the gut wall, subcutaneous tissue, and dependent areas. Because the stressed body retains water, overload can last days → <strong>nausea, vomiting, ileus</strong> (gut fluid), wound distention/pain (subcutaneous swelling), and respiratory problems. ERAS balances fluids to keep weight gain usually <strong>within ~2 kg</strong>.', ar: '<strong>تجنّب الحمل الزائد للسوائل:</strong> تقليدياً تُعطى أحجام سوائل كبيرة لضبط الضغط فتُسبّب <strong>4–6 كغ+ من الماء الزائد</strong>، يُحتجَز في جدار الأمعاء والنسيج تحت الجلد والمناطق المنحدرة. ولأنّ الجسم المُكرَب يحتجز الماء، قد يدوم الحمل أياماً → <strong>غثيان، قياء، عِلّوص</strong> (سائل معوي)، انتفاخ/ألم الجرح (تورّم تحت الجلد)، ومشاكل تنفّسية. وERAS يوازن السوائل ليبقى زيادة الوزن عادةً <strong>ضمن ~2 كغ</strong>.' },
              { en: '<strong>Maintaining body temperature:</strong> avoiding drops below <strong>36.5°C (97.7°F)</strong> is tied to better outcomes; cooler temperatures are linked to a range of complications including infection.', ar: '<strong>الحفاظ على حرارة الجسم:</strong> تجنّب الهبوط دون <strong>36.5°م (97.7°ف)</strong> مرتبط بنتائج أفضل؛ والحرارات الأبرد مرتبطة بطيف من المضاعفات منها الإنتان.' },
              { en: '<strong>Fewer tubes/drains:</strong> tubes and drains meant to detect anastomotic leaks or bleeding proved <strong>unreliable</strong> and merely hindered mobilization. Routine <strong>NG tubes cause more harm than good</strong> (pulmonary infections) → use selectively. Urinary catheters can be removed the day after surgery in most cases (if used at all). Most patients can <strong>drink/eat quickly</strong> after surgery; IV fluids should be stopped by the morning after surgery at the latest, and the patient allowed to eat/drink freely. (Caution persists for upper-GI and some ENT operations.)', ar: '<strong>أنابيب/مفجّرات أقل:</strong> الأنابيب والمفجّرات المُعدّة لكشف تسرّب المفاغرة أو النزف ثبت أنها <strong>غير موثوقة</strong> وتعيق التحريك فحسب. والأنابيب الأنفية المعدية الروتينية <strong>تضرّ أكثر مما تنفع</strong> (إنتانات رئوية) → تُستخدم انتقائياً. والقثاطر البولية يمكن نزعها اليوم التالي للجراحة في معظم الحالات (إن استُخدمت أصلاً). ومعظم المرضى يستطيعون <strong>الشرب/الأكل سريعاً</strong> بعد الجراحة؛ وتُوقَف السوائل الوريدية صباح اليوم التالي على الأكثر، ويُسمح للمريض بالأكل/الشرب بحرّية. (ويبقى الحذر في جراحات السبيل الهضمي العلوي وبعض عمليات الأذن والأنف والحنجرة.)' },
              { en: 'Even when normal food intake under-covers energy/protein needs, many patients benefit from <strong>additional oral nutritional supplements for a few days</strong>.', ar: 'وحتى حين لا يغطّي الطعام الطبيعي حاجات الطاقة/البروتين، يستفيد كثيرون من <strong>مكمّلات غذائية فموية إضافية لبضعة أيام</strong>.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 4) إرشادات الجمعية ===================== */
    {
      id: 'guidelines',
      title: { en: 'ERAS® Society Guidelines', ar: 'إرشادات جمعية ERAS®' },
      intro: { en: 'Source: Sabiston 22e, Ch.22 — ERAS Society Guidelines (Table 22.1).', ar: 'المصدر: Sabiston ط22، فصل 22 — إرشادات جمعية ERAS (جدول 22.1).' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `In <strong>2005</strong>, the ERAS® Society published its first consensus statement — evidence-based recommendations for managing colonic resection across the preoperative, intraoperative, and postoperative phases — a global turning point. Over two decades it has published guidelines in <strong>>20 specialties</strong> (including ones tailored to <strong>low- and middle-income countries, LMIC</strong>). Collectively the guidelines have been <strong>cited >11,000 times and downloaded >700,000 times</strong>. A rigorous, published methodology keeps guidelines uniform and non-contradictory; evidence and recommendations are graded with the <strong>GRADE system</strong>.`,
            ar: `عام <strong>2005</strong> نشرت جمعية ERAS® أول بيان توافقي — توصيات قائمة على الدليل لتدبير الاستئصال القولوني عبر مراحل ما قبل العملية وأثناءها وبعدها — وكان نقطة تحوّل عالمية. وعبر عقدين نشرت إرشادات في <strong>أكثر من 20 اختصاصاً</strong> (منها مخصّصة لـ<strong>البلدان منخفضة ومتوسّطة الدخل LMIC</strong>). ومجتمعةً <strong>استُشهد بها أكثر من 11,000 مرة وحُمِّلت أكثر من 700,000 مرة</strong>. ومنهجية صارمة منشورة تُبقي الإرشادات موحّدة وغير متناقضة؛ ويُقيَّم الدليل والتوصيات بنظام <strong>GRADE</strong>.`
          }
        },
        {
          type: 'card', hy: '★ نظام GRADE',
          title: { en: 'GRADE grading', ar: 'تصنيف GRADE' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Strength of recommendation:</strong> <em>strong</em> = desirable effects of adherence clearly outweigh the undesirable; <em>weak</em> = desirable effects <em>probably</em> outweigh, but the panel is less confident.', ar: '<strong>قوّة التوصية:</strong> <em>قوية</em> = الآثار المرغوبة للالتزام تفوق المرغوبة عنها بوضوح؛ <em>ضعيفة</em> = المرغوبة <em>على الأرجح</em> تفوق، لكن اللجنة أقل ثقة.' },
              { en: '<strong>Quality of evidence:</strong> rated as <strong>high, moderate, low, or very low</strong>.', ar: '<strong>جودة الدليل:</strong> تُصنَّف <strong>عالية، متوسّطة، منخفضة، أو منخفضة جداً</strong>.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'success', hy: '★★ علاقة الجرعة-الاستجابة',
          html: {
            en: `Guideline testing showed a <strong>dose–response relationship</strong>, first in colorectal surgery: <strong>higher ERAS compliance → fewer complications and shorter stay</strong>. Wijk et al. (>2000 patients, 10 centers across North America & Europe) found <strong>every 1-unit increase in ERAS guideline score → an 8–12% decrease in hospital days</strong>.`,
            ar: `أظهر اختبار الإرشادات <strong>علاقة جرعة-استجابة</strong>، أولاً في جراحة القولون والمستقيم: <strong>التزام ERAS أعلى → مضاعفات أقل وإقامة أقصر</strong>. ووجد Wijk وزملاؤه (>2000 مريض، 10 مراكز عبر أمريكا الشمالية وأوروبا) أنّ <strong>كل زيادة بمقدار وحدة واحدة في درجة إرشاد ERAS → انخفاض 8–12% في أيام المشفى</strong>.`
          }
        },
        {
          type: 'table', hy: '★ نماذج من إرشادات الجمعية (جدول 22.1)',
          caption: { en: 'Selected ERAS® Society guidelines (sample of 20+ specialties)', ar: 'إرشادات مختارة من جمعية ERAS® (عيّنة من 20+ اختصاصاً)' },
          headers: [ { en: 'Specialty / topic', ar: 'الاختصاص / الموضوع' }, { en: 'Lead author (year)', ar: 'المؤلف الرئيسي (السنة)' } ],
          rows: [
            [ { en: 'Colonic resection (the first guideline)', ar: 'الاستئصال القولوني (أول إرشاد)' }, 'Fearon et al. (2005)' ],
            [ { en: 'Colorectal surgery (updates)', ar: 'جراحة القولون والمستقيم (تحديثات)' }, 'Lassen (2009) · Gustafsson (2012/2013/2019)' ],
            [ { en: 'Pancreatoduodenectomy', ar: 'استئصال البنكرياس والعفج' }, 'Lassen (2012/2013) · Melloul (2020)' ],
            [ { en: 'Rectal/pelvic · Radical cystectomy · Gastrectomy', ar: 'مستقيمي/حوضي · استئصال مثانة جذري · استئصال معدة' }, 'Nygren (2012) · Cerantola (2013) · Mortensen (2014)' ],
            [ { en: 'Anesthesia for GI surgery (parts 1–2)', ar: 'تخدير جراحة السبيل الهضمي (جزآن)' }, 'Scott (2015) · Feldheiser (2016)' ],
            [ { en: 'Bariatric · Liver · Gynecologic oncology', ar: 'بدانة · كبد · أورام نسائية' }, 'Thorell (2016) · Melloul (2016) · Nelson (2016/2019/2023)' ],
            [ { en: 'Breast reconstruction · Head & neck cancer', ar: 'إعادة بناء الثدي · سرطان الرأس والعنق' }, 'Temple-Oberle (2017) · Dort (2017)' ],
            [ { en: 'Cesarean delivery (parts 1–3) · Esophagectomy · Lung', ar: 'قيصرية (3 أجزاء) · استئصال مريء · رئة' }, 'Wilson/Caughey/Macones (2018–19) · Low (2019) · Batchelor (2019)' ],
            [ { en: 'Cardiac surgery · "Guidelines for ERAS guidelines"', ar: 'جراحة قلب · «إرشادات لإرشادات ERAS»' }, 'Engelman (2019) · Brindle (2020)' ],
            [ { en: 'Neonatal intestinal · Cytoreduction/HIPEC · Hip/knee', ar: 'أمعاء وليدي · تخفيض ورمي/HIPEC · ورك/ركبة' }, 'Brindle (2020) · Hübner (2020) · Wainwright (2020)' ],
            [ { en: 'Vulvar/vaginal · Spine · Emergency laparotomy (1–3)', ar: 'فرجي/مهبلي · عمود فقري · فتح بطن إسعافي (1–3)' }, 'Altman (2020) · Debono (2021) · Peden/Scott (2021–23)' ],
            [ { en: 'Vascular (open aortic, lower-limb) · General surgery LMIC · Liver transplant', ar: 'وعائي (أبهري مفتوح، طرف سفلي) · جراحة عامة LMIC · زرع كبد' }, 'McGinigle (2022/2023) · Oodit (2022) · Brustia (2022)' ]
          ]
        },
        {
          type: 'info-box', variant: 'info', hy: '★ أثر الإرشادات بالأرقام',
          html: {
            en: `Table 22.1 also tracks each guideline\'s <strong>SCOPUS citation count</strong>. The <strong>most-cited are the early colorectal documents</strong> — the original colonic-resection consensus (Fearon 2005) sits near the top (~1100 citations), with the colonic update (Gustafsson 2012/2013) and the colorectal update (Lassen 2009) also heavily cited (~1380 and ~840). Newer guidelines (e.g., emergency-laparotomy and lower-extremity vascular parts) have far fewer simply because they are recent. <strong>Take-home:</strong> the deepest evidence base — and the most validation — remains in <strong>colorectal surgery</strong>.`,
            ar: `يتتبّع جدول 22.1 أيضاً <strong>عدد استشهادات SCOPUS</strong> لكل إرشاد. و<strong>الأكثر استشهاداً هي وثائق القولون والمستقيم الباكرة</strong> — توافق الاستئصال القولوني الأصلي (Fearon 2005) قرب القمة (~1100 استشهاد)، مع تحديث القولون (Gustafsson 2012/2013) وتحديث القولون والمستقيم (Lassen 2009) مُستشهَد بهما بكثافة أيضاً (~1380 و~840). أمّا الإرشادات الأحدث (مثل أجزاء فتح البطن الإسعافي والوعائي للطرف السفلي) فاستشهاداتها أقل بكثير لأنها حديثة فقط. <strong>الخلاصة:</strong> أعمق قاعدة دليل — وأكثرها تحقّقاً — تبقى في <strong>جراحة القولون والمستقيم</strong>.`
          }
        },
        {
          type: 'info-box', variant: 'info', hy: '★ تفاصيل حواشي الجدول (دقّة قراءة الأرقام)',
          html: {
            en: `Two footnote details on Table 22.1 explain how to read its numbers correctly. First, the citation tallies are a <strong>snapshot</strong>, not a live figure: they are <strong>SCOPUS counts taken as of September 13, 2023</strong> — so any single guideline\'s count will have crept higher since. Second, a few documents were <strong>co-published in two journals at the same time</strong>: the <strong>pancreatoduodenectomy, the colonic update, and the rectal/pelvic guidelines were published simultaneously in Clinical Nutrition and the World Journal of Surgery</strong>, and the figure shown is the <strong>combined citation count across both journals</strong> (which is why those rows can look disproportionately high relative to single-journal entries).`,
            ar: `حاشيتان على جدول 22.1 تُفسِّران كيف تُقرأ أرقامه بدقّة. أولاً، أعداد الاستشهادات هي <strong>لقطة زمنية</strong> لا رقم حيّ متجدّد: فهي <strong>أعداد من SCOPUS مأخوذة بتاريخ 13 أيلول/سبتمبر 2023</strong> — أي أنّ عدد أيّ إرشاد قد ارتفع منذئذ. وثانياً، بعض الوثائق <strong>نُشِرت في مجلّتين في آنٍ واحد</strong>: فإرشادات <strong>استئصال البنكرياس والعفج (pancreatoduodenectomy)، وتحديث القولون، والإرشاد المستقيمي/الحوضي نُشِرت بالتزامن في Clinical Nutrition وWorld Journal of Surgery</strong>، والرقم المعروض هو <strong>مجموع الاستشهادات في المجلّتين معاً</strong> (ولهذا قد تبدو تلك الصفوف مرتفعة على نحو غير متناسب مقارنةً بالمنشور في مجلّة واحدة).`
          }
        }
      ]
    },

    /* ===================== 5) إعادة التأهيل القبلي والتهيئة ===================== */
    {
      id: 'prehab',
      title: { en: 'Preadmission Optimization & Prehabilitation', ar: 'تحسين ما قبل القبول وإعادة التأهيل القبلي' },
      intro: { en: 'Source: Sabiston 22e, Ch.22 — Preadmission Optimization and Prehabilitation.', ar: 'المصدر: Sabiston ط22، فصل 22 — تحسين ما قبل القبول وإعادة التأهيل القبلي (Prehabilitation).' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `There is usually a <strong>time gap from the decision to operate to admission</strong> (for many cancer patients, weeks of neoadjuvant chemoradiotherapy). This window should be used to get the patient in the <strong>best possible condition</strong> to withstand surgical stress — chiefly by optimally controlling comorbidities. Common medical issues: <strong>diabetes, cardiovascular disease, frailty, and poor nutrition</strong>. Many cancer patients have <strong>iron deficiency and anemia</strong>, and many are <strong>sarcopenic even with a high BMI</strong>; identifying and managing these makes a major outcome difference.`,
            ar: `توجد عادةً <strong>فجوة زمنية بين قرار الجراحة والقبول</strong> (ولكثير من مرضى السرطان أسابيع من العلاج الكيميائي الإشعاعي الاستباقي). وينبغي استغلال هذه النافذة لجعل المريض في <strong>أفضل حالة ممكنة</strong> لتحمّل الكرب الجراحي — أساساً بضبط الأمراض المرافقة بأمثل صورة. والمشاكل الطبية الشائعة: <strong>السكّري، الأمراض القلبية الوعائية، الهشاشة (frailty)، وسوء التغذية</strong>. وكثير من مرضى السرطان لديهم <strong>عوز حديد وفقر دم</strong>، وكثيرون لديهم <strong>السَّاركوبينيا (sarcopenia؛ الضمور العضلي / نقص الكتلة العضلية) رغم ارتفاع الـ BMI</strong>؛ وكشف هذه ومعالجتها يُحدِث فرقاً كبيراً في النتائج.`
          }
        },
        {
          type: 'card', hy: '★ التحسين قبل العملية',
          title: { en: 'Preadmission optimization', ar: 'التحسين قبل القبول' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Nutrition:</strong> detect malnutrition and treat it; typical preoperative <strong>oral nutritional supplementation</strong> (high calorie + protein) for <strong>7–10 days</strong> before surgery for those who need it.', ar: '<strong>التغذية:</strong> اكشف سوء التغذية وعالجه؛ والمعتاد <strong>مكمّلات غذائية فموية</strong> (عالية السعرات + البروتين) لمدة <strong>7–10 أيام</strong> قبل الجراحة لمن يحتاجها.' },
              { en: '<strong>Anemia/iron deficiency:</strong> important to detect — effectively treated with <strong>IV iron before surgery</strong>.', ar: '<strong>فقر الدم/عوز الحديد:</strong> مهمّ كشفه — ويُعالَج بفعالية بـ<strong>الحديد الوريدي قبل الجراحة</strong>.' },
              { en: '<strong>Smoking & alcohol:</strong> advise cessation, preferably <strong>6 weeks before surgery</strong>; abstinence reduces postoperative complications. Use dedicated smoking-cessation programs/centers.', ar: '<strong>التدخين والكحول:</strong> انصح بالإقلاع، ويُفضَّل <strong>قبل 6 أسابيع من الجراحة</strong>؛ والامتناع يُقلّل المضاعفات بعد العملية. واستخدم برامج/مراكز الإقلاع المتخصّصة.' }
            ]}
          ]
        },
        {
          type: 'compare-grid', hy: '★ Prehabilitation مقابل ERAS',
          caption: { en: 'Two complementary strategies', ar: 'استراتيجيتان متكاملتان' },
          cards: [
            { title: { en: 'Prehabilitation', ar: 'إعادة التأهيل القبلي (Prehabilitation)' }, blocks: [
              { type: 'list', style: 'fancy', items: [
                { en: 'Aim: <strong>increase the patient\'s resilience</strong> to withstand surgical stress.', ar: 'الهدف: <strong>زيادة قدرة المريض</strong> على تحمّل الكرب الجراحي.' },
                { en: 'Classic formula: nutrition with <strong>branched-chain amino acids</strong> + <strong>exercise</strong> + <strong>mental preparation</strong>, for <strong>4–6 weeks</strong> preoperatively.', ar: 'الصيغة الكلاسيكية: تغذية بـ<strong>أحماض أمينية متشعّبة السلسلة</strong> + <strong>تمرين</strong> + <strong>تهيئة نفسية</strong>، لمدة <strong>4–6 أسابيع</strong> قبل العملية.' },
                { en: 'Growing evidence for faster recovery and possibly better clinical outcomes; <strong>complementary to ERAS</strong>.', ar: 'دليل متزايد على تعافٍ أسرع وربما نتائج سريرية أفضل؛ وهي <strong>مكمّلة لـ ERAS</strong>.' }
              ]}
            ]},
            { title: { en: 'ERAS', ar: 'ERAS' }, blocks: [
              { type: 'list', style: 'fancy', items: [
                { en: 'Aim: <strong>reduce the stress imposed</strong> on the patient by surgery.', ar: 'الهدف: <strong>تقليل الكرب المفروض</strong> على المريض بالجراحة.' },
                { en: 'Same underlying logic as prehabilitation (both address surgical stress), applied across the whole perioperative pathway.', ar: 'نفس المنطق الأساسي لإعادة التأهيل القبلي (كلاهما يعالج الكرب الجراحي)، مطبَّق عبر كامل المسار حول الجراحي.' }
              ]}
            ]}
          ]
        }
      ]
    },

    /* ===================== 6) عناصر ما قبل العملية ===================== */
    {
      id: 'preop',
      title: { en: 'Preoperative Care Elements', ar: 'عناصر الرعاية قبل العملية' },
      intro: { en: 'Source: Sabiston 22e, Ch.22 — Preoperative Care Elements.', ar: 'المصدر: Sabiston ط22، فصل 22 — عناصر الرعاية قبل العملية.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `The <strong>preoperative phase</strong> covers the last few hours before the operation (patients arrive that morning or the evening before). Its immediate items aim to <strong>protect fluid homeostasis</strong> by: avoiding unnecessary oral bowel prep, avoiding prolonged fasting (so the body starts surgery in a <strong>fed</strong>, not fasted, state), giving a carbohydrate drink, and giving prophylactic medications (against infection, thrombosis, and pain).`,
            ar: `<strong>مرحلة ما قبل العملية</strong> تشمل الساعات القليلة الأخيرة قبل العملية (يصل المرضى ذلك الصباح أو مساء اليوم السابق). وبنودها المباشرة تهدف لـ<strong>حماية توازن السوائل</strong> عبر: تجنّب التحضير المعوي الفموي غير الضروري، تجنّب الصيام المطوّل (ليبدأ الجسم الجراحة في <strong>الحالة المُتغذّية (ما بعد الأكل)</strong> لا الصائمة)، إعطاء مشروب كربوهيدرات، وإعطاء أدوية وقائية (ضدّ الإنتان والخثار والألم).`
          }
        },
        {
          type: 'card', hy: '★★ التحضير المعوي والصيام',
          title: { en: 'Bowel prep & fasting — overturning old rules', ar: 'التحضير المعوي والصيام — قلب القواعد القديمة' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Oral bowel prep:</strong> hyperosmotic fluids drag water into the gut and cause <strong>dehydration</strong>. Combined with midnight fasting, this dehydrates the patient before surgery → worse anesthesia-induced hypotension → treated with IV fluids → excess intraoperative fluids (a classic "problem passed from one caregiver to the next"). ERAS recommends <strong>selective</strong> oral bowel prep; <em>if</em> used, add an <strong>oral antibiotic</strong> to the IV antibiotics to cut infection risk.', ar: '<strong>التحضير المعوي الفموي:</strong> سوائل مفرطة التناضح تسحب الماء إلى الأمعاء وتُسبّب <strong>تجفافاً</strong>. ومع صيام منتصف الليل يُجفِّف المريض قبل الجراحة → هبوط ضغط أسوأ بالتخدير → يُعالَج بسوائل وريدية → سوائل زائدة أثناء العملية («مشكلة تنتقل من مقدّم رعاية لآخر»). ويوصي ERAS بتحضير معوي فموي <strong>انتقائي</strong>؛ و<em>إن</em> استُخدم، يُضاف <strong>صادّ فموي</strong> إلى الصادّات الوريدية لتقليل خطر الإنتان.' },
              { en: '<strong>Overnight fasting (NPO from midnight)</strong> is a famous worldwide rule justified by fear of aspiration — yet it has <strong>no support in the literature</strong>. It is perfectly safe to drink <strong>clear fluids up to 2 hours</strong> before surgery and eat <strong>up to 6 hours</strong> before; anesthesia societies worldwide have updated their guidance accordingly.', ar: '<strong>صيام الليل (لا شيء عبر الفم من منتصف الليل)</strong> قاعدة عالمية شهيرة مُبرَّرة بالخوف من الاستنشاق — لكنها <strong>بلا سند في الأدبيات</strong>. فمن الآمن تماماً شرب <strong>السوائل الصافية حتى ساعتين</strong> قبل الجراحة والأكل <strong>حتى 6 ساعات</strong> قبلها؛ وقد حدّثت جمعيات التخدير عالمياً توصياتها وفق ذلك.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'success', hy: '★★ مشروب الكربوهيدرات',
          html: {
            en: `Instead of only clear fluids, ERAS recommends a <strong>specially designed carbohydrate drink</strong>: it must be tailored for preoperative use, pass the stomach quickly enough to be safe, and <strong>elicit an insulin response</strong> to switch metabolism from an overnight-fasted to a <strong>fed</strong> state. <strong>Not just any carbohydrate works</strong> — sports drinks do <em>not</em> trigger the correct insulin response. Activating insulin just before surgery <strong>minimizes postoperative insulin resistance</strong>, which in turn gives <strong>better glucose control and improved protein balance</strong>.`,
            ar: `بدل السوائل الصافية فقط، يوصي ERAS بـ<strong>مشروب كربوهيدرات مصمَّم خصيصاً</strong>: يجب أن يكون مُعدّاً للاستخدام قبل العملية، وأن يجتاز المعدة بسرعة كافية ليكون آمناً، وأن <strong>يُثير استجابة إنسولينية</strong> لتحويل الاستقلاب من حالة الصيام الليلي إلى <strong>الحالة المُتغذّية (ما بعد الأكل)</strong>. و<strong>ليس أيّ كربوهيدرات يصلح</strong> — مشروبات الرياضة <em>لا</em> تُثير الاستجابة الإنسولينية الصحيحة. وتفعيل الإنسولين قبيل الجراحة <strong>يُقلّل مقاومة الإنسولين بعد العملية</strong>، ما يعطي بدوره <strong>ضبطاً أفضل للغلوكوز وتحسّن توازن البروتين</strong>.`
          }
        },
        {
          type: 'card', hy: '★ الوقاية الدوائية والتخدير الناحي',
          title: { en: 'Prophylaxis & regional anesthesia setup', ar: 'الوقاية الدوائية وتجهيز التخدير الناحي' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>IV antibiotics within 1 hour of skin incision</strong> to reduce postoperative infection.', ar: '<strong>صادّات وريدية خلال ساعة من شقّ الجلد</strong> لتقليل الإنتان بعد العملية.' },
              { en: '<strong>Thromboprophylaxis</strong>, typically given <strong>before induction of anesthesia</strong>.', ar: '<strong>الوقاية من الخثار</strong>، تُعطى عادةً <strong>قبل تحريض التخدير</strong>.' },
              { en: 'In <strong>open surgery</strong>, place an <strong>epidural or spinal before major abdominal/thoracic surgery</strong>. Covering dermatome <strong>T10</strong> reduces adrenal release of <strong>adrenaline and cortisol</strong> and lowers insulin resistance, gives excellent analgesia, and minimizes opioids. A well-placed epidural catheter continued postoperatively achieves great pain control while sparing opioids <strong>and</strong> supports return of bowel function after major open surgery.', ar: 'في <strong>الجراحة المفتوحة</strong>، ضع <strong>إبيدورال أو سبينال قبل الجراحة البطنية/الصدرية الكبيرة</strong>. وتغطية الجلدة <strong>T10</strong> تُقلّل إفراز الكظر لـ<strong>الأدرينالين والكورتيزول</strong> وتخفض مقاومة الإنسولين، وتعطي تسكيناً ممتازاً، وتُقلّل الأفيونات. والقثطار فوق الجافية حسن الوضع المُستمَرّ بعد العملية يحقّق ضبطاً رائعاً للألم مع تقتير الأفيونات <strong>ويدعم</strong> عودة وظيفة الأمعاء بعد الجراحة المفتوحة الكبيرة.' },
              { en: '<strong>Caveat:</strong> epidurals can cause or worsen <strong>hypotension</strong> and have reported <strong>failure rates up to 30%</strong>.', ar: '<strong>تحذير:</strong> الإبيدورال قد يُسبّب أو يُفاقم <strong>هبوط الضغط</strong> وله <strong>معدّلات فشل تصل 30%</strong>.' },
              { en: 'No routine sedative premedication.', ar: 'لا تركين دوائي روتيني قبل العملية.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 7) عناصر أثناء العملية ===================== */
    {
      id: 'intraop',
      title: { en: 'Intraoperative Care Elements', ar: 'عناصر الرعاية أثناء العملية' },
      intro: { en: 'Source: Sabiston 22e, Ch.22 — Intraoperative Care (technique, anesthesia, NMB, fluids, normothermia, drains).', ar: 'المصدر: Sabiston ط22، فصل 22 — الرعاية أثناء العملية (التقنية، التخدير، الحصار العصبي العضلي، السوائل، الحرارة، المفجّرات).' },
      blocks: [
        {
          type: 'card', hy: '★ التقنية الجراحية',
          title: { en: 'Surgical technique', ar: 'التقنية الجراحية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Choice depends on the <strong>pathology, the surgeon\'s skills, and available resources</strong>. ERAS works well with <strong>any</strong> technique, but <strong>ERAS + minimally invasive surgery (MIS) gives the best results</strong>. While MIS is now the standard for most major operations in developed countries, <strong>open surgery still predominates in less-developed parts of the world</strong> — and ERAS remains beneficial regardless of which technique is used.', ar: 'الاختيار يعتمد على <strong>الأمراض، مهارة الجرّاح، والموارد المتاحة</strong>. وERAS يعمل جيداً مع <strong>أي</strong> تقنية، لكن <strong>ERAS + الجراحة طفيفة التوغّل (MIS) يعطيان أفضل النتائج</strong>. ومع أنّ الجراحة طفيفة التوغّل صارت المعيار لمعظم العمليات الكبرى في الدول المتقدّمة، فإنّ <strong>الجراحة المفتوحة ما زالت سائدة في المناطق الأقل تطوّراً من العالم</strong> — ويبقى ERAS مفيداً أياً كانت التقنية المستخدمة.' },
              { en: 'MIS lowers the <strong>inflammatory response</strong> (fewer inflammatory mediators) → faster recovery of eating, bowel movements, mobilization, and better pain control. If available/affordable, MIS should be the method of choice within ERAS.', ar: 'الجراحة طفيفة التوغّل تخفض <strong>الاستجابة الالتهابية</strong> (وسائط التهابية أقل) → تعافٍ أسرع للأكل والحركة المعوية والتحريك وضبط ألم أفضل. وإن توفّرت وكانت ميسورة، فينبغي أن تكون الخيار ضمن ERAS.' },
              { en: 'To date there is <strong>little evidence of a difference between laparoscopic and robotic</strong> approaches within ERAS settings.', ar: 'حتى الآن <strong>دليل قليل على فرق بين النهجين التنظيري والروبوتي</strong> ضمن بيئات ERAS.' }
            ]}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ أدوية التخدير (متعدّد الوسائط)',
          title: { en: 'Anesthetic drugs (multimodal)', ar: 'أدوية التخدير (متعدّد الوسائط)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Modern multimodal anesthesia = <strong>(1) short-acting drugs, (2) opioid-sparing, (3) multi-receptor modulation</strong> to blunt the stress response. <strong>Propofol</strong> induction + short-acting opioid infusions (<strong>fentanyl, remifentanil, alfentanil, sufentanil</strong>) minimize lingering postoperative effects.', ar: 'التخدير الحديث متعدّد الوسائط = <strong>(1) أدوية قصيرة المفعول، (2) مقتّرة للأفيونات، (3) تعديل لمستقبلات متعدّدة</strong> لكبح استجابة الكرب. و<strong>البروبوفول</strong> للتحريض + تسريب أفيونات قصيرة المفعول (<strong>فنتانيل، ريميفنتانيل، ألفنتانيل، سوفنتانيل</strong>) يُقلّل الآثار المتبقّية بعد العملية.' },
              { en: 'Maintenance: anesthetic gases <em>or</em> <strong>total IV anesthesia (TIVA) with propofol</strong>; TIVA reduces <strong>PONV</strong>, with data suggesting possible benefit on oncologic outcomes.', ar: 'الإدامة: غازات تخدير <em>أو</em> <strong>تخدير وريدي كلّي (TIVA) بالبروبوفول</strong>؛ وTIVA يُقلّل <strong>الغثيان والقياء بعد العملية</strong>، مع بيانات تُلمّح لفائدة محتملة على النتائج الورمية.' },
              { en: '<strong>Antinociceptive / multimodal analgesia drugs:</strong> paracetamol, NSAIDs, opioids, <strong>ketamine, magnesium, lidocaine, β-blockers, dexmedetomidine/clonidine, and dexamethasone</strong> — plus neuraxial blockade and locoregional techniques.', ar: '<strong>أدوية كبح الألم / التسكين متعدّد الوسائط:</strong> باراسيتامول، NSAIDs، أفيونات، <strong>كيتامين، مغنيزيوم، ليدوكائين، حاصرات بيتا، دكسميديتوميدين/كلونيدين، وديكساميتازون</strong> — إضافةً للحصار المحوري العصبي والتقنيات الموضعية الناحية.' },
              { en: '<strong>Monitor depth of anesthesia</strong> with cerebral function monitoring — especially in the <strong>elderly</strong>, in whom postoperative brain inflammation can cause <strong>cognitive dysfunction and delirium</strong>.', ar: '<strong>راقب عمق التخدير</strong> بمراقبة الوظيفة الدماغية — خاصةً عند <strong>المسنّين</strong>، الذين قد يُسبّب لديهم الالتهاب الدماغي بعد العملية <strong>خللاً معرفياً وهذياناً</strong>.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ تدبير الحصار العصبي العضلي',
          title: { en: 'Neuromuscular blockade (NMB) management', ar: 'تدبير الحصار العصبي العضلي' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Modern NMB = appropriate drug + <strong>neuromuscular monitoring</strong> + <strong>reversal at the end</strong>. <strong>Rocuronium</strong> (steroidal NMB) is regarded as the best choice — good safety profile and <strong>rapid, safe, efficient reversal</strong>.', ar: 'الحصار الحديث = دواء مناسب + <strong>مراقبة عصبية عضلية</strong> + <strong>عكس في النهاية</strong>. و<strong>الروكورونيوم</strong> (حاصر ستيرويدي) يُعدّ الخيار الأفضل — سلامة جيدة و<strong>عكس سريع وآمن وفعّال</strong>.' },
              { en: 'Laparoscopic/robotic surgery needs peritoneal insufflation and may need <strong>deeper NMB</strong>; deeper block allows <strong>low-pressure pneumoperitoneum (8–12 mmHg)</strong>, whose benefits include <strong>↓cardiac afterload, lower ventilator pressures, improved renal blood flow, and ↓IL-6 (stress-induced immune factor)</strong>.', ar: 'الجراحة التنظيرية/الروبوتية تحتاج نفخ الصفاق وقد تحتاج <strong>حصاراً أعمق</strong>؛ والحصار الأعمق يتيح <strong>استرواح صفاق منخفض الضغط (8–12 ملم زئبق)</strong>، وفوائده: <strong>↓الحِمل اللاحق القلبي، ضغوط مُنفِّسة أقل، تحسّن الجريان الكلوي، و↓IL-6 (عامل مناعي يحرّضه الكرب)</strong>.' },
              { en: '<strong>Residual blockade</strong> risks postoperative pulmonary complications, ↑morbidity, even mortality → use <strong>quantitative monitors</strong> to confirm adequate reversal. <strong>Sugammadex</strong> encapsulates rocuronium for <strong>complete reversal</strong> with less pain and less morbidity. <strong>Neostigmine</strong> is an alternative still used in places but is <strong>less efficient with more cholinergic side effects</strong>.', ar: '<strong>الحصار المتبقّي</strong> يُخاطر بمضاعفات رئوية بعد العملية و↑مراضة بل ووفيات → استخدم <strong>مراقبات كمّية</strong> لتأكيد العكس الكافي. و<strong>السوغاماديكس</strong> يُغلِّف الروكورونيوم لـ<strong>عكس كامل</strong> بألم أقل ومراضة أقل. و<strong>النيوستيغمين</strong> بديل ما زال يُستخدم محلياً لكنه <strong>أقل كفاءة وبآثار كولينية أكثر</strong>.' }
            ]}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ سوائل أثناء العملية',
          title: { en: 'Intraoperative fluid therapy', ar: 'علاج السوائل أثناء العملية' },
          blocks: [
            { type: 'paragraph', html: {
              en: `Aim: optimize intravascular volume, preserve cardiac output/function, and ensure tissue perfusion. Traditionally fluids (often 0.9% saline) treated intraoperative hypotension → salt/fluid overload, complications, delayed gut function, and ileus. In ERAS, hypotension is managed with <strong>vasoactive drugs</strong> while fluids are controlled toward a <strong>near-zero whole-body water balance</strong> (weight gain kept <strong><2 kg</strong>); extra fluid is added only to replace blood loss.`,
              ar: `الهدف: تحسين الحجم داخل الوعائي، الحفاظ على النتاج/الوظيفة القلبية، وضمان تروية النسج. وتقليدياً عُولِج هبوط الضغط أثناء العملية بالسوائل (غالباً ملحي 0.9%) → حمل ملح/سوائل، مضاعفات، تأخّر وظيفة الأمعاء، وعِلّوص. وفي ERAS يُدبَّر هبوط الضغط بـ<strong>أدوية مؤثّرة وعائياً</strong> بينما تُضبَط السوائل نحو <strong>توازن ماء كلّي للجسم قرب الصفر</strong> (زيادة الوزن <strong><2 كغ</strong>)؛ وتُضاف سوائل إضافية فقط لتعويض النزف.` }
            },
            { type: 'compare-grid', caption: { en: 'Both extremes are harmful', ar: 'كلا الطرفين ضارّ' }, cards: [
              { title: { en: 'Too much fluid', ar: 'سوائل كثيرة جداً' }, blocks: [
                { type: 'list', style: 'fancy', items: [
                  { en: 'Releases <strong>natriuretic peptides</strong>, damages the <strong>glycocalyx</strong>, raises intravascular pressure → impaired GI function, ↑morbidity & mortality.', ar: 'يُطلق <strong>الببتيدات المُدِرّة للصوديوم</strong>، يُتلف <strong>الغليكوكاليكس</strong>، يرفع الضغط داخل الوعائي → خلل وظيفة هضمية، ↑مراضة ووفيات.' }
                ]}
              ]},
              { title: { en: 'Too little fluid', ar: 'سوائل قليلة جداً' }, blocks: [
                { type: 'list', style: 'fancy', items: [
                  { en: 'Causes <strong>hypoperfusion, mucosal acidosis, ↑anastomotic leakage, impaired GI function, and ↑morbidity</strong>.', ar: 'يُسبّب <strong>نقص تروية، حُماض مخاطي، ↑تسرّب المفاغرة، خلل وظيفة هضمية، و↑مراضة</strong>.' }
                ]}
              ]}
            ]},
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Low-risk patients:</strong> balanced salt solutions for maintenance + vasoactive drugs for hypotension are enough; <strong>weighing before/after surgery</strong> approximates water balance.', ar: '<strong>مرضى منخفضو الخطورة:</strong> محاليل ملحية متوازنة للصيانة + أدوية مؤثّرة وعائياً لهبوط الضغط تكفي؛ و<strong>وزن المريض قبل/بعد الجراحة</strong> يُقرّب توازن الماء.' },
              { en: '<strong>High-risk patients:</strong> <strong>goal-directed fluid therapy</strong> — repeat boluses up to <strong>250 mL</strong> to optimize <strong>stroke volume per the Frank–Starling curve</strong>.', ar: '<strong>مرضى عالو الخطورة:</strong> <strong>علاج سوائل موجّه بالهدف</strong> — جرعات متكرّرة حتى <strong>250 مل</strong> لتحسين <strong>حجم الضربة وفق منحنى Frank–Starling</strong>.' },
              { en: '<strong>Fluid choice:</strong> bolus <strong>colloids show no significant benefit over balanced crystalloids</strong> → use balanced crystalloid solutions.', ar: '<strong>اختيار السائل:</strong> جرعات <strong>الغرويات لا تُظهِر فائدة معتبرة على البلّورانيات المتوازنة</strong> → استخدم محاليل بلّورانية متوازنة.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ منع انخفاض الحرارة',
          title: { en: 'Preventing intraoperative hypothermia', ar: 'منع انخفاض الحرارة أثناء العملية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Normal thermoregulation keeps core temp <strong>36.5–37.5°C</strong>; <strong>hypothermia = core <36°C</strong>, most often arising intraoperatively. Both general and neuraxial anesthesia <strong>impair vasoconstriction and cause shivering</strong> → core-to-periphery heat redistribution and heat loss exceeding production; exposed skin/organs and cool IV/irrigation fluids worsen it.', ar: 'التنظيم الحراري الطبيعي يُبقي الحرارة المركزية <strong>36.5–37.5°م</strong>؛ و<strong>انخفاض الحرارة = مركزية <36°م</strong>، وغالباً ينشأ أثناء العملية. والتخدير العام والمحوري كلاهما <strong>يُضعف التضيّق الوعائي ويُسبّب الرجفان</strong> → إعادة توزيع حرارة من المركز للمحيط وفقد يفوق الإنتاج؛ والجلد/الأعضاء المكشوفة والسوائل الوريدية/الغسل الباردة تُفاقمه.' },
              { en: '<strong>Harms of hypothermia:</strong> ↑blood loss & transfusion, ↑afterload, myocardial ischemia, arrhythmias, ↓splanchnic flow, longer recovery, shivering, delayed healing, longer stay, unplanned high-dependency admission, lower satisfaction.', ar: '<strong>أضرار انخفاض الحرارة:</strong> ↑نزف ونقل دم، ↑حِمل لاحق، نقص تروية قلبي، لانظميات، ↓جريان حشوي، تعافٍ أطول، رجفان، تأخّر التئام، إقامة أطول، قبول غير مخطّط بوحدات الرعاية شديدة الاعتمادية (HDU؛ وحدات رعاية متوسّطة-عالية مجاورة للعناية المركّزة)، رضا أقل.' },
              { en: '<strong>Prevention (start preoperatively):</strong> monitor core temp — best by <strong>nasopharyngeal probe inserted 10–20 cm</strong>; <strong>do not induce anesthesia if temp <36°C</strong>. Measures: ambient ≥<strong>21°C</strong>, active warming of IV/irrigation fluids, warming/humidifying anesthetic gases, and — <strong>most importantly — forced-air warming blankets</strong>. Other options: resistive heating, circulating-water mattresses, negative-pressure water warmers (improve skin perfusion); and <strong>warmed, humidified CO₂</strong> for pneumoperitoneum in laparoscopy.', ar: '<strong>الوقاية (تبدأ قبل العملية):</strong> راقب الحرارة المركزية — أفضلها <strong>مِجَسّ بلعومي أنفي يُدخَل 10–20 سم</strong>؛ و<strong>لا تُحرّض التخدير إذا كانت الحرارة <36°م</strong>. والإجراءات: حرارة محيطة ≥<strong>21°م</strong>، تدفئة فعّالة للسوائل الوريدية/الغسل، تدفئة/ترطيب غازات التخدير، و — <strong>الأهم — أغطية تدفئة بالهواء المدفوع</strong>. وخيارات أخرى: تدفئة مقاومية، فرش ماء دوّار، مدفّئات ماء بالضغط السالب (تحسّن تروية الجلد)؛ و<strong>CO₂ مُدفّأ ومُرطَّب</strong> لاسترواح الصفاق في التنظير.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ المفجّرات والأنابيب',
          title: { en: 'Drains & tubes', ar: 'المفجّرات والأنابيب' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>NG tubes:</strong> routine decompression in major abdominal surgery was meant to prevent distention, PONV, and ileus, but a <strong>Cochrane review proved the opposite</strong> — <strong>not</strong> using NG tubes gave <strong>earlier return of bowel function and fewer pulmonary complications</strong>, a trend to fewer wound infections/ventral hernias, no difference in anastomotic leak, and shorter stay. Still evaluate case-by-case.', ar: '<strong>الأنابيب الأنفية المعدية:</strong> التخفيف الروتيني في جراحة البطن الكبيرة قُصِد به منع الانتفاخ والغثيان/القياء والعِلّوص، لكن <strong>مراجعة Cochrane أثبتت العكس</strong> — <strong>عدم</strong> استخدامها أعطى <strong>عودة أبكر لوظيفة الأمعاء ومضاعفات رئوية أقل</strong>، واتجاهاً لإنتانات جرح/فتوق بطنية أقل، وبلا فرق في تسرّب المفاغرة، وإقامة أقصر. ومع ذلك قيّم كل حالة على حدة.' },
              { en: 'Context matters: in <strong>esophagectomy</strong> NG use is debated (undecompressed gastric conduit may risk aspiration/leak), though early NG removal appears feasible; in <strong>gastric cancer surgery</strong> routine decompression is unnecessary regardless of reconstruction; after <strong>elective hepatectomy</strong> NG decompression shows no benefit.', ar: 'السياق مهمّ: في <strong>استئصال المريء</strong> استخدام NG مُختلَف عليه (القناة المعدية غير المُخفَّفة قد تُخاطر بالاستنشاق/التسرّب)، وإن بدا نزعه الباكر ممكناً؛ وفي <strong>جراحة سرطان المعدة</strong> التخفيف الروتيني غير ضروري أياً كان إعادة الإعمار؛ وبعد <strong>استئصال الكبد الانتقائي</strong> لا يُظهِر التخفيف فائدة.' },
              { en: '<strong>Abdominal/pelvic drains:</strong> multiple RCTs show <strong>no benefit</strong> of routine prophylactic drains for anastomotic leak, wound infection, reoperation, or mortality; several show <strong>higher complications/morbidity</strong> and <strong>lower satisfaction/quality of life</strong>. → <strong>Avoid routine drains in colorectal and pelvic surgery within ERAS.</strong>', ar: '<strong>المفجّرات البطنية/الحوضية:</strong> تجارب عشوائية عديدة تُظهِر <strong>لا فائدة</strong> للمفجّرات الوقائية الروتينية على تسرّب المفاغرة أو إنتان الجرح أو إعادة الجراحة أو الوفيات؛ وعدّة تجارب تُظهِر <strong>مضاعفات/مراضة أعلى</strong> و<strong>رضا/جودة حياة أدنى</strong>. → <strong>تجنّب المفجّرات الروتينية في جراحة القولون والمستقيم والحوض ضمن ERAS.</strong>' },
              { en: 'PONV prophylaxis is part of the intraoperative bundle (antiemetics chosen per protocol).', ar: 'الوقاية من الغثيان والقياء بعد العملية جزء من حزمة أثناء العملية (تُختار مضادات القياء وفق البروتوكول).' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 8) عناصر ما بعد العملية ===================== */
    {
      id: 'postop',
      title: { en: 'Postoperative Care, Mobilization & Discharge', ar: 'الرعاية بعد العملية، التحريك، والخروج' },
      intro: { en: 'Source: Sabiston 22e, Ch.22 — Postoperative Care, Early Mobilization, Discharge & Follow-Up.', ar: 'المصدر: Sabiston ط22، فصل 22 — الرعاية بعد العملية، التحريك المبكر، الخروج والمتابعة.' },
      blocks: [
        {
          type: 'card', highlight: true, hy: '★★ التغذية الباكرة',
          title: { en: 'Early feeding', ar: 'التغذية الباكرة' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Withholding solid food until <strong>flatus</strong> is <strong>not evidence-based</strong> and lowers satisfaction. ERAS components restore GI function sooner, and giving solid food <strong>as early as 4 hours</strong> after bowel surgery is <strong>safe</strong>.', ar: 'حجب الطعام الصلب حتى <strong>خروج الغازات</strong> <strong>غير قائم على الدليل</strong> ويُقلّل الرضا. وعناصر ERAS تُعيد الوظيفة الهضمية أبكر، وإعطاء طعام صلب <strong>بعد 4 ساعات</strong> من جراحة الأمعاء <strong>آمن</strong>.' },
              { en: 'Delaying a normal diet is associated with <strong>more infections and prolonged recovery</strong> in major abdominal surgery.', ar: 'تأخير الحمية الطبيعية مرتبط بـ<strong>إنتانات أكثر وتعافٍ مُطوَّل</strong> في جراحة البطن الكبيرة.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'warning', hy: '★★ التسكين المقتّر للأفيونات والأزمة الأفيونية',
          html: {
            en: `A central tenet is <strong>multimodal, opioid-sparing postoperative analgesia</strong>. Historically opioids were the cornerstone, but there are growing concerns about <strong>dependence → chronic use</strong>; surgeons over-prescribing opioids have <strong>contributed to the North American opioid crisis</strong>, and <strong>50% of patients report not filling</strong> their postoperative opioid prescriptions. Multimodal regimens combine <strong>two or more analgesic classes with different mechanisms</strong> (e.g., NSAID + acetaminophen); their <strong>synergism</strong> allows more opioid sparing → less opioid consumption and fewer opioid side effects.`,
            ar: `ركيزة محورية هي <strong>التسكين متعدّد الوسائط المقتّر للأفيونات بعد العملية</strong>. وتاريخياً كانت الأفيونات حجر الأساس، لكن تتزايد المخاوف من <strong>الاعتماد ← الاستخدام المزمن</strong>؛ والجرّاحون المُفرِطون في وصف الأفيونات <strong>أسهموا في الأزمة الأفيونية بأمريكا الشمالية</strong>، و<strong>50% من المرضى يُبلِغون أنهم لم يصرفوا</strong> وصفات الأفيونات بعد العملية. والأنظمة متعدّدة الوسائط تجمع <strong>صنفين تسكينيين أو أكثر بآليات مختلفة</strong> (مثل NSAID + باراسيتامول)؛ و<strong>تآزرها</strong> يتيح تقتيراً أكبر للأفيونات → استهلاك أفيوني أقل وآثار جانبية أفيونية أقل.`
          }
        },
        {
          type: 'card', hy: '★★ التحريك المبكر',
          title: { en: 'Early mobilization', ar: 'التحريك المبكر' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Goal: return to normal activities ASAP — getting out of bed, walking, or sitting upright. Controlled mobilization can start <strong>as early as 30 minutes after arrival to the PACU</strong>, and is recommended <strong>within a few hours of surgery once the patient is lucid</strong>.', ar: 'الهدف: العودة للأنشطة الطبيعية بأسرع ما يمكن — النهوض من السرير، المشي، أو الجلوس منتصباً. والتحريك المضبوط يبدأ <strong>بعد 30 دقيقة من الوصول لوحدة العناية بعد التخدير (PACU)</strong>، ويُوصى به <strong>خلال ساعات من الجراحة حين يصحو المريض</strong>.' },
              { en: 'The meal later on the day of surgery should be <strong>eaten sitting at a table, not in bed</strong>; thereafter all meals at a normal table, and patients should aim to be <strong>out of bed ~6 hours daily starting the day after surgery</strong> — even after major colorectal resection.', ar: 'الوجبة في وقتٍ لاحق من يوم الجراحة تُؤكَل <strong>جالساً على طاولة لا في السرير</strong>؛ وبعدها كل الوجبات على طاولة طبيعية، وينبغي أن يسعى المرضى لـ<strong>البقاء خارج السرير ~6 ساعات يومياً ابتداءً من اليوم التالي للجراحة</strong> — حتى بعد استئصال قولوني مستقيمي كبير.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ الخروج والمتابعة',
          title: { en: 'Discharge & follow-up', ar: 'الخروج والمتابعة' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Discharge once the patient is back to <strong>activities of daily living (ADLs)</strong>, the <strong>gut is working</strong>, <strong>pain is controlled on oral analgesics</strong>, and there is no complication needing in-hospital care.', ar: 'الخروج حين يعود المريض إلى <strong>أنشطة الحياة اليومية (ADLs)</strong>، و<strong>الأمعاء تعمل</strong>، و<strong>الألم مضبوط على مسكّنات فموية</strong>، ولا مضاعفة تستلزم رعاية داخل المشفى.' },
              { en: 'Plan a <strong>follow-up visit ~30 days postop</strong> to confirm return to normality and audit any complications managed outside the hospital; this can align with a cancer patient\'s oncology follow-up.', ar: 'خطّط لـ<strong>زيارة متابعة ~30 يوماً بعد العملية</strong> لتأكيد العودة للوضع الطبيعي وتدقيق أي مضاعفات دُبِّرت خارج المشفى؛ ويمكن مواءمتها مع متابعة الأورام لمريض السرطان.' },
              { en: 'Because ERAS patients leave quickly, keep an <strong>open quick-consultation line to the ward/team</strong>; having the caring team (not the ED) handle postoperative issues saves resources and reassures the patient. <strong>Modern technology (e.g., smartphone apps) aids postdischarge recovery.</strong>', ar: 'ولأن مرضى ERAS يخرجون بسرعة، أبقِ <strong>خطّ استشارة سريعة مفتوحاً مع الجناح/الفريق</strong>؛ وتولّي الفريق المعالج (لا قسم الإسعاف) للمشاكل بعد العملية يوفّر الموارد ويطمئن المريض. و<strong>التقنية الحديثة (مثل تطبيقات الهواتف) تساعد التعافي بعد الخروج.</strong>' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 9) التطبيق والتدقيق ===================== */
    {
      id: 'implement',
      title: { en: 'Implementation Program & Audit', ar: 'برنامج التطبيق والتدقيق' },
      intro: { en: 'Source: Sabiston 22e, Ch.22 — ERAS Implementation Program (EIP) & Audit.', ar: 'المصدر: Sabiston ط22، فصل 22 — برنامج تطبيق ERAS (EIP) والتدقيق.' },
      blocks: [
        {
          type: 'card', highlight: true, hy: '★★ مكوّنات برنامج التطبيق (EIP)',
          title: { en: 'A formal ERAS Implementation Program (EIP)', ar: 'برنامج تطبيق ERAS الرسمي (EIP)' },
          blocks: [
            { type: 'ordered-list', items: [
              { en: 'An <strong>ERAS protocol</strong> (a local, written care pathway — see the example protocol in the "Outcomes & Protocol" tab).', ar: '<strong>بروتوكول ERAS</strong> (مسار رعاية محلّي مكتوب — انظر البروتوكول النموذجي في تبويب «النتائج والبروتوكول»).' },
              { en: 'An <strong>audit system</strong> reviewing protocol compliance and clinical outcomes (at minimum length of stay and complications).', ar: '<strong>نظام تدقيق</strong> يراجع الالتزام بالبروتوكول والنتائج السريرية (كحدّ أدنى مدة الإقامة والمضاعفات).' },
              { en: 'An <strong>ERAS team</strong> that iterates toward improved compliance and outcomes.', ar: '<strong>فريق ERAS</strong> يكرّر العمل نحو التزام ونتائج أفضل.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ التدقيق (Audit)',
          title: { en: 'Audit', ar: 'التدقيق' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'The only way to keep control over care delivered is to <strong>audit care processes and outcomes</strong> — yet this is uncommon worldwide. Mandatory national quality registries exist mainly in <strong>northern Europe</strong>; the US <strong>NSQIP</strong> (American College of Surgeons) is closest to a national registry but is <strong>not mandatory and covers only selected operations</strong>; most countries have none.', ar: 'الطريق الوحيد للسيطرة على الرعاية المُقدَّمة هو <strong>تدقيق عمليات الرعاية ونتائجها</strong> — لكنه نادر عالمياً. والسجلّات الوطنية الإلزامية للجودة موجودة أساساً في <strong>شمال أوروبا</strong>؛ والأمريكي <strong>NSQIP</strong> (الكلية الأمريكية للجرّاحين) أقرب لسجلّ وطني لكنه <strong>غير إلزامي ويغطّي عمليات منتقاة فقط</strong>؛ ومعظم الدول بلا سجلّات.' },
              { en: 'Ideally the audit covers <strong>all care affecting outcomes</strong>: patient factors (demographics, comorbidities), care actions preadmission/in-hospital/intra- and postoperative, surgical and anesthetic techniques, the ERAS protocol elements, and a <strong>robust outcomes registry with standardized definitions</strong>.', ar: 'مثالياً يغطّي التدقيق <strong>كل رعاية تؤثّر في النتائج</strong>: عوامل المريض (ديموغرافيا، أمراض مرافقة)، إجراءات الرعاية قبل القبول/داخل المشفى/أثناء العملية وبعدها، التقنيات الجراحية والتخديرية، عناصر بروتوكول ERAS، و<strong>سجلّ نتائج متين بتعاريف موحّدة</strong>.' },
              { en: 'Existing tools: <strong>NSQIP (US)</strong>, <strong>GRACE (France)</strong>, and others; the <strong>ERAS® Interactive Audit System</strong> covers these needs and can audit on demand. Linking <strong>processes + outcomes</strong> reveals why complications occur, helps implement ERAS and sustain results. Audit is run by the ERAS team but open to <strong>all stakeholders</strong>, with feedback to everyone involved so each understands their role in the care flow.', ar: 'الأدوات الموجودة: <strong>NSQIP (أمريكا)</strong>، <strong>GRACE (فرنسا)</strong>، وغيرها؛ و<strong>نظام التدقيق التفاعلي ERAS®</strong> يغطّي هذه الحاجات ويُدقّق عند الطلب. وربط <strong>العمليات + النتائج</strong> يكشف سبب حدوث المضاعفات، ويساعد على تطبيق ERAS واستدامة النتائج. ويُدير التدقيقَ فريقُ ERAS لكنه مفتوح لـ<strong>كل أصحاب المصلحة</strong>، مع تغذية راجعة للجميع ليفهم كلٌّ دوره في تدفّق الرعاية.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ فريق ERAS',
          title: { en: 'The ERAS team (minimum membership)', ar: 'فريق ERAS (الحدّ الأدنى للعضوية)' },
          blocks: [
            { type: 'paragraph', html: {
              en: `A critical EIP component: a <strong>multidisciplinary</strong> group that reviews protocol-element compliance and iterates toward better outcomes. Include people <strong>passionate about surgical quality improvement</strong> — not naysayers. At minimum:`,
              ar: `مكوّن جوهري في EIP: مجموعة <strong>متعدّدة الاختصاصات</strong> تراجع الالتزام بعناصر البروتوكول وتكرّر العمل نحو نتائج أفضل. وضمّ أشخاصاً <strong>شغوفين بتحسين الجودة الجراحية</strong> — لا المعترضين سلباً. وكحدّ أدنى:` }
            },
            { type: 'list', style: 'fancy', items: [
              { en: 'Surgeon · Anesthesiologist', ar: 'جرّاح · طبيب تخدير' },
              { en: 'Nursing (preoperative clinic, operating room, and inpatient ward representatives)', ar: 'تمريض (ممثّلون من عيادة ما قبل العملية، غرفة العمليات، والجناح الداخلي)' },
              { en: 'Pharmacy · Dietitian', ar: 'صيدلة · اختصاصي تغذية' },
              { en: 'Physiotherapy · Occupational therapy', ar: 'العلاج الطبيعي (physiotherapy) · العلاج المهني' },
              { en: 'Manager / Administrator', ar: 'مدير / إداري' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 10) أدوار الفريق ===================== */
    {
      id: 'team',
      title: { en: 'Roles & Benefits for ERAS Practitioners', ar: 'أدوار وفوائد ممارسي ERAS' },
      intro: { en: 'Source: Sabiston 22e, Ch.22 — Roles and Benefits for ERAS Practitioners.', ar: 'المصدر: Sabiston ط22، فصل 22 — أدوار وفوائد ممارسي ERAS.' },
      blocks: [
        {
          type: 'card', hy: '★ الجرّاح',
          title: { en: 'Surgeon', ar: 'الجرّاح' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Ultimately responsible for the patient and usually the <strong>medical leader</strong> of a local ERAS team. The surgeon decides to operate, sets many preadmission/preoperative and postoperative items, chooses the technique, and is the <strong>only one who sees the patient from pre- to postoperative phases</strong>.', ar: 'مسؤول نهائياً عن المريض وعادةً <strong>القائد الطبي</strong> لفريق ERAS المحلّي. والجرّاح يقرّر الجراحة، يضبط كثيراً من بنود ما قبل القبول/قبل العملية وبعدها، يختار التقنية، وهو <strong>الوحيد الذي يرى المريض من مرحلة ما قبل العملية إلى ما بعدها</strong>.' },
              { en: 'Benefits: ERAS avoids complications/reoperations/ICU care/readmissions; being on the team exchanges knowledge across domains (anesthesia, nursing, physiotherapy, nutrition), helping the surgeon make better choices and become a better doctor. Understanding the whole care chain clarifies each person\'s role and secures the best overall flow.', ar: 'الفوائد: ERAS يتجنّب المضاعفات/إعادة الجراحة/العناية المركّزة/إعادات القبول؛ والمشاركة في الفريق تتبادل المعرفة عبر المجالات (تخدير، تمريض، علاج طبيعي، تغذية)، فتساعد الجرّاح على خيارات أفضل وأن يصير طبيباً أفضل. وفهم سلسلة الرعاية كاملةً يوضّح دور كلّ فرد ويؤمّن أفضل تدفّق إجمالي.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ طبيب التخدير',
          title: { en: 'Anesthesiologist', ar: 'طبيب التخدير' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'The other key medical specialist; decides the medical-care details of the local ERAS program and oversees vital functions during surgery. Sees the patient before anesthesia and ensures the protocol on <strong>fasting, carbohydrate loading to the right patients, and appropriate/selective sedation</strong>; often initiates <strong>spinals/epidurals/blocks</strong> in open cases; frequently runs the PACU and (in many countries) intensive care; pain management is commonly led by anesthesia pain specialists.', ar: 'الاختصاصي الطبي المفتاحي الآخر؛ يقرّر تفاصيل الرعاية الطبية في برنامج ERAS المحلّي ويُشرف على الوظائف الحيوية أثناء الجراحة. ويرى المريض قبل التخدير ويضمن البروتوكول في <strong>الصيام، تحميل الكربوهيدرات للمرضى المناسبين، والتركين المناسب/الانتقائي</strong>؛ وغالباً يبدأ <strong>السبينال/الإبيدورال/الحصارات</strong> في الحالات المفتوحة؛ وكثيراً يدير PACU و(في دول كثيرة) العناية المركّزة؛ وتدبير الألم يقوده عادةً اختصاصيو ألم من التخدير.' },
              { en: 'Benefit: becomes an <strong>equal medical partner to the surgeon</strong>; neither can set up a functional ERAS program without the other.', ar: 'الفائدة: يصير <strong>شريكاً طبياً مكافئاً للجرّاح</strong>؛ ولا يستطيع أيٌّ منهما إقامة برنامج ERAS فعّال بدون الآخر.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ التمريض',
          title: { en: 'Nurse', ar: 'التمريض' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Many key roles; nurses are often chosen as the <strong>coordinator/driver</strong> of the ERAS team because they work closest to the bedside, deliver many ordered treatments, and motivate/support patients. <strong>Preoperative information</strong> (often given by outpatient-clinic nurses) is a key ERAS element giving the patient a role and explaining expectations.', ar: 'أدوار مفتاحية عديدة؛ وغالباً يُختار الممرض <strong>منسّقاً/قائداً</strong> لفريق ERAS لأنهم الأقرب لسرير المريض، يُنفّذون كثيراً من العلاجات المطلوبة، ويُحفّزون المريض ويدعمونه. و<strong>المعلومات قبل العملية</strong> (يقدّمها غالباً ممرضو العيادة الخارجية) عنصر ERAS مفتاحي يعطي المريض دوراً ويشرح التوقّعات.' },
              { en: 'Different stations: anesthesia/PACU and OR nurses safeguard vital functions during the operation; <strong>ward nurses</strong> activate most early postoperative ERAS items — drinking, eating, and getting out of bed on the day of surgery, then supporting mobilization and gut recovery (teamwork with aides, physiotherapists, nutritionists). Patients and staff often share a <strong>daily task checklist</strong>.', ar: 'محطّات مختلفة: ممرضو التخدير/PACU وغرفة العمليات يحرسون الوظائف الحيوية أثناء العملية؛ و<strong>ممرضو الجناح</strong> يُفعّلون معظم بنود ERAS الباكرة بعد العملية — الشرب والأكل والنهوض من السرير يوم الجراحة، ثم دعم التحريك وتعافي الأمعاء (عمل جماعي مع المساعدين وأخصائيي العلاج الطبيعي (physiotherapy) واختصاصيي التغذية). وغالباً يتشارك المرضى والكوادر <strong>قائمة مهام يومية</strong>.' },
              { en: 'Benefit: better care and faster recovery; and <strong>nursing workload actually goes down with better ERAS compliance</strong>, freeing time to support recovery (mobilization, gut function) instead of changing IV fluids/emptying drains/managing pain & nausea the traditional way.', ar: 'الفائدة: رعاية أفضل وتعافٍ أسرع؛ و<strong>عبء التمريض ينخفض فعلاً مع التزام ERAS الأفضل</strong>، فيتحرّر وقت لدعم التعافي (التحريك، وظيفة الأمعاء) بدل تبديل السوائل الوريدية/تفريغ المفجّرات/تدبير الألم والغثيان بالطريقة التقليدية.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ المهن الصحية المساندة والمدير',
          title: { en: 'Allied health & the manager', ar: 'المهن الصحية المساندة والمدير' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Physiotherapist:</strong> specialist in mobilization — invaluable for frail/disabled patients and for very early mobilization.', ar: '<strong>أخصائي العلاج الطبيعي (physiotherapist):</strong> مختصّ بالتحريك — قيمته عالية للمرضى الهشّين/ذوي الإعاقة وللتحريك الباكر جداً.' },
              { en: '<strong>Nutritionist/dietitian:</strong> ensures early return to normal food and adequate calories/protein; manages allergies, sarcopenia, obesity. <strong>Almost all patients need oral supplements</strong> on top of hospital food because they rarely eat enough; expertise in choosing supplements (flavor, composition) is valuable.', ar: '<strong>اختصاصي التغذية:</strong> يضمن العودة الباكرة للطعام الطبيعي وكفاية السعرات/البروتين؛ ويدبّر الحساسية والساركوبينيا (sarcopenia) والبدانة. و<strong>معظم المرضى يحتاجون مكمّلات فموية</strong> فوق طعام المشفى لأنهم نادراً ما يأكلون كفايتهم؛ والخبرة في اختيار المكمّلات (النكهة، التركيب) ذات قيمة.' },
              { en: '<strong>Manager:</strong> ERAS\'s reduced stay/complications/ICU/readmissions yield <strong>substantial savings and an ROI of ~4–7×</strong>, free up beds (capacity), and improve marketing. Getting started needs an <strong>investment of time — a management decision</strong>; managers must stay engaged so successes spread to other specialties. <strong>Stopping a program likely worsens outcomes</strong>; sustainability depends on continued managerial support.', ar: '<strong>المدير:</strong> ما يحقّقه ERAS من تقليل الإقامة/المضاعفات/العناية المركّزة/إعادات القبول يُنتج <strong>وفورات كبيرة وعائد استثمار ~4–7 أضعاف</strong>، ويحرّر أسرّة (سعة)، ويحسّن التسويق. والبدء يحتاج <strong>استثمار وقت — وهو قرار إداري</strong>؛ وعلى المديرين البقاء منخرطين لتنتقل النجاحات لاختصاصات أخرى. و<strong>إيقاف البرنامج يُرجّح أن يُسيء النتائج</strong>؛ والاستدامة تعتمد على الدعم الإداري المستمر.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 11) النتائج والبروتوكول ===================== */
    {
      id: 'outcomes',
      title: { en: 'Outcomes, Economics & a Sample Protocol', ar: 'النتائج والاقتصاد وبروتوكول نموذجي' },
      intro: { en: 'Source: Sabiston 22e, Ch.22 — ERAS Outcomes (Table 22.2 protocol) & Conclusion.', ar: 'المصدر: Sabiston ط22، فصل 22 — نتائج ERAS (بروتوكول جدول 22.2) والخلاصة.' },
      blocks: [
        {
          type: 'card', highlight: true, hy: '★★ النتائج السريرية',
          title: { en: 'Clinical outcomes', ar: 'النتائج السريرية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Whereas <strong>Fast Track</strong> mainly proved it could <strong>shorten length of stay</strong>, ERAS added further dimensions valued by clinicians, patients, and care organizations (hospitals, hospital systems, government providers): it repeatedly <strong>reduces complications, reoperations, and readmissions</strong> and is associated with <strong>improved long-term survival after cancer surgery</strong>. This is why the founders deliberately set the target as <em>recovery</em> rather than mere speed.', ar: 'في حين أثبت <strong>المسار السريع (Fast Track)</strong> أساساً قدرته على <strong>تقصير مدة الإقامة</strong>، أضاف ERAS أبعاداً أخرى يُقدّرها الأطباء والمرضى ومؤسسات الرعاية (المشافي، الأنظمة الصحية، المزوّدون الحكوميون): فهو يُقلّل تكراراً <strong>المضاعفات وإعادة العمليات وإعادات القبول</strong> ويرتبط بـ<strong>تحسّن البقيا بعيدة المدى بعد جراحة السرطان</strong>. ولهذا جعل المؤسّسون الهدف <em>التعافي</em> لا مجرّد السرعة.' },
              { en: '<strong>Colorectal (strongest evidence):</strong> Varadhan meta-analysis of RCTs → complications cut by <strong>up to 50%</strong>; Gustafsson (~1000 patients) → better compliance gave fewer complications, faster recovery, shorter stay, fewer readmissions; 5-year follow-up → <strong>42% improved survival</strong> with higher compliance (confirmed nationwide and internationally).', ar: '<strong>القولون والمستقيم (أقوى دليل):</strong> تحليل Varadhan للتجارب العشوائية → المضاعفات تنخفض <strong>حتى 50%</strong>؛ وGustafsson (~1000 مريض) → التزام أفضل أعطى مضاعفات أقل وتعافياً أسرع وإقامة أقصر وإعادات قبول أقل؛ ومتابعة 5 سنوات → <strong>تحسّن بقيا 42%</strong> مع التزام أعلى (مؤكَّد وطنياً ودولياً).' },
              { en: '<strong>Other specialties:</strong> liver surgery — ↓morbidity, faster functional recovery, shorter stay; pancreatic cancer — compliance >80% → significant ↓mortality, major complications, and stay; similar ERAS-favoring results in esophageal, gastric, and bariatric surgery. The general-surgery–relevant guidelines: colorectal resection, hepatectomy, gastrectomy, pancreaticoduodenectomy, esophagectomy, and bariatric surgery.', ar: '<strong>اختصاصات أخرى:</strong> جراحة الكبد — ↓مراضة، تعافٍ وظيفي أسرع، إقامة أقصر؛ سرطان البنكرياس — التزام >80% → ↓ملحوظ في الوفيات والمضاعفات الكبرى والإقامة؛ ونتائج مماثلة لصالح ERAS في جراحة المريء والمعدة والبدانة. والإرشادات ذات الصلة بالجراحة العامة: الاستئصال القولوني المستقيمي، استئصال الكبد، استئصال المعدة، استئصال البنكرياس والعفج، استئصال المريء، وجراحة البدانة.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'success', hy: '★ الاقتصاد: جراحة قائمة على القيمة',
          html: {
            en: `ERAS yields major health-system savings and is considered <strong>value-based surgery</strong>. Reported <strong>cost savings range $1000–$8700</strong> (by surgery type, country, and financing). Systemwide analyses from <strong>Alberta, Canada</strong> showed <strong>return-on-investment ratios of 3.8 to 7.3</strong>.`,
            ar: `يحقّق ERAS وفورات كبيرة على النظام الصحي ويُعدّ <strong>جراحة قائمة على القيمة</strong>. والوفورات المُبلَّغة <strong>تتراوح 1000–8700$</strong> (حسب نوع الجراحة والدولة والتمويل). وتحليلات على مستوى النظام من <strong>ألبرتا، كندا</strong> أظهرت <strong>نسب عائد على الاستثمار من 3.8 إلى 7.3</strong>.`
          }
        },
        {
          type: 'card', hy: '★★ بروتوكول ERAS نموذجي (جدول 22.2)',
          title: { en: 'Sample ERAS protocol (adapted from gyn-onc; Table 22.2)', ar: 'بروتوكول ERAS نموذجي (مُكيَّف من أورام النساء؛ جدول 22.2)' },
          blocks: [
            { type: 'subheading', text: { en: 'Preoperative', ar: 'قبل العملية' } },
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Selective</strong> bowel prep; if oral antibiotic prep used: <strong>neomycin 1 g PO + metronidazole 500 mg PO</strong> at 1 PM, 2 PM, and 10 PM the day before.', ar: 'تحضير معوي <strong>انتقائي</strong>؛ وإن استُخدم تحضير صادّ فموي: <strong>نيومايسين 1 غ فموياً + ميترونيدازول 500 مغ فموياً</strong> الساعة 1 و2 و10 ليلاً يوم سابق.' },
              { en: '<strong>Modern fasting:</strong> light snack (dry toast + fruit) up to 6 h before; clear fluids up to 2 h before; a <strong>complex-carbohydrate (e.g., maltodextrin) drink designed for surgery 2 h before</strong>.', ar: '<strong>صيام حديث:</strong> وجبة خفيفة (توست جاف + فاكهة) حتى 6 سا قبل؛ سوائل صافية حتى ساعتين قبل؛ و<strong>مشروب كربوهيدرات معقّد (مثل المالتودكسترين) مُصمَّم للجراحة قبل ساعتين</strong>.' },
              { en: '<strong>Preop meds:</strong> acetaminophen 1000 mg PO once; celecoxib or ibuprofen 400 mg PO once; aprepitant 40 mg PO.', ar: '<strong>أدوية قبل العملية:</strong> أسيتامينوفين 1000 مغ فموياً مرة؛ سيليكوكسيب أو إيبوبروفين 400 مغ فموياً مرة؛ أبريبيتانت 40 مغ فموياً.' },
              { en: '<strong>VTE prophylaxis:</strong> heparin 5000 U SC preop or after induction; sequential compression devices before induction. <strong>Antimicrobial:</strong> bathe/shower with soap the night before, chlorhexidine-alcohol skin prep, <strong>cefazolin 2 g IV before incision</strong> (3 g if weight >120 kg); if bowel resection anticipated, add <strong>metronidazole 500 mg IV</strong>.', ar: '<strong>وقاية من الخثار:</strong> هيبارين 5000 وحدة تحت الجلد قبل العملية أو بعد التحريض؛ أجهزة الضغط الهوائي المتتالي (SCD) قبل التحريض. <strong>وقاية جرثومية:</strong> استحمام بالصابون ليلة سابقة، تحضير جلد بكلورهكسيدين-كحول، <strong>سيفازولين 2 غ وريدياً قبل الشقّ</strong> (3 غ إذا الوزن >120 كغ)؛ وإن تُوقِّع استئصال أمعاء أضِف <strong>ميترونيدازول 500 مغ وريدياً</strong>.' }
            ]},
            { type: 'subheading', text: { en: 'Intraoperative', ar: 'أثناء العملية' } },
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>PONV prophylaxis (end of surgery):</strong> droperidol 0.625–1.25 mg IV, ondansetron 4 mg IV, promethazine 6.25–12.5 mg IV.', ar: '<strong>وقاية من الغثيان/القياء (نهاية الجراحة):</strong> دروبيريدول 0.625–1.25 مغ وريدياً، أوندانسيترون 4 مغ وريدياً، بروميثازين 6.25–12.5 مغ وريدياً.' },
              { en: '<strong>Anesthesia:</strong> short-acting agents (e.g., sevoflurane, desflurane). <strong>Opioid-sparing analgesia options:</strong> bupivacaine 0.25% + epinephrine at incision; liposomal bupivacaine 266 mg (20 mL) diluted to ≥180 mL saline at incision; <strong>TAP block</strong> (bupivacaine 0.25% + epinephrine).', ar: '<strong>التخدير:</strong> عوامل قصيرة المفعول (مثل سيفوفلوران، ديسفلوران). <strong>خيارات تسكين مقتّر للأفيونات:</strong> بوبيفاكائين 0.25% + إبينفرين بموقع الشقّ؛ بوبيفاكائين شحمي 266 مغ (20 مل) مُمدَّد لـ≥180 مل ملحي بالشقّ؛ <strong>حصار TAP</strong> (بوبيفاكائين 0.25% + إبينفرين).' },
              { en: '<strong>Best practices:</strong> avoid peritoneal drains and NG tubes; active warming + warmed fluids; <strong>lactated Ringer (not normal saline)</strong>; aim for <strong>euvolemia</strong> (avoid very restrictive or liberal regimens); goal-directed fluid therapy where available / high-risk.', ar: '<strong>أفضل الممارسات:</strong> تجنّب المفجّرات الصفاقية والأنابيب الأنفية المعدية؛ تدفئة فعّالة + سوائل مُدفّأة؛ <strong>رينغر لاكتات (لا ملحي عادي)</strong>؛ والهدف <strong>سواء الحجم</strong> (تجنّب الأنظمة المُقيِّدة جداً أو السخيّة)؛ وعلاج موجّه بالهدف حيث يتوفّر / للعالي الخطورة.' }
            ]},
            { type: 'subheading', text: { en: 'Postoperative', ar: 'بعد العملية' } },
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Diet:</strong> solid diet started <strong>POD 0</strong>; chewing gum after meals 3×/day from POD 0; oral nutritional supplement from POD 0 until discharge.', ar: '<strong>الحمية:</strong> طعام صلب يبدأ <strong>يوم العملية (POD 0)</strong>؛ مضغ علكة بعد الوجبات 3 مرات/يوم من POD 0؛ مكمّل غذائي فموي من POD 0 حتى الخروج.' },
              { en: '<strong>Analgesia (scheduled, opioid-sparing):</strong> acetaminophen 1000 mg PO q6h (max 4000 mg/24 h all sources, start POD 0); ibuprofen 400–800 mg PO q6h (start POD 1). <strong>If ineffective/contraindicated:</strong> oxycodone 5–10 mg PO q4h prn; tramadol 100 mg PO q4–6h prn; IV opioid (e.g., hydromorphone 0.5 mg IV q30 min prn) only if PO opioids fail within 30 min; <strong>PCA only if ≥2 IV opioid doses needed in 24 h</strong>.', ar: '<strong>التسكين (مجدوَل، مقتّر للأفيونات):</strong> أسيتامينوفين 1000 مغ فموياً كل 6 سا (الحدّ 4000 مغ/24 سا من كل المصادر، يبدأ POD 0)؛ إيبوبروفين 400–800 مغ فموياً كل 6 سا (يبدأ POD 1). <strong>إن لم يكفِ/مضادّ استطباب:</strong> أوكسيكودون 5–10 مغ فموياً كل 4 سا عند الحاجة؛ ترامادول 100 مغ فموياً كل 4–6 سا عند الحاجة؛ أفيون وريدي (مثل هيدرومورفون 0.5 مغ وريدياً كل 30 د عند الحاجة) فقط إن فشل الفموي خلال 30 د؛ <strong>مضخّة PCA فقط إذا لزم ≥جرعتين وريديتين خلال 24 سا</strong>.' },
              { en: '<strong>Nausea (rescue):</strong> ondansetron 4 mg PO q6h prn; prochlorperazine 10 mg IV q6h for breakthrough. <strong>Fluids:</strong> 40 mL/h postop (~8–12 h); bolus 250–500 mL if urine output <20 mL/h; <strong>peripheral-lock IV once oral intake reaches 600 mL</strong>.', ar: '<strong>الغثيان (إنقاذ):</strong> أوندانسيترون 4 مغ فموياً كل 6 سا عند الحاجة؛ بروكلوربيرازين 10 مغ وريدياً كل 6 سا للاختراقي. <strong>السوائل:</strong> 40 مل/سا بعد العملية (~8–12 سا)؛ جرعة 250–500 مل إذا الصبيب البولي <20 مل/سا؛ <strong>تحويل المَدخل الوريدي المحيطي إلى قُفل وريدي (saline lock) حين يبلغ التناول الفموي 600 مل</strong>.' },
              { en: '<strong>Urinary catheter:</strong> remove <strong>on the day of surgery for MIS</strong>, and <strong>no later than POD 1 for laparotomy</strong> (unless contraindicated, e.g., bladder reconstruction).', ar: '<strong>القثطرة البولية:</strong> تُنزَع <strong>يوم الجراحة للجراحة طفيفة التوغّل</strong>، و<strong>في موعد أقصاه POD 1 لفتح البطن</strong> (ما لم يُمنَع، مثل إعادة بناء المثانة).' },
              { en: '<strong>VTE:</strong> LMWH (e.g., dalteparin 5000 U SC daily) from POD 1; <strong>extended prophylaxis 28 days for all cancer laparotomies</strong>; compression devices while in bed. <strong>Mobilization:</strong> ambulate 3×/day, meals in a chair, out of bed 8 h/day. <strong>Bowel routine (choose ≥1):</strong> PEG-3350 17 g PO daily, senna 1–2 tabs qhs, magnesium hydroxide 25 mL qhs, lactulose 15–30 mL TID, or psyllium 1–2 packets daily.', ar: '<strong>الخثار:</strong> هيبارين منخفض الوزن (مثل دالتيبارين 5000 وحدة تحت الجلد يومياً) من POD 1؛ <strong>وقاية ممتدّة 28 يوماً لكل فتوحات البطن السرطانية</strong>؛ أجهزة الضغط الهوائي المتتالي (SCD) أثناء الاستلقاء. <strong>التحريك:</strong> مشي 3 مرات/يوم، وجبات على كرسي، خارج السرير 8 سا/يوم. <strong>روتين الأمعاء (اختر ≥واحد):</strong> PEG-3350 17 غ فموياً يومياً، سنّا 1–2 قرص عند النوم، هيدروكسيد مغنيزيوم 25 مل عند النوم، لاكتولوز 15–30 مل 3 مرات/يوم، أو سيلليوم 1–2 كيس يومياً.' }
            ]}
          ]
        },
        {
          type: 'info-box', hy: '★ الخلاصة',
          html: {
            en: `<strong>Conclusion:</strong> ERAS has revolutionized outcomes across nearly every surgical domain worldwide, confirming its hypothesis that <strong>evidence-based perioperative care leads to better care</strong>. Success requires combining <strong>all</strong> elements appropriately and building a team around the pathway. Change in medicine is slow — registries still show overly long stays where ERAS is not used — yet adoption grows daily and ERAS itself keeps evolving with new evidence. Keeping it improving depends on young surgeons continuing to <strong>challenge current practice</strong>, as its founders did.`,
            ar: `<strong>الخلاصة:</strong> ثوّر ERAS النتائج في كل ميادين الجراحة تقريباً عالمياً، مؤكّداً فرضيّته أنّ <strong>الرعاية حول الجراحية القائمة على الدليل تقود لرعاية أفضل</strong>. والنجاح يتطلّب الجمع بين <strong>كل</strong> العناصر بشكل مناسب وبناء فريق حول المسار. والتغيير في الطب بطيء — والسجلّات ما زالت تُظهِر إقامات أطول من اللازم حيث لا يُستخدَم ERAS — لكن التبنّي يتنامى يومياً وERAS نفسه يتطوّر مع الدليل الجديد. والإبقاء عليه متحسّناً يعتمد على استمرار الجرّاحين الشباب في <strong>تحدّي الممارسة الراهنة</strong>، كما فعل مؤسّسوه.`
          }
        },
        {
          type: 'info-box', variant: 'warning', hy: '★ دعوة المؤلّفين الختامية (بتفصيل أوفى)',
          html: {
            en: `The chapter\'s closing exhortation deserves to be read in full, because its force lies in a paradox: many of the <strong>core ERAS improvements were established 20 years or more ago</strong>, are firmly evidence-based, and demonstrably help patients — <strong>yet they remain under-implemented</strong> in much of the world. The authors stress that <strong>habits change slowly in medicine, and in surgery as well</strong>, which is precisely why proven elements still fail to reach every bedside. Their direct appeal is aimed at the <strong>young surgeon</strong>: to dare to <strong>challenge current practice</strong> in the same spirit as the people who started ERAS — and the many followers who came after them — so that what the evidence already supports finally becomes what is actually done.`,
            ar: `تستحقّ الدعوة الختامية للفصل أن تُقرأ كاملةً، لأنّ قوّتها في مفارقة: فكثير من <strong>تحسينات ERAS الجوهرية تأسّست قبل 20 عاماً أو أكثر</strong>، وهي راسخة الاستناد إلى الدليل وتنفع المرضى بوضوح — <strong>ومع ذلك تبقى ناقصة التطبيق</strong> في كثير من أنحاء العالم. ويشدّد المؤلّفون على أنّ <strong>العادات تتغيّر ببطء في الطب، وفي الجراحة كذلك</strong>، وهذا بالضبط سبب بقاء عناصرَ مُثبَتة عاجزةً عن بلوغ كل سرير مريض. ونداؤهم المباشر موجَّه إلى <strong>الجرّاح الشاب</strong>: أن يجرؤ على <strong>تحدّي الممارسة الراهنة</strong> بالروح نفسها التي تحلّى بها مَن بدأوا ERAS — والكثير من التابعين بعدهم — حتى يصير ما يدعمه الدليل فعلاً هو ما يُطبَّق فعلاً.`
          }
        }
      ]
    }
  ],

  quizMeta: { title: 'بنك أسئلة — التعافي المعزّز ERAS (كامل)', intro: 'أسئلة شاملة على كامل فصل ERAS. اختر الإجابة ليظهر التفسير.' },
  quiz: [
    {
      type: 'اختيار من متعدد', category: 'التاريخ',
      q: 'مَن قدّم أولاً فكرة تجميع عناصر الرعاية في «حزمة/بروتوكول» (Fast Track)، وفي أي اختصاص؟',
      options: [
        'Henrik Kehlet — جراحة القولون التنظيرية',
        'Engelman وزملاؤه — جراحة القلب',
        'Ken Fearon وOlle Ljungqvist — جراحة القولون المفتوحة',
        'جمعية ERAS — جراحة الأورام النسائية'
      ],
      correct: 1,
      exp: 'Engelman وزملاؤه قدّموا أولاً «المسار السريع (Fast Track)» في جراحة القلب (حزمة سوائل + ضبط ألم). ثم وسّع Kehlet المفهوم، وأسّس Fearon وLjungqvist مجموعة ERAS عام 2001، فجمعية ERAS® عام 2010.'
    },
    {
      type: 'اختيار من متعدد', category: 'الآلية',
      q: 'الحدث الاستقلابي المركزي الذي يُلخّص استجابة الكرب الجراحي ويسعى ERAS لتقليله هو:',
      options: [
        'القلاء التنفّسي',
        'مقاومة الإنسولين (حالة شبه سكّرية)',
        'فرط بوتاسيوم الدم',
        'نقص صوديوم الدم'
      ],
      correct: 1,
      exp: 'مقاومة الإنسولين حالة شبه سكّرية تتطوّر بدرجةٍ ما لدى كل مريض بعد جراحة كبيرة. وارتفاع الغلوكوز بعدها يرتبط بالإنتانات والمضاعفات. وERAS يقلّلها بالتخدير فوق الجافية + تحميل الكربوهيدرات + التغذية الباكرة.'
    },
    {
      type: 'اختيار من متعدد', category: 'قبل العملية',
      q: 'أي ممارسة تتوافق مع بروتوكول ERAS قبل العملية بخصوص الصيام؟',
      options: [
        'صيام تامّ من منتصف الليل لتجنّب الاستنشاق',
        'سوائل صافية حتى ساعتين وطعام صلب حتى 6 ساعات قبل العملية مع مشروب كربوهيدرات مُصمَّم للجراحة',
        'منع كل السوائل والكربوهيدرات لمدة 24 ساعة',
        'مشروب رياضي قبل العملية مباشرة بدل مشروب الكربوهيدرات المُصمَّم'
      ],
      correct: 1,
      exp: 'الصيام من منتصف الليل بلا سند علمي. الآمن: سوائل صافية حتى ساعتين وأكل حتى 6 ساعات، مع مشروب كربوهيدرات مُصمَّم خصيصاً يُثير استجابة إنسولينية (المشروبات الرياضية لا تصلح) لتقليل مقاومة الإنسولين.'
    },
    {
      type: 'اختيار من متعدد', category: 'قبل العملية',
      q: 'بخصوص التحضير المعوي والصادّات والوقاية قبل العملية ضمن ERAS، أي العبارات صحيحة؟',
      options: [
        'تحضير معوي ميكانيكي روتيني للجميع دائماً',
        'تحضير معوي انتقائي؛ وإن استُخدم فموياً يُضاف صادّ فموي للوريدي، مع صادّات وريدية خلال ساعة من الشقّ ووقاية من الخثار قبل التحريض',
        'لا حاجة لأي صادّات وريدية',
        'الوقاية من الخثار تُعطى فقط بعد العملية'
      ],
      correct: 1,
      exp: 'ERAS يوصي بتحضير معوي انتقائي (لا روتيني)؛ وإن استُخدم تحضير صادّ فموي يُضاف للوريدي. والصادّات الوريدية تُعطى خلال ساعة من شقّ الجلد، والوقاية من الخثار عادةً قبل تحريض التخدير.'
    },
    {
      type: 'اختيار من متعدد', category: 'قبل العملية',
      q: 'وضع إبيدورال صدري (يغطّي الجلدة T10) قبل الجراحة المفتوحة الكبيرة يحقّق كل ما يلي عدا:',
      options: [
        'تقليل تحرّر الأدرينالين والكورتيزول وخفض مقاومة الإنسولين',
        'تسكين ممتاز مع تقتير الأفيونات ودعم عودة وظيفة الأمعاء',
        'ضمان عدم حدوث هبوط ضغط أبداً ومعدّل فشل صفري',
        'إمكان الاستمرار به بعد العملية عبر قثطار'
      ],
      correct: 2,
      exp: 'الإبيدورال يقلّل هرمونات الكرب ومقاومة الإنسولين، ويعطي تسكيناً ممتازاً مقتّراً للأفيونات ويدعم عودة الأمعاء. لكنه قد يُسبّب/يُفاقم هبوط الضغط وله معدّل فشل يصل 30% — فالعبارة «صفري الفشل» خاطئة.'
    },
    {
      type: 'اختيار من متعدد', category: 'أثناء العملية',
      q: 'سياسة السوائل المُثلى أثناء العملية ضمن ERAS هي:',
      options: [
        'إفراط بالسوائل (ملحي 0.9%) لضمان ضغط مرتفع',
        'توازن ماء كلّي قرب الصفر (زيادة وزن <2 كغ) بمحاليل بلّورانية متوازنة، وأدوية مؤثّرة وعائياً لهبوط الضغط، وعلاج موجّه بالهدف للعالي الخطورة',
        'تقييد شديد جداً للسوائل دائماً بلا استثناء',
        'تفضيل جرعات الغرويات على البلّورانيات دائماً'
      ],
      correct: 1,
      exp: 'ERAS يهدف لتوازن قرب الصفر (وزن <2 كغ): محاليل بلّورانية متوازنة + أدوية مؤثّرة وعائياً لهبوط الضغط، وعلاج موجّه بالهدف (جرعات حتى 250 مل لتحسين حجم الضربة) للعالي الخطورة. والغرويات لا تتفوّق على البلّورانيات المتوازنة. وكلا الإفراط والتقصير ضارّ.'
    },
    {
      type: 'اختيار من متعدد', category: 'أثناء العملية',
      q: 'بخصوص تدبير الحصار العصبي العضلي في ERAS، أي العبارات صحيحة؟',
      options: [
        'النيوستيغمين هو الخيار الأمثل لكفاءته العالية وقلّة آثاره الكولينية',
        'الروكورونيوم خيار مفضّل، ويُعكَس بالسوغاماديكس عكساً كاملاً بألم ومراضة أقل، مع مراقبة كمّية للحصار',
        'الحصار العميق يمنع استخدام استرواح الصفاق منخفض الضغط',
        'الحصار المتبقّي لا يُسبّب أي مضاعفات رئوية'
      ],
      correct: 1,
      exp: 'الروكورونيوم مفضّل لسلامته وإمكان عكسه السريع بالسوغاماديكس (عكس كامل، ألم/مراضة أقل). والحصار العميق يتيح استرواح صفاق منخفض الضغط (8–12 ملم زئبق) بفوائده. والحصار المتبقّي يُسبّب مضاعفات رئوية → تلزم مراقبة كمّية. والنيوستيغمين أقل كفاءة وبآثار كولينية أكثر.'
    },
    {
      type: 'اختيار من متعدد', category: 'أثناء العملية',
      q: 'بخصوص الحفاظ على الحرارة الطبيعية أثناء العملية:',
      options: [
        'يُعرّف انخفاض الحرارة بأنه حرارة مركزية >38°م',
        'يُعرّف بأنه حرارة مركزية <36°م، ولا يُحرّض التخدير إذا كانت <36°م، والأهمّ في الوقاية أغطية الهواء المدفوع',
        'انخفاض الحرارة يقلّل النزف والحاجة لنقل الدم',
        'أفضل قياس للحرارة المركزية هو القياس الإبطي'
      ],
      correct: 1,
      exp: 'انخفاض الحرارة = مركزية <36°م. لا يُبدأ التحريض إذا كانت <36°م. والأهمّ بالوقاية أغطية الهواء المدفوع (مع حرارة محيطة ≥21°م وتدفئة السوائل). والقياس الأمثل بلعومي أنفي (10–20 سم). وانخفاض الحرارة يزيد النزف ونقل الدم لا يقلّلهما.'
    },
    {
      type: 'صح/خطأ', category: 'أثناء العملية',
      q: 'أثبتت مراجعة Cochrane أن الاستخدام الروتيني للأنبوب الأنفي المعدي بعد جراحة البطن الكبيرة يُسرّع عودة وظيفة الأمعاء.',
      options: ['صح', 'خطأ'],
      correct: 1,
      exp: 'خطأ. أثبتت مراجعة Cochrane العكس: عدم استخدام الأنبوب الأنفي المعدي أعطى عودة أبكر لوظيفة الأمعاء ومضاعفات رئوية أقل وإقامة أقصر. لذا يُستخدم انتقائياً فقط. وكذلك تُتجنّب المفجّرات الروتينية في جراحة القولون والمستقيم والحوض.'
    },
    {
      type: 'صح/خطأ', category: 'بعد العملية',
      q: 'في ERAS يجب الانتظار حتى خروج الغازات قبل بدء التغذية الفموية الصلبة.',
      options: ['صح', 'خطأ'],
      correct: 1,
      exp: 'خطأ. حجب الطعام الصلب حتى خروج الغازات غير قائم على الدليل ويُقلّل الرضا. وإعطاء طعام صلب بعد 4 ساعات من جراحة الأمعاء آمن، وتأخير الحمية الطبيعية يرتبط بإنتانات أكثر وتعافٍ مُطوَّل.'
    },
    {
      type: 'اختيار من متعدد', category: 'بعد العملية',
      q: 'الركيزة المحورية لتدبير الألم بعد العملية في ERAS هي:',
      options: [
        'الاعتماد على الأفيونات وحدها بجرعات عالية',
        'تسكين متعدّد الوسائط مقتّر للأفيونات (صنفان أو أكثر بآليات مختلفة، مثل NSAID + باراسيتامول)',
        'تجنّب كل المسكّنات للسماح بالشعور بالألم',
        'الراحة في السرير بدل المسكّنات'
      ],
      correct: 1,
      exp: 'الركيزة هي التسكين متعدّد الوسائط المقتّر للأفيونات: صنفان تسكينيان أو أكثر بآليات مختلفة (NSAID + باراسيتامول) لتآزرٍ يقلّل استهلاك الأفيونات. والإفراط بوصف الأفيونات أسهم في الأزمة الأفيونية بأمريكا الشمالية، و50% لا يصرفون وصفاتهم.'
    },
    {
      type: 'اختيار من متعدد', category: 'بعد العملية',
      q: 'حسب البروتوكول النموذجي (جدول 22.2)، متى تُنزَع القثطرة البولية؟',
      options: [
        'تبقى دائماً 5 أيام على الأقل',
        'يوم الجراحة في الجراحة طفيفة التوغّل، وفي موعد أقصاه اليوم الأول بعد فتح البطن (ما لم يُمنَع)',
        'لا تُنزَع إلا بعد خروج المريض',
        'تُنزَع فقط بعد توقّف كل المسكّنات'
      ],
      correct: 1,
      exp: 'في البروتوكول النموذجي: تُنزَع القثطرة يوم الجراحة للجراحة طفيفة التوغّل (MIS)، وفي موعد أقصاه POD 1 لفتح البطن، ما لم يوجد مضادّ استطباب مثل إعادة بناء المثانة. والتحريك المبكر يبدأ خلال ساعات.'
    },
    {
      type: 'اختيار من متعدد', category: 'التطبيق',
      q: 'يتكوّن برنامج تطبيق ERAS الرسمي (EIP) من ثلاثة عناصر هي:',
      options: [
        'طبيب واحد + سرير + دواء',
        'بروتوكول ERAS + نظام تدقيق (التزام ونتائج) + فريق ERAS متعدّد الاختصاصات',
        'سجلّ مالي + تسويق + إعلان',
        'تخدير عام + جراحة مفتوحة + مفجّرات'
      ],
      correct: 1,
      exp: 'EIP = (1) بروتوكول ERAS، (2) نظام تدقيق يراجع الالتزام والنتائج (كحدّ أدنى الإقامة والمضاعفات)، (3) فريق ERAS متعدّد الاختصاصات يكرّر العمل نحو تحسّن. والتدقيق المستمر للعمليات والنتائج معاً هو حجر الزاوية.'
    },
    {
      type: 'اختيار من متعدد', category: 'النتائج',
      q: 'في علاقة الجرعة-الاستجابة لـ ERAS (دراسة Wijk وزملائه)، كل زيادة بمقدار وحدة واحدة في درجة الالتزام ارتبطت بـ:',
      options: [
        'زيادة أيام المشفى 8–12%',
        'انخفاض أيام المشفى 8–12%',
        'لا تأثير على مدة الإقامة',
        'مضاعفة مدة الإقامة'
      ],
      correct: 1,
      exp: 'أظهر Wijk وزملاؤه (>2000 مريض، 10 مراكز) أن كل زيادة بوحدة في درجة إرشاد ERAS ارتبطت بانخفاض 8–12% في أيام المشفى. وفي القولون والمستقيم: المضاعفات تنخفض حتى 50%، وتحسّن بقيا 42% مع التزام أعلى.'
    },
    {
      type: 'اختيار من متعدد', category: 'النتائج',
      q: 'يُوصَف ERAS بأنه «جراحة قائمة على القيمة (value-based)». ما الأرقام الاقتصادية الصحيحة؟',
      options: [
        'لا وفورات تُذكَر وعائد استثمار سلبي',
        'وفورات 1000–8700$ حسب نوع الجراحة والدولة، وعائد استثمار 3.8–7.3 (ألبرتا، كندا)',
        'وفورات ثابتة 50,000$ لكل مريض دائماً',
        'يزيد التكلفة دائماً دون أي فائدة'
      ],
      correct: 1,
      exp: 'ERAS يحقّق وفورات تتراوح 1000–8700$ (بحسب نوع الجراحة والدولة والتمويل)، وتحليلات ألبرتا (كندا) أظهرت نسب عائد على الاستثمار 3.8–7.3. لذا يُعدّ جراحة قائمة على القيمة، إضافةً لتقليل المضاعفات وإعادات القبول وتحسين البقيا.'
    },
    {
      type: 'اختيار من متعدد', category: 'الإرشادات',
      q: 'بأي نظام تُقيَّم جودة الدليل وقوّة التوصيات في إرشادات جمعية ERAS®؟',
      options: [
        'نظام TNM',
        'نظام GRADE (توصية قوية/ضعيفة؛ جودة دليل عالية/متوسّطة/منخفضة/منخفضة جداً)',
        'مقياس Glasgow',
        'مشعر Baux'
      ],
      correct: 1,
      exp: 'تُقيَّم إرشادات ERAS بنظام GRADE: التوصية إمّا قوية (الآثار المرغوبة تفوق غير المرغوبة بوضوح) أو ضعيفة (تفوقها على الأرجح بثقة أقل)؛ وجودة الدليل عالية/متوسّطة/منخفضة/منخفضة جداً. وأول إرشاد كان للاستئصال القولوني (2005)، والآن >20 اختصاصاً.'
    },
    {
      type: 'صح/خطأ', category: 'أدوار الفريق',
      q: 'تشير التقارير إلى أن عبء عمل التمريض يزداد مع تحسّن الالتزام ببروتوكولات ERAS.',
      options: ['صح', 'خطأ'],
      correct: 1,
      exp: 'خطأ. عبء التمريض ينخفض مع التزام ERAS الأفضل، فيتحرّر وقت أكبر لدعم التعافي (التحريك، عودة وظيفة الأمعاء) بدل تبديل السوائل الوريدية وتفريغ المفجّرات وتدبير الألم/الغثيان بالطريقة التقليدية. وغالباً يُختار ممرض منسّقاً لفريق ERAS.'
    },
    {
      type: 'اختيار من متعدد', category: 'إعادة التأهيل القبلي',
      q: 'الفرق الجوهري بين «إعادة التأهيل القبلي (Prehabilitation)» و«ERAS» هو:',
      options: [
        'كلاهما يزيد الكرب الجراحي',
        'Prehabilitation يزيد قدرة المريض على تحمّل الكرب (تغذية بأحماض متشعّبة + تمرين + تهيئة نفسية 4–6 أسابيع)، بينما ERAS يقلّل الكرب المفروض بالجراحة',
        'Prehabilitation يُطبَّق بعد العملية فقط',
        'ERAS لا علاقة له بالكرب الجراحي'
      ],
      correct: 1,
      exp: 'Prehabilitation يرفع «مرونة» المريض لتحمّل الكرب (الصيغة الكلاسيكية: تغذية بأحماض أمينية متشعّبة + تمرين + تهيئة نفسية لـ4–6 أسابيع قبل العملية)، وERAS يقلّل الكرب المفروض. وكلاهما يعالج الكرب الجراحي ومتكاملان. والمنطق نفسه.'
    },
    {
      type: 'اختيار من متعدد', category: 'الآلية',
      q: 'في استجابة الكرب الجراحي (شكل 22.4–22.5)، أي مجموعة تمثّل الهرمونات المعاكسة للتنظيم (التقويضية) التي تُعاكس الإنسولين؟',
      options: [
        'الإنسولين، الأميلين، الببتيد C',
        'الكاتيكولامينات، الكورتيزول (عبر CRF→ACTH)، الغلوكاغون، وهرمون النمو (GH)',
        'الألدوستيرون، الرينين، الأنجيوتنسين فقط',
        'الأوكسيتوسين، البرولاكتين، الميلاتونين'
      ],
      correct: 1,
      exp: 'الهرمونات المعاكسة للتنظيم هي الكاتيكولامينات والكورتيزول (يُفرَز عبر محور الوطاء CRF ← نخامى ACTH ← كظر) والغلوكاغون وهرمون النمو، تدعمها سيتوكينات IL-1/IL-6/TNFα وعوامل مثل IGF وT3. وكلها تُعاكس الإنسولين فتُحدِث فرط سكر الدم ومقاومة الإنسولين.'
    },
    {
      type: 'اختيار من متعدد', category: 'الآلية',
      q: 'أيّ مسار استقلابي يُفسّر استمرار فرط سكر الدم رغم عدم الأكل بعد جراحة كبيرة؟',
      options: [
        'فرط إفراز الإنسولين من البنكرياس',
        'تحلّل الغليكوجين ثم استحداث السكر من اللاكتات/البيروفات والغليسرول والأحماض الأمينية، مع مقاومة إنسولين تمنع التقاط الغلوكوز',
        'توقّف تامّ لاستحداث السكر في الكبد',
        'زيادة تحلّل السكر المحيطي وحده دون أي مصدر كبدي'
      ],
      correct: 1,
      exp: 'الكبد يُطلق الغلوكوز بتحلّل الغليكوجين ثم استحداث السكر، وركائزه: اللاكتات/البيروفات (من تحلّل السكر المحيطي)، والغليسرول (من التحلّل الشحمي)، والأحماض الأمينية (من تحلّل بروتين العضل). وبالتوازي تمنع مقاومة الإنسولين العضلَ من التقاط الغلوكوز → فرط سكر صافٍ.'
    },
    {
      type: 'اختيار من متعدد', category: 'التاريخ',
      q: 'أيّ بند كان جزءاً من بروتوكول التوافق الأصلي 2005 (شكل 22.1) ويجعل الحزمة «ذاتية التصحيح»؟',
      options: [
        'الصيام من منتصف الليل',
        'التدقيق المستمر للالتزام والنتائج (Audit of compliance/outcomes)',
        'الاستخدام الروتيني للأنابيب الأنفية المعدية',
        'تحميل السوائل بالملحي 0.9% بإفراط'
      ],
      correct: 1,
      exp: 'بروتوكول 2005 الأصلي ضمّ بنوداً مثل إرشاد ما قبل القبول، لا تحضير معوي، تحميل كربوهيدرات بلا صيام، إبيدورال صدري متوسّط، شقوق قصيرة بلا مفجّرات، لا أنابيب أنفية معدية، نزع باكر للقثاطر، تنشيط حركية الأمعاء، ومسكّنات لا أفيونية — وعبر كل المراحل: التدقيق المستمر للالتزام والنتائج، وهو ما يجعل الحزمة ذاتية التصحيح.'
    },
    {
      type: 'اختيار من متعدد', category: 'التطبيق',
      q: 'بخصوص تدقيق (Audit) الرعاية والنتائج عالمياً وأدواته، أيّ العبارات صحيحة؟',
      options: [
        'يوجد سجلّ وطني إلزامي شامل لكل العمليات في معظم دول العالم',
        'السجلّات الوطنية الإلزامية موجودة أساساً في شمال أوروبا؛ وNSQIP الأمريكي أقرب سجلّ وطني لكنه غير إلزامي ويغطّي عمليات منتقاة؛ ومن الأدوات: NSQIP وGRACE (فرنسا) ونظام ERAS التفاعلي للتدقيق',
        'NSQIP إلزامي ويغطّي جميع العمليات في الولايات المتحدة',
        'لا توجد أي أدوات لتدقيق الالتزام والنتائج في ERAS'
      ],
      correct: 1,
      exp: 'التدقيق المنهجي للعمليات والنتائج نادر عالمياً: السجلّات الإلزامية أساساً في شمال أوروبا، وNSQIP (الكلية الأمريكية للجرّاحين) أقرب سجلّ وطني لكنه غير إلزامي ويغطّي عمليات منتقاة فقط، ومعظم الدول بلا سجلّات. ومن أدوات التدقيق: NSQIP (أمريكا)، GRACE (فرنسا)، ونظام ERAS® التفاعلي للتدقيق الذي يربط العمليات بالنتائج ويكشف سبب المضاعفات.'
    },
    {
      type: 'صح/خطأ', category: 'أثناء العملية',
      q: 'الحصار العصبي العضلي العميق يتيح استرواح صفاق منخفض الضغط (8–12 ملم زئبق) الذي يخفض الحِمل اللاحق القلبي وضغوط التنفّس ويحسّن الجريان الكلوي ويقلّل IL-6.',
      options: ['صح', 'خطأ'],
      correct: 0,
      exp: 'صح. الجراحة التنظيرية/الروبوتية قد تتطلّب حصاراً عميقاً يسمح باسترواح صفاق منخفض الضغط (8–12 ملم زئبق)، وفوائده الفيزيولوجية: ↓الحِمل اللاحق القلبي، ضغوط تهوية أقل، تحسّن الجريان الكلوي، و↓تحرّر عوامل مناعية يحرّضها الكرب مثل IL-6.'
    }
  ]
};
