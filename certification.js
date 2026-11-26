/* ============================================================
   فصل 3 — اعتماد كفاءة الجرّاح (Certification of Surgeon Competence)
   المصدر: Sabiston Textbook of Surgery, 22nd ed., Chapter 3
   تفريغ حرفي + ترجمة عربية كاملة (بلا حذف) — الاستشهادات مُبقاة كـ <sup>
   ============================================================ */
(function () {
  function B(en, ar) {
    return '<span class="i18n-en">' + en + '</span><span class="i18n-ar">' + ar + '</span>';
  }

  window.LECTURE_DATA = {
    meta: {
      pageTitle: 'اعتماد كفاءة الجرّاح — البورد الجراحي',
      title: 'اعتماد كفاءة الجرّاح',
      brand: 'M Y · E X A M S',
      subtitle: 'Certification of Surgeon Competence · Sabiston فصل 3',
      metaItems: [
        { icon: '📖', text: 'فصل 3' },
        { icon: '📜', text: 'التعليم والكفاءة' },
        { icon: '🌐', text: 'إنكليزي ↔ عربي' },
        { icon: '📊', text: 'جدول + شكلان' }
      ],
      footer: {
        brand: 'M Y · E X A M S',
        line1: 'منصة تحضير البورد الجراحي',
        line2: 'المصدر: Sabiston Textbook of Surgery, 22nd ed., Ch. 3 — مادة مُعاد صياغتها ثنائية اللغة للأغراض التعليمية'
      }
    },

    tabs: [
      { id: 'history', icon: '📜', label: { en: 'ABS & History', ar: 'ABS والتاريخ' } },
      { id: 'residency', icon: '🎓', label: { en: 'Competency in Residency', ar: 'الكفاءة في الإقامة' } },
      { id: 'certification', icon: '📝', label: { en: 'Certification Process', ar: 'عملية الاعتماد' } },
      { id: 'outcomes', icon: '📈', label: { en: 'Certification & Outcomes', ar: 'الاعتماد والمخرَجات' } },
      { id: 'continuous', icon: '🔄', label: { en: 'Continuous Certification', ar: 'الاعتماد المستمر' } },
      { id: 'improvement', icon: '🎥', label: { en: 'Improving Assessment', ar: 'تحسين التقييم' } },
      { id: 'credentialing', icon: '🏥', label: { en: 'Credentialing & Privileging', ar: 'منح الأهلية والامتيازات' } },
      { id: 'epas', icon: '✅', label: { en: 'EPAs', ar: 'الأنشطة الموثوقة (EPAs)' } },
      { id: 'summary', icon: '🧾', label: { en: 'Summary', ar: 'الخلاصة' } },
      { id: 'quiz', icon: '📝', label: { en: 'Question Bank', ar: 'بنك الأسئلة' } }
    ],

    keypoints: {
      center: { en: 'Certification of Surgeon Competence', ar: 'اعتماد كفاءة الجرّاح' },
      branches: [
        {
          icon: '📜', title: { en: 'ABS History', ar: 'تاريخ ABS' },
          items: [
            { en: 'ABS founded 1937 (roots: Halsted/German model)', ar: 'تأسّس ABS عام 1937 (جذوره: نموذج هالستد/الألماني)' },
            { en: 'Lifelong → time-limited (1976, 10-yr) → MOC (2005) → continuous certification (2018)', ar: 'مدى الحياة ← محدّد المدة (1976، 10 سنوات) ← MOC (2005) ← اعتماد مستمر (2018)' }
          ]
        },
        {
          icon: '🎓', title: { en: 'Residency Requirements', ar: 'متطلّبات الإقامة' },
          items: [
            { en: '60 months training + 850 major operative cases', ar: '60 شهر تدريب + 850 حالة جراحية كبرى' },
            { en: 'FES (35 EGD + 50 colonoscopy), FLS, ACLS, ATLS; ACGME accredits programs, ABS certifies individuals', ar: 'FES (35 تنظير علوي + 50 تنظير قولون)، FLS، ACLS، ATLS؛ ACGME يعتمد البرامج، ABS يعتمد الأفراد' }
          ]
        },
        {
          icon: '📝', title: { en: 'Two Exams', ar: 'امتحانان' },
          items: [
            { en: 'QE: written ~300 MCQ (knowledge) → CE: oral (13 areas, 12 tested)', ar: 'QE: كتابي ~300 سؤال (المعرفة) ← CE: شفهي (13 مجالاً، يُختبَر 12)' },
            { en: 'Criterion-referenced cut scores (not normative)', ar: 'درجات قطعٍ مرجعية المعيار (لا معيارية المقارنة)' }
          ]
        },
        {
          icon: '📈', title: { en: 'Certification ↔ Outcomes', ar: 'الاعتماد ↔ المخرَجات' },
          items: [
            { en: 'Board certification → fewer disciplinary actions & malpractice claims', ar: 'الاعتماد ← إجراءات تأديبية ودعاوى سوء ممارسة أقل' },
            { en: 'Lower morbidity/mortality (e.g., colon resection)', ar: 'مراضة/وفيات أقل (مثل استئصال القولون)' }
          ]
        },
        {
          icon: '✅', title: { en: 'EPAs', ar: 'الأنشطة الموثوقة' },
          items: [
            { en: '18 EPAs (14 anatomic + 4 general); class of 2023, required for exams by 2028', ar: '18 نشاطاً (14 تشريحياً + 4 عامة)؛ دفعة 2023، مطلوبة لامتحانات 2028' },
            { en: 'Privileging: FPPE, case volume (Birkmeyer)', ar: 'الامتيازات: FPPE، حجم الحالات (Birkmeyer)' }
          ]
        }
      ]
    },

    sections: [
      /* ===================== MISSION + HISTORY ===================== */
      {
        id: 'history',
        title: { en: 'ABS Mission and History', ar: 'مهمة ABS وتاريخها' },
        intro: { en: 'The American Board of Surgery: mission, origins, and the evolution of certification.', ar: 'المجلس الأمريكي للجراحة: المهمة والنشأة وتطوّر الاعتماد.' },
        blocks: [
          {
            type: 'info-box', variant: 'success',
            html: {
              en: `<strong>ABS Mission Statement.</strong> The American Board of Surgery (ABS) serves patients, society, and the specialty of surgery by providing leadership in surgical education and practice. The ABS ensures excellence through: building a diverse, equitable, and inclusive culture; rigorous evaluation and assessment; and promoting the highest standards for professionalism, lifelong learning, and continuous certification of surgeons in practice.`,
              ar: `<strong>بيان مهمة ABS.</strong> يخدم المجلس الأمريكي للجراحة (ABS) المرضى والمجتمع واختصاص الجراحة عبر تقديم القيادة في التعليم والممارسة الجراحية. ويضمن ABS التميّز عبر: بناء ثقافةٍ متنوّعة ومنصِفة وشاملة؛ والتقييم والتقدير الصارمَين؛ وتعزيز أعلى المعايير للمهنية والتعلّم مدى الحياة والاعتماد المستمر للجرّاحين الممارسين.`
            }
          },
          {
            type: 'paragraph', hy: '★ تاريخ ABS وتطوّر الاعتماد — عالي العائد',
            html: {
              en: `Surgical residency training in the United States is largely based on the German training model of the late 1800s, which was first implemented at Johns Hopkins by William Stewart Halstead. The program at that time was considered to be based on competency as the residents served variable amounts of time in training until they were deemed competent.<sup>1</sup> The downside of this approach is that in 33 years with Halstead as chair at Johns Hopkins, only 17 residents graduated from the program. George Heuer, one of Halstead's graduates, arrived at the University of Cincinnati in 1922 and started a training program with similar training principles but more opportunity for advancement and graduation, leading the transition from the "pyramidal" program in which he was trained to a more "rectangular" program in which every resident who entered could graduate. He subsequently moved to Cornell University and established a similar training program.<sup>2</sup> However, in that era, these programs represented an elite minority of the surgical residency programs such that the graduates of surgical residencies had a wide variety of skills and clinical abilities. Ultimately, this led to the founding of the ABS in 1937.`,
              ar: `يستند تدريب الإقامة الجراحية في الولايات المتحدة إلى حدٍّ كبير إلى النموذج التدريبي الألماني من أواخر القرن التاسع عشر، الذي طُبِّق أول مرة في جونز هوبكنز على يد ويليام ستيوارت هالستد. واعتُبر البرنامج آنذاك قائماً على الكفاءة إذ كان المقيمون يقضون مددَ تدريبٍ متفاوتة حتى يُعَدّوا أكفاء.<sup>1</sup> وعيب هذه المقاربة أنه في 33 عاماً ترأّس فيها هالستد قسم جونز هوبكنز، لم يتخرّج من البرنامج سوى 17 مقيماً. وقد وصل جورج هوير (George Heuer)، أحد خرّيجي هالستد، إلى جامعة سينسيناتي عام 1922 وأنشأ برنامج تدريبٍ بمبادئ مماثلة لكن بفرصٍ أكبر للتقدّم والتخرّج، قائداً الانتقال من البرنامج «الهرمي» الذي تدرّب فيه إلى برنامجٍ أقرب إلى «المستطيل» يستطيع فيه كل مقيمٍ دخله أن يتخرّج. ثم انتقل إلى جامعة كورنيل وأسّس برنامج تدريبٍ مماثلاً.<sup>2</sup> غير أن هذه البرامج مثّلت في ذلك العصر أقليةً نخبوية من برامج الإقامة الجراحية، بحيث كان لخرّيجي الإقامات الجراحية تنوّعٌ واسع في المهارات والقدرات السريرية. وأفضى ذلك في النهاية إلى تأسيس ABS عام 1937.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `At its inception, the ABS based its lifelong board certification on membership in founding surgical societies or rank of at least associate professor at an approved United States or Canadian Medical School. Physicians who had limited their practice to surgery for at least 15 years were also eligible to petition for certification without examination. Early on, diplomates were observed directly in clinical practice as part of the certification process, but this practice was quickly discarded as impractical.<sup>3</sup> The first written examination (Part I) was delivered in 1937, and the first oral examination (Part II) was delivered in May 1938. Once certified, the ABS has had different requirements for how its diplomates maintain their certification over time. For nearly 40 years after the founding of the ABS, each diplomate was considered to be permanently certified unless one had an issue with their professional standing (e.g., a licensure issue), in which case the certification could be suspended. In the 1970s, the organization realized that the knowledge required to practice surgery throughout a surgeon's career could dramatically change and that surgeons should demonstrate that they were staying current in their knowledge over time. In 1976 the ABS issued its first time-limited certificate. All certificates issued from 1976 until 2017 were limited to 10 years. To maintain certification, surgeons were required to pass a secure examination at least every 10 years. This was known as recertification (no other requirements were in place for maintaining certification other than maintaining professional standing).`,
              ar: `عند نشأته، أسّس ABS اعتماده البوردي مدى الحياة على العضوية في الجمعيات الجراحية المؤسِّسة أو رتبةٍ لا تقلّ عن أستاذٍ مشارك في كلية طبٍّ معتمَدة أمريكية أو كندية. كما كان الأطباء الذين قصروا ممارستهم على الجراحة لمدة 15 عاماً على الأقل مؤهَّلين لالتماس الاعتماد دون امتحان. وفي البداية، كان الحاصلون على الشهادة (diplomates) يُراقَبون مباشرةً في الممارسة السريرية كجزءٍ من عملية الاعتماد، لكن هذه الممارسة نُبِذت سريعاً لعدم عمليّتها.<sup>3</sup> وقُدِّم أول امتحانٍ كتابي (الجزء الأول) عام 1937، وأول امتحانٍ شفهي (الجزء الثاني) في أيار/مايو 1938. وبعد الاعتماد، كان لدى ABS متطلّباتٌ مختلفة لكيفية حفاظ الحاصلين على شهادته على اعتمادهم عبر الزمن. فلنحو 40 عاماً بعد تأسيس ABS، كان كل حاصلٍ على الشهادة يُعتبَر معتمَداً دائماً ما لم تكن لديه مشكلةٌ في مكانته المهنية (مثل مشكلة ترخيص)، وعندها يمكن تعليق الاعتماد. وفي السبعينيات، أدركت المنظمة أن المعرفة اللازمة لممارسة الجراحة طوال مسيرة الجرّاح قد تتغيّر تغيّراً جذرياً وأن على الجرّاحين إثبات مواكبتهم لمعرفتهم عبر الزمن. وفي عام 1976 أصدر ABS أول شهادةٍ محدّدة المدة. وكانت جميع الشهادات الصادرة من 1976 حتى 2017 محدّدةً بعشر سنوات. وللحفاظ على الاعتماد، كان على الجرّاحين اجتياز امتحانٍ مؤمَّن كل عشر سنوات على الأقل. وعُرف هذا بإعادة الاعتماد (recertification) (دون أي متطلّباتٍ أخرى للحفاظ على الاعتماد سوى الحفاظ على المكانة المهنية).`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `In 2000, the ABS expanded its requirements for maintaining certification to include continuing medical education (CME). Surgeons had to complete 100 credits of CME to be eligible to take the recertification examination. In 2005, the ABS further expanded the requirements to maintain certification by introducing its Maintenance of Certification (MOC) program. This was part of a broader initiative that all medical boards adhered to in recognition that board certification should be a more continuous process and that it should be broader than just a knowledge assessment. The requirements of the MOC program retained the 10-year recertification examination while also including other requirements intended to reflect the broader nature of providing safe patient care. The program included four components: (1) Part I: Professionalism and Professional Standing; (2) Part II: Lifelong Learning and Self-Assessment; (3) Part III: Assessment of Knowledge, Judgment, and Skills; and (4) Part IV: Improvement in Medical Practice.<sup>4</sup> In 2018, the ABS made significant changes to its requirements for maintaining certification. This resulted in changing the program from what was known as MOC to continuous certification.<sup>5</sup> The continuous certification program requires a formative assessment for learning current literature every 2 years.`,
              ar: `في عام 2000، وسّع ABS متطلّبات الحفاظ على الاعتماد لتشمل التعليم الطبي المستمر (CME). فكان على الجرّاحين إكمال 100 وحدة CME ليكونوا مؤهَّلين لخوض امتحان إعادة الاعتماد. وفي عام 2005، وسّع ABS المتطلّبات أكثر بإدخال برنامج الحفاظ على الاعتماد (MOC). وكان ذلك جزءاً من مبادرةٍ أوسع التزمت بها جميع المجالس الطبية إقراراً بأن الاعتماد البوردي ينبغي أن يكون عمليةً أكثر استمرارية وأوسع من مجرّد تقييمٍ للمعرفة. واحتفظت متطلّبات برنامج MOC بامتحان إعادة الاعتماد كل عشر سنوات مع تضمين متطلّباتٍ أخرى تعكس الطبيعة الأوسع لتقديم رعايةٍ آمنة للمريض. وشمل البرنامج أربعة مكوّنات: (1) الجزء الأول: المهنية والمكانة المهنية؛ (2) الجزء الثاني: التعلّم مدى الحياة والتقييم الذاتي؛ (3) الجزء الثالث: تقييم المعرفة والحكم والمهارات؛ (4) الجزء الرابع: التحسين في الممارسة الطبية.<sup>4</sup> وفي عام 2018، أجرى ABS تغييراتٍ مهمة على متطلّبات الحفاظ على الاعتماد، مما أفضى إلى تغيير البرنامج مما كان يُعرَف بـ MOC إلى الاعتماد المستمر.<sup>5</sup> ويتطلّب برنامج الاعتماد المستمر تقييماً تكوينياً لتعلّم الأدبيات الحالية كل سنتين.`
            }
          }
        ]
      },
      /* ===================== COMPETENCY IN RESIDENCY ===================== */
      {
        id: 'residency',
        title: { en: 'Competency in Surgical Residency', ar: 'الكفاءة في الإقامة الجراحية' },
        intro: { en: 'Training prerequisites, content areas, and in-training competency assessment.', ar: 'متطلّبات التدريب، ومجالات المحتوى، وتقييم الكفاءة أثناء التدريب.' },
        blocks: [
          {
            type: 'paragraph', hy: '★ متطلّبات الإقامة (60 شهراً، 850 حالة) — عالي العائد',
            html: {
              en: `As a standard-setting organization for the field of general surgery, the ABS defines the scope of general surgery and sets the standards for prerequisites of what a surgical resident needs to have completed to be eligible to obtain initial certification. Currently, these requirements include 60 months of training and 850 major operative cases across the breadth of general surgery. These requirements are enforced not only by the ABS but also by the Surgery Review Committee of the Accreditation Council for Graduate Medical Education (ACGME) as they evaluate residency programs at regular intervals.<sup>6</sup> It is important to recognize that the ACGME accredits residency programs, whereas the ABS certifies individuals. However, it is recognized that for individual tasks or procedures, neither time in training nor procedural volume ensures competence.<sup>7</sup>`,
              ar: `بوصفه منظمةً واضعة للمعايير في مجال الجراحة العامة، يحدّد ABS نطاق الجراحة العامة ويضع معايير المتطلّبات المسبقة لما يلزم مقيم الجراحة إكماله ليكون مؤهَّلاً للحصول على الاعتماد الأولي. وحالياً، تشمل هذه المتطلّبات 60 شهراً من التدريب و850 حالة جراحية كبرى عبر اتّساع الجراحة العامة. وتُفرَض هذه المتطلّبات لا من ABS فحسب بل أيضاً من لجنة مراجعة الجراحة التابعة لمجلس اعتماد التعليم الطبي العالي (ACGME) إذ يقيّمون برامج الإقامة على فتراتٍ منتظمة.<sup>6</sup> ومن المهم إدراك أن ACGME يعتمد برامج الإقامة، بينما يعتمد ABS الأفراد. غير أنه من المُسلَّم به أنه — بالنسبة لمهامَّ أو إجراءاتٍ فردية — لا زمن التدريب ولا حجم الإجراءات يضمن الكفاءة.<sup>7</sup>`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `The content areas of general surgery include (Essentials of General Surgery Residency Training<sup>8</sup>) the following:`,
              ar: `تشمل مجالات محتوى الجراحة العامة (أساسيات تدريب إقامة الجراحة العامة<sup>8</sup>) ما يلي:`
            }
          },
          {
            type: 'list', style: 'fancy',
            items: [
              { en: 'Alimentary tract (including bariatric surgery)', ar: 'السبيل الهضمي (بما فيه جراحة البدانة)' },
              { en: 'Abdomen and its contents', ar: 'البطن ومحتوياته' },
              { en: 'Breast, skin, and soft tissue', ar: 'الثدي والجلد والنسج الرخوة' },
              { en: 'Endocrine system', ar: 'الجهاز الصمّاوي' },
              { en: 'Solid organ transplantation', ar: 'زرع الأعضاء الصلبة' },
              { en: 'Pediatric surgery', ar: 'جراحة الأطفال' },
              { en: 'Surgical critical care', ar: 'العناية الجراحية المشدّدة' },
              { en: 'Surgical oncology (including head and neck surgery)', ar: 'جراحة الأورام (بما فيها جراحة الرأس والعنق)' },
              { en: 'Trauma and emergency surgery', ar: 'الرضوح والجراحة الإسعافية' },
              { en: 'Vascular surgery', ar: 'الجراحة الوعائية' }
            ]
          },
          {
            type: 'paragraph',
            html: {
              en: `An example of a multifaceted approach that was taken in an attempt to ensure competence of all general surgery diplomates exists in the area of flexible endoscopy. Currently, each residency graduate must complete a Fundamentals of Endoscopic Surgery (FES) curriculum during training in addition to performing at least 35 upper endoscopic procedures and 50 colonoscopy procedures. To be eligible for the ABS certification process a candidate must pass an FES written examination and a practical examination. During the certification process, each candidate has the potential to be asked questions on the qualifying (written) examination and is asked a question about endoscopic technique on the certifying (oral) examination.<sup>9</sup>`,
              ar: `ثمّة مثالٌ على مقاربةٍ متعدّدة الأوجه اتُّخِذت سعياً لضمان كفاءة جميع حاصلي شهادة الجراحة العامة، وهو في مجال التنظير المرن. فحالياً، يجب على كل خرّيج إقامةٍ إكمال منهج أساسيات الجراحة بالتنظير الداخلي (FES) أثناء التدريب، إضافةً إلى إجراء 35 تنظيراً هضمياً علوياً و50 تنظير قولونٍ على الأقل. وللتأهّل لعملية اعتماد ABS، يجب على المرشّح اجتياز امتحان FES الكتابي وامتحانٍ عملي. وأثناء عملية الاعتماد، يُحتمَل أن يُسأل كل مرشّح أسئلةً في الامتحان المؤهِّل (الكتابي) ويُسأل سؤالاً عن التقنية التنظيرية في الامتحان المُعتمِد (الشفهي).<sup>9</sup>`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Additional areas of proof of competence in general surgical training include (General Surgery Training Requirements) the following: Advanced Cardiac Life Support (written and practical examination)<sup>10</sup>; Advanced Trauma Life Support (written and practical examination); Fundamentals of Laparoscopic Surgery (written and practical examination); six clinical performance assessments; and six operative performance assessments.`,
              ar: `تشمل مجالاتٌ إضافية لإثبات الكفاءة في التدريب الجراحي العام (متطلّبات تدريب الجراحة العامة) ما يلي: الإنعاش القلبي المتقدّم (امتحان كتابي وعملي)<sup>10</sup>؛ والدعم المتقدّم للحياة في الرضوح (امتحان كتابي وعملي)؛ وأساسيات الجراحة التنظيرية (امتحان كتابي وعملي)؛ وستة تقييمات أداءٍ سريري؛ وستة تقييمات أداءٍ عملياتي.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `During residency, each resident's progress in training must be evaluated by the program's Clinical Competency Committee a minimum of two times each academic year. This group of educators evaluates the resident functioning in the clinical learning environment relative to the ACGME Milestones, which are based on the ACGME competencies. This evaluation process is based on data from clinical rotation evaluations and other sources such as operative assessments, clinical performance assessments, examination scores, and other performance data that are available to the program. Through this process the program can identify a resident that is not progressing toward competence at the expected rate and work with them to remediate the specific area where the underperformance was identified. At the completion of training, a global assessment of competence in all aspects of clinical practice is attested by the surgical residency program director who certifies successful completion of an accredited residency program, including assessment of technical skill.<sup>6</sup>`,
              ar: `أثناء الإقامة، يجب أن تقيّم لجنة الكفاءة السريرية في البرنامج تقدّم كل مقيمٍ في التدريب مرّتين على الأقل في كل عامٍ أكاديمي. وتقيّم هذه المجموعة من المعلّمين أداء المقيم في بيئة التعلّم السريري نسبةً إلى معالم (Milestones) ACGME، المبنية على كفاءات ACGME. وتستند عملية التقييم هذه إلى بياناتٍ من تقييمات الدورات السريرية ومصادرَ أخرى كالتقييمات العملياتية، وتقييمات الأداء السريري، ودرجات الامتحانات، وبيانات الأداء الأخرى المتاحة للبرنامج. وعبر هذه العملية يستطيع البرنامج تحديد مقيمٍ لا يتقدّم نحو الكفاءة بالمعدّل المتوقَّع والعمل معه لمعالجة المجال المحدّد الذي حُدِّد فيه ضعف الأداء. وعند إتمام التدريب، يشهد مدير برنامج الإقامة الجراحية بتقييمٍ شامل للكفاءة في جميع جوانب الممارسة السريرية، مؤكِّداً الإتمام الناجح لبرنامج إقامةٍ معتمَد، بما في ذلك تقييم المهارة التقنية.<sup>6</sup>`
            }
          }
        ]
      },
      /* ===================== CERTIFICATION PROCESS ===================== */
      {
        id: 'certification',
        title: { en: 'Competency Assessment in the Certification Process', ar: 'تقييم الكفاءة في عملية الاعتماد' },
        intro: { en: 'The six core competencies, the written qualifying exam (QE), and the oral certifying exam (CE).', ar: 'الكفاءات الأساسية الست، والامتحان المؤهِّل الكتابي (QE)، والامتحان المُعتمِد الشفهي (CE).' },
        blocks: [
          {
            type: 'paragraph',
            html: {
              en: `The ABS is a member board of the American Board of Medical Specialties (ABMS). In its Standards for Initial Certification, the ABMS requires that "Each ABMS Member Board's Standards for Initial Certification will incorporate all six ABMS/ACGME Core Competencies: Practice-Based Learning & Improvement; Patient Care & Procedural Skills; Systems-Based Practice; Medical Knowledge; Interpersonal & Communication Skills; and Professionalism."<sup>11</sup> After meeting the prerequisites defined by the ABS, eligible surgeons must successfully pass two examinations to become certified in general surgery.`,
              ar: `ABS مجلسٌ عضو في المجلس الأمريكي للاختصاصات الطبية (ABMS). وفي معاييره للاعتماد الأولي، يشترط ABMS أن «تُدمِج معايير الاعتماد الأولي لكل مجلسٍ عضو في ABMS جميع الكفاءات الأساسية الست لـ ABMS/ACGME: التعلّم والتحسين المبني على الممارسة؛ ورعاية المريض والمهارات الإجرائية؛ والممارسة المبنية على الأنظمة؛ والمعرفة الطبية؛ والمهارات الشخصية والتواصلية؛ والمهنية».<sup>11</sup> وبعد استيفاء المتطلّبات التي يحدّدها ABS، يجب على الجرّاحين المؤهَّلين اجتياز امتحانين بنجاحٍ ليصبحوا معتمَدين في الجراحة العامة.`
            }
          },
          {
            type: 'paragraph', hy: '★ QE وCE — عالي العائد',
            html: {
              en: `The first examination is a written multiple-choice qualifying examination (QE). The QE is designed to assess a surgeon's knowledge level across the broad spectrum of general surgery. It is an approximately 300-item examination delivered in secure centers across the country.<sup>12</sup> The QE is mapped to content specifications (i.e., a test blueprint).<sup>13</sup> The blueprint is weighted by topic area and these weights are closely adhered to from year to year to ensure a highly standardized examination delivery for ABS candidates. All questions undergo multiple rounds of review from a panel of experts in the field. Additionally, items are evaluated based on their statistical performance and may be removed from final scoring if they do not adhere to certain criteria. Candidates who are successful on the QE are then eligible to take the oral certifying examination (CE).`,
              ar: `الامتحان الأول هو امتحانٌ مؤهِّل كتابي من نوع الاختيار من متعدّد (QE). وصُمّم QE لتقييم مستوى معرفة الجرّاح عبر الطيف الواسع للجراحة العامة. وهو امتحانٌ من نحو 300 سؤال يُقدَّم في مراكز مؤمَّنة عبر البلاد.<sup>12</sup> وQE مرتبطٌ بمواصفات المحتوى (أي مخطّط الاختبار/blueprint).<sup>13</sup> والمخطّط مُوزَّن بحسب مجال الموضوع، وتُلتزَم هذه الأوزان بدقّةٍ من سنةٍ لأخرى لضمان تقديمٍ عالي المعيارية للمرشّحين. وتخضع جميع الأسئلة لجولات مراجعةٍ متعددة من لجنة خبراء في المجال. كما تُقيَّم الأسئلة بناءً على أدائها الإحصائي وقد تُزال من التسجيل النهائي إن لم تستوفِ معاييرَ معيّنة. والمرشّحون الناجحون في QE يصبحون عندئذٍ مؤهَّلين لخوض الامتحان المُعتمِد الشفهي (CE).`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `The CE is designed to assess a surgeon's clinical skills in managing the diagnostic evaluation of surgical issues and providing appropriate therapy.<sup>12</sup> Surgeons must demonstrate the ability to manage a broad range of clinical issues. The current configuration for the general surgery CE has 13 total areas. Candidates are tested on 12 of these areas. Four areas are delivered on every examination, whereas the remaining cases are drawn from eight of nine remaining areas. The one of the nine remaining topics that does not appear on the examination alternates among the topics. Fig. 3.1 shows the examination configuration by area. The delivery of these cases is divided into three different virtual rooms with a pair of examiners in each room (for a total of six examiners). The pair of examiners in each room alternates in the delivery of the cases while both examiners score the examinee's answer on each of the four questions. The scores are totaled across all examiners and cases; candidates who are at or above the passing score are then certified.`,
              ar: `صُمّم CE لتقييم المهارات السريرية للجرّاح في إدارة التقييم التشخيصي للمشكلات الجراحية وتقديم العلاج المناسب.<sup>12</sup> ويجب على الجرّاحين إثبات القدرة على تدبير طيفٍ واسع من المشكلات السريرية. والتشكيل الحالي لـ CE في الجراحة العامة يتضمّن 13 مجالاً إجمالاً. ويُختبَر المرشّحون في 12 منها. وتُقدَّم أربعة مجالاتٍ في كل امتحان، بينما تُستمدّ بقية الحالات من ثمانيةٍ من تسعة مجالاتٍ متبقّية. والموضوع الوحيد من التسعة المتبقّية الذي لا يظهر في الامتحان يتناوب بين المواضيع. ويُظهِر الشكل 3.1 تشكيل الامتحان بحسب المجال. ويُقسَم تقديم هذه الحالات إلى ثلاث غرفٍ افتراضية مختلفة بزوجٍ من الممتحِنين في كل غرفة (بمجموع ستة ممتحِنين). ويتناوب زوج الممتحِنين في كل غرفة على تقديم الحالات بينما يسجّل كلاهما إجابة الممتحَن على كلٍّ من الأسئلة الأربعة. وتُجمَع الدرجات عبر جميع الممتحِنين والحالات؛ والمرشّحون عند درجة النجاح أو فوقها يُعتمَدون.`
            }
          },
          {
            type: 'info-box', variant: 'default',
            html: {
              en: `<strong>Fig. 3.1 — General Surgery Certifying Examination content areas (13).</strong> <em>Appear on all exams (4):</em> Appendix, Endoscopy, Critical Care/Burns, Trauma. <em>8 of 9 appear on each exam:</em> Breast, Colorectal, Endocrine, Gallbladder, Hepatopancreatobiliary, Hernia, Skin and Soft Tissue, Upper GI/Small Bowel, Vascular.`,
              ar: `<strong>الشكل 3.1 — مجالات محتوى الامتحان المُعتمِد للجراحة العامة (13).</strong> <em>تظهر في كل الامتحانات (4):</em> الزائدة، التنظير، العناية المشدّدة/الحروق، الرضوح. <em>يظهر 8 من 9 في كل امتحان:</em> الثدي، القولون والمستقيم، الغدد الصمّ، المرارة، الكبد والبنكرياس والصفراء، الفتق، الجلد والنسج الرخوة، الهضمي العلوي/الأمعاء الدقيقة، الأوعية.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `The passing standard on both the QE and the CE are criterion-referenced cut scores. This means that performance on the examinations is judged against an absolute criterion of what is expected of a safe practicing surgeon by experts in the field. Passing standards are not normative, meaning that the pass rate is not fixed to be equal each year. It is possible to have both very high and very low fail rates, depending on the ability of the candidate cohort who takes the examination in any given year. Performance on the QE has a relatively low correlation with the CE, indicating that success on one examination does not guarantee success on the other. Candidates who perform at or above the standard become diplomates of the ABS, are "board certified," and must subsequently meet ongoing requirements to maintain their certification over the course of their career.`,
              ar: `معيار النجاح في كلٍّ من QE وCE هو درجات قطعٍ مرجعية المعيار (criterion-referenced cut scores). ويعني هذا أن الأداء في الامتحانين يُحكَم عليه مقابل معيارٍ مطلق لما يُتوقَّع من جرّاحٍ ممارسٍ آمن بحسب خبراء المجال. ومعايير النجاح ليست معياريةً المقارنة (not normative)، أي أن معدّل النجاح ليس ثابتاً متساوياً كل عام. ومن الممكن وجود معدّلات رسوبٍ عالية جداً ومنخفضة جداً، بحسب قدرة مجموعة المرشّحين الذين يخوضون الامتحان في عامٍ بعينه. وللأداء في QE ارتباطٌ منخفضٌ نسبياً مع CE، مما يدلّ على أن النجاح في امتحانٍ لا يضمن النجاح في الآخر. والمرشّحون الذين يؤدّون عند المعيار أو فوقه يصبحون حاصلين على شهادة ABS، و«معتمَدين بورد»، ويجب أن يستوفوا لاحقاً متطلّباتٍ مستمرة للحفاظ على اعتمادهم طوال مسيرتهم.`
            }
          }
        ]
      },
      /* ===================== CERTIFICATION & OUTCOMES ===================== */
      {
        id: 'outcomes',
        title: { en: 'Board Certification and Practice Outcomes', ar: 'الاعتماد البوردي ومخرَجات الممارسة' },
        intro: { en: 'Why surgeons certify, and the link to disciplinary actions, malpractice, and patient outcomes.', ar: 'لماذا يعتمد الجرّاحون، والصلة بالإجراءات التأديبية وسوء الممارسة ومخرَجات المريض.' },
        blocks: [
          {
            type: 'paragraph',
            html: {
              en: `Given the time, rigor, and effort associated with board certification, it is important to understand why surgeons engage in this process. The board certification process is voluntary, in that surgeons may practice without obtaining ABS certification (i.e., they are not prohibited from practicing by the state). However, there are many reasons a surgeon is incentivized to obtain and maintain their certification. Most hospitals, for example, use board certification as a criterion for credentialing privileges. Additionally, insurance companies and patients use board certification as an indicator of quality of care.<sup>14</sup>`,
              ar: `نظراً للوقت والصرامة والجهد المقترن بالاعتماد البوردي، من المهم فهم لماذا ينخرط الجرّاحون في هذه العملية. فعملية الاعتماد البوردي طوعية، بمعنى أن الجرّاحين قد يمارسون دون الحصول على اعتماد ABS (أي لا تمنعهم الولاية من الممارسة). غير أن هناك أسباباً كثيرة تحفّز الجرّاح على الحصول على اعتماده والحفاظ عليه. فمعظم المستشفيات مثلاً تستخدم الاعتماد البوردي معياراً لمنح امتيازات الأهلية. كما تستخدم شركات التأمين والمرضى الاعتماد البوردي مؤشّراً على جودة الرعاية.<sup>14</sup>`
            }
          },
          {
            type: 'paragraph', hy: '★ الاعتماد ومخرَجات الممارسة — عالي العائد',
            html: {
              en: `As board certification requires such a large investment from surgeons and because the public relies on it as a quality indicator, it is important to recognize that previous research has demonstrated that board certification is associated with a variety of practice outcomes. For example, surgeons who obtained initial certification in general surgery had significantly fewer disciplinary actions than surgeons who did not obtain board certification. Additionally, failure to achieve each step in the certification process was associated with a subsequently higher rate of disciplinary actions.<sup>15</sup> Surgeons who failed to pass the QE had the highest rate of disciplinary actions. Surgeons who passed the QE but never passed the CE had a lower rate of disciplinary actions than those who never passed the QE, and so on. The surgeons with the lowest rate of disciplinary actions were those who passed the QE and CE on their first attempt. These findings provide not only support for board certification overall, but also for the individual examinations that define that process.`,
              ar: `ولأن الاعتماد البوردي يتطلّب استثماراً كبيراً من الجرّاحين ولأن العامّة تعتمد عليه مؤشّراً للجودة، من المهم إدراك أن أبحاثاً سابقة أظهرت ارتباط الاعتماد البوردي بطيفٍ من مخرَجات الممارسة. فمثلاً، الجرّاحون الذين حصلوا على الاعتماد الأولي في الجراحة العامة كانت لديهم إجراءاتٌ تأديبية أقل بدلالةٍ إحصائية من الجرّاحين الذين لم يحصلوا على الاعتماد البوردي. كما ارتبط الإخفاق في تحقيق كل خطوةٍ في عملية الاعتماد بمعدّلٍ أعلى لاحقٍ من الإجراءات التأديبية.<sup>15</sup> فالجرّاحون الذين أخفقوا في اجتياز QE كان لديهم أعلى معدّلٍ للإجراءات التأديبية. والجرّاحون الذين اجتازوا QE لكن لم يجتازوا CE قط كان لديهم معدّلٌ أقل من الذين لم يجتازوا QE قط، وهكذا. وكان الجرّاحون ذوو أدنى معدّلٍ للإجراءات التأديبية هم من اجتازوا QE وCE من المحاولة الأولى. ولا توفّر هذه النتائج دعماً للاعتماد البوردي إجمالاً فحسب، بل أيضاً للامتحانات الفردية التي تحدّد تلك العملية.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `While the likelihood of receiving a disciplinary action is an important outcome, it is a broad criterion that includes variables that are not related to patient care (e.g., fraud or drug abuse). Therefore, it is also important to examine whether board certification relates to outcomes that are more directly related to patient care. One such outcome is malpractice claims, which are made as a direct result of patient care. Other research has found a relationship both with examination performance and obtaining board certification and subsequent malpractice claim rates. Surgeons who passed the QE or the CE on their first attempt had significantly lower malpractice claim rates than those that repeated those examinations. Additionally, obtaining initial certification was also associated with lower malpractice claim rates than those who were never board certified.<sup>16</sup>`,
              ar: `ومع أن احتمال تلقّي إجراءٍ تأديبي مخرَجٌ مهم، فإنه معيارٌ واسع يتضمّن متغيّراتٍ غير متعلّقة برعاية المريض (مثل الاحتيال أو تعاطي المخدّرات). لذا من المهم أيضاً فحص ما إذا كان الاعتماد البوردي يتعلّق بمخرَجاتٍ أكثر اتّصالاً مباشرةً برعاية المريض. وأحد هذه المخرَجات دعاوى سوء الممارسة، التي تُرفَع كنتيجةٍ مباشرة لرعاية المريض. وقد وجدت أبحاثٌ أخرى علاقةً بين كلٍّ من الأداء في الامتحان والحصول على الاعتماد البوردي ومعدّلات دعاوى سوء الممارسة اللاحقة. فالجرّاحون الذين اجتازوا QE أو CE من المحاولة الأولى كانت لديهم معدّلات دعاوى سوء ممارسةٍ أقل بدلالةٍ إحصائية من الذين أعادوا تلك الامتحانات. كما ارتبط الحصول على الاعتماد الأولي بمعدّلات دعاوى سوء ممارسةٍ أقل من الذين لم يُعتمَدوا قط.<sup>16</sup>`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Finally, research has also investigated whether board certification is related to patient outcomes. Surgeons who are certified by the ABS have been shown to have lower patient morbidity and mortality in segmental colon resection procedures.<sup>17</sup> Other research has found that early-career general surgeons who obtained initial certification had reduced morbidity and mortality in partial colectomies than those who were not board certified.<sup>18</sup> These studies have demonstrated a direct link between board certification and quality of care.`,
              ar: `وأخيراً، بحثت الأبحاث أيضاً ما إذا كان الاعتماد البوردي متعلّقاً بمخرَجات المريض. وقد تبيّن أن الجرّاحين المعتمَدين من ABS لديهم مراضة ووفيات أقل لدى المرضى في عمليات استئصال القولون القطعي.<sup>17</sup> ووجدت أبحاثٌ أخرى أن جرّاحي الجراحة العامة في بداية مسيرتهم الذين حصلوا على الاعتماد الأولي كانت لديهم مراضة ووفيات أقل في استئصالات القولون الجزئية من غير المعتمَدين.<sup>18</sup> وقد أظهرت هذه الدراسات صلةً مباشرة بين الاعتماد البوردي وجودة الرعاية.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `In summary, there are many factors that either drive or are indicators of quality of care. These include but are not limited to factors like years of experience, operative volume, board certification, and participation in quality improvement.<sup>17,19</sup> However, very few of these factors are transparent to the public. When seeking out medical care, board certification is a transparent indicator that patients can use. Board certification is a rigorous and time-intensive investment that shows surgeons have demonstrated sufficient levels of knowledge and judgment. Each step in the process is distinct and is intended to measure different attributes to evaluate that a surgeon has met the standards set by the ABS. Once surgeons are initially certified, they must maintain a commitment to staying current in the profession by meeting ongoing requirements to remain certified throughout their career. The ABS certification and processes have been shown to be associated with important practice outcomes, which supports board certification as a tool that the public can use as one marker of competence.`,
              ar: `وخلاصةً، ثمّة عواملُ كثيرة إما تقود جودة الرعاية أو تكون مؤشّراتٍ لها. وتشمل — على سبيل المثال لا الحصر — عوامل كسنوات الخبرة، وحجم العمليات، والاعتماد البوردي، والمشاركة في تحسين الجودة.<sup>17,19</sup> غير أن قليلاً جداً من هذه العوامل شفّافٌ للعامّة. وعند التماس الرعاية الطبية، يكون الاعتماد البوردي مؤشّراً شفّافاً يمكن للمرضى استخدامه. والاعتماد البوردي استثمارٌ صارمٌ كثيف الوقت يُظهِر أن الجرّاحين برهنوا على مستوياتٍ كافية من المعرفة والحكم. وكل خطوةٍ في العملية متمايزة ويُقصَد بها قياس سماتٍ مختلفة لتقييم أن الجرّاح استوفى المعايير التي وضعها ABS. وبعد الاعتماد الأولي، يجب على الجرّاحين الحفاظ على التزامٍ بمواكبة المهنة باستيفاء متطلّباتٍ مستمرة للبقاء معتمَدين طوال مسيرتهم. وقد تبيّن ارتباط اعتماد ABS وعملياته بمخرَجات ممارسةٍ مهمة، مما يدعم الاعتماد البوردي أداةً يمكن للعامّة استخدامها كأحد علامات الكفاءة.`
            }
          }
        ]
      },
      /* ===================== CONTINUOUS CERTIFICATION ===================== */
      {
        id: 'continuous',
        title: { en: 'Competency Assessment in the Continuous Certification Process', ar: 'تقييم الكفاءة في عملية الاعتماد المستمر' },
        intro: { en: 'The 2018 redesign: a biennial, open-book, formative assessment.', ar: 'إعادة تصميم 2018: تقييمٌ تكويني مفتوح الكتاب كل سنتين.' },
        blocks: [
          {
            type: 'paragraph',
            html: {
              en: `In 2018, the ABS made significant changes to its requirements for maintaining certification. This resulted in changing the program from what was known as MOC to what is now known as continuous certification. The ABS took this action based on input from both its leadership and from the diplomates. A variety of reasons were included in the rationale to make the change. There was a broad concern from the ABS leadership that testing knowledge only once a decade was too infrequent in the current era in which surgical knowledge changes rapidly. Additionally, most surgeons tended to focus their practice within a more narrow domain than the broad spectrum of general surgery.<sup>20</sup> This meant that surgeons who were preparing for the recertification examination had to study many topics that they perceived to be irrelevant to their practice. Preparing for the examination was also seen as burdensome because many surgeons would take multiple days off from work to attend review courses that were viewed as costly.`,
              ar: `في عام 2018، أجرى ABS تغييراتٍ مهمة على متطلّبات الحفاظ على الاعتماد، مما أفضى إلى تغيير البرنامج مما كان يُعرَف بـ MOC إلى ما يُعرَف الآن بالاعتماد المستمر. واتخذ ABS هذا الإجراء بناءً على مدخلاتٍ من قيادته ومن حاملي الشهادة معاً. وأُدرِجت أسبابٌ متنوعة في مبرّرات التغيير. فقد كان هناك قلقٌ واسع من قيادة ABS من أن اختبار المعرفة مرّةً واحدة كل عقدٍ نادرٌ جداً في العصر الحالي الذي تتغيّر فيه المعرفة الجراحية بسرعة. كما أن معظم الجرّاحين يميلون إلى تركيز ممارستهم في مجالٍ أضيق من الطيف الواسع للجراحة العامة.<sup>20</sup> وهذا يعني أن الجرّاحين الذين يحضّرون لامتحان إعادة الاعتماد كان عليهم دراسة مواضيعَ كثيرة يرونها غير ذات صلة بممارستهم. كما كان التحضير للامتحان يُرى مُرهِقاً لأن كثيراً من الجرّاحين يأخذون أياماً عدّة إجازةً من العمل لحضور دوراتٍ مراجعةٍ تُعدّ مكلفة.`
            }
          },
          {
            type: 'paragraph', hy: '★ الاعتماد المستمر 2018 — عالي العائد',
            html: {
              en: `To address these concerns, the ABS completely redesigned the assessment component for maintaining certification. The ABS started with the principle that the assessment should be more formative in nature. This meant that the assessment should be an assessment for learning, rather than an assessment of learning. The assessments were therefore open book, with a full list of references for surgeons to review before taking the assessment. The content on the CE assessment was intentionally selected to cover recent advances in surgery. Surgeons were also granted two opportunities to answer questions (as long as they hit a minimum performance threshold on their first attempt), with the ability to look up information between their first and second attempt. To ensure that surgeons were keeping up with current advances in the field, they were now required to complete the assessment every other year, rather than once a decade. Moreover, the assessments in general surgery are modular so that assessments are more relevant to how surgeons practice.<sup>5</sup> Fig. 3.2 is an overview of the evolution of how surgeons have maintained certification over time.`,
              ar: `لمعالجة هذه المخاوف، أعاد ABS تصميم مكوّن التقييم للحفاظ على الاعتماد تماماً. وبدأ ABS من مبدأ أن التقييم ينبغي أن يكون تكوينياً (formative) أكثر بطبيعته. ويعني هذا أن التقييم ينبغي أن يكون تقييماً من أجل التعلّم، لا تقييماً للتعلّم. ولذلك كانت التقييمات مفتوحة الكتاب (open book)، مع قائمةٍ كاملة من المراجع ليراجعها الجرّاحون قبل الخضوع للتقييم. واختير محتوى تقييم CE عمداً ليغطّي التطوّرات الحديثة في الجراحة. كما مُنِح الجرّاحون فرصتين للإجابة عن الأسئلة (ما داموا قد بلغوا حدّاً أدنى من الأداء في محاولتهم الأولى)، مع القدرة على البحث عن المعلومات بين محاولتهم الأولى والثانية. ولضمان مواكبة الجرّاحين للتطوّرات الحالية في المجال، صار مطلوباً منهم إكمال التقييم كل سنتين بدل مرّةٍ كل عقد. وعلاوةً على ذلك، فإن التقييمات في الجراحة العامة معيارية الوحدات (modular) بحيث تكون أكثر صلةً بكيفية ممارسة الجرّاحين.<sup>5</sup> والشكل 3.2 لمحةٌ عامة عن تطوّر كيفية حفاظ الجرّاحين على اعتمادهم عبر الزمن.`
            }
          },
          {
            type: 'table', hy: '★ تطوّر الحفاظ على الاعتماد (شكل 3.2)',
            caption: { en: 'FIG. 3.2 — Evolution of maintaining ABS certification', ar: 'الشكل 3.2 — تطوّر الحفاظ على اعتماد ABS' },
            headers: [{ en: 'Era', ar: 'الحقبة' }, { en: 'Requirements', ar: 'المتطلّبات' }],
            rows: [
              [{ en: 'Lifelong certification (1937–1976)', ar: 'اعتماد مدى الحياة (1937–1976)' }, { en: 'Maintain professional standing.', ar: 'الحفاظ على المكانة المهنية.' }],
              [{ en: 'Time-limited certification (1976–1999)', ar: 'اعتماد محدّد المدة (1976–1999)' }, { en: 'Maintain professional standing + recertification exam every 10 years (secure exam).', ar: 'الحفاظ على المكانة المهنية + امتحان إعادة اعتماد كل 10 سنوات (امتحان مؤمَّن).' }],
              [{ en: 'Time-limited certification (2000–2004)', ar: 'اعتماد محدّد المدة (2000–2004)' }, { en: 'Professional standing + 100 CME credits + recertification exam every 10 years.', ar: 'المكانة المهنية + 100 وحدة CME + امتحان إعادة اعتماد كل 10 سنوات.' }],
              [{ en: 'Maintenance of Certification / MOC (2005–2017)', ar: 'الحفاظ على الاعتماد / MOC (2005–2017)' }, { en: 'Professionalism & professional standing; lifelong learning & self-assessment; assessment of knowledge (secure 10-year exam); improvement in medical practice.', ar: 'المهنية والمكانة المهنية؛ التعلّم مدى الحياة والتقييم الذاتي؛ تقييم المعرفة (امتحان مؤمَّن كل 10 سنوات)؛ التحسين في الممارسة الطبية.' }],
              [{ en: 'Continuous certification (2018–present)', ar: 'الاعتماد المستمر (2018–الآن)' }, { en: 'Professionalism & professional standing; lifelong learning (no self-assessment); assessment of knowledge (open-book formative assessment, biennial); improvement in medical practice.', ar: 'المهنية والمكانة المهنية؛ التعلّم مدى الحياة (دون تقييم ذاتي)؛ تقييم المعرفة (تقييم تكويني مفتوح الكتاب، كل سنتين)؛ التحسين في الممارسة الطبية.' }]
            ]
          },
          {
            type: 'paragraph',
            html: {
              en: `Research has found a relationship between maintaining ABS certification and disciplinary actions. Surgeons who maintained their certification continuously had lower disciplinary action rates than those who allowed their certificates to lapse and those who did not maintain their certification.<sup>21</sup> Furthermore, surgeons who failed their first recertification examination attempt had higher disciplinary action rates than surgeons who passed their first recertification examination attempt, providing evidence that the assessment component of the program can be linked to practice outcomes.<sup>22</sup>`,
              ar: `وجدت الأبحاث علاقةً بين الحفاظ على اعتماد ABS والإجراءات التأديبية. فالجرّاحون الذين حافظوا على اعتمادهم باستمرارٍ كانت لديهم معدّلات إجراءاتٍ تأديبية أقل من الذين تركوا شهاداتهم تنقضي ومن الذين لم يحافظوا على اعتمادهم.<sup>21</sup> وعلاوةً على ذلك، فإن الجرّاحين الذين أخفقوا في محاولتهم الأولى لامتحان إعادة الاعتماد كانت لديهم معدّلات إجراءاتٍ تأديبية أعلى من الذين اجتازوا محاولتهم الأولى، مما يوفّر دليلاً على إمكانية ربط مكوّن التقييم في البرنامج بمخرَجات الممارسة.<sup>22</sup>`
            }
          }
        ]
      },
      /* ===================== IMPROVING ASSESSMENT ===================== */
      {
        id: 'improvement',
        title: { en: 'Opportunities for Improvement in Assessment', ar: 'فرص تحسين التقييم' },
        intro: { en: 'Nontechnical skills (NOTSS-US) and video-based assessment (VBA) of technical skill.', ar: 'المهارات غير التقنية (NOTSS-US) والتقييم بالفيديو (VBA) للمهارة التقنية.' },
        blocks: [
          {
            type: 'paragraph',
            html: {
              en: `In addition to assessing a surgeon's technical skills, competence in nontechnical skills can be assessed in a structured framework. The US-adapted Non-Technical Skills for Surgeons (NOTSS-US) has been shown to discriminate between junior and senior residents. Assessment using this framework also correlates with entrustment in performing operative procedures. However, NOTSS-US and other tools that are used to assess nontechnical skills should be considered preliminary because there is much room for improvement in the implementation of truly objective measures. To minimize subjectivity and bias, observers must be well trained and the required observation periods are typically quite long, making this labor intensive.<sup>23</sup>`,
              ar: `إضافةً إلى تقييم المهارات التقنية للجرّاح، يمكن تقييم الكفاءة في المهارات غير التقنية ضمن إطارٍ مُهيكَل. وقد تبيّن أن النسخة الأمريكية المُكيَّفة من المهارات غير التقنية للجرّاحين (NOTSS-US) تميّز بين المقيمين المبتدئين والمتقدّمين. كما يرتبط التقييم بهذا الإطار بمنح الثقة (entrustment) في إجراء العمليات. غير أنه ينبغي اعتبار NOTSS-US والأدوات الأخرى المستخدَمة لتقييم المهارات غير التقنية أوّليةً لأن هناك مجالاً كبيراً للتحسين في تطبيق مقاييسَ موضوعيةٍ حقّاً. ولتقليل الذاتية والتحيّز، يجب أن يكون المراقبون مدرَّبين جيداً، وفترات المراقبة المطلوبة عادةً طويلة جداً، مما يجعل ذلك كثيف العمالة.<sup>23</sup>`
            }
          },
          {
            type: 'paragraph', hy: '★ المهارة التقنية والمخرَجات (Michigan Bariatric) — عالي العائد',
            html: {
              en: `Surgeons have long argued about the role of technical surgical skill and its impact on surgical outcomes. A study by the Michigan Bariatric Surgery Collaborative showed that much of the variability in outcomes between surgeons could be explained by differences in technical skill.<sup>24</sup> This study used video-based assessment (VBA) of operations performed by a voluntary cohort of surgeons that were later reviewed and scored for technical skill by another group of surgeons blinded to the identity of the operating surgeons. The surgeons that scored in the bottom quartile had an almost threefold increase in complications compared with the surgeons from the highest quartile. This was a labor-intensive project, and one of the challenges has been creating a program that could be scaled to all surgeons. The ABS conducted a pilot study of VBA from videos of laparoscopic and robotic procedures to investigate the suitability of VBA as an adjunct to certification for assessing technical skills.<sup>25</sup> Two hundred seventy-four surgeons participated in the pilot and based on the post pilot survey thought the feedback they obtained would help their surgical practice and would like to use it as part of their CME credits. Most thought VBA could improve surgical skills and identify and remediate underperforming surgeons. The paper concluded that "after this pilot, the ABS appreciates the value of VBA as a potential for engagement in the evaluation of actual technical performance. VBA likely plays a role in the surgical assessment and warrants inclusion in the process of surgical certification."<sup>25</sup>`,
              ar: `طالما تجادل الجرّاحون حول دور المهارة الجراحية التقنية وأثرها في المخرَجات الجراحية. وأظهرت دراسةٌ لتعاونية ميشيغان لجراحة البدانة أن كثيراً من التباين في المخرَجات بين الجرّاحين يمكن تفسيره بفروق المهارة التقنية.<sup>24</sup> واستخدمت هذه الدراسة التقييم بالفيديو (VBA) لعملياتٍ أجراها فوجٌ متطوّع من الجرّاحين، ثم راجعتها وسجّلت مهارتها التقنية مجموعةٌ أخرى من الجرّاحين مُعمَّى عليهم هوية الجرّاحين المنفِّذين. والجرّاحون الذين سجّلوا في الربع الأدنى كان لديهم زيادةٌ بنحو ثلاثة أضعاف في المضاعفات مقارنةً بجرّاحي الربع الأعلى. وكان هذا مشروعاً كثيف العمالة، ومن التحدّيات إنشاء برنامجٍ يمكن توسيعه ليشمل جميع الجرّاحين. وأجرى ABS دراسةً تجريبية للتقييم بالفيديو من تسجيلاتٍ لإجراءاتٍ تنظيرية وروبوتية لاستقصاء ملاءمته كمُكمِّلٍ للاعتماد في تقييم المهارات التقنية.<sup>25</sup> وشارك 274 جرّاحاً في التجربة، ورأوا بناءً على استبيان ما بعد التجربة أن التغذية الراجعة التي حصلوا عليها ستساعد ممارستهم الجراحية وأنهم يودّون استخدامها ضمن وحدات CME. ورأى معظمهم أن التقييم بالفيديو يمكن أن يحسّن المهارات الجراحية ويحدّد ويعالج الجرّاحين ضعيفي الأداء. وخلص البحث إلى أنه «بعد هذه التجربة، يقدّر ABS قيمة التقييم بالفيديو كإمكانٍ للانخراط في تقييم الأداء التقني الفعلي. ومن المرجَّح أن يؤدّي التقييم بالفيديو دوراً في التقييم الجراحي ويستحقّ إدراجه في عملية الاعتماد الجراحي».<sup>25</sup>`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `For VBA to realize its full potential, it must lead to improvement in care, not just identification of levels of technical expertise. Multiple studies in surgery have demonstrated the feasibility of this. An example is the Video-Based Feedback for the Improvement of Surgical Technique (VISTA), which is a remote, secure, deidentified platform for operative review and feedback.<sup>26</sup> VBA has been used in many industries outside of medicine such as sports,<sup>27</sup> and coaching has been shown to enhance skill in the operating room.<sup>28</sup> VBA on robotic and laparoscopic surgery is not the only modality where technical skills can be assessed. Cameras in the operating room can be used to assess open surgical procedures, percutaneous interventions, communication, and group dynamics. Additionally, sensors can be placed on the surgeon's hands or on the instruments and can give feedback about technical skill.<sup>29</sup> Evidence shows a relationship between technical skills and surgical outcomes. Organizations such as the ABS, American College of Surgeons (ACS), and many other surgical organizations are working to develop practical ways to use this as part of the certification of surgeon competence matrix.`,
              ar: `كي يحقّق التقييم بالفيديو كامل إمكاناته، يجب أن يؤدّي إلى تحسّنٍ في الرعاية، لا مجرّد تحديد مستويات الخبرة التقنية. وقد أثبتت دراساتٌ عديدة في الجراحة جدوى ذلك. ومن الأمثلة منصّة «التغذية الراجعة بالفيديو لتحسين التقنية الجراحية» (VISTA)، وهي منصّةٌ بعيدة مؤمَّنة مجهولة الهوية لمراجعة العمليات والتغذية الراجعة.<sup>26</sup> وقد استُخدم التقييم بالفيديو في صناعاتٍ كثيرة خارج الطب كالرياضة،<sup>27</sup> وثبت أن التدريب (coaching) يعزّز المهارة في غرفة العمليات.<sup>28</sup> والتقييم بالفيديو على الجراحة الروبوتية والتنظيرية ليس الوسيلة الوحيدة لتقييم المهارات التقنية. فالكاميرات في غرفة العمليات يمكن استخدامها لتقييم العمليات المفتوحة، والتدخّلات عبر الجلد، والتواصل، وديناميكيات المجموعة. كما يمكن وضع مستشعراتٍ على يدَي الجرّاح أو على الأدوات لتعطي تغذيةً راجعة عن المهارة التقنية.<sup>29</sup> وتُظهِر الأدلة علاقةً بين المهارات التقنية والمخرَجات الجراحية. وتعمل منظماتٌ مثل ABS والكلية الأمريكية للجرّاحين (ACS) وكثيرٌ غيرها على تطوير طرقٍ عملية لاستخدام ذلك ضمن مصفوفة اعتماد كفاءة الجرّاح.`
            }
          }
        ]
      },
      /* ===================== CREDENTIALING & PRIVILEGING ===================== */
      {
        id: 'credentialing',
        title: { en: 'Competence, Credentialing, and Privileging', ar: 'الكفاءة ومنح الأهلية والامتيازات' },
        intro: { en: 'Levels of oversight, the credentialing criteria (Table 3.1), FPPE, and payer roles.', ar: 'مستويات الإشراف، ومعايير منح الأهلية (الجدول 3.1)، وFPPE، ودور جهات الدفع.' },
        blocks: [
          {
            type: 'paragraph',
            html: {
              en: `Certification of surgeon competence does not stop once a trainee finishes their surgical residency and any fellowship training. It is a process that continues throughout their surgical career. It happens at several levels; the first is at the level of their practice in their hospital. Those issues are regulated by the local credential and privilege systems at those hospitals. Another level is at the state level where the real issue is about obtaining and retaining a license to practice medicine and surgery. A national level includes a member board of ABMS or certifying boards of the American Osteopathic Association (AOA). An additional layer can involve payers such as the Centers for Medicare and Medicaid Services (CMS) or private insurers.`,
              ar: `لا يتوقّف اعتماد كفاءة الجرّاح بمجرّد إنهاء المتدرّب إقامته الجراحية وأي تدريب زمالة. بل هو عمليةٌ تستمر طوال مسيرته الجراحية. ويحدث على مستوياتٍ عدّة؛ الأول على مستوى ممارسته في مستشفاه. وتُنظَّم تلك القضايا بأنظمة منح الأهلية والامتيازات المحلية في تلك المستشفيات. ومستوىً آخر على مستوى الولاية حيث القضية الحقيقية هي الحصول على ترخيص ممارسة الطب والجراحة والاحتفاظ به. ويشمل المستوى الوطني مجلساً عضواً في ABMS أو مجالس الاعتماد التابعة للرابطة الأمريكية لطب العظام (AOA). وقد تتضمّن طبقةٌ إضافية جهات الدفع كمراكز خدمات Medicare وMedicaid (CMS) أو المؤمّنين الخاصّين.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `The ACS released the "Statement on Credentialing and Privileging and Volume Performance Issues."<sup>30</sup> The key criteria for credentialing are listed in Table 3.1. These are mainly process measures that ensure the surgeon meets basic criteria to be granted a medical staff appointment to practice in a hospital. The more challenging issue involves the privileges to perform specific procedures. In the past, having completed surgical training in an accredited residency and appropriate board certification (or eligibility for board certification) was sufficient to grant privileges for an extensive range of practice. The ACS statement goes on to point out the following: "[M]ost surgical specialties encompass a range of surgical procedures. In an era characterized by the growth of surgical subspecialties and postresidency fellowship programs, institutions may seek greater clarity in the scope of surgical privileges by defining 'core' and 'advanced' privileges because advanced or complex procedures are often associated with a higher risk of adverse events and may require a specific skill set and supportive services, infrastructure, and resources. These definitions may vary across institutions."<sup>30</sup>`,
              ar: `أصدرت ACS «بيان منح الأهلية والامتيازات وقضايا أداء الحجم».<sup>30</sup> والمعايير الرئيسية لمنح الأهلية مدرجةٌ في الجدول 3.1. وهي أساساً مقاييس إجرائية تضمن استيفاء الجرّاح معاييرَ أساسية لمنحه تعييناً في الطاقم الطبي للممارسة في مستشفى. أما القضية الأكثر تحدّياً فتتعلّق بامتيازات إجراء عملياتٍ محددة. ففي الماضي، كان إتمام التدريب الجراحي في إقامةٍ معتمَدة والاعتماد البوردي المناسب (أو الأهلية له) كافياً لمنح امتيازاتٍ لطيفٍ واسع من الممارسة. ويمضي بيان ACS مشيراً إلى ما يلي: «معظم الاختصاصات الجراحية تشمل طيفاً من العمليات. وفي عصرٍ يتّسم بنموّ التخصّصات الجراحية الدقيقة وبرامج الزمالة بعد الإقامة، قد تسعى المؤسسات إلى وضوحٍ أكبر في نطاق الامتيازات الجراحية بتعريف امتيازاتٍ ‹أساسية› و‹متقدّمة›، لأن الإجراءات المتقدّمة أو المعقّدة كثيراً ما تقترن بخطرٍ أعلى للأحداث الضائرة وقد تتطلّب مجموعة مهاراتٍ محددة وخدماتٍ داعمة وبنيةً تحتية وموارد. وقد تتباين هذه التعاريف بين المؤسسات».<sup>30</sup>`
            }
          },
          {
            type: 'table', hy: '★ معايير منح الأهلية (الجدول 3.1)',
            caption: { en: 'TABLE 3.1 — Key Criteria and Elements of the Credentialing Process', ar: 'الجدول 3.1 — المعايير والعناصر الرئيسية لعملية منح الأهلية' },
            headers: [{ en: 'Standard objective criteria for a medical staff appointment', ar: 'المعايير الموضوعية المعيارية للتعيين في الطاقم الطبي' }],
            rows: [
              [{ en: 'Graduation from an LCME-accredited allopathic medical school, college of osteopathy, or recognized international medical school.', ar: 'التخرّج من كلية طبٍّ تقليدي معتمَدة من LCME، أو كلية طب عظام، أو كلية طبٍّ دولية معترَف بها.' }],
              [{ en: 'Completion of an ACGME- or osteopathic-approved residency training program in a surgical discipline.', ar: 'إتمام برنامج إقامةٍ معتمَد من ACGME أو معتمَد لطب العظام في اختصاصٍ جراحي.' }],
              [{ en: 'Licensure to practice medicine in the respective state.', ar: 'ترخيص ممارسة الطب في الولاية المعنية.' }],
              [{ en: 'Review of National Practitioner Data Bank reports of adverse events.', ar: 'مراجعة تقارير البنك الوطني لبيانات الممارسين عن الأحداث الضائرة.' }],
              [{ en: 'License to administer controlled substances at the national and state levels.', ar: 'ترخيص صرف المواد الخاضعة للرقابة على المستويين الوطني والولائي.' }],
              [{ en: 'Certification by an ABMS member board or an AOA specialty certifying board.', ar: 'الاعتماد من مجلسٍ عضو في ABMS أو مجلس اعتماد اختصاصٍ تابع لـ AOA.' }],
              [{ en: 'Verification of past performance (adverse professional actions or terminations from all previous practice locations).', ar: 'التحقّق من الأداء السابق (الإجراءات المهنية الضائرة أو الإنهاءات من جميع مواقع الممارسة السابقة).' }],
              [{ en: 'Verification of any previous or ongoing liability claims and their outcomes; medical liability insurance coverage.', ar: 'التحقّق من أي دعاوى مسؤوليةٍ سابقة أو جارية ومخرَجاتها؛ وتغطية تأمين المسؤولية الطبية.' }],
              [{ en: 'A suitable practice/clinic environment; willingness to comply with institutional policies.', ar: 'بيئة ممارسة/عيادة مناسبة؛ والاستعداد للالتزام بسياسات المؤسسة.' }],
              [{ en: 'Verification of professional qualities, training, and experience (confirmed by previous training directors and practice locations).', ar: 'التحقّق من الصفات المهنية والتدريب والخبرة (بتأكيدٍ من مديري التدريب السابقين ومواقع الممارسة).' }],
              [{ en: 'Verification that the physician is free of physical, mental, and cognitive impairment that would preclude safe surgery (including drug/alcohol dependence, disruptive conduct, and adverse effects of aging). Peer recommendations may be reviewed.', ar: 'التحقّق من خلوّ الطبيب من أي إعاقةٍ جسدية أو عقلية أو معرفية تمنع الجراحة الآمنة (بما في ذلك إدمان المخدّرات/الكحول، والسلوك المُعطِّل، وآثار التقدّم في العمر الضائرة). وقد تُراجَع توصيات الأقران.' }]
            ]
          },
          {
            type: 'paragraph', hy: '★ FPPE وحجم الحالات — عالي العائد',
            html: {
              en: `Case numbers are often used as a surrogate for competence and quality. This is based on studies such as that by Birkmeyer and colleagues who studied Medicare claims data to establish an inverse relationship between surgeon case volumes and mortality in eight high-risk procedures.<sup>30</sup> In addition to case numbers, privileging at hospitals is governed by Focused Professional Practice Evaluation (FPPE), a process whereby the medical staff evaluates the privilege-specific competence of the practitioner that lacks documented evidence of competently performing the requested privilege(s) at the organization. This process may also be used when a question arises of a currently privileged practitioner's ability to provide safe, high-quality patient care. A period of FPPE is required for all new privileges. This includes privileges requested by new applicants and all newly requested privileges for existing practitioners. There is no exemption based on board certification, documented experience, or reputation.<sup>31</sup> The FPPE may include proctoring or other methods to evaluate a surgeon's competence. However, those methods risk subjectivity and concerns over fairness.`,
              ar: `كثيراً ما تُستخدَم أعداد الحالات كبديلٍ عن الكفاءة والجودة. ويستند هذا إلى دراساتٍ كتلك التي أجراها Birkmeyer وزملاؤه الذين درسوا بيانات مطالبات Medicare لإثبات علاقةٍ عكسية بين أحجام حالات الجرّاح والوفيات في ثمانية إجراءاتٍ عالية الخطورة.<sup>30</sup> وإضافةً إلى أعداد الحالات، تُحكَم الامتيازات في المستشفيات بالتقييم المركّز للممارسة المهنية (FPPE)، وهو عمليةٌ يقيّم فيها الطاقم الطبي الكفاءة الخاصة بالامتياز للممارس الذي يفتقر إلى دليلٍ موثَّق على أدائه المُتقِن للامتياز (الامتيازات) المطلوب في المؤسسة. وقد تُستخدَم هذه العملية أيضاً عند نشوء تساؤلٍ حول قدرة ممارسٍ متمتّعٍ بالامتياز حالياً على تقديم رعايةٍ آمنة عالية الجودة. وتُطلَب فترة FPPE لجميع الامتيازات الجديدة. ويشمل ذلك الامتيازات التي يطلبها المتقدّمون الجدد وجميع الامتيازات المطلوبة حديثاً للممارسين الحاليين. ولا إعفاء بناءً على الاعتماد البوردي أو الخبرة الموثَّقة أو السمعة.<sup>31</sup> وقد يتضمّن FPPE الإشراف (proctoring) أو طرقاً أخرى لتقييم كفاءة الجرّاح. غير أن تلك الطرق تخاطر بالذاتية ومخاوف العدالة.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `State medical boards grant licenses to practice medicine and surgery in their state. They usually do not address specific procedures. The duty of the medical board, however, goes beyond the licensing and reregistration of physicians. The board is charged with the responsibility of evaluating whether a physician's professional conduct or ability to practice medicine warrants modification, suspension, or revocation of the license to practice.<sup>32</sup> Payers are taking a more active role in evaluating competence of surgeons to perform procedures. Examples include CMS requirements around bariatric surgery, which in 2006 determined that covered bariatric surgery procedures are reasonable and necessary only when performed at facilities that are (1) certified by the ACS as a level 1 Bariatric Surgery Center or (2) certified by the American Society for Bariatric and Metabolic Surgery as a Bariatric Surgery Center of Excellence (BSCOE).<sup>33</sup> Because these designations involve specific requirements for the surgeons working in these facilities, they become a de facto assessment of surgeon competence. These rules are continually being revised, but the principle remains that payers want to make judgments about surgeon competence as part of their agreement to pay for services.`,
              ar: `تمنح مجالس الطب الولائية تراخيص ممارسة الطب والجراحة في ولايتها. وهي عادةً لا تتناول إجراءاتٍ محددة. غير أن واجب المجلس الطبي يتجاوز ترخيص الأطباء وإعادة تسجيلهم. فالمجلس مكلّفٌ بمسؤولية تقييم ما إذا كان السلوك المهني للطبيب أو قدرته على ممارسة الطب يستوجب تعديل ترخيص الممارسة أو تعليقه أو إلغاءه.<sup>32</sup> وتؤدّي جهات الدفع دوراً أكثر فاعلية في تقييم كفاءة الجرّاحين لإجراء العمليات. ومن الأمثلة متطلّبات CMS بشأن جراحة البدانة، التي قرّرت عام 2006 أن عمليات جراحة البدانة المشمولة معقولةٌ ولازمة فقط عند إجرائها في منشآت: (1) معتمَدة من ACS كمركز جراحة بدانةٍ من المستوى الأول، أو (2) معتمَدة من الجمعية الأمريكية لجراحة البدانة والأيض كمركز تميّزٍ لجراحة البدانة (BSCOE).<sup>33</sup> ولأن هذه التسميات تتضمّن متطلّباتٍ محددة للجرّاحين العاملين في هذه المنشآت، فإنها تصبح تقييماً فعلياً (de facto) لكفاءة الجرّاح. وتُراجَع هذه القواعد باستمرار، لكن المبدأ يبقى أن جهات الدفع تريد إصدار أحكامٍ حول كفاءة الجرّاح كجزءٍ من اتفاقها على دفع تكاليف الخدمات.`
            }
          }
        ]
      },
      /* ===================== EPAs ===================== */
      {
        id: 'epas',
        title: { en: 'Residency Training and Entrustable Professional Activities (EPAs)', ar: 'تدريب الإقامة والأنشطة المهنية الموثوقة (EPAs)' },
        intro: { en: 'The move to a competency-based framework: 18 EPAs, rollout, and limitations.', ar: 'الانتقال إلى إطارٍ قائم على الكفاءة: 18 نشاطاً موثوقاً، وإطلاقها، وحدودها.' },
        blocks: [
          {
            type: 'paragraph', hy: '★ الأنشطة الموثوقة (EPAs) — عالي العائد',
            html: {
              en: `Currently the standard of competence assessment of graduates of surgery residency programs is a summative statement from the program director at the completion of training that attests to the individual's ability to practice independently. In 2016 the ABS issued a statement of intent to have surgery residency programs move to a competency-based framework. This started a journey that led to a pilot trial from 2018–2020 of five entrustable professional activities (EPAs), which are the units of competency-based education.<sup>34–36</sup> In this trial over 6000 observations of resident activity were documented across 28 residency programs. Some best practices to maximize faculty and resident engagement were identified during the trial. Based on this experience, the ABS committed to develop a suite of 18 EPAs to be implemented for the residency class that started in 2023 and will require the submission of EPA evaluations for all residents who sit for ABS examinations starting in 2028.<sup>37</sup>`,
              ar: `حالياً، معيار تقييم كفاءة خرّيجي برامج إقامة الجراحة هو بيانٌ ختامي (summative) من مدير البرنامج عند إتمام التدريب يشهد بقدرة الفرد على الممارسة المستقلة. وفي عام 2016 أصدر ABS بيان نيّةٍ بانتقال برامج إقامة الجراحة إلى إطارٍ قائم على الكفاءة. وبدأ هذا رحلةً أفضت إلى تجربةٍ رائدة من 2018 إلى 2020 لخمسة أنشطةٍ مهنية موثوقة (EPAs)، وهي وحدات التعليم القائم على الكفاءة.<sup>34–36</sup> وفي هذه التجربة وُثِّق أكثر من 6000 ملاحظةٍ لنشاط المقيمين عبر 28 برنامج إقامة. وحُدِّدت بعض أفضل الممارسات لتعظيم انخراط هيئة التدريس والمقيمين أثناء التجربة. وبناءً على هذه الخبرة، التزم ABS بتطوير مجموعةٍ من 18 نشاطاً موثوقاً لتُطبَّق على دفعة الإقامة التي بدأت عام 2023، وستتطلّب تقديم تقييمات EPA لجميع المقيمين الذين يخوضون امتحانات ABS ابتداءً من 2028.<sup>37</sup>`
            }
          },
          {
            type: 'compare-grid',
            cards: [
              {
                title: { en: 'Anatomic EPAs (14)', ar: 'الأنشطة التشريحية (14)' },
                blocks: [{
                  type: 'list', items: [
                    { en: 'RLQ Pain / Appendicitis', ar: 'ألم الربع السفلي الأيمن / التهاب الزائدة' },
                    { en: 'Benign or Malignant Breast Disease', ar: 'داء الثدي السليم أو الخبيث' },
                    { en: 'Benign or Malignant Colon Disease', ar: 'داء القولون السليم أو الخبيث' },
                    { en: 'Gallbladder Disease', ar: 'داء المرارة' },
                    { en: 'Inguinal Hernia · Abdominal Wall Hernia', ar: 'الفتق الإربي · فتق جدار البطن' },
                    { en: 'Acute Abdomen · Small Bowel Obstruction', ar: 'البطن الحاد · انسداد الأمعاء الدقيقة' },
                    { en: 'Benign Anorectal Disease', ar: 'الداء الشرجي المستقيمي السليم' },
                    { en: 'Thyroid and Parathyroid Disease', ar: 'داء الدرق وجارات الدرق' },
                    { en: 'Dialysis Access · Soft Tissue Infection', ar: 'الوصول للتحال · انتان النسج الرخوة' },
                    { en: 'Cutaneous and Subcutaneous Neoplasms', ar: 'الأورام الجلدية وتحت الجلدية' },
                    { en: 'Severe Acute or Necrotizing Pancreatitis', ar: 'التهاب البنكرياس الحاد الشديد أو المتنخّر' }
                  ]
                }]
              },
              {
                title: { en: 'General EPAs (4)', ar: 'الأنشطة العامة (4)' },
                blocks: [{
                  type: 'list', items: [
                    { en: 'Provide General Surgery Consultation', ar: 'تقديم استشارة الجراحة العامة' },
                    { en: 'Perioperative Care of the Critically Ill Surgical Patient', ar: 'الرعاية حول الجراحة للمريض الجراحي الحرج' },
                    { en: 'Flexible GI Endoscopy', ar: 'التنظير الهضمي المرن' },
                    { en: 'Evaluation / Initial Management of the Trauma Patient', ar: 'تقييم / التدبير الأولي لمريض الرضح' }
                  ]
                }]
              }
            ]
          },
          {
            type: 'paragraph',
            html: {
              en: `It is recognized that the graduating residency class of 2028 is unlikely to be deemed "practice ready" in all 18 EPAs. For example, a survey of postgraduate year 5 (PGY5) residents in 2020 revealed that only 20% believe that they are ready to perform thyroid surgery without supervision.<sup>38</sup> The existence of a competency-based evaluation process will not have wholesale impact on the number of cases or educational environment, and the data collected from the 2028 graduates are likely to largely serve as baseline data for improvement of training programs. With that said, it is expected that each candidate for the certification process will have been evaluated in the preoperative, operative, and postoperative phases of care in each EPA. The behaviors associated with different levels of performance on each EPA are clearly outlined on the ABS website.<sup>39</sup>`,
              ar: `من المُسلَّم به أن دفعة الإقامة المتخرّجة عام 2028 من غير المرجَّح أن تُعَدّ «جاهزة للممارسة» في جميع الأنشطة الـ18. فمثلاً، كشف استبيانٌ لمقيمي السنة الخامسة (PGY5) عام 2020 أن 20% فقط يعتقدون أنهم مستعدّون لإجراء جراحة الدرق دون إشراف.<sup>38</sup> ولن يكون لوجود عملية تقييمٍ قائمة على الكفاءة أثرٌ شامل على عدد الحالات أو البيئة التعليمية، والبيانات المجموعة من خرّيجي 2028 يُرجَّح أن تخدم إلى حدٍّ كبير كبياناتٍ أساسية لتحسين برامج التدريب. ومع ذلك، يُتوقَّع أن يكون كل مرشّحٍ لعملية الاعتماد قد جرى تقييمه في أطوار الرعاية قبل العملية وأثناءها وبعدها في كل نشاطٍ موثوق. والسلوكيات المقترنة بمستويات الأداء المختلفة لكل نشاطٍ موضّحة بوضوحٍ على موقع ABS.<sup>39</sup>`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `It is also recognized that the goal of a surgical residency is to produce a surgeon who is well trained in surgical principles and who is committed to the care of the surgical patient. It remains to be seen how well the EPA-based model accomplishes this. A practicing surgeon may be asked to care for many patients with conditions that do not fall specifically under the umbrella of this first iteration of EPAs. There is also potential for a resident to demonstrate competence in a given area but not demonstrate the commitment to exercise that competence in all appropriate situations. For this reason, the EPA requirements in surgical residency are not a substitute for the more global assessment processes that already exist in each residency program, although they may ultimately replace some of the preexisting assessment tools if they are seen to be redundant. It is expected that assessment via the EPA lens should significantly enhance our understanding of competency and provide more clarity of expectations for learners.`,
              ar: `ومن المُسلَّم به أيضاً أن هدف الإقامة الجراحية إنتاج جرّاحٍ مدرَّبٍ جيداً في المبادئ الجراحية وملتزمٍ برعاية المريض الجراحي. ويبقى أن نرى مدى نجاح النموذج القائم على EPA في تحقيق ذلك. فقد يُطلَب من جرّاحٍ ممارسٍ رعاية كثيرٍ من المرضى بحالاتٍ لا تندرج تحديداً تحت مظلّة هذا الإصدار الأول من الأنشطة الموثوقة. وثمّة احتمالٌ أيضاً أن يُظهِر مقيمٌ كفاءةً في مجالٍ معيّن لكنه لا يُظهِر الالتزام بممارسة تلك الكفاءة في جميع المواقف المناسبة. ولهذا السبب، فإن متطلّبات EPA في الإقامة الجراحية ليست بديلاً عن عمليات التقييم الأشمل الموجودة أصلاً في كل برنامج إقامة، وإن كانت قد تحلّ في النهاية محلّ بعض أدوات التقييم القائمة إن رُئيت زائدة عن الحاجة. ويُتوقَّع أن يعزّز التقييم عبر منظور EPA فهمنا للكفاءة بشكلٍ كبير ويوفّر وضوحاً أكبر للتوقّعات لدى المتعلّمين.`
            }
          }
        ]
      },
      /* ===================== SUMMARY ===================== */
      {
        id: 'summary',
        title: { en: 'Summary', ar: 'الخلاصة' },
        intro: null,
        blocks: [
          {
            type: 'paragraph',
            html: {
              en: `The history of the ABS and its processes is deeply embedded in the pursuit of confirmation of surgical competence as the basis for certification. There is evidence to document that the past and current processes are related to surgical quality and the current path to certification requires documentation of competence in some areas and skills required for surgical practice. The rollout of EPAs as a basis for certification represents a move to increase the extent to which competence must be demonstrated before ABS certification.`,
              ar: `تاريخ ABS وعملياته متجذّرٌ بعمقٍ في السعي لتأكيد الكفاءة الجراحية أساساً للاعتماد. وثمّة أدلةٌ توثّق أن العمليات السابقة والحالية متعلّقة بالجودة الجراحية، وأن المسار الحالي للاعتماد يتطلّب توثيق الكفاءة في بعض المجالات والمهارات اللازمة للممارسة الجراحية. ويمثّل إطلاق الأنشطة الموثوقة (EPAs) أساساً للاعتماد خطوةً لزيادة المدى الذي يجب فيه إثبات الكفاءة قبل اعتماد ABS.`
            }
          }
        ]
      }
    ],

    quizMeta: {
      title: 'بنك الأسئلة — اعتماد كفاءة الجرّاح',
      intro: 'أسئلة مستخرجة من فقرات الفصل المهمة (تاريخ ABS، متطلّبات الإقامة، الامتحانات، المخرَجات، الاعتماد المستمر، منح الأهلية، EPAs). بدّل اللغة من الأعلى.'
    },

    quiz: [
      {
        type: 'اختيار من متعدد', category: 'التاريخ',
        q: B('In what year was the American Board of Surgery (ABS) founded?', 'في أي عامٍ تأسّس المجلس الأمريكي للجراحة (ABS)؟'),
        options: [B('1913', '1913'), B('1937', '1937'), B('1976', '1976'), B('2005', '2005')],
        correct: 1,
        exp: B('The ABS was founded in 1937; the first written exam (Part I) was delivered in 1937 and the first oral exam (Part II) in May 1938.', 'تأسّس ABS عام 1937؛ وقُدِّم أول امتحانٍ كتابي (الجزء الأول) عام 1937 وأول امتحانٍ شفهي (الجزء الثاني) في أيار 1938.')
      },
      {
        type: 'اختيار من متعدد', category: 'متطلّبات الإقامة',
        q: B('Current ABS prerequisites for initial certification include how much training and how many major cases?', 'متطلّبات ABS الحالية للاعتماد الأولي تشمل كم مدة تدريبٍ وكم حالة كبرى؟'),
        options: [
          B('48 months and 500 cases', '48 شهراً و500 حالة'),
          B('60 months and 850 major operative cases', '60 شهراً و850 حالة جراحية كبرى'),
          B('72 months and 1000 cases', '72 شهراً و1000 حالة'),
          B('60 months and 350 cases', '60 شهراً و350 حالة')
        ],
        correct: 1,
        exp: B('60 months of training and 850 major operative cases. Note: ACGME accredits programs; ABS certifies individuals; and neither time nor volume alone ensures competence.', '60 شهراً و850 حالة كبرى. ملاحظة: ACGME يعتمد البرامج؛ وABS يعتمد الأفراد؛ ولا الزمن ولا الحجم وحده يضمن الكفاءة.')
      },
      {
        type: 'اختيار من متعدد', category: 'متطلّبات الإقامة',
        q: B('For the FES endoscopy requirement, residents must perform at least how many procedures?', 'لمتطلّب التنظير FES، يجب على المقيمين إجراء كم إجراءً على الأقل؟'),
        options: [
          B('35 upper endoscopies + 50 colonoscopies', '35 تنظيراً علوياً + 50 تنظير قولون'),
          B('50 upper + 35 colonoscopies', '50 علوياً + 35 تنظير قولون'),
          B('10 upper + 10 colonoscopies', '10 علوي + 10 تنظير قولون'),
          B('100 of each', '100 من كلٍّ')
        ],
        correct: 0,
        exp: B('At least 35 upper endoscopic procedures and 50 colonoscopies, plus completing the FES curriculum and passing FES written + practical exams.', '35 تنظيراً هضمياً علوياً و50 تنظير قولونٍ على الأقل، إضافةً لإكمال منهج FES واجتياز امتحانَي FES الكتابي والعملي.')
      },
      {
        type: 'اختيار من متعدد', category: 'الامتحانات',
        q: B('Which best describes the two ABS certifying examinations?', 'أيٌّ يصف امتحانَي اعتماد ABS بشكلٍ أفضل؟'),
        options: [
          B('QE = oral; CE = written', 'QE = شفهي؛ CE = كتابي'),
          B('QE = written MCQ (~300 items); CE = oral (clinical management)', 'QE = كتابي اختيار من متعدد (~300 سؤال)؛ CE = شفهي (التدبير السريري)'),
          B('Both are written', 'كلاهما كتابي'),
          B('Both are oral', 'كلاهما شفهي')
        ],
        correct: 1,
        exp: B('QE (qualifying) is a written multiple-choice exam (~300 items) testing knowledge; CE (certifying) is an oral exam testing clinical management across 13 areas (12 tested). QE–CE correlation is relatively low.', 'QE (المؤهِّل) امتحانٌ كتابي اختيار من متعدّد (~300 سؤال) يختبر المعرفة؛ وCE (المُعتمِد) امتحانٌ شفهي يختبر التدبير السريري عبر 13 مجالاً (يُختبَر 12). والارتباط بينهما منخفضٌ نسبياً.')
      },
      {
        type: 'صح/خطأ', category: 'الامتحانات',
        q: B('The ABS passing standards are criterion-referenced (absolute), not normative, so the pass rate is not fixed each year.', 'معايير نجاح ABS مرجعية المعيار (مطلقة) لا معيارية المقارنة، فمعدّل النجاح ليس ثابتاً كل عام.'),
        options: [B('True', 'صح'), B('False', 'خطأ')],
        correct: 0,
        exp: B('True. Performance is judged against an absolute criterion of a safe practicing surgeon; pass/fail rates vary by the ability of each year\'s cohort.', 'صح. يُحكَم على الأداء مقابل معيارٍ مطلق لجرّاحٍ ممارسٍ آمن؛ وتتباين معدّلات النجاح/الرسوب بحسب قدرة فوج كل عام.')
      },
      {
        type: 'اختيار من متعدد', category: 'الاعتماد المستمر',
        q: B('Continuous certification (2018) replaced the once-a-decade recertification exam with an assessment that is:', 'استبدل الاعتماد المستمر (2018) امتحان إعادة الاعتماد كل عقدٍ بتقييمٍ هو:'),
        options: [
          B('Closed-book, once a decade', 'مغلق الكتاب، مرّة كل عقد'),
          B('Open-book, formative, every 2 years', 'مفتوح الكتاب، تكويني، كل سنتين'),
          B('Oral, annual', 'شفهي، سنوي'),
          B('Eliminated entirely', 'أُلغي تماماً')
        ],
        correct: 1,
        exp: B('The 2018 redesign made the knowledge assessment open-book, formative ("assessment for learning"), modular, and required every other year, with two attempts and look-up between attempts.', 'جعلت إعادة تصميم 2018 تقييم المعرفة مفتوح الكتاب، تكوينياً («تقييم من أجل التعلّم»)، معيارياً الوحدات، ومطلوباً كل سنتين، مع محاولتين وإمكانية البحث بينهما.')
      },
      {
        type: 'صح/خطأ', category: 'المخرَجات',
        q: B('Board certification has been associated with fewer disciplinary actions, lower malpractice claims, and lower morbidity/mortality (e.g., colon resection).', 'ارتبط الاعتماد البوردي بإجراءاتٍ تأديبية أقل، ودعاوى سوء ممارسةٍ أقل، ومراضة/وفيات أقل (مثل استئصال القولون).'),
        options: [B('True', 'صح'), B('False', 'خطأ')],
        correct: 0,
        exp: B('True. Certification (and passing each exam on the first attempt) correlates with fewer disciplinary actions and malpractice claims, and ABS-certified surgeons had lower M&M in colon resections.', 'صح. يرتبط الاعتماد (واجتياز كل امتحانٍ من المحاولة الأولى) بإجراءاتٍ تأديبية ودعاوى سوء ممارسةٍ أقل، وكان للجرّاحين المعتمَدين من ABS مراضة ووفيات أقل في استئصالات القولون.')
      },
      {
        type: 'اختيار من متعدد', category: 'منح الأهلية',
        q: B('A required process to evaluate a practitioner\'s privilege-specific competence (no exemption for board certification or reputation) is:', 'العملية المطلوبة لتقييم الكفاءة الخاصة بالامتياز للممارس (دون إعفاءٍ للاعتماد البوردي أو السمعة) هي:'),
        options: [
          B('FPPE (Focused Professional Practice Evaluation)', 'FPPE (التقييم المركّز للممارسة المهنية)'),
          B('CME', 'CME'),
          B('OSATS', 'OSATS'),
          B('NOTSS', 'NOTSS')
        ],
        correct: 0,
        exp: B('FPPE is required for all new privileges; it may include proctoring. Case volume (Birkmeyer: inverse volume–mortality relationship in 8 high-risk procedures) is also used as a competence surrogate.', 'يُطلَب FPPE لجميع الامتيازات الجديدة؛ وقد يتضمّن الإشراف. كما يُستخدَم حجم الحالات (Birkmeyer: علاقة عكسية بين الحجم والوفيات في 8 إجراءات عالية الخطورة) كبديلٍ عن الكفاءة.')
      },
      {
        type: 'اختيار من متعدد', category: 'EPAs',
        q: B('How many EPAs did the ABS commit to, and when are EPA evaluations required for ABS exams?', 'كم نشاطاً موثوقاً (EPA) التزم به ABS، ومتى تُطلَب تقييمات EPA لامتحانات ABS؟'),
        options: [
          B('5 EPAs; required in 2020', '5 أنشطة؛ مطلوبة 2020'),
          B('18 EPAs (14 anatomic + 4 general); required starting 2028', '18 نشاطاً (14 تشريحياً + 4 عامة)؛ مطلوبة ابتداءً من 2028'),
          B('10 EPAs; required in 2023', '10 أنشطة؛ مطلوبة 2023'),
          B('25 EPAs; required in 2030', '25 نشاطاً؛ مطلوبة 2030')
        ],
        correct: 1,
        exp: B('After a 2018–2020 pilot of 5 EPAs (>6000 observations, 28 programs), the ABS committed to 18 EPAs (14 anatomic + 4 general) for the class starting 2023; EPA evaluations are required for residents sitting ABS exams from 2028.', 'بعد تجربةٍ رائدة 2018–2020 لـ5 أنشطة (>6000 ملاحظة، 28 برنامجاً)، التزم ABS بـ18 نشاطاً (14 تشريحياً + 4 عامة) لدفعة 2023؛ وتقييمات EPA مطلوبة للمقيمين الذين يخوضون امتحانات ABS من 2028.')
      }
    ]
  };
})();
