/* ============================================================
   نقل إجراءات غرفة العمليات إلى العناية المشددة (ICU)
   Moving Operating Room Procedures to the Intensive Care Unit
   المصدر: Sabiston Textbook of Surgery, 22nd ed., Chapter 47
   المؤلفون: Bradley M. Dennis, Rachel D. Appelbaum & Jose J. Diaz
   ------------------------------------------------------------
   تغطية كاملة لكل أقسام الفصل وكل حقيقة فيه — بلا حذف ولا اختصار —
   بصياغة منظّمة (نوطة/جداول) من إنشائي، لا نسخ حرفي. ثنائية اللغة.
   ============================================================ */
window.LECTURE_DATA = {
  meta: {
    pageTitle: 'إجراءات العمليات في ICU (Sabiston فصل 47) — البورد الجراحي',
    brand: 'M Y · E X A M S',
    title: 'نقل إجراءات غرفة العمليات إلى العناية المشددة',
    subtitle: 'OR Procedures at the ICU Bedside · Sabiston فصل 47 · Dennis, Appelbaum & Diaz',
    metaItems: [
      { icon: '🛏️', text: 'فصل 47 — كامل' },
      { icon: '📊', text: 'كل الأقسام والجداول' },
      { icon: '🌐', text: 'إنكليزي ↔ عربي' }
    ],
    footer: {
      brand: 'M Y · E X A M S',
      line1: 'منصة تحضير البورد الجراحي',
      line2: 'المصدر: Sabiston Textbook of Surgery, 22nd ed., Ch.47 — تغطية كاملة مُعاد صياغتها للأغراض التعليمية'
    }
  },

  tabs: [
    { id: 'intro',       icon: '📌', label: { en: 'Introduction', ar: 'مقدمة وأمثلة' } },
    { id: 'rationale',   icon: '💡', label: { en: 'Rationale & Transport', ar: 'المبرّر والنقل' } },
    { id: 'or-bedside',  icon: '🔁', label: { en: 'OR → Bedside Resources', ar: 'موارد العمليات للسرير' } },
    { id: 'safety',      icon: '✅', label: { en: 'Safety Practices', ar: 'ممارسات الأمان' } },
    { id: 'selection',   icon: '⚖️', label: { en: 'Patient Selection', ar: 'انتقاء المرضى' } },
    { id: 'laparotomy',  icon: '🩸', label: { en: 'Laparotomy & Open Abdomen', ar: 'فتح البطن والبطن المفتوح' } },
    { id: 'acs',         icon: '🚨', label: { en: 'ACS & Bladder Pressure', ar: 'الحجيرة البطنية والضغط' } },
    { id: 'trach',       icon: '🌬️', label: { en: 'Tracheostomy', ar: 'فغر الرغامى' } },
    { id: 'peg',         icon: '🍽️', label: { en: 'PEG / PEGJ Feeding', ar: 'تغذية PEG/PEGJ' } },
    { id: 'bronch',      icon: '🫁', label: { en: 'Bronchoscopy', ar: 'تنظير القصبات' } },
    { id: 'adjuncts',    icon: '🧰', label: { en: 'Adjunct Bedside Procedures', ar: 'إجراءات سريرية مساعدة' } },
    { id: 'quiz',        icon: '📝', label: { en: 'Question Bank', ar: 'بنك الأسئلة' } }
  ],

  keypoints: {
    center: { en: 'OR Procedures in the ICU (full)', ar: 'إجراءات العمليات في ICU (كامل)' },
    branches: [
      { icon: '💡', title: { en: 'Rationale', ar: 'المبرّر' }, items: [
        { en: 'Bedside ops cut transport risk, ease scheduling, decompress busy ORs, lower cost; can be lifesaving in the untransportable patient', ar: 'إجراءات السرير تخفض خطر النقل وتسهّل الجدولة وتُحرّر غرف العمليات وتقلّل الكلفة؛ وقد تكون منقذة للحياة في غير القابل للنقل' },
        { en: 'Complication rates equal the OR ONLY with proper case selection + safety practices', ar: 'معدّلات الاختلاطات تساوي غرفة العمليات فقط مع انتقاء سليم للحالات + ممارسات أمان' }
      ]},
      { icon: '🛠️', title: { en: 'Which procedures', ar: 'أي إجراءات' }, items: [
        { en: 'Bedside laparotomy, tracheostomy, PEG/PEGJ, bronchoscopy, IVC filter, ECMO start, debridement, external fixation, fasciotomy, amputation', ar: 'فتح بطن، فغر رغامى، PEG/PEGJ، تنظير قصبات، مرشّح أجوف، بدء ECMO، تنضير، تثبيت خارجي، بضع لفافة، بتر' }
      ]},
      { icon: '✅', title: { en: 'Safety system', ar: 'منظومة الأمان' }, items: [
        { en: 'WHO Safe Surgery 10 objectives; dedicated procedure-support nurse; protocols/checklists; pre-procedure time-out; full monitoring', ar: 'أهداف WHO العشرة للجراحة الآمنة؛ ممرض دعم إجرائي مخصّص؛ بروتوكولات/قوائم تحقّق؛ وقفة تأكّد قبلية؛ مراقبة كاملة' }
      ]},
      { icon: '🌬️', title: { en: 'Tracheostomy', ar: 'فغر الرغامى' }, items: [
        { en: 'Most common surgery in the prolonged-vent patient; PDT (Ciaglia 1985) ↓infection/bleeding; peri-op mortality <0.2%', ar: 'أشيع جراحة في مريض التهوية المطوّلة؛ PDT (Ciaglia 1985) يقلّل العدوى/النزف؛ وفيات حول الإجراء <0.2%' },
        { en: 'Bronchoscopic or semiopen guidance to avoid airway loss; consider trach when extubation-failure death risk <1/1000', ar: 'توجيه تنظيري أو نصف مفتوح لتجنّب فقد الطريق؛ فكّر بالفغر حين يكون خطر الوفاة من فشل النزع <1/1000' }
      ]},
      { icon: '🩸', title: { en: 'Open abdomen', ar: 'البطن المفتوح' }, items: [
        { en: 'ACS = sustained IAP grade III (21–25)/IV (>25 mmHg) + new organ dysfunction → decompressive laparotomy', ar: 'متلازمة الحجيرة = ضغط مستمر درجة III (21–25)/IV (>25) + خلل عضوي جديد → فتح بطن مُخفِّف' },
        { en: 'Bladder pressure = gold standard (25 mL saline; >25 suspicious); EAST 2022 favors fascial traction; emergent bedside lap mortality >50%', ar: 'ضغط المثانة = المعيار الذهبي (25 مل محلول؛ >25 مريب)؛ EAST 2022 تفضّل شدّ اللفافة؛ وفيات فتح البطن الإسعافي >50%' }
      ]},
      { icon: '🍽️', title: { en: 'Feeding & airway access', ar: 'منافذ التغذية والطريق الهوائي' }, items: [
        { en: 'PEG (Gauderer 1980, "pull"); buried-bumper / early dislodgement (<10–14 d) = surgical emergency', ar: 'PEG (Gauderer 1980، تقنية «السحب»)؛ متلازمة الدِّعامة المدفونة (buried bumper) / النزع المبكر (<10–14 يوم) = طارئ جراحي' },
        { en: 'Bronchoscopy: diagnostic (quantitative cultures) & therapeutic; SFB avoids cross-infection (RFB 2.8% risk)', ar: 'تنظير القصبات: تشخيصي (زرع كمّي) وعلاجي؛ المنظار وحيد الاستعمال يتجنّب العدوى المتصالبة (خطر المنظار المعاد 2.8%)' }
      ]}
    ]
  },

  sections: [
    /* ===================== 1) المقدمة والأمثلة ===================== */
    {
      id: 'intro',
      title: { en: 'Introduction — Bedside Surgery in the ICU', ar: 'المقدمة — جراحة السرير في العناية المشددة' },
      intro: { en: 'Source: Sabiston 22e, Ch.47 — Introduction & scope of bedside ICU procedures.', ar: 'المصدر: Sabiston ط22، فصل 47 — المقدمة ونطاق إجراءات سرير العناية المشددة.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Bedside surgery has become a <strong>standard practice in many ICUs</strong>, displacing the operating room (OR) as the preferred location for <em>selected</em> procedures in critically ill patients. Performing the right cases in the ICU limits the danger of transporting unstable patients, adds flexibility in timing and scheduling, decompresses busy ORs, and lowers cost. For some operations the bedside option is <strong>lifesaving</strong> in patients too unstable to be moved safely. Three technologic advances enabled this shift: better <strong>monitoring and sedation</strong>, <strong>endoscopic and percutaneous techniques</strong>, and <strong>bedside imaging</strong> — which together moved procedures once confined to the OR, the endoscopy suite, and interventional radiology into the ICU.`,
            ar: `صارت جراحة السرير <strong>ممارسةً معيارية في كثير من وحدات العناية المشددة</strong>، إذ أزاحت غرفة العمليات كمكان مفضّل لإجراءاتٍ <em>مُنتقاة</em> لدى المرضى الحرجين. وإجراء الحالات المناسبة في العناية يحدّ من خطر نقل المرضى غير المستقرين، ويضيف مرونة في التوقيت والجدولة، ويُخفّف الضغط عن غرف العمليات المزدحمة، ويقلّل الكلفة. ولبعض العمليات يكون خيار السرير <strong>منقذاً للحياة</strong> في مرضى أشدّ عدم استقرار من أن يُنقلوا بأمان. وثلاثة تطوّرات تقنية أتاحت هذا التحوّل: تحسّن <strong>المراقبة والتركين</strong>، و<strong>التقنيات التنظيرية وعبر الجلد</strong>، و<strong>التصوير عند السرير</strong> — التي نقلت معاً إجراءاتٍ كانت محصورة بغرفة العمليات وجناح التنظير والأشعة التداخلية إلى العناية المشددة.`
          }
        },
        {
          type: 'table', hy: '★ الإجراءات التي تُجرى روتينياً عند السرير',
          caption: { en: 'Procedures now regularly performed in the ICU', ar: 'إجراءات تُجرى الآن روتينياً في العناية المشددة' },
          headers: [ { en: 'Routinely bedside', ar: 'روتينياً عند السرير' }, { en: 'In the unstable patient (also bedside)', ar: 'في المريض غير المستقر (أيضاً عند السرير)' } ],
          rows: [
            [ { en: 'Bedside laparotomy', ar: 'فتح البطن عند السرير' }, { en: 'Wound irrigation & debridement', ar: 'إرواء وتنضير الجروح' } ],
            [ { en: 'Tracheostomy (open & percutaneous)', ar: 'فغر الرغامى (مفتوح وعبر الجلد)' }, { en: 'Orthopedic stabilization with external fixation', ar: 'تثبيت عظمي بمثبّت خارجي' } ],
            [ { en: 'Percutaneous endoscopic feeding access (PEG/PEGJ)', ar: 'منفذ تغذية تنظيري عبر الجلد (PEG/PEGJ)' }, { en: 'Fasciotomies', ar: 'بضع اللفافات' } ],
            [ { en: 'Percutaneous drainage procedures', ar: 'إجراءات تصريف عبر الجلد' }, { en: 'Amputations', ar: 'البتر' } ],
            [ { en: 'Inferior vena cava (IVC) filter placement', ar: 'وضع مرشّح الوريد الأجوف السفلي (IVC)' }, { en: 'Diagnostic laparoscopy', ar: 'تنظير البطن التشخيصي' } ],
            [ { en: 'Initiation of ECMO / extracorporeal life support (separate chapter)', ar: 'بدء ECMO / دعم الحياة خارج الجسم (فصل منفصل)' }, { en: 'Bronchoscopy (diagnostic & therapeutic)', ar: 'تنظير القصبات (تشخيصي وعلاجي)' } ]
          ]
        },
        {
          type: 'info-box', variant: 'warning', hy: '★ الشرط الجوهري',
          html: {
            en: `Bedside operations can be done <strong>as safely as in the OR — but only</strong> when cases are appropriately selected <em>and</em> safety practices are applied consistently. The ICU is a <strong>complex environment for complex processes</strong>; the potential for error and adverse events is real. Borrowing from high-reliability industries, error prevention demands <strong>standardization of processes and elimination of variability</strong>. Dedicated protocols and safety practices must ensure low infection rates and reliable comfort/amnesia.`,
            ar: `يمكن إجراء عمليات السرير <strong>بأمان يضاهي غرفة العمليات — لكن فقط</strong> حين تُنتقى الحالات انتقاءً مناسباً <em>وتُطبَّق</em> ممارسات الأمان باتّساق. فالعناية المشددة <strong>بيئة معقّدة لعملياتٍ معقّدة</strong>؛ واحتمال الخطأ والأحداث الضائرة حقيقي. واستناداً إلى المؤسّسات عالية الموثوقية، تستلزم الوقاية من الخطأ <strong>توحيد العمليات وإزالة التباين</strong>. ويجب أن تضمن البروتوكولات وممارسات الأمان المخصّصة معدّلات عدوى منخفضة وراحةً وفقدانَ ذاكرةٍ موثوقَين.`
          }
        },
        {
          type: 'paragraph',
          html: {
            en: `The chapter is organized around five themes: <strong>(1)</strong> the rationale for bedside surgery; <strong>(2)</strong> the process of bringing the OR to the bedside; <strong>(3)</strong> systematic safety methodologies and practices; <strong>(4)</strong> patient selection; and <strong>(5)</strong> specific considerations for the common bedside procedures — <em>laparotomy, tracheostomy, percutaneous endoscopic feeding tubes, and bronchoscopy</em>.`,
            ar: `يُنظَّم الفصل حول خمسة محاور: <strong>(1)</strong> مبرّر جراحة السرير؛ <strong>(2)</strong> آلية نقل غرفة العمليات إلى السرير؛ <strong>(3)</strong> منهجيات وممارسات الأمان المنهجية؛ <strong>(4)</strong> انتقاء المرضى؛ <strong>(5)</strong> اعتبارات نوعية للإجراءات الشائعة عند السرير — <em>فتح البطن، فغر الرغامى، أنابيب التغذية التنظيرية عبر الجلد، وتنظير القصبات</em>.`
          }
        }
      ]
    },

    /* ===================== 2) المبرّر والنقل ===================== */
    {
      id: 'rationale',
      title: { en: 'Rationale for Bedside Procedures & Transport Risk', ar: 'مبرّر إجراءات السرير وخطر النقل' },
      intro: { en: 'Source: Sabiston 22e, Ch.47 — Rationale for Bedside Surgical Procedures.', ar: 'المصدر: Sabiston ط22، فصل 47 — مبرّر إجراءات السرير الجراحية.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `For good reasons, <strong>most operations belong in the OR</strong>. The surgical suite centralizes resources — anesthesia personnel and equipment, surgical instruments, radiology, and specialized nursing/procedural support — alongside mature safety policies, making it the ideal venue for most cases (Fig. 47.1). The problem is that <strong>OR demand frequently exceeds supply</strong>: competition for OR space can delay or block timely operations and complicates access for unplanned, urgent, or emergent cases — exactly the situation of many critically ill patients.`,
            ar: `لأسبابٍ وجيهة، <strong>معظم العمليات مكانها غرفة العمليات</strong>. فالجناح الجراحي يُمركز الموارد — كوادر التخدير وتجهيزاته، والأدوات الجراحية، والأشعة، والتمريض/الدعم الإجرائي المتخصّص — إلى جانب سياسات أمان ناضجة، ما يجعله المكان الأمثل لمعظم الحالات (الشكل 47.1). والمشكلة أن <strong>الطلب على غرفة العمليات يتجاوز كثيراً المتاح</strong>: فالتنافس على حيّز العمليات قد يؤخّر أو يمنع العمليات في وقتها ويُعقّد الوصول للحالات غير المجدولة أو العاجلة أو الإسعافية — وهي تماماً حال كثير من المرضى الحرجين.`
          }
        },
        {
          type: 'card', highlight: true, hy: '★★ خطر نقل المريض الحرج',
          title: { en: 'The hazards of transporting the critically ill', ar: 'مخاطر نقل المريض الحرج' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Doing a procedure in the OR forces <strong>transport of the patient from the ICU and back</strong> — consuming substantial resources and cost.', ar: 'إجراء العملية في غرفة العمليات يفرض <strong>نقل المريض من العناية وإليها</strong> — مستهلكاً موارد وكلفةً كبيرة.' },
              { en: 'As critical-care patients have grown more complex and severely ill, the <strong>risks of their transport have risen in parallel</strong>.', ar: 'مع ازدياد تعقيد مرضى العناية وشدّة مرضهم، <strong>ارتفعت مخاطر نقلهم بالتوازي</strong>.' },
              { en: 'Transport typically requires <strong>multiple personnel</strong> — nursing, transport staff, respiratory care, and anesthesia.', ar: 'يتطلّب النقل عادةً <strong>كوادر متعدّدة</strong> — تمريض، فريق نقل، رعاية تنفّسية، وتخدير.' },
              { en: 'The change of venue and caregivers mandates <strong>detailed handoff/transition-of-care communication</strong>, which is itself a recognized source of medical error.', ar: 'وتبدّل المكان ومقدّمي الرعاية يفرض <strong>تواصلاً مفصّلاً لتسليم المريض وانتقال الرعاية</strong>، وهو بذاته مصدر معروف للخطأ الطبي.' }
            ]}
          ]
        },
        {
          type: 'info-box',
          html: {
            en: `<strong>Transport is a treatment — weigh it like one.</strong> Consider transport to the OR with the same <em>risk-versus-benefit</em> analysis applied to any therapy for that individual patient. Every hospital should have <strong>guidelines for inter- and intra-hospital transport</strong> of critically ill patients (to imaging, tests, procedures, and the OR) to reduce this inherent risk.`,
            ar: `<strong>النقل علاجٌ — فزِنه كعلاج.</strong> قيّم النقل إلى غرفة العمليات بالتحليل نفسه <em>للخطر مقابل الفائدة</em> المطبَّق على أي علاج لذلك المريض بعينه. وينبغي لكل مستشفى أن يملك <strong>إرشادات للنقل بين المستشفيات وداخلها</strong> للمرضى الحرجين (إلى التصوير والفحوص والإجراءات وغرفة العمليات) لتقليل هذا الخطر الكامن.`
          }
        },
        {
          type: 'info-box', variant: 'success', hy: '★ متى يُفضَّل السرير؟',
          html: {
            en: `Two broad indications favor a bedside procedure: <strong>(1)</strong> the patient needs a <strong>lifesaving intervention but is too unstable to transport</strong> to the OR; and <strong>(2)</strong> a <strong>low-complexity procedure</strong> where transport risk, OR-scheduling difficulty, and OR cost/resource use all tip the balance toward the bedside.`,
            ar: `استطبابان عريضان يرجّحان إجراء السرير: <strong>(1)</strong> يحتاج المريض <strong>تدخّلاً منقذاً للحياة لكنه أشدّ عدم استقرار من أن يُنقل</strong> إلى غرفة العمليات؛ و<strong>(2)</strong> <strong>إجراء منخفض التعقيد</strong> يرجّح فيه خطرُ النقل وصعوبةُ جدولة غرفة العمليات وكلفتُها واستهلاكُها للموارد كفّةَ السرير.`
          }
        }
      ]
    },

    /* ===================== 3) نقل موارد العمليات للسرير ===================== */
    {
      id: 'or-bedside',
      title: { en: 'Taking the OR to the Bedside', ar: 'نقل غرفة العمليات إلى السرير' },
      intro: { en: 'Source: Sabiston 22e, Ch.47 — Taking the Operating Room to the Bedside (Figs. 47.1–47.2).', ar: 'المصدر: Sabiston ط22، فصل 47 — نقل غرفة العمليات إلى السرير (الشكلان 47.1–47.2).' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Although the great majority of operations should stay in the OR, the ICU is a <strong>logical alternative</strong> for some, because the two venues overlap substantially. Both have real-time <strong>cardiovascular, respiratory, and neurologic monitoring</strong> and <strong>mechanical ventilation</strong> — in fact, many ICU ventilators are <em>more advanced</em> than the OR's. The ICU lacks <strong>inhalational anesthetic</strong> delivery, but <strong>intravenous sedation and analgesia</strong> suffice for bedside procedures.`,
            ar: `رغم أن الغالبية العظمى من العمليات ينبغي أن تبقى في غرفة العمليات، فإن العناية المشددة <strong>بديل منطقي</strong> لبعضها، لأن المكانين يتداخلان كثيراً. فلكليهما <strong>مراقبة قلبية وعائية وتنفّسية وعصبية</strong> آنية و<strong>تهوية آلية</strong> — بل إن كثيراً من أجهزة تهوية العناية <em>أكثر تطوّراً</em> من نظيرتها في العمليات. وتفتقر العناية إلى تقديم <strong>التخدير الاستنشاقي</strong>، لكن <strong>التركين والتسكين الوريديين</strong> يكفيان لإجراءات السرير.`
          }
        },
        {
          type: 'card', hy: '★ تكافؤ الكوادر — وثغرة وحيدة',
          title: { en: 'Staff roles translate — except one', ar: 'أدوار الكادر تتكافأ — عدا واحد' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Most importantly, the ICU has <strong>analogous staff</strong>: the OR\'s <em>circulating nurse</em> and <em>anesthesia provider</em> roles can be filled by the ICU team — the critical-care nurse, respiratory therapist, and intensivist.', ar: 'والأهمّ أن العناية تملك <strong>كادراً مكافئاً</strong>: فأدوار <em>الممرض الجوّال</em> و<em>مقدّم التخدير</em> في غرفة العمليات يمكن أن يملأها فريق العناية — ممرض العناية الحرجة والمعالج التنفّسي والطبيب المكثّف.' },
              { en: 'The <strong>one OR role not easily translated</strong> is the <strong>scrub nurse/technician</strong>. The solution is a dedicated <strong>"procedure support" nurse</strong> who performs the scrub-nurse functions.', ar: 'و<strong>الدور الوحيد الذي يصعب نقله</strong> هو <strong>ممرض/فنّي التعقيم (scrub)</strong>. والحل ممرض مخصّص لـ<strong>«دعم الإجراء»</strong> يؤدّي وظائف ممرض التعقيم.' },
              { en: 'Dedicated procedure-support personnel both <strong>reduce variability</strong> in how a procedure is performed and <strong>improve guideline compliance</strong> — two major factors in cutting error.', ar: 'وكوادر دعم الإجراء المخصّصة <strong>تقلّل التباين</strong> في كيفية أداء الإجراء و<strong>تحسّن الالتزام بالإرشادات</strong> — عاملان رئيسيان في خفض الخطأ.' }
            ]}
          ]
        },
        {
          type: 'table', hy: '★ موارد غرفة العمليات (الشكل 47.1) — ما يجب توفيره عند السرير',
          caption: { en: 'OR resources to reproduce at the bedside', ar: 'موارد غرفة العمليات الواجب إعادة توفيرها عند السرير' },
          headers: [ { en: 'Domain', ar: 'المجال' }, { en: 'Components', ar: 'المكوّنات' } ],
          rows: [
            [ { en: 'Anesthesia', ar: 'التخدير' }, { en: 'Analgesia & sedation, resuscitation, temperature control', ar: 'تسكين وتركين، إنعاش، ضبط الحرارة' } ],
            [ { en: 'Equipment', ar: 'التجهيزات' }, { en: 'Instruments, beds, radiology, laboratory capabilities', ar: 'أدوات، أسرّة، أشعة، قدرات مخبرية' } ],
            [ { en: 'Personnel', ar: 'الكوادر' }, { en: 'Scrub nurse, circulator, anesthesia, endoscopy & surgical technicians', ar: 'ممرض تعقيم، جوّال، تخدير، فنّيو تنظير وفنّيون جراحيون' } ],
            [ { en: 'Sterility', ar: 'التعقيم' }, { en: 'Drapes, barriers', ar: 'حقول معقّمة، حواجز' } ],
            [ { en: 'Safety / culture', ar: 'الأمان / الثقافة' }, { en: 'Time-out, checklist, process improvement, documentation', ar: 'وقفة تأكّد، قائمة تحقّق، تحسين العمليات، توثيق' } ]
          ]
        },
        {
          type: 'info-box', variant: 'info', hy: '★ ملاحظة على تجميع الشكل 47.1',
          html: {
            en: `One bookkeeping detail about the source figure: the table above lists <strong>"laboratory capabilities" under Equipment</strong>, whereas Fig. 47.1 actually files it within the <strong>Anesthesia</strong> cluster. This is purely a difference in how the figure groups its boxes — <strong>every component is still accounted for</strong>, and where a given capability is bucketed does not change what must be reproduced at the bedside. Do not read anything clinical into the grouping; the point is the <em>complete set</em> of OR resources, not the column each one sits in.`,
            ar: `تفصيل تنظيمي عن الشكل المصدري: الجدول أعلاه يدرج <strong>«القدرات المخبرية» تحت التجهيزات</strong>، بينما يصنّفها الشكل 47.1 فعلياً ضمن عنقود <strong>التخدير</strong>. وهذا مجرّد اختلاف في كيفية تجميع الشكل لخاناته — <strong>وكل المكوّنات لا تزال محسوبة</strong>، وموضعُ تبويب أي قدرة لا يغيّر ما يجب توفيره عند السرير. فلا تُحمِّل التجميعَ دلالةً سريرية؛ المقصود هو <em>المجموعة الكاملة</em> لموارد غرفة العمليات لا العمود الذي تقع فيه كل واحدة.`
          }
        },
        {
          type: 'card', hy: '★ مقوّمات نجاح برنامج السرير (الشكل 47.2)',
          title: { en: 'Fundamentals of a successful bedside program', ar: 'أُسس نجاح برنامج إجراءات السرير' },
          blocks: [
            { type: 'paragraph', html: {
              en: `A durable bedside-procedure system rests on several pillars (Fig. 47.2): <strong>management guidelines</strong> (standard operating procedures, pre-procedure checklists with time-outs, and sedation protocols); a reliable <strong>supply chain</strong> — often temporary storage of core equipment within the individual ICU with standardized restocking to streamline supplies; <strong>dedicated procedure-support personnel</strong>; and a <strong>facilitative mindset</strong> among staff, which is vital to the system\'s success.`,
              ar: `يقوم نظام إجراءات السرير المتين على عدّة دعائم (الشكل 47.2): <strong>إرشادات إدارية</strong> (إجراءات تشغيل معيارية، قوائم تحقّق قبل الإجراء مع وقفات تأكّد، وبروتوكولات تركين)؛ و<strong>سلسلة تموين</strong> موثوقة — غالباً تخزين مؤقّت للمعدّات الأساسية داخل العناية ذاتها مع إعادة تموين معيارية لتبسيط اللوازم؛ و<strong>كوادر دعم إجرائي مخصّصة</strong>؛ و<strong>عقلية تيسيرية</strong> لدى الكادر، وهي جوهرية لنجاح النظام.`
            }}
          ]
        }
      ]
    },

    /* ===================== 4) ممارسات الأمان ===================== */
    {
      id: 'safety',
      title: { en: 'Safety Practices for Bedside Procedures', ar: 'ممارسات الأمان لإجراءات السرير' },
      intro: { en: 'Source: Sabiston 22e, Ch.47 — Safety Practices (WHO objectives, Box 47.1, Fig. 47.3).', ar: 'المصدر: Sabiston ط22، فصل 47 — ممارسات الأمان (أهداف WHO، Box 47.1، الشكل 47.3).' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Safe bedside operations require systematic measures for: appropriate <strong>patient selection</strong>; adequate <strong>expertise of supporting personnel</strong>; <strong>limited procedural variability</strong>; adequate <strong>monitoring and anesthesia</strong>; and <strong>concise, accurate, specific intra-team communication</strong>. Measures that improve OR safety apply equally at the bedside. The WHO's <em>Safe Surgery Saves Lives</em> program was tied to a significant global drop in perioperative morbidity and mortality.`,
            ar: `تتطلّب عمليات السرير الآمنة تدابير منهجية لـ: <strong>انتقاء المريض</strong> المناسب؛ و<strong>خبرة كافية للكوادر المساندة</strong>؛ و<strong>تباين إجرائي محدود</strong>؛ و<strong>مراقبة وتخدير كافيين</strong>؛ و<strong>تواصل بَيْن-فريقي مُوجَز دقيق محدّد</strong>. والتدابير التي تحسّن أمان غرفة العمليات تنطبق بالقدر نفسه عند السرير. وقد ارتبط برنامج WHO <em>«الجراحة الآمنة تنقذ الأرواح»</em> بانخفاض عالمي كبير في المراضة والوفيات حول العملية.`
          }
        },
        {
          type: 'ordered-list', hy: '★★ أهداف WHO العشرة للجراحة الآمنة 2009 — كاملة',
          items: [
            { en: 'Operate on the <strong>correct patient at the correct site</strong>.', ar: 'العمل على <strong>المريض الصحيح في الموضع الصحيح</strong>.' },
            { en: 'Use methods known to <strong>prevent harm from anesthetics</strong> while protecting the patient from pain.', ar: 'استخدام طرق معروفة بأنها <strong>تمنع أذية المخدّرات</strong> مع حماية المريض من الألم.' },
            { en: 'Recognize and effectively prepare for <strong>life-threatening loss of airway or respiratory function</strong>.', ar: 'التعرّف والاستعداد الفعّال لـ<strong>فقدٍ مهدِّد للحياة للطريق الهوائي أو الوظيفة التنفّسية</strong>.' },
            { en: 'Recognize and effectively prepare for the <strong>risk of high blood loss</strong>.', ar: 'التعرّف والاستعداد الفعّال لـ<strong>خطر فقد الدم الكبير</strong>.' },
            { en: 'Avoid inducing an <strong>allergic or adverse drug reaction</strong> to which the patient is known to be at significant risk.', ar: 'تجنّب إحداث <strong>تفاعل تحسّسي أو دوائي ضائر</strong> يُعرَف أن المريض معرّض له بدرجة كبيرة.' },
            { en: 'Consistently use methods known to <strong>minimize surgical-site infection</strong>.', ar: 'الاستخدام المتّسق لطرق معروفة بأنها <strong>تقلّل عدوى موضع الجراحة</strong>.' },
            { en: 'Prevent <strong>inadvertent retention of instruments and sponges</strong> in wounds.', ar: 'منع <strong>بقاء الأدوات والإسفنجات عَرَضاً</strong> في الجروح.' },
            { en: 'Secure and accurately <strong>identify all surgical specimens</strong>.', ar: 'تأمين <strong>كل العيّنات الجراحية والتعرّف عليها بدقّة</strong>.' },
            { en: 'Effectively <strong>communicate and exchange critical information</strong> for the safe conduct of the operation.', ar: '<strong>التواصل وتبادل المعلومات الحرجة</strong> بفعالية لإجراء العملية بأمان.' },
            { en: 'Hospitals/public-health systems will establish <strong>routine surveillance of surgical capacity, volume, and results</strong>.', ar: 'تُنشئ المستشفيات/أنظمة الصحة العامة <strong>مراقبة روتينية لسعة الجراحة وحجمها ونتائجها</strong>.' }
          ]
        },
        {
          type: 'info-box', variant: 'info', hy: '★ تمييز دقيق: البرنامج مقابل القائمة مقابل قائمة التحقّق',
          html: {
            en: `Keep three related things distinct. The <strong>10 objectives above are the substance of the "WHO Guidelines for Safe Surgery 2009"</strong> — a published set of recommended goals. The umbrella effort that produced them is the <strong>WHO "Safe Surgery Saves Lives" campaign</strong>. The concrete tool that operationalizes those objectives is the <strong>WHO Surgical Safety Checklist</strong>, whose multicenter validation (Haynes et al., <em>NEJM</em> 2009) is what was actually associated with the measured global fall in surgical death and complications. So when sources loosely credit "the program" or "the 2009 guidelines" with the mortality reduction, the rigorous attribution is to the <strong>checklist</strong> — the campaign and the guideline list are the framework around it, not the intervention that was measured.`,
            ar: `ميّز بين ثلاثة أمور مترابطة. <strong>الأهداف العشرة أعلاه هي جوهر «إرشادات WHO للجراحة الآمنة 2009»</strong> — مجموعة أهداف موصى بها منشورة. والمظلّة التي أنتجتها هي <strong>حملة WHO «الجراحة الآمنة تنقذ الأرواح»</strong>. أمّا الأداة العملية التي تُفعِّل تلك الأهداف فهي <strong>قائمة تحقّق سلامة الجراحة (WHO Surgical Safety Checklist)</strong>، التي ارتبط تحقّقها متعدّد المراكز (Haynes وزملاؤه، <em>NEJM</em> 2009) فعلياً بالانخفاض العالمي المقيس في وفيات الجراحة واختلاطاتها. لذا حين تنسب المصادر بتساهلٍ خفضَ الوفيات إلى «البرنامج» أو «إرشادات 2009»، فالنسبة الدقيقة هي إلى <strong>قائمة التحقّق</strong> — أمّا الحملة وقائمة الأهداف فهما الإطار المحيط بها لا التدخّل الذي قِيس.`
          }
        },
        {
          type: 'card', hy: '★ كوادر الدعم الإجرائي المخصّصة',
          title: { en: 'Specifically trained procedure-support personnel', ar: 'كوادر دعم إجرائي مدرّبة خصّيصاً' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'They greatly reduce variability, improve compliance with standard operating procedures, cut communication errors, and maintain skill sets.', ar: 'تقلّل التباين كثيراً، وتحسّن الالتزام بإجراءات التشغيل المعيارية، وتخفض أخطاء التواصل، وتحافظ على المهارات.' },
              { en: 'Depending on procedure volume, they may be <strong>dedicated to one unit/service</strong> or support procedures across many services in multiple ICUs.', ar: 'وبحسب حجم الإجراءات، قد يكونون <strong>مخصّصين لوحدة/خدمة واحدة</strong> أو يساندون إجراءات في خدمات عدّة بوحدات متعدّدة.' },
              { en: 'Limiting the role to a <strong>small number of people</strong> builds greater expertise and is especially valuable for managing the airway and endotracheal tube during <strong>percutaneous tracheostomy</strong>.', ar: 'وحصر الدور بـ<strong>عدد قليل من الأشخاص</strong> يبني خبرة أكبر، وهو ثمين خصوصاً لإدارة الطريق الهوائي والأنبوب الرغامي أثناء <strong>فغر الرغامى عبر الجلد</strong>.' },
              { en: 'They are also charged with <strong>developing and monitoring safety practices</strong> and ensuring their application during every procedure.', ar: 'وهم مكلّفون أيضاً بـ<strong>تطوير ومراقبة ممارسات الأمان</strong> وضمان تطبيقها في كل إجراء.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ الإرشادات والبروتوكولات والمراقبة',
          title: { en: 'Guidelines, protocols & required monitoring', ar: 'الإرشادات والبروتوكولات والمراقبة المطلوبة' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Management guidelines/SOPs must be in place <strong>before</strong> routine bedside operating; aligned with OR procedures, easily accessible, with monitored compliance. They may be <strong>customized per ICU</strong> for local personnel/practice patterns, and must address case selection, mandatory personnel, equipment, medications, and monitoring (example = Box 47.1).', ar: 'يجب وجود الإرشادات/إجراءات التشغيل المعيارية <strong>قبل</strong> ممارسة جراحة السرير روتينياً؛ متوائمةً مع إجراءات غرفة العمليات، سهلة الوصول، مع مراقبة الالتزام. ويمكن <strong>تكييفها لكل وحدة</strong> حسب الكوادر/الأنماط المحلية، ويجب أن تتناول انتقاء الحالات والكوادر الإلزامية والتجهيزات والأدوية والمراقبة (مثال = Box 47.1).' },
              { en: 'All patients must have <strong>routine monitoring of blood pressure, ECG, pulse oximetry, end-tidal CO₂, and ventilation</strong> throughout the procedure.', ar: 'يجب أن يخضع كل المرضى لـ<strong>مراقبة روتينية للضغط الشرياني وتخطيط القلب وقياس التأكسج النبضي وثنائي أكسيد الكربون بنهاية الزفير والتهوية</strong> طوال الإجراء.' },
              { en: 'Enough personnel must be present to <strong>perform the procedure, monitor sedation/anesthesia, give medications, manage ventilation if needed, and document</strong>; the exact number varies with the procedure and staff expertise.', ar: 'يجب حضور كوادر كافية لـ<strong>أداء الإجراء، ومراقبة التركين/التخدير، وإعطاء الأدوية، وإدارة التهوية عند الحاجة، والتوثيق</strong>؛ والعدد الدقيق يتباين بحسب الإجراء وخبرة الكادر.' },
              { en: 'Analgesia and sedation must be ensured with appropriate medications under <strong>adequately credentialed</strong> direction; guidelines must also cover preparation, equipment, and <strong>instrument accounting</strong>.', ar: 'يجب ضمان التسكين والتركين بأدوية مناسبة تحت إشراف <strong>مؤهَّل ومعتمَد</strong>؛ وعلى الإرشادات أن تشمل التحضير والتجهيزات و<strong>جرد الأدوات</strong>.' }
            ]}
          ]
        },
        {
          type: 'info-box', hy: '★ الوقفة (Time-out) وقوائم التحقّق والتتبّع',
          html: {
            en: `<strong>Pre-procedure time-outs and checklists</strong> (e.g., the SICU time-out checklist, Fig. 47.3) limit communication errors, improve SOP compliance, and aid documentation/monitoring; keep them consistent with OR practice. Ideally combine them with required documentation forms so quality and performance data are captured. Finally, ensuring safety mandates <strong>mechanisms to track procedure performance, monitor compliance, and review/report adverse events</strong>; <strong>process-mapping flow charts</strong> integrate unit-, department-, and hospital-wide processes and clarify lines of communication and authority.`,
            ar: `<strong>الوقفات وقوائم التحقّق قبل الإجراء</strong> (مثل قائمة وقفة العناية الجراحية المشددة، الشكل 47.3) تحدّ من أخطاء التواصل، وتحسّن الالتزام بإجراءات التشغيل، وتعين على التوثيق/المراقبة؛ وأبقِها متوائمة مع ممارسة غرفة العمليات. والأمثل دمجها مع نماذج التوثيق المطلوبة لالتقاط بيانات الجودة والأداء. وأخيراً يستلزم ضمان الأمان <strong>آليات لتتبّع أداء الإجراء ومراقبة الالتزام ومراجعة/إبلاغ الأحداث الضائرة</strong>؛ و<strong>مخطّطات تدفّق رسم العمليات</strong> تُدمج عمليات الوحدة والقسم والمستشفى وتوضّح خطوط التواصل والصلاحية.`
          }
        },
        {
          type: 'card', hy: '★★ بروتوكول جراحة السرير (Box 47.1)',
          title: { en: 'Bedside surgery protocol (Box 47.1)', ar: 'بروتوكول جراحة السرير (Box 47.1)' },
          blocks: [
            { type: 'subheading', text: { en: 'Indications', ar: 'الاستطبابات' } },
            { type: 'list', style: 'fancy', items: [
              { en: 'Decompressive celiotomy for abdominal compartment syndrome.', ar: 'فتح بطن مُخفِّف للضغط لمتلازمة الحجيرة البطنية.' },
              { en: 'Exploratory celiotomy for intra-abdominal hemorrhage after damage control and packing.', ar: 'فتح بطن استكشافي لنزف داخل البطن بعد التحكّم بالأضرار والحشو.' },
              { en: 'Re-exploration of a previously open abdomen for washout or closure.', ar: 'إعادة استكشاف بطن مفتوح سابقاً للغسل أو الإغلاق.' },
              { en: 'Exploratory celiotomy to rule out intra-abdominal sepsis when ventilatory requirements prohibit safe OR transport.', ar: 'فتح بطن استكشافي لنفي الإنتان داخل البطن حين تمنع متطلّبات التهوية النقل الآمن لغرفة العمليات.' }
            ]},
            { type: 'subheading', text: { en: 'Protocol & conduct', ar: 'البروتوكول والتنفيذ' } },
            { type: 'list', style: 'fancy', items: [
              { en: 'The <strong>ICU attending and the operating surgeon are present for the entire procedure</strong>; informed consent obtained if possible; the bedside nurse reviews the pre-procedure checklist; bedside nurse + respiratory therapist monitor the patient and record on a conscious-sedation sheet.', ar: '<strong>طبيب العناية المسؤول والجرّاح المُجري حاضران طوال الإجراء</strong>؛ تُؤخذ الموافقة المستنيرة إن أمكن؛ يراجع ممرض السرير قائمة التحقّق القبلية؛ ويراقب ممرض السرير + المعالج التنفّسي المريضَ ويوثّقان على ورقة التركين الواعي.' },
              { en: '<strong>Triggers to convert to the OR:</strong> surgical bleeding, dead bowel, need to open another body cavity, or surgeon preference.', ar: '<strong>مؤشّرات الانتقال إلى غرفة العمليات:</strong> نزف جراحي، أمعاء متموّتة، الحاجة لفتح جوف آخر، أو تفضيل الجرّاح.' }
            ]},
            { type: 'subheading', text: { en: 'For laparotomies specifically', ar: 'لفتوحات البطن خصّيصاً' } },
            { type: 'list', style: 'fancy', items: [
              { en: 'Establish a <strong>sterile perimeter</strong> in the room; everyone wears a surgical head covering and mask; the operating team performs a sterile hand wash.', ar: 'إنشاء <strong>محيط معقّم</strong> في الغرفة؛ يرتدي الجميع غطاء رأس جراحياً وكمامة؛ ويُجري الفريق غسلاً جراحياً معقّماً لليدين.' },
              { en: 'The ICU attending oversees anesthetic management; <strong>general anesthesia</strong> includes narcotics, benzodiazepines, propofol, paralytics, and ventilator management.', ar: 'يشرف طبيب العناية على إدارة التخدير؛ ويشمل <strong>التخدير العام</strong> المسكّنات الأفيونية (المخدّرات/narcotics) والبنزوديازيبينات والبروبوفول والمرخيات وإدارة التهوية.' },
              { en: 'Skin prep: <strong>povidone-iodine (Betadine)–chlorhexidine</strong>; a standard <strong>Bovie</strong> electrocautery and <strong>wall-suction canisters</strong> are set up; a <strong>4-L warm normal-saline</strong> irrigation and a standard bedside celiotomy tray with suture are prepared on a sterile field.', ar: 'تحضير الجلد: <strong>بوفيدون-يود (بيتادين)–كلورهيكسيدين</strong>؛ ويُجهَّز كيّ كهربائي <strong>Bovie</strong> قياسي و<strong>علب شفط جداري</strong>؛ ويُحضَّر إرواء <strong>4 لتر محلول ملحي دافئ</strong> وصينية فتح بطن سريرية قياسية مع خيوط على حقل معقّم.' },
              { en: '<strong>Preoperative antibiotics are indicated ONLY if a new surgical wound is to be made</strong> (e.g., cefazolin [Ancef] 1–2 g IV).', ar: '<strong>الصادّات قبل العملية مُستطبَبة فقط إذا كان سيُحدَث جرح جراحي جديد</strong> (مثلاً سيفازولين [Ancef] 1–2 غ وريدياً).' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 5) انتقاء المرضى ===================== */
    {
      id: 'selection',
      title: { en: 'Selection of Patients for Bedside Procedures', ar: 'انتقاء المرضى لإجراءات السرير' },
      intro: { en: 'Source: Sabiston 22e, Ch.47 — Selection of Patients for Bedside Surgical Procedures.', ar: 'المصدر: Sabiston ط22، فصل 47 — انتقاء المرضى لإجراءات السرير الجراحية.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `With appropriate selection, bedside operations carry a <strong>similar complication risk to the OR, at lower cost, without transport risk</strong>. The evidence base is thin: there are <strong>no randomized trials</strong> and only a few retrospective reviews defining the right patient populations and procedures. Safety/efficacy therefore depend heavily on <strong>local experience and consistent safety practices</strong>; as experience grows, indications may broaden and frequency may rise. <strong>Most major operations should still be performed in the OR.</strong>`,
            ar: `مع الانتقاء المناسب، تحمل عمليات السرير <strong>خطر اختلاطات مماثلاً لغرفة العمليات، بكلفة أقل، وبلا خطر نقل</strong>. لكن القاعدة الدليلية ضعيفة: <strong>لا توجد تجارب معشّاة</strong> وثمّة مراجعات استرجاعية قليلة تحدّد المجموعات والإجراءات المناسبة. لذا يعتمد الأمان/الفعالية بشدّة على <strong>الخبرة المحلية واتّساق ممارسات الأمان</strong>؛ ومع نمو الخبرة قد تتّسع الاستطبابات ويزداد التواتر. و<strong>معظم العمليات الكبرى ينبغي أن تبقى في غرفة العمليات.</strong>`
          }
        },
        {
          type: 'paragraph',
          html: {
            en: `The decision demands a careful <strong>risk–benefit analysis</strong> weighing: the difficulty and risk of transport; the complexity of the operation; the ability to obtain timely OR space; and the safety, ease, and cost savings of doing it at the bedside.`,
            ar: `يستلزم القرار <strong>تحليل خطر-فائدة</strong> دقيقاً يوازن: صعوبة وخطر النقل؛ وتعقيد العملية؛ والقدرة على الحصول على حيّز عمليات في وقته؛ وأمان وسهولة وتوفير كلفة الإجراء عند السرير.`
          }
        },
        {
          type: 'compare-grid', hy: '★ ما يرجّح غرفة العمليات مقابل ما يرجّح السرير',
          columns: [
            { title: { en: 'Favors the OR', ar: 'يرجّح غرفة العمليات' }, variant: 'danger', items: [
              { en: 'Complex procedures', ar: 'إجراءات معقّدة' },
              { en: 'Complex or extensive equipment needs', ar: 'حاجات تجهيزات معقّدة أو واسعة' },
              { en: 'Risk of encountering significant bleeding', ar: 'خطر مصادفة نزف كبير' },
              { en: 'Need to insert prosthetic materials', ar: 'الحاجة لزرع مواد بديلة (طُعوم صنعية)' },
              { en: 'Significant lighting requirements', ar: 'متطلّبات إضاءة كبيرة' },
              { en: 'Lengthy procedures', ar: 'إجراءات طويلة' }
            ]},
            { title: { en: 'Commonly done at the bedside', ar: 'يُجرى شائعاً عند السرير' }, variant: 'success', items: [
              { en: 'Percutaneous & open tracheostomy', ar: 'فغر رغامى عبر الجلد ومفتوح' },
              { en: 'PEG or PEGJ tube placement', ar: 'وضع أنبوب PEG أو PEGJ' },
              { en: 'Bronchoscopy & soft-tissue debridement', ar: 'تنظير قصبات وتنضير نسج رخوة' },
              { en: 'Decompressive laparotomy for abdominal hypertension', ar: 'فتح بطن مُخفِّف لارتفاع الضغط البطني' },
              { en: 'Washout / packing removal after damage-control laparotomy', ar: 'غسل / إزالة حشوة بعد فتح بطن للتحكّم بالأضرار' },
              { en: 'IVC filter placement; damage-control orthopedics (external fixator)', ar: 'وضع مرشّح أجوف؛ جراحة عظمية للتحكّم بالأضرار (مثبّت خارجي)' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'success', hy: '★ التجسير ثم العملية النهائية',
          html: {
            en: `Occasionally, an extremely critically ill patient can be <strong>temporized by a bedside ICU operation</strong>, with the <strong>definitive operation performed later in the OR</strong> once the patient is stabilized.`,
            ar: `أحياناً يمكن <strong>تجسير المريض الحرج جداً بعمليةٍ سريرية في العناية</strong>، مع <strong>إجراء العملية النهائية لاحقاً في غرفة العمليات</strong> بعد تثبيت حالته.`
          }
        }
      ]
    },

    /* ===================== 6) فتح البطن والبطن المفتوح ===================== */
    {
      id: 'laparotomy',
      title: { en: 'Laparotomy & the Open Abdomen', ar: 'فتح البطن والبطن المفتوح' },
      intro: { en: 'Source: Sabiston 22e, Ch.47 — Laparotomy and the Open Abdomen (indications, damage control, temporary closure).', ar: 'المصدر: Sabiston ط22، فصل 47 — فتح البطن والبطن المفتوح (الاستطبابات، التحكّم بالأضرار، الإغلاق المؤقّت).' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Bedside ICU laparotomy began as a <strong>procedure of last resort</strong> — a heroic attempt to find reversible intra-abdominal pathology in a patient near death and too sick for the OR. Recognition of <strong>abdominal compartment syndrome (ACS)</strong> as a frequent complication of fluid resuscitation, together with acceptance of the <strong>"damage control"</strong> approach, then drove wider use of bedside laparotomy in the controlled ICU setting. Notably, its incidence is now <strong>decreasing in the US</strong> as modern resuscitation <strong>liberally uses blood instead of crystalloid</strong>. Damage control and ACS management both use an <strong>open-abdomen approach</strong> (fascia left open), which mandates <strong>temporary abdominal closure</strong> techniques.`,
            ar: `بدأ فتح البطن السريري في العناية كـ<strong>إجراء الملاذ الأخير</strong> — محاولة بطولية لإيجاد مرضٍ بطني قابل للعكس في مريض على شفا الموت وأمرضَ من أن يُنقل لغرفة العمليات. ثم إن التعرّف على <strong>متلازمة الحجيرة البطنية (ACS)</strong> كاختلاط شائع للإنعاش بالسوائل، مع تبنّي نهج <strong>«التحكّم بالأضرار»</strong>، دفعا إلى توسّع استخدام فتح البطن السريري في بيئة العناية المضبوطة. والملاحظ أن تواتره <strong>يتناقص الآن في أمريكا</strong> لأن الإنعاش الحديث <strong>يستخدم الدم بدل البلّورانيات بسخاء</strong>. ويعتمد كل من التحكّم بالأضرار وتدبير ACS <strong>نهج البطن المفتوح</strong> (تُترك اللفافة مفتوحة)، ما يفرض تقنيات <strong>إغلاق بطني مؤقّت</strong>.`
          }
        },
        {
          type: 'table', hy: '★★ استطبابات فتح البطن السريري — إسعافية وشبه انتقائية',
          caption: { en: 'Indications: emergent vs. semielective', ar: 'الاستطبابات: إسعافية مقابل شبه انتقائية' },
          headers: [ { en: 'Emergent', ar: 'إسعافية' }, { en: 'Semielective', ar: 'شبه انتقائية' } ],
          rows: [
            [ { en: 'Decompressive laparotomy for ACS', ar: 'فتح بطن مُخفِّف للضغط لـ ACS' }, { en: 'Pack removal after damage-control laparotomy', ar: 'إزالة الحشوة بعد فتح بطن للتحكّم بالأضرار' } ],
            [ { en: 'Control & packing for recurrent bleeding after a prior damage-control laparotomy', ar: 'السيطرة والحشو لنزف متكرّر بعد فتح بطن سابق للتحكّم بالأضرار' }, { en: 'Irrigation & debridement of the open abdomen', ar: 'إرواء وتنضير البطن المفتوح' } ],
            [ { en: 'Suspicion of intra-abdominal infection when too critically ill to transport', ar: 'الاشتباه بعدوى داخل البطن حين يتعذّر النقل لشدّة الحالة' }, { en: 'Source control & surveillance for sepsis from intra-abdominal pathology', ar: 'ضبط المصدر والترصّد للإنتان الناشئ عن مرض بطني' } ],
            [ { en: '—', ar: '—' }, { en: 'Management of traumatic abdominal wall defects', ar: 'تدبير عيوب جدار البطن الرضّية' } ]
          ]
        },
        {
          type: 'card', hy: '★ التحكّم بالأضرار والبطن المفتوح',
          title: { en: 'Damage control & the open abdomen', ar: 'التحكّم بالأضرار والبطن المفتوح' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Damage control</strong> = an abbreviated laparotomy to salvage the exsanguinating trauma patient. It applies bedside laparotomy to <strong>control recurrent intra-abdominal bleeding</strong> before systemic physiology is corrected, and for <strong>pack removal, irrigation, and debridement</strong>. Bedside laparotomy is common in most major US academic and trauma centers where damage control and temporary closure for patients <em>in extremis</em> are frequent.', ar: '<strong>التحكّم بالأضرار</strong> = فتح بطن مختصر لإنقاذ مريض الرضّ النازف حتى الموت. ويطبّق فتح البطن السريري لـ<strong>السيطرة على النزف البطني المتكرّر</strong> قبل تصحيح الفيزيولوجيا الجهازية، ولـ<strong>إزالة الحشوة والإرواء والتنضير</strong>. وفتح البطن السريري شائع في معظم المراكز الأكاديمية ومراكز الرضوح الأمريكية الكبرى حيث يكثر التحكّم بالأضرار والإغلاق المؤقّت للمرضى <em>في حالة احتضار / على شفا الموت (in extremis)</em>.' },
              { en: 'Numerous <strong>temporary abdominal closure</strong> methods exist and keep evolving. The <strong>EAST 2022</strong> practice-management guideline (systematic review + meta-analysis) <em>conditionally recommends</em> a <strong>fascial-traction system over routine care</strong> for the open abdomen after damage-control laparotomy — based on <strong>improved primary myofascial closure without worsening mortality or enterocutaneous-fistula formation</strong>.', ar: 'توجد طرق عديدة لـ<strong>الإغلاق البطني المؤقّت</strong> ولا تزال تتطوّر. ويوصي دليل <strong>EAST 2022</strong> (مراجعة منهجية + تحليل تلوي) <em>توصيةً مشروطة</em> باستخدام <strong>نظام شدّ اللفافة على الرعاية الروتينية</strong> في البطن المفتوح بعد فتح بطن للتحكّم بالأضرار — استناداً إلى <strong>تحسّن الإغلاق العضلي اللفافي الأوّلي دون زيادة الوفيات أو تشكّل الناسور المعوي الجلدي</strong>.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ البطن المفتوح في الجراحة العامة وإنقاذ الحرج',
          title: { en: 'Open abdomen in general surgery & surgical rescue', ar: 'البطن المفتوح في الجراحة العامة وإنقاذ الحرج' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'The open-abdomen approach also serves the general-surgery population — most often for <strong>abdominal sepsis with bowel edema precluding fascial closure</strong>, hemodynamically unstable patients needing damage control, <strong>necrotizing soft-tissue infection of the abdominal wall</strong>, diffuse peritonitis at high risk of source-control failure, and <strong>mesenteric ischemia</strong>. Tools include staged GI reconstruction, serial washouts for source control, and delayed abdominal-wall closure. Controlled trials are limited and the ideal indications/settings are not fully defined.', ar: 'يخدم نهج البطن المفتوح أيضاً مرضى الجراحة العامة — غالباً لـ<strong>إنتان بطني مع وذمة أمعاء تمنع إغلاق اللفافة</strong>، ومرضى غير مستقرين دموياً يحتاجون تحكّماً بالأضرار، و<strong>عدوى نسيج رخو نخرية بجدار البطن</strong>، والتهاب صفاق منتشر بخطر فشل ضبط المصدر، و<strong>إقفار مساريقي</strong>. وأدواته: إعادة بناء معدية معوية مرحلية، وغسلات متسلسلة لضبط المصدر، وإغلاق مؤجّل لجدار البطن. والتجارب المضبوطة محدودة والاستطبابات/السياقات المثلى غير محدّدة تماماً.' },
              { en: '<strong>Surgical rescue</strong> is a growing focus: in select patients with severe cardiopulmonary instability precluding OR transport, a <strong>resuscitative bedside laparotomy</strong> may be indicated. Such emergent bedside laparotomy carries an <strong>extremely high death rate — over 50% mortality</strong> — useful information for pre-intervention counseling of families.', ar: '<strong>الإنقاذ الجراحي</strong> محور متنامٍ: ففي مرضى منتقَين بعدم استقرار قلبي رئوي شديد يمنع النقل لغرفة العمليات، قد يُستطبّ <strong>فتح بطن إنعاشي عند السرير</strong>. ويحمل فتح البطن الإسعافي السريري <strong>معدّل وفاة عالياً جداً — وفيات أكثر من 50%</strong> — وهي معلومة مفيدة في إرشاد العائلات قبل التدخّل.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 7) متلازمة الحجيرة البطنية وضغط المثانة ===================== */
    {
      id: 'acs',
      title: { en: 'Abdominal Compartment Syndrome & Bladder Pressure', ar: 'متلازمة الحجيرة البطنية وقياس ضغط المثانة' },
      intro: { en: 'Source: Sabiston 22e, Ch.47 — ACS pathophysiology, grading, and bladder-pressure measurement.', ar: 'المصدر: Sabiston ط22، فصل 47 — إمراض ACS وتدريجها وقياس ضغط المثانة.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `ACS is increased intra-abdominal pressure causing organ-system dysfunction. It is classified as <strong>primary</strong> (from intra-abdominal processes) or <strong>secondary</strong> (from bowel edema and intra-abdominal fluid arising from treatment/resuscitation of <em>extra-abdominal</em> pathology). Rising intra-abdominal pressure alters <strong>abdominal perfusion pressure</strong>, restricts <strong>venous return</strong>, and reduces <strong>pulmonary compliance</strong> — which can produce <strong>cardiac failure, pulmonary decompensation, and oliguria</strong>. Severe elevations cause organ hypoperfusion and ischemia, though the threshold pressure varies with mean arterial pressure.`,
            ar: `متلازمة الحجيرة البطنية هي ارتفاع الضغط داخل البطن المُحدِث خللاً في أجهزة الأعضاء. وتُصنَّف <strong>أوّلية</strong> (من عمليات داخل البطن) أو <strong>ثانوية</strong> (من وذمة الأمعاء والسوائل داخل البطن الناشئة عن علاج/إنعاش مرضٍ <em>خارج بطني</em>). وارتفاع الضغط البطني يغيّر <strong>ضغط الإرواء البطني</strong>، ويقيّد <strong>العود الوريدي</strong>، ويخفض <strong>المطاوعة الرئوية</strong> — ما قد يُحدِث <strong>فشلاً قلبياً ومعاوضةً رئوية وقلّة بول</strong>. والارتفاعات الشديدة تسبّب نقص إرواء الأعضاء وإقفارها، وإن كانت العتبة تتباين بحسب الضغط الشرياني الوسطي.`
          }
        },
        {
          type: 'info-box', hy: '★ جذور المفهوم تاريخياً',
          html: {
            en: `Two historical points worth knowing: <strong>(1)</strong> for years, <strong>decompression of abdominal hypertension was the single most common emergent reason</strong> for performing a laparotomy in the ICU; and <strong>(2)</strong> the whole concept of ACS grew out of an older practice — using a <strong>measured intra-abdominal pressure as the trigger to take a patient back for abdominal re-exploration</strong>. Appreciation of how rising intra-abdominal pressure produces multi-organ dysfunction expanded greatly from that starting point.`,
            ar: `نقطتان تاريخيتان جديرتان بالمعرفة: <strong>(1)</strong> لسنوات، كان <strong>تخفيف ارتفاع الضغط البطني هو السبب الإسعافي الأشيع منفرداً</strong> لإجراء فتح البطن في العناية؛ و<strong>(2)</strong> نشأ مفهوم متلازمة الحجيرة كلّه من ممارسةٍ أقدم — استخدام <strong>قياس الضغط داخل البطن كمؤشّر لإعادة المريض إلى استكشاف بطني</strong>. وقد توسّع كثيراً فهمُ كيفية إحداث الضغط البطني المرتفع خللاً متعدّد الأعضاء انطلاقاً من تلك البداية.`
          }
        },
        {
          type: 'table', hy: '★★ تدريج ارتفاع الضغط البطني',
          caption: { en: 'Intra-abdominal hypertension grading', ar: 'تدريج ارتفاع الضغط داخل البطن' },
          headers: [ { en: 'Grade', ar: 'الدرجة' }, { en: 'Intra-abdominal pressure', ar: 'الضغط داخل البطن' }, { en: 'Significance', ar: 'الدلالة' } ],
          rows: [
            [ { en: 'III', ar: 'III' }, { en: '21–25 mmHg', ar: '21–25 ملم زئبق' }, { en: 'Significantly elevated', ar: 'مرتفع بشكل ملحوظ' } ],
            [ { en: 'IV', ar: 'IV' }, { en: '>25 mmHg', ar: '>25 ملم زئبق' }, { en: 'Significantly elevated', ar: 'مرتفع بشكل ملحوظ' } ],
            [ { en: 'ACS (definition)', ar: 'ACS (التعريف)' }, { en: 'Grade III–IV pressure + NEW-onset organ dysfunction', ar: 'ضغط درجة III–IV + خلل عضوي حديث البدء' }, { en: 'Indicates abdominal decompression', ar: 'يستطبّ تخفيف الضغط البطني' } ]
          ]
        },
        {
          type: 'info-box', variant: 'warning', hy: '★ المبدأ العلاجي',
          html: {
            en: `Management of ACS first uses measures to <strong>maintain adequate abdominal perfusion at lower pressures</strong>; but as intra-abdominal pressure climbs, <strong>abdominal decompression by laparotomy is indicated</strong>. Appropriate treatment hinges on <strong>recognizing the syndrome as it develops</strong>.`,
            ar: `يبدأ تدبير ACS بتدابير لـ<strong>الحفاظ على إرواء بطني كافٍ عند ضغوط أدنى</strong>؛ لكن مع تصاعد الضغط داخل البطن، <strong>يُستطبّ تخفيف الضغط البطني بفتح البطن</strong>. ويتوقّف العلاج المناسب على <strong>التعرّف على المتلازمة أثناء تطوّرها</strong>.`
          }
        },
        {
          type: 'card', highlight: true, hy: '★★ قياس ضغط المثانة — المعيار الذهبي',
          title: { en: 'Bladder (intravesicular) pressure — gold standard', ar: 'ضغط المثانة (داخل المثانة) — المعيار الذهبي' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Indirect bladder-pressure measurement via an <strong>intravesicular (Foley) catheter</strong> is the gold standard — widely available and minimally invasive.', ar: 'القياس غير المباشر لضغط المثانة عبر <strong>قثطار داخل المثانة (Foley)</strong> هو المعيار الذهبي — متاح على نطاق واسع وقليل التداخل.' },
              { en: '<strong>Technique:</strong> clamp the Foley drainage tubing and attach it to a three-way stopcock; <strong>zero the system</strong>; then inject <strong>25 mL of sterile saline</strong> into the bladder and read the pressure.', ar: '<strong>التقنية:</strong> اقفل أنبوب تصريف الـFoley وصِله بصمام ثلاثي الاتجاه؛ <strong>صفّر النظام</strong>؛ ثم احقن <strong>25 مل محلول ملحي معقّم</strong> في المثانة واقرأ الضغط.' },
              { en: 'Bladder pressures <strong>>25 mmHg are highly suspicious for ACS</strong> — but the intensivist must weigh the <strong>entire clinical picture</strong>.', ar: 'ضغوط المثانة <strong>>25 ملم زئبق مريبة جداً بـ ACS</strong> — لكن على الطبيب المكثّف موازنة <strong>الصورة السريرية بأكملها</strong>.' },
              { en: '<strong>Contraindications:</strong> bladder trauma, neurogenic bladder, and pelvic hematoma.', ar: '<strong>مضادات الاستطباب:</strong> رضّ المثانة، والمثانة العصبية، والورم الدموي الحوضي.' },
              { en: 'Readings may be <strong>inaccurate if the patient is not fully sedated or not lying flat</strong>.', ar: 'قد تكون القراءات <strong>غير دقيقة إذا لم يكن المريض مركّناً تماماً أو غير مستلقٍ مسطّحاً</strong>.' }
            ]}
          ]
        }
      ]
    },

    /* ===================== 8) فغر الرغامى ===================== */
    {
      id: 'trach',
      title: { en: 'Tracheostomy', ar: 'فغر الرغامى' },
      intro: { en: 'Source: Sabiston 22e, Ch.47 — Tracheostomy (Tables 47.1–47.2; PDT, timing, COVID/ECMO, complications).', ar: 'المصدر: Sabiston ط22، فصل 47 — فغر الرغامى (الجدولان 47.1–47.2؛ PDT، التوقيت، COVID/ECMO، الاختلاطات).' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Tracheostomy is the <strong>most common surgical procedure in critically ill patients requiring prolonged mechanical ventilation</strong>. Indications fall into three broad categories: <strong>(1) upper-airway obstruction, (2) prolonged mechanical ventilation, and (3) a neurologic condition preventing safe extubation</strong>. <strong>Nearly all contraindications are relative, and most are temporary.</strong> Both <strong>open</strong> and <strong>percutaneous dilational tracheostomy (PDT)</strong> can be done safely at the ICU bedside; evidence-based guidelines do <em>not</em> favor one technique over the other for reducing complications or mortality. Because the procedure is so <strong>easy and convenient to perform at the bedside</strong>, doing the tracheostomy in the ICU rather than transporting the patient to the OR <strong>has become the institutional standard in many centers</strong>.`,
            ar: `فغر الرغامى هو <strong>أشيع إجراء جراحي لدى المرضى الحرجين المحتاجين تهويةً آلية مطوّلة</strong>. وتقع استطباباته في ثلاث فئات عريضة: <strong>(1) انسداد الطريق الهوائي العلوي، (2) التهوية الآلية المطوّلة، (3) حالة عصبية تمنع نزع الأنبوب بأمان</strong>. و<strong>تقريباً كل مضادات الاستطباب نسبية، ومعظمها مؤقّت.</strong> ويمكن إجراء كلٍّ من فغر الرغامى <strong>المفتوح</strong> و<strong>التوسيعي عبر الجلد (PDT)</strong> بأمان عند سرير العناية؛ والإرشادات المبنية على الدليل <em>لا</em> تفضّل تقنية على أخرى في خفض الاختلاطات أو الوفيات. ولأن الإجراء <strong>سهل ومريح التنفيذ عند السرير</strong>، صار إجراؤه في العناية بدلاً من نقل المريض إلى غرفة العمليات <strong>المعيارَ المؤسّسي المعتمَد في كثير من المراكز</strong>.`
          }
        },
        {
          type: 'table', hy: '★ استطبابات ومضادات استطباب فغر الرغامى (جدول 47.1)',
          caption: { en: 'Indications & contraindications for tracheostomy', ar: 'استطبابات ومضادات استطباب فغر الرغامى' },
          headers: [ { en: 'Indications', ar: 'الاستطبابات' }, { en: 'Contraindications (mostly relative/temporary)', ar: 'مضادات الاستطباب (غالباً نسبية/مؤقّتة)' } ],
          rows: [
            [ { en: 'Upper-airway obstruction: difficult airway, significant maxillofacial trauma, angioedema, upper-airway tumors', ar: 'انسداد طريق علوي: طريق هوائي صعب، رضّ فكّي وجهي كبير، وذمة وعائية، أورام الطريق العلوي' }, { en: 'Recent anterior neck surgery (<7 days)', ar: 'جراحة رقبة أمامية حديثة (<7 أيام)' } ],
            [ { en: 'Prolonged mechanical ventilation', ar: 'تهوية آلية مطوّلة' }, { en: 'High ventilator settings; FiO₂ >50%; PEEP >10 cmH₂O; advanced ventilator modes', ar: 'إعدادات تهوية عالية؛ FiO₂ >50%؛ PEEP >10 سمH₂O؛ أنماط تهوية متقدّمة' } ],
            [ { en: 'Neurologic condition preventing safe extubation: acute/progressive brain injury, spinal-cord injury (incl. halo fixation), severe agitation/delirium, prolonged altered mental status', ar: 'حالة عصبية تمنع النزع الآمن: أذية دماغ حادة/متقدّمة، أذية نخاع شوكي (مع تثبيت halo)، هياج/هذيان شديد، اضطراب وعي مطوّل' }, { en: 'Elevated intracranial pressure; hemodynamic instability', ar: 'ارتفاع الضغط داخل القحف؛ عدم استقرار دموي' } ],
            [ { en: '—', ar: '—' }, { en: 'Significant bleeding risk; local infection or malignancy at the proposed site; predicted early mortality', ar: 'خطر نزف كبير؛ عدوى أو ورم خبيث موضعي في الموضع المقترح؛ توقّع وفاة مبكرة' } ]
          ]
        },
        {
          type: 'table', hy: '★ تحويل مقاس Jackson للأنبوب إلى مقاس فغر الرغامى (جدول 47.2)',
          caption: { en: 'Jackson ETT size → tracheostomy size (mm)', ar: 'تحويل مقاس Jackson للأنبوب الرغامي ← مقاس فغر الرغامى (ملم)' },
          headers: [ { en: 'Jackson size', ar: 'مقاس Jackson' }, { en: 'ID with inner cannula', ar: 'القطر الداخلي مع القنية الداخلية' }, { en: 'ID without inner cannula', ar: 'القطر الداخلي دون القنية الداخلية' }, { en: 'Outer diameter', ar: 'القطر الخارجي' } ],
          rows: [
            [ '4', '5.0', '6.7', '9.4' ],
            [ '6', '6.4', '8.1', '10.8' ],
            [ '8', '7.6', '9.1', '12.2' ],
            [ '10', '8.9', '10.7', '13.8' ]
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ PDT — التاريخ والأمان والكلفة',
          title: { en: 'Percutaneous dilational tracheostomy (PDT)', ar: 'فغر الرغامى التوسيعي عبر الجلد (PDT)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Ciaglia and colleagues first described elective PDT in 1985</strong>; many technique modifications have followed. PDT is now widely used for elective tracheostomy in critically ill adults.', ar: '<strong>وصف Ciaglia وزملاؤه PDT الانتقائي أول مرة عام 1985</strong>؛ وتلتها تعديلات تقنية كثيرة. وصار PDT شائع الاستخدام لفغر الرغامى الانتقائي في البالغين الحرجين.' },
              { en: 'vs. standard surgical (OR) tracheostomy (systematic review/meta-analysis): PDT suggests <strong>decreased wound infection and clinically relevant bleeding</strong>, and is <strong>more cost-effective</strong> in critically ill ICU patients.', ar: 'مقابل فغر الرغامى الجراحي القياسي (في غرفة العمليات) (مراجعة منهجية/تحليل تلوي): يُرجّح PDT <strong>انخفاض عدوى الجرح والنزف ذي الأهمية السريرية</strong>، وهو <strong>أوفر كلفةً</strong> في مرضى العناية الحرجين.' },
              { en: 'Peri-procedural <strong>mortality < 0.2%</strong> in randomized studies. A single-institution retrospective series of <strong>>3000 consecutive bedside PDTs</strong> showed a major-complication rate of <strong>0.15%</strong> and peri-procedural mortality <strong><0.1%</strong>, and confirmed safety <strong>even in higher obesity classes</strong>.', ar: 'الوفيات حول الإجراء <strong>أقل من 0.2%</strong> في الدراسات المعشّاة. وأظهرت سلسلة استرجاعية من مركز واحد لـ<strong>أكثر من 3000 إجراء PDT سريري متتالٍ</strong> معدّل اختلاط كبير <strong>0.15%</strong> ووفيات حول الإجراء <strong><0.1%</strong>، وأكّدت الأمان <strong>حتى في صفوف السمنة الأعلى</strong>.' },
              { en: '<strong>Decision rule:</strong> consider tracheostomy when the estimated risk of <strong>extubation failure or airway loss causing death is < 1 in 1000</strong>.', ar: '<strong>قاعدة القرار:</strong> فكّر بفغر الرغامى حين يُقدَّر خطر <strong>فشل النزع أو فقد الطريق الهوائي المؤدّي للوفاة بأقل من 1 لكل 1000</strong>.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ توقيت فغر الرغامى — جدل الأدلّة',
          title: { en: 'Timing of tracheostomy (controversial)', ar: 'توقيت فغر الرغامى (مثير للجدل)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'Most studies show <strong>no difference in mortality, pneumonia rates, or hospital length of stay</strong> by timing.', ar: 'معظم الدراسات لا تُظهر <strong>فرقاً في الوفيات أو معدّلات ذات الرئة أو طول الإقامة</strong> بحسب التوقيت.' },
              { en: '<strong>Early (≤7 days) vs. late (>7 days):</strong> early was associated with <strong>shorter ICU stays and less mechanical ventilation</strong>, but <strong>no mortality difference</strong>, in trauma and non-trauma populations.', ar: '<strong>الباكر (≤7 أيام) مقابل المتأخّر (>7 أيام):</strong> ارتبط الباكر بـ<strong>إقامة عناية أقصر وتهوية أقلّ</strong>، لكن <strong>دون فرق في الوفيات</strong>، في مرضى الرضوح وغيرهم.' },
              { en: 'A <strong>medical-ICU RCT</strong> (early at 48 h vs. late at 14–16 days, for predicted >2 weeks of ventilation) showed dramatic benefit: <strong>mortality 32% vs. 62%</strong>, <strong>pneumonia 5% vs. 25%</strong>, accidental extubation 0 vs. 6, plus shorter ICU stay and fewer ventilator days.', ar: 'أظهرت <strong>تجربة معشّاة في عناية باطنية</strong> (باكر عند 48 سا مقابل متأخّر عند 14–16 يوماً، لمن يُتوقّع لهم >أسبوعين تهوية) فائدة دراماتيكية: <strong>وفيات 32% مقابل 62%</strong>، و<strong>ذات رئة 5% مقابل 25%</strong>، ونزع عَرَضي 0 مقابل 6، مع إقامة عناية أقصر وأيام تهوية أقل.' },
              { en: 'The <strong>largest RCT (TracMan-type, >900 adults, 72 UK ICUs)</strong> compared early (within 4 days) vs. late (after 10 days): <strong>no mortality difference</strong> from 30 days to 2 years (supported by recent systematic reviews). Strikingly, <strong>>50% randomized to "late" never needed a tracheostomy</strong> — liberated from ventilation and/or discharged from ICU.', ar: 'وقارنت <strong>أكبر تجربة معشّاة (من نوع TracMan، >900 بالغ، 72 وحدة عناية بريطانية)</strong> الباكر (خلال 4 أيام) بالمتأخّر (بعد 10 أيام): <strong>لا فرق في الوفيات</strong> من 30 يوماً إلى سنتين (تدعمه مراجعات منهجية حديثة). واللافت أن <strong>أكثر من 50% ممّن عُشّوا لـ«المتأخّر» لم يحتاجوا فغراً أصلاً</strong> — تحرّروا من التهوية و/أو خرجوا من العناية.' }
            ]}
          ]
        },
        {
          type: 'info-box', hy: '★ COVID و ECMO',
          html: {
            en: `<strong>COVID-19:</strong> bedside percutaneous tracheostomy is an <strong>aerosol-generating procedure</strong> → airborne + droplet precautions for the proceduralist and support staff while the patient is actively shedding virus. Retrospective data/meta-analysis suggest tracheostomy <strong>after 10–14 days of ventilation</strong> lowers ventilation duration and ICU stay <strong>without increasing mortality</strong>. <strong>ECMO:</strong> tracheostomy can be done safely at the bedside in ECMO patients with good hemostatic technique; <strong>overall complications are higher (almost entirely bleeding-related)</strong>, but percutaneous vs. open showed <strong>no difference in complication rate</strong>.`,
            ar: `<strong>كوفيد-19:</strong> فغر الرغامى السريري عبر الجلد <strong>إجراء مولِّد للرذاذ الهبائي (الإيروسول/aerosol)</strong> → احتياطات هوائية + رذاذية للمُجري وكوادر الدعم ما دام المريض يطرح الفيروس بنشاط. وتُرجّح بيانات استرجاعية/تحليل تلوي أن الفغر <strong>بعد 10–14 يوماً من التهوية</strong> يقلّل مدّة التهوية وإقامة العناية <strong>دون زيادة الوفيات</strong>. <strong>ECMO:</strong> يمكن إجراء الفغر بأمان عند السرير لمرضى ECMO بتقنية إرقاء جيدة؛ <strong>والاختلاطات الإجمالية أعلى (شبه كلّها متعلّق بالنزف)</strong>، لكن عبر الجلد مقابل المفتوح <strong>لا فرق في معدّل الاختلاط</strong>.`
          }
        },
        {
          type: 'card', hy: '★★ اختلاطات فغر الرغامى عبر الجلد ودرء الأذى',
          title: { en: 'Complications & their prevention', ar: 'الاختلاطات والوقاية منها' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Peri-operative complications:</strong> peristomal bleeding (injury to the anterior jugular veins or thyroid isthmus); injury of the posterior trachea and/or esophagus (laceration through the back wall); <strong>extraluminal/false-tract placement</strong>; and <strong>loss of airway</strong>. Long-term complications are not well studied in RCTs.', ar: '<strong>اختلاطات حول الإجراء:</strong> نزف حول الفغرة (أذية الأوردة الوداجية الأمامية أو برزخ الدرق)؛ وأذية الرغامى الخلفية و/أو المريء (تمزّق عبر الجدار الخلفي)؛ و<strong>وضع خارج اللمعة/مسار كاذب</strong>؛ و<strong>فقد الطريق الهوائي</strong>. والاختلاطات بعيدة الأمد غير مدروسة جيداً في التجارب المعشّاة.' },
              { en: '<strong>Minimize major complications</strong> with the safety measures above; <strong>specifically trained support personnel managing the airway</strong> limit airway mishaps. <strong>Dedicated multidisciplinary tracheostomy teams</strong> reduce time-to-decannulation, length of stay, and adverse events.', ar: '<strong>قلّل الاختلاطات الكبرى</strong> بتدابير الأمان أعلاه؛ و<strong>كوادر دعم مدرّبة خصّيصاً تُدير الطريق الهوائي</strong> تحدّ من حوادثه. و<strong>فرق فغر الرغامى متعدّدة التخصّصات المخصّصة</strong> تقلّل زمن إزالة القنية وطول الإقامة والأحداث الضائرة.' },
              { en: 'Use <strong>one of two techniques</strong> to ensure correct tube positioning and avoid inadvertent extubation during the procedure: <strong>bronchoscopic guidance</strong> or a <strong>semiopen technique with blunt dissection to the anterior trachea</strong>. Bronchoscopy does <em>not</em> eliminate severe tracheal injuries — experienced personnel matter.', ar: 'استخدم <strong>إحدى تقنيتين</strong> لضمان وضع الأنبوب الصحيح وتجنّب النزع العَرَضي أثناء الإجراء: <strong>التوجيه بالتنظير القصبي</strong> أو <strong>تقنية نصف مفتوحة بتسليخ كليل حتى الرغامى الأمامية</strong>. والتنظير <em>لا</em> يُلغي الأذيات الرغامية الشديدة — فالكادر الخبير مهمّ.' },
              { en: '<strong>Pre-procedure ultrasound</strong> of neck anatomy helps decrease bleeding risk from crossing veins, identifies enlarged thyroid lobes, and reduces the number of needle sticks — especially valuable in higher obesity classes.', ar: '<strong>التصوير بالأمواج فوق الصوتية قبل الإجراء</strong> لتشريح العنق يساعد على خفض خطر النزف من الأوردة العابرة، ويكشف فصوص الدرق المتضخّمة، ويقلّل عدد الوخزات — وهو ثمين خصوصاً في صفوف السمنة الأعلى.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'warning', hy: '★ التضيّق الرغامي والمتابعة',
          html: {
            en: `Long term, <strong>serious tracheal stenosis after percutaneous tracheostomy is low (~6%)</strong> and usually occurs <strong>early in the subglottic position</strong>; <strong>subclinical tracheal stenosis is found in 40%</strong> of patients. <strong>Follow-up after ICU discharge</strong> of patients with tracheostomies is important to minimize and identify complications.`,
            ar: `بعيد الأمد، <strong>التضيّق الرغامي الخطير بعد الفغر عبر الجلد منخفض (~6%)</strong> ويحدث عادةً <strong>باكراً في الموضع تحت المزماري</strong>؛ و<strong>يوجد تضيّق رغامي تحت سريري في 40%</strong> من المرضى. و<strong>المتابعة بعد الخروج من العناية</strong> لمرضى فغر الرغامى مهمّة لتقليل الاختلاطات وكشفها.`
          }
        }
      ]
    },

    /* ===================== 9) أنابيب التغذية التنظيرية عبر الجلد ===================== */
    {
      id: 'peg',
      title: { en: 'Percutaneous Endoscopic Feeding Tubes (PEG / PEGJ)', ar: 'أنابيب التغذية التنظيرية عبر الجلد (PEG / PEGJ)' },
      intro: { en: 'Source: Sabiston 22e, Ch.47 — Percutaneous Endoscopic Feeding Tubes (techniques, indications, contraindications, complications).', ar: 'المصدر: Sabiston ط22، فصل 47 — أنابيب التغذية التنظيرية عبر الجلد (التقنيات، الاستطبابات، مضادات الاستطباب، الاختلاطات).' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `<strong>Gauderer and coworkers first described PEG in 1980</strong> for enteral feeding access using a <strong>"pull" technique</strong>. The principle of a <em>sutureless</em> approximation of the stomach to the anterior abdominal wall has made the pull technique the most popular. The other two common methods — the <strong>"push"</strong> and the <strong>introducer</strong> techniques — both require <strong>stay sutures</strong> to appose the stomach to the abdominal wall. Newer <strong>PEGJ tubes combine gastric and jejunal ports</strong> to allow distal (jejunal) feeding with simultaneous proximal (gastric) decompression.`,
            ar: `<strong>وصف Gauderer وزملاؤه PEG أول مرة عام 1980</strong> كمنفذ تغذية معوية باستخدام <strong>تقنية «السحب»</strong>. ومبدأ التقريب <em>بلا خيوط</em> للمعدة نحو جدار البطن الأمامي جعل تقنية السحب الأشيع. والطريقتان الشائعتان الأخريان — تقنية <strong>«الدفع»</strong> وتقنية <strong>المُدخِل (introducer)</strong> — تتطلّبان <strong>خيوط تثبيت</strong> لتقريب المعدة إلى جدار البطن. وأنابيب <strong>PEGJ الأحدث تجمع منفذين معدياً ومعوياً صائمياً</strong> لتتيح التغذية البعيدة (الصائمية) مع تخفيف ضغط قريب (معدي) في آن.`
          }
        },
        {
          type: 'card', hy: '★ الاستطبابات وبدء التغذية',
          title: { en: 'Indications & feeding initiation', ar: 'الاستطبابات وبدء التغذية' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>Accepted primary indications:</strong> inability to swallow, high aspiration risk, severe facial trauma, and an indication for <strong>mechanical ventilation longer than 4 weeks</strong>.', ar: '<strong>الاستطبابات الأوّلية المقبولة:</strong> عدم القدرة على البلع، خطر استنشاق مرتفع، رضّ وجهي شديد، واستطباب <strong>تهوية آلية أطول من 4 أسابيع</strong>.' },
              { en: 'Other indications: <strong>nutritional access for debilitated patients</strong> and patients with <strong>dementia and severe malnutrition</strong>. PEG tubes are associated with <strong>reduced overall hospital costs</strong>.', ar: 'استطبابات أخرى: <strong>منفذ تغذية للمرضى المنهَكين</strong> ومرضى <strong>الخرف مع سوء التغذية الشديد</strong>. وترتبط أنابيب PEG بـ<strong>خفض الكلفة الاستشفائية الإجمالية</strong>.' },
              { en: 'Many tube designs exist: simple gastrostomy ± a valve; some sit <strong>flush with the skin</strong> (attach a tube only at feeding); for high-aspiration-risk patients, <strong>multilumen PEGJ tubes</strong> drain the stomach while feeding the proximal jejunum, with a <strong>third lumen to a balloon</strong> maintaining gastric–abdominal wall apposition.', ar: 'توجد تصاميم عديدة: فغر معدة بسيط ± صمام؛ وبعضها <strong>مُسطَّح مع الجلد</strong> (يُوصَل أنبوب عند التغذية فقط)؛ ولمرضى خطر الاستنشاق المرتفع <strong>أنابيب PEGJ متعدّدة اللمعات</strong> تصرّف المعدة بينما تُغذّي الصائم القريب، مع <strong>لمعة ثالثة لبالون</strong> يحافظ على التصاق جدار المعدة بجدار البطن.' },
              { en: 'Enteral feeding through a fresh tube can usually start <strong>after 12–24 hours</strong>. Early-initiation studies are encouraging, yet delayed feeding remains widely practiced. A standardized protocol starting feeds <strong>after 4 hours</strong> (Dubagunta et al.) proved <strong>safe</strong> and yielded significant cost savings by avoiding post-procedure inpatient stay.', ar: 'يمكن عادةً بدء التغذية المعوية عبر أنبوب جديد <strong>بعد 12–24 ساعة</strong>. ودراسات البدء الباكر مشجّعة، ومع ذلك يبقى التأخير شائع الممارسة. وأثبت بروتوكول معياري يبدأ التغذية <strong>بعد 4 ساعات</strong> (Dubagunta وزملاؤه) أنه <strong>آمن</strong> ويحقّق وفراً كبيراً بتجنّب الإقامة بعد الإجراء.' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★★ مضادات الاستطباب — مطلقة ونسبية',
          title: { en: 'Contraindications', ar: 'مضادات الاستطباب' },
          blocks: [
            { type: 'subheading', text: { en: 'Absolute / strong', ar: 'مطلقة / قوية' } },
            { type: 'list', style: 'fancy', items: [
              { en: 'No endoscopic access; significant ascites; severe coagulopathy.', ar: 'تعذّر الوصول التنظيري؛ حبن (استسقاء) كبير؛ اعتلال تخثّر شديد.' },
              { en: 'Gastric outlet obstruction or previous gastric resection; gastric bypass surgery.', ar: 'انسداد مخرج المعدة أو استئصال معدي سابق؛ جراحة مجازة معدية (bypass).' },
              { en: 'Survival of less than 4 weeks; inability to appose the gastric wall to the abdominal wall.', ar: 'بقاء متوقّع أقل من 4 أسابيع؛ تعذّر تقريب جدار المعدة إلى جدار البطن.' },
              { en: 'Severe immunosuppression (white blood cell count < 1).', ar: 'كبت مناعي شديد (تعداد كريات بيض < 1).' }
            ]},
            { type: 'subheading', text: { en: 'Relative', ar: 'نسبية' } },
            { type: 'list', style: 'fancy', items: [
              { en: 'Inability to transilluminate through the anterior abdominal wall; gastric varices; diffuse gastric cancer; agitation requiring restraints.', ar: 'تعذّر النفاذية الضوئية عبر جدار البطن الأمامي؛ دوالٍ معدية؛ سرطان معدة منتشر؛ هياج يستلزم تقييداً.' },
              { en: 'Placement may be <strong>nearly impossible in class III obesity (BMI > 40 kg/m²)</strong> due to abdominal-wall thickness.', ar: 'قد يكون الوضع <strong>شبه مستحيل في السمنة من الصنف III (مشعر كتلة الجسم > 40)</strong> بسبب ثخانة جدار البطن.' }
            ]},
            { type: 'subheading', text: { en: 'Practical caveats', ar: 'تنبيهات عملية' } },
            { type: 'list', style: 'fancy', items: [
              { en: 'Treat anterior-wall inflammation/infection <strong>before</strong> the procedure; if no other option, <strong>drain ascites first</strong> to facilitate placement.', ar: 'عالِج التهاب/عدوى الجدار الأمامي <strong>قبل</strong> الإجراء؛ وإن لم يوجد بديل، <strong>صرّف الحبن أولاً</strong> لتيسير الوضع.' },
              { en: 'PEG may be placed with a <strong>ventriculoperitoneal shunt or dialysis catheter present</strong>, but separate placements by <strong>≥1–2 weeks</strong> to reduce catheter infection.', ar: 'يمكن وضع PEG مع <strong>وجود تحويلة بطينية صفاقية أو قثطار تحال</strong>، لكن افصل بين الوضعين بـ<strong>أسبوع إلى أسبوعين على الأقل</strong> لتقليل عدوى القثطار.' },
              { en: 'A <strong>prior/recent laparotomy is NOT a contraindication</strong>; consider a <strong>pre-procedure CT</strong> to confirm a clear window, plus a discrete gastric indentation on palpation and adequate transillumination.', ar: '<strong>فتح البطن السابق/الحديث ليس مضادّ استطباب</strong>؛ وفكّر بـ<strong>تصوير طبقي محوري قبل الإجراء</strong> لتأكيد وجود نافذة واضحة، مع انبعاج معدي واضح/محدّد عند جسّ جدار البطن الأمامي ونفاذية ضوئية كافية.' }
            ]}
          ]
        },
        {
          type: 'card', highlight: true, hy: '★★ اختلاطات PEG',
          title: { en: 'Complications of PEG', ar: 'اختلاطات PEG' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: 'PEG is safe whether done in the GI lab, the OR, or the ICU bedside. But because patients are often <strong>debilitated/critically ill, complications carry higher mortality</strong> than expected for most elective procedures.', ar: 'PEG آمن سواء أُجري في مخبر الهضمية أو غرفة العمليات أو سرير العناية. لكن لأن المرضى غالباً <strong>منهَكون/حرجون، تحمل اختلاطاته وفياتٍ أعلى</strong> مما يُتوقّع لمعظم الإجراءات الانتقائية.' },
              { en: '<strong>Free intraperitoneal air</strong> after PEG is common and may persist <strong>up to 4 weeks</strong> — yet it should <strong>not</strong> be presumed benign on initial evaluation.', ar: '<strong>الهواء الحر داخل الصفاق</strong> بعد PEG شائع وقد يستمرّ <strong>حتى 4 أسابيع</strong> — ومع ذلك <strong>لا</strong> يُفترَض سليماً عند التقييم الأوّلي.' },
              { en: '<strong>Abdominal-wall infection</strong> is an early complication; an <strong>ample skin incision</strong> (avoiding a closed space around the tube) plus <strong>pre-procedure antibiotics</strong> reduce PEG-site infections.', ar: '<strong>عدوى جدار البطن</strong> اختلاط مبكر؛ ويقلّل <strong>شقّ جلدي واسع</strong> (يتجنّب حيّزاً مغلقاً حول الأنبوب) مع <strong>صادّات قبل الإجراء</strong> عدوى موضع PEG.' },
              { en: '<strong>Dislodgement</strong> can be life-threatening — either <strong>acute traction</strong> pulling the tube partly/fully through the wall, or the internal flange/disc/balloon/bumper necrosing through the gastric wall (<strong>buried-bumper syndrome</strong>). If this occurs <strong>before a fibrous tract forms (first 10–14 days), it is a surgical emergency</strong> (gastric contents spill into the peritoneum → operative gastrostomy closure required).', ar: '<strong>النزع/الانزياح</strong> قد يكون مهدِّداً للحياة — إمّا <strong>شدّ حادّ</strong> يسحب الأنبوب جزئياً/كلياً عبر الجدار، أو تنخّر الشَّفة/القرص/البالون/الدِّعامة الداخلية عبر جدار المعدة (<strong>متلازمة الدِّعامة المدفونة (buried bumper)</strong>). وإذا حدث <strong>قبل تشكّل مسار ليفي (أول 10–14 يوماً) فهو طارئ جراحي</strong> (تنسكب المحتويات المعدية في الصفاق → يلزم إغلاق جراحي للفغرة).' },
              { en: '<strong>Prevent dislodgement:</strong> record the tube\'s skin-level position immediately after placement with routine verification, and apply <strong>binders/devices that limit traction</strong>. (Note: historical <em>external</em> tube fixation is now deemed less critical and even abandoned at some centers to limit external skin morbidity.)', ar: '<strong>درء النزع:</strong> سجّل موضع الأنبوب عند مستوى الجلد فور الوضع مع تحقّق روتيني، وطبّق <strong>أربطة/أجهزة تحدّ من الشدّ</strong>. (ملاحظة: التثبيت <em>الخارجي</em> التاريخي للأنبوب يُعدّ الآن أقل أهمية، بل هُجِر في بعض المراكز للحدّ من أذية الجلد الخارجية.)' }
            ]}
          ]
        },
        {
          type: 'info-box', hy: '★ المرضى عاليو الخطورة — T-fasteners مقابل أنابيب غير قابلة للنزع',
          html: {
            en: `Patients needing enteral access are inherently at risk for <strong>poor healing (malnutrition)</strong>; <strong>high-dose steroids/chemotherapy</strong> add complexity, and <strong>hyperactive/delirious/agitated patients</strong> face higher dislodgement risk (a <em>relative</em> contraindication). For high-risk agitated patients, selectively placing <strong>T-fasteners</strong> may reduce morbidity if early dislodgement occurs (tubes can be replaced non-emergently). Alternatively, some centers place <strong>non-removal PEG tubes</strong> in these populations — lower risk of dislodgement needing laparotomy, but <strong>higher rates of buried bumpers and soft-tissue complications</strong>, plus the drawback of needing a second endoscopic procedure to excise the tube when no longer needed.`,
            ar: `المرضى المحتاجون لمنفذ تغذية معرّضون أصلاً لـ<strong>سوء الالتئام (سوء التغذية)</strong>؛ و<strong>الستيرويدات بجرعات عالية/العلاج الكيميائي</strong> يزيدان التعقيد، و<strong>المرضى مفرطو النشاط/الهاذون/المهتاجون</strong> أعلى خطراً للنزع (مضادّ استطباب <em>نسبي</em>). وللمهتاجين عاليي الخطورة، قد يقلّل وضع <strong>مثبّتات T (T-fasteners)</strong> انتقائياً المراضةَ إن حدث نزع مبكر (يمكن استبدال الأنبوب دون استعجال). وبدلاً من ذلك تضع بعض المراكز <strong>أنابيب PEG غير قابلة للنزع</strong> في هذه الفئات — خطر نزعٍ أقل يستلزم فتح بطن، لكن <strong>معدّلات أعلى من الدِّعامة المدفونة (buried bumper) واختلاطات النسج الرخوة</strong>، مع عيب الحاجة لإجراء تنظيري ثانٍ لاستئصال الأنبوب عند انتفاء الحاجة.`
          }
        }
      ]
    },

    /* ===================== 10) تنظير القصبات ===================== */
    {
      id: 'bronch',
      title: { en: 'Bronchoscopy', ar: 'تنظير القصبات' },
      intro: { en: 'Source: Sabiston 22e, Ch.47 — Bronchoscopy (indications, single- vs reusable scopes, risks) + Summary.', ar: 'المصدر: Sabiston ط22، فصل 47 — تنظير القصبات (الاستطبابات، المناظير وحيدة/معادة الاستعمال، المخاطر) + الخلاصة.' },
      blocks: [
        {
          type: 'paragraph',
          html: {
            en: `Fiberoptic bronchoscopy in critical care serves both <strong>diagnostic and therapeutic</strong> purposes.`,
            ar: `يخدم تنظير القصبات بالألياف الضوئية في العناية الحرجة غرضين <strong>تشخيصياً وعلاجياً</strong>.`
          }
        },
        {
          type: 'compare-grid', hy: '★ استطبابات التنظير — علاجية مقابل تشخيصية',
          columns: [
            { title: { en: 'Therapeutic indications', ar: 'استطبابات علاجية' }, variant: 'info', items: [
              { en: 'Insertion of an endotracheal tube', ar: 'إدخال أنبوب رغامي' },
              { en: 'Removal of inadvertently aspirated foreign bodies', ar: 'إزالة أجسام غريبة مُستنشَقة عَرَضاً' },
              { en: 'Removal of mucous plugs', ar: 'إزالة السدادات المخاطية' },
              { en: 'Reversal of atelectasis in ventilated patients', ar: 'حلّ الانخماص في المرضى المهوَّين' },
              { en: 'Suctioning thick, tenacious secretions', ar: 'شفط المفرزات الكثيفة اللزجة' },
              { en: 'Diagnosis of obstructive pneumonia', ar: 'تشخيص ذات الرئة الانسدادية' }
            ]},
            { title: { en: 'Diagnostic use', ar: 'الاستعمال التشخيصي' }, variant: 'success', items: [
              { en: 'Most common use: obtaining pulmonary specimens to diagnose/manage pneumonia', ar: 'الأشيع: الحصول على عيّنات رئوية لتشخيص/تدبير ذات الرئة' },
              { en: 'Quantitative cultures eliminate the pneumonia diagnosis in nearly 50% with clinical signs', ar: 'الزروع الكمّية تنفي تشخيص ذات الرئة في نحو 50% ممّن لديهم علامات سريرية' },
              { en: 'They decrease inappropriate antibiotic use', ar: 'وتقلّل الاستخدام غير المناسب للصادّات' },
              { en: 'They improve mortality vs. nonquantitative techniques', ar: 'وتحسّن الوفيات مقابل التقنيات غير الكمّية' },
              { en: 'Culture techniques should be standardized', ar: 'وينبغي توحيد تقنيات الزرع' }
            ]}
          ]
        },
        {
          type: 'card', hy: '★ مناظير وحيدة الاستعمال (SFB) مقابل معادة الاستعمال (RFB)',
          title: { en: 'Single-use (SFB) vs. reusable (RFB) flexible scopes', ar: 'المناظير المرنة وحيدة الاستعمال (SFB) مقابل معادة الاستعمال (RFB)' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>RFBs</strong> have long been central to pulmonary diagnosis/treatment, but carry limitations: <strong>cross-infection risk (~2.8%)</strong>, high maintenance cost, and long decontamination waits.', ar: '<strong>المناظير المعادة (RFB)</strong> محورية منذ زمن في التشخيص/العلاج الرئوي، لكنها تحمل قيوداً: <strong>خطر عدوى متصالبة (~2.8%)</strong>، وكلفة صيانة عالية، وانتظاراً طويلاً للتطهير.' },
              { en: '<strong>The Ambu company invented the first SFB in 2009.</strong> The chief benefit of SFBs is <strong>avoiding cross-infection</strong>; they are <strong>portable, easy to set up, and need no endoscopy staff or large bronchoscopy tower</strong>. Use widened during the COVID-19 pandemic.', ar: '<strong>ابتكرت شركة Ambu أول منظار وحيد الاستعمال عام 2009.</strong> وفائدتها الكبرى <strong>تجنّب العدوى المتصالبة</strong>؛ وهي <strong>محمولة سهلة التجهيز ولا تحتاج كادر تنظير أو برجاً ضخماً للتنظير</strong>. واتّسع استخدامها خلال جائحة كوفيد-19.' },
              { en: 'In a prospective controlled study of 45 patients undergoing bronchoscopic biopsy (He et al.), <strong>SFBs were noninferior to RFBs</strong> for routine bronchoscopy, bronchoalveolar lavage, and biopsy.', ar: 'في دراسة مضبوطة مستقبلية لـ45 مريضاً خضعوا لخزعة تنظيرية (He وزملاؤه)، كانت <strong>المناظير وحيدة الاستعمال غير أدنى من المعادة</strong> في التنظير الروتيني والغسل القصبي السنخي والخزعة.' }
            ]}
          ]
        },
        {
          type: 'info-box', variant: 'danger', hy: '★★ مخاطر تنظير القصبات',
          html: {
            en: `<strong>Sedation-related risk:</strong> in a non-intubated patient, conscious-sedation medications can cause <strong>depressed mental status → hypoventilation, airway vulnerability, and aspiration</strong>. <strong>Procedure-related risks:</strong> pneumothorax, hypoxia, airway hyperreactivity, pulmonary hemorrhage, loss of pulmonary reserve in patients on high ventilator settings, and systemic hypotension or hypertension.`,
            ar: `<strong>الخطر المتعلّق بالتركين:</strong> في المريض غير المنبَّب، قد تسبّب أدوية التركين الواعي <strong>اضطراب وعي → نقص تهوية وهشاشة الطريق الهوائي واستنشاقاً</strong>. <strong>المخاطر المتعلّقة بالإجراء:</strong> استرواح الصدر، نقص الأكسجة، فرط استجابة الطريق الهوائي، نزف رئوي، فقد الاحتياطي الرئوي في المرضى على إعدادات تهوية عالية، وهبوط أو ارتفاع ضغط جهازي.`
          }
        },
        {
          type: 'card', hy: '★ الخلاصة',
          title: { en: 'Chapter summary', ar: 'خلاصة الفصل' },
          blocks: [
            { type: 'paragraph', html: {
              en: `Given rising demand for OR resources, leveraging the <strong>nimbler ICU environment</strong> — with properly supported personnel and clear protocols — can enhance patient-care throughput. With attention to <strong>patient selection</strong>, the core bedside operations — <strong>laparotomy for acute abdominal pathology, tracheostomy, percutaneous endoscopic feeding access, and bronchoscopy</strong> — have become <strong>reliable, safe, and common</strong> ICU practices worldwide.`,
              ar: `بالنظر إلى تصاعد الطلب على موارد غرفة العمليات، فإن استثمار <strong>بيئة العناية الأكثر مرونة</strong> — بكوادر مدعومة جيداً وبروتوكولات واضحة — يمكن أن يرفع إنتاجية رعاية المرضى. ومع العناية بـ<strong>انتقاء المرضى</strong>، صارت العمليات السريرية الأساسية — <strong>فتح البطن للمرض البطني الحاد، وفغر الرغامى، ومنفذ التغذية التنظيري عبر الجلد، وتنظير القصبات</strong> — ممارساتٍ <strong>موثوقة وآمنة وشائعة</strong> في وحدات العناية حول العالم.`
            }}
          ]
        }
      ]
    },

    /* ===================== 11) إجراءات سريرية مساعدة وللتحكّم بالأضرار ===================== */
    {
      id: 'adjuncts',
      title: { en: 'Adjunct & Damage-Control Bedside Procedures', ar: 'إجراءات السرير المساعدة وللتحكّم بالأضرار' },
      intro: { en: 'Source: Sabiston 22e, Ch.47 — the additional procedures the chapter lists as bedside-appropriate (IVC filter, ECMO initiation, fasciotomy, external fixation, debridement, diagnostic laparoscopy, percutaneous drainage), expanded with board-relevant rationale.', ar: 'المصدر: Sabiston ط22، فصل 47 — الإجراءات الإضافية التي يعدّها الفصل مناسبة للسرير (مرشّح الأجوف، بدء ECMO، بضع اللفافة، التثبيت الخارجي، التنضير، تنظير البطن التشخيصي، التصريف عبر الجلد)، موسّعةً بمبرّر مفيد للبورد.' },
      blocks: [
        {
          type: 'info-box', hy: '★ لماذا فصلٌ خاص بهذه الإجراءات؟',
          html: {
            en: `Beyond laparotomy, tracheostomy, PEG, and bronchoscopy, Sabiston Ch.47 explicitly names a cluster of procedures that <strong>migrate to the ICU bedside</strong> — some <em>routinely</em> (IVC filter, percutaneous drainage, ECMO cannulation) and some <em>only in the unstable patient who cannot be transported</em> (debridement, external fixation, fasciotomy, amputation, diagnostic laparoscopy). The text lists these without a long discussion; the high-yield exam point is simply <strong>which ones are bedside-appropriate and the single reason each qualifies</strong> — low complexity, time-criticality, or transport being unsafe.`,
            ar: `إلى جانب فتح البطن وفغر الرغامى وPEG وتنظير القصبات، يذكر Sabiston فصل 47 صراحةً مجموعة إجراءات <strong>تنتقل إلى سرير العناية</strong> — بعضها <em>روتينياً</em> (مرشّح الأجوف، التصريف عبر الجلد، تقنية ECMO) وبعضها <em>فقط في المريض غير المستقر المتعذّر نقله</em> (التنضير، التثبيت الخارجي، بضع اللفافة، البتر، تنظير البطن التشخيصي). ويوردها النصّ دون نقاش مطوّل؛ والنقطة الامتحانية المفيدة هي ببساطة <strong>أيُّها مناسب للسرير والسبب الواحد لتأهّله</strong> — قلّة التعقيد، أو ضيق الوقت، أو كون النقل غير آمن.`
          }
        },
        {
          type: 'table', hy: '★★ خريطة الإجراءات المساعدة عند السرير — السبب والقيد',
          caption: { en: 'Bedside adjunct procedures: why bedside & key caveat', ar: 'الإجراءات المساعدة عند السرير: لماذا السرير والقيد الأساسي' },
          headers: [
            { en: 'Procedure', ar: 'الإجراء' },
            { en: 'Why it fits the bedside', ar: 'لماذا يناسب السرير' },
            { en: 'Key caveat / board pearl', ar: 'القيد / لؤلؤة البورد' }
          ],
          rows: [
            [
              { en: 'IVC filter placement', ar: 'وضع مرشّح الوريد الأجوف السفلي' },
              { en: 'Low-complexity, image-guided (fluoroscopy or IVUS); spares transport in a patient with VTE and a contraindication to anticoagulation', ar: 'منخفض التعقيد، موجَّه بالتصوير (تنظير وميضي أو IVUS)؛ يوفّر النقل في مريض بانصمام وريدي مع مضادّ استطباب للتمييع' },
              { en: 'Bedside placement classically uses intravascular ultrasound (IVUS) to confirm infrarenal position without moving the patient to IR', ar: 'الوضع السريري يستخدم كلاسيكياً الأمواج فوق الصوتية داخل الوعاء (IVUS) لتأكيد الموضع تحت الكلوي دون نقل المريض للأشعة التداخلية' }
            ],
            [
              { en: 'Initiation of ECMO / extracorporeal life support', ar: 'بدء ECMO / دعم الحياة خارج الجسم' },
              { en: 'Often the only option in cardiopulmonary collapse too unstable to move; cannulation can be done at the bedside (covered in its own chapter)', ar: 'غالباً الخيار الوحيد في الانهيار القلبي الرئوي الأشدّ من أن يُنقل؛ ويمكن إجراء التقنية عند السرير (له فصل مستقلّ)' },
              { en: 'A recognized routine bedside procedure in the chapter; later tracheostomy on ECMO is feasible but bleeding-prone — see Tracheostomy', ar: 'إجراء سريري روتيني معترَف به في الفصل؛ وفغر الرغامى لاحقاً على ECMO ممكن لكنه ميّال للنزف — راجع فغر الرغامى' }
            ],
            [
              { en: 'Percutaneous drainage', ar: 'التصريف عبر الجلد' },
              { en: 'Image-guided drain of an abscess/collection; minimally invasive source control without an OR', ar: 'تصريف موجَّه بالتصوير لخرّاج/تجمّع؛ ضبط مصدر قليل التداخل دون غرفة عمليات' },
              { en: 'A staple of bedside source control; complements — and may defer — open laparotomy', ar: 'ركيزة في ضبط المصدر عند السرير؛ يكمّل فتح البطن وقد يؤجّله' }
            ],
            [
              { en: 'Soft-tissue / wound irrigation & debridement', ar: 'إرواء وتنضير النسج الرخوة/الجروح' },
              { en: 'Done at the bedside in the unstable patient; serial washouts for infected/necrotic tissue', ar: 'يُجرى عند السرير في المريض غير المستقر؛ غسلات متسلسلة للنسج المتعفّنة/المتموّتة' },
              { en: 'For necrotizing soft-tissue infection, definitive wide excision still belongs in the OR when transport is safe', ar: 'في العدوى النسيجية النخرية يبقى الاستئصال الواسع النهائي في غرفة العمليات متى أمكن النقل بأمان' }
            ],
            [
              { en: 'Orthopedic external fixation (damage-control orthopedics)', ar: 'التثبيت العظمي الخارجي (جراحة عظمية للتحكّم بالأضرار)' },
              { en: 'Rapid temporary skeletal stabilization in the unstable polytrauma patient to limit ongoing hemorrhage and pain', ar: 'تثبيت هيكلي مؤقّت سريع في مريض الرضّ المتعدّد غير المستقر للحدّ من النزف المستمرّ والألم' },
              { en: 'A "temporize now, fix definitively later" strategy — mirrors damage-control laparotomy logic', ar: 'استراتيجية «جسّر الآن وأصلِح نهائياً لاحقاً» — تماثل منطق فتح البطن للتحكّم بالأضرار' }
            ],
            [
              { en: 'Fasciotomy', ar: 'بضع اللفافة' },
              { en: 'Time-critical limb salvage for compartment syndrome; delay risks irreversible muscle/nerve loss, so it is done wherever the patient is', ar: 'إنقاذ طرف حرج التوقيت لمتلازمة الحجيرة؛ التأخير يخاطر بفقد عضلي/عصبي لا رجعة فيه، فيُجرى حيثما كان المريض' },
              { en: 'The extremity analogue of decompressive laparotomy — decompress the compartment, do not wait for the OR', ar: 'نظير فتح البطن المُخفِّف في الطرف — خفّف ضغط الحجيرة ولا تنتظر غرفة العمليات' }
            ],
            [
              { en: 'Amputation', ar: 'البتر' },
              { en: 'Damage-control amputation of a mangled, nonviable, or septic-source limb in a patient too unstable for the OR', ar: 'بتر للتحكّم بالأضرار لطرف مهروس أو غير حيّ أو مصدر إنتان في مريض أشدّ من أن يُنقل للعمليات' },
              { en: 'A life-over-limb decision; bedside guillotine amputation controls a septic/hemorrhagic source, with formal closure later', ar: 'قرار «الحياة قبل الطرف»؛ البتر المقصلي السريري يضبط مصدراً إنتانياً/نزفياً، مع إغلاق رسمي لاحق' }
            ],
            [
              { en: 'Diagnostic laparoscopy', ar: 'تنظير البطن التشخيصي' },
              { en: 'Bedside look to confirm/exclude intra-abdominal pathology (e.g., suspected ischemia) when transport is hazardous', ar: 'نظرة سريرية لتأكيد/نفي مرض بطني (مثل اشتباه إقفار) حين يكون النقل خطِراً' },
              { en: 'Can avert a negative full laparotomy in the unstable patient; listed as an unstable-patient bedside option', ar: 'قد يجنّب فتح بطن كامل سلبي في المريض غير المستقر؛ مُدرَج كخيار سرير للمريض غير المستقر' }
            ]
          ]
        },
        {
          type: 'info-box', variant: 'success', hy: '★ المبدأ الجامع',
          html: {
            en: `Notice the common thread: each adjunct either is <strong>low-complexity and image-guided</strong> (IVC filter, percutaneous drainage), or is <strong>so time-critical that waiting for the OR causes harm</strong> (fasciotomy, ECMO, damage-control amputation/external fixation). When the procedure is <em>complex, bloody, prosthetic-dependent, or lengthy</em>, the balance swings back to the OR — exactly the selection criteria from the Patient-Selection section.`,
            ar: `لاحظ الخيط المشترك: كل إجراء مساعد إمّا <strong>منخفض التعقيد وموجَّه بالتصوير</strong> (مرشّح الأجوف، التصريف عبر الجلد)، أو <strong>حرج التوقيت لدرجة أن انتظار غرفة العمليات يسبّب الأذى</strong> (بضع اللفافة، ECMO، البتر/التثبيت الخارجي للتحكّم بالأضرار). أمّا حين يكون الإجراء <em>معقّداً أو نزّافاً أو معتمِداً على طُعم صنعي أو طويلاً</em> فترجح الكفّة ثانيةً لغرفة العمليات — وهي تماماً معايير الانتقاء من قسم انتقاء المرضى.`
          }
        },
        {
          type: 'card', highlight: true, hy: '★★ لآلئ الأرقام عالية المردود — مراجعة سريعة',
          title: { en: 'High-yield numbers — rapid board review', ar: 'لآلئ الأرقام عالية المردود — مراجعة بورد سريعة' },
          blocks: [
            { type: 'list', style: 'fancy', items: [
              { en: '<strong>PDT peri-procedural mortality &lt; 0.2%</strong>; in the &gt;3000-case bedside series: <strong>major complications 0.15%</strong>, mortality <strong>&lt; 0.1%</strong>.', ar: '<strong>وفيات PDT حول الإجراء &lt; 0.2%</strong>؛ وفي سلسلة &gt;3000 حالة سريرية: <strong>اختلاطات كبرى 0.15%</strong>، ووفيات <strong>&lt; 0.1%</strong>.' },
              { en: 'Offer tracheostomy when risk of <strong>extubation failure/airway-loss death is &lt; 1 in 1000</strong>.', ar: 'اعرض فغر الرغامى حين يكون خطر <strong>وفاة فشل النزع/فقد الطريق &lt; 1 لكل 1000</strong>.' },
              { en: 'Medical-ICU early-vs-late RCT: mortality <strong>32% vs 62%</strong>, pneumonia <strong>5% vs 25%</strong>; largest UK RCT (&gt;900 pts): <strong>no mortality difference</strong>, and <strong>&gt;50% of "late" never needed a trach</strong>.', ar: 'تجربة العناية الباطنية الباكر مقابل المتأخّر: وفيات <strong>32% مقابل 62%</strong>، ذات رئة <strong>5% مقابل 25%</strong>؛ وأكبر تجربة بريطانية (&gt;900 مريض): <strong>لا فرق في الوفيات</strong>، و<strong>&gt;50% من «المتأخّر» لم يحتاجوا فغراً</strong>.' },
              { en: 'Serious tracheal stenosis after PDT <strong>~6%</strong> (early, subglottic); <strong>subclinical stenosis in 40%</strong>.', ar: 'تضيّق رغامي خطير بعد PDT <strong>~6%</strong> (باكر، تحت مزماري)؛ و<strong>تضيّق تحت سريري في 40%</strong>.' },
              { en: 'ACS = grade <strong>III (21–25)</strong> or <strong>IV (&gt;25 mmHg)</strong> + new organ dysfunction; bladder pressure <strong>&gt;25 mmHg</strong> suspicious; inject <strong>25 mL</strong> saline.', ar: 'ACS = درجة <strong>III (21–25)</strong> أو <strong>IV (&gt;25 ملم زئبق)</strong> + خلل عضوي جديد؛ ضغط مثانة <strong>&gt;25 ملم زئبق</strong> مريب؛ احقن <strong>25 مل</strong> محلول ملحي.' },
              { en: 'Emergent resuscitative bedside laparotomy mortality <strong>&gt; 50%</strong>.', ar: 'وفيات فتح البطن الإنعاشي الإسعافي السريري <strong>&gt; 50%</strong>.' },
              { en: 'PEG: feeding usually after <strong>12–24 h</strong> (protocolized as early as <strong>4 h</strong>); free intraperitoneal air may persist <strong>up to 4 weeks</strong>; dislodgement before <strong>10–14 days</strong> = surgical emergency; class III obesity = <strong>BMI &gt; 40</strong>.', ar: 'PEG: التغذية عادةً بعد <strong>12–24 سا</strong> (وببروتوكول حتى <strong>4 سا</strong>)؛ والهواء الحر داخل الصفاق قد يستمرّ <strong>حتى 4 أسابيع</strong>؛ والنزع قبل <strong>10–14 يوماً</strong> = طارئ جراحي؛ سمنة الصنف III = <strong>BMI &gt; 40</strong>.' },
              { en: 'Bronchoscopy: reusable-scope cross-infection <strong>~2.8%</strong>; quantitative cultures exclude pneumonia in <strong>~50%</strong> with clinical signs; first single-use scope <strong>(Ambu, 2009)</strong>.', ar: 'تنظير القصبات: عدوى متصالبة بالمنظار المعاد <strong>~2.8%</strong>؛ والزروع الكمّية تنفي ذات الرئة في <strong>~50%</strong> ممّن لديهم علامات؛ وأول منظار وحيد الاستعمال <strong>(Ambu، 2009)</strong>.' }
            ]}
          ]
        }
      ]
    }
  ],

  quizMeta: {
    title: 'بنك أسئلة — إجراءات العمليات في العناية المشددة (فصل 47)',
    intro: 'أسئلة شاملة على كامل فصل 47 (Sabiston). اختر الإجابة ليظهر التفسير.'
  },
  quiz: [
    {
      type: 'اختيار من متعدد', category: 'المبرّر',
      q: 'ما الفائدة الرئيسية لإجراء عملية مُنتقاة عند سرير العناية المشددة بدل غرفة العمليات؟',
      options: [
        'لأن السرير بيئة أكثر تعقيماً من غرفة العمليات',
        'لتجنّب مخاطر نقل المريض الحرج غير المستقر مع توفير الكلفة والمرونة في الجدولة',
        'لإلغاء الحاجة للموافقة المستنيرة والمراقبة',
        'لأن السرير لا يحتاج كوادر تخدير إطلاقاً'
      ],
      correct: 1,
      exp: 'إجراءات السرير تحدّ من خطر نقل المريض غير المستقر (نزع أنبوب، انزياح خطوط، تدهور دموي)، وتسهّل التوقيت والجدولة، وتُخفّف الضغط عن غرف العمليات، وتقلّل الكلفة — وقد تكون منقذة للحياة في غير القابل للنقل. لكنها تتطلّب نفس معايير التعقيم والمراقبة والموافقة.'
    },
    {
      type: 'صح/خطأ', category: 'انتقاء المرضى',
      q: 'لا توجد تجارب معشّاة، وعدد قليل من المراجعات الاسترجاعية فقط، يحدّد المرضى والإجراءات المناسبة لجراحة السرير.',
      options: ['صح', 'خطأ'],
      correct: 0,
      exp: 'صح. القاعدة الدليلية ضعيفة؛ لا توجد دراسات معشّاة وقليل من المراجعات الاسترجاعية. لذا يعتمد الأمان والفعالية على الخبرة المحلية واتّساق ممارسات الأمان، ومعظم العمليات الكبرى تبقى في غرفة العمليات.'
    },
    {
      type: 'اختيار من متعدد', category: 'موارد العمليات للسرير',
      q: 'أيُّ دور من أدوار غرفة العمليات هو الأصعب نقلاً إلى بيئة العناية المشددة؟',
      options: [
        'الممرض الجوّال (circulating nurse)',
        'مقدّم التخدير',
        'ممرض/فنّي التعقيم (scrub nurse/technician)',
        'الطبيب المكثّف'
      ],
      correct: 2,
      exp: 'أدوار الممرض الجوّال ومقدّم التخدير يملؤها فريق العناية (ممرض، معالج تنفّسي، مكثّف). أمّا الدور الوحيد الصعب نقله فهو ممرض/فنّي التعقيم — ويُسدّ بممرض «دعم إجرائي» مخصّص يقلّل التباين ويحسّن الالتزام بالإرشادات.'
    },
    {
      type: 'اختيار من متعدد', category: 'الأمان',
      q: 'برنامج منظمة الصحة العالمية «الجراحة الآمنة تنقذ الأرواح» يتضمّن كم هدفاً للأمان في إرشادات 2009؟',
      options: ['5 أهداف', '7 أهداف', '10 أهداف', '12 هدفاً'],
      correct: 2,
      exp: '10 أهداف، منها: المريض/الموضع الصحيح، منع أذية التخدير، الاستعداد لفقد الطريق الهوائي والنزف الكبير، تقليل عدوى الموضع، منع بقاء الأدوات والإسفنجات، تأمين العيّنات، التواصل الفعّال، والترصّد الروتيني للنتائج.'
    },
    {
      type: 'اختيار من متعدد', category: 'البطن المفتوح',
      q: 'بحسب Box 47.1، متى تُستطبّ الصادّات قبل العملية في فتح البطن السريري؟',
      options: [
        'في كل فتح بطن سريري دائماً',
        'فقط إذا كان سيُحدَث جرح جراحي جديد (مثل سيفازولين 1–2 غ وريدياً)',
        'لا تُستطبّ أبداً في إجراءات السرير',
        'فقط إذا كان المريض على ECMO'
      ],
      correct: 1,
      exp: 'بحسب البروتوكول، الصادّات قبل العملية مُستطبَبة فقط إذا كان سيُحدَث جرح جراحي جديد (cefazolin/Ancef 1–2 غ وريدياً). أمّا إعادة استكشاف بطن مفتوح سابقاً للغسل فلا تستلزم صادّات وقائية بالضرورة.'
    },
    {
      type: 'اختيار من متعدد', category: 'الحجيرة البطنية',
      q: 'كيف تُعرَّف متلازمة الحجيرة البطنية (ACS)؟',
      options: [
        'أي ارتفاع في الضغط داخل البطن بمفرده',
        'ضغط داخل بطني درجة III (21–25) أو IV (>25 ملم زئبق) مع خلل عضوي حديث البدء',
        'حبن كبير دون خلل عضوي',
        'ضغط مثانة أقل من 10 ملم زئبق'
      ],
      correct: 1,
      exp: 'ACS = ضغط داخل بطني مرتفع بشكل ملحوظ (درجة III: 21–25، أو IV: >25 ملم زئبق) مقترن بخلل عضوي جديد البدء → يستطبّ تخفيف الضغط بفتح البطن. وقد تكون أوّلية (داخل بطنية) أو ثانوية (وذمة أمعاء وسوائل من إنعاش مرض خارج بطني).'
    },
    {
      type: 'اختيار من متعدد', category: 'الحجيرة البطنية',
      q: 'المعيار الذهبي لقياس الضغط داخل البطن، وكمية المحلول الملحي المحقونة في المثانة، هما:',
      options: [
        'قياس مباشر بإبرة بطنية، 100 مل',
        'ضغط المثانة عبر قثطار Foley، حقن 25 مل محلول ملحي معقّم',
        'الضغط الوريدي المركزي، 50 مل',
        'التصوير الطبقي، دون حقن'
      ],
      correct: 1,
      exp: 'القياس غير المباشر لضغط المثانة عبر قثطار داخل المثانة (Foley) هو المعيار الذهبي: تُقفل أنبوبة التصريف وتُوصَل بصمام ثلاثي، يُصفَّر النظام، ثم يُحقَن 25 مل محلول ملحي معقّم. وضغط >25 ملم زئبق مريب جداً بـ ACS. مضاد الاستطباب: رضّ المثانة، المثانة العصبية، ورم دموي حوضي.'
    },
    {
      type: 'اختيار من متعدد', category: 'البطن المفتوح',
      q: 'معدّل الوفيات التقريبي المرتبط بفتح البطن الإسعافي عند السرير في المريض الحرج جداً هو:',
      options: ['أقل من 5%', 'نحو 15%', 'نحو 30%', 'أكثر من 50%'],
      correct: 3,
      exp: 'فتح البطن الإسعافي السريري (الإنعاشي) في المريض ذي عدم الاستقرار القلبي الرئوي الشديد يحمل وفيات تتجاوز 50% — معلومة مهمّة في إرشاد العائلات قبل التدخّل.'
    },
    {
      type: 'اختيار من متعدد', category: 'فغر الرغامى',
      q: 'أيٌّ مما يلي صحيح بخصوص فغر الرغامى في المريض الحرج؟',
      options: [
        'إجراء جراحي نادر في مرضى التهوية المطوّلة',
        'أشيع إجراء جراحي في المرضى المحتاجين تهويةً آلية مطوّلة، وتقريباً كل مضادات استطبابه نسبية ومؤقّتة',
        'مضاداته كلها مطلقة ودائمة',
        'لا يمكن إجراؤه عند السرير إطلاقاً'
      ],
      correct: 1,
      exp: 'فغر الرغامى هو أشيع إجراء جراحي في مرضى التهوية المطوّلة. واستطباباته ثلاثة: انسداد طريق علوي، تهوية مطوّلة، حالة عصبية تمنع النزع الآمن. وتقريباً كل مضادات الاستطباب نسبية ومعظمها مؤقّت (مثل PEEP >10، FiO₂ >50%، جراحة رقبة <7 أيام).'
    },
    {
      type: 'اختيار من متعدد', category: 'فغر الرغامى',
      q: 'بمقارنة فغر الرغامى التوسيعي عبر الجلد (PDT) بالفغر الجراحي القياسي في غرفة العمليات، فإن PDT:',
      options: [
        'يزيد عدوى الجرح والنزف',
        'يُرجّح انخفاض عدوى الجرح والنزف ذي الأهمية السريرية وهو أوفر كلفةً، ووفياته حول الإجراء <0.2%',
        'وفياته حول الإجراء تتجاوز 10%',
        'لا يمكن إجراؤه في المرضى البدينين'
      ],
      correct: 1,
      exp: 'وصف Ciaglia الـPDT الانتقائي عام 1985. ومقابل الفغر الجراحي يُرجّح انخفاض عدوى الجرح والنزف، وهو أوفر كلفةً، ووفياته حول الإجراء <0.2% (وسلسلة >3000 إجراء سريري: اختلاط كبير 0.15%، وفيات <0.1%، آمن حتى في السمنة العالية). يُفكَّر بالفغر حين يكون خطر الوفاة من فشل النزع <1/1000.'
    },
    {
      type: 'اختيار من متعدد', category: 'فغر الرغامى',
      q: 'لتجنّب فقد الطريق الهوائي والنزع العَرَضي أثناء فغر الرغامى عبر الجلد، يُنصح بإحدى تقنيتين هما:',
      options: [
        'التوجيه بالتنظير القصبي أو تقنية نصف مفتوحة بتسليخ كليل حتى الرغامى الأمامية',
        'إعطاء صادّات وريدية فقط',
        'رفع الـPEEP إلى أعلى قيمة ممكنة',
        'نزع الأنبوب الرغامي كلياً قبل البدء'
      ],
      correct: 0,
      exp: 'يُستخدَم التوجيه بالتنظير القصبي أو التقنية نصف المفتوحة (تسليخ كليل حتى الرغامى الأمامية) لضمان الوضع الصحيح وتجنّب النزع العَرَضي. لكن التنظير لا يُلغي الأذيات الرغامية الشديدة؛ والكادر الخبير والأمواج فوق الصوتية قبل الإجراء تساعد على خفض النزف وعدد الوخزات خصوصاً في البدينين.'
    },
    {
      type: 'اختيار من متعدد', category: 'PEG',
      q: 'مَن وصف فغر المعدة التنظيري عبر الجلد (PEG) أول مرة، وبأي تقنية، وفي أي عام؟',
      options: [
        'Ciaglia، تقنية التوسيع، 1985',
        'Gauderer وزملاؤه، تقنية «السحب» (pull)، 1980',
        'Janzekovic، تقنية الدفع، 1970',
        'Ambu، تقنية المُدخِل، 2009'
      ],
      correct: 1,
      exp: 'وصف Gauderer وزملاؤه PEG عام 1980 بتقنية «السحب» (pull)، وهي الأشيع لاعتمادها تقريباً بلا خيوط. أمّا تقنيتا «الدفع» والمُدخِل فتحتاجان خيوط تثبيت. (Ciaglia يخصّ PDT عام 1985، وAmbu تخصّ المنظار وحيد الاستعمال 2009.)'
    },
    {
      type: 'اختيار من متعدد', category: 'PEG',
      q: 'انزياح أنبوب PEG أو تنخّر الدِّعامة الداخلية عبر جدار المعدة (buried bumper) قبل تشكّل المسار الليفي (أول 10–14 يوماً) يُعدّ:',
      options: [
        'حالة سليمة لا تحتاج تدخّلاً',
        'طارئاً جراحياً لأن المحتويات المعدية تنسكب في الصفاق ويلزم إغلاق جراحي للفغرة',
        'يُعالَج دائماً بالصادّات فقط',
        'يُنتظَر زواله تلقائياً خلال 4 أسابيع'
      ],
      correct: 1,
      exp: 'قبل نضج المسار الليفي (10–14 يوماً) يكون النزع/الانزياح طارئاً جراحياً لأن المحتويات المعدية تنسكب في الصفاق → يلزم إغلاق جراحي للفغرة. والوقاية: تسجيل موضع الأنبوب عند الجلد فور الوضع، وأربطة تحدّ من الشدّ. (الهواء الحر داخل الصفاق شائع بعد PEG ويستمرّ حتى 4 أسابيع لكنه لا يُفترَض سليماً ابتداءً.)'
    },
    {
      type: 'اختيار من متعدد', category: 'PEG',
      q: 'أيٌّ مما يلي يُعدّ مضادّ استطباب (مطلق/قوي) لوضع PEG؟',
      options: [
        'فتح بطن سابق أو حديث',
        'وجود تحويلة بطينية صفاقية',
        'كبت مناعي شديد (تعداد كريات بيض < 1)، أو حبن كبير، أو بقاء متوقّع < 4 أسابيع',
        'السمنة الخفيفة'
      ],
      correct: 2,
      exp: 'المضادات القوية تشمل: غياب الوصول التنظيري، حبن كبير، اعتلال تخثّر شديد، انسداد مخرج المعدة/استئصال معدي/مجازة، بقاء < 4 أسابيع، تعذّر تقريب الجدارين، وكبت مناعي شديد (WBC < 1). أمّا فتح البطن السابق والتحويلة البطينية الصفاقية فليسا مضادّي استطباب (مع فاصل زمني للتحويلة/قثطار التحال).'
    },
    {
      type: 'اختيار من متعدد', category: 'تنظير القصبات',
      q: 'بخصوص تنظير القصبات التشخيصي في العناية، الزروع الكمّية عبر المنظار المرن:',
      options: [
        'تؤكّد دائماً تشخيص ذات الرئة',
        'تنفي تشخيص ذات الرئة في نحو 50% ممّن لديهم علامات سريرية، وتقلّل الصادّات غير المناسبة وتحسّن الوفيات',
        'تزيد الاستخدام غير المناسب للصادّات',
        'لا قيمة لها مقارنةً بالتقنيات غير الكمّية'
      ],
      correct: 1,
      exp: 'الزروع الكمّية المأخوذة بالتنظير المرن تنفي ذات الرئة في نحو 50% ممّن لديهم علامات سريرية، وتقلّل الاستخدام غير المناسب للصادّات، وتحسّن الوفيات مقابل التقنيات غير الكمّية. وينبغي توحيد تقنيات الزرع.'
    },
    {
      type: 'اختيار من متعدد', category: 'تنظير القصبات',
      q: 'الميزة الكبرى للمنظار المرن وحيد الاستعمال (SFB) مقارنةً بالمعاد الاستعمال (RFB) هي:',
      options: [
        'دقّة تشخيصية أعلى بكثير',
        'تجنّب العدوى المتصالبة (خطرها في المعاد ~2.8%)، مع كونه محمولاً وسهل التجهيز',
        'كلفة صيانة أعلى',
        'حاجته لبرج تنظير ضخم وكادر تنظير كامل'
      ],
      correct: 1,
      exp: 'المنظار وحيد الاستعمال (ابتكرته Ambu 2009) يتجنّب العدوى المتصالبة (خطرها في المعاد ~2.8%)، وهو محمول سهل التجهيز ولا يحتاج كادر تنظير أو برجاً ضخماً، واتّسع استخدامه في جائحة كوفيد. وأظهرت دراسة (He وزملاؤه، 45 مريضاً) أنه غير أدنى من المعاد في التنظير والغسل القصبي السنخي والخزعة.'
    },
    {
      type: 'اختيار من متعدد', category: 'تنظير القصبات',
      q: 'أيٌّ مما يلي من المخاطر المباشرة المتعلّقة بإجراء تنظير القصبات نفسه (لا بالتركين)؟',
      options: [
        'استرواح الصدر ونقص الأكسجة والنزف الرئوي وفقد الاحتياطي الرئوي وهبوط/ارتفاع الضغط',
        'متلازمة الدِّعامة المدفونة (buried bumper)',
        'متلازمة الحجيرة البطنية',
        'التضيّق الرغامي تحت المزماري'
      ],
      correct: 0,
      exp: 'مخاطر الإجراء نفسه: استرواح الصدر، نقص الأكسجة، فرط استجابة الطريق الهوائي، النزف الرئوي، فقد الاحتياطي الرئوي (على إعدادات تهوية عالية)، وهبوط/ارتفاع ضغط جهازي. أمّا الخطر المتعلّق بالتركين فهو اضطراب الوعي → نقص تهوية واستنشاق في غير المنبَّب.'
    },
    {
      type: 'اختيار من متعدد', category: 'إجراءات مساعدة',
      q: 'أيٌّ من الإجراءات التالية يذكره الفصل كإجراء يُجرى روتينياً عند سرير العناية المشددة؟',
      options: [
        'الجراحة القلبية المفتوحة',
        'وضع مرشّح الوريد الأجوف السفلي (IVC filter) وبدء ECMO والتصريف عبر الجلد',
        'زرع المفاصل الصنعية الكبيرة',
        'استئصال المريء'
      ],
      correct: 1,
      exp: 'يَعُدّ الفصل وضع مرشّح الأجوف السفلي وبدء دعم الحياة خارج الجسم (ECMO) والتصريف عبر الجلد من الإجراءات التي تُجرى روتينياً عند السرير — لأنها منخفضة التعقيد/موجَّهة بالتصوير أو حرجة التوقيت. أمّا الإجراءات المعقّدة أو النزّافة أو المعتمِدة على طُعم صنعي أو الطويلة فتبقى في غرفة العمليات.'
    },
    {
      type: 'اختيار من متعدد', category: 'إجراءات مساعدة',
      q: 'في المريض غير المستقر المتعذّر نقله، أيٌّ من التالية يُذكر كإجراء قد يُجرى عند السرير؟',
      options: [
        'تنظير البطن التشخيصي، بضع اللفافة، التثبيت العظمي الخارجي، التنضير، والبتر',
        'استبدال صمام أبهري عبر القثطار',
        'استئصال كبد موسّع',
        'تحويلة مَعِديّة لعلاج البدانة'
      ],
      correct: 0,
      exp: 'في المريض غير المستقر يَذكر الفصل: تنظير البطن التشخيصي، وبضع اللفافات، والتثبيت العظمي الخارجي (جراحة عظمية للتحكّم بالأضرار)، وإرواء/تنضير الجروح، والبتر. والمبدأ الجامع: إمّا إجراء حرج التوقيت يضرّ تأخيره (كبضع اللفافة نظيرِ فتح البطن المُخفِّف)، أو منخفض التعقيد، حين يكون النقل غير آمن.'
    },
    {
      type: 'اختيار من متعدد', category: 'فغر الرغامى',
      q: 'في أكبر تجربة معشّاة بريطانية (>900 مريض، 72 وحدة عناية) قارنت الفغر الباكر بالمتأخّر، أيٌّ مما يلي صحيح؟',
      options: [
        'انخفضت الوفيات بشكل كبير في المجموعة الباكرة',
        'لا فرق في الوفيات من 30 يوماً إلى سنتين، وأكثر من 50% ممّن عُشّوا للمتأخّر لم يحتاجوا فغراً أصلاً',
        'احتاج كل مرضى المجموعة المتأخّرة فغراً في النهاية',
        'ارتفعت الوفيات في المجموعة المتأخّرة إلى الضعف'
      ],
      correct: 1,
      exp: 'لم تُظهِر التجربة البريطانية الكبرى فرقاً في الوفيات (من 30 يوماً حتى سنتين)، تدعمها مراجعات منهجية حديثة. واللافت أن >50% ممّن عُشّوا للفغر «المتأخّر» لم يحتاجوه إطلاقاً بسبب التحرّر من التهوية و/أو الخروج من العناية. (في المقابل، تجربة العناية الباطنية أظهرت فائدة باكرة لافتة: وفيات 32% مقابل 62%.)'
    },
    {
      type: 'اختيار من متعدد', category: 'PEG',
      q: 'بعد وضع أنبوب PEG جديد، متى يمكن عادةً بدء التغذية المعوية، وما الذي أثبتته دراسة البروتوكول المعياري؟',
      options: [
        'بعد 7 أيام حصراً، ولا يمكن تبكيرها',
        'عادةً بعد 12–24 ساعة، وبروتوكول معياري يبدأ بعد 4 ساعات أثبت أنه آمن ويوفّر الكلفة',
        'فوراً في كل الحالات دون أي انتظار',
        'بعد 4 أسابيع فقط'
      ],
      correct: 1,
      exp: 'يمكن عادةً بدء التغذية عبر أنبوب جديد بعد 12–24 ساعة. ورغم شيوع التأخير، أثبت بروتوكول معياري يبدأ التغذية بعد 4 ساعات (Dubagunta وزملاؤه) أنه آمن مع مراقبة لصيقة، ويحقّق وفراً بإلغاء الحاجة للإقامة بعد الإجراء.'
    },
    {
      type: 'صح/خطأ', category: 'فغر الرغامى',
      q: 'بعد فغر الرغامى عبر الجلد، التضيّق الرغامي الخطير منخفض (~6%) ويحدث عادةً باكراً تحت المزمار، بينما يوجد تضيّق تحت سريري في نحو 40% من المرضى.',
      options: ['صح', 'خطأ'],
      correct: 0,
      exp: 'صح. التضيّق الرغامي الخطير بعد الفغر عبر الجلد منخفض (تقارير بنحو 6%) ويقع عادةً باكراً في الموضع تحت المزماري، في حين يوجد تضيّق تحت سريري في 40%. لذا المتابعة بعد الخروج من العناية مهمّة لكشف الاختلاطات وتقليلها.'
    }
  ]
};
