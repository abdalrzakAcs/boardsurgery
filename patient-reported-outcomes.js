/* ============================================================
   فصل 8 — المخرَجات المُبلَّغ عنها من المريض (Patient-Reported Outcomes)
   المصدر: Sabiston Textbook of Surgery, 22nd ed., Chapter 8
   المؤلفون: Mariam N. Hantouli, Giana H. Davidson & Anne P. Ehlers
   تفريغ حرفي للنص الإنكليزي + ترجمة طبية عربية كاملة (مرجع — بلا حذف)
   أرقام الاستشهادات المرجعية مُبقاة كما في الأصل بصيغة <sup> في اللغتين
   ============================================================ */
(function () {
  // مساعد ثنائي اللغة لنصوص الأسئلة (q/options/exp) لأن مُصيّر الأسئلة لا يمر عبر t()
  function B(en, ar) {
    return '<span class="i18n-en">' + en + '</span><span class="i18n-ar">' + ar + '</span>';
  }

  window.LECTURE_DATA = {
    meta: {
      pageTitle: 'المخرَجات المُبلَّغ عنها من المريض — البورد الجراحي',
      title: 'المخرَجات المُبلَّغ عنها من المريض',
      brand: 'M Y · E X A M S',
      subtitle: 'Patient-Reported Outcomes · فصل 8 · Mariam N. Hantouli, Giana H. Davidson & Anne P. Ehlers',
      metaItems: [
        { icon: '📖', text: 'فصل 8' },
        { icon: '🗣️', text: 'التدريب الجراحي وضبط الجودة' },
        { icon: '🌐', text: 'إنكليزي ↔ عربي' },
        { icon: '📊', text: 'جدول واحد' }
      ],
      footer: {
        brand: 'M Y · E X A M S',
        line1: 'منصة تحضير البورد الجراحي',
        line2: 'المصدر: Sabiston Textbook of Surgery, 22nd ed., Ch. 8 — مادة مُعاد صياغتها ثنائية اللغة للأغراض التعليمية'
      }
    },

    tabs: [
      { id: 'intro', icon: '🎯', label: { en: 'Introduction & Rationale', ar: 'المقدمة والأساس المنطقي' } },
      { id: 'development', icon: '🛠️', label: { en: 'Instrument Development', ar: 'تطوير الأداة' } },
      { id: 'research', icon: '🔬', label: { en: 'PROs in Research Trials', ar: 'في التجارب البحثية' } },
      { id: 'clinical', icon: '🏥', label: { en: 'PROs in Clinical Settings', ar: 'في الإعدادات السريرية' } },
      { id: 'equity', icon: '⚖️', label: { en: 'Equitable Surgical Care', ar: 'الرعاية الجراحية المنصفة' } },
      { id: 'limitations', icon: '⚠️', label: { en: 'Limitations & Conclusion', ar: 'القيود والخاتمة' } },
      { id: 'quiz', icon: '📝', label: { en: 'Question Bank', ar: 'بنك الأسئلة' } }
    ],

    keypoints: {
      center: { en: 'Patient-Reported Outcomes (PROs)', ar: 'المخرَجات المُبلَّغ عنها من المريض (PROs)' },
      branches: [
        {
          icon: '📐', title: { en: 'Definition', ar: 'التعريف' },
          items: [
            { en: 'Any report of a patient\'s health status coming directly from the patient, without clinician interpretation', ar: 'أي تقرير عن حالة صحة المريض يأتي مباشرةً من المريض، دون تفسير من سريريٍّ أو غيره' },
            { en: 'Measured via PRO instruments/questionnaires (e.g., pain scale 1–10)', ar: 'تُقاس عبر أدوات/استبيانات PRO (مثل مقياس الألم 1–10)' }
          ]
        },
        {
          icon: '🧩', title: { en: 'Types of Instruments', ar: 'أنواع الأدوات' },
          items: [
            { en: 'General (EQ-5D) · system-specific (GIQLI) · condition-specific (DV-QOL)', ar: 'عامة (EQ-5D) · خاصة بجهاز (GIQLI) · خاصة بحالة (DV-QOL)' },
            { en: 'Selection depends on purpose, availability, population, prior research', ar: 'الاختيار يعتمد على الغرض والتوافر والمجموعة السكانية والأبحاث السابقة' }
          ]
        },
        {
          icon: '🛠️', title: { en: 'Development (7 steps)', ar: 'التطوير (7 خطوات)' },
          items: [
            { en: 'Conceptual framework → items → cognitive interviews → validity & reliability', ar: 'الإطار المفاهيمي ← البنود ← المقابلات المعرفية ← الصدق والموثوقية' },
            { en: 'Content validity established before construct validity/reliability', ar: 'يُرسَّخ صدق المحتوى قبل صدق البناء/الموثوقية' }
          ]
        },
        {
          icon: '📊', title: { en: 'Key Metrics', ar: 'المقاييس المفتاحية' },
          items: [
            { en: 'Anchor-based vs distribution-based change · test-retest (ICC, Pearson)', ar: 'التغير المرتكز على مرساة مقابل المرتكز على التوزيع · إعادة الاختبار (ICC، بيرسون)' },
            { en: 'MCID = smallest important change · PASS = score below which patients feel well', ar: 'MCID = أصغر تغيّر مهمّ · PASS = الدرجة التي يعدّ المرضى أنفسهم دونها بخير' }
          ]
        },
        {
          icon: '🤝', title: { en: 'Clinical Use', ar: 'الاستخدام السريري' },
          items: [
            { en: 'Improve care, digital/mHealth monitoring, shared decision-making', ar: 'تحسين الرعاية، المراقبة الرقمية/mHealth، اتخاذ القرار المشترك' },
            { en: 'CODA trial: antibiotics noninferior to surgery for appendicitis (EQ-5D)', ar: 'تجربة CODA: الصادات غير أدنى من الجراحة في التهاب الزائدة (EQ-5D)' }
          ]
        },
        {
          icon: '⚖️', title: { en: 'Equity & Limitations', ar: 'الإنصاف والقيود' },
          items: [
            { en: 'Underserved groups under-represented → biased, potentially harmful PROs', ar: 'الفئات المحرومة ممثَّلة تمثيلاً ناقصاً ← مخرَجات منحازة وربما ضارة' },
            { en: 'Center health equity; intersectionality framework; financial toxicity', ar: 'تمحور الإنصاف الصحي؛ إطار التقاطعية؛ السميّة المالية' }
          ]
        }
      ]
    },

    sections: [
      /* ===================== 1) INTRODUCTION & RATIONALE ===================== */
      {
        id: 'intro',
        title: { en: 'Introduction & Rationale', ar: 'المقدمة والأساس المنطقي' },
        intro: { en: 'What PROs are, why traditional metrics fall short, and why PROs are increasingly central to surgical care and research.', ar: 'ما هي المخرَجات المُبلَّغ عنها من المريض، ولماذا تقصُر المقاييس التقليدية، ولماذا تزداد مركزيتها في الرعاية الجراحية والبحث.' },
        blocks: [
          {
            type: 'subheading', text: { en: 'Introduction', ar: 'المقدمة' }
          },
          {
            type: 'paragraph', hy: '★ تعريف المخرَجات المُبلَّغ عنها من المريض — عالي العائد',
            html: {
              en: `One of the most time-honored traditions in surgical care is the careful collection and assessment of outcomes after surgery. Tracking outcomes after surgery can be used to improve patient care daily in the clinic or hospital or as part of larger assessments intended to improve population-level health, quality, and equity of access and care delivery. Different stakeholders may prioritize different outcomes. Traditionally, clinical outcomes including complications or mortality rates have been the primary metric to assess the quality of the operation. Cost of care and the financial impact of clinical care are also important components when evaluating quality. However, this can often leave out important components of patient care such as the impact on their ability to perform daily activities, their quality of life (QoL), or the overall patient experience.<sup>1</sup> For example, a particular operation may result in low risk of trackable surgical complications but may result in other impacts to the patient (e.g., nausea, decreased function, chronic pain) that worsen overall QoL after an operation. In these cases, traditional metrics might have told us that surgery was "a success" (e.g., the patient lived and did not have an American College of Surgeons National Surgical Quality Improvement Program [ACS NSQIP]–identified complication), but the patient may report they regret ever consenting to an operation. Consequently, there is an increasing focus on collecting and implementing patient-reported outcomes (PROs) in surgical care and research.`,
              ar: `من أعرق التقاليد في الرعاية الجراحية الجمعُ والتقييم الدقيقان للمخرَجات بعد الجراحة. ويمكن استخدام تعقّب المخرَجات بعد الجراحة لتحسين رعاية المريض يومياً في العيادة أو المستشفى، أو كجزءٍ من تقييماتٍ أكبر تهدف إلى تحسين الصحة على مستوى السكان والجودة وإنصاف الوصول وتقديم الرعاية. وقد تُعطي الأطراف المعنية المختلفة الأولوية لمخرَجاتٍ مختلفة. وتقليدياً، كانت المخرَجات السريرية بما فيها المضاعفات أو معدّلات الوفيات المقياس الأساسي لتقييم جودة العملية. كما أن كلفة الرعاية والأثر المالي للرعاية السريرية مكوّنان مهمّان عند تقييم الجودة. غير أن هذا كثيراً ما يُغفل مكوّناتٍ مهمّة من رعاية المريض كالأثر في قدرته على أداء النشاطات اليومية، أو جودة حياته (QoL)، أو تجربة المريض الكلّية.<sup>1</sup> فمثلاً، قد تنجم عن عمليةٍ بعينها خطورةٌ منخفضة لمضاعفاتٍ جراحية قابلةٍ للتعقّب، لكنها قد تُحدِث آثاراً أخرى في المريض (كالغثيان، ونقص الوظيفة، والألم المزمن) تُسيء إلى جودة الحياة الكلّية بعد العملية. وفي هذه الحالات، قد تكون المقاييس التقليدية أخبرتنا بأن الجراحة كانت «ناجحة» (مثلاً: المريض عاش ولم تحدث لديه مضاعفةٌ يحدّدها البرنامج الوطني لتحسين جودة الجراحة التابع للكلية الأمريكية للجرّاحين [ACS NSQIP])، إلا أن المريض قد يُبلِّغ بأنه نادمٌ على موافقته على العملية أصلاً. ونتيجةً لذلك، يتزايد التركيز على جمع وتطبيق المخرَجات المُبلَّغ عنها من المريض (PROs) في الرعاية الجراحية والبحث.`
            }
          },
          {
            type: 'paragraph', hy: '★ التعريف الرسمي للـ PRO + أمثلة الأدوات — عالي العائد',
            html: {
              en: `PROs are defined as "any report of the status of a patient's health condition that comes directly from the patient, without interpretation of the patient's response by a clinician or anyone else."<sup>2</sup> They improve the health and satisfaction of patients and are increasingly being used in routine clinical practice and in clinical research trials.<sup>3</sup> PRO monitoring has now been shown to improve early symptoms detection, patient-clinician communication, QoL, function, treatment duration, and survival and to decrease readmissions and emergency department visits.<sup>4–8</sup> PROs are often measured and collected using PRO instruments or questionnaires. Clinical teams have collected this important information informally. One clinical example is the pain scale, scored from 1 to 10. Examples of formal collection instruments include general instruments such as the European Quality of Life–5 Dimensions (EQ-5D) questionnaire,<sup>1</sup> which asks about overall functional QoL across multiple health domains; system-specific instruments such as the Gastrointestinal Quality of Life Index (GIQLI),<sup>9</sup> which asks about the overall gastrointestinal QoL; and condition-specific instruments such as the Diverticulitis Quality of Life (DV-QOL) instrument, which specifically asks patients about QoL related to diverticular disease.<sup>10</sup> The selection of a specific PRO instrument may depend on the purpose of asking, availability or accessibility of the instrument, the patient population, or prior research.`,
              ar: `تُعرَّف المخرَجات المُبلَّغ عنها من المريض بأنها «أي تقريرٍ عن حالة وضع المريض الصحي يأتي مباشرةً من المريض، دون تفسير استجابة المريض من قِبل سريريٍّ أو أي شخصٍ آخر».<sup>2</sup> وهي تُحسِّن صحة المرضى ورضاهم، ويتزايد استخدامها في الممارسة السريرية الروتينية وفي التجارب البحثية السريرية.<sup>3</sup> وقد ثبت الآن أن مراقبة هذه المخرَجات تُحسِّن الكشف المبكر عن الأعراض، والتواصل بين المريض والسريري، وجودة الحياة، والوظيفة، ومدة العلاج، والبقيا، وتُقلِّل من إعادات القبول وزيارات قسم الطوارئ.<sup>4–8</sup> وكثيراً ما تُقاس هذه المخرَجات وتُجمَع باستخدام أدوات PRO أو الاستبيانات. وقد جمعت الفرق السريرية هذه المعلومات المهمّة بصورةٍ غير رسمية. ومن الأمثلة السريرية مقياس الألم، الذي يُسجَّل من 1 إلى 10. وتشمل أمثلة أدوات الجمع الرسمية أدواتٍ عامة كاستبيان جودة الحياة الأوروبي ذي الأبعاد الخمسة (EQ-5D)،<sup>1</sup> الذي يسأل عن جودة الحياة الوظيفية الكلّية عبر مجالاتٍ صحية متعددة؛ وأدواتٍ خاصة بجهازٍ معيّن كمشعر جودة الحياة الهضمية (GIQLI)،<sup>9</sup> الذي يسأل عن جودة الحياة الهضمية الكلّية؛ وأدواتٍ خاصة بحالةٍ معيّنة كأداة جودة الحياة في التهاب الرتوج (DV-QOL)، التي تسأل المرضى تحديداً عن جودة الحياة المتعلّقة بالمرض الرتجي.<sup>10</sup> وقد يعتمد اختيار أداة PRO معيّنة على الغرض من السؤال، أو توافر الأداة أو إمكانية الوصول إليها، أو مجموعة المرضى، أو الأبحاث السابقة.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `This chapter introduces the use of PROs in clinical practice and in health services research. We will begin by describing the rationale for using PROs overall as well as applications in clinical and surgical research. We will then provide an overview of how to develop a PRO instrument, including insights useful for appraising the validity or utility of existing instruments. We will then give real-life examples of when and how PROs have been used in both the research and settings. Finally, we will discuss the limitations of PROs and future research.`,
              ar: `يُقدِّم هذا الفصل استخدام المخرَجات المُبلَّغ عنها من المريض في الممارسة السريرية وفي بحوث الخدمات الصحية. سنبدأ بوصف الأساس المنطقي لاستخدامها إجمالاً وكذلك تطبيقاتها في البحث السريري والجراحي. ثم نُقدِّم نظرةً عامة على كيفية تطوير أداة PRO، بما في ذلك رؤىً مفيدة لتقييم صدق الأدوات الموجودة أو فائدتها. ثم نُعطي أمثلةً واقعية على متى وكيف استُخدمت هذه المخرَجات في البحث والإعدادات السريرية. وأخيراً، سنناقش قيودها والأبحاث المستقبلية.`
            }
          },
          {
            type: 'subheading', text: { en: 'Why Patient-Reported Outcomes', ar: 'لماذا المخرَجات المُبلَّغ عنها من المريض' }
          },
          {
            type: 'paragraph',
            html: {
              en: `PROs allow providers, researchers, and other stakeholders to gather information about patient treatment and outcomes that is not available in clinical records or administrative databases.<sup>11</sup> Information such as diagnosis, intervention (e.g., surgery, medications), and outcomes of treatment can be ascertained from clinical registries such as the ACS NSQIP<sup>12</sup> or claims files such as the Medicare Provider Analysis and Review (MedPAR).<sup>13</sup> Although information from these multiple sources can triangulate to give a robust view of the risk of mortality or complications, they still do not provide an understanding of the patient experience, such as how much pain medication they required, whether they had to take time off of work, and so on. These are important factors that patients consider when determining treatment plans.`,
              ar: `تُتيح المخرَجات المُبلَّغ عنها من المريض لمقدّمي الرعاية والباحثين وسائر الأطراف المعنية جمعَ معلوماتٍ عن علاج المريض ومخرَجاته لا تتوفّر في السجلّات السريرية أو قواعد البيانات الإدارية.<sup>11</sup> فمعلوماتٌ كالتشخيص، والتدخّل (مثل الجراحة والأدوية)، ومخرَجات العلاج يمكن استيثاقها من السجلّات السريرية كـ ACS NSQIP<sup>12</sup> أو من ملفّات المطالبات كتحليل ومراجعة مقدّمي خدمات Medicare (MedPAR).<sup>13</sup> ومع أن المعلومات من هذه المصادر المتعددة يمكن أن تتقاطع لتُعطي رؤيةً متينة لخطر الوفاة أو المضاعفات، فإنها لا تزال لا توفّر فهماً لتجربة المريض، كمقدار مسكّنات الألم التي احتاجها، أو ما إذا اضطُرّ للتغيّب عن العمل، وهكذا. وهذه عواملُ مهمّة يأخذها المرضى بالحسبان عند تحديد خطط العلاج.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Questions such as "What is your pain on a scale of 1 to 10?" are commonly asked by healthcare teams. Answers to these questions provide valuable information that can be used to guide care. Formal PRO instruments quantify and codify responses to such questions. Importantly, responses can be documented and saved at different points in time to guide care and track progress or progression over time. Including the patient's voice in evaluation is an important piece of the overall clinical picture to understand how a given intervention is directly affecting the patient. For instance, to demonstrate how these different tools can describe different aspects of a disease, consider a patient with diverticulitis. A research team may report four hospitalizations over a year using data from MedPAR (an administrative database for Medicare beneficiaries including inpatient hospital services). ACS NSQIP may reveal the presence of a surgical site infection following sigmoid resection. Clinically, the pain scale in a progress note can quantify pain from a patient's perspective at a single point in time. The DV-QOL would allow research teams to understand the impact on patient QoL including concerns about diverticulitis and the psychological, social, and behavioral impact of diverticulitis from the patient perspective. Each of these holds a distinct value and role with their significance varying based on the specific needs and perspectives of stakeholders at various points in time.<sup>14</sup>`,
              ar: `كثيراً ما تطرح فرق الرعاية الصحية أسئلةً مثل «ما مقدار ألمك على مقياسٍ من 1 إلى 10؟». وتُقدِّم الإجابات عن هذه الأسئلة معلوماتٍ قيّمة يمكن استخدامها لتوجيه الرعاية. وتُكمِّم أدوات PRO الرسمية الاستجابات لمثل هذه الأسئلة وتُقَنِّنها. والأهم أن الاستجابات يمكن توثيقها وحفظها في نقاطٍ زمنية مختلفة لتوجيه الرعاية وتعقّب التحسّن أو التقدّم مع الزمن. وإدراج صوت المريض في التقييم جزءٌ مهمّ من الصورة السريرية الكلّية لفهم كيف يؤثّر تدخّلٌ بعينه في المريض مباشرةً. فمثلاً، ولبيان كيف يمكن لهذه الأدوات المختلفة أن تصف جوانبَ مختلفة من المرض، تأمّل مريضاً بالتهاب الرتوج. فقد يُبلِّغ فريقٌ بحثي عن أربعة استشفاءاتٍ خلال سنة باستخدام بيانات MedPAR (قاعدة بياناتٍ إدارية لمستفيدي Medicare تشمل خدمات المستشفى الداخلية). وقد يكشف ACS NSQIP عن وجود انتان موضع عملٍ جراحي بعد استئصال السين. أما سريرياً، فيمكن لمقياس الألم في ملاحظة التقدّم أن يُكمِّم الألم من منظور المريض في نقطةٍ زمنية واحدة. وتُتيح DV-QOL للفرق البحثية فهمَ الأثر في جودة حياة المريض بما في ذلك المخاوف من التهاب الرتوج والأثر النفسي والاجتماعي والسلوكي للالتهاب الرتجي من منظور المريض. ولكلٍّ من هذه قيمةٌ ودورٌ متمايزان تتباين أهميتهما تبعاً للاحتياجات والمنظورات المحدّدة للأطراف المعنية في نقاطٍ زمنية مختلفة.<sup>14</sup>`
            }
          },
          {
            type: 'paragraph', hy: '★ مثال جراحة البدانة: دمج المخرَجات السريرية مع PROs',
            html: {
              en: `The evolution of bariatric surgical research is an example of the integration of clinical outcomes and PROs to provide a holistic view of care and support shared decision-making. In the 1990s and early 2000s, bariatric surgery was considered a high-risk surgery with significant patient mortality and morbidity. Therefore, reducing death and harm was a pressing issue to address and track for researchers, patients, and clinical teams. In the case of bariatric surgery, a significant body of research led to improvements in care, and now bariatric surgery is one of the safest operations with an overall perioperative mortality rate of 0.03% to 0.2% and a less than 6% risk of 30-day adverse events.<sup>15</sup> It should be noted that these favorable statistics occur in the setting of a population of patients with multimorbidity including hypertension, obstructive sleep apnea, type 2 diabetes mellitus, and other metabolic sequelae of obesity.`,
              ar: `يُمثِّل تطوّر بحوث جراحة البدانة مثالاً على دمج المخرَجات السريرية والمخرَجات المُبلَّغ عنها من المريض لتقديم رؤيةٍ شاملة للرعاية ودعمِ اتخاذ القرار المشترك. ففي التسعينيات وأوائل العقد الأول من الألفية، كانت جراحة البدانة تُعدّ جراحةً عالية الخطورة بوفياتٍ ومراضةٍ ملحوظة لدى المرضى. ولذلك كان الحدّ من الموت والأذى مسألةً مُلِحّة يجب معالجتها وتعقّبها بالنسبة إلى الباحثين والمرضى والفرق السريرية. وفي حالة جراحة البدانة، أفضى قدرٌ كبير من البحث إلى تحسّناتٍ في الرعاية، وصارت جراحة البدانة الآن من أكثر العمليات أماناً، بمعدّل وفياتٍ كلّي حول الجراحة يتراوح بين 0.03% و0.2% وبخطورةٍ أقل من 6% للأحداث الضائرة خلال 30 يوماً.<sup>15</sup> وتجدر الإشارة إلى أن هذه الإحصاءات المؤاتية تحدث في سياق مجموعةٍ من المرضى ذوي اعتلالاتٍ مرضية متعددة تشمل ارتفاع ضغط الدم، وانقطاع النفس النومي الانسدادي، وداء السكري من النمط الثاني، وسائر التبعات الاستقلابية للبدانة.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `However, most patients undergo bariatric surgery to lose weight and improve their overall health. Although certain health metrics can be tracked in clinical registries and claims databases, key metrics (e.g., weight loss, abdominal pain, QoL) can be evaluated only by directly asking the patient. In this sense, PROs augment already available metrics to improve the outcomes for patients. To address this need, there has been an increasing focus both by national groups such as the Metabolic and Bariatric Surgery Accreditation and Quality Improvement Program (MBSAQIP) and regional groups such as the Michigan Bariatric Surgery Collaborative (MBSC) to collect and report on PROs such as gastroesophageal reflux disease severity, mental health outcomes, and weight loss over time.<sup>16–19</sup> As we continue to evolve, it becomes clear that PROs should ideally be collected simultaneously as we collect clinical outcomes, which may lead to more efficient evaluation of the impact of different interventions.`,
              ar: `غير أن معظم المرضى يخضعون لجراحة البدانة لإنقاص الوزن وتحسين صحتهم العامة. ومع أن بعض المقاييس الصحية يمكن تعقّبها في السجلّات السريرية وقواعد بيانات المطالبات، فإن المقاييس المفتاحية (كنقص الوزن، والألم البطني، وجودة الحياة) لا يمكن تقييمها إلا بسؤال المريض مباشرةً. وبهذا المعنى، تُعزِّز المخرَجات المُبلَّغ عنها من المريض المقاييسَ المتوفّرة سلفاً لتحسين مخرَجات المرضى. ولتلبية هذه الحاجة، تزايد التركيز من جانب جماعاتٍ وطنية كبرنامج اعتماد وتحسين جودة جراحة الاستقلاب والبدانة (MBSAQIP) وجماعاتٍ إقليمية كتعاونية ميشيغان لجراحة البدانة (MBSC) على جمع المخرَجات المُبلَّغ عنها من المريض والإبلاغ عنها، كشدّة داء الجزر المعدي المريئي، والمخرَجات المتعلّقة بالصحة النفسية، ونقص الوزن مع الزمن.<sup>16–19</sup> ومع استمرارنا في التطوّر، يتّضح أن المثالي هو جمع المخرَجات المُبلَّغ عنها من المريض في الوقت نفسه الذي نجمع فيه المخرَجات السريرية، ما قد يؤدّي إلى تقييمٍ أكفأ لأثر التدخّلات المختلفة.`
            }
          }
        ]
      },

      /* ===================== 2) DEVELOPMENT OF PRO INSTRUMENT ===================== */
      {
        id: 'development',
        title: { en: 'Development of a Patient-Reported Outcomes Instrument', ar: 'تطوير أداة المخرَجات المُبلَّغ عنها من المريض' },
        intro: { en: 'The iterative, theory-driven process: conceptual framework, target population, item generation, cognitive interviews, and the validity/reliability metrics that underpin a sound instrument.', ar: 'العملية التكرارية المُوجَّهة نظرياً: الإطار المفاهيمي، والمجموعة المستهدفة، وتوليد البنود، والمقابلات المعرفية، ومقاييس الصدق/الموثوقية التي تقوم عليها أداةٌ سليمة.' },
        blocks: [
          {
            type: 'paragraph',
            html: {
              en: `The establishment of an effective PRO instrument requires an understanding of the underlying theoretical framework, the specific concepts it addresses, and the psychometric principles it stands on.<sup>20</sup> There are several theoretical frameworks commonly used in the development and evaluation of health-related PRO instruments. For example, the community-centered theory, which is central to the design of the 36-Item Short Form Survey (SF-36), suggests that diseases influence a layered hierarchy of functional domains, beginning with physical functioning and extending to broader implications on emotional and psychological functioning and performance in social roles. Within this framework, the physical and symptomatic dimensions are often foregrounded, showing strong associations with psychological and role-specific domains.`,
              ar: `يتطلّب إنشاء أداة PRO فعّالة فهمَ الإطار النظري الكامن، والمفاهيم المحدّدة التي تتناولها، والمبادئ السيكومترية التي تقوم عليها.<sup>20</sup> وهناك عدّة أطرٍ نظرية شائعة الاستخدام في تطوير أدوات PRO المتعلّقة بالصحة وتقييمها. فمثلاً، النظرية المتمحورة حول المجتمع، وهي محوريةٌ في تصميم استبيان النموذج القصير ذي البنود الستة والثلاثين (SF-36)، تقترح أن الأمراض تؤثّر في تسلسلٍ هرمي مُتطبِّق من المجالات الوظيفية، يبدأ بالأداء الجسدي ويمتدّ إلى آثارٍ أوسع في الأداء العاطفي والنفسي والأداء في الأدوار الاجتماعية. وضمن هذا الإطار، كثيراً ما تُبرَّز الأبعاد الجسدية والعَرَضية، مُظهِرةً ارتباطاتٍ قوية بالمجالات النفسية والخاصة بالأدوار.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `The purpose of a PRO instrument influences its design. Instruments aimed at general screening have different characteristics compared with those aimed at evaluating response to treatment or variations of health status over time. Thus, developers select relevant concepts and domains that the instrument should measure (Table 8.1).<sup>2</sup>`,
              ar: `يؤثّر الغرض من أداة PRO في تصميمها. فالأدوات الموجَّهة للتحرّي العام لها خصائص تختلف عن تلك الموجَّهة لتقييم الاستجابة للعلاج أو تغيّرات الحالة الصحية مع الزمن. ولذلك يختار المطوِّرون المفاهيم والمجالات ذات الصلة التي ينبغي للأداة أن تقيسها (الجدول 8.1).<sup>2</sup>`
            }
          },
          {
            type: 'table', hy: '★ خطوات تطوير أداة PRO (العملية التكرارية) — عالي العائد',
            caption: { en: 'TABLE 8.1 — Steps to the Iterative Process of a PRO Instrument Development', ar: 'الجدول 8.1 — خطوات العملية التكرارية لتطوير أداة PRO' },
            headers: [
              { en: 'Step', ar: 'الخطوة' },
              { en: 'Actions', ar: 'الإجراءات' }
            ],
            rows: [
              [
                { en: '<strong>Step 1:</strong> Hypothesize conceptual framework', ar: '<strong>الخطوة 1:</strong> افتراض الإطار المفاهيمي' },
                {
                  en: `• Define the purpose of the PRO instrument<br>• Identify the intended population<br>• Conduct a thorough literature review<br>• Collaborate with experts<br>• Define the hypothesized concepts and potential outcomes<br>• Collaborate with patient advocates<br>• Integrate diverse perspectives<br>• Establish comprehensive concepts and domains`,
                  ar: `• تحديد الغرض من أداة PRO<br>• تحديد المجموعة المستهدفة<br>• إجراء مراجعةٍ شاملة للأدبيات<br>• التعاون مع الخبراء<br>• تحديد المفاهيم المُفترَضة والمخرَجات المحتملة<br>• التعاون مع المدافعين عن المرضى<br>• دمج المنظورات المتنوّعة<br>• ترسيخ مفاهيمَ ومجالاتٍ شاملة`
                }
              ],
              [
                { en: '<strong>Step 2:</strong> Refine conceptual framework / Draft instrument', ar: '<strong>الخطوة 2:</strong> تنقيح الإطار المفاهيمي / مسوّدة الأداة' },
                {
                  en: `• Create initial items based on identified concepts and domains<br>• Determine instruments' characteristics (response options, recall period, scoring)<br>• Determine mode(s) of administration<br>• Pilot test draft instrument<br>• Establish content validity<br>• Document draft development`,
                  ar: `• إنشاء بنودٍ أولية بناءً على المفاهيم والمجالات المُحدَّدة<br>• تحديد خصائص الأداة (خيارات الاستجابة، فترة الاستذكار، التسجيل)<br>• تحديد نمط (أنماط) التطبيق<br>• اختبار المسوّدة تجريبياً<br>• ترسيخ صدق المحتوى<br>• توثيق تطوير المسوّدة`
                }
              ],
              [
                { en: '<strong>Step 3:</strong> Draft instrument', ar: '<strong>الخطوة 3:</strong> صياغة مسوّدة الأداة' },
                {
                  en: `• Finalize the conceptual framework<br>• Identify a diverse target population, external validity<br>• Conduct patient interviews, and focus groups<br>• Modify instrument and response scales<br>• Document actions taken to refine the instrument`,
                  ar: `• وضع الصيغة النهائية للإطار المفاهيمي<br>• تحديد مجموعةٍ مستهدفة متنوّعة، الصدق الخارجي<br>• إجراء مقابلاتٍ مع المرضى ومجموعاتٍ بؤرية<br>• تعديل الأداة وسلالم الاستجابة<br>• توثيق الإجراءات المُتّخذة لتنقيح الأداة`
                }
              ],
              [
                { en: '<strong>Step 4:</strong> Confirm conceptual framework', ar: '<strong>الخطوة 4:</strong> تأكيد الإطار المفاهيمي' },
                {
                  en: `• Assess instrument's content validity, test-retest reliability, construct validity, and sensitivity to detect change<br>• Finalize instrument items, scoring, format, procedure, and training materials<br>• Maintain detailed documentation<br>• Prepare statistical analysis plan`,
                  ar: `• تقييم صدق محتوى الأداة، وموثوقية إعادة الاختبار، وصدق البناء، والحساسية لكشف التغيّر<br>• وضع الصيغة النهائية لبنود الأداة والتسجيل والشكل والإجراء والمواد التدريبية<br>• الإبقاء على توثيقٍ مفصّل<br>• إعداد خطة التحليل الإحصائي`
                }
              ],
              [
                { en: '<strong>Step 5:</strong> Assess measurement properties', ar: '<strong>الخطوة 5:</strong> تقييم خصائص القياس' },
                {
                  en: `• Identify responder definition<br>• Prepare statistical analysis plan`,
                  ar: `• تحديد تعريف المُستجيب<br>• إعداد خطة التحليل الإحصائي`
                }
              ],
              [
                { en: '<strong>Step 6:</strong> Collect, analyze, and evaluate data', ar: '<strong>الخطوة 6:</strong> جمع البيانات وتحليلها وتقييمها' },
                {
                  en: `• Collect and analyze data<br>• Evaluate outcomes<br>• Document interpretation of outcomes in relation to the purpose of the instrument`,
                  ar: `• جمع البيانات وتحليلها<br>• تقييم المخرَجات<br>• توثيق تفسير المخرَجات بالنسبة إلى الغرض من الأداة`
                }
              ],
              [
                { en: '<strong>Step 7:</strong> Modify instrument', ar: '<strong>الخطوة 7:</strong> تعديل الأداة' },
                {
                  en: `• Change wording of items, populations, instruments' characteristics, and mode of administration<br>• Translate and culturally adapt to other languages<br>• Establish content validity in other languages<br>• Evaluate modifications<br>• Maintain detailed documentation`,
                  ar: `• تغيير صياغة البنود والمجموعات السكانية وخصائص الأداة ونمط التطبيق<br>• الترجمة والمواءمة الثقافية للغاتٍ أخرى<br>• ترسيخ صدق المحتوى في اللغات الأخرى<br>• تقييم التعديلات<br>• الإبقاء على توثيقٍ مفصّل`
                }
              ]
            ]
          },
          {
            type: 'info-box', variant: 'default',
            html: {
              en: `<strong>Table 8.1 source —</strong> Adapted from Center for Drug Evaluation and Research, Center for Biologics Evaluation and Research, Center for Devices and Radiological Health. <em>Guidance for Industry: Patient-Reported Outcome Measures, Use in Medical Product Development to Support Labeling Claims.</em> Rockville, MD: U.S. Dept. of Health and Human Services, Food and Drug Administration; 2006. (<em>PRO, Patient-reported outcome.</em>)`,
              ar: `<strong>مصدر الجدول 8.1 —</strong> مُقتبَس عن مركز تقييم الأدوية والبحث، ومركز تقييم المستحضرات الحيوية والبحث، ومركز الأجهزة والصحة الشعاعية. <em>إرشادٌ للصناعة: مقاييس المخرَجات المُبلَّغ عنها من المريض، استخدامها في تطوير المنتجات الطبية لدعم ادّعاءات التوسيم.</em> روكفيل، ماريلاند: وزارة الصحة والخدمات البشرية الأمريكية، إدارة الغذاء والدواء؛ 2006. (<em>PRO = المخرَج المُبلَّغ عنه من المريض.</em>)`
            }
          },
          {
            type: 'subheading', text: { en: 'Conceptual Framework', ar: 'الإطار المفاهيمي' }
          },
          {
            type: 'paragraph',
            html: {
              en: `Concepts are the most overarching elements that the PRO instrument aims to evaluate. Within these concepts, domains are defined to provide more specific areas of focus. Specific item development then revolves around these domains, ensuring that each individual question or statement effectively gauges the targeted domain within the broader concept. The key first step in developing a PRO instrument is to ensure that the items in the tool align well with the overall concept that is to be measured. To do this, developers hypothesize an initial conceptual framework guided by literature reviews and expert input, which then undergoes refinement through patient interviews, focus groups, and cognitive qualitative interviews. This final framework outlines the relationships among overarching concepts, domains, and individual items, along with the scores generated. It evolves through both developmental stages and empirical validation. Once employed in clinical trials, additional data affirm the framework's validity, further solidifying the observed interrelationships among items and domains. For example, Fig. 8.1, adapted from Spiegel et al., illustrates the conceptual map for the development of the DV-QOL instrument, a disease-targeted QoL instrument for chronic diverticular disease. The map for the DV-QOL instrument shows the complexity of the patients' experience with diverticular disease, encompassing a range of physical symptoms, emotional states, social impacts, and disease-specific cognition or concerns.<sup>10</sup>`,
              ar: `المفاهيم هي العناصر الأكثر شمولاً التي تهدف أداة PRO إلى تقييمها. وضمن هذه المفاهيم، تُعرَّف المجالات لتوفير مناطق تركيزٍ أكثر تحديداً. ثم يدور تطويرُ البنود المحدّدة حول هذه المجالات، بما يضمن أن يقيس كلُّ سؤالٍ أو عبارة على نحوٍ فعّال المجالَ المستهدف ضمن المفهوم الأوسع. والخطوة الأولى المفتاحية في تطوير أداة PRO هي ضمان أن تتوافق بنود الأداة جيداً مع المفهوم الكلّي المراد قياسه. ولفعل ذلك، يفترض المطوِّرون إطاراً مفاهيمياً أولياً يُسترشَد فيه بمراجعات الأدبيات ومُدخَلات الخبراء، ثم يخضع للتنقيح عبر مقابلات المرضى والمجموعات البؤرية والمقابلات المعرفية النوعية. ويُحدِّد هذا الإطار النهائي العلاقات بين المفاهيم الشاملة والمجالات والبنود الفردية، إلى جانب الدرجات المُولَّدة. وهو يتطوّر عبر المراحل التطويرية والتحقّق التجريبي معاً. وما إن يُستخدَم في التجارب السريرية، حتى تُؤكِّد بياناتٌ إضافية صدقَ الإطار، مُرسِّخةً أكثر العلاقات المتبادَلة المرصودة بين البنود والمجالات. فمثلاً، يوضّح الشكل 8.1، المُقتبَس عن Spiegel وزملائه، الخريطة المفاهيمية لتطوير أداة DV-QOL، وهي أداة جودة حياةٍ موجَّهة للمرض الرتجي المزمن. وتُظهِر خريطة أداة DV-QOL تعقيد تجربة المرضى مع المرض الرتجي، مُحيطةً بطيفٍ من الأعراض الجسدية والحالات العاطفية والآثار الاجتماعية والإدراك أو المخاوف الخاصة بالمرض.<sup>10</sup>`
            }
          },
          {
            type: 'info-box', variant: 'default',
            html: {
              en: `<strong>Fig. 8.1 — Conceptual map of the patients' experience with diverticular disease (basis of the DV-QOL instrument).</strong> The map is organized around <em>first-order concepts</em>. Here it shows four first-order domains: (1) physical symptoms, (2) cognition/concerns, (3) behaviors, and (4) impact/consequences. These first-order concepts are further divided into <em>second-order domains</em> (e.g., within "impact/consequences," psychological and social effects form second-order domains). Finally, individual <em>third-order items</em> like feeling anxious, frustrated (anger/frustration), or depressed are used to evaluate these second-order domains. (Adapted from Spiegel BM, et al. Qual Life Res. 2015;24:163-179.)`,
              ar: `<strong>الشكل 8.1 — الخريطة المفاهيمية لتجربة المرضى مع المرض الرتجي (أساس أداة DV-QOL).</strong> تُنظَّم الخريطة حول <em>مفاهيم الرتبة الأولى</em>. وتُظهِر هنا أربعة مجالاتٍ من الرتبة الأولى: (1) الأعراض الجسدية، (2) الإدراك/المخاوف، (3) السلوكيات، (4) الأثر/العواقب. وتنقسم مفاهيم الرتبة الأولى هذه إلى <em>مجالاتٍ من الرتبة الثانية</em> (مثلاً، ضمن «الأثر/العواقب»، تُشكِّل الآثار النفسية والاجتماعية مجالاتٍ من الرتبة الثانية). وأخيراً، تُستخدَم <em>بنودٌ فردية من الرتبة الثالثة</em> كالشعور بالقلق، أو الإحباط (الغضب/الإحباط)، أو الاكتئاب لتقييم مجالات الرتبة الثانية هذه. (مُقتبَس عن Spiegel BM وزملائه. Qual Life Res. 2015;24:163-179.)`
            }
          },
          {
            type: 'subheading', text: { en: 'Target Population', ar: 'المجموعة المستهدفة' }
          },
          {
            type: 'paragraph',
            html: {
              en: `The population for which the PRO instrument is designed is a critical determinant of the tool's generalizability and clinical relevance. Developers should consider age, cognitive abilities, comorbidity profiles, and other demographic or clinical variables relevant to the condition studied. An analysis of demographic characteristics such as sex, gender, race, and socioeconomic status should also be undertaken. Variations in these demographic factors can influence PRO scores; therefore, understanding these variations is necessary for comprehensive result interpretation and to establish the instrument's external validity. Clearly defining the inclusion and exclusion criteria ensures that the target population aligns with the broader population of individuals with the disease of interest, enhancing the PRO instrument's applicability and generalizability. Failure to align the target population with the broader population can lead to inaccuracies in interpretation and can affect the instrument's generalizability. Recruitment efforts should support equitable representation in the target population.`,
              ar: `إن المجموعة التي صُمِّمت أداة PRO من أجلها مُحدِّدٌ بالغ الأهمية لقابلية الأداة للتعميم ولصلتها السريرية. وينبغي للمطوِّرين أن يأخذوا بالحسبان العمر، والقدرات المعرفية، وأنماط الاعتلالات المرافقة، وسائر المتغيّرات الديموغرافية أو السريرية ذات الصلة بالحالة المدروسة. كما ينبغي إجراء تحليلٍ للخصائص الديموغرافية كالجنس البيولوجي، والنوع الاجتماعي، والعِرق، والوضع الاجتماعي-الاقتصادي. فالتباينات في هذه العوامل الديموغرافية يمكن أن تؤثّر في درجات PRO؛ ولذلك فإن فهم هذه التباينات ضروريٌّ لتفسير النتائج تفسيراً شاملاً ولترسيخ الصدق الخارجي للأداة. وتحديدُ معايير الإدراج والإقصاء بوضوح يضمن أن تتوافق المجموعة المستهدفة مع المجموعة الأوسع من الأفراد المصابين بالمرض موضع الاهتمام، ما يُعزِّز قابلية أداة PRO للتطبيق والتعميم. والإخفاق في مواءمة المجموعة المستهدفة مع المجموعة الأوسع يمكن أن يؤدّي إلى عدم دقة في التفسير وأن يؤثّر في قابلية الأداة للتعميم. وينبغي لجهود التجنيد أن تدعم التمثيل المنصف في المجموعة المستهدفة.`
            }
          },
          {
            type: 'subheading', text: { en: 'Item Generation', ar: 'توليد البنود' }
          },
          {
            type: 'paragraph',
            html: {
              en: `Item generation starts with a literature review to identify preexisting scales, items, and domains pertinent to the disease-specific QoL measures. This review also highlights gaps in existing instruments, guiding the creation of additional items for the new PRO instrument. Experts, such as clinicians, academic researchers, and patient advocates, are consulted to assess the suitability of the proposed domains, refine or expand the list of items, and offer practical advice on using the instrument. Target patient populations contribute through focus groups and interviews, providing insights on item wording, clarity, and the overall utility of the instrument. This process should ensure representation across various factors including age, sex, gender, race, ethnicity, and language of the range of people that experience the disease. When attempts at diversity fail, there can be profound downstream consequences on future protocols or policies that are, in essence, created without the voice of subpopulations who are affected by the disease but are historically and/or currently marginalized or excluded from research initiatives. There are a number of examples in which medical treatment indications are affected by race or by other factors as a direct result of how they are constructed.<sup>21,22</sup> It is critical to ensure that the item generation process includes voices from diverse lived experiences, ensuring representation of heterogenous racial, ethnic, and socioeconomic populations. This inclusive approach, along with applying an equity-focused lens to qualitative sampling methods, is important to help reduce research biases and potentially address their subsequent impact on policy.<sup>23,24</sup>`,
              ar: `يبدأ توليد البنود بمراجعةٍ للأدبيات لتحديد السلالم والبنود والمجالات الموجودة سلفاً والمتعلّقة بمقاييس جودة الحياة الخاصة بالمرض. وتُبرِز هذه المراجعة أيضاً الثغرات في الأدوات الموجودة، مُوجِّهةً إنشاءَ بنودٍ إضافية لأداة PRO الجديدة. ويُستشار الخبراء، كالسريريين والباحثين الأكاديميين والمدافعين عن المرضى، لتقييم ملاءمة المجالات المقترحة، وتنقيح قائمة البنود أو توسيعها، وتقديم نصائحَ عملية حول استخدام الأداة. وتُسهِم مجموعات المرضى المستهدفة عبر المجموعات البؤرية والمقابلات، مُقدِّمةً رؤىً حول صياغة البنود ووضوحها والفائدة الكلّية للأداة. وينبغي لهذه العملية أن تضمن التمثيل عبر عواملَ متنوّعة تشمل العمر والجنس البيولوجي والنوع الاجتماعي والعِرق والإثنية ولغة طيف الأشخاص الذين يعيشون المرض. وحين تُخفِق محاولات التنوّع، يمكن أن تترتّب عواقبُ عميقة لاحقة على البروتوكولات أو السياسات المستقبلية التي تُنشَأ، في جوهرها، دون صوت الفئات الفرعية المتأثّرة بالمرض لكنها مُهمَّشة أو مُقصاة تاريخياً و/أو حالياً من المبادرات البحثية. وهناك عددٌ من الأمثلة التي تتأثّر فيها استطبابات العلاج الطبي بالعِرق أو بعواملَ أخرى كنتيجةٍ مباشرة لكيفية بنائها.<sup>21,22</sup> ومن الحاسم ضمان أن تشمل عملية توليد البنود أصواتاً من تجاربَ معيشية متنوّعة، بما يكفل تمثيل مجموعاتٍ سكانية عِرقية وإثنية واجتماعية-اقتصادية متغايرة. وهذا النهج الشامل، إلى جانب تطبيق عدسةٍ مُركِّزة على الإنصاف على طرائق المعاينة النوعية، مهمٌّ للمساعدة في تقليل الانحيازات البحثية وربما معالجة أثرها اللاحق في السياسة.<sup>23,24</sup>`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Despite regulatory guidance advocating for diversity, there is often a lack of diverse representation in clinical trials. This is due to a combination of factors including mistrust of research and medical institutions, overly restrictive inclusion criteria, and limited enrollment opportunities that are often constrained to a specific setting like urban academic centers. Clinical trials gathering PROs introduce biases when certain patient groups are systematically and often unintentionally underrepresented or not enrolled. This exclusionary practice perpetuates inequitable care and undermines the validity of the research. It also significantly restricts our understanding of the different effects of treatments or diseases and the varied aspects of QoL as experienced by different individuals. The consequence of this exclusionary practice is a significant reduction in the applicability of evidence needed for formulating inclusive clinical guidelines, making informed regulatory decisions, and shaping effective and equitable health policy for populations that are often already minoritized.<sup>25</sup>`,
              ar: `على الرغم من الإرشاد التنظيمي الداعي إلى التنوّع، كثيراً ما يكون هناك نقصٌ في التمثيل المتنوّع في التجارب السريرية. ويُعزى ذلك إلى مزيجٍ من العوامل تشمل انعدام الثقة بالمؤسسات البحثية والطبية، ومعايير الإدراج المُفرِطة في التقييد، وفرص التجنيد المحدودة التي كثيراً ما تنحصر في إعدادٍ بعينه كالمراكز الأكاديمية الحضرية. والتجارب السريرية التي تجمع المخرَجات المُبلَّغ عنها من المريض تُدخِل انحيازاتٍ حين تُمثَّل مجموعاتٌ معيّنة من المرضى تمثيلاً ناقصاً، أو لا تُجنَّد، بصورةٍ منهجية وغالباً غير مقصودة. وهذه الممارسة الإقصائية تُديم الرعاية غير المنصفة وتُقوِّض صدق البحث. كما تُقيِّد على نحوٍ ملحوظ فهمَنا للآثار المختلفة للعلاجات أو الأمراض ولجوانب جودة الحياة المتنوّعة كما يعيشها أفرادٌ مختلفون. وعاقبة هذه الممارسة الإقصائية هي انخفاضٌ ملحوظ في قابلية تطبيق الأدلة اللازمة لصياغة إرشاداتٍ سريرية شاملة، واتخاذ قراراتٍ تنظيمية مستنيرة، وتشكيل سياسةٍ صحية فعّالة ومنصفة لمجموعاتٍ سكانية غالباً ما تكون مُقلَّلة سلفاً.<sup>25</sup>`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Using an intersectionality framework<sup>26</sup> (i.e., one that considers multiple aspects of a person's lived experience or identity) is critical in study design to acknowledge the layered experiences of patients and the different effects of disease and treatment options. For instance, hysterectomy is often performed for vaginal bleeding, pelvic pain, and uterine bulk after failure of medical therapy. However, there is wide variation in rates of hysterectomy by race, insurance status, and geography,<sup>27–29</sup> and it is unclear if this variation in access to surgical care represents differences in symptom severity, preferences of patients, and/or biases within the healthcare system. Leveraging data across multiple sources, researchers were able to construct a composite symptom severity index to examine how symptom severity may vary by groups of interest, supporting either a clinical need for increased access or systemic retraining on how symptom severity may be differentially assessed and acted on.<sup>29</sup> Limiting PRO data from patients who are readily or usually included in research (e.g., White, English-speaking, insured, adult, male), regardless the sample size, is likely to limit our understanding of the effect of diseases and treatment options on QoL and thus the evidence base needed to provide clinical recommendations, create regulatory and reimbursement decisions, develop clinical protocols, and inform health policy.`,
              ar: `إن استخدام إطار التقاطعية<sup>26</sup> (أي إطارٌ يأخذ بالحسبان جوانبَ متعددة من التجربة المعيشية للشخص أو هويته) حاسمٌ في تصميم الدراسة للاعتراف بالتجارب المُتطبِّقة للمرضى وبالآثار المختلفة للمرض وخيارات العلاج. فمثلاً، كثيراً ما يُجرى استئصال الرحم لنزفٍ مهبلي، وألمٍ حوضي، وضخامةٍ رحمية بعد فشل العلاج الدوائي. غير أن هناك تبايناً واسعاً في معدّلات استئصال الرحم بحسب العِرق، والوضع التأميني، والجغرافيا،<sup>27–29</sup> وليس من الواضح إن كان هذا التباين في الوصول إلى الرعاية الجراحية يُمثِّل فروقاً في شدّة الأعراض، أو تفضيلات المرضى، و/أو انحيازاتٍ ضمن نظام الرعاية الصحية. وباستثمار البيانات عبر مصادرَ متعددة، تمكّن الباحثون من بناء مشعرٍ مُركَّب لشدّة الأعراض لفحص كيف قد تتباين شدّة الأعراض بحسب الفئات موضع الاهتمام، بما يدعم إما حاجةً سريرية إلى زيادة الوصول أو إعادة تدريبٍ منهجي على كيفية تقييم شدّة الأعراض والتصرّف بناءً عليها تقييماً تفاضلياً.<sup>29</sup> وحصرُ بيانات PRO في المرضى الذين يُدرَجون عادةً أو بسهولة في البحث (مثلاً: البيض، الناطقون بالإنكليزية، المؤمَّن عليهم، البالغون، الذكور)، بصرف النظر عن حجم العيّنة، يُرجَّح أن يَحُدّ من فهمنا لأثر الأمراض وخيارات العلاج في جودة الحياة، وبالتالي من قاعدة الأدلة اللازمة لتقديم التوصيات السريرية، واتخاذ القرارات التنظيمية وقرارات السداد، وتطوير البروتوكولات السريرية، وإرشاد السياسة الصحية.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Once items have been generated, they must be tested to ensure that all essential aspects of the target concepts are represented. This process is known as achieving conceptual saturation, where no additional information would contribute further understanding. Detailed documentation should be maintained throughout to substantiate content validity, including techniques used in item generation, population studies, and cognitive interview summaries. Content validity is the degree to which an instrument accurately measures the intended concept. It is established through qualitative research that ensures items and domains are comprehensive and relevant to the measurement concept, specific population, and intended use. Before evaluating other forms of validity (e.g., construct validity) or reliability, content validity must be established. For clinical trials involving multiple languages, additional cognitive interviews are conducted in each language to validate the content. Finally, patients offer direct feedback on the questions under consideration, the language used, and the overall utility of the instrument through focus groups or interviews.`,
              ar: `ما إن تُولَّد البنود، حتى يجب اختبارها لضمان تمثيل جميع الجوانب الجوهرية للمفاهيم المستهدفة. وتُعرَف هذه العملية ببلوغ الإشباع المفاهيمي، حيث لا تُسهِم أي معلوماتٍ إضافية في فهمٍ أعمق. وينبغي الإبقاء على توثيقٍ مفصّل طوال العملية لإثبات صدق المحتوى، بما في ذلك التقنيات المُستخدَمة في توليد البنود، ودراسات المجموعات السكانية، وملخّصات المقابلات المعرفية. وصدق المحتوى هو درجة قياس الأداة للمفهوم المقصود قياساً دقيقاً. ويُرسَّخ عبر البحث النوعي الذي يضمن أن تكون البنود والمجالات شاملةً وذات صلةٍ بمفهوم القياس والمجموعة المحدّدة والاستخدام المقصود. وقبل تقييم أشكالٍ أخرى من الصدق (كصدق البناء) أو الموثوقية، يجب ترسيخ صدق المحتوى. وبالنسبة إلى التجارب السريرية التي تتضمّن لغاتٍ متعددة، تُجرى مقابلاتٌ معرفية إضافية بكل لغةٍ للتحقّق من المحتوى. وأخيراً، يُقدِّم المرضى تغذيةً راجعة مباشرة عن الأسئلة قيد النظر، واللغة المُستخدَمة، والفائدة الكلّية للأداة عبر المجموعات البؤرية أو المقابلات.`
            }
          },
          {
            type: 'subheading', text: { en: 'Cognitive Interviews', ar: 'المقابلات المعرفية' }
          },
          {
            type: 'paragraph',
            html: {
              en: `Cognitive interviews ensure that the instrument's items and response scales are appropriately conceptualized and understood by the targeted patient population. These interviews typically involve a scripted dialogue with patients to assess their understanding of each item, the appropriateness of the response options, and the recall period specified in the instrument. Alongside these elements, readability and, if applicable, usability testing processes should be used to ascertain the instrument's ease of use and accessibility for the target population.`,
              ar: `تضمن المقابلات المعرفية أن تكون بنود الأداة وسلالم استجابتها مُفهَمة ومُتصوَّرة على نحوٍ ملائم من قِبل مجموعة المرضى المستهدفة. وتتضمّن هذه المقابلات عادةً حواراً مكتوباً مع المرضى لتقييم فهمهم لكل بند، وملاءمة خيارات الاستجابة، وفترة الاستذكار المحدّدة في الأداة. وإلى جانب هذه العناصر، ينبغي استخدام عمليات اختبار المقروئية، وعند الاقتضاء قابلية الاستخدام، للتيقّن من سهولة استخدام الأداة وإمكانية وصول المجموعة المستهدفة إليها.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `The iterative nature of cognitive interviews aids in affirming the content validity of the PRO instrument. By periodically repeating these interviews, researchers can ensure that the instrument's conceptual framework, response scales, recall periods, and instructions are aligned with patients' understanding, experiences, and interpretation. Consequently, it is advisable to compile a comprehensive cognitive interviewing report. This report should detail the interview script, transcripts, analysis of the cognitive interviews, and any subsequent actions taken to refine the instrument. This document serves as a resource for both internal review and for submission to peer-reviewed journals.`,
              ar: `تُسهِم الطبيعة التكرارية للمقابلات المعرفية في تأكيد صدق محتوى أداة PRO. فبتكرار هذه المقابلات دورياً، يمكن للباحثين أن يضمنوا توافق الإطار المفاهيمي للأداة وسلالم استجابتها وفترات استذكارها وتعليماتها مع فهم المرضى وتجاربهم وتفسيرهم. ونتيجةً لذلك، يُستحسَن إعداد تقريرٍ شامل عن المقابلات المعرفية. وينبغي لهذا التقرير أن يُفصِّل نصّ المقابلة، والنصوص الحرفية، وتحليل المقابلات المعرفية، وأي إجراءاتٍ لاحقة اتُّخِذت لتنقيح الأداة. ويُعدّ هذا المستند مرجعاً للمراجعة الداخلية وللتقديم إلى المجلّات المُحكَّمة على حدٍّ سواء.`
            }
          },
          {
            type: 'subheading', text: { en: 'Anchor-Based Versus Distribution-Based Approach', ar: 'النهج المرتكز على المرساة مقابل المرتكز على التوزيع' }
          },
          {
            type: 'paragraph', hy: '★ الفرق بين النهجين المرتكز على المرساة والمرتكز على التوزيع — عالي العائد',
            html: {
              en: `An anchor-based approach uses an "anchor," which is an external and easily interpretable benchmark or measure, to contextualize changes in PRO scores. An anchor can be a clinical outcome, a separate well-established scale, or any other relevant metric that provides a concrete reference point against which changes measured by the PRO can be assessed. The anchor should be easier to understand than the PRO itself. For example, in a study assessing QoL changes over time in patients with diverticular disease, an anchor can be a specific question to assess satisfaction with gastrointestinal overall health. This specific question offers a direct, easily understandable point of comparison for interpreting the nuanced QoL changes captured by the PRO (e.g., DV-QOL).<sup>30</sup>`,
              ar: `يستخدم النهج المرتكز على المرساة «مرساةً»، وهي معيارٌ مرجعي أو مقياسٌ خارجي سهل التفسير، لوضع التغيّرات في درجات PRO في سياقها. ويمكن أن تكون المرساة مخرَجاً سريرياً، أو مقياساً منفصلاً راسخاً، أو أي مقياسٍ آخر ذي صلة يوفّر نقطةً مرجعية ملموسة تُقاس بالنسبة إليها التغيّرات التي يقيسها PRO. وينبغي أن تكون المرساة أسهل فهماً من PRO نفسه. فمثلاً، في دراسةٍ تُقيِّم تغيّرات جودة الحياة مع الزمن لدى مرضى المرض الرتجي، يمكن أن تكون المرساة سؤالاً محدّداً لتقييم الرضا عن الصحة الهضمية الكلّية. ويُقدِّم هذا السؤال المحدّد نقطة مقارنةٍ مباشرة سهلة الفهم لتفسير التغيّرات الدقيقة في جودة الحياة التي يلتقطها PRO (مثل DV-QOL).<sup>30</sup>`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `The distribution-based approach defines the changes in PRO scores by analyzing the distribution of these scores within a patient population. Statistical methods, such as between-person standard deviation or standard error of measurement, are used to categorize the magnitude of change in PRO scores as small, moderate, or large. These statistical categorizations can be used alongside the anchor-based estimates to add confidence in defining responders. This approach helps gauge the relative significance of PRO score changes and should be considered as a supportive method for defining responders because statistical definitions of change might not always directly translate to clinical significance. Therefore, any conclusions drawn from the distribution-based approach should be contextualized within the broader clinical picture and patient experience.`,
              ar: `يُعرِّف النهج المرتكز على التوزيع التغيّراتِ في درجات PRO بتحليل توزيع هذه الدرجات ضمن مجموعةٍ من المرضى. وتُستخدَم طرائق إحصائية، كالانحراف المعياري بين الأشخاص أو الخطأ المعياري للقياس، لتصنيف مقدار التغيّر في درجات PRO إلى صغير أو متوسط أو كبير. ويمكن استخدام هذه التصنيفات الإحصائية إلى جانب التقديرات المرتكزة على المرساة لإضافة ثقةٍ في تعريف المُستجيبين. ويساعد هذا النهج على قياس الأهمية النسبية لتغيّرات درجات PRO، وينبغي اعتباره طريقةً داعمة لتعريف المُستجيبين لأن التعريفات الإحصائية للتغيّر قد لا تُترجَم دائماً مباشرةً إلى أهميةٍ سريرية. ولذلك، ينبغي وضع أي استنتاجاتٍ تُستخلَص من النهج المرتكز على التوزيع في سياق الصورة السريرية الأوسع وتجربة المريض.`
            }
          },
          {
            type: 'subheading', text: { en: 'Reliability and Other Validity', ar: 'الموثوقية والأنواع الأخرى من الصدق' }
          },
          {
            type: 'paragraph', hy: '★ موثوقية إعادة الاختبار (ICC وبيرسون) — عالي العائد',
            html: {
              en: `Other measurement properties of a PRO instrument include test-retest reliability, construct validity, and the instrument's sensitivity to detect change. Test-retest reliability ensures that the PRO instrument provides consistent, reproducible estimates of true treatment effect over time, a feature essential in longitudinal studies or clinical trials. To assess test-retest reliability, researchers should administer the PRO instrument to the same group of patients at two different time points. The time interval between the two administrations should be carefully chosen based on the stability of the condition being studied and the potential for participant recall. Statistical methods such as the Intraclass Correlation Coefficient (ICC) and Pearson's correlation are commonly used to quantify the degree of agreement between the two sets of scores. An ICC or Pearson's correlation value closer to one indicates high test-retest reliability. It is important to choose the statistical method that aligns with the data distribution and fulfills the assumptions underlying the method.`,
              ar: `تشمل خصائص القياس الأخرى لأداة PRO موثوقيةَ إعادة الاختبار، وصدق البناء، وحساسية الأداة لكشف التغيّر. وتضمن موثوقية إعادة الاختبار أن توفّر أداة PRO تقديراتٍ متسقة قابلة للتكرار لأثر العلاج الحقيقي مع الزمن، وهي خاصيةٌ جوهرية في الدراسات الطولية أو التجارب السريرية. ولتقييم موثوقية إعادة الاختبار، ينبغي للباحثين أن يطبّقوا أداة PRO على المجموعة نفسها من المرضى في نقطتين زمنيتين مختلفتين. وينبغي اختيار الفاصل الزمني بين التطبيقين بعنايةٍ بناءً على استقرار الحالة المدروسة واحتمال استذكار المشارك. وتُستخدَم طرائق إحصائية كمعامل الارتباط داخل الصنف (ICC) وارتباط بيرسون عادةً لتكميم درجة التوافق بين مجموعتَي الدرجات. وكلما اقتربت قيمة ICC أو ارتباط بيرسون من الواحد، دلّ ذلك على موثوقية إعادة اختبارٍ عالية. ومن المهمّ اختيار الطريقة الإحصائية التي تتوافق مع توزيع البيانات وتُحقِّق الافتراضات الكامنة وراء الطريقة.`
            }
          }
        ]
      },

      /* ===================== 3) PROs IN RESEARCH TRIALS ===================== */
      {
        id: 'research',
        title: { en: 'Use of Patient-Reported Outcomes in Research Trials', ar: 'استخدام المخرَجات المُبلَّغ عنها من المريض في التجارب البحثية' },
        intro: { en: 'PROs in surgical trials, their special value in preference-sensitive conditions, and how they power decision aids and shared decision-making.', ar: 'المخرَجات المُبلَّغ عنها من المريض في التجارب الجراحية، وقيمتها الخاصة في الحالات الحسّاسة للتفضيل، وكيف تُغذّي أدوات القرار واتخاذ القرار المشترك.' },
        blocks: [
          {
            type: 'paragraph',
            html: {
              en: `PROs are a critical and an increasingly used component of clinical research trials in surgery.<sup>31</sup> These outcomes are crucial for guiding surgical decision-making and ensuring that surgical interventions align with patients' preferences and priorities. PROs provide valuable insights into the patient experience, helping patients, their caregivers, and surgeons make more informed choices regarding surgical techniques, interventions, risks, and outcomes. PROs are typically collected through questionnaires or interviews. In general, a PRO instrument should be brief, simple, and understandable to patients with diverse educational and cultural backgrounds. The chosen research PRO should be validated for repeated use and measure the important patient outcomes for the disease and the procedure. They have been shown to be sensitive to both acute and chronic conditions and symptoms and function in the patient population of interest.<sup>32</sup> The engagement of key stakeholders including patients, caregivers, and policymakers should be considered when choosing PRO instruments in clinical research trials.<sup>33,34</sup>`,
              ar: `تُعدّ المخرَجات المُبلَّغ عنها من المريض مكوّناً حاسماً ومتزايد الاستخدام في التجارب البحثية السريرية في الجراحة.<sup>31</sup> وهذه المخرَجات بالغة الأهمية لتوجيه اتخاذ القرار الجراحي وضمان توافق التدخّلات الجراحية مع تفضيلات المرضى وأولوياتهم. وتوفّر رؤىً قيّمة في تجربة المريض، مُساعِدةً المرضى ومقدّمي الرعاية لهم والجرّاحين على اتخاذ خياراتٍ أكثر استنارة بشأن التقنيات الجراحية والتدخّلات والمخاطر والمخرَجات. وكثيراً ما تُجمَع عبر الاستبيانات أو المقابلات. وعموماً، ينبغي لأداة PRO أن تكون موجزة وبسيطة ومفهومة للمرضى من خلفياتٍ تعليمية وثقافية متنوّعة. وينبغي أن تكون أداة PRO البحثية المختارة مُتحقَّقاً من صدقها للاستخدام المتكرّر، وأن تقيس مخرَجات المريض المهمّة للمرض والإجراء. وقد ثبت أنها حسّاسة للحالات والأعراض الحادة والمزمنة على حدٍّ سواء وللوظيفة في مجموعة المرضى موضع الاهتمام.<sup>32</sup> وينبغي مراعاة إشراك الأطراف المعنية الرئيسية بما فيهم المرضى ومقدّمو الرعاية وصنّاع السياسات عند اختيار أدوات PRO في التجارب البحثية السريرية.<sup>33,34</sup>`
            }
          },
          {
            type: 'paragraph', hy: '★ الحالات الحسّاسة للتفضيل + مثال سرطان الثدي — عالي العائد',
            html: {
              en: `PROs are especially important in the context of preference-sensitive conditions. Preference-sensitive conditions are those for which multiple treatment options exist, each with its own set of potential benefits, risks, and costs. These trade-offs could affect a patient's QoL, disease recurrence, time away from work, work productivity, caretaking responsibilities, and survival. Thus, a standardized "one-size-fits-all" treatment approach does not exist; rather, treatment decisions should be individualized to reflect a patient's unique values and preferences. The optimal treatment choice for a patient should be made after the patient has been fully informed about their options and the implications of each. This decision should be guided by the patient's personal preferences and goals. For instance, the treatment of early-stage breast cancer may include a mastectomy or lumpectomy with adjuvant therapy. Although clinical trials have shown that survival is similar between approaches, other clinical and PROs favor one or the other treatment option. A person who chooses a mastectomy will experience the loss of the breast and might consider reconstructive options. For those who have a lumpectomy, they may keep their breast, but the trade-offs may include radiation or chemotherapy and a higher risk of local recurrence. The decision for treatment in these conditions should be made only after discussion of the evidence-based information regarding available options. Shared decision-making considers the patient's values and preferences, the clinical team's knowledge and experience, and allows for the patient and their caregivers to work with the clinical team to make decisions that align with patient's priorities at that time. Clinical- and patient-reported outcome data can be used to create decision aids to support shared decision-making. When compared with usual care, they have been shown to improve knowledge and decrease decisional conflict for a range of preference-sensitive surgical decisions including the choice between mastectomy or breast-conserving surgery.<sup>35</sup>`,
              ar: `تكتسب المخرَجات المُبلَّغ عنها من المريض أهميةً خاصة في سياق الحالات الحسّاسة للتفضيل. والحالات الحسّاسة للتفضيل هي تلك التي توجد لها خياراتُ علاجٍ متعددة، لكلٍّ منها مجموعتها من الفوائد والمخاطر والتكاليف المحتملة. وهذه المفاضلات يمكن أن تؤثّر في جودة حياة المريض، ونكس المرض، والوقت بعيداً عن العمل، والإنتاجية في العمل، ومسؤوليات الرعاية، والبقيا. ولذلك، لا يوجد نهج علاجٍ موحَّد «صالحٍ للجميع»؛ بل ينبغي تفريد قرارات العلاج لتعكس قيم المريض وتفضيلاته الفريدة. وينبغي اتخاذ خيار العلاج الأمثل للمريض بعد أن يكون قد أُحيط علماً تاماً بخياراته وبتبعات كلٍّ منها. وينبغي أن يُسترشَد في هذا القرار بتفضيلات المريض الشخصية وأهدافه. فمثلاً، قد يشمل علاج سرطان الثدي المبكر استئصال الثدي أو استئصال الكتلة مع علاجٍ مُساعِد. ومع أن التجارب السريرية أظهرت أن البقيا متماثلة بين النهجين، فإن مخرَجاتٍ سريرية ومُبلَّغاً عنها من المريض أخرى تُرجِّح أحد الخيارين. فمن يختار استئصال الثدي سيعاني فقدان الثدي وقد يفكّر في خيارات الترميم. أما من يخضع لاستئصال الكتلة، فقد يحتفظ بثديه، لكن المفاضلات قد تشمل المعالجة الشعاعية أو الكيميائية وخطراً أعلى للنكس الموضعي. وينبغي ألا يُتَّخذ قرار العلاج في هذه الحالات إلا بعد مناقشة المعلومات المُسنَدة بالأدلة بشأن الخيارات المتاحة. ويأخذ اتخاذ القرار المشترك بالحسبان قيم المريض وتفضيلاته، ومعرفة الفريق السريري وخبرته، ويُتيح للمريض ومقدّمي الرعاية له العمل مع الفريق السريري لاتخاذ قراراتٍ تتوافق مع أولويات المريض في ذلك الوقت. ويمكن استخدام بيانات المخرَجات السريرية والمُبلَّغ عنها من المريض لإنشاء أدوات قرارٍ تدعم اتخاذ القرار المشترك. وعند مقارنتها بالرعاية المعتادة، ثبت أنها تُحسِّن المعرفة وتُقلِّل الصراع القراري لطيفٍ من القرارات الجراحية الحسّاسة للتفضيل، بما في ذلك الخيار بين استئصال الثدي أو الجراحة المحافِظة على الثدي.<sup>35</sup>`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `The incorporation of patients' experiences and perspectives on their health and the effects of different treatments allows for a more comprehensive understanding of treatment options and outcomes. Consequently, the integration of PROs in clinical research empowers healthcare professionals and patients to make more informed choices, advancing patient-centered care and enhancing the relevance and impact of research outcomes on current clinical practice. Unfortunately, decision aids are limited and often used primarily in outpatient and elective settings. Tools to enhance communication, especially in the urgent or emergent setting, are important. Structural frameworks, such as "best case/worst case," help patients and their caregivers organize information to support decision-making,<sup>36</sup> and PRO from clinical research trials offer important information on outcomes that matter to patients and their families.`,
              ar: `إن دمج تجارب المرضى ومنظوراتهم بشأن صحتهم وآثار العلاجات المختلفة يُتيح فهماً أكثر شمولاً لخيارات العلاج والمخرَجات. ونتيجةً لذلك، فإن دمج المخرَجات المُبلَّغ عنها من المريض في البحث السريري يُمكِّن المهنيين الصحيين والمرضى من اتخاذ خياراتٍ أكثر استنارة، ما يُقدِّم الرعاية المتمحورة حول المريض ويُعزِّز صلة مخرَجات البحث بالممارسة السريرية الحالية وأثرها فيها. ولكن للأسف، تكون أدوات القرار محدودة وكثيراً ما تُستخدَم بصورةٍ رئيسية في الإعدادات الإسعافية الخارجية والانتخابية. والأدوات التي تُعزِّز التواصل، خاصةً في الإعداد العاجل أو الطارئ، مهمّة. وتُساعد الأطر البنيوية، كـ «أفضل حالة/أسوأ حالة»، المرضى ومقدّمي الرعاية لهم على تنظيم المعلومات لدعم اتخاذ القرار،<sup>36</sup> كما توفّر المخرَجات المُبلَّغ عنها من المريض من التجارب البحثية السريرية معلوماتٍ مهمّة عن المخرَجات التي تهمّ المرضى وعائلاتهم.`
            }
          }
        ]
      },

      /* ===================== 4) PROs IN CLINICAL SETTINGS ===================== */
      {
        id: 'clinical',
        title: { en: 'Use of Patient-Reported Outcomes in Clinical Settings', ar: 'استخدام المخرَجات المُبلَّغ عنها من المريض في الإعدادات السريرية' },
        intro: { en: 'Improving day-to-day clinical care, digital/mobile health monitoring, and shared decision-making — with real-world examples (low back pain, hernia, appendicitis).', ar: 'تحسين الرعاية السريرية اليومية، والصحة الرقمية/المتنقّلة، واتخاذ القرار المشترك — مع أمثلةٍ واقعية (ألم أسفل الظهر، الفتق، التهاب الزائدة).' },
        blocks: [
          {
            type: 'paragraph',
            html: {
              en: `PROs can provide additional and important insight into patients' experience of symptoms, their QoL, and function; their values; preferences; and goals for healthcare. This information improves clinical care and patient experience and supports shared decision-making conversations. In this section we will provide various examples of how this can be implemented in real-world settings.`,
              ar: `يمكن للمخرَجات المُبلَّغ عنها من المريض أن توفّر رؤيةً إضافية ومهمّة في تجربة المرضى للأعراض، وجودة حياتهم، ووظيفتهم؛ وقيمهم؛ وتفضيلاتهم؛ وأهدافهم من الرعاية الصحية. وهذه المعلومات تُحسِّن الرعاية السريرية وتجربة المريض وتدعم محادثات اتخاذ القرار المشترك. وفي هذا القسم سنُقدِّم أمثلةً متنوّعة على كيفية تطبيق ذلك في الإعدادات الواقعية.`
            }
          },
          {
            type: 'subheading', text: { en: 'Improving Clinical Care', ar: 'تحسين الرعاية السريرية' }
          },
          {
            type: 'paragraph', hy: '★ MCID وPASS — مفهومان عاليا العائد',
            html: {
              en: `Although the assessment of a patient's experience is captured informally in clinical practice, there is increased enthusiasm, expansion to applications, and policy facilitators for incorporating these measures into clinical practice.<sup>37,38</sup> In this setting, PROs are typically used to gauge how well or unwell the patient is doing. Favorable PROs (e.g., improved pain, fewer symptoms) can indicate that the current plan of care is working, whereas unfavorable PROs (e.g., worse pain, more symptoms) may be a signal to the provider that the care plan needs to be amended. For example, excellence in orthopedic care requires an understanding of a patient's history of musculoskeletal pain and functional limitations. The Function and Outcomes Research for Comparative Effectiveness in Total Joint Replacement (FORCE-TJR) describes the importance and practical implementation guidelines for integrating PRO assessment into orthopedic clinical practice.<sup>39,40</sup> In practice, mean scores on standardized questionnaires can be difficult to interpret, and clinicians need to know what a clinically relevant treatment success looks like when using scores over time. The minimal clinically important difference (MCID) and patient acceptable symptom state (PASS) were created to address this issue. The MCID is defined as "the smallest change that is important to patients," and PASS is the "score below which patients consider themselves well."<sup>41,42</sup> However, in practice, remember that individual outcomes are unique to each patient, and clinicians should evaluate and interpret the treatment effects in context of that individual's clinical course. Group-based MCID scores should not be used to determine whether individual patients have exceeded a "meaningful" change.<sup>43</sup>`,
              ar: `مع أن تقييم تجربة المريض يُلتقَط بصورةٍ غير رسمية في الممارسة السريرية، فإن هناك حماساً متزايداً، وتوسّعاً في التطبيقات، ومُيسِّراتٍ سياساتية لدمج هذه المقاييس في الممارسة السريرية.<sup>37,38</sup> وفي هذا الإعداد، تُستخدَم المخرَجات المُبلَّغ عنها من المريض عادةً لقياس مدى تحسّن المريض أو تدهوره. فالمخرَجات المؤاتية (مثل تحسّن الألم، وقلّة الأعراض) يمكن أن تدلّ على أن خطة الرعاية الحالية ناجعة، في حين أن المخرَجات غير المؤاتية (مثل تفاقم الألم، وزيادة الأعراض) قد تكون إشارةً لمقدّم الرعاية بأن خطة الرعاية بحاجةٍ إلى تعديل. فمثلاً، يتطلّب التميّز في رعاية العظام فهمَ تاريخ المريض من الألم العضلي الهيكلي والقيود الوظيفية. ويصف برنامج «بحوث الوظيفة والمخرَجات للفعالية المقارَنة في تبديل المفصل الكامل» (FORCE-TJR) أهميةَ دمج تقييم PRO في الممارسة السريرية للعظام وإرشاداتِ تطبيقه العملية.<sup>39,40</sup> وعملياً، قد يكون من الصعب تفسير متوسّطات الدرجات على الاستبيانات المعيارية، ويحتاج السريريون إلى معرفة شكل نجاح العلاج ذي الصلة السريرية عند استخدام الدرجات مع الزمن. وقد أُنشئ «الفرق الأدنى المهمّ سريرياً» (MCID) و«حالة الأعراض المقبولة للمريض» (PASS) لمعالجة هذه المسألة. ويُعرَّف MCID بأنه «أصغر تغيّرٍ مهمٌّ للمرضى»، أما PASS فهو «الدرجة التي يَعدّ المرضى أنفسهم دونها بخير».<sup>41,42</sup> غير أنه عملياً، تذكّر أن المخرَجات الفردية فريدة لكل مريض، وينبغي للسريريين تقييم آثار العلاج وتفسيرها في سياق المسار السريري لذلك الفرد. ولا ينبغي استخدام درجات MCID المرتكزة على المجموعة لتحديد ما إذا كان مرضى أفراد قد تجاوزوا تغيّراً «ذا معنى».<sup>43</sup>`
            }
          },
          {
            type: 'paragraph', hy: '★ مثال ألم أسفل الظهر وحزمة Bree Collaborative',
            html: {
              en: `PROs are increasingly used in value-based healthcare initiatives.<sup>44,45</sup> Although many assessments remain informal, unable to be tracked across health systems, and may or may not be recorded in the patient's medical record, there are some instances in which PRO assessments have been formally integrated into clinical care for purposes of improved decision-making and for reimbursement. Surgical treatment of low back pain is an example where this has occurred.<sup>46</sup> In 2010 low back pain was recognized as the most common diagnosis contributing to disability in the United States, costing the United States healthcare system more than $26 billion dollars annually. Many patients with low back pain lack any clear physiologic or anatomic abnormality that could be causing their pain. Additionally, there is significant variation in care for patients with low back pain ranging from physical therapy to opioid medication to lumbar fusion surgery. At the same time, treatment for this condition has intensified with a significant increase in the overuse of non–evidence-based treatments such as injections and advanced imaging. To address this, the Bree Collaborative, a Washington State–based organization focused on identifying and recommending evidence-based strategies for conditions with high levels of unnecessary treatment and poor patient outcomes, created a bundle of recommendations specifically related to treatment of low back pain. Two of the key recommendations that were directed at hospitals, providers, payers, employers, and health plans were (1) assessment of functional status over time using the Oswestry Disability Index and (2) requiring the use of screening tools such as the STarT Back tool or the Functional Recovery Questionnaire (FRQ) to identify which patients would be most likely to respond to routine care. These recommendations were tailored to each stakeholder such that they covered all aspects of care from assessment in the clinic to negotiation within networks to determine payments. Requiring integration of PROs into clinical assessments for low back pain resulted in changes to benefit offers in more than 50% of health plans and the development of shared decision-making tools for persons with low back pain.<sup>47</sup> This example provides a powerful framework for thinking of how we can integrate assessment of PROs into efforts to improve clinical care. This is particularly true for elective, preference-sensitive conditions in which there is equipoise between multiple treatment options.`,
              ar: `يتزايد استخدام المخرَجات المُبلَّغ عنها من المريض في مبادرات الرعاية الصحية المرتكزة على القيمة.<sup>44,45</sup> ومع أن كثيراً من التقييمات يبقى غير رسمي، ولا يمكن تعقّبه عبر الأنظمة الصحية، وقد يُسجَّل أو لا يُسجَّل في السجلّ الطبي للمريض، فهناك بعض الحالات التي دُمِجت فيها تقييمات PRO رسمياً في الرعاية السريرية بغرض تحسين اتخاذ القرار ولأجل السداد. والعلاج الجراحي لألم أسفل الظهر مثالٌ حدث فيه ذلك.<sup>46</sup> ففي عام 2010 اعتُرِف بألم أسفل الظهر بوصفه التشخيص الأكثر شيوعاً المُسهِم في العجز في الولايات المتحدة، مُكلِّفاً نظام الرعاية الصحية الأمريكي أكثر من 26 مليار دولار سنوياً. وكثيرٌ من مرضى ألم أسفل الظهر لا يوجد لديهم أي شذوذٍ فيزيولوجي أو تشريحي واضح يمكن أن يكون مُسبِّباً لألمهم. وإضافةً إلى ذلك، هناك تباينٌ ملحوظ في رعاية مرضى ألم أسفل الظهر تتراوح من العلاج الفيزيائي إلى الأدوية الأفيونية إلى جراحة الإيثاق القطني. وفي الوقت نفسه، تكثّف علاج هذه الحالة بزيادةٍ ملحوظة في الإفراط في استخدام العلاجات غير المُسنَدة بالأدلة كالحقن والتصوير المتقدّم. ولمعالجة ذلك، أنشأت تعاونية Bree، وهي منظمةٌ مقرّها ولاية واشنطن تُركِّز على تحديد الاستراتيجيات المُسنَدة بالأدلة والتوصية بها للحالات ذات المستويات العالية من العلاج غير الضروري والمخرَجات السيّئة للمرضى، حزمةً من التوصيات تتعلّق تحديداً بعلاج ألم أسفل الظهر. وكان اثنتان من التوصيات المفتاحية المُوجَّهة إلى المستشفيات ومقدّمي الرعاية والجهات الدافعة وأرباب العمل والخطط الصحية: (1) تقييم الحالة الوظيفية مع الزمن باستخدام مشعر العجز Oswestry، و(2) اشتراط استخدام أدوات تحرٍّ كأداة STarT Back أو استبيان التعافي الوظيفي (FRQ) لتحديد المرضى الأكثر احتمالاً للاستجابة للرعاية الروتينية. وقد صُمِّمت هذه التوصيات بما يناسب كل طرفٍ معني، بحيث غطّت جميع جوانب الرعاية من التقييم في العيادة إلى التفاوض ضمن الشبكات لتحديد المدفوعات. وأفضى اشتراط دمج المخرَجات المُبلَّغ عنها من المريض في التقييمات السريرية لألم أسفل الظهر إلى تغيّراتٍ في عروض المنافع في أكثر من 50% من الخطط الصحية، وإلى تطوير أدوات اتخاذ القرار المشترك للأشخاص المصابين بألم أسفل الظهر.<sup>47</sup> ويُقدِّم هذا المثال إطاراً قوياً للتفكير في كيفية دمج تقييم المخرَجات المُبلَّغ عنها من المريض في جهود تحسين الرعاية السريرية. وهذا صحيحٌ بوجهٍ خاص للحالات الانتخابية الحسّاسة للتفضيل التي يوجد فيها تعادلٌ بين خيارات علاجٍ متعددة.`
            }
          },
          {
            type: 'subheading', text: { en: 'Digital Health', ar: 'الصحة الرقمية' }
          },
          {
            type: 'paragraph',
            html: {
              en: `Mobile health or "mHealth" refers to the rapidly expanding practice of medicine aided by mobile devices. This is often related to communication provided digitally through computers, mobile phones, and patient monitors worn at home. Significant opportunities exist to enhance early symptom detection and intervene sooner preventing costly and potentially harmful downstream complications.<sup>8</sup> Yet, there remain limitations in the implementation of patient-generated health data in busy clinical surgical practices including patient and clinical team expectations of use and response times.<sup>48</sup> Successful implementation of PRO monitoring tools will need approaches that optimize engagement and buy-in of patients, clinicians, and staff. While the benefits are not controversial, it will likely require reorganization of workflow and personnel across health systems.`,
              ar: `تشير الصحة المتنقّلة أو «mHealth» إلى ممارسة الطبّ المتوسّعة بسرعة بمساعدة الأجهزة المحمولة. وكثيراً ما يرتبط ذلك بالتواصل المُقدَّم رقمياً عبر الحواسيب والهواتف المحمولة وأجهزة مراقبة المرضى التي تُرتدى في المنزل. وتوجد فرصٌ كبيرة لتعزيز الكشف المبكر عن الأعراض والتدخّل في وقتٍ أبكر، بما يمنع مضاعفاتٍ لاحقة مكلفة وربما ضارة.<sup>8</sup> غير أنه تبقى قيودٌ في تطبيق البيانات الصحية المُولَّدة من المريض في الممارسات الجراحية السريرية المزدحمة، تشمل توقّعات المريض والفريق السريري بشأن الاستخدام وأزمنة الاستجابة.<sup>48</sup> وسيحتاج التطبيق الناجح لأدوات مراقبة PRO إلى مناهج تُحسِّن المشاركة وقبول المرضى والسريريين والكوادر. ومع أن الفوائد غير مثيرة للجدل، فإنه يُرجَّح أن يتطلّب إعادة تنظيمٍ لسير العمل والكوادر عبر الأنظمة الصحية.`
            }
          },
          {
            type: 'paragraph', hy: '★ مثال الألم الإربي المزمن وتطبيق CeQOL',
            html: {
              en: `Chronic groin pain occurs in up to 25% of persons undergoing groin hernia repair and is an important outcome to consider for persons with small, minimally symptomatic hernias. The Carolinas Equation for Quality of Life (CeQOL) is a mobile app that uses data from nearly 2000 individuals to predict the risk of chronic groin pain after groin hernia repair. This can be used as an educational tool for patients in preoperative discussion on their risk of discomfort or pain 1 year after surgery.<sup>49,50</sup>`,
              ar: `يحدث الألم الإربي المزمن لدى ما يصل إلى 25% من الأشخاص الخاضعين لإصلاح الفتق الإربي، وهو مخرَجٌ مهمٌّ ينبغي أخذه بالحسبان للأشخاص ذوي الفتوق الصغيرة قليلة الأعراض. ومعادلة كاروليناس لجودة الحياة (CeQOL) تطبيقٌ على الهاتف المحمول يستخدم بياناتٍ من نحو 2000 فرد للتنبّؤ بخطر الألم الإربي المزمن بعد إصلاح الفتق الإربي. ويمكن استخدامه أداةً تثقيفية للمرضى في المناقشة قبل الجراحة حول خطر انزعاجهم أو ألمهم بعد سنةٍ من الجراحة.<sup>49,50</sup>`
            }
          },
          {
            type: 'subheading', text: { en: 'Shared Decision-Making', ar: 'اتخاذ القرار المشترك' }
          },
          {
            type: 'paragraph',
            html: {
              en: `Use of PROs is critical when having shared decision-making conversations with patients. Particularly for conditions in which there is equipoise between two or more treatment options, patients often want to know what the impact to their daily function will be, how it might affect their ability to participate in work or other activities, or how it might impact their mood. Lack of inclusion of PROs in these conversations may also lead to decisional regret, where patients wish they had chosen another operation or feel distress over the decision they made because they were not fully informed of the potential outcomes.`,
              ar: `إن استخدام المخرَجات المُبلَّغ عنها من المريض حاسمٌ عند إجراء محادثات اتخاذ القرار المشترك مع المرضى. وبخاصةٍ للحالات التي يوجد فيها تعادلٌ بين خيارَي علاجٍ أو أكثر، كثيراً ما يريد المرضى معرفة ما سيكون عليه الأثر في وظيفتهم اليومية، وكيف قد يؤثّر في قدرتهم على المشاركة في العمل أو النشاطات الأخرى، أو كيف قد يؤثّر في مزاجهم. وعدمُ إدراج المخرَجات المُبلَّغ عنها من المريض في هذه المحادثات قد يؤدّي أيضاً إلى الندم القراري، حيث يتمنّى المرضى لو أنهم اختاروا عمليةً أخرى أو يشعرون بالكَرْب إزاء القرار الذي اتّخذوه لأنهم لم يُحاطوا علماً تاماً بالمخرَجات المحتملة.`
            }
          },
          {
            type: 'paragraph', hy: '★ مثال التهاب الزائدة وتجربة CODA — عالي العائد',
            html: {
              en: `To illustrate this point, we will describe how a focus on PROs changed management for appendicitis, one of the most commonly performed operations around the world. Beginning in the late 1800s, surgical appendectomy became the mainstay of treatment for acute appendicitis. However, over the next 50 to 60 years it became evident that nonoperative treatment with antibiotics and close observation may be a viable treatment strategy for this disease.<sup>51</sup> In 1995, the first randomized controlled trial was performed to compare operative and nonoperative treatment of acute appendicitis.<sup>52</sup> Over the next 20 years, this trial was repeated in different settings; each of the trials showed that antibiotics as an initial treatment strategy appeared to be safe but that patients experienced recurrent appendicitis in up to 35% of cases and patients received an appendectomy in up to 60% of cases.<sup>53–57</sup>`,
              ar: `لتوضيح هذه النقطة، سنصف كيف غيّر التركيز على المخرَجات المُبلَّغ عنها من المريض تدبيرَ التهاب الزائدة، وهو من أكثر العمليات إجراءً حول العالم. فابتداءً من أواخر القرن التاسع عشر، أصبح استئصال الزائدة الجراحي الدعامة الأساسية لعلاج التهاب الزائدة الحاد. غير أنه على مدى الخمسين إلى الستين سنة التالية، اتّضح أن العلاج غير الجراحي بالصادات والمراقبة اللصيقة قد يكون استراتيجية علاجٍ صالحة لهذا المرض.<sup>51</sup> وفي عام 1995، أُجريت أول تجربةٍ معشّاة مضبوطة لمقارنة العلاج الجراحي وغير الجراحي لالتهاب الزائدة الحاد.<sup>52</sup> وعلى مدى العشرين سنة التالية، كُرِّرت هذه التجربة في إعداداتٍ مختلفة؛ وأظهرت كلٌّ من التجارب أن الصادات كاستراتيجية علاجٍ أولية بدت آمنة، لكن المرضى عانوا التهاب زائدةٍ ناكساً في ما يصل إلى 35% من الحالات، وتلقّى المرضى استئصال الزائدة في ما يصل إلى 60% من الحالات.<sup>53–57</sup>`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Although these trials contributed significantly to inform the safety of nonoperative management, patients and surgeons continued to have questions regarding treatment strategies including long-term pain, time away from work or school, and other QoL-related metrics.<sup>58</sup> To address these, the Comparing Outcomes of Drugs and Appendectomy (CODA) trial included stakeholder engagement in the development of the trial to ensure inclusion of important primary and secondary outcomes for key stakeholder groups.<sup>59</sup> The primary outcome for CODA was a 30-day patient-reported health status as measured by the EQ-5D.<sup>24</sup> Using a pragmatic study design, the study investigators found that when using patient-reported health as the overall outcome, antibiotics were noninferior (i.e., not worse than) to surgery on the basis of 30-day EQ-5D scores, participants and caregivers missed less time at work, and, in many cases, patients could avoid a hospitalization with antibiotics.<sup>60,61</sup> The focus on patient experience is the foundation for development of shared decision-making tools that may help improve communication and understanding to support patients to make health decisions that best align with their personal goals and preferences. Information from clinical trials centering patient experience can be implemented directly into clinical practice to enhance shared decision-making discussion. In places like the emergency department, the clinical teams need efficient tools to account for their workload and the busy environment. Patients are often in the emergency department without their usual caregivers or usual healthcare team available to help support them in making decisions. Decision support tools (e.g., appyornot.org) may help support patients and clinical teams in providing efficient and patient-centered care in a way that information can be shared with people outside the emergency setting and revisited. Based on a person's characteristics, circumstances, and priorities, for appendicitis treatment, the management paradigm is changing, and while antibiotics will be an optimal treatment for some, it will not be for all patients.`,
              ar: `مع أن هذه التجارب أسهمت إسهاماً كبيراً في تبيان أمان التدبير غير الجراحي، ظلّ لدى المرضى والجرّاحين أسئلةٌ بشأن استراتيجيات العلاج، تشمل الألم بعيد المدى، والوقت بعيداً عن العمل أو المدرسة، وسائر المقاييس المتعلّقة بجودة الحياة.<sup>58</sup> ولمعالجة ذلك، تضمّنت تجربة «مقارنة مخرَجات الأدوية واستئصال الزائدة» (CODA) إشراكَ الأطراف المعنية في تطوير التجربة لضمان إدراج المخرَجات الأساسية والثانوية المهمّة للفئات المعنية الرئيسية.<sup>59</sup> وكان المخرَج الأساسي لـ CODA هو الحالة الصحية المُبلَّغ عنها من المريض عند 30 يوماً كما يقيسها EQ-5D.<sup>24</sup> وباستخدام تصميم دراسةٍ عملي، وجد باحثو الدراسة أنه عند استخدام الصحة المُبلَّغ عنها من المريض مخرَجاً كلّياً، كانت الصادات غير أدنى (أي ليست أسوأ) من الجراحة على أساس درجات EQ-5D عند 30 يوماً، وفقد المشاركون ومقدّمو الرعاية وقتاً أقل من العمل، وفي كثيرٍ من الحالات استطاع المرضى تجنّب الاستشفاء بالصادات.<sup>60,61</sup> والتركيز على تجربة المريض هو أساس تطوير أدوات اتخاذ القرار المشترك التي قد تُساعد على تحسين التواصل والفهم لدعم المرضى في اتخاذ قراراتٍ صحية تتوافق على أفضل وجهٍ مع أهدافهم وتفضيلاتهم الشخصية. ويمكن تطبيق المعلومات من التجارب السريرية التي تُمحوِر تجربة المريض مباشرةً في الممارسة السريرية لتعزيز مناقشة اتخاذ القرار المشترك. وفي أماكن كقسم الطوارئ، تحتاج الفرق السريرية إلى أدواتٍ كفؤة تراعي عبء عملها والبيئة المزدحمة. وكثيراً ما يكون المرضى في قسم الطوارئ دون مقدّمي الرعاية المعتادين لهم أو فريق الرعاية الصحية المعتاد لمساعدتهم على دعمهم في اتخاذ القرارات. وقد تُساعد أدوات دعم القرار (مثل appyornot.org) المرضى والفرق السريرية على تقديم رعايةٍ كفؤة ومتمحورة حول المريض بطريقةٍ يمكن بها مشاركة المعلومات مع أشخاصٍ خارج إعداد الطوارئ ومعاودة النظر فيها. وبناءً على خصائص الشخص وظروفه وأولوياته، يتغيّر نموذج تدبير علاج التهاب الزائدة، وفي حين ستكون الصادات علاجاً أمثل لبعض المرضى، فإنها لن تكون كذلك لجميعهم.`
            }
          },
          {
            type: 'paragraph', hy: '★ مكوّنات اتخاذ القرار المشترك الخمسة — عالي العائد',
            html: {
              en: `Shared decision-making should include the following components: (1) seeking to understand patients' goals and views about treatment options; (2) transferring information about the diagnosis and the technical aspects of each treatment options; (3) ensuring understanding, recognizing the risks or downsides to surgery, and allowing time for patients to ask questions<sup>62</sup>; (4) supporting patients in exploring and sharing their preferences based on evidence; and (5) sharing treatment recommendations within the context of uncertainty in the clinical decision-making process.<sup>63</sup>`,
              ar: `ينبغي أن يتضمّن اتخاذ القرار المشترك المكوّنات التالية: (1) السعي إلى فهم أهداف المرضى وآرائهم بشأن خيارات العلاج؛ (2) نقل المعلومات عن التشخيص والجوانب التقنية لكلٍّ من خيارات العلاج؛ (3) ضمان الفهم، والاعتراف بمخاطر الجراحة أو سلبياتها، وإتاحة الوقت للمرضى لطرح الأسئلة<sup>62</sup>؛ (4) دعم المرضى في استكشاف تفضيلاتهم ومشاركتها بناءً على الأدلة؛ (5) مشاركة توصيات العلاج ضمن سياق عدم اليقين في عملية اتخاذ القرار السريري.<sup>63</sup>`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Despite evidence that shared decision-making improves patient experience and clinical outcomes and decreases regret, barriers to implementation have halted its growth. Clinicians frequently point to time constraints as a predominant obstacle to integrating shared decision-making processes and tools into routine clinical practice. However, the evidence regarding the time burden is conflicting.<sup>64,65</sup> Undoubtedly, successful implementation of PROs into clinical practice lies in filling evidence gaps for enhancing communication and the education of surgeons in effective communication strategies to provide essential support to patients in decision-making.<sup>66–68</sup>`,
              ar: `على الرغم من الأدلة على أن اتخاذ القرار المشترك يُحسِّن تجربة المريض والمخرَجات السريرية ويُقلِّل الندم، فإن عوائق التطبيق أوقفت نموّه. وكثيراً ما يُشير السريريون إلى قيود الوقت بوصفها العائق الأبرز أمام دمج عمليات وأدوات اتخاذ القرار المشترك في الممارسة السريرية الروتينية. غير أن الأدلة بشأن عبء الوقت متضاربة.<sup>64,65</sup> ولا شك أن التطبيق الناجح للمخرَجات المُبلَّغ عنها من المريض في الممارسة السريرية يكمن في سدّ الثغرات في الأدلة لتعزيز التواصل وتعليم الجرّاحين استراتيجيات التواصل الفعّال لتقديم دعمٍ جوهري للمرضى في اتخاذ القرار.<sup>66–68</sup>`
            }
          }
        ]
      },

      /* ===================== 5) EQUITABLE SURGICAL CARE ===================== */
      {
        id: 'equity',
        title: { en: 'PROs and Promotion of Equitable Surgical Care', ar: 'المخرَجات المُبلَّغ عنها من المريض وتعزيز الرعاية الجراحية المنصفة' },
        intro: { en: 'How PROs can advance equity in preference-sensitive surgery — and how bias in their use can entrench disparities (hysterectomy example).', ar: 'كيف يمكن للمخرَجات المُبلَّغ عنها من المريض أن تُعزِّز الإنصاف في الجراحة الحسّاسة للتفضيل — وكيف يمكن للانحياز في استخدامها أن يُرسِّخ التفاوتات (مثال استئصال الرحم).' },
        blocks: [
          {
            type: 'paragraph', hy: '★ مثال استئصال الرحم والتفاوت العِرقي — عالي العائد',
            html: {
              en: `Assessment and integration of PROs into clinical care has an important role in promoting equitable care for persons undergoing surgical evaluation. There are several surgical diseases for which treatment is determined primarily by patient-reported symptoms such as pain, function, or QoL. Examples include elective hernia repair, hysterectomy, spine and joint surgeries, cholecystectomy for biliary colic, and peripheral vascular interventions for claudication. For many of these surgical conditions there are well-described differences in treatment and outcomes by patient sex, race, or socioeconomic status. The inclusion of PROs with traditional outcome measures has the opportunity to improve both quality and equity of surgical care.<sup>69</sup> However, this will require the development, implementation, and interpretation to center health equity and include experts in equity and disparity research.<sup>70</sup> As an example, hysterectomy is one of the most common operations performed among females in the United States. Common indications for hysterectomy include pain, uterine bulk, and bleeding—all of which may be reported by patients, but variation in reported severity may impact access to workup and surgical care.<sup>71</sup> Surgeons and patients may not agree in the indications for treatment,<sup>72</sup> and providers may not consider these symptoms equally across all patients (i.e., there is bias in interpretation). In one study evaluating hysterectomy rates among premenopausal females, Robinson et al. found that, compared with White patients, Black and Hispanic patients report worse symptoms (which should drive higher rates of hysterectomy) but similar rates of surgery, which may indicate undertreatment.<sup>73</sup> Recognizing bias in the use and the development of PROs is crucial to improve inequitable care delivery across diverse populations.`,
              ar: `لتقييم المخرَجات المُبلَّغ عنها من المريض ودمجها في الرعاية السريرية دورٌ مهمّ في تعزيز الرعاية المنصفة للأشخاص الخاضعين للتقييم الجراحي. وهناك عدّة أمراضٍ جراحية يُحدَّد علاجها بصورةٍ رئيسية بالأعراض المُبلَّغ عنها من المريض كالألم أو الوظيفة أو جودة الحياة. ومن الأمثلة: إصلاح الفتق الانتخابي، واستئصال الرحم، وجراحات العمود الفقري والمفاصل، واستئصال المرارة للمغص الصفراوي، والتدخّلات الوعائية المحيطية للعَرَج. ولكثيرٍ من هذه الحالات الجراحية فروقٌ موصوفة جيداً في العلاج والمخرَجات بحسب جنس المريض أو عِرقه أو وضعه الاجتماعي-الاقتصادي. وإدراجُ المخرَجات المُبلَّغ عنها من المريض مع مقاييس المخرَجات التقليدية يُتيح فرصةً لتحسين جودة الرعاية الجراحية وإنصافها معاً.<sup>69</sup> غير أن هذا سيتطلّب أن يُمحوِر التطويرُ والتطبيقُ والتفسيرُ الإنصافَ الصحي وأن يَشمل خبراء في بحوث الإنصاف والتفاوت.<sup>70</sup> وكمثال، يُعدّ استئصال الرحم من أكثر العمليات إجراءً بين الإناث في الولايات المتحدة. وتشمل الاستطبابات الشائعة لاستئصال الرحم الألمَ والضخامة الرحمية والنزف — وكلها قد يُبلِّغ عنها المرضى، لكن التباين في الشدّة المُبلَّغ عنها قد يؤثّر في الوصول إلى الاستقصاء والرعاية الجراحية.<sup>71</sup> وقد لا يتّفق الجرّاحون والمرضى على استطبابات العلاج،<sup>72</sup> وقد لا يأخذ مقدّمو الرعاية هذه الأعراض بالحسبان بالتساوي عبر جميع المرضى (أي أن هناك انحيازاً في التفسير). وفي دراسةٍ تُقيِّم معدّلات استئصال الرحم بين الإناث قبل سنّ اليأس، وجد Robinson وزملاؤه أنه بالمقارنة مع المريضات البيض، تُبلِّغ المريضات السود واللاتينيات عن أعراضٍ أسوأ (وهو ما ينبغي أن يدفع إلى معدّلاتٍ أعلى لاستئصال الرحم) لكن بمعدّلات جراحةٍ متماثلة، ما قد يدلّ على نقص العلاج.<sup>73</sup> والاعترافُ بالانحياز في استخدام المخرَجات المُبلَّغ عنها من المريض وتطويرها حاسمٌ لتحسين تقديم الرعاية غير المنصف عبر المجموعات السكانية المتنوّعة.`
            }
          }
        ]
      },

      /* ===================== 6) LIMITATIONS & CONCLUSION ===================== */
      {
        id: 'limitations',
        title: { en: 'Limitations of Patient-Reported Outcomes & Conclusion', ar: 'قيود المخرَجات المُبلَّغ عنها من المريض والخاتمة' },
        intro: { en: 'Key limitations around inclusivity, readability, representation, financial toxicity, and the risk of widening the equity gap — followed by the chapter conclusion.', ar: 'القيود الرئيسية المتعلّقة بالشمول، والمقروئية، والتمثيل، والسميّة المالية، وخطر توسيع فجوة الإنصاف — تليها خاتمة الفصل.' },
        blocks: [
          {
            type: 'paragraph', hy: '★ قيود المقروئية والمواءمة الثقافية — عالي العائد',
            html: {
              en: `Despite the many strengths of PROs for improving clinical care and research, there are key limitations related to the inclusivity when instruments are designed, developed, and interpreted. Understanding the limitations should improve clinicians' and researchers' interpretations of the PROs in research and in the clinical setting. As discussed previously, development of PRO instruments is an intensive process requiring careful input from all relevant stakeholders. Because PRO instruments are typically developed for purposes of research or quality improvement, they are often developed by clinicians or researchers and include high-level language and complex sentences that may make understanding and completing them difficult for people rather than using the language of the patient population that has the disease.<sup>74–76</sup> The readability, comprehensibility, and cultural appropriateness of instruments impact the development and use of PROMs, and the Outcome Measures in Rheumatology Equity Work Group has been working to develop framework and guidelines for cross-cultural adaptation of PRO tools.<sup>77,78</sup>`,
              ar: `على الرغم من نقاط القوة الكثيرة للمخرَجات المُبلَّغ عنها من المريض في تحسين الرعاية السريرية والبحث، فهناك قيودٌ رئيسية تتعلّق بالشمول عند تصميم الأدوات وتطويرها وتفسيرها. وفهمُ هذه القيود ينبغي أن يُحسِّن تفسيرات السريريين والباحثين للمخرَجات المُبلَّغ عنها من المريض في البحث وفي الإعداد السريري. وكما نوقش سابقاً، فإن تطوير أدوات PRO عمليةٌ مكثّفة تتطلّب مُدخَلاتٍ متأنّية من جميع الأطراف المعنية. ولأن أدوات PRO تُطوَّر عادةً لأغراض البحث أو تحسين الجودة، فإنها كثيراً ما تُطوَّر من قِبل سريريين أو باحثين وتتضمّن لغةً رفيعة المستوى وجملاً معقّدة قد تجعل فهمها وإكمالها صعباً على الناس، بدلاً من استخدام لغة مجموعة المرضى المصابة بالمرض.<sup>74–76</sup> وتؤثّر مقروئية الأدوات وقابليتها للفهم وملاءمتها الثقافية في تطوير مقاييس PRO واستخدامها، وقد عملت «مجموعة عمل الإنصاف في مقاييس المخرَجات في أمراض الروماتيزم» على تطوير إطارٍ وإرشاداتٍ للمواءمة عبر الثقافية لأدوات PRO.<sup>77,78</sup>`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `It is important to consider the overall inclusivity of PROs assessments. Persons from underserved populations are less frequently represented in clinical trials, and this becomes especially problematic when clinical trials include PROs in their outcomes assessments. For example, if the clinical trial in question does not include a diverse patient population, then the PROs reflected in their findings will be biased and may even be harmful. This will further perpetuate inequities in care as these findings are applied to the population, not considering the differential outcomes among underrepresented persons.`,
              ar: `من المهمّ مراعاة الشمول الكلّي لتقييمات المخرَجات المُبلَّغ عنها من المريض. فالأشخاص من المجموعات المحرومة يُمثَّلون بصورةٍ أقل تواتراً في التجارب السريرية، ويصبح ذلك مُشكِلاً بوجهٍ خاص حين تُدرِج التجارب السريرية هذه المخرَجات في تقييماتها للمخرَجات. فمثلاً، إذا لم تشمل التجربة السريرية المعنية مجموعةً متنوّعة من المرضى، فإن المخرَجات المُبلَّغ عنها من المريض المنعكسة في نتائجها ستكون منحازة بل قد تكون ضارة. وهذا سيُديم أكثر عدم الإنصاف في الرعاية مع تطبيق هذه النتائج على المجموعة السكانية، دون مراعاة المخرَجات التفاضلية بين الأشخاص الممثَّلين تمثيلاً ناقصاً.`
            }
          },
          {
            type: 'paragraph', hy: '★ السميّة المالية كمحدّدٍ للقرار — عالي العائد',
            html: {
              en: `PROs are limited to the experiences of patients who are included in the data collection process, often leading to an overrepresentation of populations who are White, English-speaking, more literate about health, able to access digital technology, and insured. The experiences and perspectives of those not enrolled are simply invisible to research teams and policymakers. This erasure leads to an incomplete understanding of the effectiveness of a treatment, the impact of disease burdens, or surgical procedures. Even when PRO data draw from a representative population, they often do not encompass the outcomes that matter most to some people, or they might rely on legacy measures lacking content validity or serving merely as proxies for another important metric. For instance, for people who are uninsured, unhoused, or living paycheck to paycheck, the financial burden of healthcare or the cost of childcare for an overnight stay in the hospital may be the most important determinant for decision-making. Yet, there is insufficient understanding of these out-of-pocket expenses and a lack of tools for discussing this with patients, despite evidence of the substantial impact of financial toxicity on surgical patients in the United States healthcare system.<sup>79–83</sup>`,
              ar: `تقتصر المخرَجات المُبلَّغ عنها من المريض على تجارب المرضى المُدرَجين في عملية جمع البيانات، ما يؤدّي غالباً إلى تمثيلٍ زائد لمجموعاتٍ سكانية من البيض، والناطقين بالإنكليزية، والأكثر إلماماً بالصحة، والقادرين على الوصول إلى التقنية الرقمية، والمؤمَّن عليهم. أما تجارب ومنظورات غير المُدرَجين فهي ببساطةٍ غير مرئية لفرق البحث وصنّاع السياسات. وهذا المحو يؤدّي إلى فهمٍ ناقص لفعالية العلاج، أو أثر أعباء المرض، أو الإجراءات الجراحية. وحتى حين تُستمدّ بيانات PRO من مجموعةٍ سكانية ممثِّلة، فإنها كثيراً ما لا تُحيط بالمخرَجات الأكثر أهميةً لبعض الناس، أو قد تعتمد على مقاييس موروثة تفتقر إلى صدق المحتوى أو تخدم مجرّد وكيلٍ لمقياسٍ مهمٍّ آخر. فمثلاً، بالنسبة إلى الأشخاص غير المؤمَّن عليهم، أو بلا مأوى، أو الذين يعيشون من راتبٍ إلى راتب، قد يكون العبء المالي للرعاية الصحية أو كلفة رعاية الأطفال مقابل مبيتٍ ليلي في المستشفى المُحدِّدَ الأهمَّ لاتخاذ القرار. ومع ذلك، هناك فهمٌ غير كافٍ لهذه النفقات من الجيب، ونقصٌ في الأدوات اللازمة لمناقشة ذلك مع المرضى، رغم الأدلة على الأثر الكبير للسميّة المالية على المرضى الجراحيين في نظام الرعاية الصحية الأمريكي.<sup>79–83</sup>`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `The expansion of PROs can improve individual patient care and engagement, yet, like all quality initiatives, it could also inadvertently widen the equity gap, particularly if improvements disproportionately benefit already advantaged populations.<sup>80,84</sup> The development, implementation, and interpretation of PROs are costly, and a commitment to centering equity and including patient stakeholders will require more time and financial investments from both funding agencies and health systems. However, investing in the development of tools and broad implementation of PROs in clinical care and research will enhance our understanding of patient experiences, treatment success, and how social determinants of health and clinical risk factors impact patients' access to care and QoL.`,
              ar: `يمكن لتوسّع المخرَجات المُبلَّغ عنها من المريض أن يُحسِّن رعاية المريض الفرد ومشاركته، غير أنه، كسائر مبادرات الجودة، قد يُوسِّع أيضاً عن غير قصدٍ فجوةَ الإنصاف، خاصةً إذا أفادت التحسّنات بصورةٍ غير متناسبة المجموعاتِ السكانية المحظوظة سلفاً.<sup>80,84</sup> فتطوير المخرَجات المُبلَّغ عنها من المريض وتطبيقها وتفسيرها مكلفٌ، والالتزام بمحورة الإنصاف وإشراك الأطراف المعنية من المرضى سيتطلّب مزيداً من الوقت والاستثمارات المالية من وكالات التمويل والأنظمة الصحية على حدٍّ سواء. غير أن الاستثمار في تطوير الأدوات والتطبيق الواسع للمخرَجات المُبلَّغ عنها من المريض في الرعاية السريرية والبحث سيُعزِّز فهمَنا لتجارب المرضى، ونجاح العلاج، وكيف تؤثّر المُحدِّدات الاجتماعية للصحة وعوامل الخطر السريرية في وصول المرضى إلى الرعاية وجودة حياتهم.`
            }
          },
          {
            type: 'subheading', text: { en: 'Conclusion', ar: 'الخاتمة' }
          },
          {
            type: 'info-box', variant: 'success',
            html: {
              en: `The use of PROs significantly contributes to understanding patients' experiences with health conditions, treatment options, and complications. PRO data facilitate a comprehensive evaluation of the burden of diseases and their treatment options on patients' QoL and experiences. Integrating PROs into shared decision-making discussions between clinicians, patients, and their caregivers will aid in ensuring that treatment choices align with individual patient needs and goals. Although PROs are critical, they represent only a part of the broader narrative of patients' experiences and are susceptible to biases in their development, implementation, and interpretation. Therefore, it is important to integrate different outcome metrics that reflect the social, economic, and environmental determinants of health, which significantly affect patients' experiences, access to care, and ultimate outcomes.`,
              ar: `يُسهِم استخدام المخرَجات المُبلَّغ عنها من المريض إسهاماً كبيراً في فهم تجارب المرضى مع الحالات الصحية وخيارات العلاج والمضاعفات. وتُيسِّر بيانات هذه المخرَجات تقييماً شاملاً لعبء الأمراض وخيارات علاجها على جودة حياة المرضى وتجاربهم. ودمجُها في مناقشات اتخاذ القرار المشترك بين السريريين والمرضى ومقدّمي الرعاية لهم سيُساعد على ضمان توافق خيارات العلاج مع احتياجات المريض الفرد وأهدافه. ومع أن هذه المخرَجات حاسمة، فإنها لا تُمثِّل سوى جزءٍ من السردية الأوسع لتجارب المرضى وهي عُرضةٌ للانحيازات في تطويرها وتطبيقها وتفسيرها. ولذلك، من المهمّ دمجُ مقاييس مخرَجاتٍ مختلفة تعكس المُحدِّدات الاجتماعية والاقتصادية والبيئية للصحة، التي تؤثّر تأثيراً كبيراً في تجارب المرضى ووصولهم إلى الرعاية ومخرَجاتهم النهائية.`
            }
          }
        ]
      }
    ],

    quizMeta: {
      title: 'بنك الأسئلة — المخرَجات المُبلَّغ عنها من المريض',
      intro: 'أسئلة مستخرجة من فقرات الفصل المهمة (التعريف، تطوير الأداة، الصدق والموثوقية، التجارب البحثية، الاستخدام السريري، الإنصاف، القيود). بدّل اللغة من الأعلى.'
    },

    quiz: [
      {
        type: 'اختيار من متعدد', category: 'التعريف',
        q: B('Which statement best matches the formal definition of a patient-reported outcome (PRO)?',
             'أيُّ عبارةٍ تطابق على أفضل وجهٍ التعريف الرسمي للمخرَج المُبلَّغ عنه من المريض (PRO)؟'),
        options: [
          B('A clinician\'s interpretation of how the patient is doing', 'تفسير السريري لكيفية حال المريض'),
          B('Any report of a patient\'s health status that comes directly from the patient, without interpretation by a clinician or anyone else', 'أي تقرير عن حالة صحة المريض يأتي مباشرةً من المريض، دون تفسير من سريري أو أي شخص آخر'),
          B('Data extracted from administrative claims databases', 'بيانات مستخرجة من قواعد بيانات المطالبات الإدارية'),
          B('An operative complication identified by ACS NSQIP', 'مضاعفة جراحية يحدّدها ACS NSQIP')
        ],
        correct: 1,
        exp: B('A PRO is "any report of the status of a patient\'s health condition that comes directly from the patient, without interpretation of the patient\'s response by a clinician or anyone else."',
               'المخرَج المُبلَّغ عنه من المريض هو «أي تقرير عن حالة وضع المريض الصحي يأتي مباشرةً من المريض، دون تفسير استجابة المريض من قِبل سريري أو أي شخص آخر».')
      },
      {
        type: 'اختيار من متعدد', category: 'أنواع الأدوات',
        q: B('The Diverticulitis Quality of Life (DV-QOL) instrument is an example of which category of PRO instrument?',
             'أداة جودة الحياة في التهاب الرتوج (DV-QOL) مثالٌ على أيِّ فئةٍ من أدوات PRO؟'),
        options: [
          B('General instrument', 'أداة عامة'),
          B('System-specific instrument', 'أداة خاصة بجهاز'),
          B('Condition-specific instrument', 'أداة خاصة بحالة'),
          B('Administrative database', 'قاعدة بيانات إدارية')
        ],
        correct: 2,
        exp: B('Examples: general (EQ-5D, overall functional QoL), system-specific (GIQLI, gastrointestinal QoL), and condition-specific (DV-QOL, QoL related to diverticular disease).',
               'أمثلة: عامة (EQ-5D، جودة الحياة الوظيفية الكلّية)، خاصة بجهاز (GIQLI، جودة الحياة الهضمية)، وخاصة بحالة (DV-QOL، جودة الحياة المتعلّقة بالمرض الرتجي).')
      },
      {
        type: 'صح/خطأ', category: 'تطوير الأداة',
        q: B('Before evaluating other forms of validity (e.g., construct validity) or reliability, content validity must first be established.',
             'قبل تقييم أشكال الصدق الأخرى (مثل صدق البناء) أو الموثوقية، يجب أولاً ترسيخ صدق المحتوى.'),
        options: [B('True', 'صح'), B('False', 'خطأ')],
        correct: 0,
        exp: B('True. Content validity (the degree an instrument accurately measures the intended concept) is established through qualitative research and must precede assessment of construct validity or reliability.',
               'صح. صدق المحتوى (درجة قياس الأداة للمفهوم المقصود بدقة) يُرسَّخ عبر البحث النوعي ويجب أن يسبق تقييم صدق البناء أو الموثوقية.')
      },
      {
        type: 'اختيار من متعدد', category: 'الإطار المفاهيمي',
        q: B('In the DV-QOL conceptual map (Fig. 8.1), what is the correct hierarchy from broadest to most specific?',
             'في الخريطة المفاهيمية لـ DV-QOL (الشكل 8.1)، ما هو التسلسل الصحيح من الأعمّ إلى الأكثر تحديداً؟'),
        options: [
          B('Items → domains → concepts', 'البنود ← المجالات ← المفاهيم'),
          B('First-order concepts → second-order domains → third-order items', 'مفاهيم الرتبة الأولى ← مجالات الرتبة الثانية ← بنود الرتبة الثالثة'),
          B('Domains → items → concepts', 'المجالات ← البنود ← المفاهيم'),
          B('Concepts → items → domains', 'المفاهيم ← البنود ← المجالات')
        ],
        correct: 1,
        exp: B('Concepts are the most overarching; within them domains define specific focus areas; individual items (e.g., feeling anxious, frustrated, depressed) gauge each domain. The map shows four first-order concepts: physical symptoms, cognition/concerns, behaviors, impact/consequences.',
               'المفاهيم هي الأكثر شمولاً؛ وضمنها تُحدِّد المجالات مناطق تركيز محدّدة؛ والبنود الفردية (كالشعور بالقلق والإحباط والاكتئاب) تقيس كل مجال. وتُظهر الخريطة أربعة مفاهيم من الرتبة الأولى: الأعراض الجسدية، الإدراك/المخاوف، السلوكيات، الأثر/العواقب.')
      },
      {
        type: 'اختيار من متعدد', category: 'الصدق والموثوقية',
        q: B('Which statistical methods are commonly used to quantify test-retest reliability of a PRO instrument?',
             'أيُّ الطرائق الإحصائية تُستخدَم عادةً لتكميم موثوقية إعادة الاختبار لأداة PRO؟'),
        options: [
          B('Chi-square and odds ratio', 'مربع كاي ونسبة الأرجحية'),
          B('Intraclass Correlation Coefficient (ICC) and Pearson\'s correlation', 'معامل الارتباط داخل الصنف (ICC) وارتباط بيرسون'),
          B('Kaplan-Meier and log-rank', 'كابلان-ماير واختبار الرتبة اللوغاريتمية'),
          B('Number needed to treat', 'العدد اللازم علاجه')
        ],
        correct: 1,
        exp: B('Test-retest reliability is assessed by administering the instrument to the same patients at two time points; ICC and Pearson\'s correlation quantify agreement, with values closer to 1 indicating higher reliability.',
               'تُقيَّم موثوقية إعادة الاختبار بتطبيق الأداة على المرضى أنفسهم في نقطتين زمنيتين؛ ويُكمِّم ICC وارتباط بيرسون التوافق، وكلما اقتربت القيمة من 1 دلّت على موثوقية أعلى.')
      },
      {
        type: 'اختيار من متعدد', category: 'تفسير الدرجات',
        q: B('How is the Minimal Clinically Important Difference (MCID) defined?',
             'كيف يُعرَّف الفرق الأدنى المهمّ سريرياً (MCID)؟'),
        options: [
          B('The score below which patients consider themselves well', 'الدرجة التي يَعدّ المرضى أنفسهم دونها بخير'),
          B('The smallest change that is important to patients', 'أصغر تغيّر مهمّ للمرضى'),
          B('The largest change detectable by an instrument', 'أكبر تغيّر يمكن للأداة كشفه'),
          B('The average score of a population', 'متوسط درجة المجموعة السكانية')
        ],
        correct: 1,
        exp: B('MCID = "the smallest change that is important to patients." PASS (patient acceptable symptom state) = "the score below which patients consider themselves well." Group-based MCID should not judge individual patients.',
               'MCID = «أصغر تغيّر مهمّ للمرضى». أما PASS (حالة الأعراض المقبولة للمريض) = «الدرجة التي يَعدّ المرضى أنفسهم دونها بخير». ولا ينبغي استخدام MCID المرتكز على المجموعة للحكم على المرضى الأفراد.')
      },
      {
        type: 'اختيار من متعدد', category: 'التجارب البحثية',
        q: B('In the CODA trial comparing antibiotics with appendectomy, what was the primary outcome?',
             'في تجربة CODA التي قارنت الصادات باستئصال الزائدة، ما كان المخرَج الأساسي؟'),
        options: [
          B('30-day mortality', 'الوفيات عند 30 يوماً'),
          B('Surgical site infection rate', 'معدل انتان موضع العمل الجراحي'),
          B('30-day patient-reported health status measured by the EQ-5D', 'الحالة الصحية المُبلَّغ عنها من المريض عند 30 يوماً المقاسة بـ EQ-5D'),
          B('Length of hospital stay', 'مدة الإقامة في المستشفى')
        ],
        correct: 2,
        exp: B('CODA\'s primary outcome was 30-day patient-reported health status (EQ-5D). Antibiotics were noninferior to surgery; participants missed less work and many avoided hospitalization. Up to ~35% recurrence and ~60% eventual appendectomy were noted in earlier trials.',
               'كان المخرَج الأساسي لـ CODA الحالة الصحية المُبلَّغ عنها من المريض عند 30 يوماً (EQ-5D). وكانت الصادات غير أدنى من الجراحة؛ وفقد المشاركون وقت عملٍ أقل وتجنّب كثيرون الاستشفاء. ولوحظ في تجاربَ أسبق نكسٌ حتى ~35% واستئصال زائدةٍ نهائي حتى ~60%.')
      },
      {
        type: 'اختيار من متعدد', category: 'الاستخدام السريري',
        q: B('Chronic groin pain occurs in up to what proportion of persons undergoing groin hernia repair (the outcome predicted by the CeQOL app)?',
             'يحدث الألم الإربي المزمن لدى ما يصل إلى أيِّ نسبةٍ من الأشخاص الخاضعين لإصلاح الفتق الإربي (المخرَج الذي يتنبأ به تطبيق CeQOL)؟'),
        options: [
          B('Up to 5%', 'حتى 5%'),
          B('Up to 25%', 'حتى 25%'),
          B('Up to 50%', 'حتى 50%'),
          B('Up to 75%', 'حتى 75%')
        ],
        correct: 1,
        exp: B('Chronic groin pain occurs in up to 25% after groin hernia repair. The Carolinas Equation for Quality of Life (CeQOL) mobile app uses data from ~2000 individuals to predict this risk for preoperative counseling.',
               'يحدث الألم الإربي المزمن بنسبةٍ تصل إلى 25% بعد إصلاح الفتق الإربي. ويستخدم تطبيق معادلة كاروليناس لجودة الحياة (CeQOL) بياناتٍ من نحو 2000 فرد للتنبّؤ بهذا الخطر للإرشاد قبل الجراحة.')
      },
      {
        type: 'صح/خطأ', category: 'الإنصاف',
        q: B('In Robinson et al.\'s study, Black and Hispanic premenopausal patients reported worse symptoms than White patients yet had similar hysterectomy rates, suggesting possible undertreatment.',
             'في دراسة Robinson وزملائه، أبلغت المريضات السود واللاتينيات قبل سنّ اليأس عن أعراض أسوأ من المريضات البيض، لكن بمعدّلات استئصال رحمٍ متماثلة، ما يوحي باحتمال نقص العلاج.'),
        options: [B('True', 'صح'), B('False', 'خطأ')],
        correct: 0,
        exp: B('True. Worse reported symptoms should drive higher hysterectomy rates; similar rates despite worse symptoms suggest undertreatment and bias in interpreting PROs across populations.',
               'صح. الأعراض الأسوأ المُبلَّغ عنها ينبغي أن تدفع إلى معدّلات استئصال رحمٍ أعلى؛ والمعدّلات المتماثلة رغم الأعراض الأسوأ توحي بنقص العلاج وبانحيازٍ في تفسير المخرَجات المُبلَّغ عنها عبر المجموعات السكانية.')
      },
      {
        type: 'اختيار من متعدد', category: 'القيود',
        q: B('Which group is commonly OVER-represented in PRO data, biasing findings if diversity is not ensured?',
             'أيُّ فئةٍ تكون عادةً ممثَّلة تمثيلاً زائداً في بيانات PRO، ما يُحيِّز النتائج إن لم يُكفَل التنوّع؟'),
        options: [
          B('Uninsured, non–English-speaking patients', 'المرضى غير المؤمَّن عليهم وغير الناطقين بالإنكليزية'),
          B('White, English-speaking, health-literate, digitally able, insured patients', 'المرضى البيض الناطقون بالإنكليزية المُلمّون بالصحة القادرون رقمياً المؤمَّن عليهم'),
          B('Patients living paycheck to paycheck', 'المرضى الذين يعيشون من راتبٍ إلى راتب'),
          B('Unhoused patients', 'المرضى بلا مأوى')
        ],
        correct: 1,
        exp: B('PRO data often over-represent White, English-speaking, more health-literate, digitally-able, insured patients. Those not enrolled (e.g., uninsured, unhoused) become invisible, and financial toxicity—a key decision driver—is under-measured.',
               'كثيراً ما تُمثِّل بيانات PRO تمثيلاً زائداً المرضى البيض الناطقين بالإنكليزية الأكثر إلماماً بالصحة القادرين رقمياً المؤمَّن عليهم. أما غير المُدرَجين (كغير المؤمَّن عليهم وبلا مأوى) فيصبحون غير مرئيين، وتبقى السميّة المالية — وهي مُحرِّك قرارٍ رئيسي — غير مُقاسة بما يكفي.')
      }
    ]
  };
})();
