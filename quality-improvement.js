/* ============================================================
   فصل 7 — برامج تحسين الجودة الجراحية (Surgical Quality Improvement Programs)
   المصدر: Sabiston Textbook of Surgery, 22nd ed., Chapter 7
   المؤلفون: Kristen Kaiser, Karl Bilimoria, and Ryan Merkow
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
      pageTitle: 'برامج تحسين الجودة الجراحية — البورد الجراحي',
      title: 'برامج تحسين الجودة الجراحية',
      brand: 'M Y · E X A M S',
      subtitle: 'Surgical Quality Improvement Programs · فصل 7 · Kaiser, Bilimoria & Merkow',
      metaItems: [
        { icon: '📊', text: 'فصل 7' },
        { icon: '🏥', text: 'التدريب الجراحي وضبط الجودة' },
        { icon: '🌐', text: 'إنكليزي ↔ عربي' },
        { icon: '📋', text: '4 جداول' }
      ],
      footer: {
        brand: 'M Y · E X A M S',
        line1: 'منصة تحضير البورد الجراحي',
        line2: 'المصدر: Sabiston Textbook of Surgery, 22nd ed., Ch. 7 — مادة مُعاد صياغتها ثنائية اللغة للأغراض التعليمية'
      }
    },

    tabs: [
      { id: 'background', icon: '🎯', label: { en: 'Background', ar: 'الخلفية' } },
      { id: 'measurement', icon: '📐', label: { en: 'Quality Measurement', ar: 'قياس الجودة' } },
      { id: 'data-sources', icon: '🗄️', label: { en: 'Data Sources', ar: 'مصادر البيانات' } },
      { id: 'challenges', icon: '⚖️', label: { en: 'Challenges in Reporting', ar: 'تحديات الإبلاغ' } },
      { id: 'mechanisms', icon: '⚙️', label: { en: 'Mechanisms & Programs', ar: 'الآليات والبرامج' } },
      { id: 'teams', icon: '👥', label: { en: 'QI Teams', ar: 'فرق تحسين الجودة' } },
      { id: 'methods', icon: '🔄', label: { en: 'QI Methods', ar: 'طرائق التحسين' } },
      { id: 'future', icon: '🔮', label: { en: 'Future & Conclusions', ar: 'المستقبل والخلاصة' } },
      { id: 'quiz', icon: '📝', label: { en: 'Question Bank', ar: 'بنك الأسئلة' } }
    ],

    keypoints: {
      center: { en: 'Surgical Quality Improvement (QI)', ar: 'تحسين الجودة الجراحية (QI)' },
      branches: [
        {
          icon: '🏛️', title: { en: 'Donabedian Framework', ar: 'إطار Donabedian' },
          items: [
            { en: 'Structure · Process · Outcome', ar: 'البنية · العملية · المُخرَج' },
            { en: 'IOM 6 domains: safe, timely, effective, efficient, equitable, patient-centered', ar: 'مجالات IOM الستة: آمن، في الوقت المناسب، فعّال، كفؤ، منصف، متمحور حول المريض' }
          ]
        },
        {
          icon: '🗄️', title: { en: 'Data Sources', ar: 'مصادر البيانات' },
          items: [
            { en: 'Clinical (NSQIP) — reliable, costly, sampled', ar: 'سريرية (NSQIP) — موثوقة، مكلفة، عيّنات' },
            { en: 'Administrative (billing) — cheap, longitudinal, over/under-reports', ar: 'إدارية (الفوترة) — رخيصة، طولية، تُفرِط/تُنقِص الإبلاغ' }
          ]
        },
        {
          icon: '⚖️', title: { en: 'Measurement Challenges', ar: 'تحديات القياس' },
          items: [
            { en: 'Risk adjustment · reliability (ACS ≥0.4 moderate)', ar: 'تعديل الخطورة · الموثوقية (ACS ≥0.4 معتدلة)' },
            { en: 'Attribution · defining outliers & reporting', ar: 'العزو · تعريف القيم الشاذة والإبلاغ' }
          ]
        },
        {
          icon: '🏥', title: { en: 'Programs', ar: 'البرامج' },
          items: [
            { en: 'ACS NSQIP, VA NSQIP, STS, NCDB, Vizient, Leapfrog', ar: 'ACS NSQIP، VA NSQIP، STS، NCDB، Vizient، Leapfrog' },
            { en: 'Collaboratives: MSQC, ISQIC, SCOAP', ar: 'التعاونيات: MSQC، ISQIC، SCOAP' }
          ]
        },
        {
          icon: '⚙️', title: { en: 'Surgery-Specific QI', ar: 'تحسين خاص بالجراحة' },
          items: [
            { en: 'SSI reduction bundles (ISQIC: −30% SSI)', ar: 'حزم خفض انتان الموضع (ISQIC: −30%)' },
            { en: 'Enhanced Recovery Programs (ERAS/ERP)', ar: 'برامج التعافي المعزَّز (ERAS/ERP)' }
          ]
        },
        {
          icon: '🔄', title: { en: 'QI Methods', ar: 'طرائق التحسين' },
          items: [
            { en: 'PDSA cycle · Balanced Scorecard', ar: 'دورة PDSA · بطاقة الأداء المتوازن' },
            { en: 'DMAIC (Lean/Six Sigma): Define-Measure-Analyze-Improve-Control', ar: 'DMAIC (لين/ستة سيغما): تعريف-قياس-تحليل-تحسين-ضبط' }
          ]
        }
      ]
    },

    sections: [
      /* ===================== 1) BACKGROUND ===================== */
      {
        id: 'background',
        title: { en: 'Background', ar: 'الخلفية' },
        intro: { en: 'Why quality matters in surgery, the IOM report, and the rationale for continuous QI.', ar: 'لماذا تهمّ الجودة في الجراحة، تقرير معهد الطب، والأساس المنطقي للتحسين المستمر.' },
        blocks: [
          {
            type: 'paragraph', hy: '★ تقرير IOM ومجالات الجودة الستة — عالي العائد',
            html: {
              en: `It is well known that low-quality care results in harm to individual patients and has a significant economic burden on patients, hospitals, payers, and the overall healthcare system. More than two decades ago, the Institute of Medicine (IOM), now the National Academy of Medicine, Committee on Quality of Health Care published <em>To Err Is Human</em>, describing widespread patient safety issues in the United States and concluding that considerable variations exist in patient care across regions, hospitals, and individual practitioners. The IOM highlighted six key domains of quality patient care: safety, timely, effective, efficient, equitable, and patient centered to provide a structure for subsequent improvement efforts.<sup>1,2</sup>`,
              ar: `من المعروف جيداً أن الرعاية منخفضة الجودة تؤدّي إلى أذى للمرضى الأفراد وتُحمّل عبئاً اقتصادياً كبيراً على المرضى والمستشفيات والجهات الدافعة والنظام الصحي ككل. وقبل أكثر من عقدين، نشرت لجنة جودة الرعاية الصحية في معهد الطب (IOM)، المعروف الآن بالأكاديمية الوطنية للطب، كتاب <em>To Err Is Human</em> (أن نُخطئ أمرٌ بشري)، واصفةً قضايا سلامة المرضى الواسعة الانتشار في الولايات المتحدة، وخلصت إلى وجود تبايناتٍ كبيرة في رعاية المرضى عبر المناطق والمستشفيات والممارسين الأفراد. وأبرز المعهد ستة مجالاتٍ رئيسية لرعاية المرضى الجيدة: الأمان، والتوقيت المناسب، والفعالية، والكفاءة، والإنصاف، والتمحور حول المريض، بغية توفير بنيةٍ لجهود التحسين اللاحقة.<sup>1,2</sup>`
            }
          },
          {
            type: 'paragraph', hy: '★ مثال نيويورك التاريخي (خفض الوفيات >40%) — عالي العائد',
            html: {
              en: `The IOM concerns were particularly relevant in surgery, in which variation in outcomes is well documented and improvement efforts can be quite effective.<sup>3</sup> For an historical example, consider the publicly reported variation in perioperative mortality after coronary artery bypass surgery (0%–15%) across hospitals and systems in New York State.<sup>3</sup> Quality improvement (QI) efforts were developed and instituted that resulted in a mortality reduction by over 40%.<sup>3</sup> In addition to other factors, this experience motivated the expansion of surgical QI programs. Although significant improvement has been achieved, continued variation in the quality of care and the constantly changing healthcare landscape are reminders of the need for continuous QI efforts within the field of surgery.`,
              ar: `كانت مخاوف معهد الطب وثيقة الصلة بالجراحة بشكلٍ خاص، حيث إن التباين في المُخرَجات موثَّقٌ جيداً ويمكن لجهود التحسين أن تكون فعّالة للغاية.<sup>3</sup> وكمثالٍ تاريخي، انظر إلى التباين المُبلَّغ عنه علناً في الوفيات حول العمل الجراحي بعد جراحة مجازة الشريان التاجي (0%–15%) عبر المستشفيات والأنظمة في ولاية نيويورك.<sup>3</sup> فقد طُوِّرت ونُفِّذت جهود تحسين الجودة (QI) التي أسفرت عن خفض الوفيات بأكثر من 40%.<sup>3</sup> وإضافةً إلى عواملَ أخرى، حفّزت هذه التجربة توسّع برامج تحسين الجودة الجراحية. ومع تحقيق تحسّنٍ كبير، فإن استمرار التباين في جودة الرعاية والمشهد الصحي المتغيّر باستمرار هما تذكيرٌ بالحاجة إلى جهود تحسينٍ مستمرة ضمن مجال الجراحة.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `QI methodology comes in a variety of different forms, which all rely on data capture, measurement, and reporting. Many programs and methods have been proposed, all with unique strengths and weaknesses. This chapter will discuss many of these and provide a foundation of knowledge regarding the measurement of quality and the challenges associated with QI. We first will discuss specific ways to measure and report quality, then we will go into a discussion of various data collection methods, and we will finish with mechanisms and programs in place for surgical QI. Challenges and future directions of surgical quality will be discussed throughout the chapter.`,
              ar: `تأتي منهجية تحسين الجودة بأشكالٍ مختلفة متنوعة، تعتمد جميعها على التقاط البيانات وقياسها والإبلاغ عنها. وقد اقتُرحت برامجُ وطرائقُ كثيرة، لكلٍّ منها نقاط قوةٍ وضعفٍ فريدة. وسيناقش هذا الفصل كثيراً منها ويوفّر أساساً معرفياً حول قياس الجودة والتحديات المرتبطة بتحسينها. سنناقش أولاً طرائقَ محدّدة لقياس الجودة والإبلاغ عنها، ثم ننتقل إلى مناقشة طرائق جمع البيانات المختلفة، ونختم بالآليات والبرامج القائمة لتحسين الجودة الجراحية. وسنناقش التحديات والتوجّهات المستقبلية للجودة الجراحية في جميع أنحاء الفصل.`
            }
          }
        ]
      },

      /* ===================== 2) SURGICAL QUALITY MEASUREMENT ===================== */
      {
        id: 'measurement',
        title: { en: 'Surgical Quality Measurement', ar: 'قياس الجودة الجراحية' },
        intro: { en: "Donabedian's framework (structure, process, outcome) plus accessibility, timeliness, value, and equity.", ar: 'إطار Donabedian (البنية، العملية، المُخرَج) إضافةً إلى إمكانية الوصول والتوقيت والقيمة والإنصاف.' },
        blocks: [
          {
            type: 'paragraph', hy: '★ إطار Donabedian: بنية/عملية/مُخرَج — عالي العائد',
            html: {
              en: `Surgical quality can be captured in many ways. Conventionally, this has been based on Donabedian's conceptual framework: structure, process, and outcome (Table 7.1).<sup>4–6</sup> Each of these domains carries unique strengths and weaknesses and is the foundation of QI work (Fig. 7.1). True quality relies on facets of each domain. Although surgical quality relies primarily on clinical outcomes assessment, such as morbidity and mortality, more recently, a call to consider other elements of quality is underway.<sup>7,8</sup> Examples include cost-effectiveness or value of care, patient-reported measures, and health equity.<sup>9</sup>`,
              ar: `يمكن التقاط الجودة الجراحية بطرقٍ عديدة. وتقليدياً، استند ذلك إلى الإطار المفاهيمي لـ Donabedian: البنية، والعملية، والمُخرَج (الجدول 7.1).<sup>4–6</sup> ويحمل كلٌّ من هذه المجالات نقاط قوةٍ وضعفٍ فريدة، وهو أساس عمل تحسين الجودة (الشكل 7.1). وتعتمد الجودة الحقيقية على جوانبَ من كل مجال. ومع أن الجودة الجراحية تعتمد بشكلٍ رئيسي على تقييم المُخرَجات السريرية، كالمراضة والوفيات، إلا أنه قد ظهرت مؤخراً دعوةٌ للنظر في عناصرَ أخرى للجودة.<sup>7,8</sup> ومن الأمثلة على ذلك مردودية التكلفة أو قيمة الرعاية، والمقاييس المُبلَّغة من المريض، والإنصاف الصحي.<sup>9</sup>`
            }
          },
          {
            type: 'table', hy: '★ إطار Donabedian (تعريفات/أمثلة/إيجابيات/سلبيات) — عالي العائد',
            caption: { en: "TABLE 7.1 — Donabedian's Framework Components Including Definitions, Examples, Pros, and Cons", ar: 'الجدول 7.1 — مكوّنات إطار Donabedian شاملةً التعريفات والأمثلة والإيجابيات والسلبيات' },
            headers: [
              { en: 'Component', ar: 'المكوّن' },
              { en: 'Definition', ar: 'التعريف' },
              { en: 'Examples', ar: 'الأمثلة' },
              { en: 'Pros', ar: 'الإيجابيات' },
              { en: 'Cons', ar: 'السلبيات' }
            ],
            rows: [
              [
                { en: '<strong>Structure</strong>', ar: '<strong>البنية</strong>' },
                { en: 'Setting and components of where the care is being delivered', ar: 'الإطار ومكوّنات المكان الذي تُقدَّم فيه الرعاية' },
                { en: 'Hospital volume, providers available, nurse-to-patient ratio', ar: 'حجم المستشفى، ومقدّمو الرعاية المتاحون، ونسبة الممرضات إلى المرضى' },
                { en: 'Universal definitions, quantitative, easy to study and collect', ar: 'تعريفات شاملة (عالمية)، كمّية، سهلة الدراسة والجمع' },
                { en: 'Difficulty drawing relationship between measure and quality of care provided to patient', ar: 'صعوبة استخلاص العلاقة بين المقياس وجودة الرعاية المقدَّمة للمريض' }
              ],
              [
                { en: '<strong>Process</strong>', ar: '<strong>العملية</strong>' },
                { en: 'Series of steps taken to deliver clinical care', ar: 'سلسلة من الخطوات المتّخذة لتقديم الرعاية السريرية' },
                { en: 'Perioperative antibiotic use, adjuvant therapy, deep venous thrombosis prophylaxis', ar: 'استخدام الصادات حول الجراحة، والمعالجة المساعدة، والوقاية من خثار الأوردة العميقة' },
                { en: 'Minimal data collection burden, linkage to some outcomes', ar: 'عبء جمع بياناتٍ ضئيل، وارتباط ببعض المُخرَجات' },
                { en: 'Difficulty defining patient cohort, unclear relationships between quality and process measures', ar: 'صعوبة تعريف زمرة المرضى، وعلاقاتٌ غير واضحة بين الجودة ومقاييس العملية' }
              ],
              [
                { en: '<strong>Outcome</strong>', ar: '<strong>المُخرَج</strong>' },
                { en: 'End points in care', ar: 'نقاط النهاية في الرعاية' },
                { en: 'Morbidity, mortality, recurrence', ar: 'المراضة، الوفيات، النكس' },
                { en: 'Easy to assess, interpret, and compare', ar: 'سهلة التقييم والتفسير والمقارنة' },
                { en: 'Not always best surrogate, rare events, increasingly susceptible to bias', ar: 'ليست دائماً أفضل بديل، أحداثٌ نادرة، عُرضةٌ متزايدة للتحيّز' }
              ]
            ]
          },
          {
            type: 'info-box', variant: 'default',
            html: {
              en: `<strong>Fig. 7.1 — Conceptual model of quality improvement (QI) collaborative.</strong> The model links collaborative support, hospital QI need, hospital QI leadership/support and capacity, hospital QI characteristics (culture), the surgical QI team (composition, dynamic, attributes) and surgical QI framework, the perioperative microsystems (microsystem QI environment, culture, and leadership), and system and process changes — together driving outcome improvements. (From Wandling MW, Minami CA, Johnson JK, et al. Development of a conceptual model for surgical quality improvement collaboratives: facilitating the implementation and evaluation of collaborative quality improvement. JAMA Surg. 2016;151[12]:1181-1183.)`,
              ar: `<strong>الشكل 7.1 — النموذج المفاهيمي للتعاونية في تحسين الجودة (QI).</strong> يربط النموذج بين دعم التعاونية، والحاجة إلى تحسين الجودة في المستشفى، وقيادة تحسين الجودة في المستشفى ودعمها وقدرتها، وخصائص تحسين الجودة في المستشفى (الثقافة)، وفريق تحسين الجودة الجراحي (التكوين، والديناميكية، والسمات) وإطار تحسين الجودة الجراحي، والأنظمة الدقيقة حول الجراحة (بيئة وثقافة وقيادة تحسين الجودة في النظام الدقيق)، والتغييرات في النظام والعملية — وتؤدّي مجتمعةً إلى تحسّن المُخرَجات. (عن: Wandling MW, Minami CA, Johnson JK, et al. JAMA Surg. 2016;151[12]:1181-1183.)`
            }
          },
          {
            type: 'subheading', text: { en: 'Structure', ar: 'البنية' }
          },
          {
            type: 'paragraph',
            html: {
              en: `Structural components of quality are usually blunt measures determined by the setting in which care is delivered. Examples of structural components include hospital volume, provider-specific case volumes, availability of subspecialty services, and nurse-to-patient ratio. Measuring structural components is generally easy and readily available, mainly because they carry universal definitions and are a quantitative value. Limitations lie within the specific mechanistic relationship of these structural components to actual healthcare quality.`,
              ar: `المكوّنات البنيوية للجودة هي عادةً مقاييس فجّة (غير دقيقة) يحدّدها الإطار الذي تُقدَّم فيه الرعاية. ومن أمثلة المكوّنات البنيوية: حجم المستشفى، وأحجام الحالات الخاصة بكل مقدّم رعاية، وتوافر خدمات الاختصاصات الفرعية، ونسبة الممرضات إلى المرضى. وقياس المكوّنات البنيوية سهلٌ ومتاحٌ بسهولةٍ عموماً، ويعود ذلك أساساً إلى أنها تحمل تعريفاتٍ شاملة (عالمية) وهي قيمةٌ كمّية. وتكمن المحدوديات في العلاقة الآلية المحدّدة بين هذه المكوّنات البنيوية وجودة الرعاية الصحية الفعلية.`
            }
          },
          {
            type: 'paragraph', hy: '★ علاقة الحجم-المُخرَج وعتبات الحجم — عالي العائد',
            html: {
              en: `One simple example is the volume-outcome relationship. This metric is frequently used in quality assessment; however, the actual mechanisms that account for the association between volume and outcome are often heterogenous depending on the hospital context and, for the most part, have not been elucidated.<sup>10</sup> In an attempt to protect the public against unqualified providers, standard minimum volume thresholds for specific operations have been put in place by national societies and accreditation boards.<sup>8,11,12</sup> These efforts have been met with mixed reactions because of the imperfect relationship between volume and outcomes. For example, there are examples of low-volume surgeons and/or hospitals that provide exceptional quality of care because of access to mentors and subspecialty providers or services. As such, volume alone, a structural component of quality, is not as obvious as it may seem. It is more important to further evaluate underlying institutional factors and mechanisms that lead to differences in outcomes, not only on an individual structural component.<sup>13</sup>`,
              ar: `أحد الأمثلة البسيطة هو علاقة الحجم-المُخرَج. ويُستخدَم هذا المقياس بكثرةٍ في تقييم الجودة؛ إلا أن الآليات الفعلية التي تفسّر الارتباط بين الحجم والمُخرَج غالباً ما تكون غير متجانسة تبعاً لسياق المستشفى، وفي معظمها لم تُوضَّح.<sup>10</sup> وفي محاولةٍ لحماية الجمهور من مقدّمي الرعاية غير المؤهّلين، وُضِعت عتبات حجمٍ دنيا معيارية لعملياتٍ محدّدة من قِبل الجمعيات الوطنية ومجالس الاعتماد.<sup>8,11,12</sup> وقد قوبلت هذه الجهود بردود فعلٍ متباينة بسبب العلاقة غير الكاملة بين الحجم والمُخرَجات. فمثلاً، هناك أمثلةٌ على جرّاحين و/أو مستشفياتٍ منخفضة الحجم تقدّم جودة رعايةٍ استثنائية بفضل الوصول إلى المُرشِدين ومقدّمي رعاية أو خدمات الاختصاصات الفرعية. ولذلك فإن الحجم وحده — وهو مكوّنٌ بنيوي للجودة — ليس بالوضوح الذي قد يبدو عليه. والأهمّ هو مواصلة تقييم العوامل والآليات المؤسسية الكامنة التي تؤدّي إلى الاختلافات في المُخرَجات، وليس على مكوّنٍ بنيويٍّ مفردٍ فقط.<sup>13</sup>`
            }
          },
          {
            type: 'subheading', text: { en: 'Process', ar: 'العملية' }
          },
          {
            type: 'paragraph', hy: '★ مقاييس العملية (SCIP، الحزم) — عالي العائد',
            html: {
              en: `Process measures refer to the actual clinical care provided to patients. Examples include receipt of adjuvant therapy in colon cancer and perioperative antibiotic use (Surgical Care Improvement Project [SCIP]). Processes of care are an easier way to evaluate individual hospital quality and variation because process measures are not limited by event rates or the need for complex risk adjustment.<sup>14,15</sup> Other benefits include a minimal burden to collect data and a clear linkage to some outcomes (i.e., patients receiving venous thromboembolism prophylaxis). However, many challenges exist when using process measures. One particularly challenging issue includes appropriately defining the numerator (e.g., delivery of adjuvant chemotherapy for colon cancer) and denominator (e.g., patients eligible for adjuvant chemotherapy).<sup>16</sup> Another challenge includes a clear connection between the process measure and specific outcome. For example, adherence to individual SCIP measures was not associated with improved quality outcomes, but the bundle did affect outcomes.<sup>17,18</sup> Similar examples exist with surgical site infection (SSI) prevention strategies before colorectal surgery with implementation of SSI reduction bundles, as seen with the Illiana State Quality Improvement Collaborative.<sup>19</sup> In summary, processes of care are easier to evaluate and measure, but defining what is truly the right cohort at the right time is challenging, and there may not always be a clear one-to-one relationship with the outcome of interest.`,
              ar: `تشير مقاييس العملية إلى الرعاية السريرية الفعلية المقدَّمة للمرضى. ومن الأمثلة عليها: تلقّي المعالجة المساعدة في سرطان القولون، واستخدام الصادات حول الجراحة (مشروع تحسين الرعاية الجراحية [SCIP]). وعمليات الرعاية طريقةٌ أسهل لتقييم جودة المستشفى الفردي وتباينه لأن مقاييس العملية ليست محدودةً بمعدّلات الأحداث أو الحاجة إلى تعديل خطورةٍ معقّد.<sup>14,15</sup> ومن الفوائد الأخرى عبء جمع البيانات الضئيل والارتباط الواضح ببعض المُخرَجات (أي المرضى الذين يتلقّون الوقاية من الانصمام الخثاري الوريدي). إلا أن هناك تحدياتٍ كثيرة عند استخدام مقاييس العملية. ومن أكثر القضايا تحدياً تعريف البسط بشكلٍ مناسب (مثل تقديم المعالجة الكيميائية المساعدة لسرطان القولون) والمقام (مثل المرضى المؤهَّلين للمعالجة الكيميائية المساعدة).<sup>16</sup> ومن التحديات الأخرى وجود ارتباطٍ واضح بين مقياس العملية والمُخرَج المحدّد. فمثلاً، لم يرتبط الالتزام بمقاييس SCIP الفردية بتحسّن مُخرَجات الجودة، لكن الحزمة أثّرت في المُخرَجات.<sup>17,18</sup> وتوجد أمثلةٌ مماثلة مع استراتيجيات الوقاية من انتان موضع العمل الجراحي (SSI) قبل الجراحة القولونية المستقيمية بتطبيق حزم خفض الانتان، كما رُئي في التعاونية الحكومية لتحسين الجودة في إلِّيانا.<sup>19</sup> وخلاصةً، فإن عمليات الرعاية أسهل تقييماً وقياساً، لكن تعريف الزمرة الصحيحة فعلاً في الوقت الصحيح أمرٌ صعب، وقد لا توجد دائماً علاقةٌ واضحة واحد-لواحد مع المُخرَج موضع الاهتمام.`
            }
          },
          {
            type: 'subheading', text: { en: 'Outcomes', ar: 'المُخرَجات' }
          },
          {
            type: 'paragraph',
            html: {
              en: `Another mechanism to evaluate quality is to measure outcomes. In surgical quality assessment, outcomes usually refer to morbidity or mortality. These measures are used across consumers, providers, purchasers, and other key stakeholders. Sometimes they can be easily accessed and interpreted, which has become increasingly valuable to patients when making decisions on where to seek treatment.<sup>20,21</sup> Moreover, because outcomes are considered the "bottom line" of quality by some, providers are able to unambiguously benchmark their performance to peers and evaluate the effects of QI efforts.`,
              ar: `آليةٌ أخرى لتقييم الجودة هي قياس المُخرَجات. وفي تقييم الجودة الجراحية، تشير المُخرَجات عادةً إلى المراضة أو الوفيات. وتُستخدَم هذه المقاييس عبر المستهلكين ومقدّمي الرعاية والمشترين وأصحاب المصلحة الرئيسيين الآخرين. وأحياناً يمكن الوصول إليها وتفسيرها بسهولة، وهو ما أصبح ذا قيمةٍ متزايدة للمرضى عند اتخاذ قراراتٍ حول مكان طلب العلاج.<sup>20,21</sup> وعلاوةً على ذلك، ولأن المُخرَجات يعتبرها بعضهم «المحصّلة النهائية» للجودة، يستطيع مقدّمو الرعاية قياس أدائهم بوضوحٍ مقارنةً بأقرانهم وتقييم آثار جهود تحسين الجودة.`
            }
          },
          {
            type: 'paragraph', hy: '★ محدوديات المُخرَجات (الوفيات كحدثٍ نادر، تحيّز الترصّد) — عالي العائد',
            html: {
              en: `Outcome measures also contain several limitations. Although they are the end points of care, they are not always meaningful surrogates of quality. For example, mortality is a primary focus of outcome data. Mortality has a low collection burden and cost, has a standardized definition, and is accessible from administrative sources. Yet mortality is a rare event, often not the result of an easily identified preventable event and not actionable or generalizable to other scenarios. Focusing excessive amounts of resources on mortality reduction in the limited-resource environment at most hospitals may not result in measurable improvement in care. Outcome measures are also susceptible to biases, limiting their use in QI. For example, certain complications may be susceptible to surveillance bias, where more vigilant hospitals and providers look harder for complications, potentially revealing many subclinical events. This has been described for venous thromboembolism complications.<sup>22,23</sup> Another main challenge of using outcome measures is developing valid, reliable, and accurate risk adjustment models. These models have been increasingly used in research and publication to improve the classification of "quality" of a particular institution to "level the playing field." Defining and standardizing variables across hospitals or providers are seemingly basic concepts but are frequently labor intensive and intellectually challenging tasks.`,
              ar: `تتضمّن مقاييس المُخرَجات أيضاً عدة محدوديات. فمع أنها نقاط نهاية الرعاية، إلا أنها ليست دائماً بدائلَ ذات معنىً للجودة. فمثلاً، تُعدّ الوفيات محوراً أساسياً لبيانات المُخرَجات. وللوفيات عبء جمعٍ وتكلفةٌ منخفضان، ولها تعريفٌ معياري، وهي متاحةٌ من المصادر الإدارية. ومع ذلك فالوفاة حدثٌ نادر، وغالباً ما لا تكون نتيجة حدثٍ يمكن الوقاية منه ويسهل تحديده، وليست قابلةً للتنفيذ (العمل عليها) أو للتعميم على سيناريوهاتٍ أخرى. وتركيز كمياتٍ مفرطة من الموارد على خفض الوفيات في بيئة الموارد المحدودة في معظم المستشفيات قد لا يؤدّي إلى تحسّنٍ قابلٍ للقياس في الرعاية. كما أن مقاييس المُخرَجات عُرضةٌ للتحيّزات، مما يحدّ من استخدامها في تحسين الجودة. فمثلاً، قد تكون بعض المضاعفات عُرضةً لتحيّز الترصّد (المراقبة)، حيث تبحث المستشفيات ومقدّمو الرعاية الأكثر يقظةً عن المضاعفات بجدّيةٍ أكبر، مما قد يكشف كثيراً من الأحداث تحت السريرية. وقد وُصِف هذا في مضاعفات الانصمام الخثاري الوريدي.<sup>22,23</sup> ومن التحديات الرئيسية الأخرى لاستخدام مقاييس المُخرَجات تطويرُ نماذج تعديل خطورةٍ صادقة وموثوقة ودقيقة. وقد استُخدِمت هذه النماذج بشكلٍ متزايد في البحث والنشر لتحسين تصنيف «جودة» مؤسسةٍ معيّنة بغية «تكافؤ الفرص». وتعريف المتغيّرات وتوحيدها عبر المستشفيات أو مقدّمي الرعاية مفاهيمُ تبدو أساسية لكنها كثيراً ما تكون مهامَّ شاقّةً وصعبةً فكرياً.`
            }
          },
          {
            type: 'paragraph', hy: '★ المُخرَجات المُبلَّغة من المريض (PROs) — عالي العائد',
            html: {
              en: `Patient-reported outcomes (PROs) represent another type of outcome measure that is now a reporting requirement for certain procedures.<sup>24–27</sup> PROs represent the important notion that quality of care should include the individual patient's perspective.<sup>4</sup> PROs, such as quality of life, functional outcome, pain control, sexual function, and depression, are increasingly used as measures of quality.<sup>28</sup> Although a surgeon's primary focus used to lie solely on outcome measures such as margins, lymph node dissection, morbidity/mortality, and other factors, the focus has shifted toward these other patient-centered and patient-reported measures.`,
              ar: `تمثّل المُخرَجات المُبلَّغة من المريض (PROs) نوعاً آخر من مقاييس المُخرَجات أصبح الآن متطلَّباً للإبلاغ في إجراءاتٍ معيّنة.<sup>24–27</sup> وتجسّد هذه المُخرَجات الفكرة المهمّة بأن جودة الرعاية ينبغي أن تشمل منظور المريض الفرد.<sup>4</sup> وتُستخدَم المُخرَجات المُبلَّغة من المريض — كجودة الحياة، والمُخرَج الوظيفي، وضبط الألم، والوظيفة الجنسية، والاكتئاب — بشكلٍ متزايد كمقاييسَ للجودة.<sup>28</sup> ومع أن التركيز الأساسي للجرّاح كان فيما مضى منصبّاً فقط على مقاييس المُخرَجات كالحوافّ، وتسليخ العقد اللمفية، والمراضة/الوفيات، وعواملَ أخرى، فقد تحوّل التركيز نحو هذه المقاييس الأخرى المتمحورة حول المريض والمُبلَّغة منه.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Nevertheless, PROs have significant limitations, especially in surgery.<sup>29</sup> Using PROs is not always relevant to certain procedures and may not be comparable across groups or hospitals. Measurement is especially difficult because it requires patient participation, and it can be difficult to obtain complete data at specific time points for accurate measurement and comparisons.<sup>30,31</sup> PROs may have more use at the individual level—where providers can enhance shared decision-making discussions and subsequently improve patient outcomes.<sup>30,32</sup>`,
              ar: `ومع ذلك، فإن للمُخرَجات المُبلَّغة من المريض محدودياتٍ كبيرة، لا سيما في الجراحة.<sup>29</sup> فاستخدامها ليس دائماً وثيق الصلة بإجراءاتٍ معيّنة وقد لا يكون قابلاً للمقارنة عبر المجموعات أو المستشفيات. والقياس صعبٌ بشكلٍ خاص لأنه يتطلّب مشاركة المريض، وقد يصعب الحصول على بياناتٍ كاملة في نقاطٍ زمنية محدّدة لإجراء قياسٍ ومقارناتٍ دقيقة.<sup>30,31</sup> وقد تكون المُخرَجات المُبلَّغة من المريض أكثر فائدةً على المستوى الفردي — حيث يستطيع مقدّمو الرعاية تعزيز مناقشات اتخاذ القرار المشترك ومن ثمّ تحسين مُخرَجات المريض.<sup>30,32</sup>`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `There are both facilitators and barriers to implementation of PROs reporting within healthcare settings. Studies have shown that patients have concerns about questionnaire length and privacy of health data.<sup>33</sup> There is concern for clinicians on where these data go, implementation into the electronic health record (EHR), and appropriate alerts to the correct provider. PROs used for postoperative recovery monitoring should consider not only the technical and implementation needs but also the utility of PROs to predict clinical outcomes.<sup>34,35</sup>`,
              ar: `توجد عواملُ مُيسِّرة وعوائقُ لتطبيق الإبلاغ بالمُخرَجات المُبلَّغة من المريض ضمن الأطر الصحية. وقد أظهرت الدراسات أن لدى المرضى مخاوف بشأن طول الاستبيان وخصوصية البيانات الصحية.<sup>33</sup> وهناك قلقٌ لدى السريريين حول الوجهة التي تذهب إليها هذه البيانات، ودمجها في السجل الصحي الإلكتروني (EHR)، والتنبيهات المناسبة لمقدّم الرعاية الصحيح. والمُخرَجات المُبلَّغة من المريض المستخدَمة لمراقبة التعافي بعد الجراحة ينبغي أن تأخذ بالحسبان ليس فقط الاحتياجات التقنية والتطبيقية بل أيضاً فائدتها في التنبّؤ بالمُخرَجات السريرية.<sup>34,35</sup>`
            }
          },
          {
            type: 'subheading', text: { en: 'Other Measures of Quality: Accessible, Timely, Appropriate, Value, Equity', ar: 'مقاييس أخرى للجودة: إمكانية الوصول، التوقيت، الملاءمة، القيمة، الإنصاف' }
          },
          {
            type: 'paragraph',
            html: {
              en: `Surgical quality should also be measured with accessibility, timeliness, and appropriateness of care.<sup>36,37</sup> First, care needs to be accessible. This may be evaluated based on location and availability for each individual patient. A hospital may have "good" outcomes; however, if excessive wait times exist and/or patients do not receive the most appropriate care (i.e., the right care at the right time), it can be argued that surgical quality is deficient.<sup>4</sup> Comparative performance assessments should also include the value, or quality per unit cost, of care.<sup>4,35</sup> Vizient (formerly the University HealthSystem Consortium) and Centers for Medicare and Medicaid Services (CMS) measures have incorporated costs into the reported metrics used for hospital comparisons. As with any measure, there are many limitations to these parameters, yet audit and feedback of risk-adjusted cost data will allow hospitals to evaluate the value of their care compared with peer institutions and may not only be an effective cost containment strategy but also allow the needed transparency for patients.<sup>9</sup>`,
              ar: `ينبغي أيضاً قياس الجودة الجراحية بإمكانية الوصول إلى الرعاية وتوقيتها وملاءمتها.<sup>36,37</sup> أولاً، يجب أن تكون الرعاية متاحة. ويمكن تقييم ذلك بناءً على الموقع والتوافر لكل مريضٍ على حدة. فقد تكون لمستشفىً مُخرَجاتٌ «جيدة»؛ إلا أنه إذا وُجِدت أوقات انتظارٍ مفرطة و/أو لم يتلقَّ المرضى الرعاية الأكثر ملاءمة (أي الرعاية الصحيحة في الوقت الصحيح)، يمكن القول إن الجودة الجراحية ناقصة.<sup>4</sup> كما ينبغي أن تتضمّن تقييمات الأداء المقارِنة القيمة، أو الجودة لكل وحدة تكلفة، للرعاية.<sup>4,35</sup> وقد أدمجت مقاييس Vizient (المعروفة سابقاً باتحاد University HealthSystem) ومراكز خدمات Medicare وMedicaid (CMS) التكاليفَ ضمن المقاييس المُبلَّغ عنها المستخدَمة في مقارنات المستشفيات. وكما هي الحال مع أي مقياس، فإن لهذه البارامترات محدودياتٍ كثيرة، إلا أن التدقيق والتغذية الراجعة لبيانات التكلفة المعدَّلة حسب الخطورة سيتيح للمستشفيات تقييم قيمة رعايتها مقارنةً بالمؤسسات النظيرة، وقد لا يكون استراتيجيةً فعّالة لاحتواء التكلفة فحسب، بل يتيح أيضاً الشفافية اللازمة للمرضى.<sup>9</sup>`
            }
          }
        ]
      },

      /* ===================== 3) DATA SOURCES AND COLLECTION ===================== */
      {
        id: 'data-sources',
        title: { en: 'Data Sources and Collection', ar: 'مصادر البيانات وجمعها' },
        intro: { en: 'Clinical vs administrative data — strengths, weaknesses, and the role of the EHR.', ar: 'البيانات السريرية مقابل الإدارية — نقاط القوة والضعف ودور السجل الصحي الإلكتروني.' },
        blocks: [
          {
            type: 'paragraph',
            html: {
              en: `Quality measures are limited by the data on which they were derived. This makes the data source selection and collection process a fundamental aspect within surgical quality work. Data sources are described in two major categories: clinical and administrative.<sup>4</sup> As with the quality measures discussed, each source of data contains advantages and disadvantages for use. Combination sources, created by data merges, can provide a robust set of information to study quality and enact improvement.`,
              ar: `تتقيّد مقاييس الجودة بالبيانات التي اشتُقّت منها. وهذا يجعل اختيار مصدر البيانات وعملية جمعها جانباً أساسياً ضمن عمل الجودة الجراحية. وتُوصَف مصادر البيانات في فئتين رئيسيتين: سريرية وإدارية.<sup>4</sup> وكما هي الحال مع مقاييس الجودة التي نوقشت، يحتوي كل مصدر بيانات على مزايا ومساوئ للاستخدام. ويمكن للمصادر المُركَّبة، الناتجة عن دمج البيانات، أن توفّر مجموعةً متينة من المعلومات لدراسة الجودة وإحداث التحسين.`
            }
          },
          {
            type: 'subheading', text: { en: 'Clinical', ar: 'البيانات السريرية' }
          },
          {
            type: 'paragraph', hy: '★ البيانات السريرية و ACS NSQIP — عالي العائد',
            html: {
              en: `Clinical data are derived from unique clinical encounters of subsets of patients. They are usually collected by trained clinicians, registrars, or providers familiar with individualized patient care. These data, once collected, are primarily used for research or quality metrics (not for billing purposes). Clinical data can be designed for QI measurement because they can be collected with sampling approaches and specific data definitions for QI. One of the best examples is the American College of Surgeons National Surgical Quality Improvement Program (ACS NSQIP). ACS NSQIP data are required to be collected by clinically oriented abstractors who use standardized definitions. This results in proven interrater reliability and high-quality data collection.<sup>4</sup> It is for this reason that clinical data tend to be more reliable and accurate than administrative data.`,
              ar: `تُشتقّ البيانات السريرية من لقاءاتٍ سريرية فريدة لمجموعاتٍ فرعية من المرضى. وعادةً ما يجمعها سريريون مدرَّبون، أو مُسجِّلون، أو مقدّمو رعاية مُلمّون بالرعاية الفردية للمرضى. وهذه البيانات، بمجرّد جمعها، تُستخدَم أساساً للبحث أو لمقاييس الجودة (لا لأغراض الفوترة). ويمكن تصميم البيانات السريرية لقياس تحسين الجودة لأنه يمكن جمعها بأساليب أخذ العيّنات وبتعريفات بياناتٍ محدّدة لتحسين الجودة. وأحد أفضل الأمثلة هو البرنامج الوطني لتحسين جودة الجراحة التابع للكلية الأمريكية للجرّاحين (ACS NSQIP). ويُشترَط جمع بيانات ACS NSQIP من قِبل مُستخلِصين ذوي توجّهٍ سريري يستخدمون تعريفاتٍ معيارية. وهذا يُفضي إلى موثوقيةٍ مُثبَتة بين المُقيِّمين وجمعٍ عالي الجودة للبيانات.<sup>4</sup> ولهذا السبب تميل البيانات السريرية إلى أن تكون أكثر موثوقيةً ودقةً من البيانات الإدارية.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `There are important disadvantages with clinical data. A considerable number of resources and time are required to collect data. For programs that are a part of the ACS NSQIP program, each must employ a full-time data collector and pay significant fees to participate. In addition, collecting accurate and reliable data takes time. Another pitfall of clinical data is the challenge of capturing data between hospital systems and longitudinally over time. Although most clinical definitions remain the same over time, some aspects of care, such as International Classification of Diseases (ICD) codes or cancer staging, have progressively adapted and changed. An example is the change in breast cancer staging with developments in tumor markers/receptor status, genetics, and tumor grade.<sup>38</sup> Because of the high impact of resources required for clinical data, clinical data are often only able to sample a subset of patients rather than large populations.`,
              ar: `توجد مساوئ مهمّة للبيانات السريرية. فيلزم قدرٌ كبير من الموارد والوقت لجمع البيانات. وبالنسبة للبرامج المشاركة في برنامج ACS NSQIP، يجب على كلٍّ منها توظيف جامع بياناتٍ متفرّغ ودفع رسومٍ كبيرة للمشاركة. وإضافةً إلى ذلك، يستغرق جمع بياناتٍ دقيقة وموثوقة وقتاً. ومن المزالق الأخرى للبيانات السريرية صعوبة التقاط البيانات بين أنظمة المستشفيات وطولياً عبر الزمن. ومع أن معظم التعريفات السريرية تبقى ثابتةً عبر الزمن، إلا أن بعض جوانب الرعاية، كرموز التصنيف الدولي للأمراض (ICD) أو تصنيف مراحل السرطان، قد تكيّفت وتغيّرت تدريجياً. ومن الأمثلة على ذلك تغيّر تصنيف مراحل سرطان الثدي مع التطوّرات في الواسمات الورمية/حالة المستقبِلات، والوراثيات، ودرجة الورم.<sup>38</sup> وبسبب التأثير الكبير للموارد اللازمة للبيانات السريرية، غالباً ما تكون البيانات السريرية قادرةً فقط على أخذ عيّنةٍ من مجموعةٍ فرعية من المرضى بدلاً من مجتمعاتٍ كبيرة.`
            }
          },
          {
            type: 'subheading', text: { en: 'Administrative', ar: 'البيانات الإدارية' }
          },
          {
            type: 'paragraph', hy: '★ البيانات الإدارية (الفوترة) — عالي العائد',
            html: {
              en: `The other category of data collected comes from administrative sources. Administrative data are collected for alternative purposes such as billing for healthcare services. The data collected tend to have increased complexity and can pose challenges to use and manipulate compared with most clinical data. Only information that is relevant to billing will be collected, which creates a large gap regarding other metrics for quality. In comparison to clinical data, administrative data both overreport and underreport complications.<sup>39</sup>`,
              ar: `الفئة الأخرى من البيانات المجموعة تأتي من المصادر الإدارية. وتُجمَع البيانات الإدارية لأغراضٍ بديلة كالفوترة مقابل الخدمات الصحية. وتميل البيانات المجموعة إلى أن تكون أكثر تعقيداً وقد تطرح تحدياتٍ في الاستخدام والمعالجة مقارنةً بمعظم البيانات السريرية. ولا تُجمَع سوى المعلومات ذات الصلة بالفوترة، مما يخلق فجوةً كبيرة فيما يخصّ مقاييس الجودة الأخرى. ومقارنةً بالبيانات السريرية، فإن البيانات الإدارية تُفرِط في الإبلاغ عن المضاعفات وتُنقِص الإبلاغ عنها معاً.<sup>39</sup>`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Administrative data also have several strengths. Administrative data impose significantly less cost and collection burden on an individual hospital. The data collected are already a part of the system and its billing processes. With administrative data, it is also easier to study patients longitudinally over time. These two strengths give administrative data the ability to assess an increased and more representative sample. Administrative data also help to capture healthcare costs, which can provide an important aspect to QI measurement.`,
              ar: `للبيانات الإدارية أيضاً عدة نقاط قوة. فهي تفرض تكلفةً وعبء جمعٍ أقلَّ بكثير على المستشفى الفردي. والبيانات المجموعة هي أصلاً جزءٌ من النظام وعمليات الفوترة فيه. ومع البيانات الإدارية، يكون من الأسهل أيضاً دراسة المرضى طولياً عبر الزمن. وتمنح نقطتا القوة هاتان البياناتِ الإدارية القدرة على تقييم عيّنةٍ أكبر وأكثر تمثيلاً. كما تساعد البيانات الإدارية على التقاط تكاليف الرعاية الصحية، مما يمكن أن يوفّر جانباً مهمّاً لقياس تحسين الجودة.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Data from the EHR may fall under either category, clinical or administrative. The data are derived from clinical encounters and include documentation by clinicians; however, because many EHRs are used for billing purposes, some of the data may be structured more like administrative datasets. As such, it is critical to understand the actual data acquisition process employed when evaluating the validity, reliability, and accuracy of data obtained from the EHR.`,
              ar: `قد تندرج بيانات السجل الصحي الإلكتروني (EHR) تحت أيٍّ من الفئتين، السريرية أو الإدارية. فالبيانات مشتقّةٌ من اللقاءات السريرية وتشمل التوثيق من قِبل السريريين؛ إلا أنه ولأن كثيراً من السجلات الصحية الإلكترونية يُستخدَم لأغراض الفوترة، فقد تكون بعض البيانات مهيكَلةً أقرب إلى مجموعات البيانات الإدارية. ولذلك، من الأهمية بمكان فهم عملية اكتساب البيانات الفعلية المعتمَدة عند تقييم صدق البيانات المُحصَّلة من السجل الصحي الإلكتروني وموثوقيتها ودقّتها.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Depending on the surgical quality measurement required, clinical and administrative data sources are used for various reasons. An important look at the strengths and weaknesses of both is crucial before use of a particular set of data with QI.`,
              ar: `تبعاً لقياس الجودة الجراحية المطلوب، تُستخدَم مصادر البيانات السريرية والإدارية لأسبابٍ متنوّعة. وإلقاء نظرةٍ مهمّة على نقاط القوة والضعف لكلٍّ منهما أمرٌ حاسم قبل استخدام مجموعةٍ معيّنة من البيانات في تحسين الجودة.`
            }
          }
        ]
      },

      /* ===================== 4) CHALLENGES IN MEASUREMENT AND REPORTING ===================== */
      {
        id: 'challenges',
        title: { en: 'Challenges in Surgical Quality Measurement and Reporting', ar: 'تحديات قياس الجودة الجراحية والإبلاغ عنها' },
        intro: { en: 'Risk adjustment, reliability, attribution, and how results are defined and reported.', ar: 'تعديل الخطورة، والموثوقية، والعزو، وكيفية تعريف النتائج والإبلاغ عنها.' },
        blocks: [
          {
            type: 'subheading', text: { en: 'Risk Adjustment', ar: 'تعديل الخطورة' }
          },
          {
            type: 'paragraph', hy: '★ تعريف تعديل الخطورة والخلط غير المقيس — عالي العائد',
            html: {
              en: `Surgical outcome measurement relies on accurate risk adjustment. Risk adjustment, in the context of hospital quality measurement, refers to using statistical methods to decrease variability in case mix between hospitals so they can accurately be compared with one another. The types of patients treated at individual hospitals and systems may vary substantially. Patients can have a wide range of comorbidities, distinct social determinants of health, and differences in surgical complexity. If one hospital cares for and performs operations on patients with extensive comorbidities, they may appear to have worse quality and outcomes than another hospital with different patient characteristics. An appropriate risk adjustment methodology may be able to adjust for differences in patient characteristics if the characteristics are observable. Unmeasured confounding is common because many unobserved factors influence healthcare outcomes. For example, the extent of complexity of the surgical procedure may not be able to be systematically quantified and would reflect an unmeasurable element of risk.`,
              ar: `يعتمد قياس المُخرَجات الجراحية على تعديل خطورةٍ دقيق. ويشير تعديل الخطورة، في سياق قياس جودة المستشفى، إلى استخدام طرائقَ إحصائية لخفض التباين في مزيج الحالات بين المستشفيات بحيث يمكن مقارنتها بعضها ببعضٍ بدقّة. وقد تتباين أنواع المرضى المعالَجين في كل مستشفىً ونظامٍ تبايناً كبيراً. فقد يكون لدى المرضى طيفٌ واسع من الأمراض المرافقة، ومحدّداتٌ اجتماعية مميَّزة للصحة، واختلافاتٌ في التعقيد الجراحي. فإذا كان مستشفىً يرعى ويُجري عملياتٍ لمرضى ذوي أمراضٍ مرافقة واسعة، فقد يبدو ذا جودةٍ ومُخرَجاتٍ أسوأ من مستشفىً آخر ذي خصائص مرضى مختلفة. وقد تتمكّن منهجية تعديل خطورةٍ مناسبة من التعديل لاختلافات خصائص المرضى إذا كانت الخصائص قابلةً للملاحظة. والخلط غير المقيس شائع لأن كثيراً من العوامل غير الملحوظة تؤثّر في المُخرَجات الصحية. فمثلاً، قد لا يمكن قياس مدى تعقيد الإجراء الجراحي بشكلٍ منهجي، وهو ما يعكس عنصر خطورةٍ غير قابلٍ للقياس.`
            }
          },
          {
            type: 'paragraph', hy: '★ تعديل تعقيد العملية في NSQIP — عالي العائد',
            html: {
              en: `Clinical data warehouses, such as the ACS NSQIP, store extensive data on demographics, comorbidities, and preoperative laboratory values to aid in risk adjustment across hospitals.<sup>40</sup> A challenge that has made significant improvements but still requires more work is surgical complexity adjustment. Hospital systems and surgeons have raised concerns about including surgical complexity in risk adjustment models, which has been examined in a number of previous studies.<sup>40–42</sup> These studies highlighted that a primary procedure code such as hepatectomy or partial colectomy does not adequately describe a procedure's level of difficulty. This is further exacerbated if a secondary procedure is performed synchronously. This can be seen in many complex cancer surgeries in which the level of difficulty is not appropriately captured by the primary procedure code alone. Treating benign disease is intuitively different than advanced cancer resections (e.g., colectomy with resection of bladder, lymph node dissection, liver resection). Alternatively, increased complexity can be seen in a sigmoid colectomy for complicated diverticulitis in comparison to a straightforward hemicolectomy for colon cancer. ACS NSQIP includes case complexity in its national benchmarking of hospitals, but further work is still required to evaluate the complexity of the specific operations.`,
              ar: `تخزّن مستودعات البيانات السريرية، كـ ACS NSQIP، بياناتٍ مستفيضة عن الخصائص الديموغرافية والأمراض المرافقة وقيم المختبر قبل الجراحة للمساعدة في تعديل الخطورة عبر المستشفيات.<sup>40</sup> وأحد التحديات التي شهدت تحسّناتٍ كبيرة لكنها ما زالت تتطلّب مزيداً من العمل هو تعديل التعقيد الجراحي. فقد أثارت أنظمة المستشفيات والجرّاحون مخاوف بشأن إدراج التعقيد الجراحي في نماذج تعديل الخطورة، وهو ما دُرِس في عددٍ من الدراسات السابقة.<sup>40–42</sup> وقد أبرزت هذه الدراسات أن رمز الإجراء الأساسي كاستئصال الكبد أو استئصال القولون الجزئي لا يصف بشكلٍ كافٍ مستوى صعوبة الإجراء. ويتفاقم هذا أكثر إذا أُجري إجراءٌ ثانوي بشكلٍ متزامن. ويمكن رؤية ذلك في كثيرٍ من جراحات السرطان المعقّدة التي لا يُلتقَط فيها مستوى الصعوبة بشكلٍ مناسب برمز الإجراء الأساسي وحده. فمعالجة الداء السليم مختلفةٌ حدسياً عن استئصالات السرطان المتقدّم (مثل استئصال القولون مع استئصال المثانة، وتسليخ العقد اللمفية، واستئصال جزءٍ من الكبد). وبدلاً من ذلك، يمكن رؤية تعقيدٍ متزايد في استئصال القولون السيني لالتهاب الرتوج المعقّد مقارنةً باستئصال نصف القولون البسيط لسرطان القولون. ويُدرِج ACS NSQIP تعقيد الحالة في معايرته الوطنية للمستشفيات، لكن ما زال يلزم مزيدٌ من العمل لتقييم تعقيد العمليات المحدّدة.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `It is important to note that not every aspect of risk and complexity are required to accurately measure risk-adjusted outcomes. Comparisons between hospitals do require some risk adjustment, but it is likely less than our intuition would suggest.<sup>4</sup> Hospital quality rankings have shown to be near identical with risk adjustment models for many procedures in ACS NSQIP. It is important to note that adjustment for age, American Society of Anesthesiologists (ASA) class, functional status, extent of surgery, and the indication for surgery means that most of the risk adjustment has been captured.<sup>4</sup> Therefore, we are likely leveling the playing field with the variables already captured.`,
              ar: `من المهمّ ملاحظة أنه ليست كل جوانب الخطورة والتعقيد مطلوبة لقياس المُخرَجات المعدَّلة حسب الخطورة بدقّة. فالمقارنات بين المستشفيات تتطلّب بالفعل بعض تعديل الخطورة، لكنه على الأرجح أقلُّ مما قد يوحي به حدسنا.<sup>4</sup> وقد ثبت أن ترتيب جودة المستشفيات يكاد يكون مطابقاً مع نماذج تعديل الخطورة لكثيرٍ من الإجراءات في ACS NSQIP. ومن المهمّ ملاحظة أن التعديل للعمر، وفئة الجمعية الأمريكية لأطباء التخدير (ASA)، والحالة الوظيفية، ومدى الجراحة، واستطباب الجراحة يعني أن معظم تعديل الخطورة قد جرى التقاطه.<sup>4</sup> ولذلك، فنحن على الأرجح نحقّق تكافؤ الفرص بالمتغيّرات المُلتقَطة أصلاً.`
            }
          },
          {
            type: 'subheading', text: { en: 'Reliability', ar: 'الموثوقية' }
          },
          {
            type: 'paragraph', hy: '★ تعريف الموثوقية (0%–100%) — عالي العائد',
            html: {
              en: `Reliability can be described as the amount of consistency a particular measure or assessment has with repeated observations. If data and method have a 100% reliability, a real difference in performance can be attributed to the variation in the data. Conversely, a reliability of 0% indicates that all differences noted in the data are merely the result of noise. Because of the high stakes of quality measurement, reliability is especially important in development and evaluation of quality. Consumers' choice from public reporting and insurance companies determining pay reimbursement are important examples of stakeholders that depend on reliable quality data. Reliability is especially essential when assigning poor performance.`,
              ar: `يمكن وصف الموثوقية بأنها مقدار الاتساق الذي يتمتّع به مقياسٌ أو تقييمٌ معيّن مع الملاحظات المتكرّرة. فإذا كانت موثوقية البيانات والطريقة 100%، يمكن عزو فارقٍ حقيقي في الأداء إلى التباين في البيانات. وعلى العكس، تشير موثوقيةٌ بنسبة 0% إلى أن جميع الفروق الملحوظة في البيانات ليست سوى نتيجة ضجيج (تشويش). وبسبب المخاطر العالية لقياس الجودة، تكون الموثوقية مهمّةً بشكلٍ خاص في تطوير الجودة وتقييمها. واختيار المستهلكين بناءً على الإبلاغ العلني وشركات التأمين التي تحدّد سداد الأجور هما مثالان مهمّان على أصحاب المصلحة الذين يعتمدون على بيانات جودةٍ موثوقة. والموثوقية ضرورية بشكلٍ خاص عند إسناد الأداء الضعيف.`
            }
          },
          {
            type: 'table', hy: '★ الموثوقية وحجم حالات استئصال القولون — عالي العائد',
            caption: { en: 'TABLE 7.2 — Estimated US and ACS NSQIP Hospitals Meeting Annual Colectomy Caseloads by Reliability', ar: 'الجدول 7.2 — تقدير المستشفيات الأمريكية ومستشفيات ACS NSQIP التي تستوفي أحمال حالات استئصال القولون السنوية بحسب الموثوقية' },
            headers: [
              { en: 'Reliability', ar: 'الموثوقية' },
              { en: 'Cases<sup>a</sup>', ar: 'عدد الحالات<sup>a</sup>' },
              { en: 'ACS NSQIP hospital (%)<sup>b</sup>', ar: 'مستشفى ACS NSQIP (%)<sup>b</sup>' },
              { en: 'US hospitals (%)<sup>c</sup>', ar: 'المستشفيات الأمريكية (%)<sup>c</sup>' },
              { en: 'Proportion of all cases in US (%)<sup>c</sup>', ar: 'نسبة كل الحالات في الولايات المتحدة (%)<sup>c</sup>' }
            ],
            rows: [
              [{ en: '0.2', ar: '0.2' }, { en: '20', ar: '20' }, { en: '96.5', ar: '96.5' }, { en: '66.6', ar: '66.6' }, { en: '91.6', ar: '91.6' }],
              [{ en: '0.3', ar: '0.3' }, { en: '36', ar: '36' }, { en: '92.9', ar: '92.9' }, { en: '53.4', ar: '53.4' }, { en: '84.4', ar: '84.4' }],
              [{ en: '0.4', ar: '0.4' }, { en: '56', ar: '56' }, { en: '82.3', ar: '82.3' }, { en: '41.8', ar: '41.8' }, { en: '75.2', ar: '75.2' }],
              [{ en: '0.5', ar: '0.5' }, { en: '80', ar: '80' }, { en: '68.6', ar: '68.6' }, { en: '31.6', ar: '31.6' }, { en: '62.8', ar: '62.8' }],
              [{ en: '0.6', ar: '0.6' }, { en: '114', ar: '114' }, { en: '56.9', ar: '56.9' }, { en: '22.1', ar: '22.1' }, { en: '44.5', ar: '44.5' }],
              [{ en: '0.7', ar: '0.7' }, { en: '166', ar: '166' }, { en: '39.6', ar: '39.6' }, { en: '12.5', ar: '12.5' }, { en: '14.9', ar: '14.9' }]
            ]
          },
          {
            type: 'info-box', variant: 'default',
            html: {
              en: `<strong>Table 7.2 notes:</strong> <sup>a</sup>Estimated based on reporting ACS NSQIP hospitals in 2010. <sup>b</sup>Based on number of sampled cases submitted to the ACS NSQIP from each hospital. <sup>c</sup>Estimated from 2008 nationwide in-patient sample data. (From Merkow RP, Hall BL, Cohen ME, Wang X, Adams JL, Chow WB, et al. Validity and feasibility of the American College of Surgeons colectomy composite outcome quality measure. Ann Surg. 2013;257(3):483-489.)`,
              ar: `<strong>حواشي الجدول 7.2:</strong> <sup>a</sup>مُقدَّر بناءً على مستشفيات ACS NSQIP المُبلِّغة عام 2010. <sup>b</sup>بناءً على عدد الحالات المُعيَّنة المُقدَّمة إلى ACS NSQIP من كل مستشفى. <sup>c</sup>مُقدَّر من بيانات عيّنة المرضى الداخليين على المستوى الوطني عام 2008. (عن: Merkow RP, Hall BL, Cohen ME, وآخرون. Ann Surg. 2013;257(3):483-489.)`
            }
          },
          {
            type: 'paragraph', hy: '★ عتبة الموثوقية المقبولة (ACS ≥0.4) — عالي العائد',
            html: {
              en: `There is no "acceptable" level of reliability that is clear for all purposes. Various proposals of 0.4 are considered acceptable, but others can range to a level of 0.7. Because of the challenges with this issue, the National Quality Forum recommends thresholds vary under different circumstances.<sup>4</sup> Reliability must be balanced with practicality. One example to demonstrate this difference looks at the ACS composite quality measure. Only 56 cases per hospital must be collected for a moderate reliability of 0.4, compared with the 166 cases per hospital, a mere 13% of US hospitals, if using a very high reliability of 0.7 (Table 7.2).<sup>43</sup> Striking a balance between rigor and burden, the ACS proposed a reliability of at least 0.4, or "moderate" reliability, for this particular measure.<sup>4,43</sup> Furthermore, internal hospital QI reliability is likely less important because any information regarding that hospital's or system's performance can direct internal quality initiatives. Reliability must be used in surgical quality measurement and provided to hospitals for comparative data regarding hospital surgical quality.<sup>4</sup>`,
              ar: `لا يوجد مستوى موثوقيةٍ «مقبول» واضحٌ لجميع الأغراض. فبعض المقترحات تعتبر 0.4 مقبولة، لكن أخرى قد تصل إلى مستوى 0.7. وبسبب التحديات المرتبطة بهذه المسألة، يوصي المنتدى الوطني للجودة بأن تتفاوت العتبات في ظروفٍ مختلفة.<sup>4</sup> ويجب موازنة الموثوقية مع الجانب العملي. وأحد الأمثلة لتوضيح هذا الفرق ينظر إلى مقياس الجودة المُركَّب لـ ACS. فلا يلزم جمع سوى 56 حالة لكل مستشفى لتحقيق موثوقيةٍ معتدلة قدرها 0.4، مقارنةً بـ 166 حالة لكل مستشفى — أي 13% فقط من المستشفيات الأمريكية — إذا استُخدِمت موثوقيةٌ عالية جداً قدرها 0.7 (الجدول 7.2).<sup>43</sup> وتحقيقاً للتوازن بين الصرامة والعبء، اقترحت ACS موثوقيةً لا تقلّ عن 0.4، أو موثوقيةً «معتدلة»، لهذا المقياس بالذات.<sup>4,43</sup> وعلاوةً على ذلك، فإن موثوقية تحسين الجودة الداخلي في المستشفى على الأرجح أقلُّ أهمية لأن أي معلوماتٍ تخصّ أداء ذلك المستشفى أو النظام يمكن أن توجّه مبادرات الجودة الداخلية. ويجب استخدام الموثوقية في قياس الجودة الجراحية وتوفيرها للمستشفيات كبياناتٍ مقارِنة بشأن الجودة الجراحية للمستشفى.<sup>4</sup>`
            }
          },
          {
            type: 'subheading', text: { en: 'Attribution', ar: 'العزو (إسناد الأداء)' }
          },
          {
            type: 'paragraph', hy: '★ العزو والطبيعة متعددة التخصصات للرعاية — عالي العائد',
            html: {
              en: `Attribution is an important aspect to consider when measuring and reporting quality. Attribution is defined as explicitly assigning performance (either good or bad) to an element of care or an individual. This becomes increasingly relevant as it relates to attribution of outcomes to individuals. Individual physician patient-experience scores have become widespread on the web. This has raised concerns regarding the potential for inappropriate attribution based on sex, age, or training experience.<sup>44</sup> High-quality healthcare is a multidisciplinary effort from a wide range of individuals and teams. For surgical care, this includes but is not limited to surgeons, residents, hospitalists, nurses, respiratory therapists, physical/occupational therapists, scrub technicians, office assistants, medical assistants, receptionists, and social workers. It is also important to note that an individual patient's characteristics outside of their physical health may also affect their outcomes such as education level, religious beliefs, and access to resources. Imagine a patient review of an office visit where there was a line to check in, a wait for vital sign assessment, and a delay in rooming. Perhaps this patient saw the surgeon the moment they got into the examination room, yet, from their perspective, they were already 30 minutes late. This might cause them to rate the experience poorly with respect to timeliness. The rating would be assigned to the surgeon, and yet, they were on time and, in fact, were waiting for the patient to get into the room. Can we therefore attribute a worse-than-expected outcome solely to the surgeon in question? Thoughtful evaluation of individual data sources and/or comparison groups should be explored before any attribution is made solely to a single individual.`,
              ar: `العزو جانبٌ مهمّ يجب النظر فيه عند قياس الجودة والإبلاغ عنها. ويُعرَّف العزو بأنه إسنادٌ صريح للأداء (سواءً الجيد أو السيّئ) إلى عنصرٍ من عناصر الرعاية أو إلى فرد. ويصبح هذا وثيق الصلة بشكلٍ متزايد فيما يتعلّق بعزو المُخرَجات إلى الأفراد. فقد أصبحت درجات تجربة المريض للطبيب الفرد منتشرةً على الشبكة. وقد أثار هذا مخاوف بشأن احتمال العزو غير المناسب بناءً على الجنس أو العمر أو خبرة التدريب.<sup>44</sup> فالرعاية الصحية عالية الجودة جهدٌ متعدّد التخصصات من طيفٍ واسع من الأفراد والفرق. وبالنسبة للرعاية الجراحية، يشمل ذلك على سبيل المثال لا الحصر: الجرّاحين، والمقيمين، وأطباء المستشفى، والممرضات، والمعالِجين التنفسيين، والمعالِجين الفيزيائيين/المهنيين، وفنّيي التعقيم (التغسيل)، ومساعدي المكتب، والمساعدين الطبيين، وموظّفي الاستقبال، والأخصائيين الاجتماعيين. ومن المهمّ أيضاً ملاحظة أن خصائص المريض الفرد خارج صحته الجسدية قد تؤثّر كذلك في مُخرَجاته، كمستوى التعليم، والمعتقدات الدينية، والوصول إلى الموارد. تخيّل تقييماً من مريضٍ لزيارة عيادةٍ كان فيها طابورٌ لتسجيل الدخول، وانتظارٌ لتقييم العلامات الحيوية، وتأخّرٌ في إدخاله الغرفة. ربما رأى هذا المريض الجرّاح في اللحظة التي دخل فيها غرفة الفحص، إلا أنه من منظوره كان قد تأخّر 30 دقيقة أصلاً. وهذا قد يدفعه إلى تقييم التجربة بشكلٍ سيّئ فيما يخصّ التوقيت. وسيُسنَد التقييم إلى الجرّاح، مع أنه كان في الوقت المحدّد، بل كان في الواقع ينتظر دخول المريض إلى الغرفة. فهل يمكننا إذن عزو مُخرَجٍ أسوأ من المتوقَّع إلى الجرّاح المعنيّ وحده؟ ينبغي استكشاف تقييمٍ مدروس لمصادر البيانات الفردية و/أو مجموعات المقارنة قبل إجراء أي عزوٍ إلى فردٍ واحد بمفرده.`
            }
          },
          {
            type: 'subheading', text: { en: 'Defining and Reporting Results', ar: 'تعريف النتائج والإبلاغ عنها' }
          },
          {
            type: 'paragraph', hy: '★ القيم الشاذة الخارجية مقابل الداخلية (ACS: P<0.05) — عالي العائد',
            html: {
              en: `The final consideration we will describe lies within defining and reporting results. An important aspect of this is benchmarking to define outlier hospitals to target for QI. The method behind defining a hospital as an outlier should revolve around the primary quality measure and improvement process/action.<sup>45</sup> There are external and internal interests when assessing hospital performance. External interests include satisfying oversight agencies to meet mandatory quality requirements, public reporting activities, or reimbursement incentives. Internally, hospitals need to be able to confidentially identify areas potentially in need of improvement.<sup>4</sup> It is incredibly important to distinguish between internal and external methods of reporting hospital performance because defining an outlier can have significant consequences. Defining an outlier externally requires strict and transparent criteria. This is different from an internal method because identifying outliers can allow for potential improvement in patient care without having external pressure and consequence. For example, ACS NSQIP uses a strict definition of outlier status based on statistical significance (P < 0.05) and reliability adjustment for its National Quality Forum and public reporting models.<sup>4</sup> In contrast, for internal purposes, ACS NSQIP relaxes the criteria used to designate internal outliers.<sup>4</sup>`,
              ar: `الاعتبار الأخير الذي سنصفه يكمن في تعريف النتائج والإبلاغ عنها. وأحد جوانبه المهمّة هو المعايرة لتحديد المستشفيات الشاذة (المتطرّفة) لاستهدافها بتحسين الجودة. والطريقة وراء تعريف مستشفىً ما بأنه شاذٌّ ينبغي أن تدور حول مقياس الجودة الأساسي وعملية/إجراء التحسين.<sup>45</sup> وهناك مصالحُ خارجية وداخلية عند تقييم أداء المستشفى. وتشمل المصالح الخارجية إرضاء وكالات الرقابة لاستيفاء متطلّبات الجودة الإلزامية، وأنشطة الإبلاغ العلني، أو حوافز السداد. وداخلياً، تحتاج المستشفيات إلى أن تكون قادرة على تحديد المجالات التي قد تحتاج إلى تحسين بسرّية.<sup>4</sup> ومن المهمّ للغاية التمييز بين الطرائق الداخلية والخارجية للإبلاغ عن أداء المستشفى لأن تعريف القيمة الشاذة يمكن أن تكون له عواقبُ كبيرة. فتعريف القيمة الشاذة خارجياً يتطلّب معاييرَ صارمة وشفّافة. ويختلف هذا عن الطريقة الداخلية لأن تحديد القيم الشاذة يمكن أن يتيح تحسيناً محتملاً في رعاية المريض دون ضغطٍ خارجي وعواقب. فمثلاً، يستخدم ACS NSQIP تعريفاً صارماً لحالة الشذوذ بناءً على الدلالة الإحصائية (P < 0.05) وتعديل الموثوقية في نماذجه الخاصة بالمنتدى الوطني للجودة والإبلاغ العلني.<sup>4</sup> وفي المقابل، وللأغراض الداخلية، يخفّف ACS NSQIP المعايير المستخدَمة لتعيين القيم الشاذة الداخلية.<sup>4</sup>`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Another important aspect of defining and reporting quality involves hospitals reaching minimum standards or becoming compliant but not actually improving quality. Once an oversight agency defines quality measures, hospitals enact change to improve their compliance with those particular measures but may also sacrifice resources on other measures that are more internally relevant to the institution. This is why it becomes increasingly important to measure the downstream effects of quality measures/initiatives and minimize the burden of excessive data reporting.<sup>11</sup> This will aid in defining true quality and reporting of data and will improve patient care, which is, of course, the fundamental goal of measurement and reporting.`,
              ar: `جانبٌ مهمّ آخر في تعريف الجودة والإبلاغ عنها يتعلّق ببلوغ المستشفيات الحدودَ الدنيا للمعايير أو تحقيقها الامتثال دون تحسينٍ فعلي للجودة. فبمجرّد أن تحدّد وكالة رقابةٍ مقاييس الجودة، تُحدِث المستشفيات تغييراً لتحسين امتثالها لتلك المقاييس بالذات، لكنها قد تضحّي أيضاً بالموارد على مقاييسَ أخرى أكثر صلةً بالمؤسسة داخلياً. ولهذا يصبح من المهمّ بشكلٍ متزايد قياس الآثار اللاحقة (التبعية) لمقاييس/مبادرات الجودة وتقليل عبء الإبلاغ المفرط عن البيانات.<sup>11</sup> وسيساعد هذا في تعريف الجودة الحقيقية والإبلاغ عن البيانات، وسيُحسّن رعاية المريض، وهو بالطبع الهدف الأساسي للقياس والإبلاغ.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Lastly, an important consideration involves the fact that the actual reporting of surgical quality has proved challenging and often varies by the audience (e.g., clinicians, administrators, patients, caregivers). Some rating schemas use a star system for poor (*), average (**), and good (***) performance, others use numbers (e.g., rates), and others use simple phrases such as "worse than expected," "better than expected," or "as expected."<sup>4</sup> There is not a single right or wrong way to report performance, but it is important to communicate information simply and effectively to your audience.<sup>4</sup>`,
              ar: `أخيراً، ثمّة اعتبارٌ مهمّ يتعلّق بأن الإبلاغ الفعلي عن الجودة الجراحية قد أثبت أنه صعب، وغالباً ما يتفاوت بحسب الجمهور (مثل السريريين، والإداريين، والمرضى، ومقدّمي الرعاية). فبعض مخطّطات التقييم تستخدم نظام النجوم للأداء الضعيف (*)، والمتوسّط (**)، والجيد (***)، وأخرى تستخدم الأرقام (مثل المعدّلات)، وأخرى تستخدم عباراتٍ بسيطة مثل «أسوأ من المتوقَّع»، أو «أفضل من المتوقَّع»، أو «كما هو متوقَّع».<sup>4</sup> ولا توجد طريقةٌ واحدة صحيحة أو خاطئة للإبلاغ عن الأداء، لكن من المهمّ إيصال المعلومات ببساطةٍ وفعالية إلى جمهورك.<sup>4</sup>`
            }
          }
        ]
      },

      /* ===================== 5) MECHANISMS & PROGRAMS ===================== */
      {
        id: 'mechanisms',
        title: { en: 'Mechanisms & Programs to Improve and Report Surgical Quality', ar: 'آليات وبرامج تحسين الجودة الجراحية والإبلاغ عنها' },
        intro: { en: 'Three data-driven mechanisms, the major QI organizations and report cards, and surgery-specific initiatives and collaboratives.', ar: 'ثلاث آليات تعتمد على البيانات، وأبرز منظمات تحسين الجودة وبطاقات الأداء، والمبادرات والتعاونيات الخاصة بالجراحة.' },
        blocks: [
          {
            type: 'subheading', text: { en: 'Mechanisms for Improving Surgical Quality', ar: 'آليات تحسين الجودة الجراحية' }
          },
          {
            type: 'paragraph', hy: '★ الآليات الثلاث (تقارير داخلية/علنية/ربط بالسداد) — عالي العائد',
            html: {
              en: `There are three ways to use data to improve surgical quality. First, report hospital performance data to the hospitals. This proven approach relies on hospitals found to be poor performers to enact local QI initiatives within their institution to improve care.<sup>46</sup> Another strategy is to publicly report data on hospital quality. This mechanism is aimed toward consumers to engage and inform them about hospital and physician quality. This gives consumers the opportunity to make educated decisions on where to seek high-quality care. In theory, this approach should also push hospitals to enact QI initiatives to maintain market share. A final mechanism involves using data to drive reimbursement (e.g., pay-for-performance). This involves measuring a provider's performance and then linking that quality of care to a financial incentive or penalty, typically a percentage holdback. Providers are therefore able to link performance and quality with payment. This can be done using an absolute cutoff value of quality, in which every hospital can succeed, or using comparative data, in which some excel and others fail to meet performance expectations. Although stakeholders may have a wide range of motivations and interests, they share one fundamental principle: a reliance on high-quality data and accurate measurement methodologies.<sup>4</sup>`,
              ar: `هناك ثلاث طرائق لاستخدام البيانات لتحسين الجودة الجراحية. أولاً، الإبلاغ عن بيانات أداء المستشفى إلى المستشفيات نفسها. ويعتمد هذا النهج المُثبَت على أن المستشفيات التي يُتبيَّن أنها ضعيفة الأداء تطبّق مبادرات تحسين جودةٍ محلية ضمن مؤسستها لتحسين الرعاية.<sup>46</sup> واستراتيجيةٌ أخرى هي الإبلاغ العلني عن بيانات جودة المستشفى. وتهدف هذه الآلية إلى إشراك المستهلكين وإطلاعهم على جودة المستشفى والطبيب. وهذا يمنح المستهلكين فرصة اتخاذ قراراتٍ مستنيرة حول مكان طلب الرعاية عالية الجودة. ونظرياً، ينبغي أن يدفع هذا النهج المستشفيات أيضاً إلى تطبيق مبادرات تحسين الجودة للحفاظ على حصّتها السوقية. وآليةٌ أخيرة تتضمّن استخدام البيانات لقيادة السداد (مثل الدفع مقابل الأداء). ويتضمّن هذا قياس أداء مقدّم الرعاية ثم ربط جودة تلك الرعاية بحافزٍ مالي أو عقوبة، عادةً ما تكون اقتطاعاً بنسبةٍ مئوية. وبذلك يستطيع مقدّمو الرعاية ربط الأداء والجودة بالدفع. ويمكن إجراء هذا باستخدام قيمة حدٍّ فاصل مطلقة للجودة، يمكن لكل مستشفى أن ينجح فيها، أو باستخدام بياناتٍ مقارِنة، يتفوّق فيها بعضها ويفشل بعضها الآخر في تلبية توقّعات الأداء. ومع أن أصحاب المصلحة قد تكون لديهم دوافعُ ومصالحُ متنوّعة، إلا أنهم يتشاركون مبدأً أساسياً واحداً: الاعتماد على بياناتٍ عالية الجودة ومنهجيات قياسٍ دقيقة.<sup>4</sup>`
            }
          },
          {
            type: 'subheading', text: { en: 'Programs to Measure and Report Surgical Quality', ar: 'برامج قياس الجودة الجراحية والإبلاغ عنها' }
          },
          {
            type: 'paragraph', hy: '★ نشأة ACS NSQIP (من VA) — عالي العائد',
            html: {
              en: `QI has been reported, tracked, and completed by many different programs and initiatives (Table 7.3).<sup>4</sup> Several surgical quality programs such as ACS NSQIP use clinical data.<sup>47–49</sup> ACS NSQIP was originally developed within the United States Department of Veterans Affairs (VA) system after extreme criticism regarding the quality of care within VA medical centers. From 1991 to 2006, the VA hospitals had a greater than 40% decrease in postoperative mortality and morbidity.<sup>50</sup> After the success within the VA medical centers, the program was expanded by the ACS and tested within non-VA hospitals. ACS NSQIP "became the first nationally validated, risk-adjusted, outcomes-based program to measure and improve quality of surgical care across the surgical specialties in the private sector."<sup>50</sup> As of 2023, over 700 hospitals currently use the program. ACS NSQIP relies on the collection of high-quality clinical data by independent trained data abstractors using standardized definitions, accurate and reliable risk adjustment, and timely performance feedback to participating hospitals.<sup>4</sup> ACS NSQIP continues to expand, both with the number of hospitals and its initiatives and partnerships. Some of the partner organizations include the National Quality Forum, the Centers for Disease Control and Prevention, and the Centers for Medicare & Medicaid Services.<sup>4</sup> ACS NSQIP now measures procedure-specific variables and outcomes to permit appropriate risk adjustment and target quality of surgical care for individual operations (e.g., pancreatic leak after pancreatectomy). Occasionally, new initiatives pose unique challenges such as reduced reliability in the setting of greater granularity.`,
              ar: `جرى الإبلاغ عن تحسين الجودة وتتبّعه وإنجازه عبر برامجَ ومبادراتٍ كثيرة مختلفة (الجدول 7.3).<sup>4</sup> ويستخدم عددٌ من برامج الجودة الجراحية، كـ ACS NSQIP، البيانات السريرية.<sup>47–49</sup> وقد طُوِّر ACS NSQIP في الأصل ضمن نظام وزارة شؤون المحاربين القدامى الأمريكية (VA) بعد انتقاداتٍ شديدة بشأن جودة الرعاية في مراكز VA الطبية. ومن عام 1991 إلى 2006، شهدت مستشفيات VA انخفاضاً بأكثر من 40% في الوفيات والمراضة بعد الجراحة.<sup>50</sup> وبعد النجاح ضمن مراكز VA الطبية، وسّعت ACS البرنامج واختبرته ضمن مستشفياتٍ غير تابعة لـ VA. وقد «أصبح ACS NSQIP أول برنامجٍ مُصادَقٍ عليه وطنياً، معدَّلٍ حسب الخطورة، قائمٍ على المُخرَجات، لقياس وتحسين جودة الرعاية الجراحية عبر الاختصاصات الجراحية في القطاع الخاص».<sup>50</sup> واعتباراً من عام 2023، يستخدم البرنامج حالياً أكثر من 700 مستشفى. ويعتمد ACS NSQIP على جمع بياناتٍ سريرية عالية الجودة من قِبل مُستخلِصي بياناتٍ مدرَّبين مستقلّين يستخدمون تعريفاتٍ معيارية، وتعديل خطورةٍ دقيقٍ وموثوق، وتغذيةً راجعة للأداء في الوقت المناسب للمستشفيات المشاركة.<sup>4</sup> ويواصل ACS NSQIP التوسّع، سواءً في عدد المستشفيات أو في مبادراته وشراكاته. ومن بين المنظمات الشريكة المنتدى الوطني للجودة، ومراكز مكافحة الأمراض والوقاية منها، ومراكز خدمات Medicare وMedicaid.<sup>4</sup> ويقيس ACS NSQIP الآن متغيّراتٍ ومُخرَجاتٍ خاصة بالإجراء للسماح بتعديل خطورةٍ مناسب واستهداف جودة الرعاية الجراحية لعملياتٍ فردية (مثل التسريب البنكرياسي بعد استئصال البنكرياس). وأحياناً تطرح المبادرات الجديدة تحدياتٍ فريدة كانخفاض الموثوقية في سياق التفصيل الأدقّ.`
            }
          },
          {
            type: 'table', hy: '★ منظمات الجودة وبطاقات الأداء والتعاونيات — عالي العائد',
            caption: { en: 'TABLE 7.3 — Examples of QI Organizations, QI Report Cards, and QI Collaboratives That Measure Quality', ar: 'الجدول 7.3 — أمثلة على منظمات تحسين الجودة وبطاقات أدائها وتعاونياتها التي تقيس الجودة' },
            headers: [
              { en: 'Program', ar: 'البرنامج' },
              { en: 'Established', ar: 'التأسيس' },
              { en: 'Scope', ar: 'النطاق' },
              { en: 'Target audience', ar: 'الجمهور المستهدف' },
              { en: 'Surgery specific', ar: 'خاص بالجراحة' },
              { en: 'Financial incentives', ar: 'حوافز مالية' },
              { en: 'Level of reporting', ar: 'مستوى الإبلاغ' },
              { en: 'Data type', ar: 'نوع البيانات' }
            ],
            rows: [
              [
                { en: '<strong>QI Organizations</strong>', ar: '<strong>منظمات تحسين الجودة</strong>' },
                { en: '', ar: '' }, { en: '', ar: '' }, { en: '', ar: '' }, { en: '', ar: '' }, { en: '', ar: '' }, { en: '', ar: '' }, { en: '', ar: '' }
              ],
              [
                { en: 'VA NSQIP', ar: 'VA NSQIP' }, { en: '1994', ar: '1994' }, { en: 'National – VA', ar: 'وطني – VA' }, { en: 'VA hospitals', ar: 'مستشفيات VA' }, { en: 'Yes', ar: 'نعم' }, { en: 'No', ar: 'لا' }, { en: 'Hospital', ar: 'مستشفى' }, { en: 'Clinical registry', ar: 'سجل سريري' }
              ],
              [
                { en: 'ACS NSQIP', ar: 'ACS NSQIP' }, { en: '2001/2005', ar: '2001/2005' }, { en: 'National', ar: 'وطني' }, { en: 'Member hospitals', ar: 'المستشفيات الأعضاء' }, { en: 'Yes', ar: 'نعم' }, { en: 'No', ar: 'لا' }, { en: 'Hospital', ar: 'مستشفى' }, { en: 'Clinical registry', ar: 'سجل سريري' }
              ],
              [
                { en: 'Vizient', ar: 'Vizient' }, { en: '1990', ar: '1990' }, { en: 'National', ar: 'وطني' }, { en: 'Member hospitals', ar: 'المستشفيات الأعضاء' }, { en: 'No', ar: 'لا' }, { en: 'No/indirect', ar: 'لا/غير مباشر' }, { en: 'Hospital', ar: 'مستشفى' }, { en: 'Admin', ar: 'إدارية' }
              ],
              [
                { en: 'Society for Thoracic Surgeons', ar: 'جمعية جرّاحي الصدر' }, { en: '1989', ar: '1989' }, { en: 'National', ar: 'وطني' }, { en: 'Hospitals, patients, purchasers', ar: 'المستشفيات، المرضى، المشترون' }, { en: 'Yes', ar: 'نعم' }, { en: 'No/indirect', ar: 'لا/غير مباشر' }, { en: 'Hospital', ar: 'مستشفى' }, { en: 'Clinical registry', ar: 'سجل سريري' }
              ],
              [
                { en: 'Leapfrog Group', ar: 'مجموعة Leapfrog' }, { en: '2000', ar: '2000' }, { en: 'National', ar: 'وطني' }, { en: 'Hospitals, patients, purchasers', ar: 'المستشفيات، المرضى، المشترون' }, { en: 'No', ar: 'لا' }, { en: 'Indirect', ar: 'غير مباشر' }, { en: 'Hospital', ar: 'مستشفى' }, { en: 'Survey, admin', ar: 'استبيان، إدارية' }
              ],
              [
                { en: '<strong>QI Report Cards</strong>', ar: '<strong>بطاقات أداء الجودة</strong>' },
                { en: '', ar: '' }, { en: '', ar: '' }, { en: '', ar: '' }, { en: '', ar: '' }, { en: '', ar: '' }, { en: '', ar: '' }, { en: '', ar: '' }
              ],
              [
                { en: 'NY Cardiac Surgery Reporting System', ar: 'نظام نيويورك للإبلاغ عن جراحة القلب' }, { en: '1989', ar: '1989' }, { en: 'Regional – NY', ar: 'إقليمي – NY' }, { en: 'Hospitals, patients', ar: 'المستشفيات، المرضى' }, { en: 'Yes', ar: 'نعم' }, { en: 'Indirect', ar: 'غير مباشر' }, { en: 'Hospital, Surgeon', ar: 'مستشفى، جرّاح' }, { en: 'Admin', ar: 'إدارية' }
              ],
              [
                { en: 'CA Hospital Outcomes Project (CHOP)', ar: 'مشروع مُخرَجات مستشفيات كاليفورنيا (CHOP)' }, { en: '1991', ar: '1991' }, { en: 'Regional – CA', ar: 'إقليمي – CA' }, { en: 'Hospitals, patients', ar: 'المستشفيات، المرضى' }, { en: 'No', ar: 'لا' }, { en: 'Indirect', ar: 'غير مباشر' }, { en: 'Hospital', ar: 'مستشفى' }, { en: 'Admin', ar: 'إدارية' }
              ],
              [
                { en: 'PA Health Care Cost Containment Council Cardiac Care Report Card', ar: 'بطاقة أداء رعاية القلب لمجلس احتواء تكاليف الرعاية الصحية في بنسلفانيا' }, { en: '1992', ar: '1992' }, { en: 'Regional – PA', ar: 'إقليمي – PA' }, { en: 'Hospitals, patients', ar: 'المستشفيات، المرضى' }, { en: 'Yes', ar: 'نعم' }, { en: 'Indirect', ar: 'غير مباشر' }, { en: 'Hospital, Surgeon', ar: 'مستشفى، جرّاح' }, { en: 'Admin', ar: 'إدارية' }
              ],
              [
                { en: 'CMS Hospital Compare', ar: 'CMS Hospital Compare' }, { en: '2003', ar: '2003' }, { en: 'National', ar: 'وطني' }, { en: 'Patients, hospitals, CMS', ar: 'المرضى، المستشفيات، CMS' }, { en: 'No', ar: 'لا' }, { en: 'Direct', ar: 'مباشر' }, { en: 'Hospital', ar: 'مستشفى' }, { en: 'Admin, registry', ar: 'إدارية، سجل' }
              ],
              [
                { en: '<strong>QI Collaboratives</strong>', ar: '<strong>تعاونيات تحسين الجودة</strong>' },
                { en: '', ar: '' }, { en: '', ar: '' }, { en: '', ar: '' }, { en: '', ar: '' }, { en: '', ar: '' }, { en: '', ar: '' }, { en: '', ar: '' }
              ],
              [
                { en: 'Michigan Surgical Quality Collaborative (MSQC)', ar: 'تعاونية ميشيغان للجودة الجراحية (MSQC)' }, { en: '2005', ar: '2005' }, { en: 'Regional – MI', ar: 'إقليمي – MI' }, { en: 'Member hospitals, purchasers', ar: 'المستشفيات الأعضاء، المشترون' }, { en: 'Yes', ar: 'نعم' }, { en: 'No/indirect', ar: 'لا/غير مباشر' }, { en: 'Hospital', ar: 'مستشفى' }, { en: 'Clinical registry', ar: 'سجل سريري' }
              ],
              [
                { en: 'Illiana Surgical Quality Improvement Collaborative (ISQIC)', ar: 'تعاونية إلِّيانا لتحسين الجودة الجراحية (ISQIC)' }, { en: '2014', ar: '2014' }, { en: 'Regional – IL, IN', ar: 'إقليمي – IL، IN' }, { en: 'Member hospitals, purchasers', ar: 'المستشفيات الأعضاء، المشترون' }, { en: 'Yes', ar: 'نعم' }, { en: 'No/indirect', ar: 'لا/غير مباشر' }, { en: 'Hospital', ar: 'مستشفى' }, { en: 'Clinical registry', ar: 'سجل سريري' }
              ],
              [
                { en: 'Washington Surgical Clinical Outcomes Assessment Program (SCOAP)', ar: 'برنامج واشنطن لتقييم المُخرَجات السريرية الجراحية (SCOAP)' }, { en: '2006', ar: '2006' }, { en: 'Regional – WA', ar: 'إقليمي – WA' }, { en: 'Hospitals, physicians, patients', ar: 'المستشفيات، الأطباء، المرضى' }, { en: 'Yes', ar: 'نعم' }, { en: 'No', ar: 'لا' }, { en: 'Hospital', ar: 'مستشفى' }, { en: 'Clinical registry', ar: 'سجل سريري' }
              ]
            ]
          },
          {
            type: 'info-box', variant: 'default',
            html: {
              en: `<strong>Abbreviations (Table 7.3):</strong> ACS NSQIP, American College of Surgeons National Surgical Quality Improvement Program; CMS, Centers for Medicare and Medicaid Services; QI, quality improvement; VA, United States Department of Veterans Affairs. (Adapted from Merkow RP, Bilimoria KY. Measuring health care quality in surgery: strategies, limitations, and currently available initiatives. In: Dimick JB, Greenberg CC. Success in Academic Surgery: Health Services Research. London: Springer; 2014:63-74.)`,
              ar: `<strong>الاختصارات (الجدول 7.3):</strong> ACS NSQIP: البرنامج الوطني لتحسين جودة الجراحة التابع للكلية الأمريكية للجرّاحين؛ CMS: مراكز خدمات Medicare وMedicaid؛ QI: تحسين الجودة؛ VA: وزارة شؤون المحاربين القدامى الأمريكية. (مُقتبَس من: Merkow RP, Bilimoria KY. In: Dimick JB, Greenberg CC. Success in Academic Surgery: Health Services Research. London: Springer; 2014:63-74.)`
            }
          },
          {
            type: 'paragraph', hy: '★ برامج وتعاونيات أخرى (STS، NCDB، MSQC، SCOAP) — عالي العائد',
            html: {
              en: `Many other programs and collaboratives collect and measure surgical quality using clinical data. These include but are not limited to programs such as the Society of Thoracic Surgeons (STS), New York State Adult Cardiac Surgery program, and National Cancer Database (NCDB) and collaboratives such as the Michigan Surgical Quality Collaborative (MSQC), Surgical Clinical Outcomes Assessment Program (SCOAP) from Washington State, and the Illiana Surgical Quality Improvement Collaborative (ISQIC).<sup>4</sup> Each of these examples also has its unique strengths and weaknesses. The STS and the New York State Adult Cardiac Surgery program focus on cardiac and thoracic surgery and therefore collect risk-adjustment variables and outcomes specific to those operations.<sup>4</sup> The NCDB is a hospital-based clinical cancer registry established in 1989 that collects data from more than 1500 hospitals in the United States, capturing more than 70% of all newly diagnosed cancers.<sup>51</sup> Although this database is limited at times because of missing data, it has been widely used for research and QI in cancer care. These data sources are also limited by participation and data submission. Regional collaboratives, such as MSQC, ISQIC, and SCOAP, offer hospital-specific geographic areas the opportunity to collaborate on QI initiatives. Not all hospitals are included, making them less generalizable to the overall population. All these data sources have been used for QI initiatives.`,
              ar: `تجمع برامجُ وتعاونياتٌ أخرى كثيرة الجودةَ الجراحية وتقيسها باستخدام البيانات السريرية. ويشمل ذلك على سبيل المثال لا الحصر برامج كجمعية جرّاحي الصدر (STS)، وبرنامج ولاية نيويورك لجراحة القلب لدى البالغين، وقاعدة بيانات السرطان الوطنية (NCDB)، وتعاونياتٍ كتعاونية ميشيغان للجودة الجراحية (MSQC)، وبرنامج تقييم المُخرَجات السريرية الجراحية (SCOAP) من ولاية واشنطن، وتعاونية إلِّيانا لتحسين الجودة الجراحية (ISQIC).<sup>4</sup> ولكلٍّ من هذه الأمثلة أيضاً نقاط قوةٍ وضعفٍ فريدة. ويركّز STS وبرنامج ولاية نيويورك لجراحة القلب لدى البالغين على جراحة القلب والصدر، ولذلك يجمعان متغيّرات تعديل الخطورة والمُخرَجات الخاصة بتلك العمليات.<sup>4</sup> وقاعدة بيانات السرطان الوطنية (NCDB) هي سجلٌّ سريري للسرطان قائمٌ على المستشفيات تأسّس عام 1989 ويجمع البيانات من أكثر من 1500 مستشفى في الولايات المتحدة، ويلتقط أكثر من 70% من جميع السرطانات المُشخَّصة حديثاً.<sup>51</sup> ومع أن هذه القاعدة محدودةٌ أحياناً بسبب البيانات الناقصة، إلا أنها استُخدِمت على نطاقٍ واسع للبحث وتحسين الجودة في رعاية السرطان. وهذه المصادر مقيَّدة أيضاً بالمشاركة وتقديم البيانات. والتعاونيات الإقليمية، كـ MSQC وISQIC وSCOAP، تتيح لمناطقَ جغرافية خاصة بالمستشفيات فرصةَ التعاون في مبادرات تحسين الجودة. ولا تُدرَج جميع المستشفيات، مما يجعلها أقلَّ قابليةً للتعميم على المجتمع العام. وقد استُخدِمت كل مصادر البيانات هذه في مبادرات تحسين الجودة.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Many organizations exist that use administrative data to assess performance. These include Vizient (formerly the University HealthSystem Consortium), Health Grades, the Leapfrog Group, Consumer Reports, and U.S. News & World Report.<sup>4</sup> Most of these programs focus on Medicare data. This allows the datasets to evaluate a larger number of hospitals, operations, and outcomes among patients enrolled in Medicare programs. These datasets also include costs of care and patient-experience survey data, giving rise to the critical PROs. Because of the breadth of measurement and reason for collection, many of these data sources contain measurements not relevant to surgery. Despite this limitation, these administrative data sources provide unique data regarding hospital quality.`,
              ar: `توجد منظماتٌ كثيرة تستخدم البيانات الإدارية لتقييم الأداء. وتشمل هذه Vizient (المعروفة سابقاً باتحاد University HealthSystem)، وHealth Grades، ومجموعة Leapfrog، وConsumer Reports، وU.S. News & World Report.<sup>4</sup> وتركّز معظم هذه البرامج على بيانات Medicare. وهذا يتيح لمجموعات البيانات تقييم عددٍ أكبر من المستشفيات والعمليات والمُخرَجات بين المرضى المسجَّلين في برامج Medicare. وتشمل مجموعات البيانات هذه أيضاً تكاليف الرعاية وبيانات استبيان تجربة المريض، مما يُنشئ المُخرَجات المُبلَّغة من المريض البالغة الأهمية. وبسبب اتّساع نطاق القياس وسبب الجمع، تحتوي كثيرٌ من مصادر البيانات هذه على قياساتٍ غير وثيقة الصلة بالجراحة. ورغم هذه المحدودية، توفّر مصادر البيانات الإدارية هذه بياناتٍ فريدة بشأن جودة المستشفى.`
            }
          },
          {
            type: 'subheading', text: { en: 'Surgery-Specific Quality Initiatives', ar: 'مبادرات الجودة الخاصة بالجراحة' }
          },
          {
            type: 'paragraph',
            html: {
              en: `Unique surgical initiatives have been developed over the past few decades to improve and address specific complications and aspects of surgical care. These include but are not limited to SSI reduction programs and enhanced recovery after surgery (ERAS) programs (ERPs).`,
              ar: `طُوِّرت مبادراتٌ جراحية فريدة على مدى العقود القليلة الماضية لتحسين ومعالجة مضاعفاتٍ وجوانبَ محدّدة من الرعاية الجراحية. وتشمل هذه على سبيل المثال لا الحصر برامج خفض انتان موضع العمل الجراحي وبرامج التعافي المعزَّز بعد الجراحة (ERAS) (ERPs).`
            }
          },
          {
            type: 'paragraph', hy: '★ خفض انتان موضع العمل الجراحي (ISQIC: −30%) — عالي العائد',
            html: {
              en: `SSIs are described as the most frequent cause for readmissions after colectomy procedures.<sup>52</sup> These SSIs are an actionable metric for QI because SSIs are not correlated to overall rates of SSI or overall readmission rates.<sup>53</sup> Improving readmission rates because of SSI would improve patient satisfaction and reduce overall costs, thereby improving quality of healthcare delivered. Reducing SSIs has been shown via various interventions—"prophylactic antibiotics, bowel preparation, smoking cessation, glycemic control, normothermia, and intraoperative contamination mitigation."<sup>54</sup> ISQIC implemented an SSI reduction bundle and observed a 30% decline in SSIs.<sup>55</sup> Adherence to these bundles varies by hospitals, so SSI reduction continues to be a major target for QI.<sup>54</sup>`,
              ar: `تُوصَف انتانات موضع العمل الجراحي بأنها السبب الأكثر تواتراً لإعادات القبول بعد إجراءات استئصال القولون.<sup>52</sup> وهذه الانتانات مقياسٌ قابل للتنفيذ (للعمل عليه) في تحسين الجودة لأنها غير مرتبطة بالمعدّلات الإجمالية للانتان أو بمعدّلات إعادة القبول الإجمالية.<sup>53</sup> وتحسين معدّلات إعادة القبول الناجمة عن الانتان من شأنه أن يحسّن رضا المريض ويقلّل التكاليف الإجمالية، فيحسّن بذلك جودة الرعاية الصحية المقدَّمة. وقد ثبت خفض الانتانات عبر تدخلاتٍ متنوّعة — «الصادات الوقائية، وتحضير الأمعاء، والإقلاع عن التدخين، وضبط سكر الدم، وتطبيع الحرارة، وتخفيف التلوّث أثناء الجراحة».<sup>54</sup> وطبّقت ISQIC حزمةً لخفض الانتان ولاحظت انخفاضاً بنسبة 30% في الانتانات.<sup>55</sup> ويتفاوت الالتزام بهذه الحزم بين المستشفيات، لذا يبقى خفض الانتان هدفاً رئيسياً لتحسين الجودة.<sup>54</sup>`
            }
          },
          {
            type: 'paragraph', hy: '★ برامج التعافي المعزَّز (ERP/ERAS) — عالي العائد',
            html: {
              en: `ERPs have been discussed for a little over a decade now in the literature. This was originally seen most aggressively with colorectal surgery because of the relatively high postoperative morbidity and potential for improvement. A recent review was published that evaluated elective colectomies from 2013 to 2018 caused by the rapid national expansion of implementation of these quality measures. They found significant reduction in overall morbidity, SSI, readmission, and length of stay.<sup>56</sup> Even in low-resource settings, ERPs were feasible, safe, and effective in improving quality after both open and minimally invasive colorectal cancer surgery.<sup>57</sup> Thomas et al. also demonstrated that even with incomplete adherence to the pathway, incremental benefit is still observed. ERPs or ERAS have shown significant improvement in a multitude of different settings, including pediatric surgery, which is notoriously a difficult area to implement change.<sup>58,59</sup> As more is learned about the most effective ERP/ERAS implementation across all disciplines within surgical subspecialities, this will become the new normal for perioperative care.`,
              ar: `نوقشت برامج التعافي المعزَّز (ERPs) منذ ما يزيد قليلاً عن عقدٍ في الأدبيات. وقد رُئي ذلك في الأصل بأكثر صورةٍ مكثّفة مع جراحة القولون والمستقيم بسبب المراضة المرتفعة نسبياً بعد الجراحة وإمكانية التحسين. ونُشرت مراجعةٌ حديثة قيّمت استئصالات القولون الانتخابية من 2013 إلى 2018 نتيجة التوسّع الوطني السريع في تطبيق مقاييس الجودة هذه. ووجدوا انخفاضاً ملموساً في المراضة الإجمالية، والانتان، وإعادة القبول، ومدة الإقامة.<sup>56</sup> وحتى في البيئات منخفضة الموارد، كانت برامج التعافي المعزَّز مجدية وآمنة وفعّالة في تحسين الجودة بعد جراحة سرطان القولون والمستقيم المفتوحة والجراحة قليلة التوغّل على حدٍّ سواء.<sup>57</sup> كما أثبت Thomas وزملاؤه أنه حتى مع الالتزام غير الكامل بالمسار، تبقى الفائدة التراكمية ملحوظة. وقد أظهرت برامج التعافي المعزَّز أو ERAS تحسّناً ملموساً في عددٍ كبير من البيئات المختلفة، بما في ذلك جراحة الأطفال، التي يُعرَف عنها أنها مجالٌ صعب لتطبيق التغيير.<sup>58,59</sup> ومع تعلّم المزيد عن أكثر تطبيقات ERP/ERAS فعالية عبر جميع التخصصات ضمن الاختصاصات الجراحية الفرعية، سيصبح هذا هو الوضع الطبيعي الجديد للرعاية حول الجراحة.`
            }
          },
          {
            type: 'subheading', text: { en: 'Collaboratives as a Mechanism to Improve Quality', ar: 'التعاونيات كآلية لتحسين الجودة' }
          },
          {
            type: 'paragraph', hy: '★ تعاونيات تحسين الجودة (QICs) و ISQIC — عالي العائد',
            html: {
              en: `Many hospitals have joined quality improvement collaboratives (QICs) to work on common goals across a geographic region or specialty (see Fig. 7.1).<sup>60,61</sup> QICs have proven to reduce complications and decrease costs.<sup>60,62,63</sup> For example, for the first 3 years after its development, "the Illinois Surgical Quality Improvement Collaborative (ISQIC) focused on (1) how the collaborative was formed and funded, (2) the 21 strategies implemented to support QI, (3) statewide initiatives undertaken to date, (4) collaborative sustainment, and (5) how the collaborative acts as a platform for innovative QI research."<sup>19,61</sup> They created a model where hospitals within Illinois had a local QI team that consisted of a surgeon champion, a surgical clinical reviewer, and a QI leader (administrator or operational leader). Two of the initial QI collaborations involved postoperative venous thromboembolism prophylaxis and SSI reduction. Each produced significant results.<sup>54,55,64</sup> Participation in ISQIC and implementation of QI initiatives resulted in a significantly greater improvement in death and serious morbidity compared with national rates.<sup>19,60</sup>`,
              ar: `انضمّت مستشفياتٌ كثيرة إلى تعاونيات تحسين الجودة (QICs) للعمل على أهدافٍ مشتركة عبر منطقةٍ جغرافية أو اختصاص (انظر الشكل 7.1).<sup>60,61</sup> وقد ثبت أن تعاونيات تحسين الجودة تقلّل المضاعفات وتخفّض التكاليف.<sup>60,62,63</sup> فمثلاً، خلال السنوات الثلاث الأولى بعد تطويرها، «ركّزت تعاونية إلينوي لتحسين الجودة الجراحية (ISQIC) على (1) كيفية تشكيل التعاونية وتمويلها، (2) الاستراتيجيات الـ21 المُطبَّقة لدعم تحسين الجودة، (3) المبادرات على مستوى الولاية المُنفَّذة حتى تاريخه، (4) استدامة التعاونية، (5) كيفية عمل التعاونية كمنصةٍ لبحوث تحسين الجودة المبتكرة».<sup>19,61</sup> وأنشأوا نموذجاً كان فيه للمستشفيات داخل إلينوي فريق تحسين جودةٍ محلي يتكوّن من جرّاحٍ نصير (قائد)، ومراجعٍ سريري جراحي، وقائد تحسين جودة (إداري أو قائد تشغيلي). وتضمّنت اثنتان من التعاونات الأولية لتحسين الجودة الوقاية من الانصمام الخثاري الوريدي بعد الجراحة وخفض الانتان. وأسفرت كلٌّ منهما عن نتائجَ ملموسة.<sup>54,55,64</sup> وقد أدّت المشاركة في ISQIC وتطبيق مبادرات تحسين الجودة إلى تحسّنٍ أكبر بشكلٍ ملموس في الوفيات والمراضة الخطيرة مقارنةً بالمعدّلات الوطنية.<sup>19,60</sup>`
            }
          }
        ]
      },

      /* ===================== 6) QUALITY IMPROVEMENT TEAMS ===================== */
      {
        id: 'teams',
        title: { en: 'Quality Improvement Teams', ar: 'فرق تحسين الجودة' },
        intro: { en: 'Stakeholder mapping and the key roles required for a successful QI project.', ar: 'رسم خرائط أصحاب المصلحة والأدوار الرئيسية اللازمة لمشروع تحسين جودةٍ ناجح.' },
        blocks: [
          {
            type: 'paragraph', hy: '★ أصحاب المصلحة وخريطتهم — عالي العائد',
            html: {
              en: `When establishing and starting a QI project or collaborative, it is essential to consider what team of people is required for success. When evaluating any problem, big or small, a significant number of stakeholders are at play. Consider decreasing line infections in the neonatal intensive care unit (NICU). There is the patient and family, the bedside nurse, the charge nurse, respiratory therapist and other ancillary staff, students, residents, fellows, neonatologists, surgeons, other subspecialists, various line and dressing companies, and national institutions with policies and procedures regarding line care. These stakeholders are all necessary to consider when establishing a QI team. Swanson et al. suggests creating a stakeholder map where individual stakeholders are grouped. Taking data from that map can help establish who needs to be involved to represent that particular group of stakeholders to form a successful project.<sup>65</sup> It is also important to include stakeholders who may initially carry some resistance to the change/adaptation. Including their input up front can potentially decrease later problems and delays. Teams may also change as time goes on; new stakeholders may be identified. It is important to consider team changes if these aspects are discovered.`,
              ar: `عند إنشاء وبدء مشروع تحسين جودةٍ أو تعاونية، من الضروري النظر في أي فريقٍ من الأشخاص يلزم لتحقيق النجاح. وعند تقييم أي مشكلة، كبيرةً كانت أم صغيرة، يكون عددٌ كبير من أصحاب المصلحة فاعلاً فيها. تأمّل خفض انتانات الخطوط (القثاطر) في وحدة العناية المركّزة لحديثي الولادة (NICU). فهناك المريض والأسرة، والممرضة عند السرير، والممرضة المسؤولة، والمعالِج التنفسي وسائر الطاقم المساعد، والطلاب، والمقيمون، والزملاء، وأطباء حديثي الولادة، والجرّاحون، وسائر أطباء الاختصاصات الفرعية، ومختلف شركات القثاطر والضمادات، والمؤسسات الوطنية ذات السياسات والإجراءات المتعلّقة برعاية القثاطر. وكل أصحاب المصلحة هؤلاء يلزم النظر فيهم عند إنشاء فريق تحسين الجودة. ويقترح Swanson وزملاؤه إنشاء خريطةٍ لأصحاب المصلحة تُجمَّع فيها فئاتهم. وأخذ البيانات من تلك الخريطة يمكن أن يساعد في تحديد من يلزم إشراكه لتمثيل تلك الفئة بعينها من أصحاب المصلحة لتكوين مشروعٍ ناجح.<sup>65</sup> ومن المهمّ أيضاً إشراك أصحاب المصلحة الذين قد يحملون في البداية شيئاً من المقاومة للتغيير/التكيّف. فإدراج مدخلاتهم مسبقاً يمكن أن يقلّل المشكلات والتأخيرات اللاحقة. وقد تتغيّر الفرق أيضاً مع مرور الوقت؛ فقد يُحدَّد أصحاب مصلحةٍ جدد. ومن المهمّ النظر في تغييرات الفريق إذا اكتُشِفت هذه الجوانب.`
            }
          },
          {
            type: 'paragraph', hy: '★ أدوار الفريق الخمسة — عالي العائد',
            html: {
              en: `Establishing individual roles within the team is also important. Roles include project champion, technical expert, clinical leader, project sponsor, and process owner.<sup>65</sup> Each role carries unique responsibilities in terms of the success of the team. When placing team members into roles, it is crucial to consider the influence and power certain stakeholders carry that can affect team dynamics. The team champion is truly the leader of the group. This person should be invested in the project and its potential impact. They will manage all day-to-day activities related to the project. The technical expert brings to the table their perspective on the problem and has knowledge on basic QI methodology. The clinical leader is the stakeholder who can actually enact the proposed changes and will carry the knowledge on if this will affect aspects of care outside of the project or designated area. The project sponsor is the stakeholder who is responsible for knowing from whom, where, and how to obtain necessary resources for the project, monetary and otherwise. Lastly, the process owner is the stakeholder who is responsible for establishing a sustainable measure to continue the QI process after completion of the project.<sup>65</sup>`,
              ar: `تحديد الأدوار الفردية ضمن الفريق مهمٌّ أيضاً. وتشمل الأدوار: نصير المشروع (القائد)، والخبير التقني، والقائد السريري، وراعي المشروع، ومالك العملية.<sup>65</sup> ويحمل كل دورٍ مسؤولياتٍ فريدة من حيث نجاح الفريق. وعند إسناد الأدوار إلى أعضاء الفريق، من الحاسم مراعاة النفوذ والقوة اللذين يحملهما بعض أصحاب المصلحة واللذين يمكن أن يؤثّرا في ديناميكية الفريق. ونصير الفريق هو حقاً قائد المجموعة. وينبغي أن يكون هذا الشخص ملتزماً بالمشروع وبأثره المحتمل. وسيدير جميع الأنشطة اليومية المتعلّقة بالمشروع. ويُقدِّم الخبير التقني منظوره عن المشكلة ولديه معرفةٌ بمنهجية تحسين الجودة الأساسية. والقائد السريري هو صاحب المصلحة القادر فعلاً على تنفيذ التغييرات المقترحة، وسيحمل المعرفة بما إذا كان هذا سيؤثّر في جوانبَ من الرعاية خارج المشروع أو المنطقة المحدّدة. وراعي المشروع هو صاحب المصلحة المسؤول عن معرفة ممّن وأين وكيف يحصل على الموارد اللازمة للمشروع، المالية وغيرها. وأخيراً، مالك العملية هو صاحب المصلحة المسؤول عن وضع تدبيرٍ مستدام لمواصلة عملية تحسين الجودة بعد إتمام المشروع.<sup>65</sup>`
            }
          }
        ]
      },

      /* ===================== 7) CURRENT METHODS OF QUALITY IMPROVEMENT ===================== */
      {
        id: 'methods',
        title: { en: 'Current Methods of Quality Improvement', ar: 'الطرائق الحالية لتحسين الجودة' },
        intro: { en: 'PDSA cycles, the Balanced Scorecard, and the DMAIC (Lean/Six Sigma) methodology.', ar: 'دورات PDSA، وبطاقة الأداء المتوازن، ومنهجية DMAIC (لين/ستة سيغما).' },
        blocks: [
          {
            type: 'paragraph',
            html: {
              en: `QI methods are in no short supply. Many are variations of each other, built to accommodate a particular project or institution. A few are highlighted next (Table 7.4).<sup>66–71</sup>`,
              ar: `طرائق تحسين الجودة ليست شحيحة. فكثيرٌ منها صيغٌ مختلفة لبعضها بعضاً، مبنيةٌ لتناسب مشروعاً أو مؤسسةً بعينها. وفيما يلي تسليطُ الضوء على بعضها (الجدول 7.4).<sup>66–71</sup>`
            }
          },
          {
            type: 'subheading', text: { en: 'Plan-Do-Study-Act Cycles', ar: 'دورات خطّط-نفّذ-ادرس-تصرّف (PDSA)' }
          },
          {
            type: 'paragraph', hy: '★ دورة PDSA — عالي العائد',
            html: {
              en: `The Plan-Do-Study-Act (PDSA) framework for research and quality was established in the 1930s and has been a major outline for projects and improvement since that time.<sup>72</sup> PDSA cycles provide structure for change within a system, either by themselves or as part of another larger QI approach.<sup>73</sup> "In the 'plan' stage a change aimed at improvement is identified, the 'do' stage sees this change tested, the 'study' stage examines the success of the change and the 'act' stage identifies adaptations and next steps to inform a new cycle."<sup>73</sup> These stages were based on the experimental method to formulate an iterative approach to implement interventions.<sup>74</sup> PDSA improvement research is primarily outcomes based. Critics have stated that PDSA cycles do not contain enough rigor and may not be applicable on a larger scale. In fact, Taylor et al. discussed overall lack of adherence to key principles of this method—leading to a wide variability in effective outcomes with this model. They call for greater rigor on the application and reporting of this method to ensure reliability of implementation of QI.`,
              ar: `أُنشئ إطار خطّط-نفّذ-ادرس-تصرّف (PDSA) للبحث والجودة في ثلاثينيات القرن العشرين، وكان مخطّطاً رئيسياً للمشاريع والتحسين منذ ذلك الحين.<sup>72</sup> وتوفّر دورات PDSA بنيةً للتغيير ضمن نظامٍ ما، إما بمفردها أو كجزءٍ من نهج تحسين جودةٍ أكبر.<sup>73</sup> «في مرحلة (التخطيط) يُحدَّد تغييرٌ يهدف إلى التحسين، وفي مرحلة (التنفيذ) يُختبَر هذا التغيير، وفي مرحلة (الدراسة) يُفحَص نجاح التغيير، وفي مرحلة (التصرّف) تُحدَّد التعديلات والخطوات التالية لتغذية دورةٍ جديدة».<sup>73</sup> واستندت هذه المراحل إلى الطريقة التجريبية لصياغة نهجٍ تكراري لتطبيق التدخلات.<sup>74</sup> وبحث تحسين PDSA قائمٌ بشكلٍ رئيسي على المُخرَجات. وذكر النقّاد أن دورات PDSA لا تحتوي على صرامةٍ كافية وقد لا تكون قابلةً للتطبيق على نطاقٍ أوسع. وفي الواقع، ناقش Taylor وزملاؤه الافتقار العام للالتزام بالمبادئ الرئيسية لهذه الطريقة — مما يؤدّي إلى تباينٍ واسع في المُخرَجات الفعّالة مع هذا النموذج. وهم يدعون إلى صرامةٍ أكبر في تطبيق هذه الطريقة والإبلاغ عنها لضمان موثوقية تطبيق تحسين الجودة.`
            }
          },
          {
            type: 'subheading', text: { en: 'Balanced Scorecard', ar: 'بطاقة الأداء المتوازن' }
          },
          {
            type: 'paragraph', hy: '★ بطاقة الأداء المتوازن — عالي العائد',
            html: {
              en: `Another QI methodology is named the Balanced Scorecard. Kaplan developed this strategic management tool that provides "sets of operational measures having to do with customer satisfaction, internal processes, and the organization's ability to learn and improve—the activities that drive future financial performance."<sup>75</sup> The Children's Health Airway Management Program (CHAMP) used this methodology in their QI initiative to improve tracheostomy outcomes.<sup>70</sup> Their scorecard used "4 perspectives: clinical excellence, operational excellence, exceptional experience, and financial strength."<sup>70</sup> They established a multidisciplinary team that improved quality outcomes using this method.`,
              ar: `منهجيةٌ أخرى لتحسين الجودة تُسمّى بطاقة الأداء المتوازن. وقد طوّر Kaplan أداة الإدارة الاستراتيجية هذه التي توفّر «مجموعات من المقاييس التشغيلية المتعلّقة برضا العملاء، والعمليات الداخلية، وقدرة المنظمة على التعلّم والتحسّن — أي الأنشطة التي تقود الأداء المالي المستقبلي».<sup>75</sup> واستخدم برنامج إدارة المجرى الهوائي لصحة الأطفال (CHAMP) هذه المنهجية في مبادرته لتحسين الجودة بغية تحسين مُخرَجات فغر الرغامى.<sup>70</sup> واستخدمت بطاقة أدائهم «4 منظورات: التميّز السريري، والتميّز التشغيلي، والتجربة الاستثنائية، والقوة المالية».<sup>70</sup> وأنشأوا فريقاً متعدّد التخصصات حسّن مُخرَجات الجودة باستخدام هذه الطريقة.`
            }
          },
          {
            type: 'subheading', text: { en: 'Define, Measure, Analyze, Improve, Control', ar: 'تعريف، قياس، تحليل، تحسين، ضبط (DMAIC)' }
          },
          {
            type: 'paragraph', hy: '★ DMAIC (لين/ستة سيغما) — عالي العائد',
            html: {
              en: `DMAIC is the methodology employed by Lean and Six Sigma. Lean was established by Toyota to eliminate waste and thereby improve efficiency of a process.<sup>76</sup> Combining Lean and Six Sigma and using the DMAIC method for QI allows for a reduction in process variation.<sup>77</sup> The steps of DMAIC are define, measure, analyze, improve, and control. Defining a project's objective(s) is likely one of the most influential steps. All stakeholders must develop and agree to the specific aims of the project. Within the define phase, one must also identify how success of the project will be measured.<sup>78</sup> In the next step, measure, key data indicators are identified. Within this step, initial data collection may be required for baseline characteristics. It is crucial during this step that the project leader identifies the accuracy and reliability of the data to avoid false justifications of the project. Next, analysis of the data ensues. This step involves identification of "causes of errors, deviation, delays, waste, or other etiologies of defects in the process."<sup>77</sup> Many different tools can be used for analysis such as Pareto diagrams or a 5-whys analysis. Once thorough analysis of the problem to find a root cause has been conducted, the project can transition into the improve phase. This step involves implementing changes to ideally improve upon the root cause of the problem defined. Although this step can be implemented in a variety of ways, it is important to remember that "interventions relying on human memory (education, pocket cards, policy changes, email reminders) may be appropriate, but will be weaker than those that are tied directly to process flow (hard stops in ordering, electronic alerts)."<sup>77</sup> Finally, the project can move into the control phase. This is a unique aspect to this model, as it specifically identifies how you will have sustainable change over time and establish tracking of the performance of the project. Implementing the DMAIC methodology can improve the value of healthcare services by increasing quality.<sup>77,78</sup>`,
              ar: `DMAIC هي المنهجية التي تستخدمها لين (Lean) وستة سيغما (Six Sigma). وقد أنشأت Toyota نهج لين للقضاء على الهدر وبذلك تحسين كفاءة العملية.<sup>76</sup> ويتيح الجمع بين لين وستة سيغما واستخدام طريقة DMAIC لتحسين الجودة خفضاً في تباين العملية.<sup>77</sup> وخطوات DMAIC هي: التعريف، والقياس، والتحليل، والتحسين، والضبط. ويُرجَّح أن تعريف هدف (أهداف) المشروع من أكثر الخطوات تأثيراً. ويجب على جميع أصحاب المصلحة وضعُ الأهداف المحدّدة للمشروع والموافقة عليها. وضمن مرحلة التعريف، يجب أيضاً تحديد كيف سيُقاس نجاح المشروع.<sup>78</sup> وفي الخطوة التالية، القياس، تُحدَّد مؤشّرات البيانات الرئيسية. وضمن هذه الخطوة، قد يلزم جمع بياناتٍ أولي للخصائص الأساسية (المرجعية). ومن الحاسم خلال هذه الخطوة أن يحدّد قائد المشروع دقة البيانات وموثوقيتها لتجنّب التبريرات الزائفة للمشروع. وبعد ذلك يلي تحليل البيانات. وتتضمّن هذه الخطوة تحديد «أسباب الأخطاء، والانحراف، والتأخيرات، والهدر، أو غيرها من مسبّبات العيوب في العملية».<sup>77</sup> ويمكن استخدام أدواتٍ مختلفة كثيرة للتحليل، كمخطّطات باريتو (Pareto) أو تحليل الأسئلة الخمسة (5-whys). وبمجرّد إجراء تحليلٍ شامل للمشكلة لإيجاد السبب الجذري، يمكن أن ينتقل المشروع إلى مرحلة التحسين. وتتضمّن هذه الخطوة تطبيق تغييراتٍ لتحسين السبب الجذري للمشكلة المُعرَّفة، مثالياً. ومع أنه يمكن تنفيذ هذه الخطوة بطرقٍ متنوّعة، فمن المهمّ تذكّر أن «التدخلات التي تعتمد على الذاكرة البشرية (التعليم، والبطاقات الجيبية، وتغييرات السياسات، وتذكيرات البريد الإلكتروني) قد تكون مناسبة، لكنها ستكون أضعف من تلك المرتبطة مباشرةً بانسياب العملية (التوقّفات الإجبارية في طلب الإجراءات، والتنبيهات الإلكترونية)».<sup>77</sup> وأخيراً، يمكن أن ينتقل المشروع إلى مرحلة الضبط. وهذا جانبٌ فريد لهذا النموذج، إذ يحدّد تحديداً كيف ستحقّق تغييراً مستداماً عبر الزمن وتُنشئ تتبّعاً لأداء المشروع. وتطبيق منهجية DMAIC يمكن أن يحسّن قيمة الخدمات الصحية عبر زيادة الجودة.<sup>77,78</sup>`
            }
          },
          {
            type: 'table', hy: '★ أمثلة طرائق تحسين الجودة — عالي العائد',
            caption: { en: 'TABLE 7.4 — QI Method Examples', ar: 'الجدول 7.4 — أمثلة على طرائق تحسين الجودة' },
            headers: [
              { en: 'Method', ar: 'الطريقة' },
              { en: 'Description', ar: 'الوصف' },
              { en: 'Project example', ar: 'مثال على مشروع' }
            ],
            rows: [
              [
                { en: 'DMAIC (Define, Measure, Analyze, Improve, Control)', ar: 'DMAIC (تعريف، قياس، تحليل، تحسين، ضبط)' },
                { en: 'Five-step process to define the problem and goals, measure processes objectively for baseline characteristics, analyze with root-cause analysis, improve process by addressing root cause, and control the improvement for sustainable change.', ar: 'عمليةٌ من خمس خطوات لتعريف المشكلة والأهداف، وقياس العمليات موضوعياً للخصائص الأساسية، والتحليل بتحليل السبب الجذري، وتحسين العملية بمعالجة السبب الجذري، وضبط التحسين لتغييرٍ مستدام.' },
                { en: 'Shi et al. (2022) Sustaining SSI Improvements', ar: 'Shi وزملاؤه (2022) استدامة تحسينات انتان موضع العمل الجراحي' }
              ],
              [
                { en: 'PDSA (Plan-Do-Study-Act)', ar: 'PDSA (خطّط-نفّذ-ادرس-تصرّف)' },
                { en: 'Four-step cyclic process to plan an improvement, do the process, study its success, and act to inform a new cycle based on the study phase.', ar: 'عمليةٌ دورية من أربع خطوات لتخطيط تحسين، وتنفيذ العملية، ودراسة نجاحها، والتصرّف لتغذية دورةٍ جديدة بناءً على مرحلة الدراسة.' },
                { en: 'Balla et al. (2018) Decreasing Central Line Infections', ar: 'Balla وزملاؤه (2018) خفض انتانات الخطوط المركزية' }
              ],
              [
                { en: 'PDCA (Plan-Do-Check-Act)', ar: 'PDCA (خطّط-نفّذ-تحقّق-تصرّف)' },
                { en: 'Similar process (precursor) to PDSA, focusing on checking progress and adjusting behavior accordingly.', ar: 'عمليةٌ مماثلة (سابقة) لـ PDSA، تركّز على التحقق من التقدّم وتعديل السلوك تبعاً لذلك.' },
                { en: 'He et al. (2022) Nursing Quality Endoscopic Mucosal Dissection', ar: 'He وزملاؤه (2022) جودة التمريض في التسليخ المخاطي بالتنظير' }
              ],
              [
                { en: 'Balanced Scorecard', ar: 'بطاقة الأداء المتوازن' },
                { en: 'Management tool that creates measures that involve customers, internal processes, and organizations.', ar: 'أداة إدارة تُنشئ مقاييس تشمل العملاء والعمليات الداخلية والمنظمات.' },
                { en: 'Chorney et al. (2021) Improvement of Tracheostomy Outcomes', ar: 'Chorney وزملاؤه (2021) تحسين مُخرَجات فغر الرغامى' }
              ],
              [
                { en: 'Fishbone Diagram', ar: 'مخطّط عظمة السمكة (السبب والأثر)' },
                { en: 'Visualization tool to establish factors influencing various components of a problem (i.e., measurement, materials, methods, environment, manpower, and machines).', ar: 'أداة تصوّر لتحديد العوامل المؤثّرة في مكوّناتٍ مختلفة لمشكلة (أي القياس، والمواد، والطرائق، والبيئة، والقوى العاملة، والآلات).' },
                { en: 'Kaemingk et al. (2022) Improving NICU Discharges', ar: 'Kaemingk وزملاؤه (2022) تحسين خروج المرضى من وحدة العناية المركّزة لحديثي الولادة' }
              ],
              [
                { en: 'FMEA (Failure Mode and Effect Analysis)', ar: 'FMEA (تحليل نمط الفشل وأثره)' },
                { en: 'Attempt to find possible defects/problems/failures before they occur and the consequence of that failure.', ar: 'محاولةٌ لإيجاد العيوب/المشكلات/الأعطال المحتملة قبل حدوثها وعواقب ذلك الفشل.' },
                { en: 'Kammoun et al. (2021) Improving Sterilization Processes', ar: 'Kammoun وزملاؤه (2021) تحسين عمليات التعقيم' }
              ]
            ]
          }
        ]
      },

      /* ===================== 8) FUTURE DIRECTIONS & CONCLUSION ===================== */
      {
        id: 'future',
        title: { en: 'Future Directions & Conclusions', ar: 'التوجّهات المستقبلية والخلاصة' },
        intro: { en: 'The evolving EHR, QI education, intrahospital subgroup performance, implementation challenges, and pitfalls to avoid.', ar: 'السجل الصحي الإلكتروني المتطوّر، وتعليم تحسين الجودة، وأداء المجموعات الفرعية داخل المستشفى، وتحديات التطبيق، ومزالقُ يجب تجنّبها.' },
        blocks: [
          {
            type: 'subheading', text: { en: 'Future Directions', ar: 'التوجّهات المستقبلية' }
          },
          {
            type: 'paragraph',
            html: {
              en: `The EHR is an ever-growing and changing environment. Use of its data and data abstraction have become increasingly complex. We have yet to see database registries that use natural language processing as their entire ascertainment of automatic data collection. But the future is near, as we are seeing an emergence of Cerner Real World Data collection and use.<sup>79</sup> These data require extensive cleaning and modifying before use with research or quality, but once these processes are in place, we will see an explosion of use that allows for live data updates and extraction.`,
              ar: `السجل الصحي الإلكتروني بيئةٌ متنامية ومتغيّرة باستمرار. وقد أصبح استخدام بياناته واستخلاصها أكثر تعقيداً بشكلٍ متزايد. ولم نشهد بعد سجلّات قواعد بياناتٍ تستخدم معالجة اللغة الطبيعية كأداتها الكاملة للتحقّق في الجمع الآلي للبيانات. لكن المستقبل قريب، إذ نشهد ظهور جمع واستخدام بيانات العالم الحقيقي من Cerner (Cerner Real World Data).<sup>79</sup> وتتطلّب هذه البيانات تنظيفاً وتعديلاً مكثّفَين قبل استخدامها في البحث أو الجودة، لكن بمجرّد وجود هذه العمليات، سنشهد انفجاراً في الاستخدام يتيح تحديثات البيانات واستخراجها بشكلٍ حيّ (مباشر).`
            }
          },
          {
            type: 'paragraph', hy: '★ الحاجة إلى منهج تعليمي لتحسين الجودة — عالي العائد',
            html: {
              en: `A demand for improved and more expansive quality and safety training and education has been seen across medical schools and residencies. As more QI initiatives are implemented and these processes become standard of care within our workplace, surgical training must include QI education.<sup>80</sup> Domains including "background and methodology of improvement science and nontechnical skills such as teamwork and professionalism" were advocated as necessary components of a surgical quality curriculum.<sup>81</sup>`,
              ar: `شُوهِد طلبٌ على تدريبٍ وتعليمٍ مُحسَّن وأكثر اتّساعاً في الجودة والسلامة عبر كليات الطب وبرامج الإقامة. ومع تطبيق المزيد من مبادرات تحسين الجودة وتحوّل هذه العمليات إلى معيار رعايةٍ ضمن مكان عملنا، يجب أن يتضمّن التدريب الجراحي تعليم تحسين الجودة.<sup>80</sup> وقد جرت الدعوة إلى مجالاتٍ تشمل «خلفية ومنهجية علم التحسين والمهارات غير التقنية كالعمل الجماعي والمهنية» باعتبارها مكوّناتٍ ضرورية لمنهجٍ في الجودة الجراحية.<sup>81</sup>`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Another aspect of quality that needs continued work and evaluation is intrahospital performance by patient subgroups.<sup>82</sup> ACS NSQIP provides reports on subspeciality, disease, or procedures, but variations exist within subgroups of patients. Berian et al. showed significant differences between elderly/nonelderly, renal insufficiency/normal renal function, cancer/noncancer, and emergency/nonemergency patient cohorts. This provides a huge potential framework for future quality endeavors within individual hospital systems and potentially nationwide.`,
              ar: `جانبٌ آخر من الجودة يحتاج إلى عملٍ وتقييمٍ مستمرَّين هو الأداء داخل المستشفى بحسب المجموعات الفرعية للمرضى.<sup>82</sup> يوفّر ACS NSQIP تقاريرَ عن الاختصاص الفرعي، أو المرض، أو الإجراءات، لكن توجد تبايناتٌ ضمن المجموعات الفرعية للمرضى. وقد أظهر Berian وزملاؤه فروقاً ملموسة بين زمر المرضى المسنّين/غير المسنّين، والقصور الكلوي/الوظيفة الكلوية الطبيعية، والسرطان/غير السرطان، والطارئ/غير الطارئ. وهذا يوفّر إطاراً محتملاً هائلاً للمساعي المستقبلية في الجودة ضمن أنظمة المستشفيات الفردية، وربما على المستوى الوطني.`
            }
          },
          {
            type: 'paragraph', hy: '★ تحدي التطبيق على المستوى الوطني — عالي العائد',
            html: {
              en: `One of the largest challenges that remain is the implementation of QI initiatives.<sup>19</sup> Although individual collaboratives have been successful, how to translate and implement these processes nationally remains difficult. One place to consider starting has been proposed to include QI training in surgical residency curriculum.<sup>83</sup> The American Pediatric Surgical Association (APSA) has implemented a Quality and Safety Toolkit to share and disseminate their QI resources and initiatives nationally. Much more work and research are needed to allow for dissemination and implementation of QI initiatives nationally. In addition, expanding the development and support for quality collaboratives can lead to successful implementation.<sup>84</sup> Insurance companies have funded these levers for QI in the past; however, this has not proven to be a sustainable and generalizable approach. State and federal funding may be required to further these efforts.<sup>19</sup>`,
              ar: `أحد أكبر التحديات المتبقّية هو تطبيق مبادرات تحسين الجودة.<sup>19</sup> فمع أن التعاونيات الفردية كانت ناجحة، تبقى كيفية ترجمة هذه العمليات وتطبيقها على المستوى الوطني أمراً صعباً. وقد اقتُرِح كمكانٍ للنظر في البدء منه إدراجُ تدريب تحسين الجودة في منهج الإقامة الجراحية.<sup>83</sup> وقد طبّقت الجمعية الأمريكية لجراحة الأطفال (APSA) حقيبة أدواتٍ للجودة والسلامة لمشاركة مواردها ومبادراتها في تحسين الجودة ونشرها على المستوى الوطني. ويلزم المزيد الكثير من العمل والبحث لإتاحة نشر وتطبيق مبادرات تحسين الجودة على المستوى الوطني. وإضافةً إلى ذلك، يمكن لتوسيع تطوير ودعم تعاونيات الجودة أن يؤدّي إلى تطبيقٍ ناجح.<sup>84</sup> وقد موّلت شركات التأمين روافع تحسين الجودة هذه في الماضي؛ إلا أن هذا لم يثبت أنه نهجٌ مستدام وقابل للتعميم. وقد يلزم تمويلٌ من الولايات والتمويل الفدرالي لدفع هذه الجهود.<sup>19</sup>`
            }
          },
          {
            type: 'paragraph', hy: '★ مزالق: «التدريس للاختبار» وانتقاء الحالات — عالي العائد',
            html: {
              en: `Lastly, quality initiatives need to avoid "teaching to the test" (where providers focus only on measures of quality they will be judged on and ignore other important aspects of care), unintended consequences of provider profiling (such as providers "cherry-picking" patients and cases), and issues related to measurement and QI prioritization and redundancy as the burden of measurement grows.<sup>4</sup>`,
              ar: `أخيراً، تحتاج مبادرات الجودة إلى تجنّب «التدريس للاختبار» (حيث يركّز مقدّمو الرعاية فقط على مقاييس الجودة التي سيُحاكَمون عليها ويتجاهلون جوانبَ مهمّة أخرى من الرعاية)، والعواقب غير المقصودة لتصنيف مقدّمي الرعاية (مثل «انتقاء» مقدّمي الرعاية للمرضى والحالات)، والقضايا المتعلّقة بالقياس وترتيب أولويات تحسين الجودة والتكرار (الازدواجية) مع تنامي عبء القياس.<sup>4</sup>`
            }
          },
          {
            type: 'subheading', text: { en: 'Conclusion', ar: 'الخلاصة' }
          },
          {
            type: 'paragraph', hy: '★ الخلاصة — عالي العائد',
            html: {
              en: `Quality measurement must remain reliable and accurate to improve surgical care and reduce costs in the United States. Surgical quality assessment has progressed and has become essential to every surgeon's career. Therefore, it is important that measurement and implementation approaches continue to expand and evolve to adapt to the demands of surgical care.`,
              ar: `يجب أن يبقى قياس الجودة موثوقاً ودقيقاً لتحسين الرعاية الجراحية وخفض التكاليف في الولايات المتحدة. وقد تقدّم تقييم الجودة الجراحية وأصبح أساسياً لمسيرة كل جرّاح. ولذلك، من المهمّ أن تستمر مناهج القياس والتطبيق في التوسّع والتطوّر للتكيّف مع متطلّبات الرعاية الجراحية.`
            }
          }
        ]
      }
    ],

    quizMeta: {
      title: 'بنك الأسئلة — برامج تحسين الجودة الجراحية',
      intro: 'أسئلة مستخرجة من فقرات الفصل المهمة (إطار Donabedian، مصادر البيانات، تعديل الخطورة، الموثوقية، البرامج والتعاونيات، طرائق التحسين). بدّل اللغة من الأعلى.'
    },

    quiz: [
      {
        type: 'اختيار من متعدد', category: 'الخلفية',
        q: B('How many key domains of quality patient care did the Institute of Medicine (IOM) highlight?',
             'كم عدد مجالات رعاية المرضى الجيدة الرئيسية التي أبرزها معهد الطب (IOM)؟'),
        options: [
          B('Three', 'ثلاثة'),
          B('Four', 'أربعة'),
          B('Six', 'ستة'),
          B('Ten', 'عشرة')
        ],
        correct: 2,
        exp: B('The IOM highlighted six domains: safe, timely, effective, efficient, equitable, and patient-centered care, in its report To Err Is Human.',
               'أبرز معهد الطب ستة مجالات: الرعاية الآمنة، وفي الوقت المناسب، والفعّالة، والكفؤة، والمنصفة، والمتمحورة حول المريض، في تقريره To Err Is Human.')
      },
      {
        type: 'اختيار من متعدد', category: 'إطار Donabedian',
        q: B("Which of the following is the classic Donabedian conceptual framework for capturing surgical quality?",
             'أيٌّ مما يلي هو إطار Donabedian المفاهيمي الكلاسيكي لالتقاط الجودة الجراحية؟'),
        options: [
          B('Input, throughput, output', 'مدخل، معالجة، مخرج'),
          B('Structure, process, outcome', 'البنية، العملية، المُخرَج'),
          B('Plan, do, study, act', 'خطّط، نفّذ، ادرس، تصرّف'),
          B('Define, measure, analyze, improve, control', 'تعريف، قياس، تحليل، تحسين، ضبط')
        ],
        correct: 1,
        exp: B("Donabedian's framework comprises structure (setting of care), process (steps of care delivery), and outcome (end points such as morbidity/mortality).",
               'يتألّف إطار Donabedian من البنية (إطار الرعاية)، والعملية (خطوات تقديم الرعاية)، والمُخرَج (نقاط النهاية كالمراضة/الوفيات).')
      },
      {
        type: 'اختيار من متعدد', category: 'مقاييس الجودة',
        q: B('Perioperative antibiotic use (SCIP) and venous thromboembolism prophylaxis are best classified as which type of quality measure?',
             'استخدام الصادات حول الجراحة (SCIP) والوقاية من الانصمام الخثاري الوريدي يُصنَّفان على أفضل وجه كأي نوعٍ من مقاييس الجودة؟'),
        options: [
          B('Structure measures', 'مقاييس البنية'),
          B('Process measures', 'مقاييس العملية'),
          B('Outcome measures', 'مقاييس المُخرَج'),
          B('Patient-reported outcomes', 'مُخرَجات مُبلَّغة من المريض')
        ],
        correct: 1,
        exp: B('These are process measures — the actual clinical care provided. They are not limited by event rates or complex risk adjustment, but defining the right numerator/denominator and a clear link to outcomes is challenging.',
               'هذه مقاييس عملية — أي الرعاية السريرية الفعلية المقدَّمة. وهي ليست محدودة بمعدّلات الأحداث أو تعديل الخطورة المعقّد، لكن تعريف البسط/المقام الصحيح والارتباط الواضح بالمُخرَجات أمرٌ صعب.')
      },
      {
        type: 'صح/خطأ', category: 'مقاييس المُخرَج',
        q: B('Mortality is an ideal surgical quality measure because it is a common, easily preventable, and highly actionable event.',
             'الوفيات مقياسٌ مثالي للجودة الجراحية لأنها حدثٌ شائع ويمكن الوقاية منه بسهولة وقابل للتنفيذ بدرجةٍ عالية.'),
        options: [B('True', 'صح'), B('False', 'خطأ')],
        correct: 1,
        exp: B('False. Although mortality has a standardized definition and low collection cost, it is a RARE event, often not the result of an easily identified preventable event, and not actionable or generalizable.',
               'خطأ. مع أن للوفيات تعريفاً معيارياً وتكلفة جمعٍ منخفضة، إلا أنها حدثٌ نادر، وغالباً لا تكون نتيجة حدثٍ يمكن الوقاية منه ويسهل تحديده، وليست قابلة للتنفيذ أو للتعميم.')
      },
      {
        type: 'اختيار من متعدد', category: 'مصادر البيانات',
        q: B('Which statement best contrasts clinical data (e.g., ACS NSQIP) with administrative (billing) data?',
             'أيُّ عبارة تقارن على أفضل وجه بين البيانات السريرية (مثل ACS NSQIP) والبيانات الإدارية (الفوترة)؟'),
        options: [
          B('Clinical data are cheaper and cover larger populations', 'البيانات السريرية أرخص وتغطّي مجتمعاتٍ أكبر'),
          B('Administrative data are more reliable and accurate', 'البيانات الإدارية أكثر موثوقيةً ودقة'),
          B('Clinical data are more reliable/accurate but costly and usually sampled', 'البيانات السريرية أكثر موثوقيةً/دقة لكنها مكلفة وعادةً عيّنات'),
          B('Administrative data cannot capture healthcare costs', 'البيانات الإدارية لا تستطيع التقاط تكاليف الرعاية')
        ],
        correct: 2,
        exp: B('Clinical data (trained abstractors, standardized definitions) are more reliable/accurate but resource-intensive, costly, and usually limited to a sampled subset. Administrative data are cheap, longitudinal, capture costs, but both over- and under-report complications.',
               'البيانات السريرية (مُستخلِصون مدرَّبون، تعريفات معيارية) أكثر موثوقيةً/دقة لكنها كثيفة الموارد ومكلفة وعادةً محدودة بمجموعةٍ فرعية مُعيَّنة. والبيانات الإدارية رخيصة وطولية وتلتقط التكاليف، لكنها تُفرِط وتُنقِص الإبلاغ عن المضاعفات معاً.')
      },
      {
        type: 'اختيار من متعدد', category: 'تعديل الخطورة',
        q: B('Per the chapter, adjustment for which set of variables means MOST of surgical risk adjustment has been captured?',
             'بحسب الفصل، التعديل لأي مجموعة من المتغيّرات يعني أن معظم تعديل الخطورة الجراحية قد جرى التقاطه؟'),
        options: [
          B('Only hospital volume and surgeon volume', 'حجم المستشفى وحجم الجرّاح فقط'),
          B('Age, ASA class, functional status, extent of surgery, and indication for surgery', 'العمر، وفئة ASA، والحالة الوظيفية، ومدى الجراحة، واستطباب الجراحة'),
          B('Insurance status and zip code', 'حالة التأمين والرمز البريدي'),
          B('Only the primary procedure code', 'رمز الإجراء الأساسي فقط')
        ],
        correct: 1,
        exp: B('Adjustment for age, ASA class, functional status, extent of surgery, and indication for surgery captures most of the risk adjustment — hospital rankings are near identical, so the playing field is largely leveled with these variables.',
               'التعديل للعمر وفئة ASA والحالة الوظيفية ومدى الجراحة واستطباب الجراحة يلتقط معظم تعديل الخطورة — وترتيب المستشفيات يكاد يكون مطابقاً، فيتحقّق تكافؤ الفرص إلى حدٍّ كبير بهذه المتغيّرات.')
      },
      {
        type: 'اختيار من متعدد', category: 'الموثوقية',
        q: B('For the ACS colectomy composite quality measure, what minimum ("moderate") reliability did the ACS propose, balancing rigor with burden?',
             'بالنسبة لمقياس الجودة المُركَّب لاستئصال القولون في ACS، ما الحدّ الأدنى («المعتدل») للموثوقية الذي اقترحته ACS موازنةً بين الصرامة والعبء؟'),
        options: [
          B('0.2', '0.2'),
          B('0.4', '0.4'),
          B('0.7', '0.7'),
          B('0.95', '0.95')
        ],
        correct: 1,
        exp: B('The ACS proposed at least 0.4 ("moderate") reliability, requiring ~56 cases/hospital; a reliability of 0.7 would need 166 cases/hospital (only ~13% of US hospitals qualify).',
               'اقترحت ACS موثوقيةً لا تقلّ عن 0.4 («معتدلة»)، تتطلّب ~56 حالة/مستشفى؛ أما موثوقية 0.7 فتحتاج 166 حالة/مستشفى (يتأهّل ~13% فقط من المستشفيات الأمريكية).')
      },
      {
        type: 'صح/خطأ', category: 'البرامج',
        q: B('ACS NSQIP was originally developed within the United States Department of Veterans Affairs (VA) system, where postoperative mortality and morbidity fell by over 40% from 1991 to 2006.',
             'طُوِّر ACS NSQIP في الأصل ضمن نظام وزارة شؤون المحاربين القدامى الأمريكية (VA)، حيث انخفضت الوفيات والمراضة بعد الجراحة بأكثر من 40% من 1991 إلى 2006.'),
        options: [B('True', 'صح'), B('False', 'خطأ')],
        correct: 0,
        exp: B('True. After success in the VA, ACS expanded the program to non-VA hospitals; it became the first nationally validated, risk-adjusted, outcomes-based surgical quality program in the private sector. As of 2023, >700 hospitals use it.',
               'صح. بعد النجاح في VA، وسّعت ACS البرنامج إلى مستشفياتٍ غير تابعة لـ VA؛ وأصبح أول برنامج جودةٍ جراحية مُصادَقٍ عليه وطنياً، معدَّلٍ حسب الخطورة، قائمٍ على المُخرَجات في القطاع الخاص. واعتباراً من 2023، يستخدمه أكثر من 700 مستشفى.')
      },
      {
        type: 'اختيار من متعدد', category: 'التعاونيات',
        q: B('When ISQIC implemented a surgical site infection (SSI) reduction bundle, what decline in SSIs was observed?',
             'عندما طبّقت ISQIC حزمة خفض انتان موضع العمل الجراحي (SSI)، ما الانخفاض الذي لوحظ في الانتانات؟'),
        options: [
          B('5%', '5%'),
          B('30%', '30%'),
          B('60%', '60%'),
          B('90%', '90%')
        ],
        correct: 1,
        exp: B('ISQIC observed a 30% decline in SSIs after implementing an SSI reduction bundle (prophylactic antibiotics, bowel prep, smoking cessation, glycemic control, normothermia, contamination mitigation). Adherence varies by hospital.',
               'لاحظت ISQIC انخفاضاً بنسبة 30% في الانتانات بعد تطبيق حزمة خفض الانتان (الصادات الوقائية، تحضير الأمعاء، الإقلاع عن التدخين، ضبط سكر الدم، تطبيع الحرارة، تخفيف التلوّث). ويتفاوت الالتزام بين المستشفيات.')
      },
      {
        type: 'اختيار من متعدد', category: 'طرائق التحسين',
        q: B('What do the letters DMAIC stand for in the Lean/Six Sigma QI methodology?',
             'ماذا تمثّل أحرف DMAIC في منهجية تحسين الجودة لين/ستة سيغما؟'),
        options: [
          B('Define, Measure, Analyze, Improve, Control', 'تعريف، قياس، تحليل، تحسين، ضبط'),
          B('Design, Monitor, Adjust, Implement, Confirm', 'تصميم، مراقبة، تعديل، تنفيذ، تأكيد'),
          B('Develop, Modify, Assess, Initiate, Conclude', 'تطوير، تعديل، تقييم، بدء، اختتام'),
          B('Detect, Measure, Act, Improve, Close', 'كشف، قياس، تصرّف، تحسين، إغلاق')
        ],
        correct: 0,
        exp: B('DMAIC = Define, Measure, Analyze, Improve, Control. The unique Control phase ensures sustainable change and ongoing performance tracking. Interventions tied to process flow (hard stops, e-alerts) outperform memory-based ones.',
               'DMAIC = تعريف، قياس، تحليل، تحسين، ضبط. ومرحلة الضبط الفريدة تضمن تغييراً مستداماً وتتبّعاً مستمراً للأداء. والتدخلات المرتبطة بانسياب العملية (التوقّفات الإجبارية، التنبيهات الإلكترونية) تتفوّق على التدخلات المعتمدة على الذاكرة.')
      },
      {
        type: 'اختيار من متعدد', category: 'فرق تحسين الجودة',
        q: B('In a QI team, which role is responsible for establishing a sustainable measure to continue the QI process after the project ends?',
             'في فريق تحسين الجودة، أيُّ دورٍ مسؤول عن وضع تدبيرٍ مستدام لمواصلة عملية تحسين الجودة بعد انتهاء المشروع؟'),
        options: [
          B('Project champion', 'نصير المشروع'),
          B('Technical expert', 'الخبير التقني'),
          B('Project sponsor', 'راعي المشروع'),
          B('Process owner', 'مالك العملية')
        ],
        correct: 3,
        exp: B('The process owner ensures sustainability after project completion. Other roles: champion (day-to-day leader), technical expert (QI methodology), clinical leader (enacts changes), and sponsor (secures resources).',
               'مالك العملية يضمن الاستدامة بعد إتمام المشروع. والأدوار الأخرى: النصير (القائد اليومي)، والخبير التقني (منهجية تحسين الجودة)، والقائد السريري (ينفّذ التغييرات)، والراعي (يؤمّن الموارد).')
      },
      {
        type: 'صح/خطأ', category: 'المستقبل والمزالق',
        q: B('"Teaching to the test" — where providers focus only on the quality measures they are judged on while ignoring other important aspects of care — is a pitfall that quality initiatives should avoid.',
             '«التدريس للاختبار» — حيث يركّز مقدّمو الرعاية فقط على مقاييس الجودة التي يُحاكَمون عليها مع تجاهل جوانبَ مهمّة أخرى من الرعاية — مزلقٌ ينبغي لمبادرات الجودة تجنّبه.'),
        options: [B('True', 'صح'), B('False', 'خطأ')],
        correct: 0,
        exp: B('True. The chapter warns against "teaching to the test," unintended consequences of provider profiling (e.g., "cherry-picking" low-risk patients), and measurement redundancy/over-burden.',
               'صح. يحذّر الفصل من «التدريس للاختبار»، والعواقب غير المقصودة لتصنيف مقدّمي الرعاية (مثل «انتقاء» المرضى منخفضي الخطورة)، وتكرار/فرط عبء القياس.')
      }
    ]
  };
})();
