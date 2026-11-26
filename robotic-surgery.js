/* ============================================================
   فصل 10 — التطوّرات واعتبارات التدريب في الجراحة الروبوتية
   (Advances and Training Considerations in Robotic Surgery)
   المصدر: Sabiston Textbook of Surgery, 22nd ed., Chapter 10
   المؤلفون: Sarah Hays, Brian Boone, Herbert Zeh, Melissa Hogg
   ------------------------------------------------------------
   وحدة دراسية ثنائية اللغة عالية العائد للبورد — مادة مُعاد صياغتها
   بكلمات المحرّر التعليمية (ليست نسخاً حرفياً للنص الأصلي).
   كل الحقائق/التصنيفات/التجارب/الأرقام مُحافَظٌ عليها كاملةً ودقيقة.
   ============================================================ */
(function () {
  // مساعد ثنائي اللغة لنصوص الأسئلة (لأن مُصيّر الأسئلة لا يمر عبر t())
  function B(en, ar) {
    return '<span class="i18n-en">' + en + '</span><span class="i18n-ar">' + ar + '</span>';
  }

  window.LECTURE_DATA = {
    meta: {
      pageTitle: 'الجراحة الروبوتية: التطوّرات والتدريب — البورد الجراحي',
      title: 'الجراحة الروبوتية: التطوّرات واعتبارات التدريب',
      brand: 'M Y · E X A M S',
      subtitle: 'Robotic Surgery · Sabiston فصل 10 · Hays, Boone, Zeh & Hogg',
      metaItems: [
        { icon: '📖', text: 'فصل 10' },
        { icon: '🤖', text: 'الجراحة بمساعدة الروبوت' },
        { icon: '🌐', text: 'إنكليزي ↔ عربي' },
        { icon: '📊', text: '4 جداول' }
      ],
      footer: {
        brand: 'M Y · E X A M S',
        line1: 'منصة تحضير البورد الجراحي',
        line2: 'المصدر: Sabiston Textbook of Surgery, 22nd ed., Ch. 10 — مادة تعليمية مُعاد صياغتها ثنائية اللغة'
      }
    },

    tabs: [
      { id: 'overview', icon: '🎯', label: { en: 'Overview & Systems', ar: 'نظرة عامة والأنظمة' } },
      { id: 'history', icon: '📜', label: { en: 'History & Platforms', ar: 'التاريخ والمنصّات' } },
      { id: 'adoption', icon: '📈', label: { en: 'Adoption & Cautions', ar: 'الانتشار والتحذيرات' } },
      { id: 'training', icon: '🎓', label: { en: 'Training (IDEAL)', ar: 'التدريب (IDEAL)' } },
      { id: 'operations', icon: '🔧', label: { en: 'Select Operations', ar: 'عمليات مختارة' } },
      { id: 'quiz', icon: '📝', label: { en: 'Question Bank', ar: 'بنك الأسئلة' } }
    ],

    keypoints: {
      center: { en: 'Robotic Surgery — Advances & Training', ar: 'الجراحة الروبوتية — التطوّرات والتدريب' },
      branches: [
        {
          icon: '🧩', title: { en: 'System Types', ar: 'أنواع الأنظمة' },
          items: [
            { en: '3 types: active · semiactive · master-slave (most used)', ar: 'ثلاثة أنواع: فعّال · شبه فعّال · سيّد-تابع (الأكثر استخداماً)' },
            { en: 'Master-slave = no autonomy; translates surgeon hand motion to instruments', ar: 'السيّد-التابع = بلا استقلالية؛ يترجم حركة يد الجرّاح إلى الأدوات' }
          ]
        },
        {
          icon: '📜', title: { en: 'History', ar: 'التاريخ' },
          items: [
            { en: 'Roots: NASA/Stanford + DOD/DARPA (mid-1980s) · PROBOT 1988 · AESOP 1993 → ZEUS', ar: 'الجذور: NASA/ستانفورد + DOD/DARPA (منتصف الثمانينيات) · PROBOT 1988 · AESOP 1993 ← ZEUS' },
            { en: 'da Vinci FDA approval 2000 · Intuitive bought Computer Motion 2003', ar: 'موافقة FDA على da Vinci عام 2000 · استحوذت Intuitive على Computer Motion 2003' }
          ]
        },
        {
          icon: '🤖', title: { en: 'da Vinci Generations', ar: 'أجيال da Vinci' },
          items: [
            { en: '3-arm 2000 → 4-arm 2002 → S 2006 → Si 2009 → Xi 2014 → X 2017 → SP 2018', ar: '٣ أذرع 2000 ← ٤ أذرع 2002 ← S 2006 ← Si 2009 ← Xi 2014 ← X 2017 ← SP 2018' },
            { en: 'SP = single-port: camera + 3 instruments via one port (wristed/elbowed)', ar: 'SP = منفذ مفرد: كاميرا + ٣ أدوات عبر منفذ واحد (معصمية/مرفقية)' }
          ]
        },
        {
          icon: '⚖️', title: { en: 'Pros vs Cons', ar: 'المزايا مقابل العيوب' },
          items: [
            { en: '+ 3D vision, wristed dexterity, tremor filtering, ergonomics', ar: '+ رؤية ثلاثية الأبعاد، براعة معصمية، تصفية الرعشة، إرغونوميا' },
            { en: '− Higher cost, longer OR time, no haptic feedback, no proven long-term superiority over lap', ar: '− كلفة أعلى، وقت عمل أطول، غياب الحس اللمسي، لا تفوّق بعيد المدى مُثبَت على التنظيري' }
          ]
        },
        {
          icon: '🎓', title: { en: 'Training / IDEAL', ar: 'التدريب / IDEAL' },
          items: [
            { en: 'IDEAL: Idea·Development·Exploration·Assessment·Long-term', ar: 'IDEAL: فكرة·تطوير·استكشاف·تقييم·متابعة بعيدة' },
            { en: 'Simulation cut RPD learning curve 80 → 20 cases · need a standardized course (like FLS/FES)', ar: 'المحاكاة خفّضت منحنى تعلّم RPD من 80 إلى 20 حالة · حاجة لمنهج موحّد (مثل FLS/FES)' }
          ]
        },
        {
          icon: '⚠️', title: { en: 'Cautions', ar: 'التحذيرات' },
          items: [
            { en: 'FDA warnings 2019 & 2021 (mastectomy/cancer) · ↑ cost & OR time', ar: 'تحذيرات FDA 2019 و2021 (استئصال الثدي/السرطان) · ↑ الكلفة ووقت العمل' },
            { en: '2023 Medicare: robotic cholecystectomy ↑ bile duct injury vs lap', ar: '2023 Medicare: استئصال المرارة الروبوتي ↑ إصابة الطريق الصفراوي مقابل التنظيري' }
          ]
        }
      ]
    },

    sections: [
      /* ===================== 1) OVERVIEW & SYSTEMS ===================== */
      {
        id: 'overview',
        title: { en: 'Overview & Types of Robotic Systems', ar: 'نظرة عامة وأنواع الأنظمة الروبوتية' },
        intro: { en: 'What robotic surgery adds to minimally invasive surgery, its trade-offs, and the three system architectures.', ar: 'ما الذي تضيفه الجراحة الروبوتية إلى الجراحة قليلة البضع، ومقايضاتها، وبنى الأنظمة الثلاث.' },
        blocks: [
          {
            type: 'paragraph', hy: '★ الإطار العام — عالي العائد',
            html: {
              en: `Since the da Vinci system gained FDA approval in 2000, robotic-assisted surgery has spread across every surgical discipline, with more than 11 million procedures performed worldwide. Conceptually, the robot is an advanced minimally invasive surgery (MIS) platform: it preserves the small-incision benefits of laparoscopy (less pain, less blood loss, shorter stay, faster recovery vs open) while overcoming several laparoscopic limitations.`,
              ar: `منذ حصول نظام da Vinci على موافقة FDA عام 2000، انتشرت الجراحة بمساعدة الروبوت في كل التخصصات الجراحية، بأكثر من 11 مليون إجراء حول العالم. ومفاهيمياً، الروبوت منصّة متقدّمة للجراحة قليلة البضع (MIS): يحافظ على فوائد الشقوق الصغيرة الخاصة بالتنظير (ألم أقل، فقد دم أقل، إقامة أقصر، تعافٍ أسرع مقارنةً بالجراحة المفتوحة) مع تجاوزه عدداً من قيود التنظير.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `The key advantages versus standard laparoscopy are: enhanced three-dimensional visualization, wristed (articulating) instruments that restore intracorporeal dexterity, motion scaling and physiologic tremor filtration, reduced surgeon fatigue, and superior ergonomics. The persistent disadvantages are: higher cost, longer operative times, absence of haptic (tactile) feedback, set-up/docking overhead, and limited access/training. Critically, a robotic approach has not yet demonstrated long-term oncologic or survival superiority over laparoscopy.`,
              ar: `المزايا الرئيسة مقارنةً بالتنظير القياسي هي: رؤية ثلاثية الأبعاد مُحسَّنة، وأدوات معصمية (مفصلية) تُعيد البراعة داخل الجسم، وتصغير الحركة وتصفية الرعشة الفيزيولوجية، وإرهاق أقل للجرّاح، وإرغونوميا أفضل. أما العيوب المستمرّة فهي: كلفة أعلى، وأوقات عمل أطول، وغياب الحس اللمسي، وعبء الإعداد/الإرساء (docking)، ومحدودية الإتاحة والتدريب. والأهم: لم يُثبِت النهج الروبوتي حتى الآن تفوّقاً ورمياً أو في البقيا بعيد المدى على التنظير.`
            }
          },
          {
            type: 'paragraph', hy: '★ أنواع الأنظمة الثلاثة — عالي العائد',
            html: {
              en: `Robotic surgical systems are classified into three architectures based on how much autonomy the machine has relative to the surgeon:`,
              ar: `تُصنَّف الأنظمة الجراحية الروبوتية إلى ثلاث بُنى بحسب مقدار الاستقلالية التي يملكها الجهاز نسبةً إلى الجرّاح:`
            }
          },
          {
            type: 'table', hy: '★ تصنيف الأنظمة الروبوتية — عالي العائد',
            caption: { en: 'Three Types of Robotic Surgical Systems', ar: 'الأنواع الثلاثة للأنظمة الجراحية الروبوتية' },
            headers: [
              { en: 'Type', ar: 'النوع' },
              { en: 'Definition', ar: 'التعريف' },
              { en: 'Example / Note', ar: 'مثال / ملاحظة' }
            ],
            rows: [
              [
                { en: 'Active', ar: 'فعّال (Active)' },
                { en: 'Robot works autonomously, performing preprogrammed tasks while under the surgeon\'s control.', ar: 'يعمل الروبوت باستقلالية مؤدّياً مهامّ مُبرمجة مسبقاً تحت سيطرة الجرّاح.' },
                { en: 'PROBOT (1988, transurethral resection of prostate) — first active system used in humans.', ar: 'PROBOT (1988، استئصال البروستات عبر الإحليل) — أول نظام فعّال يُستخدم في البشر.' }
              ],
              [
                { en: 'Semiactive', ar: 'شبه فعّال (Semiactive)' },
                { en: 'Surgeon-driven elements complete preprogrammed tasks (a hybrid of control and automation).', ar: 'عناصر يقودها الجرّاح تُكمل مهامّ مُبرمجة مسبقاً (مزيج بين التحكّم والأتمتة).' },
                { en: '—', ar: '—' }
              ],
              [
                { en: 'Master-Slave', ar: 'سيّد-تابع (Master-Slave)' },
                { en: 'No preprogrammed/autonomous elements; fully dependent on the surgeon, translating hand movements to the instruments.', ar: 'بلا عناصر مُبرمجة/مستقلة؛ يعتمد كلياً على الجرّاح، ويترجم حركات اليد إلى الأدوات.' },
                { en: 'The most used type today (e.g., the da Vinci system).', ar: 'النوع الأكثر استخداماً اليوم (مثل نظام da Vinci).' }
              ]
            ]
          }
        ]
      },

      /* ===================== 2) HISTORY & PLATFORMS ===================== */
      {
        id: 'history',
        title: { en: 'History & Evolution of Platforms', ar: 'تاريخ المنصّات وتطوّرها' },
        intro: { en: 'From military/NASA origins to the da Vinci generations, the single-port platform, and emerging competitors.', ar: 'من الأصول العسكرية/الفضائية إلى أجيال da Vinci ومنصّة المنفذ المفرد والمنافسين الناشئين.' },
        blocks: [
          {
            type: 'paragraph', hy: '★ أصول الفكرة — عالي العائد',
            html: {
              en: `Like many surgical technologies, robotic surgery grew out of military- and NASA-funded research. In the mid-1980s, the NASA Ames Research Center and Stanford University merged early virtual-reality concepts with surgical robotics; adoption by the Department of Defense (DOD) and DARPA provided crucial early funding. The military appeal was tele-operation: treating critically wounded soldiers on the battlefield while keeping surgeons safe.`,
              ar: `كحال كثير من التقنيات الجراحية، نشأت الجراحة الروبوتية من أبحاث مُموَّلة عسكرياً ومن وكالة الفضاء (NASA). في منتصف الثمانينيات، دمج مركز NASA Ames وجامعة ستانفورد مفاهيم الواقع الافتراضي المبكرة مع الروبوتات الجراحية؛ وكان تبنّي وزارة الدفاع (DOD) ووكالة DARPA حاسماً في التمويل المبكر. وتمثّل الجاذبية العسكرية في التشغيل عن بُعد: علاج الجنود المصابين بحالات حرجة في ساحة المعركة مع إبقاء الجرّاحين بأمان.`
            }
          },
          {
            type: 'paragraph', hy: '★ سلسلة التطوّر التاريخية — عالي العائد',
            html: {
              en: `Key milestones: <strong>1988</strong> — PROBOT (active system) for prostate resection. <strong>1993</strong> — Computer Motion (DARPA-funded) built AESOP (Automated Endoscopic System for Optimal Positioning), the first FDA-approved commercial robotic arm to hold a laparoscope; this evolved into the <strong>ZEUS</strong> system (console + 3 arms). <strong>2001–2002</strong> — the first transatlantic (transoceanic) remote telesurgery, a robotic cholecystectomy, was performed using ZEUS. Meanwhile Intuitive Surgical developed the da Vinci system through the 1990s, obtaining <strong>FDA approval in 2000</strong>; in <strong>2003</strong> Intuitive acquired Computer Motion and came to dominate the field.`,
              ar: `أهم المحطّات: <strong>1988</strong> — PROBOT (نظام فعّال) لاستئصال البروستات. <strong>1993</strong> — طوّرت Computer Motion (بتمويل DARPA) نظام AESOP (نظام تنظيري آلي لتحديد الموضع الأمثل)، وهو أول ذراع روبوتية تجارية مُوافَق عليها من FDA لحمل المنظار؛ وتطوّر لاحقاً إلى نظام <strong>ZEUS</strong> (لوحة تحكّم + 3 أذرع). <strong>2001–2002</strong> — أُجريت أول جراحة عن بُعد عابرة للمحيط (استئصال مرارة روبوتي) باستخدام ZEUS. وفي الأثناء طوّرت Intuitive Surgical نظام da Vinci خلال التسعينيات، وحصلت على <strong>موافقة FDA عام 2000</strong>؛ وفي <strong>2003</strong> استحوذت Intuitive على Computer Motion وسيطرت على المجال.`
            }
          },
          {
            type: 'table', hy: '★ أجيال da Vinci — عالي العائد جداً',
            caption: { en: 'Generations of the da Vinci Surgical System', ar: 'أجيال نظام da Vinci الجراحي' },
            headers: [
              { en: 'Generation / Year', ar: 'الجيل / السنة' },
              { en: 'Key advance', ar: 'التطوّر الرئيس' }
            ],
            rows: [
              [{ en: 'Original (2000)', ar: 'الأصلي (2000)' }, { en: 'Three arms — one endoscope + two instrument arms.', ar: 'ثلاث أذرع — واحدة للمنظار + ذراعان للأدوات.' }],
              [{ en: 'Four-arm (Dec 2002)', ar: 'رباعي الأذرع (كانون الأول 2002)' }, { en: 'Added a fourth arm — less need for an assistant, better exposure.', ar: 'إضافة ذراع رابعة — حاجة أقل لمساعد، وكشف أفضل.' }],
              [{ en: 'da Vinci S (2006)', ar: 'da Vinci S (2006)' }, { en: 'Larger range of motion, longer instruments — multiquadrant abdominal work.', ar: 'مدى حركة أوسع وأدوات أطول — عمل في أرباع البطن المتعدّدة.' }],
              [{ en: 'da Vinci Si (2009)', ar: 'da Vinci Si (2009)' }, { en: 'Better arm manipulation, HD vision, and a SECOND console (key for teaching).', ar: 'تحكّم أفضل بالأذرع، رؤية عالية الوضوح، ولوحة تحكّم ثانية (مهمّة للتعليم).' }],
              [{ en: 'da Vinci Xi (2014)', ar: 'da Vinci Xi (2014)' }, { en: 'Overhead architecture, slimmer arms, guided targeting → single docking for multiquadrant surgery.', ar: 'بنية علوية، أذرع أنحف، وتوجيه مُرشَد ← إرساء مفرد لجراحة الأرباع المتعدّدة.' }],
              [{ en: 'da Vinci X (2017)', ar: 'da Vinci X (2017)' }, { en: 'Entry-level, cheaper alternative to the Xi.', ar: 'نسخة اقتصادية مدخلية، بديل أرخص من Xi.' }],
              [{ en: 'da Vinci SP (2018)', ar: 'da Vinci SP (2018)' }, { en: 'Single Port: one camera + three instruments via a single port, using wristed/elbowed instruments for intracorporeal triangulation. Broader use awaiting FDA approval (as of 2024).', ar: 'منفذ مفرد: كاميرا واحدة + ثلاث أدوات عبر منفذ واحد، بأدوات معصمية/مرفقية لتحقيق التثليث داخل الجسم. التوسّع في الاستخدام بانتظار موافقة FDA (حتى 2024).' }]
            ]
          },
          {
            type: 'info-box', variant: 'default',
            html: {
              en: `<strong>Note:</strong> Despite its higher cost, the Xi has been shown to yield better perioperative outcomes and shorter operative times than the S or Si versions.`,
              ar: `<strong>ملاحظة:</strong> رغم كلفته الأعلى، أظهر Xi مخرَجات أفضل حول العمل الجراحي وأوقات عمل أقصر من نسختَي S أو Si.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `<strong>Emerging competitors</strong> (aiming to break Intuitive's market dominance and drive costs down): Senhance (Asensus Surgical, Durham NC), Versius (CMR, Cambridge UK), Revo-i (Meerecompany, Seoul), Micro Hand S (Tianjin University, China), and — most notably — the Medtronic Hugo RAS (Minneapolis), already used for robotic radical prostatectomy in Europe and South America and seeking US FDA approval (as of 2023).`,
              ar: `<strong>المنافسون الناشئون</strong> (بهدف كسر هيمنة Intuitive وخفض الكلفة): Senhance (شركة Asensus، دورهام)، وVersius (شركة CMR، كامبريدج)، وRevo-i (شركة Meerecompany، سيؤول)، وMicro Hand S (جامعة تيانجين، الصين)، والأبرز نظام Medtronic Hugo RAS (مينيابوليس) الذي استُخدم فعلاً في استئصال البروستات الجذري الروبوتي في أوروبا وأمريكا الجنوبية ويسعى لموافقة FDA الأمريكية (حتى 2023).`
            }
          }
        ]
      },

      /* ===================== 3) ADOPTION & CAUTIONS ===================== */
      {
        id: 'adoption',
        title: { en: 'Adoption, Market & Cautions', ar: 'الانتشار والسوق والتحذيرات' },
        intro: { en: 'How the robot spread by specialty, the scale of the market, and the evidence-based cautions from the surgical community and the FDA.', ar: 'كيف انتشر الروبوت بحسب الاختصاص، وحجم السوق، والتحذيرات المبنيّة على الأدلة من المجتمع الجراحي وFDA.' },
        blocks: [
          {
            type: 'paragraph', hy: '★ مسار الانتشار حسب الاختصاص — عالي العائد',
            html: {
              en: `The first robotic system was intended for cardiac surgery but saw limited acceptance there. Urologists — drawing on their PROBOT experience — instead popularized the da Vinci for radical prostatectomy; today roughly <strong>85% of all radical prostatectomies</strong> are performed robotically, with improved recovery and functional outcomes. Gynecology was the next major adopter (the robot excels deep in the pelvis), followed by general surgeons for complex multiquadrant abdominal operations.`,
              ar: `كان النظام الروبوتي الأول مُوجَّهاً لجراحة القلب لكنه لاقى قبولاً محدوداً هناك. وبدلاً من ذلك، شاع استخدام أطباء المسالك البولية لـ da Vinci في استئصال البروستات الجذري — مستندين إلى خبرتهم مع PROBOT؛ واليوم تُجرى نحو <strong>85% من كل عمليات استئصال البروستات الجذري</strong> روبوتياً، بتعافٍ ومخرَجات وظيفية أفضل. وكانت أمراض النساء المتبنّي الكبير التالي (الروبوت يتفوّق في عمق الحوض)، يليها الجرّاحون العامّون في العمليات البطنية المعقّدة متعدّدة الأرباع.`
            }
          },
          {
            type: 'info-box', variant: 'success',
            html: {
              en: `<strong>Scale of the market (as of December 2022):</strong> over <strong>11 million</strong> robotic surgeries performed worldwide and over <strong>66,000</strong> surgeons trained on the da Vinci system. Robotic surgery is now a billion-dollar industry.`,
              ar: `<strong>حجم السوق (حتى كانون الأول 2022):</strong> أكثر من <strong>11 مليون</strong> جراحة روبوتية حول العالم وأكثر من <strong>66,000</strong> جرّاح مُدرَّب على نظام da Vinci. وصارت الجراحة الروبوتية صناعةً بمليارات الدولارات.`
            }
          },
          {
            type: 'subheading', text: { en: 'Cautions & Controversy', ar: 'التحذيرات والجدل' }
          },
          {
            type: 'paragraph', hy: '★ تحذيرات FDA والأدلة — عالي العائد جداً',
            html: {
              en: `Adoption has outpaced high-level evidence, prompting formal cautions:`,
              ar: `سبق الانتشارُ الأدلةَ العالية المستوى، ما استدعى تحذيرات رسمية:`
            }
          },
          {
            type: 'list', style: 'fancy',
            items: [
              { en: '<strong>2019 FDA warning</strong> against robotic-assisted devices in mastectomy and other cancer surgeries — issued after an RCT showed decreased long-term survival after minimally invasive radical hysterectomy for cervical cancer, plus a lack of cancer-specific data.', ar: '<strong>تحذير FDA عام 2019</strong> ضد الأجهزة بمساعدة الروبوت في استئصال الثدي وسائر جراحات السرطان — صدر بعد تجربة عشوائية مُضبَطة أظهرت تراجع البقيا بعيدة المدى بعد استئصال الرحم الجذري قليل البضع لسرطان عنق الرحم، مع نقص بيانات خاصة بالسرطان.' },
              { en: '<strong>2021 FDA warning</strong> — a second caution specifically against robotic mastectomy.', ar: '<strong>تحذير FDA عام 2021</strong> — تحذير ثانٍ خاصّ ضد استئصال الثدي الروبوتي.' },
              { en: 'As of 2024, <strong>no large-scale trial</strong> shows a long-term outcome benefit of robotic over laparoscopy; many "pro-robotic" studies are small, single-center, and underpowered.', ar: 'حتى 2024، <strong>لا توجد تجربة واسعة النطاق</strong> تُظهِر فائدةً بعيدة المدى للروبوت على التنظير؛ وكثير من الدراسات «المؤيِّدة للروبوت» صغيرة وأحادية المركز وغير كافية القوة الإحصائية.' },
              { en: 'Systematic reviews: <strong>no clear advantage</strong>, but a significant increase in cost and operative duration.', ar: 'المراجعات المنهجية: <strong>لا ميزة واضحة</strong>، لكن زيادة معتدّ بها في الكلفة ومدة العمل الجراحي.' },
              { en: '<strong>2023 Medicare cohort:</strong> robotic cholecystectomy was associated with a significantly HIGHER rate of bile duct injury vs the laparoscopic approach.', ar: '<strong>دراسة أتراب Medicare 2023:</strong> ترافق استئصال المرارة الروبوتي مع معدّل <strong>أعلى</strong> معتدّ به لإصابة الطريق الصفراوي مقارنةً بالنهج التنظيري.' }
            ]
          },
          {
            type: 'paragraph',
            html: {
              en: `The surgical community has therefore argued for caution and better regulation — greater oversight of robotic credentialing and evidence-based insurance coverage — especially where safer minimally invasive alternatives exist. Looking ahead, advancing AI raises unresolved questions of responsibility if the robot performs operations with minimal surgeon input.`,
              ar: `لذلك دعا المجتمع الجراحي إلى الحذر وإلى تنظيم أفضل — رقابة أكبر على منح صلاحيات العمل الروبوتي وتغطية تأمينية مبنيّة على الأدلة — خصوصاً حيث تتوفّر بدائل قليلة البضع أكثر أماناً. واستشرافاً للمستقبل، يطرح تقدّم الذكاء الاصطناعي أسئلةً غير محسومة حول المسؤولية إن أدّى الروبوت العمليات بأقل تدخّل من الجرّاح.`
            }
          }
        ]
      },

      /* ===================== 4) TRAINING (IDEAL) ===================== */
      {
        id: 'training',
        title: { en: 'Training & the IDEAL Framework', ar: 'التدريب وإطار IDEAL' },
        intro: { en: 'How robotic training matured — illustrated by the UPMC hepatopancreatobiliary (HPB) experience mapped onto the IDEAL stages — plus simulation modalities and learning curves.', ar: 'كيف نضج التدريب الروبوتي — موضَّحاً بخبرة UPMC في جراحة الكبد والبنكرياس والصفراء (HPB) مُسقَطةً على مراحل IDEAL — مع أنماط المحاكاة ومنحنيات التعلّم.' },
        blocks: [
          {
            type: 'paragraph', hy: '★ إطار IDEAL — عالي العائد',
            html: {
              en: `The <strong>IDEAL framework</strong> describes the stages a surgical innovation typically passes through and is used here to map the evolution of robotic training. Its five stages are: <strong>I</strong>dea, <strong>D</strong>evelopment, <strong>E</strong>xploration, <strong>A</strong>ssessment, and <strong>L</strong>ong-term study.`,
              ar: `يصف <strong>إطار IDEAL</strong> المراحل التي يمرّ بها الابتكار الجراحي عادةً، ويُستخدَم هنا لتتبّع تطوّر التدريب الروبوتي. ومراحله الخمس هي: الفكرة (Idea)، والتطوير (Development)، والاستكشاف (Exploration)، والتقييم (Assessment)، والدراسة بعيدة المدى (Long-term study).`
            }
          },
          {
            type: 'table', hy: '★ مراحل IDEAL في التدريب الروبوتي — عالي العائد',
            caption: { en: 'The IDEAL Stages Applied to Robotic Training (UPMC HPB experience)', ar: 'مراحل IDEAL مُطبَّقةً على التدريب الروبوتي (خبرة UPMC في HPB)' },
            headers: [
              { en: 'Stage', ar: 'المرحلة' },
              { en: 'What happened', ar: 'ما الذي جرى' }
            ],
            rows: [
              [{ en: '1. Idea', ar: '1. الفكرة' }, { en: 'Early 2000s: robot mostly urology/gynecology. da Vinci S was rudimentary (no HD, no energy devices, no functional 3rd arm, cumbersome docking). First robotic pancreaticoduodenectomy (RPD) at UPMC in 2008; training was industry-driven (a half-day Intuitive course); the first two RPDs were proctored by a gynecologist and took >12 hours.', ar: 'أوائل العقد الأول من الألفين: الروبوت غالباً في المسالك/النساء. كان da Vinci S بدائياً (بلا وضوح عالٍ، بلا أجهزة طاقة، بلا ذراع ثالثة فعّالة، وإرساء مُرهِق). أول استئصال رأس بنكرياس واثنا عشري روبوتي (RPD) في UPMC عام 2008؛ وكان التدريب تقوده الشركة (دورة نصف يوم)؛ وأُجريت أول حالتَي RPD بإشراف طبيب نساء واستغرقتا أكثر من 12 ساعة.' }],
              [{ en: '2a. Development', ar: '2أ. التطوير' }, { en: '2009 da Vinci Si (HD camera, 3rd arm, easier docking, better energy). First 50 cases published; success rested on institutional support, a TEAM approach (two HPB surgeons splitting resection/reconstruction to combat "robot fatigue" from lack of haptics), video review/debriefs, and high case volume.', ar: '2009 da Vinci Si (كاميرا عالية الوضوح، ذراع ثالثة، إرساء أسهل، طاقة أفضل). نُشرت أول 50 حالة؛ واستند النجاح إلى دعم المؤسسة، ونهج الفريق (جرّاحَا HPB يتقاسمان الاستئصال/إعادة البناء لمواجهة «إرهاق الروبوت» الناجم عن غياب الحس اللمسي)، ومراجعة الفيديو/جلسات المراجعة، وحجم حالات مرتفع.' }],
              [{ en: '2b. Exploration', ar: '2ب. الاستكشاف' }, { en: '2013–2018: focus shifted from "can it be done safely?" to "how can it be taught?". Mastery-based learning OUTSIDE the OR was built up: virtual-reality simulation → biotissue inanimate drills → a video library → a transplantable five-step program.', ar: '2013–2018: تحوّل التركيز من «هل يمكن إجراؤها بأمان؟» إلى «كيف تُعلَّم؟». بُني تعلّم قائم على الإتقان <strong>خارج</strong> غرفة العمليات: محاكاة بالواقع الافتراضي ← تمارين على نسيج حيوي جامد ← مكتبة فيديو ← برنامج من خمس خطوات قابل للنقل.' }],
              [{ en: '3. Assessment & Training', ar: '3. التقييم والتدريب' }, { en: 'Fellowship programs adopted robotic algorithms. Modalities: animate (virtual) simulation on the console, inanimate (biotissue) drills (suturing/knot-tying; complex anastomoses), and video review. The DUAL console lets the attending take over/assist seamlessly. After comprehensive fellowship training, the learning curve is nearly negligible.', ar: 'تبنّت برامج الزمالة خوارزميات روبوتية. الأنماط: محاكاة افتراضية على لوحة التحكّم، وتمارين على نسيج جامد (خياطة/عقد؛ مفاغرات معقّدة)، ومراجعة الفيديو. وتتيح لوحة التحكّم <strong>المزدوجة</strong> للأستاذ تسلّم العمل/المساعدة بسلاسة. وبعد تدريب زمالة شامل يصبح منحنى التعلّم شبه مُهمَل.' }],
              [{ en: '4. Long-term & Sustainability', ar: '4. بعيدة المدى والاستدامة' }, { en: 'Expansion to bread-and-butter cases and to residents. Concern: rising robotic use may cut resident case volume (residents often relegated to bedside). Standardization across programs is lacking — a standardized course akin to FLS (Fundamentals of Laparoscopic Surgery) and FES (Fundamentals of Endoscopic Surgery) is the logical next step.', ar: 'التوسّع إلى الحالات الاعتيادية وإلى الأطباء المقيمين. القلق: قد يقلّص الاستخدام الروبوتي المتزايد حجم حالات المقيمين (يُحال المقيم غالباً إلى جانب السرير). ويغيب التوحيد بين البرامج — والخطوة المنطقية التالية منهج موحّد شبيه بـ FLS (أساسيات الجراحة التنظيرية) وFES (أساسيات التنظير الداخلي).' }]
            ]
          },
          {
            type: 'info-box', variant: 'success',
            html: {
              en: `<strong>★ Landmark number:</strong> Simulation-based training shortened the RPD learning curve from <strong>80 cases → 20 cases</strong>, moving robotic education beyond the old "see one, do one, teach one" paradigm.`,
              ar: `<strong>★ رقم مفصلي:</strong> خفّض التدريب القائم على المحاكاة منحنى تعلّم RPD من <strong>80 حالة ← 20 حالة</strong>، ناقلاً التعليم الروبوتي إلى ما بعد نموذج «شاهد واحدة، نفّذ واحدة، علّم واحدة».`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `<strong>Future direction — perfused cadaver models:</strong> unlike traditional formaldehyde-fixed/frozen cadavers (stiff, unrealistic, loss of dissection planes), perfused cadavers are never frozen or embalmed, giving realistic tissue planes, pulsatile arteries, and full veins. This uniquely allows the console surgeon, bedside assistant, and team to rehearse hemorrhage control for complex procedures — a critical need for new adopters.`,
              ar: `<strong>اتجاه مستقبلي — نماذج الجثث المُرَوّاة (perfused):</strong> خلافاً للجثث التقليدية المُثبَّتة بالفورمالين/المجمَّدة (متيبّسة، غير واقعية، فقدان مستويات التشريح)، لا تُجمَّد الجثث المُرَوّاة ولا تُحنَّط، فتوفّر مستويات نسيجية واقعية وشرايين نابضة وأوردة ممتلئة. وهذا يتيح فريداً لجرّاح لوحة التحكّم ومساعد جانب السرير والفريق التدرّب على السيطرة على النزف في الإجراءات المعقّدة — وهي حاجة حرجة للمتبنّين الجدد.`
            }
          }
        ]
      },

      /* ===================== 5) SELECT ROBOTIC OPERATIONS ===================== */
      {
        id: 'operations',
        title: { en: 'Current Status of Select Robotic Operations', ar: 'الوضع الحالي لعمليات روبوتية مختارة' },
        intro: { en: 'A procedure-by-procedure tour of the key trials and outcomes across general surgery — hernia, gastric, bariatric, pancreatic, liver, colorectal, breast, and endocrine.', ar: 'جولة إجراءً بإجراء على أهم التجارب والمخرَجات في الجراحة العامة — الفتق، المعدة، البدانة، البنكرياس، الكبد، القولون والمستقيم، الثدي، والغدد الصمّ.' },
        blocks: [
          {
            type: 'paragraph', hy: '★ خلاصة الأدلة — عالي العائد جداً',
            html: {
              en: `Across most general-surgery procedures, the recurring pattern is: the robot is <em>safe and feasible</em> with comparable oncologic outcomes, but it consistently costs more and takes longer than laparoscopy, and rarely shows a clear long-term benefit. A few exceptions (e.g., rectal cancer, ventral hernia recurrence) hint at possible robotic advantages. The summary table below captures the high-yield trials and numbers.`,
              ar: `عبر معظم إجراءات الجراحة العامة، النمط المتكرّر هو: الروبوت <em>آمن وقابل للتطبيق</em> بمخرَجات ورمية مماثلة، لكنه باستمرار أعلى كلفةً وأطول وقتاً من التنظير، ونادراً ما يُظهِر فائدةً واضحة بعيدة المدى. وتلمّح استثناءات قليلة (مثل سرطان المستقيم، ونكس الفتق البطني) إلى مزايا روبوتية محتملة. ويلخّص الجدول أدناه التجارب والأرقام عالية العائد.`
            }
          },
          {
            type: 'table', hy: '★ جدول خلاصة الأدلة للعمليات الروبوتية — عالي العائد جداً',
            caption: { en: 'Evidence Summary — Select Robotic Operations', ar: 'خلاصة الأدلة — عمليات روبوتية مختارة' },
            headers: [
              { en: 'Procedure', ar: 'الإجراء' },
              { en: 'Key trials / data', ar: 'أهم التجارب / البيانات' },
              { en: 'Bottom line', ar: 'الخلاصة' }
            ],
            rows: [
              [
                { en: 'Ventral hernia (RVHR)', ar: 'الفتق البطني (RVHR)' },
                { en: `<strong>PROVE-IT</strong> RCT: robotic longer OR (146 vs 94 min), higher cost, no difference in pain/LOS/same-day discharge/complications. A separate multicenter RCT: no 90-day difference, but at 2 years LVHR had higher recurrence (P=0.019).`, ar: `تجربة <strong>PROVE-IT</strong>: الروبوتي أطول وقتاً (146 مقابل 94 دقيقة)، أعلى كلفة، بلا فرق في الألم/الإقامة/الخروج بنفس اليوم/المضاعفات. وتجربة متعدّدة المراكز منفصلة: بلا فرق في 90 يوماً، لكن عند سنتين كان نكس الفتق أعلى في LVHR (P=0.019).` },
                { en: 'No short-term benefit; possible lower long-term recurrence.', ar: 'لا فائدة قصيرة المدى؛ احتمال نكس أقلّ بعيد المدى.' }
              ],
              [
                { en: 'Inguinal hernia (RIHR)', ar: 'الفتق الأربي (RIHR)' },
                { en: `Statewide use rose from 0.7% → 28.8% (2012–2018). <strong>RIVAL</strong> RCT: no clinical difference vs lap, but longer OR, higher cost, and high surgeon frustration. Prospective Hernia Study: less pain medication and faster functional recovery (3 vs 4 days) vs open.`, ar: `ارتفع الاستخدام من 0.7% ← 28.8% (2012–2018). تجربة <strong>RIVAL</strong>: بلا فرق سريري عن التنظير، لكن وقت أطول وكلفة أعلى وإحباط أكبر للجرّاح. ودراسة الفتق المستقبلية: مسكّنات أقل وتعافٍ وظيفي أسرع (3 مقابل 4 أيام) مقابل المفتوح.` },
                { en: 'No clear benefit for the straightforward hernia.', ar: 'لا فائدة واضحة في الفتق البسيط.' }
              ],
              [
                { en: 'Gastrectomy (RG)', ar: 'استئصال المعدة (RG)' },
                { en: `Mostly Asian trials. RCT (RDG vs LDG): lower morbidity (9.2% vs 17.6%), more lymph nodes, faster recovery, earlier adjuvant chemo. Japan RCT: fewer complications (8.8% vs 19.7%). NCDB: higher LN yield and R0 vs open/lap.`, ar: `أغلب التجارب آسيوية. RCT (RDG مقابل LDG): مراضة أقل (9.2% مقابل 17.6%)، عقد لمفية أكثر، تعافٍ أسرع، وبدء كيماوي مساعد أبكر. تجربة يابانية: مضاعفات أقل (8.8% مقابل 19.7%). NCDB: حصاد عقد أعلى وR0 أعلى من المفتوح/التنظيري.` },
                { en: 'Better perioperative outcomes; long-term oncologic data lacking.', ar: 'مخرَجات حول-عملية أفضل؛ تنقص بيانات ورمية بعيدة المدى.' }
              ],
              [
                { en: 'Bariatric surgery', ar: 'جراحة البدانة' },
                { en: `<12% of primary bariatric ops were robotic in 2021; no RCTs. Review of 571,417 patients: robotic RYGB had less bleeding and fewer complications, but robotic sleeve gastrectomy had higher leak, readmission, and reintervention rates.`, ar: `أقل من 12% من عمليات البدانة الأولية كانت روبوتية في 2021؛ لا تجارب عشوائية. مراجعة 571,417 مريضاً: تحويل المجرى الروبوتي (RYGB) نزف أقل ومضاعفات أقل، لكن تكميم المعدة الروبوتي تسريب وإعادة قبول وإعادة تدخّل أعلى.` },
                { en: 'Mixed signal; low-level evidence overall.', ar: 'إشارة مختلطة؛ أدلة منخفضة المستوى عموماً.' }
              ],
              [
                { en: 'Distal pancreatectomy (RDP)', ar: 'استئصال البنكرياس القاصي (RDP)' },
                { en: `<strong>LEOPARD</strong> (2019) and <strong>DIPLOMA</strong> (2023): minimally invasive distal pancreatectomy (MIDP) noninferior to open — R0 73% vs 69%, LN 22 vs 23, equivalent recurrence. NCDB (PDAC): RDP higher LN (17 vs 15) and better median OS (35.3 vs 24.9 months).`, ar: `<strong>LEOPARD</strong> (2019) و<strong>DIPLOMA</strong> (2023): الاستئصال القاصي قليل البضع (MIDP) غير أدنى من المفتوح — R0 بنسبة 73% مقابل 69%، عقد 22 مقابل 23، نكس مكافئ. NCDB (سرطان غدّي قنوي): RDP عقد أعلى (17 مقابل 15) وبقيا وسطية أفضل (35.3 مقابل 24.9 شهراً).` },
                { en: 'MIDP well-supported; RDP-specific numbers still limited.', ar: 'MIDP مدعوم جيداً؛ أرقام RDP الخاصة لا تزال محدودة.' }
              ],
              [
                { en: 'Pancreaticoduodenectomy (RPD)', ar: 'استئصال رأس البنكرياس (RPD)' },
                { en: `vs open (OPD): longer OR time but lower blood loss, shorter LOS, often more LN, equivalent R0. Conversion 4.1% (high-volume) to 15–20% (low-volume). The <strong>LEOPARD-2</strong> (laparoscopic) trial was stopped early — 90-day mortality 10% (LPD) vs 2% (OPD).`, ar: `مقابل المفتوح (OPD): وقت أطول لكن فقد دم أقل، إقامة أقصر، عقد أكثر غالباً، وR0 مكافئ. التحويل 4.1% (مراكز عالية الحجم) إلى 15–20% (متوسطة/منخفضة). أُوقفت تجربة <strong>LEOPARD-2</strong> (التنظيرية) مبكراً — وفيات 90 يوماً 10% (LPD) مقابل 2% (OPD).` },
                { en: 'OPD remains standard; RPD promising at high-volume centers.', ar: 'يبقى OPD المعيار؛ وRPD واعد في المراكز عالية الحجم.' }
              ],
              [
                { en: 'Liver resection', ar: 'استئصال الكبد' },
                { en: `vs open: equivalent overall survival, shorter LOS, lower severe complications. The 2023 International Consensus Guidelines deem robotic safe/feasible for minor & major hepatectomy, HCC, colorectal liver metastases, and living-donor hepatectomy. No RCT vs open/lap for primary liver cancer (2024).`, ar: `مقابل المفتوح: بقيا إجمالية مكافئة، إقامة أقصر، مضاعفات شديدة أقل. وإرشادات التوافق الدولية 2023 تعدّ الروبوتي آمناً/قابلاً للتطبيق لاستئصال الكبد الصغير والكبير، وسرطانة الخلايا الكبدية، والنقائل الكبدية القولونية، واستئصال المتبرّع الحي. لا RCT مقابل المفتوح/التنظيري لسرطان الكبد الأولي (2024).` },
                { en: 'Safe alternative; randomized data still needed.', ar: 'بديل آمن؛ ما زالت البيانات العشوائية مطلوبة.' }
              ],
              [
                { en: 'Colectomy (RC)', ar: 'استئصال القولون (RC)' },
                { en: `RCT (right-colon cancer): no difference in 5-year DFS/survival; robot longer OR (195 vs 129 min) and costlier ($12,235 vs $10,319). NSQIP: higher rate of "textbook outcome" with RC. The Xi (2014) enabled easier multiquadrant work.`, ar: `RCT (سرطان القولون الأيمن): بلا فرق في البقيا الخالية من المرض/الكلية عند 5 سنوات؛ الروبوت أطول وقتاً (195 مقابل 129 دقيقة) وأعلى كلفة (12,235$ مقابل 10,319$). NSQIP: معدّل أعلى لـ«المخرَج المثالي» مع RC. وأتاح Xi (2014) عملاً أسهل متعدّد الأرباع.` },
                { en: 'Equivalent oncology; added cost without clear benefit.', ar: 'أورام مكافئة؛ كلفة إضافية بلا فائدة واضحة.' }
              ],
              [
                { en: 'Rectal — LAR + TME (rTME)', ar: 'المستقيم — LAR + TME (rTME)' },
                { en: `Learning curve far shorter than laparoscopic TME (~25 vs >150 cases). <strong>ROLARR</strong> (2017): safe but not superior to laparoscopy. <strong>REAL</strong> (China, 1240 pts): robotic lower positive margin (4% vs 7.2%), higher complete resection (95.4% vs 91.8%), fewer complications, shorter LOS.`, ar: `منحنى تعلّم أقصر بكثير من TME التنظيري (~25 مقابل >150 حالة). <strong>ROLARR</strong> (2017): آمن لكن غير متفوّق على التنظير. <strong>REAL</strong> (الصين، 1240 مريضاً): الروبوتي هامش إيجابي أقل (4% مقابل 7.2%)، استئصال تامّ أعلى (95.4% مقابل 91.8%)، مضاعفات أقل، إقامة أقصر.` },
                { en: 'Gaining traction; shortest learning curve; one large RCT shows oncologic edge.', ar: 'يكتسب زخماً؛ أقصر منحنى تعلّم؛ تجربة كبيرة تُظهِر أفضلية ورمية.' }
              ],
              [
                { en: 'Nipple-sparing mastectomy (rNSM)', ar: 'استئصال الثدي المُبقي للحلمة (rNSM)' },
                { en: `First described 2015; FDA warnings stalled US adoption. First RCT (Italy, 2022): longer OR time, no difference in complications or local recurrence, and higher patient satisfaction/quality of life.`, ar: `وُصف أول مرة 2015؛ وأوقفت تحذيرات FDA انتشاره في الولايات المتحدة. أول RCT (إيطاليا، 2022): وقت أطول، بلا فرق في المضاعفات أو النكس الموضعي، ورضا/جودة حياة أعلى للمريضة.` },
                { en: 'Cosmetic/QoL benefit; long-term oncologic data awaited.', ar: 'فائدة تجميلية/جودة حياة؛ تُنتظَر البيانات الورمية بعيدة المدى.' }
              ],
              [
                { en: 'Thyroidectomy (remote access)', ar: 'استئصال الدرق (وصول بعيد)' },
                { en: `"Scarless" remote-access approaches (axillary, anterior/breast, retroauricular, transoral) avoid the neck incision. First robotic (transaxillary) 2009. Open has more LN examined and shorter OR, but no increase in complications with robotic. Transoral is most popular: TOETVA (cheaper, no robot) vs TORT (better visualization).`, ar: `نُهُج الوصول البعيد «بلا ندبة» (إبطي، أمامي/ثديي، خلف-أُذني، عبر الفم) تتجنّب شقّ العنق. أول روبوتي (عبر الإبط) 2009. المفتوح عقد أكثر ووقت أقصر، لكن بلا زيادة مضاعفات مع الروبوتي. والعبر-فموي الأشيع: TOETVA (أرخص، بلا روبوت) مقابل TORT (رؤية أفضل).` },
                { en: 'Safe/feasible in thyroid cancer; cosmetic driver.', ar: 'آمن/قابل للتطبيق في سرطان الدرق؛ الدافع تجميلي.' }
              ]
            ]
          },
          {
            type: 'subheading', text: { en: 'Hernia, Gastric & Bariatric — notes', ar: 'الفتق والمعدة والبدانة — ملاحظات' }
          },
          {
            type: 'paragraph',
            html: {
              en: `Robotic ventral hernia repair (RVHR) leverages wristed instruments to close fascial defects, suture mesh, and close the peritoneum over the mesh — ergonomic gains the laparoscopic approach struggles with. For inguinal repair, the robot earned its place largely through urologists doing concurrent repairs during prostatectomy. In gastric cancer (the 3rd leading cause of cancer death), en bloc resection is required for cure; robotic gastrectomy shows better short-term outcomes mainly in Asian trials. Bariatric surgery (the four classic procedures: RYGB, sleeve gastrectomy, adjustable band, and biliopancreatic diversion with duodenal switch) is the most effective durable treatment for obesity, but robotic data remain weak.`,
              ar: `يستثمر إصلاح الفتق البطني الروبوتي (RVHR) الأدوات المعصمية لإغلاق عيوب اللفافة، وخياطة الشبكة، وإغلاق البريتوان فوقها — وهي مكاسب إرغونومية يصعب تحقيقها تنظيرياً. أما الفتق الأربي فاكتسب الروبوت فيه مكانه أساساً عبر إصلاح أطباء المسالك له أثناء استئصال البروستات. وفي سرطان المعدة (ثالث أسباب الوفاة السرطانية) يلزم الاستئصال الكتلي للشفاء؛ ويُظهِر الاستئصال الروبوتي مخرَجات قصيرة المدى أفضل في التجارب الآسيوية أساساً. وجراحة البدانة (الإجراءات الأربعة الكلاسيكية: تحويل المجرى RYGB، تكميم المعدة، الرباط القابل للتعديل، والتحويل الصفراوي البنكرياسي مع التبديل الاثني عشري) هي العلاج الأكثر فعاليةً ودواماً للبدانة، لكن بياناتها الروبوتية تبقى ضعيفة.`
            }
          },
          {
            type: 'subheading', text: { en: 'Pancreatic, Liver & Colorectal — notes', ar: 'البنكرياس والكبد والقولون والمستقيم — ملاحظات' }
          },
          {
            type: 'paragraph',
            html: {
              en: `Pancreatic resections are among the most technically demanding abdominal operations; under 15% are done minimally invasively (vascular control and high conversion are barriers). The robot's single biggest advantage in pancreaticoduodenectomy is a markedly LOWER conversion rate vs laparoscopy. In colorectal work, the robot's value is clearest in the pelvis: robotic total mesorectal excision (rTME) has a much shorter learning curve (~25 cases) than laparoscopic TME (>150 cases), and one large Chinese RCT (REAL) was the first to show an oncologic and recovery advantage over laparoscopy.`,
              ar: `استئصالات البنكرياس من أصعب العمليات البطنية تقنياً؛ وأقل من 15% منها قليلة البضع (التحكّم الوعائي وارتفاع التحويل عائقان). وأكبر ميزة منفردة للروبوت في استئصال رأس البنكرياس هي معدّل تحويل <strong>أقل</strong> بوضوح مقابل التنظير. وفي القولون والمستقيم تتجلّى قيمة الروبوت في الحوض: فاستئصال الميزوريكتوم التامّ الروبوتي (rTME) منحنى تعلّمه أقصر بكثير (~25 حالة) من التنظيري (>150 حالة)، وكانت تجربة صينية كبيرة (REAL) أول من أظهر أفضليةً ورمية وفي التعافي على التنظير.`
            }
          },
          {
            type: 'subheading', text: { en: 'Breast & Endocrine — notes', ar: 'الثدي والغدد الصمّ — ملاحظات' }
          },
          {
            type: 'paragraph',
            html: {
              en: `Robotic nipple-sparing mastectomy (rNSM) improves visualization and retraction during a cosmetically demanding operation, but FDA warnings have specifically stalled its US adoption. In endocrine surgery, the driver is cosmesis: remote-access ("scarless") thyroidectomy avoids the central neck scar, with the transoral approaches (endoscopic TOETVA and robotic TORT) now most popular. Across both, the robot is safe and feasible, but large RCTs comparing approaches and long-term oncologic outcomes are still needed.`,
              ar: `يحسّن استئصال الثدي المُبقي للحلمة الروبوتي (rNSM) الرؤية والتبعيد في عملية صعبة تجميلياً، لكن تحذيرات FDA أوقفت انتشاره تحديداً في الولايات المتحدة. وفي جراحة الغدد الصمّ الدافع تجميلي: فاستئصال الدرق بالوصول البعيد («بلا ندبة») يتجنّب ندبة العنق المركزية، وصارت النُّهُج العبر-فموية (التنظيري TOETVA والروبوتي TORT) الأشيع. وفي كليهما الروبوت آمن وقابل للتطبيق، لكن ما زالت التجارب العشوائية الكبيرة المقارِنة للنُّهُج وللمخرَجات الورمية بعيدة المدى مطلوبة.`
            }
          },
          {
            type: 'info-box', variant: 'default',
            html: {
              en: `<strong>Conclusion / future:</strong> The robot's first decade was slow and contested; the second defied expectations and reshaped general surgery's repertoire. The unresolved debate centers on high cost, longer operative times, and unproven long-term benefit. The path forward emphasizes a standardized robotic curriculum (with procedure-specific mastery pathways), cost containment, sustainability, and comparative-effectiveness research — with healthy industry competition that keeps surgeon input and training central.`,
              ar: `<strong>الخلاصة / المستقبل:</strong> كان عقد الروبوت الأول بطيئاً ومثار جدل؛ أما الثاني فتجاوز التوقّعات وأعاد تشكيل ذخيرة الجراحة العامة. ويتمحور الجدل غير المحسوم حول الكلفة العالية وأوقات العمل الأطول والفائدة بعيدة المدى غير المُثبَتة. ويشدّد الطريق إلى الأمام على منهج روبوتي موحّد (مع مسارات إتقان خاصة بكل إجراء)، واحتواء الكلفة، والاستدامة، وأبحاث الفعالية المقارِنة — مع منافسة صناعية صحية تُبقي رأي الجرّاح والتدريب في الصميم.`
            }
          }
        ]
      }
    ],

    quizMeta: {
      title: 'بنك الأسئلة — الجراحة الروبوتية',
      intro: 'أسئلة عالية العائد من الفصل (الأنظمة، التاريخ، الأجيال، الانتشار والتحذيرات، التدريب/IDEAL، العمليات والتجارب). بدّل اللغة من الأعلى.'
    },

    quiz: [
      {
        type: 'اختيار من متعدد', category: 'الأنظمة',
        q: B('Which type of robotic surgical system is the most commonly used today?',
             'أي نوع من الأنظمة الجراحية الروبوتية هو الأكثر استخداماً اليوم؟'),
        options: [
          B('Active', 'الفعّال (Active)'),
          B('Semiactive', 'شبه الفعّال (Semiactive)'),
          B('Master-slave', 'السيّد-التابع (Master-slave)'),
          B('Fully autonomous', 'المستقلّ بالكامل')
        ],
        correct: 2,
        exp: B('The master-slave system has no preprogrammed/autonomous elements and depends entirely on the surgeon, translating hand movements to the instruments (e.g., da Vinci). The active system (e.g., PROBOT, 1988) performs preprogrammed tasks.',
               'نظام السيّد-التابع بلا عناصر مُبرمَجة/مستقلة ويعتمد كلياً على الجرّاح، مترجِماً حركات اليد إلى الأدوات (مثل da Vinci). أما النظام الفعّال (مثل PROBOT 1988) فيؤدّي مهامّ مُبرمَجة مسبقاً.')
      },
      {
        type: 'اختيار من متعدد', category: 'التاريخ',
        q: B('What was AESOP (1993), the first FDA-approved commercial surgical robot?',
             'ما هو AESOP (1993)، أول روبوت جراحي تجاري مُوافَق عليه من FDA؟'),
        options: [
          B('A master-slave operating console', 'لوحة تحكّم سيّد-تابع للعمل الجراحي'),
          B('A robotic arm to hold/position the laparoscope', 'ذراع روبوتية لحمل/توضيع المنظار'),
          B('A single-port platform', 'منصّة منفذ مفرد'),
          B('A prostate-resection robot', 'روبوت لاستئصال البروستات')
        ],
        correct: 1,
        exp: B('AESOP (Automated Endoscopic System for Optimal Positioning), by Computer Motion with DARPA funding, was the first FDA-approved commercial robotic arm designed to hold a laparoscope; it evolved into the ZEUS system. The prostate-resection robot was PROBOT (1988).',
               'AESOP (نظام تنظيري آلي لتحديد الموضع الأمثل)، من Computer Motion بتمويل DARPA، كان أول ذراع روبوتية تجارية مُوافَق عليها من FDA لحمل المنظار؛ وتطوّر إلى نظام ZEUS. أما روبوت استئصال البروستات فهو PROBOT (1988).')
      },
      {
        type: 'اختيار من متعدد', category: 'التاريخ',
        q: B('In what year did the da Vinci Surgical System obtain FDA approval?',
             'في أي عام حصل نظام da Vinci الجراحي على موافقة FDA؟'),
        options: [
          B('1993', '1993'),
          B('2000', '2000'),
          B('2006', '2006'),
          B('2014', '2014')
        ],
        correct: 1,
        exp: B('da Vinci obtained FDA approval in 2000. In 2003 Intuitive Surgical acquired Computer Motion and came to dominate robotic surgery.',
               'حصل da Vinci على موافقة FDA عام 2000. وفي 2003 استحوذت Intuitive Surgical على Computer Motion وسيطرت على الجراحة الروبوتية.')
      },
      {
        type: 'اختيار من متعدد', category: 'الأجيال',
        q: B('Which da Vinci generation introduced the second surgeon console (greatly improving teaching)?',
             'أي جيل من da Vinci أدخل لوحة التحكّم الثانية للجرّاح (وحسّن التعليم كثيراً)؟'),
        options: [
          B('da Vinci S (2006)', 'da Vinci S (2006)'),
          B('da Vinci Si (2009)', 'da Vinci Si (2009)'),
          B('da Vinci Xi (2014)', 'da Vinci Xi (2014)'),
          B('da Vinci SP (2018)', 'da Vinci SP (2018)')
        ],
        correct: 1,
        exp: B('The da Vinci Si (2009) added high-definition vision, improved arm manipulation, and a second console — key for trainee teaching. The Xi (2014) added overhead architecture and single docking; the SP (2018) is the single-port platform.',
               'أضاف da Vinci Si (2009) رؤيةً عالية الوضوح وتحكّماً أفضل بالأذرع ولوحة تحكّم ثانية — وهي مفتاح تعليم المتدرّبين. وأضاف Xi (2014) البنية العلوية والإرساء المفرد؛ وSP (2018) هو منصّة المنفذ المفرد.')
      },
      {
        type: 'اختيار من متعدد', category: 'الأجيال',
        q: B('The da Vinci SP (single-port) platform allows insertion of how many instruments plus a camera through one port?',
             'منصّة da Vinci SP (المنفذ المفرد) تسمح بإدخال كم أداة بالإضافة إلى الكاميرا عبر منفذ واحد؟'),
        options: [
          B('One instrument', 'أداة واحدة'),
          B('Two instruments', 'أداتان'),
          B('Three instruments', 'ثلاث أدوات'),
          B('Five instruments', 'خمس أدوات')
        ],
        correct: 2,
        exp: B('The SP introduces a camera plus THREE instruments through a single port, using wristed and elbowed instruments for intracorporeal triangulation. Broader use was awaiting FDA approval as of 2024.',
               'يُدخِل SP كاميرا بالإضافة إلى <strong>ثلاث</strong> أدوات عبر منفذ واحد، مستخدِماً أدوات معصمية ومرفقية لتحقيق التثليث داخل الجسم. وكان التوسّع في استخدامه بانتظار موافقة FDA حتى 2024.')
      },
      {
        type: 'اختيار من متعدد', category: 'الانتشار',
        q: B('Approximately what proportion of radical prostatectomies are now performed robotically?',
             'ما هي تقريباً نسبة عمليات استئصال البروستات الجذري التي تُجرى الآن روبوتياً؟'),
        options: [
          B('~25%', 'نحو 25%'),
          B('~50%', 'نحو 50%'),
          B('~85%', 'نحو 85%'),
          B('~99%', 'نحو 99%')
        ],
        correct: 2,
        exp: B('About 85% of radical prostatectomies are now performed robotically. Urologists (building on the PROBOT experience) popularized the da Vinci for prostatectomy; gynecology was the next big adopter.',
               'نحو 85% من عمليات استئصال البروستات الجذري تُجرى الآن روبوتياً. وقد شاع استخدام أطباء المسالك (مستندين إلى خبرة PROBOT) لـ da Vinci في استئصال البروستات؛ وكانت أمراض النساء المتبنّي الكبير التالي.')
      },
      {
        type: 'اختيار من متعدد', category: 'التحذيرات',
        q: B('The 2019 FDA warning against robotic devices in cancer surgery was largely prompted by poor outcomes in which procedure?',
             'تحذير FDA عام 2019 ضد الأجهزة الروبوتية في جراحة السرطان استند أساساً إلى مخرَجات سيئة في أي عملية؟'),
        options: [
          B('Radical prostatectomy', 'استئصال البروستات الجذري'),
          B('Minimally invasive radical hysterectomy for cervical cancer', 'استئصال الرحم الجذري قليل البضع لسرطان عنق الرحم'),
          B('Robotic cholecystectomy', 'استئصال المرارة الروبوتي'),
          B('Robotic thyroidectomy', 'استئصال الدرق الروبوتي')
        ],
        correct: 1,
        exp: B('An RCT showed decreased long-term survival after minimally invasive (incl. robotic) radical hysterectomy for cervical cancer, prompting the 2019 FDA caution against robotic devices for mastectomy/cancer surgery; a second warning against robotic mastectomy followed in 2021.',
               'أظهرت تجربة عشوائية مُضبَطة تراجع البقيا بعيدة المدى بعد استئصال الرحم الجذري قليل البضع (شاملاً الروبوتي) لسرطان عنق الرحم، ما استدعى تحذير FDA عام 2019 ضد الأجهزة الروبوتية في استئصال الثدي/جراحة السرطان؛ وتلاه تحذير ثانٍ ضد استئصال الثدي الروبوتي عام 2021.')
      },
      {
        type: 'اختيار من متعدد', category: 'التحذيرات',
        q: B('A 2023 Medicare cohort found robotic cholecystectomy was associated with a higher rate of which complication vs laparoscopy?',
             'وجدت دراسة أتراب Medicare عام 2023 أن استئصال المرارة الروبوتي ترافق مع معدّل أعلى لأي مضاعفة مقارنةً بالتنظير؟'),
        options: [
          B('Surgical site infection', 'انتان موضع العمل الجراحي'),
          B('Bile duct injury', 'إصابة الطريق الصفراوي'),
          B('Postoperative bleeding', 'النزف بعد العمل'),
          B('Incisional hernia', 'فتق الشق الجراحي')
        ],
        correct: 1,
        exp: B('The 2023 Medicare cohort showed a significantly higher rate of bile duct injury with robotic vs laparoscopic cholecystectomy — a key argument for caution when safer minimally invasive alternatives exist.',
               'أظهرت دراسة أتراب Medicare 2023 معدّلاً أعلى معتدّاً به لإصابة الطريق الصفراوي مع استئصال المرارة الروبوتي مقابل التنظيري — وهي حجّة محورية للحذر حين تتوفّر بدائل قليلة البضع أكثر أماناً.')
      },
      {
        type: 'اختيار من متعدد', category: 'التدريب',
        q: B('What do the five stages of the IDEAL framework stand for?',
             'ماذا تمثّل المراحل الخمس في إطار IDEAL؟'),
        options: [
          B('Idea, Development, Exploration, Assessment, Long-term study', 'الفكرة، التطوير، الاستكشاف، التقييم، الدراسة بعيدة المدى'),
          B('Innovation, Design, Education, Application, Learning', 'الابتكار، التصميم، التعليم، التطبيق، التعلّم'),
          B('Identify, Define, Evaluate, Adapt, Launch', 'التحديد، التعريف، التقييم، التكيّف، الإطلاق'),
          B('Initiate, Develop, Establish, Audit, License', 'البدء، التطوير، الترسيخ، التدقيق، الترخيص')
        ],
        correct: 0,
        exp: B('IDEAL = Idea, Development, Exploration, Assessment, Long-term study — a framework describing the stages of surgical innovation, here mapped to the evolution of robotic training.',
               'IDEAL = الفكرة، التطوير، الاستكشاف، التقييم، الدراسة بعيدة المدى — إطار يصف مراحل الابتكار الجراحي، مُسقَط هنا على تطوّر التدريب الروبوتي.')
      },
      {
        type: 'اختيار من متعدد', category: 'التدريب',
        q: B('Simulation-based training reduced the learning curve for robotic pancreaticoduodenectomy (RPD) from 80 cases to approximately how many?',
             'خفّض التدريب القائم على المحاكاة منحنى تعلّم استئصال رأس البنكرياس والاثني عشر الروبوتي (RPD) من 80 حالة إلى نحو كم حالة؟'),
        options: [
          B('60 cases', '60 حالة'),
          B('40 cases', '40 حالة'),
          B('20 cases', '20 حالة'),
          B('5 cases', '5 حالات')
        ],
        correct: 2,
        exp: B('After implementing a simulation-based curriculum, the RPD learning curve dropped from 80 to 20 cases — a landmark argument for simulation in robotic adoption.',
               'بعد تطبيق منهج قائم على المحاكاة، انخفض منحنى تعلّم RPD من 80 إلى 20 حالة — وهي حجّة مفصلية لأهمية المحاكاة في تبنّي الروبوت.')
      },
      {
        type: 'اختيار من متعدد', category: 'التدريب',
        q: B('A standardized robotic curriculum is proposed to mirror which existing programs?',
             'يُقترَح منهج روبوتي موحّد على غرار أي برامج قائمة؟'),
        options: [
          B('ATLS and ACLS', 'ATLS وACLS'),
          B('FLS (Fundamentals of Laparoscopic Surgery) and FES (Fundamentals of Endoscopic Surgery)', 'FLS (أساسيات الجراحة التنظيرية) وFES (أساسيات التنظير الداخلي)'),
          B('USMLE and ABSITE', 'USMLE وABSITE'),
          B('NSQIP and NHSN', 'NSQIP وNHSN')
        ],
        correct: 1,
        exp: B('A standardized robotic course analogous to FLS and FES is viewed as the logical next step toward safe, uniform robotic training across programs.',
               'يُنظَر إلى منهج روبوتي موحّد مماثل لـ FLS وFES كخطوة منطقية تالية نحو تدريب روبوتي آمن وموحّد عبر البرامج.')
      },
      {
        type: 'اختيار من متعدد', category: 'العمليات',
        q: B('In robotic pancreaticoduodenectomy (RPD), what is the single most important advantage over the laparoscopic approach (LPD)?',
             'في استئصال رأس البنكرياس الروبوتي (RPD)، ما الميزة الأهم على النهج التنظيري (LPD)؟'),
        options: [
          B('Shorter operative time', 'وقت عمل أقصر'),
          B('A markedly lower conversion-to-open rate', 'معدّل تحويل للمفتوح أقل بوضوح'),
          B('Lower cost', 'كلفة أقل'),
          B('Better haptic feedback', 'حسّ لمسي أفضل')
        ],
        correct: 1,
        exp: B('The most significant difference is the lower conversion rate with RPD (as low as 4.1% in high-volume centers vs 15%–20% in lower-volume centers). Conversion to open increases morbidity and mortality, so avoiding it matters.',
               'أهم فرق هو معدّل التحويل الأقل مع RPD (يصل إلى 4.1% في المراكز عالية الحجم مقابل 15%–20% في الأقل حجماً). والتحويل للمفتوح يزيد المراضة والوفيات، لذا تجنّبه مهمّ.')
      },
      {
        type: 'اختيار من متعدد', category: 'العمليات',
        q: B('Compared with laparoscopic total mesorectal excision (laTME, learning curve >150 cases), the robotic TME (rTME) learning curve can be as low as:',
             'مقارنةً باستئصال الميزوريكتوم التامّ التنظيري (laTME، منحنى تعلّم >150 حالة)، منحنى تعلّم الروبوتي (rTME) قد ينخفض إلى:'),
        options: [
          B('~25 cases', 'نحو 25 حالة'),
          B('~75 cases', 'نحو 75 حالة'),
          B('~100 cases', 'نحو 100 حالة'),
          B('~150 cases', 'نحو 150 حالة')
        ],
        correct: 0,
        exp: B('rTME allows fine pelvic dissection with a relatively short learning curve (as low as ~25 cases) vs >150 for laTME — a key reason robotic surgery has gained traction for rectal cancer.',
               'يتيح rTME تشريحاً دقيقاً في الحوض بمنحنى تعلّم قصير نسبياً (يصل إلى ~25 حالة) مقابل >150 لـ laTME — سبب رئيس لاكتساب الجراحة الروبوتية زخماً في سرطان المستقيم.')
      },
      {
        type: 'اختيار من متعدد', category: 'العمليات',
        q: B('The DIPLOMA (2023) trial established what about minimally invasive distal pancreatectomy (MIDP) for pancreatic cancer?',
             'ما الذي أثبتته تجربة DIPLOMA (2023) حول الاستئصال القاصي للبنكرياس قليل البضع (MIDP) لسرطان البنكرياس؟'),
        options: [
          B('Superiority over open in survival', 'تفوّقه على المفتوح في البقيا'),
          B('Noninferiority to open (R0, lymph node yield, recurrence)', 'عدم دونيّته عن المفتوح (R0، حصاد العقد، النكس)'),
          B('Inferiority to open oncologically', 'دونيّته ورمياً عن المفتوح'),
          B('No difference in operative time', 'لا فرق في وقت العمل')
        ],
        correct: 1,
        exp: B('DIPLOMA was an international noninferiority RCT showing MIDP was noninferior to open distal pancreatectomy for R0 resection (73% vs 69%), median lymph node yield (22 vs 23), and intraperitoneal recurrence.',
               'كانت DIPLOMA تجربة عشوائية دولية لعدم الدونيّة أظهرت أن MIDP غير أدنى من الاستئصال القاصي المفتوح في R0 (73% مقابل 69%)، وحصاد العقد الوسطي (22 مقابل 23)، والنكس داخل البريتوان.')
      },
      {
        type: 'اختيار من متعدد', category: 'العمليات',
        q: B('Which statement about robotic vs laparoscopic ventral hernia repair (PROVE-IT and related RCTs) is correct?',
             'أي عبارة عن إصلاح الفتق البطني الروبوتي مقابل التنظيري (PROVE-IT والتجارب المرتبطة) صحيحة؟'),
        options: [
          B('Robotic was faster and cheaper', 'الروبوتي أسرع وأرخص'),
          B('Robotic had longer OR time and higher cost, with possible lower 2-year recurrence', 'الروبوتي وقت أطول وكلفة أعلى، مع احتمال نكس أقل عند سنتين'),
          B('Robotic markedly reduced postoperative pain', 'الروبوتي خفّض الألم بعد العمل بوضوح'),
          B('Robotic increased length of stay', 'الروبوتي زاد مدة الإقامة')
        ],
        correct: 1,
        exp: B('PROVE-IT showed robotic ventral hernia repair had longer OR time (146 vs 94 min) and higher cost with no difference in pain/LOS/complications; a separate multicenter RCT suggested lower hernia recurrence at 2 years with the robotic approach.',
               'أظهرت PROVE-IT أن الإصلاح الروبوتي وقت أطول (146 مقابل 94 دقيقة) وكلفة أعلى بلا فرق في الألم/الإقامة/المضاعفات؛ وتجربة متعدّدة المراكز منفصلة لمّحت إلى نكس أقل عند سنتين مع النهج الروبوتي.')
      }
    ]
  };
})();
