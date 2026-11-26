/* ============================================================
   فصل 6 — التقييم النقدي للمخرَجات الجراحية وأبحاث الخدمات الصحية
   (Critical Assessment of Surgical Outcomes and Health Services Research)
   المصدر: Sabiston Textbook of Surgery, 22nd ed., Chapter 6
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
      pageTitle: 'التقييم النقدي للمخرَجات الجراحية — البورد الجراحي',
      title: 'التقييم النقدي للمخرَجات وأبحاث الخدمات الصحية',
      brand: 'M Y · E X A M S',
      subtitle: 'Critical Assessment of Surgical Outcomes & Health Services Research · فصل 6',
      metaItems: [
        { icon: '📖', text: 'فصل 6' },
        { icon: '🔬', text: 'الطب المبني على الأدلة' },
        { icon: '🌐', text: 'إنكليزي ↔ عربي' },
        { icon: '📊', text: '4 جداول' }
      ],
      footer: {
        brand: 'M Y · E X A M S',
        line1: 'منصة تحضير البورد الجراحي',
        line2: 'المصدر: Sabiston Textbook of Surgery, 22nd ed., Ch. 6 — مادة مُعاد صياغتها ثنائية اللغة للأغراض التعليمية'
      }
    },

    tabs: [
      { id: 'intro', icon: '🎯', label: { en: 'Introduction', ar: 'مقدمة' } },
      { id: 'eb-approach', icon: '🧭', label: { en: 'Evidence-Based Approach', ar: 'النهج المبني على الأدلة' } },
      { id: 'study-design', icon: '🧪', label: { en: 'Study Design', ar: 'تصميم الدراسة' } },
      { id: 'synthetic', icon: '🔗', label: { en: 'Synthetic & Systematic Studies', ar: 'الدراسات التجميعية والمنهجية' } },
      { id: 'appraising', icon: '⚖️', label: { en: 'Appraising Evidence', ar: 'تقييم الأدلة' } },
      { id: 'study-quality', icon: '🔍', label: { en: 'Evaluating Study Quality', ar: 'تقييم جودة الدراسة' } },
      { id: 'applying', icon: '🩺', label: { en: 'Interpreting & Applying', ar: 'التفسير والتطبيق' } },
      { id: 'quiz', icon: '📝', label: { en: 'Question Bank', ar: 'بنك الأسئلة' } }
    ],

    keypoints: {
      center: { en: 'Surgical Outcomes & Health Services Research', ar: 'مخرَجات الجراحة وأبحاث الخدمات الصحية' },
      branches: [
        {
          icon: '🧭', title: { en: 'Five A\'s of EBM', ar: 'الخطوات الخمس للطب المبني على الأدلة' },
          items: [
            { en: 'Ask · Acquire · Appraise · Apply · Assess', ar: 'اسأل · احصل · قيّم · طبّق · قَيِّم النتائج' },
            { en: 'PICOT framework: Population, Intervention, Comparison, Outcome, Time', ar: 'إطار PICOT: السكان، التدخل، المقارنة، المخرَج، الزمن' }
          ]
        },
        {
          icon: '🧪', title: { en: 'Study Designs', ar: 'تصاميم الدراسات' },
          items: [
            { en: 'Experimental (RCT) vs observational (cohort, case-control, cross-sectional, case series)', ar: 'تجريبية (RCT) مقابل رصدية (أتراب، حالات-شواهد، مقطعية، سلسلة حالات)' },
            { en: 'RCT = gold standard; balances known & unknown confounders', ar: 'التجربة المعشّاة المضبوطة = المعيار الذهبي؛ توازن المُربِكات المعروفة وغير المعروفة' }
          ]
        },
        {
          icon: '🔗', title: { en: 'Synthesis & Economics', ar: 'التجميع والاقتصاد' },
          items: [
            { en: 'Meta-analysis pools studies; systematic reviews synthesize evidence', ar: 'التحليل التلوي يجمّع الدراسات؛ المراجعات المنهجية تركّب الأدلة' },
            { en: 'Cost-effectiveness: ICER & QALYs (<$100,000/QALY = cost-effective)', ar: 'فعالية التكلفة: ICER وQALYs (أقل من 100,000$/QALY = فعّال من حيث التكلفة)' }
          ]
        },
        {
          icon: '⚖️', title: { en: 'Grading Evidence', ar: 'تصنيف الأدلة' },
          items: [
            { en: 'USPSTF levels & GRADE system (quality + consistency)', ar: 'مستويات USPSTF ونظام GRADE (الجودة + الاتساق)' },
            { en: 'RCTs often level 1; evidence can be up/downgraded', ar: 'التجارب المعشّاة غالباً المستوى 1؛ يمكن رفع/خفض درجة الدليل' }
          ]
        },
        {
          icon: '🔍', title: { en: 'Validity & Bias', ar: 'الصلاحية والتحيّز' },
          items: [
            { en: 'Internal validity: bias, confounding, chance', ar: 'الصلاحية الداخلية: التحيّز، الإرباك، الصدفة' },
            { en: 'Selection & measurement bias; control via randomization, matching, regression', ar: 'تحيّز الانتقاء والقياس؛ يُضبط بالعشوأة والمطابقة والانحدار' }
          ]
        },
        {
          icon: '📊', title: { en: 'Hypothesis Testing', ar: 'اختبار الفرضية' },
          items: [
            { en: 'Type I (α) = false positive · Type II (β) = false negative', ar: 'الخطأ النوع I (α) = إيجابي كاذب · النوع II (β) = سلبي كاذب' },
            { en: 'P < 0.05; confidence intervals; power calculation', ar: 'P أقل من 0.05؛ مجالات الثقة؛ حساب القدرة الإحصائية' }
          ]
        }
      ]
    },

    sections: [
      /* ===================== 1) INTRODUCTION ===================== */
      {
        id: 'intro',
        title: { en: 'Introduction', ar: 'مقدمة' },
        intro: { en: 'Why critical appraisal of the surgical evidence base is central to modern, evidence-based surgery.', ar: 'لماذا يُعدّ التقييم النقدي لقاعدة الأدلة الجراحية محورياً للجراحة الحديثة المبنية على الأدلة.' },
        blocks: [
          {
            type: 'paragraph',
            html: {
              en: `The practice of surgery has undergone a dramatic evolution over the past century, with the availability of new scientific evidence supporting the use of different surgical techniques and management. Central to this mission is the process of critically appraising the surgical evidence base at every opportunity and deciding what can and should be applied to routine clinical practice.`,
              ar: `شهدت ممارسة الجراحة تطوراً هائلاً على مدى القرن الماضي، مع توافر أدلةٍ علمية جديدة تدعم استخدام تقنياتٍ جراحية وأساليب تدبيرٍ مختلفة. ومحور هذه المهمة هو عملية التقييم النقدي لقاعدة الأدلة الجراحية في كل فرصةٍ سانحة، وتقرير ما يمكن وما ينبغي تطبيقه في الممارسة السريرية الروتينية.`
            }
          },
          {
            type: 'paragraph', hy: '★ تعريف التقييم النقدي — عالي العائد',
            html: {
              en: `Critical appraisal is defined as the process of carefully and systematically examining research evidence to judge its validity, its value, and its relevance to a particular context.<sup>1</sup> Decisions related to surgical care delivery should be made after a careful assessment of individual patient preferences, clinical experience, and critical appraisal of the evidence in the medical literature. However, given the breadth and complexity of information, surgeons often are challenged to critically evaluate the literature and extrapolate the findings from health services and outcomes studies.`,
              ar: `يُعرَّف التقييم النقدي بأنه عملية فحص الأدلة البحثية بعنايةٍ ومنهجية للحكم على صلاحيتها وقيمتها وملاءمتها لسياقٍ معيّن.<sup>1</sup> وينبغي اتخاذ القرارات المتعلقة بتقديم الرعاية الجراحية بعد تقييمٍ دقيق لتفضيلات المريض الفردية، والخبرة السريرية، والتقييم النقدي للأدلة في الأدبيات الطبية. غير أنه — نظراً لاتساع المعلومات وتعقيدها — كثيراً ما يواجه الجرّاحون تحدّياً في التقييم النقدي للأدبيات واستقراء النتائج من دراسات الخدمات الصحية والمخرَجات.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `This chapter provides a framework to critically appraise surgical outcomes and health services research. This includes methods to assess the strength of evidence for surgical practices, establish the validity of scientific studies in surgery, and apply evidence-based medicine practices to improve the quality of surgical care. The intent is to provide the reader with conceptual and analytic tools that a modern, evidence-based surgeon needs to navigate the surgical outcomes literature and implement practices that are based on sound science, with a broad overview of research methods that may inform original science.`,
              ar: `يقدّم هذا الفصل إطاراً للتقييم النقدي لمخرَجات الجراحة وأبحاث الخدمات الصحية. ويشمل ذلك طرائق تقدير قوة الأدلة للممارسات الجراحية، وإثبات صلاحية الدراسات العلمية في الجراحة، وتطبيق ممارسات الطب المبني على الأدلة لتحسين جودة الرعاية الجراحية. والقصد هو تزويد القارئ بالأدوات المفاهيمية والتحليلية التي يحتاجها الجرّاح الحديث المعتمد على الأدلة للإبحار في أدبيات المخرَجات الجراحية وتطبيق ممارساتٍ قائمة على علمٍ رصين، مع نظرةٍ عامة واسعة على طرائق البحث التي قد تُنير العلم الأصيل.`
            }
          }
        ]
      },

      /* ===================== 2) EVIDENCE-BASED APPROACH TO SURGERY ===================== */
      {
        id: 'eb-approach',
        title: { en: 'Evidence-Based Approach to Surgery', ar: 'النهج المبني على الأدلة في الجراحة' },
        intro: { en: 'The three principles of EBM, the five A\'s, and the PICOT framework for evaluating research questions.', ar: 'المبادئ الثلاثة للطب المبني على الأدلة، والخطوات الخمس (A\'s)، وإطار PICOT لتقييم الأسئلة البحثية.' },
        blocks: [
          {
            type: 'paragraph', hy: '★ المبادئ الثلاثة للطب المبني على الأدلة — عالي العائد',
            html: {
              en: `Surgeons must be able to understand the evidence-based medicine process in order to identify, access, apply, and integrate new knowledge into their clinical practice and provide high-quality care for their patients. In practice, evidence-based medicine involves the following three fundamental principles.<sup>2</sup> First, the ability to make optimal clinical decisions requires awareness of the best available research evidence. Second, there must be standards by which to judge whether evidence can be trusted. Third, the quality of evidence for benefit must be weighed against the risks, burdens, and costs associated with alternative management strategies, while simultaneously considering individual patients' predicaments, values, and preferences. This evidence-based approach to clinical practice can also be remembered by the five As—ask, acquire, appraise, apply, and assess (Fig. 6.1).<sup>3</sup> These five steps provide a model for practicing evidence-based medicine that all clinicians are encouraged to use to drive optimal care delivery and decision-making.`,
              ar: `يجب أن يكون الجرّاحون قادرين على فهم عملية الطب المبني على الأدلة كي يتمكّنوا من تحديد المعرفة الجديدة والوصول إليها وتطبيقها ودمجها في ممارستهم السريرية وتقديم رعايةٍ عالية الجودة لمرضاهم. وعملياً، يتضمّن الطب المبني على الأدلة المبادئ الأساسية الثلاثة التالية.<sup>2</sup> أولاً، تتطلّب القدرة على اتخاذ قراراتٍ سريرية مثلى الوعيَ بأفضل الأدلة البحثية المتاحة. ثانياً، يجب أن تتوافر معاييرُ يُحكَم بها على ما إذا كان يمكن الوثوق بالدليل. ثالثاً، يجب موازنة جودة الدليل على المنفعة مقابل المخاطر والأعباء والتكاليف المرتبطة باستراتيجيات التدبير البديلة، مع الأخذ في الوقت نفسه بمآزق المرضى الأفراد وقيمهم وتفضيلاتهم. ويمكن أيضاً تذكّر هذا النهج المبني على الأدلة في الممارسة السريرية عبر الخطوات الخمس (A's) — اسأل، احصل، قيّم، طبّق، وقَيِّم النتائج (الشكل 6.1).<sup>3</sup> وتوفّر هذه الخطوات الخمس نموذجاً لممارسة الطب المبني على الأدلة يُشجَّع جميع السريريين على استخدامه لقيادة التقديم الأمثل للرعاية واتخاذ القرار.`
            }
          },
          {
            type: 'info-box', variant: 'default',
            html: {
              en: `<strong>Fig. 6.1 — The evidence-based approach to clinical practice.</strong> A cycle of five steps: (1) Ask a question that affects surgical practice → (2) Acquire the best evidence → (3) Appraise the evidence → (4) Apply the evidence to surgical practice → (5) Assess care processes and surgical outcomes.`,
              ar: `<strong>الشكل 6.1 — النهج المبني على الأدلة في الممارسة السريرية.</strong> دورةٌ من خمس خطوات: (1) اطرح سؤالاً يؤثّر في الممارسة الجراحية ← (2) احصل على أفضل دليل ← (3) قيّم الدليل ← (4) طبّق الدليل في الممارسة الجراحية ← (5) قَيِّم عمليات الرعاية والمخرَجات الجراحية.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `In the practice of surgery, evidence-based medicine can influence factors ranging from the indications for procedures, comparative effectiveness of different management approaches, and other issues related to the delivery of surgical care. For example, a surgeon who learns of a new procedure or technique may seek to identify evidence to inform a decision about incorporating this into their practice. The next step is to determine whether any research studies provide evidence that supports the efficacy and effectiveness of that new procedure. For a study to provide a high level of evidence, it needs to address a significant clinical problem and provide novel results, extend what was previously known, or describe an innovative procedure that represents an improvement over existing technique. The study should include patients who are likely to be offered the intervention in everyday surgical practice. Moreover, it should focus on surgical treatments or strategies that can be replicated in a real-world clinical setting.`,
              ar: `في ممارسة الجراحة، يمكن للطب المبني على الأدلة أن يؤثّر في عواملَ تتراوح بين استطبابات الإجراءات، والفعالية المقارَنة لأساليب التدبير المختلفة، وقضايا أخرى متعلّقة بتقديم الرعاية الجراحية. فمثلاً، قد يسعى جرّاحٌ يعلم بإجراءٍ أو تقنيةٍ جديدة إلى تحديد الأدلة التي تُنير قراراً بشأن دمج ذلك في ممارسته. والخطوة التالية هي تحديد ما إذا كانت أي دراساتٍ بحثية تقدّم دليلاً يدعم نجاعة ذلك الإجراء الجديد وفعاليته. ولكي تقدّم دراسةٌ مستوىً عالياً من الأدلة، يلزم أن تعالج مشكلةً سريرية مهمة وأن تقدّم نتائج جديدة، أو توسّع ما كان معروفاً سابقاً، أو تصف إجراءً مبتكراً يمثّل تحسيناً على التقنية القائمة. وينبغي أن تشمل الدراسة مرضى يُرجَّح أن يُعرَض عليهم التدخل في الممارسة الجراحية اليومية. وعلاوةً على ذلك، ينبغي أن تركّز على العلاجات أو الاستراتيجيات الجراحية التي يمكن تكرارها في بيئةٍ سريرية واقعية.`
            }
          },
          {
            type: 'subheading', text: { en: 'Evaluating Scientific Evidence in Clinical Practice', ar: 'تقييم الأدلة العلمية في الممارسة السريرية' }
          },
          {
            type: 'paragraph', hy: '★ إطار PICOT — عالي العائد',
            html: {
              en: `Surgeons can use several strategies to review the literature, evaluate research study questions, and determine whether scientific evidence should be applied to their clinical practice. One strategy for evaluating the implications of a research question is the PICOT framework—population, intervention, comparison, outcome, and time frame (Table 6.1).<sup>4</sup> PICOT is a structured way to summarize the main components of scientific evidence and can also be used to appraise a study or interpret its results.<sup>5</sup> For example, a surgeon evaluating a surgical outcomes study would be prompted to ask: (P) Is the study population or clinical problem comparable with surgical patients or issues that I deal with in routine clinical practice; (I) Is the intervention truly novel, and does it represent an improvement over current standards of care; (C) Are study comparators valid and representative of usual care; (O) Are outcome measures valid and reliable; and (T) Does the duration of treatment and follow-up correspond to the duration important to patients? The PICOT framework provides a systematic process for determining whether studies are valid and relevant to clinical practice.`,
              ar: `يمكن للجرّاحين استخدام عدة استراتيجياتٍ لمراجعة الأدبيات وتقييم أسئلة الدراسات البحثية وتحديد ما إذا كان ينبغي تطبيق الأدلة العلمية في ممارستهم السريرية. وإحدى استراتيجيات تقييم تبعات سؤالٍ بحثي هي إطار PICOT — السكان، والتدخل، والمقارنة، والمخرَج، والإطار الزمني (الجدول 6.1).<sup>4</sup> وPICOT طريقةٌ منظَّمة لتلخيص المكوّنات الرئيسية للأدلة العلمية، ويمكن أيضاً استخدامها لتقييم دراسةٍ أو تفسير نتائجها.<sup>5</sup> فمثلاً، يُحَثّ الجرّاح الذي يقيّم دراسة مخرَجاتٍ جراحية على أن يسأل: (P) هل سكان الدراسة أو المشكلة السريرية قابلان للمقارنة مع المرضى الجراحيين أو القضايا التي أتعامل معها في الممارسة الروتينية؛ (I) هل التدخل جديدٌ حقاً، وهل يمثّل تحسيناً على معايير الرعاية الحالية؛ (C) هل المقارِنات في الدراسة صالحة وممثِّلة للرعاية المعتادة؛ (O) هل مقاييس المخرَجات صالحة وموثوقة؛ و(T) هل مدة العلاج والمتابعة تقابل المدة المهمّة للمرضى؟ ويوفّر إطار PICOT عمليةً منهجية لتحديد ما إذا كانت الدراسات صالحة وذات صلة بالممارسة السريرية.`
            }
          },
          {
            type: 'table', hy: '★ إطار PICOT — عالي العائد',
            caption: { en: 'TABLE 6.1 — PICOT Framework for Evaluating Research Questions', ar: 'الجدول 6.1 — إطار PICOT لتقييم الأسئلة البحثية' },
            headers: [
              { en: 'Acronym', ar: 'الحرف' },
              { en: 'Element / Definition', ar: 'العنصر / التعريف' },
              { en: 'Description', ar: 'الوصف' }
            ],
            rows: [
              [
                { en: 'P', ar: 'P' },
                { en: 'Population or problem', ar: 'السكان أو المشكلة' },
                { en: 'Sample of subjects or problems that will be addressed.', ar: 'عيّنة من الأفراد أو المشكلات التي ستُعالَج.' }
              ],
              [
                { en: 'I', ar: 'I' },
                { en: 'Intervention', ar: 'التدخل' },
                { en: 'What is being tested in the study? May apply to therapy, prevention, diagnosis, or exposure groups.', ar: 'ما الذي يُختبَر في الدراسة؟ قد ينطبق على العلاج أو الوقاية أو التشخيص أو مجموعات التعرّض.' }
              ],
              [
                { en: 'C', ar: 'C' },
                { en: 'Comparison', ar: 'المقارنة' },
                { en: 'What is the main intervention being compared with?', ar: 'ما هو التدخل الرئيسي الذي تُجرى المقارنة معه؟' }
              ],
              [
                { en: 'O', ar: 'O' },
                { en: 'Outcome', ar: 'المخرَج' },
                { en: 'The main results that are being examined and assessed.', ar: 'النتائج الرئيسية التي يجري فحصها وتقييمها.' }
              ],
              [
                { en: 'T', ar: 'T' },
                { en: 'Time frame', ar: 'الإطار الزمني' },
                { en: 'Time for data collection and follow-up assessment.', ar: 'الوقت اللازم لجمع البيانات وتقييم المتابعة.' }
              ]
            ]
          }
        ]
      },

      /* ===================== 3) STUDY DESIGN ===================== */
      {
        id: 'study-design',
        title: { en: 'Study Design', ar: 'تصميم الدراسة' },
        intro: { en: 'Experimental and observational designs, causal criteria, and the strengths/weaknesses of RCTs, cohort, case-control, cross-sectional, and case series.', ar: 'التصاميم التجريبية والرصدية، ومعايير السببية، ونقاط القوة والضعف للتجارب المعشّاة والأتراب والحالات-الشواهد والمقطعية وسلسلة الحالات.' },
        blocks: [
          {
            type: 'paragraph',
            html: {
              en: `Many study designs are used to undertake surgical research, including both experimental and observational designs (Fig. 6.2). The specific study design used to generate evidence is often influenced by practical considerations, such as resource availability and feasibility. Nonetheless, the study design selected to evaluate surgical interventions will largely determine our levels of confidence about cause and effect.`,
              ar: `تُستخدَم تصاميم دراساتٍ كثيرة لإجراء البحوث الجراحية، تشمل التصاميم التجريبية والرصدية معاً (الشكل 6.2). وكثيراً ما يتأثّر تصميم الدراسة المُستخدَم لتوليد الأدلة باعتباراتٍ عملية، كتوافر الموارد وقابلية التنفيذ. ومع ذلك، فإن تصميم الدراسة المُختار لتقييم التدخلات الجراحية سيحدّد إلى حدٍّ كبير مستويات ثقتنا بالسبب والنتيجة.`
            }
          },
          {
            type: 'info-box', variant: 'default',
            html: {
              en: `<strong>Fig. 6.2 — Types of clinical study designs.</strong> Clinical study designs branch into <em>Experimental</em> and <em>Observational</em>. Experimental: controlled trials (randomized or nonrandomized) and uncontrolled trials. Observational: cohort (prospective or retrospective), case-control, cross-sectional, and case report and series.`,
              ar: `<strong>الشكل 6.2 — أنواع تصاميم الدراسات السريرية.</strong> تتفرّع تصاميم الدراسات السريرية إلى <em>تجريبية</em> و<em>رصدية</em>. التجريبية: التجارب المضبوطة (معشّاة أو غير معشّاة) والتجارب غير المضبوطة. الرصدية: الأتراب (مستقبلية أو راجعة)، والحالات-الشواهد، والمقطعية، وتقرير الحالة وسلسلة الحالات.`
            }
          },
          {
            type: 'paragraph', hy: '★ معايير برادفورد هيل للسببية — عالي العائد',
            html: {
              en: `Several criteria have been proposed to establish epidemiologic evidence of causal relationships, including the set of nine criteria originally published by Sir Bradford Hill in 1965.<sup>6</sup> Distilled down to the most simplistic terms, causal relationships exist when (1) the cause precedes the effect, (2) the cause was related to the effect, and (3) we can find no other plausible explanation for the effect other than the proposed cause.<sup>7</sup> Experimental studies that are prospective and randomized usually provide the greatest insurance that these criteria are met and are associated with the highest levels of evidence. But even prospective randomized studies can lead to erroneous conclusions if they are not executed or analyzed properly. Evaluating the quality of clinical evidence requires a close look at the strengths and limitations of each type of study design (Table 6.2).`,
              ar: `اقتُرحت عدة معاييرَ لإثبات الدليل الوبائي على العلاقات السببية، منها مجموعة المعايير التسعة التي نشرها أصلاً السير برادفورد هيل عام 1965.<sup>6</sup> وباختصارها إلى أبسط العبارات، تكون العلاقات السببية موجودة حين (1) يسبق السبب النتيجة، و(2) يكون السبب مرتبطاً بالنتيجة، و(3) لا نجد تفسيراً آخر معقولاً للنتيجة غير السبب المقترَح.<sup>7</sup> والدراسات التجريبية المستقبلية والمعشّاة توفّر عادةً أكبر ضمانٍ لاستيفاء هذه المعايير، وترتبط بأعلى مستويات الأدلة. لكن حتى الدراسات المستقبلية المعشّاة يمكن أن تؤدّي إلى استنتاجاتٍ خاطئة إذا لم تُنفَّذ أو تُحلَّل بشكلٍ صحيح. ويتطلّب تقييم جودة الدليل السريري نظرةً دقيقة إلى نقاط القوة والقيود في كل نوعٍ من تصاميم الدراسات (الجدول 6.2).`
            }
          },
          {
            type: 'subheading', text: { en: 'Randomized Controlled Trials', ar: 'التجارب المعشّاة المضبوطة (RCTs)' }
          },
          {
            type: 'paragraph', hy: '★ التجربة المعشّاة = المعيار الذهبي — عالي العائد',
            html: {
              en: `When appropriately designed and conducted, randomized controlled trials (RCTs) are considered the gold standard for evaluating most types of healthcare interventions. In this study design, patients are randomly allocated to either a treatment or a control group before receiving an intervention, using an element of chance to determine the assignments, similar to tossing a coin. After randomization in a parallel design, patients are followed in exactly the same way, and the only difference is the assigned treatment group. However, patients can be exposed to more than one intervention in an RCT with a factorial or cross-over design.`,
              ar: `عند تصميمها وإجرائها على نحوٍ ملائم، تُعدّ التجارب المعشّاة المضبوطة (RCTs) المعيار الذهبي لتقييم معظم أنواع التدخلات في الرعاية الصحية. وفي هذا التصميم، يُوزَّع المرضى عشوائياً إلى مجموعةٍ علاجية أو شاهدة قبل تلقّي التدخل، باستخدام عنصر الصدفة لتحديد التوزيع، على نحوٍ يشبه رمي العملة. وبعد العشوأة في التصميم المتوازي، يُتابَع المرضى بالطريقة نفسها تماماً، ويكون الفارق الوحيد هو المجموعة العلاجية المُخصَّصة. غير أنه يمكن تعريض المرضى لأكثر من تدخلٍ واحد في تجربةٍ معشّاة ذات تصميمٍ عاملي (factorial) أو متقاطع (cross-over).`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `The RCT study design has the greatest potential for determining causation between exposure and outcome given that randomization balances both known and unknown prognostic factors (i.e., measured and unmeasured confounders) between comparison groups during the assignment of treatment. As such, the effect of the treatment on outcomes relative to the control group can be determined while other variables are kept constant and selection bias is minimized. Furthermore, randomization can facilitate blinding (also known as masking) of the identity of treatments from investigators, participants, and assessors.`,
              ar: `يمتلك تصميم التجربة المعشّاة أكبر إمكانية لتحديد السببية بين التعرّض والمخرَج، لأن العشوأة توازن العوامل الإنذارية المعروفة وغير المعروفة معاً (أي المُربِكات المقيسة وغير المقيسة) بين مجموعات المقارنة أثناء تخصيص العلاج. وبذلك يمكن تحديد تأثير العلاج في المخرَجات نسبةً إلى المجموعة الشاهدة مع إبقاء المتغيرات الأخرى ثابتة وتقليل تحيّز الانتقاء إلى أدنى حد. وعلاوةً على ذلك، يمكن للعشوأة أن تيسّر التعمية (المعروفة أيضاً بالحجب) لهوية العلاجات عن الباحثين والمشاركين والمُقيِّمين.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `RCTs can be used to compare nearly all types of interventions used in surgical patients. This includes surgical procedures, medications used before or after surgery, screening programs, or diagnostic modalities, to name a few. But although RCTs help us determine the presence and strength of a causal relationship between different surgical interventions and a given outcome, they also have several weaknesses. First, they are expensive to complete, and it can take many years to obtain results when large sample sizes are needed. Second, the results may not be generalizable to patients in everyday practice because of narrow enrollment criteria and may bias against populations historically marginalized by the healthcare system. Third, many surgical interventions are not easily amenable to randomization, either through difficulty with blinding, ethical concerns about "placebo" surgery, or patient unwillingness to have treatment determined through the process of randomization. Finally, RCTs can still yield biased results if the study is not well designed or executed properly and lacks methodologic rigor.`,
              ar: `يمكن استخدام التجارب المعشّاة لمقارنة جميع أنواع التدخلات تقريباً المستخدَمة لدى المرضى الجراحيين. ويشمل ذلك الإجراءات الجراحية، والأدوية المستخدَمة قبل الجراحة أو بعدها، وبرامج التحرّي، أو الوسائل التشخيصية، على سبيل المثال لا الحصر. لكن مع أن التجارب المعشّاة تساعدنا على تحديد وجود علاقةٍ سببية بين التدخلات الجراحية المختلفة ومخرَجٍ معيّن وقوّتها، فإن لها أيضاً عدة نقاط ضعف. أولاً، إنجازها مكلف، وقد يستغرق الحصول على النتائج سنواتٍ عديدة عند الحاجة إلى أحجام عيّناتٍ كبيرة. ثانياً، قد لا تكون النتائج قابلةً للتعميم على المرضى في الممارسة اليومية بسبب معايير التسجيل الضيّقة، وقد تتحيّز ضد الفئات المهمَّشة تاريخياً من قِبل النظام الصحي. ثالثاً، كثيرٌ من التدخلات الجراحية لا يخضع بسهولة للعشوأة، إما لصعوبة التعمية، أو للمخاوف الأخلاقية بشأن الجراحة «الوهمية» (placebo)، أو لعدم رغبة المريض في تحديد علاجه عبر عملية العشوأة. وأخيراً، يمكن أن تُسفر التجارب المعشّاة عن نتائج متحيّزة إذا لم تُصمَّم أو تُنفَّذ جيداً وافتقرت إلى الصرامة المنهجية.`
            }
          },
          {
            type: 'paragraph', hy: '★ بيان CONSORT — عالي العائد',
            html: {
              en: `To assess whether RCT findings are valid, surgeons need complete and transparent information on the methodology and results. This need for adequate RCT reporting fueled the development of the original Consolidated Standards of Reporting Trials (CONSORT) statement in 1996 and its subsequent revision in 2010.<sup>8,9</sup> The most recent CONSORT statement includes a 25-item checklist and flow diagram, which provides guidance for reporting all types of RCTs but focuses on the most common two parallel group design types. This checklist provides an easy way for surgeons to evaluate the quality of evidence derived from these types of studies.`,
              ar: `لتقييم ما إذا كانت نتائج التجربة المعشّاة صالحة، يحتاج الجرّاحون إلى معلوماتٍ كاملة وشفافة عن المنهجية والنتائج. وهذه الحاجة إلى إبلاغٍ ملائم عن التجارب المعشّاة دفعت إلى تطوير البيان الأصلي للمعايير الموحَّدة للإبلاغ عن التجارب (CONSORT) عام 1996 وتنقيحه اللاحق عام 2010.<sup>8,9</sup> ويتضمّن أحدث بيان CONSORT قائمة تحقّق من 25 بنداً ومخطّطاً انسيابياً، يقدّم توجيهاً للإبلاغ عن جميع أنواع التجارب المعشّاة لكنه يركّز على النوعين الأكثر شيوعاً من تصميم المجموعتين المتوازيتين. وتوفّر قائمة التحقّق هذه طريقةً سهلة للجرّاحين لتقييم جودة الأدلة المستمَدّة من هذه الأنواع من الدراسات.`
            }
          },
          {
            type: 'subheading', text: { en: 'Cross-Sectional Study', ar: 'الدراسة المقطعية' }
          },
          {
            type: 'paragraph',
            html: {
              en: `A cross-sectional study involves looking at research subjects who differ on one key characteristic at a specific point in time. Exposure and outcome data are collected at the same time point among subjects who are similar in most other characteristics but different in a key factor of interest. For example, this could involve patients undergoing a specific type of surgery who come from different age groups, income levels, or geographic locations.`,
              ar: `تتضمّن الدراسة المقطعية النظر إلى أفراد البحث الذين يختلفون في خاصيةٍ رئيسية واحدة عند نقطةٍ زمنية محددة. وتُجمَع بيانات التعرّض والمخرَج عند النقطة الزمنية نفسها بين أفرادٍ متشابهين في معظم الخصائص الأخرى لكنهم مختلفون في عاملٍ رئيسي محلّ الاهتمام. فمثلاً، قد يشمل ذلك مرضى يخضعون لنوعٍ محدد من الجراحة ينتمون إلى فئاتٍ عمرية أو مستويات دخلٍ أو مواقع جغرافية مختلفة.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Cross-sectional studies are commonly used to describe disease prevalence or characteristics that exist in a community or hospital setting. This study design is inexpensive and is often used to make inferences about possible relationships or to gather preliminary data to support further research and experimentation (i.e., hypothesis generating). However, these studies are limited by survival bias and cannot analyze associations longitudinally or determine causal relationships between exposure and outcome variables. Furthermore, there may be a sampling bias if the timing or selection strategy of the cross-sectional study leads to a sample that is not representative of patients in the general population.`,
              ar: `تُستخدَم الدراسات المقطعية شائعاً لوصف انتشار المرض أو الخصائص الموجودة في مجتمعٍ أو بيئةٍ مستشفوية. وهذا التصميم غير مكلف، وكثيراً ما يُستخدَم لاستنتاج علاقاتٍ ممكنة أو لجمع بياناتٍ أولية لدعم مزيدٍ من البحث والتجريب (أي توليد الفرضيات). غير أن هذه الدراسات محدودةٌ بتحيّز البقاء (survival bias)، ولا يمكنها تحليل الارتباطات طولياً أو تحديد العلاقات السببية بين متغيرات التعرّض والمخرَج. وعلاوةً على ذلك، قد يوجد تحيّز معاينة (sampling bias) إذا أدّى توقيت الدراسة المقطعية أو استراتيجية انتقائها إلى عيّنةٍ غير ممثِّلة لمرضى عموم السكان.`
            }
          },
          {
            type: 'subheading', text: { en: 'Case-Control Study', ar: 'دراسة الحالات-الشواهد' }
          },
          {
            type: 'paragraph',
            html: {
              en: `The case-control design uses a different sampling strategy in which the investigators identify a group of individuals who exhibit a specific outcome (i.e., the cases) and then compare this group to a set of individuals who do not exhibit the outcome of interest (i.e., the controls). The cases and controls are then compared with respect to the frequency of one or more past exposures. If the cases have substantially higher odds of exposure to a particular factor compared with the control subjects, it suggests an association but does not necessarily provide evidence of causal inference.`,
              ar: `يستخدم تصميم الحالات-الشواهد استراتيجية معاينةٍ مختلفة، إذ يحدّد الباحثون مجموعةً من الأفراد الذين يُظهِرون مخرَجاً محدداً (أي الحالات)، ثم يقارنون هذه المجموعة بمجموعةٍ من الأفراد الذين لا يُظهِرون المخرَج محلّ الاهتمام (أي الشواهد). ثم تُقارَن الحالات والشواهد من حيث تواتر تعرّضٍ سابق واحد أو أكثر. وإذا كانت أرجحية التعرّض لعاملٍ معيّن لدى الحالات أعلى بكثير مقارنةً بالشواهد، فإن ذلك يوحي بوجود ارتباط لكنه لا يقدّم بالضرورة دليلاً على الاستدلال السببي.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Case-control studies have numerous strengths. This study design allows investigators to examine risk factors associated with outcomes that are uncommon, to examine the association of multiple risk factors with outcomes simultaneously, and to examine outcomes that occur a long time after the exposure occurs. They are also relatively inexpensive to complete and can help generate hypotheses. On balance, however, case-control studies are limited by their retrospective design that allows the potential for recall and selection bias. Moreover, identifying valid control groups to compare to cases can be difficult, estimating the frequency of exposure in the population at large is often inaccurate, and the design allows evaluation of only one outcome at a time.`,
              ar: `لدراسات الحالات-الشواهد نقاط قوةٍ عديدة. فهذا التصميم يتيح للباحثين فحص عوامل الخطر المرتبطة بمخرَجاتٍ غير شائعة، وفحص ارتباط عوامل خطرٍ متعددة بالمخرَجات في آنٍ واحد، وفحص المخرَجات التي تحدث بعد وقتٍ طويل من حدوث التعرّض. كما أن إنجازها غير مكلف نسبياً ويمكن أن يساعد على توليد الفرضيات. ومع ذلك، فإن دراسات الحالات-الشواهد محدودةٌ بتصميمها الراجع (retrospective) الذي يتيح إمكانية تحيّز التذكّر والانتقاء. وعلاوةً على ذلك، قد يكون تحديد مجموعات شواهدَ صالحة لمقارنتها بالحالات صعباً، وتقدير تواتر التعرّض في عموم السكان كثيراً ما يكون غير دقيق، ويتيح التصميم تقييم مخرَجٍ واحد فقط في كل مرة.`
            }
          },
          {
            type: 'subheading', text: { en: 'Cohort Study', ar: 'دراسة الأتراب (Cohort)' }
          },
          {
            type: 'paragraph', hy: '★ الأتراب: مستقبلية مقابل راجعة — عالي العائد',
            html: {
              en: `A cohort study is an observational study design in which groups of subjects are identified based on their exposure to a particular risk factor and then compared with a group that has not been exposed to that same factor. This study design can be conducted from either a forward-looking (i.e., prospective) or backward-looking (i.e., retrospective) viewpoint. Prospective cohort studies are planned in advance and carried out over time to assess outcome incidence among exposure groups. In comparison, retrospective cohort studies look at data that already exist and attempt to identify risk factors for outcomes that have already occurred. Retrospective analyses of existing surgical databases, in particular, constitute one of the most common applications of this study design.<sup>10</sup> For both types of cohort studies, a higher incidence of outcomes in the exposed group suggests an association between that factor and the outcome. However, because prospective studies collect information about exposures and outcomes purposefully and systematically, they provide stronger evidence for causation.`,
              ar: `دراسة الأتراب هي تصميمٌ رصدي تُحدَّد فيه مجموعات من الأفراد بناءً على تعرّضهم لعامل خطرٍ معيّن ثم تُقارَن بمجموعةٍ لم تتعرّض للعامل نفسه. ويمكن إجراء هذا التصميم من منظورٍ تطلّعي (أي مستقبلي) أو ارتجاعي (أي راجع). فالدراسات الترابية المستقبلية تُخطَّط مسبقاً وتُنفَّذ عبر الزمن لتقييم حدوث المخرَجات بين مجموعات التعرّض. وفي المقابل، تنظر الدراسات الترابية الراجعة إلى بياناتٍ موجودة أصلاً وتحاول تحديد عوامل الخطر لمخرَجاتٍ حدثت بالفعل. وتُشكّل التحليلات الراجعة لقواعد البيانات الجراحية القائمة، على وجه الخصوص، أحد أكثر تطبيقات هذا التصميم شيوعاً.<sup>10</sup> وفي كلا نوعَي دراسات الأتراب، يوحي ارتفاع حدوث المخرَجات في المجموعة المعرَّضة بوجود ارتباطٍ بين ذلك العامل والمخرَج. غير أنه لأن الدراسات المستقبلية تجمع المعلومات عن التعرّضات والمخرَجات قصداً ومنهجياً، فإنها تقدّم دليلاً أقوى على السببية.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Cohort studies have several strengths and limitations. The advantages of cohort studies are that they are easier and less expensive to conduct than RCTs, the incidence (or rate) of exposure and outcomes can be estimated, and subjects in cohorts can be matched to limit the influence of confounding variables. In addition, enrollment criteria and outcome measures can be standardized, and—unlike case-control studies—multiple simultaneous outcome assessment is possible. However, cohort studies also have several disadvantages. Because there is no randomization, one cannot account for unmeasured imbalances in patient characteristics. Blinding or masking is difficult (or impossible retrospectively), and outcomes of interest can take a long time to occur, requiring many years of information about exposures. For retrospective studies in particular, treatment selection bias and confounding variables may lead to unmeasured differences in exposure groups over time that cannot be controlled for within statistical analysis. Moreover, interpretations can be limited because of missing data that are impossible for researchers to go back in time to collect.`,
              ar: `لدراسات الأتراب عدة نقاط قوةٍ وقيود. فمزاياها أنها أسهل وأقل كلفةً في الإجراء من التجارب المعشّاة، ويمكن تقدير حدوث (أو معدل) التعرّض والمخرَجات، ويمكن مطابقة الأفراد في الأتراب للحدّ من تأثير المتغيرات المُربِكة. إضافةً إلى ذلك، يمكن توحيد معايير التسجيل ومقاييس المخرَجات، و — خلافاً لدراسات الحالات-الشواهد — يمكن تقييم مخرَجاتٍ متعددة في آنٍ واحد. غير أن لدراسات الأتراب أيضاً عدة مساوئ. فلأنه لا توجد عشوأة، لا يمكن تفسير الاختلالات غير المقيسة في خصائص المرضى. والتعمية أو الحجب صعبة (أو مستحيلة في الراجعة)، وقد تستغرق المخرَجات محلّ الاهتمام وقتاً طويلاً لتحدث، مما يتطلّب سنواتٍ عديدة من المعلومات عن التعرّضات. وفي الدراسات الراجعة على وجه الخصوص، قد يؤدّي تحيّز انتقاء العلاج والمتغيرات المُربِكة إلى فروقٍ غير مقيسة في مجموعات التعرّض عبر الزمن لا يمكن ضبطها ضمن التحليل الإحصائي. وعلاوةً على ذلك، قد تكون التفسيرات محدودة بسبب البيانات المفقودة التي يستحيل على الباحثين العودة بالزمن لجمعها.`
            }
          },
          {
            type: 'paragraph', hy: '★ STROBE وقوائم تقييم قواعد البيانات — عالي العائد',
            html: {
              en: `To assess the evidence quality derived from different types of cohort studies, several simplified checklist methods have been developed. The Strengthening the Reporting of Observational Studies in Epidemiology (STROBE) statement is one of these checklists that provides an organized system for assessing observational study methodology and results that is similar to the CONSORT system used for RCTs.<sup>11</sup> STROBE provides guidance on how to report critical components of research studies from all types of observational study designs, including cohort, case-control, and cross-sectional study designs.`,
              ar: `لتقييم جودة الأدلة المستمَدّة من أنواع دراسات الأتراب المختلفة، طُوِّرت عدة طرائق مبسَّطة لقوائم التحقّق. وبيان «تعزيز الإبلاغ عن الدراسات الرصدية في الوبائيات» (STROBE) هو إحدى هذه القوائم التي توفّر نظاماً منظَّماً لتقييم منهجية الدراسات الرصدية ونتائجها، مشابهاً لنظام CONSORT المستخدَم للتجارب المعشّاة.<sup>11</sup> ويوفّر STROBE توجيهاً حول كيفية الإبلاغ عن المكوّنات الحاسمة للدراسات البحثية من جميع أنواع التصاميم الرصدية، بما فيها تصاميم الأتراب والحالات-الشواهد والمقطعية.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `As part of a series of articles on research methods published in a special issue of JAMA Surgery in 2018, another checklist was proposed for evaluating the quality of evidence derived from databases commonly used in surgical outcomes research.<sup>10</sup> This checklist consists of 10 items for review that can be used when evaluating the findings of retrospective cohort studies or considering questions that might be reasonably addressed using these databases. Most notably, this includes ensuring the database is well-matched to a focused research question of interest and that missing data are addressed through the statistical analysis, including imputation or sensitivity analyses. In the same issue of JAMA Surgery, in-depth information was provided for 13 of the most popular surgical databases, including the National Inpatient Sample (NIS); Surveillance, Epidemiology, and End Results (SEER) Program<sup>12</sup>; Medicare Claims<sup>13</sup>; National Surgical Quality Improvement Program (NSQIP)<sup>14</sup>; Society of Vascular Surgery Vascular Quality Initiative (SVS-VQI)<sup>15</sup>; and the Society of Thoracic Surgeons (STS) National Database.<sup>16</sup>`,
              ar: `ضمن سلسلة مقالاتٍ عن طرائق البحث نُشرت في عددٍ خاص من JAMA Surgery عام 2018، اقتُرحت قائمة تحقّق أخرى لتقييم جودة الأدلة المستمَدّة من قواعد البيانات الشائعة الاستخدام في أبحاث المخرَجات الجراحية.<sup>10</sup> وتتألّف هذه القائمة من 10 بنودٍ للمراجعة يمكن استخدامها عند تقييم نتائج دراسات الأتراب الراجعة أو عند النظر في أسئلةٍ قد يُعالَج معقولاً باستخدام هذه القواعد. والأبرز أن ذلك يشمل التأكّد من حُسن مطابقة قاعدة البيانات لسؤالٍ بحثي مركَّز محلّ الاهتمام، ومن معالجة البيانات المفقودة عبر التحليل الإحصائي، بما في ذلك الإسناد (imputation) أو تحليلات الحساسية. وفي العدد نفسه من JAMA Surgery، قُدِّمت معلوماتٌ متعمّقة عن 13 من أكثر قواعد البيانات الجراحية شيوعاً، منها: العيّنة الوطنية للمرضى الداخليين (NIS)؛ وبرنامج المراقبة والوبائيات والنتائج النهائية (SEER)<sup>12</sup>؛ ومطالبات Medicare<sup>13</sup>؛ والبرنامج الوطني لتحسين جودة الجراحة (NSQIP)<sup>14</sup>؛ ومبادرة جودة الأوعية لجمعية جراحة الأوعية (SVS-VQI)<sup>15</sup>؛ وقاعدة البيانات الوطنية لجمعية جرّاحي الصدر (STS).<sup>16</sup>`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Understanding the strengths and weaknesses of different data sources is essential to interpret findings and assess evidence quality. Some of these datasets use prospectively collected clinical data extracted by clinical reviewers (e.g., NSQIP, SEER, SVS-VQI, STS), whereas others use administrative claims data (e.g., NIS, Medicare) collected for insurance purposes. How data are collected affects the conclusions that can be made and the types of questions that can be appropriately answered. Other factors to consider include whether a dataset tracks only an index episode or can account for care delivered or complications occurring outside of the initial hospitalization; whether the dataset is a sample or complete registry, thereby altering any epidemiologic conclusions; whether the patients included in the dataset are reflective of the broad community of surgeons or only more specialized centers participating in a registry; how data variables are defined in relation to clinical care; and finally how accurately the data included are ascertained. These factors all affect the conclusions of the study and the generalizability of the findings to any given population.`,
              ar: `فهم نقاط القوة والضعف في مصادر البيانات المختلفة أساسيٌّ لتفسير النتائج وتقييم جودة الأدلة. فبعض مجموعات البيانات هذه تستخدم بياناتٍ سريرية مجموعة على نحوٍ مستقبلي يستخرجها مراجعون سريريون (مثل NSQIP وSEER وSVS-VQI وSTS)، بينما تستخدم أخرى بيانات المطالبات الإدارية (مثل NIS وMedicare) المجموعة لأغراض التأمين. وكيفية جمع البيانات تؤثّر في الاستنتاجات التي يمكن استخلاصها وفي أنواع الأسئلة التي يمكن الإجابة عنها على نحوٍ ملائم. ومن العوامل الأخرى التي يجب مراعاتها: ما إذا كانت مجموعة البيانات تتتبّع حلقةً مرجعية فقط أم يمكنها تفسير الرعاية المقدَّمة أو المضاعفات الحادثة خارج الاستشفاء الأولي؛ وما إذا كانت مجموعة البيانات عيّنة أم سجلاً كاملاً، مما يغيّر أي استنتاجاتٍ وبائية؛ وما إذا كان المرضى المُدرَجون في مجموعة البيانات يعكسون عموم مجتمع الجرّاحين أم فقط المراكز الأكثر تخصصاً المشارِكة في سجل؛ وكيف تُعرَّف متغيرات البيانات بالنسبة إلى الرعاية السريرية؛ وأخيراً مدى دقة التحقّق من البيانات المُدرَجة. وكل هذه العوامل تؤثّر في استنتاجات الدراسة وقابلية تعميم النتائج على أي مجموعةٍ معيّنة.`
            }
          },
          {
            type: 'subheading', text: { en: 'Case Series and Reports', ar: 'سلسلة الحالات والتقارير' }
          },
          {
            type: 'paragraph',
            html: {
              en: `Historically, the surgical literature has relied on case series and case reports to describe surgical interventions and patient outcomes. These have been the most highly cited type of study design in the surgical literature until the past couple of decades.<sup>17</sup> Observations are made on a series of individuals, usually all receiving the same surgical intervention, but with no control group. The sampling of a case series is based on either exposure or outcomes, but not both. For example, a series could include all patients who underwent surgery at a single institution over a decade, or a case report might describe patients who experienced some rare adverse event after surgery.`,
              ar: `تاريخياً، اعتمدت الأدبيات الجراحية على سلسلة الحالات وتقارير الحالة لوصف التدخلات الجراحية ومخرَجات المرضى. وكانت هذه أكثر أنواع تصاميم الدراسات استشهاداً في الأدبيات الجراحية حتى العقدين الماضيين.<sup>17</sup> وتُجرى المشاهدات على سلسلةٍ من الأفراد، يتلقّون عادةً جميعاً التدخل الجراحي نفسه، لكن دون مجموعةٍ شاهدة. وتقوم معاينة سلسلة الحالات إما على التعرّض أو على المخرَجات، لكن ليس كليهما. فمثلاً، قد تشمل سلسلةٌ جميع المرضى الذين خضعوا للجراحة في مؤسسةٍ واحدة على مدى عقد، أو قد يصف تقرير حالةٍ مرضى تعرّضوا لحدثٍ ضائر نادر بعد الجراحة.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `The strength of case series and reports lies in their ability to provide both an in-depth narrative and granular clinical information on a given topic when other study designs cannot be carried out. This in turn may help to generate new hypotheses. However, the main limitation of this study design is the lack of ability to generalize findings or to establish a causal relationship between exposures and outcomes. Case series and reports cannot be comparative, and no absolute risk or relative effect measures for an outcome can be calculated. As such, studies with these designs are nearly always considered low-quality evidence.`,
              ar: `تكمن قوة سلسلة الحالات والتقارير في قدرتها على تقديم سردٍ متعمّق ومعلوماتٍ سريرية دقيقة عن موضوعٍ معيّن حين يتعذّر إجراء تصاميم دراساتٍ أخرى. وهذا بدوره قد يساعد على توليد فرضياتٍ جديدة. غير أن القيد الرئيسي لهذا التصميم هو انعدام القدرة على تعميم النتائج أو إثبات علاقةٍ سببية بين التعرّضات والمخرَجات. فسلسلة الحالات والتقارير لا يمكن أن تكون مقارِنة، ولا يمكن حساب أي مقاييس للخطر المطلق أو التأثير النسبي لمخرَج. ولذلك، تُعدّ الدراسات بهذه التصاميم دائماً تقريباً دليلاً منخفض الجودة.`
            }
          },
          {
            type: 'table', hy: '★ نقاط القوة والضعف لتصاميم الدراسات — عالي العائد',
            caption: { en: 'TABLE 6.2 — Strengths and Weaknesses of Common Study Designs Used in Clinical Research', ar: 'الجدول 6.2 — نقاط القوة والضعف لتصاميم الدراسات الشائعة المستخدَمة في البحث السريري' },
            headers: [
              { en: 'Study design', ar: 'تصميم الدراسة' },
              { en: 'Characteristic', ar: 'الخاصية' },
              { en: 'Strengths', ar: 'نقاط القوة' },
              { en: 'Weaknesses', ar: 'نقاط الضعف' }
            ],
            rows: [
              [
                { en: 'Randomized controlled trial', ar: 'التجربة المعشّاة المضبوطة' },
                { en: 'Allocation of subjects to experimental or control group by chance', ar: 'توزيع الأفراد إلى مجموعةٍ تجريبية أو شاهدة بالصدفة' },
                { en: '• Ability to establish causal effects between exposure and outcomes<br>• Can study more than one intervention', ar: '• القدرة على إثبات التأثيرات السببية بين التعرّض والمخرَجات<br>• يمكن دراسة أكثر من تدخلٍ واحد' },
                { en: '• Expensive<br>• Can take a long time<br>• Not suitable for rare events<br>• Often low generalizability because of selection criteria', ar: '• مكلفة<br>• قد تستغرق وقتاً طويلاً<br>• غير ملائمة للأحداث النادرة<br>• قابلية تعميمٍ منخفضة غالباً بسبب معايير الانتقاء' }
              ],
              [
                { en: 'Cohort study', ar: 'دراسة الأتراب' },
                { en: 'Cohort of subjects is compared based on different exposures', ar: 'يُقارَن تربٌ من الأفراد بناءً على تعرّضاتٍ مختلفة' },
                { en: '• High generalizability<br>• Can study rare exposures and multiple outcomes<br>• Some potential to establish causal effects', ar: '• قابلية تعميمٍ عالية<br>• يمكن دراسة التعرّضات النادرة والمخرَجات المتعددة<br>• بعض الإمكانية لإثبات التأثيرات السببية' },
                { en: '• Can take a long time (prospective)<br>• Selection bias<br>• Can be expensive', ar: '• قد تستغرق وقتاً طويلاً (المستقبلية)<br>• تحيّز الانتقاء<br>• قد تكون مكلفة' }
              ],
              [
                { en: 'Case-control study', ar: 'دراسة الحالات-الشواهد' },
                { en: 'Cases are compared with controls with respect to exposure', ar: 'تُقارَن الحالات بالشواهد من حيث التعرّض' },
                { en: '• Can study rare outcomes and multiple exposures<br>• Relatively inexpensive<br>• Hypothesis generating', ar: '• يمكن دراسة المخرَجات النادرة والتعرّضات المتعددة<br>• غير مكلفة نسبياً<br>• مولِّدة للفرضيات' },
                { en: '• Selection bias<br>• Recall bias<br>• Limited potential to establish causal effects<br>• Can only study one outcome', ar: '• تحيّز الانتقاء<br>• تحيّز التذكّر<br>• إمكانية محدودة لإثبات التأثيرات السببية<br>• يمكن دراسة مخرَجٍ واحد فقط' }
              ],
              [
                { en: 'Cross-sectional study', ar: 'الدراسة المقطعية' },
                { en: 'Exposure and outcomes measured at same point in time', ar: 'يُقاس التعرّض والمخرَجات عند النقطة الزمنية نفسها' },
                { en: '• Use for describing disease prevalence<br>• Fast and inexpensive<br>• Hypothesis generating', ar: '• تُستخدَم لوصف انتشار المرض<br>• سريعة وغير مكلفة<br>• مولِّدة للفرضيات' },
                { en: '• Sample bias<br>• Survival bias<br>• Very limited potential to establish causal effects', ar: '• تحيّز المعاينة<br>• تحيّز البقاء<br>• إمكانية محدودة جداً لإثبات التأثيرات السببية' }
              ],
              [
                { en: 'Case series and report', ar: 'سلسلة الحالات والتقرير' },
                { en: 'Detailed description of one or more subjects (i.e., cases) without a control group', ar: 'وصفٌ مفصّل لفردٍ واحد أو أكثر (أي الحالات) دون مجموعةٍ شاهدة' },
                { en: '• Very detailed<br>• Inexpensive<br>• Hypothesis generating', ar: '• مفصّلة جداً<br>• غير مكلفة<br>• مولِّدة للفرضيات' },
                { en: '• Selection bias<br>• Not generalizable<br>• No ability to establish causal effects', ar: '• تحيّز الانتقاء<br>• غير قابلة للتعميم<br>• لا قدرة على إثبات التأثيرات السببية' }
              ]
            ]
          }
        ]
      },

    quizMeta: {
      title: 'بنك الأسئلة — التقييم النقدي للمخرَجات الجراحية',
      intro: 'أسئلة مستخرجة من فقرات الفصل المهمة (الطب المبني على الأدلة، تصاميم الدراسات، التحليل التلوي وفعالية التكلفة، تصنيف الأدلة، الصلاحية والتحيّز، اختبار الفرضية). بدّل اللغة من الأعلى.'
    },

    quiz: []
  };
})();
