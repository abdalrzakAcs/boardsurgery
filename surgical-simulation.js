/* ============================================================
   فصل 2 — المحاكاة الجراحية وطرق تحسين الأداء
   Surgical Simulation and New Ways to Optimize Performance
   المصدر: Sabiston Textbook of Surgery, 22nd ed., Chapter 2
   المؤلفون: Daniel B. Jones, Roy Phitayakorn, Deborah Rooney, Daniel J. Scott, Carla M. Pugh
   تفريغ حرفي + ترجمة عربية كاملة (بلا حذف) — الاستشهادات مُبقاة كـ <sup>
   ============================================================ */
(function () {
  function B(en, ar) {
    return '<span class="i18n-en">' + en + '</span><span class="i18n-ar">' + ar + '</span>';
  }

  window.LECTURE_DATA = {
    meta: {
      pageTitle: 'المحاكاة الجراحية وطرق تحسين الأداء — البورد الجراحي',
      title: 'المحاكاة الجراحية وطرق تحسين الأداء',
      brand: 'M Y · E X A M S',
      subtitle: 'Surgical Simulation & New Ways to Optimize Performance · Sabiston فصل 2',
      metaItems: [
        { icon: '📖', text: 'فصل 2' },
        { icon: '🕹️', text: 'التعليم والمحاكاة' },
        { icon: '🌐', text: 'إنكليزي ↔ عربي' },
        { icon: '📊', text: '3 جداول' }
      ],
      footer: {
        brand: 'M Y · E X A M S',
        line1: 'منصة تحضير البورد الجراحي',
        line2: 'المصدر: Sabiston Textbook of Surgery, 22nd ed., Ch. 2 — مادة مُعاد صياغتها ثنائية اللغة للأغراض التعليمية'
      }
    },

    tabs: [
      { id: 'intro', icon: '🎯', label: { en: 'Introduction', ar: 'مقدمة' } },
      { id: 'history', icon: '📜', label: { en: 'Background & History', ar: 'الخلفية والتاريخ' } },
      { id: 'effective', icon: '🎓', label: { en: 'Effective Uses', ar: 'الاستخدام الفعّال' } },
      { id: 'curricula', icon: '🏛️', label: { en: 'National Curricula', ar: 'المناهج الوطنية' } },
      { id: 'assessment', icon: '📐', label: { en: 'Assessment', ar: 'التقييم' } },
      { id: 'proficiency', icon: '🎯', label: { en: 'Proficiency-Based Training', ar: 'التدريب القائم على الإتقان' } },
      { id: 'optimize', icon: '⚡', label: { en: 'Optimizing Performance', ar: 'تحسين الأداء' } },
      { id: 'conclusion', icon: '🧾', label: { en: 'Conclusion', ar: 'الخلاصة' } },
      { id: 'quiz', icon: '📝', label: { en: 'Question Bank', ar: 'بنك الأسئلة' } }
    ],

    keypoints: {
      center: { en: 'Surgical Simulation', ar: 'المحاكاة الجراحية' },
      branches: [
        {
          icon: '📜', title: { en: 'Origins', ar: 'النشأة' },
          items: [
            { en: 'Gained popularity in the 1990s with minimally invasive surgery', ar: 'انتشرت في التسعينيات مع الجراحة طفيفة التوغّل' },
            { en: '"See one, do one, teach one" → "perfect practice makes perfect"', ar: '«شاهد واحدة، افعل واحدة، علّم واحدة» ← «الممارسة المثالية تصنع الإتقان»' }
          ]
        },
        {
          icon: '🏛️', title: { en: 'National Curricula', ar: 'المناهج الوطنية' },
          items: [
            { en: 'FLS, FES, FUSE (SAGES) — FLS & FES required by ABS before boards', ar: 'FLS وFES وFUSE (SAGES) — FLS وFES شرط من ABS قبل امتحان البورد' },
            { en: 'ACS Accreditation of Education Institutes (AEI), >100 globally', ar: 'اعتماد ACS لمعاهد التعليم (AEI)، أكثر من 100 عالمياً' }
          ]
        },
        {
          icon: '📐', title: { en: 'Assessment Tools', ar: 'أدوات التقييم' },
          items: [
            { en: 'Technical: Checklists, OSATS, GOALS (lap), GEARS (robotic)', ar: 'تقنية: قوائم تحقّق، OSATS، GOALS (تنظيري)، GEARS (روبوتي)' },
            { en: 'Nontechnical: NOTSS (individual), NOTECHS (team) · Autonomy: Zwisch/SIMPL', ar: 'غير تقنية: NOTSS (فردي)، NOTECHS (فريق) · الاستقلالية: Zwisch/SIMPL' }
          ]
        },
        {
          icon: '🎯', title: { en: 'Proficiency-Based', ar: 'القائم على الإتقان' },
          items: [
            { en: 'Ericsson\'s deliberate practice; train to a goal, not to the clock', ar: 'الممارسة المتعمّدة (Ericsson)؛ التدريب نحو هدف لا نحو الساعة' },
            { en: 'SBML improves outcomes: 85% ↓ CLABSI; 60% ↓ errors', ar: 'SBML يحسّن المخرَجات: خفض 85% من إنتانات الخط المركزي؛ 60% من الأخطاء' }
          ]
        },
        {
          icon: '⚡', title: { en: 'Future Tech', ar: 'تقنيات المستقبل' },
          items: [
            { en: 'Video-based assessment (VBA), wearables (EEG, fNIRS, motion, eye-tracking)', ar: 'التقييم بالفيديو (VBA)، الأجهزة القابلة للارتداء (EEG، fNIRS، تتبّع الحركة والنظر)' },
            { en: 'AI + performance databases → data-driven coaching', ar: 'الذكاء الاصطناعي + قواعد بيانات الأداء ← تدريب مبني على البيانات' }
          ]
        }
      ]
    },

    sections: [
      /* ===================== INTRODUCTION & PURPOSE ===================== */
      {
        id: 'intro',
        title: { en: 'Introduction and Purpose', ar: 'المقدمة والغاية' },
        intro: { en: 'What surgical simulation is, how it arose, and the goals of this chapter.', ar: 'ما هي المحاكاة الجراحية، وكيف نشأت، وأهداف هذا الفصل.' },
        blocks: [
          {
            type: 'paragraph', hy: '★ نشأة المحاكاة — عالي العائد',
            html: {
              en: `Surgical simulation is a relatively new idea that gained popularity in the 1990s with the introduction of minimally invasive surgery and the need to teach laparoscopic intracorporeal suturing to surgeons who trained before the laparoscopic era. In addition to training for specific skills, simulation could also teach procedures, operations, and teamwork. For 25 years, many surgeon educators argued whether simulation was a valuable use of resources, time, and personnel and whether it was cost-effective when compared with cadavers, live animal surgery, and even patients. Surgeons were initially skeptical about plastic mannequins, foam organs, mock operating rooms (ORs), and virtual reality (VR) OR displays. Many of the initial naysayers today embrace simulators and simulation. Simulation is even finding its way into mainline surgery textbooks such as Sabiston's 21st and 22nd editions.`,
              ar: `المحاكاة الجراحية فكرةٌ حديثة نسبياً اكتسبت رواجاً في تسعينيات القرن الماضي مع إدخال الجراحة طفيفة التوغّل والحاجة إلى تعليم الخياطة التنظيرية داخل الجسم للجرّاحين الذين تدرّبوا قبل عصر التنظير. وإلى جانب التدريب على مهاراتٍ محددة، يمكن للمحاكاة أيضاً تعليم الإجراءات والعمليات والعمل الجماعي. ولمدة 25 عاماً، تجادل كثيرٌ من الجرّاحين المعلّمين حول ما إذا كانت المحاكاة استخداماً قيّماً للموارد والوقت والكوادر، وما إذا كانت فعّالة من حيث التكلفة مقارنةً بالجثث، وجراحة الحيوان الحيّ، بل وحتى المرضى. وكان الجرّاحون في البداية متشكّكين تجاه الدُّمى البلاستيكية، والأعضاء الإسفنجية، وغرف العمليات الوهمية، وعروض الواقع الافتراضي (VR) لغرفة العمليات. وكثيرٌ من المعارضين الأوائل يتبنّون اليوم المحاكيات والمحاكاة. بل إن المحاكاة تجد طريقها إلى كتب الجراحة الرئيسية مثل الطبعتَين 21 و22 من Sabiston.`
            }
          },
          { type: 'subheading', text: { en: 'Purpose and Goals', ar: 'الغاية والأهداف' } },
          {
            type: 'paragraph',
            html: {
              en: `In this chapter we provide an overview of the evolution of surgical simulation and several of the events, research studies, and national curricula that have impacted how we teach and learn surgery. As we embraced simulation, we began to rethink what we are teaching students, residents, and OR teams. To be more effective, we incorporated best practices that include adult learning theories, feedback, and formal debriefing. Slowly the adage of "see one, do one, teach one" was replaced by concepts of "perfect practice makes perfect." Simulation provides a safe place to learn skills, practice error recovery, and master technical and nontechnical skills.`,
              ar: `نقدّم في هذا الفصل لمحةً عامة عن تطوّر المحاكاة الجراحية وعدداً من الأحداث والدراسات البحثية والمناهج الوطنية التي أثّرت في كيفية تعليمنا وتعلّمنا للجراحة. ومع تبنّينا للمحاكاة، بدأنا نعيد التفكير فيما نعلّمه للطلاب والمقيمين وفرق غرفة العمليات. ولنكون أكثر فعالية، أدمجنا أفضل الممارسات التي تشمل نظريات تعلّم الكبار، والتغذية الراجعة، والاستخلاص الرسمي للدروس (debriefing). وتدريجياً حلّ محلّ مقولة «شاهد واحدة، افعل واحدة، علّم واحدة» مفهومُ «الممارسة المثالية تصنع الإتقان». وتوفّر المحاكاة مكاناً آمناً لتعلّم المهارات، والتدرّب على التعافي من الخطأ، وإتقان المهارات التقنية وغير التقنية.`
            }
          }
        ]
      },

      /* ===================== BACKGROUND & HISTORY ===================== */
      {
        id: 'history',
        title: { en: 'Simulation Background and History', ar: 'خلفية المحاكاة وتاريخها' },
        intro: { en: 'From aviation-inspired skepticism to ACS accreditation and a culture of simulation.', ar: 'من التشكّك المستوحى من الطيران إلى اعتماد ACS وثقافة المحاكاة.' },
        blocks: [
          {
            type: 'paragraph',
            html: {
              en: `Although the aviation industry embraced simulation for training pilots, surgeons were slow to adopt simulation training in the 1990s. When offered the opportunity to practice on a video trainer, surgical trainees might mutter, "Aren't my patients good enough to practice on?" and "What's the proof that simulation works?" In addition to pushback from naysayers, operations were technically much more complicated to simulate than flight. In 1995, surgeons approached the airlines industry, who thought a realistic simulation for surgery like pilots used for learning to fly planes was impossible. Surgeons initially shied away from simulators and instead looked to using models and video trainers and demonstrating that practicing tasks in a skills lab improved trainees' operative performances doing a laparoscopic cholecystectomy and laparoscopic hernia.<sup>1,2</sup>`,
              ar: `مع أن صناعة الطيران تبنّت المحاكاة لتدريب الطيّارين، كان الجرّاحون بطيئين في تبنّي التدريب بالمحاكاة في التسعينيات. فعند عرض فرصة التدرّب على مُدرّب فيديو، قد يتمتم المتدرّبون الجراحيون: «أليس مرضايَ كافين للتدرّب عليهم؟» و«ما الدليل على أن المحاكاة تنفع؟». وإضافةً إلى ممانعة المعارضين، كانت العمليات أصعب تقنياً في المحاكاة من الطيران بكثير. وفي عام 1995، تواصل الجرّاحون مع صناعة الطيران التي رأت أن محاكاةً واقعية للجراحة كتلك التي يستخدمها الطيّارون لتعلّم قيادة الطائرات أمرٌ مستحيل. وتجنّب الجرّاحون في البداية المحاكيات، ولجؤوا بدلاً من ذلك إلى استخدام النماذج ومُدرّبات الفيديو، وأثبتوا أن التدرّب على المهام في مختبر المهارات حسّن أداء المتدرّبين العملياتي في استئصال المرارة التنظيري والفتق التنظيري.<sup>1,2</sup>`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Over the next decade medical simulation centers sought to teach procedures such as central line placement and laparoscopic cholangiography. Commercially, simulators came to market with VR simulators to teach common operations including laparoscopic cholecystectomy, fundoplication, gastric bypass, and endoscopy. The National Institutes of Health also invested in the development of VR simulation for surgical training.<sup>3–6</sup>`,
              ar: `وعلى مدى العقد التالي، سعت مراكز المحاكاة الطبية إلى تعليم إجراءاتٍ مثل وضع الخط الوريدي المركزي وتصوير الطرق الصفراوية بالتنظير. وتجارياً، طُرحت في السوق محاكيات واقعٍ افتراضي لتعليم عملياتٍ شائعة منها استئصال المرارة التنظيري، وتثنية القاع، والمجازة المعدية، والتنظير الهضمي. كما استثمرت المعاهد الوطنية للصحة (NIH) في تطوير محاكاة الواقع الافتراضي للتدريب الجراحي.<sup>3–6</sup>`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Dr. Ara Darzi was the first surgeon to create a simulated bleeding femoral artery scenario and measure technical and nontechnical skills of the OR team as they addressed the crisis.<sup>7</sup> In so doing, surgeons moved from tasks, procedures, and operations to using simulation to address team behaviors.<sup>8</sup> Controlled Risk Insurance of Vermont, Inc. Risk Management Foundation (CRICO/RMF) and the Harvard Medical School teaching hospitals required surgeons, anesthesiologists, and nurses to participate in OR team training and debriefing. This training was done in simulation centers and in vivo in actual ORs.<sup>9</sup> Scenarios taught the use of checklists, closed-loop communication, and speaking up and varied from uncontrolled hemorrhage to management of a lost sponge. CRICO/RMF believed team training improved team communication and likely decreased malpractice claims to ultimately improve patient safety.`,
              ar: `كان د. آرا دارزي (Ara Darzi) أول جرّاحٍ يبتكر سيناريو نزفٍ محاكى من الشريان الفخذي ويقيس المهارات التقنية وغير التقنية لفريق غرفة العمليات وهم يتعاملون مع الأزمة.<sup>7</sup> وبذلك انتقل الجرّاحون من المهام والإجراءات والعمليات إلى استخدام المحاكاة لمعالجة سلوكيات الفريق.<sup>8</sup> وقد ألزمت مؤسسة إدارة المخاطر CRICO/RMF ومستشفيات كلية الطب بجامعة هارفارد التعليمية الجرّاحين وأطباء التخدير والممرضين بالمشاركة في تدريب فريق غرفة العمليات واستخلاص الدروس. وأُجري هذا التدريب في مراكز المحاكاة وفي غرف العمليات الفعلية (in vivo).<sup>9</sup> وعلّمت السيناريوهات استخدام قوائم التحقّق، والتواصل المغلق الحلقة (closed-loop)، والمجاهرة بالرأي، وتنوّعت من النزف غير المضبوط إلى تدبير إسفنجةٍ مفقودة. واعتقدت CRICO/RMF أن تدريب الفريق حسّن تواصله ورجّح أنه خفّض دعاوى سوء الممارسة بما يحسّن سلامة المريض في نهاية المطاف.`
            }
          },
          {
            type: 'info-box', variant: 'default',
            html: {
              en: `<strong>Fig. 2.1 —</strong> (A) Photos of old 1960 observation deck. (B) Overhead control room of in situ simulation setup at Massachusetts General Hospital. (C) Opening of the observation deck on April 25, 2013. (D) In situ simulation with fire in the operating room using a low-fidelity mannequin.`,
              ar: `<strong>الشكل 2.1 —</strong> (A) صور لمنصّة المراقبة القديمة من عام 1960. (B) غرفة التحكّم العلوية لإعداد المحاكاة في الموقع بمستشفى ماساتشوستس العام. (C) افتتاح منصّة المراقبة في 25 نيسان/أبريل 2013. (D) محاكاة في الموقع لحريقٍ في غرفة العمليات باستخدام دُمية منخفضة الإخلاص (واقعية).`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Surgical simulation was recognized nationally when the American College of Surgeons (ACS) created the Accreditation of Education Institutes (AEI) with the purpose to form a consortium of accredited simulation centers in 2005. Endorsement of simulation by the ACS marked a transition from simulation being a value added to an expectation for training surgeons. Today there are over 100 accredited AEIs globally. Basic skills labs have evolved into comprehensive simulation centers with dedicated staff (Fig. 2.1).`,
              ar: `حظيت المحاكاة الجراحية باعترافٍ وطني حين أنشأت الكلية الأمريكية للجرّاحين (ACS) اعتماد معاهد التعليم (AEI) بهدف تكوين اتحادٍ من مراكز المحاكاة المعتمَدة عام 2005. وكان تأييد ACS للمحاكاة إيذاناً بانتقالها من كونها قيمةً مضافة إلى كونها توقّعاً (متطلَّباً) في تدريب الجرّاحين. واليوم يوجد أكثر من 100 معهد AEI معتمَد عالمياً. وقد تطوّرت مختبرات المهارات الأساسية إلى مراكز محاكاةٍ شاملة بكوادر متفرّغة (الشكل 2.1).`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `The culture of simulation has given rise to the use of many new technologies, such as three-dimensional (3D) printing for teaching and practicing,<sup>10</sup> video-based assessments (VBAs) replacing direct observation, and artificial intelligence (AI) readily available for skills coaching, whereas VR ORs with multiple avatars allow operative teams to practice solving complex problems during crises,<sup>11</sup> and gamification keeps learners engaged.<sup>12</sup>`,
              ar: `وأدّت ثقافة المحاكاة إلى استخدام كثيرٍ من التقنيات الجديدة، مثل الطباعة ثلاثية الأبعاد (3D) للتعليم والتدرّب،<sup>10</sup> والتقييمات المعتمدة على الفيديو (VBAs) بديلاً عن المراقبة المباشرة، والذكاء الاصطناعي (AI) المتاح بسهولة لتدريب المهارات، في حين تتيح غرف العمليات الافتراضية بأفاتاراتٍ متعددة لفرق العمل التدرّب على حلّ المشكلات المعقّدة أثناء الأزمات،<sup>11</sup> ويُبقي التلعيب (gamification) المتعلّمين منخرطين.<sup>12</sup>`
            }
          }
        ]
      },

      /* ===================== EFFECTIVE USES ===================== */
      {
        id: 'effective',
        title: { en: 'Effective Uses of Simulation for Training', ar: 'الاستخدامات الفعّالة للمحاكاة في التدريب' },
        intro: { en: 'Presimulation planning, constructive feedback, and deliberate debriefing.', ar: 'التخطيط قبل المحاكاة، والتغذية الراجعة البنّاءة، والاستخلاص المتعمّد للدروس.' },
        blocks: [
          {
            type: 'paragraph',
            html: {
              en: `High-fidelity simulation can be a complex educational endeavor requiring careful coordination of institutional facilities, equipment, instructors, learners, simulation technicians, and time. Simulation centers traditionally feature several teaching strategies including static model task trainers, VR endoscopic/laparoscopic/robotic simulators, standardized actors (patients/students/healthcare team members or providers), and mannequin-based scenarios. These strategies can be combined to simulate complex healthcare environments or moved into real healthcare workspaces to create in situ simulation learning and teaching opportunities. Advantages of in situ simulation include the highest degree of realism as well as improved utility for both learners and instructors with the ability to train larger groups of learners and detect any latent system issues. The disadvantages of in situ simulation include logistical challenges of finding unused clinical workspaces as well as the need for detailed policies and procedures to prevent any leakage of simulated materials into patient care areas.<sup>13</sup> Numerous studies have demonstrated that simulation that facilitates effective learning should include careful presimulation planning, constructive learner feedback, and deliberate postsimulation debriefing processes.`,
              ar: `قد تكون المحاكاة عالية الإخلاص (الواقعية) مسعىً تعليمياً معقّداً يتطلّب تنسيقاً دقيقاً للمرافق المؤسسية والمعدّات والمدرّبين والمتعلّمين وفنّيي المحاكاة والوقت. وتتضمّن مراكز المحاكاة تقليدياً عدّة استراتيجيات تعليمية تشمل مُدرّبات المهام بالنماذج الساكنة، ومحاكيات الواقع الافتراضي التنظيرية/التنظيرية البطنية/الروبوتية، والممثّلين المعياريين (مرضى/طلاب/أفراد الفريق الصحي أو مقدّمي الرعاية)، والسيناريوهات المعتمدة على الدُّمى. ويمكن دمج هذه الاستراتيجيات لمحاكاة بيئاتٍ صحية معقّدة، أو نقلها إلى مساحات العمل الصحية الحقيقية لإيجاد فرص تعلّمٍ وتعليمٍ بالمحاكاة في الموقع (in situ). وتشمل مزايا المحاكاة في الموقع أعلى درجة من الواقعية إضافةً إلى منفعةٍ محسّنة للمتعلّمين والمدرّبين معاً مع القدرة على تدريب مجموعاتٍ أكبر من المتعلّمين وكشف أي مشكلاتٍ نظاميةٍ كامنة. أما عيوبها فتشمل التحدّيات اللوجستية في إيجاد مساحات عملٍ سريرية غير مستخدَمة، إضافةً إلى الحاجة إلى سياساتٍ وإجراءاتٍ مفصّلة لمنع تسرّب مواد المحاكاة إلى مناطق رعاية المرضى.<sup>13</sup> وقد أظهرت دراساتٌ عديدة أن المحاكاة التي تيسّر تعلّماً فعّالاً ينبغي أن تتضمّن تخطيطاً دقيقاً قبل المحاكاة، وتغذيةً راجعةً بنّاءة للمتعلّم، وعمليات استخلاصٍ متعمّدة بعد المحاكاة.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `In terms of presimulation planning, there are several important conditions. The first condition is that the simulator or simulation should have undergone a validation process for the learning task(s) or knowledge being taught. Next, the simulation should have specific goals and outcomes that learners are expected to achieve during or after the session. This condition is especially important with inter- or intraprofessional simulations when an instructor may have multiple distinct types of learners who each have different learning goals and expectations. Clearly outlining the expected goals and outcomes also allows each learner to actively engage with the simulation material and personalize/focus their learning needs through multiple learning strategies including, but not limited to, asynchronous presimulation materials, group didactics, and postsimulation debriefs. Another important condition of effective simulation is that the simulation case or scenario should be carefully controlled and revised to both capture the actual clinical variations and feature a range of difficulty levels for each learner group(s). This condition means that the simulation case should likely feature some sort of repetition within the same group of learners so that they can try different clinical strategies and evaluate their outcomes. Finally, one of the last, but possibly most important, conditions for simulation to facilitate effective learning is that the simulation must be integrated into the larger curricula for all learners. In other words, the simulator or simulation should not be seen as an extra or unnecessary component of learning, but rather as an essential supplement for learners to understand how the material fits into the clinical diagnostic or management pathways that ultimately improve patient care.<sup>14</sup>`,
              ar: `أما التخطيط قبل المحاكاة، فله عدّة شروطٍ مهمة. الشرط الأول أن يكون المحاكي أو المحاكاة قد خضع لعملية تحقّق (validation) من صحّته للمهمة (المهام) التعليمية أو المعرفة المُراد تعليمها. ثم ينبغي أن تكون للمحاكاة أهدافٌ ومخرَجاتٌ محددة يُتوقَّع من المتعلّمين تحقيقها أثناء الجلسة أو بعدها. وهذا الشرط مهمٌّ بوجهٍ خاص في المحاكاة بين الاختصاصات أو داخلها، حين قد يكون لدى المدرّب أنواعٌ متعددة ومتمايزة من المتعلّمين لكلٍّ منهم أهدافٌ وتوقّعاتٌ تعليمية مختلفة. كما أن تحديد الأهداف والمخرَجات المتوقَّعة بوضوحٍ يتيح لكل متعلّمٍ الانخراط الفاعل مع مادة المحاكاة وتخصيص/تركيز احتياجاته التعليمية عبر استراتيجياتٍ متعددة، منها — على سبيل المثال لا الحصر — المواد غير المتزامنة قبل المحاكاة، والدروس الجماعية، واستخلاص الدروس بعد المحاكاة. ومن الشروط المهمة الأخرى للمحاكاة الفعّالة أن تكون حالة المحاكاة أو سيناريوها مضبوطاً ومُنقَّحاً بعناية بحيث يلتقط التنوّعات السريرية الفعلية ويوفّر مدىً من مستويات الصعوبة لكل مجموعةٍ من المتعلّمين. ويعني هذا الشرط أن تتضمّن حالة المحاكاة على الأرجح نوعاً من التكرار ضمن المجموعة نفسها من المتعلّمين كي يجرّبوا استراتيجياتٍ سريريةً مختلفة ويقيّموا مخرَجاتها. وأخيراً، فإن أحد آخر الشروط — وربما أهمّها — كي تيسّر المحاكاة تعلّماً فعّالاً هو وجوب دمجها في المنهج الأوسع لجميع المتعلّمين. أي ينبغي ألّا يُنظَر إلى المحاكي أو المحاكاة بوصفه مكوّناً إضافياً أو غير ضروري للتعلّم، بل بوصفه مكمّلاً أساسياً يساعد المتعلّمين على فهم كيفية اندراج المادة ضمن مسارات التشخيص أو التدبير السريري التي تحسّن رعاية المريض في النهاية.<sup>14</sup>`
            }
          },
          {
            type: 'paragraph', hy: '★ التغذية الراجعة (Feedback) — مفهوم محوري',
            html: {
              en: `Once all the conditions for effective simulation have been met, there must be some sort of deliberate process to help learners understand their performance in the context of other learners and what is the desired performance to deliver correct patient care (i.e., feedback). Feedback can be defined as the process of providing knowledge to a learner about their performance during a particular observed activity so that they will use that knowledge to improve their future performance in similar activities. Although this definition seems straightforward, it highlights a complex activity that must be practiced by both the learner in terms of how to receive constructive feedback and the teacher in terms of how to give effective feedback. Specifically, feedback allows the learner to self-monitor their knowledge and skill acquisition progress but may come into conflict with the learner's self-image of themselves in their professional roles or personal values. This conflict necessitates the need for feedback to be given on a regular basis as opposed to isolated events so that learners understand the purpose and value of constructive feedback. The feedback process must also be layered with formative and summative learner assessments so that feedback data are given to the learner from multiple sources. It is important to realize that all feedback methods must end with a learner performance improvement plan. This plan must contain specific activities the learner can do to improve their future knowledge or skills when confronted with a similar situation.`,
              ar: `بعد استيفاء جميع شروط المحاكاة الفعّالة، يجب أن تكون هناك عمليةٌ متعمّدة تساعد المتعلّمين على فهم أدائهم في سياق أداء سواهم وما هو الأداء المرغوب لتقديم رعايةٍ صحيحة للمريض (أي التغذية الراجعة). ويمكن تعريف التغذية الراجعة بأنها عملية تزويد المتعلّم بالمعرفة عن أدائه خلال نشاطٍ معيّن خاضع للملاحظة كي يستخدم تلك المعرفة لتحسين أدائه المستقبلي في أنشطةٍ مماثلة. ومع أن هذا التعريف يبدو مباشراً، فإنه يبرز نشاطاً معقّداً يجب أن يتقنه كلٌّ من المتعلّم (من حيث كيفية تلقّي التغذية الراجعة البنّاءة) والمعلّم (من حيث كيفية تقديمها بفعالية). وعلى وجه التحديد، تتيح التغذية الراجعة للمتعلّم مراقبة تقدّمه الذاتي في اكتساب المعرفة والمهارة، لكنها قد تتعارض مع صورة المتعلّم عن ذاته في أدواره المهنية أو قيمه الشخصية. ويستلزم هذا التعارض تقديم التغذية الراجعة بانتظامٍ لا كأحداثٍ معزولة، كي يفهم المتعلّمون غرضها وقيمتها. كما يجب أن تكون عملية التغذية الراجعة متعدّدة الطبقات بتقييماتٍ تكوينية (formative) وختامية (summative) للمتعلّم بحيث تصله بياناتها من مصادر متعددة. ومن المهم إدراك أن كل أساليب التغذية الراجعة يجب أن تنتهي بخطة تحسينٍ لأداء المتعلّم. ويجب أن تتضمّن هذه الخطة أنشطةً محددة يمكن للمتعلّم القيام بها لتحسين معرفته أو مهاراته مستقبلاً عند مواجهة موقفٍ مماثل.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Lastly, effective simulation should include a deliberate postsimulation debrief session. These sessions could include both a review of the goals and learning objectives of the simulation session and a discussion regarding the learners' performance during the simulation and how that may influence future clinical practice. Debriefing faculty should be comfortable with skills that include postsimulation facilitation, creating psychological safety, and conflict management/resolution.<sup>15</sup> Faculty development in debriefing skills is an essential and often overlooked component of high-quality simulation learning and should specifically address common postsimulation debriefing challenges such as correcting misalignment of faculty and learner goals/objectives, remediating medical errors or mismanagement during the simulation that would result in serious patient harm, and processing strong learner emotions and feelings.<sup>16</sup>`,
              ar: `وأخيراً، ينبغي أن تتضمّن المحاكاة الفعّالة جلسة استخلاصٍ متعمّدة بعد المحاكاة. ويمكن أن تشمل هذه الجلسات مراجعة أهداف الجلسة وغاياتها التعليمية، ومناقشة أداء المتعلّمين أثناء المحاكاة وكيف قد يؤثّر ذلك في الممارسة السريرية المستقبلية. وينبغي أن يكون أعضاء هيئة الاستخلاص متمكّنين من مهاراتٍ تشمل تيسير ما بعد المحاكاة، وخلق الأمان النفسي، وإدارة/حلّ النزاع.<sup>15</sup> ويُعدّ تطوير هيئة التدريس في مهارات الاستخلاص مكوّناً أساسياً كثيراً ما يُهمَل في تعلّم المحاكاة عالي الجودة، وينبغي أن يعالج تحديداً تحدّياتٍ شائعة في الاستخلاص بعد المحاكاة، مثل تصحيح عدم توافق أهداف/غايات هيئة التدريس والمتعلّم، ومعالجة الأخطاء الطبية أو سوء التدبير أثناء المحاكاة مما قد يؤدّي إلى أذيةٍ خطيرة للمريض، والتعامل مع مشاعر المتعلّم وانفعالاته القوية.<sup>16</sup>`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Postsimulation debriefing challenges may be ameliorated or exacerbated through the faculty teaching approaches, which can be either instructor centered or learner centered. Instructor-centered debriefs focus on how the instructor can most efficiently impart knowledge to the learner in a specific and directed learning environment. On the other hand, learner-centered debriefs tend to derive from constructivist learning theories that view the simulation, debrief, and faculty as part of a series of shared experiences that assist the learner in creating new knowledge and understanding about a particular or related topic(s). In general, it is unlikely that only one teaching approach will be best. Faculty should anticipate learner challenges during simulation scenarios so that instructors guide development and practice. Faculty should also try to balance their teaching with time for learner reactions and self-assessment, overall faculty experience with exploring what happened during the simulation and closing any obvious performance gaps, and respect for the local culture.<sup>17</sup>`,
              ar: `قد تتحسّن تحدّيات الاستخلاص بعد المحاكاة أو تتفاقم بحسب مقاربات هيئة التدريس التعليمية، التي قد تكون إما متمحورة حول المدرّب أو متمحورة حول المتعلّم. فالاستخلاصات المتمحورة حول المدرّب تركّز على كيفية نقل المدرّب للمعرفة إلى المتعلّم بأكفأ صورة في بيئة تعلّمٍ محددة وموجَّهة. وفي المقابل، تميل الاستخلاصات المتمحورة حول المتعلّم إلى الاشتقاق من النظريات البنائية للتعلّم التي ترى المحاكاة والاستخلاص وهيئة التدريس جزءاً من سلسلة خبراتٍ مشتركة تساعد المتعلّم على بناء معرفةٍ وفهمٍ جديدَين حول موضوعٍ معيّن أو مواضيع مرتبطة. وعموماً، من غير المرجَّح أن تكون مقاربةٌ تعليميةٌ واحدة هي الأفضل. وينبغي لهيئة التدريس توقّع تحدّيات المتعلّم أثناء سيناريوهات المحاكاة كي يوجّه المدرّبون التطوّر والممارسة. كما ينبغي لهم الموازنة بين تعليمهم وإتاحة وقتٍ لردود فعل المتعلّم وتقييمه الذاتي، وخبرة هيئة التدريس الإجمالية في استكشاف ما حدث أثناء المحاكاة وسدّ أي فجواتٍ واضحة في الأداء، واحترام الثقافة المحلية.<sup>17</sup>`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `In summary, simulation leads to effective learning when it contains careful presimulation planning, constructive learner feedback, and a deliberate postsimulation debriefing process. These components can be included in any range of simulation activities but are critical for any interprofessional or high-fidelity simulation scenario. The rest of this chapter will detail other important components of using simulation to improve learner performance.`,
              ar: `وخلاصةً، تؤدّي المحاكاة إلى تعلّمٍ فعّال حين تتضمّن تخطيطاً دقيقاً قبل المحاكاة، وتغذيةً راجعةً بنّاءة للمتعلّم، وعملية استخلاصٍ متعمّدة بعد المحاكاة. ويمكن تضمين هذه المكوّنات في أي نطاقٍ من أنشطة المحاكاة، لكنها حاسمة في أي سيناريو محاكاةٍ بين الاختصاصات أو عالي الإخلاص. وسيفصّل بقيّة هذا الفصل مكوّناتٍ مهمة أخرى لاستخدام المحاكاة في تحسين أداء المتعلّم.`
            }
          }
        ]
      }
      ,
      /* ===================== NATIONAL CURRICULA ===================== */
      {
        id: 'curricula',
        title: { en: 'National Simulation-Based Curricula', ar: 'المناهج الوطنية القائمة على المحاكاة' },
        intro: { en: 'FLS, FES, FUSE, the SAGES Masters Program, and ACS curricula.', ar: 'FLS وFES وFUSE وبرنامج SAGES Masters ومناهج ACS.' },
        blocks: [
          { type: 'subheading', text: { en: 'The Fundamentals of Laparoscopy (FLS) Story', ar: 'قصّة أساسيات الجراحة التنظيرية (FLS)' } },
          {
            type: 'paragraph', hy: '★ FLS — أول منهج محاكاة وطني مُعتمَد',
            html: {
              en: `The Fundamentals of Laparoscopy (FLS) was the first nationally validated surgical simulation curricula. It was developed in 1995 by the Society of American Gastrointestinal and Endoscopic Surgeons (SAGES) to ensure that all surgeons had the basic laparoscopic skills to be safe surgeons. FLS examination was a multiple-choice test to assess knowledge of laparoscopy and a series of technical skills. The curriculum was managed and endorsed by SAGES and the ACS. Today, FLS is required by the American Board of Surgery (ABS) as a prerequisite for taking the General Surgery and Obstetrics and Gynecology Board examinations.`,
              ar: `كانت أساسيات الجراحة التنظيرية (FLS) أول منهج محاكاةٍ جراحي مُتحقَّق منه وطنياً. طُوّر عام 1995 على يد جمعية جرّاحي الجهاز الهضمي والتنظير الأمريكيين (SAGES) لضمان امتلاك جميع الجرّاحين المهارات التنظيرية الأساسية ليكونوا جرّاحين آمنين. وكان امتحان FLS اختباراً من متعدّد لتقييم المعرفة بالتنظير وسلسلةً من المهارات التقنية. وأدارت المنهجَ وأقرّته SAGES وACS. واليوم، يشترط المجلس الأمريكي للجراحة (ABS) اجتياز FLS قبل التقدّم لامتحان بورد الجراحة العامة والتوليد والنسائية.`
            }
          },
          { type: 'subheading', text: { en: 'Other Standardized Curricula', ar: 'مناهج معيارية أخرى' } },
          {
            type: 'paragraph',
            html: {
              en: `After FLS, SAGES developed the Fundamentals of Endoscopic Surgery (FES) and the Fundamental Use of Surgical Energy (FUSE). The FES curricula assess endoscopic knowledge and skill. The endoscopic simulator employs VR and uses a commercial simulator for testing. Like FLS, FES is also required as a prerequisite by the ABS before taking the General Surgery and Obstetrics and Gynecology Board examinations.`,
              ar: `بعد FLS، طوّرت SAGES أساسيات الجراحة بالتنظير الداخلي (FES) والاستخدام الأساسي للطاقة الجراحية (FUSE). ويقيّم منهج FES المعرفة والمهارة التنظيرية الداخلية. ويستخدم المحاكي التنظيري الواقع الافتراضي ومحاكياً تجارياً للاختبار. وعلى غرار FLS، يشترط ABS اجتياز FES أيضاً قبل امتحان بورد الجراحة العامة والتوليد والنسائية.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `FUSE is the third SAGES Fundamentals course. It assesses a surgeon's knowledge of energy and devices in the OR. The FUSE examination does not require simulators; however, several VR simulators have been developed to teach principles and radiofrequency energy<sup>18,19</sup> and management of an OR fire.<sup>20</sup>`,
              ar: `FUSE هو ثالث دورات الأساسيات في SAGES. ويقيّم معرفة الجرّاح بالطاقة والأجهزة في غرفة العمليات. ولا يتطلّب امتحان FUSE محاكيات؛ غير أنه طُوِّرت عدّة محاكيات واقعٍ افتراضي لتعليم المبادئ وطاقة الترددات الراديوية<sup>18,19</sup> وتدبير حريق غرفة العمليات.<sup>20</sup>`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `SAGES has developed a program to foster deliberate lifelong learning<sup>21</sup> called the SAGES Masters Program. This program integrates FLS, FES, FUSE, and other educational courses such as Essentials, the American Society for Metabolic and Bariatric Surgery (ASMBS), and Safe Chole into pathways of advance study. Learners enroll after fellowship and advance from competency to proficiency to mastery levels. Coaching is an important part of the curriculum as is video assessment.`,
              ar: `طوّرت SAGES برنامجاً لتعزيز التعلّم المتعمّد مدى الحياة<sup>21</sup> يُسمّى برنامج SAGES Masters. ويدمج هذا البرنامج FLS وFES وFUSE ودوراتٍ تعليميةً أخرى مثل Essentials، والجمعية الأمريكية لجراحة الأيض والبدانة (ASMBS)، وSafe Chole في مساراتٍ للدراسة المتقدّمة. ويلتحق المتعلّمون بعد الزمالة ويتدرّجون من مستوى الكفاءة إلى الإتقان إلى التمكّن (mastery). والتدريب (coaching) جزءٌ مهم من المنهج، وكذلك التقييم بالفيديو.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `The Division of Education of the ACS has developed formal simulation curricula for medical students and residents. The ACS-ASE Skills-Based Curriculum for Medical Students spans years 1 to 3 and is based on a survey of students and clerkship directors.<sup>22</sup> Tasks include skills a medical student should know from digital rectal examination to IV insertion to basic suturing. Similarly, the ACS Association of Program Directors in Surgery (APDS) Resident Simulation Curricula teaches skills, procedures, operations, and team training. The Integrated National Curriculum in Surgical Education (INCISE) will soon track the learner's engagement and completion of modules leading to a certificate. Other curricula are being advocated by the industry such as the robotic curricula, which uses robust simulation for robot-performed tasks, and robot-assisted inguinal and ventral hernia (Fig. 2.2).`,
              ar: `طوّرت شعبة التعليم في ACS مناهج محاكاةٍ رسمية لطلاب الطب والمقيمين. ويمتدّ منهج ACS-ASE القائم على المهارات لطلاب الطب من السنة الأولى إلى الثالثة، ويستند إلى استبيانٍ للطلاب ومديري التدريب السريري.<sup>22</sup> وتشمل المهام مهاراتٍ ينبغي أن يعرفها طالب الطب من المسّ الشرجي إلى إدخال الوريد المحيطي إلى الخياطة الأساسية. وبالمثل، يعلّم منهج محاكاة المقيمين التابع لرابطة مديري برامج الجراحة (APDS) في ACS المهارات والإجراءات والعمليات وتدريب الفريق. وسيتتبّع المنهج الوطني المتكامل في التعليم الجراحي (INCISE) قريباً انخراط المتعلّم وإكماله للوحدات بما يفضي إلى شهادة. وتروّج الصناعة لمناهج أخرى مثل المناهج الروبوتية التي تستخدم محاكاةً متينة للمهام التي يؤدّيها الروبوت، والفتق الإربي والبطني بمساعدة الروبوت (الشكل 2.2).`
            }
          },
          {
            type: 'info-box', variant: 'default',
            html: {
              en: `<strong>Fig. 2.2 —</strong> (A) Live participants wearing virtual reality (VR) headsets and using handheld navigators to experience a virtual operating room. (B) Participant view of the virtual operating world through the VR wearable headset.`,
              ar: `<strong>الشكل 2.2 —</strong> (A) مشاركون أحياء يرتدون سمّاعات الواقع الافتراضي (VR) ويستخدمون أدوات تنقّل يدوية لخوض تجربة غرفة عملياتٍ افتراضية. (B) منظر المشارك للعالم الجراحي الافتراضي عبر سمّاعة الرأس القابلة للارتداء.`
            }
          },
          { type: 'subheading', text: { en: 'System-Level Benefits of National Curricula', ar: 'الفوائد على مستوى المنظومة للمناهج الوطنية' } },
          {
            type: 'paragraph',
            html: {
              en: `FLS was required by the ABS of all trainees, but not of surgeons already in practice. However, surgeons in practice may have trained before the introduction of laparoscopy and were self-taught or relied on a weekend course. CRICO/RMF, the malpractice carrier for the Harvard teaching hospitals, worked with surgeons to promote patient safety. CRICO/RMF paid for surgeons to take the FLS examination and offered an incentive of $500 to the department of surgery for each FLS examination successfully passed. Most attending surgeons practiced in the simulation center. Some who failed opted to not have laparoscopy as a hospital privilege. The hospitals ultimately encouraged or required FLS for hospital privileges.<sup>23</sup>`,
              ar: `اشترط ABS اجتياز FLS من جميع المتدرّبين، لا من الجرّاحين الممارسين أصلاً. لكن الجرّاحين الممارسين ربما تدرّبوا قبل إدخال التنظير وكانوا قد تعلّموا ذاتياً أو اعتمدوا على دورةٍ في عطلة نهاية أسبوع. وعملت CRICO/RMF، شركة تأمين سوء الممارسة لمستشفيات هارفارد التعليمية، مع الجرّاحين لتعزيز سلامة المريض. ودفعت CRICO/RMF تكاليف تقدّم الجرّاحين لامتحان FLS، وقدّمت حافزاً قدره 500 دولار لقسم الجراحة عن كل امتحان FLS يُجتاز بنجاح. وتدرّب معظم الجرّاحين الاستشاريين في مركز المحاكاة. وآثر بعض من رسبوا عدم إدراج التنظير ضمن امتيازاتهم المستشفوية. وفي النهاية، شجّعت المستشفيات على FLS أو اشترطته للحصول على الامتيازات المستشفوية.<sup>23</sup>`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Subsequently, CRICO/RMF supported OR Team Simulation training with multimillion dollar grants so that surgeons, anesthesiologists, and nurses could train together. These are just two examples of how a malpractice carrier can advance technical and nontechnical skills with the goal of improving patient safety.`,
              ar: `ولاحقاً، دعمت CRICO/RMF تدريب فريق غرفة العمليات بالمحاكاة بمنحٍ بملايين الدولارات كي يتدرّب الجرّاحون وأطباء التخدير والممرضون معاً. وهذان مجرّد مثالَين على كيف يمكن لشركة تأمين سوء الممارسة أن تُعزّز المهارات التقنية وغير التقنية بهدف تحسين سلامة المريض.`
            }
          }
        ]
      },
      /* ===================== SIMULATION-BASED ASSESSMENT ===================== */
      {
        id: 'assessment',
        title: { en: 'Simulation-Based Assessment', ar: 'التقييم القائم على المحاكاة' },
        intro: { en: 'Technical and nontechnical skills assessment instruments, and trainee autonomy.', ar: 'أدوات تقييم المهارات التقنية وغير التقنية، واستقلالية المتدرّب.' },
        blocks: [
          {
            type: 'paragraph',
            html: {
              en: `As simulation-based training has become best practice in surgical education, interest in skills assessment and associated assessment processes has followed. In surgical education, the assessment of skills is typically divided into two main categories: technical skills and nontechnical skills. Technical skills assessment primarily evaluates proficiency in performing surgical procedures and applies some quantifiable score either to specific actions or steps in a procedure; they may serve as a general measure of manual dexterity, precision, and ability to manipulate surgical instruments. Nontechnical skills assessment is used to evaluate aspects of a surgeon's performance that go beyond technical skills, emphasizing decision-making, communication, and leadership. Most recently a shift to competency-based assessment has driven the development of new tools that measure autonomy in the operative setting. We highlight examples of the most commonly utilized assessment instruments used in surgical education and their benefits and disadvantages (Table 2.1).`,
              ar: `مع صيرورة التدريب القائم على المحاكاة أفضل ممارسةٍ في التعليم الجراحي، تبع ذلك اهتمامٌ بتقييم المهارات والعمليات المرتبطة به. وفي التعليم الجراحي، يُقسَّم تقييم المهارات عادةً إلى فئتين رئيسيتين: المهارات التقنية والمهارات غير التقنية. ويقيّم تقييمُ المهارات التقنية أساساً إتقانَ أداء الإجراءات الجراحية ويطبّق درجةً قابلة للقياس إما على أفعالٍ أو خطواتٍ محددة في الإجراء؛ وقد تكون مقياساً عاماً للبراعة اليدوية والدقّة والقدرة على مناورة الأدوات الجراحية. ويُستخدَم تقييم المهارات غير التقنية لتقييم جوانب أداء الجرّاح التي تتجاوز المهارات التقنية، مع التشديد على اتخاذ القرار والتواصل والقيادة. ومؤخراً، دفع التحوّل نحو التقييم القائم على الكفاءة إلى تطوير أدواتٍ جديدة تقيس الاستقلالية في البيئة العملياتية. ونُبرز أمثلةً على أكثر أدوات التقييم استخداماً في التعليم الجراحي وفوائدها وعيوبها (الجدول 2.1).`
            }
          },
          {
            type: 'table', hy: '★ أدوات التقييم — جدول مرجعي',
            caption: { en: 'TABLE 2.1 — Commonly Used Assessment Instruments in Surgical Education', ar: 'الجدول 2.1 — أدوات التقييم الشائعة في التعليم الجراحي' },
            headers: [
              { en: 'Instrument (type)', ar: 'الأداة (النوع)' },
              { en: 'Description', ar: 'الوصف' },
              { en: 'Benefits / Disadvantages', ar: 'الفوائد / العيوب' }
            ],
            rows: [
              [
                { en: 'Checklists / PSATs (technical)', ar: 'قوائم التحقّق / PSATs (تقنية)' },
                { en: 'Procedure-specific, stepwise tasks scored dichotomously (1 = performed, 0 = not performed). ACS/APDS Phase 1: 16 tools, 14 with stepwise checklists.', ar: 'مهامٌ خاصة بالإجراء، خطوة بخطوة، تُسجَّل ثنائياً (1 = أُدّيت، 0 = لم تُؤدَّ). ACS/APDS المرحلة 1: 16 أداة، 14 منها بقوائم تحقّق متدرّجة.' },
                { en: '+ Easy to develop/use, adaptable, supports formative feedback. − Require direct/video observation; hard to set standards; limited reliability evidence; cannot measure "global" skill.', ar: '+ سهلة التطوير/الاستخدام، قابلة للتكييف، تدعم التغذية الراجعة التكوينية. − تتطلّب مراقبةً مباشرة/بالفيديو؛ يصعب وضع معاييرها؛ أدلة الموثوقية محدودة؛ لا تقيس المهارة «الشاملة».' }
              ],
              [
                { en: 'OSATS (global, general)', ar: 'OSATS (شامل، عام)' },
                { en: 'Objective Structured Assessment of Technical Skills: 7-item global rating, each on a 5-point scale (1 = low/inadequate, 3 = moderate/adequate, 5 = excellent). Introduced 1997; >440 studies.', ar: 'التقييم الموضوعي المنظّم للمهارات التقنية: تقييمٌ شامل من 7 بنود، كلٌّ على مقياس 5 نقاط (1 = منخفض/غير كافٍ، 3 = متوسط/كافٍ، 5 = ممتاز). أُدخِل عام 1997؛ أكثر من 440 دراسة.' },
                { en: '+ Generalizable across procedures; validity evidence for low-stakes/operative use. − Needs observation; lacks step-specific feedback; best paired with a checklist.', ar: '+ قابل للتعميم عبر الإجراءات؛ أدلة صدقٍ للاستخدام منخفض المخاطر/العملياتي. − يحتاج مراقبة؛ يفتقر للتغذية الراجعة الخطوية؛ يُفضَّل اقترانه بقائمة تحقّق.' }
              ],
              [
                { en: 'GOALS (global, laparoscopic)', ar: 'GOALS (شامل، تنظيري)' },
                { en: 'Global Operative Assessment of Laparoscopic Skills: 5 domains (depth perception, bimanual dexterity, efficiency, tissue handling, autonomy), each 5-point. >100 validation studies.', ar: 'التقييم العملياتي الشامل للمهارات التنظيرية: 5 مجالات (إدراك العمق، البراعة الثنائية اليد، الكفاءة، التعامل مع النسيج، الاستقلالية)، كلٌّ 5 نقاط. أكثر من 100 دراسة تحقّق.' },
                { en: '+ Validated for laparoscopic skills and operative setting. − Same as OSATS.', ar: '+ مُتحقَّق منه للمهارات التنظيرية والبيئة العملياتية. − مثل OSATS.' }
              ],
              [
                { en: 'GEARS (global, robotic)', ar: 'GEARS (شامل، روبوتي)' },
                { en: 'Global Evaluative Assessment of Robotic Skills: the 5 GOALS domains + a 6th "robot control." The most studied/applied robotic performance tool.', ar: 'التقييم الشامل لمهارات الروبوت: مجالات GOALS الخمسة + سادس هو «التحكّم بالروبوت». أكثر أدوات أداء الجراحة الروبوتية دراسةً وتطبيقاً.' },
                { en: '+ Validity evidence for robotic skills/operative use; automated metrics show preliminary value. − Same as OSATS.', ar: '+ أدلة صدقٍ للمهارات الروبوتية/الاستخدام العملياتي؛ المقاييس الآلية تُظهِر قيمةً أولية. − مثل OSATS.' }
              ],
              [
                { en: 'NOTSS (nontechnical, individual)', ar: 'NOTSS (غير تقنية، فردية)' },
                { en: 'Non-Technical Skills for Surgeons: 12 items across 4 domains (situation awareness, decision-making, communication & teamwork, leadership), scored 1 (poor)–4 (good).', ar: 'المهارات غير التقنية للجرّاحين: 12 بنداً عبر 4 مجالات (الوعي الظرفي، اتخاذ القرار، التواصل والعمل الجماعي، القيادة)، تُسجَّل من 1 (ضعيف) إلى 4 (جيّد).' },
                { en: '+ Easy to use; robust validity for individual nontechnical skills. − Requires observation; rater training for reliability.', ar: '+ سهلة الاستخدام؛ صدقٌ متين للمهارات غير التقنية الفردية. − تتطلّب مراقبة؛ وتدريب المُقيّمين للموثوقية.' }
              ],
              [
                { en: 'NOTECHS II (nontechnical, team)', ar: 'NOTECHS II (غير تقنية، فريق)' },
                { en: 'Oxford Non-Technical Skills: 16 items across 5 domains (communication/interaction, situation awareness/vigilance, cooperation/team skills, leadership/management, decision-making); mostly 1 (poor)–4 (excellent).', ar: 'مهارات أكسفورد غير التقنية: 16 بنداً عبر 5 مجالات (التواصل/التفاعل، الوعي الظرفي/اليقظة، التعاون/مهارات الفريق، القيادة/الإدارة، اتخاذ القرار)؛ غالباً من 1 (ضعيف) إلى 4 (ممتاز).' },
                { en: '+ Validity evidence supports assessing teams in the operative setting. − Assumes team performance = sum of individuals; requires observation.', ar: '+ أدلة صدقٍ تدعم تقييم الفرق في البيئة العملياتية. − تفترض أن أداء الفريق = مجموع الأفراد؛ وتتطلّب مراقبة.' }
              ],
              [
                { en: 'Zwisch scale (competency / autonomy)', ar: 'مقياس Zwisch (الكفاءة / الاستقلالية)' },
                { en: 'A 4-point autonomy rating (1 = Show and Tell → 4 = Supervision Only). Part of the SIMPL toolkit; can be a response option for any checklist/global assessment.', ar: 'تقييمٌ للاستقلالية من 4 نقاط (1 = العرض والشرح ← 4 = الإشراف فقط). جزء من عُدّة SIMPL؛ ويمكن أن يكون خيار استجابةٍ لأي قائمة تحقّق/تقييم شامل.' },
                { en: '+ Robust validity in simulation and operative settings. − Requires direct/video observation.', ar: '+ صدقٌ متين في بيئتَي المحاكاة والعمليات. − يتطلّب مراقبةً مباشرة/بالفيديو.' }
              ]
            ]
          },
          { type: 'subheading', text: { en: 'Technical Skills — Checklists', ar: 'المهارات التقنية — قوائم التحقّق' } },
          {
            type: 'paragraph',
            html: {
              en: `Procedure-specific assessment tools (PSATs), most commonly referred to as checklists, generally consist of discrete, stepwise tasks that are required to successfully complete a specified procedure framed within specific start points and end points. Most often scored dichotomously (1 = performed, or 0 = not performed), checklists continue to be most often used as the means to provide formative assessment, delivered for the purpose of providing guidance to developing surgeons during instruction and practice. Their use in the training setting has easily and effectively been used to substantiate direct observations during practice in the simulated setting. The most commonly used checklists are those provided within the ACS/APDS Surgery Resident Skills Curriculum.<sup>24</sup> The benefits of procedure-specific checklists include being relatively easy to develop by surgeon-instructors, and they are perceived as easy to score, given their chronologic ordering of steps; thus, they generally require little rater training before their use. The obvious disadvantage of checklists is their inability to measure and report overarching or "global" surgical skill. Additionally, generalizable use across settings and practices is often limited by the differences in instructor or institutional preferences (e.g., differences in anastomoses methods). Finally, and most importantly, determining rigorous pass/fail standards of checklists also can be a challenge, and the scientific evidence (called validity evidence) that would be used to support the use of checklists to assess operative skills is inconsistent. As surgical educators are becoming more aware of checklists' limitations, other types of simulation-based performance assessment tools have been developed, and their validity evidence has been reviewed using updated codified standards.<sup>25</sup>`,
              ar: `تتألّف أدوات التقييم الخاصة بالإجراء (PSATs) — والمعروفة غالباً بقوائم التحقّق — عموماً من مهامَّ منفصلة متدرّجة لازمة لإتمام إجراءٍ محدّد بنجاح ضمن نقاط بدايةٍ ونهايةٍ محددة. وتُسجَّل غالباً ثنائياً (1 = أُدّيت، أو 0 = لم تُؤدَّ)، ولا تزال قوائم التحقّق الأكثر استخداماً وسيلةً لتقديم تقييمٍ تكويني، يُقدَّم بهدف توجيه الجرّاحين النامين أثناء التعليم والممارسة. وقد استُخدمت بسهولةٍ وفعالية في بيئة التدريب لتوثيق المراقبات المباشرة أثناء الممارسة في البيئة المحاكاة. وأكثر قوائم التحقّق استخداماً هي تلك الواردة ضمن منهج مهارات مقيمي الجراحة ACS/APDS.<sup>24</sup> وتشمل فوائد قوائم التحقّق الخاصة بالإجراء سهولتها النسبية في التطوير من قِبل الجرّاحين المعلّمين، ويُنظَر إليها كسهلة التسجيل بحكم ترتيبها الزمني للخطوات؛ ولذا تتطلّب عادةً تدريباً قليلاً للمُقيّم قبل استخدامها. أما العيب الواضح فهو عجزها عن قياس المهارة الجراحية «الشاملة» والإبلاغ عنها. كما أن قابلية تعميم استخدامها عبر البيئات والممارسات كثيراً ما تحدّها اختلافات تفضيلات المدرّب أو المؤسسة (مثل اختلاف طرق المفاغرة). وأخيراً والأهم، فإن تحديد معايير نجاح/رسوب صارمة لقوائم التحقّق قد يكون تحدياً، والأدلة العلمية (أدلة الصدق) التي تُستخدَم لدعم استعمالها في تقييم المهارات العملياتية غير متّسقة. ومع تزايد وعي المعلّمين الجراحيين بحدود قوائم التحقّق، طُوّرت أنواعٌ أخرى من أدوات تقييم الأداء القائمة على المحاكاة، وروجِعت أدلة صدقها وفق معايير مدوّنة محدَّثة.<sup>25</sup>`
            }
          },
          { type: 'subheading', text: { en: 'Global Assessments', ar: 'التقييمات الشاملة' } },
          {
            type: 'paragraph',
            html: {
              en: `Global assessment instruments, often referenced as global rating scales, are tools that provide a comprehensive evaluation of a surgeon's overall performance during a surgical procedure. Unlike assessments that focus on specific procedural skills, a global assessment can be applied to a broad range of procedures because it is intended to measure overarching factors related to the surgeon's competence, such as dexterity and ability to handle tissue. We highlight the global assessments most used in simulation, beginning with the Objective Structured Assessment of Technical Skills (OSATS). The OSATS is a seven-item global assessment in which each item, or domain, is scored on a unique 5-point scale and summed.<sup>26</sup> Since its introduction in 1997, OSATS has been applied widely across numerous surgical applications and has been the focus of over 440 studies, including those that have used the OSATS in its entirety or in a modified form (m-OSATS), and it has been viewed synchronously via live direct observation or asynchronously via digital recordings.`,
              ar: `أدوات التقييم الشاملة — والمشار إليها غالباً بمقاييس التقدير الشاملة — هي أدواتٌ توفّر تقييماً جامعاً لأداء الجرّاح الكلّي أثناء الإجراء الجراحي. وخلافاً للتقييمات التي تركّز على مهاراتٍ إجرائيةٍ محددة، يمكن تطبيق التقييم الشامل على طيفٍ واسع من الإجراءات لأنه يهدف إلى قياس عواملَ جامعة تتعلّق بكفاءة الجرّاح، كالبراعة والقدرة على التعامل مع النسيج. ونُبرز التقييمات الشاملة الأكثر استخداماً في المحاكاة، بدءاً بالتقييم الموضوعي المنظّم للمهارات التقنية (OSATS). وOSATS تقييمٌ شامل من سبعة بنود يُسجَّل كل بندٍ (أو مجال) منها على مقياسٍ فريد من 5 نقاط ثم تُجمَع.<sup>26</sup> ومنذ إدخاله عام 1997، طُبِّق OSATS على نطاقٍ واسع عبر تطبيقاتٍ جراحية عديدة وكان محور أكثر من 440 دراسة، بما فيها تلك التي استخدمته كاملاً أو بصورةٍ مُعدَّلة (m-OSATS)، وشوهِد تزامنياً عبر المراقبة المباشرة الحيّة أو لاتزامنياً عبر التسجيلات الرقمية.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Other global operative skills assessment instruments have been developed for more specific applications (Figs. 2.3 and 2.4). For example, for laparoscopic surgery, the Global Operative Assessment of Laparoscopic Skills (GOALS) instrument measures skills across five domains, including (1) depth perception, (2) bimanual dexterity, (3) efficiency, (4) tissue handling, and (5) autonomy. These are all rated on unique 5-point rating scales.<sup>27</sup> With over 100 referenced validation studies, GOALS and modified versions have been validated for a broad range of laparoscopic procedural skills training, with relevance and value in the operative setting. The Global Evaluative Assessment of Robotic Skills (GEARS) adopted the five GOALS domains with the addition of a sixth, "robot control," which has been successfully applied to robotic surgery.<sup>28</sup> GEARS has become the most studied and applied performance assessment tool for robotic surgery<sup>29</sup> with success demonstrated in training applications.<sup>28,30</sup>`,
              ar: `طُوّرت أدوات تقييمٍ شاملة أخرى للمهارات العملياتية لتطبيقاتٍ أكثر تخصّصاً (الشكلان 2.3 و2.4). فمثلاً، في الجراحة التنظيرية، تقيس أداة التقييم العملياتي الشامل للمهارات التنظيرية (GOALS) المهارات عبر خمسة مجالات: (1) إدراك العمق، (2) البراعة الثنائية اليد، (3) الكفاءة، (4) التعامل مع النسيج، (5) الاستقلالية. وتُقدَّر جميعها على مقاييس فريدة من 5 نقاط.<sup>27</sup> وبأكثر من 100 دراسة تحقّق مرجعية، جرى التحقّق من GOALS ونسخها المعدّلة لطيفٍ واسع من تدريب المهارات الإجرائية التنظيرية، بأهميةٍ وقيمةٍ في البيئة العملياتية. وتبنّى التقييم الشامل لمهارات الروبوت (GEARS) مجالات GOALS الخمسة مع إضافة سادسٍ هو «التحكّم بالروبوت»، وطُبِّق بنجاحٍ على الجراحة الروبوتية.<sup>28</sup> وصارت GEARS أكثر أدوات تقييم الأداء دراسةً وتطبيقاً للجراحة الروبوتية<sup>29</sup> مع نجاحٍ مُثبَت في تطبيقات التدريب.<sup>28,30</sup>`
            }
          },
          {
            type: 'info-box', variant: 'default',
            html: {
              en: `<strong>Figs. 2.3 & 2.4 —</strong> (2.3) The ALL-SAFE laparoscopic skills training system for use in low- and middle-income countries. (2.4) The Fundamentals of Vaginal Surgery skills training system for obstetrics and gynecology.`,
              ar: `<strong>الشكلان 2.3 و2.4 —</strong> (2.3) نظام ALL-SAFE لتدريب المهارات التنظيرية للاستخدام في البلدان منخفضة ومتوسطة الدخل. (2.4) نظام تدريب مهارات أساسيات الجراحة المهبلية للتوليد والنسائية.`
            }
          },
          { type: 'subheading', text: { en: 'Nontechnical Skills', ar: 'المهارات غير التقنية' } },
          {
            type: 'paragraph',
            html: {
              en: `Development of nontechnical skills for surgeons has been recognized as equally important as technical skills in surgical care. A systematic review of 84 articles included 23 different surgery training programs that targeted nontechnical skills.<sup>31</sup> The two most studied training programs that were associated with rigorous assessment were the Non-Technical Skills for Surgeons (NOTSS)<sup>32</sup> and the Oxford Non-Technical Skills (NOTECHS)<sup>33</sup> programs. The 12-item NOTSS assessment instrument was designed to measure individual surgeon's nontechnical skills in the operative setting for the purposes of providing debriefing following a simulated scenario. With aspects that reflect both checklist and global assessments, this easy-to-use instrument has been successfully applied in a variety of specialties, and a systematic review of 12 studies by Jung et al. praised the NOTSS' robust validity evidence to measure individual surgeon's nontechnical skills in the operative setting with reasonable reliability.<sup>34</sup>`,
              ar: `أُقِرّ بأن تطوير المهارات غير التقنية للجرّاحين لا يقلّ أهميةً عن المهارات التقنية في الرعاية الجراحية. وضمّت مراجعةٌ منهجية لـ 84 مقالة 23 برنامجاً مختلفاً للتدريب الجراحي استهدفت المهارات غير التقنية.<sup>31</sup> وكان البرنامجان الأكثر دراسةً والمقترنان بتقييمٍ صارم هما المهارات غير التقنية للجرّاحين (NOTSS)<sup>32</sup> ومهارات أكسفورد غير التقنية (NOTECHS).<sup>33</sup> وصُمّمت أداة NOTSS المؤلّفة من 12 بنداً لقياس المهارات غير التقنية للجرّاح الفرد في البيئة العملياتية بغرض تقديم الاستخلاص بعد سيناريو محاكى. وبجوانبَ تعكس كلاً من قوائم التحقّق والتقييمات الشاملة، طُبِّقت هذه الأداة سهلة الاستخدام بنجاحٍ في اختصاصاتٍ متنوعة، وأشادت مراجعةٌ منهجية لـ 12 دراسة (Jung وزملاؤه) بأدلة صدق NOTSS المتينة لقياس المهارات غير التقنية للجرّاح الفرد في البيئة العملياتية بموثوقيةٍ معقولة.<sup>34</sup>`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `The NOTECHS scale is an assessment instrument born in the aviation world, and it has become the most commonly adapted tool used to assess nontechnical skills of healthcare professional teams. Modified for use in surgical settings, the latest form consists of five nontechnical domains related to crisis resource management, scored on a 4-point scale.<sup>33</sup> Although the primary disadvantage of the NOTECHS tool is that it is founded on the tenuous assumption that a team's performance equals the sum of the individual team members' performances, studies of validity evidence consistently support the tool's use to assess teams' nontechnical skills in the operative setting.<sup>35</sup>`,
              ar: `أما مقياس NOTECHS فأداةُ تقييمٍ وُلدت في عالم الطيران، وصارت الأداة الأكثر تكييفاً لتقييم المهارات غير التقنية لفرق المهنيين الصحيين. وبعد تعديلها للاستخدام في البيئات الجراحية، تتألّف صورتها الأحدث من خمسة مجالاتٍ غير تقنية تتعلّق بإدارة موارد الأزمات، تُسجَّل على مقياس 4 نقاط.<sup>33</sup> ومع أن العيب الرئيسي لأداة NOTECHS هو قيامها على افتراضٍ هشّ بأن أداء الفريق يساوي مجموع أداء أفراده، فإن دراسات أدلة الصدق تدعم باستمرار استخدامها لتقييم المهارات غير التقنية للفرق في البيئة العملياتية.<sup>35</sup>`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Most of the assessments described have demonstrated their value beyond simulation-based training, with some evidence that supports measuring surgical performance skills in the operative setting. For example, the systematic review by Grüter et al. examined and graded the validity evidence presented by 55 studies of the appropriateness of commonly used surgery performance assessment tools in the operative setting.<sup>36</sup> Of the studies examined, 11 reported findings that adequately supported the assessment tools' use in the operative setting with measures that directly related to patient outcomes. Although all studies were limited to the fields of colorectal and bariatric surgery, three studies supported the use of global rating scales, and eight supported the use of checklist ("procedure-specific assessment") tools. These findings provided early validity evidence that supports the utilization of commonly used assessment tools to translate performance measures from the simulated surgical field to surgical practice. This area of research is particularly important as surgical educators, hospital leadership, and credentialing bodies are striving to ensure that simulation-based surgical skills are successfully and safely translated to patient care in the operative setting. This opinion is reflected by the ABS and other key surgical education partners as they have shifted from time-based requirements to competency-based requirements.<sup>37</sup> These range from specific entrustable professional activities (EPAs) to broader measures of autonomy, all with the intent to ensure graduating surgical trainees are well prepared for independent practice.`,
              ar: `أظهرت معظم التقييمات الموصوفة قيمتها فيما يتجاوز التدريب القائم على المحاكاة، مع بعض الأدلة الداعمة لقياس مهارات الأداء الجراحي في البيئة العملياتية. فمثلاً، فحصت المراجعة المنهجية لـ Grüter وزملائه وصنّفت أدلة الصدق المقدّمة من 55 دراسة لمدى ملاءمة أدوات تقييم الأداء الجراحي الشائعة في البيئة العملياتية.<sup>36</sup> ومن الدراسات المفحوصة، أبلغت 11 دراسة نتائج تدعم بكفايةٍ استخدام أدوات التقييم في البيئة العملياتية بمقاييس تتّصل مباشرةً بمخرَجات المريض. ومع أن جميع الدراسات اقتصرت على مجالَي جراحة القولون والمستقيم وجراحة البدانة، فإن ثلاث دراسات دعمت استخدام مقاييس التقدير الشاملة، وثماني دعمت استخدام أدوات قوائم التحقّق («التقييم الخاص بالإجراء»). ووفّرت هذه النتائج أدلة صدقٍ مبكّرة تدعم استخدام أدوات التقييم الشائعة في نقل مقاييس الأداء من الحقل الجراحي المحاكى إلى الممارسة الجراحية. وهذا المجال البحثي مهمٌّ بوجهٍ خاص إذ يسعى المعلّمون الجراحيون وقيادات المستشفيات وهيئات منح الاعتماد لضمان نقل المهارات الجراحية القائمة على المحاكاة بنجاحٍ وأمانٍ إلى رعاية المريض في البيئة العملياتية. ويتجلّى هذا الرأي لدى ABS وشركاء التعليم الجراحي الرئيسيين الآخرين مع تحوّلهم من المتطلّبات القائمة على الزمن إلى المتطلّبات القائمة على الكفاءة.<sup>37</sup> وتتراوح هذه من أنشطةٍ مهنيةٍ محددة يُؤتمَن عليها (EPAs) إلى مقاييس استقلاليةٍ أوسع، وكلّها بقصد ضمان أن المتدرّجين الجراحيين الخرّيجين مهيّؤون جيداً للممارسة المستقلة.`
            }
          },
          {
            type: 'paragraph', hy: '★ الاستقلالية — مقياس Zwisch وعُدّة SIMPL',
            html: {
              en: `The most widely used measure of the intraoperative trainee, typically a surgery resident, is autonomy. This has been readily accepted and applied in the surgery education setting using the Zwisch scale.<sup>38</sup> Now incorporated into the System for Improving and Measuring Procedural Learning (SIMPL) assessment toolkit (simpl.org), the Zwisch scale is a 4-point rating scale that ranges from 1 (Show and Tell), in which the trainee is watching and learning, to 4 (Supervision Only), in which the trainee is operating autonomously with supervision alone. It can be applied as the response option to any assessment of surgical task or procedure within a checklist or global assessment.<sup>39</sup> The SIMPL assessment toolkit, which also takes operative supervision and case complexity into consideration, has been demonstrated to be an effective tool to track trainee operative performance and autonomy in general surgery and a variety of specialties including cardiothoracic, otolaryngology, pediatric, urology, and vascular surgery. With widespread acceptance as a measure of trainees' autonomy in the OR, the SIMPL toolkit could easily be applied earlier in training, such as in the simulation laboratory, to better support a culture of ongoing formative feedback in the operative setting, which ultimately promotes lifelong learning.`,
              ar: `أكثر مقاييس المتدرّب أثناء العملية استخداماً — وهو عادةً مقيم الجراحة — هو الاستقلالية. وقد لقيت قبولاً وتطبيقاً سهلين في بيئة التعليم الجراحي عبر مقياس Zwisch.<sup>38</sup> وبعد إدماجه الآن في عُدّة تقييم نظام تحسين وقياس التعلّم الإجرائي (SIMPL) (simpl.org)، يكون مقياس Zwisch مقياس تقديرٍ من 4 نقاط يتراوح من 1 (العرض والشرح) حيث يشاهد المتدرّب ويتعلّم، إلى 4 (الإشراف فقط) حيث يجري المتدرّب العملية باستقلاليةٍ بإشرافٍ وحسب. ويمكن تطبيقه كخيار استجابةٍ لأي تقييمٍ لمهمةٍ أو إجراءٍ جراحي ضمن قائمة تحقّقٍ أو تقييمٍ شامل.<sup>39</sup> وقد ثبت أن عُدّة SIMPL — التي تأخذ أيضاً الإشراف العملياتي وتعقيد الحالة بالحسبان — أداةٌ فعّالة لتتبّع أداء المتدرّب العملياتي واستقلاليته في الجراحة العامة وطيفٍ من الاختصاصات منها القلب والصدر، والأنف والأذن والحنجرة، والأطفال، والمسالك البولية، والأوعية. وبقبولها الواسع كمقياسٍ لاستقلالية المتدرّبين في غرفة العمليات، يمكن تطبيق عُدّة SIMPL بسهولةٍ في وقتٍ أبكر من التدريب، كالمختبر المحاكى، لدعمٍ أفضل لثقافة التغذية الراجعة التكوينية المستمرة في البيئة العملياتية، بما يعزّز التعلّم مدى الحياة في النهاية.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `The research that is used to evaluate the quality of surgical skills assessment tools has become more sophisticated since the introduction of OSATS 26 years ago. Earlier validity research was initially wrapped in the language of "face validity," a subjective observation of relevance and value from an expert. Now, contemporary practices that are used to evaluate performance assessments' value and rigor are more aligned with those found in high-stakes medical assessment, such as those used in Board examinations, and include a taxonomy that reflects the updated standards,<sup>25</sup> modern frameworks, and necessary science-based validity evidence. This reflects a rich selection of research methods and psychometric statistical analyses required to support or refute an assessment tool's use to assess a nascent surgeon's skill in the OR (Fig. 2.5). Recent works in the surgical training arena have demonstrated a shift to focusing on modern methods, which reflects a higher level of rigor when evaluating the quality and value of measures used to assess trainees' surgical skills in the simulated setting.<sup>40,41</sup>`,
              ar: `صار البحث المُستخدَم لتقييم جودة أدوات تقييم المهارات الجراحية أكثر تطوّراً منذ إدخال OSATS قبل 26 عاماً. فقد كان بحث الصدق الأبكر مُغلَّفاً بلغة «الصدق الظاهري» (face validity)، وهو ملاحظةٌ ذاتية للأهمية والقيمة من خبير. أما الآن، فالممارسات المعاصرة المُستخدَمة لتقييم قيمة تقييمات الأداء وصرامتها أكثر توافقاً مع تلك الموجودة في التقييم الطبي عالي المخاطر، كتلك المستخدَمة في امتحانات البورد، وتتضمّن تصنيفاً يعكس المعايير المحدَّثة،<sup>25</sup> والأطر الحديثة، وأدلة الصدق العلمية اللازمة. ويعكس هذا انتقاءً غنياً من مناهج البحث والتحليلات الإحصائية النفسية القياسية اللازمة لدعم أو دحض استخدام أداة تقييمٍ لتقييم مهارة جرّاحٍ ناشئ في غرفة العمليات (الشكل 2.5). وقد أظهرت أعمالٌ حديثة في ساحة التدريب الجراحي تحوّلاً نحو التركيز على المناهج الحديثة، بما يعكس مستوى صرامةٍ أعلى عند تقييم جودة وقيمة المقاييس المستخدَمة لتقييم مهارات المتدرّبين الجراحية في البيئة المحاكاة.<sup>40,41</sup>`
            }
          },
          {
            type: 'info-box', variant: 'default',
            html: {
              en: `<strong>Fig. 2.5 —</strong> Research and sources of validity evidence used to evaluate the quality of assessment measures in surgical performance: Test Content, Internal Structure, Response Process, and Consequences of Testing — each with its research question, evidence, and example.`,
              ar: `<strong>الشكل 2.5 —</strong> البحث ومصادر أدلة الصدق المستخدَمة لتقييم جودة مقاييس الأداء الجراحي: محتوى الاختبار، والبنية الداخلية، وعملية الاستجابة، وعواقب الاختبار — لكلٍّ منها سؤاله البحثي ودليله ومثاله.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `The benefits of increased rigor of simulation-based surgical training and assessment have begun to translate to the operative and clinical settings. In the OR, naïve trainees have demonstrated improvements in robotic operative skill after access to 1 month of a simulation-based training program with defined competency goals.<sup>42</sup> Another multi-institutional study on the impact of simulation-based surgical training goals on over 1000 urology surgical cases indicated that simulation-based training that employed OSATS as the formative assessment led to fewer complications and injuries in the OR.<sup>43</sup> The benefits of simulation-based assessments have been demonstrated in the clinical setting as well. A simple half-hour, hands-on experience in which primary care residents practiced examining simulated newborns for developmental hip dysplasia with formative assessment and guided feedback from an orthopedic surgeon instructor resulted in residents clinically diagnosing over 1000 newborns. This was associated with higher diagnostic agreement with hip ultrasounds than with primary care physicians (Fig. 2.6).<sup>44</sup>`,
              ar: `بدأت فوائد ازدياد صرامة التدريب والتقييم الجراحي القائم على المحاكاة تنتقل إلى البيئتين العملياتية والسريرية. ففي غرفة العمليات، أظهر متدرّبون مبتدئون تحسّناً في المهارة العملياتية الروبوتية بعد إتاحة شهرٍ من برنامج تدريبٍ قائم على المحاكاة بأهداف كفاءةٍ محددة.<sup>42</sup> وأشارت دراسةٌ أخرى متعددة المؤسسات حول أثر أهداف التدريب الجراحي القائم على المحاكاة على أكثر من 1000 حالة جراحة مسالك بولية إلى أن التدريب القائم على المحاكاة الذي استخدم OSATS كتقييمٍ تكويني أدّى إلى مضاعفاتٍ وإصاباتٍ أقل في غرفة العمليات.<sup>43</sup> وأُثبتت فوائد التقييمات القائمة على المحاكاة في البيئة السريرية أيضاً. فتجربةٌ عملية بسيطة لنصف ساعة تدرّب فيها مقيمو الرعاية الأولية على فحص مواليد محاكين لخلل التنسّج الوركي التطوّري مع تقييمٍ تكويني وتغذيةٍ راجعة موجَّهة من جرّاح عظامٍ معلّم أفضت إلى تشخيص المقيمين سريرياً لأكثر من 1000 وليد. وترافق ذلك مع توافقٍ تشخيصي مع إيكو الورك أعلى منه لدى أطباء الرعاية الأولية (الشكل 2.6).<sup>44</sup>`
            }
          },
          {
            type: 'info-box', variant: 'default',
            html: {
              en: `<strong>Fig. 2.6 —</strong> The Michigan Hip (MiHip) developmental hip dysplasia examination skills simulator for pediatrics, showing correct examinee hand placement.`,
              ar: `<strong>الشكل 2.6 —</strong> محاكي مهارات فحص خلل التنسّج الوركي التطوّري «Michigan Hip (MiHip)» للأطفال، يُظهِر وضع يدَي الفاحص الصحيح.`
            }
          }
        ]
      }
      ,
      /* ===================== PROFICIENCY-BASED TRAINING ===================== */
      {
        id: 'proficiency',
        title: { en: 'Proficiency-Based Training and Learning Transfer', ar: 'التدريب القائم على الإتقان ونقل التعلّم' },
        intro: { en: 'Deliberate practice, training to a goal, and translation to patient outcomes.', ar: 'الممارسة المتعمّدة، والتدريب نحو هدف، والانتقال إلى مخرَجات المريض.' },
        blocks: [
          {
            type: 'paragraph',
            html: {
              en: `As mentioned earlier, adopting simulation into surgical education has resulted in surgeons developing skills and gaining a much deeper awareness of established learning theories. Although early studies documented the educational benefit of simulation-based training, the training protocols were crude by today's standards. For example, in the first study that documented the transferability of laparoscopic skills from the simulation environment to the actual OR using live patients, the surgery residents were required to train for 5 hours on box-trainer exercises.<sup>1</sup> Although this may sound reasonable, such protocols failed to maximally optimize performance because they lacked the foundational scientific principles required for effective psychomotor learning, intraoperative decision-making, or surgical anatomy.`,
              ar: `كما ذُكِر سابقاً، أدّى تبنّي المحاكاة في التعليم الجراحي إلى تطوير الجرّاحين لمهاراتهم واكتسابهم وعياً أعمق بكثيرٍ بنظريات التعلّم الراسخة. ومع أن الدراسات المبكّرة وثّقت الفائدة التعليمية للتدريب القائم على المحاكاة، كانت بروتوكولات التدريب بدائيةً بمعايير اليوم. فمثلاً، في أول دراسةٍ وثّقت قابلية نقل المهارات التنظيرية من بيئة المحاكاة إلى غرفة العمليات الفعلية باستخدام مرضى أحياء، طُلِب من مقيمي الجراحة التدرّب 5 ساعاتٍ على تمارين مُدرّب الصندوق (box trainer).<sup>1</sup> ومع أن هذا قد يبدو معقولاً، فإن مثل هذه البروتوكولات أخفقت في تحقيق الأداء الأمثل لأنها افتقرت إلى المبادئ العلمية الأساسية اللازمة للتعلّم النفسي الحركي الفعّال، أو اتخاذ القرار أثناء العملية، أو التشريح الجراحي.`
            }
          },
          {
            type: 'paragraph', hy: '★ Ericsson — الممارسة المتعمّدة (Deliberate Practice)',
            html: {
              en: `Anders Ericsson, PhD, was a well-cited psychologist who dedicated his entire career to investigating how individuals develop expertise. Ericsson established the concept of deliberate practice, which involves "the identification of areas for improvement by reflection on performance, followed by intentional adjustments in approach and evaluation of the resultant impact."<sup>45–47</sup> His research demonstrated that the individuals who achieve the maximum level of skill are actively involved in the process of deliberate practice over an accumulated practice time of at least 10,000 hours. Ericsson proposed that through this process the learner continually pushes themselves to improve gradually and continually. Successful improvement requires three conditions for proper execution of deliberate practice to be met. Participants (1) are instructed about specific aspects of performance for a predetermined and well-defined task; (2) obtain detailed, immediate feedback on their performance; and (3) have many opportunities to improve their performance gradually by performing the same or similar tasks repeatedly.`,
              ar: `كان أندرس إريكسون (Anders Ericsson)، الحائز على الدكتوراه، عالم نفسٍ كثير الاستشهاد كرّس مسيرته كاملةً لدراسة كيفية تطوّر الخبرة لدى الأفراد. وأرسى إريكسون مفهوم الممارسة المتعمّدة، الذي يتضمّن «تحديد مجالات التحسين بالتأمّل في الأداء، يتبعه تعديلاتٌ مقصودة في المقاربة وتقييمٌ للأثر الناتج».<sup>45–47</sup> وأظهر بحثه أن الأفراد الذين يبلغون أقصى مستوى مهارةٍ ينخرطون فاعلين في عملية الممارسة المتعمّدة على مدى زمن ممارسةٍ متراكم لا يقلّ عن 10,000 ساعة. واقترح إريكسون أن المتعلّم عبر هذه العملية يدفع نفسه باستمرار للتحسّن تدريجياً وباطّراد. ويتطلّب التحسّن الناجح استيفاء ثلاثة شروطٍ للتنفيذ السليم للممارسة المتعمّدة. فالمشاركون: (1) يُوجَّهون بشأن جوانب أداءٍ محددة لمهمةٍ مُحدَّدة مسبقاً وواضحة المعالم؛ (2) ويحصلون على تغذيةٍ راجعة مفصّلة وفورية عن أدائهم؛ (3) ولديهم فرصٌ كثيرة لتحسين أدائهم تدريجياً بأداء المهمة نفسها أو مهامَّ مشابهة مراراً.`
            }
          },
          {
            type: 'info-box', variant: 'default',
            html: {
              en: `<strong>Fig. 2.7 —</strong> A stepwise progression of proficiency-based training: (1) Curriculum orientation; (2) Baseline performance assessment; (3) Training until performance goal is reached*; (4) Final performance assessment. *Performance assessment metrics must be supported by validity evidence.`,
              ar: `<strong>الشكل 2.7 —</strong> تدرّجٌ مرحلي للتدريب القائم على الإتقان: (1) التعريف بالمنهج؛ (2) تقييم الأداء الأساسي (المرجعي)؛ (3) التدريب حتى بلوغ هدف الأداء*؛ (4) تقييم الأداء النهائي. *يجب أن تكون مقاييس تقييم الأداء مدعومة بأدلة صدق.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Fortunately, the field of simulation embraced these principles, and significant advancements were made by establishing proficiency-based curricula (Fig. 2.7). The first study to use this paradigm was known as the "VR to OR" study. This study documented six times fewer errors during laparoscopic cholecystectomies performed on actual patients after surgery residents completed simulation-based training.<sup>48</sup> Importantly, this study required the learners to practice until predefined expert levels were reached on the VR simulator. As a result, the time it took for learners to complete the training varied from 3 to 8 hours. Thus, instead of mandating an arbitrary, predetermined number of hours or repetitions, this study introduced the concept that training should be tailored to the individual and that the focus should be on achieving a uniformly high level of performance.`,
              ar: `لحسن الحظ، تبنّى مجال المحاكاة هذه المبادئ، وتحقّقت تطوّراتٌ مهمة بإنشاء مناهج قائمةٍ على الإتقان (الشكل 2.7). وعُرفت أول دراسةٍ تستخدم هذا النموذج باسم دراسة «VR to OR» (من الواقع الافتراضي إلى غرفة العمليات). ووثّقت هذه الدراسة أخطاءً أقل بست مرّاتٍ أثناء عمليات استئصال المرارة التنظيرية على مرضى فعليين بعد إتمام مقيمي الجراحة تدريباً قائماً على المحاكاة.<sup>48</sup> والمهم أن هذه الدراسة اشترطت على المتعلّمين التدرّب حتى بلوغ مستويات الخبرة المحدّدة مسبقاً على محاكي الواقع الافتراضي. ونتيجةً لذلك، تباين الوقت الذي استغرقه المتعلّمون لإتمام التدريب من 3 إلى 8 ساعات. وهكذا، بدلاً من فرض عددٍ اعتباطيٍّ محدَّد مسبقاً من الساعات أو التكرارات، أدخلت هذه الدراسة مفهوم أن التدريب ينبغي أن يُفصَّل للفرد وأن يكون التركيز على بلوغ مستوى أداءٍ عالٍ موحَّد.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Indeed, the rate of skill acquisition may vary considerably, even among learners at a similar level. For example, the FLS proficiency-based curriculum has been in widespread use since it was first published in 2007.<sup>49</sup> An initial study documented that complete novices (medical students) started with a wide variety of baseline skill levels and that training time varied considerably (from 6–14 hours) for the learners to reach proficiency on all five tasks.<sup>50</sup> After proficiency-based training, the learners had much less performance variability, and all achieved a high level of performance that surpassed the minimum passing score for the FLS certification examination. A follow-up study documented similar learning curves and educational benefit for surgery residents who completed the FLS proficiency-based curriculum (Fig. 2.8).<sup>51</sup> This study also documented 92% skill retention at 2 years for postgraduate year (PGY) 4 to 5 residents who participated in ongoing proficiency-based training for laparoscopic suturing; this protocol proved effective in decreasing skill decay for complex skills after initial training.`,
              ar: `بل إن معدّل اكتساب المهارة قد يتباين تبايناً كبيراً، حتى بين متعلّمين في مستوىً متماثل. فمثلاً، منهج FLS القائم على الإتقان قيد الاستخدام الواسع منذ نُشِر أول مرة عام 2007.<sup>49</sup> ووثّقت دراسةٌ أولية أن المبتدئين تماماً (طلاب الطب) بدؤوا بمستويات مهارةٍ أساسية متنوعة جداً وأن زمن التدريب تباين كثيراً (من 6 إلى 14 ساعة) لبلوغ المتعلّمين الإتقان في المهام الخمس كلّها.<sup>50</sup> وبعد التدريب القائم على الإتقان، صار لدى المتعلّمين تباينٌ أداءٌ أقل بكثير، وبلغوا جميعاً مستوى أداءٍ عالٍ تجاوز الحد الأدنى للنجاح في امتحان شهادة FLS. ووثّقت دراسة متابعة منحنيات تعلّمٍ وفائدةً تعليميةً مماثلة لمقيمي الجراحة الذين أتمّوا منهج FLS القائم على الإتقان (الشكل 2.8).<sup>51</sup> ووثّقت هذه الدراسة أيضاً احتفاظاً بالمهارة بنسبة 92% بعد سنتين لمقيمي السنتين الرابعة والخامسة (PGY 4–5) الذين شاركوا في تدريبٍ مستمر قائم على الإتقان للخياطة التنظيرية؛ وأثبت هذا البروتوكول فعاليته في تقليل اضمحلال المهارة في المهارات المعقّدة بعد التدريب الأولي.`
            }
          },
          {
            type: 'info-box', variant: 'default',
            html: {
              en: `<strong>Fig. 2.8 —</strong> Performance of postgraduate year 4 to 5 residents (n = 20) who took the FLS certification examination. The overall score at each testing interval represents performance for all five FLS tasks; the minimum passing score is ≥270. All residents underwent proficiency-based training between pretest and posttest. Skill retention at 2 years was 92%, and all residents passed the FLS examination.`,
              ar: `<strong>الشكل 2.8 —</strong> أداء مقيمي السنتين الرابعة والخامسة (العدد = 20) الذين تقدّموا لامتحان شهادة FLS. تمثّل الدرجة الكلّية عند كل فترة اختبارٍ الأداءَ في مهام FLS الخمس كلّها؛ والحد الأدنى للنجاح ≥270. وخضع جميع المقيمين لتدريبٍ قائم على الإتقان بين الاختبار القبلي والبعدي. وكان الاحتفاظ بالمهارة بعد سنتين 92%، ونجح جميع المقيمين في امتحان FLS.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Validity evidence that supports the metrics used to assess a particular learner's performance is critical to ensure the value of proficiency-based curricula. Traditional studies have established expert-derived performance levels through a series of investigations. First, experts known to have the specific skills relevant to the simulated tasks are recruited to perform consecutive repetitions of each task. Most commonly, outliers are usually defined (for example, those >2 standard deviations [SD] beyond the mean) and excluded, with the trimmed mean being used to represent the expected expert performance. Next, the performance data from nonexpert learners of various levels are also collected. If the performance between known groups of varying levels of expertise is determined to be significantly different, then sufficient evidence exists to justify the use of expert performance levels as a training goal. If such evidence-based data are not available, then using performance scores as a training end point within a proficiency-based curriculum is not justified. For example, a commercially available simulator may generate automated metrics, but without validity evidence to support their use, such metrics may not accurately assess performance, so using them as training goals may be inappropriate.`,
              ar: `تُعدّ أدلة الصدق الداعمة للمقاييس المستخدَمة لتقييم أداء متعلّمٍ معيّن حاسمةً لضمان قيمة المناهج القائمة على الإتقان. وقد أرست الدراسات التقليدية مستويات أداءٍ مُشتقّة من الخبراء عبر سلسلةٍ من الاستقصاءات. أولاً، يُستقدَم خبراءُ معروفون بامتلاك المهارات المحددة المتعلّقة بمهام المحاكاة لأداء تكراراتٍ متتالية لكل مهمة. وغالباً تُحدَّد القيم الشاذّة (مثلاً تلك التي تتجاوز المتوسط بأكثر من انحرافين معياريين [SD]) وتُستبعَد، ويُستخدَم المتوسط المشذّب (trimmed mean) لتمثيل الأداء الخبير المتوقَّع. ثم تُجمَع أيضاً بيانات أداء المتعلّمين غير الخبراء بمستوياتٍ متنوعة. وإذا تبيّن أن الأداء بين مجموعاتٍ معلومةٍ متفاوتة مستوى الخبرة مختلفٌ اختلافاً ذا دلالة، فعندئذٍ توجد أدلةٌ كافية لتبرير استخدام مستويات أداء الخبراء كهدفٍ تدريبي. وإذا لم تتوفّر مثل هذه البيانات القائمة على الأدلة، فإن استخدام درجات الأداء كنقطة نهايةٍ تدريبية ضمن منهجٍ قائم على الإتقان غير مبرَّر. فمثلاً، قد يولّد محاكٍ تجاري متوفّر مقاييس آلية، لكن دون أدلة صدقٍ تدعم استخدامها، قد لا تقيّم تلك المقاييس الأداء بدقّة، فيكون استخدامها كأهدافٍ تدريبية غير ملائم.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `For curricula that use performance standards formed by validity evidence, the expert level often is "softened" by 1 or 2 SD, depending on the learner level, to limit frustration that may be associated with overly ambitious proficiency levels and to allow for more gradual development of expertise over time. Additionally, many protocols stipulate that the learner must achieve an established proficiency level on two consecutive attempts to verify that the learner is at the desired skill level. To reinforce skill acquisition further, some protocols will also require an arbitrary number of repetitions at or beyond the proficiency level once initial proficiency has been achieved. For example, the FLS curriculum requires that the proficiency level for intracorporeal knot tying must be met on two consecutive repetitions followed by 10 additional nonconsecutive repetitions during the initial phase of training.`,
              ar: `أما المناهج التي تستخدم معايير أداءٍ مُشكَّلة بأدلة صدق، فكثيراً ما يُخفَّف («يُليَّن») مستوى الخبير بمقدار انحرافٍ معياري أو اثنين، بحسب مستوى المتعلّم، للحدّ من الإحباط الذي قد يرافق مستويات إتقانٍ مفرطة الطموح وللسماح بتطوّرٍ أكثر تدرّجاً للخبرة عبر الزمن. كما تشترط كثيرٌ من البروتوكولات أن يبلغ المتعلّم مستوى إتقانٍ مُحدَّداً في محاولتين متتاليتين للتحقّق من أنه في مستوى المهارة المرغوب. ولتعزيز اكتساب المهارة أكثر، تشترط بعض البروتوكولات أيضاً عدداً اعتباطياً من التكرارات عند مستوى الإتقان أو فوقه بعد بلوغ الإتقان الأولي. فمثلاً، يشترط منهج FLS بلوغ مستوى إتقان عقد الخياطة داخل الجسم في تكرارين متتاليين يتبعهما 10 تكراراتٍ إضافية غير متتالية خلال الطور الأولي من التدريب.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Over the past two decades, the previously mentioned training theories and concepts have been widely implemented within surgical simulation. Although performance thresholds may be appropriately established for any type of simulation, proficiency-based training is particularly well suited for task training. Often a protocol may be followed that introduces a set of tasks to the learner during an initial orientation session; this series of events ensures that the learner is familiar with the tasks, and it also facilitates a proctored baseline assessment. Then the learner can self-practice until proficiency is reached. Often this phase of self-assessment is done with the learner using available resources like video tutorials, which show correct task performance, tips and tricks, and errors to avoid. Alternatively, learners may participate in additional proctored coaching sessions when resources are available. Finally, a proctored posttest is completed to facilitate a final assessment; this ensures that a suitable level of performance has been achieved and enables an opportunity to offer remediation if needed.`,
              ar: `على مدى العقدين الماضيين، طُبِّقت نظريات التدريب ومفاهيمه المذكورة سابقاً على نطاقٍ واسع ضمن المحاكاة الجراحية. ومع أن عتبات الأداء قد تُحدَّد بشكلٍ ملائم لأي نوعٍ من المحاكاة، فإن التدريب القائم على الإتقان مناسبٌ بوجهٍ خاص لتدريب المهام. وكثيراً ما يُتَّبع بروتوكولٌ يقدّم مجموعةً من المهام للمتعلّم خلال جلسة تعريفٍ أولية؛ وتضمن هذه السلسلة من الأحداث أن المتعلّم على درايةٍ بالمهام، كما تيسّر تقييماً أساسياً تحت إشراف مراقب. ثم يمكن للمتعلّم التدرّب ذاتياً حتى بلوغ الإتقان. وغالباً يُجرى طور التقييم الذاتي هذا باستخدام المتعلّم موارد متاحة كالدروس بالفيديو، التي تُظهِر الأداء الصحيح للمهمة والنصائح والحيل والأخطاء الواجب تجنّبها. وبدلاً من ذلك، قد يشارك المتعلّمون في جلسات تدريبٍ إضافية تحت إشراف مراقب عند توفّر الموارد. وأخيراً، يُجرى اختبارٌ بعديٌّ تحت إشراف مراقب لتيسير تقييمٍ نهائي؛ يضمن بلوغ مستوى أداءٍ ملائم ويتيح فرصةً لتقديم المعالجة (العلاجية التعليمية) إن لزمت.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `This framework for proficiency-based curricula is beneficial in several ways, especially compared with traditional time- or exposure-based curricula (Fig. 2.9). First, the learners are motivated to reach a known level of expertise. Second, the effectiveness of the educational experience is maximized. Practice is tailored to the individual, allowing learners to take as much time as needed to master the assigned skills. Ultimately, learners are expected to achieve a suitable level of performance, and there is usually very little variability in performance after training. Third, the learning process is efficient. Learners who master a skill rapidly can move on to other pursuits and do not waste time in unnecessary practice. Similarly, many curricula rely heavily on self-directed practice rather than mentored sessions, such that personnel resources are minimized. Numerous examples of such curricula have been described and successfully implemented for open, laparoscopic, robotic, and endoscopic skills (Table 2.2).<sup>50–57</sup>`,
              ar: `يفيد هذا الإطار للمناهج القائمة على الإتقان بطرقٍ عدّة، خاصةً مقارنةً بالمناهج التقليدية القائمة على الزمن أو التعرّض (الشكل 2.9). أولاً، يكون المتعلّمون مدفوعين لبلوغ مستوى خبرةٍ معلوم. ثانياً، تُعظَّم فعالية الخبرة التعليمية. فالممارسة مُفصَّلة للفرد، بما يتيح للمتعلّمين أخذ ما يلزم من وقتٍ لإتقان المهارات المُسنَدة. وفي النهاية، يُتوقَّع من المتعلّمين بلوغ مستوى أداءٍ ملائم، وعادةً يكون تباين الأداء بعد التدريب ضئيلاً جداً. ثالثاً، تكون عملية التعلّم كفؤة. فالمتعلّمون الذين يُتقنون مهارةً بسرعةٍ يمكنهم الانتقال إلى مساعٍ أخرى ولا يهدرون الوقت في ممارسةٍ غير ضرورية. وبالمثل، تعتمد كثيرٌ من المناهج اعتماداً كبيراً على الممارسة الموجَّهة ذاتياً بدل الجلسات الموجَّهة بمرشد، بحيث تُقلَّص الموارد البشرية. وقد وُصفت أمثلةٌ عديدة لمثل هذه المناهج ونُفِّذت بنجاحٍ للمهارات المفتوحة والتنظيرية والروبوتية والتنظيرية الداخلية (الجدول 2.2).<sup>50–57</sup>`
            }
          },
          {
            type: 'info-box', variant: 'default',
            html: {
              en: `<strong>Fig. 2.9 — Traditional (time/exposure) vs Proficiency-based training.</strong> Time/exposure: <em>Strengths</em> — convenient, useful for whole procedures; <em>Weaknesses</em> — arbitrary duration, one-size-fits-all. Proficiency-based: <em>Strengths</em> — tailored to the individual, learners uniformly achieve suitable performance; <em>Weaknesses</em> — variable final performance, goals may be frustrating if too strenuous.`,
              ar: `<strong>الشكل 2.9 — التدريب التقليدي (الزمن/التعرّض) مقابل القائم على الإتقان.</strong> الزمن/التعرّض: <em>نقاط القوة</em> — مريح، ومفيد للعمليات الكاملة؛ <em>نقاط الضعف</em> — مدّةٌ اعتباطية، ومقاسٌ واحد للجميع. القائم على الإتقان: <em>نقاط القوة</em> — مُفصَّل للفرد، والمتعلّمون يبلغون أداءً ملائماً بشكلٍ موحَّد؛ <em>نقاط الضعف</em> — أداءٌ نهائيٌّ متباين، وقد تكون الأهداف مُحبِطة إن كانت مرهقةً جداً.`
            }
          },
          {
            type: 'table',
            caption: { en: 'TABLE 2.2 — Examples of Proficiency-Based Task Training Curricula in Surgery', ar: 'الجدول 2.2 — أمثلة على مناهج تدريب المهام القائمة على الإتقان في الجراحة' },
            headers: [
              { en: 'Content domain', ar: 'المجال' },
              { en: 'Curriculum', ar: 'المنهج' },
              { en: 'Targeted learners', ar: 'المتعلّمون المستهدَفون' },
              { en: 'Time to proficiency', ar: 'الزمن حتى الإتقان' }
            ],
            rows: [
              [{ en: 'Open skills', ar: 'مهارات مفتوحة' }, { en: 'Basic suturing and knot tying<sup>53</sup>', ar: 'الخياطة وعقد العقد الأساسية<sup>53</sup>' }, { en: 'Senior students & junior residents', ar: 'طلاب متقدّمون ومقيمون مبتدئون' }, { en: '12.7 ± 5.3 h (range 6.9–37.1) for PGY1', ar: '12.7 ± 5.3 ساعة (المدى 6.9–37.1) لـ PGY1' }],
              [{ en: 'Open skills', ar: 'مهارات مفتوحة' }, { en: 'Intermediate suturing and knot tying<sup>54</sup>', ar: 'خياطة وعقد متوسطة<sup>54</sup>' }, { en: 'Junior residents', ar: 'مقيمون مبتدئون' }, { en: '3.4 ± 3.8 h (range 1–20) for PGY1', ar: '3.4 ± 3.8 ساعة (المدى 1–20) لـ PGY1' }],
              [{ en: 'Laparoscopic skills', ar: 'مهارات تنظيرية' }, { en: 'Fundamentals of Laparoscopic Surgery (FLS)<sup>51</sup>', ar: 'أساسيات الجراحة التنظيرية (FLS)<sup>51</sup>' }, { en: 'Junior & intermediate residents', ar: 'مقيمون مبتدئون ومتوسطون' }, { en: '9.7 ± 2.4 h (range 6–14) for novices', ar: '9.7 ± 2.4 ساعة (المدى 6–14) للمبتدئين' }],
              [{ en: 'Laparoscopic skills', ar: 'مهارات تنظيرية' }, { en: 'Advanced Training in Laparoscopic Suturing (ATLAS)<sup>55</sup>', ar: 'التدريب المتقدّم على الخياطة التنظيرية (ATLAS)<sup>55</sup>' }, { en: 'Senior residents & fellows', ar: 'مقيمون متقدّمون وزملاء' }, { en: '15.9 h (13.9–25.8) for novices after FLS', ar: '15.9 ساعة (13.9–25.8) للمبتدئين بعد FLS' }],
              [{ en: 'Robotic skills', ar: 'مهارات روبوتية' }, { en: 'Basic Robotic Curriculum (SimNow VR + Inanimate Drills)<sup>56</sup>', ar: 'المنهج الروبوتي الأساسي (SimNow VR + تمارين جامدة)<sup>56</sup>' }, { en: 'Junior & intermediate residents', ar: 'مقيمون مبتدئون ومتوسطون' }, { en: '12.1 h (10.3–12.9) for novices', ar: '12.1 ساعة (10.3–12.9) للمبتدئين' }],
              [{ en: 'Endoscopic skills', ar: 'مهارات تنظيرية داخلية' }, { en: 'Endobubble 1 & 2 (GI Mentor II)<sup>57</sup>', ar: 'Endobubble 1 و2 (GI Mentor II)<sup>57</sup>' }, { en: 'Junior & intermediate residents', ar: 'مقيمون مبتدئون ومتوسطون' }, { en: 'Range 3–4 h for PGY1–4', ar: 'المدى 3–4 ساعات لـ PGY1–4' }],
              [{ en: 'Endoscopic skills', ar: 'مهارات تنظيرية داخلية' }, { en: 'FES Preparation (Trus Model, Operation Targeting Task, Kyoto Simulator)<sup>58</sup>', ar: 'تحضير FES (نموذج Trus، مهمة الاستهداف، محاكي Kyoto)<sup>58</sup>' }, { en: 'Intermediate & senior residents', ar: 'مقيمون متوسطون ومتقدّمون' }, { en: '2.7 ± 1.3 h for PGY4–5', ar: '2.7 ± 1.3 ساعة لـ PGY4–5' }]
            ]
          },
          {
            type: 'paragraph',
            html: {
              en: `For proficiency-based curricula to be successful, several aspects are important (Table 2.3). Sufficient resources must be available to host the training activity. Equipment may include commercially available simulators or other models as well as consumable materials like suture. Sufficient personnel must be available to administer the activity, including scheduling, communication, and tracking learner completion. Content experts may also be needed to support instruction of the various portions and provide feedback. The curriculum must be structured, as described previously, and include baseline assessment, a protocol for proficiency-based training, and final assessment. There must be a mechanism to ensure that proficiency has been reached, such as verification by a proctor. Distributed practice is ideal for skill acquisition because learner fatigue is avoided by limiting training sessions to reasonable durations (usually a maximum of 1–2 hours per day) compared with mass practice sessions of longer durations. Time between sessions fosters consolidation, which is the mental process whereby the learner internalizes the cognitive aspects of how to best perform the task. Leadership support for the curriculum is critical, such that training is viewed as a valuable component of resident education, which is mandatory. For example, in residency programs, complete commitment of the chairperson and program director to provide protected time designated for required simulation-based curricula promotes the culture of ongoing learning and motivates residents to attend sessions and complete the prescribed training. Further, this culture helps to define which residents have protected time, and faculty are expected to excuse these residents from clinical duties to attend simulation activities. If not supported, these curricula risk becoming viewed as optional, leading to learners not completing the training, and the educational benefit is lost.`,
              ar: `كي تنجح المناهج القائمة على الإتقان، ثمّة جوانب مهمة عدّة (الجدول 2.3). يجب توفّر مواردَ كافية لاستضافة النشاط التدريبي. وقد تشمل المعدّات محاكياتٍ تجارية متوفّرة أو نماذج أخرى إضافةً إلى موادَّ استهلاكية كالخيوط. ويجب توفّر كوادر كافية لإدارة النشاط، بما في ذلك الجدولة والتواصل وتتبّع إكمال المتعلّمين. وقد يلزم أيضاً خبراءُ محتوى لدعم تدريس الأجزاء المختلفة وتقديم التغذية الراجعة. ويجب أن يكون المنهج مُهيكَلاً، كما وُصِف سابقاً، وأن يتضمّن تقييماً أساسياً، وبروتوكولاً للتدريب القائم على الإتقان، وتقييماً نهائياً. ويجب وجود آليةٍ لضمان بلوغ الإتقان، كالتحقّق من قِبل مراقب. والممارسة الموزّعة مثاليةٌ لاكتساب المهارة لأنها تتجنّب إرهاق المتعلّم بقصر الجلسات التدريبية على مددٍ معقولة (عادةً بحدٍّ أقصى 1–2 ساعة يومياً) مقارنةً بجلسات الممارسة المكثّفة الأطول. والوقت بين الجلسات يعزّز التثبيت (consolidation)، وهو العملية الذهنية التي يستبطن بها المتعلّم الجوانب المعرفية لكيفية أداء المهمة على أفضل وجه. ودعم القيادة للمنهج حاسم، بحيث يُنظَر إلى التدريب كمكوّنٍ قيّم من تعليم المقيم وإلزامي. فمثلاً، في برامج الإقامة، يعزّز التزام رئيس القسم ومدير البرنامج التامّ بتوفير وقتٍ محمي مخصّص للمناهج المطلوبة القائمة على المحاكاة ثقافةَ التعلّم المستمر ويحفّز المقيمين على حضور الجلسات وإتمام التدريب المقرّر. كما تساعد هذه الثقافة على تحديد أي المقيمين لديهم وقتٌ محمي، ويُتوقَّع من هيئة التدريس إعفاء هؤلاء من الواجبات السريرية لحضور أنشطة المحاكاة. وإن لم تُدعَم هذه المناهج، فإنها تخاطر بأن يُنظَر إليها كاختيارية، مما يؤدّي إلى عدم إتمام المتعلّمين للتدريب وضياع الفائدة التعليمية.`
            }
          },
          {
            type: 'table',
            caption: { en: 'TABLE 2.3 — Important Aspects for Implementing Proficiency-Based Curricula', ar: 'الجدول 2.3 — جوانب مهمة لتطبيق المناهج القائمة على الإتقان' },
            headers: [{ en: 'Aspect', ar: 'الجانب' }, { en: 'Description', ar: 'الوصف' }],
            rows: [
              [{ en: 'Resources', ar: 'الموارد' }, { en: 'Simulation equipment, administrative personnel, and content experts.', ar: 'معدّات المحاكاة، والكوادر الإدارية، وخبراء المحتوى.' }],
              [{ en: 'Structured curriculum', ar: 'منهج مُهيكَل' }, { en: 'Baseline assessment, training protocol with defined performance goals, and final assessment.', ar: 'تقييم أساسي، وبروتوكول تدريبٍ بأهداف أداءٍ محددة، وتقييم نهائي.' }],
              [{ en: 'Distributed practice', ar: 'ممارسة موزّعة' }, { en: 'Practice sessions distributed over days / weeks / months.', ar: 'جلسات ممارسةٍ موزّعة على أيام / أسابيع / أشهر.' }],
              [{ en: 'Leadership endorsement', ar: 'تأييد القيادة' }, { en: 'Top-down directives setting expectations for learners and faculty to view curricula as mandatory.', ar: 'توجيهاتٌ من القمّة تضع توقّعاتٍ للمتعلّمين وهيئة التدريس باعتبار المناهج إلزامية.' }],
              [{ en: 'Protected learner time', ar: 'وقت محمي للمتعلّم' }, { en: 'Designated time for learners to be excused from clinical duties.', ar: 'وقتٌ مخصّص لإعفاء المتعلّمين من الواجبات السريرية.' }]
            ]
          },
          {
            type: 'paragraph',
            html: {
              en: `Integrating proficiency-based curricula into surgery residencies markedly enhances the educational process. Residents uniformly develop fundamental skills in a safe learning environment before using them in the clinical environment. During actual operations, residents do not focus on the development of basic skills because they have already been mastered. Instead, they have sufficient attention resource capacity to learn the nuances of operative strategies like how to identify the correct tissue plane, how to perform a specific dissection, and how to optimize completion of a specific operative step. Residents can listen to feedback provided by their mentor and internalize concepts more deeply. Thus, simulation pretraining augments the amount of learning that can take place during actual clinical operations.`,
              ar: `يعزّز دمج المناهج القائمة على الإتقان في برامج إقامة الجراحة العملية التعليمية بشكلٍ ملحوظ. فالمقيمون يطوّرون مهاراتٍ أساسية بشكلٍ موحَّد في بيئة تعلّمٍ آمنة قبل استخدامها في البيئة السريرية. وأثناء العمليات الفعلية، لا يركّز المقيمون على تطوير المهارات الأساسية لأنهم أتقنوها بالفعل. وبدلاً من ذلك، تكون لديهم سعةُ انتباهٍ كافية لتعلّم دقائق الاستراتيجيات العملياتية مثل كيفية تحديد المستوى النسيجي الصحيح، وكيفية إجراء تسليخٍ معيّن، وكيفية تحسين إتمام خطوةٍ عملياتيةٍ محددة. ويستطيع المقيمون الإصغاء للتغذية الراجعة من مرشدهم واستبطان المفاهيم بعمقٍ أكبر. وهكذا، يزيد التدريب المسبق بالمحاكاة مقدار التعلّم الذي يمكن أن يحدث أثناء العمليات السريرية الفعلية.`
            }
          },
          {
            type: 'paragraph', hy: '★ SBML والمخرَجات السريرية — عالي العائد',
            html: {
              en: `Importantly, proficiency-based training has been clearly linked with not only improved surgeon performance, but also improved clinical outcomes and patient safety. In 2015, Griswold-Theodorson et al. performed a literature review using a translational science model for simulation-based mastery learning (SBML).<sup>58</sup> This group defined the goal of SBML as ensuring that all learners "reach competency standards beyond proficiency levels with little or no variation in outcome." Further, the authors identified seven SBML principles, like many of the proficiency-based principles outlined in this chapter. The translational science model defined the desired consequences of educational interventions in terms of T1, performance in the simulation environment; T2, performance in the clinical environment; T3, patient outcomes; and T4, costs. The review identified 14 articles that reported T2–T4 outcomes and included all SBML principles. These studies showed that using SBML can improve patient care processes and outcomes, including procedural success rate, patient discomfort, procedure time, error rate, and healthcare cost. For example, Zendejas et al. documented significantly better surgeon performance, shorter operative times, fewer complications, and fewer overnight stays for laparoscopic inguinal hernia repairs performed by surgery residents who underwent SBML compared with control group residents.<sup>59</sup> Barsuk et al. documented an 85% reduction in central line–associated bloodstream infections (CLABSIs) following SBML for central venous catheter insertion compared with traditional training.<sup>60</sup> Each CLABSI costs $82,000 and was associated with 14 additional hospital days. A return on investment (ROI) analysis showed that central venous catheter insertion SBML resulted in an estimated direct cost savings over $700,000 and an ROI of 7:1.<sup>61</sup> Such data make a compelling case that additional SBML curricula should be developed, and such training practices should be adopted widely.`,
              ar: `والمهم أن التدريب القائم على الإتقان ارتبط بوضوحٍ ليس بتحسّن أداء الجرّاح فحسب، بل أيضاً بتحسّن المخرَجات السريرية وسلامة المريض. ففي عام 2015، أجرى Griswold-Theodorson وزملاؤه مراجعةً أدبية باستخدام نموذجٍ علميٍّ انتقالي (translational) لتعلّم الإتقان القائم على المحاكاة (SBML).<sup>58</sup> وعرّفت هذه المجموعة هدف SBML بأنه ضمان بلوغ جميع المتعلّمين «معايير كفاءةٍ تتجاوز مستويات الإتقان مع تباينٍ ضئيل أو معدوم في المخرَج». كما حدّد المؤلفون سبعة مبادئ لـ SBML، شبيهة بكثيرٍ من مبادئ الإتقان المُبيَّنة في هذا الفصل. وعرّف النموذج العلمي الانتقالي العواقب المرغوبة للتدخّلات التعليمية بدلالة: T1، الأداء في بيئة المحاكاة؛ T2، الأداء في البيئة السريرية؛ T3، مخرَجات المريض؛ وT4، التكاليف. وحدّدت المراجعة 14 مقالة أبلغت عن مخرَجات T2–T4 وتضمّنت جميع مبادئ SBML. وأظهرت هذه الدراسات أن استخدام SBML يمكن أن يحسّن عمليات رعاية المريض ومخرَجاتها، بما في ذلك معدّل نجاح الإجراء، وانزعاج المريض، وزمن الإجراء، ومعدّل الخطأ، وتكلفة الرعاية الصحية. فمثلاً، وثّق Zendejas وزملاؤه أداءً جراحياً أفضل بدلالةٍ إحصائية، وأزمنة عملياتٍ أقصر، ومضاعفاتٍ أقل، ومبيتاتٍ ليلية أقل لإصلاحات الفتق الإربي التنظيرية التي أجراها مقيمون خضعوا لـ SBML مقارنةً بمقيمي المجموعة الضابطة.<sup>59</sup> ووثّق Barsuk وزملاؤه انخفاضاً بنسبة 85% في إنتانات مجرى الدم المرتبطة بالخط المركزي (CLABSIs) بعد SBML لإدخال القثطار الوريدي المركزي مقارنةً بالتدريب التقليدي.<sup>60</sup> وكلّف كل إنتانٍ من هذا النوع 82,000 دولار وارتبط بـ 14 يوم استشفاءٍ إضافياً. وأظهر تحليل العائد على الاستثمار (ROI) أن SBML لإدخال القثطار الوريدي المركزي أدّى إلى وفوراتٍ مباشرة مقدَّرة تفوق 700,000 دولار وعائدٍ على الاستثمار 7:1.<sup>61</sup> وتقدّم هذه البيانات حجّةً مقنعة بضرورة تطوير مزيدٍ من مناهج SBML وتبنّي مثل هذه الممارسات التدريبية على نطاقٍ واسع.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Additional findings that support proficiency-based training have been recently published. In 2021, Mazzone et al. performed a systematic review and meta-analysis on the impact of proficiency-based simulation training on performance outcomes.<sup>62</sup> Based on 12 randomized studies, the authors documented that compared with standard training, proficiency-based simulation training reduced errors by 60% and procedural time by 15% while increasing the number of correct steps performed by 47%. The largest improvements were found for intraoperative errors on actual patients; thus, a strong association between proficiency-based simulation training and patient safety was established. A 2021 randomized trial by Dean et al. enrolled 49 ophthalmology residents at five institutions and documented improved cataract surgery outcomes following a multimodality simulation-based training protocol.<sup>63</sup> Over a 15-month period, the simulation-trained group had significantly fewer posterior capsule ruptures compared with the standard training group. A 2022 study by Zwart et al. examined adoption of robotic Whipple procedures at seven centers after a standardized training program that included proficiency-based VR and inanimate simulation training, video training, and proctoring.<sup>64</sup> Outcomes were analyzed for the 15 surgeons who completed the training program and subsequently performed 275 robotic Whipple operations. According to complications, mortality, conversions, and hospital stay, the outcomes were acceptable compared with prior reports and demonstrated feasibility and safety of this implementation strategy. In aggregate, the available evidence strongly supports the efficacy of proficiency-based training.`,
              ar: `نُشِرت مؤخراً نتائج إضافية تدعم التدريب القائم على الإتقان. ففي عام 2021، أجرى Mazzone وزملاؤه مراجعةً منهجية وتحليلاً تلوياً حول أثر التدريب بالمحاكاة القائم على الإتقان في مخرَجات الأداء.<sup>62</sup> واستناداً إلى 12 دراسة معشّاة، وثّق المؤلفون أنه — مقارنةً بالتدريب المعياري — خفّض التدريب بالمحاكاة القائم على الإتقان الأخطاء بنسبة 60% وزمن الإجراء بنسبة 15% بينما زاد عدد الخطوات الصحيحة المُؤدّاة بنسبة 47%. ووُجِدت أكبر التحسّنات في الأخطاء أثناء العملية على مرضى فعليين؛ ومن ثمّ تأسّس ارتباطٌ قوي بين التدريب بالمحاكاة القائم على الإتقان وسلامة المريض. وجنّدت تجربةٌ معشّاة عام 2021 (Dean وزملاؤه) 49 مقيم طب عيونٍ في خمس مؤسسات ووثّقت تحسّن مخرَجات جراحة الساد بعد بروتوكول تدريبٍ متعدّد الوسائط قائم على المحاكاة.<sup>63</sup> وعلى مدى 15 شهراً، كان لدى المجموعة المدرَّبة بالمحاكاة تمزّقاتٌ في المحفظة الخلفية أقل بدلالةٍ إحصائية مقارنةً بمجموعة التدريب المعياري. وفحصت دراسةٌ عام 2022 (Zwart وزملاؤه) تبنّي عمليات Whipple الروبوتية في سبعة مراكز بعد برنامج تدريبٍ معياري شمل تدريباً بالمحاكاة بالواقع الافتراضي والنماذج الجامدة قائماً على الإتقان، وتدريباً بالفيديو، وإشرافاً.<sup>64</sup> وحُلِّلت المخرَجات للجرّاحين الـ15 الذين أتمّوا برنامج التدريب وأجروا لاحقاً 275 عملية Whipple روبوتية. وبحسب المضاعفات والوفيات والتحوّلات (conversions) ومدة الاستشفاء، كانت المخرَجات مقبولةً مقارنةً بالتقارير السابقة وأثبتت جدوى وأمان استراتيجية التطبيق هذه. وإجمالاً، تدعم الأدلة المتاحة بقوّةٍ فعالية التدريب القائم على الإتقان.`
            }
          }
        ]
      }
      ,
      /* ===================== NEW WAYS TO OPTIMIZE PERFORMANCE ===================== */
      {
        id: 'optimize',
        title: { en: 'New Ways to Optimize Performance', ar: 'طرق جديدة لتحسين الأداء' },
        intro: { en: 'Technology-enhanced feedback: video-based assessment, wearables, and AI.', ar: 'تغذية راجعة معزَّزة بالتقنية: التقييم بالفيديو، والأجهزة القابلة للارتداء، والذكاء الاصطناعي.' },
        blocks: [
          {
            type: 'paragraph',
            html: {
              en: `Feedback is one of the most important requirements for optimizing surgical performance. There are several new technologies and approaches that have great potential to enhance the current workflow for providing feedback to trainees and surgeons in practice. This section reviews some of the modalities that have been used and highlights how these modalities might change the face of surgical education and training through technology-enhanced feedback.`,
              ar: `التغذية الراجعة من أهم متطلّبات تحسين الأداء الجراحي. وثمّة عدّة تقنياتٍ ومقارباتٍ جديدة ذات إمكاناتٍ كبيرة لتعزيز سير العمل الحالي في تقديم التغذية الراجعة للمتدرّبين والجرّاحين الممارسين. ويستعرض هذا القسم بعض الوسائط المستخدَمة ويُبرز كيف قد تغيّر هذه الوسائط وجه التعليم والتدريب الجراحي عبر التغذية الراجعة المعزَّزة بالتقنية.`
            }
          },
          { type: 'subheading', text: { en: 'Video-Based Assessment (VBA)', ar: 'التقييم المعتمد على الفيديو (VBA)' } },
          {
            type: 'paragraph',
            html: {
              en: `VBA has emerged as a promising tool in surgery with the futuristic goal of offering real-time, intraoperative decision support.<sup>65</sup> Live video feeds can capture the surgical process and enable analysis of techniques, instrument handling, and decision-making. Machine learning algorithms have been used to identify patterns and trends, and to develop anatomic and error warning systems. VBA can promote self-directed learning and skill refinement when incorporated into personalized training plans and curricula. Surgical trainees can continuously monitor their progress and identify weaknesses via performance benchmarks from more experienced performers. Practicing surgeons can use VBA for ongoing skill maintenance, for skill enhancement, and for learning new techniques and approaches.`,
              ar: `برز التقييم بالفيديو كأداةٍ واعدة في الجراحة بهدفٍ مستقبلي هو تقديم دعمٍ آنيٍّ لاتخاذ القرار أثناء العملية.<sup>65</sup> ويمكن لبثّ الفيديو الحيّ التقاط العملية الجراحية وإتاحة تحليل التقنيات والتعامل مع الأدوات واتخاذ القرار. وقد استُخدمت خوارزميات تعلّم الآلة لتحديد الأنماط والاتجاهات، ولتطوير أنظمة إنذارٍ تشريحية وللأخطاء. ويمكن للتقييم بالفيديو تعزيز التعلّم الموجَّه ذاتياً وصقل المهارة عند دمجه في خطط ومناهج تدريبٍ مخصّصة. ويستطيع المتدرّبون الجراحيون مراقبة تقدّمهم باستمرار وتحديد نقاط ضعفهم عبر معايير أداءٍ من أصحاب خبرةٍ أكبر. ويمكن للجرّاحين الممارسين استخدام التقييم بالفيديو للحفاظ المستمر على المهارة، ولتعزيزها، ولتعلّم تقنياتٍ ومقارباتٍ جديدة.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Although VBA holds great promise, challenges such as data security, standardization of assessment metrics, and cost-effectiveness must be addressed.<sup>66</sup> Moreover, hospitals and healthcare organizations wishing to employ VBA as part of their quality assurance protocols to monitor surgical outcomes, reduce errors, and enhance patient safety must first ensure physician trust and value. The tendency toward high-stakes summative judgments and reports must not outweigh the need for formative assessments combined with feedback and coaching. As such, careful consideration of measurement culture and physician wellness is paramount to success for full adoption of VBA.`,
              ar: `ومع أن التقييم بالفيديو واعدٌ جداً، يجب معالجة تحدّياتٍ مثل أمن البيانات، وتوحيد مقاييس التقييم، وفعالية التكلفة.<sup>66</sup> وعلاوةً على ذلك، فإن المستشفيات والمنظمات الصحية الراغبة في توظيف التقييم بالفيديو ضمن بروتوكولات ضمان الجودة لمراقبة المخرَجات الجراحية وتقليل الأخطاء وتعزيز سلامة المريض يجب أولاً أن تضمن ثقة الأطباء بها وقيمتها لديهم. ويجب ألّا يطغى الميل إلى الأحكام والتقارير الختامية عالية المخاطر على الحاجة إلى التقييمات التكوينية المقترنة بالتغذية الراجعة والتدريب. ولذا فإن النظر المتأنّي في ثقافة القياس وعافية الطبيب أمرٌ بالغ الأهمية لنجاح التبنّي الكامل للتقييم بالفيديو.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `There are many promising advances that may come to fruition as VBA is further adopted and integrated into the surgical workflow within the simulation laboratory, OR, and other clinical settings. One of the most important opportunities is the curation of a video database of experienced operative performances that can serve as benchmarks for trainees, fellows, and junior faculty. There is also interest in using VBA to objectively assess and communicate best practices. Although some believe that there is a risk of prescriptive, cookie-cutter surgical recommendations, early data are starting to confirm that there is more than one successful approach to an operation.<sup>67</sup> From an assessment standpoint, competency-based assessments during training and certification processes can benefit from the use of VBA by ensuring that individuals continuously meet established performance standards. The use of VBA in both the simulation laboratory and the live OR will allow for continuity and fluidity of assessment for tracking the learning to competency. As technology continues to advance, VBA will play an increasingly valuable role in shortening the learning curve to competency and mastery. As such, there is great potential for VBA to have an important role in improving surgical outcomes and elevating the standard of care in surgery.`,
              ar: `ثمّة تطوّراتٌ واعدة كثيرة قد تتحقّق مع زيادة تبنّي التقييم بالفيديو ودمجه في سير العمل الجراحي داخل المختبر المحاكى وغرفة العمليات والبيئات السريرية الأخرى. ومن أهم الفرص تنسيق قاعدة بياناتٍ من تسجيلاتٍ لأداءاتٍ عملياتيةٍ خبيرة تصلح كمعايير مرجعية للمتدرّبين والزملاء وصغار هيئة التدريس. وهناك اهتمامٌ أيضاً باستخدام التقييم بالفيديو لتقييم أفضل الممارسات وإيصالها موضوعياً. ومع أن بعضهم يعتقد بوجود خطر توصياتٍ جراحية نمطية جاهزة، بدأت البيانات المبكّرة تؤكّد وجود أكثر من مقاربةٍ ناجحة للعملية الواحدة.<sup>67</sup> ومن زاوية التقييم، يمكن للتقييمات القائمة على الكفاءة أثناء عمليات التدريب والاعتماد أن تستفيد من استخدام التقييم بالفيديو بضمان استيفاء الأفراد لمعايير الأداء المُحدَّدة باستمرار. وسيتيح استخدامه في المختبر المحاكى وغرفة العمليات الحيّة معاً استمراريةً وسلاسةً في التقييم لتتبّع التعلّم حتى الكفاءة. ومع استمرار تقدّم التقنية، سيؤدّي التقييم بالفيديو دوراً متزايد القيمة في تقصير منحنى التعلّم نحو الكفاءة والتمكّن. ولذا، ثمّة إمكانٌ كبير لأن يكون له دورٌ مهم في تحسين المخرَجات الجراحية ورفع معيار الرعاية في الجراحة.`
            }
          },
          { type: 'subheading', text: { en: 'Wearable Technology', ar: 'التقنية القابلة للارتداء' } },
          {
            type: 'paragraph',
            html: {
              en: `Wearable technology is another promising approach that has shown great potential in making significant advances in assessment of surgical skill.<sup>68</sup> A variety of technologies have been used including augmented reality (AR), haptic feedback gloves, functional near-infrared spectroscopy (fNIRS), motion tracking, electroencephalogram (EEG), and other wearables. The common theme of possibilities for these technologies is to enhance feedback and learning through objective measures in the form of data. All these technologies provide unique data visualization, experiences, and tracking that in turn can be used at every stage of the learning curve (Figs. 2.10–2.13). For example, AR headsets worn in the OR have been used to project CT images onto a visible screen to the headset wearer as an anatomic overlay to facilitate surgical planning. In the simulation environment, AR has been used to simulate entire operations and track the learner's technical decision-making and operative knowledge.`,
              ar: `التقنية القابلة للارتداء مقاربةٌ واعدة أخرى أظهرت إمكاناتٍ كبيرة في تحقيق تقدّمٍ مهم في تقييم المهارة الجراحية.<sup>68</sup> وقد استُخدمت تقنياتٌ متنوعة منها الواقع المعزَّز (AR)، وقفازات التغذية الراجعة اللمسية (haptic)، والتحليل الطيفي الوظيفي بالأشعّة تحت الحمراء القريبة (fNIRS)، وتتبّع الحركة، وتخطيط كهربية الدماغ (EEG)، وأجهزةٌ أخرى قابلة للارتداء. والقاسم المشترك لإمكانات هذه التقنيات هو تعزيز التغذية الراجعة والتعلّم عبر مقاييسَ موضوعية على شكل بيانات. وتوفّر هذه التقنيات جميعها تصوّراً للبيانات وخبراتٍ وتتبّعاً فريداً يمكن استخدامه بدوره في كل مرحلةٍ من منحنى التعلّم (الأشكال 2.10–2.13). فمثلاً، استُخدمت سمّاعات الواقع المعزَّز في غرفة العمليات لإسقاط صور التصوير المقطعي على شاشةٍ مرئية لمرتدي السمّاعة كطبقةٍ تشريحية فوقية لتيسير التخطيط الجراحي. وفي بيئة المحاكاة، استُخدم الواقع المعزَّز لمحاكاة عملياتٍ كاملة وتتبّع اتخاذ القرار التقني والمعرفة العملياتية لدى المتعلّم.`
            }
          },
          {
            type: 'info-box', variant: 'default',
            html: {
              en: `<strong>Fig. 2.10 —</strong> Wearable technology examples capturing four data streams: AUDIO, EEG (electroencephalogram), MOTION TRACKING, and VIDEO.`,
              ar: `<strong>الشكل 2.10 —</strong> أمثلة على التقنية القابلة للارتداء تلتقط أربعة تدفّقات بيانات: الصوت (AUDIO)، وتخطيط كهربية الدماغ (EEG)، وتتبّع الحركة، والفيديو.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `fNIRS and EEG have been used to track cognitive load and other brain responses during the course of simulated and live operations.<sup>69</sup> Brain waves analyzed during the course of intraoperative decision-making and motor control during manual execution of surgical tasks serve as biomarkers for critical decisions and actions. Wearable eye-tracking technology has been used in a similar way by tracking eye gaze and blink rate, which is indirectly related to intraoperative planning, decision-making, and cognitive processing. This type of information gives insight into surgeon workflows that in turn can be incorporated into meaningful measures for training and surgical skills assessment.<sup>70</sup>`,
              ar: `استُخدم fNIRS وEEG لتتبّع الحِمل المعرفي واستجابات الدماغ الأخرى خلال العمليات المحاكاة والحيّة.<sup>69</sup> وتُحلَّل موجات الدماغ أثناء اتخاذ القرار خلال العملية والتحكّم الحركي أثناء التنفيذ اليدوي للمهام الجراحية لتكون واسماتٍ حيوية للقرارات والأفعال الحاسمة. واستُخدمت تقنية تتبّع النظر القابلة للارتداء بطريقةٍ مماثلة بتتبّع اتجاه النظر ومعدّل الرمش، وهو ما يرتبط بشكلٍ غير مباشر بالتخطيط أثناء العملية واتخاذ القرار والمعالجة المعرفية. ويعطي هذا النوع من المعلومات بصيرةً في سير عمل الجرّاح يمكن إدراجها بدورها في مقاييس ذات معنى للتدريب وتقييم المهارات الجراحية.<sup>70</sup>`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Motion tracking has been used for over 20 years to digitize the surgical process.<sup>71</sup> Early use focused on motor control and motor actions such as bimanual dexterity, smoothness, and operative efficiency. Recently, motion-tracking sensors have also shown that lack of motion during certain parts of an operation is important and can give insights into other aspects of the surgical workflow such as transitions from one step of an operation to another, brief pauses to gather anatomic insights, and detail such as operative disruptions that take the surgeon's attention away from the operative field.<sup>72</sup>`,
              ar: `استُخدم تتبّع الحركة منذ أكثر من 20 عاماً لرقمنة العملية الجراحية.<sup>71</sup> وركّز الاستخدام المبكّر على التحكّم الحركي والأفعال الحركية كالبراعة الثنائية اليد، والسلاسة، والكفاءة العملياتية. ومؤخراً، أظهرت مستشعرات تتبّع الحركة أيضاً أن انعدام الحركة خلال أجزاءٍ معيّنة من العملية مهمٌّ ويمكن أن يعطي بصائر في جوانب أخرى من سير العمل الجراحي مثل الانتقالات من خطوةٍ إلى أخرى، والوقفات الوجيزة لجمع البصائر التشريحية، وتفاصيل كالاضطرابات العملياتية التي تصرف انتباه الجرّاح عن الحقل الجراحي.<sup>72</sup>`
            }
          },
          {
            type: 'info-box', variant: 'default',
            html: {
              en: `<strong>Figs. 2.11 & 2.12 —</strong> (2.11) Motion data comparison between novice and expert surgeons during a microvascular anastomosis. (2.12) Real-time EEG data during a simulated laparoscopic ventral hernia repair, with three phases: A, mesh prep; B, mesh insertion and suture sorting; C, securing transfascial sutures.`,
              ar: `<strong>الشكلان 2.11 و2.12 —</strong> (2.11) مقارنة بيانات الحركة بين جرّاحٍ مبتدئ وخبير أثناء مفاغرةٍ وعائية دقيقة. (2.12) بيانات EEG آنية أثناء إصلاح فتقٍ بطني تنظيري محاكى، بثلاثة أطوار: A تحضير الشبكة؛ B إدخال الشبكة وترتيب الخيوط؛ C تثبيت الخيوط عبر اللفافة.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `The integration of wearable technology with simulation-based surgical training has great potential to enable real-time, automated feedback for learners. The value of this process is greatly increased if the feedback is based on established data and performance measures from experienced surgeons because the learners will be able to track where they are on the learning curve to competency and mastery.<sup>73</sup> Trainees and practicing surgeons who are adopting new technologies and approaches can review their actions, easily identify targeted areas for improvement, and make necessary adjustments in real time. This continuous feedback loop promotes self-directed learning and rapid skill refinement. Moreover, detailed performance data from wearable technology can allow instructors, coaches, and mentors to remotely supervise and guide learners through simulated or live OR cases, thus fostering a more collaborative learning environment based on established performance competencies founded on objective data.`,
              ar: `يحمل دمج التقنية القابلة للارتداء مع التدريب الجراحي القائم على المحاكاة إمكاناً كبيراً لإتاحة تغذيةٍ راجعة آنية وآلية للمتعلّمين. وتزداد قيمة هذه العملية كثيراً إذا استندت التغذية الراجعة إلى بياناتٍ ومقاييس أداءٍ راسخة من جرّاحين ذوي خبرة، لأن المتعلّمين سيستطيعون تتبّع موقعهم على منحنى التعلّم نحو الكفاءة والتمكّن.<sup>73</sup> ويستطيع المتدرّبون والجرّاحون الممارسون الذين يتبنّون تقنياتٍ ومقاربات جديدة مراجعة أفعالهم، وتحديد مجالات التحسين المستهدَفة بسهولة، وإجراء التعديلات اللازمة آنياً. وتعزّز حلقة التغذية الراجعة المستمرة هذه التعلّم الموجَّه ذاتياً وصقل المهارة السريع. وعلاوةً على ذلك، يمكن لبيانات الأداء المفصّلة من التقنية القابلة للارتداء أن تتيح للمدرّبين والمدرِّبين والمرشدين الإشراف عن بُعد وتوجيه المتعلّمين خلال حالات غرفة العمليات المحاكاة أو الحيّة، بما يعزّز بيئة تعلّمٍ أكثر تعاوناً تقوم على كفاءات أداءٍ راسخة مؤسَّسة على بياناتٍ موضوعية.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Although the combination of simulation-based surgical training and wearable technology offers immense promise, challenges persist, including the cost of sophisticated wearables, data privacy concerns, and the need for standardized training protocols. Nonetheless, ongoing research continues to refine these technologies and address these challenges. As wearable technology becomes more accessible and sophisticated, its integration into simulation laboratories and the live OR will become commonplace and change the way future surgeons are trained.`,
              ar: `ومع أن الجمع بين التدريب الجراحي القائم على المحاكاة والتقنية القابلة للارتداء يقدّم وعداً هائلاً، تبقى تحدّياتٌ قائمة، منها كلفة الأجهزة المتطوّرة، ومخاوف خصوصية البيانات، والحاجة إلى بروتوكولات تدريبٍ موحَّدة. ومع ذلك، يستمر البحث الجاري في صقل هذه التقنيات ومعالجة هذه التحدّيات. ومع ازدياد إتاحة التقنية القابلة للارتداء وتطوّرها، سيصبح دمجها في مختبرات المحاكاة وغرفة العمليات الحيّة أمراً شائعاً وسيغيّر طريقة تدريب جرّاحي المستقبل.`
            }
          },
          { type: 'subheading', text: { en: 'Data-Driven Coaching', ar: 'التدريب المبني على البيانات' } },
          {
            type: 'paragraph',
            html: {
              en: `With the introduction of VBA and wearable technology, data-driven coaching will become a reality. The overarching goal is to maximize training and assessment for efficient and effective learning. The concept of data-driven coaching takes advantage of wearable technology, which produces data on performance characteristics that are not discernible to the human eye and combines it with the knowledge and natural pattern recognition of a seasoned observer—the coach. This combination will enable precision learning through personalized training, feedback, and assessment. Through continuous monitoring, coaches can offer targeted feedback, ensuring trainees make meaningful progress throughout their surgical education journey. Similarly, data-driven coaching for practicing surgeons learning a new skill or facing reentry into the profession will have a more personalized journey with objective feedback on regaining or achieving mastery.`,
              ar: `مع إدخال التقييم بالفيديو والتقنية القابلة للارتداء، سيصبح التدريب المبني على البيانات واقعاً. والهدف الأسمى هو تعظيم التدريب والتقييم من أجل تعلّمٍ كفؤ وفعّال. ويستفيد مفهوم التدريب المبني على البيانات من التقنية القابلة للارتداء التي تنتج بياناتٍ عن خصائص أداءٍ غير قابلةٍ للتمييز بالعين البشرية، ويدمجها مع معرفة المراقب المخضرم وتعرّفه الطبيعي للأنماط — أي المدرِّب. وسيتيح هذا الدمج تعلّماً دقيقاً عبر تدريبٍ وتغذيةٍ راجعة وتقييمٍ مخصَّص. وعبر المراقبة المستمرة، يستطيع المدرِّبون تقديم تغذيةٍ راجعة مستهدَفة تضمن إحراز المتدرّبين تقدّماً ذا معنى طوال رحلتهم التعليمية الجراحية. وبالمثل، سيكون للتدريب المبني على البيانات للجرّاحين الممارسين الذين يتعلّمون مهارةً جديدة أو يواجهون العودة إلى المهنة رحلةٌ أكثر تخصيصاً بتغذيةٍ راجعة موضوعية عن استعادة التمكّن أو بلوغه.`
            }
          },
          { type: 'subheading', text: { en: 'Artificial Intelligence and Performance Databases', ar: 'الذكاء الاصطناعي وقواعد بيانات الأداء' } },
          {
            type: 'paragraph', hy: '★ الذكاء الاصطناعي في الجراحة',
            html: {
              en: `AI algorithms have improved and expanded tremendously over the past 10 years. The computing power of AI has great implications for surgical education, training, and patient outcomes. Current and future uses of AI include predictive analytics relating to surgical outcomes and text generation from natural language models such as ChatGPT (OpenAI, Microsoft Corporation), which is being explored for generation of discharge summaries.<sup>74,75</sup> Another popular use of AI in surgery has been the use of computer vision to analyze surgical video.<sup>76,77</sup> The use of object and phase detection algorithms facilitates efficient review of intraoperative video for analysis of critical events and for generating feedback. Although AI is a powerful tool that facilitates efficiency, one researcher found that AI was less accurate in confirming surgical anatomy during easy cases when surgeons took operative short cuts.<sup>78</sup> Specifically, this occurred when surgeons failed to fully skeletonize the cystic artery and duct during laparoscopic cholecystectomy cases for biliary colic that lacked chronic tissue inflammation or scarring.`,
              ar: `تحسّنت خوارزميات الذكاء الاصطناعي واتّسعت بشكلٍ هائل خلال السنوات العشر الماضية. ولقدرة الذكاء الاصطناعي الحاسوبية انعكاساتٌ كبيرة على التعليم والتدريب الجراحي ومخرَجات المريض. وتشمل استخداماته الحالية والمستقبلية التحليلات التنبّؤية المتعلّقة بالمخرَجات الجراحية وتوليد النصوص من نماذج اللغة الطبيعية مثل ChatGPT (من OpenAI وMicrosoft)، الذي يُستكشَف لتوليد تقارير الخروج (discharge summaries).<sup>74,75</sup> ومن استخداماته الشائعة الأخرى في الجراحة استخدام الرؤية الحاسوبية لتحليل الفيديو الجراحي.<sup>76,77</sup> ويُيسّر استخدام خوارزميات كشف الأجسام والأطوار مراجعةً كفؤة لفيديو العملية لتحليل الأحداث الحرجة وتوليد التغذية الراجعة. ومع أن الذكاء الاصطناعي أداةٌ قوية تيسّر الكفاءة، وجد أحد الباحثين أنه كان أقل دقةً في تأكيد التشريح الجراحي خلال الحالات السهلة حين سلك الجرّاحون اختصاراتٍ عملياتية.<sup>78</sup> وتحديداً، حدث ذلك حين أخفق الجرّاحون في تعرية الشريان والقناة المراريَّين تماماً خلال حالات استئصال المرارة التنظيري لمغصٍ صفراوي خلت من التهابٍ أو تندّبٍ نسيجي مزمن.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `One known requirement and important limitation of widespread implementation of AI and natural language models (NLMs) is the need for large databases for algorithm training. The number of surgical videos that exist in high-quality, standardized formats are few compared with text-based medical databases such as the electronic health record (EHR). This is the main reason predictive analytic approaches for patient outcomes have surpassed automated, intraoperative decision support tools.<sup>79</sup> In the future as the surgical community continues to accept and adopt AI, more surgeons will begin to participate in the generation of large databases that will help improve AI's function as an assessment tool. Several surgical organizations are helping surgical communities to procure large video databases that will allow engineers and AI industry groups to further develop AI applications for assessment of surgical skills. The vision and goals of AI use are broad, including empowering surgeons in the preoperative, intraoperative, and postoperative phases of care by analyzing patient data (labs, images, history, medications, etc.) to create comprehensive surgical plans. Moreover, predictive modeling will help assess patient-specific risk factors and help to aid surgeons in selecting suitable interventions and treatment pathways. In summary, the applications of AI range from skill development and patient care to quality assurance with the goal of empowering surgeons, improving patient outcomes, and augmenting the capabilities of healthcare providers and the systems in which they work.`,
              ar: `من المتطلّبات المعروفة والقيود المهمة للتطبيق الواسع للذكاء الاصطناعي ونماذج اللغة الطبيعية (NLMs) الحاجةُ إلى قواعد بياناتٍ كبيرة لتدريب الخوارزميات. وعدد الفيديوهات الجراحية الموجودة بصِيَغٍ عالية الجودة وموحَّدة قليلٌ مقارنةً بقواعد البيانات الطبية النصّية كالسجل الصحي الإلكتروني (EHR). وهذا هو السبب الرئيسي في تفوّق مقاربات التحليل التنبّؤي لمخرَجات المريض على أدوات الدعم الآلي للقرار أثناء العملية.<sup>79</sup> وفي المستقبل، مع استمرار المجتمع الجراحي في قبول الذكاء الاصطناعي وتبنّيه، سيبدأ مزيدٌ من الجرّاحين بالمشاركة في توليد قواعد بياناتٍ كبيرة تساعد على تحسين وظيفته كأداة تقييم. وتساعد عدّة منظماتٍ جراحية المجتمعات الجراحية على بناء قواعد بيانات فيديو كبيرة تتيح للمهندسين ومجموعات صناعة الذكاء الاصطناعي مواصلة تطوير تطبيقاته لتقييم المهارات الجراحية. ورؤية استخدام الذكاء الاصطناعي وأهدافه واسعة، تشمل تمكين الجرّاحين في أطوار الرعاية قبل العملية وأثناءها وبعدها بتحليل بيانات المريض (التحاليل، والصور، والقصة، والأدوية، إلخ) لإنشاء خططٍ جراحية شاملة. وعلاوةً على ذلك، ستساعد النمذجة التنبّؤية على تقييم عوامل الخطر الخاصة بالمريض وعلى معاونة الجرّاحين في اختيار التدخّلات ومسارات العلاج المناسبة. وخلاصةً، تتراوح تطبيقات الذكاء الاصطناعي من تطوير المهارة ورعاية المريض إلى ضمان الجودة، بهدف تمكين الجرّاحين، وتحسين مخرَجات المريض، وتعزيز قدرات مقدّمي الرعاية الصحية والأنظمة التي يعملون فيها.`
            }
          },
          {
            type: 'info-box', variant: 'default',
            html: {
              en: `<strong>Fig. 2.13 —</strong> Electroencephalogram (EEG) sensor data from one surgeon during live appendectomy (Appy) and cholecystectomy (Chole) procedures — segmented by operative steps (dissection & mobilization, clipping/stapling, hemostasis).`,
              ar: `<strong>الشكل 2.13 —</strong> بيانات مستشعر تخطيط كهربية الدماغ (EEG) من جرّاحٍ واحد أثناء عمليتَي استئصال الزائدة (Appy) واستئصال المرارة (Chole) — مقسّمة بحسب الخطوات العملياتية (التسليخ والتحرير، التكليب/التدبيس، الإرقاء).`
            }
          }
        ]
      },
      /* ===================== CONCLUSION ===================== */
      {
        id: 'conclusion',
        title: { en: 'Conclusion', ar: 'الخلاصة' },
        intro: { en: 'A synthesis of effective uses, assessment, national curricula, proficiency-based training, and future technologies.', ar: 'توليفٌ للاستخدامات الفعّالة، والتقييم، والمناهج الوطنية، والتدريب القائم على الإتقان، وتقنيات المستقبل.' },
        blocks: [
          {
            type: 'paragraph',
            html: {
              en: `This chapter gave a comprehensive review of the background and history of surgical simulation as well as new ways to optimize performance. The ultimate goal of simulation is to allow an opportunity outside of the OR to train residents and surgeons on the safe and efficient delivery of surgical care.`,
              ar: `قدّم هذا الفصل مراجعةً شاملة لخلفية المحاكاة الجراحية وتاريخها إضافةً إلى طرقٍ جديدة لتحسين الأداء. والهدف النهائي للمحاكاة هو إتاحة فرصةٍ خارج غرفة العمليات لتدريب المقيمين والجرّاحين على تقديم الرعاية الجراحية بأمانٍ وكفاءة.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `When reviewing the effective uses of simulation-based training, it is notable that the location of the training offers different benefits. Use of tabletop simulators in the simulation lab provides the benefit of enabling group learning for students and residents. Group learning in these settings has historically focused on technical skills such as suturing and laparoscopic skills as well as bedside procedures including intubation and central line insertion. Use of simulation in in situ settings involves placing simulators in a patient care setting and building a more cohesive learning experience with other healthcare providers including nurses, respiratory therapists, and other healthcare team members. Regardless of the setting in which the simulation is used, a notable commonality in the effective use of simulation is feedback and interaction with faculty who can help relate the tasks and skills being learned to the patient care setting.`,
              ar: `عند مراجعة الاستخدامات الفعّالة للتدريب القائم على المحاكاة، يُلاحَظ أن موقع التدريب يقدّم فوائد مختلفة. فاستخدام المحاكيات المكتبية في مختبر المحاكاة يوفّر ميزة إتاحة التعلّم الجماعي للطلاب والمقيمين. وقد ركّز التعلّم الجماعي في هذه البيئات تاريخياً على المهارات التقنية كالخياطة والمهارات التنظيرية، إضافةً إلى الإجراءات السريرية كالتنبيب وإدخال الخط المركزي. أما استخدام المحاكاة في بيئات الموقع (in situ) فيتضمّن وضع المحاكيات في بيئة رعاية المريض وبناء خبرة تعلّمٍ أكثر تماسكاً مع مقدّمي رعايةٍ آخرين، منهم الممرضون والمعالجون التنفّسيون وأفراد الفريق الصحي الآخرون. وبغضّ النظر عن البيئة التي تُستخدَم فيها المحاكاة، فإن قاسماً مشتركاً بارزاً في الاستخدام الفعّال للمحاكاة هو التغذية الراجعة والتفاعل مع هيئة التدريس التي يمكنها المساعدة على ربط المهام والمهارات المُتعلَّمة ببيئة رعاية المريض.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `As simulation-based training has become the best practice in surgical education, assessment of technical and nontechnical skills has become increasingly important. Technical and nontechnical skills have traditionally been assessed using procedure-specific stepwise checklists, and global rating scales have required direct observation and scoring, but there are some issues in this regard. As surgical approaches have advanced and surgical teams have become more complex, assessment practices for both technical and nontechnical skills have followed with the need to ensure the translation of competency from the simulated setting to the surgical setting. Interest and validation and increased rigor have led to a great deal of research in the area. With promising research that supports the use of assessment to measure trainees' surgical skills, trainees' autonomy in the clinical setting has become more important along with a focus of recent assessment advances. Recent work in surgical training has demonstrated a shift to modern methods that reflect a higher level of rigor when evaluating the quality and value of surgical skills assessment tools used in the simulated and operative settings. This increased rigor has led to benefits that have been seen through improvements to operative outcomes and patient care.`,
              ar: `مع صيرورة التدريب القائم على المحاكاة أفضل ممارسةٍ في التعليم الجراحي، صار تقييم المهارات التقنية وغير التقنية متزايد الأهمية. وقد قُيّمت المهارات التقنية وغير التقنية تقليدياً بقوائم تحقّقٍ متدرّجة خاصة بالإجراء، واستلزمت مقاييس التقدير الشاملة مراقبةً وتسجيلاً مباشرين، لكن ثمّة بعض الإشكالات في هذا الصدد. ومع تقدّم المقاربات الجراحية وازدياد تعقيد الفرق الجراحية، تبعت ذلك ممارسات تقييم المهارات التقنية وغير التقنية مع الحاجة إلى ضمان نقل الكفاءة من البيئة المحاكاة إلى البيئة الجراحية. وقد أفضى الاهتمام والتحقّق وازدياد الصرامة إلى قدرٍ كبير من البحث في هذا المجال. ومع البحث الواعد الداعم لاستخدام التقييم في قياس مهارات المتدرّبين الجراحية، صارت استقلالية المتدرّبين في البيئة السريرية أكثر أهمية إلى جانب تركيز التطوّرات التقييمية الحديثة. وأظهر العمل الحديث في التدريب الجراحي تحوّلاً نحو مناهج حديثة تعكس مستوى صرامةٍ أعلى عند تقييم جودة وقيمة أدوات تقييم المهارات الجراحية المستخدَمة في البيئتين المحاكاة والعملياتية. وأدّت هذه الصرامة المتزايدة إلى فوائد لُوحِظت عبر تحسّناتٍ في المخرَجات العملياتية ورعاية المريض.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `National-based curricula have been created for numerous learner groups and cover various content domains. One of the first national curricula adopted by surgical training programs in the United States was developed by the ACS in collaboration with the Association of Program Directors in Surgery. This simulation-based curricula covered over 10 specific procedures and came with guidelines on how to develop these simulations and how to implement them in the curricula. Also, specific guidelines on how to assess the learners through verification of proficiency were included. Since the development of this program, other curricula have been developed and implemented by individual surgical specialty groups. The most widespread application of these curricula has been to surgery residents with the launch of FLS, FES, and FUSE. Several curricula have been adopted by accrediting organizations such as the ABS.`,
              ar: `أُنشئت مناهج وطنية لمجموعاتٍ عديدة من المتعلّمين وتغطّي مجالات محتوىً متنوعة. وكان من أوائل المناهج الوطنية التي تبنّتها برامج التدريب الجراحي في الولايات المتحدة منهجٌ طوّرته ACS بالتعاون مع رابطة مديري برامج الجراحة. وغطّى هذا المنهج القائم على المحاكاة أكثر من 10 إجراءاتٍ محددة وجاء مع إرشاداتٍ حول كيفية تطوير هذه المحاكيات وكيفية تطبيقها في المناهج. كما تضمّن إرشاداتٍ محددة حول كيفية تقييم المتعلّمين عبر التحقّق من الإتقان. ومنذ تطوير هذا البرنامج، طُوّرت مناهج أخرى ونُفِّذت من قِبل مجموعات اختصاصٍ جراحي منفردة. وكان أوسع تطبيقٍ لهذه المناهج على مقيمي الجراحة بإطلاق FLS وFES وFUSE. وتبنّت عدّة منظماتٍ مانحة للاعتماد بعض المناهج مثل ABS.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `Simulation-based training has evolved by applying proven learning concepts including deliberate practice. Proficiency-based curricula have proven effective in maximizing skill acquisition and the efficiency of the learning process. Importantly, task-based simulation has resulted in not only improved surgeon performance, but also better patient outcomes, enhanced patient safety, and decreased healthcare costs.`,
              ar: `تطوّر التدريب القائم على المحاكاة بتطبيق مفاهيم تعلّمٍ مُثبَتة، منها الممارسة المتعمّدة. وأثبتت المناهج القائمة على الإتقان فعاليتها في تعظيم اكتساب المهارة وكفاءة عملية التعلّم. والمهم أن المحاكاة القائمة على المهام لم تؤدِّ إلى تحسّن أداء الجرّاح فحسب، بل أيضاً إلى مخرَجاتٍ أفضل للمريض، وتعزيز سلامته، وخفض تكاليف الرعاية الصحية.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `When reviewing new ways to optimize performance for surgical education and training using simulation, several topics were covered including VBA and combining simulation with biologic and motion-tracking technologies and ending with the description of the future of training and assessment. Due to the wide availability of video in AI and computer-based learning, data-driven coaching and real-time feedback are in our near future. As technologies evolve, so will our understanding of how best to train surgical residents and provide them with the timely feedback that they seek to advance their knowledge base and shorten the learning curve. One of the most crucial factors that needs to be addressed in achieving these goals in the future relates to the acquisition of surgical performance data from experienced clinicians. Performance databases are critical to technology advancement and providing real-time feedback for residents and surgeons learning new skills.`,
              ar: `عند مراجعة الطرق الجديدة لتحسين الأداء في التعليم والتدريب الجراحي باستخدام المحاكاة، غُطّيت مواضيع عدّة منها التقييم بالفيديو ودمج المحاكاة مع التقنيات الحيوية وتتبّع الحركة، وانتهاءً بوصف مستقبل التدريب والتقييم. وبفضل التوفّر الواسع للفيديو في الذكاء الاصطناعي والتعلّم المعتمد على الحاسوب، صار التدريب المبني على البيانات والتغذية الراجعة الآنية في مستقبلنا القريب. ومع تطوّر التقنيات، سيتطوّر فهمنا لأفضل طرق تدريب مقيمي الجراحة وتزويدهم بالتغذية الراجعة في وقتها التي يسعون إليها لتطوير قاعدة معرفتهم وتقصير منحنى التعلّم. ومن أهم العوامل الحاسمة التي يجب معالجتها لتحقيق هذه الأهداف مستقبلاً اكتسابُ بيانات الأداء الجراحي من أطبّاء ذوي خبرة. وقواعد بيانات الأداء حاسمة لتقدّم التقنية ولتقديم التغذية الراجعة الآنية للمقيمين والجرّاحين الذين يتعلّمون مهاراتٍ جديدة.`
            }
          },
          {
            type: 'paragraph',
            html: {
              en: `In summary, surgical simulation is now a mainstay in surgical education along the entire continuum from residency training through continuing professional development. New ways to ensure effective training and optimized performance will continue to be developed; however, there are specific strategies including proficiency-based training, objective performance assessment, and immediate feedback that have been implemented along the way that will forever serve as a framework of excellence when implementing this technology.`,
              ar: `وخلاصةً، صارت المحاكاة الجراحية اليوم ركيزةً في التعليم الجراحي على طول السلسلة المتّصلة بأكملها من تدريب الإقامة حتى التطوير المهني المستمر. وستستمر الطرق الجديدة لضمان التدريب الفعّال والأداء الأمثل في التطوّر؛ غير أن ثمّة استراتيجياتٍ محددة — منها التدريب القائم على الإتقان، والتقييم الموضوعي للأداء، والتغذية الراجعة الفورية — طُبِّقت على طول الطريق وستظلّ دوماً إطاراً للتميّز عند تطبيق هذه التقنية.`
            }
          }
        ]
      }
    ],

    quizMeta: {
      title: 'بنك الأسئلة — المحاكاة الجراحية',
      intro: 'أسئلة مستخرجة من فقرات الفصل المهمة (التاريخ، المناهج الوطنية، أدوات التقييم، التدريب القائم على الإتقان، التقنيات الحديثة). بدّل اللغة من الأعلى.'
    },

    quiz: [
      {
        type: 'اختيار من متعدد', category: 'التاريخ',
        q: B('Surgical simulation gained popularity in which decade, driven by which development?',
             'اكتسبت المحاكاة الجراحية رواجاً في أي عقد، مدفوعةً بأي تطوّر؟'),
        options: [
          B('1970s — open surgery', 'السبعينيات — الجراحة المفتوحة'),
          B('1990s — minimally invasive (laparoscopic) surgery', 'التسعينيات — الجراحة طفيفة التوغّل (التنظيرية)'),
          B('2010s — robotic surgery', 'العقد 2010 — الجراحة الروبوتية'),
          B('1980s — transplantation', 'الثمانينيات — زرع الأعضاء')
        ],
        correct: 1,
        exp: B('Simulation gained traction in the 1990s with minimally invasive surgery and the need to teach laparoscopic intracorporeal suturing to surgeons trained before the laparoscopic era.',
               'انتشرت المحاكاة في التسعينيات مع الجراحة طفيفة التوغّل والحاجة لتعليم الخياطة التنظيرية داخل الجسم لمن تدرّبوا قبل عصر التنظير.')
      },
      {
        type: 'اختيار من متعدد', category: 'المناهج الوطنية',
        q: B('Which curricula are required by the American Board of Surgery (ABS) before the General Surgery boards?',
             'أي المناهج يشترطها المجلس الأمريكي للجراحة (ABS) قبل امتحان بورد الجراحة العامة؟'),
        options: [
          B('FUSE only', 'FUSE فقط'),
          B('FLS and FES', 'FLS وFES'),
          B('OSATS and GOALS', 'OSATS وGOALS'),
          B('NOTSS and NOTECHS', 'NOTSS وNOTECHS')
        ],
        correct: 1,
        exp: B('FLS (Fundamentals of Laparoscopic Surgery) and FES (Fundamentals of Endoscopic Surgery), both developed by SAGES, are ABS prerequisites for the General Surgery and OB/GYN boards. FUSE (energy) is the third SAGES Fundamentals course.',
               'FLS (أساسيات الجراحة التنظيرية) وFES (أساسيات الجراحة بالتنظير الداخلي)، وكلاهما من SAGES، شرطان من ABS قبل بورد الجراحة العامة والنسائية. أما FUSE (الطاقة) فهو ثالث دورات الأساسيات في SAGES.')
      },
      {
        type: 'اختيار من متعدد', category: 'أدوات التقييم',
        q: B('GEARS is the most-studied performance assessment tool for which type of surgery?',
             'GEARS هي أكثر أدوات تقييم الأداء دراسةً لأي نوعٍ من الجراحة؟'),
        options: [
          B('Open surgery', 'الجراحة المفتوحة'),
          B('Laparoscopic surgery', 'الجراحة التنظيرية'),
          B('Robotic surgery', 'الجراحة الروبوتية'),
          B('Endoscopic surgery', 'الجراحة بالتنظير الداخلي')
        ],
        correct: 2,
        exp: B('GEARS (Global Evaluative Assessment of Robotic Skills) adopted the five GOALS domains plus a sixth "robot control" domain and is the most studied/applied tool for robotic surgery. OSATS = general; GOALS = laparoscopic.',
               'GEARS (التقييم الشامل لمهارات الروبوت) تبنّت مجالات GOALS الخمسة مع سادسٍ هو «التحكّم بالروبوت»، وهي الأكثر دراسةً وتطبيقاً للجراحة الروبوتية. OSATS = عام؛ GOALS = تنظيري.')
      },
      {
        type: 'اختيار من متعدد', category: 'أدوات التقييم',
        q: B('NOTSS assesses what, and at what level?',
             'ماذا تقيّم NOTSS وعلى أي مستوى؟'),
        options: [
          B('Technical skills of the team', 'المهارات التقنية للفريق'),
          B('Individual surgeon\'s nontechnical skills', 'المهارات غير التقنية للجرّاح الفرد'),
          B('Trainee autonomy', 'استقلالية المتدرّب'),
          B('Patient outcomes', 'مخرَجات المريض')
        ],
        correct: 1,
        exp: B('NOTSS (Non-Technical Skills for Surgeons) is a 12-item tool for an individual surgeon\'s nontechnical skills (situation awareness, decision-making, communication/teamwork, leadership). NOTECHS assesses the team\'s nontechnical skills.',
               'NOTSS أداة من 12 بنداً للمهارات غير التقنية للجرّاح الفرد (الوعي الظرفي، اتخاذ القرار، التواصل/العمل الجماعي، القيادة). أما NOTECHS فتقيّم مهارات الفريق غير التقنية.')
      },
      {
        type: 'اختيار من متعدد', category: 'الاستقلالية',
        q: B('The Zwisch scale (in the SIMPL toolkit) measures what?',
             'مقياس Zwisch (ضمن عُدّة SIMPL) يقيس ماذا؟'),
        options: [
          B('Operative time', 'زمن العملية'),
          B('Trainee autonomy (4-point scale)', 'استقلالية المتدرّب (مقياس من 4 نقاط)'),
          B('Complication rate', 'معدّل المضاعفات'),
          B('Tissue handling only', 'التعامل مع النسيج فقط')
        ],
        correct: 1,
        exp: B('The Zwisch scale is a 4-point autonomy rating from 1 (Show and Tell) to 4 (Supervision Only). It is part of the SIMPL toolkit and reflects the shift to competency-based assessment.',
               'مقياس Zwisch تقييمٌ للاستقلالية من 4 نقاط من 1 (العرض والشرح) إلى 4 (الإشراف فقط). وهو جزء من عُدّة SIMPL ويعكس التحوّل نحو التقييم القائم على الكفاءة.')
      },
      {
        type: 'اختيار من متعدد', category: 'الإتقان',
        q: B('Anders Ericsson\'s concept of "deliberate practice" emphasizes:',
             'مفهوم «الممارسة المتعمّدة» لـ Anders Ericsson يشدّد على:'),
        options: [
          B('A fixed number of hours for everyone', 'عددٍ ثابت من الساعات للجميع'),
          B('Reflection on performance + intentional adjustments + repeated practice with feedback', 'التأمّل في الأداء + تعديلاتٍ مقصودة + ممارسةٍ متكرّرة مع تغذية راجعة'),
          B('Learning by watching only', 'التعلّم بالمشاهدة فقط'),
          B('Avoiding feedback to build confidence', 'تجنّب التغذية الراجعة لبناء الثقة')
        ],
        correct: 1,
        exp: B('Deliberate practice = identifying areas to improve via reflection, making intentional adjustments, and repeating tasks with immediate detailed feedback. This underpins proficiency-based (not time-based) training.',
               'الممارسة المتعمّدة = تحديد مواضع التحسين بالتأمّل، وإجراء تعديلاتٍ مقصودة، وتكرار المهام مع تغذيةٍ راجعة فورية ومفصّلة. وهي أساس التدريب القائم على الإتقان لا على الزمن.')
      },
      {
        type: 'صح/خطأ', category: 'الإتقان',
        q: B('In proficiency-based training, learners train for a fixed number of hours regardless of when they reach the performance goal.',
             'في التدريب القائم على الإتقان، يتدرّب المتعلّمون لعددٍ ثابت من الساعات بغضّ النظر عن متى يبلغون هدف الأداء.'),
        options: [B('True', 'صح'), B('False', 'خطأ')],
        correct: 1,
        exp: B('False. Proficiency-based training is tailored to the individual: they train until a validated performance goal is reached, not for an arbitrary number of hours. Training time varied (e.g., 6–14 hours for FLS novices).',
               'خطأ. التدريب القائم على الإتقان مُفصَّل للفرد: يتدرّب حتى بلوغ هدف أداءٍ موثَّق، لا لعددٍ اعتباطي من الساعات. وقد تباين زمن التدريب (مثلاً 6–14 ساعة لمبتدئي FLS).')
      },
      {
        type: 'اختيار من متعدد', category: 'المخرَجات',
        q: B('Simulation-based mastery learning (SBML) for central venous catheter insertion (Barsuk et al.) reduced CLABSIs by approximately:',
             'تعلّم الإتقان بالمحاكاة (SBML) لإدخال القثطار الوريدي المركزي (Barsuk وزملاؤه) خفّض إنتانات مجرى الدم المرتبطة بالخط المركزي بنحو:'),
        options: [
          B('15%', '15%'),
          B('40%', '40%'),
          B('85%', '85%'),
          B('No reduction', 'بلا انخفاض')
        ],
        correct: 2,
        exp: B('SBML reduced CLABSIs by 85% vs traditional training. Each CLABSI cost ~$82,000 and added 14 hospital days; the ROI was ~7:1 with >$700,000 savings — strong evidence linking simulation to patient outcomes.',
               'خفّض SBML الإنتانات بنسبة 85% مقارنةً بالتدريب التقليدي. وكلّف كل إنتانٍ ~82,000$ وأضاف 14 يوم استشفاء؛ وكان العائد على الاستثمار ~7:1 بوفورات تفوق 700,000$ — دليلٌ قوي يربط المحاكاة بمخرَجات المريض.')
      },
      {
        type: 'اختيار من متعدد', category: 'التقنيات الحديثة',
        q: B('Which wearable technologies are used to track a surgeon\'s cognitive load during operations?',
             'أي التقنيات القابلة للارتداء تُستخدم لتتبّع الحِمل المعرفي للجرّاح أثناء العمليات؟'),
        options: [
          B('3D printing', 'الطباعة ثلاثية الأبعاد'),
          B('fNIRS and EEG', 'fNIRS وEEG'),
          B('Staplers', 'الكبّاسات'),
          B('Checklists', 'قوائم التحقّق')
        ],
        correct: 1,
        exp: B('fNIRS (functional near-infrared spectroscopy) and EEG track cognitive load and brain responses during simulated/live operations. Other wearables: AR, haptic gloves, motion tracking, eye-tracking.',
               'fNIRS (التحليل الطيفي الوظيفي بالأشعّة تحت الحمراء القريبة) وEEG يتتبّعان الحِمل المعرفي واستجابات الدماغ أثناء العمليات. ومن الأجهزة الأخرى: الواقع المعزَّز، قفازات اللمس، تتبّع الحركة، تتبّع النظر.')
      },
      {
        type: 'صح/خطأ', category: 'التقنيات الحديثة',
        q: B('A limitation of AI/computer vision for surgical video assessment is the scarcity of large, high-quality standardized surgical video databases.',
             'من قيود الذكاء الاصطناعي/الرؤية الحاسوبية في تقييم الفيديو الجراحي ندرةُ قواعد بياناتٍ كبيرة عالية الجودة وموحَّدة للفيديو الجراحي.'),
        options: [B('True', 'صح'), B('False', 'خطأ')],
        correct: 0,
        exp: B('True. AI/NLM algorithms need large training databases. High-quality standardized surgical videos are few compared with text databases (e.g., the EHR), which is why predictive analytics have outpaced automated intraoperative decision support.',
               'صح. تحتاج خوارزميات الذكاء الاصطناعي إلى قواعد بياناتٍ كبيرة للتدريب. والفيديوهات الجراحية الموحَّدة عالية الجودة قليلة مقارنةً بقواعد البيانات النصّية (كالسجل الصحي الإلكتروني)، ولذلك تفوّقت التحليلات التنبّؤية على الدعم الآلي للقرار أثناء العملية.')
      }
    ]
  };
})();
